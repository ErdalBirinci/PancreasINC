/* ==========================================================================
   ui.js — pure string rendering. Given a state, produce the page.
   All interaction is delegated: elements carry data-act attributes.
   ========================================================================== */

import { ART, mascot, deptFace, resIcon, planIcon } from './art.js';
import {
  PHASE, ORDER_KEYS, BAND, scaleDept,
  sharePrice, rankOf, statusOf, glucoseStatus, pankyMood, pankyLine, affordable,
  ACTS, actOf, UPGRADES, UPGRADE_KEYS, computeOrder, OVERTIME,
} from './state.js';

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => (
  { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]
));

const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
const num = (n) => (n < 0 ? `−${Math.abs(n)}` : `+${n}`);

/* ------------------------------------------------------------------ chips */

const FX_META = {
  insulin: { key: 'INS' },
  glucagon: { key: 'GLU' },
  adrenaline: { key: 'ADR' },
  cortisol: { key: 'COR', invert: true },
  budget: { key: 'BUDGET' },
  glucose: { key: 'BG', neutral: true },
  brain: { key: 'BRAIN' },
  muscles: { key: 'MUSCLE' },
  mood: { key: 'MOOD' },
};

const DEPT_KEYS = ['brain', 'muscles', 'mood'];

function fxChips(effects = {}) {
  return Object.entries(effects)
    .filter(([k, v]) => FX_META[k] && v !== 0)
    .map(([k, v]) => {
      const meta = FX_META[k];
      const shown = DEPT_KEYS.includes(k) ? scaleDept(v) : v;
      let cls = 'fx--good';
      if (meta.neutral) cls = 'fx--warn';
      else if (meta.invert) cls = shown > 0 ? 'fx--bad' : 'fx--good';
      else cls = shown > 0 ? 'fx--good' : 'fx--bad';
      return `<span class="fx ${cls}">${num(shown)} ${meta.key}</span>`;
    })
    .join('');
}

/* ------------------------------------------------------------------ gauge */

function gauge(state) {
  const R = 84;
  const CX = 110;
  const CY = 110;
  const g = clamp(state.glucose, 40, 400);
  const prev = clamp(state.prevGlucose, 40, 400);

  const at = (value) => {
    const t = (clamp(value, 40, 400) - 40) / 360;
    const a = Math.PI * (1 - t);
    return [CX + R * Math.cos(a), CY - R * Math.sin(a)];
  };

  const arc = (from, to, color, width) => {
    const [x1, y1] = at(from);
    const [x2, y2] = at(to);
    return `<path d="M${x1.toFixed(1)} ${y1.toFixed(1)} A${R} ${R} 0 0 1 ${x2.toFixed(1)} ${y2.toFixed(1)}"
      stroke="${color}" stroke-width="${width}" fill="none"/>`;
  };

  const zones = [
    [40, 55, '#e0342a'],
    [55, 70, '#f07c2c'],
    [70, 180, '#3aa76d'],
    [180, 300, '#f07c2c'],
    [300, 400, '#e0342a'],
  ];

  const ticks = [];
  for (let v = 40; v <= 400; v += 40) {
    const t = (v - 40) / 360;
    const a = Math.PI * (1 - t);
    const inner = R - 12;
    const outer = R - 19;
    ticks.push(
      `<line x1="${(CX + inner * Math.cos(a)).toFixed(1)}" y1="${(CY - inner * Math.sin(a)).toFixed(1)}"
             x2="${(CX + outer * Math.cos(a)).toFixed(1)}" y2="${(CY - outer * Math.sin(a)).toFixed(1)}"
             stroke="#f7f0dd" stroke-width="2.5"/>`,
    );
  }

  const angle = ((g - 40) / 360) * 180;
  const prevAngle = ((prev - 40) / 360) * 180;
  const st = glucoseStatus(state.glucose);

  return `
    <div class="gauge">
      <svg viewBox="0 0 220 124" class="gauge__svg" role="img"
           aria-label="Blood glucose ${state.glucose} milligrams per decilitre, ${st.label}">
        ${arc(40, 400, '#ded2b6', 17)}
        ${zones.map(([a, b, c]) => arc(a, b, c, 17)).join('')}
        <g>${ticks.join('')}</g>
        <text x="20" y="122" font-family="'Archivo Black',sans-serif" font-size="9" fill="#14110f">40</text>
        <text x="200" y="122" font-family="'Archivo Black',sans-serif" font-size="9" fill="#14110f"
              text-anchor="end">400</text>
        <g class="needle" style="--from:${prevAngle.toFixed(1)}deg; --to:${angle.toFixed(1)}deg">
          <line x1="${CX}" y1="${CY}" x2="${CX - 62}" y2="${CY}" stroke="#14110f" stroke-width="5" stroke-linecap="round"/>
          <line x1="${CX}" y1="${CY}" x2="${CX - 62}" y2="${CY}" stroke="#fffaf0" stroke-width="1.5" stroke-linecap="round"/>
        </g>
        <circle cx="${CX}" cy="${CY}" r="7" fill="#14110f"/>
        <circle cx="${CX}" cy="${CY}" r="2.5" fill="#ffc63c"/>
      </svg>
      <div class="gauge__readout">
        <span class="gauge__num">${state.glucose}</span>
        <span class="gauge__unit">mg/dL</span>
      </div>
      <div class="status ${st.cls}">${st.label}</div>
    </div>`;
}

/* ------------------------------------------------------------- sparkline */

function sparkline(state) {
  const W = 232;
  const H = 64;
  const TOP = 11;
  const BOT = H - 11;
  const LEFT = 34;
  const RIGHT = W - 6;

  const values = state.history.map((p) => p.g);
  const lo = Math.min(...values);
  const hi = Math.max(...values);

  /* A fixed 40-400 axis flattened every real day into a straight line. The
     window follows the run itself, but never tighter than 50 mg/dL, so a
     quiet week is not turned into drama by rounding. */
  const spread = Math.max(50, hi - lo);
  const pad = spread * 0.18;
  const min = Math.max(20, Math.floor((lo - pad) / 10) * 10);
  const max = Math.min(460, Math.ceil((hi + pad) / 10) * 10);

  const x = (d) => LEFT + (d / state.maxShift) * (RIGHT - LEFT);
  const y = (g) => BOT - ((clamp(g, min, max) - min) / Math.max(1, max - min)) * (BOT - TOP);

  const bandTop = Math.max(min, BAND.low);
  const bandBottom = Math.min(max, BAND.high);
  const band = bandBottom > bandTop
    ? `<rect x="${LEFT}" y="${y(bandBottom).toFixed(1)}" width="${RIGHT - LEFT}"
             height="${(y(bandTop) - y(bandBottom)).toFixed(1)}" fill="#3aa76d" opacity=".16"/>`
    : '';

  const target = 125 >= min && 125 <= max
    ? `<line x1="${LEFT}" y1="${y(125).toFixed(1)}" x2="${RIGHT}" y2="${y(125).toFixed(1)}"
             stroke="#3aa76d" stroke-width="1" stroke-dasharray="3 3" opacity=".75"/>`
    : '';

  const pts = state.history.map((p) => [x(p.d), y(p.g)]);
  const line = pts.map(([px, py]) => `${px.toFixed(1)},${py.toFixed(1)}`).join(' ');
  const last = pts[pts.length - 1];
  const axis = 'font-size="8" font-family="\'Archivo Black\',sans-serif" fill="#3d352d" text-anchor="end"';

  return `
    <div class="trace">
      <div class="trace__head">
        <span>Glucose trace</span>
        <span>${Math.min(state.shift, state.maxShift)}/${state.maxShift} days</span>
      </div>
      <svg viewBox="0 0 ${W} ${H}" class="trace__svg" role="img"
           aria-label="Blood glucose across the last ${state.history.length} days, currently ${state.glucose}">
        ${band}
        <line x1="${LEFT}" y1="${TOP}" x2="${RIGHT}" y2="${TOP}" stroke="#14110f" stroke-width="1" opacity=".16"/>
        <line x1="${LEFT}" y1="${BOT}" x2="${RIGHT}" y2="${BOT}" stroke="#14110f" stroke-width="1" opacity=".16"/>
        ${target}
        ${pts.length > 1
          ? `<polyline points="${line}" fill="none" stroke="#14110f" stroke-width="2.5"
                      stroke-linejoin="round" stroke-linecap="round"/>`
          : ''}
        <circle cx="${last[0].toFixed(1)}" cy="${last[1].toFixed(1)}" r="4" fill="#14110f"/>
        <circle cx="${last[0].toFixed(1)}" cy="${last[1].toFixed(1)}" r="1.6" fill="#ffc63c"/>
        <text x="${LEFT - 5}" y="${TOP + 3}" ${axis}>${max}</text>
        <text x="${LEFT - 5}" y="${BOT + 3}" ${axis}>${min}</text>
      </svg>
    </div>`;
}

/* -------------------------------------------------------------- fragments */

function masthead(state) {
  const st = statusOf(state);
  return `
    <header class="masthead">
      <div class="brand">
        <div class="brand__logo">PANCREAS <em>INC.</em></div>
        <div class="brand__sub">Manual Pancreas Division<br>Shift Report</div>
        <a class="brand__manual" href="index.html">How to play ↗</a>
      </div>
      <div class="chips">
        <div class="chip chip--yellow">
          <span class="chip__k">Day</span>
          <span class="chip__v">${Math.min(state.shift, state.maxShift)} / ${state.maxShift}</span>
        </div>
        <div class="chip">
          <span class="chip__k">Share price</span>
          <span class="chip__v">€${sharePrice(state)}</span>
        </div>
        <div class="chip ${st.cls}">
          <span class="chip__k">Status</span>
          <span class="chip__v">${st.label}</span>
        </div>
      </div>
    </header>`;
}

function actbar(state) {
  const act = ACTS[actOf(state.shift)];
  return `
    <div class="actbar actbar--${act.n.toLowerCase()}">
      <span class="actbar__n">Act ${act.n}</span>
      <span class="actbar__name">${act.name}</span>
      <span class="actbar__blurb">${esc(act.blurb)}</span>
    </div>`;
}

function pankyStrip(state) {
  return `
    <div class="panky">
      <div class="panky__art">${mascot(pankyMood(state))}</div>
      <div class="bubble">"${esc(pankyLine(state))}"</div>
    </div>`;
}

function resources(state) {
  const rows = [
    ['insulin', 'INSULIN', state.insulin, '#1fa9c7', false],
    ['glucagon', 'GLUCAGON', state.glucagon, '#3aa76d', false],
    ['adrenaline', 'ADRENALINE', state.adrenaline, '#ffc63c', false],
    ['cortisol', 'CORTISOL', state.cortisol, '#e0342a', true],
    ['budget', 'BUDGET', state.budget, '#dc3f92', false],
  ];
  return rows.map(([key, label, value, color, danger]) => {
    const isDanger = danger ? value >= 60 : value <= 12;
    return `
      <div class="res ${isDanger ? 'res--danger' : ''}">
        <span class="res__icon">${resIcon(key)}</span>
        <span class="res__name">${label}</span>
        <span class="res__bar"><i style="width:${clamp(value, 0, 100)}%;--c:${color}"></i></span>
        <span class="res__val">${value}</span>
      </div>`;
  }).join('');
}

function departments(state) {
  const rows = [
    ['brain', 'BRAIN', state.depts.brain, '#1fa9c7'],
    ['muscles', 'MUSCLES', state.depts.muscles, '#f07c2c'],
    ['mood', 'MOOD', state.depts.mood, '#dc3f92'],
  ];
  return rows.map(([key, label, value, color]) => `
    <div class="dept ${value <= 25 ? 'dept--low' : ''}">
      <span class="dept__face">${deptFace(key, value)}</span>
      <div>
        <div class="dept__name">${label}${state.warned[key === 'muscles' ? 'muscles' : key] ? ' <em class="dept__warn">LAST WARNING</em>' : ''}</div>
        <div class="dept__bar"><i style="width:${clamp(value, 0, 100)}%;--c:${color}"></i></div>
      </div>
      <span class="dept__val">${value}</span>
    </div>`).join('');
}

function logPanel(state) {
  const entries = state.log.slice().reverse();
  const labels = { result: 'result', order: 'order', system: 'body', shift: 'day' };
  return `
    <section class="panel">
      <div class="panel__head">
        <span class="panel__title">Shift log</span>
        <span class="panel__note">Newest first</span>
      </div>
      <div class="log">
        ${entries.length
          ? entries.map((e) => `
              <div class="log__line log__line--${e.kind}">
                <b>${labels[e.kind] || 'note'}</b><span>${esc(e.text)}</span>
              </div>`).join('')
          : '<div class="log__empty">No entries. The line has not started.</div>'}
      </div>
    </section>`;
}

/* ------------------------------------------------------------------ cover */

function cover(state) {
  const today = new Date();
  const daily = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;

  return `
    <div class="page">
      <div class="cover">
        <div class="cover__top">
          <div class="cover__left">
            <div class="issue">Issue #1 · Manual Edition · ${daily}</div>
            <h1 class="cover__title">PANCREAS<em>INC.</em></h1>
            <div class="cover__tag">THE AUTOMATED LINE IS DEAD.<br>YOU ARE THE LINE NOW.</div>
            <p class="cover__blurb">
              The beta cells have been made redundant. The factory still has to run.
              You have four budgets, three departments, fourteen working days,
              and a cake problem that HR refuses to acknowledge.
            </p>
            <button class="btn btn--primary" data-act="start">CLOCK IN →</button>
            <div class="cover__hint">or press Enter · same cards for everyone today</div>
          </div>
          <div class="cover__right">
            <div class="cover__stamp">Property of the board</div>
            <div class="cover__mascot">${mascot('smug')}</div>
            <div class="bubble">"I have read the job description. I have concerns."</div>
          </div>
        </div>

        <div class="cover__rules">
          <div class="rule">
            <div class="rule__n">1</div>
            <div class="rule__t">Run the line</div>
            <div class="rule__d">Each day, pick one production order. A line you crank twice in a row wears out and yields less — maintenance resets it.</div>
          </div>
          <div class="rule">
            <div class="rule__n">2</div>
            <div class="rule__t">Spend the budget</div>
            <div class="rule__d">Petty cash buys permanent upgrades: coffee, a CGM, an intern, a coach, a gym. Budget is a resource, not a score.</div>
          </div>
          <div class="rule">
            <div class="rule__n">3</div>
            <div class="rule__t">Survive 14 days</div>
            <div class="rule__d">Act I is gentle, Act II audits your petty cash, Act III is flu season. One free final warning per department — the second zero is the end.</div>
          </div>
        </div>
      </div>
    </div>`;
}

/* ------------------------------------------------------------------- game */

function eventPanel(state) {
  if (state.phase === PHASE.PLAN || !state.card) {
    return `
      <section class="panel panel--flush">
        <div class="stage">
          <div class="stage__tape">Day ${state.shift} — before the shift</div>
          ${ART.factory()}
        </div>
        <div class="event__body">
          <h2 class="event__title">THE LINE IS COLD</h2>
          <p class="narration">
            No card yet. Turn one crank to start the day: insulin, glucagon,
            or a maintenance shift that keeps the staff from updating their CVs.
          </p>
          ${state.lastResult ? `
            <div class="recap-line"><b>Last shift</b>${esc(state.lastResult.text)}</div>` : ''}
        </div>
        ${pankyStrip(state)}
      </section>`;
  }

  const card = state.card;
  return `
    <section class="panel panel--flush">
      <div class="stage">
        <div class="stage__tape stage__tape--card">${esc(card.kicker)}</div>
        ${(ART[card.art] || ART.blank)()}
      </div>
      <div class="event__body">
        <span class="kicker kicker--card">${esc(card.kicker)}</span>
        <h2 class="event__title">${esc(card.title)}</h2>
        <p class="narration">${esc(card.narration)}</p>
      </div>
      ${pankyStrip(state)}
    </section>`;
}

function optionsPanel(state) {
  if (state.phase !== PHASE.EVENT || !state.card) return '';

  const options = state.card.options.map((option, i) => {
    const check = affordable(state, option);
    const disabled = !check.ok;
    const lock = disabled
      ? `<span class="opt__lock">Needs ${check.amount} ${esc(check.need)} · you have ${check.have}</span>`
      : '';

    // The CGM upgrade turns every response into a forecast.
    const projected = clamp(state.glucose + (option.effects?.glucose || 0), 15, 620);
    const predict = state.upgrades.cgm
      ? `<span class="opt__predict">→ ${projected} BG</span>`
      : '';

    return `
      <button class="opt" data-act="pick" data-index="${i}" ${disabled ? 'disabled' : ''}>
        <span class="opt__idx">${i + 1}</span>
        <span class="opt__body">
          <span class="opt__row">
            <span class="opt__label">${esc(option.label)}</span>
            <span class="opt__meta">${predict}${fxChips(option.effects)}</span>
          </span>
          ${lock}
        </span>
      </button>`;
  }).join('');

  return `
    <section class="panel">
      <div class="panel__head">
        <span class="panel__title">Response</span>
        <span class="panel__note">Step 2 of 2</span>
      </div>
      <div class="opts">${options}</div>
    </section>`;
}

function planPanel(state) {
  const locked = state.phase !== PHASE.PLAN;

  const buttons = ORDER_KEYS.map((key) => {
    const order = computeOrder(state, key);
    const picked = state.order === key;
    const warm = key !== 'maintenance' && order.note;
    return `
      <button class="plan__btn ${picked ? 'plan__btn--picked' : ''} ${warm ? 'plan__btn--warm' : ''}"
              data-act="plan" data-order="${key}" ${locked ? 'disabled' : ''}>
        <span class="plan__icon">${planIcon(key)}</span>
        <span class="plan__body">
          <span class="plan__name">${order.name}</span>
          <span class="plan__desc">${order.desc}</span>
          ${order.note ? `<span class="plan__note">${order.note}</span>` : ''}
        </span>
      </button>`;
  }).join('');

  const current = state.order === 'overtime'
    ? OVERTIME.name
    : state.order ? computeOrder(state, state.order).name : '—';

  const otBlocked = locked || state.overtime <= 0 || state.cortisol >= 70;
  const otWhy = state.overtime <= 0
    ? 'None left this quarter'
    : state.cortisol >= 70
      ? 'Cortisol too high to survive it'
      : 'Burns a day, buys both lines';

  return `
    <section class="panel">
      <div class="panel__head">
        <span class="panel__title">Factory floor</span>
        <span class="panel__note">${locked ? 'Order locked in' : 'Step 1 of 2'}</span>
      </div>
      <div class="plan">${buttons}</div>
      <div class="hintline">${locked
        ? `Today's order: ${current}`
        : 'Pick one. The line does not run itself — that was the entire problem.'}</div>

      <button class="overtime" data-act="overtime" ${otBlocked ? 'disabled' : ''}>
        <span class="overtime__badge">RISK</span>
        <span class="overtime__body">
          <span class="overtime__name">${OVERTIME.name}</span>
          <span class="overtime__desc">${OVERTIME.desc}</span>
        </span>
        <span class="overtime__left">${state.overtime} left<span>${otWhy}</span></span>
      </button>
    </section>`;
}

function upgradesPanel(state) {
  const rows = UPGRADE_KEYS.map((key) => {
    const up = UPGRADES[key];
    const owned = !!state.upgrades[key];
    const can = !owned && state.budget >= up.cost;
    return `
      <button class="up ${owned ? 'up--owned' : ''}" data-act="buy" data-key="${key}"
              ${owned || !can ? 'disabled' : ''}>
        <span class="up__name">${up.name}</span>
        <span class="up__blurb">${esc(up.blurb)}</span>
        <span class="up__cost">${owned ? 'OWNED' : `€${up.cost}`}</span>
      </button>`;
  }).join('');

  return `
    <section class="panel">
      <div class="panel__head">
        <span class="panel__title">Office upgrades</span>
        <span class="panel__note">Budget €${state.budget}</span>
      </div>
      <div class="upgrades">${rows}</div>
    </section>`;
}

function quickbar(state) {
  const st = glucoseStatus(state.glucose);
  const bgClass = st.cls === 'status--bad' ? 'qb--bad' : st.cls === 'status--warn' ? 'qb--warn' : '';
  return `
    <div class="quickbar" aria-hidden="true">
      <span class="qb qb--bg ${bgClass}"><i>BG</i><b>${state.glucose}</b></span>
      <span class="qb"><i>BRAIN</i><b>${state.depts.brain}</b></span>
      <span class="qb"><i>MUSCLE</i><b>${state.depts.muscles}</b></span>
      <span class="qb"><i>MOOD</i><b>${state.depts.mood}</b></span>
      <span class="qb"><i>INS</i><b>${state.insulin}</b></span>
    </div>`;
}

function game(state) {
  return `
    <div class="page">
      ${masthead(state)}
      ${actbar(state)}
      ${quickbar(state)}
      <div class="board">
        <div class="col-main">
          ${eventPanel(state)}
          ${optionsPanel(state)}
          ${planPanel(state)}
          ${upgradesPanel(state)}
        </div>
        <aside class="col-side">
          <section class="panel">
            <div class="panel__head">
              <span class="panel__title">Vitals</span>
              <span class="panel__note">Live</span>
            </div>
            ${gauge(state)}
            ${sparkline(state)}
            <div class="panel__body">${resources(state)}</div>
          </section>

          <section class="panel">
            <div class="panel__head">
              <span class="panel__title">Departments</span>
              <span class="panel__note">Keep above zero</span>
            </div>
            <div class="panel__body">${departments(state)}</div>
          </section>
        </aside>
      </div>
      <div class="board-foot">${logPanel(state)}</div>
    </div>`;
}

/* ---------------------------------------------------------------- endings */

function over(state) {
  const ending = state.ending || { kind: 'bad', headline: 'SHIFT OVER', sub: '' };
  const score = sharePrice(state);
  const grade = rankOf(score);
  const avgDept = Math.round((state.depts.brain + state.depts.muscles + state.depts.mood) / 3);
  const heroClass = ending.kind === 'good' ? 'over__hero--good' : 'over__hero--bad';
  const owned = Object.keys(state.upgrades).length;

  return `
    <div class="page">
      ${masthead(state)}
      <div class="over">
        <div class="over__hero ${heroClass}">
          <div class="over__mascot">${mascot(ending.kind === 'good' ? 'happy' : 'dead')}</div>
          <div class="over__kicker">
            Final report · Day ${Math.min(state.shift, state.maxShift)} of ${state.maxShift}
          </div>
          <div class="over__title">${esc(ending.headline)}</div>
          <p class="over__sub">${esc(ending.sub)}</p>
        </div>

        <div class="report">
          <div class="report__cell">
            <div class="report__k">Share price</div>
            <div class="report__v">€${score}</div>
          </div>
          <div class="report__cell">
            <div class="report__k">Final glucose</div>
            <div class="report__v">${state.glucose}</div>
          </div>
          <div class="report__cell">
            <div class="report__k">Avg department</div>
            <div class="report__v">${avgDept}</div>
          </div>
          <div class="report__cell">
            <div class="report__k">Cards handled</div>
            <div class="report__v">${state.stats.cards}</div>
          </div>
          <div class="report__cell">
            <div class="report__k">Crises</div>
            <div class="report__v">${state.stats.hypos + state.stats.hypers}</div>
          </div>
          <div class="report__cell">
            <div class="report__k">Upgrades</div>
            <div class="report__v">${owned}/5</div>
          </div>
        </div>

        <div class="over__foot">
          <div class="grade grade--${grade.toLowerCase()}">${grade}</div>
          <div class="over__verdict">
            <div class="report__k">Board verdict</div>
            <div class="over__verdict-text">
              ${verdict(grade, ending.kind)}
            </div>
          </div>
          <div class="over__actions">
            <button class="btn btn--primary" data-act="restart">CLOCK IN AGAIN</button>
            <button class="btn btn--ghost" data-act="copy">COPY RESULT</button>
            <div class="over__seed">Seed ${state.seed} · same cards, new shift</div>
          </div>
        </div>

        ${logPanel(state)}
      </div>
    </div>`;
}

function verdict(grade, kind) {
  if (kind !== 'good') {
    return {
      S: 'A brilliant run, ended badly. The board has questions and a lawyer.',
      A: 'Strong numbers, weak ending. The plaque was already being engraved.',
      B: 'Competent while it lasted. It did not last.',
      C: 'The line ran. Barely. Mostly sideways.',
      D: 'A cautionary tale with a tie on.',
    }[grade];
  }
  return {
    S: 'Outstanding. The board is suspicious but impressed. Plaque approved.',
    A: 'A very good quarter. Nobody understands how you did it. Neither do you.',
    B: 'You survived. The line survived. The cake survived. That counts.',
    C: 'You kept the factory open by refusing to look directly at it.',
    D: 'A technical pass. The board has requested a "conversation".',
  }[grade];
}

/* ------------------------------------------------------------------- root */

export function renderApp(state) {
  if (state.phase === PHASE.TITLE) return cover(state);
  if (state.phase === PHASE.OVER) return over(state);
  return game(state);
}
