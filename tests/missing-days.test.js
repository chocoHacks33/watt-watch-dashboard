const test = require("node:test");
const assert = require("node:assert/strict");
const { missingDays } = require("../app.js");

test("Flag missing calendar days within the reading period", () => {
  assert.equal(missingDays([]), "No dates");
  assert.equal(missingDays([{ date: '2024-03-01' }, { date: '2024-02-28' }, { date: '2024-02-28' }]), "Missing days in range: 1");
});
