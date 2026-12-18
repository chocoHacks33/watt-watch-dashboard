const test = require("node:test");
const assert = require("node:assert/strict");
const { dayPattern } = require("../app.js");

test("Compare weekend and weekday daily consumption", () => {
  assert.equal(dayPattern([]), "Weekdays: n/a | Weekends: n/a");
  assert.equal(dayPattern([
    { date: "2026-11-13", kwh: 4 },
    { date: "2026-11-14", kwh: 10 },
    { date: "2026-11-15", kwh: 6 }
  ]), "Weekdays: 4.0 kWh/day | Weekends: 8.0 kWh/day");
});
