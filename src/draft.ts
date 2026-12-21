import { signal } from "@preact/signals";

type DraftBase = { x: number; y: number; pinned: boolean };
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

export function startTextDraft() {
  draft.value = { type: "text", text: "", x: 0, y: 0, pinned: false };
}
