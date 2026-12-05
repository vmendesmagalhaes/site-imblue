import { useTranslation } from "react-i18next";
import { cn } from "@/lib/utils";

const LANGUAGES = [
  { code: "pt-BR", label: "PT" },
  { code: "en", label: "EN" },
] as const;

interface LanguageSelectorProps {
  className?: string;
  inverted?: boolean;
}

export const LanguageSelector = ({ className, inverted = false }: LanguageSelectorProps) => {
  const { i18n, t } = useTranslation();
  const current = i18n.language.startsWith("pt") ? "pt-BR" : "en";

  return (
    <div
      role="group"
      aria-label={t("lang.label")}
      className={cn("flex items-center gap-1 text-sm font-medium", className)}
    >
      {LANGUAGES.map((lang, index) => (
        <span key={lang.code} className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => i18n.changeLanguage(lang.code)}
            aria-pressed={current === lang.code}
            className={cn(
              "inline-flex items-center justify-center min-h-[44px] min-w-[36px] px-2 md:min-h-0 md:min-w-0 md:px-1.5 md:py-1 rounded-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              current === lang.code
                ? inverted
                  ? "text-white font-bold"
                  : "text-primary font-bold"
                : inverted
                  ? "text-white/70 hover:text-white"
                  : "text-muted-foreground hover:text-primary"
            )}
          >
            {lang.label}
          </button>
          {index < LANGUAGES.length - 1 && (
            <span className={inverted ? "text-white/35" : "text-border"} aria-hidden="true">
              |
            </span>
          )}
        </span>
      ))}
    </div>
  );
};
