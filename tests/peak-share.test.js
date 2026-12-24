const test = require("node:test");
const assert = require("node:assert/strict");
const { peakShare } = require("../app.js");

test("Show how much of total consumption came from the peak day", () => {
  assert.equal(peakShare([]), "No usage");
  assert.equal(peakShare([{ kwh: 1 }, { kwh: 2 }]), "66.7% of total usage");
});
