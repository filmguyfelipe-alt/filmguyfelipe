import { Heart, MessageCircle, Share2 } from "lucide-react";
import { motion } from "framer-motion";
import AnimatedSection from "@/components/AnimatedSection";
import weddingImg from "@/assets/portfolio-wedding.jpg";
import droneImg from "@/assets/portfolio-drone.jpg";
import snowboardImg from "@/assets/portfolio-snowboard.jpg";

interface Post {
  id: number;
  type: "photo" | "video" | "text";
  content: string;
  image?: string;
  videoUrl?: string;
  date: string;
  likes: number;
}

const posts: Post[] = [
  {
    id: 1,
    type: "photo",
    content: "Behind the scenes from this weekend's wedding shoot. Golden hour magic ✨",
    image: weddingImg,
    date: "Feb 28, 2026",
    likes: 47,
  },
  {
    id: 2,
    type: "text",
    content: "Excited to announce I'm now offering 4K aerial videography packages! FAA Part 107 certified and ready to capture your project from above. DM for details or check out the Services page.",
    date: "Feb 25, 2026",
    likes: 32,
  },
  {
    id: 3,
    type: "photo",
    content: "Drone shot from yesterday's session over the lake. This state never stops amazing me.",
    image: droneImg,
    date: "Feb 20, 2026",
    likes: 61,
  },
  {
    id: 4,
    type: "text",
    content: "New gear day! Just picked up the Sony FX30 — can't wait to put it through its paces on the next motocross shoot. Stay tuned for some test footage.",
    date: "Feb 15, 2026",
    likes: 28,
  },
  {
    id: 5,
    type: "photo",
    content: "Throwback to last season's snowboard edit. Hitting the slopes again soon 🏔️",
    image: snowboardImg,
    date: "Feb 10, 2026",
    likes: 55,
  },
];

const ActivityFeed = () => {
  return (
    <div className="min-h-screen bg-background pt-20">
      <section className="section-padding">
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

          <div className="space-y-6">
            {posts.map((post, i) => (
              <AnimatedSection key={post.id} delay={i * 0.08}>
                <motion.article
                  className="border border-border p-6 md:p-8 hover:border-foreground/20 transition-colors duration-500"
                  whileHover={{ y: -2 }}
                  transition={{ duration: 0.3 }}
                >
                  <p className="text-[10px] tracking-[0.3em] uppercase text-muted-foreground font-body mb-4">
                    {post.date}
                  </p>

                  {post.image && (
                    <div className="overflow-hidden mb-6 -mx-6 md:-mx-8">
                      <img
                        src={post.image}
                        alt="Post"
                        className="w-full aspect-video object-cover"
                        style={{ filter: "grayscale(80%)" }}
                      />
                    </div>
                  )}

                  <p className="text-sm text-muted-foreground font-body leading-relaxed mb-6">
                    {post.content}
                  </p>

                  <div className="flex items-center gap-6 text-muted-foreground">
                    <button className="flex items-center gap-2 text-xs font-body hover:text-[hsl(var(--purple-accent))] transition-colors">
                      <Heart size={14} /> {post.likes}
                    </button>
                    <button className="flex items-center gap-2 text-xs font-body hover:text-foreground transition-colors">
                      <MessageCircle size={14} />
                    </button>
                    <button className="flex items-center gap-2 text-xs font-body hover:text-foreground transition-colors">
                      <Share2 size={14} />
                    </button>
                  </div>
                </motion.article>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default ActivityFeed;
