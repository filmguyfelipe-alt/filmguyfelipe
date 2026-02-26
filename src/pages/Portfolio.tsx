import { useState } from "react";
import weddingImg from "@/assets/portfolio-wedding.jpg";
import motocrossImg from "@/assets/portfolio-motocross.jpg";
import snowboardImg from "@/assets/portfolio-snowboard.jpg";
import droneImg from "@/assets/portfolio-drone.jpg";
import familyImg from "@/assets/portfolio-family.jpg";
import travelImg from "@/assets/portfolio-travel.jpg";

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
          <p className="text-sm tracking-[0.3em] text-muted-foreground mb-4 font-body uppercase">
            My Work
          </p>
          <h1 className="text-4xl md:text-6xl font-bold mb-12">Portfolio</h1>

          {/* Category Filter */}
          <div className="flex flex-wrap gap-3 mb-12">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={`text-xs tracking-[0.2em] uppercase font-body px-4 py-2 border transition-all duration-300 ${
                  active === cat
                    ? "bg-foreground text-background border-foreground"
                    : "border-border text-muted-foreground hover:text-foreground hover:border-foreground"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filtered.map((item, i) => (
              <div
                key={i}
                className="portfolio-card group aspect-[16/10]"
              >
                <img src={item.image} alt={item.title} />
                <div className="portfolio-card-overlay">
                  <p className="text-xs tracking-[0.2em] text-muted-foreground uppercase font-body mb-1">
                    {item.category}
                  </p>
                  <h3 className="text-xl font-semibold">{item.title}</h3>
                  <p className="text-sm text-muted-foreground font-body mt-1">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* YouTube Section */}
          <div className="mt-20">
            <h2 className="text-2xl md:text-4xl font-semibold mb-6">
              Video Reels
            </h2>
            <div className="divider mb-8" />
            <p className="text-muted-foreground font-body mb-8">
              Check out my latest cinematic edits and travel films on YouTube.
            </p>
            <a
              href="https://www.youtube.com/@Freezxr"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-cinematic"
            >
              Watch on YouTube
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Portfolio;
