import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const rootDir = process.cwd();
const htmlPath = path.join(rootDir, "scripts", "brief-executive-2026.html");
const targetPdfPath = path.join(rootDir, "public", "portfolio-technique-epoch.pdf");
const archiveDir = path.join(rootDir, "archive");
const archivePdfPath = path.join(archiveDir, "portfolio-technique-epoch-2026-04-broken.pdf");

async function main() {
  if (!fs.existsSync(htmlPath)) {
    throw new Error(`Missing HTML source: ${htmlPath}`);
  }

  if (fs.existsSync(targetPdfPath) && !fs.existsSync(archivePdfPath)) {
    fs.mkdirSync(archiveDir, { recursive: true });
    fs.copyFileSync(targetPdfPath, archivePdfPath);
    console.log(`Archived previous PDF to ${archivePdfPath}`);
  }

  const { chromium } = await import("playwright");
  let browser;
  try {
    try {
      browser = await chromium.launch({ headless: true, channel: "msedge" });
    } catch {
      browser = await chromium.launch({ headless: true });
    }

    const page = await browser.newPage();
    await page.goto(pathToFileURL(htmlPath).href, { waitUntil: "networkidle" });
    await page.pdf({
      path: targetPdfPath,
      format: "A4",
      printBackground: true,
      preferCSSPageSize: true,
      margin: { top: "0mm", right: "0mm", bottom: "0mm", left: "0mm" },
    });
    console.log(`Generated 4-page Executive Technical Brief at ${targetPdfPath}`);
  } finally {
    if (browser) {
      await browser.close();
    }
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
