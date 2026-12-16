import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

// Every page is prerendered at build time, so the read-only static-assets cache is enough:
// no R2 bucket, queue or tag cache (and no extra cost). Cache interception stays off because
// it does not work with Partial Prerendering, which Cache Components uses.
export default defineCloudflareConfig({
  incrementalCache: staticAssetsIncrementalCache,
});
