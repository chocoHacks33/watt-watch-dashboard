const test = require("node:test");
const assert = require("node:assert/strict");
const { rateLabel } = require("../app.js");

test("Show the blended electricity cost per kWh", () => {
  assert.equal(rateLabel(0, 0), "Rate unavailable");
  assert.equal(rateLabel(10, 3.125), "31.25 cents/kWh");
  assert.equal(rateLabel(5, 0), "0.00 cents/kWh");
});
