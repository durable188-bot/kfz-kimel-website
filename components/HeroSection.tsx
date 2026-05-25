"use client";

import { useEffect, useRef } from "react";
import { ChevronDown, Award, MapPin, Clock } from "lucide-react";

export default function HeroSection() {
  const titleRef = useRef<HTMLDivElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (hasAnimated.current) return;
    hasAnimated.current = true;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const lines = titleRef.current?.querySelectorAll(".reveal-line");
    lines?.forEach((el, i) => {
      (el as HTMLElement).style.opacity = "0";
      (el as HTMLElement).style.transform = "translateY(60px)";
      setTimeout(() => {
        (el as HTMLElement).style.transition = "all 0.9s cubic-bezier(0.23, 1, 0.32, 1)";
        (el as HTMLElement).style.opacity = "1";
        (el as HTMLElement).style.transform = "translateY(0)";
      }, 200 + i * 120);
    });
  }, []);

  return (
    <section
      className="relative min-h-screen flex flex-col justify-center overflow-hidden"
      style={{ background: "var(--bg)" }}
    >
      {/* Background: abstract automotive grid */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden>
        {/* Radial gradient spotlight */}
        <div
          className="absolute"
          style={{
            right: "-10%",
            top: "10%",
            width: "60vw",
            height: "80vh",
            background:
              "radial-gradient(ellipse at center, rgba(255,69,0,0.06) 0%, rgba(255,69,0,0.02) 40%, transparent 70%)",
          }}
        />
        {/* Grid lines */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)
            `,
            backgroundSize: "80px 80px",
          }}
        />
      </div>

      {/* Car Illustration: Stylized via CSS/SVG */}
      <div
        className="absolute right-0 bottom-0 pointer-events-none hidden lg:block"
        aria-hidden
        style={{ width: "55vw", height: "80vh" }}
      >
        {/* Silhouette gradient representing car */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: `
              radial-gradient(ellipse 60% 30% at 50% 75%, rgba(255,69,0,0.08) 0%, transparent 70%),
              radial-gradient(ellipse 80% 60% at 50% 60%, rgba(20,20,20,0.9) 0%, transparent 80%)
            `,
          }}
        />
        {/* BMW M3 Hero Image */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url('/images/hero-car.png')`,
            backgroundSize: "contain",
            backgroundPosition: "right center",
            backgroundRepeat: "no-repeat",
            opacity: 0.95,
          }}
        />
        {/* Fade-in von links — Text bleibt lesbar */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(90deg, #080808 0%, #080808 15%, rgba(8,8,8,0.5) 45%, transparent 70%)",
          }}
        />
        {/* Orange ground reflection */}
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: "10%",
            right: "10%",
            height: "100px",
            background: "radial-gradient(ellipse at center bottom, rgba(255,69,0,0.15) 0%, transparent 70%)",
            filter: "blur(20px)",
          }}
        />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-32 pb-20">
        <div ref={titleRef} className="max-w-2xl">
          {/* Eyebrow */}
          <div
            className="reveal-line inline-flex items-center gap-2 mb-6 px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase"
            style={{
              border: "1px solid rgba(255,69,0,0.3)",
              background: "rgba(255,69,0,0.06)",
              color: "var(--accent)",
              fontFamily: "var(--font-inter)",
            }}
          >
            <Award size={12} />
            KFZ-Technikmeister · Unabhängiger Sachverständiger
          </div>

          {/* Main Title */}
          <h1
            className="reveal-line text-display mb-2"
            style={{
              fontFamily: "var(--font-oswald)",
              fontSize: "clamp(72px, 10vw, 140px)",
              color: "#fff",
            }}
          >
            SACHVER-
          </h1>
          <h1
            className="reveal-line text-display mb-8"
            style={{
              fontFamily: "var(--font-oswald)",
              fontSize: "clamp(72px, 10vw, 140px)",
              color: "var(--accent)",
            }}
          >
            STÄNDIGER
          </h1>

          {/* Subline */}
          <p
            className="reveal-line text-lg md:text-xl mb-10 leading-relaxed"
            style={{ color: "var(--text-muted)", fontFamily: "var(--font-inter)", maxWidth: "480px" }}
          >
            Eduard Kimel — Ihr Experte für Schadensgutachten, Wertgutachten und Fahrzeugbewertungen
            in Bayreuth und Umgebung.
          </p>

          {/* USP Pills */}
          <div className="reveal-line flex flex-wrap gap-3 mb-10">
            {[
              { icon: <Award size={14} />, text: "Kostenlos bei Haftpflicht" },
              { icon: <MapPin size={14} />, text: "Bayreuth & Umgebung" },
              { icon: <Clock size={14} />, text: "Mo–Sa 8–20 Uhr" },
            ].map((item) => (
              <div
                key={item.text}
                className="flex items-center gap-2 px-4 py-2 rounded-sm text-sm font-medium"
                style={{
                  background: "var(--surface)",
                  border: "1px solid var(--border)",
                  color: "var(--text-muted)",
                  fontFamily: "var(--font-inter)",
                }}
              >
                <span style={{ color: "var(--accent)" }}>{item.icon}</span>
                {item.text}
              </div>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="reveal-line flex flex-col sm:flex-row gap-4">
            <a
              href="tel:+491626883779"
              className="btn-glow inline-flex items-center justify-center gap-3 px-8 py-4 text-base font-bold uppercase tracking-wider cursor-pointer transition-all duration-300"
              style={{
                background: "var(--accent)",
                color: "#fff",
                fontFamily: "var(--font-oswald)",
                letterSpacing: "0.1em",
              }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13.6 19.79 19.79 0 0 1 1.6 5.06 2 2 0 0 1 3.56 2.87h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 10.4a16 16 0 0 0 6 6l.9-.9a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 21.46 18Z"/></svg>
              +49 162 6883779
            </a>
            <a
              href="#leistungen"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-bold uppercase tracking-wider transition-all duration-300 cursor-pointer"
              style={{
                border: "1px solid var(--border-strong)",
                color: "#fff",
                fontFamily: "var(--font-oswald)",
                letterSpacing: "0.1em",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = "var(--accent)";
                (e.currentTarget as HTMLElement).style.color = "var(--accent)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = "var(--border-strong)";
                (e.currentTarget as HTMLElement).style.color = "#fff";
              }}
            >
              Leistungen entdecken
              <ChevronDown size={16} />
            </a>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div
        className="scroll-indicator absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer"
        onClick={() => document.getElementById("leistungen")?.scrollIntoView({ behavior: "smooth" })}
        aria-label="Nach unten scrollen"
      >
        <span className="text-xs tracking-widest uppercase" style={{ color: "var(--text-subtle)", fontFamily: "var(--font-inter)" }}>
          Scroll
        </span>
        <div
          className="w-6 h-10 rounded-full flex items-start justify-center pt-2"
          style={{ border: "1px solid var(--border-strong)" }}
        >
          <div
            className="w-1 h-2 rounded-full"
            style={{
              background: "var(--accent)",
              animation: "bounce-soft 2s ease-in-out infinite",
            }}
          />
        </div>
      </div>
    </section>
  );
}
