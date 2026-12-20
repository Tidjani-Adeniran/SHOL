import fs from "node:fs";
import path from "node:path";

const out = path.resolve("out");
const locales = ["en", "fr", "de"];
const pages = ["about","courses","academics","teacher-training","teacher-outsourcing","admissions","student-life","contact","faq","privacy","terms"];
const courses = ["english","french","german","spanish","dutch","italian","japanese","arabic"];
let missing = [];

for (const locale of locales) {
  for (const route of ["", ...pages, ...courses.map((course) => `courses/${course}`)]) {
    const file = path.join(out, locale, route, "index.html");
    if (!fs.existsSync(file)) missing.push(`/${locale}/${route}/`);
  }
}

for (const asset of ["404.html","robots.txt","sitemap.xml","globe/earth-blue-marble.jpg","images/branding/SHOL-Logo.png","images/branding/SHOL-HOLA.png"]) {
  if (!fs.existsSync(path.join(out, asset))) missing.push(asset);
}

if (missing.length) {
  console.error(`Missing ${missing.length} static outputs:\n${missing.join("\n")}`);
  process.exit(1);
}
console.log(`Verified 60 locale routes plus root/static assets in ${out}`);
