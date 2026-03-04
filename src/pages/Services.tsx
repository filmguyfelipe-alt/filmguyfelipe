import { useState } from "react";
import { Link } from "react-router-dom";
import { Camera, Video, Plane, Share2, ArrowRight, Check, Send, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import AnimatedSection from "@/components/AnimatedSection";
import bgSports from "@/assets/bg-sports.jpg";
import bgWedding from "@/assets/bg-wedding.jpg";
import { useToast } from "@/hooks/use-toast";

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

const packages = [
  {
    name: "Starter",
    price: "$250",
    description: "Perfect for small events or portrait sessions",
    features: [
      "1–2 hour session",
      "25 edited photos OR 1-min highlight video",
      "Online gallery delivery",
      "1 revision round",
    ],
  },
  {
    name: "Professional",
    price: "$600",
    description: "Ideal for weddings, sports events, and full coverage",
    popular: true,
    features: [
      "Full-day coverage (up to 8 hrs)",
      "75+ edited photos + 3-min highlight video",
      "Drone aerial shots included",
      "Online gallery + USB delivery",
      "3 revision rounds",
      "Social media teasers",
    ],
  },
  {
    name: "Premium",
    price: "$1,200",
    description: "Complete cinematic experience with full production",
    features: [
      "Multi-day coverage",
      "150+ edited photos + 5-min cinematic film",
      "Drone + ground footage",
      "Full color grading & sound design",
      "Unlimited revisions",
      "Behind-the-scenes content",
      "Priority scheduling",
    ],
  },
];

// ===== CUSTOMIZE YOUR DEAL OF THE WEEK HERE =====
const dealOfTheWeek = {
  title: "Deal of the Week",
  subtitle: "Limited Time Offer",
  description:
    "Book a full wedding photography + videography package at a bundled rate — every moment covered from prep to final send-off.",
  originalPrice: "$3,000",
  dealPrice: "$2,500",
  validUntil: "Limited availability — book now!",
};
// ===== END CUSTOMIZABLE SECTION =====

const Services = () => {
  const { toast } = useToast();
  const [quoteForm, setQuoteForm] = useState({
    name: "",
    email: "",
    projectType: "",
    details: "",
  });

  const handleQuoteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Quote Request from ${quoteForm.name} — ${quoteForm.projectType || "General"}`);
    const body = encodeURIComponent(
      `Name: ${quoteForm.name}\nEmail: ${quoteForm.email}\nProject Type: ${quoteForm.projectType}\n\nDetails:\n${quoteForm.details}`
    );
    window.open(`mailto:filmguyfelipe@gmail.com?subject=${subject}&body=${body}`, "_self");
    toast({
      title: "Opening your email client!",
      description: "Your quote request details have been pre-filled.",
    });
    setQuoteForm({ name: "", email: "", projectType: "", details: "" });
  };

  return (
    <div className="min-h-screen bg-background pt-20 relative">
      <img
        src={bgWedding}
        alt=""
        className="absolute top-0 left-0 w-full h-[50vh] object-cover"
        style={{ filter: "grayscale(100%) brightness(0.06)" }}
      />
      <div className="absolute top-0 left-0 w-full h-[50vh] bg-gradient-to-b from-background/50 to-background" />

      <section className="section-padding relative z-10">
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

          {/* Deal of the Week */}
          <AnimatedSection delay={0.05}>
            <motion.div
              className="mb-16 border-2 border-[hsl(var(--purple-accent))] p-8 md:p-12 relative overflow-hidden"
              whileHover={{ y: -2 }}
              transition={{ duration: 0.3 }}
            >
              <div className="absolute top-0 right-0 bg-[hsl(var(--purple-accent))] text-background text-[10px] tracking-[0.2em] uppercase font-body px-6 py-2 flex items-center gap-2">
                <Sparkles size={12} />
                {dealOfTheWeek.subtitle}
              </div>
              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div>
                  <p className="text-xs tracking-[0.4em] text-[hsl(var(--purple-accent))] mb-3 font-body uppercase">
                    {dealOfTheWeek.title}
                  </p>
                  <h2 className="text-3xl md:text-4xl font-bold mb-4 leading-[0.9]">
                    {dealOfTheWeek.description}
                  </h2>
                  <p className="text-sm text-muted-foreground font-body">{dealOfTheWeek.validUntil}</p>
                </div>
                <div className="text-center md:text-right">
                  <p className="text-lg text-muted-foreground line-through font-body mb-1">{dealOfTheWeek.originalPrice}</p>
                  <p className="text-5xl md:text-6xl font-bold text-[hsl(var(--purple-accent))]">{dealOfTheWeek.dealPrice}</p>
                  <Link to="/contact" className="btn-cinematic-filled mt-6 inline-flex">
                    Claim This Deal
                  </Link>
                </div>
              </div>
            </motion.div>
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

          {/* Pricing Packages */}
          <div className="mt-24">
            <AnimatedSection>
              <div className="text-center mb-16">
                <p className="text-xs tracking-[0.4em] text-muted-foreground mb-4 font-body uppercase">
                  Investment
                </p>
                <h2 className="text-3xl md:text-5xl font-bold leading-[0.9]">
                  Packages & <span className="text-[hsl(var(--purple-accent))]">Pricing</span>
                </h2>
              </div>
            </AnimatedSection>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {packages.map((pkg, i) => (
                <AnimatedSection key={i} delay={i * 0.1}>
                  <motion.div
                    className={`border p-8 md:p-10 h-full flex flex-col ${
                      pkg.popular
                        ? "border-[hsl(var(--purple-accent))] relative"
                        : "border-border hover:border-foreground/20"
                    } transition-colors duration-500`}
                    whileHover={{ y: -4 }}
                    transition={{ duration: 0.3 }}
                  >
                    {pkg.popular && (
                      <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[hsl(var(--purple-accent))] text-background text-[10px] tracking-[0.2em] uppercase font-body px-4 py-1">
                        Most Popular
                      </div>
                    )}
                    <h3 className="text-2xl font-bold mb-2">{pkg.name}</h3>
                    <p className="text-4xl font-bold mb-2">
                      {pkg.price}
                      <span className="text-sm text-muted-foreground font-body font-normal"> starting</span>
                    </p>
                    <p className="text-sm text-muted-foreground font-body mb-8">{pkg.description}</p>
                    <ul className="space-y-3 mb-10 flex-1">
                      {pkg.features.map((feature, j) => (
                        <li key={j} className="text-sm text-muted-foreground font-body flex items-start gap-3">
                          <Check size={14} className="mt-0.5 text-[hsl(var(--purple-accent))] shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <Link
                      to="/contact"
                      className={pkg.popular ? "btn-cinematic-filled text-center" : "btn-cinematic text-center"}
                    >
                      Get Started
                    </Link>
                  </motion.div>
                </AnimatedSection>
              ))}
            </div>
          </div>

          {/* Free Quote Section */}
          <div className="mt-24 relative overflow-hidden border border-border">
            <img
              src={bgSports}
              alt=""
              className="absolute inset-0 w-full h-full object-cover"
              style={{ filter: "grayscale(100%) brightness(0.12)" }}
            />
            <div className="absolute inset-0 bg-background/60" />
            <div className="relative p-8 md:p-16">
              <AnimatedSection>
                <div className="grid md:grid-cols-2 gap-12 items-center">
                  <div>
                    <p className="text-xs tracking-[0.4em] text-muted-foreground mb-4 font-body uppercase">
                      Custom Pricing
                    </p>
                    <h2 className="text-3xl md:text-5xl font-bold mb-6 leading-[0.9]">
                      Get a Free
                      <br />
                      <span className="text-[hsl(var(--purple-accent))]">Quote</span>
                    </h2>
                    <div className="w-16 h-px bg-foreground/30 mb-6" />
                    <p className="text-muted-foreground font-body leading-relaxed">
                      Have a unique project in mind? Every event is different.
                      Fill out the form and I'll put together a custom package
                      tailored to your needs.
                    </p>
                  </div>
                  <form onSubmit={handleQuoteSubmit} className="space-y-6">
                    <div>
                      <label className="text-[10px] tracking-[0.25em] uppercase text-muted-foreground font-body block mb-3">
                        Name
                      </label>
                      <input
                        required
                        maxLength={100}
                        value={quoteForm.name}
                        onChange={(e) => setQuoteForm({ ...quoteForm, name: e.target.value })}
                        className="w-full bg-transparent border-b border-border py-3 text-foreground font-body text-sm focus:outline-none focus:border-foreground/60 transition-colors"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] tracking-[0.25em] uppercase text-muted-foreground font-body block mb-3">
                        Email
                      </label>
                      <input
                        type="email"
                        required
                        maxLength={255}
                        value={quoteForm.email}
                        onChange={(e) => setQuoteForm({ ...quoteForm, email: e.target.value })}
                        className="w-full bg-transparent border-b border-border py-3 text-foreground font-body text-sm focus:outline-none focus:border-foreground/60 transition-colors"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] tracking-[0.25em] uppercase text-muted-foreground font-body block mb-3">
                        Project Type
                      </label>
                      <select
                        value={quoteForm.projectType}
                        onChange={(e) => setQuoteForm({ ...quoteForm, projectType: e.target.value })}
                        className="w-full bg-transparent border-b border-border py-3 text-foreground font-body text-sm focus:outline-none focus:border-foreground/60 transition-colors appearance-none cursor-pointer"
                      >
                        <option value="" className="bg-background">Select...</option>
                        <option value="wedding" className="bg-background">Wedding</option>
                        <option value="sports" className="bg-background">Sports / Action</option>
                        <option value="portrait" className="bg-background">Portrait / Family</option>
                        <option value="drone" className="bg-background">Drone / Aerial</option>
                        <option value="travel" className="bg-background">Travel Film</option>
                        <option value="event" className="bg-background">Event Coverage</option>
                        <option value="other" className="bg-background">Other</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-[10px] tracking-[0.25em] uppercase text-muted-foreground font-body block mb-3">
                        Details
                      </label>
                      <textarea
                        rows={3}
                        maxLength={1000}
                        value={quoteForm.details}
                        onChange={(e) => setQuoteForm({ ...quoteForm, details: e.target.value })}
                        className="w-full bg-transparent border-b border-border py-3 text-foreground font-body text-sm focus:outline-none focus:border-foreground/60 transition-colors resize-none"
                      />
                    </div>
                    <button type="submit" className="btn-cinematic-filled w-full group">
                      Request Free Quote <Send size={14} className="ml-2" />
                    </button>
                  </form>
                </div>
              </AnimatedSection>
            </div>
          </div>

          {/* Skills */}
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
