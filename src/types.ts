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
