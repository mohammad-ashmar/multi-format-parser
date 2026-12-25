import { mkdtempSync, writeFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { parseXML } from "../parsers/xmlParser";

describe("XML Parser", () => {
  let tempDir: string;

  beforeEach(() => {
    tempDir = mkdtempSync(join(tmpdir(), "xml-parser-"));
  });

  afterEach(() => {
    rmSync(tempDir, { recursive: true, force: true });
  });

  function createXmlFile(content: string): string {
    const filePath = join(tempDir, "test.xml");
    writeFileSync(filePath, content, "utf-8");
    return filePath;
  }

  test("should parse valid XML", () => {
    const filePath = createXmlFile(
      "<book><title>My Book</title><price>25</price></book>"
    );

    const result = parseXML(filePath);

    expect(result).toEqual({
      book: {
        title: "My Book",
        price: 25
      }
    });
  });

  test("should parse nested XML elements", () => {
    const filePath = createXmlFile(
      "<root><person><name>Mohammad</name><age>21</age></person></root>"
    );

    const result = parseXML(filePath);

    expect(result).toEqual({
      root: {
        person: {
          name: "Mohammad",
          age: 21
        }
      }
    });
  });

  test("should parse repeated XML element as  array", () => {
    const filePath = createXmlFile(
      "<books><book>First Book</book><book>Second Book</book></books>"
    );

    const result = parseXML(filePath);

    expect(result).toEqual({
      books: {
        book: ["First Book", "Second Book"]
      }
    });
  });

  test("should preserve XML attributes", () => {
    const filePath = createXmlFile(
      '<book id="101"><title>My Book</title></book>'
    );

    const result = parseXML(filePath);

    expect(result).toEqual({
      book: {
        "@_id": "101",
        title: "My Book"
      }
    });
  });

  test("should throw an error for an empty XML file", () => {
    const filePath = createXmlFile("");

    expect(() => parseXML(filePath)).toThrow(
      "XML file is empty."
    );
  });

  test("should throw  error  malformed XML", () => {
    const filePath = createXmlFile(
      "<book><title>My Book</name></book>"
    );

    expect(() => parseXML(filePath)).toThrow(
      "Invalid XML format"
    );
  });

  test("should throw error when  file does not exist", () => {
    const filePath = join(tempDir, "missing.xml");

    expect(() => parseXML(filePath)).toThrow();
  });

  test("should parse  real toy orders dataset", () => {
    const filePath = join(
      __dirname,
      "../data/toy orders.xml"
    );

    const result = parseXML(filePath);

    expect(result).toHaveProperty("data.row");

    const parsed = result as {
      data: {
        row: unknown[];
      };
    };

    expect(parsed.data.row).toHaveLength(250);
  });
});