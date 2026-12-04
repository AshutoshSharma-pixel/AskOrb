import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Self-contained server build for the Docker image (Cloud Run).
  output: "standalone",
  transpilePackages: ["three"],
  // Swiss Ephemeris is a native module; keep it out of the bundle and ship its data files with every API route.
  serverExternalPackages: ["sweph", "@google-cloud/firestore"],
  outputFileTracingIncludes: { "/api/**": ["./ephe/**"] },
  async redirects() {
    return [{ source: "/blog/teeth-falling-out-dream-meaning", destination: "/dreams/dream-about-teeth-falling-out", permanent: true }];
  },
};

export default nextConfig;
