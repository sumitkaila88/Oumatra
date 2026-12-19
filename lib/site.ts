export type SocialPlatform = "linkedin" | "instagram" | "x" | "youtube";

const socialLinks: Record<SocialPlatform, string | null> = {
  linkedin: null,
  instagram: null,
  x: null,
  youtube: null,
};

export const siteConfig = {
  name: "OUMATRA",
  url: "https://oumatra.com",
  contactEmail: "founders@oumatra.com",
  products: {
    klans: "https://klans.app/",
    memry: "https://memry.homes/",
  },
  socialLinks,
} as const;

export const conceptName = "Technology subscriptions"; // Working label pending founder review

export const primaryNavigation = [
  ["About", "/about"],
  ["Products", "/products"],
  ["Studio", "/studio"],
  [conceptName, "/technology-subscriptions"],
  ["Contact", "/contact"],
] as const;

export const legalNavigation = [
  ["Privacy", "/privacy"],
  ["Terms", "/terms"],
] as const;
