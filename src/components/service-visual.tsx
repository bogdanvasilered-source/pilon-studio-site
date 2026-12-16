import Image from "next/image";
import { Rotate3d } from "lucide-react";
import { BrowserFrame } from "@/components/browser-frame";
import { getProject as getProjectEn } from "@/content/en/projects";
import { socialImages as socialImagesEn } from "@/content/en/social";
import { serviceVisual as en } from "@/content/en/ui";
import { getProject as getProjectRo } from "@/content/ro/projects";
import type { ServiceSlug } from "@/content/ro/services";
import { socialImages as socialImagesRo } from "@/content/ro/social";
import { serviceVisual as ro } from "@/content/ro/ui";
import type { Locale } from "@/lib/i18n";

type Copy = typeof ro;

// Each service is shown with real work or with an honest, labelled example of the output.
export function ServiceVisual({ slug, locale = "ro" }: { slug: ServiceSlug; locale?: Locale }) {
  const t = locale === "en" ? en : ro;
  switch (slug) {
    case "automatizari-ai":
      return <ChatExample t={t} />;
    case "dezvoltare-web":
      return <WorkImage projectSlug="easy2exam" label={t.webLabel} locale={locale} />;
    case "tururi-virtuale-360":
      return <WorkImage projectSlug="penthouse-herastrau" label={t.tourLabel} locale={locale} badge={t.demoBadge} />;
    case "social-media":
      return <ClipFrame locale={locale} />;
  }
}

// A real frame of a finished clip, in a vertical frame the size of a phone screen.
function ClipFrame({ locale }: { locale: Locale }) {
  const { clip } = locale === "en" ? socialImagesEn : socialImagesRo;
  return (
    <figure className="mx-auto w-full max-w-[17rem] md:mx-0 lg:ml-auto">
      <div className="media-frame aspect-[9/16] shadow-frame">
        <Image src={clip.src} alt={clip.alt} fill sizes="272px" className="object-cover" />
        <span className="absolute bottom-3 left-3 z-[2] rounded-full bg-black/55 px-3 py-1.5 text-caption text-white ring-1 ring-white/20 backdrop-blur-md">
          {clip.label}
        </span>
      </div>
    </figure>
  );
}

/** `badge` marks a tour: the picture fills a cinematic frame and carries a "Demo" tag. */
function WorkImage({ projectSlug, label, locale, badge }: { projectSlug: string; label: string; locale: Locale; badge?: string }) {
  const project = (locale === "en" ? getProjectEn : getProjectRo)(projectSlug);
  if (!project) return null;
  const tour = badge !== undefined;
  return (
    <BrowserFrame label={label}>
      {/* Tours fill a cinematic frame; screenshots keep their own proportions so nothing is cut off. */}
      <div className="relative" style={{ aspectRatio: tour ? "16 / 10" : `${project.image.width} / ${project.image.height}` }}>
        <Image src={project.image.src} alt={project.image.alt} fill sizes="(min-width: 1216px) 1152px, 100vw" className="media-grade object-cover" />
        {tour && (
          <span className="absolute bottom-4 left-4 z-[2] inline-flex items-center gap-2 rounded-full bg-black/55 px-3.5 py-2 text-caption text-white ring-1 ring-white/20 backdrop-blur-md">
            <Rotate3d aria-hidden className="size-4" />
            {badge}
          </span>
        )}
      </div>
    </BrowserFrame>
  );
}

function ChatExample({ t }: { t: Copy }) {
  return (
    <BrowserFrame label={t.chat.label}>
      <div className="flex flex-col gap-3 bg-surface p-5 sm:p-8">
        {t.chat.messages.map((msg, i) => (
          <p
            key={i}
            className={`max-w-[85%] rounded-2xl px-4 py-3 text-small leading-relaxed sm:max-w-[70%] ${
              msg.from === "client" ? "self-end rounded-br-md bg-accent text-[#04121f]" : "self-start rounded-bl-md bg-surface-2 text-ink"
            }`}
          >
            <span className="sr-only">{msg.from === "client" ? t.chat.client : t.chat.bot}</span>
            {msg.text}
          </p>
        ))}
        <p className="mt-2 text-caption text-ink-3">{t.chat.note}</p>
      </div>
    </BrowserFrame>
  );
}

