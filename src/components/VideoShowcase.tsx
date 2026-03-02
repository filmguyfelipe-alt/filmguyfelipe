import { Play } from "lucide-react";
import AnimatedSection from "./AnimatedSection";

const VideoShowcase = () => {
  return (
    <section className="section-padding bg-card">
      <div className="max-w-7xl mx-auto">
        <AnimatedSection>
          <p className="text-xs tracking-[0.4em] text-muted-foreground mb-4 font-body uppercase">
            Showreel
          </p>
          <h2 className="text-4xl md:text-6xl font-bold mb-4 leading-[0.9]">
            Latest
            <br />
            <span className="text-foreground/50">Work</span>
          </h2>
          <div className="w-16 h-px bg-foreground/30 mb-12" />
        </AnimatedSection>

        <AnimatedSection delay={0.2}>
          <div className="relative aspect-video border border-border overflow-hidden bg-background">
            {/* Replace the src below with your video URL */}
            {/* <video
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-full object-cover"
              src="/your-video.mp4"
            /> */}

            {/* Placeholder until you add a video */}
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <div className="w-20 h-20 border-2 border-foreground/30 rounded-full flex items-center justify-center mb-6 hover:border-[hsl(var(--purple-accent))] transition-colors duration-500 cursor-pointer">
                <Play size={32} className="text-foreground/50 ml-1" />
              </div>
              <p className="text-xs tracking-[0.3em] uppercase text-muted-foreground font-body">
                Add your showreel video here
              </p>
              <p className="text-[10px] text-muted-foreground/50 font-body mt-2">
                Uncomment the video tag in VideoShowcase.tsx and add your video URL
              </p>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default VideoShowcase;
