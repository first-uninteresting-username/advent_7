import { signal } from "@preact/signals";

// Camera is world units, from top left corner
export const camera = signal({ x: 0, y: 0, zoom: 1.0 });
