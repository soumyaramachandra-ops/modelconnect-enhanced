import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Check } from "lucide-react";

const tiers = [
  {
    name: "Starter",
    price: "Free",
    desc: "Build a profile and apply to opportunities.",
    perks: ["Public profile", "Apply to 5 jobs/month", "Browse models", "Basic learning previews"],
    cta: "Get started",
    variant: "outline" as const,
  },
  {
    name: "Pro",
    price: "₹999",
    period: "/month",
    desc: "For serious models building a career.",
    perks: ["Unlimited applications", "Priority listing", "Full learning library", "Portfolio analytics", "Direct messaging"],
    cta: "Go Pro",
    variant: "hero" as const,
    featured: true,
  },
  {
    name: "Studio",
    price: "₹4,999",
    period: "/month",
    desc: "For brands, agencies, and studios hiring talent.",
    perks: ["Unlimited job posts", "Advanced talent search", "Shortlist & manage", "Verified badge", "Dedicated support"],
    cta: "Hire talent",
    variant: "outline" as const,
  },
];

const Pricing = () => (
  <div className="min-h-screen bg-background">
    <Navbar />
    <main>
      <section className="pt-32 pb-12">
        <div className="container max-w-3xl text-center">
          <p className="text-xs tracking-[0.3em] uppercase text-primary-deep mb-4">Membership</p>
          <h1 className="font-serif text-5xl md:text-7xl text-foreground text-balance">
            Simple, <span className="italic font-light">fair</span> pricing.
          </h1>
          <p className="mt-6 text-lg text-muted-foreground">Start free. Upgrade when you're ready.</p>
        </div>
      </section>

      <section className="container pb-24">
        <div className="grid md:grid-cols-3 gap-6">
          {tiers.map((t) => (
            <div
              key={t.name}
              className={`relative rounded-3xl p-8 lg:p-10 transition-smooth flex flex-col ${
                t.featured
                  ? "bg-foreground text-background shadow-elegant scale-[1.02]"
                  : "bg-card border border-border/60 shadow-card hover:shadow-elegant"
              }`}
            >
              {t.featured && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-peach text-primary-foreground text-xs tracking-widest uppercase shadow-peach">
                  Most popular
                </span>
              )}
              <p className={`text-xs tracking-[0.3em] uppercase ${t.featured ? "text-primary-glow" : "text-primary-deep"}`}>{t.name}</p>
              <div className="mt-6 flex items-baseline gap-1">
                <span className="font-serif text-5xl">{t.price}</span>
                {t.period && <span className={t.featured ? "text-background/60" : "text-muted-foreground"}>{t.period}</span>}
              </div>
              <p className={`mt-3 ${t.featured ? "text-background/70" : "text-muted-foreground"}`}>{t.desc}</p>

              <ul className="space-y-3 mt-8 flex-1">
                {t.perks.map((p) => (
                  <li key={p} className="flex items-start gap-3 text-sm">
                    <Check className={`w-4 h-4 mt-0.5 ${t.featured ? "text-primary-glow" : "text-primary-deep"}`} />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
              <Link to="/register" className="mt-8">
                <Button
                  variant={t.featured ? "peach" : t.variant}
                  size="lg"
                  className={`w-full ${t.featured ? "" : ""}`}
                >
                  {t.cta}
                </Button>
              </Link>
            </div>
          ))}
        </div>
      </section>
    </main>
    <Footer />
  </div>
);

export default Pricing;
