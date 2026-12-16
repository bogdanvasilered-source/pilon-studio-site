"use client";

import Image from "next/image";
import { Pause, Play, Volume2, VolumeX } from "lucide-react";
import { useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { clipPlayer as en } from "@/content/en/ui";
import { clipPlayer as ro } from "@/content/ro/ui";
import type { Locale } from "@/lib/i18n";

// Only one phone on a page plays with sound: the one that starts tells the others to go quiet.
const SOUND_EVENT = "pilon:clip-sound";

const controlFace =
  "inline-flex h-8 items-center justify-center gap-1.5 rounded-full bg-black/65 text-white ring-1 ring-white/25 backdrop-blur-md transition-colors duration-150";

/**
 * A real clip in a phone-shaped frame: the poster is always there; the 6-second muted loop is
 * fetched and played only while the phone is on screen. Reduced motion keeps the poster.
 * With `sound`, a tap anywhere on the screen plays the whole clip with its music or voice.
 * Browsers allow sound only from inside the tap itself (Safari on iPhone most strictly), so the
 * file is swapped and started directly in the click handler, on the same video element.
 * Sound stops when the phone leaves the screen.
 * `clip` is the file name without extension in /public/work/clips
 * (webp + webm + mp4, and `-sound.mp4` when `sound` is set).
 */
export function PhoneFrame({
  clip,
  alt,
  priority = false,
  sound = false,
  sizes = "(min-width: 768px) 272px, 64vw",
  locale = "ro",
  className = "",
}: {
  clip: string;
  alt: string;
  priority?: boolean;
  sound?: boolean;
  sizes?: string;
  locale?: Locale;
  className?: string;
}) {
  const t = locale === "en" ? en : ro;
  const ref = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const reduce = useReducedMotion();
  const inView = useInView(ref, { amount: 0.5 });
  const [manualPause, setManualPause] = useState<boolean | null>(null);
  const [running, setRunning] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [loud, setLoud] = useState(false);
  const paused = manualPause ?? Boolean(reduce && !loud);
  const base = `/work/clips/${clip}`;

  // Out of sight, out of earshot.
  if (!inView && loud) setLoud(false);

  useEffect(() => {
    const el = video.current;
    if (!el) return;
    // Sound was turned off: back to the short muted loop from the <source> elements.
    if (!loud && el.hasAttribute("src")) {
      el.removeAttribute("src");
      el.muted = true;
      el.load();
    }
    if (inView && !paused) {
      // Autoplay can be refused (battery saver): the poster simply stays.
      el.play().catch(() => {});
    } else {
      el.pause();
    }
  }, [inView, paused, loud]);

  useEffect(() => {
    const quiet = (e: Event) => {
      if ((e as CustomEvent<string>).detail !== clip) setLoud(false);
    };
    window.addEventListener(SOUND_EVENT, quiet);
    return () => window.removeEventListener(SOUND_EVENT, quiet);
  }, [clip]);

  const togglePlayback = () => {
    const el = video.current;
    if (!el) return;
    setManualPause(!el.paused);
    if (el.paused) void el.play().catch(() => {});
    else el.pause();
  };

  const toggleSound = () => {
    const el = video.current;
    if (!el) return;
    if (loud) {
      setLoud(false);
      return;
    }
    window.dispatchEvent(new CustomEvent(SOUND_EVENT, { detail: clip }));
    el.src = `${base}-sound.mp4`;
    el.muted = false;
    el.volume = 1;
    el.load();
    setPlaying(false);
    setManualPause(null);
    setLoud(true);
    el.play().catch((err: DOMException) => {
      // A new source interrupting the old one is harmless; a real refusal goes back to quiet.
      if (err.name === "NotAllowedError") setLoud(false);
    });
  };

  return (
    <div ref={ref} data-whatsapp-clear className={`aspect-[9/16] overflow-hidden rounded-[1.75rem] bg-surface p-1.5 shadow-frame ring-1 ring-line-strong ${className}`}>
      {/* The screen: a crisp inner ring over the picture, like the edge of the glass. */}
      <div className="relative size-full overflow-hidden rounded-[1.375rem] bg-canvas after:pointer-events-none after:absolute after:inset-0 after:rounded-[inherit] after:ring-1 after:ring-white/10 after:ring-inset">
        <Image src={`${base}.webp`} alt={alt} fill priority={priority} sizes={sizes} className="object-cover" />
        <video
          ref={video}
          aria-hidden
          tabIndex={-1}
          muted
          loop
          playsInline
          preload="none"
          disablePictureInPicture
          onPlaying={() => { setPlaying(true); setRunning(true); }}
          onPause={() => setRunning(false)}
          onEmptied={() => { setPlaying(false); setRunning(false); }}
          className={`absolute inset-0 size-full object-cover transition-opacity duration-300 ${playing ? "opacity-100" : "opacity-0"}`}
        >
          <source src={`${base}.webm`} type="video/webm" />
          <source src={`${base}.mp4`} type="video/mp4" />
        </video>
        {sound && (
          <button
            type="button"
            onClick={toggleSound}
            aria-pressed={loud}
            aria-label={loud ? t.mute : t.unmute}
            className="group/sound absolute inset-0 z-[2] flex cursor-pointer items-end p-2.5"
          >
            <span className={`${controlFace} px-3 text-caption font-medium group-hover/sound:bg-black/85 ${loud ? "bg-white! text-black!" : ""}`}>
              {loud ? <Volume2 aria-hidden className="size-4" /> : <VolumeX aria-hidden className="size-4" />}
              {loud ? t.soundOn : t.listen}
            </span>
          </button>
        )}
        <button
          type="button"
          onClick={togglePlayback}
          aria-label={running ? t.pause : t.play}
          className="group/ctl absolute right-1 bottom-1 z-[3] inline-flex size-11 items-center justify-center rounded-full transition-transform duration-150 active:scale-[0.94]"
        >
          <span className={`${controlFace} w-8 group-hover/ctl:bg-black/85`}>
            {running ? <Pause aria-hidden className="size-3.5" /> : <Play aria-hidden className="size-3.5" />}
          </span>
        </button>
      </div>
    </div>
  );
}
