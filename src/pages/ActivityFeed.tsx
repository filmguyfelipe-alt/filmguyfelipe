import AnimatedSection from "@/components/AnimatedSection";

const ActivityFeed = () => {
  return (
    <div className="min-h-screen bg-background pt-20 relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 opacity-40 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.05),_transparent_60%),_radial-gradient(circle_at_bottom,_rgba(255,255,255,0.06),_transparent_60%)]" />
      <section className="section-padding relative z-10">
        <div className="max-w-3xl mx-auto">
          <AnimatedSection>
            <p className="text-xs tracking-[0.4em] text-muted-foreground mb-4 font-body uppercase">
              Updates
            </p>
            <h1 className="text-5xl md:text-7xl font-bold mb-4 leading-[0.85]">
              Activity
              <br />
              <span className="text-foreground/50">Feed</span>
            </h1>
            <div className="w-16 h-px bg-foreground/30 mb-16" />
          </AnimatedSection>

          <AnimatedSection delay={0.15}>
            <div className="border border-border p-8 md:p-10 bg-card/60 backdrop-blur-sm">
              <p className="text-sm text-muted-foreground font-body leading-relaxed">
                The activity feed is being curated to showcase select projects, announcements, and
                behind-the-scenes moments. Check back soon for a clean, focused stream of updates.
              </p>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
};

export default ActivityFeed;
