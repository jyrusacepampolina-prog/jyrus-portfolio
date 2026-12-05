/**
 * Generates first-page thumbnails for the academic archive PDFs.
 * Build-time tooling only — never shipped to the browser.
 * Usage: node scripts/generate-archive-thumbs.mjs
 */
import { createCanvas } from "@napi-rs/canvas";
import * as pdfjs from "pdfjs-dist/legacy/build/pdf.mjs";
import { readdirSync, writeFileSync } from "node:fs";
import path from "node:path";

const DIR = "public/archive";
const OUT = path.join(DIR, "thumbs");
const WIDTH = 480;

const files = readdirSync(DIR).filter((f) => f.endsWith(".pdf")).sort();

for (const file of files) {
  const task = pdfjs.getDocument({
    data: new Uint8Array(await import("node:fs").then((fs) => fs.readFileSync(path.join(DIR, file)))),
    standardFontDataUrl: "node_modules/pdfjs-dist/standard_fonts/",
    cMapUrl: "node_modules/pdfjs-dist/cmaps/",
    cMapPacked: true,
  });
  const doc = await task.promise;
  const page = await doc.getPage(1);
  const base = page.getViewport({ scale: 1 });
  const scale = WIDTH / base.width;
  const viewport = page.getViewport({ scale });
  const canvas = createCanvas(Math.round(viewport.width), Math.round(viewport.height));
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#f5efe2";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  await page.render({ canvas, canvasContext: ctx, viewport }).promise;
  const out = path.join(OUT, file.replace(/\.pdf$/, ".jpg"));
  writeFileSync(out, canvas.toBuffer("image/jpeg", 0.82));
  console.log("thumb:", path.basename(out), `${canvas.width}x${canvas.height}`, "pages:", doc.numPages);
  await task.destroy();
}
console.log("done:", files.length, "thumbnails");
