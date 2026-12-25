import { readFileSync } from "node:fs";
import { XMLParser, XMLValidator } from "fast-xml-parser";

export function parseXML(filePath: string): unknown {
  try {
    const content = readFileSync(filePath, "utf-8");

    if (!content.trim()) {
      throw new Error("XML file is empty.");
    }

    const validationResult = XMLValidator.validate(content);

    if (validationResult !== true) {
      throw new Error(
        `Invalid XML format: ${validationResult.err.msg}`
      );
    }

    const parser = new XMLParser({
      ignoreAttributes: false,
      trimValues: true
    });

    const result: unknown = parser.parse(content);

    return result;
  } catch (error) {
    if (
      error instanceof Error &&
      error.message.startsWith("Invalid XML format:")
    ) {
      throw error;
    }

    throw error;
  }
}