import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  async redirects() {
    return [
      {
        source: "/menu/:publicId",
        destination: "/:publicId",
        permanent: true,
      },
      {
        source: "/menu/:publicId/content",
        destination: "/:publicId/menu",
        permanent: true,
      },
      {
        source: "/:publicId/content",
        destination: "/:publicId/menu",
        permanent: true,
      },
      {
        source: "/menu-templates/petek-waffle/:path*",
        destination: "/themes/premium/petek-waffle/:path*",
        permanent: false,
      },
      {
        source: "/menu-templates/vens-coffee/:path*",
        destination: "/themes/premium/vens-coffee/:path*",
        permanent: false,
      },
      {
        source: "/menu-templates/:theme/:path*",
        destination: "/themes/free/:theme/:path*",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
