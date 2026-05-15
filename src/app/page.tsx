"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

import NormieCanvas from "../components/NormieCanvas";
import ChatPanel from "../components/ChatPanel";

import { getNormiePixels } from "../lib/normiesApi";
import { mutatePixels } from "../lib/mutationEngine";

export default function Home() {
  const [basePixels, setBasePixels] = useState("");
  const [pixels, setPixels] = useState("");

  useEffect(() => {
    async function load() {
      const data = await getNormiePixels(0);

      setBasePixels(data);
      setPixels(data);
    }

    load();
  }, []);

  function handleEmotion(
    emotion: string,
    intensity: number
  ) {
    setPixels((prev) =>
      mutatePixels(prev, emotion as any, intensity)
    );
  }

  return (
    <main className="relative min-h-screen bg-black text-white overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.08),transparent_60%)]" />

      <div className="relative z-10 flex h-screen">
        {/* LEFT SIDE */}
        <div className="flex-1 flex items-center justify-center">
          <motion.div
            animate={{
              opacity: [0.92, 1, 0.94],
              scale: [1, 1.01, 1],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
            }}
          >
            <NormieCanvas pixels={pixels} />
          </motion.div>
        </div>

        {/* RIGHT SIDE */}
        <div className="w-[480px] border-l border-neutral-900 p-6 flex items-center justify-center bg-black/40 backdrop-blur-xl">
          <ChatPanel onEmotion={handleEmotion} />
        </div>
      </div>
    </main>
  );
}