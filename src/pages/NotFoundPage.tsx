import { useTranslation } from "react-i18next";
import { Link } from "react-router";
import { Button } from "../components/ui/button";

export function NotFoundPage() {
  const { t } = useTranslation();
  return (
    <div className="py-20 text-center">
      <p className="text-6xl font-bold text-emerald-700">404</p>
      <h1 className="mt-4 text-2xl font-bold">{t("notFound.title")}</h1>
      <Button asChild className="mt-6">
        <Link to="/">{t("notFound.home")}</Link>
      </Button>
    </div>
  );
}
