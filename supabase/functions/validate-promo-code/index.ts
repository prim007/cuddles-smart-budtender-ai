import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

import { rateLimitResponse } from "../_shared/rate-limit.ts";

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  // Prevent brute-force enumeration of promo codes.
  const rl = rateLimitResponse(req, { scope: "validate-promo-code", max: 10, windowMs: 60_000 }, corsHeaders);
  if (rl) return rl;



  try {
    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const supabaseServiceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const supabase = createClient(supabaseUrl, supabaseServiceKey);

    const { code, action } = await req.json();

    // Every check requires the signed-in owner of the code, so nobody can
    // probe other customers' codes or learn whether they are unused.
    const authHeader = req.headers.get("Authorization") || "";
    const token = authHeader.replace("Bearer ", "").trim();
    if (!token) {
      return new Response(
        JSON.stringify({ valid: false, error: "Please sign in to check your promo code" }),
        { status: 401, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }
    const authClient = createClient(supabaseUrl, Deno.env.get("SUPABASE_ANON_KEY")!);
    // Ownership comes from the account's own confirmed email address, read
    // from the auth server rather than from anything the caller sends.
    const { data: userData, error: userError } = await authClient.auth.getUser(token);
    const user = userData?.user;
    const callerEmail = String(user?.email ?? "").toLowerCase().trim();
    if (userError || !user?.id || !callerEmail) {
      return new Response(
        JSON.stringify({ valid: false, error: "Invalid or expired session" }),
        { status: 401, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }
    if (!user.email_confirmed_at) {
      return new Response(
        JSON.stringify({ valid: false, error: "Please confirm your email address before using a promo code" }),
        { status: 403, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    if (!code || typeof code !== "string") {
      return new Response(
        JSON.stringify({ valid: false, error: "Promo code is required" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const sanitizedCode = code.trim().toUpperCase();

    // Validate format: must start with CUDDLES-
    if (!sanitizedCode.startsWith("CUDDLES-") || sanitizedCode.length !== 16) {
      return new Response(
        JSON.stringify({ valid: false, error: "Invalid promo code format" }),
        { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Look up the code
    const { data: lead, error: lookupError } = await supabase
      .from("email_leads")
      .select("id, promo_code, used, used_at, email")
      .eq("promo_code", sanitizedCode)
      .maybeSingle();

    if (lookupError) {
      console.error("DB lookup error:", lookupError);
      throw new Error("Database error during validation");
    }

    // Code not found, or it belongs to a different address. The stored address
    // must equal the caller's confirmed address exactly (no pattern matching),
    // and both cases give the same reply so codes cannot be probed.
    if (!lead || String(lead.email ?? "").toLowerCase().trim() !== callerEmail) {
      return new Response(
        JSON.stringify({ valid: false, error: "Promo code not found" }),
        { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Already used
    if (lead.used) {
      return new Response(
        JSON.stringify({
          valid: false,
          error: "This promo code has already been used",
        }),
        { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Action: "validate" just checks, "redeem" marks as used
    if (action === "redeem") {
      const { data: redeemed, error: updateError } = await supabase
        .from("email_leads")
        .update({ used: true, used_at: new Date().toISOString() })
        .eq("id", lead.id)
        .eq("email", lead.email)
        .eq("used", false)
        .select("id");

      if (updateError) {
        console.error("Failed to redeem code:", updateError);
        throw new Error("Failed to redeem promo code");
      }
      // A second request that raced this one finds nothing left to redeem.
      if (!redeemed?.length) {
        return new Response(
          JSON.stringify({ valid: false, error: "This promo code has already been used" }),
          { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }

      return new Response(
        JSON.stringify({
          valid: true,
          discount_percent: 15,
          redeemed: true,
          message: "Promo code redeemed successfully!",
        }),
        { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Default: validate only
    return new Response(
      JSON.stringify({
        valid: true,
        discount_percent: 15,
        redeemed: false,
        message: "Promo code is valid",
      }),
      { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (error) {
    console.error("Error validating promo code:", error);
    return new Response(
      JSON.stringify({ valid: false, error: "An internal error occurred" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
