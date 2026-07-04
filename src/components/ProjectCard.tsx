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
      className="button-hover group flex h-full w-full max-w-[360px] flex-col rounded-3xl border border-slate-900/10 bg-white/75 p-4 text-left hover:border-cyan-500/40 hover:bg-cyan-500/[0.08] xl:max-w-none xl:p-5 dark:border-white/10 dark:bg-white/[0.03] dark:hover:border-cyan-400/40 dark:hover:bg-cyan-400/[0.04]"
    >
      <div className="flex items-start justify-between gap-4">
        <span className="rounded-full border border-slate-900/10 bg-slate-900/[0.04] px-3 py-1 text-xs text-slate-700 dark:border-white/10 dark:bg-white/[0.05] dark:text-slate-300">
          Case {project.caseNo}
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

      <p className="mt-2 text-xs text-cyan-700 xl:text-sm dark:text-cyan-300">{project.type}</p>

      <p className="mt-3 text-sm leading-6 text-slate-700 xl:mt-4 xl:text-base xl:leading-7 dark:text-slate-300">
        {project.overview}
      </p>

      <div className="mt-4 border-t border-slate-900/10 pt-4 xl:mt-5 dark:border-white/10">
        <p className="text-sm font-medium text-cyan-700 dark:text-cyan-300">Tested with</p>
        <p className="mt-2 text-xs leading-5 text-slate-600 xl:text-sm xl:leading-6 dark:text-slate-400">
          {project.proof}
        </p>
      </div>

      <div className="mt-4 flex flex-wrap gap-2 xl:mt-5">
        {project.tools.map((tool) => (
          <span
            key={tool}
            className="rounded-full border border-slate-900/10 bg-slate-900/[0.04] px-2.5 py-1 text-xs text-slate-700 xl:px-3 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300"
          >
            {tool}
          </span>
        ))}
      </div>

      <p className="mt-5 text-sm font-semibold text-cyan-700 xl:mt-6 dark:text-cyan-300">
        View case study →
      </p>
    </button>
  );
}
