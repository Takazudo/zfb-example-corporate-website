import { defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "zfb-example-corporate-website",
    compatibilityDate: "2024-12-01",
    workersDev: true,
    previewUrls: true,
    assets: { notFoundHandling: "404-page" },
    // Keep the old host live until the new domain is verified.
    domains: ["zfb-example-corporate-website.zudolab.dev", "zfb-example-corporate-website.takazudomodular.com"],
  },
});
