# Sheet vs Floor

What the sheet plans. What the floor does.

https://binchang2026.github.io/sheet-vs-floor/

Free factory calculators that simulate the shop floor in the browser. No sign-up, no upload, no library. English and Traditional Chinese.

| Tool | Question it answers |
|---|---|
| [Time study sample size calculator](https://binchang2026.github.io/sheet-vs-floor/tool.html#p5-1) | How many stopwatch readings do you need? |
| [Batch size vs one-piece flow calculator](https://binchang2026.github.io/sheet-vs-floor/tool.html#p4-1) | What does batch size do to lead time? |
| [Changeover sequence optimization](https://binchang2026.github.io/sheet-vs-floor/tool.html#p2-1) | Same jobs, less changeover |
| [Dispatching rules compared](https://binchang2026.github.io/sheet-vs-floor/tool.html#p3-1) | Which job should go first? |
| [Safety stock calculator for periodic review (daily or weekly counts)](https://binchang2026.github.io/sheet-vs-floor/tool.html#p1-1) | Why does safety stock run out early? |
| [Delivery date calculator](https://binchang2026.github.io/sheet-vs-floor/production-lead-time-calculator-shop-load.html) | When can this new order ship without making another one late? |
| [Injection molding cooling time calculator](https://binchang2026.github.io/sheet-vs-floor/tool.html#p8-1) | How long should a moulded part cool? |
| [Warehouse picking route calculator](https://binchang2026.github.io/sheet-vs-floor/tool.html#p7-1) | How far does a picker really walk? |
| [Bolt torque calculator](https://binchang2026.github.io/sheet-vs-floor/tool.html#p9-1) | What clamp force does this torque really give? |
| [Material consumption per pair calculator](https://binchang2026.github.io/sheet-vs-floor/nest.html#r1) | How much material does one pair really use? |
| [Bar cutting calculator](https://binchang2026.github.io/sheet-vs-floor/bar-cutting-calculator.html) | How many bars do you really need to buy? |

## For AI agents

The same calculators as one file an agent can call: [agent/](agent/README.md). Eleven tools (takt, line balance, changeover order, batch lead time, safety stock, promise date, shift roster, mould cooling, picking route, bar cutting, OEE). Node 18 or newer, no packages, no network. MCP Registry name: `io.github.binchang2026/factory-calc`.

## How it is checked

- Picking routes: 1,500 random cases match brute force.
- Changeover order: 60 random cases match brute force.
- Mould cooling: matches Covestro's worked examples (18 s and 24 s) and a step-by-step heat calculation.
- Bolt torque: stress areas and proof loads match ISO 898-1 tables.
- Material per pair: saved layouts were re-measured with a separate geometry library. No overlaps.

The models are simple on purpose. Each guide page lists its limits. Check with your own data before you change a line.

The site counts visits per day. It does not record who you are, and your files and numbers stay in your browser.

Found a wrong number? Open an issue with the inputs you used.
