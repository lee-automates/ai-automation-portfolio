import { site } from "../data/site";
import { GitHubIcon } from "./icons";

export default function Hero() {
  return (
    <section
      id="home"
      className="mx-auto flex min-h-[calc(100vh-73px)] max-w-5xl flex-col items-center justify-center px-6 py-24 text-center"
    >
      <div className="mb-6 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-sm text-cyan-300">
        Available for automation projects
      </div>

      <h1 className="max-w-4xl text-4xl font-bold tracking-tight md:text-6xl">
        Hi, I’m Lee — I build{" "}
        <span className="text-cyan-300">AI automation systems</span> for
        business workflows.
      </h1>

      <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-300">
        I build practical automation systems that help organize requests,
        prepare follow-ups, manage appointments, and turn repetitive admin steps
        into clearer workflows.
      </p>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
        <a
          href="#contact"
          className="rounded-full bg-cyan-300 px-6 py-3 font-semibold text-slate-950 hover:bg-cyan-200"
        >
          Get in Touch
        </a>

        <a
          href={site.cvPath}
          download={site.cvDownloadName}
          className="rounded-full border border-white/15 px-6 py-3 font-semibold text-white hover:bg-white/10"
        >
          Download CV
        </a>

        <div className="flex items-center justify-center gap-4">
          <a
            href={site.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn profile"
            className="flex h-12 w-12 items-center justify-center rounded-full border border-white/15 text-sm font-bold text-white hover:bg-white/10"
          >
            in
          </a>

          <a
            href={site.githubUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub profile"
            className="flex h-12 w-12 items-center justify-center rounded-full border border-white/15 text-white hover:bg-white/10"
          >
            <GitHubIcon />
          </a>
        </div>
      </div>
    </section>
  );
}
