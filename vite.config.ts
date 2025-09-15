// vite.config.ts
import { defineConfig } from "vite";
import { resolve, join, relative } from "path";
import fs from "fs";

const rootDir = resolve(process.cwd(), "client/views");
const publicDir = resolve(process.cwd(), "public");

function walkHtml(dir: string, acc: string[] = []) {
  for (const name of fs.readdirSync(dir)) {
    const p = join(dir, name);
    const stat = fs.statSync(p);
    if (stat.isDirectory()) {
      if (name === "partials") continue; // 排除 partials
      walkHtml(p, acc);
    } else if (name.endsWith(".html") && !name.startsWith("_")) {
      acc.push(p);
    }
  }
  return acc;
}

const files = walkHtml(rootDir);

const input = Object.fromEntries(
  files.map((absPath) => {
    const rel = relative(rootDir, absPath)
      .replace(/\\/g, "/")
      .replace(/\.html$/, "");
    return [rel, absPath];
  })
);

export default defineConfig({
  root: rootDir,
  publicDir,
  build: {
    outDir: "../../dist/client",
    emptyOutDir: true,
    rollupOptions: { input },
  },
  resolve: {
    extensions: [".ts", ".js"],
  },
});
