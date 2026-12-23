"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Pause, Play, Volume2 } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { DEMO_PATH } from "./links";

/** The end screen with the "stego.care" button is fully visible from here. */
const END_SCREEN_START_SECONDS = 116;

const CAPTIONS = [
  { lang: "nl", label: "Nederlands" },
  { lang: "fr", label: "Français" },
  { lang: "en", label: "English" },
] as const;

/** Share of the video that must be on screen before the preview plays. */
const PREVIEW_VISIBLE_RATIO = 0.75;
const START_SCALE = 0.86;

/**
 * idle: poster with play button. preview: muted autoplay while on screen.
 * watching: the visitor started it, with sound and native controls.
 */
type PlayerMode = "idle" | "preview" | "watching";

interface NavigatorWithConnection extends Navigator {
  connection?: { saveData?: boolean };
}

function allowsAutoplay(): boolean {
  const { connection } = navigator as NavigatorWithConnection;
  return (
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches &&
    !connection?.saveData
  );
}

export default function ProductVideo() {
  const t = useTranslations("hero.video");
  const locale = useLocale();
  const frameRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [mode, setMode] = useState<PlayerMode>("idle");
  const [previewPaused, setPreviewPaused] = useState(false);
  const [onEndScreen, setOnEndScreen] = useState(false);
  const watching = mode === "watching";

  // Grows to full size by the time the video reaches the middle of the screen.
  const { scrollYProgress } = useScroll({
    target: frameRef,
    offset: ["start end", "center center"],
  });
  const scale = useTransform(scrollYProgress, [0.3, 1], [START_SCALE, 1]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || watching || previewPaused || !allowsAutoplay()) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) {
          video.pause();
          return;
        }
        if (video.ended) return;
        video.muted = true;
        video.play().then(
          () => setMode((current) => (current === "idle" ? "preview" : current)),
          () => {
            // Autoplay refused (e.g. low power mode): the play button stays.
          }
        );
      },
      { threshold: PREVIEW_VISIBLE_RATIO }
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, [watching, previewPaused]);

  function watchWithSound() {
    const video = videoRef.current;
    if (!video) return;
    setMode("watching");
    video.muted = false;
    video.currentTime = 0;
    // The play button disappears, so keep keyboard users on the player.
    video.focus();
    video.play().catch(() => {
      // Playback refused (e.g. data saver): the native controls take over.
    });
  }

  function togglePreview() {
    if (!previewPaused) videoRef.current?.pause();
    setPreviewPaused(!previewPaused);
  }

  function syncEndScreen() {
    const video = videoRef.current;
    if (video) setOnEndScreen(video.currentTime >= END_SCREEN_START_SECONDS);
  }

  return (
    <div ref={frameRef}>
      <motion.div
        style={{ scale }}
        className="group relative aspect-video origin-top overflow-hidden rounded-xl bg-[#090d2b] shadow-2xl shadow-black/50 ring-1 ring-white/30 motion-reduce:transform-none! sm:rounded-2xl"
      >
        <video
          ref={videoRef}
          className="h-full w-full"
          width={1920}
          height={1080}
          poster="/video/poster.webp"
          preload="none"
          playsInline
          controls={watching}
          tabIndex={watching ? 0 : -1}
          aria-label={t("label")}
          onTimeUpdate={syncEndScreen}
          onSeeked={syncEndScreen}
        >
          <source
            src="/video/stegocare-720.mp4"
            type="video/mp4"
            media="(max-width: 767px)"
          />
          <source src="/video/stegocare-1080.mp4" type="video/mp4" />
          {CAPTIONS.map(({ lang, label }) => (
            <track
              key={lang}
              kind="subtitles"
              src={`/video/stegocare.${lang}.vtt`}
              srcLang={lang}
              label={label}
              default={lang === locale}
            />
          ))}
        </video>

        {!watching && (
          <button
            type="button"
            onClick={watchWithSound}
            aria-label={`${t("play")} (${t("duration")})`}
            className="absolute inset-0 flex cursor-pointer items-center justify-center focus-visible:outline-4 focus-visible:-outline-offset-4 focus-visible:outline-white"
          >
            {mode === "idle" ? (
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#090d2b]/45 text-white ring-1 ring-white/50 backdrop-blur-md transition duration-300 group-hover:scale-105 group-hover:bg-[#090d2b]/65 motion-reduce:transform-none sm:h-16 sm:w-16">
                <Play
                  aria-hidden
                  className="ml-0.5 h-5 w-5 fill-current sm:h-6 sm:w-6"
                />
              </span>
            ) : (
              <span className="absolute right-3 top-3 flex h-9 items-center gap-2 rounded-full bg-[#090d2b]/70 px-3.5 text-xs font-medium text-white backdrop-blur-md transition-colors group-hover:bg-[#090d2b]/90 sm:right-5 sm:top-5 sm:h-10 sm:px-4 sm:text-sm">
                <Volume2 aria-hidden className="h-4 w-4" />
                {t("sound")}
              </span>
            )}
          </button>
        )}

        {mode === "preview" && (
          <button
            type="button"
            onClick={togglePreview}
            aria-label={previewPaused ? t("resumePreview") : t("pausePreview")}
            className="absolute left-3 top-3 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#090d2b]/70 text-white backdrop-blur-md transition-colors hover:bg-[#090d2b]/90 focus-visible:outline-4 focus-visible:outline-white sm:left-5 sm:top-5 sm:h-10 sm:w-10"
          >
            {previewPaused ? (
              <Play aria-hidden className="ml-0.5 h-4 w-4 fill-current" />
            ) : (
              <Pause aria-hidden className="h-4 w-4 fill-current" />
            )}
          </button>
        )}

        {/* Makes the button drawn in the video's end screen really clickable */}
        {onEndScreen && (
          <a
            href={`/${locale}${DEMO_PATH}`}
            aria-label={t("demoLink")}
            className="absolute left-[36.5%] top-[61.1%] h-[10.8%] w-[27%] rounded-full focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-white"
          />
        )}
      </motion.div>
    </div>
  );
}
