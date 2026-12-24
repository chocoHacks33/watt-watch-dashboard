const test = require("node:test");
const assert = require("node:assert/strict");
const { latestChange } = require("../app.js");

test("Report consumption change since the previous calendar day", () => {
  assert.equal(latestChange([]), "No consecutive latest days");
  assert.equal(latestChange([{ date: '2026-01-02', kwh: 7 }, { date: '2026-01-01', kwh: 5 }]), "Latest vs previous day: +2.0 kWh");
});
