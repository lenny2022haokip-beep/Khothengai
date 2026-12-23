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
        className="absolute inset-0 w-full h-full object-cover z-0"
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

      <div className="relative z-10 flex flex-1 flex-col items-center justify-center text-center px-6 pt-32 pb-40 py-[90px]">
        <h1
          className="animate-fade-rise text-5xl sm:text-7xl md:text-8xl leading-[0.95] tracking-[-2.46px] max-w-7xl font-normal"
          style={{ fontFamily: "'Instrument Serif', serif" }}
        >
          Where <em className="not-italic text-muted-foreground">ideas</em> rise{" "}
          <em className="not-italic text-muted-foreground">
            through the silence.
          </em>
        </h1>

        <p className="animate-fade-rise-delay text-muted-foreground text-base sm:text-lg max-w-2xl mt-8 leading-relaxed">
          We&apos;re writing for deep thinkers, bold creators, and quiet
          rebels. Amid the chaos, this is a space for sharp focus and inspired
          work.
        </p>

        <Button
          asChild
          variant="glass"
          className="animate-fade-rise-delay-2 liquid-glass rounded-full px-14 py-5 text-base text-foreground mt-12 hover:scale-[1.03] cursor-pointer"
        >
          <a href="#essays">Begin Journey</a>
        </Button>
      </div>
    </section>
  );
}
