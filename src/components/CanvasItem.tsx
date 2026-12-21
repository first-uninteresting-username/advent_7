import type { ComponentChildren } from "preact";
import { camera } from "../camera";

type CanvasItemProps = {
  x: number;
  y: number;
  children: ComponentChildren;
};

export function CanvasItem({ x, y, children }: CanvasItemProps) {
  const { x: camX, y: camY, zoom } = camera.value;
  const screenX = (x - camX) * zoom;
  const screenY = (y - camY) * zoom;

  return (
    <div
      class="fixed top-0 left-0 origin-top-left flex flex-col p-6 border-2 border-green-700 bg-green-300 rounded-xl"
      style={{
        transform: `translate(${screenX}px, ${screenY}px) scale(${zoom})`,
      }}
    >
      {children}
    </div>
  );
}
