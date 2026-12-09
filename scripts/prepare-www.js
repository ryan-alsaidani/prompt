const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "..");
const www = path.join(root, "www");
const source = path.join(root, "index.html");
const target = path.join(www, "index.html");

fs.mkdirSync(www, { recursive: true });
fs.copyFileSync(source, target);
console.log("www/index.html prepared from index.html");
