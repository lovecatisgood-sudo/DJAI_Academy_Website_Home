import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/tools",
  trailingSlash: true,
  images: { unoptimized: true },
  turbopack: {
    root: process.cwd(),
    // Conversions run in the browser. Use the same workbook entry during
    // static export so it never bundles the Node stream reader or its S3 client.
    resolveAlias: { exceljs: "exceljs/dist/exceljs.min.js" }
  }
};

export default nextConfig;
