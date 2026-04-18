import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Coffee, Menu, X } from "lucide-react";
import { Button } from "./ui/button";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: "smooth" });
    setIsMobileMenuOpen(false);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-white/95 backdrop-blur-md shadow-lg py-4"
            : "bg-transparent py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 group"
          >
            <Coffee
              className={`w-8 h-8 transition-colors ${
                isScrolled
                  ? "text-amber-700"
                  : "text-amber-200 group-hover:text-white"
              }`}
            />
            <span
              className={`font-['Playfair_Display'] text-2xl transition-colors ${
                isScrolled
                  ? "text-amber-900"
                  : "text-white"
              }`}
            >
              Whynot BU
            </span>
          </button>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <button
              onClick={() => scrollToSection("about")}
              className={`font-['Inter'] transition-colors ${
                isScrolled
                  ? "text-gray-700 hover:text-amber-700"
                  : "text-white/90 hover:text-white"
              }`}
            >
              About
            </button>
            <button
              onClick={() => scrollToSection("menu")}
              className={`font-['Inter'] transition-colors ${
                isScrolled
                  ? "text-gray-700 hover:text-amber-700"
                  : "text-white/90 hover:text-white"
              }`}
            >
              Menu
            </button>
            <button
              onClick={() => scrollToSection("contact")}
              className={`font-['Inter'] transition-colors ${
                isScrolled
                  ? "text-gray-700 hover:text-amber-700"
                  : "text-white/90 hover:text-white"
              }`}
            >
              Contact
            </button>
            <Button
              onClick={() => scrollToSection("contact")}
              className={`rounded-full px-6 transition-all ${
                isScrolled
                  ? "bg-amber-700 hover:bg-amber-800 text-white"
                  : "bg-white hover:bg-amber-50 text-amber-900"
              }`}
            >
              Reserve Table
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden"
          >
            {isMobileMenuOpen ? (
              <X
                className={`w-6 h-6 ${isScrolled ? "text-amber-900" : "text-white"}`}
              />
            ) : (
              <Menu
                className={`w-6 h-6 ${isScrolled ? "text-amber-900" : "text-white"}`}
              />
            )}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="fixed top-[80px] left-0 right-0 z-40 bg-white/95 backdrop-blur-md shadow-lg md:hidden"
        >
          <div className="px-6 py-8 space-y-4">
            <button
              onClick={() => scrollToSection("about")}
              className="block w-full text-left font-['Inter'] text-gray-700 hover:text-amber-700 py-2"
            >
              About
            </button>
            <button
              onClick={() => scrollToSection("menu")}
              className="block w-full text-left font-['Inter'] text-gray-700 hover:text-amber-700 py-2"
            >
              Menu
            </button>
            <button
              onClick={() => scrollToSection("contact")}
              className="block w-full text-left font-['Inter'] text-gray-700 hover:text-amber-700 py-2"
            >
              Contact
            </button>
            <Button
              onClick={() => scrollToSection("contact")}
              className="w-full bg-amber-700 hover:bg-amber-800 text-white rounded-full py-6"
            >
              Reserve Table
            </Button>
          </div>
        </motion.div>
      )}
    </>
  );
}
