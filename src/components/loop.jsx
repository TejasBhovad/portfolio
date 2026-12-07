"use client";
import { useEffect, useRef } from "react";

// Muted product loop. Plays only while on screen and never when the user prefers reduced motion.
export const Loop = ({ src, poster, width, height, caption }) => {
  const ref = useRef(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    video.muted = true; // React does not reflect the muted attribute, and autoplay needs it
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduce.matches) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) video.play().catch(() => {});
        else video.pause();
      },
      { threshold: 0.35 }
    );
    io.observe(video);
    return () => io.disconnect();
  }, []);

  return (
    <figure className="my-6 sm:my-8 -mx-4 sm:-mx-6 w-[calc(100%+2rem)] sm:w-[calc(100%+3rem)] border-y-2 border-muted">
      <video
        ref={ref}
        src={src}
        poster={poster}
        width={width}
        height={height}
        muted
        loop
        playsInline
        preload="none"
        controls={false}
        aria-label={caption}
        className="w-full h-auto block bg-muted"
      />
      {caption && (
        <figcaption className="text-xs sm:text-sm text-primary/55 px-4 sm:px-6 py-2 border-t-2 border-muted">
          {caption}
        </figcaption>
      )}
    </figure>
  );
};
