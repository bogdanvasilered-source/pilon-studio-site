"use client";

import Image from "next/image";
import { ChevronsLeftRight } from "lucide-react";
import { useId, useState } from "react";

type Picture = { src: string; alt: string };

// Before/after of the same photo: the "after" sits on top and is revealed up to the handle.
// A native range input drives it, so mouse, touch and keyboard (arrow keys) all work; the
// frame shows the focus ring, because the input itself is invisible.
export function CompareSlider({
  before,
  after,
  ratio,
  caption,
  labels,
}: {
  before: Picture;
  after: Picture;
  ratio: string;
  caption: string;
  /** Interface text in the page's language: the two corner tags and the slider's name. */
  labels: { before: string; after: string; label: string };
}) {
  const id = useId();
  const [pos, setPos] = useState(50);
  const tag = "pointer-events-none absolute top-3 z-[2] rounded-full bg-black/55 px-3 py-1.5 text-caption text-white ring-1 ring-white/20 backdrop-blur-md";

  return (
    <figure>
      <div
        className="media-frame has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-3 has-[:focus-visible]:outline-accent"
        style={{ aspectRatio: ratio }}
      >
        <Image src={before.src} alt={before.alt} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
        <div className="absolute inset-0" style={{ clipPath: `inset(0 0 0 ${pos}%)` }}>
          <Image src={after.src} alt={after.alt} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
        </div>

        <div aria-hidden className="pointer-events-none absolute inset-y-0 z-[2] w-px -translate-x-1/2 bg-white/90" style={{ left: `${pos}%` }}>
          <span className="absolute top-1/2 left-1/2 flex size-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-ink text-canvas shadow-frame">
            <ChevronsLeftRight className="size-5" />
          </span>
        </div>
        <span className={`${tag} left-3`}>{labels.before}</span>
        <span className={`${tag} right-3`}>{labels.after}</span>

        <label htmlFor={id} className="sr-only">
          {labels.label}
        </label>
        <input
          id={id}
          type="range"
          min={0}
          max={100}
          value={pos}
          onChange={(e) => setPos(Number(e.target.value))}
          className="absolute inset-0 z-[3] h-full w-full cursor-ew-resize opacity-0"
        />
      </div>
      <figcaption className="mt-4 text-small text-ink-2">{caption}</figcaption>
    </figure>
  );
}
