import i18n from "i18next";
import LanguageDetector from "i18next-browser-languagedetector";
import { initReactI18next } from "react-i18next";
import pl from "../public/locales/pl.json";
import en from "../public/locales/en.json";

i18n
    .use(LanguageDetector)
    .use(initReactI18next)
    .init({
        resources: {
            pl: { translation: pl },
            en: { translation: en },
        },
        fallbackLng: "pl",
        interpolation: {
            escapeValue: false, // React sam zabezpiecza przed XSS
        },
    });
export default i18n;
