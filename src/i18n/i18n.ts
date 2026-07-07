import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import { resources } from "./resources";

const stored = localStorage.getItem("roxauto:lng");
const browser = navigator.language.toLowerCase().startsWith("es") ? "es" : "en";

void i18n.use(initReactI18next).init({
  resources,
  lng: stored ?? browser,
  fallbackLng: "en",
  interpolation: { escapeValue: false },
});

i18n.on("languageChanged", (lng) => {
  localStorage.setItem("roxauto:lng", lng);
  document.documentElement.lang = lng;
});

export default i18n;
