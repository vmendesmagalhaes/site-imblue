import { useTranslation } from "react-i18next";
import { Code2, Cable } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import logoIcon from "@/assets/logo-icon.png";
import { Reveal } from "./Reveal";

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
      icon: Cable,
      title: t("services.integrationTitle"),
      description: t("services.integrationDesc"),
      color: "bg-accent/10 text-accent",
    },
    {
      icon: null,
      image: logoIcon,
      title: t("services.consultancyTitle"),
      description: t("services.consultancyDesc"),
      color: "bg-secondary/10 text-secondary",
    },
  ];

  return (
    <section id="services" className="scroll-mt-20 py-14 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        <Reveal>
          <div className="text-center mb-10 md:mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-nunito font-extrabold text-foreground mb-4">
              {t("services.heading")}
            </h2>
            <p className="text-base md:text-lg font-montserrat font-medium text-muted-foreground max-w-2xl mx-auto">
              {t("services.subheading")}
            </p>
          </div>
        </Reveal>

        <Reveal>
          <div className="grid md:grid-cols-3 gap-6 md:gap-8 max-w-6xl mx-auto">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <Card
                  key={index}
                  className="group hover:shadow-elegant transition-all duration-300 md:hover:-translate-y-2 border-border"
                >
                  <CardContent className="p-6 md:p-8 space-y-4">
                    <div className={`${service.color} w-14 h-14 md:w-16 md:h-16 rounded-xl flex items-center justify-center transition-transform group-hover:scale-110`}>
                      {Icon ? (
                        <Icon className="h-7 w-7 md:h-8 md:w-8" />
                      ) : (
                        <img src={service.image} alt="imblue" width={44} height={44} className="h-10 w-10 md:h-11 md:w-11 object-contain" />
                      )}
                    </div>
                    <h3 className="text-xl md:text-2xl font-bold text-foreground">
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
        </Reveal>
      </div>
    </section>
  );
};
