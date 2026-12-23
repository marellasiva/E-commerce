import test from "node:test";
import assert from "node:assert/strict";
import { adjust, filterPhones, total } from "../src/catalog.ts";
test("search ignores case and whitespace", () =>
  assert.equal(filterPhones(" IRIS ", "", Infinity, "")[0].id, "arc"));
test("filter by brand and price", () =>
  assert.deepEqual(
    filterPhones("", "Luma", 20000, "").map((p) => p.id),
    ["wave"],
  ));
test("price ascending", () =>
  assert.equal(filterPhones("", "", Infinity, "asc")[0].price, 16999));
test("total tracks quantities", () =>
  assert.equal(total(adjust({ arc: 1, mist: 1 }, "arc", 1)), 118997));
test("last decrement removes the item", () =>
  assert.deepEqual(adjust({ arc: 1 }, "arc", -1), {}));
