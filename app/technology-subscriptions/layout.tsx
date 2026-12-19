import type { Metadata } from "next";
import Link from "next/link";
import { conceptName } from "@/lib/site";
import { root } from "./model";
import { Selection } from "./selection";
import "./concept.css";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
  description:
    "Explore a proposed subscription for original websites, business software and ongoing support. Founder review only.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <main className="ts" id="main-content" tabIndex={-1}>
      <nav className="subnav" aria-label="Concept preview">
        <Link href={root}>{conceptName} · V2</Link>
        <Link href={root + "#builder"}>Pricing</Link>
        <Link href={root + "/rfp"}>Prepare a brief</Link>
        <Link href={root + "/guide"}>Service guide</Link>
      </nav>
      <Selection>{children}</Selection>
    </main>
  );
}
