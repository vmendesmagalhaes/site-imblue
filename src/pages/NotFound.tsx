import { Link, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { usePageMeta } from "@/hooks/use-page-meta";

const NotFound = () => {
  const location = useLocation();
  const { t } = useTranslation();

  usePageMeta({
    title: t("notFound.pageTitle"),
    description: t("notFound.description"),
    canonicalPath: location.pathname,
  });

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <Navigation />
      <main id="main-content" tabIndex={-1} className="flex-1 flex items-center justify-center px-4 pt-20">
        <div className="text-center max-w-md space-y-6">
          <p className="text-6xl font-nunito font-extrabold text-primary">404</p>
          <h1 className="text-2xl sm:text-3xl font-nunito font-extrabold text-foreground">
            {t("notFound.message")}
          </h1>
          <Button asChild size="lg">
            <Link to="/">{t("notFound.returnHome")}</Link>
          </Button>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default NotFound;
