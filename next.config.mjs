/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      {
        source: "/services/ai-lead-generation",
        destination: "/services/ai-estimator",
        permanent: true,
      },
      // Hungarian contractor pages moved to Hungarian URLs (2026-12-06)
      { source: "/hu/services/tender-review", destination: "/hu/kiiras-ellenorzes", permanent: true },
    ];
  },
};

export default nextConfig;
