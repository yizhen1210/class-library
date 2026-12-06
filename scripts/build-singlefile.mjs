import fs from "node:fs";
import path from "node:path";

const rootDir = process.cwd();
const distDir = path.join(rootDir, "dist");
const assetsDir = path.join(distDir, "assets");
const singleDir = path.join(distDir, "single");

if (!fs.existsSync(assetsDir)) {
  throw new Error(`Missing build output directory: ${assetsDir}. Run "vite build" first.`);
}

const assetFiles = fs.readdirSync(assetsDir);
const cssMatches = assetFiles.filter((f) => /^index-.*\.css$/.test(f));
const jsMatches = assetFiles.filter((f) => /^index-.*\.js$/.test(f));

if (cssMatches.length !== 1) {
  throw new Error(`Expected exactly 1 index-*.css in ${assetsDir}, found ${cssMatches.length}: ${cssMatches.join(", ")}`);
}
if (jsMatches.length !== 1) {
  throw new Error(`Expected exactly 1 index-*.js in ${assetsDir}, found ${jsMatches.length}: ${jsMatches.join(", ")}`);
}

const cssPath = path.join(assetsDir, cssMatches[0]);
const jsPath = path.join(assetsDir, jsMatches[0]);

let cssContent = fs.readFileSync(cssPath, "utf8");
let jsContent = fs.readFileSync(jsPath, "utf8");

if (jsContent.includes("./assets/") || cssContent.includes("./assets/")) {
  throw new Error("Compiled bundle still contains './assets/' references and cannot be cleanly inlined.");
}

// Defensively escape closing tags so inline <style> / <script> cannot be terminated early
cssContent = cssContent.replace(/<\/style/gi, (m) => `<\\/${m.slice(2)}`);
jsContent = jsContent.replace(/<\/script/gi, (m) => `<\\/${m.slice(2)}`);

const singleHtml = `<!DOCTYPE html>
<html lang="zh-Hant">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
    <title>魔法書局</title>

    <!-- PWA / 主畫面快捷圖示與設定 -->
    <link rel="manifest" href="./manifest.webmanifest" />
    <link rel="apple-touch-icon" href="./icon-180.png" />
    <link rel="icon" type="image/png" sizes="192x192" href="./icon-192.png" />
    <link rel="icon" type="image/png" sizes="512x512" href="./icon-512.png" />
    <meta name="theme-color" content="#020617" />
    <meta name="apple-mobile-web-app-capable" content="yes" />
    <meta name="mobile-web-app-capable" content="yes" />
    <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
    <meta name="apple-mobile-web-app-title" content="魔法書局" />

    <!-- 芫荽體 (Iansui) 網頁字型 -->
    <link rel="stylesheet" href="https://font.emtech.cc/css/Iansui" />
    <style>${cssContent}</style>
  </head>
  <body>
    <div id="root"></div>
    <script type="module">${jsContent}</script>
  </body>
</html>
`;

if (singleHtml.includes("./assets/")) {
  throw new Error("Generated single-file index.html unexpectedly contains './assets/'.");
}
if (!singleHtml.includes('<div id="root"></div>')) {
  throw new Error('Generated single-file index.html is missing <div id="root"></div>.');
}

fs.mkdirSync(singleDir, { recursive: true });
const outHtmlPath = path.join(singleDir, "index.html");
fs.writeFileSync(outHtmlPath, singleHtml, "utf8");

const runtimeAssets = [
  "manifest.webmanifest",
  "icon-180.png",
  "icon-192.png",
  "icon-512.png"
];

for (const fileName of runtimeAssets) {
  const srcFile = path.join(rootDir, fileName);
  if (!fs.existsSync(srcFile)) {
    throw new Error(`Missing required root asset: ${srcFile}`);
  }
  fs.copyFileSync(srcFile, path.join(singleDir, fileName));
}

console.log("Single-file release created in dist/single/:");
for (const fileName of ["index.html", ...runtimeAssets]) {
  const stat = fs.statSync(path.join(singleDir, fileName));
  console.log(` - ${fileName} (${(stat.size / 1024).toFixed(2)} KB)`);
}
