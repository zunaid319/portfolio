import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Bell, Search, Play } from "lucide-react";
import profileImg from "../../assets/profile.jpg";

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { label: "Home", href: "#hero" },
    { label: "Selected Works", href: "#projects" },
    { label: "My Arsenal", href: "#skills" },
    { label: "Episodes (Journey)", href: "#journey" },
    { label: "Top 10 Impact", href: "#testimonials" },
    { label: "Get In Touch", href: "#contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#141414]/95 backdrop-blur-md shadow-2xl border-b border-white/5 h-16"
          : "bg-gradient-to-b from-black/90 via-black/50 to-transparent h-20"
      }`}
    >
      <div className="container h-full mx-auto px-4 md:px-8 flex items-center justify-between">
        {/* Left: Netflix-inspired Logo + Navigation */}
        <div className="flex items-center gap-8 lg:gap-10">
          <a href="#hero" className="flex items-center gap-1 group select-none">
            {/* Netflix Red Logo */}
            <span className="font-extrabold tracking-tighter text-2xl md:text-3xl text-[#E50914] drop-shadow-[0_2px_12px_rgba(229,9,20,0.6)] uppercase font-sans">
              ZUNAID
            </span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-6">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-xs lg:text-sm font-medium text-neutral-300 hover:text-white transition-colors duration-200 tracking-wide"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        {/* Right: Search, Notifications & Profile Avatar */}
        <div className="flex items-center gap-4 lg:gap-6">
          <button
            onClick={() => {
              document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="text-neutral-300 hover:text-white transition-colors hidden sm:block"
            title="Browse Works"
          >
            <Search className="w-5 h-5" />
          </button>
          
          <button
            onClick={() => {
              document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="text-neutral-300 hover:text-white transition-colors hidden sm:block relative"
            title="Notifications"
          >
            <Bell className="w-5 h-5" />
            <span className="absolute -top-1 -right-1 w-2 h-2 bg-[#E50914] rounded-full animate-pulse" />
          </button>

          {/* User Profile Avatar with Netflix red border */}
          <div className="flex items-center gap-2 cursor-pointer group">
            <div className="w-8 h-8 rounded-sm overflow-hidden border border-transparent group-hover:border-[#E50914] transition-all duration-300">
              <img
                src={profileImg}
                alt="Zunaid Avatar"
                className="w-full h-full object-cover"
              />
            </div>
            <span className="hidden lg:block text-xs text-neutral-400 group-hover:text-white transition-colors">
              Zunaid
            </span>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-white focus:outline-none p-1"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle Menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-[#141414] border-b border-neutral-800"
          >
            <div className="container mx-auto px-6 py-6 flex flex-col gap-4">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="text-sm font-semibold text-neutral-300 hover:text-[#E50914] transition-colors"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
