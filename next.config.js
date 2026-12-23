/** @type {import('next').NextConfig} */
const nextConfig = {
  // Real, pre-rendered HTML per route. Trailing slash matches the URL blueprint.
  trailingSlash: true,
  reactStrictMode: true,
  poweredByHeader: false,
  async redirects() {
    // Canonical host is www. 301-redirect the apex domain to avoid duplicate content.
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "portaldebodegas.cl" }],
        destination: "https://www.portaldebodegas.cl/:path*",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};

module.exports = nextConfig;
