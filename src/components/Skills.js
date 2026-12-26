"use client";
import { useState } from "react";
import { LuDatabase, LuGamepad2, LuList, LuPanelsTopLeft, LuSquareTerminal, LuWrench } from "react-icons/lu";
import World from "./world/World";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { SectionHeading } from "./Motion";
import styles from "./Skills.module.css";
import {
  FaHtml5, FaCss3Alt, FaReact, FaNodeJs, FaPython, FaGithub
} from "react-icons/fa";
import {
  SiJavascript, SiNextdotjs, SiTailwindcss, SiExpress, SiMongodb,
  SiC, SiCplusplus, SiFlutter, SiOpenai
} from "react-icons/si";

const skillCategories = [
  {
    id: "frontend",
    icon: LuPanelsTopLeft,
    accent: "#22d3ee",
    title: "Frontend Engineering",
    description: "Building responsive, modern, and interactive interfaces with React, Next.js, and Tailwind CSS.",
    skills: [
      { name: "React 19", icon: <FaReact className="text-[#61DAFB]" /> },
      { name: "Next.js 16", icon: <SiNextdotjs className="text-white" /> },
      { name: "JavaScript (ES6+)", icon: <SiJavascript className="text-[#F7DF1E]" /> },
      { name: "Tailwind CSS", icon: <SiTailwindcss className="text-[#38BDF8]" /> },
      { name: "HTML5", icon: <FaHtml5 className="text-[#E34F26]" /> },
      { name: "CSS3", icon: <FaCss3Alt className="text-[#49aaf6]" /> },
    ],
  },
  {
    id: "backend",
    icon: LuDatabase,
    accent: "#34d399",
    title: "Backend & Database",
    description: "Designing scalable server routes, secure REST APIs, and persistent MongoDB schemas.",
    skills: [
      { name: "Node.js", icon: <FaNodeJs className="text-[#4ADE80]" /> },
      { name: "Express.js", icon: <SiExpress className="text-white" /> },
      { name: "MongoDB", icon: <SiMongodb className="text-[#47A248]" /> },
      { name: "REST APIs", icon: <span className="text-cyan-300 font-bold text-[11px] font-mono">API</span> },
    ],
  },
  {
    id: "languages",
    icon: LuSquareTerminal,
    accent: "#a78bfa",
    title: "Core Programming Languages",
    description: "Strong algorithmic foundation built with C, C++, Python, and Data Structures.",
    skills: [
      { name: "C Language", icon: <SiC className="text-[#a5b4fc]" /> },
      { name: "C++", icon: <SiCplusplus className="text-[#60a5fa]" /> },
      { name: "Python", icon: <FaPython className="text-[#60a5fa]" /> },
      { name: "Data Structures", icon: <span className="text-purple-300 font-bold text-[11px] font-mono">DSA</span> },
    ],
  },
  {
    id: "tools",
    icon: LuWrench,
    accent: "#fbbf24",
    title: "Tools & Specialty Skills",
    description: "Version control workflows, mobile UI basics with Flutter, and competitive problem solving.",
    skills: [
      { name: "Git & GitHub", icon: <FaGithub className="text-white" /> },
      { name: "Competitive Prog.", icon: <span className="text-amber-300 font-bold text-[11px] font-mono">2★ CP</span> },
      { name: "Flutter", icon: <SiFlutter className="text-[#38bdf8]" /> },
      { name: "AI Prompting", icon: <SiOpenai className="text-emerald-300" /> },
    ],
  },
];

const views = [
  { map: false, name: "List View", icon: LuList },
  { map: true, name: "Explore Island", icon: LuGamepad2 },
];

const ease = [0.22, 1, 0.36, 1];

function highlightCard(event) {
  if (event.pointerType !== "mouse") return;
  const card = event.currentTarget;
  const rect = card.getBoundingClientRect();
  card.style.setProperty("--pointer-x", `${event.clientX - rect.left}px`);
  card.style.setProperty("--pointer-y", `${event.clientY - rect.top}px`);
}

function SkillCard({ category, index, reduced }) {
  const Icon = category.icon;
  const delay = (index % 2) * 0.08;
  return (
    <motion.article
      className={`glass-card ${styles.card}`}
      style={{ "--accent": category.accent }}
      onPointerMove={reduced ? undefined : highlightCard}
      initial={reduced ? false : "hidden"}
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
      variants={{
        hidden: { opacity: 0, y: 24 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { ease, duration: 0.48, delay, staggerChildren: 0.04, delayChildren: delay + 0.08 },
        },
      }}
    >
      <h3>
        <span className={styles.symbol}>
          <Icon aria-hidden="true" />
        </span>
        {category.title}
      </h3>
      <p>{category.description}</p>
      <ul>
        {category.skills.map((skill) => (
          <motion.li
            key={skill.name}
            variants={reduced ? undefined : {
              hidden: { opacity: 0, y: 8, scale: 0.96 },
              visible: { opacity: 1, y: 0, scale: 1, transition: { ease, duration: 0.32 } },
            }}
            whileHover={reduced ? undefined : { y: -2.5 }}
            transition={{ type: "spring", stiffness: 380, damping: 20 }}
          >
            <span className={styles.tech}>{skill.icon}</span>
            {skill.name}
          </motion.li>
        ))}
      </ul>
    </motion.article>
  );
}

export default function Skills() {
  const [showMap, setShowMap] = useState(false);
  const reduced = useReducedMotion();

  return (
    <section id="skills" className={`section-surface-a ${styles.section}`} aria-label="Technical Skills">
      <div className="portfolio-width relative z-10">
        <SectionHeading label="Capabilities & Technologies" title="Technical" accent="Skills">
          A quick look at the languages, frameworks, and tools I build with—or switch to the interactive 2D island to explore them.
        </SectionHeading>

        {/* Sleek Centered View Switcher */}
        <div className="mb-10 flex justify-center">
          <div className={`glass-float ${styles.switcher}`} role="group" aria-label="Skills view">
            <span className={styles.slider} data-map={showMap} aria-hidden="true" />
            {views.map(({ map, name, icon: Icon }) => (
              <button
                key={name}
                type="button"
                aria-pressed={showMap === map}
                onClick={() => setShowMap(map)}
              >
                <Icon size={16} aria-hidden="true" />
                {name}
              </button>
            ))}
          </div>
        </div>

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={showMap ? "map" : "list"}
            initial={reduced ? false : { opacity: 0, y: 12, scale: 0.99 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ ease, duration: reduced ? 0 : 0.34 }}
            exit={{ opacity: 0, transition: { duration: reduced ? 0 : 0.14 } }}
          >
            {showMap ? (
              <World categories={skillCategories} />
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {skillCategories.map((category, index) => (
                  <SkillCard key={category.id} category={category} index={index} reduced={reduced} />
                ))}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
