"use client";

import { useState, useRef, useEffect } from "react";
import { Phone, Mail, MapPin, Clock, MessageCircle, Send } from "lucide-react";

export default function ContactSection() {
  const [form, setForm] = useState({ name: "", phone: "", email: "", message: "" });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1000));
    setLoading(false);
    setSent(true);
  };

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const items = sectionRef.current?.querySelectorAll(".contact-anim");
            items?.forEach((el, i) => {
              setTimeout(() => {
                (el as HTMLElement).style.opacity = "1";
                (el as HTMLElement).style.transform = "translateY(0)";
              }, i * 80);
            });
          }
        });
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const inputStyle = {
    width: "100%",
    padding: "14px 16px",
    background: "var(--surface-2)",
    border: "1px solid var(--border)",
    color: "#fff",
    fontFamily: "var(--font-inter)",
    fontSize: "15px",
    outline: "none",
    transition: "border-color 0.2s",
    borderRadius: "2px",
  };

  return (
    <section
      id="kontakt"
      ref={sectionRef}
      className="py-32 px-6 relative overflow-hidden"
      style={{ background: "var(--surface)" }}
    >
      {/* Orange accent glow */}
      <div
        className="absolute pointer-events-none"
        aria-hidden
        style={{
          right: "-10%",
          bottom: "-20%",
          width: "50vw",
          height: "60vh",
          background: "radial-gradient(ellipse, rgba(255,69,0,0.08) 0%, transparent 60%)",
          filter: "blur(80px)",
        }}
      />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="mb-16 contact-anim" style={{ opacity: 0, transform: "translateY(30px)", transition: "all 0.8s cubic-bezier(0.23,1,0.32,1)" }}>
          <div className="text-sm font-semibold tracking-widest uppercase mb-4" style={{ color: "var(--accent)", fontFamily: "var(--font-inter)" }}>
            Kontakt
          </div>
          <h2
            className="text-display"
            style={{ fontFamily: "var(--font-oswald)", fontSize: "clamp(40px, 6vw, 80px)", color: "#fff" }}
          >
            JETZT ANFRAGEN —
            <br />
            <span style={{ color: "var(--accent)" }}>WIR MELDEN UNS.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Left: Contact Info */}
          <div>
            {/* Big CTA Phone */}
            <div
              className="contact-anim mb-8"
              style={{ opacity: 0, transform: "translateY(20px)", transition: "all 0.7s cubic-bezier(0.23,1,0.32,1) 0.05s" }}
            >
              <a
                href="tel:+491626883779"
                className="flex items-center gap-4 group cursor-pointer"
              >
                <div
                  style={{
                    width: "56px",
                    height: "56px",
                    background: "var(--accent)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <Phone size={22} color="#fff" />
                </div>
                <div>
                  <div className="text-xs tracking-widest uppercase mb-1" style={{ color: "var(--text-muted)", fontFamily: "var(--font-inter)" }}>
                    Direktanruf
                  </div>
                  <div
                    className="text-2xl font-bold"
                    style={{ fontFamily: "var(--font-oswald)", color: "#fff", letterSpacing: "0.05em" }}
                  >
                    +49 162 6883779
                  </div>
                </div>
              </a>
            </div>

            {/* WhatsApp */}
            <div
              className="contact-anim mb-8"
              style={{ opacity: 0, transform: "translateY(20px)", transition: "all 0.7s cubic-bezier(0.23,1,0.32,1) 0.1s" }}
            >
              <a
                href="https://wa.me/4915205237540"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 cursor-pointer"
              >
                <div
                  style={{
                    width: "56px",
                    height: "56px",
                    background: "#25D366",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <MessageCircle size={22} color="#fff" />
                </div>
                <div>
                  <div className="text-xs tracking-widest uppercase mb-1" style={{ color: "var(--text-muted)", fontFamily: "var(--font-inter)" }}>
                    WhatsApp
                  </div>
                  <div className="text-lg font-semibold" style={{ fontFamily: "var(--font-oswald)", color: "#fff" }}>
                    Nachricht senden
                  </div>
                </div>
              </a>
            </div>

            {/* Info blocks */}
            {[
              { icon: <Mail size={18} />, label: "E-Mail", val: "info@kfz-gutachter-bayreuth.com", href: "mailto:info@kfz-gutachter-bayreuth.com" },
              { icon: <MapPin size={18} />, label: "Adresse", val: "Bayernring 2a, 95448 Bayreuth", href: "https://maps.google.com/?q=Bayernring+2a+Bayreuth" },
              { icon: <Clock size={18} />, label: "Erreichbarkeit", val: "Mo–Sa 8–20 Uhr · Telefon bis 22 Uhr", href: null },
            ].map((item, i) => (
              <div
                key={item.label}
                className="contact-anim flex items-start gap-4 mb-6"
                style={{
                  opacity: 0,
                  transform: "translateY(20px)",
                  transition: `all 0.7s cubic-bezier(0.23,1,0.32,1) ${0.15 + i * 0.07}s`,
                }}
              >
                <div
                  style={{
                    width: "40px",
                    height: "40px",
                    background: "var(--surface-2)",
                    border: "1px solid var(--border)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                    color: "var(--accent)",
                  }}
                >
                  {item.icon}
                </div>
                <div>
                  <div className="text-xs uppercase tracking-wider mb-1" style={{ color: "var(--text-subtle)", fontFamily: "var(--font-inter)" }}>
                    {item.label}
                  </div>
                  {item.href ? (
                    <a
                      href={item.href}
                      target={item.href.startsWith("http") ? "_blank" : undefined}
                      rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                      className="hover-underline text-sm font-medium"
                      style={{ color: "#fff", fontFamily: "var(--font-inter)" }}
                    >
                      {item.val}
                    </a>
                  ) : (
                    <span className="text-sm font-medium" style={{ color: "#fff", fontFamily: "var(--font-inter)" }}>
                      {item.val}
                    </span>
                  )}
                </div>
              </div>
            ))}

            {/* Map embed */}
            <div
              className="contact-anim mt-8"
              style={{
                opacity: 0,
                transform: "translateY(20px)",
                transition: "all 0.7s cubic-bezier(0.23,1,0.32,1) 0.35s",
                border: "1px solid var(--border)",
                overflow: "hidden",
              }}
            >
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2525.6!2d11.5765!3d49.9459!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sBayernring+2a%2C+95448+Bayreuth!5e0!3m2!1sde!2sde!4v1"
                width="100%"
                height="200"
                style={{ border: 0, display: "block", filter: "grayscale(1) invert(0.9) contrast(0.85)" }}
                allowFullScreen={false}
                loading="lazy"
                title="Standort Sachverständigenbüro Kimel Bayreuth"
              />
            </div>
          </div>

          {/* Right: Contact Form */}
          <div
            className="contact-anim"
            style={{
              opacity: 0,
              transform: "translateY(30px)",
              transition: "all 0.9s cubic-bezier(0.23,1,0.32,1) 0.2s",
            }}
          >
            <div
              className="glass-card p-8 md:p-10"
              style={{ background: "rgba(255,255,255,0.02)" }}
            >
              {sent ? (
                <div className="text-center py-12">
                  <div
                    style={{
                      width: "64px",
                      height: "64px",
                      background: "rgba(255,69,0,0.1)",
                      border: "1px solid rgba(255,69,0,0.3)",
                      borderRadius: "50%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      margin: "0 auto 20px",
                    }}
                  >
                    <Send size={24} style={{ color: "var(--accent)" }} />
                  </div>
                  <h3
                    style={{ fontFamily: "var(--font-oswald)", fontSize: "24px", color: "#fff", marginBottom: "12px" }}
                  >
                    NACHRICHT GESENDET!
                  </h3>
                  <p style={{ color: "var(--text-muted)", fontFamily: "var(--font-inter)", fontSize: "15px" }}>
                    Wir melden uns schnellstmöglich bei Ihnen. In dringenden Fällen rufen Sie direkt an.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  <h3
                    className="mb-8"
                    style={{ fontFamily: "var(--font-oswald)", fontSize: "22px", color: "#fff", letterSpacing: "0.05em" }}
                  >
                    KOSTENLOSE ANFRAGE STELLEN
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                    <div>
                      <label
                        htmlFor="name"
                        className="block text-xs uppercase tracking-wider mb-2"
                        style={{ color: "var(--text-muted)", fontFamily: "var(--font-inter)" }}
                      >
                        Name *
                      </label>
                      <input
                        id="name"
                        type="text"
                        required
                        placeholder="Max Mustermann"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        style={inputStyle}
                        onFocus={(e) => ((e.target as HTMLInputElement).style.borderColor = "var(--accent)")}
                        onBlur={(e) => ((e.target as HTMLInputElement).style.borderColor = "var(--border)")}
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-xs uppercase tracking-wider mb-2"
                        style={{ color: "var(--text-muted)", fontFamily: "var(--font-inter)" }}
                      >
                        Telefon *
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        required
                        placeholder="+49 162 ..."
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        style={inputStyle}
                        onFocus={(e) => ((e.target as HTMLInputElement).style.borderColor = "var(--accent)")}
                        onBlur={(e) => ((e.target as HTMLInputElement).style.borderColor = "var(--border)")}
                      />
                    </div>
                  </div>

                  <div className="mb-4">
                    <label
                      htmlFor="email"
                      className="block text-xs uppercase tracking-wider mb-2"
                      style={{ color: "var(--text-muted)", fontFamily: "var(--font-inter)" }}
                    >
                      E-Mail
                    </label>
                    <input
                      id="email"
                      type="email"
                      placeholder="max@beispiel.de"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      style={inputStyle}
                      onFocus={(e) => ((e.target as HTMLInputElement).style.borderColor = "var(--accent)")}
                      onBlur={(e) => ((e.target as HTMLInputElement).style.borderColor = "var(--border)")}
                    />
                  </div>

                  <div className="mb-6">
                    <label
                      htmlFor="message"
                      className="block text-xs uppercase tracking-wider mb-2"
                      style={{ color: "var(--text-muted)", fontFamily: "var(--font-inter)" }}
                    >
                      Ihr Anliegen *
                    </label>
                    <textarea
                      id="message"
                      required
                      rows={5}
                      placeholder="Kurze Beschreibung Ihres Schadens oder Anliegens..."
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      style={{ ...inputStyle, resize: "vertical" }}
                      onFocus={(e) => ((e.target as HTMLTextAreaElement).style.borderColor = "var(--accent)")}
                      onBlur={(e) => ((e.target as HTMLTextAreaElement).style.borderColor = "var(--border)")}
                    />
                  </div>

                  <p className="text-xs mb-6" style={{ color: "var(--text-subtle)", fontFamily: "var(--font-inter)" }}>
                    * Pflichtfelder. Mit dem Absenden stimmen Sie der Verarbeitung Ihrer Daten zur Anfragebeantwortung zu.
                  </p>

                  <button
                    type="submit"
                    disabled={loading}
                    className="btn-glow w-full py-4 font-bold uppercase tracking-wider text-sm cursor-pointer transition-all duration-300 flex items-center justify-center gap-3"
                    style={{
                      background: loading ? "var(--surface-3)" : "var(--accent)",
                      color: "#fff",
                      fontFamily: "var(--font-oswald)",
                      border: "none",
                      opacity: loading ? 0.7 : 1,
                    }}
                  >
                    {loading ? (
                      <>
                        <div style={{ width: "16px", height: "16px", border: "2px solid rgba(255,255,255,0.3)", borderTopColor: "#fff", borderRadius: "50%", animation: "spin 0.8s linear infinite" }} />
                        Wird gesendet...
                      </>
                    ) : (
                      <>
                        <Send size={16} />
                        Anfrage senden
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>

      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </section>
  );
}
