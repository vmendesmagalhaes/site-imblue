import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { useTranslation } from "react-i18next";
import { Moon, Sun } from "lucide-react";
import { cn } from "@/lib/utils";

interface ThemeToggleProps {
  inverted?: boolean;
  className?: string;
}

export const ThemeToggle = ({ inverted = false, className }: ThemeToggleProps) => {
  const { resolvedTheme, setTheme } = useTheme();
  const { i18n } = useTranslation();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isDark = mounted && resolvedTheme === "dark";
  const isPt = i18n.language.startsWith("pt");
  const label = isDark
    ? isPt
      ? "Ativar tema claro"
      : "Switch to light mode"
    : isPt
      ? "Ativar tema escuro"
      : "Switch to dark mode";

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label={label}
      title={label}
      className={cn(
        "inline-flex items-center justify-center min-h-[44px] min-w-[44px] md:min-h-[36px] md:min-w-[36px] rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        inverted
          ? "text-white/90 hover:text-white hover:bg-white/15"
          : "text-muted-foreground hover:text-primary hover:bg-muted/70",
        className
      )}
    >
      {isDark ? (
        <Sun className="h-4 w-4" aria-hidden="true" />
      ) : (
        <Moon className="h-4 w-4" aria-hidden="true" />
      )}
    </button>
  );
};
