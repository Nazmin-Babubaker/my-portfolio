"use client";

import { useEffect, useRef } from "react";

const TRAIL_COLORS = [
  "#fb6f92",
  "#ffc8dd",
  "#cdb4db",
  "#ffafcc",
  "#b596c4",
];

/** Renders the interactive 30px pixel-grid cursor trail on mouse movement. */
export default function GridTrail() {
  const lastCell = useRef({ x: -1, y: -1 });
  const colorIndex = useRef(0);

  useEffect(() => {
    const activeTimeouts = new Set<ReturnType<typeof setTimeout>>();

    const spawnTrail = (x: number, y: number, color: string) => {
      const trail = document.createElement("div");
      trail.className = "grid-trail";
      trail.style.left = `${x}px`;
      trail.style.top = `${y}px`;
      trail.style.setProperty("--trail-color", color);

      document.body.appendChild(trail);

      const timeoutId = setTimeout(() => {
        trail.remove();
        activeTimeouts.delete(timeoutId);
      }, 800);
      activeTimeouts.add(timeoutId);
    };

    const handleMouseMove = (e: MouseEvent) => {
      const gridSize = 30;
      const cellX = Math.floor(e.clientX / gridSize) * gridSize;
      const cellY = Math.floor(e.clientY / gridSize) * gridSize;

      if (cellX !== lastCell.current.x || cellY !== lastCell.current.y) {
        lastCell.current = { x: cellX, y: cellY };

        const color = TRAIL_COLORS[colorIndex.current];
        spawnTrail(cellX, cellY, color);

        colorIndex.current = (colorIndex.current + 1) % TRAIL_COLORS.length;
      }
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      activeTimeouts.forEach((id) => clearTimeout(id));
    };
  }, []);

  return null;
}
