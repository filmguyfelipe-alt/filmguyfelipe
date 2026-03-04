import AnimatedSection from "@/components/AnimatedSection";
import heroMountains from "@/assets/hero-mountains.jpg";

const ActivityFeed = () => {
  return (
    <div className="min-h-screen bg-background pt-20 relative overflow-hidden">
      <img
        src={heroMountains}
        alt=""
        className="absolute inset-0 w-full h-full object-cover"
        style={{ filter: "grayscale(100%) brightness(0.08)" }}
      />
      <div className="absolute inset-0 bg-background/80" />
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
                The activity feed is being curated. Check back soon for updates on select projects, announcements, and behind-the-scenes moments.
              </p>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
};

export default ActivityFeed;
