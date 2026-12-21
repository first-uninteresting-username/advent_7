import { screenToWorld } from "../camera";
import { draft, mouse } from "../draft";
import { CanvasItem } from "./CanvasItem";

export function DraftView() {
  const current = draft.value;
  if (!current) return null;

  const position = current.pinned
    ? current
    : screenToWorld(mouse.value.x, mouse.value.y);

  return (
    <CanvasItem x={position.x} y={position.y}>
      {current.type === "text" ? (
        current.text || "..."
      ) : (
        <img src={current.previewUrl} />
      )}
    </CanvasItem>
  );
}
