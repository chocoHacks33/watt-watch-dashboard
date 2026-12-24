const test = require("node:test");
const assert = require("node:assert/strict");
const { monthlyEstimate } = require("../app.js");

test("Project a 30-day bill from recorded daily costs", () => {
  assert.equal(monthlyEstimate([]), "No estimate");
  assert.equal(monthlyEstimate([{ cost: 0 }, { cost: 2 }]), "30 days at this pace: $30.00");
});
