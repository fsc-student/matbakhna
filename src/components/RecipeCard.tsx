import { CakeSlice, Clock, CookingPot, Heart, Salad, Users } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router";
import { useRecipeTitle } from "../hooks/useRecipeTitle";
import { cn } from "../lib/utils";
import { useBasket } from "../store/basket";
import type { ApiRecipe, Category } from "../types";

const tiles: Record<Category, { className: string; Icon: typeof Salad }> = {
  "مقبلات": { className: "bg-emerald-100 text-emerald-700", Icon: Salad },
  "أطباق رئيسية": { className: "bg-amber-100 text-amber-700", Icon: CookingPot },
  "حلويات": { className: "bg-rose-100 text-rose-700", Icon: CakeSlice },
};

export function RecipeCard({ recipe }: { recipe: ApiRecipe }) {
  const { t } = useTranslation();
  const title = useRecipeTitle()(recipe);
  const isFavorite = useBasket((s) => s.favorites.includes(recipe.id));
  const toggleFavorite = useBasket((s) => s.toggleFavorite);
  const { className, Icon } = tiles[recipe.category];

  return (
    <article className="relative rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:shadow-md">
      <div className={cn("mb-3 flex h-28 items-center justify-center rounded-xl", className)} aria-hidden="true">
        <Icon className="size-12" strokeWidth={1.5} />
      </div>
      <div className="flex items-start justify-between gap-2">
        <h2 className="text-lg font-bold text-slate-900">
          <Link
            to={`/recipes/${recipe.id}`}
            className="rounded outline-none after:absolute after:inset-0 after:rounded-2xl focus-visible:after:ring-[3px] focus-visible:after:ring-emerald-600/50"
          >
            {title}
          </Link>
        </h2>
        <button
          type="button"
          onClick={() => toggleFavorite(recipe.id)}
          aria-pressed={isFavorite}
          aria-label={`${isFavorite ? t("recipe.removeFavorite") : t("recipe.addFavorite")}: ${title}`}
          className="relative z-10 cursor-pointer rounded-full p-2 text-slate-500 transition outline-none hover:bg-rose-50 hover:text-rose-600 focus-visible:ring-[3px] focus-visible:ring-emerald-600/40"
        >
          <Heart className={cn("size-5", isFavorite && "fill-rose-600 text-rose-600")} />
        </button>
      </div>
      <div className="mt-1 flex flex-wrap gap-2">
        <span className="inline-block rounded-full bg-emerald-50 px-3 py-1 text-sm text-emerald-800">
          {t(`categories.${recipe.category}`)}
        </span>
        {recipe.mine && (
          <span className="inline-block rounded-full bg-violet-100 px-3 py-1 text-sm font-medium text-violet-800">
            {t("mine")}
          </span>
        )}
      </div>
      <p className="mt-3 flex items-center gap-4 text-sm text-slate-600">
        <span className="inline-flex items-center gap-1.5">
          <Clock className="size-4" aria-hidden="true" />
          {t("minutes", { value: recipe.minutes })}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <Users className="size-4" aria-hidden="true" />
          {t("servings", { value: recipe.servings })}
        </span>
      </p>
    </article>
  );
}
