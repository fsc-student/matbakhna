import { z } from "zod";

// Error messages are translation keys (video 87): the form shows t(message).
export const newRecipeSchema = z.object({
  title: z.string().trim().min(2, "errors.titleMin").max(40, "errors.titleMax"),
  category: z.enum(["مقبلات", "أطباق رئيسية", "حلويات"], { message: "errors.category" }),
  minutes: z.coerce
    .number({ message: "errors.minutesInt" })
    .int("errors.minutesInt")
    .min(5, "errors.minutesMin")
    .max(600, "errors.minutesMax"),
  servings: z.coerce
    .number({ message: "errors.servingsMin" })
    .int("errors.servingsMin")
    .min(1, "errors.servingsMin")
    .max(30, "errors.servingsMax"),
  ingredients: z.string().trim().min(1, "errors.ingredients"),
});

export type NewRecipeInput = z.input<typeof newRecipeSchema>;
export type NewRecipeForm = z.infer<typeof newRecipeSchema>;
