import { Button } from "@/components/ui/button";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

const models = [
  {
    img: "https://images.pexels.com/photos/2690323/pexels-photo-2690323.jpeg?auto=compress&cs=tinysrgb&w=1200",
    name: "Ava Laurent",
    tag: "Editorial · Mumbai",
    height: "178 cm",
  },
  {
    img: "https://images.pexels.com/photos/1680172/pexels-photo-1680172.jpeg?auto=compress&cs=tinysrgb&w=1200",
    name: "Rohan Mehta",
    tag: "Commercial · Bengaluru",
    height: "184 cm",
  },
  {
    img: "https://images.pexels.com/photos/3775534/pexels-photo-3775534.jpeg?auto=compress&cs=tinysrgb&w=1200",
    name: "Maya Fernandes",
    tag: "Fashion · Goa",
    height: "176 cm",
  },
  {
    img: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=1200",
    name: "Kiara D'Souza",
    tag: "Lifestyle · Pune",
    height: "173 cm",
  },
];

export const FeaturedModels = () => {
  return (
    <section id="models" className="py-32 bg-gradient-warm">
      <div className="container">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
          <div>
            <p className="text-xs tracking-[0.3em] uppercase text-primary-deep mb-4">
              Featured talent
            </p>
            <h2 className="font-serif text-4xl md:text-6xl leading-[1.05] text-foreground max-w-2xl text-balance">
              Faces shaping the <span className="italic font-light">next</span> chapter.
            </h2>
            <p className="mt-4 max-w-xl text-muted-foreground leading-relaxed">
              Discover polished, portfolio-ready talent with real presence, personality, and camera confidence.
            </p>
          </div>
          <Link to="/models">
            <Button variant="link" className="self-start md:self-auto group">
              Browse all models
              <ArrowUpRight className="w-4 h-4 transition-spring group-hover:rotate-45" />
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {models.map((m, i) => (
            <article
              key={m.name}
              className="group cursor-pointer"
              style={{ animationDelay: `${i * 80}ms` }}
            >
              <div className="relative aspect-[3/4] rounded-[1.75rem] overflow-hidden bg-secondary mb-4 shadow-card border border-border/50">
                <img
                  src={m.img}
                  alt={`${m.name} portfolio portrait`}
                  loading="lazy"
                  width={800}
                  height={1000}
                  className="w-full h-full object-cover transition-spring group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/65 via-transparent to-transparent opacity-70" />
                <div className="absolute bottom-0 left-0 right-0 p-5 text-background">
                  <p className="text-[11px] tracking-[0.25em] uppercase text-background/80 mb-2">
                    Featured profile
                  </p>
                  <div className="flex items-end justify-between gap-3">
                    <div>
                      <h3 className="font-serif text-2xl leading-none">{m.name}</h3>
                      <p className="text-sm text-background/80 mt-2">{m.tag}</p>
                    </div>
                    <span className="rounded-full border border-background/30 bg-background/10 px-3 py-1 text-[11px] tracking-widest uppercase backdrop-blur-sm">
                      {m.height}
                    </span>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
