import { useState } from "react";
import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { BadgeCheck, CheckCircle2, Megaphone, MessageCircleOff, Tag } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import SEO from "@/components/SEO";
import Footer from "@/components/Footer";
import { SPONSOR_OFFER } from "@/data/sponsors";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(100),
  email: z.string().trim().email("Please enter a valid email").max(255),
  company: z.string().trim().min(2, "Please enter your business name").max(100),
  phone: z.string().trim().max(20).optional(),
  siteUrl: z.string().trim().max(200).optional(),
  story: z.string().trim().min(20, "Tell us a little more (at least 20 characters)").max(1500),
  hpExtra: z.string().optional(), // hidden anti-spam box; never blocks validation, so a browser that auto-fills it cannot make the form refuse silently
});
type FormData = z.infer<typeof schema>;

const Advertise = () => {
  const [loadedAt] = useState(Date.now());
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [problem, setProblem] = useState<string | null>(null);
  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({ resolver: zodResolver(schema) });

  const onSubmit = async (d: FormData) => {
    setProblem(null);
    if (d.hpExtra) return setSent(true);
    if (Date.now() - loadedAt < 3000) return setProblem("Please take a moment to fill in the form.");
    setSending(true);
    const message = [`[Sponsorship enquiry]`, d.siteUrl ? `Website: ${d.siteUrl}` : null, d.story].filter(Boolean).join("\n");
    try {
      const { error } = await supabase.from("demo_requests").insert({
        name: d.name,
        email: d.email.toLowerCase(),
        company: d.company,
        phone: d.phone || null,
        store_count: "sponsor",
        current_systems: "Sponsorship enquiry",
        message,
      });
      if (error) throw error;
      supabase.functions
        .invoke("send-demo-email", {
          body: { name: d.name, email: d.email.toLowerCase(), company: d.company, phone: d.phone || null, message },
        })
        .catch(() => undefined);
      setSent(true);
    } catch {
      setProblem("Something went wrong sending your request. Please try again.");
    } finally {
      setSending(false);
    }
  };

  const points = [
    { icon: Megaphone, title: "One sponsor at a time", text: "Your business is the only sponsor shown, on every article on the Cuddles blog." },
    { icon: Tag, title: `${SPONSOR_OFFER.price} for ${SPONSOR_OFFER.period}`, text: "Introductory price. Your name, a short line, an optional logo and a link to your website." },
    { icon: BadgeCheck, title: "Clearly labelled", text: "The space is always marked \"Sponsored\", so readers know it is a paid placement." },
    { icon: MessageCircleOff, title: "Never inside chat answers", text: "Cuddles' advice stays independent. Sponsors appear on the blog only." },
  ];

  return (
    <div className="min-h-screen bg-background">
      <SEO
        title="Advertise on Cuddles AI | Sponsor the Plant Blog"
        description={`Put your nursery, garden shop or plant-care brand in front of Cuddles AI blog readers. One clearly labelled sponsor space, ${SPONSOR_OFFER.price} for ${SPONSOR_OFFER.period}.`}
        url="/advertise"
      />
      <main className="container mx-auto max-w-3xl px-4 pt-28 pb-16 space-y-10">
        <header className="space-y-3 text-center">
          <Megaphone className="w-10 h-10 mx-auto text-primary" />
          <h1 className="text-3xl md:text-4xl font-display font-bold">Advertise with Cuddles</h1>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Sponsor the Cuddles blog and put your nursery, garden shop or plant-care brand in front of people
            reading about plants in South Africa.
          </p>
        </header>

        <section aria-label="What you get" className="grid gap-4 sm:grid-cols-2">
          {points.map(({ icon: Icon, title, text }) => (
            <Card key={title} className="p-5 space-y-2">
              <Icon className="w-5 h-5 text-primary" />
              <h2 className="font-display text-lg font-semibold">{title}</h2>
              <p className="text-sm text-muted-foreground">{text}</p>
            </Card>
          ))}
        </section>

        <section className="space-y-2 text-sm text-muted-foreground">
          <h2 className="font-display text-lg font-semibold text-foreground">What we accept</h2>
          <p>
            Nurseries, garden and grow supplies, plant-care products, books, courses and related services. We review
            every sponsor before it goes live. We don't run adverts that sell cannabis, make health or medical
            claims, or target under-18s.
          </p>
          <p>
            We don't promise sales or a number of clicks. Ask in your message and we'll share our current reader
            numbers before you decide.
          </p>
        </section>

        {sent ? (
          <Card className="p-8 text-center space-y-4">
            <CheckCircle2 className="w-10 h-10 mx-auto text-primary" />
            <h2 className="text-xl font-semibold">Thanks — we've got your enquiry</h2>
            <p className="text-sm text-muted-foreground">We'll reply by email about your sponsor space.</p>
          </Card>
        ) : (
          <Card className="p-6 md:p-8">
            <h2 className="font-display text-xl font-semibold mb-5">Ask about the sponsor space</h2>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
              {[
                { id: "name", label: "Your name *", type: "text" },
                { id: "email", label: "Email *", type: "email" },
                { id: "company", label: "Business name *", type: "text" },
                { id: "siteUrl", label: "Business website or social page", type: "text" },
                { id: "phone", label: "Phone (optional)", type: "tel" },
              ].map((f) => (
                <div key={f.id}>
                  <Label htmlFor={f.id}>{f.label}</Label>
                  <Input id={f.id} type={f.type} className="mt-2" {...register(f.id as keyof FormData)} />
                  {errors[f.id as keyof FormData] && (
                    <p className="text-sm text-destructive mt-1">{errors[f.id as keyof FormData]?.message}</p>
                  )}
                </div>
              ))}
              <div>
                <Label htmlFor="story">What would you like to promote? *</Label>
                <Textarea
                  id="story"
                  className="mt-2 min-h-[120px]"
                  placeholder="What you sell, who it's for, and when you'd like to start…"
                  {...register("story")}
                />
                {errors.story && <p className="text-sm text-destructive mt-1">{errors.story.message}</p>}
              </div>
              <div className="absolute -left-[9999px] -top-[9999px]" aria-hidden="true">
                <Label htmlFor="hp-extra">Leave this empty</Label>
                <Input id="hp-extra" tabIndex={-1} autoComplete="off" data-lpignore="true" data-1p-ignore data-form-type="other" {...register("hpExtra")} />
              </div>
              {problem && <p className="text-sm text-destructive">{problem}</p>}
              <Button type="submit" className="w-full" disabled={sending}>
                {sending ? "Sending…" : "Send enquiry"}
              </Button>
              <p className="text-xs text-muted-foreground">
                We only use these details to reply to your enquiry. See our{" "}
                <Link to="/privacy-policy" className="underline underline-offset-4">Privacy Policy</Link>.
              </p>
            </form>
          </Card>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default Advertise;
