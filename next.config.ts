import type { NextConfig } from "next";

/** Prod tema statikleri — qr-service STORAGE_PUBLIC_BASE_URL ile aynı kök. */
const THEME_STORAGE_PUBLIC_BASE =
  process.env.PRODUCT_IMAGES_PUBLIC_BASE?.trim().replace(/\/$/, "") ||
  "https://images.algorycode.com/qr-product-images";

const nextConfig: NextConfig = {
  output: "standalone",
  async redirects() {
    return [
      {
        source: "/menu/menu-assets/themes/:theme/v1/:file",
        destination: `${THEME_STORAGE_PUBLIC_BASE}/themes/:theme/v1/:file`,
        permanent: false,
      },
      {
        source: "/menu-assets/themes/:theme/v1/:file",
        destination: `${THEME_STORAGE_PUBLIC_BASE}/themes/:theme/v1/:file`,
        permanent: false,
      },
      {
        source: "/menu/:publicId/content",
        destination: "/menu/:publicId",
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
