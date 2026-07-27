import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

async function render() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request("http://localhost/", { headers: { accept: "text/html" } }),
    {
      ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) },
    },
    { waitUntil() {}, passThroughOnException() {} },
  );
}

test("server-renders the Checkeat landing page", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /<title>Checkeat — Todo tu restaurante, en perfecto orden<\/title>/i);
  assert.match(html, /id="checkeat-hero-a"/);
  assert.match(html, /class="logo-strip-track"/);
  assert.match(html, /GESTIÓN GASTRONÓMICA EN TIEMPO REAL/);
  assert.match(html, /Todo tu restaurante,<br\s*\/><em>en un solo lugar\.<\/em>/);
  assert.match(html, /Controla tus ventas, inventario, costos y equipo conectados para que gestiones toda tu operación con claridad y en tiempo real\./);
  assert.match(html, /Una plataforma\./);
  assert.match(html, /Todo tu restaurante\./);
  assert.match(html, /OPERACIÓN EN TIEMPO REAL/);
  assert.match(html, /Simple, sin sorpresas\./);
  assert.match(html, /\/brand\/iconocheck\.png/);
  assert.match(html, /\/brand\/hero-chef\.png/);
  assert.match(html, /\/brand\/qr-checky\.png/);
  assert.match(html, /class="hero-chef-card"/);
  assert.match(html, /class="activity-list-item"/);
  assert.match(html, /class="brand-check">Check<\/span>/);
  assert.match(html, /class="brand-eat">eat<\/span>/);
  assert.doesNotMatch(html, /brand-exclaim|Checkeat!/);
  assert.match(html, /\/brand\/characters\/waiter\.png/);
  assert.doesNotMatch(html, /Your site is taking shape|react-loading-skeleton|codex-preview/i);
});

test("keeps brand assets and visual tokens available", async () => {
  const [page, css] = await Promise.all([
    readFile(new URL("../app/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/globals.css", import.meta.url), "utf8"),
  ]);

  assert.match(page, /module-art/);
  assert.match(page, /section-character-admin/);
  assert.match(page, /qr-illustration-card/);
  assert.match(css, /--vanilla:\s*#F8D685/i);
  assert.match(css, /--coral:\s*#FF6B6B/i);
  assert.match(css, /--green:\s*#2A9D8F/i);
  assert.match(css, /--orange:\s*#FFAB69/i);
  assert.match(css, /logo-strip-marquee/);
  assert.match(css, /content:\s*"•"/);
  assert.match(css, /mask-image:\s*url\('\/brand\/hero-chef\.png'\)/);
  assert.match(css, /reference-live-pulse/);
  assert.match(css, /background:\s*#ffffff/);

  for (const asset of [
    "../public/brand/checkeat-logo.png",
    "../public/brand/iconocheck.png",
    "../public/brand/hero-chef.png",
    "../public/brand/qr-checky.png",
    "../public/brand/checkeat-characters.png",
    "../public/brand/characters/waiter.png",
    "../public/brand/characters/chef.png",
    "../public/brand/characters/checky.png",
  ]) {
    await access(new URL(asset, import.meta.url));
  }
});
