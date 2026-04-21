import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { Navbar } from "@/components/landing/Navbar";
import { Loader2 } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";

const schema = z.object({
  email: z.string().trim().email("Enter a valid email").max(255),
  password: z.string().min(6, "At least 6 characters").max(100),
});

const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { signIn } = useAuth();
  const from = (location.state as { from?: Location })?.from?.pathname ?? "/dashboard";

  const [email, setEmail] = useState("demo@modelconnect.com");
  const [password, setPassword] = useState("password123");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = schema.safeParse({ email, password });
    if (!parsed.success) {
      toast.error(parsed.error.issues[0].message);
      return;
    }
    try {
      setLoading(true);
      const nextUser = await signIn(parsed.data);
      toast.success("Welcome back");
      const target = from === "/dashboard" ? (nextUser.role === "client" ? "/client-portal" : "/learn") : from;
      navigate(target, { replace: true });
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Unable to sign in");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container max-w-md pt-32 pb-20">
        <div className="text-center mb-10">
          <h1 className="font-serif text-5xl text-foreground">Welcome back</h1>
          <p className="text-muted-foreground mt-3">Sign in to continue your journey.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 bg-card p-8 rounded-3xl border border-border/60 shadow-card">
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          </div>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label htmlFor="password">Password</Label>
              <Link to="/forgot-password" className="text-xs text-primary-deep hover:underline">
                Forgot?
              </Link>
            </div>
            <Input id="password" type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} required />
          </div>
          <Button type="submit" variant="hero" size="lg" className="w-full" disabled={loading}>
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : "Sign in"}
          </Button>
          <div className="rounded-2xl bg-secondary/70 px-4 py-3 text-sm text-muted-foreground">
            Demo login included: <span className="font-medium text-foreground">demo@modelconnect.com</span> / <span className="font-medium text-foreground">password123</span>
          </div>
          <p className="text-center text-sm text-muted-foreground">
            New here?{" "}
            <Link to="/register" className="text-primary-deep font-medium hover:underline">
              Create an account
            </Link>
          </p>
        </form>
      </main>
    </div>
  );
};

export default Login;
