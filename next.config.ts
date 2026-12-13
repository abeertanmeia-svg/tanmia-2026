import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async headers() {
    return [{
      source: "/:path*",
      headers: [
        { key: "X-Frame-Options", value: "SAMEORIGIN" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      ],
    }];
  },
  async redirects() {
    return [
      { source: "/assistant", destination: "/dashboard/assistant", permanent: false },
      { source: "/forms", destination: "/dashboard/forms", permanent: false },
      { source: "/forms/:type", destination: "/dashboard/forms/:type", permanent: false },
      { source: "/admin", destination: "/dashboard/manage", permanent: false },
    ];
  },
};

export default nextConfig;
