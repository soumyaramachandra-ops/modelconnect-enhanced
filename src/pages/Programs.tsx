import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowUpRight, Camera, Footprints, Smile, Scissors, Sparkles, MessageCircle } from "lucide-react";

const programs = [
  {
    icon: Camera,
    title: "Posing techniques",
    desc: "From stillness to motion — learn body angles, hand placement, and posture that flatter every frame.",
    image: "https://images.pexels.com/photos/1852382/pexels-photo-1852382.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  {
    icon: Footprints,
    title: "Ramp walk",
    desc: "Master runway rhythm, body alignment, turns, and stage presence with catwalk-focused drills.",
    image: "https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  {
    icon: Smile,
    title: "Expressions",
    desc: "Build emotional range for editorial, beauty, and commercial shoots with camera-facing expression work.",
    image: "https://images.pexels.com/photos/1036623/pexels-photo-1036623.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  {
    icon: Sparkles,
    title: "Portfolio building",
    desc: "Plan strong test shoots, choose looks, and create a balanced book that clients remember.",
    image: "https://images.pexels.com/photos/3379942/pexels-photo-3379942.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  {
    icon: Scissors,
    title: "Grooming / styling",
    desc: "Learn beauty prep, wardrobe coordination, and on-set styling habits expected from professional talent.",
    image: "https://images.pexels.com/photos/2531734/pexels-photo-2531734.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  {
    icon: MessageCircle,
    title: "Communication / confidence",
    desc: "Practice confident introductions, direction-taking, and smooth collaboration with creative teams.",
    image: "https://images.pexels.com/photos/3812743/pexels-photo-3812743.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
];

const Programs = () => (
  <div className="min-h-screen bg-background">
    <Navbar />
    <main>
      <section className="pt-32 pb-12 bg-gradient-warm">
        <div className="container max-w-3xl">
          <p className="text-xs tracking-[0.3em] uppercase text-primary-deep mb-4">Learn modeling</p>
          <h1 className="font-serif text-5xl md:text-7xl text-foreground text-balance">
            Train like a <span className="italic font-light">professional</span>.
          </h1>
          <p className="mt-6 text-lg text-muted-foreground">
            Six structured programs taught by working pros — designed to take you from raw talent to confident, bookable model.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="container grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {programs.map((p) => (
            <div key={p.title} className="group overflow-hidden bg-card rounded-[1.75rem] border border-border/60 shadow-card hover:shadow-elegant hover:-translate-y-1 transition-smooth">
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={p.image}
                  alt={p.title}
                  className="h-full w-full object-cover transition-spring group-hover:scale-105"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/65 via-foreground/5 to-transparent" />
                <div className="absolute left-5 top-5 w-12 h-12 rounded-2xl bg-background/85 backdrop-blur-md flex items-center justify-center border border-background/50">
                  <p.icon className="w-5 h-5 text-foreground" />
                </div>
              </div>
              <div className="p-8">
                <h3 className="font-serif text-2xl text-foreground">{p.title}</h3>
                <p className="text-muted-foreground mt-3 leading-relaxed">{p.desc}</p>
                <div className="mt-6 inline-flex items-center gap-1 text-sm font-medium text-primary-deep">
                  Explore module <ArrowUpRight className="w-4 h-4" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="container pb-24">
        <div className="rounded-[2rem] bg-gradient-peach p-10 md:p-16 text-center shadow-elegant">
          <h3 className="font-serif text-3xl md:text-4xl text-primary-foreground">Be the first inside the academy.</h3>
          <p className="mt-3 text-primary-foreground/80">Programs launch with guided assignments, live practice sessions, and portfolio feedback.</p>
          <Link to="/register"><Button variant="hero" size="lg" className="mt-6">Join the waitlist</Button></Link>
        </div>
      </section>
    </main>
    <Footer />
  </div>
);

export default Programs;
