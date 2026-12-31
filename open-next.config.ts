import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

// Semua halaman statis, jadi cukup dilayani dari aset tanpa penyimpanan tambahan.
export default defineCloudflareConfig({ incrementalCache: staticAssetsIncrementalCache });
