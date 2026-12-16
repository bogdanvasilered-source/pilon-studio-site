import Image from "next/image";
import Link from "next/link";

// One piece of work in a list of cards: picture, what it is (client, own product or demo),
// title and one sentence. The whole card is the link.
export function WorkCard({
  href,
  image,
  label,
  title,
  summary,
}: {
  href: string;
  image: { src: string; alt: string };
  /** Says plainly what this is: "Gofman Estate · client", "Tur 360° · demo". */
  label: string;
  title: string;
  summary: string;
}) {
  return (
    <Link href={href} className="group block rounded-[var(--radius-frame)] transition-opacity duration-150 active:opacity-80">
      <div className="media-frame aspect-[4/3]">
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes="(min-width: 768px) 33vw, 100vw"
          className="media-grade object-cover object-left-top transition-transform duration-500 ease-[var(--ease-out-soft)] group-hover:scale-[1.02]"
        />
      </div>
      <p className="mt-5 text-caption text-ink-3">{label}</p>
      <h3 className="link-quiet-group mt-1.5 text-heading">{title}</h3>
      <p className="mt-2 max-w-[44ch] text-ink-2">{summary}</p>
    </Link>
  );
}
