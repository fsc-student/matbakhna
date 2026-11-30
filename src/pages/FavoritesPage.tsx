import { useTranslation } from "react-i18next";
import { RecipeList } from "../components/RecipeList";
import { useRecipes } from "../hooks/useRecipes";
import { useBasket } from "../store/basket";

export function FavoritesPage() {
  const { t } = useTranslation();
  const favorites = useBasket((s) => s.favorites);
  const { recipes, isPending } = useRecipes("");

  return (
    <>
      <h1 className="mb-6 text-2xl font-bold">{t("favorites.title")}</h1>
      {isPending ? (
        <p className="text-slate-600">{t("loading")}</p>
      ) : (
        <RecipeList recipes={(recipes ?? []).filter((r) => favorites.includes(r.id))} emptyText={t("favorites.empty")} />
      )}
    </>
  );
}
