export type Category = "مقبلات" | "أطباق رئيسية" | "حلويات";

export const categories: Category[] = ["مقبلات", "أطباق رئيسية", "حلويات"];

export interface Recipe {
  id: number;
  title: string;
  category: Category;
  minutes: number;
  servings: number;
  ingredients: string[];
  steps: string[];
}

// In this static version there is no server "favorite" field:
// favourites live in the Zustand store.
export interface ApiRecipe extends Recipe {
  titleEn?: string;
  mine?: boolean;
}
