import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    // Old links from the July 2026 webinar. Query strings such as ?src= are kept.
    return [{ source: "/webinar/register", destination: "/", permanent: false }];
  },
};

export default nextConfig;
