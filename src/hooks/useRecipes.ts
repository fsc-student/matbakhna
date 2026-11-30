import { useQuery } from "@tanstack/react-query";
import { fetchRecipe, fetchRecipes } from "../api";
import { useBasket } from "../store/basket";
import type { Category } from "../types";

export function useRecipes(q: string, category?: Category) {
  const myRecipes = useBasket((s) => s.myRecipes);
  const query = useQuery({
    queryKey: ["recipes", q, category],
    queryFn: () => fetchRecipes(q, category),
  });
  const mine = myRecipes.filter((r) => r.title.includes(q.trim()) && (!category || r.category === category));
  return { ...query, recipes: query.data ? [...query.data, ...mine] : undefined };
}

export function useRecipe(id: number) {
  const mine = useBasket((s) => s.myRecipes.find((r) => r.id === id));
  const query = useQuery({
    queryKey: ["recipe", id],
    queryFn: async () => (await fetchRecipe(id)) ?? null,
    enabled: !mine,
  });
  return { recipe: mine ?? query.data ?? undefined, isPending: !mine && query.isPending, isError: query.isError };
}
