import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  { key: "Content-Security-Policy", value: [
    "default-src 'self'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
    "object-src 'none'",
    "img-src 'self' data: blob:",
    "font-src 'self' data:",
    "style-src 'self' 'unsafe-inline'",
    "script-src 'self' 'unsafe-inline' 'wasm-unsafe-eval'",
    "connect-src 'self' blob:" + (process.env.NODE_ENV === "development" ? " ws: wss:" : ""),
    "worker-src 'self' blob:",
    "manifest-src 'self'",
  ].join("; ") },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    // All hardware photography is local under public/images and served through
    // the optimizer as same-origin /_next/image URLs. No remote hosts needed.
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 2678400,
    qualities: [75, 82],
  },
  experimental: {
    workerThreads: true,
    // Next 16 defaults to spawning the TypeScript CLI. Some sandboxed and
    // containerised hosts deny that spawn; the in-process compiler API gives
    // the same diagnostics without a child process.
    useTypeScriptCli: false,
  },
  async headers() {
    return [
      { source: "/(.*)", headers: securityHeaders },
      {
        source: "/models/fast/:asset.glb",
        has: [{ type: "query", key: "v", value: "[0-9a-f]{12}" }],
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
    ];
  },
};

export default nextConfig;