import { useTranslation } from "react-i18next";
import type { ApiRecipe } from "../types";

export function useRecipeTitle() {
  const { i18n } = useTranslation();
  return (r: ApiRecipe) => (i18n.language === "en" && r.titleEn ? r.titleEn : r.title);
}
