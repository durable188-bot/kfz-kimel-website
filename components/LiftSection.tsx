"use client";

import { useEffect, useRef } from "react";

const STEPS = [
  {
    num: "01",
    title: "Kontaktaufnahme",
    desc: "Rufen Sie an oder schreiben Sie per WhatsApp. Schnelle Terminvereinbarung — oft noch am selben Tag.",
  },
  {
    num: "02",
    title: "Fahrzeuginspektion",
    desc: "Ich komme zu Ihnen oder Sie bringen das Fahrzeug — flexibel nach Ihren Bedürfnissen.",
  },
  {
    num: "03",
    title: "Gutachtenerstellung",
    desc: "Professionelle Dokumentation mit Fotobeweis. Präzise und lückenlos für Versicherungen und Gerichte.",
  },
  {
    num: "04",
    title: "Übergabe & Beratung",
    desc: "Sie erhalten Ihr rechtssicheres Gutachten inklusive persönlicher Erläuterung aller Befunde.",
  },
];

export default function LiftSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const carRef = useRef<HTMLDivElement>(null);
  const platformRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const loadGSAP = async () => {
      const { gsap } = await import("gsap");
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      gsap.registerPlugin(ScrollTrigger);

      if (!sectionRef.current || !carRef.current || !platformRef.current) return;

      // Car lifts up on scroll
      gsap.fromTo(
        [carRef.current, platformRef.current],
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
            toggleActions: "play none none none",
          },
        }
      );

      // Stagger the step cards
      gsap.fromTo(
        sectionRef.current.querySelectorAll(".step-card"),
        { opacity: 0, x: -30 },
        {
          opacity: 1,
          x: 0,
          stagger: 0.15,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 60%",
            toggleActions: "play none none none",
          },
        }
      );
    };

    loadGSAP();
  }, []);

  return (
    <section
      id="ablauf"
      ref={sectionRef}
      className="py-32 px-6 relative overflow-hidden"
      style={{ background: "var(--surface)" }}
    >
      {/* Workshop background, very subtle */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden
        style={{
          backgroundImage: "url('/images/workshop-interior.png')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          opacity: 0.06,
        }}
      />
      {/* Grid pattern overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden
        style={{
          backgroundImage: `linear-gradient(rgba(255,69,0,0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,69,0,0.03) 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          {/* Left: Hebebühne illustration */}
          <div className="relative flex flex-col items-center justify-end" style={{ height: "500px" }}>
            {/* Workshop floor */}
            <div
              style={{
                position: "absolute",
                bottom: 0,
                left: 0,
                right: 0,
                height: "30px",
                background: "var(--surface-2)",
                borderTop: "2px solid var(--border)",
              }}
            />
            {/* Lift columns */}
            {["-30%", "30%"].map((left, i) => (
              <div
                key={i}
                style={{
                  position: "absolute",
                  bottom: "30px",
                  left: `calc(50% + ${left})`,
                  transform: "translateX(-50%)",
                  width: "12px",
                  height: "320px",
                  background: "linear-gradient(180deg, #444 0%, #2a2a2a 100%)",
                  borderRadius: "2px",
                }}
              />
            ))}
            {/* Lift platform */}
            <div
              ref={platformRef}
              style={{
                position: "absolute",
                bottom: "200px",
                left: "10%",
                right: "10%",
                height: "14px",
                background: "linear-gradient(90deg, #333, #444, #333)",
                borderRadius: "2px",
                boxShadow: "0 4px 20px rgba(0,0,0,0.5), 0 0 40px rgba(255,69,0,0.06)",
              }}
            />
            {/* Car on lift */}
            <div
              ref={carRef}
              style={{
                position: "absolute",
                bottom: "214px",
                left: "5%",
                right: "5%",
                height: "160px",
              }}
            >
              {/* Replace with Midjourney car-on-lift image */}
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background: `url('/images/car-lift.jpg') center/contain no-repeat`,
                }}
              />
              {/* CSS car silhouette fallback */}
              <svg
                viewBox="0 0 500 180"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                style={{ width: "100%", height: "100%" }}
              >
                <path
                  d="M40 140 L70 110 L130 85 L200 75 L300 75 L370 85 L430 110 L460 140 Z"
                  fill="#1a1a1a"
                  stroke="#2a2a2a"
                  strokeWidth="1"
                />
                <path
                  d="M130 75 L160 35 L230 20 L270 20 L340 35 L370 75 Z"
                  fill="#111"
                  stroke="#222"
                  strokeWidth="1"
                />
                <path
                  d="M135 73 L163 37 L230 22 L270 22 L337 37 L365 73 Z"
                  fill="rgba(100,150,200,0.06)"
                  stroke="#1f1f1f"
                  strokeWidth="0.5"
                />
                <circle cx="130" cy="148" r="30" fill="#0d0d0d" stroke="#2a2a2a" strokeWidth="2" />
                <circle cx="130" cy="148" r="18" fill="#111" stroke="#333" strokeWidth="1" />
                <circle cx="370" cy="148" r="30" fill="#0d0d0d" stroke="#2a2a2a" strokeWidth="2" />
                <circle cx="370" cy="148" r="18" fill="#111" stroke="#333" strokeWidth="1" />
                {/* Orange accent: grill */}
                <line x1="42" y1="130" x2="42" y2="145" stroke="var(--accent)" strokeWidth="2" />
                <line x1="52" y1="128" x2="52" y2="146" stroke="var(--accent)" strokeWidth="1.5" />
                <line x1="62" y1="126" x2="62" y2="147" stroke="var(--accent)" strokeWidth="1.5" />
              </svg>
            </div>

            {/* Lift label */}
            <div
              className="absolute top-0 right-0 px-4 py-2 text-xs font-semibold uppercase tracking-widest"
              style={{
                background: "rgba(255,69,0,0.1)",
                border: "1px solid rgba(255,69,0,0.2)",
                color: "var(--accent)",
                fontFamily: "var(--font-inter)",
              }}
            >
              Professionelle Inspektion
            </div>
          </div>

          {/* Right: Process Steps */}
          <div>
            <div
              className="text-sm font-semibold tracking-widest uppercase mb-4"
              style={{ color: "var(--accent)", fontFamily: "var(--font-inter)" }}
            >
              So funktioniert&apos;s
            </div>
            <h2
              className="text-display mb-12"
              style={{
                fontFamily: "var(--font-oswald)",
                fontSize: "clamp(36px, 5vw, 64px)",
                color: "#fff",
              }}
            >
              DER ABLAUF —
              <br />
              <span style={{ color: "var(--accent)" }}>EINFACH & SCHNELL</span>
            </h2>

            <div className="flex flex-col gap-0">
              {STEPS.map((step, i) => (
                <div
                  key={step.num}
                  className="step-card flex gap-6 pb-10 relative"
                  style={{
                    borderLeft: i < STEPS.length - 1 ? "1px solid var(--border)" : "1px solid transparent",
                    paddingLeft: "32px",
                  }}
                >
                  {/* Step number dot */}
                  <div
                    style={{
                      position: "absolute",
                      left: "-18px",
                      top: 0,
                      width: "36px",
                      height: "36px",
                      background: "var(--surface-2)",
                      border: "1px solid var(--border)",
                      borderRadius: "50%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <span
                      style={{
                        fontFamily: "var(--font-oswald)",
                        fontSize: "13px",
                        fontWeight: 700,
                        color: "var(--accent)",
                      }}
                    >
                      {step.num}
                    </span>
                  </div>
                  <div>
                    <h3
                      className="font-bold mb-2"
                      style={{ fontFamily: "var(--font-oswald)", color: "#fff", letterSpacing: "0.05em" }}
                    >
                      {step.title.toUpperCase()}
                    </h3>
                    <p
                      className="text-sm leading-relaxed"
                      style={{ color: "var(--text-muted)", fontFamily: "var(--font-inter)" }}
                    >
                      {step.desc}
                    </p>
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
