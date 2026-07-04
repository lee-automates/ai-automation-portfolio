import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence } from "motion/react";
import { projects } from "../data/projects";
import type { ImageLightboxState, Project } from "../types/portfolio";
import ImageLightbox from "./ImageLightbox";
import ProjectCard from "./ProjectCard";
import ProjectModal from "./ProjectModal";

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [imageLightbox, setImageLightbox] = useState<ImageLightboxState>(null);

  useEffect(() => {
    if (!selectedProject) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        if (imageLightbox) {
          setImageLightbox(null);
          return;
        }

        setSelectedProject(null);
        return;
      }

      if (!imageLightbox) return;

      if (event.key === "ArrowRight") {
        setImageLightbox((currentLightbox) => {
          if (!currentLightbox || currentLightbox.images.length <= 1) {
            return currentLightbox;
          }

          return {
            ...currentLightbox,
            index: (currentLightbox.index + 1) % currentLightbox.images.length,
          };
        });
      }

      if (event.key === "ArrowLeft") {
        setImageLightbox((currentLightbox) => {
          if (!currentLightbox || currentLightbox.images.length <= 1) {
            return currentLightbox;
          }

          return {
            ...currentLightbox,
            index:
              (currentLightbox.index - 1 + currentLightbox.images.length) %
              currentLightbox.images.length,
          };
        });
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedProject, imageLightbox]);

  const closeProjectModal = () => {
    setImageLightbox(null);
    setSelectedProject(null);
  };

  const showPreviousLightboxImage = () => {
    setImageLightbox((currentLightbox) => {
      if (!currentLightbox || currentLightbox.images.length <= 1) {
        return currentLightbox;
      }

      return {
        ...currentLightbox,
        index:
          (currentLightbox.index - 1 + currentLightbox.images.length) %
          currentLightbox.images.length,
      };
    });
  };

  const showNextLightboxImage = () => {
    setImageLightbox((currentLightbox) => {
      if (!currentLightbox || currentLightbox.images.length <= 1) {
        return currentLightbox;
      }

      return {
        ...currentLightbox,
        index: (currentLightbox.index + 1) % currentLightbox.images.length,
      };
    });
  };

  const portalRoot = typeof document !== "undefined" ? document.body : null;

  const modalPortal = portalRoot
    ? createPortal(
        <>
          <AnimatePresence>
            {selectedProject && (
              <ProjectModal
                key={selectedProject.id}
                project={selectedProject}
                onClose={closeProjectModal}
                onOpenImage={(index) =>
                  setImageLightbox({
                    images: selectedProject.workflowImages,
                    title: selectedProject.title,
                    index,
                  })
                }
              />
            )}
          </AnimatePresence>

          {imageLightbox && (
            <ImageLightbox
              imageLightbox={imageLightbox}
              onClose={() => setImageLightbox(null)}
              onPrevious={showPreviousLightboxImage}
              onNext={showNextLightboxImage}
            />
          )}
        </>,
        portalRoot,
      )
    : null;

  return (
    <>
      <section
        id="projects"
        className="mx-auto max-w-7xl 2xl:max-w-[1600px] scroll-mt-24 px-6 py-20 xl:py-24"
      >
        <div className="max-w-3xl">
          <p className="text-xs uppercase tracking-[0.3em] text-cyan-700 xl:text-sm dark:text-cyan-300">
            Featured Automation Projects
          </p>

          <h2 className="mt-4 text-3xl font-bold leading-tight md:text-4xl xl:text-5xl">
            Automation projects built around real workflow problems.
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 justify-items-center gap-5 md:grid-cols-2 xl:mt-12 xl:grid-cols-4 xl:justify-items-stretch xl:gap-6">
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onSelect={setSelectedProject}
            />
          ))}
        </div>
      </section>

      {modalPortal}
    </>
  );
}
