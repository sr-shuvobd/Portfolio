"use client";
import { motion } from "framer-motion";
import { SectionHeading } from "./Motion";
import { FiCode, FiDatabase, FiAward, FiCpu, FiCheckCircle, FiDownload } from "react-icons/fi";

const highlights = [
  {
    icon: FiCode,
    iconColor: "text-cyan-400",
    iconBg: "bg-cyan-500/10 border-cyan-500/25",
    title: "Frontend Architecture",
    desc: "React.js 19, Next.js 16 (App Router), Tailwind CSS, Framer Motion",
    gradient: "from-cyan-500/15 via-blue-500/5 to-transparent",
    border: "hover:border-cyan-400/45",
    glow: "hover:shadow-[0_18px_40px_-20px_rgba(6,182,212,0.35)]",
  },
  {
    icon: FiDatabase,
    iconColor: "text-purple-400",
    iconBg: "bg-purple-500/10 border-purple-500/25",
    title: "Backend & Cloud",
    desc: "Node.js, Express.js, MongoDB, RESTful APIs, JWT Auth",
    gradient: "from-purple-500/15 via-indigo-500/5 to-transparent",
    border: "hover:border-purple-400/45",
    glow: "hover:shadow-[0_18px_40px_-20px_rgba(139,92,246,0.35)]",
  },
  {
    icon: FiAward,
    iconColor: "text-amber-400",
    iconBg: "bg-amber-500/10 border-amber-500/25",
    title: "Competitive Programming",
    desc: "CodeChef 2★ Rating (1400+), Algorithmic Thinking & Problem Solving",
    gradient: "from-amber-500/15 via-yellow-500/5 to-transparent",
    border: "hover:border-amber-400/45",
    glow: "hover:shadow-[0_18px_40px_-20px_rgba(245,158,11,0.3)]",
  },
  {
    icon: FiCpu,
    iconColor: "text-emerald-400",
    iconBg: "bg-emerald-500/10 border-emerald-500/25",
    title: "Core Fundamentals",
    desc: "Data Structures & Algorithms, C, C++, OOP, System Design Basics",
    gradient: "from-emerald-500/15 via-teal-500/5 to-transparent",
    border: "hover:border-emerald-400/45",
    glow: "hover:shadow-[0_18px_40px_-20px_rgba(16,185,129,0.35)]",
  },
];

export default function About() {
  return (
    <section id="about" className="section-surface-b py-24 sm:py-28 relative overflow-hidden">
      <div className="portfolio-width relative z-10">
        <SectionHeading label="Discover My Background" title="About" accent="Me">
          I&apos;m a full-stack developer in Dhaka, Bangladesh, combining modern web engineering with competitive programming discipline.
        </SectionHeading>

        <div className="flex flex-col lg:flex-row gap-8 lg:gap-10 items-stretch">
          {/* Main Bio Card */}
          <motion.div
            initial={{ opacity: 0, x: -32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.65, type: "spring", bounce: 0.25 }}
            className="lg:w-1/2 flex flex-col"
          >
            <div className="glass-card p-7 sm:p-9 rounded-3xl relative overflow-hidden flex-1 flex flex-col justify-between hover:border-cyan-500/30 transition-colors">
              <div className="pointer-events-none absolute -top-24 -right-24 w-64 h-64 rounded-full bg-violet-600/15 blur-3xl" />
              <div className="pointer-events-none absolute -bottom-24 -left-24 w-64 h-64 rounded-full bg-cyan-500/15 blur-3xl" />

              <div className="relative z-10">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-semibold mb-6">
                  <FiCheckCircle className="text-cyan-400" /> Full-Stack Software Engineer
                </div>

                <h3 className="text-2xl sm:text-3xl font-extrabold mb-5 text-white leading-tight tracking-tight">
                  Crafting Digital Experiences with{" "}
                  <span className="text-gradient">Code &amp; Logic</span>
                </h3>

                <p className="text-slate-300 mb-4 leading-relaxed text-[15.5px]">
                  Hello! I&apos;m <strong className="text-white font-semibold">MD Shohanur Rahman</strong>, a passionate MERN Stack Developer dedicated to building high-performance, visually engaging, and production-ready web applications.
                </p>

                <p className="text-slate-300 mb-4 leading-relaxed text-[15.5px]">
                  My foundation was built on competitive programming in C/C++, achieving a{" "}
                  <strong className="text-amber-300 font-semibold">2★ rating on CodeChef</strong>. That analytical mindset helps me design reliable APIs, solve tricky edge cases, and optimize data flows.
                </p>

                <p className="text-slate-300 leading-relaxed text-[15.5px]">
                  Today, I work with{" "}
                  <strong className="text-cyan-300 font-semibold">React 19, Next.js 16, Node.js, Express</strong>, and{" "}
                  <strong className="text-emerald-300 font-semibold">MongoDB</strong> to ship responsive interfaces, smooth animations, and clean full-stack architecture.
                </p>
              </div>

              <div className="relative z-10 mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="text-[11px] text-slate-400 font-semibold uppercase tracking-wider">Primary Stack</p>
                  <p className="text-white font-semibold text-sm mt-0.5">MERN + Next.js App Router</p>
                </div>
                <div>
                  <p className="text-[11px] text-slate-400 font-semibold uppercase tracking-wider">Status</p>
                  <p className="text-emerald-400 font-semibold text-sm flex items-center gap-1.5 mt-0.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_8px_#34d399]" />
                    Available for Hire
                  </p>
                </div>
                <motion.a
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  href="/MD_Shohanur_Rahman_Resume.pdf"
                  download="MD_Shohanur_Rahman_Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2.5 rounded-full bg-gradient-to-r from-cyan-500/20 to-emerald-500/20 hover:from-cyan-500/30 hover:to-emerald-500/30 border border-cyan-500/40 text-cyan-300 font-semibold text-xs flex items-center gap-2 transition-all shadow-[0_0_15px_rgba(6,182,212,0.15)]"
                >
                  <FiDownload size={15} /> Download Resume
                </motion.a>
              </div>
            </div>
          </motion.div>

          {/* Highlights Grid */}
          <div className="lg:w-1/2 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {highlights.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.48, delay: (index % 2) * 0.08 }}
                  className={`glass-card p-6 sm:p-7 rounded-3xl relative overflow-hidden transition-[transform,border-color,box-shadow] duration-300 motion-safe:hover:-translate-y-1.5 ${item.border} ${item.glow} group flex flex-col justify-between`}
                >
                  <div className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${item.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-400`} />

                  <div className="relative z-10">
                    <motion.div
                      initial={{ scale: 0.7, rotate: -10 }}
                      whileInView={{ scale: 1, rotate: 0 }}
                      viewport={{ once: true }}
                      transition={{ type: "spring", stiffness: 280, damping: 16, delay: 0.12 + (index % 2) * 0.08 }}
                      className={`w-13 h-13 rounded-2xl border ${item.iconBg} flex items-center justify-center mb-5 motion-safe:group-hover:scale-108 motion-safe:group-hover:-rotate-3 transition-transform duration-300`}
                    >
                      <Icon className={item.iconColor} size={24} />
                    </motion.div>
                    <h4 className="text-lg font-bold text-white mb-2 group-hover:text-cyan-200 transition-colors">
                      {item.title}
                    </h4>
                    <p className="text-slate-400 text-sm leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
