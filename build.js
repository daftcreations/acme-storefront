const { mkdirSync, writeFileSync } = require("node:fs");

mkdirSync("dist", { recursive: true });
writeFileSync("dist/index.html", "<h1>Acme Storefront</h1>\n");
console.log("Built dist/index.html");
