import { useEffect, useRef } from "preact/hooks";
import { screenToWorld } from "../camera";
import { draft, mouse, publishDraft } from "../draft";
import { CanvasItem } from "./CanvasItem";

export function DraftView() {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const contentRef = useRef<HTMLElement | null>(null);
  const current = draft.value;
  const isText = current?.type === "text";

  useEffect(() => {
    if (isText) textareaRef.current?.focus();
  }, [isText]);

  useEffect(() => {
    const onPointerDown = (e: PointerEvent) => {
      const element = contentRef.current;
      if (!draft.value || !element) return;
      publishDraft(
        e.clientX,
        e.clientY,
        element.offsetWidth,
        element.offsetHeight,
      );
    };
    window.addEventListener("pointerdown", onPointerDown);
    return () => window.removeEventListener("pointerdown", onPointerDown);
  }, []);

  if (!current) return null;

  const position = current.pinned
    ? current
    : screenToWorld(mouse.value.x, mouse.value.y);

  return (
    <CanvasItem x={position.x} y={position.y}>
      {current.type === "text" ? (
        <textarea
          ref={(el) => {
            textareaRef.current = el;
            contentRef.current = el;
          }}
          class="field-sizing-content"
          value={current.text}
          placeholder="..."
          onInput={(e) => {
            draft.value = { ...current, text: e.currentTarget.value };
          }}
        />
      ) : (
        <img
          ref={(el) => {
            contentRef.current = el;
          }}
          src={current.previewUrl}
        />
      )}
    </CanvasItem>
  );
}
