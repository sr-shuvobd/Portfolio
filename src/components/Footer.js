import { FiArrowUp, FiGithub, FiLinkedin, FiMail } from "react-icons/fi";

export default function Footer() {
  return (
    <footer className="relative z-10 mt-auto border-t border-white/[0.08] bg-[#020617] py-8">
      <div className="portfolio-width flex flex-col sm:flex-row items-center justify-between gap-5">
        <div className="text-center sm:text-left">
          <p className="text-sm font-semibold text-white">
            MD Shohanur Rahman<span className="text-cyan-400">.</span>
          </p>
          <p className="mt-1 text-xs text-slate-400">
            © {new Date().getFullYear()} All rights reserved.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <a
            href="https://github.com/sr-shuvobd"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="grid size-9 place-items-center rounded-full border border-slate-800 bg-slate-900/70 text-slate-400 hover:border-cyan-400/50 hover:text-cyan-300 transition-colors"
          >
            <FiGithub size={16} />
          </a>
          <a
            href="https://www.linkedin.com/in/shohanur-rahman-bd/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="grid size-9 place-items-center rounded-full border border-slate-800 bg-slate-900/70 text-slate-400 hover:border-cyan-400/50 hover:text-cyan-300 transition-colors"
          >
            <FiLinkedin size={16} />
          </a>
          <a
            href="mailto:shohanur.rs.bd@gmail.com"
            aria-label="Email"
            className="grid size-9 place-items-center rounded-full border border-slate-800 bg-slate-900/70 text-slate-400 hover:border-cyan-400/50 hover:text-cyan-300 transition-colors"
          >
            <FiMail size={16} />
          </a>

          <span className="mx-1 h-5 w-px bg-slate-800" aria-hidden="true" />

          <a
            href="#top"
            aria-label="Back to top"
            className="group flex items-center gap-2 text-xs font-medium text-slate-300 hover:text-cyan-300 transition-colors"
          >
            <span className="hidden sm:inline">Back to top</span>
            <span className="grid size-9 place-items-center rounded-full border border-slate-700/80 bg-slate-900/80 group-hover:border-cyan-400/55 transition-colors">
              <FiArrowUp className="size-4 transition-transform motion-safe:group-hover:-translate-y-0.5" />
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}
