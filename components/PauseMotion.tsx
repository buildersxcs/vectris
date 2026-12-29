"use client";
import { useState } from "react";
import { motion } from "@/lib/stage";

export function PauseMotion() {
  const [paused, setPaused] = useState(false);
  const toggle = () => {
    motion.paused = !paused;
    document.documentElement.classList.toggle("motion-paused", !paused);
    setPaused(!paused);
  };
  return <button onClick={toggle}>{paused ? "Play motion" : "Pause motion"}</button>;
}
