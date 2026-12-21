import { camera } from "../camera";

export function Background() {
  const gridSize = 16 * camera.value.zoom;
  return (
    <div
      class="w-full h-full fixed"
      style={{
        backgroundImage: `radial-gradient(circle, #999 ${camera.value.zoom}px, transparent 1px)`,
        backgroundSize: `${gridSize}px ${gridSize}px`,
        backgroundPosition: `${-camera.value.x * camera.value.zoom}px ${-camera.value.y * camera.value.zoom}px`,
      }}
    />
  );
}
