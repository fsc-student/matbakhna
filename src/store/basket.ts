import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { ApiRecipe } from "../types";

interface BasketItem {
  name: string;
  bought: boolean;
}

interface BasketState {
  items: BasketItem[];
  favorites: number[];
  myRecipes: ApiRecipe[];
  addIngredients: (names: string[]) => void;
  toggleItem: (name: string) => void;
  removeItem: (name: string) => void;
  clear: () => void;
  toggleFavorite: (id: number) => void;
  addMyRecipe: (recipe: Omit<ApiRecipe, "id" | "mine">) => number;
}

export const useBasket = create<BasketState>()(
  persist(
    (set, get) => ({
      items: [],
      favorites: [],
      myRecipes: [],
      addIngredients: (names) =>
        set((state) => {
          const have = new Set(state.items.map((i) => i.name));
          return {
            items: [...state.items, ...names.filter((n) => !have.has(n)).map((name) => ({ name, bought: false }))],
          };
        }),
      toggleItem: (name) =>
        set((state) => ({ items: state.items.map((i) => (i.name === name ? { ...i, bought: !i.bought } : i)) })),
      removeItem: (name) => set((state) => ({ items: state.items.filter((i) => i.name !== name) })),
      clear: () => set({ items: [] }),
      toggleFavorite: (id) =>
        set((state) => ({
          favorites: state.favorites.includes(id) ? state.favorites.filter((x) => x !== id) : [...state.favorites, id],
        })),
      addMyRecipe: (recipe) => {
        const id = 101 + get().myRecipes.length;
        set((state) => ({ myRecipes: [...state.myRecipes, { ...recipe, id, mine: true }] }));
        return id;
      },
    }),
    { name: "matbakhna-basket" },
  ),
);
