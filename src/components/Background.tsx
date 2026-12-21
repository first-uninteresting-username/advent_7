import type { ComponentChildren } from "preact";
import { camera } from "../camera";
import { useRef } from "preact/hooks";

type Pos = { x: number; y: number };

type InitialPos = { x: number; y: number; cam_x: number; cam_y: number };

export function Background({ children }: { children?: ComponentChildren }) {
  const zoom = camera.value.zoom;
  const gridSize = 16 * zoom;
  const pos: Pos = { x: -camera.value.x * zoom, y: -camera.value.y * zoom };
  const initialPos = useRef<InitialPos | null>(null);
  function handleMove(e: PointerEvent) {
    if (e.buttons & 4 && initialPos.current) {
      e.preventDefault();
      const delta: Pos = {
        x: initialPos.current.x - e.clientX,
        y: initialPos.current.y - e.clientY,
      };
      camera.value = {
        x: initialPos.current.cam_x + delta.x / camera.value.zoom,
        y: initialPos.current.cam_y + delta.y / camera.value.zoom,
        zoom: camera.value.zoom,
      };
    }
  }
  function handleClick(e: PointerEvent) {
    if (e.button & 1) {
      e.preventDefault();
      initialPos.current = {
        x: e.clientX,
        y: e.clientY,
        cam_x: camera.value.x,
        cam_y: camera.value.y,
      };
    }
  }
  function handleWheel(e: WheelEvent) {
    if (e.deltaY) {
      e.preventDefault();
      const beforeZoom: Pos = {
        x: e.clientX / camera.value.zoom + camera.value.x,
        y: e.clientY / camera.value.zoom + camera.value.y,
      };
      const multipler = e.deltaY > 0 ? 0.95367431640625 : 1.048576; // Exactly 1 when multiplied
      const newZoom = camera.value.zoom * multipler;
      camera.value = {
        x: beforeZoom.x - e.clientX / newZoom,
        y: beforeZoom.y - e.clientY / newZoom,
        zoom: newZoom,
      };
    }
  }

  return (
    <div
      class="w-full h-full fixed"
      style={{
        backgroundImage: `radial-gradient(circle, #999 ${zoom}px, transparent 1px)`,
        backgroundSize: `${gridSize}px ${gridSize}px`,
        backgroundPosition: `${pos.x}px ${pos.y}px`,
      }}
      onPointerMove={handleMove}
      onPointerDown={handleClick}
      onWheel={handleWheel}
    >
      {children}
    </div>
  );
}
