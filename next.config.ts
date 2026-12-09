import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    root: process.cwd(),
  },
  async redirects() {
    return [
      { source: "/about", destination: "/house", permanent: true },
      { source: "/contact", destination: "/house#concept", permanent: true },
      { source: "/cart", destination: "/checkout", permanent: false },
      { source: "/checkout/:step", destination: "/checkout", permanent: false },
    ];
  },
};

export default nextConfig;
