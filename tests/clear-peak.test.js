const test = require("node:test");
const assert = require("node:assert/strict");
const { renderSummary } = require("../app.js");

test("Clear stale peak insight when readings disappear", () => {
  const nodes = {};
  global.document = {
    querySelector: key => nodes[key] ??= {}
  };
  try {
    renderSummary([{ date: "2026-01-01", kwh: 9, cost: 2 }]);
    assert.match(nodes["#insight-copy"].textContent, /9.0 kWh/);
    renderSummary([]);
    assert.equal(nodes["#insight-copy"].textContent, "No readings to compare.");
    assert.equal(nodes["#peak-day"].textContent, "No data");
  } finally {
    delete global.document;
  }
});
