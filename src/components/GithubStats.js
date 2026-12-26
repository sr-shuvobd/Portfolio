"use client";
/* eslint-disable @next/next/no-img-element */
import { motion } from "framer-motion";
import { useState } from "react";
import { FiArrowUpRight, FiGithub } from "react-icons/fi";
import { projects } from "@/data/projectsData";
import { SectionHeading } from "./Motion";

export default function GithubStats() {
  const username = "sr-shuvobd";
  const [graphFailed, setGraphFailed] = useState(false);

  return (
    <section className="section-surface-b py-20 relative overflow-hidden">
      <div className="portfolio-width relative z-10">
        <SectionHeading
          label="Open Source"
          title="GitHub"
          accent={graphFailed ? "Repositories" : "Activity"}
        />

        <div className="flex flex-col items-center gap-8 max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.12 }}
            className="w-full"
          >
            {graphFailed ? (
              <div className="grid md:grid-cols-3 gap-4">
                {projects.map((project) => (
                  <a
                    key={project.id}
                    href={project.githubClient}
                    target="_blank"
                    rel="noreferrer"
                    className="glass-card group flex items-center gap-4 p-5 rounded-3xl hover:border-cyan-400/45 transition-colors"
                  >
                    <FiGithub className="text-cyan-300 text-2xl shrink-0" />
                    <span className="font-semibold text-base text-white">
                      <span className="text-xs text-slate-400 block font-normal">@{username}</span>
                      {project.title}
                    </span>
                    <FiArrowUpRight className="ml-auto text-slate-400 text-xl group-hover:text-cyan-300 transition-colors" />
                  </a>
                ))}
              </div>
            ) : (
              <div className="glass-card p-4 sm:p-6 rounded-3xl overflow-x-auto hover:border-cyan-400/35 hover:shadow-[0_18px_45px_-22px_rgba(6,182,212,0.28)] transition-all">
                <img
                  loading="lazy"
                  onError={() => setGraphFailed(true)}
                  src={`https://github-readme-activity-graph.vercel.app/graph?username=${username}&bg_color=070d1d&color=22d3ee&line=8b5cf6&point=34d399&area=true&hide_border=true`}
                  alt="GitHub Contribution Graph"
                  className="w-full object-contain min-w-[600px] rounded-2xl"
                />
              </div>
            )}
          </motion.div>

          <motion.a
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.25 }}
            href={`https://github.com/${username}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 px-8 py-3 rounded-full bg-gray-800 text-white font-semibold flex items-center gap-2 hover:bg-gray-700 transition-colors border border-gray-600 shadow-[0_4px_14px_0_rgba(0,0,0,0.39)]"
          >
            <FiGithub size={20} /> Visit My Profile
          </motion.a>
        </div>
      </div>
    </section>
  );
}
