import { useState } from "react";

export interface GallerySlide {
  src: string;
  alt: string;
  width?: number;
  height?: number;
}

interface Props {
  slides: GallerySlide[];
}

export default function GalleryCarousel({ slides }: Props) {
  const [index, setIndex] = useState(0);
  const total = slides.length;
  const current = slides[index];

  const show = (nextIndex: number) => {
    if (!total) return;
    setIndex(((nextIndex % total) + total) % total);
  };

  return (
    <div
      className="bg-primary relative aspect-[312/230] w-full overflow-hidden"
      data-gallery=""
      role="group"
      aria-roledescription="carousel"
      aria-label="Persona 3 Dual screenshots"
      tabIndex={0}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft") {
          event.preventDefault();
          show(index - 1);
        } else if (event.key === "ArrowRight") {
          event.preventDefault();
          show(index + 1);
        }
      }}
    >
      {slides.map((slide, slideIndex) => {
        const active = slideIndex === index;
        return (
          <div
            key={slide.alt}
            className="gallery-slide absolute inset-0"
            data-slide=""
            data-active={String(active)}
            aria-hidden={!active}
            role="group"
            aria-roledescription="slide"
            aria-label={`${slideIndex + 1} of ${total}`}
          >
            <img
              src={slide.src}
              alt={slide.alt}
              width={slide.width}
              height={slide.height}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover"
            />
          </div>
        );
      })}

      <button
        type="button"
        data-gallery-prev=""
        aria-label="Previous image"
        onClick={() => show(index - 1)}
        className="bg-emerald text-dark-navy-blue hover:bg-secondary-dark focus-visible:bg-secondary-dark absolute top-1/2 left-2 z-10 grid size-8 -translate-y-1/2 cursor-pointer place-items-center rounded-full transition-colors hover:text-white focus-visible:text-white sm:size-9"
      >
        <svg
          viewBox="0 0 24 24"
          className="size-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="m15 18-6-6 6-6" />
        </svg>
      </button>
      <button
        type="button"
        data-gallery-next=""
        aria-label="Next image"
        onClick={() => show(index + 1)}
        className="bg-emerald text-dark-navy-blue hover:bg-secondary-dark focus-visible:bg-secondary-dark absolute top-1/2 right-2 z-10 grid size-8 -translate-y-1/2 cursor-pointer place-items-center rounded-full transition-colors hover:text-white focus-visible:text-white sm:size-9"
      >
        <svg
          viewBox="0 0 24 24"
          className="size-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="m9 18 6-6-6-6" />
        </svg>
      </button>

      <div className="absolute bottom-0.5 left-1/2 z-10 flex -translate-x-1/2 gap-0">
        {slides.map((slide, slideIndex) => (
          <button
            key={slide.alt}
            type="button"
            data-gallery-dot={slideIndex}
            aria-label={`Go to image ${slideIndex + 1}`}
            aria-pressed={slideIndex === index}
            onClick={() => show(slideIndex)}
            className="grid size-6 cursor-pointer place-items-center rounded-full p-0"
          >
            <span className="gallery-dot block size-2.5 rounded-full bg-white/70 transition-colors" />
          </button>
        ))}
      </div>

      <p className="sr-only" aria-live="polite" data-gallery-status="">
        Image {index + 1} of {total}: {current?.alt}
      </p>
    </div>
  );
}
