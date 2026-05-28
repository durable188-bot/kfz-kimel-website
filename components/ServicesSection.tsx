"use client";

import { useEffect, useRef } from "react";

const SERVICES = [
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M9 11H5a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-6a2 2 0 0 0-2-2h-4"/>
        <path d="M12 2v9"/>
        <path d="M8 6l4-4 4 4"/>
      </svg>
    ),
    title: "Schadensgutachten",
    desc: "Vollständige und rechtssichere Dokumentation nach Verkehrsunfällen. Bei Haftpflichtschäden trägt die gegnerische Versicherung alle Kosten.",
    badge: "Kostenlos bei Haftpflicht",
    highlight: true,
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 2a10 10 0 1 0 10 10"/>
        <path d="M12 6v6l4 2"/>
        <path d="M22 2 12 12"/>
      </svg>
    ),
    title: "Wertgutachten",
    desc: "Marktgerechte Bewertung Ihres Fahrzeugs für Kauf, Verkauf, Versicherung oder steuerliche Zwecke. Zertifiziert und anerkannt.",
    badge: null,
    highlight: false,
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="2" y="3" width="20" height="14" rx="2"/>
        <path d="M8 21h8M12 17v4"/>
      </svg>
    ),
    title: "Fahrzeugbewertung",
    desc: "Professionelle Einschätzung des aktuellen Fahrzeugwertes — für Händler, Privatpersonen und Gewerbetreibende.",
    badge: null,
    highlight: false,
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
        <polyline points="14 2 14 8 20 8"/>
        <line x1="16" y1="13" x2="8" y2="13"/>
        <line x1="16" y1="17" x2="8" y2="17"/>
        <polyline points="10 9 9 9 8 9"/>
      </svg>
    ),
    title: "Reparaturbestätigung",
    desc: "Fotodokumentation und Bestätigung der fachgerechten Instandsetzung. Nachweis für Versicherungen und Käufer.",
    badge: null,
    highlight: false,
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <line x1="12" y1="1" x2="12" y2="23"/>
        <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
      </svg>
    ),
    title: "Kostenvoranschlag",
    desc: "Transparente Aufstellung der anfallenden Reparaturkosten — für Teil- und Vollkaskoschäden sowie Privatrechnungen.",
    badge: null,
    highlight: false,
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="12" r="10"/>
        <path d="M12 8v4l3 3"/>
        <path d="M3.5 6.5l2 2"/>
        <path d="M20.5 6.5l-2 2"/>
      </svg>
    ),
    title: "Classic Car Gutachten",
    desc: "Für Liebhaber klassischer Fahrzeuge: Spezielle Gutachten, die Zustand und Wert des Fahrzeugs genau dokumentieren.",
    badge: null,
    highlight: false,
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13.6 19.79 19.79 0 0 1 1.6 5.06 2 2 0 0 1 3.56 2.87h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 10.4a16 16 0 0 0 6 6z"/>
      </svg>
    ),
    title: "Kostenfreie Beratung",
    desc: "Haben Sie Fragen nach einem Unfall oder Unsicherheiten? Wir beraten Sie kostenlos telefonisch — auch zu weiteren Schritten.",
    badge: "Kostenlos",
    highlight: false,
  },
];

export default function ServicesSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const cards = sectionRef.current?.querySelectorAll(".service-card");
            cards?.forEach((card, i) => {
              setTimeout(() => {
                (card as HTMLElement).style.opacity = "1";
                (card as HTMLElement).style.transform = "translateY(0)";
              }, i * 100);
            });
          }
        });
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="leistungen"
      ref={sectionRef}
      className="py-32 px-6"
      style={{ background: "var(--bg)" }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="mb-20">
          <div
            className="text-sm font-semibold tracking-widest uppercase mb-4"
            style={{ color: "var(--accent)", fontFamily: "var(--font-inter)" }}
          >
            Unsere Leistungen
          </div>
          <h2
            className="text-display mb-6"
            style={{
              fontFamily: "var(--font-oswald)",
              fontSize: "clamp(40px, 6vw, 80px)",
              color: "#fff",
              maxWidth: "600px",
            }}
          >
            ALLES AUS EINER HAND
          </h2>
          <p
            className="text-lg"
            style={{ color: "var(--text-muted)", maxWidth: "520px", fontFamily: "var(--font-inter)", lineHeight: 1.7 }}
          >
            Als zertifizierter KFZ-Meister biete ich Ihnen alle Gutachterleistungen — präzise,
            unabhängig und rechtssicher.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service, i) => (
            <div
              key={service.title}
              className="service-card glass-card p-8 cursor-default"
              style={{
                opacity: 0,
                transform: "translateY(40px)",
                transition: `all 0.7s cubic-bezier(0.23, 1, 0.32, 1) ${i * 0.05}s`,
                position: "relative",
                overflow: "hidden",
              }}
            >
              {/* Orange accent line top */}
              <div
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  right: 0,
                  height: "2px",
                  background: service.highlight
                    ? "var(--accent)"
                    : "transparent",
                  transition: "background 0.3s",
                }}
              />

              {/* Icon */}
              <div
                className="mb-6 w-14 h-14 flex items-center justify-center rounded-sm"
                style={{
                  background: service.highlight
                    ? "rgba(255,69,0,0.12)"
                    : "var(--surface-2)",
                  color: service.highlight ? "var(--accent)" : "var(--chrome)",
                  border: service.highlight
                    ? "1px solid rgba(255,69,0,0.2)"
                    : "1px solid var(--border)",
                }}
              >
                {service.icon}
              </div>

              {/* Title */}
              <h3
                className="text-xl font-bold mb-3"
                style={{
                  fontFamily: "var(--font-oswald)",
                  color: "#fff",
                  letterSpacing: "0.03em",
                }}
              >
                {service.title.toUpperCase()}
              </h3>

              {/* Description */}
              <p
                className="text-sm leading-relaxed mb-5"
                style={{ color: "var(--text-muted)", fontFamily: "var(--font-inter)" }}
              >
                {service.desc}
              </p>

              {/* Badge */}
              {service.badge && (
                <div
                  className="badge-shine inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold"
                  style={{
                    border: "1px solid rgba(255,69,0,0.3)",
                    color: "var(--accent)",
                    fontFamily: "var(--font-inter)",
                  }}
                >
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
                  {service.badge}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div
          className="mt-16 p-8 md:p-12 rounded-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
          style={{
            background: "var(--surface)",
            border: "1px solid var(--border)",
          }}
        >
          <div>
            <div
              className="text-xl font-bold mb-2"
              style={{ fontFamily: "var(--font-oswald)", color: "#fff", letterSpacing: "0.05em" }}
            >
              BEI HAFTPFLICHTSCHÄDEN: SIE ZAHLEN NICHTS.
            </div>
            <p className="text-sm" style={{ color: "var(--text-muted)", fontFamily: "var(--font-inter)" }}>
              Die Kosten des Gutachtens übernimmt die gegnerische Kfz-Haftpflichtversicherung vollständig.
            </p>
          </div>
          <a
            href="tel:+491626883779"
            className="btn-glow flex-shrink-0 px-8 py-4 font-bold uppercase tracking-wider text-sm cursor-pointer transition-all duration-300"
            style={{
              background: "var(--accent)",
              color: "#fff",
              fontFamily: "var(--font-oswald)",
            }}
          >
            Jetzt Anfragen →
          </a>
        </div>
      </div>
    </section>
  );
}
