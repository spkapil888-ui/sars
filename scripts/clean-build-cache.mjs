import { rmSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(fileURLToPath(new URL(".", import.meta.url)), "..");

for (const target of [".next/cache", "tsconfig.tsbuildinfo"]) {
  try {
    rmSync(join(root, target), { recursive: true, force: true, maxRetries: 3, retryDelay: 100 });
  } catch {
    // Ignore busy locks if dev server is actively writing
  }
}
