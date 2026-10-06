import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  async redirects() {
    return [
      {
        source: "/menu/:publicId/content",
        destination: "/menu/:publicId",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
