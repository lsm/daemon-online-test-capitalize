import { describe, it, expect } from "vitest";
import { capitalize } from "./capitalize";

describe("capitalize", () => {
  it("capitalizes the first letter of a normal string", () => {
    expect(capitalize("hello")).toBe("Hello");
  });

  it("returns already-capitalized string unchanged", () => {
    expect(capitalize("Hello")).toBe("Hello");
  });

  it("returns empty string unchanged", () => {
    expect(capitalize("")).toBe("");
  });

  it("capitalizes a single character", () => {
    expect(capitalize("a")).toBe("A");
  });

  it("leaves string starting with non-alpha character unchanged", () => {
    expect(capitalize("123abc")).toBe("123abc");
  });
});
