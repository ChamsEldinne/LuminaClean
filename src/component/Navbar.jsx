"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Icon from "./Icon";
import Link from "next/link";
import { usePathname } from "next/navigation";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", id: "home", href: "/" },
    { name: "Residential", id: "residential", href: "/residential" },
    { name: "Commercial", id: "commercial", href: "/commercial" },
  ];

  // Determine active page based on pathname
  const getActiveId = () => {
    if (pathname === "/") return "home";
    if (pathname === "/residential") return "residential";
    if (pathname === "/commercial") return "commercial";
    if (pathname === "/booking") return "booking";
    return "home";
  };

  const activePage = getActiveId();

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? "bg-white/90 backdrop-blur-md py-3 shadow-lg" : "bg-transparent py-5"}`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <Link
          className="flex items-center gap-2 cursor-pointer group"
          href={"/"}
        >
          <div className="bg-emerald-600 p-2 rounded-xl group-hover:rotate-12 transition-transform">
            <Icon name="sparkles" className="text-white w-6 h-6" />
          </div>
          <span
            className={`text-2xl font-bold tracking-tight ${activePage !== "home" && !isScrolled ? "text-white" : "text-slate-900"} `}
          >
            Lumina<span className="text-emerald-600">Clean</span>
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.id}
              href={link.href}
              className={`font-medium transition-colors hover:text-emerald-600 ${activePage === link.id ? "text-emerald-600" : activePage !== "home" && !isScrolled ? "text-white" : "text-slate-600"}`}
            >
              {link.name}
            </Link>
          ))}
          <Link
            href="#booking"
            className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-2.5 rounded-full font-semibold transition-all shadow-md"
          >
            Get a Quote
          </Link>
        </div>

        <button
          className={`md:hidden ${activePage !== "home" && !isScrolled ? "text-white" : "text-slate-900"}`}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          <Icon name={isMobileMenuOpen ? "x" : "menu"} className="w-7 h-7" />
        </button>
      </div>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-white shadow-2xl border-t border-slate-100 p-6 flex flex-col gap-4 md:hidden"
          >
            {navLinks.map((link) => (
              <Link
                key={link.id}
                href={link.href}
                onClick={() => {
                  setIsMobileMenuOpen(false);
                }}
                className={`text-left text-lg font-medium p-2 rounded-lg ${activePage === link.id ? "bg-emerald-50 text-emerald-600" : "text-slate-600"}`}
              >
                {link.name}
              </Link>
            ))}
            <Link
              href="/booking"
              onClick={() => {
                setIsMobileMenuOpen(false);
              }}
              className="bg-emerald-600 text-white p-4 rounded-xl font-bold mt-2 text-center"
            >
              Get a Quote
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
