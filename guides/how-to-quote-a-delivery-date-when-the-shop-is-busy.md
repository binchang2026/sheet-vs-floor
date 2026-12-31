# How to quote a delivery date when the shop is busy

A customer asks when a new order can ship. At the end of the queue the answer is 17 February. With the same machine and the same orders, it can also be 25 January, with nobody late.

**[Paste your queue and see the earliest date](https://binchang2026.github.io/sheet-vs-floor/production-lead-time-calculator-shop-load.html)**. Free, nothing is uploaded. Paste an ERP export as it is: with headings such as Order, Qty, Min/pc, Setup and Due Date, the hours are worked out for you.

## Worked example

One machine runs 8 hours a day and really works 80% of that time, so 6.4 hours a day. Start on Monday 18 January 2027. No weekends. The shop is closed 4 to 10 February.

| Waiting order | Hours | Promised |
|---|---:|---|
| A101 | 16 | 22 Jan |
| A102 | 22 | 29 Jan |
| A103 | 18 | 19 Feb |
| A104 | 20 | 3 Feb |
| A105 | 14 | no date |

The new order needs 20 hours.

| Where you put it | New order done | Who becomes late |
|---|---|---|
| Last in the queue | 17 Feb | nobody |
| As early as possible, other orders stay in sequence | 12 Feb | nobody |
| **Other orders may move too** | **25 Jan** | **nobody** |
| First | 21 Jan | A101 and A104 |

The third row runs A101, new order, A102, A104, A103, A105. A103 is due late and A105 has no date, so they can give up their place.

## Steps

1. **Use real hours.** Eight hours of staff is not eight hours of work.
2. **Take out holidays first.** Otherwise every date after the holiday is too early. For Taiwan in 2027: [calendar file](https://binchang2026.github.io/sheet-vs-floor/agent/taiwan-holidays-2027.ics) or [JSON](https://binchang2026.github.io/sheet-vs-floor/agent/taiwan-holidays-2027.json).
3. **Move back the orders that are due last, or have no date.**
4. **Check every promised date again.**
5. **Call the customer of the order with no date** before you move it.

## The sheet has pieces per minute, not hours

Packing, printing and stamping lines plan by speed. Paste the quantity and the speed, and the hours are worked out:

| Batch | Qty | Pcs/min | Changeover | Due |
|---|---|---|---|---|
| B1 | 60000 | 100 | 01:00 | 1/20 |
| B2 | 36000 | 60 | 02:00 | 1/22 |

B1 is 60,000 / 100 = 600 minutes, 10 hours, plus 1 hour of changeover: 11. B2 is 10 + 2 = 12. A sheet with two speeds, rated and real, is asked about: keep the real one.

Jobs that are already running count only for what is left: 12 hours at 50% complete is 6. Columns such as % complete, Completed or Remaining qty are read.

## Limits

- One machine or one line. If the order needs several steps, start with the busiest one.
- Material has to be there.
- 25 January is the day the work is done if all goes to plan. Add a few days if the machine stops often.

Have a real queue, or several machines? **[Ask Bin](https://binchang2026.github.io/sheet-vs-floor/production-lead-time-calculator-shop-load.html#ask-ghquote)**. Free, no account.

[More factory guides](README.md) · [中文：過年前交得出來嗎](過年前交得出來嗎-怎麼跟客人報交期.md)
