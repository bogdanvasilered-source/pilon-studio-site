import Link from "next/link";
import { ArrowUpRight, ChevronRight } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";
import { common as en } from "@/content/en/ui";
import { common as ro } from "@/content/ro/ui";
import type { Locale } from "@/lib/i18n";

type Variant = "primary" | "quiet" | "text";

// `.btn`, `.btn-primary`, `.btn-quiet` and `.link-quiet` live in globals.css, so every filled
// button on the site (links, the form's submit, the retry button) is the same one.
const styles: Record<Variant, string> = {
  // The one filled action on a screen.
  primary: "btn btn-primary",
  quiet: "btn btn-quiet",
  text: "group link-quiet inline-flex min-h-12 items-center gap-1 text-base font-medium text-accent hover:text-[#5cb8ff]",
};

type Props = Omit<ComponentProps<typeof Link>, "className"> & {
  variant?: Variant;
  className?: string;
  children: ReactNode;
};

export function ButtonLink({ variant = "primary", className = "", children, ...props }: Props) {
  return (
    <Link className={`${styles[variant]} ${className}`} {...props}>
      {children}
      {variant === "text" && (
        <ChevronRight aria-hidden className="size-4 shrink-0 transition-transform duration-150 ease-out group-hover:translate-x-1" />
      )}
    </Link>
  );
}

export function ExternalTextLink({
  href,
  children,
  className = "",
  locale = "ro",
}: {
  href: string;
  children: ReactNode;
  className?: string;
  locale?: Locale;
}) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={`${styles.text} ${className}`}>
      {children}
      <span className="sr-only">{(locale === "en" ? en : ro).newTab}</span>
      <ArrowUpRight
        aria-hidden
        className="size-4 shrink-0 transition-transform duration-150 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
      />
    </a>
  );
}
