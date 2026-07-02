import { tools } from "../data/tools";

export default function Tools() {
  return (
    <section id="tools" className="mx-auto max-w-7xl scroll-mt-24 px-6 py-24">
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">
          Tools & Platforms
        </p>

        <h2 className="mt-4 text-4xl font-bold md:text-5xl">
          Tools I Work With
        </h2>

        <p className="mt-6 text-lg leading-8 text-slate-300">
          A focused set of automation, CRM, communication, scheduling,
          document, validation, and visual tools I’ve used, tested, or worked
          with while building my automation portfolio systems.
        </p>
      </div>

      <div className="mt-10 flex flex-wrap justify-center gap-3">
        {tools.map((tool) => (
          <span
            key={tool}
            className="rounded-full border border-white/10 bg-white/[0.04] px-5 py-3 text-sm font-medium text-slate-300 transition hover:border-cyan-400/40 hover:bg-cyan-400/[0.06] hover:text-white"
          >
            {tool}
          </span>
        ))}
      </div>
    </section>
  );
}
