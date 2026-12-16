"use client"; // Error boundaries must be Client Components.

import { ErrorView } from "@/components/error-view";

export default function ErrorPage({ retry }: { error: unknown; retry: () => void }) {
  return <ErrorView locale="en" retry={retry} />;
}
