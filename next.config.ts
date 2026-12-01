import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    // Book a call now lives on the home page.
    return [{ source: "/schedule-call", destination: "/#call", permanent: true }];
  },
};

export default nextConfig;
