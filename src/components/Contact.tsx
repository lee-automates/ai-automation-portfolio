import { site } from "../data/site";

export default function Contact() {
  return (
    <section id="contact" className="scroll-mt-24 px-6 py-24 md:py-28">
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">
          Contact
        </p>

        <h2 className="mt-4 text-4xl font-bold md:text-5xl">
          Have a workflow you want to organize?
        </h2>

        <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-300">
          I’m open to automation projects where the goal is to reduce repetitive
          admin work, prepare review-ready outputs, and keep important decisions
          under human control.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <a
            href={site.gmailComposeUrl}
            target="_blank"
            rel="noreferrer"
            className="rounded-full bg-cyan-300 px-6 py-3 font-semibold text-slate-950 hover:bg-cyan-200"
          >
            Email Me
          </a>

          <a
            href={site.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-white/15 px-6 py-3 font-semibold text-white hover:bg-white/10"
          >
            View GitHub
          </a>
        </div>
      </div>
    </section>
  );
}
