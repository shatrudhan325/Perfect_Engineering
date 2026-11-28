import type { NextConfig } from "next";

const production = process.env.NODE_ENV === "production";
const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  ...(production ? [{ key: "Strict-Transport-Security", value: "max-age=31536000" }] : []),
  {
    key: "Content-Security-Policy",
    value: [
      "default-src 'self'",
      "base-uri 'self'",
      "form-action 'self'",
      "frame-ancestors 'none'",
      "object-src 'none'",
      "img-src 'self' data: blob:",
      "font-src 'self'",
      "style-src 'self' 'unsafe-inline'",
      `script-src 'self' 'unsafe-inline'${production ? "" : " 'unsafe-eval'"} https://va.vercel-scripts.com`,
      `connect-src 'self'${production ? "" : " ws: wss:"} https://vitals.vercel-insights.com`,
      "frame-src 'self' https://www.google.com https://maps.google.com",
    ].join("; "),
  },
];

const config: NextConfig = {
  poweredByHeader: false,
  images: {
    formats: ["image/webp"],
    minimumCacheTTL: 2678400,
    qualities: [75, 85],
    deviceSizes: [360, 480, 640, 768, 960, 1200, 1440, 1920],
  },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      {
        source: "/documents/perfect-engineering-company-profile.pdf",
        headers: [{ key: "Content-Disposition", value: 'inline; filename="perfect-engineering-company-profile.pdf"' }],
      },
    ];
  },
};

export default config;
