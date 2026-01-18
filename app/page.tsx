"use client";

import { motion } from "framer-motion";
import Player from "./components/Player";
import Map from "./components/Map";
import { useRef, useEffect, useState } from "react";
import NPC from "./components/NPC";
import { npcs } from "./maps/npcs";
import Sign from "./components/Sign";
import { signs } from "./maps/signs";

export default function Home() {
  const worldRef = useRef<HTMLDivElement>(null);
  const [worldSize, setWorldSize] = useState({ width: 0, height: 0 });

  useEffect(() => {
    if (worldRef.current) {
      const rect = worldRef.current.getBoundingClientRect();
      setWorldSize({
        width: rect.width,
        height: rect.height,
      });
    }
  }, []);

  return (
    <main className="min-h-screen flex items-center justify-center">
      <motion.div
        ref={worldRef}
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="relative w-[900px] h-[500px] bg-emerald-300 border-4 border-emerald-700 rounded-lg shadow-lg overflow-hidden"
      >
        <Map />
      
{signs.map((sign) => (
  <Sign key={sign.id} x={sign.x} y={sign.y} />
))}

{npcs.map((npc) => (
  <NPC key={npc.id} x={npc.x} y={npc.y} />
))}

        {worldSize.width > 0 && (
          <Player worldWidth={worldSize.width} worldHeight={worldSize.height} />
        )}
      </motion.div>
    </main>
  );
}
