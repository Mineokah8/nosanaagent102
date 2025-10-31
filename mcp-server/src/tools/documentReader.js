import fs from "fs";
import path from "path";

export async function readDocument(filename) {
  try {
    const filePath = path.resolve("resources", filename);
    const content = fs.readFileSync(filePath, "utf-8");
    return { success: true, content };
  } catch (err) {
    return { success: false, error: `File not found: ${filename}` };
  }
}
