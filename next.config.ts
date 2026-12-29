import type { NextConfig } from "next";
import { dentalHosts } from "./src/lib/dental-office";

const nextConfig: NextConfig = {
  images: { unoptimized: true },
  // En el dominio propio de Dental Office la raíz es su landing. Van en beforeFiles
  // porque "/" ya existe como página.
  async rewrites() {
    return {
      beforeFiles: dentalHosts().flatMap((host) =>
        [
          ["/", "/dental-office"],
          ["/robots.txt", "/dental-office/robots.txt"],
          ["/sitemap.xml", "/dental-office/sitemap.xml"],
        ].map(([source, destination]) => ({
          source,
          destination,
          has: [{ type: "host" as const, value: host }],
        })),
      ),
      afterFiles: [],
      fallback: [],
    };
  },
};

export default nextConfig;
