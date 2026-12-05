import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Package, Ship, Smartphone, MessageSquare, Calendar, Truck, Warehouse, RefreshCw } from "lucide-react";
import portOperations from "@/assets/port-operations.jpg";
import soyTrucks from "@/assets/soy-trucks.jpg";

const Portfolio = () => {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen">
      <Navigation />
      <main id="main-content" tabIndex={-1}>
      {/* Hero Section */}
      <section className="pt-32 pb-12 bg-gradient-to-b from-muted to-background">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center animate-fade-in">
            <h1 className="text-4xl md:text-5xl font-nunito font-extrabold mb-6 text-foreground">
              {t("portfolio.title")}
            </h1>
            <p className="text-xl font-montserrat font-medium text-muted-foreground">
              {t("portfolio.subtitle")}
            </p>
          </div>
        </div>
      </section>

      {/* Port Operations Software */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="mb-12 animate-fade-in">
              <div className="relative w-full h-80 md:h-[500px] rounded-lg shadow-lg mb-8 overflow-hidden">
                <img
                  src={portOperations}
                  alt="Port operations at Porto de Rio Grande"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/80 to-primary/70" />
              </div>
              <h2 className="text-3xl md:text-4xl font-nunito font-extrabold mb-4 text-foreground">
                {t("portfolio.portOpsTitle")}
              </h2>
              <p className="text-lg font-montserrat font-medium text-muted-foreground">
                {t("portfolio.portOpsSubtitle")}
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <Card className="hover:shadow-lg transition-shadow animate-fade-in">
                <CardHeader>
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                    <Package className="w-6 h-6 text-primary" />
                  </div>
                  <CardTitle>{t("portfolio.commercialTitle")}</CardTitle>
                  <CardDescription>
                    {t("portfolio.commercialCardDesc")}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    {t("portfolio.commercialDescFull")}
                  </p>
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-shadow animate-fade-in">
                <CardHeader>
                  <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mb-4">
                    <Ship className="w-6 h-6 text-secondary" />
                  </div>
                  <CardTitle>{t("portfolio.shipLineupTitle")}</CardTitle>
                  <CardDescription>
                    {t("portfolio.shipLineupCardDesc")}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    {t("portfolio.shipLineupDescFull")}
                  </p>
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-shadow animate-fade-in">
                <CardHeader>
                  <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4">
                    <RefreshCw className="w-6 h-6 text-accent" />
                  </div>
                  <CardTitle>{t("portfolio.operationControlTitle")}</CardTitle>
                  <CardDescription>
                    {t("portfolio.operationControlCardDesc")}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    {t("portfolio.operationControlDesc")}
                  </p>
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-shadow animate-fade-in">
                <CardHeader>
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                    <MessageSquare className="w-6 h-6 text-primary" />
                  </div>
                  <CardTitle>{t("portfolio.whatsappTitle")}</CardTitle>
                  <CardDescription>
                    {t("portfolio.whatsappCardDesc")}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    {t("portfolio.whatsappDesc")}
                  </p>
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-shadow animate-fade-in md:col-span-2">
                <CardHeader>
                  <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mb-4">
                    <Smartphone className="w-6 h-6 text-secondary" />
                  </div>
                  <CardTitle>{t("portfolio.mobileTitle")}</CardTitle>
                  <CardDescription>
                    {t("portfolio.mobileCardDesc")}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    {t("portfolio.mobileDesc")}
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Product Management Software */}
      <section className="py-12 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="mb-12 animate-fade-in">
              <div className="relative w-full h-80 md:h-[500px] rounded-lg shadow-lg mb-8 overflow-hidden">
                <img
                  src={soyTrucks}
                  alt="Trucks unloading soybeans at agricultural facility"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/80 to-primary/70" />
              </div>
              <h2 className="text-3xl md:text-4xl font-nunito font-extrabold mb-4 text-foreground">
                {t("portfolio.productMgmtTitle")}
              </h2>
              <p className="text-lg font-montserrat font-medium text-muted-foreground">
                {t("portfolio.productMgmtSubtitle")}
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <Card className="hover:shadow-lg transition-shadow animate-fade-in">
                <CardHeader>
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                    <Warehouse className="w-6 h-6 text-primary" />
                  </div>
                  <CardTitle>{t("portfolio.storageTitle")}</CardTitle>
                  <CardDescription>
                    {t("portfolio.storageCardDesc")}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    {t("portfolio.storageDescFull")}
                  </p>
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-shadow animate-fade-in">
                <CardHeader>
                  <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mb-4">
                    <Calendar className="w-6 h-6 text-secondary" />
                  </div>
                  <CardTitle>{t("portfolio.schedulingTitle")}</CardTitle>
                  <CardDescription>
                    {t("portfolio.schedulingCardDesc")}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    {t("portfolio.schedulingDesc")}
                  </p>
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-shadow animate-fade-in">
                <CardHeader>
                  <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4">
                    <Truck className="w-6 h-6 text-accent" />
                  </div>
                  <CardTitle>{t("portfolio.receivingTitle")}</CardTitle>
                  <CardDescription>
                    {t("portfolio.receivingCardDesc")}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    {t("portfolio.receivingDescFull")}
                  </p>
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-shadow animate-fade-in">
                <CardHeader>
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                    <RefreshCw className="w-6 h-6 text-primary" />
                  </div>
                  <CardTitle>{t("portfolio.transfersTitle")}</CardTitle>
                  <CardDescription>
                    {t("portfolio.transfersCardDesc")}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    {t("portfolio.transfersDesc")}
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center animate-fade-in">
            <h2 className="text-3xl md:text-4xl font-nunito font-extrabold mb-6 text-foreground">
              {t("portfolio.ctaTitle")}
            </h2>
            <p className="text-xl font-montserrat font-medium text-muted-foreground mb-8">
              {t("portfolio.ctaSubtitle")}
            </p>
            <Link
              to="/#contact"
              className="inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground hover:bg-primary/90 h-11 px-8"
            >
              {t("portfolio.ctaButton")}
            </Link>
          </div>
        </div>
      </section>
      </main>

      <Footer />
    </div>
  );
};

export default Portfolio;
