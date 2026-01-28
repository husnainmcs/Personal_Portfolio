import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Sun, Moon, Menu, X } from "lucide-react";
import { useTheme } from "@/contexts/ThemeContext";

interface NavbarProps {
  transparent?: boolean;
}

export default function Navbar({ transparent = false }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { theme, toggleTheme, switchable } = useTheme();
  const [location] = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  const navLinks = [
    { href: "/projects", label: "Projects" },
    { href: "/skills", label: "Skills" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
  ];

  const bgClass = transparent && !scrolled
    ? "bg-transparent"
    : theme === "dark"
      ? "bg-slate-900/95 backdrop-blur-md shadow-lg"
      : "bg-white/95 backdrop-blur-md shadow-lg";

  return (
    <>
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${bgClass}`}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <Link href="/">
            <a className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              Ali Husnain
            </a>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href}>
                <a className={`hover:text-blue-400 transition ${
                  location === link.href ? "text-blue-400" : theme === "dark" ? "text-white" : "text-slate-800"
                }`}>
                  {link.label}
                </a>
              </Link>
            ))}

            {/* Theme Toggle */}
            {switchable && (
              <Button
                variant="ghost"
                size="icon"
                onClick={toggleTheme}
                className={theme === "dark" ? "text-white hover:bg-slate-800" : "text-slate-800 hover:bg-slate-200"}
              >
                {theme === "dark" ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </Button>
            )}

            <Link href="/dashboard">
              <a className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
                Dashboard
              </a>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-2 md:hidden">
            {switchable && (
              <Button
                variant="ghost"
                size="icon"
                onClick={toggleTheme}
                className={theme === "dark" ? "text-white" : "text-slate-800"}
              >
                {theme === "dark" ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </Button>
            )}
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={theme === "dark" ? "text-white" : "text-slate-800"}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className={`md:hidden border-t ${theme === "dark" ? "border-slate-700 bg-slate-900" : "border-slate-200 bg-white"}`}>
            <div className="px-4 py-4 space-y-3">
              {navLinks.map((link) => (
                <Link key={link.href} href={link.href}>
                  <a className={`block py-2 px-4 rounded-lg transition ${
                    location === link.href
                      ? "bg-blue-600 text-white"
                      : theme === "dark"
                        ? "text-white hover:bg-slate-800"
                        : "text-slate-800 hover:bg-slate-100"
                  }`}>
                    {link.label}
                  </a>
                </Link>
              ))}
              <Link href="/dashboard">
                <a className="block py-2 px-4 bg-blue-600 text-white rounded-lg text-center hover:bg-blue-700 transition">
                  Dashboard
                </a>
              </Link>
            </div>
          </div>
        )}
      </nav>
    </>
  );
}
