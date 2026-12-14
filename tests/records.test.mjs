import assert from "node:assert/strict";
import fs from "node:fs";
import test from "node:test";
import {
  analyzeAttempts,
  annotateBreakthroughs,
  computeBestsBySource,
  computeCityVisits,
  extractRecordMedals,
  formatCentis,
  getEventTiers,
  summarizeMedals,
} from "../src/lib/records.mjs";

const data = JSON.parse(fs.readFileSync(new URL("../public/results.json", import.meta.url), "utf8"));

test("formats centiseconds cleanly", () => {
  assert.equal(formatCentis(-1), "DNF");
  assert.equal(formatCentis(-2), "DNS");
  assert.equal(formatCentis(0), "—");
  assert.equal(formatCentis(6797), "1:07.97");
  assert.equal(formatCentis(650), "6.50s");
});

test("keeps personal bests strictly separated across all platforms for WeiWS", () => {
  assert.ok(Array.isArray(data.records) && data.records.length > 0);
  const { records } = annotateBreakthroughs(data.records);
  const groups = computeBestsBySource(records);
  for (const required of ["WCA","CCS","CCA","中匈赛","SSL","地方赛","线上赛"]) {
    assert.ok(groups.some((g) => g.source === required), `Missing source ${required}`);
  }
  for (const g of groups) {
    for (const item of g.bests) {
      if (item.singleRecord) assert.equal(item.singleRecord.source, g.source);
      if (item.averageRecord) assert.equal(item.averageRecord.source, g.source);
    }
  }
  assert.ok(data.onecube?.competitions?.length >= 4);
  assert.ok(computeCityVisits(records).length >= 1);
  assert.ok(getEventTiers("333").length >= 5);
});

test("strictly verifies 2026CCA江西冬季魔方赛 open (finals) and group (prelim) medals for WeiWS", () => {
  assert.equal(extractRecordMedals({ round: "初赛", position: 1, best: 700 }).length, 0);
  assert.equal(extractRecordMedals({ round: "复赛", position: 1, best: 700 }).length, 0);
  const jxRecords = data.records.filter((r) => r.competition === "2026CCA江西冬季魔方赛");
  assert.ok(jxRecords.length >= 4);
  const jxMedals = summarizeMedals(jxRecords);
  assert.equal(jxMedals.openCount, 2);
  assert.equal(jxMedals.groupCount, 1);
  for (const r of jxRecords) {
    if (r.round !== "决赛") {
      assert.equal(extractRecordMedals(r).some((m) => m.scope === "open"), false);
    }
  }
});

test("analyzes Ao5 dropped solves including DNF", () => {
  const info = analyzeAttempts({ attempts: [-1, 336, 326, 345, 267], average: 336 });
  assert.equal(info.format, "Ao5");
  assert.equal(info.fastestIndex, 4);
  assert.equal(info.slowestIndex, 0);
});
