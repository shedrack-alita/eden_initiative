import assert from "node:assert/strict";

const origin = "https://edenisd.org";

async function get(url) {
  const response = await fetch(url, { redirect: "manual", signal: AbortSignal.timeout(15000) });
  assert.equal(response.status, 200, url + " must return 200");
  return response;
}

for (const start of ["http://edenisd.org/", "https://www.edenisd.org/"]) {
  const response = await fetch(start, { redirect: "manual", signal: AbortSignal.timeout(15000) });
  assert([301, 308].includes(response.status), "Expected permanent redirect from " + start);
  assert.equal(response.headers.get("location"), origin + "/", "Incorrect redirect from " + start);
}

const home = await get(origin + "/");
const html = await home.text();
const header = (key) => home.headers.get(key) ?? "";
assert.match(header("strict-transport-security"), /max-age=[1-9]/);
assert.match(header("content-security-policy"), /frame-ancestors 'none'/);
assert.equal(header("x-content-type-options"), "nosniff");
assert.equal(header("x-frame-options"), "DENY");
assert.match(html, /http-equiv="Content-Security-Policy"[^>]+sha256-/i);
assert(!/name="robots"[^>]*noindex/i.test(html), "Production homepage has noindex");
assert((await (await get(origin + "/robots.txt")).text()).includes(origin + "/sitemap.xml"));
const sitemap = await (await get(origin + "/sitemap.xml")).text();
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
assert(urls.includes(origin + "/") && urls.includes(origin + "/about/"));
for (const url of urls) {
  assert.equal(new URL(url).origin, origin);
  const page = url === origin + "/" ? html : await (await get(url)).text();
  assert(page.includes('rel="canonical" href="' + url + '"'), "Check routing for " + url);
}
console.log("Production redirects, headers and " + urls.length + " canonical pages passed.");
