import type { MouseEvent } from "react";

export default function About() {
  const handleProjectsClick = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();

    const target = document.querySelector("#projects");

    if (!target) {
      return;
    }

    target.scrollIntoView({ behavior: "smooth", block: "start" });
    window.history.replaceState(null, "", "#projects");
  };

  return (
    <section
      id="about"
      className="mx-auto grid max-w-6xl scroll-mt-24 grid-cols-1 gap-8 px-6 py-24 md:grid-cols-[0.9fr_1.1fr] md:items-start md:gap-x-12"
    >
      <div className="order-1 md:col-start-2 md:row-start-1">
        <p className="text-sm uppercase tracking-[0.3em] text-cyan-700 dark:text-cyan-300">
          About Me
        </p>

        <h2 className="mt-4 text-4xl font-bold md:text-5xl">
          I build practical AI automation systems for messy workflows.
        </h2>
      </div>

      <div className="order-2 flex justify-center py-2 md:col-start-1 md:row-span-2 md:row-start-1 md:items-center md:justify-start md:py-0 md:self-center">
        <div className="relative h-[280px] w-full max-w-xs overflow-hidden rounded-3xl border border-slate-900/10 bg-white/70 sm:h-[340px] sm:max-w-sm md:h-[420px] dark:border-white/10 dark:bg-white/[0.04]">
          <img
            src="/profile-avatar.png"
            alt="Lee Automates profile avatar"
            className="h-full w-full rounded-3xl object-cover"
          />
        </div>
      </div>

      <div className="order-3 md:col-start-2 md:row-start-2">
        <div className="space-y-5 text-lg leading-8 text-slate-700 dark:text-slate-300">
          <p>
            I'm Lee, an AI automation builder based in the Philippines and
            working remotely, focused on turning business processes into
            organized systems.
          </p>

          <p>
            My work focuses on processes like email intake, lead qualification,
            appointment preparation, invoice review, and other admin workflows
            that need clearer routing, tracking, or follow-up.
          </p>

          <p>
            I focus on understanding workflow problems, designing automation
            logic, testing edge cases, and documenting systems clearly.
          </p>
        </div>

        <a
          href="#projects"
          onClick={handleProjectsClick}
          className="button-hover mt-8 inline-flex rounded-full bg-cyan-300 px-6 py-3 font-semibold text-slate-950 hover:bg-cyan-200"
        >
          View My Work
        </a>
      </div>
    </section>
  );
}
