import { Link } from "react-router-dom";
import { Instagram, Facebook, Youtube } from "lucide-react";

const Footer = () => {
  return (
    <footer className="border-t border-border section-padding !py-12">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="text-center md:text-left">
          <h3 className="text-lg font-semibold tracking-[0.15em] mb-2">Isaac Winn Jr.</h3>
          <p className="text-sm text-muted-foreground font-body">
            Videographer · Photographer · Creator
          </p>
        </div>

        <div className="flex items-center gap-6">
          <a
            href="https://www.instagram.com/filmguyfelipe"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-foreground transition-colors duration-300"
          >
            <Instagram size={20} />
          </a>
          <a
            href="https://www.facebook.com/filmguyfelipe"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-foreground transition-colors duration-300"
          >
            <Facebook size={20} />
          </a>
          <a
            href="https://www.youtube.com/@Freezxr"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-foreground transition-colors duration-300"
          >
            <Youtube size={20} />
          </a>
          <a
            href="https://www.tiktok.com/@filmguyfelipe"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-foreground transition-colors duration-300"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
              <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 00-.79-.05A6.34 6.34 0 003.15 15.2a6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.34-6.34V9.05a8.16 8.16 0 004.76 1.52V7.12a4.82 4.82 0 01-1-.43z" />
            </svg>
          </a>
        </div>

        <p className="text-xs text-muted-foreground font-body">
          © {new Date().getFullYear()} Isaac Winn Jr. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
