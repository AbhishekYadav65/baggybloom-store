import { ChevronDown } from "lucide-react";
import { SORTS, isSort, type SortKey } from "@/lib/shop";

export function SortSelect({ value, onChange }: { value: SortKey; onChange: (k: SortKey) => void }) {
  return (
    <label className="relative inline-flex items-center">
      <span className="sr-only">Sort bags</span>
      <select
        value={value}
        onChange={(e) => isSort(e.target.value) && onChange(e.target.value)}
        className="appearance-none rounded-full border border-ink/25 bg-ivory py-2.5 pl-5 pr-11 text-sm transition-colors hover:border-ink focus:border-ink focus:outline-none"
      >
        {SORTS.map((s) => <option key={s.key} value={s.key}>{s.label}</option>)}
      </select>
      <ChevronDown aria-hidden className="pointer-events-none absolute right-4 h-4 w-4" strokeWidth={1.5} />
    </label>
  );
}
