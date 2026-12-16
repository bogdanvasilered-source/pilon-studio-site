import { notFound } from "next/navigation";

// Any address that has no page of its own: the 404 of this language, inside its header and footer.
export const dynamic = "force-static";

export default function UnknownPage() {
  notFound();
}
