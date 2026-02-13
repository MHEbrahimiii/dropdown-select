import AdvancedSelectDropdown from "@/components/select/DropDown";
import { SelectItem } from "@/types/types";

const data: SelectItem[] = Array.from({ length: 1000 }, (_, i) => ({
  id: String(i),
  label: `Item ${i + 1}`,
}));

export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center px-4 py-10">
      <section className="showcase-enter w-full max-w-lg rounded-3xl border border-[var(--card-border)] bg-[var(--card)]/90 p-5 sm:p-7 shadow-[0_30px_70px_-30px_rgba(15,23,42,0.35)] backdrop-blur">
        <div className="mb-5 space-y-2 text-left">
          <p className="inline-flex items-center rounded-full bg-[var(--accent-soft)] px-3 py-1 text-xs font-semibold text-[var(--accent-ink)]">
            Virtualized Multi Select
          </p>
          <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
            Pick Multiple Items Fast
          </h1>
          <p className="text-sm text-slate-600 sm:text-base">
            Search, select all, and clear in a clean, responsive dropdown.
          </p>
        </div>

        <AdvancedSelectDropdown items={data} placeholder="Choose items" />
      </section>
    </main>
  );
}
