const { test } = require("node:test");
const assert = require("node:assert/strict");
const { calculate } = require("./model.js");
test("README example", () =>
  assert.equal(calculate("Notebook\nSKU NB-01\n$12.50").rows[0].cents, 1250));
test("duplicate SKU affects both rows", () =>
  assert.equal(calculate("A\nSKU aa\n$10\n\nB\nSKU AA\n$20", true).rows.length, 0));
test("price missing", () => assert.equal(calculate("A\nSKU aa").ready, 0));
test("zero price remains valid", () => assert.equal(calculate("A\nSKU aa\n$0.00").ready, 1));
test("SKU absent", () => assert.deepEqual(calculate("A\n$10").invalid, [1]));
