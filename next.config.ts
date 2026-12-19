import type { NextConfig } from "next";

const isProduction = process.env.NODE_ENV === "production";

const contentSecurityPolicy = [
  "default-src 'self'",
  "base-uri 'self'",
  "font-src 'self' data:",
  "form-action 'self'",
  "frame-ancestors 'none'",
  "img-src 'self' data: blob:",
  "object-src 'none'",
  `script-src 'self' 'unsafe-inline'${isProduction ? "" : " 'unsafe-eval'"}`,
  "style-src 'self' 'unsafe-inline'",
  `connect-src 'self'${isProduction ? "" : " ws: wss:"}`,
  ...(isProduction ? ["upgrade-insecure-requests"] : []),
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  { key: "Cross-Origin-Resource-Policy", value: "same-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  ...(isProduction
    ? [{ key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" }]
    : []),
  { key: "X-Content-Type-Options", value: "nosniff" },
] as const;

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async redirects() {
    return [
      { source: "/companies", destination: "/products", permanent: true },
      ...["/technology-subscriptions", "/technology-subscriptions/rfp", "/technology-subscriptions/guide", "/srijn/rfp", "/srijn/guide"].map((source) => ({
        source,
        destination: "/srijn",
        permanent: true,
      })),
    ];
  },
  async headers() {
    const headers = [...securityHeaders];
    return [{
      source: "/(.*)",
      headers: process.env.VERCEL_ENV === "preview"
        ? [...headers, { key: "X-Robots-Tag", value: "noindex, nofollow" }]
        : headers,
    }];
  },
};

export default nextConfig;
