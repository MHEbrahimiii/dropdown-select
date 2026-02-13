import { SelectItem } from "@/types/types";

export function groupAndFilter(items: SelectItem[], query: string): SelectItem[] {
  return items.filter(item =>
    item.label.toLowerCase().includes(query.toLowerCase())
  );
}

export function checkAllSelected(visible: SelectItem[], selected: SelectItem[]): boolean {
  if (!visible.length) return false;
  return visible.every(item => selected.some(s => s.id === item.id));
}
