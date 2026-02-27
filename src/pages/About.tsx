import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import heroImage from "@/assets/hero-photographer.jpg";
import AnimatedSection from "@/components/AnimatedSection";

const About = () => {
  return (
    <div className="min-h-screen bg-background pt-20">
      {/* Hero */}
      <section className="section-padding">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 lg:gap-24 items-center">
          <AnimatedSection>
            <p className="text-xs tracking-[0.4em] text-muted-foreground mb-4 font-body uppercase">
              About Me
            </p>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-[0.85]">
              Film
              <br />
              <span className="text-foreground/50">GuyFelipe</span>
            </h1>
            <p className="text-sm text-muted-foreground font-body mb-2">Isaac J. Winn #2</p>
            <div className="w-16 h-px bg-foreground/30 mb-8" />
            <p className="text-muted-foreground leading-relaxed mb-4 font-body">
              I'm Isaac J. Winn #2, the creator behind FilmGuyFelipe — a videographer, photographer, and digital media creator from
              the small town of Alma, Michigan. My journey into visual
              storytelling began with 4 years of Digital Media training at Alma
              High School and Mt. Pleasant GI-TEC Center.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4 font-body">
              I'm a licensed drone pilot with a deep passion for capturing
              motion and emotion — whether it's a couple's first dance, a
              motocross rider mid-air, or a snowboarder carving through fresh
              powder.
            </p>
            <p className="text-muted-foreground leading-relaxed font-body">
              Travel fuels my creativity. I've explored France, Italy, Portugal,
              the Dominican Republic, Turks and Caicos, and the Bahamas — with
              Switzerland, Chile, New Zealand, and Peru on my bucket list.
            </p>
          </AnimatedSection>
          <AnimatedSection delay={0.2}>
            <motion.div
              className="relative overflow-hidden"
              whileHover={{ scale: 0.98 }}
              transition={{ duration: 0.5 }}
            >
              <img
                src={heroImage}
                alt="Isaac J. Winn #2 — FilmGuyFelipe"
                className="w-full aspect-[3/4] object-cover object-top"
                style={{ filter: "grayscale(100%)" }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/50 to-transparent" />
            </motion.div>
          </AnimatedSection>
        </div>
      </section>

      {/* Education & Athletics */}
      <section className="section-padding bg-card">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16">
          <AnimatedSection>
            <p className="text-xs tracking-[0.4em] text-muted-foreground mb-4 font-body uppercase">Background</p>
            <h2 className="text-3xl md:text-5xl font-bold mb-6 leading-[0.9]">
              Education
            </h2>
            <div className="w-16 h-px bg-foreground/30 mb-8" />
            <div className="space-y-6">
              <div className="border border-border p-6 hover:border-foreground/20 transition-colors duration-500">
                <h3 className="text-lg font-semibold mb-2">
                  Alma High School
                </h3>
                <p className="text-muted-foreground font-body text-sm mb-4">
                  Graduate — Class of 2025
                </p>
                <ul className="space-y-2 text-sm text-muted-foreground font-body">
                  <li className="flex items-center gap-3">
                    <span className="w-1 h-1 rounded-full bg-foreground/40" />
                    4 years of Digital Media training
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="w-1 h-1 rounded-full bg-foreground/40" />
                    Mt. Pleasant GI-TEC Center — Advanced program
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="w-1 h-1 rounded-full bg-foreground/40" />
                    4 years of Spanish language studies
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="w-1 h-1 rounded-full bg-foreground/40" />
                    Licensed Drone Pilot (FAA Part 107)
                  </li>
                </ul>
              </div>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.15}>
            <p className="text-xs tracking-[0.4em] text-muted-foreground mb-4 font-body uppercase">Athletics</p>
            <h2 className="text-3xl md:text-5xl font-bold mb-6 leading-[0.9]">
              Varsity
              <br />
              <span className="text-foreground/50">Athlete</span>
            </h2>
            <div className="w-16 h-px bg-foreground/30 mb-8" />
            <div className="border border-border p-6 hover:border-foreground/20 transition-colors duration-500">
              <h3 className="text-lg font-semibold mb-4">
                Swimming & Diving
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { value: "4yr", label: "Varsity Athlete" },
                  { value: "3×", label: "State Finalist" },
                  { value: "13th", label: "MI Div 3 Diving" },
                  { value: "1st", label: "Regional Champion" },
                ].map((stat, i) => (
                  <div key={i} className="text-center p-4 bg-background/50">
                    <p className="text-2xl font-bold font-display">{stat.value}</p>
                    <p className="text-[10px] tracking-[0.15em] uppercase text-muted-foreground font-body mt-1">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Experience */}
      <section className="section-padding">
        <div className="max-w-3xl mx-auto">
          <AnimatedSection>
            <p className="text-xs tracking-[0.4em] text-muted-foreground mb-4 font-body uppercase">Career</p>
            <h2 className="text-3xl md:text-5xl font-bold mb-6 leading-[0.9]">
              Experience
            </h2>
            <div className="w-16 h-px bg-foreground/30 mb-12" />
          </AnimatedSection>

          <div className="space-y-0">
            {[
              {
                period: "June 2023 — June 2025",
                title: "Red Cross Lifeguard",
                desc: "Soaring Eagle Waterpark & Hotel — Responsible for guest safety, emergency response, and maintaining a professional environment.",
              },
              {
                period: "2021 — Present",
                title: "Freelance Videographer & Photographer",
                desc: "Weddings, sports events, travel films, and creative projects. Specializing in cinematic storytelling with professional camera and drone equipment.",
              },
            ].map((job, i) => (
              <AnimatedSection key={i} delay={i * 0.15}>
                <div className="border-l-2 border-border pl-8 pb-12 last:pb-0 relative hover:border-foreground/40 transition-colors duration-500">
                  <div className="absolute left-[-5px] top-0 w-2 h-2 rounded-full bg-foreground/60" />
                  <p className="text-[10px] tracking-[0.3em] text-muted-foreground uppercase font-body mb-2">
                    {job.period}
                  </p>
                  <h3 className="text-xl font-semibold mb-3">{job.title}</h3>
                  <p className="text-sm text-muted-foreground font-body leading-relaxed">
                    {job.desc}
                  </p>
                </div>
              </AnimatedSection>
            ))}
          </div>

          <AnimatedSection>
            <div className="mt-16 text-center">
              <Link to="/contact" className="btn-cinematic group">
                Work With Me
                <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
};

export default About;
