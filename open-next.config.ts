import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

export default {
  // Semua halaman statis, jadi cukup dilayani dari aset tanpa penyimpanan tambahan.
  ...defineCloudflareConfig({ incrementalCache: staticAssetsIncrementalCache }),
  // `npm run build` menjalankan OpenNext (itu yang dipanggil Cloudflare), jadi OpenNext harus memanggil Next langsung.
  buildCommand: "npx next build",
};
