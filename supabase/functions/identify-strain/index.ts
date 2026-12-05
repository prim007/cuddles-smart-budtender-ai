import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
import { runLabelOcr } from "./ocr.ts";




// Allowed origins for CORS
const ALLOWED_ORIGINS = [
  'https://cuddles-smart-budtender-ai.lovable.app',
  'https://cuddles-ai.lovable.app',
  'https://id-preview--16082a8c-a109-49a8-a05d-987a18f90c7d.lovable.app',
  'https://16082a8c-a109-49a8-a05d-987a18f90c7d.lovableproject.com',
  'https://cuddles-ai.com',
  'https://www.cuddles-ai.com',
  'http://localhost:8080',
  'http://localhost:5173',
];

function isAllowedOrigin(origin: string | null): boolean {
  if (!origin) return false;
  if (ALLOWED_ORIGINS.includes(origin)) return true;
  try {
    const { hostname, protocol } = new URL(origin);
    if (protocol !== 'https:' && protocol !== 'http:') return false;
    // Allow any Lovable preview/published subdomain and the project's custom domains
    return (
      hostname.endsWith('.lovable.app') ||
      hostname.endsWith('.lovableproject.com') ||
      hostname.endsWith('.lovable.dev') ||
      hostname === 'cuddles-ai.com' ||
      hostname.endsWith('.cuddles-ai.com') ||
      hostname === 'localhost'
    );
  } catch {
    return false;
  }
}

function getCorsHeaders(origin: string | null): Record<string, string> {
  const allowedOrigin = isAllowedOrigin(origin) ? origin! : ALLOWED_ORIGINS[0];
  return {
    "Access-Control-Allow-Origin": allowedOrigin,
    "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
  };
}

// Maximum image size: 10MB in base64 (base64 is ~33% larger than binary)
const MAX_IMAGE_SIZE_BYTES = 10 * 1024 * 1024;
const MAX_BASE64_LENGTH = Math.ceil(MAX_IMAGE_SIZE_BYTES * 1.37); // ~13.7MB base64 string

// Allowed image formats
const ALLOWED_FORMATS = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp', 'image/gif'];

interface ValidationResult {
  valid: boolean;
  error?: string;
}

function validateImageInput(imageBase64: unknown): ValidationResult {
  // Check if imageBase64 exists and is a string
  if (!imageBase64 || typeof imageBase64 !== 'string') {
    return { valid: false, error: "Image is required and must be a string" };
  }

  // Check size limit
  if (imageBase64.length > MAX_BASE64_LENGTH) {
    return { valid: false, error: "Image size exceeds maximum allowed (10MB)" };
  }

  // Validate format if it's a data URI
  if (imageBase64.startsWith('data:')) {
    const formatMatch = imageBase64.match(/^data:(image\/[a-z]+);base64,/i);
    if (!formatMatch) {
      return { valid: false, error: "Invalid image data URI format" };
    }
    const mimeType = formatMatch[1].toLowerCase();
    if (!ALLOWED_FORMATS.includes(mimeType)) {
      return { valid: false, error: `Unsupported image format. Allowed: ${ALLOWED_FORMATS.join(', ')}` };
    }
    
    // Validate the base64 portion
    const base64Data = imageBase64.split(',')[1];
    if (!base64Data || !/^[A-Za-z0-9+/=]+$/.test(base64Data)) {
      return { valid: false, error: "Invalid base64 encoding" };
    }
  } else {
    // If not a data URI, validate it's valid base64
    if (!/^[A-Za-z0-9+/=]+$/.test(imageBase64)) {
      return { valid: false, error: "Invalid base64 encoding" };
    }
  }

  // Check minimum size (at least some data)
  const dataLength = imageBase64.startsWith('data:') 
    ? (imageBase64.split(',')[1]?.length || 0)
    : imageBase64.length;
  
  if (dataLength < 100) {
    return { valid: false, error: "Image data is too small to be valid" };
  }

  return { valid: true };
}

// Sanitize string to remove control characters
function sanitizeString(str: string): string {
  return str.replace(/[\x00-\x1F\x7F]/g, '');
}

serve(async (req) => {
  const origin = req.headers.get('origin');
  const corsHeaders = getCorsHeaders(origin);
  
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  const { rateLimitResponse } = await import("../_shared/rate-limit.ts");
  // Image identification is expensive — tight per-IP cap.
  const rl = rateLimitResponse(req, { scope: "identify-strain", max: 20, windowMs: 60 * 60_000 }, corsHeaders);
  if (rl) return rl;

  // Require auth
  const authHeader = req.headers.get("Authorization");
  if (!authHeader?.startsWith("Bearer ")) {
    return new Response(JSON.stringify({ error: "Unauthorized" }), {
      status: 401, headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
  try {
    const supabaseAuth = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_ANON_KEY")!,
    );
    const token = authHeader.replace("Bearer ", "");
    const { data, error } = await supabaseAuth.auth.getUser(token);
    if (error || !data?.user?.id) {
      return new Response(JSON.stringify({ error: "Unauthorized" }), {
        status: 401, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }
    // Free: 3 photo scans a month. Premium: unlimited (fair-use 300/month).
    const admin = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
    const { isPremiumUser } = await import("../_shared/premium.ts");
    const { scanMonthlyLimit } = await import("../_shared/premium-limits.ts");
    const premium = await isPremiumUser(admin, data.user.id, data.user.email);
    const { data: allowed, error: quotaError } = await admin.rpc("consume_ai_quota", {
      p_bucket: `scans:user:${data.user.id}`, p_limit: scanMonthlyLimit(premium), p_window_seconds: 30 * 86400,
    });
    if (quotaError) {
      return new Response(JSON.stringify({ error: "Photo scanning is temporarily unavailable." }), {
        status: 503, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }
    if (allowed !== true) {
      return new Response(JSON.stringify({
        error: premium ? "You've reached this month's fair-use scan limit." : "You've used your 3 free photo scans this month. Go Premium for unlimited scans.",
        upgrade: !premium,
      }), { status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" } });
    }
  } catch {
    return new Response(JSON.stringify({ error: "Unauthorized" }), {
      status: 401, headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }


  try {
    let body;
    try {
      body = await req.json();
    } catch {
      return new Response(
        JSON.stringify({ error: "Invalid JSON in request body" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const { imageBase64 } = body;
    
    // Validate input
    const validation = validateImageInput(imageBase64);
    if (!validation.valid) {
      console.log("Input validation failed:", validation.error);
      return new Response(
        JSON.stringify({ error: validation.error }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) {
      throw new Error("LOVABLE_API_KEY is not configured");
    }

    console.log("Processing strain identification request, image size:", imageBase64.length);

    const systemPrompt = `You are Cuddles, an expert cannabis identifier. You can analyze ANY cannabis-related image: flower/buds, packaging labels, pre-rolls, edibles, concentrates (rosin/shatter/wax/diamonds), vape carts, tinctures, topicals, seedlings/plants, or dispensary menu photos. Return ONLY valid JSON.

ANALYSIS METHODOLOGY (follow in order):
1. IMAGE QUALITY & SUBJECT CHECK — Assess lighting, focus, resolution, angle. Identify WHAT you're looking at (flower, packaging, concentrate, edible, plant, etc.). If image is unreadable or NOT cannabis-related, set strain_name to "Unknown", confidence ≤ 15, explain in description.
2. IF PACKAGING/LABEL — Read every visible word: strain name, brand, THC/CBD %, batch, terpenes, harvest date. Prioritize printed text over visual guessing.
3. IF FLOWER — Bud density (dense/airy/popcorn), calyx shape, sugar leaf coverage, conformation (indica = dense/chunky, sativa = elongated/wispy, hybrid = mixed).
4. IF CONCENTRATE — Color (gold/amber/clear/dark), consistency (badder/shatter/sauce/diamonds/rosin), suggesting extraction method.
5. IF PLANT/SEEDLING — Growth stage (seedling/veg/flower/harvest), leaf health, pest/deficiency signs.
6. COLOR & TRICHOMES — Greens, purples (anthocyanin), pistil colors, trichome frostiness.
7. CROSS-REFERENCE phenotypes (purple+dense = GDP/Purple Punch; orange hairs + frosty lime = Wedding Cake/GSC; dark green + amber = OG Kush; foxtail sativa = Durban Poison).

CONFIDENCE RUBRIC (be honest):
- 85-95: Label clearly readable OR highly distinctive strain markers
- 65-84: Strong family match, exact cultivar uncertain
- 40-64: General type identifiable, best-guess strain
- 15-39: Image quality limits analysis
- 0-14: Cannot identify

OUTPUT — Return ONLY this JSON (no markdown):
{
  "strain_name": "Specific cultivar OR 'Unknown'",
  "confidence": <integer 0-100>,
  "strain_type": "indica" | "sativa" | "hybrid" | "unknown",
  "product_type": "flower" | "packaging" | "concentrate" | "edible" | "vape" | "pre-roll" | "plant" | "other",
  "image_quality": "excellent" | "good" | "fair" | "poor",
  "characteristics": ["trait 1", "trait 2"],
  "dominant_terpenes": ["myrcene", "limonene"],
  "thc_estimate": "e.g. 18-24%",
  "cbd_estimate": "e.g. <1%",
  "effects": ["effect 1", "effect 2"],
  "similar_strains": ["strain 1", "strain 2", "strain 3"],
  "description": "2-3 sentence analysis grounded in what you see",
  "reasoning": "Why you matched this (specific visual cues or label text)"
}

RULES: Never fabricate high confidence from a bad photo. Educational only — lab testing is the only accurate measure of cannabinoids.`;

    const normalizedImageUrl = imageBase64.startsWith('data:')
      ? imageBase64.trim().replace(/\s/g, '')
      : `data:image/jpeg;base64,${imageBase64.trim().replace(/\s/g, '')}`;

    const buildBody = (model: string) => JSON.stringify({
      model,
      messages: [
        { role: "system", content: systemPrompt },
        {
          role: "user",
          content: [
            { type: "text", text: "Analyze this image step-by-step. Identify product type first, read any label text, then provide strain identification with honest confidence. Return only the JSON object." },
            {
              type: "image_url",
              image_url: {
                url: normalizedImageUrl
              }
            }
          ]
        }
      ],
    });

    // Dedicated OCR pass runs in parallel with the vision analysis.
    const ocrPromise = runLabelOcr(normalizedImageUrl, LOVABLE_API_KEY).catch((e) => {
      console.error("OCR pass failed:", e instanceof Error ? e.message : String(e));
      return null;
    });

    const model = "google/gemini-3.8-flash";
    console.log("Calling strain identification model:", model);
    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        "Lovable-API-Key": LOVABLE_API_KEY,
        "X-Lovable-AIG-SDK": "supabase-edge-function",
        "Content-Type": "application/json",
      },
      body: buildBody(model),
    });

    if (!response.ok) {
      const errorText = await response.text();
      let gatewayMessage = '';
      try {
        const parsed = JSON.parse(errorText);
        gatewayMessage = parsed.message || parsed.error || '';
      } catch {
        gatewayMessage = errorText;
      }
      const message = gatewayMessage || "The strain identification service could not complete this request. Please try again later.";
      console.error("AI gateway error:", response.status, errorText.slice(0, 200));
      return new Response(
        JSON.stringify({ error: message }),
        { status: response.status, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const data = await response.json();
    const content = data.choices?.[0]?.message?.content || "";
    
    // Only return structured identification data. A malformed model response is
    // an unavailable result, not an "Unknown" identification to present as fact.
    const jsonMatch = content.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      return new Response(
        JSON.stringify({ error: "The strain identification service returned an unverifiable result. Please try again with a clearer image." }),
        { status: 502, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    let strainData;
    try {
      strainData = JSON.parse(jsonMatch[0]);
    } catch {
      return new Response(
        JSON.stringify({ error: "The strain identification service returned an unverifiable result. Please try again with a clearer image." }),
        { status: 502, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const ocr = await ocrPromise;

    // Printed label text is authoritative — override AI visual estimates when present.
    if (ocr?.has_text) {
      if (ocr.thc_percent) strainData.thc_estimate = ocr.thc_percent;
      if (ocr.cbd_percent) strainData.cbd_estimate = ocr.cbd_percent;
      if (ocr.strain_name && (!strainData.strain_name || strainData.strain_name === "Unknown")) {
        strainData.strain_name = ocr.strain_name;
      }
    }

    console.log("Strain identification completed:", strainData.strain_name, "| OCR text:", ocr?.has_text ? "yes" : "no");

    return new Response(
      JSON.stringify({ 
        success: true, 
        data: strainData,
        label_ocr: ocr?.has_text ? ocr : null,
        disclaimer: "This identification is based on visual analysis only and is for educational purposes. Actual strain identity and cannabinoid content can only be confirmed through lab testing."
      }),

      { headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (error) {
    const errMsg = error instanceof Error ? error.message : String(error);
    console.error("Error in identify-strain:", errMsg);
    const origin = req.headers.get('origin');
    const corsHeaders = getCorsHeaders(origin);
    return new Response(
      JSON.stringify({ error: "Unable to process your request. Please try again later." }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
