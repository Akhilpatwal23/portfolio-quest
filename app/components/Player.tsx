"use client";

import { useEffect, useState } from "react";
import { collisionMap } from "../maps/collisionMap";
import { npcs } from "../maps/npcs";
import { signs } from "../maps/signs";



const TILE_SIZE = 32;

type Direction = "up" | "down" | "left" | "right";

export default function Player() {
  const gridHeight = collisionMap.length;
  const gridWidth = collisionMap[0].length;

  const [position, setPosition] = useState({ x: 5, y: 5 });
  const [direction, setDirection] = useState<Direction>("down");
  const [isMoving, setIsMoving] = useState(false);
  const [dialogue, setDialogue] = useState<string | null>(null);

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (isMoving) return;

      // 🗣️ INTERACTION KEY
    if (e.key === "e" || e.key === "E") {
  if (dialogue) {
    setDialogue(null); // close dialogue
  } else {
    handleInteraction(); // open dialogue
  }
  return;
}

      setPosition((prev) => {
        let nextX = prev.x;
        let nextY = prev.y;

        switch (e.key) {
          case "ArrowUp":
          case "w":
            nextY -= 1;
            setDirection("up");
            break;
          case "ArrowDown":
          case "s":
            nextY += 1;
            setDirection("down");
            break;
          case "ArrowLeft":
          case "a":
            nextX -= 1;
            setDirection("left");
            break;
          case "ArrowRight":
          case "d":
            nextX += 1;
            setDirection("right");
            break;
          default:
            return prev;
        }

        // Bounds
        if (
          nextX < 0 ||
          nextY < 0 ||
          nextX >= gridWidth ||
          nextY >= gridHeight
        ) {
          return prev;
        }

        // Collision
        if (collisionMap[nextY][nextX] === 1) {
          return prev;
        }

        setIsMoving(true);
        setTimeout(() => setIsMoving(false), 150);

        return { x: nextX, y: nextY };
      });
    }

   function handleInteraction() {
  let targetX = position.x;
  let targetY = position.y;

  switch (direction) {
    case "up":
      targetY -= 1;
      break;
    case "down":
      targetY += 1;
      break;
    case "left":
      targetX -= 1;
      break;
    case "right":
      targetX += 1;
      break;
  }

  // 🧍 NPC interaction
  const npc = npcs.find(
    (n) => n.x === targetX && n.y === targetY
  );

  if (npc) {
    setDialogue(npc.dialogue.join(" "));
    return;
  }

  // 🪧 Sign interaction
const sign = signs.find(
  (s) => s.x === targetX && s.y === targetY
);

if (sign) {
  setDialogue(sign.dialogue.join("\n"));
  return;
}

  // 🌲 Tree interaction fallback
  if (collisionMap[targetY]?.[targetX] === 1) {
    setDialogue("🌲 It's a tree. You can't go through it.");
    return;
  }

  setDialogue("There is nothing interesting here.");
}


    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [direction, isMoving, position,dialogue]);

  return (
    <>
      <div
        className="absolute w-8 h-8 bg-blue-600 border-2 border-blue-900 rounded shadow"
        style={{
          left: position.x * TILE_SIZE,
          top: position.y * TILE_SIZE,
        }}
      />

      {/* DIALOGUE BOX */}
      {dialogue && (
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-[90%] bg-white border-4 border-black rounded p-3 text-black">
          <p>{dialogue}</p>
          <p className="text-right text-sm mt-1">Press E to close</p>
        </div>
      )}
    </>
  );
}
