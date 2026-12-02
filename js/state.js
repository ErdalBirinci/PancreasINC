/* ==========================================================================
   state.js — the game, as a pure state machine.
   reduce(state, action) -> state. No DOM, no timers, no side effects.
   ========================================================================== */

import { CARDS, BY_ID, EMERGENCY, SCRIPTED } from './cards.js';
import { hash, shuffle } from './rng.js';

export const PHASE = { TITLE: 'title', PLAN: 'plan', EVENT: 'event', OVER: 'over' };

export const BAND = { low: 70, high: 180 };

const MAX_SHIFT = 14;
const LIMIT = { min: 40, max: 400 };
const CRITICAL = { low: 60, high: 300 };

/* Card authors write department swings on a human scale (+12 mood, -8 brain).
   Over a 14-day run those raw numbers would saturate the 0-100 gauge, so they
   are applied through this constant. The UI shows the scaled value, never the
   authored one, so the chips on a card always match what happens. */
const DEPT_SCALE = 0.45;

export const scaleDept = (v) =>
  (v === 0 ? 0 : Math.sign(v) * Math.max(1, Math.round(Math.abs(v) * DEPT_SCALE)));

const COST_KEYS = ['insulin', 'glucagon', 'adrenaline'];
const RES_KEYS = ['insulin', 'glucagon', 'adrenaline', 'cortisol', 'budget'];

const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

/* ------------------------------------------------------------------- acts */

export const ACTS = {
  1: { n: 'I', name: 'ONBOARDING', blurb: 'The line is cold and nobody expects much yet.' },
  2: { n: 'II', name: 'AUDIT SEASON', blurb: 'The auditors are here. Petty cash tightens to +1 a day.' },
  3: { n: 'III', name: 'FLU SEASON', blurb: 'Half the building is ill. Glucose drifts +2 and everyone wears down faster.' },
};

export const actOf = (shift) => (shift <= 4 ? 1 : shift <= 8 ? 2 : 3);

/* --------------------------------------------------------------- upgrades */

export const UPGRADES = {
  espresso: { name: 'ESPRESSO MACHINE', cost: 18, blurb: '+1 Mood every day' },
  cgm: { name: 'CGM UPGRADE', cost: 22, blurb: 'Cards show the glucose each option leaves you with' },
  intern: { name: 'UNPAID INTERN', cost: 20, blurb: 'Crank orders yield +6' },
  coach: { name: 'DISCIPLINE COACH', cost: 16, blurb: 'Cortisol clears 3 faster each day' },
  gym: { name: 'GYM MEMBERSHIP', cost: 14, blurb: '+1 Muscle every day' },
};

export const UPGRADE_KEYS = ['espresso', 'cgm', 'intern', 'coach', 'gym'];

/* ---------------------------------------------------------------- orders */

const YIELDS = [20, 15, 11];

export const ORDER_KEYS = ['insulin', 'glucagon', 'maintenance'];

/** The production order as it stands today: worn lines yield less. */
export function computeOrder(state, key) {
  if (key === 'maintenance') {
    return {
      id: 'maintenance',
      name: 'RUN MAINTENANCE',
      desc: '+9 both lines · −8 cortisol · +4 mood · +3 budget',
      effects: { insulin: 9, glucagon: 9, cortisol: -8, mood: 4, budget: 3 },
      note: 'Resets line wear',
      log: 'Maintenance shift. The line idled, the staff exhaled, the budget blinked.',
    };
  }

  const wear = key === 'insulin' ? state.wear.insulin : state.wear.glucagon;
  const amount = YIELDS[Math.min(2, wear)] + (state.upgrades.intern ? 6 : 0);
  const label = key === 'insulin' ? 'insulin' : 'glucagon';
  const other = key === 'insulin' ? 'glucagon' : 'insulin';

  return {
    id: key,
    name: `CRANK ${label.toUpperCase()}`,
    desc: `+${amount} ${label} · −7 ${other} · +3 cortisol`,
    effects: key === 'insulin'
      ? { insulin: amount, glucagon: -7, cortisol: 3 }
      : { glucagon: amount, insulin: -7, cortisol: 3 },
    note: wear === 0 ? '' : wear === 1 ? 'Warm line' : 'Worn line',
    log: key === 'insulin'
      ? 'You cranked the insulin line. Your shoulder will remember this quarter.'
      : 'You cranked the glucagon line. Somewhere, a liver updated its forecast.',
  };
}

export const OVERTIME = {
  id: 'overtime',
  name: 'PULL AN ALL-NIGHTER',
  desc: '+25 insulin · +25 glucagon · +15 cortisol · −8 mood · −5 muscle',
  effects: { insulin: 25, glucagon: 25, cortisol: 15, mood: -8, muscles: -5, adrenaline: 12 },
  log: 'You worked all night. Both lines ran. So did your cortisol.',
};

/* ------------------------------------------------------------- lifecycle */

export function dailySeed(date = new Date()) {
  return Number(
    `${date.getFullYear()}${String(date.getMonth() + 1).padStart(2, '0')}${String(date.getDate()).padStart(2, '0')}`,
  );
}

export function createState(seed = dailySeed()) {
  return {
    phase: PHASE.TITLE,
    seed,
    shift: 1,
    maxShift: MAX_SHIFT,

    glucose: 118,
    insulin: 38,
    glucagon: 34,
    adrenaline: 32,
    cortisol: 24,
    budget: 22,

    depts: { brain: 74, muscles: 72, mood: 70 },

    card: null,
    order: null,
    deck: shuffle(CARDS.map((c) => c.id), seed),
    pendingEmergency: null,
    usedScripted: {},
    queued: [],
    warned: {},
    warnCredits: 1,
    upgrades: {},
    wear: { insulin: 0, glucagon: 0 },
    overtime: 2,
    history: [{ d: 0, g: 118 }],

    lastResult: null,
    log: [],
    ending: null,
    stats: { cards: 0, hypos: 0, hypers: 0 },
    prevGlucose: 118,
  };
}

const pushLog = (log, entry) => [...log, entry].slice(-6);

/* ---------------------------------------------------------------- effects */

function applyEffects(state, effects) {
  const next = { ...state, depts: { ...state.depts } };
  for (const [key, delta] of Object.entries(effects || {})) {
    if (key === 'glucose') next.glucose = clamp(next.glucose + delta, 15, 620);
    else if (key in next.depts) next.depts[key] = clamp(next.depts[key] + scaleDept(delta), 0, 100);
    else if (RES_KEYS.includes(key)) next[key] = clamp(next[key] + delta, 0, 100);
  }
  return next;
}

/** Can the player pay for this response? */
export function affordable(state, option) {
  for (const [key, delta] of Object.entries(option.effects || {})) {
    if (delta < 0 && COST_KEYS.includes(key) && state[key] + delta < 0) {
      return { ok: false, need: key, amount: -delta, have: state[key] };
    }
  }
  return { ok: true };
}

/* ------------------------------------------------------------ metabolism */

function metabolize(state) {
  const act = actOf(state.shift);
  const coach = state.upgrades.coach ? 3 : 0;

  const drift = 14
    - state.insulin / 7
    + state.glucagon / 28
    + (state.cortisol >= 70 ? 9 : state.cortisol >= 45 ? 4 : 0)
    + (state.adrenaline >= 75 ? 4 : 0)
    + (act === 3 ? 2 : 0);

  const glucose = clamp(state.glucose + drift, 15, 620);
  const insulin = clamp(state.insulin - 7, 0, 100);
  const glucagon = clamp(state.glucagon - 6, 0, 100);
  const adrenaline = clamp(state.adrenaline + 6, 0, 100);
  const cortisol = clamp(state.cortisol - 5 - coach, 0, 100);
  const budget = clamp(state.budget + (act === 2 ? 1 : 2), 0, 100);

  // Departments wear down every day. Distance from the ideal 125 mg/dL is
  // the main source of damage, so a wobbly day costs more than a busy one.
  const dev = Math.abs(glucose - 125);
  const calm = dev <= 35;
  const stress = calm ? 0 : Math.min(10, Math.round((dev - 35) / 16));
  const wear = act === 3 ? 1 : 0;

  const d = { ...state.depts };
  d.brain += (calm ? 1 : 0) - stress - 1 - wear;
  d.muscles += (glucose >= 95 && glucose <= 175 ? 1 : 0) - stress - 1 - wear
    + (state.upgrades.gym ? 1 : 0);
  d.mood += (calm ? 1 : 0) - Math.ceil(stress / 2) - Math.round(cortisol / 35) - 1 - wear
    + (state.upgrades.espresso ? 1 : 0);

  if (insulin <= 0) d.brain -= 8;
  if (glucagon <= 0) d.muscles -= 5;
  if (adrenaline <= 0) d.mood -= 4;
  if (adrenaline >= 85) d.mood -= 2;
  if (cortisol >= 80) d.brain -= 3;

  for (const k of Object.keys(d)) d[k] = clamp(d[k], 0, 100);

  return {
    ...state,
    glucose: Math.round(glucose),
    insulin: Math.round(insulin),
    glucagon: Math.round(glucagon),
    adrenaline: Math.round(adrenaline),
    cortisol: Math.round(cortisol),
    budget: Math.round(budget),
    depts: d,
    history: [...state.history, { d: state.shift, g: Math.round(glucose) }],
    log: pushLog(state.log, {
      kind: 'system',
      text: `Metabolism: BG ${signed(Math.round(drift))} · INS −7 · GLU −6 · ADR +6 · COR −${5 + coach}`,
    }),
  };
}

const signed = (n) => (n >= 0 ? `+${n}` : `−${Math.abs(n)}`);

/* --------------------------------------------------------------- drawing */

/* A choice that sets a flag queues the next card of that character's arc.
   Each card is drawn at most once per run, so the queue cannot double up. */
const FLAG_FOLLOWUP = {
  karen_grudge: 'karen_review',
  intern_witness: 'intern_resigns',
  ceo_told_fine: 'ceo_allhands',
  ceo_doubled: 'ceo_promotion',
};

function drawCard(state) {
  if (state.pendingEmergency) {
    const card = EMERGENCY[state.pendingEmergency];
    return { ...state, card, pendingEmergency: null };
  }

  if (state.queued.length) {
    const [id, ...rest] = state.queued;
    return { ...state, card: BY_ID[id], queued: rest };
  }

  const scripted = SCRIPTED[state.shift];
  if (scripted && !state.usedScripted[scripted]) {
    return {
      ...state,
      card: BY_ID[scripted],
      usedScripted: { ...state.usedScripted, [scripted]: true },
    };
  }

  let deck = state.deck.slice();
  let id = deck.shift();
  if (!id) {
    deck = shuffle(CARDS.map((c) => c.id), (state.seed + state.shift * 7919) >>> 0);
    id = deck.shift();
  }
  return { ...state, card: BY_ID[id], deck };
}

function queueEmergency(state) {
  if (state.glucose < CRITICAL.low) {
    return {
      ...state,
      pendingEmergency: 'hypo',
      stats: { ...state.stats, hypos: state.stats.hypos + 1 },
    };
  }
  if (state.glucose > CRITICAL.high) {
    return {
      ...state,
      pendingEmergency: 'hyper',
      stats: { ...state.stats, hypers: state.stats.hypers + 1 },
    };
  }
  return state;
}

/**
 * A department at zero gets one final day instead of an instant firing.
 * The company only grants one such warning per quarter — after that, zero
 * is zero and the board reaches for the form.
 */
function applyWarnings(state) {
  const down = Object.entries(state.depts).filter(([, v]) => v <= 0).map(([k]) => k);
  if (!down.length) return state;
  if (state.warnCredits <= 0) return state;

  const rescued = down[0];
  return {
    ...state,
    depts: { ...state.depts, [rescued]: 8 },
    warned: { ...state.warned, [rescued]: true },
    warnCredits: state.warnCredits - 1,
    queued: ['last_warning', ...state.queued],
    log: pushLog(state.log, {
      kind: 'shift',
      text: `${rescued} hit zero. The board issues its one and only warning.`,
    }),
  };
}

function nextWear(wear, key) {
  if (key === 'insulin') {
    return { insulin: Math.min(2, wear.insulin + 1), glucagon: Math.max(0, wear.glucagon - 1) };
  }
  if (key === 'glucagon') {
    return { glucagon: Math.min(2, wear.glucagon + 1), insulin: Math.max(0, wear.insulin - 1) };
  }
  return { insulin: 0, glucagon: 0 };
}

/* ---------------------------------------------------------------- scoring */

export function sharePrice(state) {
  const avg = (state.depts.brain + state.depts.muscles + state.depts.mood) / 3;
  const inBand = state.glucose >= BAND.low && state.glucose <= BAND.high;
  const raw = 26
    + (avg - 60) * 1.35
    + (inBand ? 7 : 0)
    + state.budget * 0.25
    + (state.insulin + state.glucagon + state.adrenaline) * 0.08
    - state.cortisol * 0.4
    + state.shift * 0.6;
  return Math.round(clamp(raw, 1, 99));
}

export function rankOf(score) {
  if (score >= 88) return 'S';
  if (score >= 74) return 'A';
  if (score >= 60) return 'B';
  if (score >= 46) return 'C';
  return 'D';
}

const ENDINGS = {
  hypo: {
    kind: 'bad',
    headline: 'YOU PASSED OUT',
    sub: 'Glucose fell below 40 and took the lights with it. You were found in the supply closet between two boxes of toner, holding a granola bar you never opened. The bar has been reassigned to a more decisive employee.',
  },
  hyper: {
    kind: 'bad',
    headline: 'DKA EVENT',
    sub: 'Glucose cleared 400. Facilities has informed the board that the factory "achieved syrup". You are no longer needed, and neither is the carpet on the fourth floor.',
  },
  fired_brain: {
    kind: 'bad',
    headline: "YOU'RE FIRED",
    sub: 'The Brain department resigned at 09:14 and left with the good chairs. Without executive function the line ran backwards for a full day before anyone noticed, including you.',
  },
  fired_muscles: {
    kind: 'bad',
    headline: "YOU'RE FIRED",
    sub: 'The Muscles department walked out mid-shift, citing unpaid lifting. The remaining staff have declined to carry anything, including the company.',
  },
  fired_mood: {
    kind: 'bad',
    headline: "YOU'RE FIRED",
    sub: 'The Mood department has been dissolved. Remaining employees describe the atmosphere as "fine, I guess", which the board has classified as a catastrophic failure.',
  },
  victory: {
    kind: 'good',
    headline: 'QUARTER SURVIVED',
    sub: 'Fourteen days. The automated line is still dead, the cake is still a threat, and you are still the pancreas. The board has approved a small plaque and no budget increase.',
  },
};

function finish(state, key) {
  return { ...state, phase: PHASE.OVER, ending: { ...ENDINGS[key], key } };
}

function resolveEnd(state) {
  if (state.glucose < LIMIT.min) return finish(state, 'hypo');
  if (state.glucose > LIMIT.max) return finish(state, 'hyper');

  const dead = Object.entries(state.depts).find(([, v]) => v <= 0);
  if (dead) return finish(state, `fired_${dead[0]}`);

  if (state.shift >= state.maxShift) return finish(state, 'victory');
  return state;
}

/* ---------------------------------------------------------------- reducer */

function startDay(state, orderLabel, orderLog, effects) {
  let next = applyEffects(state, effects);
  next = {
    ...next,
    order: orderLabel,
    phase: PHASE.EVENT,
    prevGlucose: state.glucose,
  };
  next = drawCard(next);
  next.log = pushLog(next.log, { kind: 'order', text: orderLog });
  return next;
}

export function reduce(state, action) {
  switch (action.type) {
    case 'START': {
      const fresh = createState(state.seed);
      return {
        ...fresh,
        phase: PHASE.PLAN,
        log: [
          { kind: 'system', text: 'The automated beta-cell line is dark. You are the line now.' },
        ],
      };
    }

    case 'PLAN': {
      if (state.phase !== PHASE.PLAN) return state;
      const order = computeOrder(state, action.order);
      if (!order) return state;

      let next = startDay(state, order.id, order.log, order.effects);
      next = { ...next, wear: nextWear(state.wear, order.id) };
      return next;
    }

    case 'OVERTIME': {
      if (state.phase !== PHASE.PLAN) return state;
      if (state.overtime <= 0 || state.cortisol >= 70) return state;
      let next = startDay(state, OVERTIME.id, OVERTIME.log, OVERTIME.effects);
      next = { ...next, overtime: next.overtime - 1 };
      return next;
    }

    case 'BUY': {
      const key = action.key;
      const upgrade = UPGRADES[key];
      if (!upgrade || state.upgrades[key]) return state;
      if (state.budget < upgrade.cost) return state;
      if (state.phase === PHASE.OVER || state.phase === PHASE.TITLE) return state;

      return {
        ...state,
        budget: state.budget - upgrade.cost,
        upgrades: { ...state.upgrades, [key]: true },
        log: pushLog(state.log, {
          kind: 'order',
          text: `Purchased ${upgrade.name.toLowerCase()} for €${upgrade.cost}.`,
        }),
      };
    }

    case 'PICK': {
      if (state.phase !== PHASE.EVENT || !state.card) return state;
      const option = state.card.options[action.index];
      if (!option || !affordable(state, option).ok) return state;

      let next = applyEffects(state, option.effects);

      if (option.flag && FLAG_FOLLOWUP[option.flag]) {
        next = { ...next, queued: [...next.queued, FLAG_FOLLOWUP[option.flag]] };
      }

      next = {
        ...next,
        prevGlucose: state.glucose,
        stats: { ...next.stats, cards: next.stats.cards + 1 },
        lastResult: { text: option.result },
      };
      next.log = pushLog(next.log, { kind: 'result', text: option.result });

      next = metabolize(next);
      next = applyWarnings(next);
      next = resolveEnd(next);
      if (next.phase === PHASE.OVER) return next;

      const before = actOf(state.shift);
      next = { ...next, shift: next.shift + 1, card: null, order: null, phase: PHASE.PLAN };
      next = queueEmergency(next);

      if (actOf(next.shift) !== before) {
        const act = ACTS[actOf(next.shift)];
        next.log = pushLog(next.log, {
          kind: 'shift',
          text: `Act ${act.n} — ${act.name}. ${act.blurb}`,
        });
      }

      next.log = pushLog(next.log, {
        kind: 'shift',
        text: `Day ${next.shift}. The line is cold again.`,
      });
      return next;
    }

    case 'RESTART':
      return createState(action.seed);

    default:
      return state;
  }
}

/* ------------------------------------------------------------------ misc */

export function statusOf(state) {
  const minDept = Math.min(...Object.values(state.depts));
  if (state.glucose < CRITICAL.low || state.glucose > CRITICAL.high || minDept < 22) {
    return { label: 'CRITICAL', cls: 'chip--red' };
  }
  if (
    state.glucose < BAND.low || state.glucose > 250 ||
    minDept < 45 || state.cortisol >= 65
  ) {
    return { label: 'WATCH', cls: 'chip--yellow' };
  }
  return { label: 'STABLE', cls: '' };
}

export function glucoseStatus(g) {
  if (g < 55) return { label: 'HYPOGLYCEMIA', cls: 'status--bad' };
  if (g < BAND.low) return { label: 'LOW', cls: 'status--warn' };
  if (g <= BAND.high) return { label: 'IN RANGE', cls: '' };
  if (g <= CRITICAL.high) return { label: 'HIGH', cls: 'status--warn' };
  return { label: 'HYPERGLYCEMIA', cls: 'status--bad' };
}

export function pankyMood(state) {
  if (state.phase === PHASE.OVER) {
    return state.ending?.kind === 'good' ? 'happy' : 'dead';
  }
  const minDept = Math.min(...Object.values(state.depts));
  if (state.glucose < CRITICAL.low || state.glucose > CRITICAL.high || minDept < 25) return 'panic';
  if (state.glucose < BAND.low || state.glucose > 250 || state.cortisol > 60 || minDept < 45) return 'worried';
  if (state.glucose >= 80 && state.glucose <= 160 && state.cortisol < 40 && minDept >= 65) return 'happy';
  return 'calm';
}

const PANKY_LINES = {
  calm: [
    'Steady. Boring. Exactly what a pancreas wants.',
    'The line is holding. Do not celebrate. Celebration is a carb.',
    'I have seen worse quarters. I have not seen worse cakes.',
  ],
  happy: [
    'Everything is in range. This is the good part. Say nothing.',
    'Look at that curve. Beautiful. Do not touch anything.',
    'A stable afternoon. I would like it noted in the minutes.',
  ],
  worried: [
    'I am not saying this is a crisis. I am saying I have updated my CV.',
    'The numbers are moving. So is my eye.',
    'That is a lot of cortisol for a Tuesday.',
    'I have a tie on and no beta cells. Read the room.',
  ],
  panic: [
    'CODE RED. THIS IS THE PART WHERE WE ACT.',
    'I am a pancreas in a suit. I cannot fix this with enthusiasm.',
    'Everything is fine. Everything is fine. Everything is on fire.',
  ],
  dead: ['...'],
};

export function pankyLine(state) {
  const mood = pankyMood(state);
  const lines = PANKY_LINES[mood];
  return lines[Math.floor(hash(state.seed, state.shift, 7, 11) * lines.length) % lines.length];
}

/** Plain-text result, for the copy button. */
export function resultText(state) {
  const score = sharePrice(state);
  const grade = rankOf(score);
  const avg = Math.round((state.depts.brain + state.depts.muscles + state.depts.mood) / 3);
  const verdict = state.ending?.kind === 'good' ? 'SURVIVED' : 'TERMINATED';
  return [
    `PANCREAS INC. — ${verdict}`,
    `Day ${Math.min(state.shift, state.maxShift)}/${state.maxShift} · Share price €${score} · Grade ${grade}`,
    `Glucose ${state.glucose} · Brain ${state.depts.brain} / Muscle ${state.depts.muscles} / Mood ${state.depts.mood} (avg ${avg})`,
    `Crises ${state.stats.hypos + state.stats.hypers} · Cards ${state.stats.cards} · Upgrades ${Object.keys(state.upgrades).length}`,
    `Seed ${state.seed}`,
  ].join('\n');
}
