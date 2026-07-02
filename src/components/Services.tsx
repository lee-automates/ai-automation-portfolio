import { services } from "../data/services";

export default function Services() {
  return (
    <section
      id="services"
      className="mx-auto max-w-6xl scroll-mt-24 px-6 py-24"
    >
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">
          What I Build
        </p>

        <h2 className="mt-4 text-4xl font-bold md:text-5xl">
          Practical automation systems for messy business workflows.
        </h2>

        <p className="mt-6 text-lg leading-8 text-slate-300">
          I build systems that help organize requests, prepare follow-ups, route
          tasks, and keep business workflows easier to manage.
        </p>
      </div>

      <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
        {services.map((service) => (
          <article
            key={service.title}
            className="rounded-[2rem] border border-white/10 bg-white/[0.03] p-8 transition hover:border-cyan-400/40 hover:bg-cyan-400/[0.04]"
          >
            <div className="flex flex-col gap-6 sm:flex-row">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-cyan-400/30 bg-cyan-400/10 text-2xl font-bold text-cyan-300">
                {service.icon}
              </div>

              <div>
                <h3 className="text-xl font-bold">{service.title}</h3>
                <p className="mt-4 leading-7 text-slate-300">
                  {service.description}
                </p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
