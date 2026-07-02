import type { Project } from "../types/portfolio";
import WorkflowPreview from "./WorkflowPreview";

type ProjectModalProps = {
  project: Project;
  onClose: () => void;
  onOpenImage: (index: number) => void;
};

export default function ProjectModal({
  project,
  onClose,
  onOpenImage,
}: ProjectModalProps) {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center px-4 py-6 xl:py-8">
      <button
        type="button"
        aria-label="Close case study"
        onClick={onClose}
        className="absolute inset-0 bg-slate-950/80 backdrop-blur-md"
      />

      <article className="relative z-10 max-h-[90vh] w-full max-w-6xl overflow-y-auto rounded-3xl border border-cyan-400/20 bg-slate-950 shadow-2xl lg:w-[88vw] xl:w-full 2xl:max-w-[1500px]">
        <button
          type="button"
          aria-label="Close case study"
          onClick={onClose}
          className="absolute right-4 top-4 z-20 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/10 bg-slate-950/80 text-xl text-slate-300 hover:bg-white/10 hover:text-white xl:right-5 xl:top-5 xl:h-10 xl:w-10 xl:text-2xl"
        >
          ×
        </button>

        <div className="grid gap-0 lg:grid-cols-[35%_65%]">
          <aside className="border-b border-white/10 p-5 md:p-5 lg:border-b-0 lg:border-r lg:border-white/10 xl:p-8">
            <p className="text-xs uppercase tracking-[0.3em] text-cyan-300 xl:text-sm">
              Case // {project.caseNo}
            </p>

            <h3 className="mt-3 max-w-md text-xl font-bold leading-tight lg:text-2xl xl:mt-5 xl:text-4xl">
              {project.title}
            </h3>

            <p className="mt-2 text-sm leading-6 text-slate-400 xl:mt-3 xl:text-base">
              {project.type}
            </p>

            <div className="mt-3 flex flex-wrap gap-2 xl:mt-6">
              <span className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-xs text-cyan-300">
                {project.status}
              </span>
              {project.tools.slice(0, 3).map((tool) => (
                <span
                  key={tool}
                  className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-xs text-slate-300 xl:px-3"
                >
                  {tool}
                </span>
              ))}
            </div>

            <div className="mt-5 xl:mt-8">
              <WorkflowPreview
                title={project.title}
                images={project.workflowImages}
                modal
                onImageClick={(_image, index) => onOpenImage(index)}
              />
            </div>

            <div className="mt-4 space-y-2 xl:mt-6 xl:space-y-3">
              {project.workflow.map((step, index) => (
                <div
                  key={step}
                  className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.03] p-2 xl:gap-3 xl:p-3"
                >
                  <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-cyan-300 text-xs font-bold text-slate-950 xl:h-8 xl:w-8 xl:text-sm">
                    {index + 1}
                  </div>
                  <p className="text-xs text-slate-300 xl:text-sm">{step}</p>
                </div>
              ))}
            </div>
          </aside>

          <section className="p-5 md:p-5 lg:p-6 xl:p-12">
            <div className="max-w-5xl">
              <div>
                <p className="text-xs uppercase tracking-[0.25em] text-cyan-300 xl:text-sm">
                  The Problem
                </p>
                <p className="mt-3 text-sm leading-6 text-slate-300 xl:mt-4 xl:text-lg xl:leading-8">
                  {project.problem}
                </p>
              </div>

              <div className="mt-6 xl:mt-10">
                <p className="text-xs uppercase tracking-[0.25em] text-cyan-300 xl:text-sm">
                  What I Built
                </p>
                <p className="mt-3 text-sm leading-6 text-slate-300 xl:mt-4 xl:text-lg xl:leading-8">
                  {project.built}
                </p>
              </div>

              <div className="mt-6 border-l border-cyan-300 bg-white/[0.03] p-4 xl:mt-10 xl:p-6">
                <p className="text-xs uppercase tracking-[0.25em] text-cyan-300 xl:text-sm">
                  Result / Proof
                </p>
                <p className="mt-3 text-sm leading-6 text-slate-300 xl:mt-4 xl:text-lg xl:leading-8">
                  {project.result}
                </p>
              </div>

              <div className="mt-7 flex flex-wrap gap-3 xl:mt-10 xl:gap-4">
                <a
                  href={project.pdf}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full bg-cyan-300 px-4 py-2.5 text-sm font-semibold text-slate-950 hover:bg-cyan-200 xl:px-6 xl:py-3 xl:text-base"
                >
                  View Visual PDF
                </a>

                <a
                  href="#contact"
                  onClick={onClose}
                  className="rounded-full border border-white/15 px-4 py-2.5 text-sm font-semibold text-white hover:bg-white/10 xl:px-6 xl:py-3 xl:text-base"
                >
                  Ask About This System
                </a>
              </div>
            </div>
          </section>
        </div>
      </article>
    </div>
  );
}
