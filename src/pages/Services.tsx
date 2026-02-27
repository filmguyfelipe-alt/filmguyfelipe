import { Link } from "react-router-dom";
import { Camera, Video, Plane, Share2, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import AnimatedSection from "@/components/AnimatedSection";

const serviceCategories = [
  {
    icon: Camera,
    title: "Photography",
    services: [
      "Wedding Photography",
      "Family Portraits",
      "Senior & Graduation Photos",
      "Motocross Photography",
      "Ski & Snowboard Photography",
      "Snowmobile Photography",
    ],
  },
  {
    icon: Video,
    title: "Videography",
    services: [
      "Wedding Videography",
      "Sports Edits",
      "Travel Films",
      "Short Films",
      "Event Coverage",
    ],
  },
  {
    icon: Plane,
    title: "Drone Services",
    services: ["Aerial Photography", "Aerial Videography"],
  },
  {
    icon: Share2,
    title: "Social Media & Editing",
    services: [
      "Content Creation",
      "Video Editing (Premiere Pro, After Effects)",
      "Color Grading",
      "Sound Design",
      "Social Media Management",
    ],
  },
];

const skills = [
  "Manual Camera Control",
  "ISO & Exposure",
  "Rule of Thirds",
  "Golden Hour Shooting",
  "Leading Lines",
  "Color Grading",
  "Adobe Premiere Pro",
  "FAA Part 107 Licensed",
];

const Services = () => {
  return (
    <div className="min-h-screen bg-background pt-20">
      <section className="section-padding">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection>
            <p className="text-xs tracking-[0.4em] text-muted-foreground mb-4 font-body uppercase">
              What I Offer
            </p>
            <h1 className="text-5xl md:text-7xl font-bold mb-4 leading-[0.85]">
              Ser<span className="text-foreground/50">vices</span>
            </h1>
            <div className="w-16 h-px bg-foreground/30 mb-6" />
            <p className="text-muted-foreground font-body max-w-2xl mb-16 leading-relaxed">
              From cinematic wedding films to high-octane motorsport edits,
              I bring storytelling, attention to detail, and manual camera
              expertise to every project.
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {serviceCategories.map((cat, i) => (
              <AnimatedSection key={i} delay={i * 0.1}>
                <motion.div
                  className="border border-border p-8 md:p-10 hover:border-foreground/20 transition-colors duration-500 h-full group"
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="flex items-center gap-4 mb-8">
                    <div className="w-12 h-12 border border-border flex items-center justify-center group-hover:border-foreground/30 transition-colors duration-500">
                      <cat.icon className="w-5 h-5 text-muted-foreground group-hover:text-foreground transition-colors duration-500" />
                    </div>
                    <h2 className="text-2xl font-bold">{cat.title}</h2>
                  </div>
                  <ul className="space-y-3">
                    {cat.services.map((service, j) => (
                      <li
                        key={j}
                        className="text-sm text-muted-foreground font-body flex items-center gap-3 group-hover:text-foreground/70 transition-colors duration-500"
                      >
                        <span className="w-1.5 h-px bg-foreground/30" />
                        {service}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>

          {/* Skills highlight */}
          <AnimatedSection>
            <div className="mt-24 border border-border p-10 md:p-16">
              <div className="text-center mb-12">
                <p className="text-xs tracking-[0.4em] text-muted-foreground mb-4 font-body uppercase">
                  Expertise
                </p>
                <h2 className="text-3xl md:text-5xl font-bold leading-[0.9]">
                  Technical <span className="text-foreground/50">Skills</span>
                </h2>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {skills.map((skill, i) => (
                  <motion.div
                    key={i}
                    className="text-center p-5 border border-border/50 hover:border-foreground/20 transition-colors duration-500"
                    whileHover={{ scale: 1.02 }}
                  >
                    <p className="text-[10px] tracking-[0.2em] uppercase text-muted-foreground font-body">
                      {skill}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </AnimatedSection>

          <AnimatedSection>
            <div className="mt-16 text-center">
              <Link to="/contact" className="btn-cinematic-filled group">
                Get a Quote
                <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
};

export default Services;
