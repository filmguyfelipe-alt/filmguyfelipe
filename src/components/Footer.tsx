import { Link } from "react-router-dom";
import { Instagram, Facebook, Youtube } from "lucide-react";
import logo from "@/assets/filmguyfelipe-logo.png";

const Footer = () => {
  return (
    <footer className="border-t border-border">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
          <div>
            <img src={logo} alt="FilmGuyFelipe" className="h-10 w-auto mb-3" />
            <p className="text-xs text-muted-foreground font-body leading-relaxed max-w-xs">
              Videographer, photographer & digital media creator capturing motion, emotion, and adventure.
            </p>
          </div>

          <div>
            <p className="text-[10px] tracking-[0.3em] text-muted-foreground uppercase font-body mb-4">Navigation</p>
            <div className="flex flex-col gap-3">
              {[
                { label: "Home", path: "/" },
                { label: "About", path: "/about" },
                { label: "Portfolio", path: "/portfolio" },
                { label: "Services", path: "/services" },
                { label: "Feed", path: "/feed" },
                { label: "Calendar", path: "/calendar" },
                { label: "Socials", path: "/socials" },
                { label: "Contact", path: "/contact" },
              ].map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className="text-xs text-muted-foreground hover:text-foreground transition-colors font-body"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <p className="text-[10px] tracking-[0.3em] text-muted-foreground uppercase font-body mb-4">Connect</p>
            <div className="flex items-center gap-3">
              {[
                { icon: <Instagram size={16} />, href: "https://www.instagram.com/winnportraits/" },
                { icon: <Facebook size={16} />, href: "https://www.facebook.com/profile.php?id=100087364050274" },
                { icon: <Youtube size={16} />, href: "https://www.youtube.com/@freezxr1751" },
                {
                  icon: (
                    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                      <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 00-.79-.05A6.34 6.34 0 003.15 15.2a6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.34-6.34V9.05a8.16 8.16 0 004.76 1.52V7.12a4.82 4.82 0 01-1-.43z" />
                    </svg>
                  ),
                  href: "https://www.tiktok.com/@.filmguyfelipe",
                },
              ].map((s, i) => (
                <a
                  key={i}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-foreground/40 transition-colors duration-300"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-border mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[10px] text-muted-foreground font-body tracking-wide">
            © {new Date().getFullYear()} FilmGuyFelipe. All rights reserved.
          </p>
          <p className="text-[10px] text-muted-foreground/50 font-body tracking-wide">
            Alma, Michigan
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
