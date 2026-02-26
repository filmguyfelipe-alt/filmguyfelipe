import { Link } from "react-router-dom";
import { Camera, Video, Plane, Share2 } from "lucide-react";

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

const Services = () => {
  return (
    <div className="min-h-screen bg-background pt-20">
      <section className="section-padding">
        <div className="max-w-7xl mx-auto">
          <p className="text-sm tracking-[0.3em] text-muted-foreground mb-4 font-body uppercase">
            What I Offer
          </p>
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Services</h1>
          <p className="text-muted-foreground font-body max-w-2xl mb-16">
            From cinematic wedding films to high-octane motorsport edits,
            I bring storytelling, attention to detail, and manual camera
            expertise to every project.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {serviceCategories.map((cat, i) => (
              <div
                key={i}
                className="border border-border p-8 hover:border-foreground/30 transition-colors duration-500"
              >
                <cat.icon className="w-8 h-8 text-muted-foreground mb-6" />
                <h2 className="text-2xl font-semibold mb-6">{cat.title}</h2>
                <ul className="space-y-3">
                  {cat.services.map((service, j) => (
                    <li
                      key={j}
                      className="text-sm text-muted-foreground font-body flex items-center gap-3"
                    >
                      <span className="w-1 h-1 rounded-full bg-muted-foreground" />
                      {service}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Skills highlight */}
          <div className="mt-20 border-t border-border pt-16">
            <h2 className="text-2xl md:text-4xl font-semibold mb-6">
              Technical Expertise
            </h2>
            <div className="divider mb-8" />
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                "Manual Camera Control",
                "ISO & Exposure",
                "Rule of Thirds",
                "Golden Hour Shooting",
                "Leading Lines",
                "Color Grading",
                "Adobe Premiere Pro",
                "FAA Part 107 Licensed",
              ].map((skill, i) => (
                <div
                  key={i}
                  className="text-center p-4 border border-border/50"
                >
                  <p className="text-xs tracking-[0.15em] uppercase text-muted-foreground font-body">
                    {skill}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-16 text-center">
            <Link to="/contact" className="btn-cinematic-filled">
              Get a Quote
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
