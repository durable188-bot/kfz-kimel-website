"use client";

import { useEffect, useRef } from "react";
import { Award, Shield, Clock, Star } from "lucide-react";

const BADGES = [
  { icon: <Award size={18} />, title: "KFZ-Technikmeister", desc: "Kraftfahrzeugtechnikermeister mit langjähriger Erfahrung" },
  { icon: <Shield size={18} />, title: "Unabhängiger Sachverständiger", desc: "Keine Bindung an Versicherungen oder Werkstätten" },
  { icon: <Clock size={18} />, title: "Mo–Sa 8–20 Uhr", desc: "Telefonisch täglich bis 22:00 Uhr erreichbar" },
  { icon: <Star size={18} />, title: "Bayreuth & Umgebung", desc: "Gesamter Raum Oberfranken · Kostenfreie Anfahrt" },
];

export default function AboutSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const items = sectionRef.current?.querySelectorAll(".about-anim");
            items?.forEach((el, i) => {
              setTimeout(() => {
                (el as HTMLElement).style.opacity = "1";
                (el as HTMLElement).style.transform = "translateY(0) translateX(0)";
              }, i * 120);
            });
          }
        });
      },
      { threshold: 0.15 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="ueber-mich"
      ref={sectionRef}
      className="py-32 px-6 relative overflow-hidden"
      style={{ background: "var(--bg)" }}
    >
      {/* Accent glow */}
      <div
        className="absolute pointer-events-none"
        aria-hidden
        style={{
          left: "-20%",
          top: "20%",
          width: "50vw",
          height: "60vh",
          background: "radial-gradient(ellipse, rgba(255,69,0,0.05) 0%, transparent 60%)",
          filter: "blur(60px)",
        }}
      />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Left: Photo + badge */}
          <div
            className="about-anim relative"
            style={{
              opacity: 0,
              transform: "translateX(-40px)",
              transition: "all 0.9s cubic-bezier(0.23, 1, 0.32, 1)",
            }}
          >
            {/* Photo frame */}
            <div
              className="relative"
              style={{
                paddingTop: "120%",
                background: "var(--surface-2)",
                border: "1px solid var(--border)",
                borderRadius: "2px",
                overflow: "hidden",
              }}
            >
              {/* Gutachter / Appraiser photo */}
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  backgroundImage: "url('/images/appraiser.png')",
                  backgroundSize: "cover",
                  backgroundPosition: "center top",
                }}
              />
              {/* Orange gradient overlay bottom */}
              <div
                style={{
                  position: "absolute",
                  bottom: 0,
                  left: 0,
                  right: 0,
                  height: "40%",
                  background: "linear-gradient(0deg, rgba(8,8,8,0.8) 0%, transparent 100%)",
                }}
              />
              {/* Name overlay */}
              <div
                style={{
                  position: "absolute",
                  bottom: "24px",
                  left: "24px",
                  right: "24px",
                }}
              >
                <div
                  style={{
                    fontFamily: "var(--font-oswald)",
                    fontSize: "24px",
                    fontWeight: 700,
                    color: "#fff",
                    letterSpacing: "0.05em",
                  }}
                >
                  EDUARD KIMEL
                </div>
                <div
                  style={{
                    fontFamily: "var(--font-inter)",
                    fontSize: "13px",
                    color: "var(--accent)",
                    marginTop: "4px",
                  }}
                >
                  KFZ-Technikmeister & Sachverständiger
                </div>
              </div>
            </div>

            {/* Floating accent badge */}
            <div
              className="badge-shine absolute"
              style={{
                top: "-16px",
                right: "-16px",
                padding: "12px 20px",
                background: "var(--accent)",
                color: "#fff",
                fontFamily: "var(--font-oswald)",
                fontWeight: 700,
                fontSize: "13px",
                letterSpacing: "0.1em",
                boxShadow: "0 0 40px rgba(255,69,0,0.4)",
              }}
            >
              KFZ-TECHNIKMEISTER
            </div>
          </div>

          {/* Right: Text */}
          <div>
            <div
              className="about-anim"
              style={{
                opacity: 0,
                transform: "translateY(30px)",
                transition: "all 0.8s cubic-bezier(0.23, 1, 0.32, 1)",
              }}
            >
              <div
                className="text-sm font-semibold tracking-widest uppercase mb-4"
                style={{ color: "var(--accent)", fontFamily: "var(--font-inter)" }}
              >
                Über mich
              </div>
              <h2
                className="text-display mb-8"
                style={{
                  fontFamily: "var(--font-oswald)",
                  fontSize: "clamp(36px, 5vw, 60px)",
                  color: "#fff",
                  lineHeight: "1",
                }}
              >
                PRÄZISE ARBEIT.
                <br />
                <span style={{ color: "var(--text-muted)" }}>KLARE AUSSAGEN.</span>
              </h2>
            </div>

            <div
              className="about-anim"
              style={{
                opacity: 0,
                transform: "translateY(30px)",
                transition: "all 0.8s cubic-bezier(0.23, 1, 0.32, 1) 0.1s",
              }}
            >
              <p
                className="text-base leading-relaxed mb-6"
                style={{ color: "var(--text-muted)", fontFamily: "var(--font-inter)" }}
              >
                Als <strong style={{ color: "#fff" }}>Kraftfahrzeugtechnikermeister</strong> mit langjähriger
                Erfahrung rund ums KFZ begutachte ich Ihr Fahrzeug präzise und transparent. Nach dem
                Datenaustausch und der Begutachtung Ihres Fahrzeuges erstelle ich Ihr unabhängiges
                Gutachten für die Versicherung oder den Privatgebrauch.
              </p>
              <p
                className="text-base leading-relaxed mb-10"
                style={{ color: "var(--text-muted)", fontFamily: "var(--font-inter)" }}
              >
                Ich biete eine <strong style={{ color: "#fff" }}>kostenfreie Anfahrt</strong> zur Begutachtung
                Ihres Fahrzeugs vor Ort — auch direkt bei Ihnen zuhause. Je nach Bedarf auch mit
                Werkstattnutzung und Hebebühne möglich.
              </p>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {BADGES.map((badge, i) => (
                <div
                  key={badge.title}
                  className="about-anim glass-card p-5 flex gap-4 items-start"
                  style={{
                    opacity: 0,
                    transform: "translateY(30px)",
                    transition: `all 0.7s cubic-bezier(0.23, 1, 0.32, 1) ${0.2 + i * 0.08}s`,
                  }}
                >
                  <div
                    style={{
                      flexShrink: 0,
                      color: "var(--accent)",
                      marginTop: "2px",
                    }}
                  >
                    {badge.icon}
                  </div>
                  <div>
                    <div
                      className="font-semibold text-sm mb-1"
                      style={{ color: "#fff", fontFamily: "var(--font-oswald)", letterSpacing: "0.05em" }}
                    >
                      {badge.title.toUpperCase()}
                    </div>
                    <div
                      className="text-xs"
                      style={{ color: "var(--text-muted)", fontFamily: "var(--font-inter)" }}
                    >
                      {badge.desc}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
