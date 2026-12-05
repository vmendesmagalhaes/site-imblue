import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import HttpBackend from "i18next-http-backend";
import ptBR from "./locales/pt-BR.json";
import en from "./locales/en.json";

const STORAGE_KEY = "imblue-lang";

// Idiomas suportados. Português brasileiro é o padrão.
export const SUPPORTED_LANGUAGES = ["pt-BR", "en"] as const;
export type SupportedLanguage = (typeof SUPPORTED_LANGUAGES)[number];
export const DEFAULT_LANGUAGE: SupportedLanguage = "pt-BR";

const getInitialLanguage = (): SupportedLanguage => {
  if (typeof window === "undefined") return DEFAULT_LANGUAGE;
  const params = new URLSearchParams(window.location.search);
  const queryLang = params.get("lang");
  if (queryLang === "en" || queryLang === "pt-BR") {
    return queryLang;
  }
  const saved = window.localStorage.getItem(STORAGE_KEY);
  if (saved && (SUPPORTED_LANGUAGES as readonly string[]).includes(saved)) {
    return saved as SupportedLanguage;
  }
  return DEFAULT_LANGUAGE;
};

i18n
  // Carrega as traduções de /locales/<idioma>.json em tempo de execução.
  // Assim é possível editar os textos direto no servidor (FTP), sem novo build.
  .use(HttpBackend)
  .use(initReactI18next)
  .init({
    // Dicionários embutidos como REDE DE SEGURANÇA: se o arquivo em /locales
    // não carregar, o site ainda mostra os textos. Os arquivos de /locales
    // têm prioridade e sobrescrevem estes quando presentes.
    partialBundledLanguages: true,
    resources: {
      "pt-BR": { translation: ptBR },
      en: { translation: en },
    },
    backend: {
      loadPath: "/locales/{{lng}}.json",
    },
    lng: getInitialLanguage(),
    fallbackLng: DEFAULT_LANGUAGE,
    supportedLngs: SUPPORTED_LANGUAGES as unknown as string[],
    interpolation: { escapeValue: false },
    react: { useSuspense: false },
  });

const syncHtmlLang = (lng: string) => {
  if (typeof document !== "undefined") {
    document.documentElement.lang = lng;
  }
};

i18n.on("languageChanged", (lng) => {
  syncHtmlLang(lng);
  try {
    window.localStorage.setItem(STORAGE_KEY, lng);
  } catch {
    /* localStorage indisponível — ignora */
  }
});

syncHtmlLang(i18n.language);

export default i18n;
