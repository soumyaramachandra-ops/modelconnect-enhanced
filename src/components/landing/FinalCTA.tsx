import { Button } from "@/components/ui/button";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

export const FinalCTA = () => {
  return (
    <section className="py-24 bg-background">
      <div className="container">
        <div className="relative rounded-[2.5rem] overflow-hidden bg-foreground text-background p-12 md:p-20 lg:p-28">
          {/* Glow */}
          <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-gradient-peach opacity-30 blur-3xl" />
          <div className="absolute -bottom-40 -left-20 w-[28rem] h-[28rem] rounded-full bg-primary opacity-20 blur-3xl" />

          <div className="relative z-10 max-w-3xl">
            <p className="text-xs tracking-[0.3em] uppercase text-primary-glow mb-6">
              Ready when you are
            </p>
            <h2 className="font-serif text-5xl md:text-7xl leading-[1.02] text-balance">
              Your first booking is{" "}
              <span className="italic font-light text-primary">closer</span> than you think.
            </h2>
            <p className="mt-8 text-lg text-background/70 max-w-xl leading-relaxed">
              Join thousands of models and clients building their careers and brands on ModelConnect — free to start.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Link to="/register">
                <Button variant="peach" size="lg" className="group">
                  Create your profile
                  <ArrowUpRight className="transition-spring group-hover:rotate-45" />
                </Button>
              </Link>
              <Link to="/clients">
                <Button
                  variant="outline"
                  size="lg"
                  className="border-background/30 text-background hover:bg-background hover:text-foreground"
                >
                  Post a casting
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
