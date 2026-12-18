const test = require("node:test");
const assert = require("node:assert/strict");
const { readings } = require("../app.js");

test("Guard daily averages against invalid sample readings", () => {
  const dates = new Set();
  for (const { date, appliance, cost, kwh } of readings) {
    assert.equal(new Date(date).toISOString().slice(0, 10), date);
    assert.ok(!dates.has(date), "Duplicate day: " + date);
    dates.add(date);
    assert.ok(appliance.trim());
    assert.ok(Number.isFinite(cost) && cost >= 0, date);
    assert.ok(Number.isFinite(kwh) && kwh >= 0, date);
  }
});
