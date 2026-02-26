import { Link } from "react-router-dom";
import heroImage from "@/assets/hero-photographer.jpg";
import weddingImg from "@/assets/portfolio-wedding.jpg";
import motocrossImg from "@/assets/portfolio-motocross.jpg";
import snowboardImg from "@/assets/portfolio-snowboard.jpg";
import droneImg from "@/assets/portfolio-drone.jpg";
import familyImg from "@/assets/portfolio-family.jpg";
import travelImg from "@/assets/portfolio-travel.jpg";

const featuredWork = [
  { title: "Weddings", image: weddingImg, category: "Photography" },
  { title: "Motocross", image: motocrossImg, category: "Videography" },
  { title: "Snowboard", image: snowboardImg, category: "Photography" },
  { title: "Drone Work", image: droneImg, category: "Aerial" },
  { title: "Family Portraits", image: familyImg, category: "Photography" },
  { title: "Travel Films", image: travelImg, category: "Videography" },
];

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center overflow-hidden">
        <img
          src={heroImage}
          alt="Isaac Winn Jr. with cinema camera in mountains"
          className="absolute inset-0 w-full h-full object-cover"
          style={{ filter: "grayscale(100%) brightness(0.6)" }}
        />
        <div className="cinematic-overlay" />
        <div className="relative z-10 px-6 md:px-12 lg:px-24 max-w-3xl">
          <p className="text-sm tracking-[0.3em] text-muted-foreground mb-4 animate-fade-up font-body uppercase">
            Videographer · Photographer · Creator
          </p>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold leading-[0.9] mb-6 animate-fade-up-delay-1">
            Isaac
            <br />
            Winn Jr.
          </h1>
          <p className="text-lg text-muted-foreground max-w-md mb-10 animate-fade-up-delay-2 font-body">
            Capturing motion, emotion, and adventure through cinematic
            storytelling.
          </p>
          <div className="flex flex-wrap gap-4 animate-fade-up-delay-3">
            <Link to="/portfolio" className="btn-cinematic">
              View Portfolio
            </Link>
            <Link to="/contact" className="btn-cinematic-filled">
              Book a Session
            </Link>
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section className="section-padding">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-sm tracking-[0.3em] text-muted-foreground mb-4 font-body uppercase">
              About
            </p>
            <h2 className="text-3xl md:text-5xl font-semibold mb-6">
              Visual Storyteller
            </h2>
            <div className="divider mb-8" />
            <p className="text-muted-foreground leading-relaxed mb-4 font-body">
              Based in Alma, Michigan, I'm a 2025 graduate of Alma High School
              with 4 years of Digital Media experience. Licensed drone pilot
              with a passion for cinematic storytelling across weddings, sports,
              and travel.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-8 font-body">
              From motocross tracks to mountain peaks, I capture the raw energy
              and emotion of every moment. Currently pursuing my dream of
              becoming a snowboard instructor out west while expanding my
              photography and film work.
            </p>
            <Link to="/about" className="btn-cinematic">
              Read More
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <img
              src={snowboardImg}
              alt="Snowboard photography"
              className="w-full aspect-[3/4] object-cover"
              style={{ filter: "grayscale(100%)" }}
            />
            <img
              src={motocrossImg}
              alt="Motocross photography"
              className="w-full aspect-[3/4] object-cover mt-8"
              style={{ filter: "grayscale(100%)" }}
            />
          </div>
        </div>
      </section>

      {/* Featured Work */}
      <section className="section-padding bg-secondary/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-sm tracking-[0.3em] text-muted-foreground mb-4 font-body uppercase">
              Portfolio
            </p>
            <h2 className="text-3xl md:text-5xl font-semibold">
              Featured Work
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {featuredWork.map((work, i) => (
              <Link
                to="/portfolio"
                key={i}
                className="portfolio-card group aspect-[4/5]"
              >
                <img src={work.image} alt={work.title} />
                <div className="portfolio-card-overlay">
                  <p className="text-xs tracking-[0.2em] text-muted-foreground uppercase font-body mb-1">
                    {work.category}
                  </p>
                  <h3 className="text-xl font-semibold">{work.title}</h3>
                </div>
              </Link>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to="/portfolio" className="btn-cinematic">
              View All Work
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-semibold mb-6">
            Let's Create Something Cinematic
          </h2>
          <p className="text-muted-foreground mb-10 font-body">
            Ready to capture your next adventure, wedding, or event? Let's
            connect and bring your vision to life.
          </p>
          <Link to="/contact" className="btn-cinematic-filled">
            Get In Touch
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Index;
