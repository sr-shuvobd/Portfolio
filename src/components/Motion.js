"use client";

import { motion, MotionConfig, useReducedMotion, useSpring } from "framer-motion";

export function MotionSettings({ children }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

export function SectionHeading({ label, title, accent, children }) {
  return (
    <motion.div
      className="mx-auto mb-10 max-w-2xl text-center sm:mb-14"
      initial={{ y: 20, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      {label && (
        <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-cyan-500/25 bg-cyan-500/10 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[.16em] text-cyan-300">
          {label}
        </span>
      )}
      <h2 className="text-4xl sm:text-5xl lg:text-[52px] leading-[1.1] tracking-[-.035em] font-extrabold text-white">
        {title} <span className="text-gradient">{accent}</span>
      </h2>
      <motion.div
        aria-hidden="true"
        className="section-rule mx-auto mt-4 h-1 w-20 rounded-full bg-gradient-to-r from-violet-500 via-cyan-400 to-emerald-400"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
      />
      {children && (
        <p className="text-balance mt-5 text-slate-400 text-base sm:text-[17px] leading-relaxed">
          {children}
        </p>
      )}
    </motion.div>
  );
}

const tiltSpring = { stiffness: 220, damping: 24, mass: 0.6 };

export function useCardTilt(degrees = 4, hoverScale = 1) {
  const reduced = useReducedMotion();
  const rotateX = useSpring(0, tiltSpring);
  const rotateY = useSpring(0, tiltSpring);
  const scale = useSpring(1, tiltSpring);

  function move(event) {
    if (event.pointerType !== "mouse" || reduced) return;
    const card = event.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    rotateX.set((1 - y * 2) * degrees);
    rotateY.set((x * 2 - 1) * degrees);
    scale.set(hoverScale);
    card.style.setProperty("--pointer-x", `${x * 100}%`);
    card.style.setProperty("--pointer-y", `${y * 100}%`);
  }

  function reset(event) {
    rotateX.set(0);
    rotateY.set(0);
    scale.set(1);
    if (event?.currentTarget) {
      event.currentTarget.style.setProperty("--pointer-x", "50%");
      event.currentTarget.style.setProperty("--pointer-y", "50%");
    }
  }

  return {
    style: { rotateX, rotateY, scale },
    transformTemplate: (_, transform) =>
      transform ? `perspective(1100px) ${transform}` : "none",
    onPointerMove: move,
    onPointerLeave: reset,
    onPointerCancel: reset,
  };
}
