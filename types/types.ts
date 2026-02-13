export interface SelectItem {
  id: string;
  label: string;
  group?: string;
}

export interface AdvancedSelectProps {
  items: SelectItem[];
  placeholder?: string;
}
