import { useState, type MouseEvent } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { ArrowRight, Ship, Warehouse } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn, runViewTransition, scrollToSection } from "@/lib/utils";
import portOperations from "@/assets/port-operations.jpg";
import portOperationsWebp from "@/assets/port-operations.webp";
import soyTrucks from "@/assets/soy-trucks.jpg";
import soyTrucksWebp from "@/assets/soy-trucks.webp";
import { Reveal } from "./Reveal";
import { BlueText } from "./BlueText";

type ProductKey = "portOps" | "yardMgmt";

export const PortfolioSection = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [activeProduct, setActiveProduct] = useState<ProductKey>("portOps");

  const products: Record<
    ProductKey,
    {
      tabLabel: string;
      icon: typeof Ship;
      badge: string;
      badgeClass: string;
      title: string;
      image: string;
      imageWebp: string;
      imageAlt: string;
      pillars: { label: string; text: string; accent: string }[];
    }
  > = {
    portOps: {
      tabLabel: t("portfolio.portOps.tabLabel"),
      icon: Ship,
      badge: t("portfolio.portOps.badge"),
      badgeClass: "bg-secondary/95 text-secondary-foreground",
      title: t("portfolio.portOps.title"),
      image: portOperations,
      imageWebp: portOperationsWebp,
      imageAlt: t("portfolio.portOps.imageAlt"),
      pillars: [
        { label: t("portfolio.portOps.whoForLabel"), text: t("portfolio.portOps.whoForText"), accent: "border-t-primary" },
        { label: t("portfolio.portOps.connectsLabel"), text: t("portfolio.portOps.connectsText"), accent: "border-t-secondary" },
        { label: t("portfolio.portOps.autonomousLabel"), text: t("portfolio.portOps.autonomousText"), accent: "border-t-accent" },
        { label: t("portfolio.portOps.painLabel"), text: t("portfolio.portOps.painText"), accent: "border-t-primary" },
      ],
    },
    yardMgmt: {
      tabLabel: t("portfolio.yardMgmt.tabLabel"),
      icon: Warehouse,
      badge: t("portfolio.yardMgmt.badge"),
      badgeClass: "bg-accent/95 text-accent-foreground",
      title: t("portfolio.yardMgmt.title"),
      image: soyTrucks,
      imageWebp: soyTrucksWebp,
      imageAlt: t("portfolio.yardMgmt.imageAlt"),
      pillars: [
        { label: t("portfolio.yardMgmt.whoForLabel"), text: t("portfolio.yardMgmt.whoForText"), accent: "border-t-primary" },
        { label: t("portfolio.yardMgmt.connectsLabel"), text: t("portfolio.yardMgmt.connectsText"), accent: "border-t-secondary" },
        { label: t("portfolio.yardMgmt.autonomousLabel"), text: t("portfolio.yardMgmt.autonomousText"), accent: "border-t-accent" },
        { label: t("portfolio.yardMgmt.painLabel"), text: t("portfolio.yardMgmt.painText"), accent: "border-t-primary" },
      ],
    },
  };

  const current = products[activeProduct];

  const handleTabChange = (key: ProductKey) => {
    if (key === activeProduct) return;
    setActiveProduct(key);
  };

  const handleExploreClick = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    runViewTransition(() => navigate("/portfolio"));
  };

  return (
    <section id="portfolio" className="scroll-mt-20 py-14 md:py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <Reveal>
            <div className="text-center mb-8 md:mb-12">
              <h2 className="text-fluid-h2 font-nunito font-extrabold mb-4 text-foreground">
                <BlueText text={t("portfolio.title")} highlightClassName="text-primary" />
              </h2>
              <p className="text-base sm:text-lg md:text-xl font-montserrat font-medium text-muted-foreground max-w-3xl mx-auto">
                <BlueText text={t("portfolio.subtitle")} />
              </p>
              <p className="mt-3 text-sm sm:text-base font-semibold text-primary max-w-3xl mx-auto">
                {t("portfolio.customNotice")}
              </p>
            </div>
          </Reveal>

          {/* Product Selector Tabs */}
          <Reveal>
            <div className="flex justify-center mb-8">
              <div
                role="tablist"
                aria-label={t("portfolio.title")}
                className="inline-flex flex-wrap justify-center gap-1.5 p-1.5 rounded-xl bg-card border border-border shadow-sm"
              >
                {(Object.keys(products) as ProductKey[]).map((key) => {
                  const item = products[key];
                  const Icon = item.icon;
                  const isSelected = activeProduct === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      role="tab"
                      id={`tab-${key}`}
                      aria-selected={isSelected}
                      aria-controls={`panel-${key}`}
                      onClick={() => handleTabChange(key)}
                      className={cn(
                        "inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                        isSelected
                          ? "bg-primary text-primary-foreground shadow-sm"
                          : "text-muted-foreground hover:text-foreground hover:bg-muted/60"
                      )}
                    >
                      <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{item.tabLabel}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </Reveal>

          {/* Asymmetric Unified Product Showcase */}
          <Reveal>
            <div
              role="tabpanel"
              id={`panel-${activeProduct}`}
              aria-labelledby={`tab-${activeProduct}`}
              className="mb-10 md:mb-12 rounded-2xl bg-card border card-ocean overflow-hidden grid lg:grid-cols-12"
            >
              {/* Left: Photo with intentional Blue Veil */}
              <div
                className="lg:col-span-5 relative min-h-[260px] sm:min-h-[320px] lg:min-h-full overflow-hidden flex flex-col justify-end"
                style={{ viewTransitionName: "portfolio-hero" }}
              >
                <picture className="absolute inset-0">
                  <source srcSet={current.imageWebp} type="image/webp" />
                  <img
                    src={current.image}
                    alt={current.imageAlt}
                    width={1280}
                    height={720}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                </picture>
                <div className="absolute inset-0 bg-photo-veil" />
                <div className="relative z-10 p-6 sm:p-8 space-y-3">
                  <span
                    className={cn(
                      "inline-block rounded-full px-3.5 py-1 text-xs font-semibold shadow-sm",
                      current.badgeClass
                    )}
                  >
                    {current.badge}
                  </span>
                  <h3 className="text-2xl md:text-3xl font-nunito font-extrabold text-white leading-tight">
                    <BlueText text={current.title} highlightClassName="text-sky-200" />
                  </h3>
                </div>
              </div>

              {/* Right: 4 Pillars */}
              <div className="lg:col-span-7 p-5 sm:p-6 md:p-8 flex flex-col justify-center">
                <div className="grid sm:grid-cols-2 gap-4">
                  {current.pillars.map((pillar, index) => (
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
          <p className="text-sm sm:text-base text-muted-foreground text-center max-w-2xl mx-auto mb-5">
            {t("hero.diagnosticSupport")}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button asChild size="lg" className="w-full sm:w-auto group shadow-elegant">
              <a href="/portfolio" onClick={handleExploreClick}>
                {t("portfolio.exploreButton")}
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </a>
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
