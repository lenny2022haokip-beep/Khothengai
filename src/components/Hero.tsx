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
      className="relative flex min-h-[100svh] flex-col overflow-hidden"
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

      <Navbar />

      <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-6 pb-32 pt-10 text-center sm:px-8 sm:pb-40 sm:pt-24">
        <h1
          className="animate-fade-rise max-w-7xl text-[2.65rem] font-normal leading-[0.98] tracking-[-1.6px] sm:text-7xl sm:leading-[0.95] sm:tracking-[-2.46px] md:text-8xl"
          style={{ fontFamily: "'Instrument Serif', serif" }}
        >
          Where <em className="not-italic text-muted-foreground">ideas</em> rise{" "}
          <em className="not-italic text-muted-foreground">
            through the silence.
          </em>
        </h1>

        <p className="animate-fade-rise-delay mt-5 max-w-md text-[15px] leading-relaxed text-muted-foreground sm:mt-8 sm:max-w-2xl sm:text-lg">
          We&apos;re writing for deep thinkers, bold creators, and quiet
          rebels. Amid the chaos, this is a space for sharp focus and inspired
          work.
        </p>

        <Button
          asChild
          variant="glass"
          className="animate-fade-rise-delay-2 liquid-glass mt-8 inline-flex cursor-pointer items-center justify-center rounded-full bg-[#071624]/30 px-9 py-3.5 text-sm text-foreground hover:scale-[1.03] sm:mt-12 sm:bg-transparent sm:px-14 sm:py-5 sm:text-base"
        >
          <a href="#essays">Begin Journey</a>
        </Button>
      </div>
    </section>
  );
}
