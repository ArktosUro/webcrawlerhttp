import { sortPages, printReport } from "./report.js";
import { test, expect } from "@jest/globals";

test("sortPages", () => {
  const input = {
    "https://wagslane.dev/path": 1,
    "https://wagslane.dev": 3,
  };
  const actual = sortPages(input);
  const expected = [
    ["https://wagslane.dev", 3],
    ["https://wagslane.dev/path", 1],
  ];
  expect(actual).toEqual(expected);
});

test("sortPages 5 pages", () => {
  const input = {
    "https://wagslane.dev/path": 1,
    "https://wagslane.dev": 3,
    "https://wagslane.dev/path2": 5,
    "https://wagslane.dev/path3": 9,
    "https://wagslane.dev/path4": 2,
  };
  const actual = sortPages(input);
  const expected = [
    ["https://wagslane.dev/path3", 9],
    ["https://wagslane.dev/path2", 5],
    ["https://wagslane.dev", 3],
    ["https://wagslane.dev/path4", 2],
    ["https://wagslane.dev/path", 1],
  ];
  expect(actual).toEqual(expected);
});
