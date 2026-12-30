import type { NextConfig } from "next";

const isProd = process.env.NODE_ENV === "production";
const repoBasePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  ...(process.env.NEXT_PUBLIC_PAGES === "true" ? { output: "export" as const } : {}),
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  basePath: isProd && repoBasePath ? repoBasePath : "",
  assetPrefix: isProd && repoBasePath ? repoBasePath : undefined,
  poweredByHeader: false,
  reactStrictMode: true,
};

export default nextConfig;
