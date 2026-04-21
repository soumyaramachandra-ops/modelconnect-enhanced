import { Button } from "@/components/ui/button";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import heroModel from "@/assets/hero-model.jpg";

export const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-32 pb-20 overflow-hidden bg-gradient-hero">
      <div className="absolute inset-0 bg-gradient-soft opacity-50" />

      <div className="container relative z-10 grid lg:grid-cols-12 gap-12 items-center">
        {/* Copy */}
        <div className="lg:col-span-7 space-y-8 animate-fade-up">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/80 border border-border backdrop-blur-sm">
            <Sparkles className="w-3.5 h-3.5 text-primary-deep" />
            <span className="text-xs tracking-widest uppercase text-foreground/70">
              Where talent meets opportunity
            </span>
          </div>

          <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl xl:text-8xl leading-[0.95] tracking-tight text-foreground text-balance">
            Start Your
            <br />
            <span className="italic font-light text-primary-deep">Modeling</span> Journey
          </h1>

          <p className="text-lg lg:text-xl text-muted-foreground max-w-xl leading-relaxed">
            Learn from industry pros, build a portfolio that turns heads, and get
            discovered by the brands, photographers and agencies shaping fashion today.
          </p>

          <div className="flex flex-wrap gap-4 pt-2">
            <Link to="/register">
              <Button variant="hero" size="lg" className="group">
                Join as Model
                <ArrowUpRight className="transition-spring group-hover:rotate-45" />
              </Button>
            </Link>
            <Link to="/clients">
              <Button variant="outline" size="lg">
                Hire Models
              </Button>
            </Link>
          </div>

          <div className="flex items-center gap-8 pt-8 border-t border-border/60">
            <Stat value="12k+" label="Models" />
            <div className="w-px h-10 bg-border" />
            <Stat value="800+" label="Brands hiring" />
            <div className="w-px h-10 bg-border" />
            <Stat value="40+" label="Cities" />
          </div>
        </div>

        {/* Visual */}
        <div className="lg:col-span-5 relative animate-scale-in">
          <div className="relative aspect-[4/5] rounded-[2rem] overflow-hidden shadow-elegant">
            <img
              src={heroModel}
              alt="Editorial fashion model in soft warm lighting"
              className="w-full h-full object-cover"
              width={1080}
              height={1350}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-foreground/20 via-transparent to-transparent" />
          </div>

          {/* Floating cards */}
          <div className="absolute -left-4 sm:-left-8 bottom-8 bg-card/95 backdrop-blur-xl rounded-2xl p-4 shadow-card animate-float w-56 border border-border/60">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-peach" />
              <div>
                <p className="text-xs text-muted-foreground">New booking</p>
                <p className="text-sm font-medium">Vogue Editorial</p>
              </div>
            </div>
            <p className="text-xs text-primary-deep mt-3 font-medium">+ ₹2,15,000</p>
          </div>

          <div className="absolute -right-2 sm:-right-6 top-12 bg-card/95 backdrop-blur-xl rounded-2xl px-4 py-3 shadow-card border border-border/60">
            <p className="text-[10px] tracking-widest uppercase text-muted-foreground">Course progress</p>
            <p className="font-serif text-2xl text-foreground mt-1">87%</p>
            <div className="h-1 w-32 rounded-full bg-secondary mt-2 overflow-hidden">
              <div className="h-full w-[87%] bg-gradient-peach" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Stat = ({ value, label }: { value: string; label: string }) => (
  <div>
    <p className="font-serif text-3xl text-foreground">{value}</p>
    <p className="text-xs text-muted-foreground tracking-wide uppercase mt-1">{label}</p>
  </div>
);
