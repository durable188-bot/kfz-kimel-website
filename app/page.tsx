import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import HoodAnimation from "@/components/HoodAnimation";
import ServicesSection from "@/components/ServicesSection";
import LiftSection from "@/components/LiftSection";
import AboutSection from "@/components/AboutSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

// FAQ schema für KI-Suche (Google, ChatGPT, Perplexity)
const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Was kostet ein KFZ-Gutachten in Bayreuth?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Bei Haftpflichtschäden übernimmt die gegnerische Versicherung alle Kosten des Gutachtens vollständig. Bei privaten Aufträgen vereinbaren wir einen Festpreis nach vorheriger Absprache. Rufen Sie uns für eine kostenlose Erstberatung an: +49 162 6883779.",
      },
    },
    {
      "@type": "Question",
      name: "Wie lange dauert ein Schadensgutachten?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Die Fahrzeuginspektion dauert je nach Schadensumfang 30–90 Minuten. Das fertige Gutachten erhalten Sie in der Regel innerhalb von 1–2 Werktagen.",
      },
    },
    {
      "@type": "Question",
      name: "Kommt der Gutachter zu mir nach Hause?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Ja, Eduard Kimel kommt auf Wunsch zu Ihnen. Wir bedienen den gesamten Raum Bayreuth, Kulmbach, Wunsiedel, Pegnitz und Umgebung.",
      },
    },
    {
      "@type": "Question",
      name: "Ist das Gutachten vor Gericht und bei Versicherungen anerkannt?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Ja. Als staatlich ausgebildeter KFZ-Technikmeister erstelle ich rechtssichere Gutachten mit lückenloser Fotodokumentation, die von allen deutschen Versicherungen und Gerichten anerkannt werden.",
      },
    },
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <Navigation />
      <main>
        <HeroSection />
        <HoodAnimation />
        <ServicesSection />
        <LiftSection />
        <AboutSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
