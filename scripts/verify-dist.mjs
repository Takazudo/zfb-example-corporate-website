import assert from "node:assert/strict";
import { readFile, readdir } from "node:fs/promises";
import { resolve, sep } from "node:path";

const root = resolve("dist");
const files = await readdir(root, { recursive: true });
const html = await readFile(resolve(root, "index.html"), "utf8");
assert.match(html, /Northwind Studio/);
assert.doesNotMatch(html, /<script\b/i, "the static site must not hydrate");
assert.ok(!files.some((file) => /\.(?:[cm]?js)$/i.test(file)), "no client JS assets");

const styles = [...html.matchAll(/<link\b[^>]*>/gi)]
  .map(([tag]) => tag.match(/\bhref="([^"]+\.css)"/)?.[1])
  .filter(Boolean);
assert.ok(styles.length > 0, "a stylesheet must be linked");
const css = (await Promise.all(styles.map(async (href) => {
  assert.match(href, /^\/assets\/styles-[^/]+\.css$/);
  const path = resolve(root, href.slice(1));
  assert.ok(path.startsWith(root + sep));
  return readFile(path, "utf8");
}))).join("\n");
assert.match(css, /--color-ink\s*:/, "authored global tokens survive");
assert.match(css, /\.[\w-]+_hero\b/, "scoped module styles survive");
assert.doesNotMatch(css, /tw-|--tw|@layer/, "no generated utility/reset layers");

// notFoundHandling: "404-page" in cloudflare.config.ts serves this file for unknown paths.
const notFound = await readFile(resolve(root, "404.html"), "utf8");
assert.match(notFound, /Page not found/);
assert.doesNotMatch(notFound, /<script\b/i, "the 404 page must not hydrate");

const ids = new Set([...html.matchAll(/\bid="([^"]+)"/g)].map(([, id]) => id));
const classes = new Set();
for (const page of [html, notFound]) {
  for (const [, value] of page.matchAll(/\bclass="([^"]*)"/g))
    for (const name of value.split(/\s+/)) if (name) classes.add(name);
  const pageIds = new Set([...page.matchAll(/\bid="([^"]+)"/g)].map(([, id]) => id));
  for (const [, target] of page.matchAll(/\bhref="#([^"]+)"/g)) {
    assert.ok(pageIds.has(target), `missing navigation target #${target}`);
  }
  for (const [, target] of page.matchAll(/\bhref="\/#([^"]+)"/g)) {
    assert.ok(ids.has(target), `missing home page target /#${target}`);
  }
}
for (const name of classes) {
  const escaped = name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  assert.match(css, new RegExp(`\\.${escaped}(?![\\w-])`), `missing style for ${name}`);
}
assert.ok(!(await readdir(".")).some((file) => /^zfb-tailwind-entry-.*\.css$/.test(file)));
console.log(`Static output passed: ${classes.size} styled classes, valid anchors, authored CSS, zero JS.`);
