import { signal } from "@preact/signals";
import { screenToWorld } from "./camera";
import { items } from "./items";
import type { ItemResponse } from "./types";
import { user } from "./user";

type DraftBase = { x: number; y: number };
type ImageDraft = DraftBase & {
  type: "image";
  content: File;
  previewUrl: string;
};
type TextDraft = DraftBase & { type: "text"; text: string };

export type Draft = ImageDraft | TextDraft;

export const draft = signal<Draft | null>(null);

export const mouse = signal({ x: 0, y: 0 });

window.addEventListener("pointermove", (e) => {
  mouse.value = { x: e.clientX, y: e.clientY };
});

export async function publishDraft(
  screenX: number,
  screenY: number,
  w: number,
  h: number,
) {
  const current = draft.value;
  if (!current) return;
  const position = screenToWorld(screenX, screenY);
  const rand = Math.random().toString(36).slice(2).padEnd(6, "0").slice(0, 6);
  const ext = current.type === "text" ? "txt" : "webp";
  const path = `/public/${Math.round(position.x)}_${Math.round(position.y)}_${Math.round(w)}_${Math.round(h)}_${Date.now()}_${rand}.${ext}`;

  const form = new FormData();
  form.append("path", path);
  form.append(
    "content",
    current.type === "text" ? current.text : current.content,
  );

  const res = await fetch("/v1/item", { method: "POST", body: form });
  if (!res.ok) throw new Error(`Publishing failed: ${res.status}`);
  const item: ItemResponse = await res.json();
  items.value = [...items.value, item];
  draft.value = null;
}

window.addEventListener("keydown", (e) => {
  if (e.key === "Escape") draft.value = null;
});

function requireLogin() {
  if (user.value) return true;
  location.href = "/auth/login";
  return false;
}

export function startTextDraft() {
  if (!requireLogin()) return;
  draft.value = { type: "text", text: "", x: 0, y: 0 };
}

export function startImageDraft() {
  if (!requireLogin()) return;
  const input = document.createElement("input");
  input.type = "file";
  input.accept = "image/*";
  input.addEventListener("change", () => {
    const file = input.files?.[0];
    if (!file) return;
    draft.value = {
      type: "image",
      content: file,
      previewUrl: URL.createObjectURL(file),
      x: 0,
      y: 0,
    };
  });
  input.click();
}
