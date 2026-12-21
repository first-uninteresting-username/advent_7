import { signal } from "@preact/signals";
import type { Item, Load } from "./types";

export const items = signal<Item[]>([]);

export async function loadItems() {
  const res = await fetch("/v1/load");
  if (!res.ok) throw new Error(`Loading failed: ${res.status}`);
  const load: Load = await res.json();
  items.value = load.items;
}
