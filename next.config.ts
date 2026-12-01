import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // Book a call lives on the home page.
      { source: "/schedule-call", destination: "/#call", permanent: true },
      // Post-purchase page moved to /start.
      { source: "/thank-you", destination: "/start", permanent: true },
    ];
  },
};

export default nextConfig;
