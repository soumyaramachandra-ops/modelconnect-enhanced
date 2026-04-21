import { useState } from "react";
import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { z } from "zod";
import { toast } from "sonner";
import { Mail, MapPin, Phone } from "lucide-react";

const schema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(255),
  message: z.string().trim().min(10, "Tell us a bit more").max(2000),
});

const Contact = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = schema.safeParse({ name, email, message });
    if (!parsed.success) return toast.error(parsed.error.issues[0].message);
    toast.success("Thanks — we'll be in touch soon.");
    setName(""); setEmail(""); setMessage("");
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-32 pb-20">
        <section className="container grid lg:grid-cols-2 gap-16 items-start max-w-6xl">
          <div>
            <p className="text-xs tracking-[0.3em] uppercase text-primary-deep mb-4">Contact</p>
            <h1 className="font-serif text-5xl md:text-6xl text-foreground text-balance">
              Let's <span className="italic font-light">talk</span>.
            </h1>
            <p className="mt-6 text-lg text-muted-foreground">
              Whether you're a model with questions or a brand looking to hire, we'd love to hear from you.
            </p>

            <div className="mt-10 space-y-5">
              <Item icon={Mail} label="Email" value="hello@modelconnect.in" />
              <Item icon={Phone} label="Phone" value="+91 98 765 43210" />
              <Item icon={MapPin} label="Studio" value="Bandra West, Mumbai" />
            </div>
          </div>

          <form onSubmit={handleSubmit} className="bg-card p-8 rounded-3xl border border-border/60 shadow-card space-y-5">
            <div className="space-y-2">
              <Label htmlFor="name">Name</Label>
              <Input id="name" value={name} onChange={(e) => setName(e.target.value)} required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="message">Message</Label>
              <Textarea id="message" rows={5} value={message} onChange={(e) => setMessage(e.target.value)} required />
            </div>
            <Button type="submit" variant="hero" size="lg" className="w-full">Send message</Button>
          </form>
        </section>
      </main>
      <Footer />
    </div>
  );
};

const Item = ({ icon: Icon, label, value }: { icon: any; label: string; value: string }) => (
  <div className="flex items-start gap-4">
    <div className="w-10 h-10 rounded-2xl bg-gradient-warm flex items-center justify-center flex-shrink-0">
      <Icon className="w-4 h-4 text-foreground" />
    </div>
    <div>
      <p className="text-xs tracking-widest uppercase text-muted-foreground">{label}</p>
      <p className="text-foreground mt-1">{value}</p>
    </div>
  </div>
);

export default Contact;
