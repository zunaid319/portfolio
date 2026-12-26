import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";

const navItems = [
  { label: "Experience", href: "#journey" },
  { label: "Projects", href: "#projects" },
  { label: "Tools", href: "#skills" },
  { label: "Contact", href: "/contact" },
];

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeHref, setActiveHref] = useState("#hero");

  useEffect(() => {
    const handleScroll = () => {
      const sections = ["hero", "journey", "projects", "skills", "contact"];
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 140 && rect.bottom >= 140) {
            setActiveHref(`#${id}`);
            break;
          }
        }
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between">
        {/* Left: Monogram */}
        <a
          href="#hero"
          className="text-xl font-bold tracking-tight text-[#0D0F17] select-none"
          style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
        >
          Zunaid<span className="text-[#666666]">.</span>
        </a>

        {/* Center: Pill Navigation */}
        <nav className="hidden md:flex items-center gap-1 bg-[#F7F7F7] p-1.5 rounded-full">
          {navItems.map((item) => {
            const isActive = activeHref === item.href;
            return (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setActiveHref(item.href)}
                className={`px-4 py-1.5 rounded-full text-[15px] font-medium transition-all duration-200 ${
                  isActive
                    ? "bg-white text-[#0D0F17] shadow-xs"
                    : "text-[#666666] hover:text-[#0D0F17]"
                }`}
                style={{ fontFamily: "'Instrument Sans', sans-serif" }}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Right: Resume Pill CTA */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href="/contact"
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#0D0F17] text-white text-[15px] font-medium hover:scale-105 active:scale-95 transition-transform"
            style={{ fontFamily: "'Instrument Sans', sans-serif" }}
          >
            Let&apos;s Talk
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 rounded-full bg-[#F7F7F7] text-[#0D0F17]"
          aria-label="Toggle Menu"
        >
          {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="md:hidden bg-white border-b border-[#E6E6E6] px-6 py-4 space-y-2"
          >
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="block py-2 text-[15px] font-medium text-[#0D0F17]"
              >
                {item.label}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
