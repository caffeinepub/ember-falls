import { Button } from "@/components/ui/button";
import { Flame, Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Gamemodes", href: "#features" },
  { label: "Maps", href: "#features" },
  { label: "Characters", href: "#characters" },
  { label: "Esports", href: "#leaderboard" },
  { label: "Leaderboard", href: "#leaderboard" },
  { label: "Community", href: "#register" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  // Close mobile menu when hash changes (link was clicked)
  useEffect(() => {
    const handler = () => setMobileOpen(false);
    window.addEventListener("hashchange", handler);
    return () => window.removeEventListener("hashchange", handler);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[oklch(0.12_0.012_252/0.97)] backdrop-blur-md shadow-lg shadow-black/40"
          : "bg-[oklch(0.12_0.012_252/0.85)] backdrop-blur-sm"
      }`}
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 flex items-center justify-between h-16">
        {/* Brand */}
        <a
          href="#home"
          className="flex items-center gap-2 group"
          data-ocid="nav.link"
        >
          <div className="w-8 h-8 rounded-md bg-ember flex items-center justify-center glow-ember">
            <Flame className="w-5 h-5 text-white" />
          </div>
          <div className="leading-none">
            <div className="font-display font-black text-xl text-foreground tracking-widest">
              EMBER FALLS
            </div>
            <div className="text-[9px] text-muted-foreground tracking-[0.2em] uppercase">
              Battle Royale
            </div>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-6">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-[12px] uppercase tracking-widest text-muted-foreground hover:text-ember transition-colors duration-200 font-body font-semibold"
              data-ocid="nav.link"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* CTA */}
        <div className="hidden lg:block">
          <Button
            asChild
            className="bg-ember hover:bg-[oklch(0.68_0.22_42)] text-white font-display font-black text-sm tracking-widest uppercase rounded-md glow-ember transition-all duration-200 px-5"
            data-ocid="nav.primary_button"
          >
            <a href="#register">Pre-Register Now</a>
          </Button>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          className="lg:hidden text-foreground p-2"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
          data-ocid="nav.toggle"
        >
          {mobileOpen ? (
            <X className="w-5 h-5" />
          ) : (
            <Menu className="w-5 h-5" />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden bg-[oklch(0.12_0.012_252)] border-t border-card overflow-hidden"
          >
            <nav className="flex flex-col px-6 py-4 gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-sm uppercase tracking-widest text-muted-foreground hover:text-ember transition-colors font-semibold"
                  data-ocid="nav.link"
                >
                  {link.label}
                </a>
              ))}
              <Button
                asChild
                className="bg-ember hover:bg-[oklch(0.68_0.22_42)] text-white font-display font-black text-sm tracking-widest uppercase mt-2"
                data-ocid="nav.primary_button"
              >
                <a href="#register">Pre-Register Now</a>
              </Button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
