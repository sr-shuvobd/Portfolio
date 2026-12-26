"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { SectionHeading, useCardTilt } from "./Motion";
import { FiExternalLink, FiGithub, FiArrowRight, FiLock } from "react-icons/fi";
import Image from "next/image";
import Link from "next/link";
import { projects } from "@/data/projectsData";

function ProjectCard({ project, index }) {
  const tilt = useCardTilt(3);
  const [expanded, setExpanded] = useState(false);
  const tags = expanded ? project.tags : project.tags.slice(0, 5);

  return (
    <motion.div
      {...tilt}
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="relative glass-card rounded-3xl overflow-hidden group motion-safe:hover:-translate-y-1.5 transition-[transform,border-color,box-shadow] duration-300 hover:border-cyan-400/45 hover:shadow-[0_22px_50px_-20px_rgba(6,182,212,0.28)] flex flex-col h-full"
    >
      <div
        className="pointer-events-none absolute -inset-px opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity duration-300 z-10"
        style={{ background: "radial-gradient(280px circle at var(--pointer-x, 50%) var(--pointer-y, 80%), rgba(6,182,212,0.14), transparent 72%)" }}
      />

      {/* Browser-Chrome Preview */}
      <Link
        href={`/projects/${project.id}`}
        aria-label={`Read the ${project.title} case study`}
        className="relative z-20 block m-3.5 mb-1 rounded-2xl border border-white/10 bg-[#0b1224] overflow-hidden focus-visible:outline-offset-[-3px]"
      >
        <div aria-hidden="true" className="relative flex h-8 items-center justify-center gap-1.5 border-b border-white/[0.06] bg-slate-900/80 text-[11px] text-slate-400 font-mono">
          <div className="absolute left-3 flex gap-1.5">
            <span className="size-2 rounded-full bg-rose-400/85" />
            <span className="size-2 rounded-full bg-amber-300/85" />
            <span className="size-2 rounded-full bg-emerald-400/85" />
          </div>
          <FiLock size={10} className="text-emerald-400/80" />
          <span>{new URL(project.liveUrl).hostname}</span>
        </div>
        <div className="relative aspect-[16/9] overflow-hidden bg-slate-900">
          <Image
            src={project.image}
            alt={`${project.title} homepage`}
            fill
            className="object-cover object-top motion-safe:group-hover:scale-[1.04] transition-transform duration-700"
            sizes="(max-width: 767px) 95vw, (max-width: 1023px) 45vw, (max-width: 1440px) 30vw, 385px"
          />
        </div>
      </Link>

      {/* Project Content */}
      <div className="px-5 pb-5 pt-4 sm:px-6 sm:pb-6 relative z-20 flex flex-col flex-grow justify-between">
        <div>
          <h3 className="text-2xl font-bold tracking-tight text-white mb-2 group-hover:text-cyan-300 transition-colors duration-300">
            {project.title}
          </h3>
          <p className="text-slate-400 text-[14.5px] leading-relaxed mb-5">
            {project.shortDescription}
          </p>

          {/* Tech Stack Badges */}
          <div className="flex flex-wrap gap-1.5 mb-6">
            {tags.map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-1 bg-cyan-950/50 text-cyan-300 text-xs font-medium rounded-lg border border-cyan-500/20 hover:border-cyan-400/50 transition-colors"
              >
                {tag}
              </span>
            ))}
            {project.tags.length > 5 && (
              <button
                type="button"
                aria-expanded={expanded}
                onClick={() => setExpanded(!expanded)}
                className="px-2.5 py-1 bg-slate-800/70 text-slate-300 text-xs font-medium rounded-lg border border-slate-700/80 hover:text-white hover:border-violet-400/60 cursor-pointer transition-colors"
              >
                {expanded ? "Show less" : `+${project.tags.length - 5} more`}
              </button>
            )}
          </div>
        </div>

        {/* Actions */}
        <div className="pt-4 border-t border-slate-800/80 flex gap-2.5 items-center">
          <Link
            href={`/projects/${project.id}`}
            className="flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-gradient-to-r from-purple-600 via-indigo-600 to-cyan-600 text-white font-semibold text-sm hover:shadow-[0_0_20px_rgba(139,92,246,0.4)] hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
          >
            View Details
            <FiArrowRight className="text-lg group-hover:translate-x-1 transition-transform" />
          </Link>

          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            title="Live Website Demo"
            aria-label={`Live Demo for ${project.title}`}
            className="p-3 rounded-xl glass-card text-slate-300 hover:text-cyan-400 hover:border-cyan-500/40 hover:bg-cyan-950/30 transition-all flex items-center justify-center shrink-0"
          >
            <FiExternalLink className="text-lg" />
          </a>
          <a
            href={project.githubClient}
            target="_blank"
            rel="noopener noreferrer"
            title="GitHub Client Repository"
            aria-label={`GitHub Repo for ${project.title}`}
            className="p-3 rounded-xl glass-card text-slate-300 hover:text-purple-400 hover:border-purple-500/40 hover:bg-purple-950/30 transition-all flex items-center justify-center shrink-0"
          >
            <FiGithub className="text-lg" />
          </a>
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="section-surface-b py-24 sm:py-28 relative overflow-hidden">
      <div className="portfolio-width relative z-10">
        <SectionHeading label="Featured Work" title="Selected" accent="Projects">
          Production web applications built with Next.js, React, Node.js, and MongoDB—click any project to explore the case study.
        </SectionHeading>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, delay: 0.25 }}
          className="mt-14 text-center"
        >
          <a
            href="https://github.com/sr-shuvobd"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-slate-700 bg-slate-900/60 text-slate-300 hover:text-white hover:border-cyan-500 hover:shadow-[0_0_25px_rgba(6,182,212,0.3)] transition-all duration-300 font-medium text-sm backdrop-blur-md"
          >
            <FiGithub className="text-lg text-cyan-400" />
            Explore More Repositories on GitHub
          </a>
        </motion.div>
      </div>
    </section>
  );
}
