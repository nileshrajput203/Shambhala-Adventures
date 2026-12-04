"use client";

import React, { useEffect, useRef } from "react";

interface AutoPlayVideoProps {
  src: string;
  type?: string;
  poster?: string;
  muted?: boolean;
  autoPlay?: boolean;
  loop?: boolean;
  preload?: "none" | "metadata" | "auto";
  ariaLabel?: string;
  className?: string;
}

/**
 * Mobile-safe background/reel video player:
 * - Forces DOM `muted` & `playsInline` properties so iOS/Android Safari never blocks autoplay or shows a play button.
 * - Pauses automatically when scrolled off-screen so multiple videos never lag mobile devices.
 * - Retries play on first touch/scroll if a mobile battery-saver policy paused initial playback.
 */
export function AutoPlayVideo({
  src,
  type,
  poster,
  muted = true,
  autoPlay = true,
  loop = true,
  preload = "metadata",
  ariaLabel,
  className = "",
}: AutoPlayVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const inViewRef = useRef(true);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    el.defaultMuted = true;
    el.muted = muted;
  }, [muted]);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;

    el.defaultMuted = true;
    el.muted = muted;
    el.playsInline = true;
    el.setAttribute("muted", "");
    el.setAttribute("playsinline", "");
    el.setAttribute("webkit-playsinline", "");

    const tryPlay = () => {
      if (!autoPlay || !inViewRef.current) return;
      if (el.paused) {
        const p = el.play();
        if (p && typeof p.catch === "function") {
          p.catch(() => null);
        }
      }
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        inViewRef.current = entry.isIntersecting;
        if (entry.isIntersecting) {
          tryPlay();
        } else if (!el.paused) {
          el.pause();
        }
      },
      { rootMargin: "160px" }
    );
    io.observe(el);

    const onGesture = () => {
      tryPlay();
    };

    el.addEventListener("canplay", tryPlay);
    el.addEventListener("loadeddata", tryPlay);
    window.addEventListener("touchstart", onGesture, { passive: true, once: true });
    window.addEventListener("scroll", onGesture, { passive: true, once: true });

    tryPlay();

    return () => {
      io.disconnect();
      el.removeEventListener("canplay", tryPlay);
      el.removeEventListener("loadeddata", tryPlay);
      window.removeEventListener("touchstart", onGesture);
      window.removeEventListener("scroll", onGesture);
    };
  }, [autoPlay, muted, src]);

  return (
    <video
      ref={videoRef}
      data-autoplay-bg-video
      autoPlay={autoPlay}
      muted={muted}
      loop={loop}
      playsInline
      controls={false}
      disablePictureInPicture
      disableRemotePlayback
      preload={preload}
      poster={poster}
      aria-label={ariaLabel}
      className={`pointer-events-none select-none ${className}`}
    >
      <source src={src} type={type ?? (src.endsWith(".mp4") ? "video/mp4" : "video/webm")} />
    </video>
  );
}
