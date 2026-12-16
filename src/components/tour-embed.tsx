"use client";

import Image from "next/image";
import { Rotate3d } from "lucide-react";
import { useState } from "react";
import { tourEmbed as en } from "@/content/en/ui";
import type { Project } from "@/content/ro/projects";
import { tourEmbed as ro } from "@/content/ro/ui";
import type { Locale } from "@/lib/i18n";

// The tour is a heavy third-party page, so it loads only when someone asks for it.
// Until then the visitor sees a still image and the page stays fast.
export function TourEmbed({ project, priority = false, locale = "ro" }: { project: Project; priority?: boolean; locale?: Locale }) {
  const [active, setActive] = useState(false);
  const t = locale === "en" ? en : ro;

  if (active) {
    return (
      <div className="relative aspect-[4/3] w-full bg-canvas sm:aspect-[16/10]">
        <iframe
          src={project.url}
          title={`${t.iframeTitle}: ${project.title}`}
          className="absolute inset-0 size-full"
          allow="fullscreen; accelerometer; gyroscope"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
          sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox"
        />
      </div>
    );
  }

  return (
    <div className="relative aspect-[4/3] w-full sm:aspect-[16/10]">
      <Image
        src={project.image.src}
        alt={project.image.alt}
        fill
        priority={priority}
        sizes="(min-width: 1216px) 1152px, 100vw"
        className="media-grade object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
      <button
        type="button"
        onClick={() => setActive(true)}
        className="absolute bottom-4 left-4 inline-flex min-h-12 items-center gap-2 rounded-full bg-black/55 px-5 text-small font-medium text-white ring-1 ring-white/20 backdrop-blur-md transition-[background-color,transform] duration-150 ease-out hover:bg-black/75 active:scale-[0.98] md:bottom-6 md:left-6"
      >
        <Rotate3d aria-hidden className="size-5" />
        {t.start}
      </button>
    </div>
  );
}
