import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { api, OpportunityRecord } from "@/lib/api";
import { MapPin, Search, Briefcase, Calendar, IndianRupee } from "lucide-react";

const fmtMoney = (n: number, c: string) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: c, maximumFractionDigits: 0 }).format(n);

const Opportunities = () => {
  const [opps, setOpps] = useState<OpportunityRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [q, setQ] = useState("");
  const [loc, setLoc] = useState("");

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true);
        const data = await api.getOpportunities({ q: q.trim(), location: loc.trim() });
        setOpps(data.items);
      } finally {
        setLoading(false);
      }
    };
    const t = setTimeout(load, 250);
    return () => clearTimeout(t);
  }, [q, loc]);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <section className="pt-32 pb-12 bg-gradient-warm">
          <div className="container">
            <p className="text-xs tracking-[0.3em] uppercase text-primary-deep mb-4">Opportunities</p>
            <h1 className="font-serif text-5xl md:text-7xl text-foreground text-balance max-w-3xl">
              Real castings. <span className="italic font-light">Real</span> bookings.
            </h1>
            <p className="mt-6 text-lg text-muted-foreground max-w-2xl">
              Apply to live jobs from brands, photographers, and agencies hiring right now.
            </p>

            <div className="mt-10 grid sm:grid-cols-[1fr_1fr_auto] gap-3 max-w-3xl">
              <div className="relative">
                <Search className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search title or category" className="pl-11 h-12 rounded-full" />
              </div>
              <div className="relative">
                <MapPin className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <Input value={loc} onChange={(e) => setLoc(e.target.value)} placeholder="Location" className="pl-11 h-12 rounded-full" />
              </div>
              <Button variant="hero" size="lg" onClick={() => { setQ(""); setLoc(""); }}>
                Clear
              </Button>
            </div>
          </div>
        </section>

        <section className="py-20">
          <div className="container">
            {loading ? (
              <div className="grid md:grid-cols-2 gap-6">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div key={i} className="h-48 rounded-3xl bg-secondary animate-pulse" />
                ))}
              </div>
            ) : opps.length === 0 ? (
              <div className="text-center py-20 max-w-md mx-auto">
                <div className="w-16 h-16 rounded-full bg-gradient-warm flex items-center justify-center mx-auto mb-6">
                  <Briefcase className="w-7 h-7 text-primary-deep" />
                </div>
                <h3 className="font-serif text-2xl text-foreground">No open opportunities yet</h3>
                <p className="text-muted-foreground mt-3">Check back soon — new castings drop weekly.</p>
                <Link to="/register">
                  <Button variant="hero" size="lg" className="mt-6">Post one as a client</Button>
                </Link>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 gap-6">
                {opps.map((o) => (
                  <article key={o._id} className="group bg-card border border-border/60 rounded-3xl p-8 shadow-card hover:shadow-elegant hover:-translate-y-1 transition-smooth">
                    <div className="flex items-start justify-between gap-4 mb-4">
                      <div>
                        <p className="text-xs tracking-widest uppercase text-primary-deep">{o.projectType.replace("_", " ")}</p>
                        <h3 className="font-serif text-2xl text-foreground mt-2">{o.title}</h3>
                      </div>
                      {(o.budgetMin || o.budgetMax) && (
                        <div className="flex items-center gap-1 text-foreground font-medium whitespace-nowrap">
                          <IndianRupee className="w-4 h-4" />
                          <span className="text-sm">
                            {o.budgetMin && o.budgetMax
                              ? `${fmtMoney(o.budgetMin, o.currency).replace("₹", "")}–${fmtMoney(o.budgetMax, o.currency).replace("₹", "")}`
                              : fmtMoney((o.budgetMin || o.budgetMax) as number, o.currency).replace("₹", "")}
                          </span>
                        </div>
                      )}
                    </div>
                    <p className="text-muted-foreground line-clamp-3">{o.description}</p>
                    <div className="mt-6 pt-6 border-t border-border/60 flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                      {o.location && (
                        <span className="inline-flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5" /> {o.location}</span>
                      )}
                      {o.applicationDeadline && (
                        <span className="inline-flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5" /> Apply by {new Date(o.applicationDeadline).toLocaleDateString("en-IN")}</span>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Opportunities;
