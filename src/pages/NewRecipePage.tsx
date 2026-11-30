import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router";
import { Button } from "../components/ui/button";
import { newRecipeSchema, type NewRecipeForm, type NewRecipeInput } from "../schemas/recipe";
import { useBasket } from "../store/basket";
import { categories } from "../types";

const inputClass =
  "h-11 w-full rounded-xl border border-slate-300 bg-white px-3 text-base outline-none focus-visible:border-emerald-600 focus-visible:ring-[3px] focus-visible:ring-emerald-600/30 aria-invalid:border-red-600";

export default function NewRecipePage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const addMyRecipe = useBasket((s) => s.addMyRecipe);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<NewRecipeInput, unknown, NewRecipeForm>({
    resolver: zodResolver(newRecipeSchema),
    defaultValues: { servings: 4 },
  });

  function save(data: NewRecipeForm) {
    const ingredients = data.ingredients
      .split(/[،,]/)
      .map((s) => s.trim())
      .filter(Boolean);
    addMyRecipe({ ...data, ingredients, steps: [] });
    navigate("/");
  }

  function field(name: keyof NewRecipeInput) {
    const error = errors[name];
    return {
      props: { id: name, "aria-invalid": !!error, "aria-describedby": error ? `${name}-error` : undefined, ...register(name) },
      error: error?.message && (
        <p id={`${name}-error`} className="mt-1.5 text-sm font-medium text-red-700">
          {t(error.message)}
        </p>
      ),
    };
  }

  const title = field("title");
  const category = field("category");
  const minutes = field("minutes");
  const servings = field("servings");
  const ingredients = field("ingredients");
  const labelClass = "mb-1.5 block text-sm font-medium text-slate-700";

  return (
    <div className="mx-auto max-w-xl">
      <h1 className="text-2xl font-bold">{t("form.heading")}</h1>
      <p className="mt-1 text-sm text-slate-600">{t("form.hint")}</p>
      <form onSubmit={handleSubmit(save)} noValidate className="mt-6 grid gap-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div>
          <label htmlFor="title" className={labelClass}>{t("form.title")}</label>
          <input className={inputClass} {...title.props} />
          {title.error}
        </div>
        <div>
          <label htmlFor="category" className={labelClass}>{t("form.category")}</label>
          <select className={inputClass} defaultValue="" {...category.props}>
            <option value="" disabled>{t("form.choose")}</option>
            {categories.map((c) => (
              <option key={c} value={c}>{t(`categories.${c}`)}</option>
            ))}
          </select>
          {category.error}
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label htmlFor="minutes" className={labelClass}>{t("form.minutes")}</label>
            <input type="number" inputMode="numeric" className={inputClass} {...minutes.props} />
            {minutes.error}
          </div>
          <div>
            <label htmlFor="servings" className={labelClass}>{t("form.servings")}</label>
            <input type="number" inputMode="numeric" className={inputClass} {...servings.props} />
            {servings.error}
          </div>
        </div>
        <div>
          <label htmlFor="ingredients" className={labelClass}>{t("form.ingredients")}</label>
          <input className={inputClass} {...ingredients.props} />
          {ingredients.error}
        </div>
        <Button type="submit" disabled={isSubmitting} className="justify-self-start">
          {isSubmitting ? t("form.saving") : t("form.save")}
        </Button>
      </form>
    </div>
  );
}
