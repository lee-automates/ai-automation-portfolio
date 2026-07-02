export default function About() {
  return (
    <section
      id="about"
      className="mx-auto grid max-w-6xl scroll-mt-24 grid-cols-1 gap-8 px-6 py-24 md:grid-cols-[0.9fr_1.1fr] md:gap-12"
    >
      <div className="order-1 md:col-start-2 md:row-start-1">
        <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">
          About Me
        </p>

        <h2 className="mt-4 text-4xl font-bold md:text-5xl">
          Building practical automation systems, not generic demos.
        </h2>

        <div className="mt-8 space-y-5 text-lg leading-8 text-slate-300">
          <p>
            I’m Lee, a BSIT graduate building a portfolio around practical AI
            automation systems for service businesses.
          </p>

          <p>
            My focus is on review-first workflows that reduce repetitive admin
            work while keeping important decisions under human review. I’ve
            built systems for email intake, lead qualification, appointment
            preparation, and invoice review.
          </p>

          <p>
            I’m not positioning myself as a fullstack developer. My work is
            focused on understanding business workflows, designing safe
            automation logic, testing edge cases, and documenting systems
            clearly.
          </p>
        </div>
      </div>

      <div className="order-2 flex justify-center md:col-start-1 md:row-span-3 md:row-start-1 md:items-center md:justify-start">
        <div className="relative h-[300px] w-full max-w-sm overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] sm:h-[360px] md:h-[420px]" />
      </div>

      <div className="order-3 grid grid-cols-1 gap-4 sm:grid-cols-2 md:col-start-2 md:row-start-2">
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
          <p className="text-sm uppercase tracking-widest text-cyan-300">
            Location
          </p>
          <p className="mt-2 font-semibold">Philippines / Remote</p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
          <p className="text-sm uppercase tracking-widest text-cyan-300">
            Focus
          </p>
          <p className="mt-2 font-semibold">AI Automation Systems</p>
        </div>
      </div>

      <div className="order-4 md:col-start-2 md:row-start-3">
        <a
          href="#projects"
          className="inline-flex rounded-full bg-cyan-300 px-6 py-3 font-semibold text-slate-950 hover:bg-cyan-200"
        >
          View My Work
        </a>
      </div>
    </section>
  );
}
