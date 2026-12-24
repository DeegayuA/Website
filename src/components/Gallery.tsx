"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Images, X } from "lucide-react";
import type { CaseStudyFigure } from "@/data/caseStudies";
import { cn } from "@/lib/utils";
import { ThemedImage } from "./ThemedImage";

type Shown = number | null;

/** More pictures of a project: a grid, or a strip to swipe on phones. A press
    shows the picture in full. */
export function Gallery({ pictures }: { pictures: CaseStudyFigure[] }) {
  const [shown, setShown] = useState<Shown>(null);
  return (
    <section aria-label="More pictures" className="mt-8 sm:mt-10">
      <ul
        className={cn(
          "-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-3 scroll-px-5 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:p-0",
          // 2 and 4 pictures fill two columns, other numbers look better in three
          pictures.length !== 2 && pictures.length !== 4 && "lg:grid-cols-3",
        )}
      >
        {pictures.map((picture, i) => (
          <li key={picture.src} className="w-[82vw] max-w-sm shrink-0 snap-start sm:w-auto sm:max-w-none">
            <figure>
              <button
                type="button"
                aria-haspopup="dialog"
                onClick={() => setShown(i)}
                className="block w-full cursor-zoom-in overflow-hidden rounded-2xl ring-1 ring-line"
              >
                <ThemedImage
                  src={picture.src}
                  alt={picture.alt}
                  width={picture.width}
                  height={picture.height}
                  sizes="(min-width: 1024px) 24rem, (min-width: 640px) 50vw, 82vw"
                  className="aspect-video w-full bg-panel object-cover object-top transition-transform duration-500 ease-out hover:scale-[1.03]"
                />
              </button>
              <figcaption className="mt-2.5 text-pretty text-sm leading-relaxed text-muted">
                {picture.caption}
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
      <Viewer pictures={pictures} shown={shown} onChange={setShown} />
    </section>
  );
}

/** One picture in the text of a story. A press opens it in the same viewer. */
export function FigureButton({
  picture,
  sizes,
  fetchPriority,
  className,
}: {
  picture: Omit<CaseStudyFigure, "caption"> & { caption?: string };
  sizes: string;
  fetchPriority?: "high";
  className?: string;
}) {
  const [shown, setShown] = useState<Shown>(null);
  const { src, alt, width, height, caption = "" } = picture;
  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        onClick={() => setShown(0)}
        className={cn("block w-full cursor-zoom-in overflow-hidden ring-1 ring-line", className)}
      >
        <ThemedImage
          src={src}
          alt={alt}
          width={width}
          height={height}
          sizes={sizes}
          fetchPriority={fetchPriority}
          className="h-auto w-full"
        />
      </button>
      <Viewer pictures={[{ src, alt, width, height, caption }]} shown={shown} onChange={setShown} />
    </>
  );
}

/** The same viewer behind a small button, for projects without a story page */
export function PicturesButton({
  pictures,
  className,
}: {
  pictures: CaseStudyFigure[];
  className?: string;
}) {
  const [shown, setShown] = useState<Shown>(null);
  return (
    <>
      <button type="button" aria-haspopup="dialog" onClick={() => setShown(0)} className={className}>
        <Images size={15} aria-hidden="true" />
        {pictures.length === 1 ? "1 picture" : `${pictures.length} pictures`}
      </button>
      <Viewer pictures={pictures} shown={shown} onChange={setShown} />
    </>
  );
}

const roundButton =
  "flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/25 focus-visible:outline-white!";

/** One picture at a time in the browser's own dialog element, which keeps the
    focus inside and closes with Escape */
function Viewer({
  pictures,
  shown,
  onChange,
}: {
  pictures: CaseStudyFigure[];
  shown: Shown;
  onChange: (shown: Shown) => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const open = shown !== null;

  useEffect(() => {
    if (!open) return;
    const dialog = ref.current!;
    dialog.showModal();
    document.documentElement.style.overflow = "hidden";
    return () => {
      dialog.close();
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  const picture = pictures[shown ?? 0];
  const step = (by: number) => onChange(((shown ?? 0) + by + pictures.length) % pictures.length);

  return (
    <dialog
      ref={ref}
      aria-label="Picture viewer"
      data-lenis-prevent
      onClose={() => onChange(null)}
      onClick={(e) => {
        if (e.target === e.currentTarget) onChange(null);
      }}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") step(1);
        if (e.key === "ArrowLeft") step(-1);
      }}
      className="m-0 h-dvh max-h-none w-screen max-w-none overflow-hidden bg-transparent p-3 text-white backdrop:bg-black/85 open:grid open:place-items-center sm:p-5"
    >
      {open && (
        <figure className="flex max-h-full w-full flex-col items-center gap-4">
          <ThemedImage
            key={picture.src}
            src={picture.src}
            alt={picture.alt}
            width={picture.width}
            height={picture.height}
            sizes="100vw"
            // As large as the screen allows, small pictures up to twice their size
            style={{
              width: `min(100%, ${picture.width / picture.height} * (100dvh - 9rem), ${picture.width * 2}px)`,
            }}
            className="h-auto min-h-0 rounded-xl object-contain"
          />
          <div className="flex w-full max-w-3xl items-center gap-3">
            {pictures.length > 1 && (
              <button type="button" aria-label="Previous picture" onClick={() => step(-1)} className={roundButton}>
                <ChevronLeft size={20} aria-hidden="true" />
              </button>
            )}
            <figcaption aria-live="polite" className="grow text-pretty text-center text-sm leading-relaxed">
              {picture.caption}
            </figcaption>
            {pictures.length > 1 && (
              <button type="button" aria-label="Next picture" onClick={() => step(1)} className={roundButton}>
                <ChevronRight size={20} aria-hidden="true" />
              </button>
            )}
            <button type="button" aria-label="Close" onClick={() => onChange(null)} className={roundButton}>
              <X size={20} aria-hidden="true" />
            </button>
          </div>
        </figure>
      )}
    </dialog>
  );
}
