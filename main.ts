import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join, resolve } from "node:path";

const image = await readFile(new URL("./entry.png", import.meta.url));
const pngSignature = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
const maximumBytes = 1024 * 1024;
const maximumDimension = 1024;
const width = image.byteLength >= 24 ? image.readUInt32BE(16) : 0;
const height = image.byteLength >= 24 ? image.readUInt32BE(20) : 0;

if (
  image.byteLength > maximumBytes ||
  image.byteLength < 24 ||
  !image.subarray(0, 8).equals(pngSignature) ||
  image.toString("ascii", 12, 16) !== "IHDR" ||
  width < 1 ||
  height < 1 ||
  width > maximumDimension ||
  height > maximumDimension
) {
  throw new Error("entry.png must be a valid PNG no larger than 1 MiB or 1024 × 1024 pixels.");
}

const outputDirectory = resolve(process.env.MAKEFUN_OUTPUT_DIR || "/output");
const outputPath = join(outputDirectory, "entry.png");

await mkdir(outputDirectory, { recursive: true });
await writeFile(outputPath, image);
process.stdout.write(`${outputPath} ${image.byteLength} bytes\n`);
