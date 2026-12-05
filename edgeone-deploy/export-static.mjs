import { rename, rm, readFile, stat } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";

const deployDirectory = path.dirname(fileURLToPath(import.meta.url));
const sourceDirectory = path.resolve(deployDirectory, "..", "edgeone-export-v1");
const outputDirectory = path.join(deployDirectory, "dist");

await rm(outputDirectory, { recursive: true, force: true });
// Both paths live in the same project. Move the generated directory instead of
// duplicating hundreds of megabytes before EdgeOne copies its build output.
await rename(sourceDirectory, outputDirectory);

// Validate the actual deployment directory, not just the application build.
const release = JSON.parse(await readFile(path.join(outputDirectory, "release.json"), "utf8"));
for (const locale of release.publicLanguages) {
  const prefix = locale === "en" ? "" : `${locale}/`;
  const language = locale === "zh" ? "zh-CN" : locale;
  for (const page of ["", "products/", "products/bq018/", "request-quote/"]) {
    const html = await readFile(path.join(outputDirectory, prefix, page, "index.html"), "utf8");
    if (!html.includes(`<html lang="${language}">`)) throw new Error(`Deployment language mismatch: ${prefix}${page}`);
    for (const asset of html.matchAll(/(?:src|href)="(\/assets\/[^"?#]+)[^" ]*"/g)) {
      if (!(await stat(path.join(outputDirectory, asset[1]))).isFile()) throw new Error(`Missing deployment asset: ${asset[1]}`);
    }
  }
}
console.log(`Verified deployment output for ${release.publicLanguages.join(", ")} (${release.releaseId})`);

// Free intermediate Vite build output before EdgeOne copies dist/ into .edgeone/assets on /dev/shm.
const projectRoot = path.resolve(deployDirectory, "..");
await rm(path.join(projectRoot, "dist"), { recursive: true, force: true });
if (deployDirectory.startsWith("/dev/shm/")) {
  // Inside EdgeOne's ephemeral /dev/shm container, remove duplicated source assets and git objects
  // once dist/ is verified so EdgeOne has ample tmpfs headroom for asset copy and function bundling.
  await rm(path.join(projectRoot, "public"), { recursive: true, force: true });
  await rm(path.join(projectRoot, ".git"), { recursive: true, force: true });
}

console.log(outputDirectory);
