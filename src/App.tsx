import { lazy, Suspense } from "react";
import { useTranslation } from "react-i18next";
import { Route, Routes } from "react-router";
import { Layout } from "./components/Layout";
import { FavoritesPage } from "./pages/FavoritesPage";
import { HomePage } from "./pages/HomePage";
import { NotFoundPage } from "./pages/NotFoundPage";
import { RecipePage } from "./pages/RecipePage";

const NewRecipePage = lazy(() => import("./pages/NewRecipePage"));
const BasketPage = lazy(() => import("./pages/BasketPage"));

function PageLoading() {
  const { t } = useTranslation();
  return <p className="text-slate-600">{t("loading")}</p>;
}

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="recipes/:id" element={<RecipePage />} />
        <Route path="favorites" element={<FavoritesPage />} />
        <Route path="basket" element={<Suspense fallback={<PageLoading />}><BasketPage /></Suspense>} />
        <Route path="new" element={<Suspense fallback={<PageLoading />}><NewRecipePage /></Suspense>} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
