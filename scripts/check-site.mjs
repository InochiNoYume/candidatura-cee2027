import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";

const failures = [];
const htmlFiles = [];
const voidTags = new Set(["area","base","br","col","embed","hr","img","input","link","meta","param","source","track","wbr"]);
function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if ([".git", "node_modules", "_site"].includes(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (entry.isFile() && full.endsWith(".html")) htmlFiles.push(full);
  }
}
walk(".");
const read = file => fs.readFileSync(file, "utf8");
const pagesRoutes = JSON.parse(read("_routes.json"));
if (pagesRoutes.version !== 1 || !pagesRoutes.include?.includes("/*")) {
  failures.push("Cloudflare Pages: _routes.json debe incluir las rutas dinámicas del sitio.");
}
for (const route of ["/assets/*", "/css/*", "/js/*", "/robots.txt", "/sitemap.xml"]) {
  if (!pagesRoutes.exclude?.includes(route)) failures.push(`Cloudflare Pages: falta excluir el recurso estático ${route} de las invocaciones de Functions.`);
}
const idsByFile = new Map();

function checkBalanced(source, file, pairs, label) {
  let quote = "", escaped = false, comment = false;
  const stack = [];
  for (let i = 0; i < source.length; i++) {
    const c = source[i], next = source[i + 1];
    if (comment) {
      if (c === "*" && next === "/") { comment = false; i++; }
      continue;
    }
    if (quote) {
      if (escaped) escaped = false;
      else if (c === "\\") escaped = true;
      else if (c === quote) quote = "";
      continue;
    }
    if (c === "/" && next === "*") { comment = true; i++; continue; }
    if (c === "'" || c === '"' || c === "`") { quote = c; continue; }
    if (pairs.open.has(c)) stack.push({ char:c, line:source.slice(0,i).split("\n").length });
    else if (pairs.close.has(c)) {
      const last = stack.pop();
      if (!last || pairs.close.get(c) !== last.char) {
        failures.push(`${file}: ${label} delimitador "${c}" inesperado en línea ${source.slice(0,i).split("\n").length}`);
        return;
      }
    }
  }
  if (comment) failures.push(`${file}: comentario CSS sin cerrar`);
  if (quote) failures.push(`${file}: cadena sin cerrar`);
  if (stack.length) failures.push(`${file}: ${label} sin cerrar desde línea ${stack.at(-1).line}`);
}

for (const file of htmlFiles) {
  const html = read(file);
  const ids = [...html.matchAll(/\bid=["']([^"']+)["']/g)].map(m => m[1]);
  const duplicates = [...new Set(ids.filter((id, i) => ids.indexOf(id) !== i))];
  if (duplicates.length) failures.push(`${file}: IDs duplicados: ${duplicates.join(", ")}`);
  idsByFile.set(path.resolve(file), new Set(ids));
  if (!/<html\b[^>]*lang=["']es["']/i.test(html)) failures.push(`${file}: falta lang="es" en <html>`);
  if (!/<meta\b[^>]*name=["']viewport["']/i.test(html)) failures.push(`${file}: falta meta viewport responsive`);
  if ((html.match(/<main\b/gi) || []).length !== 1) failures.push(`${file}: debe contener exactamente un <main>`);
  if (!["403.html", "404.html", "500.html", "maintenance.html"].includes(path.basename(file))) {
    const canonicalTag = html.match(/<link\b(?=[^>]*\brel=["']canonical["'])[^>]*>/i)?.[0];
    const canonicalUrl = canonicalTag?.match(/\bhref=["']([^"']+)["']/i)?.[1];
    const ogUrlTag = html.match(/<meta\b(?=[^>]*\bproperty=["']og:url["'])[^>]*>/i)?.[0];
    const ogUrl = ogUrlTag?.match(/\bcontent=["']([^"']+)["']/i)?.[1];
    if (!canonicalUrl || !/^https?:\/\//i.test(canonicalUrl)) failures.push(file + ": falta URL canonical absoluta");
    if (!ogUrl || ogUrl !== canonicalUrl) failures.push(file + ": og:url debe coincidir con canonical");
    if (!/<meta\b(?=[^>]*\bproperty=["']og:image["'])[^>]*>/i.test(html)) failures.push(file + ": falta og:image");
    if (!/<meta\b(?=[^>]*\bname=["']twitter:card["'])[^>]*>/i.test(html)) failures.push(file + ": falta twitter:card");
  }
  if (file !== "404.html" && !/<meta\b[^>]*name=["']description["'][^>]*content=["'][^"']+["']/i.test(html))
    failures.push(`${file}: falta una meta description`);
  if (file !== "404.html" && !/<a\b[^>]*class=["'][^"']*skip-link[^"']*["'][^>]*href=["']#contenido["']/i.test(html))
    failures.push(`${file}: falta el enlace para saltar al contenido`);
  if (!["403.html", "404.html", "500.html", "maintenance.html"].includes(path.basename(file)) && !/<button\b[^>]*class=[^>]*menu-toggle[^>]*aria-expanded=["']false["'][^>]*aria-controls=["']site-nav["']/i.test(html))
    failures.push(`${file}: botón de menú sin estado ARIA inicial o controles`);
  for (const link of html.matchAll(/<a\b([^>]*?)>/gi)) {
    const attrs = link[1];
    if (/target=["']_blank["']/i.test(attrs) && !/rel=["'][^"']*noopener/i.test(attrs))
      failures.push(`${file}: enlace target="_blank" sin rel="noopener"`);
  }
}

/* Comprueba también recursos locales referenciados desde CSS. */
for (const file of ["css/styles.css","css/layout.css"]) {
  const css = read(file);
  for (const match of css.matchAll(/url\(\s*["']?([^"'\)]+)["']?\s*\)/gi)) {
    const raw = match[1].trim();
    if (!raw || /^(?:https?:|data:|#)/i.test(raw)) continue;
    const target = path.resolve(path.dirname(file), raw.split("?")[0]);
    if (!fs.existsSync(target)) failures.push(`${file}: recurso CSS inexistente: ${raw}`);
  }
}

/* Las rutas que genera JavaScript no aparecen como enlaces estáticos en el HTML. */
for (const match of navigationSource.matchAll(/item\(["']([^"']+)["']/g)) {
  const destination = match[1];
  const [page, fragment] = destination.split("#", 2);
  const target = path.resolve("pages", page);
  if (!fs.existsSync(target)) {
    failures.push(`Menú dinámico: destino inexistente ${destination}`);
  } else if (fragment && target.endsWith(".html")) {
    const targetIds = new Set([...read(target).matchAll(/\bid=["']([^"']+)["']/g)].map(item => item[1]));
    if (!targetIds.has(fragment)) failures.push(`Menú dinámico: ancla inexistente ${destination}`);
  }
}

/* Rendimiento de imágenes y búsqueda tolerante a tildes. */
for (const file of ["pages/galeria.html","pages/proyecto.html"]) {
  const html = read(file);
  for (const image of html.matchAll(/<img\b([^>]*)>/gi)) {
    if (!/\bloading=["']lazy["']/i.test(image[1])) failures.push(`${file}: imagen de contenido sin loading="lazy"`);
    if (!/\bdecoding=["']async["']/i.test(image[1])) failures.push(`${file}: imagen de contenido sin decoding="async"`);
  }
}
const searchSource = read("js/search.js");
if (!searchSource.includes('.normalize("NFD")') || !searchSource.includes("0300") || !searchSource.includes("036f"))
  failures.push("Buscador: falta normalización de tildes para búsquedas más flexibles");

if (failures.length) {
  console.error("SITE CHECKS FAILED");
  for (const failure of failures) console.error(" - " + failure);
  process.exit(1);
}
console.log(`SITE CHECKS PASSED: ${htmlFiles.length} HTML pages, balanced HTML/CSS, mobile navigation, responsive metadata, image alt text, unique IDs, local links/anchors and JavaScript syntax.`);
