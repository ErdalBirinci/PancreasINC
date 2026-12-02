/* ==========================================================================
   art.js — hand-drawn SVG comic panels.
   Everything here is a pure function returning an SVG string, so the whole
   visual layer is data-driven and stateless.
   ========================================================================== */

const INK = '#14110f';
const PAPER = '#f7f0dd';

const sw = (w = 4) =>
  `stroke="${INK}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;

const wrap = (bg, inner, label) =>
  `<svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${label}">
    <rect width="320" height="200" fill="${bg}"/>${inner}
  </svg>`;

const speed = (c = 'rgba(20,17,15,.13)') => `
  <g stroke="${c}" stroke-width="3" stroke-linecap="round">
    <path d="M-8 26 L62 26"/><path d="M-8 40 L40 40"/><path d="M-8 54 L74 54"/>
    <path d="M328 164 L258 164"/><path d="M328 178 L280 178"/>
  </g>`;

const star = (cx, cy, r, fill = '#fff', stroke = INK) => `
  <path d="M${cx} ${cy - r} L${cx + r * 0.3} ${cy - r * 0.3} L${cx + r} ${cy} L${cx + r * 0.3} ${cy + r * 0.3}
           L${cx} ${cy + r} L${cx - r * 0.3} ${cy + r * 0.3} L${cx - r} ${cy} L${cx - r * 0.3} ${cy - r * 0.3} Z"
        fill="${fill}" stroke="${stroke}" stroke-width="3" stroke-linejoin="round"/>`;

const txt = (x, y, s, size, fill = INK, anchor = 'middle', family = '"Archivo Black","Arial Black",sans-serif') =>
  `<text x="${x}" y="${y}" font-family='${family}' font-size="${size}" font-weight="900"
         fill="${fill}" text-anchor="${anchor}" letter-spacing="1">${s}</text>`;

/* -------------------------------------------------------------------------- */

export const ART = {
  /* The dead production line — shown before the first card of each day. */
  factory: () =>
    wrap('#3b352e', `
      ${speed('rgba(247,240,221,.10)')}
      <ellipse cx="160" cy="118" rx="128" ry="52" fill="#4d463d" stroke="${INK}" stroke-width="4"/>
      <g ${sw(4)}>
        <rect x="34" y="126" width="252" height="26" fill="#7b7062"/>
        <circle cx="58" cy="152" r="9" fill="#a89b89"/><circle cx="112" cy="152" r="9" fill="#a89b89"/>
        <circle cx="166" cy="152" r="9" fill="#a89b89"/><circle cx="220" cy="152" r="9" fill="#a89b89"/>
        <circle cx="266" cy="152" r="9" fill="#a89b89"/>
        <path d="M44 126 h232" stroke-dasharray="9 9" stroke="${INK}" stroke-width="4"/>
      </g>
      <g ${sw(4)}>
        <path d="M150 42 v22" stroke="${INK}"/>
        <path d="M96 64 h108 v40 h-108 z" fill="#e0342a"/>
        <path d="M150 42 l-18 22 M150 42 l18 22" stroke="${INK}"/>
      </g>
      ${txt(150, 92, 'LINE OFFLINE', 15, '#fff')}
      <g ${sw(4)}>
        <circle cx="272" cy="86" r="22" fill="#c9bda7"/>
        <path d="M272 86 l16 -10" stroke="${INK}" stroke-width="6"/>
        <circle cx="292" cy="72" r="7" fill="#e0342a"/>
      </g>
      <g stroke="rgba(247,240,221,.35)" stroke-width="3" fill="none">
        <path d="M24 30 q22 14 0 28 q-22 14 0 28"/>
        <path d="M40 24 q14 10 0 20"/>
      </g>
      ${star(276, 42, 9, '#ffc63c')}
    `, 'The automated production line, dark and idle'),

  /* ------------------------------------------------------------- office life */

  cake: () =>
    wrap('#ffc63c', `
      ${speed()}
      <ellipse cx="160" cy="174" rx="112" ry="11" fill="${INK}" opacity=".18"/>
      <g ${sw(4)}>
        <path d="M74 170 V112 H246 V170 Z" fill="#fffaf0"/>
        <path d="M74 112 H246 V126
                 a10.75 10 0 0 1 -21.5 0 a10.75 10 0 0 1 -21.5 0 a10.75 10 0 0 1 -21.5 0
                 a10.75 10 0 0 1 -21.5 0 a10.75 10 0 0 1 -21.5 0 a10.75 10 0 0 1 -21.5 0
                 a10.75 10 0 0 1 -21.5 0 a10.75 10 0 0 1 -21.5 0 Z" fill="#e0342a"/>
        <path d="M104 140 h34 M104 154 h22" stroke="rgba(20,17,15,.35)" stroke-width="4"/>
        <path d="M196 132 q10 12 0 24" stroke="rgba(20,17,15,.35)" stroke-width="4"/>
        <rect x="106" y="78" width="11" height="36" fill="#fffaf0"/>
        <rect x="154" y="70" width="11" height="44" fill="#fffaf0"/>
        <rect x="202" y="78" width="11" height="36" fill="#fffaf0"/>
      </g>
      <g ${sw(3)}>
        <path d="M111.5 78 q-7 -13 0 -20 q7 7 0 20" fill="#ffc63c"/>
        <path d="M159.5 70 q-7 -13 0 -20 q7 7 0 20" fill="#f07c2c"/>
        <path d="M207.5 78 q-7 -13 0 -20 q7 7 0 20" fill="#ffc63c"/>
      </g>
      ${star(70, 60, 11, '#fff')}
      ${star(256, 52, 8, '#fff')}
      ${txt(160, 190, 'HAPPY BIRTHDAY, WHOEVER YOU ARE', 11, INK)}
    `, 'A birthday cake with candles in an office break room'),

  sensor: () =>
    wrap('#1fa9c7', `
      ${speed('rgba(247,240,221,.16)')}
      <g ${sw(4)}>
        <rect x="188" y="34" width="94" height="140" rx="14" fill="${INK}"/>
        <rect x="197" y="48" width="76" height="104" fill="#e9f7fa"/>
        <circle cx="235" cy="163" r="6" fill="#e9f7fa" stroke="none"/>
      </g>
      ${txt(235, 78, 'WARM-UP', 14, '#e0342a')}
      ${txt(235, 100, '- - -', 22, INK)}
      ${txt(235, 122, '47 MIN', 13, INK)}
      <g ${sw(4)}>
        <rect x="26" y="112" width="128" height="60" rx="30" fill="#ffc63c"/>
        <circle cx="90" cy="142" r="18" fill="#fffaf0"/>
        <path d="M90 130 v24 M78 142 h24" stroke="${INK}" stroke-width="5"/>
      </g>
      <g ${sw(4)}>
        <circle cx="58" cy="52" r="26" fill="#fffaf0"/>
        <path d="M58 52 V34 M58 52 l14 9" stroke="${INK}" stroke-width="5"/>
      </g>
      ${txt(58, 96, 'NO DATA', 10, '#fff')}
    `, 'A glucose sensor stuck on warm-up and a phone with no readings'),

  dawn: () =>
    wrap('#2b2350', `
      <g fill="#fffaf0">
        <circle cx="252" cy="48" r="24" stroke="${INK}" stroke-width="4"/>
        <circle cx="243" cy="42" r="5" fill="#2b2350"/><circle cx="258" cy="56" r="3.5" fill="#2b2350"/>
        ${star(60, 30, 7, '#fffaf0')}${star(120, 22, 5, '#fffaf0')}${star(196, 40, 6, '#fffaf0')}
        ${star(288, 108, 5, '#fffaf0')}
      </g>
      <path d="M-10 200 A 170 120 0 0 1 330 200 Z" fill="#ffc63c" stroke="${INK}" stroke-width="4"/>
      <g stroke="${INK}" stroke-width="5" stroke-linecap="round">
        <path d="M160 74 v-22"/><path d="M100 86 l-16 -16"/><path d="M220 86 l16 -16"/>
        <path d="M70 116 h-22"/><path d="M250 116 h22"/>
      </g>
      <g ${sw(4)}>
        <circle cx="160" cy="140" r="34" fill="#fffaf0"/>
        <path d="M160 140 V118 M160 140 l-14 -8" stroke="${INK}" stroke-width="5"/>
      </g>
      ${txt(160, 188, '03:00  ·  DAWN PHENOMENON', 14, INK)}
    `, 'A clock reading three in the morning under a rising sun'),

  pizza: () =>
    wrap('#e0342a', `
      ${speed('rgba(255,250,240,.14)')}
      <g ${sw(4)}>
        <path d="M160 182 L72 76 A 100 100 0 0 1 248 76 Z" fill="#ffc63c"/>
        <path d="M72 76 A 100 100 0 0 1 248 76 L232 96 A 78 78 0 0 0 88 96 Z" fill="#d98b3c"/>
        <circle cx="140" cy="112" r="12" fill="#e0342a"/>
        <circle cx="186" cy="126" r="10" fill="#e0342a"/>
        <circle cx="158" cy="152" r="9" fill="#e0342a"/>
      </g>
      <g stroke="${INK}" stroke-width="3" fill="none" opacity=".6">
        <path d="M120 60 q8 -14 0 -26"/><path d="M160 54 q8 -14 0 -26"/><path d="M200 60 q8 -14 0 -26"/>
      </g>
      ${txt(160, 196, 'FREE FOOD, BINDING DECISIONS', 10, '#fffaf0')}
    `, 'A slice of pizza in a meeting room'),

  stairs: () =>
    wrap('#ffc63c', `
      ${speed()}
      <g ${sw(4)} fill="#fffaf0">
        <path d="M34 176 h56 v-28 h56 v-28 h56 v-28 h56 v-28 h30 v112 H34 Z"/>
      </g>
      <g ${sw(4)} fill="none">
        <path d="M90 176 v-28 M146 148 v-28 M202 120 v-28 M258 92 v-28"/>
      </g>
      <path d="M60 120 L60 60 L48 72 M60 60 L72 72" fill="none" ${sw(5)} stroke="${INK}"/>
      ${txt(158, 44, '14', 40, INK)}
      ${txt(158, 64, 'FLIGHTS', 11, INK)}
      <g ${sw(3)} fill="#1fa9c7">
        <path d="M280 128 q-7 12 0 14 q7 -2 0 -14"/>
        <path d="M296 148 q-6 10 0 12 q6 -2 0 -12"/>
      </g>
    `, 'A tall staircase with an arrow pointing up'),

  coffee: () =>
    wrap('#1fa9c7', `
      ${speed('rgba(247,240,221,.16)')}
      <g ${sw(4)}>
        <rect x="86" y="42" width="132" height="118" rx="10" fill="#c9bda7"/>
        <rect x="100" y="56" width="70" height="34" fill="${INK}"/>
        <rect x="102" y="108" width="34" height="34" fill="#fffaf0"/>
        <rect x="146" y="112" width="56" height="10" fill="${INK}"/>
        <rect x="146" y="130" width="56" height="10" fill="${INK}"/>
      </g>
      ${txt(135, 79, 'DESCALE', 13, '#3aa76d')}
      <g ${sw(4)}>
        <path d="M60 160 h184 v18 h-184 z" fill="#fffaf0"/>
        <path d="M96 150 h40 v10 h-40 z" fill="#fffaf0"/>
      </g>
      <g stroke="${INK}" stroke-width="3" fill="none" opacity=".7">
        <path d="M236 100 q-14 16 0 32 q14 16 0 32"/>
      </g>
      ${txt(160, 196, 'STATUS: BEYOND REPAIR', 11, '#fffaf0')}
      ${star(262, 56, 9, '#ffc63c')}
    `, 'A broken office coffee machine'),

  microwave: () =>
    wrap('#3aa76d', `
      ${speed('rgba(20,17,15,.12)')}
      <g ${sw(4)}>
        <rect x="62" y="58" width="196" height="112" rx="8" fill="#d8d2c4"/>
        <rect x="78" y="72" width="118" height="84" fill="#2b2350"/>
        <rect x="206" y="72" width="36" height="20" fill="${INK}"/>
        <circle cx="224" cy="120" r="14" fill="${INK}"/>
        <circle cx="224" cy="120" r="5" fill="#e0342a"/>
        <path d="M78 156 h118" stroke="${INK}" stroke-width="5"/>
      </g>
      <g ${sw(3)}>
        <path d="M108 118 q22 -20 44 0 q-8 18 -22 18 q-14 0 -22 -18 Z" fill="#9fd7c0"/>
        <circle cx="122" cy="116" r="3" fill="${INK}"/>
        <path d="M152 108 l14 -10 l-2 18 Z" fill="#9fd7c0"/>
      </g>
      <g stroke="${INK}" stroke-width="3" fill="none" opacity=".55">
        <path d="M120 52 q10 -14 0 -26"/><path d="M152 48 q10 -14 0 -26"/><path d="M184 52 q10 -14 0 -26"/>
      </g>
      ${txt(160, 194, 'SOMEONE MICROWAVED FISH', 11, '#fffaf0')}
    `, 'A microwave with a fish inside it'),

  meeting: () =>
    wrap('#dc3f92', `
      ${speed('rgba(255,250,240,.14)')}
      <ellipse cx="160" cy="148" rx="118" ry="30" fill="#fffaf0" stroke="${INK}" stroke-width="4"/>
      <g ${sw(4)} fill="#c9bda7">
        <rect x="66" y="104" width="46" height="30" rx="4"/>
        <rect x="140" y="100" width="46" height="30" rx="4"/>
        <rect x="212" y="104" width="46" height="30" rx="4"/>
      </g>
      <g ${sw(3)} fill="#2b2350">
        <rect x="74" y="110" width="30" height="18"/><rect x="148" y="106" width="30" height="18"/>
        <rect x="220" y="110" width="30" height="18"/>
      </g>
      <g ${sw(4)} fill="#ffc63c">
        <circle cx="88" cy="82" r="14"/><circle cx="160" cy="76" r="14"/><circle cx="232" cy="82" r="14"/>
      </g>
      <g ${sw(3)} fill="#fffaf0">
        <path d="M180 28 h100 v36 h-100 z"/>
        <path d="M196 64 l-4 14 l16 -14"/>
      </g>
      ${txt(230, 52, 'SYNERGY', 14, INK)}
      ${star(48, 44, 9, '#ffc63c')}
    `, 'A long meeting table with laptops'),

  night: () =>
    wrap('#1b2540', `
      <g fill="#fffaf0">
        <circle cx="256" cy="44" r="20" stroke="${INK}" stroke-width="4"/>
        ${star(52, 34, 6, '#fffaf0')}${star(110, 24, 4, '#fffaf0')}${star(196, 30, 5, '#fffaf0')}
      </g>
      <g ${sw(4)}>
        <path d="M70 160 h180 l-14 18 h-152 Z" fill="#7b7062"/>
        <rect x="98" y="74" width="124" height="86" rx="6" fill="${INK}"/>
        <rect x="106" y="82" width="108" height="70" fill="#2f4a6b"/>
      </g>
      <g stroke="#7fe0a8" stroke-width="3" stroke-linecap="round" opacity=".9">
        <path d="M116 96 h52"/><path d="M116 108 h74"/><path d="M116 120 h38"/><path d="M116 132 h64"/>
      </g>
      <g ${sw(4)}>
        <rect x="236" y="120" width="30" height="38" rx="4" fill="#fffaf0"/>
        <path d="M266 128 q12 6 0 18" fill="none" stroke="${INK}" stroke-width="4"/>
      </g>
      ${txt(60, 112, '02:47', 30, '#ffc63c')}
      ${txt(60, 132, 'STILL DEPLOYING', 9, '#fffaf0')}
    `, 'A laptop glowing in a dark room at night'),

  donut: () =>
    wrap('#ffc63c', `
      ${speed()}
      <g ${sw(4)}>
        <path d="M62 118 h196 v52 h-196 z" fill="#fffaf0"/>
        <path d="M62 118 l24 -26 h148 l24 26 Z" fill="#e8dcc0"/>
      </g>
      <g ${sw(4)}>
        <circle cx="110" cy="112" r="30" fill="#d98b3c"/>
        <circle cx="110" cy="112" r="10" fill="#ffc63c"/>
        <circle cx="176" cy="106" r="30" fill="#f2a2b8"/>
        <circle cx="176" cy="106" r="10" fill="#ffc63c"/>
        <circle cx="226" cy="118" r="24" fill="#d98b3c"/>
        <circle cx="226" cy="118" r="8" fill="#ffc63c"/>
      </g>
      <g stroke="#e0342a" stroke-width="4" stroke-linecap="round">
        <path d="M96 96 l6 -6"/><path d="M122 100 l6 6"/><path d="M164 92 l6 -6"/><path d="M186 96 l6 6"/>
      </g>
      ${txt(160, 190, 'TWO DOZEN. NO SURVIVORS.', 10, INK)}
    `, 'A box of donuts on a kitchen counter'),

  virus: () =>
    wrap('#3aa76d', `
      ${speed('rgba(20,17,15,.12)')}
      <g ${sw(4)}>
        <circle cx="160" cy="108" r="52" fill="#9fd7c0"/>
        <g stroke="${INK}" stroke-width="6" stroke-linecap="round">
          <path d="M160 56 v-16"/><path d="M160 160 v16"/><path d="M108 108 h-16"/><path d="M212 108 h16"/>
          <path d="M123 71 l-11 -11"/><path d="M197 71 l11 -11"/><path d="M123 145 l-11 11"/><path d="M197 145 l11 11"/>
        </g>
        <circle cx="142" cy="98" r="7" fill="${INK}"/>
        <circle cx="178" cy="98" r="7" fill="${INK}"/>
        <path d="M142 126 q18 12 36 0" fill="none" stroke="${INK}" stroke-width="4"/>
      </g>
      <g stroke="${INK}" stroke-width="3" fill="none" opacity=".5">
        <path d="M236 60 q14 10 4 24"/><path d="M252 84 q10 10 2 20"/>
      </g>
      ${txt(64, 46, 'ACHOO', 22, '#fffaf0')}
      ${txt(160, 192, 'FLU SEASON, FLOOR 3', 11, '#fffaf0')}
    `, 'A cartoon germ floating in an office'),

  alarm: () =>
    wrap('#e0342a', `
      ${speed('rgba(255,250,240,.16)')}
      <g ${sw(4)}>
        <rect x="106" y="30" width="108" height="150" rx="16" fill="${INK}" transform="rotate(-6 160 105)"/>
        <rect x="116" y="46" width="88" height="118" rx="4" fill="#fffaf0" transform="rotate(-6 160 105)"/>
      </g>
      <g transform="rotate(-6 160 105)">
        <rect x="124" y="56" width="72" height="26" fill="#ffc63c" stroke="${INK}" stroke-width="3"/>
        ${txt(160, 74, 'CHECK BG', 12, INK)}
        <rect x="124" y="88" width="72" height="26" fill="#ffc63c" stroke="${INK}" stroke-width="3"/>
        ${txt(160, 106, 'CHECK BG', 12, INK)}
        <rect x="124" y="120" width="72" height="26" fill="#ffc63c" stroke="${INK}" stroke-width="3"/>
        ${txt(160, 138, 'CHECK BG', 12, INK)}
      </g>
      <g ${sw(4)}>
        <circle cx="252" cy="56" r="30" fill="#ffc63c"/>
      </g>
      ${txt(252, 68, '47', 30, INK)}
      <g stroke="${INK}" stroke-width="5" stroke-linecap="round">
        <path d="M84 70 l-16 -8"/><path d="M80 96 h-18"/><path d="M86 122 l-16 8"/>
      </g>
    `, 'A phone showing dozens of glucose alerts'),

  gym: () =>
    wrap('#1fa9c7', `
      ${speed('rgba(247,240,221,.16)')}
      <ellipse cx="160" cy="130" rx="98" ry="9" fill="${INK}" opacity=".14"/>
      <g ${sw(4)}>
        <rect x="104" y="94" width="112" height="14" fill="#c9bda7"/>
        <rect x="78" y="76" width="26" height="50" rx="3" fill="${INK}"/>
        <rect x="216" y="76" width="26" height="50" rx="3" fill="${INK}"/>
        <rect x="56" y="88" width="20" height="26" rx="3" fill="#e0342a"/>
        <rect x="244" y="88" width="20" height="26" rx="3" fill="#e0342a"/>
      </g>
      ${txt(160, 168, 'WELLNESS DISCOUNT', 15, '#fffaf0')}
      <g ${sw(3)}>
        <rect x="30" y="30" width="56" height="38" rx="3" fill="#fffaf0"/>
        <path d="M30 33 l28 22 l28 -22" fill="none"/>
      </g>
      <g ${sw(3)}><circle cx="90" cy="26" r="12" fill="#ffc63c"/></g>
      ${txt(90, 31, '!', 15, INK)}
    `, 'A dumbbell and a wellness discount notice'),

  vending: () =>
    wrap('#dc3f92', `
      ${speed('rgba(255,250,240,.14)')}
      <g ${sw(4)}>
        <rect x="88" y="24" width="144" height="158" rx="8" fill="#e8dcc0"/>
        <rect x="100" y="38" width="92" height="104" fill="#2b2350"/>
        <rect x="200" y="38" width="22" height="60" fill="${INK}"/>
        <rect x="200" y="110" width="22" height="26" fill="${INK}"/>
        <rect x="100" y="152" width="120" height="18" fill="${INK}"/>
      </g>
      <g ${sw(2.5)}>
        <rect x="108" y="46" width="22" height="26" fill="#e0342a"/>
        <rect x="136" y="46" width="22" height="26" fill="#ffc63c"/>
        <rect x="164" y="46" width="20" height="26" fill="#3aa76d"/>
        <rect x="108" y="78" width="22" height="26" fill="#ffc63c"/>
        <rect x="136" y="78" width="22" height="26" fill="#e0342a"/>
        <rect x="164" y="78" width="20" height="26" fill="#1fa9c7"/>
        <rect x="108" y="110" width="22" height="26" fill="#3aa76d"/>
        <rect x="136" y="110" width="22" height="26" fill="#ffc63c"/>
        <rect x="164" y="110" width="20" height="26" fill="#e0342a"/>
      </g>
      ${txt(160, 166, 'ROW B', 12, '#fffaf0')}
      ${txt(46, 60, 'RESTOCK', 12, '#fffaf0')}
    `, 'A restocked vending machine full of chocolate'),

  sweat: () =>
    wrap('#ffc63c', `
      ${speed()}
      <g ${sw(4)}>
        <circle cx="160" cy="104" r="54" fill="#fffaf0"/>
        <path d="M126 92 q10 -8 20 0" fill="none" stroke="${INK}" stroke-width="4"/>
        <path d="M174 92 q10 -8 20 0" fill="none" stroke="${INK}" stroke-width="4"/>
        <path d="M140 130 q20 -10 40 0" fill="none" stroke="${INK}" stroke-width="4"/>
      </g>
      <g ${sw(3)} fill="#1fa9c7">
        <path d="M96 60 q-9 15 0 18 q9 -3 0 -18"/>
        <path d="M224 76 q-9 15 0 18 q9 -3 0 -18"/>
        <path d="M212 140 q-8 13 0 16 q8 -3 0 -16"/>
      </g>
      <g stroke="${INK}" stroke-width="4" stroke-linecap="round">
        <path d="M74 108 h-18"/><path d="M84 132 l-14 10"/><path d="M246 108 h18"/><path d="M236 132 l14 10"/>
      </g>
      ${txt(160, 186, 'THIS IS EITHER LOW OR Q3', 11, INK)}
    `, 'A sweating cartoon face with shaky lines'),

  heat: () =>
    wrap('#f07c2c', `
      ${speed('rgba(20,17,15,.12)')}
      <g ${sw(4)}>
        <circle cx="118" cy="88" r="40" fill="#ffc63c"/>
        <g stroke="${INK}" stroke-width="5" stroke-linecap="round">
          <path d="M118 32 v-16"/><path d="M118 160 v16"/><path d="M62 88 h-16"/><path d="M190 88 h16"/>
          <path d="M78 48 l-11 -11"/><path d="M158 48 l11 -11"/><path d="M78 128 l-11 11"/><path d="M158 128 l11 11"/>
        </g>
        <circle cx="106" cy="82" r="5" fill="${INK}"/><circle cx="130" cy="82" r="5" fill="${INK}"/>
        <path d="M104 100 q14 12 28 0" fill="none" stroke="${INK}" stroke-width="4"/>
      </g>
      <g ${sw(4)}>
        <rect x="216" y="46" width="26" height="112" rx="13" fill="#fffaf0"/>
        <path d="M229 150 v-56" stroke="${INK}" stroke-width="10"/>
        <circle cx="229" cy="152" r="16" fill="#e0342a"/>
      </g>
      ${txt(229, 34, '34°C', 16, INK)}
      ${txt(120, 190, 'NO AIR CONDITIONING', 12, INK)}
    `, 'A blazing sun and a thermometer reading 34 degrees'),

  baklava: () =>
    wrap('#ffc63c', `
      ${speed()}
      <g ${sw(4)}>
        <path d="M52 112 h216 v56 h-216 z" fill="#c9bda7"/>
        <path d="M52 112 l16 -18 h184 l16 18 Z" fill="#e8dcc0"/>
      </g>
      <g ${sw(3)} fill="#d98b3c">
        <path d="M84 128 l24 -14 l24 14 l-24 14 Z"/>
        <path d="M140 128 l24 -14 l24 14 l-24 14 Z"/>
        <path d="M196 128 l24 -14 l24 14 l-24 14 Z"/>
        <path d="M112 150 l24 -14 l24 14 l-24 14 Z"/>
        <path d="M168 150 l24 -14 l24 14 l-24 14 Z"/>
      </g>
      <g fill="#3aa76d">
        <circle cx="108" cy="128" r="3"/><circle cx="164" cy="128" r="3"/><circle cx="220" cy="128" r="3"/>
        <circle cx="136" cy="150" r="3"/><circle cx="192" cy="150" r="3"/>
      </g>
      <g ${sw(4)} fill="#fffaf0">
        <rect x="196" y="26" width="86" height="30" rx="4"/>
      </g>
      ${txt(239, 47, 'KAREN', 14, INK)}
      ${txt(160, 194, 'HOMEMADE. WATCHING. WAITING.', 10, INK)}
    `, 'A tray of homemade baklava with a name tag reading Karen'),

  fire: () =>
    wrap('#e0342a', `
      ${speed('rgba(255,250,240,.16)')}
      <g ${sw(4)}>
        <path d="M132 66 a32 32 0 0 1 64 0 q0 10 -8 14 h-48 q-8 -4 -8 -14 Z" fill="#ffc63c"/>
        <rect x="152" y="30" width="24" height="10" fill="${INK}"/>
        <path d="M160 96 v10" stroke="${INK}" stroke-width="5"/>
        <circle cx="160" cy="112" r="7" fill="${INK}"/>
      </g>
      <g stroke="${INK}" stroke-width="5" stroke-linecap="round">
        <path d="M112 62 l-16 -8"/><path d="M104 84 h-18"/><path d="M208 62 l16 -8"/><path d="M216 84 h18"/>
      </g>
      <g ${sw(4)}>
        <rect x="228" y="96" width="66" height="84" fill="#9fd7c0"/>
        <rect x="252" y="132" width="18" height="48" fill="#3aa76d"/>
      </g>
      ${txt(261, 120, 'EXIT', 10, INK)}
      <g ${sw(4)} fill="#fffaf0">
        <circle cx="72" cy="132" r="12"/>
        <path d="M72 146 v22 M72 152 l-14 8 M72 152 l14 8 M72 168 l-10 12 M72 168 l10 12" fill="none"/>
      </g>
      ${txt(160, 194, 'THIS IS ONLY A DRILL. PROBABLY.', 10, '#fffaf0')}
    `, 'A fire alarm bell ringing next to an exit door'),

  wellness: () =>
    wrap('#1fa9c7', `
      ${speed('rgba(247,240,221,.16)')}
      <g ${sw(4)}>
        <rect x="74" y="52" width="172" height="106" rx="8" fill="${INK}"/>
        <rect x="84" y="62" width="152" height="86" fill="#fffaf0"/>
        <path d="M60 158 h200 v14 h-200 z" fill="#c9bda7"/>
      </g>
      <g ${sw(3)} fill="#e0342a">
        <path d="M160 128 c-16 -12 -26 -22 -26 -32 c0 -8 6 -12 12 -12 c6 0 11 4 14 8 c3 -4 8 -8 14 -8 c6 0 12 4 12 12 c0 10 -10 20 -26 32 Z"/>
      </g>
      ${txt(160, 82, 'THRIVING', 13, INK)}
      ${txt(160, 96, 'UNDER PRESSURE', 9, INK)}
      <g ${sw(4)} fill="#ffc63c">
        <rect x="252" y="34" width="52" height="44" rx="4"/>
        <path d="M252 46 h52" stroke="${INK}" stroke-width="3"/>
      </g>
      ${txt(278, 68, '16:00', 12, INK)}
    `, 'A laptop showing a mandatory wellness webinar'),

  bakery: () =>
    wrap('#ffc63c', `
      ${speed()}
      ${txt(160, 34, 'PAYDAY', 28, INK)}
      ${txt(160, 53, 'THE BAKERY KNOWS', 10, INK)}
      <ellipse cx="160" cy="172" rx="118" ry="13" fill="#fffaf0" stroke="${INK}" stroke-width="4"/>
      <ellipse cx="160" cy="168" rx="104" ry="8" fill="none" stroke="${INK}" stroke-width="2" opacity=".3"/>
      <path d="M60 118 C62 144 92 160 124 158 C146 157 154 150 160 150
               C166 150 174 157 196 158 C228 160 258 144 260 118
               C262 106 250 100 240 108 C226 120 196 128 160 128
               C124 128 94 120 80 108 C70 100 58 106 60 118 Z"
            fill="#d98b3c" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
      <g stroke="${INK}" stroke-width="3.5" fill="none" stroke-linecap="round">
        <path d="M92 120 q-8 16 -10 28"/>
        <path d="M122 128 q-4 16 -6 26"/>
        <path d="M156 130 q-1 14 -1 26"/>
        <path d="M196 130 q4 14 6 24"/>
        <path d="M228 120 q8 14 10 26"/>
      </g>
      <circle cx="56" cy="152" r="18" fill="#ffc63c" stroke="${INK}" stroke-width="4"/>
      <g transform="translate(56 152)" stroke="${INK}" stroke-width="3" stroke-linecap="round">
        <path d="M0 -9 v18"/><path d="M-7 -4 h14"/><path d="M-7 3 h14"/>
      </g>
      <circle cx="92" cy="164" r="14" fill="#ffc63c" stroke="${INK}" stroke-width="4"/>
      <g transform="translate(92 164)" stroke="${INK}" stroke-width="2.5" stroke-linecap="round">
        <path d="M0 -7 v14"/><path d="M-5 -3 h10"/><path d="M-5 2 h10"/>
      </g>
      ${star(276, 92, 10, '#fff')}
    `, 'A croissant on a plate next to two coins'),

  folder: () =>
    wrap('#dc3f92', `
      ${speed('rgba(255,250,240,.14)')}
      <g ${sw(4)}>
        <path d="M62 58 h76 l14 16 h106 v106 h-196 Z" fill="#e8dcc0"/>
        <path d="M76 92 h168 v72 h-168 z" fill="#fffaf0"/>
      </g>
      <g ${sw(3)}>
        <path d="M92 110 h100" stroke="${INK}" stroke-width="4"/>
        <path d="M92 126 h136" stroke="${INK}" stroke-width="4"/>
        <path d="M92 142 h80" stroke="${INK}" stroke-width="4"/>
      </g>
      <g ${sw(3)} fill="#fffaf0">
        <circle cx="204" cy="132" r="12"/><circle cx="226" cy="132" r="12"/>
        <circle cx="204" cy="132" r="4" fill="${INK}"/><circle cx="226" cy="132" r="4" fill="${INK}"/>
      </g>
      ${txt(160, 44, 'AUDIT', 18, '#fffaf0')}
      ${txt(160, 186, 'THE FOLDER IS THICKER THAN YOUR CONTRACT', 9, '#fffaf0')}
    `, 'A thick audit folder with eyes'),

  /* -------------------------------------------------------------- emergencies */

  crisis_low: () =>
    wrap('#e0342a', `
      ${speed('rgba(255,250,240,.18)')}
      <g ${sw(5)}>
        <path d="M160 26 L196 52 L244 44 L240 92 L280 122 L244 154 L238 182 L188 172 L150 190 L120 158 L72 168 L78 118 L40 92 L78 62 L76 34 L124 44 Z"
              fill="#ffc63c"/>
      </g>
      ${txt(160, 118, 'LOW', 56, INK)}
      ${txt(160, 142, 'GLUCOSE', 16, INK)}
      <g stroke="${INK}" stroke-width="7" stroke-linecap="round" fill="none">
        <path d="M40 180 L40 150 M40 180 l-10 -12 M40 180 l10 -12"/>
      </g>
      <g ${sw(3)} fill="#fffaf0">
        <rect x="240" y="150" width="56" height="34" rx="6"/>
      </g>
      ${txt(268, 172, '15g', 14, INK)}
    `, 'A comic burst reading LOW GLUCOSE'),

  crisis_high: () =>
    wrap('#f07c2c', `
      ${speed('rgba(20,17,15,.14)')}
      <g ${sw(5)}>
        <path d="M160 26 L196 52 L244 44 L240 92 L280 122 L244 154 L238 182 L188 172 L150 190 L120 158 L72 168 L78 118 L40 92 L78 62 L76 34 L124 44 Z"
              fill="#e0342a"/>
      </g>
      ${txt(160, 118, 'HIGH', 52, '#fff')}
      ${txt(160, 142, 'GLUCOSE', 16, '#fff')}
      <g stroke="#ffc63c" stroke-width="7" stroke-linecap="round" fill="none">
        <path d="M40 180 L40 150 M40 150 l-10 12 M40 150 l10 12"/>
      </g>
      <g ${sw(3)} fill="#ffc63c">
        <path d="M256 176 q-10 -18 6 -26 q-2 14 10 18 q8 10 -6 14 Z"/>
        <path d="M286 176 q-8 -14 4 -22 q0 12 8 16 q6 8 -4 10 Z"/>
      </g>
    `, 'A comic burst reading HIGH GLUCOSE'),

  retreat: () =>
    wrap('#3aa76d', `
      ${speed('rgba(20,17,15,.12)')}
      <circle cx="258" cy="54" r="22" fill="#ffc63c" ${sw(4)}/>
      <g stroke="${INK}" stroke-width="3.5" stroke-linecap="round">
        <path d="M258 22 v-10"/><path d="M258 86 v10"/><path d="M226 54 h-10"/><path d="M290 54 h10"/>
      </g>
      <g ${sw(4)}>
        <path d="M-12 180 L84 68 L146 142 L194 98 L332 180 Z" fill="#9fd7c0"/>
        <path d="M84 68 L112 99 L100 103 L92 95 L82 103 L70 97 Z" fill="#fffaf0"/>
        <path d="M194 98 L214 121 L204 124 L198 117 L190 123 L182 118 Z" fill="#fffaf0"/>
        <path d="M84 68 v-28" stroke="${INK}"/>
        <path d="M84 40 l26 8 l-26 8 Z" fill="#e0342a"/>
      </g>
      ${txt(160, 194, 'MANDATORY FUN', 12, INK)}
    `, 'Mountains with a flag under a hot sun'),

  /* Fallback panel so a missing art key never breaks a card. */
  blank: () =>
    wrap(PAPER, `
      <g ${sw(4)}><path d="M80 60 h160 v90 h-160 z" fill="#e8dcc0"/></g>
      ${txt(160, 112, '?', 46, INK)}
    `, 'A blank comic panel'),
};

/* ----------------------------------------------------------------- mascot */

const EYES = {
  calm: `<circle cx="81" cy="84" r="6.5" fill="${INK}"/><circle cx="109" cy="76" r="6.5" fill="${INK}"/>`,
  happy: `<path d="M74 86 q7 -10 14 0" fill="none" ${sw(5)}/><path d="M102 78 q7 -10 14 0" fill="none" ${sw(5)}/>`,
  worried: `
    <ellipse cx="81" cy="84" rx="8" ry="9" fill="#fffaf0" ${sw(3)}/>
    <ellipse cx="109" cy="76" rx="8" ry="9" fill="#fffaf0" ${sw(3)}/>
    <circle cx="82" cy="86" r="3.4" fill="${INK}"/><circle cx="108" cy="78" r="3.4" fill="${INK}"/>
    <path d="M71 68 l14 5" ${sw(3)}/><path d="M119 60 l-14 5" ${sw(3)}/>`,
  panic: `
    <circle cx="81" cy="84" r="9.5" fill="#fffaf0" ${sw(3)}/>
    <circle cx="109" cy="76" r="9.5" fill="#fffaf0" ${sw(3)}/>
    <circle cx="81" cy="84" r="2.8" fill="${INK}"/><circle cx="109" cy="76" r="2.8" fill="${INK}"/>`,
  dead: `<path d="M74 77 l13 13 M87 77 l-13 13" ${sw(5)}/><path d="M102 69 l13 13 M115 69 l-13 13" ${sw(5)}/>`,
  smug: `
    <path d="M74 84 a7 7 0 0 1 14 0 Z" fill="${INK}"/>
    <path d="M102 76 a7 7 0 0 1 14 0 Z" fill="${INK}"/>
    <path d="M74 84 h14" ${sw(3)}/><path d="M102 76 h14" ${sw(3)}/>`,
};

const MOUTHS = {
  calm: `<path d="M88 102 q10 7 20 0" fill="none" ${sw(4)}/>`,
  happy: `<path d="M82 98 q16 20 32 0 Z" fill="${INK}" ${sw(3)}/>`,
  worried: `<path d="M86 108 q10 -9 20 0" fill="none" ${sw(4)}/>`,
  panic: `<ellipse cx="98" cy="106" rx="11" ry="14" fill="${INK}" ${sw(3)}/>`,
  dead: `<path d="M85 106 h24" ${sw(4)}/>`,
  smug: `<path d="M86 102 q12 9 22 -3" fill="none" ${sw(4)}/>`,
};

const SWEAT = {
  worried: `<path d="M44 66 q-8 14 0 17 q8 -3 0 -17" fill="#1fa9c7" ${sw(3)}/>`,
  panic: `
    <path d="M40 60 q-9 16 0 19 q9 -3 0 -19" fill="#1fa9c7" ${sw(3)}/>
    <path d="M158 52 q-8 14 0 17 q8 -3 0 -17" fill="#1fa9c7" ${sw(3)}/>
    <path d="M168 92 q-7 12 0 15 q7 -3 0 -15" fill="#1fa9c7" ${sw(3)}/>`,
};

export function mascot(mood = 'calm') {
  const key = ['calm', 'happy', 'worried', 'panic', 'dead', 'smug'].includes(mood) ? mood : 'calm';
  const armLift = key === 'panic' ? 'M56 110 C36 96 30 80 38 70' : 'M56 114 C40 124 36 138 44 148';
  const armRight = key === 'panic' ? 'M158 120 C178 106 186 92 178 82' : 'M158 124 C174 132 178 146 170 156';
  return `
  <svg viewBox="0 0 200 200" aria-hidden="true">
    <ellipse cx="108" cy="182" rx="64" ry="9" fill="${INK}" opacity=".16"/>
    <g ${sw(5)}>
      <path d="${armLift}" fill="none"/>
      <path d="${armRight}" fill="none"/>
      <path d="M50 98 C36 72 56 48 86 54 C112 59 124 74 150 86 C172 96 190 106 185 124
               C180 142 156 145 136 136 C110 124 86 122 68 128 C52 133 42 116 50 98 Z"
            fill="#f2a2b8"/>
      <path d="M114 94 h13 l2 9 h-17 Z" fill="#e0342a"/>
      <path d="M112 103 h17 l-4 26 -4.5 8 -4.5 -8 Z" fill="#e0342a"/>
    </g>
    <g ${sw(4)} fill="#f2a2b8">
      <circle cx="42" cy="152" r="8"/><circle cx="172" cy="160" r="8"/>
    </g>
    ${EYES[key]}
    ${MOUTHS[key]}
    ${SWEAT[key] || ''}
    ${key === 'dead' ? `<path d="M140 148 q10 10 0 18" fill="none" ${sw(3)}/>` : ''}
  </svg>`;
}

/* -------------------------------------------------------------- department */

export function deptFace(kind, value) {
  const tier = value >= 67 ? 'good' : value >= 34 ? 'mid' : 'bad';
  const tint = { brain: '#cdeef6', muscles: '#ffe0c2', mood: '#fbd6e8' }[kind] || '#fffaf0';
  const accent = { brain: '#1fa9c7', muscles: '#f07c2c', mood: '#dc3f92' }[kind] || INK;
  const eyes =
    tier === 'good'
      ? `<path d="M13 17 q4 -6 8 0" fill="none" ${sw(3)}/><path d="M25 17 q4 -6 8 0" fill="none" ${sw(3)}/>`
      : tier === 'mid'
        ? `<circle cx="17" cy="18" r="2.6" fill="${INK}"/><circle cx="29" cy="18" r="2.6" fill="${INK}"/>`
        : `<path d="M13 16 l7 7 M20 16 l-7 7" ${sw(2.6)}/><path d="M25 16 l7 7 M32 16 l-7 7" ${sw(2.6)}/>`;
  const mouth =
    tier === 'good'
      ? `<path d="M16 25 q7 7 14 0" fill="none" ${sw(3)}/>`
      : tier === 'mid'
        ? `<path d="M17 27 h12" ${sw(3)}/>`
        : `<path d="M17 29 q6 -6 12 0" fill="none" ${sw(3)}/>`;
  return `<svg viewBox="0 0 44 44" aria-hidden="true">
    <rect width="44" height="44" fill="${tint}"/>
    <circle cx="23" cy="22" r="15" fill="none" stroke="${accent}" stroke-width="3" opacity=".45"/>
    ${eyes}${mouth}
  </svg>`;
}

/* ------------------------------------------------------------------ icons */

export function resIcon(kind) {
  const c = {
    insulin: '#1fa9c7',
    glucagon: '#3aa76d',
    adrenaline: '#ffc63c',
    cortisol: '#e0342a',
    budget: '#dc3f92',
  }[kind] || INK;

  const body = {
    insulin: `<path d="M6 18 L16 8" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>
              <path d="M12 6 l4 -4 l6 6 l-4 4 Z" fill="${c}" stroke="${INK}" stroke-width="2"/>
              <path d="M4 20 l4 -4 l4 4 l-4 4 Z" fill="${c}" stroke="${INK}" stroke-width="2"/>`,
    glucagon: `<rect x="7" y="6" width="10" height="14" rx="2" fill="${c}" stroke="${INK}" stroke-width="2"/>
               <rect x="9" y="2" width="6" height="4" fill="${INK}"/>
               <path d="M9 12 h6" stroke="${INK}" stroke-width="2"/>`,
    adrenaline: `<path d="M12 2 L5 12 h5 l-2 8 l7 -11 h-5 Z" fill="${c}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>`,
    cortisol: `<path d="M10 2 h4 v8 l3 4 v6 h-10 v-6 l3 -4 Z" fill="${c}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
               <path d="M8 15 h8" stroke="${INK}" stroke-width="2"/>`,
    budget: `<circle cx="12" cy="12" r="9" fill="${c}" stroke="${INK}" stroke-width="2"/>
             <path d="M12 6 v12 M15 9 q-6 -2 -6 2 q0 4 6 3 q2 2 -3 3" fill="none" stroke="${INK}" stroke-width="2"/>`,
  }[kind] || '';

  return `<svg viewBox="0 0 24 24" aria-hidden="true">${body}</svg>`;
}

export function planIcon(kind) {
  const crank = (color, extra = '') => `
    <svg viewBox="0 0 90 44" aria-hidden="true">
      <g stroke="${INK}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">
        <rect x="6" y="12" width="44" height="22" rx="3" fill="${color}"/>
        <circle cx="60" cy="23" r="10" fill="#fffaf0"/>
        <path d="M60 23 l11 -8" stroke-width="4"/>
        <circle cx="73" cy="13" r="4" fill="${INK}"/>
        <path d="M12 18 h32 M12 24 h22" stroke="${INK}" stroke-width="2.5"/>
      </g>
      ${extra}
    </svg>`;

  if (kind === 'insulin') {
    return crank('#1fa9c7', `
      <g stroke="${INK}" stroke-width="2.5"><path d="M70 38 q-6 -8 0 -12 q6 4 0 12" fill="#1fa9c7"/></g>`);
  }
  if (kind === 'glucagon') {
    return crank('#3aa76d', `
      <g stroke="${INK}" stroke-width="3" stroke-linecap="round"><path d="M70 40 v-14 M64 32 l6 -6 l6 6" fill="none"/></g>`);
  }
  return `<svg viewBox="0 0 90 44" aria-hidden="true">
    <g stroke="${INK}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">
      <path d="M22 32 a12 12 0 0 1 -6 -22 l6 6 l8 -10 a14 14 0 0 1 12 24 l-6 -6 Z" fill="#ffc63c"/>
      <path d="M52 10 h20 v22 h-20 z" fill="#fffaf0"/>
      <path d="M56 10 q6 -8 12 0" fill="none"/>
      <path d="M58 20 h8 M58 26 h8" stroke-width="2.5"/>
      <path d="M74 22 q8 0 8 8" fill="none" stroke-width="2.5"/>
    </g>
  </svg>`;
}
