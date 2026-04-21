import { UserPlus, BookOpen, Briefcase } from "lucide-react";

const steps = [
  {
    icon: UserPlus,
    number: "01",
    title: "Create your profile",
    body: "Upload your portfolio, set your stats, and tell the world what makes you different.",
  },
  {
    icon: BookOpen,
    number: "02",
    title: "Learn the craft",
    body: "Master posing, ramp walks, expressions and styling with courses from working pros.",
  },
  {
    icon: Briefcase,
    number: "03",
    title: "Get opportunities",
    body: "Apply to real jobs, attend practice shoots, and get discovered by top brands.",
  },
];

export const HowItWorks = () => {
  return (
    <section id="how" className="py-32 bg-background">
      <div className="container">
        <div className="max-w-2xl mb-20">
          <p className="text-xs tracking-[0.3em] uppercase text-primary-deep mb-4">
            How it works
          </p>
          <h2 className="font-serif text-4xl md:text-6xl leading-[1.05] text-foreground text-balance">
            Three steps from <span className="italic font-light">aspiring</span> to{" "}
            <span className="italic font-light">booked</span>.
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-10">
          {steps.map((s, i) => (
            <div
              key={s.number}
              className="group relative bg-card rounded-3xl p-8 lg:p-10 border border-border/60 shadow-card hover:shadow-elegant transition-smooth hover:-translate-y-1"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              <div className="flex items-start justify-between mb-12">
                <div className="w-14 h-14 rounded-2xl bg-gradient-warm flex items-center justify-center group-hover:bg-gradient-peach transition-smooth">
                  <s.icon className="w-6 h-6 text-foreground group-hover:text-primary-foreground transition-smooth" />
                </div>
                <span className="font-serif text-5xl text-primary/40 group-hover:text-primary-deep transition-smooth">
                  {s.number}
                </span>
              </div>
              <h3 className="font-serif text-2xl text-foreground mb-3">{s.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{s.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
