"use client";

import { useRef, useState } from "react";
import { Play } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { DEMO_PATH } from "./links";

/** The end screen with the "stego.care" button is fully visible from here. */
const END_SCREEN_START_SECONDS = 116;

const CAPTIONS = [
  { lang: "nl", label: "Nederlands" },
  { lang: "fr", label: "Français" },
  { lang: "en", label: "English" },
] as const;

export default function ProductVideo() {
  const t = useTranslations("hero.video");
  const locale = useLocale();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);
  const [onEndScreen, setOnEndScreen] = useState(false);

  function start() {
    const video = videoRef.current;
    if (!video) return;
    setStarted(true);
    // The play button disappears, so keep keyboard users on the player.
    video.focus();
    video.play().catch(() => {
      // Playback refused (e.g. data saver): the native controls take over.
    });
  }

  function syncEndScreen() {
    const video = videoRef.current;
    if (video) setOnEndScreen(video.currentTime >= END_SCREEN_START_SECONDS);
  }

  return (
    <div className="group relative aspect-video overflow-hidden rounded-xl bg-[#090d2b] shadow-2xl shadow-black/50 ring-1 ring-white/30 sm:rounded-2xl">
      <video
        ref={videoRef}
        className="h-full w-full"
        width={1920}
        height={1080}
        poster="/video/poster.webp"
        preload="none"
        playsInline
        controls={started}
        tabIndex={started ? 0 : -1}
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

      {!started && (
        <button
          type="button"
          onClick={start}
          className="absolute inset-0 flex cursor-pointer items-center justify-center bg-[#090d2b]/25 transition-colors hover:bg-[#090d2b]/10 focus-visible:outline-4 focus-visible:-outline-offset-4 focus-visible:outline-white"
        >
          <span className="flex items-center gap-3 rounded-full bg-white py-2 pl-2 pr-5 text-sm font-semibold text-ink shadow-xl shadow-black/40 transition-transform group-hover:scale-[1.03] motion-reduce:transform-none sm:gap-4 sm:py-2.5 sm:pl-2.5 sm:pr-7 sm:text-lg">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand text-white sm:h-14 sm:w-14">
              <Play
                aria-hidden
                className="ml-0.5 h-5 w-5 fill-current sm:h-6 sm:w-6"
              />
            </span>
            {t("play")}
            <span className="font-normal text-ink-soft">{t("duration")}</span>
          </span>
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
    </div>
  );
}
