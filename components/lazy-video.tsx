"use client";

import { cn } from "@/lib/utils";
import { useEffect, useRef, useState } from "react";

type LazyVideoProps = {
  src: string;
  className?: string;
  paused?: boolean;
};

// Muted looping video that only downloads and plays while it's on screen.
const LazyVideo = ({ src, className, paused = false }: LazyVideoProps) => {
  const ref = useRef<HTMLVideoElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(!!entry?.isIntersecting),
      { rootMargin: "200px" },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (visible && !paused) {
      video.play().catch(() => undefined);
    } else {
      video.pause();
    }
  }, [visible, paused]);

  return (
    <video
      ref={ref}
      muted
      loop
      playsInline
      preload="none"
      className={cn("w-full rounded-lg", className)}
    >
      <source src={src} type="video/mp4" />
    </video>
  );
};

export default LazyVideo;
