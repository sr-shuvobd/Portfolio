"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { LuPause, LuPlay, LuSparkles } from "react-icons/lu";
import styles from "./SkillMap.module.css";

const nodePositions = {
  frontend: { x: 20, y: 24, path: "M50 50 C 37 50, 34 24, 20 24" },
  backend: { x: 80, y: 24, path: "M50 50 C 63 50, 66 24, 80 24" },
  languages: { x: 20, y: 76, path: "M50 50 C 37 50, 34 76, 20 76" },
  tools: { x: 80, y: 76, path: "M50 50 C 63 50, 66 76, 80 76" },
};

const tourOrder = ["frontend", "backend", "tools", "languages"];

export default function SkillMap({ categories }) {
  const [activeId, setActiveId] = useState("frontend");
  const [autoTour, setAutoTour] = useState(true);
  const reduced = useReducedMotion();

  const active =
    categories.find((c) => c.id === activeId) || categories[0];

  useEffect(() => {
    if (!autoTour || reduced) return;
    const timer = setInterval(() => {
      setActiveId((prev) => {
        const idx = tourOrder.indexOf(prev);
        return tourOrder[(idx + 1) % tourOrder.length];
      });
    }, 3200);
    return () => clearInterval(timer);
  }, [autoTour, reduced]);

  const handleSelect = (id) => {
    setAutoTour(false);
    setActiveId(id);
  };

  return (
    <div className={styles.wrapper}>
      {/* Top Toolbar */}
      <div className={styles.toolbar}>
        <div className={styles.status}>
          <span className={styles.liveDot} aria-hidden="true" />
          <span>Interactive Skill Map</span>
        </div>
        <button
          type="button"
          className={styles.tourBtn}
          onClick={() => setAutoTour((v) => !v)}
          aria-pressed={autoTour}
        >
          {autoTour ? <LuPause size={14} /> : <LuPlay size={14} />}
          <span>{autoTour ? "Pause Tour" : "Auto Tour"}</span>
        </button>
      </div>

      {/* Desktop Constellation Map */}
      <div className={styles.canvas} role="region" aria-label="Skill Map">
        <div className={styles.gridBg} aria-hidden="true" />

        {/* Animated SVG Connection Paths */}
        <svg
          className={styles.paths}
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          {categories.map((cat) => {
            const pos = nodePositions[cat.id];
            const isActive = cat.id === activeId;
            return (
              <g key={cat.id}>
                <path
                  d={pos.path}
                  className={styles.basePath}
                  style={{ stroke: cat.accent, opacity: isActive ? 0.55 : 0.18 }}
                />
                {isActive && (
                  <path
                    d={pos.path}
                    pathLength="1"
                    className={styles.activeSignal}
                    style={{ stroke: cat.accent }}
                  />
                )}
              </g>
            );
          })}
        </svg>

        {/* Center Core Hub */}
        <div className={styles.centerHub}>
          <div className={styles.hubPulse} aria-hidden="true" />
          <div className={styles.hubInner}>
            <LuSparkles className="text-cyan-300" size={20} />
            <strong>MERN</strong>
            <span>Full-Stack</span>
          </div>
        </div>

        {/* Interactive Skill Zone Nodes */}
        {categories.map((cat) => {
          const pos = nodePositions[cat.id];
          const Icon = cat.icon;
          const isActive = cat.id === activeId;
          return (
            <motion.button
              key={cat.id}
              type="button"
              onClick={() => handleSelect(cat.id)}
              className={`${styles.node} ${isActive ? styles.nodeActive : ""}`}
              style={{
                left: `${pos.x}%`,
                top: `${pos.y}%`,
                "--accent": cat.accent,
              }}
              whileHover={reduced ? undefined : { scale: 1.05 }}
              whileTap={reduced ? undefined : { scale: 0.97 }}
            >
              <span className={styles.nodeIcon}>
                <Icon size={20} aria-hidden="true" />
              </span>
              <span className={styles.nodeMeta}>
                <strong>{cat.title}</strong>
                <span>{cat.skills.length} skills</span>
              </span>
            </motion.button>
          );
        })}
      </div>

      {/* Selected Zone Details Panel */}
      <AnimatePresence mode="wait">
        <motion.div
          key={active.id}
          initial={reduced ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduced ? undefined : { opacity: 0, y: -8 }}
          transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
          className={styles.detailPanel}
          style={{ "--accent": active.accent }}
        >
          <div className={styles.detailHeader}>
            <span className={styles.detailIcon}>
              <active.icon size={22} aria-hidden="true" />
            </span>
            <div>
              <h3>{active.title}</h3>
              <p>{active.description}</p>
            </div>
          </div>

          <ul className={styles.skillList}>
            {active.skills.map((skill, idx) => (
              <motion.li
                key={skill.name}
                initial={reduced ? false : { opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.22, delay: idx * 0.04 }}
              >
                <span className={styles.skillIcon}>{skill.icon}</span>
                <span>{skill.name}</span>
              </motion.li>
            ))}
          </ul>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
