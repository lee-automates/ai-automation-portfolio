import { useEffect, useState } from "react";

type WorkflowPreviewProps = {
  title: string;
  images?: string[];
  compact?: boolean;
  modal?: boolean;
  modalFocus?: boolean;
  onImageClick?: (image: string, index: number) => void;
};

export default function WorkflowPreview({
  title,
  images = [],
  compact = false,
  modal = false,
  modalFocus = false,
  onImageClick,
}: WorkflowPreviewProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const timeout = window.setTimeout(() => {
      setActiveIndex(0);
    }, 0);

    return () => window.clearTimeout(timeout);
  }, [images.length]);

  useEffect(() => {
    if (!isHovering || images.length <= 1) return;

    let intervalId: number | undefined;

    const timeoutId = window.setTimeout(() => {
      setActiveIndex((currentIndex) => (currentIndex + 1) % images.length);

      intervalId = window.setInterval(() => {
        setActiveIndex((currentIndex) => (currentIndex + 1) % images.length);
      }, 2500);
    }, 900);

    return () => {
      window.clearTimeout(timeoutId);

      if (intervalId) {
        window.clearInterval(intervalId);
      }
    };
  }, [images.length, isHovering]);

  const handleMouseLeave = () => {
    setIsHovering(false);
    setActiveIndex(0);
  };

  const activeImage = images[activeIndex];
  const canOpenImage = Boolean(activeImage && onImageClick);

  const handleOpenImage = () => {
    if (!activeImage || !onImageClick) return;
    onImageClick(activeImage, activeIndex);
  };

  return (
    <div
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={handleMouseLeave}
      onClick={canOpenImage ? handleOpenImage : undefined}
      onKeyDown={(event) => {
        if (!canOpenImage) return;
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          handleOpenImage();
        }
      }}
      role={canOpenImage ? "button" : undefined}
      tabIndex={canOpenImage ? 0 : undefined}
      aria-label={canOpenImage ? `Open larger ${title} workflow image` : undefined}
      className={`relative flex ${
        compact
          ? "h-28 sm:h-32 xl:h-36"
          : modalFocus
            ? "h-56 sm:h-64 lg:h-80"
            : modal
              ? "h-40 sm:h-48 lg:h-40 xl:h-56"
            : "h-72 md:h-[420px] 2xl:h-[520px]"
      } items-center justify-center overflow-hidden rounded-2xl border border-slate-900/10 text-center text-sm text-slate-500 shadow-sm shadow-slate-900/10 ring-1 ring-white/70 dark:border-white/10 dark:shadow-black/20 dark:ring-white/5 ${
        modalFocus
          ? "bg-gradient-to-br from-white/95 via-white/90 to-slate-100/80 dark:from-slate-800/45 dark:via-slate-800/35 dark:to-cyan-950/20"
          : "bg-gradient-to-br from-white/95 via-slate-50/90 to-cyan-50/70 dark:from-slate-950/95 dark:via-slate-900/90 dark:to-cyan-950/40"
      } ${canOpenImage ? "cursor-zoom-in" : ""}`}
    >
      {images.length > 0 ? (
        <>
          {images.map((image, index) => (
            <img
              key={image}
              src={image}
              alt={`${title} workflow ${index + 1}`}
              className={`absolute inset-0 h-full w-full object-contain object-center transition-[opacity,transform] duration-700 ${
                modalFocus ? "scale-[1.12] p-1 sm:p-1.5" : "scale-[1.04] p-2 sm:p-3"
              } ${
                index === activeIndex ? "opacity-100" : "opacity-0"
              }`}
            />
          ))}
        </>
      ) : (
        <div>
          <p>Workflow Image Placeholder</p>
          <p className="mt-1 text-xs">Add image paths in the project data</p>
        </div>
      )}
    </div>
  );
}
