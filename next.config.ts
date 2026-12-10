import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    return {
      beforeFiles: [
        { source: "/", destination: "/index.html" },
        { source: "/impressum", destination: "/impressum.html" },
        { source: "/datenschutz", destination: "/datenschutz.html" },
        { source: "/akute-hilfe", destination: "/akute-hilfe.html" },
      ],
    };
  },
};

export default nextConfig;
