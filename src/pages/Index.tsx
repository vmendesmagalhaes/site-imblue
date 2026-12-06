import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Navigation } from "@/components/Navigation";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Services } from "@/components/Services";
import { PortfolioSection } from "@/components/PortfolioSection";
import { ResultsSection } from "@/components/ResultsSection";
import { ContactForm } from "@/components/ContactForm";
import { Footer } from "@/components/Footer";
import { usePageMeta } from "@/hooks/use-page-meta";
import { scrollToSection } from "@/lib/utils";

const Index = () => {
  const { hash } = useLocation();
  const { t } = useTranslation();

  usePageMeta({
    title: t("hero.pageTitle"),
    description: t("hero.pageDescription"),
    canonicalPath: "/",
  });

  useEffect(() => {
    if (!hash) return;
    scrollToSection(hash.slice(1));
  }, [hash]);

  return (
    <div className="min-h-screen">
      <Navigation />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <About />
        <Services />
        <PortfolioSection />
        <ResultsSection />
        <ContactForm />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
