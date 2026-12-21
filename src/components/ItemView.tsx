import type { Item } from "../types";
import { CanvasItem } from "./CanvasItem";

export function ItemView({ item }: { item: Item }) {
  return (
    <CanvasItem x={item.x} y={item.y}>
      {item.type === "text" ? (
        <p class="whitespace-pre-wrap text-xl font-semibold">{item.text}</p>
      ) : (
        <img src={item.path} />
      )}
    </CanvasItem>
  );
}
