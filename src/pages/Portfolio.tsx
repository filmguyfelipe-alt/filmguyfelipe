import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import AnimatedSection from "@/components/AnimatedSection";
import bgWedding from "@/assets/bg-wedding.jpg";

interface PortfolioImage {
  src: string;
  alt: string;
}

interface Category {
  title: string;
  images: PortfolioImage[];
}

// ===== CUSTOMIZE YOUR PORTFOLIO CATEGORIES AND IMAGES HERE =====
const categories: Category[] = [
  {
    title: "Weddings",
    images: [
      { src: "https://i.postimg.cc/XXZWmyQN/IMG-8255.jpg", alt: "Wedding 1" },
      { src: "https://i.postimg.cc/5jHJTFnb/IMG-8280.jpg", alt: "Wedding 2" },
      { src: "https://i.postimg.cc/c6KW28XN/IMG-8301.jpg", alt: "Wedding 3" },
      { src: "https://i.postimg.cc/c6KW28Xg/IMG-8321.jpg", alt: "Wedding 4" },
      { src: "https://i.postimg.cc/5jHJTFnz/IMG-8334.jpg", alt: "Wedding 5" },
      { src: "https://i.postimg.cc/Jty8vBPZ/IMG-8337.jpg", alt: "Wedding 6" },
      { src: "https://i.postimg.cc/WtDVCJX3/IMG-8359.jpg", alt: "Wedding 7" },
    ],
  },
  {
    title: "Dirtbikes",
    images: [
      { src: "https://i.postimg.cc/rKxD6HQG/IMG-8468.jpg", alt: "Dirtbike 1" },
      { src: "https://i.postimg.cc/TpgK8sCJ/IMG-8485.jpg", alt: "Dirtbike 2" },
      { src: "https://i.postimg.cc/ppzmNSqp/IMG-8487.jpg", alt: "Dirtbike 3" },
      { src: "https://i.postimg.cc/qzyNfFjL/IMG-8497.jpg", alt: "Dirtbike 4" },
      { src: "https://i.postimg.cc/bskZX53H/IMG-8500.jpg", alt: "Dirtbike 5" },
    ],
  },
  {
    title: "Seniors / Homecoming / Prom",
    images: [
      { src: "https://i.postimg.cc/5YWxm9MM/IMG-8519.jpg", alt: "Senior 1" },
      { src: "https://i.postimg.cc/9RPcg3W3/IMG-8537.jpg", alt: "Senior 2" },
      { src: "https://i.postimg.cc/k6N7Yr71/IMG-8543.jpg", alt: "Senior 3" },
      { src: "https://i.postimg.cc/34j3fM3s/IMG-8551.jpg", alt: "Senior 4" },
      { src: "https://i.postimg.cc/34j3fMKT/IMG-8590.jpg", alt: "Senior 5" },
      { src: "https://i.postimg.cc/5Y5fKcx1/IMG-8612.jpg", alt: "Senior 6" },
      { src: "https://i.postimg.cc/Q9gjYLXx/IMG-8620.jpg", alt: "Senior 7" },
      { src: "https://i.postimg.cc/njKnS8Hh/IMG-8622.jpg", alt: "Senior 8" },
      { src: "https://i.postimg.cc/r0GqZ68s/IMG-8626.jpg", alt: "Senior 9" },
      { src: "https://i.postimg.cc/RJM4jPFM/IMG-8630.jpg", alt: "Senior 10" },
    ],
  },
  {
    title: "Exploring Countries",
    images: [
      { src: "https://i.postimg.cc/94FPQ2nB/IMG-8039.jpg", alt: "Travel 1" },
      { src: "https://i.postimg.cc/d7tRVFxm/IMG-8051.jpg", alt: "Travel 2" },
      { src: "https://i.postimg.cc/sBDPgzNS/IMG-8082.jpg", alt: "Travel 3" },
      { src: "https://i.postimg.cc/87bBGctt/IMG-8091.jpg", alt: "Travel 4" },
      { src: "https://i.postimg.cc/5HN52JRn/IMG-8127.jpg", alt: "Travel 5" },
      { src: "https://i.postimg.cc/Z9KP5mMD/IMG-8130.jpg", alt: "Travel 6" },
      { src: "https://i.postimg.cc/cK47LWbV/IMG-8180.jpg", alt: "Travel 7" },
      { src: "https://i.postimg.cc/QBxgdDzL/IMG-8203.jpg", alt: "Travel 8" },
      { src: "https://i.postimg.cc/XZ7KYWPW/IMG-8214.jpg", alt: "Travel 9" },
      { src: "https://i.postimg.cc/nsR4sWyy/IMG-8218.jpg", alt: "Travel 10" },
    ],
  },
];
// ===== END CUSTOMIZABLE SECTION =====

const Portfolio = () => {
  const [lightbox, setLightbox] = useState<{ catIdx: number; imgIdx: number } | null>(null);

  const allImages = categories.flatMap((cat, catIdx) =>
    cat.images.map((img, imgIdx) => ({ ...img, catIdx, imgIdx }))
  );

  const openLightbox = (catIdx: number, imgIdx: number) => {
    setLightbox({ catIdx, imgIdx });
  };

  const closeLightbox = () => setLightbox(null);

  const currentFlatIndex = lightbox
    ? allImages.findIndex((i) => i.catIdx === lightbox.catIdx && i.imgIdx === lightbox.imgIdx)
    : -1;

  const navigateLightbox = (dir: number) => {
    if (currentFlatIndex < 0) return;
    const next = (currentFlatIndex + dir + allImages.length) % allImages.length;
    const item = allImages[next];
    setLightbox({ catIdx: item.catIdx, imgIdx: item.imgIdx });
  };

  // Keyboard navigation for lightbox
  useEffect(() => {
    if (!lightbox) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") navigateLightbox(-1);
      if (e.key === "ArrowRight") navigateLightbox(1);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [lightbox, currentFlatIndex]);

  return (
    <div className="min-h-screen bg-background pt-20 relative">
      <img
        src={bgWedding}
        alt=""
        className="absolute top-0 left-0 w-full h-[50vh] object-cover"
        style={{ filter: "grayscale(100%) brightness(0.08)" }}
      />
      <div className="absolute top-0 left-0 w-full h-[50vh] bg-gradient-to-b from-background/60 to-background" />

      <section className="section-padding relative z-10">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection>
            <p className="text-xs tracking-[0.4em] text-muted-foreground mb-4 font-body uppercase">
              My Work
            </p>
            <h1 className="text-5xl md:text-7xl font-bold mb-4 leading-[0.85]">
              Port<span className="text-foreground/50">folio</span>
            </h1>
            <div className="w-16 h-px bg-foreground/30 mb-16" />
          </AnimatedSection>

          {categories.map((cat, catIdx) => (
            <div key={cat.title} className="mb-20 last:mb-0">
              <AnimatedSection>
                <h2 className="text-2xl md:text-4xl font-bold mb-8">
                  {cat.title}
                </h2>
                <div className="w-12 h-px bg-foreground/20 mb-8" />
              </AnimatedSection>

              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                {cat.images.map((img, imgIdx) => (
                  <AnimatedSection key={imgIdx} delay={imgIdx * 0.05}>
                    <motion.div
                      className="relative overflow-hidden cursor-pointer group aspect-[4/5]"
                      whileHover={{ scale: 0.98 }}
                      transition={{ duration: 0.3 }}
                      onClick={() => openLightbox(catIdx, imgIdx)}
                    >
                      <img
                        src={img.src}
                        alt={img.alt}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        loading={imgIdx < 4 ? "eager" : "lazy"}
                        decoding="async"
                        style={{ imageRendering: "auto" }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    </motion.div>
                  </AnimatedSection>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Lightbox - Full Screen */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            className="fixed inset-0 z-50 bg-black flex items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
          >
            <button
              onClick={closeLightbox}
              className="absolute top-6 right-6 text-white/60 hover:text-white transition-colors z-10"
            >
              <X size={28} />
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); navigateLightbox(-1); }}
              className="absolute left-4 md:left-8 text-white/60 hover:text-white transition-colors z-10"
            >
              <ChevronLeft size={40} />
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); navigateLightbox(1); }}
              className="absolute right-4 md:right-8 text-white/60 hover:text-white transition-colors z-10"
            >
              <ChevronRight size={40} />
            </button>
            <motion.img
              key={`${lightbox.catIdx}-${lightbox.imgIdx}`}
              src={categories[lightbox.catIdx].images[lightbox.imgIdx].src}
              alt={categories[lightbox.catIdx].images[lightbox.imgIdx].alt}
              className="max-w-[95vw] max-h-[95vh] object-contain select-none"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Portfolio;
