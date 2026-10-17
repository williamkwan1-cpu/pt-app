import pathlib
u = pathlib.Path("/home/claude/tacticalbody/src/ui.js"); x = u.read_text()

def rep(old, new):
    global x
    assert old in x, "NOT FOUND: " + old[:90]
    x = x.replace(old, new, 1)

# ---- icons + nav
rep('/* ---------- routing ---------- */', r'''/* ---------- icons ---------- */
const ICON = {
  today: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/></svg>',
  fuel: '<svg viewBox="0 0 24 24"><path d="M12 3c1 4 5 5.5 5 10a5 5 0 0 1-10 0c0-2.2 1.2-3.6 2.4-4.8.3 1.7 1.1 2.6 2.1 2.8C11 9 11 6 12 3z"/></svg>',
  progress: '<svg viewBox="0 0 24 24"><path d="M3 17l6-6 4 4 7-8"/><path d="M15 7h5v5"/></svg>',
  profile: '<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/></svg>',
  back: '<svg viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6"/></svg>',
  skip: '<svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg>',
  pause: '<svg viewBox="0 0 24 24"><path d="M9 5v14M15 5v14"/></svg>',
  play: '<svg viewBox="0 0 24 24"><path d="M7 5l12 7-12 7z"/></svg>',
  close: '<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  soundOn: '<svg viewBox="0 0 24 24"><path d="M4 10v4h4l5 4V6L8 10z"/><path d="M16.5 8.5a5 5 0 0 1 0 7"/></svg>',
  soundOff: '<svg viewBox="0 0 24 24"><path d="M4 10v4h4l5 4V6L8 10z"/><path d="M17 9l4 6M21 9l-4 6"/></svg>'
};

/* ---------- routing ---------- */''')
rep('''<nav class="tabs" aria-label="Sections">${[["today", "Today"], ["fuel", "Fuel"], ["progress", "Progress"], ["profile", "Profile"]].map(([k, n]) => `<button data-act="tab" data-v="${k}" aria-current="${tab === k}">${n}</button>`).join("")}</nav>''',
'''<nav class="tabs" aria-label="Sections">${[["today", "Today"], ["fuel", "Fuel"], ["progress", "Progress"], ["profile", "Me"]].map(([k, n]) => `<button data-act="tab" data-v="${k}" aria-current="${tab === k}">${ICON[k]}<span>${n}</span></button>`).join("")}</nav>''')

# ---- Today: replace viewToday + checkinCard
start = x.index("/* ---------- TODAY ---------- */"); end = x.index("function summaryList(s) {")
x = x[:start] + r'''/* ---------- TODAY ---------- */
const SHORT = { TEST: "Test", A: "Str A", B: "Str B", C: "Circuit", WALK: "Walk", LONG: "Long", MOB: "Mobility" };
function weekStrip(day) {
  const wk = E.weekOf(Math.min(day, 28)), first = (wk - 1) * 7 + 1;
  const st = new Map(db.records.filter(r => r.block === db.block && r.counts).map(r => [r.day, r.status]));
  let cells = "";
  for (let d = first; d < first + 7 && d <= 28; d++) {
    const s = st.get(d);
    const cls = s === "done" || s === "carried" ? "done" : s === "skipped" ? "skip" : d === day ? "today" : "";
    cells += `<div class="${cls}" title="Day ${d}"><b>${d}</b><span>${SHORT[E.scheduledType(d)]}</span></div>`;
  }
  return `<div class="weekstrip" aria-label="This week">${cells}</div>`;
}
function viewToday() {
  const day = dayNow();
  const c = todayCheckin();
  const alert = backAlertNow();
  let html = `<div class="topbar"><div class="brand">Tactical<b>Body</b></div></div>`;
  if (day <= 28) html += `<div class="dayhero"><div class="daynum num" aria-hidden="true">${day}</div><div class="meta"><b>Day ${day} of 28</b><span>Week ${E.weekOf(day)}, block ${db.block}</span></div></div>${weekStrip(day)}`;
  if (alert === "severe") html += `<div class="banner bad"><b>You rated your back 5 today.</b><span>Training is switched to gentle recovery. Check the warning signs now.</span><button class="btn danger" data-act="redflags">Check warning signs</button></div>`;
  else if (alert === "persistent") html += `<div class="banner warn"><b>Back pain three days running.</b><span>Get it checked by your GP or a physio. Sessions keep adapting, but don't train through pain that's getting worse.</span><button class="linkbtn" data-act="redflags" style="align-self:flex-start">When to get urgent help</button></div>`;

  if (day > 28) {
    html += `<div class="card hero"><h2>Operation 28 complete</h2><p class="muted">Your retest is in Progress. Start the next block to keep building from your current levels.</p><button class="btn primary big" data-act="next-block">Start block ${db.block + 1}</button></div>`;
  } else {
    const s = sessionFor(day);
    const done = doneToday();
    const moves = summaryList(s);
    const nMoves = (moves.match(/<li>/g) || []).length;
    const modeChip = c ? `<span class="chip ${s.mode}">${s.mode === "full" ? "Full session" : s.mode === "light" ? "Lighter today" : "Recovery day"}</span>` : "";
    const parts = s.name.split(" · ");
    const focus = parts[1] ? parts[1][0].toUpperCase() + parts[1].slice(1) + ", about " : "About ";
    html += `<div class="card hero mission">
      <div class="row between"><h2>${esc(parts[0])}</h2>${modeChip}</div>
      <p class="sub">${esc(focus)}${s.estMins} minutes</p>
      ${s.deferred ? `<p class="small">Your ${esc(window.SESSION_INFO[s.scheduled].short)} session is on hold. Do this recovery session instead and the programme picks up when you feel better.</p>` : ""}
      ${done ? `<p class="small" style="color:var(--ok)">You've trained today. This is tomorrow's session if you want to get ahead.</p>` : ""}
      <details class="moves"><summary>See the ${nMoves} parts</summary><ul class="exlist">${moves}</ul></details>
      <button class="btn primary big" data-act="start">${s.type === "TEST" ? "Start the test" : "Start"}</button>
      ${s.type !== "TEST" && !s.deferred ? `<button class="linkbtn" data-act="skip-ask" style="align-self:center">Skip this session</button>` : ""}
      <div id="skip-confirm"></div>
    </div>`;
  }
  const wm = weekMinutes();
  const f = E.fastingStatus(new Date(), db.profile.eatStart, db.profile.eatEnd);
  html += `<div class="grid2">
    <button class="tile" data-act="tab" data-v="fuel"><span class="label">${f.state === "fasting" ? "Fasting" : "Eating window"}</span><div class="big">${hm(f.minsLeft)}</div><span class="small muted">${f.state === "fasting" ? "until you eat" : "until the kitchen closes"}</span></button>
    <div class="tile"><span class="label">Active minutes, 7 days</span><div class="big">${wm}<small> of 150</small></div><div class="bar"><i style="width:${Math.min(100, wm / 1.5)}%"></i></div></div>
  </div>`;
  const active = db.limits.filter(l => l.active);
  html += `<button class="quietrow" data-act="adjust"><span>${active.length ? "Something else hurting?" : "Something hurting?"}</span><b>Report it</b></button>`;
  if (active.length) html += `<div class="limits">${active.map(l => `<span class="chip recovery">${esc(window.AREA_NAMES[l.area])}, ${["", "niggle", "sore", "painful"][l.severity]} <button data-act="resolve" data-id="${l.id}">Better now</button></span>`).join("")}</div>`;
  return html;
}
function sheetCheckin() {
  const d = window._ci || (window._ci = {});
  const qs = [["sleep", "How did you sleep?", "badly", "great"], ["energy", "Energy", "flat", "high"], ["soreness", "Muscle soreness", "none", "very sore"], ["back", "Lower back", "fine", "bad"]];
  openSheet(`<h2 class="brand">Quick check-in</h2><p class="small muted">Four taps. Today's session is set from your answers.</p>
    ${qs.map(([k, n, lo, hi]) => `<div class="q"><span class="small">${n}</span><div class="seg">${[1, 2, 3, 4, 5].map(v => `<button data-act="ci" data-k="${k}" data-v="${v}" aria-pressed="${d[k] === v}">${v}</button>`).join("")}</div><div class="scale"><span>1 ${lo}</span><span>5 ${hi}</span></div></div>`).join("")}
    <button class="btn primary big" data-act="ci-save" ${qs.every(([k]) => d[k]) ? "" : "disabled"}>Save and start</button>`);
}
''' + x[end:]

# ---- Fuel
rep('''return `<div class="topbar"><div class="brand">Fuel</div><span class="label">${fmtDate(dateKey())}</span></div>
  <div class="card hero"><span class="label">${st.state === "fasting" ? `Fasting · ${st.fastHours} h fast` : "Eating window open"}</span>''',
'''return `<h1 class="page-title">Fuel</h1>
  <div class="card hero"><span class="label">${st.state === "fasting" ? `Fasting, ${st.fastHours}-hour fast` : "Eating window open"}</span>''')
rep('<div class="row between"><h3>Protein</h3><span class="mono">${total} / ${t.protein} g</span></div>',
    '<div class="row between"><h3>Protein today</h3><span class="mono" style="color:var(--khaki)">${total} of ${t.protein} g</span></div>')
# ---- Progress
rep('''let html = `<div class="topbar"><div class="brand">Progress</div><span class="label">Block ${db.block}</span></div>''', '''let html = `<h1 class="page-title">Progress</h1>''')
rep('<div class="k">waist · goal ${cmToIn(p.goalWaistCm)}"</div>', '<div class="k">Waist, goal ${cmToIn(p.goalWaistCm)}"</div>')
rep('<div class="k">kg · checkpoint ${p.goalWeightKg}</div>', '<div class="k">kg, checkpoint ${p.goalWeightKg}</div>')
rep('<div class="k">waist ÷ height · under 0.5 is healthy</div>', '<div class="k">Waist to height, under 0.5 is healthy</div>')
rep('<div class="card"><div class="row between"><h3>Operation 28</h3><span class="mono small muted">${Math.min(day - 1, 28)}/28</span></div>',
    '<div class="card"><div class="row between"><h3>Operation 28</h3><span class="small muted">${Math.min(day - 1, 28)} of 28 days</span></div>')
rep('<span class="label">${esc(window.FAMILY_NAMES[f])} · L${s.level}/${window.LADDERS[f].length}</span><br>',
    '<span class="label">${esc(window.FAMILY_NAMES[f])}, level ${s.level} of ${window.LADDERS[f].length}</span><br>')
rep('<li><span>${fmtDate(r.date)} · ${esc(window.SESSION_INFO[r.type].short)}</span><span class="t">${r.minutes} min${r.rpe ? ` · effort ${r.rpe}` : ""}</span></li>',
    '<li><span>${esc(window.SESSION_INFO[r.type].short)}<br><span class="small muted">${fmtDate(r.date)}</span></span><span class="t">${r.minutes} min${r.rpe ? `, effort ${r.rpe}` : ""}</span></li>')
# ---- Profile header
i = x.index('<div class="topbar"><div class="brand">Profile</div>'); j = x.index('</div>', x.index('</span>', i)) + 6
x = x[:i] + '<h1 class="page-title">Me</h1>' + x[j:]
# ---- onboarding
rep('<span class="label">Step 1 of 3 · Readiness</span>', '<span class="label">Step 1 of 3</span>')
rep('<span class="label">Step 2 of 3 · About you</span>', '<span class="label">Step 2 of 3</span>')
rep('<span class="label">Step 3 of 3 · Eating window</span>', '<span class="label">Step 3 of 3</span>')
rep('<div class="brand" style="font-size:44px">Tactical<b>Body</b></div>', '<div class="daynum" style="font-size:64px;line-height:.9">TacticalBody</div>')
rep('<div class="card hero"><span class="label">Operation 28</span><h2>28 days. No kit.</h2>', '<div class="card hero"><h2>Operation 28: 28 days, no kit</h2>')
rep('<li><span>Days 2–27</span><span class="t">Strength · walk · circuit · mobility</span></li>', '<li><span>Days 2–27</span><span class="t">Strength, walks, circuits, mobility</span></li>')
# ---- sheets
rep('<span class="label">Back pain · NHS guidance</span><h2 class="brand">When to get help</h2>', '<h2 class="brand">Back pain: when to get help</h2><span class="label">From the NHS back pain guidance</span>')
rep('<span class="label">Adjust training</span><h2 class="brand">Report a problem</h2>', '<h2 class="brand">Something hurting?</h2><span class="label">Today\'s session swaps to safer moves straight away.</span>')
# ---- mission
rep('''const where = `${esc(R.sess.name)}${st.finisher ? " · burn finisher" : st.round ? ` · round ${st.round}/${st.rounds}` : ""}`;''',
    '''const where = `${esc(R.sess.name.split(" · ")[0])}${st.finisher ? ", burn finisher" : st.round ? `, round ${st.round} of ${st.rounds}` : ""}`;''')
rep('''<div class="m-top"><span class="label" style="max-width:60%">${where}</span><div class="row" style="gap:6px"><button class="btn" data-act="m-sound" style="padding:7px 11px;font-size:13px">${R.sound ? "Sound on" : "Sound off"}</button><button class="btn" data-act="m-end" style="padding:7px 11px;font-size:13px">End</button></div></div>''',
    '''<div class="m-top"><button class="iconbtn" data-act="m-end" aria-label="End mission">${ICON.close}</button><span class="where">${where}</span><button class="iconbtn" data-act="m-sound" aria-label="${R.sound ? "Sound on, tap to mute" : "Sound off, tap to unmute"}">${R.sound ? ICON.soundOn : ICON.soundOff}</button></div>''')
rep('''<div class="ctrls"><button class="btn" data-act="m-back">Back</button><button class="btn primary" data-act="m-pause" ${R.running || R.testState === "running" ? "" : "disabled"}>${R.paused ? "Resume" : "Pause"}</button><button class="btn" data-act="m-skip">Skip</button></div>''',
    '''<div class="ctrls"><button class="btn" data-act="m-back">${ICON.back}Back</button><button class="btn primary" data-act="m-pause" ${R.running || R.testState === "running" ? "" : "disabled"}>${R.paused ? ICON.play + "Resume" : ICON.pause + "Pause"}</button><button class="btn" data-act="m-skip">Skip${ICON.skip}</button></div>''')
rep('<span class="mono small muted">${st.perSide ? "reps each side" : "reps"}</span>', '<span class="small muted">${st.perSide ? "reps each side" : "reps"}</span>')
rep('''$("m-in").innerHTML = `<span class="label">Mission complete · Day ${R.day}</span><h1 class="brand" style="font-size:40px">${esc(s.name)}</h1>
    <span class="mono small muted">${R.minutes} min</span>''',
    '''$("m-in").innerHTML = `<span class="label">Day ${R.day} done in ${R.minutes} min</span><h1 class="page-title">How did it go?</h1>''')
# ---- start flow
rep('''case "start": if (!todayCheckin()) { toast("Do today's check-in first"); document.querySelector(".seg button")?.focus(); break; } startMission(); break;''',
    '''case "start": if (!todayCheckin()) { sheetCheckin(); break; } startMission(); break;''')
rep('''case "ci": { window._ci = window._ci || {}; window._ci[b.dataset.k] = +v; render(); break; }''',
    '''case "ci": { window._ci = window._ci || {}; window._ci[b.dataset.k] = +v; sheetCheckin(); break; }''')
rep('''case "ci-save": { const c = window._ci; const r = E.readiness(c); db.checkins[dateKey()] = Object.assign({}, c, r); window._ci = {}; save(); render(); toast(r.mode === "full" ? "Good to go: full session" : r.mode === "light" ? "Lighter session today" : "Recovery day: walk and mobility"); break; }''',
    '''case "ci-save": { const c = window._ci; const r = E.readiness(c); db.checkins[dateKey()] = Object.assign({}, c, r); window._ci = {}; save(); closeSheet(); render(); toast(r.mode === "full" ? "Full session today" : r.mode === "light" ? "Lighter session today" : "Recovery day: walk and mobility"); if (r.mode !== "recovery") startMission(); break; }''')
u.write_text(x)
print("patched. remaining middle dots:", [l.strip()[:70] for l in x.splitlines() if " · " in l])
