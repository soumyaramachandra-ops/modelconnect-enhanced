import { useState } from "react";
import { Link } from "react-router-dom";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { Navbar } from "@/components/landing/Navbar";
import { Loader2 } from "lucide-react";
import { api } from "@/lib/api";

const schema = z.object({ email: z.string().trim().email().max(255) });

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = schema.safeParse({ email });
    if (!parsed.success) return toast.error(parsed.error.issues[0].message);

    try {
      setLoading(true);
      const data = await api.forgotPassword(parsed.data);
      setSent(true);
      toast.success(data.message);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Unable to process request");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container max-w-md pt-32 pb-20">
        <div className="text-center mb-10">
          <h1 className="font-serif text-5xl text-foreground">Reset password</h1>
          <p className="text-muted-foreground mt-3">We'll prepare a secure reset path for your account.</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-5 bg-card p-8 rounded-3xl border border-border/60 shadow-card">
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} disabled={sent} required />
          </div>
          <Button type="submit" variant="hero" size="lg" className="w-full" disabled={loading || sent}>
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : sent ? "Request received ✓" : "Send reset request"}
          </Button>
          <p className="text-center text-sm text-muted-foreground">
            <Link to="/login" className="text-primary-deep hover:underline">Back to sign in</Link>
          </p>
        </form>
      </main>
    </div>
  );
};

export default ForgotPassword;
