import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Reveal } from "@/components/Reveal";
import { BlueText } from "@/components/BlueText";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { usePageMeta } from "@/hooks/use-page-meta";
import { Package, Ship, Smartphone, MessageSquare, Calendar, Truck, Warehouse, RefreshCw, Gauge } from "lucide-react";
import portOperations from "@/assets/port-operations.jpg";
import portOperationsWebp from "@/assets/port-operations.webp";
import soyTrucks from "@/assets/soy-trucks.jpg";
import soyTrucksWebp from "@/assets/soy-trucks.webp";

const Portfolio = () => {
  const { t } = useTranslation();

  usePageMeta({
    title: t("portfolio.pageTitle"),
    description: t("portfolio.pageDescription"),
    canonicalPath: "/portfolio",
  });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const portOpsPillars = [
    { label: t("portfolio.portOps.whoForLabel"), text: t("portfolio.portOps.whoForText") },
    { label: t("portfolio.portOps.connectsLabel"), text: t("portfolio.portOps.connectsText") },
    { label: t("portfolio.portOps.autonomousLabel"), text: t("portfolio.portOps.autonomousText") },
    { label: t("portfolio.portOps.painLabel"), text: t("portfolio.portOps.painText") },
  ];

  const yardMgmtPillars = [
    { label: t("portfolio.yardMgmt.whoForLabel"), text: t("portfolio.yardMgmt.whoForText") },
    { label: t("portfolio.yardMgmt.connectsLabel"), text: t("portfolio.yardMgmt.connectsText") },
    { label: t("portfolio.yardMgmt.autonomousLabel"), text: t("portfolio.yardMgmt.autonomousText") },
    { label: t("portfolio.yardMgmt.painLabel"), text: t("portfolio.yardMgmt.painText") },
  ];

  return (
    <div className="min-h-screen">
      <Navigation />
      <main id="main-content" tabIndex={-1}>
        {/* Hero Section */}
        <section className="pt-32 pb-12 bg-gradient-to-b from-muted to-background">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center animate-fade-in">
              <h1 className="text-fluid-h1 font-nunito font-extrabold mb-6 text-foreground">
                <BlueText text={t("portfolio.title")} highlightClassName="text-primary" />
              </h1>
              <p className="text-xl font-montserrat font-medium text-muted-foreground">
                <BlueText text={t("portfolio.subtitle")} />
              </p>
              <p className="mt-3 text-sm sm:text-base font-semibold text-primary">
                {t("portfolio.customNotice")}
              </p>
            </div>
          </div>
        </section>

        {/* Software 1: Port Operations Software */}
        <section className="py-12">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="mb-10 animate-fade-in">
                <div
                  className="relative w-full h-56 sm:h-72 md:h-[420px] rounded-2xl card-ocean border mb-8 overflow-hidden"
                  style={{ viewTransitionName: "portfolio-hero" }}
                >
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
                  <div className="absolute inset-0 bg-photo-veil" />
                  <div className="absolute bottom-6 left-6 right-6">
                    <span className="inline-block rounded-full bg-secondary/95 px-4 py-1 text-xs md:text-sm font-semibold text-secondary-foreground shadow-sm">
                      {t("portfolio.portOps.badge")}
                    </span>
                  </div>
                </div>
                <h2 className="text-3xl md:text-4xl font-nunito font-extrabold mb-3 text-foreground">
                  <BlueText text={t("portfolio.portOpsTitle")} highlightClassName="text-primary" />
                </h2>
                <p className="text-lg font-montserrat font-medium text-muted-foreground">
                  {t("portfolio.portOpsSubtitle")}
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-5 mb-10">
                {portOpsPillars.map((pillar, index) => (
                  <div
                    key={index}
                    className="rounded-xl bg-muted/40 border border-border border-t-4 border-t-primary p-5 space-y-2"
                  >
                    <h3 className="text-sm font-bold text-primary">{pillar.label}</h3>
                    <p className="text-sm md:text-base text-foreground/90 leading-relaxed">
                      {pillar.text}
                    </p>
                  </div>
                ))}
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <Card className="hover:shadow-lg transition-shadow animate-fade-in">
                  <CardHeader>
                    <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mb-4">
                      <Ship className="w-6 h-6 text-secondary" />
                    </div>
                    <CardTitle>{t("portfolio.shipLineupTitle")}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{t("portfolio.shipLineupDescFull")}</p>
                  </CardContent>
                </Card>

                <Card className="hover:shadow-lg transition-shadow animate-fade-in">
                  <CardHeader>
                    <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4">
                      <Gauge className="w-6 h-6 text-accent" />
                    </div>
                    <CardTitle>{t("portfolio.operationControlTitle")}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{t("portfolio.operationControlDesc")}</p>
                  </CardContent>
                </Card>

                <Card className="hover:shadow-lg transition-shadow animate-fade-in">
                  <CardHeader>
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                      <Package className="w-6 h-6 text-primary" />
                    </div>
                    <CardTitle>{t("portfolio.commercialTitle")}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{t("portfolio.commercialDescFull")}</p>
                  </CardContent>
                </Card>

                <Card className="hover:shadow-lg transition-shadow animate-fade-in">
                  <CardHeader>
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                      <MessageSquare className="w-6 h-6 text-primary" />
                    </div>
                    <CardTitle>{t("portfolio.whatsappTitle")}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{t("portfolio.whatsappDesc")}</p>
                  </CardContent>
                </Card>

                <Card className="hover:shadow-lg transition-shadow animate-fade-in md:col-span-2">
                  <CardHeader>
                    <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mb-4">
                      <Smartphone className="w-6 h-6 text-secondary" />
                    </div>
                    <CardTitle>{t("portfolio.mobileTitle")}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{t("portfolio.mobileDesc")}</p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Software 2: Yard, Warehouse, Scale & Grain Receiving Terminal Software */}
        <section className="py-12 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="mb-10 animate-fade-in">
                <div className="relative w-full h-56 sm:h-72 md:h-[420px] rounded-2xl shadow-lg mb-8 overflow-hidden">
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
                  <div className="absolute bottom-6 left-6 right-6">
                    <span className="inline-block rounded-full bg-accent/95 px-4 py-1 text-xs md:text-sm font-semibold text-accent-foreground shadow-sm">
                      {t("portfolio.yardMgmt.badge")}
                    </span>
                  </div>
                </div>
                <h2 className="text-3xl md:text-4xl font-nunito font-extrabold mb-3 text-foreground">
                  <BlueText text={t("portfolio.productMgmtTitle")} highlightClassName="text-primary" />
                </h2>
                <p className="text-lg font-montserrat font-medium text-muted-foreground">
                  {t("portfolio.productMgmtSubtitle")}
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-5 mb-10">
                {yardMgmtPillars.map((pillar, index) => (
                  <div
                    key={index}
                    className="rounded-xl bg-card border border-border border-t-4 border-t-accent p-5 space-y-2"
                  >
                    <h3 className="text-sm font-bold text-primary">{pillar.label}</h3>
                    <p className="text-sm md:text-base text-foreground/90 leading-relaxed">
                      {pillar.text}
                    </p>
                  </div>
                ))}
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <Card className="hover:shadow-lg transition-shadow animate-fade-in">
                  <CardHeader>
                    <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mb-4">
                      <Calendar className="w-6 h-6 text-secondary" />
                    </div>
                    <CardTitle>{t("portfolio.schedulingTitle")}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{t("portfolio.schedulingDesc")}</p>
                  </CardContent>
                </Card>

                <Card className="hover:shadow-lg transition-shadow animate-fade-in">
                  <CardHeader>
                    <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4">
                      <Truck className="w-6 h-6 text-accent" />
                    </div>
                    <CardTitle>{t("portfolio.receivingTitle")}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{t("portfolio.receivingDescFull")}</p>
                  </CardContent>
                </Card>

                <Card className="hover:shadow-lg transition-shadow animate-fade-in">
                  <CardHeader>
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                      <Warehouse className="w-6 h-6 text-primary" />
                    </div>
                    <CardTitle>{t("portfolio.storageTitle")}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{t("portfolio.storageDescFull")}</p>
                  </CardContent>
                </Card>

                <Card className="hover:shadow-lg transition-shadow animate-fade-in">
                  <CardHeader>
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                      <RefreshCw className="w-6 h-6 text-primary" />
                    </div>
                    <CardTitle>{t("portfolio.transfersTitle")}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{t("portfolio.transfersDesc")}</p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-12 md:py-16">
          <div className="container mx-auto px-4">
            <Reveal>
              <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl md:text-4xl font-nunito font-extrabold mb-6 text-foreground">
                {t("portfolio.ctaTitle")}
              </h2>
              <p className="text-xl font-montserrat font-medium text-muted-foreground mb-3">
                {t("portfolio.ctaSubtitle")}
              </p>
              <p className="text-base font-montserrat font-semibold text-primary mb-8">
                {t("contact.slogan")}
              </p>
              <Link
                to="/#contact"
                className="inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground hover:bg-primary/90 h-11 px-8"
              >
                {t("portfolio.ctaButton")}
              </Link>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Portfolio;
