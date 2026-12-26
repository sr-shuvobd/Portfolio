"use client";
import { useEffect, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";

const follow = { stiffness: 440, damping: 28, mass: 0.5 };

export default function CustomCursor() {
  const reduced = useReducedMotion();
  const x = useMotionValue(-60);
  const y = useMotionValue(-60);
  const ringX = useSpring(x, follow);
  const ringY = useSpring(y, follow);
  const opacity = useMotionValue(0);
  const [hovering, setHovering] = useState(false);

  useEffect(() => {
    if (reduced || !window.matchMedia("(any-pointer: fine)").matches) return;

    const hide = () => opacity.set(0);
    const move = (event) => {
      if (event.pointerType !== "mouse") return hide();
      if (!opacity.get()) {
        ringX.jump(event.clientX);
        ringY.jump(event.clientY);
      }
      x.set(event.clientX);
      y.set(event.clientY);
      opacity.set(1);
    };
    const hover = (event) => {
      setHovering(Boolean(event.target.closest("a,button,input,textarea")));
    };

    window.addEventListener("pointermove", move);
    window.addEventListener("pointerover", hover);
    document.documentElement.addEventListener("pointerleave", hide);
    window.addEventListener("blur", hide);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerover", hover);
      document.documentElement.removeEventListener("pointerleave", hide);
      window.removeEventListener("blur", hide);
    };
  }, [x, y, ringX, ringY, opacity, reduced]);

  return (
    <motion.div aria-hidden="true" style={{ opacity }} className="motion-reduce:hidden pointer-events-none fixed top-0 left-0 z-[100] mix-blend-screen">
      <motion.div
        className="absolute -left-1.5 -top-1.5 size-3 rounded-full bg-cyan-400"
        style={{ x, y }}
        animate={{ scale: hovering ? 0 : 1 }}
      />
      <motion.div
        className="absolute -left-4 -top-4 size-8 rounded-full border"
        style={{ x: ringX, y: ringY }}
        animate={{
          scale: hovering ? 1.45 : 1,
          backgroundColor: hovering ? "rgba(139,92,246,.15)" : "rgba(139,92,246,0)",
          borderColor: hovering ? "rgba(6,182,212,.8)" : "rgba(139,92,246,.6)",
        }}
        transition={{ type: "spring", stiffness: 330, damping: 22 }}
      />
    </motion.div>
  );
}
