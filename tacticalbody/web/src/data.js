/* TacticalBody — exercise library and programme data.
   No kit. Back-friendly by default (no sit-ups, no flutter kicks, no jumping). */

const EX = {
  /* ---- bodyweight split (fixed sets and reps, no progression ladder) ---- */
  bw_pushup:   { n: "Press-up", m: "reps", cue: "Hands under your shoulders, body in one straight line. Lower until your chest nearly touches the floor, then press up. Use the worktop version if this is too hard.", stress: ["shoulders", "wrists", "lower_back"] },
  bw_wide:     { n: "Wide press-up", m: "reps", cue: "Hands wider than your shoulders, elbows out. Lower to a fist from the floor.", stress: ["shoulders", "wrists"] },
  bw_decline:  { n: "Decline press-up", m: "reps", cue: "Feet raised on a sofa or bed, hands on the floor under your shoulders. Keep the body straight.", stress: ["shoulders", "wrists", "lower_back"] },
  bw_towelrow: { n: "Towel doorframe row", m: "reps", cue: "Loop a towel around a sturdy doorknob or bar. Lean back on straight arms and pull your chest to your hands. Keep the body straight.", stress: ["shoulders"] },
  bw_tablerow: { n: "Table row", m: "reps", cue: "Lie under a sturdy table, grip its edge and pull your chest up to it. Keep the body straight. Check the table won't tip.", stress: ["shoulders", "lower_back"] },
  bw_onearm:   { n: "One-arm towel row", m: "reps", perSide: true, cue: "One hand on the towel, lean back and pull without twisting. Reps are per side.", stress: ["shoulders"] },
  bw_superman: { n: "Superman lift", m: "reps", cue: "Lie face down and lift arms and legs a few centimetres. Lift only as far as is comfortable and lower slowly.", stress: ["lower_back"] },
  bw_pike:     { n: "Pike press-up", m: "reps", cue: "Hips high, hands shoulder-width apart. Lower the top of your head towards the floor between your hands, then press up.", stress: ["shoulders", "wrists"] },
  bw_yt:       { n: "Y-T raise", m: "reps", cue: "Lie face down. Move the arms in a Y, then a T, with thumbs up. Small, slow movements.", stress: ["shoulders"] },
  bw_snow:     { n: "Reverse snow angel", m: "reps", cue: "Lie face down, forehead on the floor. Sweep the arms out and up like a snow angel, keeping the chest down.", stress: ["shoulders"] },
  bw_diamond:  { n: "Diamond press-up", m: "reps", cue: "Hands together under your chest in a diamond shape. Lower slowly and press up through the triceps. Kneel if needed.", stress: ["shoulders", "wrists"] },
  bw_chairdip: { n: "Chair dip", m: "reps", cue: "Hands on the edge of a sturdy chair behind you, legs bent. Lower until your elbows are at about 90 degrees, then press up. Put the chair against a wall so it can't slide.", stress: ["shoulders"] },
  bw_towelcurl:{ n: "Towel curl", m: "reps", cue: "Stand on the middle of a towel and hold both ends. Curl your hands up towards your shoulders, elbows by your sides.", stress: [] },
  bw_splitsq:  { n: "Split squat", m: "reps", perSide: true, cue: "Staggered stance, one hand on a wall for balance. Lower the back knee towards the floor. Reps are per side.", stress: ["knees"] },
  bw_stepup:   { n: "Step-up", m: "reps", perSide: true, cue: "Step onto a low, sturdy step, drive through the front heel and step back down slowly. Reps are per side.", stress: ["knees"] },
  bw_glute:    { n: "Single-leg glute bridge", m: "reps", perSide: true, cue: "Lie on your back with one knee bent. Drive your hips up and squeeze the glutes. Reps are per side.", stress: [] },
  bw_wallsit:  { n: "Wall sit", m: "hold", cue: "Back flat on a wall, knees bent to about 90 degrees above the ankles. Hold.", stress: ["knees"] },
  bw_calf:     { n: "Single-leg calf raise", m: "reps", perSide: true, cue: "Hold a wall, rise onto the ball of one foot and lower slowly. Reps are per side.", stress: [] },
  bw_airsquat: { n: "Air squat", m: "reps", cue: "Hips back and down to thighs parallel, heels flat, chest up.", stress: ["knees"] },
  bw_plank:    { n: "Plank", m: "hold", cue: "Forearms on the floor, body in one straight line. Breathe steadily.", stress: [] },

  /* ---- warm-up ---- */
  march:      { n: "March on the spot", m: "secs", cue: "Knees to hip height, swing the arms. Build the pace gradually." },
  catcow:     { n: "Cat-cow", m: "secs", cue: "On hands and knees. Slowly round then gently arch the back, only within a comfortable range." },
  hipcircles: { n: "Hip circles", m: "secs", cue: "Hands on hips, big slow circles. Change direction halfway." },
  openbook:   { n: "Open book", m: "secs", cue: "Lie on your side, knees bent. Open the top arm across to the floor behind you. Switch sides halfway." },
  armcircles: { n: "Arm circles", m: "secs", cue: "Small to large circles, then reverse. Keep the ribs down." },

  /* ---- push ladder ---- */
  push_wall:    { n: "Wall press-up", fam: "push", lvl: 1, m: "reps", cue: "Hands on the wall at chest height, body straight. Bring the chest to the wall and press away.", stress: ["shoulders", "wrists"] },
  push_worktop: { n: "Worktop press-up", fam: "push", lvl: 2, m: "reps", cue: "Hands on the edge of the kitchen worktop. Straight line from heels to head, chest to the edge.", stress: ["shoulders", "wrists"] },
  push_stairs:  { n: "Low incline press-up", fam: "push", lvl: 3, m: "reps", cue: "Hands on the 2nd or 3rd stair. Squeeze glutes, lower until your chest nearly touches.", stress: ["shoulders", "wrists"] },
  push_knee:    { n: "Knee press-up", fam: "push", lvl: 4, m: "reps", cue: "Knees down, straight line from knees to head. Chest to a fist from the floor.", stress: ["shoulders", "wrists"] },
  push_full:    { n: "Press-up", fam: "push", lvl: 5, m: "reps", cue: "Body rigid, elbows about 45° from your sides. Chest to a fist from the floor.", stress: ["shoulders", "wrists", "lower_back"] },
  push_tempo:   { n: "Slow press-up", fam: "push", lvl: 6, m: "reps", cue: "3 seconds down, 1 second pause, press up. Full body tension throughout.", stress: ["shoulders", "wrists", "lower_back"] },

  /* ---- pull ladder (doorframe) ---- */
  pull_door1: { n: "Doorframe row", fam: "pull", lvl: 1, m: "reps", cue: "Grip both sides of a doorframe, feet near the frame, lean back a little on straight arms. Pull your chest to the frame, squeeze the shoulder blades.", stress: ["shoulders"] },
  pull_door2: { n: "Deep doorframe row", fam: "pull", lvl: 2, m: "reps", cue: "Feet closer to the frame so you lean back further. Body straight, pull chest to the frame.", stress: ["shoulders"] },
  pull_door3: { n: "Slow doorframe row", fam: "pull", lvl: 3, m: "reps", cue: "Deep lean. Pull in, then take 3 seconds to lower back out.", stress: ["shoulders"] },
  pull_door4: { n: "One-arm doorframe row", fam: "pull", lvl: 4, m: "reps", perSide: true, cue: "One hand on the frame, lean back, pull without twisting. Reps are per side.", stress: ["shoulders"] },

  /* ---- legs ladder ---- */
  legs_sts:   { n: "Sit-to-stand", fam: "legs", lvl: 1, m: "reps", cue: "From a sturdy chair, stand up without using your hands, then sit back down slowly.", stress: ["knees"] },
  legs_chair: { n: "Chair squat", fam: "legs", lvl: 2, m: "reps", cue: "Sit back until you lightly touch the chair, then stand. Don't flop down.", stress: ["knees"] },
  legs_air:   { n: "Air squat", fam: "legs", lvl: 3, m: "reps", cue: "Hips back and down to thighs parallel, heels flat, chest up.", stress: ["knees"] },
  legs_split: { n: "Split squat", fam: "legs", lvl: 4, m: "reps", perSide: true, cue: "Staggered stance, hand on a wall. Lower the back knee towards the floor. Reps are per side.", stress: ["knees"] },
  legs_lunge: { n: "Reverse lunge", fam: "legs", lvl: 5, m: "reps", perSide: true, cue: "Hold the stair rail or a wall. Step one foot back and lower the back knee towards the floor, front knee over the ankle. Push through the front heel to stand. Reps per side.", stress: ["knees"] },
  legs_tempo: { n: "Slow squat", fam: "legs", lvl: 6, m: "reps", cue: "3 seconds down, pause at the bottom, stand up.", stress: ["knees"] },

  /* ---- core: front hold ladder ---- */
  front_knee:  { n: "Knee plank", fam: "front", lvl: 1, m: "hold", cue: "Forearms and knees down, straight line knees to head. Brace like you're about to be poked in the stomach.", stress: ["shoulders"] },
  front_plank: { n: "Front plank", fam: "front", lvl: 2, m: "hold", cue: "Forearms down, squeeze glutes, ribs down. Don't let the hips sag.", stress: ["shoulders", "lower_back"] },
  front_taps:  { n: "Plank shoulder taps", fam: "front", lvl: 3, m: "hold", cue: "High plank, feet wide. Slowly tap opposite shoulder without the hips rocking.", stress: ["shoulders", "wrists", "lower_back"] },

  /* ---- core: side hold ladder ---- */
  side_knee: { n: "Side plank (knees)", fam: "side", lvl: 1, m: "hold", perSide: true, cue: "Elbow under shoulder, knees bent, hips lifted in a straight line. Time is per side.", stress: ["shoulders"] },
  side_full: { n: "Side plank", fam: "side", lvl: 2, m: "hold", perSide: true, cue: "Elbow under shoulder, feet stacked, hips high. Time is per side.", stress: ["shoulders"] },

  /* ---- core: fixed back-friendly moves ---- */
  deadbug: { n: "Dead bug", m: "reps", perSide: true, fixed: 8, cue: "On your back, arms up, knees over hips. Lower opposite arm and leg slowly, lower back pressed down. Reps per side." },
  birddog: { n: "Bird dog", m: "reps", perSide: true, fixed: 8, cue: "On hands and knees. Reach opposite arm and leg long, hold 2 seconds, keep the back flat. Reps per side." },
  calf:    { n: "Calf raise", m: "reps", fixed: 15, cue: "Stand tall, fingertips on a wall for balance. Rise as high as you can, pause, lower slowly. Harder: do it on the bottom stair so your heels drop below the step.", stress: [] },
  ytraise: { n: "Floor Y-T raises", m: "reps", fixed: 10, cue: "Lie face down, forehead resting on a folded towel. Lift both arms into a Y, lower, then out to a T, lower. That's one rep. Squeeze the shoulder blades, keep your chest and legs on the floor so the back stays neutral.", stress: ["shoulders"] },
  bridge:  { n: "Glute bridge", m: "reps", fixed: 12, cue: "On your back, feet flat. Drive through the heels, squeeze glutes at the top, lower slowly.", stress: [] },

  /* ---- conditioning (low impact) ---- */
  march_fast: { n: "Fast march", m: "secs", cue: "Quick march, pump the arms. Get breathing hard but stay in control." },
  reach_squat:{ n: "Squat to overhead reach", m: "secs", cue: "Squat to your comfortable depth, stand and reach both arms overhead. Steady rhythm.", stress: ["knees"] },

  /* ---- walking ---- */
  walk:      { n: "Brisk walk", m: "secs", cue: "Walk fast enough that you can talk but not sing. Stand tall, swing the arms." },
  walk_long: { n: "Long brisk walk", m: "secs", cue: "Steady brisk pace. From week 3, pick a route with a hill or two to raise the effort." },

  /* ---- mobility / cool-down ---- */
  hipflexor:  { n: "Hip flexor stretch", m: "secs", cue: "Half-kneeling, tuck the pelvis and shift forward gently. Switch sides halfway." },
  hamstring:  { n: "Towel hamstring stretch", m: "secs", cue: "On your back, towel round one foot, raise the straight leg until you feel a stretch. Switch halfway." },
  chest:      { n: "Doorway chest stretch", m: "secs", cue: "Forearm on the doorframe, step through gently until you feel the chest open. Switch halfway." },
  threadneedle:{ n: "Thread the needle", m: "secs", cue: "On hands and knees, slide one arm under the other and rotate. Switch halfway." },
  kneehug:    { n: "Knees to chest", m: "secs", cue: "On your back, hug both knees in gently and breathe slowly." },
  childs:     { n: "Child's pose", m: "secs", cue: "Sit back towards your heels, arms long, slow breaths." },

  /* ---- baseline / retest ---- */
  test_worktop: { n: "Test: worktop press-ups", m: "test", unit: "reps", cue: "Hands on the worktop edge. As many good reps as you can, no time limit. Stop when form breaks." },
  test_full:    { n: "Test: full press-ups", m: "test", unit: "reps", cue: "As many full press-ups as you can with good form. Enter 0 if you can't do one yet." },
  test_sts:     { n: "Test: sit-to-stand, 60 seconds", m: "test", unit: "reps", timed: 60, cue: "From a chair, stand fully and sit back down, no hands. Count every stand in 60 seconds." },
  test_plank:   { n: "Test: plank hold", m: "test", unit: "secs", countUp: true, cue: "Front plank on forearms. Start the clock, hold with good form, stop when your hips sag or back complains." }
};

/* YouTube search phrases for "Watch how"; anything not listed searches by its name */
const VIDEO_Q = {
  bw_pushup: "push up form", bw_wide: "wide push up", bw_decline: "decline push up feet elevated",
  bw_towelrow: "towel door row", bw_tablerow: "table row bodyweight", bw_onearm: "one arm towel row", bw_superman: "superman back exercise",
  bw_pike: "pike push up", bw_yt: "prone y t raise", bw_snow: "reverse snow angel",
  bw_diamond: "diamond push up", bw_chairdip: "chair dips", bw_towelcurl: "towel curl bicep",
  bw_splitsq: "split squat bodyweight", bw_stepup: "step up exercise", bw_glute: "single leg glute bridge",
  bw_wallsit: "wall sit", bw_calf: "single leg calf raise", bw_airsquat: "bodyweight squat", bw_plank: "forearm plank",
  push_wall: "wall push up", push_worktop: "incline push up kitchen counter", push_stairs: "incline push up on stairs",
  push_knee: "knee push up", push_full: "push up", push_tempo: "slow tempo push up",
  pull_door1: "doorframe row", pull_door2: "doorframe row", pull_door3: "doorframe row slow", pull_door4: "single arm doorframe row",
  legs_sts: "sit to stand exercise", legs_chair: "box squat to chair", legs_air: "bodyweight squat", legs_split: "split squat bodyweight",
  legs_lunge: "reverse lunge", legs_tempo: "tempo bodyweight squat", front_knee: "knee plank", front_plank: "forearm plank",
  front_taps: "plank shoulder taps", side_knee: "modified side plank knees", side_full: "side plank",
  deadbug: "dead bug exercise", birddog: "bird dog exercise", bridge: "glute bridge", calf: "standing calf raise bodyweight",
  ytraise: "prone Y T raise", march_fast: "fast march in place exercise", reach_squat: "squat to overhead reach",
  march: "march on the spot warm up", catcow: "cat cow stretch", hipcircles: "standing hip circles", openbook: "open book stretch",
  armcircles: "arm circles warm up", hipflexor: "half kneeling hip flexor stretch", hamstring: "towel hamstring stretch lying",
  chest: "doorway chest stretch", threadneedle: "thread the needle stretch", kneehug: "knees to chest stretch", childs: "child's pose",
  test_worktop: "incline push up kitchen counter", test_full: "push up", test_sts: "sit to stand exercise", test_plank: "forearm plank"
};

/* Ladders in order, used by the progression engine */
const LADDERS = {
  push:  ["push_wall", "push_worktop", "push_stairs", "push_knee", "push_full", "push_tempo"],
  pull:  ["pull_door1", "pull_door2", "pull_door3", "pull_door4"],
  legs:  ["legs_sts", "legs_chair", "legs_air", "legs_split", "legs_lunge", "legs_tempo"],
  front: ["front_knee", "front_plank", "front_taps"],
  side:  ["side_knee", "side_full"]
};
const FAMILY_NAMES = { push: "Push", pull: "Pull", legs: "Legs", front: "Core (front)", side: "Core (side)" };

/* Rep families start a new level at 8 reps and level up at 15.
   Hold families start at 20 s and level up at 60 s. */
const LEVEL_RULES = {
  reps: { start: 8, step: 2, levelUpAt: 15, floor: 4 },
  hold: { start: 20, step: 5, levelUpAt: 60, floor: 10 }
};

/* Week scaling for the 28-day block. Week 4 consolidates before the retest. */
const WEEKS = {
  1: { rounds: 2, rest: 45, circuit: [20, 40], circuitRounds: 3, walk: 25, longWalk: 35 },
  2: { rounds: 3, rest: 40, circuit: [25, 35], circuitRounds: 3, walk: 30, longWalk: 40 },
  3: { rounds: 3, rest: 35, circuit: [30, 30], circuitRounds: 3, walk: 30, longWalk: 45 },
  4: { rounds: 2, rest: 40, circuit: [25, 35], circuitRounds: 2, walk: 30, longWalk: 40 }
};
const ROUND_REST = 60;

/* Day 1 and day 28 are tests. Days 2–27 cycle through a 7-day pattern. */
const CYCLE = ["A", "WALK", "B", "WALK", "C", "LONG", "MOB"];
const SESSION_INFO = {
  TEST: { name: "Fitness test", short: "Test" },
  A:    { name: "Strength A · push and legs", short: "Strength A" },
  B:    { name: "Strength B · pull and push", short: "Strength B" },
  C:    { name: "PT circuit", short: "Circuit" },
  WALK: { name: "Brisk walk and mobility", short: "Walk" },
  LONG: { name: "Long walk", short: "Long walk" },
  MOB:  { name: "Mobility and recovery", short: "Mobility" },
  RECOVERY: { name: "Recovery walk and mobility", short: "Recovery" },
  BW_CHEST:     { name: "Bodyweight · chest and triceps", short: "BW chest" },
  BW_BACK:      { name: "Bodyweight · back and pull", short: "BW back" },
  BW_SHOULDERS: { name: "Bodyweight · shoulders and posture", short: "BW shoulders" },
  BW_ARMS:      { name: "Bodyweight · arms and core", short: "BW arms" },
  BW_LEGS:      { name: "Bodyweight · legs and calves", short: "BW legs" },
  BW_FULL:      { name: "Bodyweight · full-body circuit", short: "BW full" }
};

/* Muscles worked by each exercise, shown on the session screen. */
const MUSCLES = {
  bw_pushup: "Chest, front shoulders, triceps",
  bw_wide: "Outer chest, front shoulders, triceps",
  bw_decline: "Upper chest, front shoulders, triceps",
  bw_towelrow: "Lats, mid-back, biceps, rear shoulders",
  bw_tablerow: "Lats, mid-back, biceps, rear shoulders",
  bw_onearm: "Lats, mid-back, biceps (each side)",
  bw_superman: "Lower back, glutes, hamstrings",
  bw_pike: "Front and side shoulders, triceps, upper chest",
  bw_yt: "Rear shoulders, upper back, lower traps",
  bw_snow: "Rear shoulders, upper back, rotator cuff",
  bw_diamond: "Triceps, inner chest, front shoulders",
  bw_chairdip: "Triceps, front shoulders, chest",
  bw_towelcurl: "Biceps, forearms",
  bw_splitsq: "Quads, glutes, hamstrings, balance",
  bw_stepup: "Quads, glutes, hamstrings",
  bw_glute: "Glutes, hamstrings, lower back",
  bw_wallsit: "Quads, glutes",
  bw_calf: "Calves",
  bw_airsquat: "Quads, glutes, hamstrings",
  bw_plank: "Core, shoulders, glutes",
  march: "Hip flexors, core, legs",
  catcow: "Spine, core, back mobility",
  hipcircles: "Hips, glutes, hip mobility",
  openbook: "Chest, upper back, spine mobility",
  armcircles: "Shoulders, upper back",
  push_wall: "Chest, triceps, front shoulders",
  push_worktop: "Chest, triceps, front shoulders",
  push_stairs: "Chest, triceps, front shoulders",
  push_knee: "Chest, triceps, front shoulders",
  push_full: "Chest, triceps, front shoulders",
  push_tempo: "Chest, triceps, front shoulders",
  pull_door1: "Lats, mid-back, biceps",
  pull_door2: "Lats, mid-back, biceps",
  pull_door3: "Lats, mid-back, biceps",
  pull_door4: "Lats, mid-back, biceps (each side)",
  legs_sts: "Quads, glutes",
  legs_chair: "Quads, glutes",
  legs_air: "Quads, glutes, hamstrings",
  legs_split: "Quads, glutes, hamstrings",
  legs_lunge: "Quads, glutes, hamstrings",
  legs_tempo: "Quads, glutes, hamstrings",
  front_knee: "Core, shoulders",
  front_plank: "Core, shoulders, glutes",
  front_taps: "Core, shoulders, obliques",
  side_knee: "Obliques, side core, shoulders",
  side_full: "Obliques, side core, shoulders",
  deadbug: "Deep core, abs",
  birddog: "Lower back, glutes, core",
  calf: "Calves",
  ytraise: "Rear shoulders, upper back",
  bridge: "Glutes, hamstrings, lower back",
  march_fast: "Legs, hip flexors, heart rate",
  reach_squat: "Quads, glutes, shoulders",
  walk: "Legs, heart and lungs",
  walk_long: "Legs, heart and lungs",
  hipflexor: "Hip flexors",
  hamstring: "Hamstrings",
  chest: "Chest, front shoulders",
  threadneedle: "Upper back, chest, spine mobility",
  kneehug: "Lower back, glutes",
  childs: "Lower back, lats",
  test_worktop: "Chest, triceps, front shoulders",
  test_full: "Chest, triceps, front shoulders",
  test_sts: "Quads, glutes",
  test_plank: "Core, shoulders"
};
Object.keys(MUSCLES).forEach(k => { if (EX[k]) EX[k].muscles = MUSCLES[k]; });

/* Bodyweight split plan: one muscle group a day, then a full-body day and a mobility day.
   Each entry is [exercise id, sets, reps or seconds for holds]. */
const BW_CYCLE = ["BW_CHEST", "BW_BACK", "BW_SHOULDERS", "BW_ARMS", "BW_LEGS", "BW_FULL", "MOB"];
const BW_PLAN = {
  BW_CHEST:     [["bw_pushup", 3, 12], ["bw_wide", 3, 10], ["bw_decline", 3, 8]],
  BW_BACK:      [["bw_towelrow", 4, 12], ["bw_tablerow", 3, 10], ["bw_onearm", 3, 10], ["bw_superman", 3, 10]],
  BW_SHOULDERS: [["bw_pike", 4, 10], ["bw_yt", 3, 12], ["bw_snow", 3, 15]],
  BW_ARMS:      [["bw_diamond", 4, 10], ["bw_chairdip", 3, 12], ["bw_towelcurl", 3, 15]],
  BW_LEGS:      [["bw_splitsq", 4, 10], ["bw_stepup", 3, 12], ["bw_glute", 3, 15], ["bw_wallsit", 3, 45], ["bw_calf", 4, 20]],
  BW_FULL:      [["bw_pushup", 3, 10], ["bw_airsquat", 3, 10], ["bw_towelrow", 3, 10], ["bw_plank", 3, 30]]
};

const WARMUP = [["march", 60], ["catcow", 45], ["hipcircles", 40], ["openbook", 60], ["armcircles", 40]];
const COOLDOWN = [["hipflexor", 60], ["chest", 60], ["childs", 45]];
const MOBILITY_FLOW = [["catcow", 60], ["openbook", 80], ["hipflexor", 80], ["hamstring", 80], ["threadneedle", 80], ["chest", 60], ["kneehug", 60], ["childs", 60]];

/* Limitation swaps: body area -> which stress tag to avoid and what to use instead, by family */
const SWAPS = {
  lower_back: { push: "push_worktop", front: "front_knee", legs: "legs_chair", pull: null, side: "side_knee" },
  knees:      { legs: "bridge" },
  shoulders:  { push: "push_wall", pull: "pull_door1", front: "deadbug", side: "birddog" },
  wrists:     { push: "push_wall", front: "front_knee" }
};
const AREA_NAMES = { lower_back: "Lower back", knees: "Knees", shoulders: "Shoulders", wrists: "Wrists" };

/* Food: approximate protein per typical portion (UK supermarket averages). */
const FOODS = [
  { n: "Chicken breast, cooked, 150 g", p: 46 },
  { n: "Tuna, 1 small tin drained", p: 26 },
  { n: "Salmon fillet, 120 g", p: 25 },
  { n: "Lean beef mince, 125 g raw", p: 26 },
  { n: "Eggs, 2 large", p: 13 },
  { n: "Greek yoghurt 0%, 170 g pot", p: 17 },
  { n: "Cottage cheese, 150 g", p: 17 },
  { n: "Whey shake, 1 scoop 30 g", p: 22 },
  { n: "Firm tofu, 100 g", p: 13 },
  { n: "Lentils or beans, cooked, 200 g", p: 17 },
  { n: "Semi-skimmed milk, 300 ml", p: 11 },
  { n: "Wholemeal bread, 2 slices", p: 8 }
];

const HABITS = [
  { id: "p1", n: "Protein with meal 1" },
  { id: "p2", n: "Protein with meal 2" },
  { id: "p3", n: "Protein snack or meal 3" },
  { id: "veg", n: "5 portions of fruit and veg" },
  { id: "steps", n: "8,000+ steps" },
  { id: "walk10", n: "10-minute walk after main meal" },
  { id: "water", n: "6–8 glasses of water, tea or coffee" },
  { id: "nosugar", n: "No sugary drinks" },
  { id: "sleep", n: "7+ hours sleep last night" }
];

const PARQ = [
  "Has a doctor ever said you have a heart condition or high blood pressure?",
  "Do you feel pain in your chest at rest, during daily activities, or when you do physical activity?",
  "Do you lose balance because of dizziness, or have you lost consciousness in the last 12 months? (Answer no if the dizziness was from over-breathing, including during hard exercise.)",
  "Have you been diagnosed with another chronic medical condition (other than heart disease or high blood pressure)?",
  "Are you currently taking prescribed medicines for a chronic medical condition?",
  "Do you have, or have you had in the last 12 months, a bone, joint or soft-tissue problem that could be made worse by becoming more active? (Answer no if a past problem doesn't limit you now.)",
  "Has a doctor ever said you should only do medically supervised physical activity?"
];

/* NHS back-pain guidance (nhs.uk/conditions/back-pain, checked 28 Sept 2026). */
const RED_FLAGS_AE = [
  "Pain, tingling, weakness or numbness in both legs",
  "Loss of feeling around your genitals or anus",
  "Changes in your bladder or bowels, such as difficulty peeing, or peeing or pooing yourself",
  "Changes in sexual function, such as not being able to get or keep an erection",
  "Chest pain",
  "It started after a serious accident, such as a car accident"
];
const RED_FLAGS_111 = [
  "You feel hot, cold, shivery or generally unwell",
  "Severe pain that starts suddenly, or is getting worse quickly"
];
const RED_FLAGS_GP = [
  "It doesn't improve after a few weeks of treating it at home",
  "It's stopping you doing your day-to-day activities",
  "You've lost weight without trying to",
  "There's a lump or swelling in your back, or its shape has changed",
  "It doesn't improve with rest or is worse at night",
  "It's worse when sneezing, coughing or pooing",
  "It's coming from the top of your back, between the shoulders"
];

if (typeof module !== "undefined") module.exports = { EX, LADDERS, FAMILY_NAMES, LEVEL_RULES, WEEKS, ROUND_REST, CYCLE, BW_CYCLE, BW_PLAN, SESSION_INFO, WARMUP, COOLDOWN, MOBILITY_FLOW, SWAPS, AREA_NAMES, FOODS, HABITS, PARQ, RED_FLAGS_AE, RED_FLAGS_111, RED_FLAGS_GP, VIDEO_Q };
