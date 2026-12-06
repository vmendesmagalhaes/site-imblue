import { useEffect, useRef, useState, type MouseEvent } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Menu, X } from "lucide-react";
import logo from "@/assets/logo-full.png";
import { cn, runViewTransition, scrollToSection } from "@/lib/utils";
import { LanguageSelector } from "./LanguageSelector";
import { ThemeToggle } from "./ThemeToggle";

const SECTION_IDS = ["home", "about", "services", "portfolio", "contact"] as const;

export const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("home");
  const navRef = useRef<HTMLElement>(null);
  const { t } = useTranslation();
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (location.pathname !== "/") {
      setActiveSection(location.pathname.startsWith("/portfolio") ? "portfolio-page" : "");
      return;
    }

    const elements = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0.1, 0.4, 0.7] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [location.pathname]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };

    const handlePointerDown = (event: globalThis.MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handlePointerDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handlePointerDown);
    };
  }, [isOpen]);

  const handleNavClick = (event: MouseEvent<HTMLAnchorElement>, id: string, to?: string) => {
    setIsOpen(false);
    event.preventDefault();

    if (to) {
      if (location.pathname !== to) {
        runViewTransition(() => navigate(to));
      }
      return;
    }

    if (location.pathname === "/") {
      scrollToSection(id);
      return;
    }

    runViewTransition(() => navigate(`/#${id}`));
  };

  const isOverHero = location.pathname === "/" && !isScrolled && !isOpen;

  const links: { id: string; label: string; to?: string }[] = [
    { id: "home", label: t("nav.home") },
    { id: "about", label: t("nav.about") },
    { id: "services", label: t("nav.services") },
    { id: "portfolio", label: t("nav.portfolio") },
    { id: "portfolio-page", label: t("nav.portfolioPage"), to: "/portfolio" },
    { id: "contact", label: t("nav.contact") },
  ];

  return (
    <header>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:px-4 focus:py-2 focus:rounded-md focus:bg-primary focus:text-primary-foreground focus:shadow-lg focus:outline-none focus:ring-2 focus:ring-ring"
      >
        {t("nav.skipToContent")}
      </a>

      <nav
        ref={navRef}
        aria-label={t("nav.primaryLabel")}
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-[background-color,border-color,box-shadow] duration-300 border-b",
          isOverHero
            ? "bg-primary-dark/25 backdrop-blur-md border-white/15 text-white"
            : "bg-background/90 backdrop-blur-lg border-border shadow-sm text-foreground"
        )}
      >
        <div className="container mx-auto px-4">
          <div
            className={cn(
              "flex items-center justify-between transition-[height] duration-300",
              isOverHero ? "h-20" : "h-16"
            )}
          >
            <a
              href="/#home"
              onClick={(e) => handleNavClick(e, "home")}
              aria-label={t("nav.homeAria")}
              className="flex items-center space-x-2 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <img
                src={logo}
                alt="imblue"
                className={cn(
                  "w-auto transition-all duration-300",
                  isOverHero ? "h-14 sm:h-16 brightness-0 invert" : "h-11 sm:h-12 dark:brightness-0 dark:invert"
                )}
                width={360}
                height={143}
              />
            </a>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-7">
              {links.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.id}
                    href={link.to ?? `/#${link.id}`}
                    onClick={(e) => handleNavClick(e, link.id, link.to)}
                    aria-current={isActive ? "true" : undefined}
                    className={cn(
                      "transition-colors font-medium rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                      isOverHero
                        ? isActive
                          ? "text-sky-200 font-semibold"
                          : "text-white/90 hover:text-white"
                        : isActive
                          ? "text-primary font-semibold"
                          : "text-foreground hover:text-primary"
                    )}
                  >
                    {link.label}
                  </a>
                );
              })}
              <div className="flex items-center gap-1 ml-2">
                <LanguageSelector inverted={isOverHero} />
                <ThemeToggle inverted={isOverHero} />
              </div>
            </div>

            {/* Mobile Menu Button */}
            <div className="flex items-center gap-1 md:hidden">
              <LanguageSelector inverted={isOverHero} />
              <ThemeToggle inverted={isOverHero} />
              <button
                type="button"
                className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] p-2 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                onClick={() => setIsOpen(!isOpen)}
                aria-label={t("nav.toggleMenu")}
                aria-expanded={isOpen}
                aria-controls="mobile-navigation"
              >
                {isOpen ? (
                  <X className={cn("h-6 w-6", isOverHero ? "text-white" : "text-foreground")} aria-hidden="true" />
                ) : (
                  <Menu className={cn("h-6 w-6", isOverHero ? "text-white" : "text-foreground")} aria-hidden="true" />
                )}
              </button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {isOpen && (
            <div
              id="mobile-navigation"
              className="md:hidden pb-4 pt-2 space-y-1 max-h-[calc(100dvh-5rem)] overflow-y-auto border-t border-border/60"
            >
              {links.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.id}
                    href={link.to ?? `/#${link.id}`}
                    onClick={(e) => handleNavClick(e, link.id, link.to)}
                    aria-current={isActive ? "true" : undefined}
                    className={cn(
                      "flex items-center w-full min-h-[44px] px-2 py-2.5 text-left transition-colors font-medium rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                      isActive
                        ? "text-primary bg-primary/5 font-semibold"
                        : "text-foreground hover:text-primary hover:bg-muted/50"
                    )}
                  >
                    {link.label}
                  </a>
                );
              })}
            </div>
          )}
        </div>
      </nav>
    </header>
  );
};
