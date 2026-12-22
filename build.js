const fs = require("fs");
const path = require("path");

const dist = path.join(__dirname, "dist");
fs.rmSync(dist, { recursive: true, force: true });
fs.mkdirSync(dist, { recursive: true });

for (const file of ["index.html", "firebase-config.js", "manifest.json", "sw.js", "icon-192.png", "icon-512.png"]) {
  fs.copyFileSync(path.join(__dirname, file), path.join(dist, file));
}
