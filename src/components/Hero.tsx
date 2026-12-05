import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { scrollToSection } from "@/lib/utils";
import heroImage from "@/assets/hero-port.jpg";
import heroImageWebp from "@/assets/hero-port.webp";

export const Hero = () => {
  const { t } = useTranslation();

  return (
    <section id="home" className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <picture>
          <source srcSet={heroImageWebp} type="image/webp" />
          <img
            src={heroImage}
            alt={t("hero.imageAlt")}
            width={1920}
            height={1080}
            fetchPriority="high"
            decoding="sync"
            className="w-full h-full object-cover"
          />
        </picture>
        <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/85 to-primary/75" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 z-10 text-center pt-24 pb-16">
        <div className="max-w-4xl mx-auto space-y-6 md:space-y-8 animate-fade-in">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-nunito font-extrabold text-primary-foreground leading-tight">
            {t("hero.titlePrefix")}
            <span className="text-sky-200">{t("hero.titleHighlight")}</span>
          </h1>

          <p className="text-lg md:text-2xl font-montserrat font-medium text-primary-foreground/95 max-w-3xl mx-auto leading-relaxed">
            {t("hero.subtitle")}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
            <Button
              size="lg"
              variant="secondary"
              onClick={() => scrollToSection("portfolio")}
              className="w-full sm:w-auto group shadow-lg"
            >
              {t("hero.viewServices")}
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => scrollToSection("contact")}
              className="w-full sm:w-auto bg-transparent text-primary-foreground border-primary-foreground/40 hover:bg-primary-foreground/10 hover:border-primary-foreground"
            >
              {t("hero.getInTouch")}
            </Button>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div
        aria-hidden="true"
        className="hidden sm:block absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10 motion-safe:animate-bounce"
      >
        <div className="w-6 h-10 border-2 border-primary-foreground/50 rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-3 bg-primary-foreground/50 rounded-full" />
        </div>
      </div>
    </section>
  );
};
