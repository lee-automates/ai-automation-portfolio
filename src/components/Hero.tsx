import type { MouseEvent } from "react";
import { site } from "../data/site";
import { GitHubIcon } from "./icons";

export default function Hero() {
  const handleContactClick = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();

    const target = document.querySelector("#contact");

    if (!target) {
      return;
    }

    target.scrollIntoView({ behavior: "smooth", block: "start" });
    window.history.replaceState(null, "", "#contact");
  };

  return (
    <section
      id="home"
      className="mx-auto flex min-h-[calc(100vh-73px)] max-w-5xl flex-col items-center justify-center px-6 py-24 text-center"
    >
      <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-cyan-500/35 bg-white/75 py-1.5 pl-2 pr-5 text-sm font-medium text-cyan-800 shadow-sm shadow-cyan-900/5 backdrop-blur md:text-base dark:border-cyan-400/35 dark:bg-slate-950/45 dark:text-cyan-200 dark:shadow-cyan-950/20">
        <span
          className="availability-orb relative flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-cyan-500/25 bg-cyan-500/10 dark:border-cyan-300/20 dark:bg-cyan-300/10"
          aria-hidden="true"
        >
          <span className="relative z-10 h-3 w-3 rounded-full bg-emerald-400 shadow-[0_0_14px_rgba(52,211,153,0.85)]" />
        </span>
        <span>Available for automation projects</span>
      </div>

      <h1 className="max-w-4xl text-4xl font-bold tracking-tight md:text-6xl">
        Hi, I’m Lee — I build{" "}
        <span className="text-cyan-700 dark:text-cyan-300">AI automation systems</span> for
        business workflows.
      </h1>

      <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-700 dark:text-slate-300">
        I build practical automation systems that help organize requests,
        prepare follow-ups, manage appointments, and turn repetitive admin steps
        into clearer workflows.
      </p>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
        <a
          href="#contact"
          onClick={handleContactClick}
          className="button-hover rounded-full bg-cyan-300 px-6 py-3 font-semibold text-slate-950 hover:bg-cyan-200"
        >
          Get in Touch
        </a>

        <a
          href={site.resumePath}
          download={site.resumeDownloadName}
          className="button-hover rounded-full border border-slate-900/15 px-6 py-3 font-semibold text-slate-900 hover:bg-slate-900/5 dark:border-white/15 dark:text-white dark:hover:bg-white/10"
        >
          Download Resume
        </a>

        <div className="flex items-center justify-center gap-4">
          <a
            href={site.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn profile"
            className="button-hover flex h-12 w-12 items-center justify-center rounded-full border border-slate-900/15 text-sm font-bold text-slate-900 hover:bg-slate-900/5 dark:border-white/15 dark:text-white dark:hover:bg-white/10"
          >
            in
          </a>

          <a
            href={site.githubUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub profile"
            className="button-hover flex h-12 w-12 items-center justify-center rounded-full border border-slate-900/15 text-slate-900 hover:bg-slate-900/5 dark:border-white/15 dark:text-white dark:hover:bg-white/10"
          >
            <GitHubIcon />
          </a>
        </div>
      </div>
    </section>
  );
}
