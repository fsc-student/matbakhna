import { Search } from "lucide-react";
import { useTranslation } from "react-i18next";

export function SearchBar({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  const { t } = useTranslation();
  return (
    <div className="w-full sm:max-w-sm">
      <label htmlFor="search" className="mb-1.5 block text-sm font-medium text-slate-700">
        {t("search.label")}
      </label>
      <div className="relative">
        <Search className="pointer-events-none absolute start-3 top-1/2 size-4 -translate-y-1/2 text-slate-500" aria-hidden="true" />
        <input
          id="search"
          type="search"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={t("search.placeholder")}
          className="h-11 w-full rounded-xl border border-slate-300 bg-white ps-10 pe-3 text-base outline-none placeholder:text-slate-500 focus-visible:border-emerald-600 focus-visible:ring-[3px] focus-visible:ring-emerald-600/30"
        />
      </div>
    </div>
  );
}
