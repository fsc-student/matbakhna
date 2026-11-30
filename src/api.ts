import type { ApiRecipe, Category } from "./types";

async function loadAll(): Promise<ApiRecipe[]> {
  if (import.meta.env.DEV) await new Promise((r) => setTimeout(r, 300));
  const res = await fetch(`${import.meta.env.BASE_URL}data/recipes.json`);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

export async function fetchRecipes(
  q: string,
  category?: Category,
): Promise<ApiRecipe[]> {
  const all = await loadAll();
  return all.filter(
    (r) => r.title.includes(q.trim()) && (!category || r.category === category),
  );
}

export async function fetchRecipe(id: number): Promise<ApiRecipe | undefined> {
  return (await loadAll()).find((r) => r.id === id);
}
