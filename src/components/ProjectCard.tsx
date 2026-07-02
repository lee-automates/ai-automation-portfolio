import type { Project } from "../types/portfolio";
import WorkflowPreview from "./WorkflowPreview";

type ProjectCardProps = {
  project: Project;
  onSelect: (project: Project) => void;
};

export default function ProjectCard({ project, onSelect }: ProjectCardProps) {
  return (
    <button
      type="button"
      onClick={() => onSelect(project)}
      className="group flex h-full w-full max-w-[360px] flex-col rounded-3xl border border-white/10 bg-white/[0.03] p-4 text-left transition hover:-translate-y-1 hover:border-cyan-400/40 hover:bg-cyan-400/[0.04] xl:max-w-none xl:p-5"
    >
      <div className="flex items-start justify-between gap-4">
        <span className="rounded-full border border-white/10 bg-white/[0.05] px-3 py-1 text-xs text-slate-300">
          Case {project.caseNo}
        </span>

        <span className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-xs text-cyan-300">
          {project.status}
        </span>
      </div>

      <div className="mt-4 xl:mt-5">
        <WorkflowPreview
          title={project.title}
          images={project.workflowImages}
          compact
        />
      </div>

      <h3 className="mt-4 text-lg font-bold xl:mt-5 xl:text-xl">
        {project.title}
      </h3>

      <p className="mt-2 text-xs text-cyan-300 xl:text-sm">{project.type}</p>

      <p className="mt-3 text-sm leading-6 text-slate-300 xl:mt-4 xl:text-base xl:leading-7">
        {project.overview}
      </p>

      <div className="mt-4 border-t border-white/10 pt-4 xl:mt-5">
        <p className="text-sm font-medium text-cyan-300">Proof highlight</p>
        <p className="mt-2 text-xs leading-5 text-slate-400 xl:text-sm xl:leading-6">
          {project.proof}
        </p>
      </div>

      <div className="mt-4 flex flex-wrap gap-2 xl:mt-5">
        {project.tools.slice(0, 4).map((tool) => (
          <span
            key={tool}
            className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-xs text-slate-300 xl:px-3"
          >
            {tool}
          </span>
        ))}
      </div>

      <p className="mt-5 text-sm font-semibold text-cyan-300 xl:mt-6">
        View case study →
      </p>
    </button>
  );
}
