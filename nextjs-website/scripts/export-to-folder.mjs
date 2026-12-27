/**
 * Exports the site as plain files that live in a folder of another website.
 *
 *   node scripts/export-to-folder.mjs /notes https://site.example ../../other-website/public/notes
 *
 * Works on a temporary copy, so the source files are never changed.
 */
import { execFileSync } from "node:child_process";
import { cpSync, mkdtempSync, readdirSync, readFileSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import { basename, join, resolve } from "node:path";

const [base, siteUrl, target] = process.argv.slice(2);
if (!/^\/[\w-]+$/.test(base ?? "") || !siteUrl || !target) {
  console.error("Usage: node scripts/export-to-folder.mjs /folder https://site.example <target folder>");
  process.exit(1);
}
const out = resolve(target);
if (basename(out) !== base.slice(1)) throw new Error(`The target folder must be called ${base.slice(1)}`);

const root = resolve(import.meta.dirname, "..");
const work = mkdtempSync(join(root, ".export-"));
try {
  for (const name of ["src", "public", "package.json", "next.config.mjs", "postcss.config.mjs", "jsconfig.json"])
    cpSync(join(root, name), join(work, name), { recursive: true });
  symlinkSync(join(root, "node_modules"), join(work, "node_modules"));

  // Next.js adds the folder to page links by itself, but not to pictures and fonts.
  for (const file of readdirSync(join(work, "src"), { recursive: true })) {
    if (!/\.(jsx?|css)$/.test(file)) continue;
    const path = join(work, "src", file);
    const text = readFileSync(path, "utf8");
    writeFileSync(path, text.replace(/(["'`(])\/(images|fonts)\//g, `$1${base}/$2/`));
  }

  execFileSync("node", [join(root, "node_modules/next/dist/bin/next"), "build"], {
    cwd: work,
    stdio: "inherit",
    env: { ...process.env, BASE_PATH: base, SITE_URL: siteUrl },
  });
  slimPages(join(work, "out"));
  fetchAhead(join(work, "out"));
  rmSync(out, { recursive: true, force: true });
  cpSync(join(work, "out"), out, { recursive: true });
  console.log(`Exported to ${out}`);
} finally {
  rmSync(work, { recursive: true, force: true });
}

/**
 * Next.js repeats all styles inside the data of every page, although the page already has them in its <style> tag.
 * Taking the repeats out makes opening and switching pages much faster. The <style> tag itself stays.
 */
function slimPages(folder) {
  const chunks = join(folder, "_next/static/chunks");
  const styles = readdirSync(chunks)
    .filter((file) => file.endsWith(".css"))
    .map((file) => readFileSync(join(chunks, file), "utf8"));
  let removed = 0;
  for (const file of readdirSync(folder, { recursive: true })) {
    if (!/\.(html|txt)$/.test(file)) continue;
    const path = join(folder, file);
    let text = readFileSync(path, "utf8");
    for (const css of styles) {
      // In page data a text is written as T<length in bytes, hexadecimal>,<text>. Leave a text of one space.
      const start = `T${Buffer.byteLength(css).toString(16)},`;
      const asString = JSON.stringify(css).slice(1, -1).replaceAll(">", "\\u003e").replaceAll("<", "\\u003c");
      const inHtml = `${start}"])</script><script>self.__next_f.push([1,"${asString.replaceAll("&", "\\u0026")}`;
      for (const repeat of [start + css, inHtml]) {
        const parts = text.split(repeat);
        removed += parts.length - 1;
        text = parts.join("T1, ");
      }
    }
    writeFileSync(path, text);
  }
  if (!removed) console.warn("No repeated styles found: Next.js may write its page data differently now");
}

/** Lets the browser quietly download the code and fonts of the other pages while it has nothing else to do. */
function fetchAhead(folder) {
  const fonts = ["hanken-grotesk-400", "hanken-grotesk-600", "jetbrains-mono-500"];
  const pages = readdirSync(folder, { recursive: true })
    .filter((file) => file.endsWith(".html") && !/404|_not-found/.test(file))
    .map((file) => {
      const path = join(folder, file);
      const html = readFileSync(path, "utf8");
      return { path, html, scripts: [...html.matchAll(/<script src="([^"]+)"/g)].map((match) => match[1]) };
    });
  const all = [...new Set(pages.flatMap((page) => page.scripts))];
  for (const { path, html, scripts } of pages) {
    const links = [
      ...all.filter((src) => !scripts.includes(src)).map((src) => `<link rel="prefetch" as="script" href="${src}"/>`),
      ...fonts.map((f) => `<link rel="prefetch" as="font" crossorigin="" href="${base}/fonts/${f}.woff2"/>`),
    ];
    writeFileSync(path, html.replace("</head>", `${links.join("")}</head>`));
  }
}
