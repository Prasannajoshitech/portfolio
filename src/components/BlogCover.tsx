type BlogCoverProps = {
  title: string;
  slug: string;
  alt: string;
  readingMinutes?: number;
  className?: string;
  /** Fill parent instead of fixed 16/9 aspect */
  fill?: boolean;
  /** Prefer raster/SVG file when present; falls back to generated cover */
  src?: string;
};

/**
 * Card cover that always fills the frame. Uses the SVG file as a soft
 * backdrop, with an HTML title overlay so text never gets cropped by
 * object-fit (the old 16/10 crop was clipping SVG titles).
 */
export default function BlogCover({
  title,
  slug,
  alt,
  readingMinutes,
  className = "",
  fill = false,
  src,
}: BlogCoverProps) {
  return (
    <div
      className={`relative overflow-hidden bg-[#0b0d12] ${fill ? "h-full w-full" : "aspect-[16/9] w-full"} ${className}`.trim()}
      role="img"
      aria-label={alt}
    >
      {src ? (
        <img
          src={src}
          alt=""
          width={1200}
          height={630}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover object-center opacity-55"
        />
      ) : null}

      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-br from-[#0b0d12] via-[#0b0d12]/70 to-[#151a26]"
      />
      <div
        aria-hidden
        className="absolute -right-8 -top-10 h-40 w-40 rounded-full bg-accent/20 blur-3xl"
      />
      <div
        aria-hidden
        className="absolute -bottom-12 left-1/4 h-36 w-36 rounded-full bg-sky-400/10 blur-3xl"
      />
      <div
        aria-hidden
        className="absolute left-5 top-5 h-1.5 w-14 rounded-full bg-gradient-to-r from-indigo-500 to-cyan-400"
      />

      <div className="relative z-10 flex h-full flex-col justify-end p-5 sm:p-6">
        <p className="line-clamp-3 text-lg font-semibold leading-snug tracking-tight text-white sm:text-xl">
          {title}
        </p>
        <div className="mt-3 flex items-end justify-between gap-3">
          <p className="truncate font-mono text-[10px] text-slate-400 sm:text-[11px]">
            blog / {slug}
          </p>
          {typeof readingMinutes === "number" ? (
            <span className="shrink-0 rounded-full border border-white/20 px-2.5 py-1 font-mono text-[10px] text-slate-200">
              {readingMinutes} min
            </span>
          ) : null}
        </div>
      </div>
    </div>
  );
}
