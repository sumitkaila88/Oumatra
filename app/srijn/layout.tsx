import type { Metadata } from "next";
import { Selection } from "./selection";
import "./concept.css";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <main className="ts" id="main-content" tabIndex={-1}>
      <Selection>{children}</Selection>
    </main>
  );
}
