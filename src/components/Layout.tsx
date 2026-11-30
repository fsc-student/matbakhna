import { ChefHat } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Link, NavLink, Outlet } from "react-router";
import { cn } from "../lib/utils";
import { useBasket } from "../store/basket";
import { Button } from "./ui/button";

function navClass({ isActive }: { isActive: boolean }) {
  return cn(
    "inline-flex items-center gap-2 rounded-full px-2 py-2 text-sm font-medium whitespace-nowrap transition outline-none focus-visible:ring-[3px] focus-visible:ring-emerald-600/40 sm:px-4",
    isActive ? "bg-emerald-700 text-white" : "text-slate-700 hover:bg-slate-100",
  );
}

export function Layout() {
  const { t, i18n } = useTranslation();
  const count = useBasket((s) => s.items.filter((i) => !i.bought).length);
  const favorites = useBasket((s) => s.favorites.length);

  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-4 gap-y-2 px-4 py-3">
          <Link to="/" className="flex items-center gap-2 rounded-lg text-xl font-bold text-emerald-800 outline-none focus-visible:ring-[3px] focus-visible:ring-emerald-600/40">
            <ChefHat className="size-7" aria-hidden="true" />
            {t("appName")}
          </Link>
          <Button
            variant="outline"
            size="sm"
            className="ms-auto sm:order-last sm:ms-0"
            lang={i18n.language === "ar" ? "en" : "ar"}
            onClick={() => i18n.changeLanguage(i18n.language === "ar" ? "en" : "ar")}
          >
            {i18n.language === "ar" ? "English" : "عربي"}
          </Button>
          <nav aria-label={t("nav.main")} className="flex w-full items-center justify-between gap-1 overflow-x-auto sm:ms-auto sm:w-auto sm:justify-start">
            <NavLink to="/" end className={navClass}>
              {t("nav.recipes")}
            </NavLink>
            <NavLink to="/favorites" className={navClass}>
              {t("nav.favorites")}
              {favorites > 0 && <span className="rounded-full bg-rose-100 px-2 text-xs leading-5 font-bold text-rose-800">{favorites}</span>}
            </NavLink>
            <NavLink to="/basket" className={navClass}>
              {t("nav.basket")}
              {count > 0 && (
                <span data-testid="basket-badge" className="rounded-full bg-amber-200 px-2 text-xs leading-5 font-bold text-amber-950">
                  {count}
                </span>
              )}
            </NavLink>
            <NavLink to="/new" className={navClass}>
              {t("nav.new")}
            </NavLink>
          </nav>
        </div>
      </header>
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8">
        <Outlet />
      </main>
      <footer className="border-t border-slate-200 py-5 text-center text-sm text-slate-600">
        {t("appName")} - {t("footer")}
      </footer>
    </div>
  );
}
