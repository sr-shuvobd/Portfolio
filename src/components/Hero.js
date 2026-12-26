"use client";
import { useState, useEffect, useRef } from "react";
import {
  motion,
  AnimatePresence,
  useInView,
  useReducedMotion,
  useMotionValue,
  useSpring,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  FiGithub,
  FiLinkedin,
  FiFacebook,
  FiMail,
  FiArrowDownRight,
  FiArrowDown,
  FiTerminal,
  FiDownload,
  FiCode,
  FiAward,
  FiLayers,
  FiImage,
} from "react-icons/fi";
import Image from "next/image";
import myImage from "@/assets/my.jpeg";
import headroom from "@/assets/portrait-headroom.png";
import HeroCircuit from "./HeroCircuit";
import styles from "./Hero.module.css";
import { useCardTilt } from "./Motion";

const portraitSizes = "(max-width: 639px) 78vw, (max-width: 1023px) 360px, 430px";
const ease = [0.22, 1, 0.36, 1];

const roles = [
  "MERN Stack Developer",
  "React.js & Next.js Specialist",
  "Competitive Programmer (2★)",
  "Full-Stack Web Engineer",
];

const particles = [
  { top: "16%", left: "8%", size: 5, color: "#a78bfa", delay: 0 },
  { top: "28%", left: "44%", size: 4, color: "#22d3ee", delay: 0.9 },
  { top: "68%", left: "6%", size: 6, color: "#34d399", delay: 1.6 },
  { top: "82%", left: "42%", size: 4, color: "#60a5fa", delay: 0.4 },
  { top: "14%", left: "88%", size: 5, color: "#22d3ee", delay: 1.2 },
  { top: "76%", left: "92%", size: 5, color: "#a78bfa", delay: 2.1 },
];

const codeLines = [
  {
    key: "open",
    delay: 0.05,
    content: (
      <>
        <span className="text-purple-400 font-bold">const</span>{" "}
        <span className="text-cyan-300 font-bold">developer</span>{" "}
        <span className="text-white">=</span>{" "}
        <span className="text-amber-300">{`{`}</span>
      </>
    ),
  },
  {
    key: "name",
    delay: 0.12,
    indent: true,
    content: (
      <>
        <span className="text-emerald-400">name</span>
        <span className="text-white">:</span>{" "}
        <span className="text-orange-300">&quot;MD Shohanur Rahman&quot;</span>
        <span className="text-white">,</span>
      </>
    ),
  },
  {
    key: "role",
    delay: 0.19,
    indent: true,
    content: (
      <>
        <span className="text-emerald-400">role</span>
        <span className="text-white">:</span>{" "}
        <span className="text-orange-300">&quot;Full-Stack Engineer&quot;</span>
        <span className="text-white">,</span>
      </>
    ),
  },
  {
    key: "stack",
    delay: 0.26,
    indent: true,
    content: (
      <>
        <span className="text-emerald-400">stack</span>
        <span className="text-white">:</span>{" "}
        <span className="text-purple-400">[</span>
        <span className="text-orange-300">&quot;Next.js&quot;</span>
        <span className="text-white">, </span>
        <span className="text-orange-300">&quot;React&quot;</span>
        <span className="text-white">, </span>
        <span className="text-orange-300">&quot;Node&quot;</span>
        <span className="text-white">, </span>
        <span className="text-orange-300">&quot;MongoDB&quot;</span>
        <span className="text-purple-400">]</span>
        <span className="text-white">,</span>
      </>
    ),
  },
  {
    key: "rating",
    delay: 0.33,
    indent: true,
    content: (
      <>
        <span className="text-emerald-400">codeChefRating</span>
        <span className="text-white">:</span>{" "}
        <span className="text-amber-400 font-bold">&quot;2★ (1400+)&quot;</span>
        <span className="text-white">,</span>
      </>
    ),
  },
  {
    key: "hire",
    delay: 0.4,
    indent: true,
    content: (
      <>
        <span className="text-emerald-400">openForHire</span>
        <span className="text-white">:</span>{" "}
        <span className="text-cyan-400 font-bold">true</span>
      </>
    ),
  },
  {
    key: "close",
    delay: 0.47,
    content: (
      <>
        <span className="text-amber-300">{`}`}</span>
        <span className="text-white">;</span>
      </>
    ),
  },
];

export default function Hero() {
  const [currentRole, setCurrentRole] = useState(0);
  const [showImage, setShowImage] = useState(true);
  const [manual, setManual] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const hero = useRef(null);
  const visible = useInView(hero);
  const reduced = useReducedMotion();
  const tilt = useCardTilt(6, 1.015);

  // Pointer-reactive soft spotlight across hero background
  const mouseX = useMotionValue(0.68);
  const mouseY = useMotionValue(0.42);
  const smoothX = useSpring(mouseX, { stiffness: 75, damping: 24, mass: 0.8 });
  const smoothY = useSpring(mouseY, { stiffness: 75, damping: 24, mass: 0.8 });
  const spotlightBg = useTransform(
    [smoothX, smoothY],
    ([x, y]) =>
      `radial-gradient(560px circle at ${x * 100}% ${y * 100}%, rgba(56, 189, 248, 0.13), rgba(139, 92, 246, 0.08) 38%, transparent 72%)`
  );

  // Subtle scroll-linked parallax depth
  const { scrollYProgress } = useScroll({
    target: hero,
    offset: ["start start", "end start"],
  });
  const introY = useTransform(scrollYProgress, [0, 1], [0, -38]);
  const visualY = useTransform(scrollYProgress, [0, 1], [0, 32]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.25]);

  const handlePointerMove = (e) => {
    if (e.pointerType !== "mouse" || reduced || !hero.current) return;
    const rect = hero.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width);
    mouseY.set((e.clientY - rect.top) / rect.height);
  };

  useEffect(() => {
    if (reduced || !visible) return;
    const roleInterval = setInterval(() => {
      setCurrentRole((prev) => (prev + 1) % roles.length);
    }, 3000);
    return () => clearInterval(roleInterval);
  }, [visible, reduced]);

  useEffect(() => {
    if (manual || reduced || !visible || isHovered) return;
    const timer = setTimeout(
      () => setShowImage((prev) => !prev),
      showImage ? 9000 : 5200
    );
    return () => clearTimeout(timer);
  }, [visible, reduced, showImage, manual, isHovered]);

  return (
    <section
      ref={hero}
      id="home"
      data-paused={!visible}
      onPointerMove={handlePointerMove}
      className={styles.home}
    >
      <div className={styles.aurora} aria-hidden="true" />
      <div className={styles.gridOverlay} aria-hidden="true" />

      {/* Pointer-following soft ambient light */}
      {!reduced && (
        <motion.div
          aria-hidden="true"
          className={styles.spotlight}
          style={{ background: spotlightBg }}
        />
      )}

      {/* Subtle floating accent particles */}
      {!reduced && (
        <div className={styles.particles} aria-hidden="true">
          {particles.map((p, idx) => (
            <span
              key={idx}
              className={styles.particle}
              style={{
                top: p.top,
                left: p.left,
                width: p.size,
                height: p.size,
                backgroundColor: p.color,
                boxShadow: `0 0 14px ${p.color}`,
                animationDelay: `${p.delay}s`,
              }}
            />
          ))}
        </div>
      )}

      <div className={`portfolio-width ${styles.hero}`}>
        {/* Left: Intro Copy with staggered entrance + scroll parallax */}
        <motion.div
          className={styles.intro}
          style={reduced ? undefined : { y: introY, opacity: heroOpacity }}
        >
          <motion.a
            href="#contact"
            className={styles.availability}
            initial={{ opacity: 0, y: 14, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.48, ease }}
            whileHover={{ y: -2 }}
          >
            <span className={styles.dotWrap}>
              <span className={styles.dotPing} />
              <span className={styles.dot} />
            </span>
            Available for work
          </motion.a>

          <h1>
            <span className={styles.lineMask}>
              <motion.span
                className={styles.greeting}
                initial={{ y: "105%", opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.58, delay: 0.08, ease }}
              >
                Hi, I&apos;m
              </motion.span>
            </span>
            <span className={styles.lineMask}>
              <motion.span
                className={styles.name}
                initial={{ y: "105%", opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.68, delay: 0.16, ease }}
              >
                MD Shohanur
                <br />
                Rahman
              </motion.span>
            </span>
          </h1>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.28, ease }}
            className={styles.roleWrap}
          >
            <span className={styles.roleBadge}>
              <FiCode aria-hidden="true" className={styles.roleIcon} />
              <span className={styles.roleText}>
                <AnimatePresence initial={false} mode="wait">
                  <motion.span
                    key={currentRole}
                    initial={{ y: 16, opacity: 0, filter: "blur(4px)" }}
                    animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
                    exit={{ y: -16, opacity: 0, filter: "blur(4px)" }}
                    transition={{ duration: 0.28, ease }}
                  >
                    {roles[currentRole]}
                  </motion.span>
                </AnimatePresence>
              </span>
            </span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.36, ease }}
            className={styles.bio}
          >
            Building modern, high-performance web applications with{" "}
            <strong className="text-cyan-300">Next.js 16</strong>,{" "}
            <strong className="text-violet-300">React 19</strong>, and the{" "}
            <strong className="text-emerald-300">MERN stack</strong>.
          </motion.p>

          {/* Action Buttons (previous site style) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.44, ease }}
            className="hero-actions flex flex-wrap gap-3.5 justify-center lg:justify-start"
          >
            <motion.a
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.96 }}
              transition={{ type: "spring", stiffness: 360, damping: 20 }}
              href="#projects"
              className="px-7 py-3.5 rounded-full bg-gradient-to-r from-purple-600 via-indigo-600 to-cyan-600 text-white font-semibold text-sm shadow-[0_0_25px_rgba(6,182,212,0.4)] hover:shadow-[0_0_35px_rgba(139,92,246,0.6)] transition-shadow flex items-center gap-2"
            >
              View Projects <FiArrowDownRight className="text-lg" />
            </motion.a>

            <motion.a
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.96 }}
              transition={{ type: "spring", stiffness: 360, damping: 20 }}
              href="/MD_Shohanur_Rahman_Resume.pdf"
              download="MD_Shohanur_Rahman_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="px-7 py-3.5 rounded-full bg-gradient-to-r from-cyan-500 to-emerald-500 text-slate-950 font-bold text-sm shadow-[0_0_25px_rgba(16,185,129,0.35)] hover:shadow-[0_0_35px_rgba(6,182,212,0.6)] transition-shadow flex items-center gap-2"
            >
              <FiDownload className="text-lg" /> Download Resume
            </motion.a>

            <motion.a
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.96 }}
              transition={{ type: "spring", stiffness: 360, damping: 20 }}
              href="#contact"
              className="px-7 py-3.5 rounded-full glass-card text-white font-semibold text-sm flex items-center gap-2 hover:bg-slate-800/60 border border-slate-700 hover:border-cyan-400 transition-colors shadow-lg"
            >
              <FiMail className="text-cyan-400" /> Contact Me
            </motion.a>
          </motion.div>

          {/* Social Icons (previous site style) */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{
              visible: { transition: { delayChildren: 0.56, staggerChildren: 0.08 } },
            }}
            className="flex gap-4 mt-8 items-center justify-center lg:justify-start"
          >
            {[
              { icon: FiGithub, href: "https://github.com/sr-shuvobd", label: "GitHub" },
              { icon: FiLinkedin, href: "https://www.linkedin.com/in/shohanur-rahman-bd/", label: "LinkedIn" },
              { icon: FiFacebook, href: "https://www.facebook.com/shohanur.rs", label: "Facebook" },
            ].map(({ icon: Icon, href, label }) => (
              <motion.a
                key={label}
                variants={{
                  hidden: { opacity: 0, y: 12, scale: 0.8 },
                  visible: { opacity: 1, y: 0, scale: 1 },
                }}
                whileHover={{ y: -4, scale: 1.12 }}
                whileTap={{ scale: 0.92 }}
                transition={{ type: "spring", stiffness: 340, damping: 18 }}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="w-11 h-11 rounded-2xl glass-card border border-slate-800 flex items-center justify-center text-slate-400 hover:text-cyan-400 hover:border-cyan-500/50 hover:bg-cyan-950/30 transition-colors shadow-md"
              >
                <Icon size={21} aria-hidden="true" />
              </motion.a>
            ))}
          </motion.div>
        </motion.div>

        {/* Right: Portrait / Terminal Showcase with parallax & hover-pause */}
        <motion.div
          initial={{ opacity: 0, scale: 0.88, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.14, ease }}
          style={reduced ? undefined : { y: visualY, opacity: heroOpacity }}
          className={styles.visual}
        >
          <div
            className={styles.portrait}
            onPointerEnter={() => setIsHovered(true)}
            onPointerLeave={() => setIsHovered(false)}
          >
            {/* Ambient halo + animated circuit traces */}
            <div className={styles.portraitGlow} aria-hidden="true" />
            <HeroCircuit />

            <motion.div {...tilt} className="absolute inset-0">
              <AnimatePresence mode="wait">
                {showImage ? (
                  <motion.div
                    key="profile-image"
                    initial={{ x: 56, opacity: 0, rotateY: -14, scale: 0.94, filter: "blur(6px)" }}
                    animate={{ x: 0, opacity: 1, rotateY: 0, scale: 1, filter: "blur(0px)" }}
                    exit={{ x: -56, opacity: 0, rotateY: 14, scale: 0.94, filter: "blur(6px)" }}
                    transition={{ duration: 0.52, ease }}
                    className={`portrait-frame group ${styles.frame}`}
                  >
                    <div className={styles.photo}>
                      <div className="absolute inset-0 origin-top motion-safe:group-hover:scale-[1.04] transition-transform duration-700">
                        <Image src={headroom} alt="" className={styles.crown} sizes={portraitSizes} preload />
                        <Image src={myImage} alt="MD Shohanur Rahman" className={styles.original} sizes={portraitSizes} preload />
                      </div>
                      {/* Subtle pointer glare */}
                      <div className={styles.glare} aria-hidden="true" />
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="terminal"
                    initial={{ x: 56, opacity: 0, rotateY: -14, scale: 0.94, filter: "blur(6px)" }}
                    animate={{ x: 0, opacity: 1, rotateY: 0, scale: 1, filter: "blur(0px)" }}
                    exit={{ x: -56, opacity: 0, rotateY: 14, scale: 0.94, filter: "blur(6px)" }}
                    transition={{ duration: 0.52, ease }}
                    className={styles.terminal}
                  >
                    {/* Glowing Terminal Aura */}
                    <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 via-cyan-500 to-emerald-500 rounded-[30px] blur-md opacity-45 animate-pulse pointer-events-none" />

                    <div className="relative w-full h-full border border-cyan-500/35 rounded-[28px] overflow-hidden shadow-[0_24px_60px_-18px_rgba(6,182,212,0.32)] bg-[#060d20]/95 backdrop-blur-xl flex flex-col">
                      {/* Terminal Header */}
                      <div className="px-4 py-3 border-b border-slate-800/90 bg-slate-900/80 flex items-center justify-between">
                        <div className="flex items-center gap-1.5">
                          <div className="w-2.5 h-2.5 rounded-full bg-rose-500/85" />
                          <div className="w-2.5 h-2.5 rounded-full bg-amber-400/85" />
                          <div className="w-2.5 h-2.5 rounded-full bg-emerald-400/85" />
                        </div>
                        <div className="text-xs font-mono text-slate-400 flex items-center gap-1.5">
                          <FiTerminal className="text-cyan-400" /> developer.ts
                        </div>
                        <div className="w-10" />
                      </div>

                      {/* Staggered Terminal Code Lines */}
                      <div className="p-[5.5cqw] pb-[14cqw] text-[clamp(10px,3.6cqw,14.5px)] font-mono leading-relaxed text-slate-300 overflow-y-auto flex-1 flex flex-col justify-center">
                        {codeLines.map((line) => (
                          <motion.div
                            key={line.key}
                            initial={reduced ? false : { opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.3, delay: line.delay, ease }}
                            className={line.indent ? "ml-4 my-1" : undefined}
                          >
                            {line.content}
                          </motion.div>
                        ))}
                        <motion.div
                          initial={reduced ? false : { opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.3, delay: 0.56, ease }}
                          className="mt-3 flex items-center gap-1"
                        >
                          <span>
                            <span className="text-cyan-300">developer</span>
                            <span className="text-white">.</span>
                            <span className="text-sky-400">buildAwesomeApps</span>
                            <span className="text-amber-300">()</span>
                            <span className="text-white">;</span>
                          </span>
                          <motion.span
                            aria-hidden="true"
                            animate={{ opacity: [0, 1, 0] }}
                            transition={{ repeat: Infinity, duration: 0.95, ease: "linear" }}
                            className="inline-block w-2 h-4 bg-cyan-400 align-middle"
                          />
                        </motion.div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>

            {/* Floating Stat Badges (visible on both portrait & terminal) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.72, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.5, type: "spring", stiffness: 260, damping: 18 }}
              className={styles.badgeAnchorTop}
            >
              <motion.div
                animate={reduced ? undefined : { y: [0, -8, 0] }}
                transition={{ repeat: Infinity, duration: 4.8, ease: "easeInOut", delay: 0.4 }}
                className={`glass-float ${styles.stat} ${styles.projects}`}
              >
                <span className={styles.statIcon}>
                  <FiLayers aria-hidden="true" />
                </span>
                <div>
                  <strong>15+</strong>
                  <span>Full-Stack Projects</span>
                </div>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.72, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.62, type: "spring", stiffness: 260, damping: 18 }}
              className={styles.badgeAnchorBottom}
            >
              <motion.div
                animate={reduced ? undefined : { y: [0, 8, 0] }}
                transition={{ repeat: Infinity, duration: 4.2, ease: "easeInOut" }}
                className={`glass-float ${styles.stat} ${styles.rating}`}
              >
                <span className={styles.statIcon}>
                  <FiAward aria-hidden="true" />
                </span>
                <div>
                  <strong>2★</strong>
                  <span>CodeChef Rating</span>
                </div>
              </motion.div>
            </motion.div>

            {/* Portrait / Code Toggle Button */}
            <motion.button
              type="button"
              whileHover={{ scale: 1.12, rotate: showImage ? 8 : -8 }}
              whileTap={{ scale: 0.92 }}
              transition={{ type: "spring", stiffness: 360, damping: 18 }}
              className={`glass-control ${styles.swap}`}
              aria-label={showImage ? "Show developer code" : "Show profile photo"}
              title={showImage ? "Show developer code" : "Show profile photo"}
              onClick={() => {
                setManual(true);
                setShowImage((value) => !value);
              }}
            >
              {showImage ? <FiCode /> : <FiImage />}
            </motion.button>
          </div>
        </motion.div>
      </div>

      {/* Subtle Scroll Indicator */}
      <motion.a
        href="#about"
        aria-label="Scroll to About section"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9, duration: 0.5 }}
        className={styles.scrollCue}
      >
        <span className={styles.scrollMouse}>
          <motion.span
            className={styles.scrollDot}
            animate={reduced ? undefined : { y: [0, 10, 0], opacity: [1, 0.3, 1] }}
            transition={{ repeat: Infinity, duration: 1.7, ease: "easeInOut" }}
          />
        </span>
        <FiArrowDown size={13} aria-hidden="true" />
      </motion.a>
    </section>
  );
}
