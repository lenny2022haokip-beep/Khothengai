import { useEffect, useRef } from "react";
import { Navbar } from "@/components/Navbar";
import { Button } from "@/components/ui/button";

const HERO_VIDEO_URL =
  "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260314_131748_f2ca2a28-fed7-44c8-b9a9-bd9acdd5ec31.mp4";

/** Fullscreen hero section with looping background video, glass navbar, and cinematic typography. */
export function Hero() {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.muted = true;
    video.defaultMuted = true;
    video.loop = true;

    const ensurePlaying = () => {
      if (video.paused) {
        video.play().catch(() => {
          // Ignore autoplay promise rejections if browser defers until interaction.
        });
      }
    };

    ensurePlaying();
    video.addEventListener("canplay", ensurePlaying);
    return () => video.removeEventListener("canplay", ensurePlaying);
  }, []);

  const handleVideoEnded = () => {
    const video = videoRef.current;
    if (!video) return;
    video.currentTime = 0;
    video.play().catch(() => {});
  };

  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] flex-col overflow-hidden bg-gradient-to-b from-[#071624] via-[#0b1f30] to-[#0b1620]"
    >
      <video
        ref={videoRef}
        className="absolute inset-0 z-0 h-full w-full object-cover object-center"
        src={HERO_VIDEO_URL}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        onEnded={handleVideoEnded}
        aria-hidden="true"
      />

      {/* Soft atmospheric scrim keeps headline, subtitle, and CTA legible over bright video frames */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-b from-[#071624]/55 via-[#071624]/35 to-[#0b1620]/85"
      />

      <Navbar activeSection="top" />

      <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-6 pb-28 pt-24 text-center sm:px-8 sm:pb-40 sm:pt-32">
        <p className="animate-fade-rise mb-4 text-[11px] font-medium uppercase tracking-[0.32em] text-[#e05a4f] sm:mb-5 sm:text-xs">
          Khothengai
        </p>

        <h1 className="animate-fade-rise max-w-7xl font-display text-[2.65rem] font-normal leading-[0.98] tracking-[-1.6px] sm:text-7xl sm:leading-[0.95] sm:tracking-[-2.46px] md:text-8xl">
          Where <span className="text-[#c8c3b8]">ideas</span> rise{" "}
          <span className="text-[#c8c3b8]">through the silence.</span>
        </h1>

        <p className="animate-fade-rise-delay mt-5 max-w-lg font-display text-lg italic tracking-wide text-[#e3dac9] sm:mt-7 sm:max-w-2xl sm:text-2xl">
          Exploring Ideas. Questioning Assumptions. Pursuing Wisdom.
        </p>

        <p className="animate-fade-rise-delay mt-3 max-w-md text-[14px] leading-relaxed text-[#d7d2c8]/90 sm:mt-4 sm:max-w-xl sm:text-base">
          An intellectual space dedicated to critical inquiry, philosophical
          reflection, and meaningful dialogue.
        </p>

        <Button
          asChild
          variant="glass"
          className="animate-fade-rise-delay-2 mt-8 bg-[#071624]/55 px-9 py-3.5 text-sm shadow-[0_12px_32px_rgba(0,0,0,0.35)] sm:mt-12 sm:bg-[#071624]/45 sm:px-14 sm:py-5 sm:text-base"
        >
          <a href="#essays">Begin Journey</a>
        </Button>
      </div>
    </section>
  );
}
