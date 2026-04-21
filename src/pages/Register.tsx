import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { Navbar } from "@/components/landing/Navbar";
import { Loader2, Sparkles, Building2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { useAuth } from "@/contexts/AuthContext";

const schema = z.object({
  displayName: z.string().trim().min(2, "Name too short").max(80),
  email: z.string().trim().email().max(255),
  password: z.string().min(6, "At least 6 characters").max(100),
});

type Role = "model" | "client";

const Register = () => {
  const navigate = useNavigate();
  const { signUp } = useAuth();
  const [role, setRole] = useState<Role>("model");
  const [displayName, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = schema.safeParse({ displayName, email, password });
    if (!parsed.success) {
      toast.error(parsed.error.issues[0].message);
      return;
    }

    try {
      setLoading(true);
      const nextUser = await signUp({
        name: parsed.data.displayName,
        email: parsed.data.email,
        password: parsed.data.password,
        role,
      });
      toast.success("Account created — welcome to ModelConnect");
      navigate(nextUser.role === "client" ? "/client-portal" : "/learn", { replace: true });
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Unable to create account");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container max-w-lg pt-32 pb-20">
        <div className="text-center mb-10">
          <h1 className="font-serif text-5xl text-foreground">Join ModelConnect</h1>
          <p className="text-muted-foreground mt-3">Create your free account in under a minute.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6 bg-card p-8 rounded-3xl border border-border/60 shadow-card">
          <div className="space-y-3">
            <Label>I am a…</Label>
            <div className="grid grid-cols-2 gap-3">
              <RoleCard active={role === "model"} onClick={() => setRole("model")} icon={Sparkles} title="Model" desc="Learn, build a portfolio, get booked." />
              <RoleCard active={role === "client"} onClick={() => setRole("client")} icon={Building2} title="Client" desc="Brand, agency, photographer hiring talent." />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="displayName">Full name</Label>
            <Input id="displayName" value={displayName} onChange={(e) => setName(e.target.value)} required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <Input id="password" type="password" autoComplete="new-password" value={password} onChange={(e) => setPassword(e.target.value)} required />
            <p className="text-xs text-muted-foreground">At least 6 characters.</p>
          </div>

          <Button type="submit" variant="hero" size="lg" className="w-full" disabled={loading}>
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : "Create account"}
          </Button>

          <p className="text-center text-sm text-muted-foreground">
            Already a member?{" "}
            <Link to="/login" className="text-primary-deep font-medium hover:underline">
              Sign in
            </Link>
          </p>
        </form>
      </main>
    </div>
  );
};

const RoleCard = ({ active, onClick, icon: Icon, title, desc }: { active: boolean; onClick: () => void; icon: any; title: string; desc: string }) => (
  <button
    type="button"
    onClick={onClick}
    className={cn(
      "text-left p-4 rounded-2xl border transition-smooth",
      active ? "border-primary-deep bg-accent/40 shadow-soft" : "border-border bg-background hover:border-primary-deep/50",
    )}
  >
    <div className="w-11 h-11 rounded-2xl bg-gradient-warm flex items-center justify-center mb-4">
      <Icon className="w-5 h-5 text-foreground" />
    </div>
    <h3 className="font-serif text-xl text-foreground">{title}</h3>
    <p className="text-sm text-muted-foreground mt-1">{desc}</p>
  </button>
);

export default Register;
