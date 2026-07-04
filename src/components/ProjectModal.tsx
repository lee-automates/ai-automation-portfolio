import {
  useEffect,
  useId,
  useRef,
  type CSSProperties,
  type PointerEvent,
} from "react";
import { motion, useReducedMotion } from "motion/react";
import type {
  MiniWorkflowNode,
  Project,
  ProjectMiniWorkflow,
} from "../types/portfolio";
import WorkflowPreview from "./WorkflowPreview";

type ProjectModalProps = {
  project: Project;
  onClose: () => void;
  onOpenImage: (index: number) => void;
};

function WorkflowStepList({ steps }: { steps: string[] }) {
  return (
    <div className="space-y-1.5 xl:space-y-2">
      {steps.map((step, index) => (
        <div
          key={step}
          className="group relative flex gap-2.5 xl:gap-3"
          style={
            {
              "--workflow-step-delay": `${index * 0.35}s`,
            } as CSSProperties
          }
        >
          {index < steps.length - 1 && (
            <div
              aria-hidden="true"
              className="absolute left-3.5 top-7 h-[calc(100%-1rem)] w-px bg-gradient-to-b from-cyan-500/40 to-slate-900/10 xl:left-4 dark:from-cyan-300/40 dark:to-white/10"
            />
          )}

          <div className="relative z-10 mt-2 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-cyan-500/30 bg-cyan-300 text-xs font-bold text-slate-950 shadow-sm shadow-cyan-900/10 xl:h-8 xl:w-8 xl:text-sm dark:border-cyan-300/30 dark:shadow-none">
            {String(index + 1).padStart(2, "0")}
          </div>

          <div className="flex min-h-10 flex-1 items-center justify-between gap-3 rounded-xl border border-slate-900/10 bg-white/65 px-3 py-2 text-xs font-medium leading-5 text-slate-700 transition group-hover:border-cyan-500/30 group-hover:bg-cyan-500/[0.06] xl:min-h-12 xl:px-3.5 xl:py-2.5 xl:text-sm dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300 dark:group-hover:border-cyan-300/30 dark:group-hover:bg-cyan-300/[0.06]">
            <span>{step}</span>
            <span aria-hidden="true" className="workflow-step-signal shrink-0" />
          </div>
        </div>
      ))}
    </div>
  );
}

function getMiniWorkflowLabel(node: MiniWorkflowNode) {
  return node.label;
}

function MiniWorkflowCard({
  node,
  className = "",
}: {
  node: MiniWorkflowNode;
  className?: string;
}) {
  const isInvalid = node.tone === "invalid";
  const isValid = node.tone === "valid";
  const label = getMiniWorkflowLabel(node);

  const cardClass = isInvalid
    ? "border-red-500/45 bg-red-500/[0.07] text-red-950 dark:border-red-300/40 dark:bg-red-300/[0.055] dark:text-red-50"
    : isValid
      ? "border-cyan-500/45 bg-cyan-500/[0.08] text-cyan-950 dark:border-cyan-300/40 dark:bg-cyan-300/[0.06] dark:text-cyan-50"
      : "border-slate-900/15 bg-white/80 text-slate-950 dark:border-white/15 dark:bg-white/[0.055] dark:text-white";

  return (
    <div
      aria-label={`${node.label}: ${node.description}`}
      tabIndex={0}
      className={`group absolute z-10 flex h-12 min-w-0 items-center justify-center rounded-xl border px-2.5 text-center shadow-sm shadow-slate-900/[0.04] backdrop-blur outline-none ring-offset-2 ring-offset-white transition focus-visible:ring-2 focus-visible:ring-cyan-500/60 dark:ring-offset-slate-950 ${cardClass} ${className}`}
    >
      <p className="max-w-full text-balance text-[0.68rem] font-bold leading-tight sm:text-[0.72rem] xl:text-xs">
        {label}
      </p>
      <span className="pointer-events-none absolute bottom-[calc(100%+0.5rem)] left-1/2 z-30 w-48 max-w-[70vw] -translate-x-1/2 rounded-xl border border-slate-900/10 bg-white/95 px-3 py-2 text-left text-[0.7rem] font-medium leading-4 text-slate-600 opacity-0 shadow-lg shadow-slate-900/10 backdrop-blur transition group-hover:opacity-100 group-focus-visible:opacity-100 dark:border-white/10 dark:bg-slate-950/95 dark:text-slate-300 dark:shadow-black/30">
        {node.description}
      </span>
    </div>
  );
}

function MiniBranchingWorkflow({
  workflow,
}: {
  workflow: ProjectMiniWorkflow;
}) {
  const prefersReducedMotion = useReducedMotion();
  const pathId = useId().replace(/:/g, "");
  const validPathId = `${pathId}-valid-path`;
  const invalidPathId = `${pathId}-invalid-path`;
  const intakeMotionPathId = `${pathId}-intake-motion-path`;
  const validBranchMotionPathId = `${pathId}-valid-branch-motion-path`;
  const invalidBranchMotionPathId = `${pathId}-invalid-branch-motion-path`;
  const validFinalMotionPathId = `${pathId}-valid-final-motion-path`;

  const [
    emailReceived,
    aiClassifies,
    validPath,
    invalidPath,
    draftLabelLog,
  ] = workflow.nodes;

  return (
    <div className="relative mx-auto h-80 w-full max-w-[34rem] rounded-2xl border border-slate-900/10 bg-white/45 p-2 shadow-inner shadow-slate-900/[0.03] dark:border-white/10 dark:bg-slate-950/35 dark:shadow-none">
      <svg
        viewBox="0 0 640 320"
        aria-hidden="true"
        className="absolute inset-0 h-full w-full"
        preserveAspectRatio="none"
      >
        <defs>
          <filter
            id={`${pathId}-cyan-glow`}
            x="-60%"
            y="-60%"
            width="220%"
            height="220%"
          >
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <filter
            id={`${pathId}-red-glow`}
            x="-60%"
            y="-60%"
            width="220%"
            height="220%"
          >
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <path
          id={validPathId}
          d="M320 54 V82 M320 128 V154 H160 V181 M160 229 V262"
          fill="none"
          stroke="rgba(8, 145, 178, 0.55)"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        <path
          id={invalidPathId}
          d="M320 128 V154 H480 V181"
          fill="none"
          stroke="rgba(248, 113, 113, 0.55)"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        <path
          id={intakeMotionPathId}
          d="M320 54 V128"
          fill="none"
          stroke="transparent"
        />

        <path
          id={validBranchMotionPathId}
          d="M320 128 V154 H160 V181"
          fill="none"
          stroke="transparent"
        />

        <path
          id={invalidBranchMotionPathId}
          d="M320 128 V154 H480 V181"
          fill="none"
          stroke="transparent"
        />

        <path
          id={validFinalMotionPathId}
          d="M160 181 V262"
          fill="none"
          stroke="transparent"
        />

        <circle cx="320" cy="54" r="4" fill="rgb(34, 211, 238)" opacity="0.65" />
        <circle cx="320" cy="128" r="4" fill="rgb(34, 211, 238)" opacity="0.65" />
        <circle cx="160" cy="181" r="4" fill="rgb(34, 211, 238)" opacity="0.65" />
        <circle cx="160" cy="262" r="4" fill="rgb(34, 211, 238)" opacity="0.65" />
        <circle cx="480" cy="181" r="4" fill="rgb(248, 113, 113)" opacity="0.65" />

        {!prefersReducedMotion && (
          <>
            <circle
              r="6"
              fill="rgb(34, 211, 238)"
              opacity="0"
              filter={`url(#${pathId}-cyan-glow)`}
            >
              <animate
                attributeName="opacity"
                values="0;1;1;0;0"
                keyTimes="0;0.02;0.15;0.17;1"
                dur="11s"
                repeatCount="indefinite"
              />
              <animateMotion
                dur="11s"
                calcMode="linear"
                keyPoints="0;0;1;1"
                keyTimes="0;0.02;0.15;1"
                repeatCount="indefinite"
                rotate="auto"
              >
                <mpath href={`#${intakeMotionPathId}`} />
              </animateMotion>
            </circle>

            <circle
              r="6"
              fill="rgb(34, 211, 238)"
              opacity="0"
              filter={`url(#${pathId}-cyan-glow)`}
            >
              <animate
                attributeName="opacity"
                values="0;0;1;1;0;0"
                keyTimes="0;0.16;0.18;0.32;0.34;1"
                dur="11s"
                repeatCount="indefinite"
              />
              <animateMotion
                dur="11s"
                calcMode="linear"
                keyPoints="0;0;1;1"
                keyTimes="0;0.18;0.32;1"
                repeatCount="indefinite"
                rotate="auto"
              >
                <mpath href={`#${validBranchMotionPathId}`} />
              </animateMotion>
            </circle>

            <circle
              r="6"
              fill="rgb(248, 113, 113)"
              opacity="0"
              filter={`url(#${pathId}-red-glow)`}
            >
              <animate
                attributeName="opacity"
                values="0;0;1;1;0;0"
                keyTimes="0;0.56;0.58;0.72;0.74;1"
                dur="11s"
                repeatCount="indefinite"
              />
              <animateMotion
                dur="11s"
                calcMode="linear"
                keyPoints="0;0;1;1"
                keyTimes="0;0.58;0.72;1"
                repeatCount="indefinite"
                rotate="auto"
              >
                <mpath href={`#${intakeMotionPathId}`} />
              </animateMotion>
            </circle>

            <circle
              r="6"
              fill="rgb(248, 113, 113)"
              opacity="0"
              filter={`url(#${pathId}-red-glow)`}
            >
              <animate
                attributeName="opacity"
                values="0;0;1;1;0;0"
                keyTimes="0;0.73;0.75;0.89;0.91;1"
                dur="11s"
                repeatCount="indefinite"
              />
              <animateMotion
                dur="11s"
                calcMode="linear"
                keyPoints="0;0;1;1"
                keyTimes="0;0.75;0.89;1"
                repeatCount="indefinite"
                rotate="auto"
              >
                <mpath href={`#${invalidBranchMotionPathId}`} />
              </animateMotion>
            </circle>

            <circle
              r="6"
              fill="rgb(34, 211, 238)"
              opacity="0"
              filter={`url(#${pathId}-cyan-glow)`}
            >
              <animate
                attributeName="opacity"
                values="0;0;1;1;0;0"
                keyTimes="0;0.33;0.35;0.48;0.5;1"
                dur="11s"
                repeatCount="indefinite"
              />
              <animateMotion
                dur="11s"
                calcMode="linear"
                keyPoints="0;0;1;1"
                keyTimes="0;0.35;0.48;1"
                repeatCount="indefinite"
                rotate="auto"
              >
                <mpath href={`#${validFinalMotionPathId}`} />
              </animateMotion>
            </circle>
          </>
        )}

        {prefersReducedMotion && (
          <>
            <circle cx="160" cy="181" r="6" fill="rgb(34, 211, 238)" />
            <circle cx="480" cy="181" r="6" fill="rgb(248, 113, 113)" />
          </>
        )}
      </svg>

      <MiniWorkflowCard
        node={emailReceived}
        className="left-1/2 top-3 w-[min(13.5rem,76%)] -translate-x-1/2"
      />

      <MiniWorkflowCard
        node={aiClassifies}
        className="left-1/2 top-[4.9rem] w-[min(13.5rem,76%)] -translate-x-1/2 sm:top-[5.3rem]"
      />

      <MiniWorkflowCard
        node={validPath}
        className="left-2 top-[11.3rem] w-[calc(50%_-_1rem)] sm:left-6 sm:w-[calc(50%_-_2rem)] xl:w-[12.5rem]"
      />

      <MiniWorkflowCard
        node={invalidPath}
        className="right-2 top-[11.3rem] w-[calc(50%_-_1rem)] sm:right-6 sm:w-[calc(50%_-_2rem)] xl:w-[12.5rem]"
      />

      <MiniWorkflowCard
        node={draftLabelLog}
        className="left-2 top-[16.4rem] w-[calc(50%_-_1rem)] sm:left-6 sm:w-[calc(50%_-_2rem)] xl:w-[12.5rem]"
      />
    </div>
  );
}

export default function ProjectModal({
  project,
  onClose,
  onOpenImage,
}: ProjectModalProps) {
  const prefersReducedMotion = useReducedMotion();
  const hasMiniWorkflow = Boolean(project.miniWorkflow);
  const pointerStartedOnBackdropRef = useRef(false);
  const pointerDownResizeIdRef = useRef(0);
  const resizeIdRef = useRef(0);
  const previousBodyOverflowRef = useRef<string | null>(null);
  const modalTransition = { duration: prefersReducedMotion ? 0 : 0.18 };
  const panelTransition = {
    duration: prefersReducedMotion ? 0 : 0.2,
    ease: "easeOut" as const,
  };

  useEffect(() => {
    previousBodyOverflowRef.current = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousBodyOverflowRef.current ?? "";
      previousBodyOverflowRef.current = null;
    };
  }, []);

  useEffect(() => {
    const handleResize = () => {
      resizeIdRef.current += 1;
      pointerStartedOnBackdropRef.current = false;
    };

    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleBackdropPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    pointerStartedOnBackdropRef.current = event.target === event.currentTarget;
    pointerDownResizeIdRef.current = resizeIdRef.current;
  };

  const handleBackdropPointerUp = (event: PointerEvent<HTMLDivElement>) => {
    const shouldClose =
      pointerStartedOnBackdropRef.current &&
      event.target === event.currentTarget &&
      pointerDownResizeIdRef.current === resizeIdRef.current;

    pointerStartedOnBackdropRef.current = false;

    if (shouldClose) {
      onClose();
    }
  };

  return (
    <motion.div
      className="fixed inset-0 z-[100] isolate flex items-start justify-center overflow-hidden px-4 py-6 lg:items-center xl:py-8"
      onPointerDown={handleBackdropPointerDown}
      onPointerUp={handleBackdropPointerUp}
      onPointerCancel={() => {
        pointerStartedOnBackdropRef.current = false;
      }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={modalTransition}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-slate-900/35 backdrop-blur-md dark:bg-slate-950/80"
      />

      <motion.article
        className="relative z-10 max-h-[calc(100dvh-3rem)] w-full max-w-full min-w-0 overflow-y-auto overflow-x-hidden overscroll-contain rounded-3xl border border-cyan-500/20 bg-white/95 text-slate-950 shadow-2xl lg:w-[88vw] lg:max-w-6xl xl:max-h-[calc(100dvh-4rem)] xl:w-full 2xl:max-w-[1500px] dark:border-cyan-400/20 dark:bg-slate-950 dark:text-white"
        onPointerDown={(event) => event.stopPropagation()}
        onPointerUp={(event) => event.stopPropagation()}
        initial={
          prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 16, scale: 0.98 }
        }
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={panelTransition}
      >
        <button
          type="button"
          aria-label="Close case study"
          onClick={onClose}
          className="button-hover absolute right-4 top-4 z-20 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-slate-900/10 bg-white/80 text-slate-600 shadow-sm shadow-slate-900/10 backdrop-blur transition hover:border-cyan-500/40 hover:bg-cyan-500/10 hover:text-slate-950 focus:outline-none focus:ring-2 focus:ring-cyan-500/60 focus:ring-offset-2 focus:ring-offset-white xl:right-5 xl:top-5 xl:h-10 xl:w-10 dark:border-white/10 dark:bg-slate-950/80 dark:text-slate-300 dark:shadow-none dark:hover:border-cyan-400/40 dark:hover:bg-cyan-400/10 dark:hover:text-white dark:focus:ring-cyan-300/70 dark:focus:ring-offset-slate-950"
        >
          <svg
            viewBox="0 0 20 20"
            aria-hidden="true"
            className="h-5 w-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          >
            <path d="M5 5l10 10" />
            <path d="M15 5 5 15" />
          </svg>
        </button>

        <div className="p-5 md:p-8 xl:p-10">
          <div className="mx-auto max-w-4xl text-center">
            <p className="text-xs uppercase tracking-[0.3em] text-cyan-700 xl:text-sm dark:text-cyan-300">
              Case // {project.caseNo}
            </p>

            <h3 className="mt-3 text-2xl font-bold leading-tight md:text-3xl xl:text-4xl">
              {project.title}
            </h3>

            <p className="mt-2 text-sm leading-6 text-slate-600 xl:text-base dark:text-slate-400">
              {project.type}
            </p>

            <div className="mt-4 flex flex-wrap justify-center gap-2">
              {project.tools.map((tool) => (
                <span
                  key={tool}
                  className="rounded-full border border-slate-900/10 bg-slate-900/[0.04] px-2.5 py-1 text-xs text-slate-700 xl:px-3 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>

          <div
            className={
              hasMiniWorkflow
                ? "mx-auto mt-8 grid w-full max-w-5xl gap-5 lg:grid-cols-2 lg:items-start lg:gap-4 xl:mt-10 xl:gap-6"
                : "mt-8 grid gap-5 lg:grid-cols-[1.08fr_0.92fr] lg:items-start xl:mt-10 xl:gap-8"
            }
          >
            <div
              className={
                hasMiniWorkflow
                  ? "min-w-0 space-y-3"
                  : "space-y-3"
              }
            >
              <div
                className={
                  hasMiniWorkflow
                    ? "mx-auto flex max-w-md flex-col items-center text-center lg:min-h-[4.5rem]"
                    : ""
                }
              >
                <p
                  className={
                    hasMiniWorkflow
                      ? "text-sm font-bold leading-5 text-slate-950 2xl:text-base 2xl:leading-6 dark:text-white"
                      : "text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-cyan-700 xl:text-xs dark:text-cyan-300"
                  }
                >
                  {hasMiniWorkflow ? "Built Workflow Screenshot" : "Real Screenshot"}
                </p>
                <p className="mx-auto mt-1 max-w-md text-xs leading-5 text-slate-500 2xl:text-sm 2xl:leading-6 dark:text-slate-400">
                  {hasMiniWorkflow
                    ? "A real screenshot of the automation workflow behind the system."
                    : "Actual workflow preview from the built system."}
                </p>
              </div>

              <WorkflowPreview
                title={project.title}
                images={project.workflowImages}
                modal
                modalFocus={hasMiniWorkflow}
                onImageClick={(_image, index) => onOpenImage(index)}
              />
            </div>

            <div
              className={
                hasMiniWorkflow
                  ? "min-w-0 space-y-3"
                  : "space-y-3"
              }
            >
              <div
                className={
                  hasMiniWorkflow
                    ? "mx-auto flex max-w-md flex-col items-center text-center lg:min-h-[4.5rem]"
                    : ""
                }
              >
                <p
                  className={
                    hasMiniWorkflow
                      ? "text-sm font-bold leading-5 text-slate-950 2xl:text-base 2xl:leading-6 dark:text-white"
                      : "text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-cyan-700 xl:text-xs dark:text-cyan-300"
                  }
                >
                  {hasMiniWorkflow
                    ? "Simplified Logic Map"
                    : "Workflow Overview"}
                </p>

                <p className="mx-auto mt-1 max-w-md text-xs leading-5 text-slate-500 2xl:text-sm 2xl:leading-6 dark:text-slate-400">
                  {hasMiniWorkflow
                    ? project.miniWorkflow?.description
                    : "Step-by-step overview of the project workflow."}
                </p>
              </div>

              {hasMiniWorkflow && project.miniWorkflow ? (
                <MiniBranchingWorkflow workflow={project.miniWorkflow} />
              ) : (
                <WorkflowStepList steps={project.workflow} />
              )}
            </div>
          </div>

          <section className="mt-8 xl:mt-10">
            <div>
              <p className="text-xs uppercase tracking-[0.25em] text-cyan-700 xl:text-sm dark:text-cyan-300">
                The Problem
              </p>
              <p className="mt-3 text-sm leading-6 text-slate-700 lg:text-base lg:leading-7 xl:text-[1.0625rem] xl:leading-8 2xl:text-lg dark:text-slate-300">
                {project.problem}
              </p>
            </div>

            <div className="mt-5 xl:mt-6">
              <p className="text-xs uppercase tracking-[0.25em] text-cyan-700 xl:text-sm dark:text-cyan-300">
                What I Built
              </p>
              <p className="mt-3 text-sm leading-6 text-slate-700 lg:text-base lg:leading-7 xl:text-[1.0625rem] xl:leading-8 2xl:text-lg dark:text-slate-300">
                {project.built}
              </p>
            </div>

            <div className="mt-5 xl:mt-6">
              <p className="text-xs uppercase tracking-[0.25em] text-cyan-700 xl:text-sm dark:text-cyan-300">
                What It Shows
              </p>
              <p className="mt-3 text-sm leading-6 text-slate-700 lg:text-base lg:leading-7 xl:text-[1.0625rem] xl:leading-8 2xl:text-lg dark:text-slate-300">
                {project.result}
              </p>
            </div>

            <div className="mt-7 flex flex-wrap gap-3 xl:mt-8 xl:gap-4">
              <a
                href={project.pdf}
                target="_blank"
                rel="noreferrer"
                className="button-hover rounded-full bg-cyan-300 px-4 py-2.5 text-sm font-semibold text-slate-950 hover:bg-cyan-200 xl:px-6 xl:py-3 xl:text-base"
              >
                View Visual PDF
              </a>

              <a
                href="#contact"
                onClick={onClose}
                className="button-hover rounded-full border border-slate-900/15 px-4 py-2.5 text-sm font-semibold text-slate-950 hover:bg-slate-900/5 xl:px-6 xl:py-3 xl:text-base dark:border-white/15 dark:text-white dark:hover:bg-white/10"
              >
                Ask About This System
              </a>
            </div>
          </section>
        </div>
      </motion.article>
    </motion.div>
  );
}
