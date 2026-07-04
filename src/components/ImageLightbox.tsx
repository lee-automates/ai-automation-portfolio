import type { ImageLightboxState } from "../types/portfolio";

type ImageLightboxProps = {
  imageLightbox: Exclude<ImageLightboxState, null>;
  onClose: () => void;
  onPrevious: () => void;
  onNext: () => void;
};

export default function ImageLightbox({
  imageLightbox,
  onClose,
  onPrevious,
  onNext,
}: ImageLightboxProps) {
  return (
    <div className="fixed inset-0 z-[140] flex items-center justify-center p-4">
      <button
        type="button"
        aria-label="Close enlarged workflow image"
        onClick={onClose}
        className="absolute inset-0 bg-slate-950/90 backdrop-blur-md"
      />

      <div className="relative z-10 flex max-h-[92vh] w-full max-w-[92vw] flex-col items-center gap-4">
        <button
          type="button"
          aria-label="Close enlarged workflow image"
          onClick={onClose}
          className="button-hover absolute -right-2 -top-2 z-30 flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-slate-950/90 text-2xl text-slate-300 shadow-xl hover:bg-white/10 hover:text-white sm:-right-4 sm:-top-4"
        >
          ×
        </button>

        {imageLightbox.images.length > 1 && (
          <>
            <button
              type="button"
              aria-label="Show previous workflow image"
              onClick={onPrevious}
              className="button-hover absolute left-0 top-1/2 z-30 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/10 bg-slate-950/80 text-3xl text-slate-200 shadow-xl hover:bg-cyan-300 hover:text-slate-950 sm:left-4"
            >
              ‹
            </button>

            <button
              type="button"
              aria-label="Show next workflow image"
              onClick={onNext}
              className="button-hover absolute right-0 top-1/2 z-30 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/10 bg-slate-950/80 text-3xl text-slate-200 shadow-xl hover:bg-cyan-300 hover:text-slate-950 sm:right-4"
            >
              ›
            </button>
          </>
        )}

        <img
          src={imageLightbox.images[imageLightbox.index]}
          alt={`${imageLightbox.title} enlarged workflow ${imageLightbox.index + 1}`}
          className="max-h-[82vh] max-w-full rounded-2xl border border-cyan-400/20 bg-slate-900 object-contain shadow-2xl"
        />

        <div className="flex flex-wrap items-center justify-center gap-3 rounded-full border border-white/10 bg-slate-950/80 px-4 py-2 text-center text-xs text-slate-300 sm:text-sm">
          <span>{imageLightbox.title}</span>

          {imageLightbox.images.length > 1 && (
            <span className="text-cyan-300">
              Image {imageLightbox.index + 1} of {imageLightbox.images.length}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
