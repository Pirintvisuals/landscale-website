import type { Metadata } from "next";
import { notFound } from "next/navigation";

// Any address with no page of its own lands here, so the 404 keeps the menu and footer.
export const metadata: Metadata = { title: "404 | Landscale", alternates: { canonical: null } };

export default function Missing() {
  notFound();
}
