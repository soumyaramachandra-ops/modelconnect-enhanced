import { Quote } from "lucide-react";

const items = [
  {
    quote:
      "Within three months I went from zero portfolio to shooting a campaign for a brand I'd followed for years. The courses are the real deal.",
    name: "Elena Vasquez",
    role: "Model · Barcelona",
  },
  {
    quote:
      "We've cast every model for our SS25 lookbook through ModelConnect. The talent quality and turnaround are unmatched.",
    name: "Lukas Behr",
    role: "Creative Director, Maison Élysée",
  },
  {
    quote:
      "The walk and posing courses fixed habits no agency had ever pointed out. I book consistently now.",
    name: "Naomi Park",
    role: "Model · Seoul",
  },
];

export const Testimonials = () => {
  return (
    <section className="py-32 bg-background">
      <div className="container">
        <div className="max-w-2xl mb-16">
          <p className="text-xs tracking-[0.3em] uppercase text-primary-deep mb-4">
            Voices
          </p>
          <h2 className="font-serif text-4xl md:text-6xl leading-[1.05] text-foreground text-balance">
            From the people <span className="italic font-light">building</span> careers here.
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {items.map((t, i) => (
            <figure
              key={i}
              className="bg-gradient-warm rounded-3xl p-8 lg:p-10 border border-border/40 hover:shadow-elegant transition-smooth flex flex-col"
            >
              <Quote className="w-8 h-8 text-primary-deep/60 mb-6" />
              <blockquote className="font-serif text-xl lg:text-2xl leading-snug text-foreground flex-1">
                "{t.quote}"
              </blockquote>
              <figcaption className="mt-8 pt-6 border-t border-foreground/10">
                <p className="font-medium text-foreground">{t.name}</p>
                <p className="text-sm text-muted-foreground mt-0.5">{t.role}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
};
