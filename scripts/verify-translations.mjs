import fs from "node:fs";

const locales = ["en","fr","de"];
const dictionaries = Object.fromEntries(locales.map((locale) => [locale, JSON.parse(fs.readFileSync(`messages/${locale}.json`, "utf8"))]));

function flatten(value, prefix = "", result = new Set()) {
  for (const [key, child] of Object.entries(value)) {
    const path = prefix ? `${prefix}.${key}` : key;
    if (child && typeof child === "object" && !Array.isArray(child)) flatten(child, path, result);
    else result.add(path);
  }
  return result;
}

const reference = flatten(dictionaries.en);
for (const locale of locales) {
  const keys = flatten(dictionaries[locale]);
  const missing = [...reference].filter((key) => !keys.has(key));
  const extra = [...keys].filter((key) => !reference.has(key));
  if (missing.length || extra.length) {
    console.error(`${locale}: missing=${missing.join(",")} extra=${extra.join(",")}`);
    process.exitCode = 1;
  }
}
if (!process.exitCode) console.log(`Translation parity verified for ${locales.join(", ")}`);
