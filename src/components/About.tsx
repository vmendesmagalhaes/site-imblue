import { lazy, Suspense } from "react";
import { Trans, useTranslation } from "react-i18next";
import { Target, Users } from "lucide-react";
import logoIcon from "@/assets/logo-icon.png";
import portTechImage from "@/assets/port-tech.jpg";
import portTechImageWebp from "@/assets/port-tech.webp";
import { Reveal } from "./Reveal";
import { BlueText } from "./BlueText";

const BrazilMap = lazy(() => import("./BrazilMap").then((m) => ({ default: m.BrazilMap })));

export const About = () => {
  const { t } = useTranslation();

  return (
    <section id="about" className="scroll-mt-20 py-14 md:py-24 bg-gradient-to-b from-background to-muted/30">
      <div className="container mx-auto px-4">
        <Reveal>
          <div className="text-center mb-10 md:mb-16">
            <h2 className="text-fluid-h2 font-nunito font-extrabold text-foreground mb-4">
              {t("about.heading")}
            </h2>
            <p className="text-lg md:text-xl font-montserrat font-medium text-primary">{t("about.subheading")}</p>
          </div>
        </Reveal>

        <Reveal>
          <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-start max-w-6xl mx-auto mb-12 md:mb-16">
            {/* Image */}
            <div className="relative rounded-2xl overflow-hidden card-ocean border">
              <picture>
                <source srcSet={portTechImageWebp} type="image/webp" />
                <img
                  src={portTechImage}
                  alt={t("about.imageAlt")}
                  width={1600}
                  height={900}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-auto aspect-video object-cover"
                />
              </picture>
              <div aria-hidden="true" className="absolute inset-0 bg-photo-veil opacity-45 pointer-events-none" />
            </div>

            {/* Content */}
            <div className="space-y-6 md:space-y-8">
              <div className="space-y-4">
                <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
                  <BlueText text={t("about.para1")} />
                </p>
                <p className="rounded-xl border-l-4 border-primary bg-primary/10 px-4 py-3 text-base md:text-lg font-semibold text-foreground leading-relaxed">
                  <BlueText
                    text={t("about.customHighlight")}
                    highlightClassName="text-primary font-bold"
                    extraPattern={/\b(sob medida|custom-built)\b/gi}
                  />
                </p>
              </div>

              {/* Key Points */}
              <div className="space-y-4">
                <div className="flex items-start space-x-4">
                  <div className="bg-primary/10 p-2 rounded-lg shrink-0">
                    <img src={logoIcon} alt="imblue" width={36} height={36} className="h-9 w-9 object-contain" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">{t("about.point1Title")}</h3>
                    <p className="text-muted-foreground">
                      {t("about.point1Desc")}
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-secondary/10 p-3 rounded-lg shrink-0">
                    <Target className="h-6 w-6 text-secondary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">{t("about.point2Title")}</h3>
                    <p className="text-muted-foreground">
                      {t("about.point2Desc")}
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-accent/10 p-3 rounded-lg shrink-0">
                    <Users className="h-6 w-6 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">{t("about.point3Title")}</h3>
                    <p className="text-muted-foreground">
                      {t("about.point3Desc")}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Brazil Map Section */}
        <Reveal>
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-6 md:mb-8">
              <h3 className="text-2xl sm:text-3xl md:text-4xl font-nunito font-extrabold text-foreground mb-3 md:mb-4">
                {t("about.mapTitle")}
              </h3>
              <p className="text-base md:text-lg font-montserrat font-medium text-muted-foreground">
                {t("about.mapSubtitle")}
              </p>
            </div>
            <div className="bg-card rounded-2xl border card-ocean p-3 sm:p-6 md:p-8">
              <div className="w-full h-[340px] sm:h-[460px] md:h-[600px] rounded-xl overflow-hidden">
                <Suspense
                  fallback={
                    <div className="w-full h-full flex items-center justify-center bg-muted/40 text-muted-foreground text-sm">
                      {t("about.loadingMap")}
                    </div>
                  }
                >
                  <BrazilMap />
                </Suspense>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
