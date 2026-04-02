import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const links = ["About", "Projects", "Skills", "Services", "Contact"];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "bg-navy-950/90 backdrop-blur-xl border-b border-electric-400/10" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <a href="#home" className="flex items-center gap-2 group">
          <div className="w-8 h-8 border border-electric-400 rounded flex items-center justify-center group-hover:bg-electric-400/10 transition-colors">
            <span className="font-mono text-electric-400 text-sm font-bold">N</span>
          </div>
          <span className="font-display font-bold text-white text-lg tracking-tight">
            naeem<span className="text-electric-400">.</span>
          </span>
        </a>

        <div className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <a key={link} href={`#${link.toLowerCase()}`}
              className="font-body text-sm text-slate-400 hover:text-electric-400 transition-colors duration-200 tracking-wide">
              {link}
            </a>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-4">
          <a href="https://www.upwork.com/nx/find-work/best-matches"
            target="_blank" rel="noopener noreferrer"
            className="px-4 py-2 font-body text-sm font-medium text-electric-400 border border-electric-400/50 rounded hover:bg-electric-400/10 transition-all duration-200">
            Hire on Upwork
          </a>
        </div>

        <button className="md:hidden flex flex-col gap-1.5 p-2" onClick={() => setMenuOpen(!menuOpen)}>
          <span className={`w-6 h-0.5 bg-electric-400 transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
          <span className={`w-6 h-0.5 bg-electric-400 transition-all duration-300 ${menuOpen ? "opacity-0" : ""}`} />
          <span className={`w-6 h-0.5 bg-electric-400 transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-navy-900/95 backdrop-blur-xl border-t border-electric-400/10"
          >
            <div className="px-6 py-4 flex flex-col gap-4">
              {links.map((link) => (
                <a key={link} href={`#${link.toLowerCase()}`}
                  onClick={() => setMenuOpen(false)}
                  className="font-body text-slate-300 hover:text-electric-400 transition-colors py-2 border-b border-white/5">
                  {link}
                </a>
              ))}
              <a href="https://www.upwork.com/nx/find-work/best-matches"
                target="_blank" rel="noopener noreferrer"
                className="mt-2 px-4 py-2 text-center font-body text-sm font-medium text-electric-400 border border-electric-400/50 rounded">
                Hire on Upwork
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}