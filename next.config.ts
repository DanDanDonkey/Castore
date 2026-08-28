import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/impact",
        destination: "/capabilities",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
