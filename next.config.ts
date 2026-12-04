import type { NextConfig } from "next";

/* HTTPS only for two years. Vercel sends the same header; stating it here
   keeps it on any other host. No includeSubDomains or preload: those need the
   apex domain and every subdomain to be HTTPS first. */
const securityHeaders = [
  ...(process.env.NODE_ENV === "production"
    ? [{ key: "Strict-Transport-Security", value: "max-age=63072000" }]
    : []),
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
];

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,

  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
