import { useTranslation } from "react-i18next";
import logoIcon from "@/assets/logo-icon.png";

export const Footer = () => {
  const { t } = useTranslation();

  return (
    <footer className="bg-primary text-primary-foreground py-8">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
          <div className="flex items-center space-x-3">
            <img
              src={logoIcon}
              alt="imblue"
              width={40}
              height={40}
              className="h-10 w-10 object-contain brightness-0 invert"
            />
            <span className="font-semibold text-xl">imblue</span>
          </div>

            <p className="text-primary-foreground/80 text-sm text-center">
              {t("footer.copyright", { year: new Date().getFullYear() })}
            </p>

          <div className="text-sm text-primary-foreground/80">
            {t("footer.location")}
          </div>
        </div>
      </div>
    </footer>
  );
};
