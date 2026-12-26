const assert = require("node:assert/strict");
const { nextVersion } = require("./calendar.cjs");

const now = new Date("2027-01-02T00:05:00Z");
assert.equal(nextVersion(undefined, now), "2027.01.02");
assert.equal(nextVersion("2026.12.31-2", now), "2027.01.02");
assert.equal(nextVersion("2027.01.02", now), "2027.01.02-2");
assert.equal(nextVersion("2027.01.02-9", now), "2027.01.02-10");
assert.throws(() => nextVersion("2027.01.03", now), /backwards/);
