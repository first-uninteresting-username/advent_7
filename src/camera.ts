import { signal } from "@preact/signals";

// Camera is world units, from top left corner
export const camera = signal({ x: 0, y: 0, zoom: 1.0 });

export function screenToWorld(screenX: number, screenY: number) {
  const { x, y, zoom } = camera.value;
  return { x: screenX / zoom + x, y: screenY / zoom + y };
}
