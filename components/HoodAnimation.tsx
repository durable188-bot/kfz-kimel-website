"use client";

import { useEffect, useRef } from "react";

export default function HoodAnimation() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const hasPlayed = useRef(false);

  useEffect(() => {
    const video = videoRef.current;
    const section = sectionRef.current;
    if (!video || !section) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const showText = () => {
      if (!contentRef.current) return;
      const items = contentRef.current.querySelectorAll(".anim-item");
      items.forEach((el, i) => {
        setTimeout(() => {
          (el as HTMLElement).style.opacity = "1";
          (el as HTMLElement).style.transform = "translateY(0)";
        }, i * 150);
      });
    };

    // If reduced motion, show text immediately
    if (prefersReduced) {
      showText();
      return;
    }

    // Safety fallback: show text after 7s regardless of video state
    let fallbackTimer: ReturnType<typeof setTimeout>;

    video.addEventListener("ended", showText);
    video.addEventListener("error", showText);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasPlayed.current) {
            hasPlayed.current = true;
            video.currentTime = 0;
            video.muted = true;
            const playPromise = video.play();
            if (playPromise !== undefined) {
              playPromise.catch(() => showText());
            }
            // Fallback: if video doesn't end within 7s, show text anyway
            fallbackTimer = setTimeout(showText, 7000);
          }
        });
      },
      { threshold: 0.1 }
    );

    observer.observe(section);

    return () => {
      observer.disconnect();
      clearTimeout(fallbackTimer);
    };
  }, []);

  return (
    <div
      ref={sectionRef}
      className="relative w-full overflow-hidden"
      style={{ height: "100vh", background: "#080808" }}
      aria-label="Motorhaube öffnet sich Animation"
    >
      {/* Workshop background — subtle behind video */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden
        style={{ zIndex: 1, opacity: 0.15 }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: "url('/images/workshop-interior.png')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
      </div>

      {/* Kling AI Video — hood opening */}
      <video
        ref={videoRef}
        className="absolute inset-0 w-full h-full"
        style={{ objectFit: "cover", objectPosition: "center", zIndex: 2 }}
        src="/images/hood-open.mp4"
        muted
        playsInline
        preload="auto"
        aria-hidden
      />

      {/* Cinematic vignette */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          zIndex: 3,
          background: `
            radial-gradient(ellipse 90% 70% at 50% 50%, transparent 40%, rgba(8,8,8,0.65) 100%),
            linear-gradient(0deg, rgba(8,8,8,0.7) 0%, transparent 25%, transparent 75%, rgba(8,8,8,0.5) 100%)
          `,
        }}
        aria-hidden
      />

      {/* Text — fades in after video ends */}
      <div
        ref={contentRef}
        className="absolute bottom-16 left-0 right-0 flex justify-center"
        style={{ zIndex: 10 }}
      >
        <div className="text-center max-w-2xl px-6">
          <div
            className="anim-item text-sm font-semibold tracking-widest uppercase mb-3"
            style={{
              color: "var(--accent)",
              fontFamily: "var(--font-inter)",
              opacity: 0,
              transform: "translateY(30px)",
              transition: "all 0.8s cubic-bezier(0.23,1,0.32,1)",
            }}
          >
            Jetzt entdecken
          </div>
          <h2
            className="anim-item"
            style={{
              fontFamily: "var(--font-oswald)",
              fontSize: "clamp(40px, 6vw, 80px)",
              color: "#fff",
              fontWeight: 700,
              lineHeight: 0.92,
              marginBottom: "16px",
              opacity: 0,
              transform: "translateY(30px)",
              transition: "all 0.8s cubic-bezier(0.23,1,0.32,1) 0.15s",
            }}
          >
            PRÄZISE · UNABHÄNGIG · FAIR
          </h2>
          <p
            className="anim-item text-base"
            style={{
              color: "var(--text-muted)",
              fontFamily: "var(--font-inter)",
              opacity: 0,
              transform: "translateY(30px)",
              transition: "all 0.8s cubic-bezier(0.23,1,0.32,1) 0.3s",
            }}
          >
            Von der Erstbesichtigung bis zum fertigen Gutachten — transparent und termingerecht.
          </p>
        </div>
      </div>
    </div>
  );
}
