/** /public/{x}_{y}_{w}_{h}_{timestamp}_{rand}.{webp|txt} */
export type ItemPath = string;

type ItemBase = { path: ItemPath; x: number; y: number; w: number; h: number };
export type TextItem = ItemBase & { type: "text"; text: string };
export type ImageItem = ItemBase & { type: "image" };
export type Item = TextItem | ImageItem;

export type Load = { items: Item[] }; // GET /v1/load

// POST /v1/item
export type ItemRequest =
  | { type: "text"; path: ItemPath; content: string }
  | { type: "image"; path: ItemPath; content: File };

export type ItemResponse = Item;
export type ErrorResponse = { error: string };

export type ParsedItemPath = {
  x: number;
  y: number;
  w: number;
  h: number;
  timestamp: number;
  rand: string;
  type: "image" | "text";
};

export function ValidatePath(i: string): ParsedItemPath | null {
  const ITEM_PATH =
    /^\/public\/(?<x>-?\d{1,8})_(?<y>-?\d{1,8})_(?<w>\d{1,4})_(?<h>\d{1,4})_(?<timestamp>\d{13})_(?<rand>[a-z0-9]{6})\.(?<ext>webp|txt)$/;
  const groups = ITEM_PATH.exec(i)?.groups;
  if (!groups) return null;
  const x = Number(groups.x);
  const y = Number(groups.y);
  const w = Number(groups.w);
  const h = Number(groups.h);
  const timestamp = Number(groups.timestamp);

  return {
    x,
    y,
    w,
    h,
    timestamp,
    rand: groups.rand!,
    type: groups.ext === "webp" ? "image" : "text",
  };
}
