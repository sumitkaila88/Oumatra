import type { Metadata } from "next";
import { serviceName, siteConfig } from "@/lib/site";
import { root } from "./model";

export function serviceMetadata(path: string, section: string, description: string): Metadata {
  const title = [serviceName, section].filter(Boolean).join(" ");
  const url = root + path;
  const social = {
    title: title + " | " + siteConfig.name,
    description,
    images: ["/brand/social/oumatra-social-avatar.png"],
  };
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { ...social, siteName: siteConfig.name, url, type: "website" },
    twitter: { ...social, card: "summary" },
  };
}
