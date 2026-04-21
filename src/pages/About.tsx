import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";

const About = () => (
  <div className="min-h-screen bg-background">
    <Navbar />
    <main className="pt-32 pb-20">
      <section className="container max-w-3xl">
        <p className="text-xs tracking-[0.3em] uppercase text-primary-deep mb-4">About</p>
        <h1 className="font-serif text-5xl md:text-7xl text-foreground text-balance">
          Built for the <span className="italic font-light">next</span> generation of talent.
        </h1>
        <div className="prose prose-lg mt-10 text-muted-foreground space-y-6 leading-relaxed">
          <p>
            ModelConnect is a home for aspiring models in India and across the world — a place to learn the craft properly,
            build a portfolio that actually opens doors, and connect directly with the brands, photographers, and agencies hiring right now.
          </p>
          <p>
            We started ModelConnect because the modeling industry shouldn't be a black box. Talent is everywhere; access is not. Our mission is to flatten that, with structured learning, real opportunities, and a community that lifts each other up.
          </p>
          <p>
            Whether you're shooting your first test or booking editorial work, you belong here.
          </p>
        </div>
      </section>
    </main>
    <Footer />
  </div>
);

export default About;
