import { readdir, stat } from "node:fs/promises";
import { join, resolve } from "node:path";

const workingDirectory = process.cwd();
const outputDirectory = resolve(workingDirectory, "out");
const homepagePath = join(outputDirectory, "index.html");
const assetsDirectory = join(outputDirectory, "_next");

async function isDirectory(path) {
  try {
    return (await stat(path)).isDirectory();
  } catch (error) {
    if (error.code === "ENOENT") return false;
    throw error;
  }
}

async function isFile(path) {
  try {
    return (await stat(path)).isFile();
  } catch (error) {
    if (error.code === "ENOENT") return false;
    throw error;
  }
}

async function countHtmlFiles(directory) {
  let count = 0;
  const entries = await readdir(directory, { withFileTypes: true });

  for (const entry of entries) {
    const entryPath = join(directory, entry.name);
    if (entry.isDirectory()) {
      count += await countHtmlFiles(entryPath);
    } else if (entry.isFile() && entry.name.endsWith(".html")) {
      count += 1;
    }
  }

  return count;
}

const outputDirectoryExists = await isDirectory(outputDirectory);
const homepageExists = await isFile(homepagePath);
const assetsDirectoryExists = await isDirectory(assetsDirectory);
const htmlFileCount = outputDirectoryExists
  ? await countHtmlFiles(outputDirectory)
  : 0;

console.log("Static export verification:");
console.log(`process.cwd(): ${workingDirectory}`);
console.log(`out directory exists: ${outputDirectoryExists}`);
console.log(`out/index.html exists: ${homepageExists}`);
console.log(`generated HTML files: ${htmlFileCount}`);
console.log(`out/_next assets directory exists: ${assetsDirectoryExists}`);

if (!homepageExists) {
  console.error("Static export verification failed: out/index.html was not generated.");
  process.exitCode = 1;
}
