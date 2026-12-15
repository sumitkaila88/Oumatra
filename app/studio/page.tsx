import type { Metadata } from "next";
import { Studio } from "@/components/studio";

export const metadata: Metadata = {
  title: "Studio",
  description: "Explore OUMATRA Studio’s design and development services and our work for Spinecia Rehab.",
  alternates: { canonical: "/studio" },
};

export default function StudioPage() {
  return <main id="main-content" tabIndex={-1}><Studio standalone /></main>;
}
