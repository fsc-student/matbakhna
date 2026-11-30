import { ArrowDownUp } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useSearchParams } from "react-router";
import { RecipeList } from "../components/RecipeList";
import { SearchBar } from "../components/SearchBar";
import { Button } from "../components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "../components/ui/dropdown-menu";
import { useRecipes } from "../hooks/useRecipes";
import { useRecipeTitle } from "../hooks/useRecipeTitle";
import { cn } from "../lib/utils";
import { categories, type Category } from "../types";

type Sort = "default" | "time" | "title";

export function HomePage() {
  const { t, i18n } = useTranslation();
  const [searchParams, setSearchParams] = useSearchParams();
  const q = searchParams.get("q") ?? "";
  const [category, setCategory] = useState<Category | undefined>();
  const [sort, setSort] = useState<Sort>("default");
  const { recipes, isPending, isError } = useRecipes(q, category);
  const getTitle = useRecipeTitle();

  const visible = [...(recipes ?? [])];
  if (sort === "time") visible.sort((a, b) => a.minutes - b.minutes);
  if (sort === "title") visible.sort((a, b) => getTitle(a).localeCompare(getTitle(b), i18n.language));

  return (
    <>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <SearchBar value={q} onChange={(value) => setSearchParams(value ? { q: value } : {}, { replace: true })} />
        <DropdownMenu dir={i18n.dir()}>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" className="self-start sm:self-auto">
              <ArrowDownUp aria-hidden="true" />
              {t("sort.label")}
              {sort !== "default" && <span className="text-emerald-800">: {t(`sort.${sort}`)}</span>}
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onSelect={() => setSort("time")}>{t("sort.time")}</DropdownMenuItem>
            <DropdownMenuItem onSelect={() => setSort("title")}>{t("sort.title")}</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <div role="group" aria-label={t("categories.label")} className="mt-5 flex flex-wrap gap-2">
        {[undefined, ...categories].map((c) => (
          <button
            key={c ?? "all"}
            type="button"
            aria-pressed={category === c}
            onClick={() => setCategory(c)}
            className={cn(
              "cursor-pointer rounded-full px-4 py-2 text-sm font-medium transition outline-none focus-visible:ring-[3px] focus-visible:ring-emerald-600/40",
              category === c ? "bg-emerald-700 text-white" : "bg-slate-200/70 text-slate-700 hover:bg-slate-200",
            )}
          >
            {c ? t(`categories.${c}`) : t("categories.all")}
          </button>
        ))}
      </div>

      <div className="mt-6" aria-live="polite">
        {isPending ? (
          <>
            <p className="mb-4 text-sm text-slate-600">{t("loading")}</p>
            <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4" aria-hidden="true">
              {Array.from({ length: 4 }, (_, i) => (
                <li key={i} className="h-60 animate-pulse rounded-2xl border border-slate-200 bg-white p-4">
                  <div className="h-28 rounded-xl bg-slate-200" />
                  <div className="mt-4 h-5 w-2/3 rounded bg-slate-200" />
                  <div className="mt-3 h-4 w-1/3 rounded bg-slate-200" />
                </li>
              ))}
            </ul>
          </>
        ) : isError ? (
          <p role="alert" className="rounded-xl bg-red-50 p-4 text-red-800">
            {t("error")}
          </p>
        ) : (
          <>
            <p className="mb-4 text-sm text-slate-600">{t("results", { count: visible.length })}</p>
            <RecipeList recipes={visible} />
          </>
        )}
      </div>
    </>
  );
}
