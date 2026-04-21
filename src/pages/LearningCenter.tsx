import { useEffect, useMemo, useState } from "react";
import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { useAuth } from "@/contexts/AuthContext";
import { api, LearningTopic } from "@/lib/api";
import { ArrowUpRight, Bookmark, CheckCircle2, Clock3, Loader2, PlayCircle, Sparkles, Youtube } from "lucide-react";
import { toast } from "sonner";

const progressMap: Record<string, number> = {
  posing: 32,
  expressions: 18,
  "ramp-walk": 40,
  "portfolio-building": 24,
  "grooming-and-styling": 15,
  communication: 12,
};

const LearningCenter = () => {
  const { user, session } = useAuth();
  const [topics, setTopics] = useState<LearningTopic[]>([]);
  const [activeSlug, setActiveSlug] = useState<string>("posing");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getLearningTopics()
      .then((data) => {
        setTopics(data.items);
        if (data.items[0]) setActiveSlug((current) => current || data.items[0].slug);
      })
      .catch((error) => toast.error(error instanceof Error ? error.message : "Unable to load lessons"))
      .finally(() => setLoading(false));
  }, [session?.access_token]);

  const activeTopic = useMemo(
    () => topics.find((topic) => topic.slug === activeSlug) || topics[0],
    [topics, activeSlug],
  );

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-28 pb-20">
        <section className="container">
          <div className="rounded-[2rem] border border-border/70 bg-gradient-peach shadow-elegant p-8 md:p-12 mb-10">
            <p className="text-xs tracking-[0.35em] uppercase text-primary-foreground/80 mb-4">Model learning dashboard</p>
            <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
              <div>
                <h1 className="font-serif text-4xl md:text-6xl text-primary-foreground text-balance">
                  Welcome back, {user?.name?.split(" ")[0] || "Model"}.
                </h1>
                <p className="text-primary-foreground/85 mt-4 max-w-2xl text-lg">
                  Continue your training journey with premium lessons on posing, expressions, ramp walk, grooming, portfolio building, and confident communication.
                </p>
              </div>
              <div className="rounded-3xl bg-background/80 backdrop-blur-md p-5 min-w-[260px]">
                <p className="text-xs uppercase tracking-widest text-muted-foreground">Current path</p>
                <h3 className="font-serif text-2xl mt-2 text-foreground">Model Mastery Track</h3>
                <Progress className="mt-4 h-2" value={34} />
                <p className="text-sm text-muted-foreground mt-3">You are 34% through your core skill journey.</p>
              </div>
            </div>
          </div>

          {loading ? (
            <div className="min-h-[50vh] flex items-center justify-center"><Loader2 className="w-6 h-6 animate-spin" /></div>
          ) : (
            <div className="grid lg:grid-cols-[360px,1fr] gap-8">
              <aside className="space-y-4">
                {topics.map((topic) => {
                  const value = progressMap[topic.slug] ?? 0;
                  const active = activeSlug === topic.slug;
                  return (
                    <button
                      key={topic.slug}
                      onClick={() => setActiveSlug(topic.slug)}
                      className={`w-full text-left rounded-[1.75rem] border p-5 transition-smooth ${active ? "bg-card border-primary-deep/60 shadow-elegant" : "bg-card/70 border-border/60 hover:border-primary-deep/40 hover:-translate-y-1"}`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground">{topic.level}</p>
                          <h3 className="font-serif text-2xl text-foreground mt-2">{topic.title}</h3>
                        </div>
                        <Sparkles className="w-5 h-5 text-primary-deep" />
                      </div>
                      <p className="text-sm text-muted-foreground mt-3 leading-relaxed">{topic.description}</p>
                      <div className="flex items-center justify-between text-xs text-muted-foreground mt-4">
                        <span>{topic.duration}</span>
                        <span>{topic.modules.length} modules</span>
                      </div>
                      <Progress className="mt-3 h-2" value={value} />
                    </button>
                  );
                })}
              </aside>

              {activeTopic && (
                <section className="space-y-6">
                  <div className="rounded-[2rem] border border-border/70 bg-card shadow-card p-8">
                    <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                      <div>
                        <p className="text-xs uppercase tracking-[0.35em] text-primary-deep">Active lesson</p>
                        <h2 className="font-serif text-4xl text-foreground mt-3">{activeTopic.title}</h2>
                        <p className="text-muted-foreground mt-3 max-w-2xl">{activeTopic.description}</p>
                      </div>
                      <div className="flex gap-3">
                        <Button variant="outline" className="rounded-full"><Bookmark className="w-4 h-4" /> Save</Button>
                        <Button variant="hero" className="rounded-full"><PlayCircle className="w-4 h-4" /> Start learning</Button>
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6 mt-8">
                      <div className="rounded-3xl bg-secondary/60 p-6 border border-border/60">
                        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4"><Clock3 className="w-4 h-4" /> Estimated duration: {activeTopic.duration}</div>
                        <h3 className="font-serif text-2xl text-foreground mb-4">Lesson modules</h3>
                        <ul className="space-y-3">
                          {activeTopic.modules.map((module, index) => (
                            <li key={module} className="flex gap-3 text-sm md:text-base text-foreground">
                              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gradient-warm text-xs font-medium">{index + 1}</span>
                              <span>{module}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="rounded-3xl bg-secondary/60 p-6 border border-border/60">
                        <h3 className="font-serif text-2xl text-foreground mb-4">Practice checklist</h3>
                        <ul className="space-y-3">
                          {activeTopic.checklist.map((item) => (
                            <li key={item} className="flex gap-3 text-sm md:text-base text-foreground">
                              <CheckCircle2 className="w-5 h-5 text-primary-deep mt-0.5 shrink-0" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                        <div className="mt-6 rounded-2xl border border-border/60 bg-background/70 p-4">
                          <p className="text-xs uppercase tracking-widest text-muted-foreground">Recommended next</p>
                          <p className="mt-2 font-medium text-foreground">Complete all modules, then continue to {topics[(topics.findIndex((t) => t.slug === activeTopic.slug) + 1) % topics.length]?.title || 'the next track'}.</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-[2rem] border border-border/70 bg-card shadow-card p-8">
                    <div className="flex items-center justify-between gap-4 mb-6">
                      <div>
                        <p className="text-xs uppercase tracking-[0.35em] text-primary-deep">Video resources</p>
                        <h3 className="font-serif text-3xl text-foreground mt-2">Topic-based YouTube lessons</h3>
                      </div>
                      <Youtube className="w-6 h-6 text-primary-deep" />
                    </div>
                    <div className="grid md:grid-cols-2 gap-5">
                      {activeTopic.videos.map((video) => (
                        <article key={video.url} className="rounded-3xl border border-border/60 bg-secondary/50 p-6">
                          <p className="font-serif text-2xl text-foreground">{video.title}</p>
                          <p className="text-muted-foreground mt-3">{video.whyWatch}</p>
                          <Button asChild variant="peach" className="mt-5 rounded-full">
                            <a href={video.url} target="_blank" rel="noreferrer">
                              Watch on YouTube <ArrowUpRight className="w-4 h-4" />
                            </a>
                          </Button>
                        </article>
                      ))}
                    </div>
                  </div>
                </section>
              )}
            </div>
          )}
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default LearningCenter;
