/** @type {import('next').NextConfig} */
const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
];

// Backend the "/api/*" proxy forwards to (server-side only, no trailing slash, no "/api").
const BACKEND_URL = (
  process.env.BACKEND_URL ||
  process.env.NEXT_PUBLIC_API_URL ||
  (process.env.NODE_ENV === "production"
    ? "https://mentorship-platform-backend-v2.onrender.com"
    : "http://localhost:5000")
)
  .replace(/\/+$/, "")
  .replace(/\/api$/, "");

const nextConfig = {
  poweredByHeader: false,
  // The landing site now lives at the root. Keep old /landing links and bookmarks working.
  async redirects() {
    return [
      { source: "/landing", destination: "/", permanent: true },
      { source: "/landing/:path*", destination: "/:path*", permanent: true },
    ];
  },

  // Same-origin API proxy: the browser calls /api/... on this site, Next forwards it to the backend.
  async rewrites() {
    return [{ source: "/api/:path*", destination: `${BACKEND_URL}/api/:path*` }];
  },

  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      // The service worker file itself must never be cached, or updates would not reach people.
      {
        source: "/sw.js",
        headers: [
          { key: "Cache-Control", value: "no-cache, no-store, must-revalidate" },
          { key: "Service-Worker-Allowed", value: "/" },
        ],
      },
    ];
  },

  // The React Compiler runs Babel over every file, which makes `next dev` noticeably slower.
  // Keep it for production builds only.
  reactCompiler: process.env.NODE_ENV === "production",

  experimental: {
    // Only pull in the icons/helpers that are actually used instead of whole barrel files.
    optimizePackageImports: [
      "lucide-react",
      "react-icons/fa",
      "date-fns",
      "recharts",
      "@base-ui/react",
    ],
  },
};

export default nextConfig;
