# Pancreas Inc.

**The automated line is dead. You are the line now.**

Pancreas Inc. is a satirical resource-management game about running a pancreas by hand: fourteen working days, four budgets, three departments, and a cake problem HR refuses to acknowledge. It runs entirely in the browser from static files — no install, no account, no build step.

### Play

- **Game:** https://erdalbirinci.github.io/PancreasINC/play.html
- **Manual (landing page):** https://erdalbirinci.github.io/PancreasINC/
- **Press kit:** https://erdalbirinci.github.io/PancreasINC/press.html

[![The Pancreas Inc. title screen](assets/shots/title.jpg)](https://erdalbirinci.github.io/PancreasINC/play.html)

## The loop

Each day you pick one production order — insulin, glucagon or maintenance — then face a card with three priced responses. Metabolism settles the bill overnight: glucose drifts, resources drain, and departments wear down fastest when glucose is far from 125 mg/dL. Hit 40 or 400 and the run ends; let a department reach zero twice and the board ends it for you.

Survive fourteen days and the board approves a small plaque and no budget increase. That is the win condition. It is also the joke.

## Screenshots

| Cover | The line | A card |
| --- | --- | --- |
| ![The Pancreas Inc. title screen](assets/shots/title.jpg) | ![Day 1 on the factory floor](assets/shots/board.jpg) | ![Payday at the Bakery](assets/shots/card.jpg) |

## Features

- **Pure state machine.** Every rule lives in `reduce(state, action)` in `js/state.js`; no DOM, timers or side effects.
- **Hand-drawn SVG.** The mascot, icons, crises and comic panels are functions returning SVG markup.
- **Comic-panel rendering.** `js/ui.js` turns a state into printed labels, halftone panels and speech bubbles.
- **Seeded deck.** Everyone gets the same cards for a given seed. Pin one with `#seed=20261201`; try `#seed=20261203` for a day-14 hypo emergency.
- **Petty cash, not points.** Five permanent upgrades priced in euros (€14–€22) change how the remaining days go.
- **No dependencies.** ES modules and CSS. Static hosting is enough.

## Run locally

```bash
python -m http.server 8787 --bind 127.0.0.1
# or: npm start
```

Then open <http://127.0.0.1:8787/> for the manual and <http://127.0.0.1:8787/play.html> for the game.

## Layout

```
index.html      landing manual (marketing, systems, calculator, card demo)
play.html       the game shell — renders into #app
press.html      press kit and reusable assets
landing.css     landing/press design system
styles.css      game interface
fonts.css       self-hosted Archivo Black, Bangers, Special Elite
js/state.js     reducer, metabolism, scoring, endings
js/cards.js     the scenario deck and emergencies
js/ui.js        state -> comic-panel markup
js/art.js       SVG mascot, icons and illustrations
js/rng.js       seeded shuffle/hash
assets/         share card and gameplay screenshots
tools/          og image generator (PIL)
```

## License

[MIT](LICENSE) © 2026 Erdal Birinci

Pancreas Inc. is a fictional company. Any resemblance to your quarterly review is coincidental.
