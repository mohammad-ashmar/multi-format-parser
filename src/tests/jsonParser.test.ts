import { mkdtempSync, writeFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { parseJSON } from "../parsers/jsonParser";

describe("JSON Parser", () => {
  let tempDir: string;

  beforeEach(() => {
    tempDir = mkdtempSync(join(tmpdir(), "json-parser-"));
  });

  afterEach(() => {
    rmSync(tempDir, { recursive: true, force: true });
  });

  function createJsonFile(content: string): string {
    const filePath = join(tempDir, "test.json");
    writeFileSync(filePath, content, "utf-8");
    return filePath;
  }

  test("should parse a valid JSON object", () => {
    const filePath = createJsonFile(
      '{"Name":"Mohammad","Age":21}'
    );

    const result = parseJSON(filePath);

    expect(result).toEqual({
      Name: "Mohammad",
      Age: 21
    });
  });

  test("should parse a JSON array", () => {
    const filePath = createJsonFile(
      '[{"Name":"Mohammad"},{"Name":"Ahmad"}]'
    );

    const result = parseJSON(filePath);

    expect(result).toEqual([
      { Name: "Mohammad" },
      { Name: "Ahmad" }
    ]);
  });

  test("should preserve different JSON data types", () => {
    const filePath = createJsonFile(
      '{"Name":"Mohammad","Age":21,"IsStudent":true,"Authors":["Dan Brown","John Smith"],"Price":"12"}'
    );

    const result = parseJSON(filePath);

    expect(result).toEqual({
      Name: "Mohammad",
      Age: 21,
      IsStudent: true,
      Authors: ["Dan Brown", "John Smith"],
      Price: "12"
    });
  });

  test("should throw an error for an empty JSON file", () => {
    const filePath = createJsonFile("");

    expect(() => parseJSON(filePath)).toThrow(
      "JSON file is empty."
    );
  });

  test("should throw an error for malformed JSON", () => {
    const filePath = createJsonFile(
      '{"Name":"Mohammad","Age":21,}'
    );

    expect(() => parseJSON(filePath)).toThrow(
      "Invalid JSON format"
    );
  });

  test("should throw an error when the file does not exist", () => {
    const filePath = join(tempDir, "missing.json");

    expect(() => parseJSON(filePath)).toThrow();
  });

  test("should parse the real book orders dataset", () => {
    const filePath = join(
      __dirname,
      "../data/book orders.json"
    );

    const result = parseJSON(filePath);

    expect(Array.isArray(result)).toBe(true);

    if (Array.isArray(result)) {
      expect(result).toHaveLength(350);
    }
  });
});