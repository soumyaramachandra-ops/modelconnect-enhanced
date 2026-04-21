import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Search, ShieldCheck, Zap, Users } from "lucide-react";

const features = [
  { icon: Search, title: "Search smart", desc: "Filter by city, category, height, experience and more." },
  { icon: ShieldCheck, title: "Verified profiles", desc: "Every published model is reviewed for authenticity." },
  { icon: Zap, title: "Move fast", desc: "Post a casting in minutes, get applications the same day." },
  { icon: Users, title: "Manage your shortlist", desc: "Track applicants and message talent directly." },
];

const Clients = () => (
  <div className="min-h-screen bg-background">
    <Navbar />
    <main>
      <section className="pt-32 pb-12 bg-gradient-warm">
        <div className="container max-w-3xl">
          <p className="text-xs tracking-[0.3em] uppercase text-primary-deep mb-4">For brands & studios</p>
          <h1 className="font-serif text-5xl md:text-7xl text-foreground text-balance">
            Cast your next <span className="italic font-light">campaign</span>.
          </h1>
          <p className="mt-6 text-lg text-muted-foreground">
            India's growing community of trained, professional models — searchable, verified, ready to work.
          </p>
          <div className="flex gap-3 mt-8">
            <Link to="/register"><Button variant="hero" size="lg">Hire models</Button></Link>
            <Link to="/models"><Button variant="outline" size="lg">Browse talent</Button></Link>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f) => (
            <div key={f.title} className="bg-card rounded-3xl p-8 border border-border/60 shadow-card">
              <div className="w-12 h-12 rounded-2xl bg-gradient-warm flex items-center justify-center mb-6">
                <f.icon className="w-5 h-5 text-foreground" />
              </div>
              <h3 className="font-serif text-2xl text-foreground">{f.title}</h3>
              <p className="text-muted-foreground mt-3">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
    <Footer />
  </div>
);

export default Clients;
