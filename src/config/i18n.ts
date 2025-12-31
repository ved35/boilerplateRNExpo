import i18n from "i18next";
import { initReactI18next } from "react-i18next";

// Import translations
import en from "../translations/en/translation.json";
import ot from "../translations/ot/translation.json";

const resources = {
  en: {
    translation: en,
  },
  ot: {
    translation: ot,
  },
};

i18n.use(initReactI18next).init({
  resources,
  lng: "en", // Default language
  fallbackLng: "en",
  interpolation: {
    escapeValue: false,
  },
});

export default i18n;
