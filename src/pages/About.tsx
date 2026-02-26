import { Link } from "react-router-dom";
import heroImage from "@/assets/hero-photographer.jpg";

const About = () => {
  return (
    <div className="min-h-screen bg-background pt-20">
      {/* Hero */}
      <section className="section-padding">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-sm tracking-[0.3em] text-muted-foreground mb-4 font-body uppercase">
              About Me
            </p>
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Isaac Winn Jr.
            </h1>
            <div className="divider mb-8" />
            <p className="text-muted-foreground leading-relaxed mb-4 font-body">
              I'm a videographer, photographer, and digital media creator from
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
              Switzerland, Chile, New Zealand, and Peru on my bucket list. My
              dream is to become a snowboard instructor or snowcat operator out
              west while growing my wedding and sports photography business.
            </p>
          </div>
          <div className="relative">
            <img
              src={heroImage}
              alt="Isaac Winn Jr."
              className="w-full aspect-[3/4] object-cover object-top"
              style={{ filter: "grayscale(100%)" }}
            />
          </div>
        </div>
      </section>

      {/* Education & Athletics */}
      <section className="section-padding bg-secondary/30">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16">
          <div>
            <h2 className="text-2xl md:text-4xl font-semibold mb-6">
              Education
            </h2>
            <div className="divider mb-8" />
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold mb-2">
                  Alma High School
                </h3>
                <p className="text-muted-foreground font-body text-sm">
                  Graduate — Class of 2025
                </p>
                <ul className="mt-3 space-y-2 text-sm text-muted-foreground font-body">
                  <li>• 4 years of Digital Media training</li>
                  <li>• Mt. Pleasant GI-TEC Center — Advanced program</li>
                  <li>• 4 years of Spanish language studies</li>
                  <li>• Skills: Editing, filming, camera gear mastery</li>
                  <li>• Licensed Drone Pilot (FAA Part 107)</li>
                </ul>
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-2xl md:text-4xl font-semibold mb-6">
              Athletic Background
            </h2>
            <div className="divider mb-8" />
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-semibold mb-2">
                  Varsity Swimming & Diving
                </h3>
                <ul className="space-y-2 text-sm text-muted-foreground font-body">
                  <li>• 4-year varsity athlete</li>
                  <li>• 3× State Finalist</li>
                  <li>• 13th in Michigan Division 3 — 1-meter diving (sophomore year)</li>
                  <li>• Regional Champion — Senior year</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience */}
      <section className="section-padding">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl md:text-4xl font-semibold mb-6">
            Experience
          </h2>
          <div className="divider mb-8" />
          <div className="border-l border-border pl-8 space-y-8">
            <div>
              <p className="text-xs tracking-[0.2em] text-muted-foreground uppercase font-body mb-1">
                June 2023 — June 2025
              </p>
              <h3 className="text-lg font-semibold mb-2">Red Cross Lifeguard</h3>
              <p className="text-sm text-muted-foreground font-body">
                Soaring Eagle Waterpark & Hotel — Responsible for guest safety,
                emergency response, and maintaining a professional environment.
              </p>
            </div>
            <div>
              <p className="text-xs tracking-[0.2em] text-muted-foreground uppercase font-body mb-1">
                2021 — Present
              </p>
              <h3 className="text-lg font-semibold mb-2">
                Freelance Videographer & Photographer
              </h3>
              <p className="text-sm text-muted-foreground font-body">
                Weddings, sports events, travel films, and creative projects.
                Specializing in cinematic storytelling with professional camera
                and drone equipment.
              </p>
            </div>
          </div>

          <div className="mt-16 text-center">
            <Link to="/contact" className="btn-cinematic">
              Work With Me
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
