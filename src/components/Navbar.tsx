"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  Phone,
  Mail,
  MapPin,
  ChevronDown,
  Menu,
  X,
  Instagram,
  Youtube,
  Linkedin,
  Twitter,
} from "lucide-react";

const navLinks = [
  { name: "Home", href: "/" },
  {
    name: "About Us",
    href: "/about",
    dropdown: [
      { name: "Who Are We", href: "/about" },
      { name: "Vision & Mission", href: "/about/vision-mission" },
    ],
  },
  {
    name: "Properties",
    href: "/properties",
    dropdown: [
      { name: "Ongoing Projects", href: "/properties/ongoing" },
      { name: "Upcoming Projects", href: "/properties/upcoming" },
    ],
  },
  { name: "Gallery", href: "/gallery" },
  { name: "Contact Us", href: "/contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* Top Bar */}
      <motion.div
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="hidden lg:block bg-[var(--color-dark)] text-white text-sm"
      >
        <div className="max-w-7xl mx-auto px-6 py-2 flex justify-between items-center">
          <div className="flex items-center gap-6">
            <a
              href="tel:+919031630070"
              className="flex items-center gap-2 hover:text-[var(--color-gold)] transition-colors"
            >
              <Phone size={14} />
              <span>+91 9031630070</span>
            </a>
            <a
              href="tel:+919031630071"
              className="flex items-center gap-2 hover:text-[var(--color-gold)] transition-colors"
            >
              <Phone size={14} />
              <span>+91 9031630071</span>
            </a>
            <a
              href="tel:+919031630072"
              className="flex items-center gap-2 hover:text-[var(--color-gold)] transition-colors"
            >
              <Phone size={14} />
              <span>+91 9031630072</span>
            </a>
            <a
              href="mailto:info@worldwideprominentproperties.com"
              className="flex items-center gap-2 hover:text-[var(--color-gold)] transition-colors"
            >
              <Mail size={14} />
              <span>info@worldwideprominentproperties.com</span>
            </a>
          </div>
          <div className="flex items-center gap-4">
            <a
              href="https://www.instagram.com/official_wpp/"
              target="_blank"
              className="hover:text-[var(--color-gold)] transition-colors"
            >
              <Instagram size={16} />
            </a>
            <a
              href="https://www.youtube.com/@Official_WPP"
              target="_blank"
              className="hover:text-[var(--color-gold)] transition-colors"
            >
              <Youtube size={16} />
            </a>
            <a
              href="https://x.com/official_wpp"
              target="_blank"
              className="hover:text-[var(--color-gold)] transition-colors"
            >
              <Twitter size={16} />
            </a>
          </div>
        </div>
      </motion.div>

      {/* Main Navbar */}
      <div className={`fixed w-full z-50 transition-all duration-500 ease-out ${scrolled ? 'top-4' : 'top-8'}`}>
        <motion.nav
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ type: "spring", stiffness: 100, damping: 20 }}
          className={`mx-auto transition-all duration-500 rounded-full border ${
            scrolled
              ? "max-w-5xl bg-white/80 backdrop-blur-xl shadow-[0_8px_30px_rgba(0,0,0,0.05)] border-white"
              : "max-w-7xl bg-white/10 backdrop-blur-md shadow-lg border-white/20"
          }`}
        >
          <div className="px-6 py-3 flex justify-between items-center">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 group">
            <motion.div
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
              className="relative w-16 h-16 sm:w-20 sm:h-20"
            >
              <Image
                src="/logo.png"
                alt="WorldWide Prominent Properties"
                fill
                className="object-contain"
                priority
              />
            </motion.div>
            <div className="hidden md:block">
              <h1 className={`text-xl font-bold leading-tight heading-premium transition-colors duration-500 ${scrolled ? 'text-[var(--color-dark)]' : 'text-white'}`}>
                WorldWide Prominent
              </h1>
              <p className="text-[10px] text-[var(--color-gold)] font-bold tracking-[0.3em] uppercase">
                Properties
              </p>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-2">
            {navLinks.map((link) => (
              <div
                key={link.name}
                className="relative"
                onMouseEnter={() =>
                  link.dropdown && setActiveDropdown(link.name)
                }
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <Link
                  href={link.href}
                  className={`flex items-center gap-1 px-4 py-2.5 text-sm font-semibold rounded-full transition-all duration-300 relative overflow-hidden group ${
                    scrolled ? 'text-gray-700 hover:text-[var(--color-dark)]' : 'text-white hover:text-[var(--color-gold)]'
                  }`}
                >
                  <span className="relative z-10">{link.name}</span>
                  <div className={`absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${scrolled ? 'bg-gray-100' : 'bg-white/10'}`} />
                  {link.dropdown && (
                    <ChevronDown
                      size={14}
                      className={`relative z-10 transition-transform duration-300 ${
                        activeDropdown === link.name ? "rotate-180 text-[var(--color-gold)]" : ""
                      }`}
                    />
                  )}
                </Link>

                {/* Dropdown */}
                <AnimatePresence>
                  {link.dropdown && activeDropdown === link.name && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      transition={{ duration: 0.2 }}
                      className="absolute top-full left-0 mt-1 bg-white rounded-xl shadow-xl border border-gray-100 py-2 min-w-[200px] overflow-hidden"
                    >
                      {link.dropdown.map((item) => (
                        <Link
                          key={item.name}
                          href={item.href}
                          className="block px-5 py-3 text-sm text-gray-700 hover:text-[var(--color-dark)] font-medium hover:bg-gray-50 transition-colors"
                        >
                          {item.name}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}

            <Link
              href="https://forms.gle/example"
              target="_blank"
              className="group relative ml-4 px-6 py-2.5 bg-[#171717] text-white text-sm font-bold rounded-full overflow-hidden transition-all duration-300 shadow-[0_4px_15px_rgba(0,0,0,0.1)] hover:shadow-[0_8px_25px_rgba(212,175,55,0.3)] hover:scale-105"
            >
              <span className="relative z-10 group-hover:text-[#171717] transition-colors duration-500">Book Now</span>
              <div className="absolute inset-0 bg-gradient-to-r from-[var(--color-gold)] to-[var(--color-gold-light)] translate-y-[100%] group-hover:translate-y-[0%] transition-transform duration-500 ease-out" />
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className={`lg:hidden p-2 rounded-full transition-colors ${scrolled ? 'text-[var(--color-dark)] hover:bg-gray-100' : 'text-white hover:bg-white/20'}`}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="lg:hidden bg-white/95 backdrop-blur-xl border-t border-gray-100 overflow-hidden mx-4 mt-2 rounded-2xl shadow-2xl absolute left-0 right-0"
            >
              <div className="px-6 py-4 space-y-1">
                {navLinks.map((link) => (
                  <div key={link.name}>
                    <Link
                      href={link.href}
                      onClick={() => {
                        if (!link.dropdown) setMobileOpen(false);
                      }}
                      className="flex items-center justify-between py-3 text-[var(--color-dark)] font-bold border-b border-gray-100"
                    >
                      {link.name}
                      {link.dropdown && <ChevronDown size={16} />}
                    </Link>
                    {link.dropdown && (
                      <div className="pl-4 space-y-1 bg-gray-50/50 rounded-lg p-2 mt-1">
                        {link.dropdown.map((item) => (
                          <Link
                            key={item.name}
                            href={item.href}
                            onClick={() => setMobileOpen(false)}
                            className="block py-2.5 text-sm text-gray-600 font-medium hover:text-[var(--color-dark)]"
                          >
                            {item.name}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
                <div className="pt-4 pb-2">
                  <Link
                    href="https://forms.gle/example"
                    target="_blank"
                    className="flex justify-center w-full px-6 py-3.5 bg-[var(--color-dark)] text-white font-bold rounded-full text-center hover:bg-[var(--color-dark-lighter)] transition-colors"
                  >
                    Book Now
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        </motion.nav>
      </div>
    </>
  );
}
