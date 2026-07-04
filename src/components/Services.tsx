import { services } from "../data/services";
import type { Service } from "../types/portfolio";

function ServiceIcon({ type }: { type: Service["icon"] }) {
  const iconClassName = "h-7 w-7";
  const iconProps = {
    className: iconClassName,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };

  if (type === "intake") {
    return (
      <svg {...iconProps}>
        <path d="M4.5 7h15v10h-15z" />
        <path d="m5 8 7 5 7-5" />
        <path d="m5 16 4.5-4" />
        <path d="m19 16-4.5-4" />
      </svg>
    );
  }

  if (type === "ai") {
    return (
      <svg {...iconProps}>
        <path d="M6 4.5h8l4 4v11H6z" />
        <path d="M14 4.5v4h4" />
        <path d="M9 13h5" />
        <path d="M9 16h3" />
        <path d="M18.5 3.5v3" />
        <path d="M17 5h3" />
      </svg>
    );
  }

  if (type === "crm") {
    return (
      <svg {...iconProps}>
        <path d="M5 5.5h14v13H5z" />
        <path d="M8 9h2.8" />
        <path d="M8 12h8" />
        <path d="M8 15h5" />
        <path d="M15.5 8.5h1.5v1.5h-1.5z" />
        <path d="M15.5 14.5h1.5v1.5h-1.5z" />
      </svg>
    );
  }

  return (
    <svg {...iconProps}>
      <circle cx="6" cy="7" r="2" />
      <circle cx="18" cy="7" r="2" />
      <circle cx="12" cy="17" r="2" />
      <path d="M8 7h8" />
      <path d="M6 9v2.5c0 1.4.8 2.5 2.2 3.1L12 16" />
      <path d="M18 9v2.5c0 1.4-.8 2.5-2.2 3.1L12 16" />
    </svg>
  );
}

export default function Services() {
  return (
    <section
      id="services"
      className="mx-auto max-w-6xl scroll-mt-24 px-6 py-24"
    >
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-sm uppercase tracking-[0.3em] text-cyan-700 dark:text-cyan-300">
          What I Build
        </p>

        <h2 className="mt-4 text-4xl font-bold md:text-5xl">
          Practical automation systems for messy business workflows.
        </h2>

        <p className="mt-6 text-lg leading-8 text-slate-700 dark:text-slate-300">
          I build systems that help organize requests, prepare follow-ups, route
          tasks, and keep business workflows easier to manage.
        </p>
      </div>

      <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
        {services.map((service) => (
          <article
            key={service.title}
            className="rounded-[2rem] border border-slate-900/10 bg-white/70 p-8 transition hover:border-cyan-500/40 hover:bg-cyan-500/[0.08] dark:border-white/10 dark:bg-white/[0.03] dark:hover:border-cyan-400/40 dark:hover:bg-cyan-400/[0.04]"
          >
            <div className="flex flex-col gap-6 sm:flex-row">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-cyan-500/30 bg-cyan-500/10 text-2xl font-bold text-cyan-700 dark:border-cyan-400/30 dark:bg-cyan-400/10 dark:text-cyan-300">
                <ServiceIcon type={service.icon} />
              </div>

              <div>
                <h3 className="text-xl font-bold">{service.title}</h3>
                <p className="mt-4 leading-7 text-slate-700 dark:text-slate-300">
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
