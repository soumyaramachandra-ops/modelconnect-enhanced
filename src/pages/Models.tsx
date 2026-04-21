import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { api, ModelRecord } from "@/lib/api";
import { MapPin, Search, Sparkles } from "lucide-react";

const Models = () => {
  const [models, setModels] = useState<ModelRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [q, setQ] = useState("");
  const [city, setCity] = useState("");

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true);
        const data = await api.getModels({ q: q.trim(), city: city.trim() });
        setModels(data.items);
      } finally {
        setLoading(false);
      }
    };
    const t = setTimeout(load, 250);
    return () => clearTimeout(t);
  }, [q, city]);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <section className="pt-32 pb-12 bg-gradient-warm">
          <div className="container">
            <p className="text-xs tracking-[0.3em] uppercase text-primary-deep mb-4">Talent directory</p>
            <h1 className="font-serif text-5xl md:text-7xl text-foreground text-balance max-w-3xl">
              Discover models <span className="italic font-light">ready</span> to work.
            </h1>
            <p className="mt-6 text-lg text-muted-foreground max-w-2xl">
              Browse verified, professional models across India and beyond. Filter by city and craft.
            </p>

            <div className="mt-10 grid sm:grid-cols-[1fr_1fr_auto] gap-3 max-w-3xl">
              <div className="relative">
                <Search className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by name" className="pl-11 h-12 rounded-full" />
              </div>
              <div className="relative">
                <MapPin className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <Input value={city} onChange={(e) => setCity(e.target.value)} placeholder="City (e.g. Mumbai)" className="pl-11 h-12 rounded-full" />
              </div>
              <Button variant="hero" size="lg" onClick={() => { setQ(""); setCity(""); }}>
                Clear
              </Button>
            </div>
          </div>
        </section>

        <section className="py-20 bg-background">
          <div className="container">
            {loading ? (
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                {Array.from({ length: 8 }).map((_, i) => (
                  <div key={i} className="aspect-[3/4] rounded-2xl bg-secondary animate-pulse" />
                ))}
              </div>
            ) : models.length === 0 ? (
              <EmptyState />
            ) : (
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
                {models.map((m) => (
                  <article key={m._id} className="group cursor-pointer">
                    <div className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-secondary mb-4 shadow-card">
                      {m.profileImageUrl ? (
                        <img src={m.profileImageUrl} alt={m.fullName} loading="lazy" className="w-full h-full object-cover transition-spring group-hover:scale-105" />
                      ) : (
                        <div className="w-full h-full bg-gradient-warm flex items-center justify-center">
                          <span className="font-serif text-5xl text-foreground/30">{m.fullName.charAt(0)}</span>
                        </div>
                      )}
                    </div>
                    <h3 className="font-serif text-xl text-foreground">{m.fullName}</h3>
                    <p className="text-sm text-muted-foreground mt-0.5">
                      {m.city ?? "Location coming soon"}
                      {m.heightCm ? ` · ${m.heightCm} cm` : ""}
                    </p>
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

const EmptyState = () => (
  <div className="text-center py-20 max-w-md mx-auto">
    <div className="w-16 h-16 rounded-full bg-gradient-warm flex items-center justify-center mx-auto mb-6">
      <Sparkles className="w-7 h-7 text-primary-deep" />
    </div>
    <h3 className="font-serif text-2xl text-foreground">No models yet</h3>
    <p className="text-muted-foreground mt-3">
      Be the first to publish a profile and get discovered.
    </p>
    <Link to="/register">
      <Button variant="hero" size="lg" className="mt-6">Create profile</Button>
    </Link>
  </div>
);

export default Models;
