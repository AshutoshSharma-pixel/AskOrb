import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  transpilePackages: ["three"],
  // Swiss Ephemeris is a native module; keep it out of the bundle and ship its data files with every API route.
  serverExternalPackages: ["sweph"],
  outputFileTracingIncludes: { "/api/**": ["./ephe/**"] },
};

export default nextConfig;
