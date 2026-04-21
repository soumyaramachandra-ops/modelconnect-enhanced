import { Link, NavLink, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";
import { Menu, Sparkles, X } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { ThemeToggle } from "@/components/theme-toggle";

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { user, signOut } = useAuth();
  const dashboardPath = user?.role === "client" ? "/client-portal" : "/learn";
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { to: "/programs", label: "Learn" },
    { to: "/opportunities", label: "Opportunities" },
    { to: "/models", label: "Models" },
    { to: "/clients", label: "For Brands" },
    { to: "/pricing", label: "Pricing" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-smooth ${
        scrolled ? "bg-background/75 backdrop-blur-2xl border-b border-border/70 shadow-soft" : "bg-transparent"
      }`}
    >
      <nav className="container flex items-center justify-between h-20 gap-4">
        <Link to="/" className="flex items-center gap-3 group min-w-0">
          <div className="w-10 h-10 rounded-full bg-gradient-peach shadow-peach group-hover:scale-110 transition-spring" />
          <div className="min-w-0">
            <span className="block font-serif text-2xl tracking-tight text-foreground leading-none">
              Model<span className="italic font-light">Connect</span>
            </span>
            <span className="hidden sm:flex items-center gap-1.5 mt-1 text-[10px] tracking-[0.28em] uppercase text-muted-foreground">
              <Sparkles className="h-3 w-3" /> Premium talent platform
            </span>
          </div>
        </Link>

        <div className="hidden md:flex items-center gap-8 rounded-full border border-border/60 bg-background/60 px-6 py-3 backdrop-blur-md">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                `text-sm transition-smooth tracking-wide ${
                  isActive ? "text-foreground" : "text-foreground/70 hover:text-foreground"
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <ThemeToggle />
          {user ? (
            <>
              <Link to={dashboardPath} className="hidden sm:inline-flex">
                <Button variant="ghost" size="sm" className="rounded-full px-5">Dashboard</Button>
              </Link>
              <Button
                variant="hero"
                size="sm"
                className="hidden sm:inline-flex rounded-full px-5"
                onClick={async () => { await signOut(); navigate("/"); }}
              >
                Sign out
              </Button>
            </>
          ) : (
            <>
              <Link to="/login" className="hidden sm:inline-flex">
                <Button variant="ghost" size="sm" className="rounded-full px-5">Sign in</Button>
              </Link>
              <Link to="/register" className="hidden sm:inline-flex">
                <Button variant="hero" size="sm" className="rounded-full px-5">Get started</Button>
              </Link>
            </>
          )}
          <button
            aria-label="Toggle menu"
            onClick={() => setOpen(!open)}
            className="md:hidden h-11 w-11 rounded-full border border-border/60 bg-background/75 backdrop-blur-md flex items-center justify-center"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="md:hidden border-t border-border/60 bg-background/95 backdrop-blur-2xl animate-fade-in">
          <div className="container py-6 flex flex-col gap-2">
            {links.map((l) => (
              <Link key={l.to} to={l.to} onClick={() => setOpen(false)} className="rounded-2xl px-4 py-3 text-foreground/80 hover:bg-secondary transition-smooth">
                {l.label}
              </Link>
            ))}
            <div className="flex gap-3 pt-3">
              {user ? (
                <>
                  <Link to={dashboardPath} className="flex-1" onClick={() => setOpen(false)}>
                    <Button variant="ghost" className="w-full rounded-full">Dashboard</Button>
                  </Link>
                  <Button variant="hero" className="flex-1 rounded-full" onClick={async () => { setOpen(false); await signOut(); navigate("/"); }}>
                    Sign out
                  </Button>
                </>
              ) : (
                <>
                  <Link to="/login" className="flex-1" onClick={() => setOpen(false)}>
                    <Button variant="ghost" className="w-full rounded-full">Sign in</Button>
                  </Link>
                  <Link to="/register" className="flex-1" onClick={() => setOpen(false)}>
                    <Button variant="hero" className="w-full rounded-full">Get started</Button>
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
