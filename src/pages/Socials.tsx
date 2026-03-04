import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import AnimatedSection from "@/components/AnimatedSection";

const platforms = [
  {
    name: "YouTube",
    handle: "@freezxr1751",
    url: "https://www.youtube.com/@freezxr1751",
    color: "hover:border-red-500/50",
    embedUrl: "https://www.youtube.com/embed?listType=user_uploads&list=freezxr1751",
    description: "Cinematic travel films, showreels, and behind-the-scenes content.",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814z" />
        <path fill="hsl(0 0% 5%)" d="M9.545 15.568V8.432L15.818 12z" />
      </svg>
    ),
  },
  {
    name: "TikTok",
    handle: "@.filmguyfelipe",
    url: "https://www.tiktok.com/@.filmguyfelipe",
    color: "hover:border-foreground/50",
    description: "Quick edits, trending content, and creative shorts.",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
        <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 00-.79-.05A6.34 6.34 0 003.15 15.2a6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.34-6.34V9.05a8.16 8.16 0 004.76 1.52V7.12a4.82 4.82 0 01-1-.43z" />
      </svg>
    ),
  },
  {
    name: "Facebook",
    handle: "Isaac Winn",
    url: "https://www.facebook.com/profile.php?id=100087364050274",
    color: "hover:border-blue-500/50",
    description: "Updates, event coverage highlights, and community engagement.",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
      </svg>
    ),
  },
  {
    name: "Instagram",
    handle: "@winnportraits",
    url: "https://www.instagram.com/winnportraits/",
    color: "hover:border-pink-500/50",
    description: "Portfolio highlights, stories, and latest shoots.",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
      </svg>
    ),
  },
];

const Socials = () => {
  return (
    <div className="min-h-screen bg-background pt-20 relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 opacity-40 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.05),_transparent_60%),_radial-gradient(circle_at_bottom,_rgba(255,255,255,0.06),_transparent_60%)]" />
      <section className="section-padding relative z-10">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection>
            <p className="text-xs tracking-[0.4em] text-muted-foreground mb-4 font-body uppercase">
              Stay Connected
            </p>
            <h1 className="text-5xl md:text-7xl font-bold mb-4 leading-[0.85]">
              So<span className="text-foreground/50">cials</span>
            </h1>
            <div className="w-16 h-px bg-foreground/30 mb-6" />
            <p className="text-muted-foreground font-body max-w-2xl mb-16 leading-relaxed">
              Follow me across platforms for the latest content, behind-the-scenes footage, and new releases.
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {platforms.map((platform, i) => (
              <AnimatedSection key={platform.name} delay={i * 0.1}>
                <motion.a
                  href={platform.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`block border border-border p-8 md:p-10 transition-all duration-500 group ${platform.color}`}
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="flex items-start justify-between mb-6">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 border border-border flex items-center justify-center group-hover:border-foreground/30 transition-colors duration-500 text-muted-foreground group-hover:text-foreground">
                        {platform.icon}
                      </div>
                      <div>
                        <h3 className="text-xl font-bold">{platform.name}</h3>
                        <p className="text-xs text-muted-foreground font-body">{platform.handle}</p>
                      </div>
                    </div>
                    <ArrowUpRight size={18} className="text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                  <p className="text-sm text-muted-foreground font-body leading-relaxed">
                    {platform.description}
                  </p>
                </motion.a>
              </AnimatedSection>
            ))}
          </div>

          {/* Featured Short Film */}
          <AnimatedSection delay={0.3}>
            <div className="mt-20 border border-border p-6 md:p-10">
              <p className="text-xs tracking-[0.4em] text-muted-foreground mb-4 font-body uppercase">
                Latest Short Film
              </p>
              <h2 className="text-3xl md:text-5xl font-bold mb-8 leading-[0.9]">
                YouTube <span className="text-foreground/50">Screening</span>
              </h2>
              <div className="aspect-video w-full">
                <iframe
                  src="https://www.youtube.com/embed/111WQByjLr8?si=_GUI_KM5b5p4p_6s"
                  title="Latest short film by FilmGuyFelipe"
                  className="w-full h-full border-0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.4}>
            <p className="text-center text-xs text-muted-foreground font-body mt-10">
              Content updates automatically when you post to these platforms
            </p>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
};

export default Socials;
