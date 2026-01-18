"use client";

import { collisionMap } from "../maps/collisionMap";

const TILE_SIZE = 32;

export default function Map() {
  return (
    <div className="absolute inset-0">
      {collisionMap.map((row, y) =>
        row.map((tile, x) => {
          const isBlocked = tile === 1;

          return (
            <div
              key={`${x}-${y}`}
              className={`absolute ${
                isBlocked ? "bg-green-800" : "bg-green-400"
              }`}
              style={{
                left: x * TILE_SIZE,
                top: y * TILE_SIZE,
                width: TILE_SIZE,
                height: TILE_SIZE,
              }}
            />
          );
        })
      )}
    </div>
  );
}
