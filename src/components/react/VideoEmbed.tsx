import { useEffect, useRef, useState } from "react";
import poster from "../../assets/milestone2-poster.webp?url";
import { cn } from "../../lib/cn";
import { YOUTUBE_VIDEO_ID } from "../../lib/values";

interface Props {
  title: string;
  videoId?: string;
  className?: string;
}

export default function VideoEmbed({
  title,
  videoId = YOUTUBE_VIDEO_ID,
  className,
}: Props) {
  const [playing, setPlaying] = useState(false);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    if (playing) iframeRef.current?.focus();
  }, [playing]);

  return (
    <div
      className={cn(
        "bg-primary relative mx-auto w-full max-w-150 overflow-hidden lg:max-w-200",
        className,
      )}
      data-video=""
      data-video-id={videoId}
    >
      <div className="relative w-full" style={{ paddingBottom: "56.25%" }}>
        {playing ? (
          <iframe
            ref={iframeRef}
            src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0&playsinline=1`}
            title={title}
            width="100%"
            height="100%"
            className="absolute inset-0 block h-full w-full border-0"
            style={{ width: "100%", height: "100%", display: "block" }}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
          />
        ) : (
          <>
            <img
              src={poster}
              alt=""
              width="1280"
              height="720"
              loading="lazy"
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <button
              type="button"
              className="group absolute inset-0 grid cursor-pointer place-items-center bg-black/10 transition-colors hover:bg-black/0"
              aria-label={`Play ${title}`}
              data-video-play=""
              onClick={() => setPlaying(true)}
            >
              <span className="bg-secondary text-dark-navy-blue grid size-16 place-items-center rounded-full shadow-lg transition-transform group-hover:scale-110 md:size-20">
                <svg
                  viewBox="0 0 24 24"
                  className="ml-1 size-8 fill-current md:size-10"
                  aria-hidden="true"
                >
                  <path d="M8 5v14l11-7z" />
                </svg>
              </span>
            </button>
            <noscript>
              <a
                href={`https://www.youtube.com/watch?v=${videoId}`}
                className="absolute inset-0 grid place-items-center bg-black/50 text-center text-lg text-white underline"
              >
                Watch {title} on YouTube
              </a>
            </noscript>
          </>
        )}
      </div>
    </div>
  );
}
