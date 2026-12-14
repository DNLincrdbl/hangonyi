import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // A régi WordPress-oldal címei az új oldalakra mutatnak
  async redirects() {
    const map: [string, string][] = [
      ["/etterem-2", "/etterem"],
      ["/etterem/informacio", "/kapcsolat"],
      ["/etterem-hazirend-2", "/hazirend"],
      ["/vendeghaz-hazirend", "/hazirend"],
      ["/begyero", "/etterem"],
      ["/minigazdasag", "/kamrakincsek"],
      ["/friss-infromaciok", "/"],
      ["/tevekenysegeink", "/etterem"],
      ["/szoba-foglalas", "/vendeghaz"],
      ["/links/etlap", "/etlap"],
      ["/programok", "/kornyek"],
      ["/programok/:slug*", "/kornyek"],
      ["/Benedektura", "/tortenetunk"],
    ];
    return map.map(([source, destination]) => ({ source, destination, permanent: true }));
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
