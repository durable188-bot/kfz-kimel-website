"use client";

import { useEffect, useState } from "react";
import { Phone, Menu, X } from "lucide-react";

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { label: "Leistungen", href: "#leistungen" },
    { label: "Über Mich", href: "#ueber-mich" },
    { label: "Ablauf", href: "#ablauf" },
    { label: "Kontakt", href: "#kontakt" },
  ];

  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
        style={{
          background: scrolled
            ? "rgba(8,8,8,0.95)"
            : "transparent",
          backdropFilter: scrolled ? "blur(20px)" : "none",
          borderBottom: scrolled ? "1px solid rgba(255,255,255,0.06)" : "none",
          padding: scrolled ? "12px 0" : "24px 0",
        }}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center gap-3 group">
            <div
              className="w-10 h-10 flex items-center justify-center rounded-sm"
              style={{ background: "var(--accent)", fontFamily: "var(--font-oswald)" }}
            >
              <span className="text-white font-bold text-lg leading-none">K</span>
            </div>
            <div>
              <div
                className="text-white font-bold text-sm tracking-widest uppercase"
                style={{ fontFamily: "var(--font-oswald)" }}
              >
                Kimel
              </div>
              <div className="text-xs tracking-wider" style={{ color: "var(--text-muted)", lineHeight: 1 }}>
                Sachverständigenbüro
              </div>
            </div>
          </a>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hover-underline text-sm font-medium transition-colors duration-200"
                style={{ color: "var(--text-muted)", fontFamily: "var(--font-inter)" }}
                onMouseEnter={(e) => ((e.target as HTMLElement).style.color = "#fff")}
                onMouseLeave={(e) => ((e.target as HTMLElement).style.color = "var(--text-muted)")}
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-4">
            <a
              href="tel:+491626883779"
              className="flex items-center gap-2 text-sm font-semibold transition-all duration-300 px-5 py-2.5 rounded-sm cursor-pointer"
              style={{
                background: "var(--accent)",
                color: "#fff",
                fontFamily: "var(--font-oswald)",
                letterSpacing: "0.05em",
              }}
            >
              <Phone size={14} />
              +49 162 6883779
            </a>
          </div>

          {/* Mobile Toggle */}
          <button
            className="md:hidden p-2"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Menü öffnen"
            style={{ color: "var(--text)" }}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className="fixed inset-0 z-40 md:hidden transition-all duration-300"
        style={{
          background: "rgba(8,8,8,0.98)",
          backdropFilter: "blur(20px)",
          opacity: mobileOpen ? 1 : 0,
          pointerEvents: mobileOpen ? "auto" : "none",
          transform: mobileOpen ? "translateX(0)" : "translateX(100%)",
        }}
      >
        <div className="flex flex-col items-center justify-center h-full gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="text-3xl font-bold uppercase tracking-widest transition-colors duration-200"
              style={{ fontFamily: "var(--font-oswald)", color: "var(--text)" }}
            >
              {link.label}
            </a>
          ))}
          <a
            href="tel:+491626883779"
            className="mt-4 flex items-center gap-2 text-lg font-bold px-8 py-4"
            style={{ background: "var(--accent)", color: "#fff", fontFamily: "var(--font-oswald)" }}
          >
            <Phone size={18} />
            Jetzt Anrufen
          </a>
        </div>
      </div>
    </>
  );
}
