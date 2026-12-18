import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  async redirects() {
    return [
      { source: "/en/:path*", destination: "/:path*", permanent: true },
      { source: "/fr/:path*", destination: "/ca/fr/:path*", permanent: true },
      { source: "/productx5", destination: "/tc-100", statusCode: 301 },
      { source: "/cordless-stick-vaccum", destination: "/vacuums", statusCode: 301 },
      { source: "/cordless-stick-vaccum-1", destination: "/vacuums", statusCode: 301 },
      { source: "/home-1-1", destination: "/", statusCode: 301 },
      { source: "/aboutus-1", destination: "/aboutus", statusCode: 301 },
      { source: "/terms-and-conditions-1", destination: "/terms-and-conditions", statusCode: 301 },
      { source: "/product-registration-form-1", destination: "/customer-care", statusCode: 301 },
      { source: "/product-registration-form-2", destination: "/customer-care", statusCode: 301 },
      { source: "/support-tc-100", destination: "/customer-care", statusCode: 301 },
      { source: "/customer-care-1", destination: "/customer-care", statusCode: 301 },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

const withNextIntl = createNextIntlPlugin();

export default withNextIntl(nextConfig);
