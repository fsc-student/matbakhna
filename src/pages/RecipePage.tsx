import { ArrowLeft, ArrowRight, Check, Clock, Heart, ShoppingBasket, Users } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Link, useParams } from "react-router";
import { Button } from "../components/ui/button";
import { useRecipe } from "../hooks/useRecipes";
import { useRecipeTitle } from "../hooks/useRecipeTitle";
import { cn } from "../lib/utils";
import { useBasket } from "../store/basket";

export function RecipePage() {
  const { t, i18n } = useTranslation();
  const id = Number(useParams().id);
  const { recipe, isPending, isError } = useRecipe(id);
  const getTitle = useRecipeTitle();
  const isFavorite = useBasket((s) => s.favorites.includes(id));
  const toggleFavorite = useBasket((s) => s.toggleFavorite);
  const addIngredients = useBasket((s) => s.addIngredients);
  const [added, setAdded] = useState(false);
  const Back = i18n.dir() === "rtl" ? ArrowRight : ArrowLeft;

  if (isPending) return <p className="text-slate-600">{t("loading")}</p>;
  if (isError) return <p role="alert" className="rounded-xl bg-red-50 p-4 text-red-800">{t("error")}</p>;
  if (!recipe) {
    return (
      <div className="py-16 text-center">
        <h1 className="text-2xl font-bold">{t("recipe.notFound")}</h1>
        <Button asChild className="mt-6">
          <Link to="/">{t("notFound.home")}</Link>
        </Button>
      </div>
    );
  }

  return (
    <article className="mx-auto max-w-3xl">
      <Link to="/" className="inline-flex items-center gap-1.5 rounded text-sm font-medium text-emerald-800 outline-none hover:underline focus-visible:ring-[3px] focus-visible:ring-emerald-600/40">
        <Back className="size-4" aria-hidden="true" />
        {t("recipe.back")}
      </Link>
      <div className="mt-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-emerald-50 px-3 py-1 text-sm text-emerald-800">{t(`categories.${recipe.category}`)}</span>
          {recipe.mine && <span className="rounded-full bg-violet-100 px-3 py-1 text-sm font-medium text-violet-800">{t("mine")}</span>}
        </div>
        <h1 className="mt-3 text-3xl font-bold">{getTitle(recipe)}</h1>
        <p className="mt-3 flex items-center gap-5 text-slate-600">
          <span className="inline-flex items-center gap-1.5">
            <Clock className="size-4" aria-hidden="true" />
            {t("minutes", { value: recipe.minutes })}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Users className="size-4" aria-hidden="true" />
            {t("servings", { value: recipe.servings })}
          </span>
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button variant="outline" aria-pressed={isFavorite} onClick={() => toggleFavorite(id)}>
            <Heart className={cn(isFavorite && "fill-rose-600 text-rose-600")} aria-hidden="true" />
            {isFavorite ? t("recipe.removeFavorite") : t("recipe.addFavorite")}
          </Button>
          <Button
            onClick={() => {
              addIngredients(recipe.ingredients);
              setAdded(true);
            }}
          >
            <ShoppingBasket aria-hidden="true" />
            {t("recipe.addToBasket")}
          </Button>
        </div>
        <p role="status" className="mt-3 min-h-6 text-sm font-medium text-emerald-800">
          {added && (
            <span className="inline-flex items-center gap-1.5">
              <Check className="size-4" aria-hidden="true" />
              {t("recipe.added")}
            </span>
          )}
        </p>
        <div className="mt-4 grid gap-8 sm:grid-cols-2">
          <section>
            <h2 className="text-xl font-bold">{t("recipe.ingredients")}</h2>
            <ul className="mt-3 list-disc space-y-2 ps-5 text-slate-800 marker:text-emerald-600">
              {recipe.ingredients.map((name) => (
                <li key={name}>{name}</li>
              ))}
            </ul>
          </section>
          {recipe.steps.length > 0 && (
            <section>
              <h2 className="text-xl font-bold">{t("recipe.steps")}</h2>
              <ol className="mt-3 list-decimal space-y-2 ps-5 text-slate-800 marker:font-bold marker:text-emerald-700">
                {recipe.steps.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
            </section>
          )}
        </div>
      </div>
    </article>
  );
}
