import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import aboutHero from "@/assets/about-hero.jpg";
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
              Isaac J.
              <br />
              <span className="text-foreground/50">Winn #2</span>
            </h1>
            <div className="w-16 h-px bg-foreground/30 mb-8" />
            <p className="text-muted-foreground leading-relaxed mb-4 font-body">
              I'm Isaac J. Winn #2, the creator behind FilmGuyFelipe — a videographer, photographer, and digital media creator from the small town of Alma, Michigan. My journey into visual storytelling began with four years of Digital Media training at Alma High School and Mt. Pleasant GI-TEC Center, where I discovered my passion for turning everyday moments into cinematic stories.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4 font-body">
              I'm a licensed drone pilot with a deep love for capturing motion and emotion — whether it's a couple's first dance, a rider clearing a jump on the motocross track, or fresh powder lines in the Colorado backcountry.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4 font-body">
              Some of my favorite memories include riding dirtbikes with friends, snowboarding in Colorado, and exploring Italy and Portugal with my sister, brother-in-law, and baby nephew. When I'm not behind the camera, you'll find me editing videos late into the night, spending time with my girlfriend Maddi, or playing with my cat, Mr. Beans. As the oldest of three — with two little brothers about ten years younger than me — I'm always finding new ways to stay inspired and lead by example.
            </p>
            <p className="text-muted-foreground leading-relaxed font-body">
              Travel fuels my creativity. I've explored Italy, Portugal, the Dominican Republic, Turks and Caicos, and the Bahamas — with Switzerland, Chile, New Zealand, and France on my bucket list.
            </p>
          </AnimatedSection>
          <AnimatedSection delay={0.2}>
            <motion.div
              className="relative overflow-hidden"
              whileHover={{ scale: 0.98 }}
              transition={{ duration: 0.5 }}
            >
              <img
                src={aboutHero}
                alt="Isaac J. Winn #2"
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
                <h3 className="text-lg font-semibold mb-2">Alma High School</h3>
                <p className="text-muted-foreground font-body text-sm mb-4">Graduate — Class of 2025</p>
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
            <div className="flex flex-col gap-6 lg:flex-row lg:items-stretch">
              <div className="space-y-4 flex-1">
                <div className="border border-border p-6 hover:border-foreground/20 transition-colors duration-500">
                  <h3 className="text-lg font-semibold mb-2">Diving</h3>
                  <p className="text-sm text-muted-foreground font-body">
                    3x State Finalist and 1m springboard specialist — finished 13th in the Michigan Division 3 1m Diving Finals and ranked #1 in my region.
                  </p>
                </div>
                <div className="border border-border p-6 hover:border-foreground/20 transition-colors duration-500">
                  <h3 className="text-lg font-semibold mb-2">Track & Field</h3>
                  <p className="text-sm text-muted-foreground font-body">
                    2 years focusing on High Jump, building the explosiveness that shows up in my action-sports work.
                  </p>
                </div>
                <div className="border border-border p-6 hover:border-foreground/20 transition-colors duration-500">
                  <h3 className="text-lg font-semibold mb-2">Varsity Football</h3>
                  <p className="text-sm text-muted-foreground font-body">
                    2 years on the varsity squad, sharpening timing, anticipation, and game awareness — all skills that
                    help me capture peak moments through the lens.
                  </p>
                </div>
              </div>
              <div className="lg:w-72 xl:w-80 self-center lg:self-stretch">
                <div className="h-full border border-border overflow-hidden">
                  <img
                    src="/diving-career.png"
                    alt="Isaac Winn at diving competition — 13th in Michigan D3 Finals"
                    className="w-full h-full object-cover"
                    style={{ filter: "grayscale(100%)" }}
                  />
                </div>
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
            <h2 className="text-3xl md:text-5xl font-bold mb-6 leading-[0.9]">Experience</h2>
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
                  <p className="text-sm text-muted-foreground font-body leading-relaxed">{job.desc}</p>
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
