const brands = [
  "MAISON ÉLYSÉE",
  "AURUM",
  "NORDIC HOUSE",
  "STUDIO 73",
  "CIEL & CO",
  "BLANC ATELIER",
  "MARÉE",
  "VERA STUDIOS",
];

export const Brands = () => {
  return (
    <section id="brands" className="py-20 bg-background border-y border-border/60 overflow-hidden">
      <div className="container mb-10">
        <p className="text-center text-xs tracking-[0.3em] uppercase text-muted-foreground">
          Trusted by brands & studios shaping modern fashion
        </p>
      </div>

      <div className="relative w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_15%,black_85%,transparent)]">
        <div className="flex gap-16 animate-marquee whitespace-nowrap">
          {[...brands, ...brands].map((b, i) => (
            <span
              key={i}
              className="font-serif text-2xl md:text-3xl text-foreground/40 tracking-[0.2em]"
            >
              {b}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};
