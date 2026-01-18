"use client";

type NPCProps = {
  x: number;
  y: number;
};

const TILE_SIZE = 32;

export default function NPC({ x, y }: NPCProps) {
  return (
    <div
      className="absolute w-8 h-8 bg-red-500 border-2 border-red-900 rounded shadow"
      style={{
        left: x * TILE_SIZE,
        top: y * TILE_SIZE,
      }}
    />
  );
}
