import createMDX from "@next/mdx";
import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  pageExtensions: ["ts", "tsx", "mdx"],
  // CSS in the HTML: no stylesheet request holds the first paint (most visitors are new)
  experimental: { inlineCss: true },
  // the API now lives in the Fold case study
  redirects: async () => [
    {
      source: "/:locale(pt|en|es)/projects/finance-api",
      destination: "/:locale/projects/fold",
      permanent: true,
    },
  ],
};

// Plugins by name: Turbopack only takes serializable options.
const withMDX = createMDX({ options: { remarkPlugins: ["remark-gfm"] } });

export default createNextIntlPlugin("./src/i18n/request.ts")(withMDX(nextConfig));
