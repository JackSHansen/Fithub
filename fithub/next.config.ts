import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
  // Videresend /images til API-serveren (port 3000), så relative billed-URL'er fra API'et virker
  async rewrites() {
    return [
      {
        source: "/images/:path*",
        destination: `${process.env.NEXT_PUBLIC_API_URL}/images/:path*`,
      },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: "http",
        hostname: "localhost",
        port: "3000",
        pathname: "/**",
      },
      {
        protocol: "http",
        hostname: "127.0.0.1",
        port: "3000",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
