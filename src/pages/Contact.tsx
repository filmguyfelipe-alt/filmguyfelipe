import { useState } from "react";
import { Mail, Phone, Instagram, Facebook, Youtube, Send } from "lucide-react";
import { motion } from "framer-motion";
import { useToast } from "@/hooks/use-toast";
import AnimatedSection from "@/components/AnimatedSection";
import bgSports from "@/assets/bg-sports.jpg";

const Contact = () => {
  const { toast } = useToast();
  const [form, setForm] = useState({
    name: "",
    email: "",
    projectType: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`New Inquiry from ${form.name} — ${form.projectType || "General"}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\nProject Type: ${form.projectType}\n\nMessage:\n${form.message}`
    );
    window.open(`mailto:filmguyfelipe@gmail.com?subject=${subject}&body=${body}`, "_self");
    toast({
      title: "Opening your email client!",
      description: "Your message details have been pre-filled. Just hit send!",
    });
    setForm({ name: "", email: "", projectType: "", message: "" });
  };

  const socials = [
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
          <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 00-.79-.05A6.34 6.34 0 003.15 15.2a6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.34-6.34V9.05a8.16 8.16 0 004.76 1.52V7.12a4.82 4.82 0 01-1-.43z" />
        </svg>
      ),
      href: "https://www.tiktok.com/@.filmguyfelipe",
      label: "TikTok",
    },
    { icon: <Instagram size={20} />, href: "https://www.instagram.com/winnportraits/", label: "Instagram" },
    { icon: <Facebook size={20} />, href: "https://www.facebook.com/profile.php?id=100087364050274", label: "Facebook" },
    { icon: <Youtube size={20} />, href: "https://www.youtube.com/@freezxr1751", label: "YouTube" },
  ];

  return (
    <div className="min-h-screen bg-background pt-20 relative overflow-hidden">
      <img
        src={bgSports}
        alt=""
        className="absolute inset-0 w-full h-full object-cover"
        style={{ filter: "grayscale(100%) brightness(0.06)" }}
      />
      <div className="absolute inset-0 bg-background/85" />
      <section className="section-padding relative z-10">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 lg:gap-24">
          <AnimatedSection>
            <p className="text-xs tracking-[0.4em] text-muted-foreground mb-4 font-body uppercase">
              Get In Touch
            </p>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-[0.85]">
              Let's
              <br />
              <span className="text-foreground/50">Connect</span>
            </h1>
            <div className="w-16 h-px bg-foreground/30 mb-8" />
            <p className="text-muted-foreground font-body mb-12 leading-relaxed">
              Whether you need wedding coverage, action sports footage,
              aerial drone shots, or creative content — I'd love to hear
              about your project.
            </p>

            <div className="space-y-5 mb-12">
              <a
                href="mailto:filmguyfelipe@gmail.com"
                className="flex items-center gap-4 text-muted-foreground hover:text-foreground transition-colors font-body group"
              >
                <div className="w-10 h-10 border border-border flex items-center justify-center group-hover:border-foreground/40 transition-colors">
                  <Mail size={16} />
                </div>
                <span className="text-sm">filmguyfelipe@gmail.com</span>
              </a>
              <a
                href="tel:9897632715"
                className="flex items-center gap-4 text-muted-foreground hover:text-foreground transition-colors font-body group"
              >
                <div className="w-10 h-10 border border-border flex items-center justify-center group-hover:border-foreground/40 transition-colors">
                  <Phone size={16} />
                </div>
                <span className="text-sm">(989) 763-2715</span>
              </a>
            </div>

            <div>
              <p className="text-[10px] tracking-[0.3em] text-muted-foreground uppercase font-body mb-4">Follow Me</p>
              <div className="flex items-center gap-3">
                {socials.map((s, i) => (
                  <motion.a
                    key={i}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-foreground/40 transition-colors"
                    whileHover={{ y: -2 }}
                    title={s.label}
                  >
                    {s.icon}
                  </motion.a>
                ))}
              </div>
            </div>
          </AnimatedSection>

          {/* Contact Form */}
          <AnimatedSection delay={0.2}>
            <form onSubmit={handleSubmit} className="space-y-8 border border-border p-8 md:p-10 bg-card/40 backdrop-blur-sm">
              <p className="text-xs tracking-[0.3em] uppercase text-muted-foreground font-body mb-2">Send a Message</p>
              {[
                { label: "Name", type: "text", key: "name" as const },
                { label: "Email", type: "email", key: "email" as const },
              ].map((field) => (
                <div key={field.key}>
                  <label className="text-[10px] tracking-[0.25em] uppercase text-muted-foreground font-body block mb-3">
                    {field.label}
                  </label>
                  <input
                    type={field.type}
                    required
                    value={form[field.key]}
                    onChange={(e) => setForm({ ...form, [field.key]: e.target.value })}
                    className="w-full bg-transparent border-b border-border py-3 text-foreground font-body text-sm focus:outline-none focus:border-foreground/60 transition-colors"
                  />
                </div>
              ))}
              <div>
                <label className="text-[10px] tracking-[0.25em] uppercase text-muted-foreground font-body block mb-3">
                  Project Type
                </label>
                <select
                  value={form.projectType}
                  onChange={(e) => setForm({ ...form, projectType: e.target.value })}
                  className="w-full bg-transparent border-b border-border py-3 text-foreground font-body text-sm focus:outline-none focus:border-foreground/60 transition-colors appearance-none cursor-pointer"
                >
                  <option value="" className="bg-background">Select a type...</option>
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
                  Message
                </label>
                <textarea
                  required
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full bg-transparent border-b border-border py-3 text-foreground font-body text-sm focus:outline-none focus:border-foreground/60 transition-colors resize-none"
                />
              </div>
              <motion.button
                type="submit"
                className="btn-cinematic-filled w-full mt-4 group"
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
              >
                Send Message
                <Send size={14} className="ml-2" />
              </motion.button>
              <p className="text-[10px] text-muted-foreground/60 font-body text-center">
                This will open your email client with the message pre-filled
              </p>
            </form>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
};

export default Contact;
