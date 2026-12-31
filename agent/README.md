# factory-calc

**Not using an AI agent? You do not need this file.** [The same calculators as web pages](https://binchang2026.github.io/sheet-vs-floor/guides.html), or **[ask Bin](https://binchang2026.github.io/sheet-vs-floor/guides.html#ask-gh)** about a real case: free, no account.

Twelve factory floor calculators that an AI agent can call. One file, Node 18 or newer, no packages, no network, nothing leaves the computer.

| Tool | Question it answers |
|---|---|
| `takt_and_people` | How fast must the line run, and how many people? |
| `line_balance` | Which task goes to which station? |
| `changeover_order` | Which order of products wastes the least setup time? |
| `batch_lead_time` | What does the batch size do to lead time and stock on the line? |
| `safety_stock` | What reorder point holds, if stock is counted once a day or once a week? |
| `promise_date` | When can this new order finish without making another one late: with the queue as it is, and with the waiting orders sorted again? |
| `shift_roster` | Who works which shift, and which places stay empty? |
| `injection_cooling_time` | How long must this moulded wall cool? |
| `picking_route` | What is the shortest walk for this pick list? |
| `bar_cutting` | How many stock bars, how to cut them, which leftovers to use first, and which mix of stock lengths to buy? |
| `time_study` | Which station is really the slowest, how sure is that, and what should be timed again? |
| `oee` | What is the OEE, and which loss is largest? |

Not sure which tool fits your floor, or need one that is not here? [Ask Bin](https://binchang2026.github.io/sheet-vs-floor/manufacturing-mcp-server.html#ask-gh). Free, no account.

## Holidays to pass in

Taiwan 2027: [taiwan-holidays-2027.json](https://binchang2026.github.io/sheet-vs-floor/agent/taiwan-holidays-2027.json). Its `days_off` list goes straight into `promise_date`. It also has the working days of each month, five and six day weeks. For a phone or Outlook calendar: [the .ics file](https://binchang2026.github.io/sheet-vs-floor/agent/taiwan-holidays-2027.ics).

## Use it

Get the file: `https://binchang2026.github.io/sheet-vs-floor/agent/factory-calc.js`

As an MCP server (stdio; protocol 2026-07-28, and 2025-11-25 and older):

```json
{"mcpServers":{"factory-calc":{"command":"node","args":["/path/to/factory-calc.js"]}}}
```

Without MCP, one call at a time:

```
node factory-calc.js --list
node factory-calc.js --example oee
node factory-calc.js --call oee '{"planned_minutes":480,"downtime_minutes":60,"ideal_seconds_per_piece":24,"total_pieces":900,"defect_pieces":18}'
```

If you leave out a number that decides the answer, such as `efficiency_percent` or `days_off`, the result has an `assumed` list that says what was used instead. Pass it on to the person who asked.

If the numbers you send do not fit together, the result has a `please_check` list: a holiday list for another year, a due date in the wrong year, millimetres mixed with metres, hours sent as minutes, stopwatch readings that were never reset. The answer is still there, but ask before you use it.

Every tool's inputs, outputs, limits and a worked example: `https://binchang2026.github.io/sheet-vs-floor/agent/tools.json`

## How it was checked

Each tool is compared with a second method written separately in Python: a constraint solver for line balance, changeovers, bar cutting and rosters, full search for picking, a day-by-day machine for promise dates, another simulation for safety stock, another heat equation for cooling. `python test/independent.py 11` runs about 990 random problems. For several stock lengths, a constraint solver with 3 seconds per problem found nothing shorter in 460 small orders. Of 320 rosters, all kept every rule; 317 filled as many places as possible and 3 left one to three places empty that could have been filled. 

An AI agent was also asked seven of these questions without the pack, writing its own code (27 December 2026, one or two tries each, a small model). It found the same best answer for bar cutting, changeovers and picking. A roster was filled either way. For a line of 18 tasks it found 41 seconds where version 1.1.0 stopped at 42; version 1.2.0 finds 41 and proves it. For a reorder point with a weekly count it said 2,083 where 1,872 already reaches the 95% target. For a promise date it beat version 1.1.0, by sorting the waiting orders again; version 1.2.0 does that too. So expect a faster and repeatable answer, not one an agent could never reach.

`proven_best: true` means no better answer exists for the numbers you gave. `false` means a good search, not a proof.

Published examples with printed answers, run through the tools on 30 December 2026:

- `oee`: the worked example on [oee.com](https://www.oee.com/calculating-oee/) (420 planned minutes, 47 down, 1.0 second ideal, 19,271 made, 423 rejected). Printed 74.79%, tool 74.8%.
- `line_balance`: the six-task call centre example from [East Carolina University](https://myweb.ecu.edu/krosj/LineBalancingOMGT6213Ex1.pdf). Printed 3 stations, 87.5%; same here, same tasks in each station.
- `line_balance`: the twelve-task valve actuator line from [IoT Digital Twin PLM](https://iotdigitaltwinplm.com/how-to-balance-an-assembly-line-step-by-step-takt-time-cycle-time-precedence-diagram-ranked-positional-weight-2026/). At 54 seconds the ranked weight method printed there needs 6 stations, the exact method 5 with the slowest at 52 seconds, 96.9%. Same 5 stations here, same tasks in each. At 48 seconds both say 7. Run on 31 December 2026.
- `line_balance`: the eight-task example from [plccode.ai](https://plccode.ai/line-balancing-methods-and-examples). Printed 4 stations, 81.8% after smoothing; same here, and the tool adds that 3 stations cannot be done.
- `takt_and_people`: the work cell example in this [open operations textbook](https://ecampusontario.pressbooks.pub/opsmgmt/?p=1689). Printed takt 5 minutes, 3.8, so 4 people; same here.
- `line_balance`, one that does not match: the ten-task example in the same book prints 5 stations. With the order of tasks in its own table (D after B) the tool says 6, and a second program that tries every order also says 6. If D only waits for A, both say 5, with the printed 90.7%. The table and the drawing in the book seem to disagree.

The other tests use made-up problems. Compare with your own floor before you rely on a number.

Calculators for people: https://binchang2026.github.io/sheet-vs-floor/

Free to use. © Bin Chang

