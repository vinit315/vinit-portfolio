"use client";

import { motion, useMotionValue } from "framer-motion";

export default function MouseGlow() {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  return (
    <motion.div
      onMouseMove={(e) => {
        x.set(e.clientX - 200);
        y.set(e.clientY - 200);
      }}
      className="fixed inset-0 pointer-events-none z-0"
    >
      <motion.div
        style={{
          x,
          y,
        }}
        className="h-[400px] w-[400px] rounded-full bg-indigo-500/10 blur-[140px]"
      />
    </motion.div>
  );
}