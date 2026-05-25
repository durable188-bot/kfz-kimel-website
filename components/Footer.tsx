"use client";

import { Phone, Mail, MapPin } from "lucide-react";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer style={{ background: "#050505", borderTop: "1px solid var(--border)" }}>
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <div style={{ width: "44px", height: "44px", background: "var(--accent)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <span style={{ fontFamily: "var(--font-oswald)", color: "#fff", fontWeight: 700, fontSize: "20px" }}>K</span>
              </div>
              <div>
                <div style={{ fontFamily: "var(--font-oswald)", color: "#fff", fontWeight: 700, fontSize: "16px", letterSpacing: "0.1em" }}>
                  SACHVERSTÄNDIGENBÜRO KIMEL
                </div>
                <div style={{ fontFamily: "var(--font-inter)", color: "var(--text-muted)", fontSize: "12px" }}>
                  KFZ-Gutachten · Bayreuth
                </div>
              </div>
            </div>
            <p
              className="text-sm leading-relaxed mb-6"
              style={{ color: "var(--text-muted)", fontFamily: "var(--font-inter)", maxWidth: "340px" }}
            >
              Unabhängige, präzise und rechtssichere KFZ-Gutachten in Bayreuth und
              ganz Oberfranken. Als KFZ-Technikmeister stehe ich für Qualität, die
              vor Gericht und bei Versicherungen Bestand hat.
            </p>
            {/* Social */}
            <a
              href="https://www.instagram.com/kfz_sachverstaendiger_kimel/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm transition-colors duration-200"
              style={{ color: "var(--text-muted)", fontFamily: "var(--font-inter)" }}
              onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = "var(--accent)")}
              onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = "var(--text-muted)")}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
              @kfz_sachverstaendiger_kimel
            </a>
          </div>

          {/* Services */}
          <div>
            <h4
              className="mb-6 text-xs font-semibold uppercase tracking-widest"
              style={{ color: "#fff", fontFamily: "var(--font-oswald)", letterSpacing: "0.15em" }}
            >
              Leistungen
            </h4>
            <ul className="space-y-3">
              {["Schadensgutachten", "Wertgutachten", "Fahrzeugbewertung", "Reparaturbestätigung", "Kostenvoranschlag"].map((s) => (
                <li key={s}>
                  <a
                    href="#leistungen"
                    className="text-sm transition-colors duration-200 hover-underline"
                    style={{ color: "var(--text-muted)", fontFamily: "var(--font-inter)" }}
                    onMouseEnter={(e) => ((e.target as HTMLElement).style.color = "#fff")}
                    onMouseLeave={(e) => ((e.target as HTMLElement).style.color = "var(--text-muted)")}
                  >
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4
              className="mb-6 text-xs font-semibold uppercase tracking-widest"
              style={{ color: "#fff", fontFamily: "var(--font-oswald)", letterSpacing: "0.15em" }}
            >
              Kontakt
            </h4>
            <ul className="space-y-4">
              {[
                { icon: <Phone size={14} />, val: "+49 162 6883779", href: "tel:+491626883779" },
                { icon: <Mail size={14} />, val: "info@kfz-gutachter-bayreuth.com", href: "mailto:info@kfz-gutachter-bayreuth.com" },
                { icon: <MapPin size={14} />, val: "Bayernring 2a, 95448 Bayreuth", href: "https://maps.google.com/?q=Bayernring+2a+Bayreuth" },
              ].map((item) => (
                <li key={item.val}>
                  <a
                    href={item.href}
                    target={item.href.startsWith("http") ? "_blank" : undefined}
                    rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="flex items-start gap-3 text-sm transition-colors duration-200"
                    style={{ color: "var(--text-muted)", fontFamily: "var(--font-inter)" }}
                    onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = "var(--accent)")}
                    onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = "var(--text-muted)")}
                  >
                    <span style={{ color: "var(--accent)", marginTop: "2px", flexShrink: 0 }}>{item.icon}</span>
                    {item.val}
                  </a>
                </li>
              ))}
            </ul>
            <div
              className="mt-6 p-4 text-xs"
              style={{
                background: "var(--surface)",
                border: "1px solid var(--border)",
                color: "var(--text-muted)",
                fontFamily: "var(--font-inter)",
                lineHeight: 1.6,
              }}
            >
              <strong style={{ color: "#fff" }}>Öffnungszeiten:</strong><br />
              Mo–Sa: 08:00–20:00 Uhr<br />
              So: Nach Vereinbarung<br />
              Telefon: Mo–So bis 22:00 Uhr
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs"
          style={{
            borderTop: "1px solid var(--border)",
            color: "var(--text-subtle)",
            fontFamily: "var(--font-inter)",
          }}
        >
          <span>© {year} Sachverständigenbüro Kimel · Eduard Kimel · Bayreuth</span>
          <div className="flex items-center gap-6">
            <a href="#" className="hover-underline transition-colors duration-200" style={{ color: "var(--text-subtle)" }}
              onMouseEnter={(e) => ((e.target as HTMLElement).style.color = "#fff")}
              onMouseLeave={(e) => ((e.target as HTMLElement).style.color = "var(--text-subtle)")}
            >
              Impressum
            </a>
            <a href="#" className="hover-underline transition-colors duration-200" style={{ color: "var(--text-subtle)" }}
              onMouseEnter={(e) => ((e.target as HTMLElement).style.color = "#fff")}
              onMouseLeave={(e) => ((e.target as HTMLElement).style.color = "var(--text-subtle)")}
            >
              Datenschutz
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
