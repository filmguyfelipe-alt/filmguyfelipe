import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import weddingImg from "@/assets/portfolio-wedding.jpg";
import motocrossImg from "@/assets/portfolio-motocross.jpg";
import snowboardImg from "@/assets/portfolio-snowboard.jpg";
import droneImg from "@/assets/portfolio-drone.jpg";
import familyImg from "@/assets/portfolio-family.jpg";
import travelImg from "@/assets/portfolio-travel.jpg";
import AnimatedSection from "@/components/AnimatedSection";

const categories = [
  "All",
  "Weddings",
  "Motocross",
  "Ski & Snowboard",
  "Family & Portraits",
  "Travel",
  "Drone Work",
];

const portfolioItems = [
  { title: "Golden Hour Wedding", image: weddingImg, category: "Weddings", description: "Capturing love in warm light" },
  { title: "Track Day", image: motocrossImg, category: "Motocross", description: "High-speed action photography" },
  { title: "Powder Day", image: snowboardImg, category: "Ski & Snowboard", description: "Fresh tracks in the backcountry" },
  { title: "Mountain Aerials", image: droneImg, category: "Drone Work", description: "Drone footage of mountain roads" },
  { title: "Fall Family Session", image: familyImg, category: "Family & Portraits", description: "Candid family moments" },
  { title: "European Streets", image: travelImg, category: "Travel", description: "Exploring old-world architecture" },
];

const Portfolio = () => {
  const [active, setActive] = useState("All");

  const filtered =
    active === "All"
      ? portfolioItems
      : portfolioItems.filter((item) => item.category === active);

  return (
    <div className="min-h-screen bg-background pt-20">
      <section className="section-padding">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection>
            <p className="text-xs tracking-[0.4em] text-muted-foreground mb-4 font-body uppercase">
              My Work
            </p>
            <h1 className="text-5xl md:text-7xl font-bold mb-4 leading-[0.85]">
              Port
              <span className="text-foreground/50">folio</span>
            </h1>
            <div className="w-16 h-px bg-foreground/30 mb-12" />
          </AnimatedSection>

          {/* Category Filter */}
          <AnimatedSection delay={0.15}>
            <div className="flex flex-wrap gap-2 mb-14">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActive(cat)}
                  className={`text-[10px] tracking-[0.25em] uppercase font-body px-5 py-2.5 border transition-all duration-300 ${
                    active === cat
                      ? "bg-foreground text-background border-foreground"
                      : "border-border text-muted-foreground hover:text-foreground hover:border-foreground/50"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </AnimatedSection>

          {/* Grid */}
          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <AnimatePresence mode="popLayout">
              {filtered.map((item) => (
                <motion.div
                  key={item.title}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4 }}
                  className="portfolio-card group aspect-[16/10]"
                >
                  <img src={item.image} alt={item.title} />
                  <div className="portfolio-card-overlay">
                    <p className="text-[10px] tracking-[0.3em] text-foreground/60 uppercase font-body mb-1">
                      {item.category}
                    </p>
                    <h3 className="text-xl font-semibold flex items-center gap-2">
                      {item.title}
                      <ArrowUpRight size={16} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                    </h3>
                    <p className="text-sm text-muted-foreground font-body mt-1">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {/* YouTube Section */}
          <AnimatedSection>
            <div className="mt-24 border border-border p-10 md:p-16 text-center">
              <p className="text-xs tracking-[0.4em] text-muted-foreground mb-4 font-body uppercase">
                Video Content
              </p>
              <h2 className="text-3xl md:text-5xl font-bold mb-6 leading-[0.9]">
                Video <span className="text-foreground/50">Reels</span>
              </h2>
              <div className="w-16 h-px bg-foreground/30 mx-auto mb-8" />
              <p className="text-muted-foreground font-body mb-10 max-w-md mx-auto">
                Check out my latest cinematic edits and travel films on YouTube.
              </p>
              <a
                href="https://www.youtube.com/@Freezxr"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-cinematic group"
              >
                Watch on YouTube
                <ArrowUpRight size={16} className="ml-2 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
};

export default Portfolio;
