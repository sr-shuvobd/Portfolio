"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { SectionHeading } from "./Motion";
import { FiBookOpen, FiCode, FiCpu, FiLayout, FiServer, FiStar, FiArrowDownCircle } from "react-icons/fi";

const journeySteps = [
  {
    title: "Started Programming with C/C++",
    description: "Learned core programming concepts, data structures, and algorithms. Built a strong foundation in problem-solving logic.",
    icon: FiCpu,
    color: "from-blue-600 to-cyan-500",
    shadow: "hover:shadow-[0_18px_40px_-20px_rgba(59,130,246,0.35)]",
    date: "The Beginning",
  },
  {
    title: "Competitive Programming",
    description: "Practiced problem-solving extensively and achieved a 2★ rating on CodeChef. Competed in various online coding contests.",
    icon: FiStar,
    color: "from-amber-500 to-yellow-400",
    shadow: "hover:shadow-[0_18px_40px_-20px_rgba(245,158,11,0.32)]",
    date: "Logic Mastery",
  },
  {
    title: "Learned Frontend Development",
    description: "Mastered HTML, CSS, JavaScript, and modern UI design principles. Started crafting responsive and interactive user interfaces.",
    icon: FiLayout,
    color: "from-pink-500 to-rose-500",
    shadow: "hover:shadow-[0_18px_40px_-20px_rgba(236,72,153,0.32)]",
    date: "UI/UX Era",
  },
  {
    title: "Built React & Next.js Projects",
    description: "Transitioned to component-based architecture and server-side rendering, building dynamic web applications with modern state management.",
    icon: FiCode,
    color: "from-cyan-400 to-blue-500",
    shadow: "hover:shadow-[0_18px_40px_-20px_rgba(6,182,212,0.35)]",
    date: "Frontend Scaling",
  },
  {
    title: "Mastered MERN Stack",
    description: "Learned Node.js, Express, and MongoDB for full-stack application development. Integrated RESTful APIs, authentication, and secure databases.",
    icon: FiServer,
    color: "from-emerald-400 to-teal-500",
    shadow: "hover:shadow-[0_18px_40px_-20px_rgba(16,185,129,0.35)]",
    date: "Full-Stack Era",
  },
  {
    title: "Building Real-World Applications",
    description: "Currently developing scalable, production-ready web apps for clients and personal growth, focusing on performance and clean architecture.",
    icon: FiBookOpen,
    color: "from-purple-500 to-indigo-500",
    shadow: "hover:shadow-[0_18px_40px_-20px_rgba(139,92,246,0.35)]",
    date: "Present",
  },
];

export default function Journey() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"],
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section id="journey" className="section-surface-a py-24 sm:py-28 relative overflow-clip">
      <div className="container mx-auto px-5 sm:px-8 max-w-6xl relative z-10">
        <SectionHeading label="Career Timeline" title="My" accent="Journey">
          From solving algorithmic problems in C++ to architecting full-stack web applications.
        </SectionHeading>

        {/* Timeline Container */}
        <div className="relative" ref={containerRef}>
          {/* Static Background Line (desktop) */}
          <div className="absolute left-1/2 top-0 bottom-0 w-1 bg-slate-800/70 -translate-x-1/2 rounded-full hidden sm:block" />

          {/* Animated Foreground Line (desktop) */}
          <motion.div
            style={{ height: lineHeight }}
            className="timeline-progress absolute left-1/2 top-0 w-1 bg-gradient-to-b from-violet-500 via-cyan-400 to-emerald-400 -translate-x-1/2 rounded-full hidden sm:block shadow-[0_0_16px_rgba(6,182,212,0.5)] origin-top"
          />

          <div className="space-y-6 sm:space-y-16 lg:space-y-20">
            {journeySteps.map((step, index) => {
              const isEven = index % 2 === 0;
              const Icon = step.icon;
              return (
                <div
                  key={step.title}
                  className={`relative flex items-center justify-between flex-col sm:flex-row ${
                    isEven ? "sm:flex-row-reverse" : "sm:flex-row"
                  }`}
                >
                  {/* Desktop Center Node */}
                  <div className="hidden sm:flex absolute left-1/2 -translate-x-1/2 w-14 h-14 lg:w-16 lg:h-16 rounded-full border border-slate-700/80 bg-[#070f23] items-center justify-center z-20 shadow-xl overflow-clip group">
                    <div className={`timeline-node absolute inset-0 bg-gradient-to-br ${step.color} opacity-25 group-hover:opacity-100 transition-opacity duration-400`} />
                    <motion.div
                      initial={{ scale: 0.85 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ type: "spring", bounce: 0.45 }}
                      className="relative z-10 text-white"
                    >
                      <Icon size={22} />
                    </motion.div>
                  </div>

                  {/* Spacer */}
                  <div className="hidden sm:block w-5/12" />

                  {/* Timeline Card */}
                  <motion.div
                    initial={{ opacity: 0, x: isEven ? 24 : -24, y: 18 }}
                    whileInView={{ opacity: 1, x: 0, y: 0 }}
                    viewport={{ once: true, margin: "-80px" }}
                    transition={{ duration: 0.55, type: "spring", bounce: 0.3 }}
                    className={`w-full sm:w-5/12 relative group ${
                      isEven ? "sm:text-left" : "sm:text-right"
                    }`}
                  >
                    {/* Connector line (desktop) */}
                    <div
                      className={`hidden sm:block absolute top-1/2 -translate-y-1/2 w-[calc(20%-2rem)] h-[2px] bg-gradient-to-r ${step.color} opacity-65 ${
                        isEven ? "left-full" : "right-full"
                      }`}
                    />

                    <div className={`glass-card p-6 sm:p-7 rounded-3xl relative overflow-hidden transition-[transform,border-color,box-shadow] duration-300 motion-safe:hover:-translate-y-1.5 hover:border-cyan-400/35 ${step.shadow}`}>
                      <div className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${step.color} opacity-0 group-hover:opacity-[0.07] transition-opacity duration-400`} />

                      <div className={`relative z-10 flex items-center gap-3 mb-4 ${isEven ? "sm:justify-start" : "sm:justify-end"}`}>
                        {/* Mobile Icon */}
                        <span className={`sm:hidden grid size-10 place-items-center rounded-xl bg-gradient-to-br ${step.color} text-white shadow-md shrink-0`}>
                          <Icon size={18} />
                        </span>
                        <span className={`inline-block px-3.5 py-1 rounded-full text-xs font-bold bg-gradient-to-r ${step.color} text-white shadow-md`}>
                          {step.date}
                        </span>
                      </div>

                      <h3 className="relative z-10 text-xl sm:text-2xl font-bold text-white mb-2.5 group-hover:text-cyan-300 transition-colors duration-300">
                        {step.title}
                      </h3>

                      <p className="relative z-10 text-slate-400 text-sm leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="mt-20 sm:mt-24 text-center flex flex-col items-center justify-center opacity-70"
        >
          <p className="text-xs text-slate-400 font-semibold mb-2.5 uppercase tracking-[0.2em]">
            The journey continues
          </p>
          <div className="journey-arrow">
            <FiArrowDownCircle className="text-2xl text-cyan-400/70" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
