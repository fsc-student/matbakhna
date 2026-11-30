import { useTranslation } from "react-i18next";
import type { ApiRecipe } from "../types";
import { RecipeCard } from "./RecipeCard";

export function RecipeList({ recipes, emptyText }: { recipes: ApiRecipe[]; emptyText?: string }) {
  const { t } = useTranslation();
  if (recipes.length === 0) {
    return <p className="rounded-2xl border border-dashed border-slate-300 p-10 text-center text-slate-600">{emptyText ?? t("empty")}</p>;
  }
  return (
    <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {recipes.map((recipe) => (
        <li key={recipe.id}>
          <RecipeCard recipe={recipe} />
        </li>
      ))}
    </ul>
  );
}
