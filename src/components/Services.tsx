import { useTranslation } from "react-i18next";
import { Code2, Lightbulb, Network } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export const Services = () => {
  const { t } = useTranslation();

  const services = [
    {
      icon: Code2,
      title: t("services.customTitle"),
      description: t("services.customDesc"),
      color: "bg-primary/10 text-primary",
    },
    {
      icon: Lightbulb,
      title: t("services.consultancyTitle"),
      description: t("services.consultancyDesc"),
      color: "bg-secondary/10 text-secondary",
    },
    {
      icon: Network,
      title: t("services.integrationTitle"),
      description: t("services.integrationDesc"),
      color: "bg-accent/10 text-accent",
    },
  ];

  return (
    <section id="services" className="scroll-mt-20 py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-nunito font-extrabold text-foreground mb-4">
            {t("services.heading")}
          </h2>
          <p className="text-lg font-montserrat font-medium text-muted-foreground max-w-2xl mx-auto">
            {t("services.subheading")}
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Card
                key={index}
                className="group hover:shadow-elegant transition-all duration-300 hover:-translate-y-2 border-border"
              >
                <CardContent className="p-8 space-y-4">
                  <div className={`${service.color} w-16 h-16 rounded-xl flex items-center justify-center transition-transform group-hover:scale-110`}>
                    <Icon className="h-8 w-8" />
                  </div>
                  <h3 className="text-2xl font-bold text-foreground">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {service.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};
