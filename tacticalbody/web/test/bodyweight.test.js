const assert = require("assert");
const E = require("../src/engine.js");
const D = require("../src/data.js");
const prog = E.initProgFromBaseline({ worktop: 8, full: 1, sts: 14, plank: 25 });
const noLimits = [];
const sess = (day, extra) => E.buildSession(day, Object.assign({ prog, limits: noLimits, mode: "full", plan: "bw" }, extra || {}));
let n = 0; const t = (name, fn) => { fn(); n++; console.log("ok -", name); };

t("classic plan is unchanged by the plan switch", () => {
  assert.strictEqual(E.scheduledType(2), "A");
  assert.strictEqual(E.scheduledType(2, "abc"), "A");
  assert.strictEqual(E.scheduledType(1, "bw"), "TEST");
  assert.strictEqual(E.scheduledType(28, "bw"), "TEST");
});

t("bodyweight plan cycles chest, back, shoulders, arms, legs, full, mobility", () => {
  const got = [2, 3, 4, 5, 6, 7, 8].map(d => E.scheduledType(d, "bw"));
  assert.deepStrictEqual(got, ["BW_CHEST", "BW_BACK", "BW_SHOULDERS", "BW_ARMS", "BW_LEGS", "BW_FULL", "MOB"]);
});

t("every bodyweight exercise exists in the library", () => {
  for (const type of Object.keys(D.BW_PLAN)) for (const [id] of D.BW_PLAN[type]) assert.ok(D.EX[id], id);
});

t("chest day has nine working sets, no ladder exercises", () => {
  const s = sess(2);
  assert.strictEqual(s.type, "BW_CHEST");
  const work = s.steps.filter(x => x.kind === "reps" || x.kind === "hold");
  assert.strictEqual(work.length, 9);
  assert.ok(work.every(x => x.fam === null));
  assert.ok(!work.some(x => D.LADDERS && Object.values(D.LADDERS).flat().includes(x.exId)));
});

t("light mode drops one set per exercise", () => {
  const work = s => s.steps.filter(x => x.kind === "reps" || x.kind === "hold").length;
  assert.strictEqual(work(sess(2, { mode: "light" })), 6);
});

t("leg day includes a timed wall sit with seconds as target", () => {
  const hold = sess(6).steps.find(x => x.kind === "hold");
  assert.strictEqual(hold.exId, "bw_wallsit");
  assert.strictEqual(hold.secs, 45);
});

t("recovery mode defers a bodyweight strength day to a recovery walk", () => {
  const s = sess(2, { mode: "recovery" });
  assert.strictEqual(s.type, "RECOVERY");
  assert.strictEqual(s.deferred, true);
});

t("challenge target rises from the start to 100 and holds", () => {
  assert.strictEqual(E.pushTarget(1, 8), 8);
  assert.strictEqual(E.pushTarget(42, 8), 100);
  assert.strictEqual(E.pushTarget(90, 8), 100);
  let prev = 0;
  for (let d = 1; d <= 42; d++) { const v = E.pushTarget(d, 8); assert.ok(v >= prev, "never falls"); prev = v; }
  assert.strictEqual(E.pushTarget(1, 100), 100);
});

t("challenge day counts from the start date", () => {
  assert.strictEqual(E.challengeDay("2026-12-01", "2026-12-01"), 1);
  assert.strictEqual(E.challengeDay("2026-12-01", "2026-12-18"), 18);
  assert.strictEqual(E.addDays("2026-12-31", 1), "2027-01-01");
});

t("streak counts consecutive met days, and today only breaks it once it is over", () => {
  const ch = { start: "2026-12-01", base: 8 };
  const log = { "2026-12-01": 8, "2026-12-02": 10 };
  assert.strictEqual(E.pushStreak(ch, log, "2026-12-02"), 2);
  assert.strictEqual(E.pushStreak(ch, log, "2026-12-03"), 2); // today not logged yet: streak still from yesterday
  // a missed day in the middle breaks the run: 12-02 is absent, so only today counts
  const gap = { "2026-12-01": 8, "2026-12-03": 12 };
  assert.strictEqual(E.pushStreak(ch, gap, "2026-12-03"), 1);
  assert.strictEqual(E.pushStreak(null, {}, "2026-12-03"), 0);
});

console.log(`${n} bodyweight and challenge tests passed`);
