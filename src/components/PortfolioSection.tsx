import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { scrollToSection } from "@/lib/utils";
import portOperations from "@/assets/port-operations.jpg";
import portOperationsWebp from "@/assets/port-operations.webp";
import soyTrucks from "@/assets/soy-trucks.jpg";
import soyTrucksWebp from "@/assets/soy-trucks.webp";
import { Reveal } from "./Reveal";

export const PortfolioSection = () => {
  const { t } = useTranslation();

  const portOpsPillars = [
    { label: t("portfolio.portOps.whoForLabel"), text: t("portfolio.portOps.whoForText"), accent: "border-t-primary" },
    { label: t("portfolio.portOps.connectsLabel"), text: t("portfolio.portOps.connectsText"), accent: "border-t-secondary" },
    { label: t("portfolio.portOps.autonomousLabel"), text: t("portfolio.portOps.autonomousText"), accent: "border-t-accent" },
    { label: t("portfolio.portOps.painLabel"), text: t("portfolio.portOps.painText"), accent: "border-t-primary" },
  ];

  const yardMgmtPillars = [
    { label: t("portfolio.yardMgmt.whoForLabel"), text: t("portfolio.yardMgmt.whoForText"), accent: "border-t-primary" },
    { label: t("portfolio.yardMgmt.connectsLabel"), text: t("portfolio.yardMgmt.connectsText"), accent: "border-t-secondary" },
    { label: t("portfolio.yardMgmt.autonomousLabel"), text: t("portfolio.yardMgmt.autonomousText"), accent: "border-t-accent" },
    { label: t("portfolio.yardMgmt.painLabel"), text: t("portfolio.yardMgmt.painText"), accent: "border-t-primary" },
  ];

  return (
    <section id="portfolio" className="scroll-mt-20 py-14 md:py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <Reveal>
            <div className="text-center mb-10 md:mb-16">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-nunito font-extrabold mb-4 text-foreground">
                {t("portfolio.title")}
              </h2>
              <p className="text-base sm:text-lg md:text-xl font-montserrat font-medium text-muted-foreground max-w-3xl mx-auto">
                {t("portfolio.subtitle")}
              </p>
            </div>
          </Reveal>

          {/* Software 1: Port Operations Software */}
          <Reveal>
            <div className="mb-10 md:mb-16 rounded-2xl bg-card border border-border shadow-elegant overflow-hidden">
              <div className="relative w-full h-56 sm:h-64 md:h-80 overflow-hidden">
                <picture>
                  <source srcSet={portOperationsWebp} type="image/webp" />
                  <img
                    src={portOperations}
                    alt={t("portfolio.portOps.imageAlt")}
                    width={1280}
                    height={720}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                </picture>
                <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/50 to-primary/20" />
                <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6">
                  <span className="inline-block rounded-full bg-secondary/95 px-4 py-1 text-xs md:text-sm font-semibold text-secondary-foreground shadow-sm">
                    {t("portfolio.portOps.badge")}
                  </span>
                </div>
              </div>

              <div className="p-5 sm:p-6 md:p-10 space-y-6">
                <h3 className="text-2xl md:text-3xl font-nunito font-extrabold text-foreground">
                  {t("portfolio.portOps.title")}
                </h3>

                <div className="grid md:grid-cols-2 gap-4 md:gap-5">
                  {portOpsPillars.map((pillar, index) => (
                    <div
                      key={index}
                      className={`rounded-xl bg-muted/40 border border-border/70 border-t-4 ${pillar.accent} p-4 sm:p-5 space-y-2`}
                    >
                      <h4 className="text-sm font-bold tracking-wide text-primary">
                        {pillar.label}
                      </h4>
                      <p className="text-sm md:text-base text-foreground/90 leading-relaxed">
                        {pillar.text}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>

          {/* Software 2: Yard, Warehouse, Scale & Grain Receiving Terminal Software */}
          <Reveal>
            <div className="mb-10 md:mb-14 rounded-2xl bg-card border border-border shadow-elegant overflow-hidden">
              <div className="relative w-full h-56 sm:h-64 md:h-80 overflow-hidden">
                <picture>
                  <source srcSet={soyTrucksWebp} type="image/webp" />
                  <img
                    src={soyTrucks}
                    alt={t("portfolio.yardMgmt.imageAlt")}
                    width={1280}
                    height={720}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                </picture>
                <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/50 to-primary/20" />
                <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6">
                  <span className="inline-block rounded-full bg-accent/95 px-4 py-1 text-xs md:text-sm font-semibold text-accent-foreground shadow-sm">
                    {t("portfolio.yardMgmt.badge")}
                  </span>
                </div>
              </div>

              <div className="p-5 sm:p-6 md:p-10 space-y-6">
                <h3 className="text-2xl md:text-3xl font-nunito font-extrabold text-foreground">
                  {t("portfolio.yardMgmt.title")}
                </h3>

                <div className="grid md:grid-cols-2 gap-4 md:gap-5">
                  {yardMgmtPillars.map((pillar, index) => (
                    <div
                      key={index}
                      className={`rounded-xl bg-muted/40 border border-border/70 border-t-4 ${pillar.accent} p-4 sm:p-5 space-y-2`}
                    >
                      <h4 className="text-sm font-bold tracking-wide text-primary">
                        {pillar.label}
                      </h4>
                      <p className="text-sm md:text-base text-foreground/90 leading-relaxed">
                        {pillar.text}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>

          {/* Explore Full Modules CTA */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button asChild size="lg" className="w-full sm:w-auto group shadow-elegant">
              <Link to="/portfolio">
                {t("portfolio.exploreButton")}
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="w-full sm:w-auto"
              onClick={() => scrollToSection("contact")}
            >
              {t("hero.getInTouch")}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};
