"use client";

import { useRef, useState, useMemo } from "react";
import { Listbox, Transition } from "@headlessui/react";
import { Check, ChevronDown } from "lucide-react";
import { useVirtualizer } from "@tanstack/react-virtual";
import { groupAndFilter, checkAllSelected } from "@/utils/utils";
import { SelectItem, AdvancedSelectProps } from "@/types/types";

export default function AdvancedSelectDropdown({
  items,
  placeholder = "Select...",
}: AdvancedSelectProps) {
  const [selected, setSelected] = useState<SelectItem[]>([]);
  const [query, setQuery] = useState("");
  const parentRef = useRef<HTMLDivElement | null>(null);

  const filteredItems = useMemo(() => groupAndFilter(items, query), [items, query]);
  const rowVirtualizer = useVirtualizer({
    count: filteredItems.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => 46,
    overscan: 8,
  });

  const isAllSelected = checkAllSelected(filteredItems, selected);

  const toggleSelectAll = () => {
    if (isAllSelected) {
      setSelected((prev) => prev.filter((item) => !filteredItems.some((v) => v.id === item.id)));
      return;
    }

    const merged = [...selected];
    filteredItems.forEach((item) => {
      if (!merged.some((m) => m.id === item.id)) {
        merged.push(item);
      }
    });
    setSelected(merged);
  };

  const clearAll = () => setSelected([]);

  return (
    <div className="relative w-full text-left font-inter">
      <Listbox value={selected} onChange={setSelected} multiple>
        {({ open }) => (
          <>
            <Listbox.Button className="flex w-full items-center justify-between rounded-2xl border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-700 shadow-sm transition duration-200 hover:border-slate-400 hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 sm:text-base">
              <span className="truncate">
                {selected.length ? `${selected.length} items selected` : placeholder}
              </span>
              <ChevronDown
                className={`h-5 w-5 text-slate-500 transition-transform duration-200 ${
                  open ? "rotate-180" : "rotate-0"
                }`}
              />
            </Listbox.Button>

            <Transition
              show={open}
              as="div"
              appear
              enter="transition duration-200"
              enterFrom="opacity-0 translate-y-1 scale-[0.99]"
              enterTo="opacity-100 translate-y-0 scale-100"
              leave="transition duration-150"
              leaveFrom="opacity-100 translate-y-0 scale-100"
              leaveTo="opacity-0 translate-y-1 scale-[0.99]"
            >
              <Listbox.Options className="absolute z-50 mt-2 w-full rounded-2xl border border-slate-200 bg-white/95 p-3 shadow-[0_24px_50px_-24px_rgba(15,23,42,0.55)] backdrop-blur focus:outline-none">
                <div className="mb-3 flex flex-col gap-2">
                  <input
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search..."
                    className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-700 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
                  />

                  <div className="flex gap-2 text-xs">
                    <button
                      type="button"
                      onClick={toggleSelectAll}
                      className="flex-1 rounded-xl bg-[var(--accent)] px-3 py-2 text-sm font-semibold text-white transition hover:bg-[var(--accent-ink)]"
                    >
                      {isAllSelected ? "Deselect All" : "Select All"}
                    </button>

                    <button
                      type="button"
                      onClick={clearAll}
                      className="flex-1 rounded-xl border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
                    >
                      Clear
                    </button>
                  </div>
                </div>

                <div ref={parentRef} className="relative max-h-72 overflow-auto rounded-xl border border-slate-200">
                  <div
                    style={{
                      height: rowVirtualizer.getTotalSize(),
                      position: "relative",
                    }}
                  >
                    {rowVirtualizer.getVirtualItems().map((virtualRow) => {
                      const item = filteredItems[virtualRow.index];
                      const isSelected = selected.some((s) => s.id === item.id);

                      return (
                        <div
                          key={item.id}
                          style={{
                            position: "absolute",
                            top: 0,
                            left: 0,
                            width: "100%",
                            transform: `translateY(${virtualRow.start}px)`,
                          }}
                        >
                          <Listbox.Option
                            value={item}
                            className={({ active }) =>
                              `flex cursor-pointer items-center justify-between px-3 py-3 text-sm transition-colors sm:text-base ${
                                active ? "bg-teal-50 text-slate-900" : "text-slate-700"
                              } ${isSelected ? "font-semibold" : "font-medium"}`
                            }
                          >
                            <span>{item.label}</span>
                            {isSelected && <Check className="h-5 w-5 text-[var(--accent)]" />}
                          </Listbox.Option>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </Listbox.Options>
            </Transition>
          </>
        )}
      </Listbox>
    </div>
  );
}
