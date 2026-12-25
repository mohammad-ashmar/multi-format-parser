import { readFileSync } from "node:fs";

export function parseJSON(filePath: string): unknown {
  try {
    const content = readFileSync(filePath, "utf-8");

    if (!content.trim()) {
      throw new Error("JSON file is empty.");
    }

    const result: unknown = JSON.parse(content);

    return result;
  } catch (error) {
    if (error instanceof SyntaxError) {
      throw new Error(`Invalid JSON format: ${error.message}`);
    }

    throw error;
  }
}