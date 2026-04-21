import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { Navbar } from "@/components/landing/Navbar";
import { Loader2 } from "lucide-react";
import { api } from "@/lib/api";
import { useAuth } from "@/contexts/AuthContext";

const ResetPassword = () => {
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { session } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (password.length < 6) return toast.error("At least 6 characters");
    if (!session?.access_token) return toast.error("Please sign in first to update your password.");

    try {
      setLoading(true);
      await api.resetPassword({ password }, session.access_token);
      toast.success("Password updated");
      navigate("/dashboard");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Unable to update password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container max-w-md pt-32 pb-20">
        <div className="text-center mb-10">
          <h1 className="font-serif text-5xl text-foreground">Set a new password</h1>
          <p className="text-muted-foreground mt-3">For now, password updates work after signing in.</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-5 bg-card p-8 rounded-3xl border border-border/60 shadow-card">
          <div className="space-y-2">
            <Label htmlFor="password">New password</Label>
            <Input id="password" type="password" autoComplete="new-password" value={password} onChange={(e) => setPassword(e.target.value)} required />
          </div>
          <Button type="submit" variant="hero" size="lg" className="w-full" disabled={loading}>
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : "Update password"}
          </Button>
        </form>
      </main>
    </div>
  );
};

export default ResetPassword;
