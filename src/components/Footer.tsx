import { site } from "../data/site";
import { DownloadIcon, EmailIcon, GitHubIcon } from "./icons";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 px-6 py-12">
      <div className="mx-auto max-w-5xl">
        <div className="grid gap-10 md:grid-cols-[1.2fr_0.8fr]">
          <div>
            <h3 className="font-semibold text-white">Connect</h3>
            <div className="mt-4 flex max-w-sm flex-col gap-3">
              <a
                href={site.gmailComposeUrl}
                target="_blank"
                rel="noreferrer"
                className="group flex w-fit items-center gap-3 text-sm text-slate-300 hover:text-cyan-300"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-cyan-300 transition group-hover:border-cyan-400/40 group-hover:bg-cyan-400/[0.08]">
                  <EmailIcon />
                </span>
                <span className="break-all">{site.email}</span>
              </a>

              <a
                href={site.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn profile"
                className="group flex w-fit items-center gap-3 text-sm text-slate-300 hover:text-cyan-300"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-sm font-bold text-cyan-300 transition group-hover:border-cyan-400/40 group-hover:bg-cyan-400/[0.08]">
                  in
                </span>
                <span>LinkedIn</span>
              </a>

              <a
                href={site.githubUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub profile"
                className="group flex w-fit items-center gap-3 text-sm text-slate-300 hover:text-cyan-300"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-cyan-300 transition group-hover:border-cyan-400/40 group-hover:bg-cyan-400/[0.08]">
                  <GitHubIcon className="h-4 w-4" />
                </span>
                <span>GitHub</span>
              </a>

              <a
                href={site.cvPath}
                download={site.cvDownloadName}
                className="group flex w-fit items-center gap-3 text-sm text-slate-300 hover:text-cyan-300"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-cyan-300 transition group-hover:border-cyan-400/40 group-hover:bg-cyan-400/[0.08]">
                  <DownloadIcon />
                </span>
                <span>Download CV</span>
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-white">Navigation</h3>
            <div className="mt-4 space-y-3 text-sm text-slate-400">
              <a href="#about" className="block hover:text-cyan-300">
                About
              </a>
              <a href="#services" className="block hover:text-cyan-300">
                Services
              </a>
              <a href="#projects" className="block hover:text-cyan-300">
                Projects
              </a>
              <a href="#tools" className="block hover:text-cyan-300">
                Tools
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-4 border-t border-white/10 pt-6 text-xs text-slate-500 md:flex-row md:items-center">
          <p>© 2026 Lee Automates. All rights reserved.</p>

          <p>Built with React, TypeScript, Tailwind CSS, and Vite.</p>
        </div>
      </div>
    </footer>
  );
}
