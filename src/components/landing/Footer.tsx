import { Instagram, Mail, MapPin, Phone, Send } from "lucide-react";
import { Link } from "react-router-dom";

export const Footer = () => {
  const cols = [
    {
      title: "For models",
      links: [
        { label: "Create profile", to: "/register" },
        { label: "Browse jobs", to: "/opportunities" },
        { label: "Learn", to: "/programs" },
        { label: "Pricing", to: "/pricing" },
      ],
    },
    {
      title: "For clients",
      links: [
        { label: "Hire talent", to: "/clients" },
        { label: "Find models", to: "/models" },
        { label: "Post opportunities", to: "/clients" },
        { label: "Contact", to: "/contact" },
      ],
    },
    {
      title: "Company",
      links: [
        { label: "About", to: "/about" },
        { label: "Contact", to: "/contact" },
        { label: "Programs", to: "/programs" },
        { label: "Opportunities", to: "/opportunities" },
      ],
    },
  ];

  return (
    <footer className="bg-background border-t border-border/60">
      <div className="container py-20">
        <div className="rounded-[2rem] border border-border/60 bg-gradient-soft p-8 md:p-10 lg:p-12 shadow-card">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12">
            <div className="lg:col-span-4 space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-peach shadow-peach" />
                <div>
                  <span className="block font-serif text-3xl text-foreground leading-none">
                    Model<span className="italic font-light">Connect</span>
                  </span>
                  <span className="mt-1 block text-[11px] tracking-[0.25em] uppercase text-muted-foreground">
                    Learn. Build. Get booked.
                  </span>
                </div>
              </div>

              <p className="text-sm text-muted-foreground max-w-sm leading-relaxed">
                A polished career platform for models and brands — from training and portfolio building to casting calls and client connections.
              </p>

              <div className="space-y-3 text-sm text-foreground/80">
                <div className="flex items-center gap-3">
                  <Mail className="h-4 w-4 text-primary-deep" />
                  <span>hello@modelconnect.com</span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="h-4 w-4 text-primary-deep" />
                  <span>+91 98765 43210</span>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin className="h-4 w-4 text-primary-deep" />
                  <span>Bengaluru · Mumbai · Delhi</span>
                </div>
              </div>

              <div className="flex items-center gap-3 pt-2">
                <a href="#" className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border/60 bg-background hover:bg-secondary transition-smooth" aria-label="Instagram">
                  <Instagram className="h-4 w-4" />
                </a>
                <a href="#" className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border/60 bg-background hover:bg-secondary transition-smooth" aria-label="Email">
                  <Send className="h-4 w-4" />
                </a>
              </div>
            </div>

            {cols.map((c) => (
              <div key={c.title} className="lg:col-span-2">
                <p className="text-xs tracking-[0.25em] uppercase text-foreground/60 mb-5">{c.title}</p>
                <ul className="space-y-3">
                  {c.links.map((l) => (
                    <li key={l.label}>
                      <Link to={l.to} className="text-sm text-foreground/80 hover:text-primary-deep transition-smooth">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            <div className="lg:col-span-2">
              <p className="text-xs tracking-[0.25em] uppercase text-foreground/60 mb-5">Newsletter</p>
              <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                Get casting calls, portfolio tips, and launch updates in your inbox.
              </p>
              <form className="space-y-3" onSubmit={(e) => e.preventDefault()}>
                <input
                  type="email"
                  placeholder="you@email.com"
                  className="w-full rounded-full border border-border/60 bg-background px-4 py-3 text-sm outline-none placeholder:text-muted-foreground"
                />
                <button className="w-full rounded-full bg-foreground text-background text-sm font-medium py-3 hover:bg-primary-deep hover:text-primary-foreground transition-smooth">
                  Join newsletter
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-border/60">
        <div className="container py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground">© {new Date().getFullYear()} ModelConnect. All rights reserved.</p>
          <div className="flex gap-6 text-xs text-muted-foreground">
            <a href="#" className="hover:text-foreground transition-smooth">Privacy</a>
            <a href="#" className="hover:text-foreground transition-smooth">Terms</a>
            <a href="#" className="hover:text-foreground transition-smooth">Support</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
