import { useState } from "react";
import { Mail, Phone, Instagram, Facebook, Youtube } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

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
    toast({
      title: "Message sent!",
      description: "Thanks for reaching out. I'll get back to you soon.",
    });
    setForm({ name: "", email: "", projectType: "", message: "" });
  };

  return (
    <div className="min-h-screen bg-background pt-20">
      <section className="section-padding">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16">
          <div>
            <p className="text-sm tracking-[0.3em] text-muted-foreground mb-4 font-body uppercase">
              Get In Touch
            </p>
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Let's Create Something Cinematic
            </h1>
            <div className="divider mb-8" />
            <p className="text-muted-foreground font-body mb-10">
              Whether you need wedding coverage, action sports footage,
              aerial drone shots, or creative content — I'd love to hear
              about your project.
            </p>

            <div className="space-y-6">
              <a
                href="mailto:filmguyfelipe@gmail.com"
                className="flex items-center gap-4 text-muted-foreground hover:text-foreground transition-colors font-body"
              >
                <Mail size={20} />
                filmguyfelipe@gmail.com
              </a>
              <a
                href="tel:9897632715"
                className="flex items-center gap-4 text-muted-foreground hover:text-foreground transition-colors font-body"
              >
                <Phone size={20} />
                (989) 763-2715
              </a>
            </div>

            <div className="flex items-center gap-6 mt-10">
              <a
                href="https://www.tiktok.com/@filmguyfelipe"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                  <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 00-.79-.05A6.34 6.34 0 003.15 15.2a6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.34-6.34V9.05a8.16 8.16 0 004.76 1.52V7.12a4.82 4.82 0 01-1-.43z" />
                </svg>
              </a>
              <a
                href="https://www.instagram.com/filmguyfelipe"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                <Instagram size={20} />
              </a>
              <a
                href="https://www.facebook.com/filmguyfelipe"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                <Facebook size={20} />
              </a>
              <a
                href="https://www.youtube.com/@Freezxr"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                <Youtube size={20} />
              </a>
            </div>
          </div>

          {/* Contact Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="text-xs tracking-[0.2em] uppercase text-muted-foreground font-body block mb-2">
                Name
              </label>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full bg-transparent border-b border-border py-3 text-foreground font-body focus:outline-none focus:border-foreground transition-colors"
              />
            </div>
            <div>
              <label className="text-xs tracking-[0.2em] uppercase text-muted-foreground font-body block mb-2">
                Email
              </label>
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full bg-transparent border-b border-border py-3 text-foreground font-body focus:outline-none focus:border-foreground transition-colors"
              />
            </div>
            <div>
              <label className="text-xs tracking-[0.2em] uppercase text-muted-foreground font-body block mb-2">
                Project Type
              </label>
              <select
                value={form.projectType}
                onChange={(e) =>
                  setForm({ ...form, projectType: e.target.value })
                }
                className="w-full bg-transparent border-b border-border py-3 text-foreground font-body focus:outline-none focus:border-foreground transition-colors appearance-none"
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
              <label className="text-xs tracking-[0.2em] uppercase text-muted-foreground font-body block mb-2">
                Message
              </label>
              <textarea
                required
                rows={4}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full bg-transparent border-b border-border py-3 text-foreground font-body focus:outline-none focus:border-foreground transition-colors resize-none"
              />
            </div>
            <button type="submit" className="btn-cinematic-filled w-full mt-4">
              Send Message
            </button>
          </form>
        </div>
      </section>
    </div>
  );
};

export default Contact;
