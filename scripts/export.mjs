import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { copyFileSync, existsSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const root = "out";
const read = (file) => readFileSync(join(root, file), "utf8");
const urls = new Set([...read("sitemap.xml").matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]));
assert(urls.has("https://edenisd.org/"), "Missing canonical homepage in sitemap");
const titles = new Set();
const descriptions = new Set();
const pages = new Set();

// Next emits inline bootstrap data unique to each static document. Generate
// hashes from the final bytes, including the error pages, on every build.
function protect(html) {
  html = html.replace(/<meta http-equiv="Content-Security-Policy" content="[^"]*"\/>/i, "");
  const hashes = new Set();
  for (const [, code] of html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi)) {
    if (!code) continue;
    const hash = createHash("sha256").update(code.replace(/\r\n?/g, "\n")).digest("base64");
    hashes.add("'sha256-" + hash + "'");
  }
  const policy = [
    "default-src 'none'",
    "script-src 'self' " + [...hashes].join(" "),
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data:",
    "font-src 'self'",
    "connect-src 'self'",
    "form-action 'none'",
    "base-uri 'none'",
    "object-src 'none'",
  ].join("; ");
  const charset = /<head><meta charset="utf-8"\s*\/?>/i;
  assert(charset.test(html), "Missing early UTF-8 declaration");
  return html.replace(charset, '$&<meta http-equiv="Content-Security-Policy" content="' + policy + '"/>');
}

for (const file of readdirSync(root, { recursive: true })) {
  if (!file.endsWith(".html")) continue;
  const html = read(file);
  const route = "/" + file.replaceAll("\\", "/").replace(/index\.html$/, "");
  const url = "https://edenisd.org" + route;
  const markup = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "");
  for (const [, sources] of markup.matchAll(/\s(?:image)?srcset="([^"]+)"/gi)) {
    for (const source of sources.split(",")) {
      const [path] = source.trim().split(/\s+/);
      assert(existsSync(join(root, path)), "Missing responsive image " + path);
    }
  }
  if (!["/404.html", "/404/", "/_not-found/"].includes(route)) {
    assert(urls.has(url), "Missing sitemap URL " + url);
    pages.add(url);
    assert(markup.includes('<link rel="canonical" href="' + url + '"'), "Canonical mismatch " + url);
    assert(markup.includes('<meta property="og:url" content="' + url + '"'), "Sharing URL mismatch " + url);
    assert.equal(markup.match(/<h1\b/g)?.length, 1, "Expected one H1 at " + url);
    const title = markup.match(/<title>([^<]+)<\/title>/)?.[1];
    const description = markup.match(/<meta name="description" content="([^"]+)"/)?.[1];
    assert(title && !titles.has(title), "Missing or repeated title at " + url);
    assert(description && !descriptions.has(description), "Missing or repeated description at " + url);
    titles.add(title);
    descriptions.add(description);
  }

  for (const [, link] of html.matchAll(/\s(?:href|src)="([^"]+)"/gi)) {
    if (!link.startsWith("/") && !link.startsWith("#")) continue;
    const target = new URL(link, url);
    const path = decodeURIComponent(target.pathname);
    const local = path.endsWith("/") ? path + "index.html" : path;
    assert(existsSync(join(root, local)), "Broken link " + link + " on " + route);
    if (target.hash) {
      assert(read(local).includes('id="' + target.hash.slice(1) + '"'), "Missing anchor " + link);
    }
  }
  writeFileSync(join(root, file), protect(html));
}
assert.deepEqual(pages, urls, "Sitemap contains unbuilt routes");
assert(existsSync("out/optimized/share.jpg"));
assert(existsSync("out/robots.txt"));
copyFileSync("scripts/hostinger.htaccess", "out/.htaccess");
console.log("Verified " + pages.size + " public pages and installed static security policies.");
