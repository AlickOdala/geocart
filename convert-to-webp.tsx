import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const assetsDirectory = path.resolve(process.cwd(), "src", "assets");
const imageExtensions = new Set([".jpg", ".jpeg", ".png", ".gif", ".tif", ".tiff", ".avif"]);

async function collectImages(directory: string): Promise<string[]> {
  const entries = await fs.readdir(directory, { withFileTypes: true });
  const files = await Promise.all(
    entries.map(async (entry) => {
      const entryPath = path.join(directory, entry.name);

      if (entry.isDirectory()) {
        return collectImages(entryPath);
      }

      return [entryPath];
    }),
  );

  return files.flat().filter((filePath) => imageExtensions.has(path.extname(filePath).toLowerCase()));
}

async function convertToWebp() {
  const images = await collectImages(assetsDirectory);
  let converted = 0;
  let skipped = 0;
  let failed = 0;

  for (const sourcePath of images) {
    const webpPath = sourcePath.replace(/\.[^.]+$/, ".webp");

    if (sourcePath.toLowerCase().endsWith(".webp")) {
      skipped += 1;
      continue;
    }

    try {
      await sharp(sourcePath).webp({ quality: 82 }).toFile(webpPath);
      converted += 1;
      console.log(`Converted: ${path.relative(process.cwd(), sourcePath)} -> ${path.relative(process.cwd(), webpPath)}`);
    } catch (error) {
      failed += 1;
      console.error(`Failed: ${path.relative(process.cwd(), sourcePath)}`, error);
    }
  }

  console.log(`Finished. Converted: ${converted}; skipped: ${skipped}; failed: ${failed}`);
}

await convertToWebp();
