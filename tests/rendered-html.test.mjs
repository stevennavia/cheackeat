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
  assert.match(html, /<meta name="viewport" content="width=device-width, initial-scale=1"\/>/i);
  assert.match(html, /id="checkeat-hero-a"/);
  assert.match(html, /class="logo-strip-track"/);
  const stripGroups = [...html.matchAll(/<div class="logo-strip-group">([\s\S]*?)<\/div>/g)].map((match) => match[1]);
  assert.equal(stripGroups.length, 6);
  assert.ok(stripGroups.every((group) => group === stripGroups[0]));
  assert.equal((html.match(/class="logo-strip-dot"/g) ?? []).length, 30);
  assert.match(html, /GESTIÓN GASTRONÓMICA EN TIEMPO REAL/);
  assert.match(html, /Gestión Integrada/);
  assert.match(html, /Todo tu restaurante,<br\s*\/><em>en un solo lugar\.<\/em>/);
  assert.match(html, /Controla tus ventas, inventario, costos y equipo conectados para que gestiones toda tu operación con claridad y en tiempo real\./);
  assert.match(html, /Una plataforma\./);
  assert.match(html, /Una plataforma\.<br\s*\/><em>Todo conectado\.<\/em>/);
  assert.match(html, /OPERACIÓN EN TIEMPO REAL/);
  assert.match(html, /Simple, sin sorpresas\./);
  assert.match(html, /Hablemos hoy/);
  assert.match(html, /\/brand\/iconocheck\.png/);
  assert.match(html, /class="[^"]*dash-location-wordmark[^"]*"/);
  assert.match(html, /\/brand\/hero-chef\.png/);
  assert.match(html, /\/brand\/characters\/checky-qr\.png/);
  assert.match(html, /\/brand\/qr\/qr-restaurant\.png/);
  assert.match(html, /\/brand\/qr\/qr-risotto\.png/);
  assert.match(html, /\/brand\/qr\/qr-salmon\.png/);
  assert.match(html, /class="closing-character"[\s\S]*checky-qr\.png/);
  assert.match(html, /class="hero-chef-card"/);
  assert.match(html, /class="hero-chef-silhouette"/);
  assert.match(html, /\/brand\/characters\/control-manager\.png/);
  assert.match(html, /class="control-lede"/);
  assert.match(html, /class="control-toolbar"/);
  assert.match(html, /class="control-filter active"/);
  assert.match(html, /class="table-seat pay selected"/);
  assert.match(html, /class="activity-list-item"/);
  assert.match(html, /class="brand-check">Check<\/span>/);
  assert.match(html, /class="brand-eat">eat<\/span>/);
  assert.doesNotMatch(html, /brand-exclaim|Checkeat!/);
  assert.match(html, /\/brand\/characters\/waiter\.png/);
  assert.doesNotMatch(html, /Your site is taking shape|react-loading-skeleton|codex-preview/i);
});

test("keeps brand assets and visual tokens available", async () => {
  const [page, layout, css] = await Promise.all([
    readFile(new URL("../app/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/layout.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/globals.css", import.meta.url), "utf8"),
  ]);

  assert.match(page, /module-art/);
  assert.match(layout, /export const viewport:\s*Viewport/);
  assert.match(layout, /width:\s*"device-width"/);
  assert.match(layout, /initialScale:\s*1/);
  assert.match(page, /section-character-admin/);
  assert.match(page, /control-manager\.png/);
  assert.match(page, /setControlFilter/);
  assert.match(page, /setSelectedControlTable/);
  assert.match(page, /qr-checky-character/);
  assert.match(page, /useState\(0\)/);
  assert.match(page, /useCountUp\(4_280_000, 9000\)/);
  assert.match(page, /useCountUp\(184, 8000\)/);
  assert.match(page, /\}, 3200\);/);
  assert.match(css, /--vanilla:\s*#F8D685/i);
  assert.match(css, /--coral:\s*#FF6B6B/i);
  assert.match(css, /--green:\s*#2A9D8F/i);
  assert.match(css, /--orange:\s*#FFAB69/i);
  assert.match(css, /logo-strip-marquee/);
  assert.match(css, /logo-strip-group \.logo-strip-dot/);
  assert.match(css, /logo-strip-track[\s\S]*display:\s*inline-flex/);
  assert.match(css, /animation:\s*logo-strip-marquee 55s linear infinite/);
  assert.match(css, /logo-strip-group span[\s\S]*font-size:\s*19px/);
  assert.match(css, /logo-strip-track[\s\S]*animation-duration:\s*48s/);
  assert.match(css, /translate3d\(-50%,\s*0,\s*0\)/);
  assert.match(css, /mask-image:\s*url\('\/brand\/hero-chef\.png'\)/);
  assert.match(css, /hero-chef-silhouette[\s\S]*background:\s*#ffffff/);
  assert.match(css, /reference-btn-primary:hover[\s\S]*color:\s*#ffffff/);
  assert.match(css, /reference-metric\.accent[\s\S]*background:var\(--green\)/);
  assert.match(css, /reference-live-pulse/);
  assert.match(css, /\.section-character-admin[\s\S]*overflow:\s*visible/);
  assert.match(css, /\.section-character-admin[\s\S]*background:\s*transparent/);
  assert.match(css, /\.control-heading h2 \{ font-weight: 800; \}/);
  assert.match(css, /\.control-heading h2 em \{ font-weight: 400; \}/);
  assert.match(css, /\.qr-section \{[\s\S]*margin: 72px auto 44px/);
  assert.match(css, /\.qr-section \{[\s\S]*overflow: hidden/);
  assert.match(css, /\.qr-copy > p,[\s\S]*color: #ffffff/);
  assert.match(css, /\.control-heading \.kicker-light,[\s\S]*\.qr-copy \.kicker-light \{ color: var\(--amber\); \}/);
  assert.match(css, /\.qr-copy \.steps > li > span[\s\S]*font-size: 14px/);
  assert.match(css, /\.qr-copy \.steps > li > span[\s\S]*font-weight: 800/);
  assert.match(css, /\.qr-checky-character[\s\S]*position: absolute/);
  assert.match(css, /\.qr-checky-character[\s\S]*pointer-events: none/);
  assert.match(css, /\.qr-checky-character[\s\S]*left: -42px/);
  assert.match(css, /\.qr-checky-character[\s\S]*bottom: 8px/);
  assert.match(css, /\.closing-character[\s\S]*width: 190px/);
  assert.match(css, /\.closing-character[\s\S]*overflow: visible/);
  assert.match(css, /\.scan-pill[\s\S]*font-size: 12px/);
  assert.match(css, /\.button-coral,[\s\S]*color: #ffffff/);
  assert.match(css, /\.landing[\s\S]*overflow-x: clip/);
  assert.match(css, /\.reference-actions[\s\S]*grid-template-columns: 1fr/);
  assert.match(css, /\.reference-dashboard[\s\S]*transform: none/);
  assert.match(css, /\.reference-floating-order[\s\S]*width: min\(194px/);
  assert.match(css, /\.phone[\s\S]*width: min\(275px/);
  assert.match(css, /\.price-card \.button,[\s\S]*min-height: 50px/);
  assert.match(css, /@media \(hover: none\) and \(pointer: coarse\)/);
  assert.match(css, /background:\s*#ffffff/);
  assert.match(css, /@media \(max-width: 820px\)[\s\S]*\.module-grid[\s\S]*grid-template-columns:\s*repeat\(2, minmax\(0, 1fr\)\)/);
  assert.match(css, /@media \(max-width: 820px\)[\s\S]*\.module-card,[\s\S]*min-height:\s*258px/);
  assert.match(css, /@media \(max-width: 820px\)[\s\S]*\.module-art[\s\S]*height:\s*132px/);
  assert.match(css, /@media \(max-width: 820px\)[\s\S]*\.module-card p,[\s\S]*-webkit-line-clamp:\s*3/);
  assert.match(css, /@media \(hover: none\) and \(pointer: coarse\)[\s\S]*\.module-grid[\s\S]*grid-template-columns:\s*repeat\(2, minmax\(0, 1fr\)\)/);

  for (const asset of [
    "../public/brand/checkeat-logo.png",
    "../public/brand/iconocheck.png",
    "../public/brand/hero-chef.png",
    "../public/brand/qr-checky.png",
    "../public/brand/characters/checky-qr.png",
    "../public/brand/checkeat-characters.png",
    "../public/brand/characters/waiter.png",
    "../public/brand/characters/chef.png",
    "../public/brand/characters/checky.png",
    "../public/brand/characters/control-manager.png",
    "../public/brand/qr/qr-restaurant.png",
    "../public/brand/qr/qr-risotto.png",
    "../public/brand/qr/qr-salmon.png",
  ]) {
    await access(new URL(asset, import.meta.url));
  }
});

test("keeps the Vercel build adapter configured separately from Cloudflare", async () => {
  const [packageJson, viteConfig, vercelConfig] = await Promise.all([
    readFile(new URL("../package.json", import.meta.url), "utf8"),
    readFile(new URL("../vite.config.ts", import.meta.url), "utf8"),
    readFile(new URL("../vercel.json", import.meta.url), "utf8"),
  ]);

  assert.match(packageJson, /"build:vercel":\s*"NITRO_PRESET=vercel vite build"/);
  assert.match(packageJson, /"nitro":/);
  assert.match(viteConfig, /import\("nitro\/vite"\)/);
  assert.match(viteConfig, /NITRO_PRESET === "vercel"/);
  assert.match(viteConfig, /import\("@cloudflare\/vite-plugin"\)/);

  const parsedVercel = JSON.parse(vercelConfig);
  assert.equal(parsedVercel.framework, null);
  assert.equal(parsedVercel.buildCommand, "npm run build:vercel");
  assert.equal(parsedVercel.outputDirectory, ".vercel/output");
});
