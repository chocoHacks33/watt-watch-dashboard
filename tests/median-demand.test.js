const test = require("node:test");
const assert = require("node:assert/strict");
const { medianDemand } = require("../app.js");

test("Compare average use with median daily demand", () => {
  assert.equal(medianDemand([]), "No readings");
  assert.equal(medianDemand([{ kwh: 10 }, { kwh: 2 }, { kwh: 4 }, { kwh: 1 }]), "Median: 3.0 kWh");
});
