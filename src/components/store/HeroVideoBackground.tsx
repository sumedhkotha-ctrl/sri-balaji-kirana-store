"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";

interface HeroVideoBackgroundProps {
  videoSrc: string;
  posterSrc: string;
  posterAlt?: string;
}

interface NetworkInformationLike {
  saveData?: boolean;
}

/**
 * Renders a hardware-friendly background video over a priority poster image.
 * Automatically pauses off-screen or in hidden tabs, enforces muted playback
 * for iOS/Android autoplay compatibility, and falls back to the poster image
 * when reduced motion, data saver, or autoplay restrictions are active.
 */
export function HeroVideoBackground({
  videoSrc,
  posterSrc,
  posterAlt = "",
}: HeroVideoBackgroundProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const isVisibleRef = useRef(true);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const connection = (
      navigator as Navigator & { connection?: NetworkInformationLike }
    ).connection;
    const saveData = Boolean(connection?.saveData);

    if (prefersReducedMotion || saveData) return;

    const video = videoRef.current;
    const container = containerRef.current;
    if (!video || !container) return;

    // Ensure muted state is applied directly on the DOM element before play()
    // so mobile browsers (especially iOS Safari) allow inline autoplay.
    video.defaultMuted = true;
    video.muted = true;

    const tryPlay = () => {
      if (document.hidden || !isVisibleRef.current) return;
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          setIsPlaying(false);
        });
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisibleRef.current = entry.isIntersecting;
        if (entry.isIntersecting) {
          tryPlay();
        } else if (!video.paused) {
          video.pause();
        }
      },
      { threshold: 0.05 }
    );
    observer.observe(container);

    const handleVisibilityChange = () => {
      if (document.hidden) {
        if (!video.paused) video.pause();
      } else {
        tryPlay();
      }
    };
    document.addEventListener("visibilitychange", handleVisibilityChange);

    tryPlay();

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <Image
        src={posterSrc}
        alt={posterAlt}
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <video
        ref={videoRef}
        src={videoSrc}
        poster={posterSrc}
        muted
        loop
        playsInline
        preload="metadata"
        disablePictureInPicture
        disableRemotePlayback
        onPlaying={() => setIsPlaying(true)}
        onError={() => setIsPlaying(false)}
        className={`absolute inset-0 h-full w-full object-cover transform-gpu transition-opacity duration-500 ${
          isPlaying ? "opacity-100" : "opacity-0"
        }`}
      />
    </div>
  );
}
