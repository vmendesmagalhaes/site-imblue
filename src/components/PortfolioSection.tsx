import { useTranslation } from "react-i18next";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Package, Ship, Warehouse, Truck } from "lucide-react";
import portOperations from "@/assets/port-operations.jpg";
import soyTrucks from "@/assets/soy-trucks.jpg";

export const PortfolioSection = () => {
  const { t } = useTranslation();

  return (
    <section id="portfolio" className="scroll-mt-20 py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12 animate-fade-in">
            <h2 className="text-3xl md:text-4xl font-nunito font-extrabold mb-4 text-foreground">
              {t("portfolio.title")}
            </h2>
            <p className="text-xl font-montserrat font-medium text-muted-foreground">
              {t("portfolio.subtitle")}
            </p>
          </div>

          {/* Port Operations Software */}
          <div className="mb-16">
            <div className="mb-8">
              <div className="relative w-full h-64 md:h-96 rounded-lg shadow-lg mb-6 overflow-hidden">
                <img
                  src={portOperations}
                  alt="Port operations at Porto de Rio Grande"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/80 to-primary/70" />
              </div>
              <h3 className="text-2xl md:text-3xl font-nunito font-extrabold mb-3 text-foreground">
                {t("portfolio.portOpsTitle")}
              </h3>
              <p className="text-lg font-montserrat font-medium text-muted-foreground">
                {t("portfolio.portOpsSubtitle")}
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <Card className="hover:shadow-lg transition-shadow">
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
                    {t("portfolio.commercialDescShort")}
                  </p>
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-shadow">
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
                    {t("portfolio.shipLineupDescShort")}
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Product Management Software */}
          <div className="mb-12">
            <div className="mb-8">
              <div className="relative w-full h-64 md:h-96 rounded-lg shadow-lg mb-6 overflow-hidden">
                <img
                  src={soyTrucks}
                  alt="Trucks unloading soybeans at agricultural facility"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/80 to-primary/70" />
              </div>
              <h3 className="text-2xl md:text-3xl font-nunito font-extrabold mb-3 text-foreground">
                {t("portfolio.productMgmtTitle")}
              </h3>
              <p className="text-lg font-montserrat font-medium text-muted-foreground">
                {t("portfolio.productMgmtSubtitle")}
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <Card className="hover:shadow-lg transition-shadow">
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
                    {t("portfolio.storageDescShort")}
                  </p>
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-shadow">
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
                    {t("portfolio.receivingDescShort")}
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
