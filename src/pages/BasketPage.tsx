import { Trash2, X } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Button } from "../components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../components/ui/dialog";
import { cn } from "../lib/utils";
import { useBasket } from "../store/basket";

export default function BasketPage() {
  const { t } = useTranslation();
  const items = useBasket((s) => s.items);
  const toggleItem = useBasket((s) => s.toggleItem);
  const removeItem = useBasket((s) => s.removeItem);
  const clear = useBasket((s) => s.clear);
  const [open, setOpen] = useState(false);
  const remaining = items.filter((i) => !i.bought).length;

  return (
    <div className="mx-auto max-w-2xl">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-bold">{t("basket.title")}</h1>
        {items.length > 0 && (
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button variant="outline">
                <Trash2 aria-hidden="true" />
                {t("basket.clear")}
              </Button>
            </DialogTrigger>
            <DialogContent closeLabel={t("basket.close")}>
              <DialogHeader>
                <DialogTitle>{t("basket.confirmTitle")}</DialogTitle>
                <DialogDescription>{t("basket.confirmText")}</DialogDescription>
              </DialogHeader>
              <DialogFooter>
                <DialogClose asChild>
                  <Button variant="secondary">{t("basket.cancel")}</Button>
                </DialogClose>
                <Button
                  variant="destructive"
                  onClick={() => {
                    clear();
                    setOpen(false);
                  }}
                >
                  {t("basket.confirm")}
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        )}
      </div>

      {items.length === 0 ? (
        <p className="mt-6 rounded-2xl border border-dashed border-slate-300 p-10 text-center text-slate-600">{t("basket.empty")}</p>
      ) : (
        <>
          <p className="mt-2 text-sm text-slate-600">{t("basket.remaining", { count: remaining, total: items.length })}</p>
          <ul className="mt-5 divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white shadow-sm">
            {items.map((item) => (
              <li key={item.name} className="flex items-center gap-3 px-4 py-3">
                <input
                  id={`item-${item.name}`}
                  type="checkbox"
                  checked={item.bought}
                  onChange={() => toggleItem(item.name)}
                  className="size-5 cursor-pointer accent-emerald-700"
                />
                <label htmlFor={`item-${item.name}`} className={cn("flex-1 cursor-pointer", item.bought && "text-slate-500 line-through")}>
                  {item.name}
                </label>
                <Button variant="ghost" size="icon" aria-label={t("basket.remove", { name: item.name })} onClick={() => removeItem(item.name)}>
                  <X />
                </Button>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}
