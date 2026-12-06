import { useTranslation } from "react-i18next";
import { Card, CardContent } from "@/components/ui/card";
import { Reveal } from "./Reveal";
import { BlueText } from "./BlueText";

interface ResultCase {
  operationType: string;
  headline: string;
  paragraphs: string[];
  result: string;
}

const ACCENTS = [
  "border-t-primary",
  "border-t-secondary",
  "border-t-accent",
] as const;

export const ResultsSection = () => {
  const { t } = useTranslation();
  const rawCases = t("results.cases", { returnObjects: true });
  const cases = Array.isArray(rawCases) ? (rawCases as ResultCase[]) : [];

  return (
    <section
      id="results"
      aria-labelledby="results-heading"
      className="scroll-mt-20 py-14 md:py-24 bg-background"
    >
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          <Reveal>
            <div className="text-center mb-10 md:mb-14">
              <h2
                id="results-heading"
                className="text-fluid-h2 font-nunito font-extrabold text-foreground mb-4"
              >
                {t("results.heading")}
              </h2>
              <p className="text-base md:text-lg font-montserrat font-medium text-primary max-w-3xl mx-auto">
                {t("results.subtitle")}
              </p>
            </div>
          </Reveal>

          <div className="space-y-6 md:space-y-8">
            {cases.map((item, index) => (
              <Reveal key={item.operationType}>
                <article>
                  <Card className={`card-ocean border-t-4 ${ACCENTS[index % ACCENTS.length]}`}>
                    <CardContent className="p-6 sm:p-8 space-y-4">
                      <span className="inline-block rounded-full bg-primary/10 px-3.5 py-1 text-xs sm:text-sm font-semibold text-primary">
                        {item.operationType}
                      </span>

                      <h3 className="text-xl sm:text-2xl font-nunito font-extrabold text-foreground">
                        {item.headline}
                      </h3>

                      <div className="space-y-3 text-sm sm:text-base text-muted-foreground leading-relaxed">
                        {item.paragraphs.map((paragraph, pIndex) => (
                          <p key={pIndex}>
                            <BlueText text={paragraph} />
                          </p>
                        ))}
                      </div>

                      <p className="rounded-xl bg-muted/50 border border-border/70 px-4 py-3 text-sm sm:text-base font-semibold text-foreground leading-relaxed">
                        <BlueText
                          text={item.result}
                          highlightClassName="text-primary font-bold"
                          extraPattern={/\b(Resultado|Result):/gi}
                        />
                      </p>
                    </CardContent>
                  </Card>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
