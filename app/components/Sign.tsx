"use client";

type SignProps = {
  x: number;
  y: number;
};

const TILE_SIZE = 32;

export default function Sign({ x, y }: SignProps) {
  return (
    <div
      className="absolute w-8 h-8 bg-yellow-600 border-2 border-yellow-900 rounded-sm shadow"
      style={{
        left: x * TILE_SIZE,
        top: y * TILE_SIZE,
      }}
    />
  );
}
