import { useEffect, useState } from "react";
import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";
import { api, DashboardSummary, ModelRecord, OpportunityRecord } from "@/lib/api";
import { Briefcase, Building2, CalendarDays, Loader2, Search, Users } from "lucide-react";
import { Link } from "react-router-dom";

const ClientPortal = () => {
  const { user, session } = useAuth();
  const [summary, setSummary] = useState<DashboardSummary | null>(null);
  const [models, setModels] = useState<ModelRecord[]>([]);
  const [jobs, setJobs] = useState<OpportunityRecord[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!session?.access_token) return;
    Promise.all([
      api.dashboardSummary(session.access_token),
      api.getModels(),
      api.getOpportunities(),
    ]).then(([dashboard, modelData, jobData]) => {
      setSummary(dashboard);
      setModels(modelData.items.slice(0, 4));
      setJobs(jobData.items.slice(0, 3));
    }).finally(() => setLoading(false));
  }, [session?.access_token]);

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center"><Loader2 className="w-6 h-6 animate-spin" /></div>;
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-28 pb-20">
        <section className="container">
          <div className="rounded-[2rem] border border-border/70 bg-card shadow-card p-8 md:p-10 mb-10">
            <p className="text-xs uppercase tracking-[0.35em] text-primary-deep mb-4">Client hiring portal</p>
            <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
              <div>
                <h1 className="font-serif text-4xl md:text-6xl text-foreground text-balance">
                  Welcome, {summary?.clientProfile?.companyName || user?.name || "Client"}
                </h1>
                <p className="text-muted-foreground mt-4 max-w-2xl text-lg">
                  Review live opportunities, shortlist talent, and manage auditions from one polished dashboard.
                </p>
              </div>
              <div className="flex gap-3 flex-wrap">
                <Button asChild variant="hero" className="rounded-full"><Link to="/models">Browse models</Link></Button>
                <Button variant="outline" className="rounded-full" disabled>Post opportunity</Button>
              </div>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
            <StatCard icon={Briefcase} label="Open jobs" value={summary?.stats.opportunities ?? 0} />
            <StatCard icon={Users} label="Applicants" value={summary?.stats.applications ?? 0} />
            <StatCard icon={Building2} label="Business type" value={summary?.clientProfile?.businessType || "Client"} />
            <StatCard icon={CalendarDays} label="Location" value={summary?.clientProfile?.location || "—"} />
          </div>

          <div className="grid lg:grid-cols-[1.1fr,0.9fr] gap-8">
            <section className="rounded-[2rem] border border-border/70 bg-card shadow-card p-8">
              <div className="flex items-center justify-between gap-4 mb-6">
                <div>
                  <p className="text-xs uppercase tracking-[0.35em] text-primary-deep">Talent shortlist</p>
                  <h2 className="font-serif text-3xl text-foreground mt-2">Recommended models</h2>
                </div>
                <Search className="w-5 h-5 text-primary-deep" />
              </div>
              <div className="space-y-4">
                {models.map((model) => (
                  <div key={model._id} className="rounded-3xl border border-border/60 bg-secondary/50 p-5 flex items-center justify-between gap-4">
                    <div>
                      <h3 className="font-serif text-2xl text-foreground">{model.fullName}</h3>
                      <p className="text-sm text-muted-foreground mt-1">{model.city || "City not set"} • {model.experienceLevel || "Emerging talent"}</p>
                      <p className="text-sm text-muted-foreground mt-2">{model.categories?.join(", ") || "Fashion"}</p>
                    </div>
                    <Button variant="outline" className="rounded-full" asChild><Link to="/models">View</Link></Button>
                  </div>
                ))}
              </div>
            </section>

            <section className="rounded-[2rem] border border-border/70 bg-card shadow-card p-8">
              <p className="text-xs uppercase tracking-[0.35em] text-primary-deep">Hiring activity</p>
              <h2 className="font-serif text-3xl text-foreground mt-2 mb-6">Current opportunities</h2>
              <div className="space-y-4">
                {jobs.map((job) => (
                  <div key={job._id} className="rounded-3xl border border-border/60 bg-secondary/50 p-5">
                    <h3 className="font-serif text-2xl text-foreground">{job.title}</h3>
                    <p className="text-sm text-muted-foreground mt-2">{job.location || "Remote"} • {job.category || job.projectType}</p>
                    <p className="text-sm text-muted-foreground mt-3 line-clamp-3">{job.description}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

const StatCard = ({ icon: Icon, label, value }: { icon: any; label: string; value: number | string }) => (
  <div className="rounded-3xl border border-border/60 bg-card shadow-card p-6">
    <div className="flex items-center justify-between mb-4">
      <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground">{label}</p>
      <div className="w-10 h-10 rounded-2xl bg-gradient-warm flex items-center justify-center"><Icon className="w-4 h-4" /></div>
    </div>
    <p className="font-serif text-3xl text-foreground">{value}</p>
  </div>
);

export default ClientPortal;
