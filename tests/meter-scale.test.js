const test = require("node:test");
const assert = require("node:assert/strict");
const { usageWidths } = require("../app.js");

test("Scale usage bars to the actual peak below one kWh", () => {
  assert.deepEqual(usageWidths([{ kwh: 0.2 }, { kwh: 0.4 }]), [50, 100]);
  assert.deepEqual(usageWidths([{ kwh: 0 }]), [0]);
  assert.deepEqual(usageWidths([]), []);
});
