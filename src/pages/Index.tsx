import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import heroMountains from "@/assets/hero-mountains.jpg";
import weddingImg from "@/assets/portfolio-wedding.jpg";
import motocrossImg from "@/assets/portfolio-motocross.jpg";
import snowboardImg from "@/assets/portfolio-snowboard.jpg";
import droneImg from "@/assets/portfolio-drone.jpg";
import familyImg from "@/assets/portfolio-family.jpg";
import travelImg from "@/assets/portfolio-travel.jpg";
import bgWedding from "@/assets/bg-wedding.jpg";
import bgSports from "@/assets/bg-sports.jpg";
import AnimatedSection from "@/components/AnimatedSection";
import VideoShowcase from "@/components/VideoShowcase";
import ReviewsSection from "@/components/ReviewsSection";
import logo from "@/assets/filmguyfelipe-logo.png";

const featuredWork = [
  { title: "Weddings", image: weddingImg, category: "Photography" },
  { title: "Motocross", image: motocrossImg, category: "Videography" },
  { title: "Snowboard", image: snowboardImg, category: "Photography" },
  { title: "Drone Work", image: droneImg, category: "Aerial" },
  { title: "Family Portraits", image: familyImg, category: "Photography" },
  { title: "Travel Films", image: travelImg, category: "Videography" },
];

const stats = [
  { value: "4+", label: "Years Experience" },
  { value: "50+", label: "Projects Completed" },
  { value: "FAA", label: "Licensed Pilot" },
  { value: "6+", label: "Countries Explored" },
];

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section with Mountain Background */}
      <section className="relative h-screen flex items-center overflow-hidden">
        <img
          src={heroMountains}
          alt="Colorado mountains"
          className="absolute inset-0 w-full h-full object-cover"
          style={{ filter: "brightness(0.35)" }}
        />
        {/* Purple accent gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-[hsl(270_50%_20%/0.3)] via-transparent to-background" />
        <div className="cinematic-overlay" />

        {/* Decorative line */}
        <motion.div
          className="absolute left-6 md:left-12 lg:left-24 top-1/2 -translate-y-1/2 w-px h-0 bg-foreground/20"
          animate={{ height: "30%" }}
          transition={{ duration: 1.5, delay: 1 }}
        />

        <div className="relative z-10 px-6 md:px-12 lg:px-24 max-w-4xl flex flex-col items-center mx-auto text-center">
          <motion.p
            className="text-xs tracking-[0.4em] text-muted-foreground mb-6 font-body uppercase"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            Videographer · Photographer · Creator
          </motion.p>
          <motion.img
            src={logo}
            alt="FilmGuyFelipe"
            className="h-[21rem] md:h-[28rem] lg:h-[39rem] w-auto object-contain mb-8 mt-24 md:mt-32"
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
          />
          <motion.div
            className="w-24 h-px bg-foreground/40 mb-8"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.8, delay: 0.9 }}
            style={{ transformOrigin: "left" }}
          />
          <motion.p
            className="text-lg text-muted-foreground max-w-md mb-12 font-body leading-relaxed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 1.1 }}
          >
            Capturing motion, emotion, and adventure through cinematic
            storytelling.
          </motion.p>
          <motion.div
            className="flex flex-wrap gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.3 }}
          >
            <Link to="/portfolio" className="btn-cinematic group">
              View Portfolio
              <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link to="/contact" className="btn-cinematic-filled group">
              Book a Session
            </Link>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
        >
          <span className="text-[10px] tracking-[0.3em] uppercase text-muted-foreground font-body">Scroll</span>
          <motion.div
            className="w-px h-8 bg-foreground/30"
            animate={{ scaleY: [1, 0.5, 1] }}
            transition={{ repeat: Infinity, duration: 2 }}
          />
        </motion.div>
      </section>

      {/* Stats Bar */}
      <section className="border-b border-border">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4">
          {stats.map((stat, i) => (
            <AnimatedSection key={i} delay={i * 0.1}>
              <div className="text-center py-10 md:py-14 border-r border-border last:border-r-0">
                <p className="text-3xl md:text-4xl font-bold font-display tracking-wider mb-2">{stat.value}</p>
                <p className="text-xs tracking-[0.2em] uppercase text-muted-foreground font-body">{stat.label}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </section>

      {/* About Preview with B&W wedding background */}
      <section className="relative overflow-hidden">
        <img
          src={bgWedding}
          alt=""
          className="absolute inset-0 w-full h-full object-cover"
          style={{ filter: "grayscale(100%) brightness(0.15)" }}
        />
        <div className="absolute inset-0 bg-background/70" />
        <div className="relative section-padding">
          <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 lg:gap-24 items-center">
            <AnimatedSection>
              <p className="text-xs tracking-[0.4em] text-muted-foreground mb-4 font-body uppercase">
                About
              </p>
              <h2 className="text-4xl md:text-6xl font-bold mb-6 leading-[0.9]">
                Visual
                <br />
                <span className="text-foreground/50">Storyteller</span>
              </h2>
              <div className="w-16 h-px bg-foreground/30 mb-8" />
              <p className="text-muted-foreground leading-relaxed mb-4 font-body">
                Based in Alma, Michigan, I'm a 2025 graduate of Alma High School
                with 4 years of Digital Media experience. Licensed drone pilot
                with a passion for cinematic storytelling across weddings, sports,
                and travel.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-10 font-body">
                From motocross tracks to mountain peaks, I capture the raw energy
                and emotion of every moment.
              </p>
              <Link to="/about" className="btn-cinematic group inline-flex">
                Read More
                <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
            </AnimatedSection>
            <AnimatedSection delay={0.2}>
              <div className="grid grid-cols-2 gap-4">
                <motion.div className="overflow-hidden" whileHover={{ scale: 0.98 }} transition={{ duration: 0.4 }}>
                  <img
                    src={snowboardImg}
                    alt="Snowboard photography"
                    className="w-full aspect-[3/4] object-cover hover:scale-105 transition-transform duration-700"
                    style={{ filter: "grayscale(100%)" }}
                  />
                </motion.div>
                <motion.div className="overflow-hidden mt-12" whileHover={{ scale: 0.98 }} transition={{ duration: 0.4 }}>
                  <img
                    src={motocrossImg}
                    alt="Motocross photography"
                    className="w-full aspect-[3/4] object-cover hover:scale-105 transition-transform duration-700"
                    style={{ filter: "grayscale(100%)" }}
                  />
                </motion.div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Video Showcase */}
      <VideoShowcase />

      {/* Featured Work */}
      <section className="section-padding">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection>
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
              <div>
                <p className="text-xs tracking-[0.4em] text-muted-foreground mb-4 font-body uppercase">
                  Portfolio
                </p>
                <h2 className="text-4xl md:text-6xl font-bold leading-[0.9]">
                  Featured
                  <br />
                  <span className="text-foreground/50">Work</span>
                </h2>
              </div>
              <Link to="/portfolio" className="btn-cinematic mt-6 md:mt-0 group self-start md:self-auto">
                View All
                <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {featuredWork.map((work, i) => (
              <AnimatedSection key={i} delay={i * 0.1}>
                <Link to="/portfolio" className="portfolio-card group aspect-[4/5] block">
                  <img src={work.image} alt={work.title} />
                  <div className="portfolio-card-overlay">
                    <p className="text-[10px] tracking-[0.3em] text-foreground/60 uppercase font-body mb-1">
                      {work.category}
                    </p>
                    <h3 className="text-lg font-semibold">{work.title}</h3>
                  </div>
                </Link>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <ReviewsSection />

      {/* CTA Section with B&W sports background */}
      <section className="relative py-32 md:py-44 overflow-hidden">
        <img
          src={bgSports}
          alt="Action sports"
          className="absolute inset-0 w-full h-full object-cover"
          style={{ filter: "grayscale(100%) brightness(0.25)" }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
        <AnimatedSection>
          <div className="relative z-10 text-center max-w-2xl mx-auto px-6">
            <p className="text-xs tracking-[0.4em] text-muted-foreground mb-6 font-body uppercase">
              Ready to Begin?
            </p>
            <h2 className="text-4xl md:text-6xl font-bold mb-8 leading-[0.9]">
              Let's Create
              <br />
              Something <span className="text-[hsl(var(--purple-accent))]">Cinematic</span>
            </h2>
            <div className="w-16 h-px bg-foreground/30 mx-auto mb-8" />
            <p className="text-muted-foreground mb-12 font-body">
              Ready to capture your next adventure, wedding, or event?
              Let's connect and bring your vision to life.
            </p>
            <Link to="/contact" className="btn-cinematic-filled">
              Get In Touch
            </Link>
          </div>
        </AnimatedSection>
      </section>
    </div>
  );
};

export default Index;
