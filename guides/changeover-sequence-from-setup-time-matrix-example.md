# Which job order gives the least changeover time? A worked example

The same six jobs on the same machine can cost 211 minutes of changeover or 106. Only the order is different.

**[Paste your own jobs or setup time matrix in the free calculator](https://binchang2026.github.io/sheet-vs-floor/changeover-sequence-optimization.html)**. Injection moulding, printing, coating, food packing and CNC all work the same way.

## The jobs

| Order | Mould | Shade (1 light, 8 dark) |
|---|---|---:|
| WO-101 | M12 | 3 |
| WO-102 | M07 | 1 |
| WO-103 | M12 | 1 |
| WO-104 | M30 | 2 |
| WO-105 | M07 | 5 |
| WO-106 | M12 | 8 |

Changing the mould takes 35 minutes. Going to a darker colour adds 6 minutes. Going to a lighter one adds 18, because the old colour has to be cleaned out.

## As listed: 211 minutes

| Change | Minutes |
|---|---:|
| 101 → 102: mould, lighter | 53 |
| 102 → 103: mould | 35 |
| 103 → 104: mould, darker | 41 |
| 104 → 105: mould, darker | 41 |
| 105 → 106: mould, darker | 41 |
| **Total** | **211** |

## In a better order: 106 minutes

| Run | Change | Minutes |
|---|---|---:|
| WO-104 | start | 0 |
| WO-101 | mould, darker | 41 |
| WO-106 | darker | 6 |
| WO-103 | lighter | 18 |
| WO-102 | mould | 35 |
| WO-105 | darker | 6 |
| **Total** | | **106** |

All 720 orders were tried. None is shorter.

## The same with a setup time matrix (from / to)

Many shops keep the times in a table: rows are what just ran, columns are what comes next. Example, in hours:

| From \ To | White | Yellow | Red | Blue | Black |
|---|---:|---:|---:|---:|---:|
| White | - | 0.25 | 0.25 | 0.25 | 0.25 |
| Yellow | 0.75 | - | 0.25 | 0.5 | 0.25 |
| Red | 1.5 | 1 | - | 0.75 | 0.25 |
| Blue | 1.5 | 1.25 | 0.75 | - | 0.25 |
| Black | 2 | 1.75 | 1.25 | 1.25 | - |

| Situation | Best order | Changeover |
|---|---|---:|
| Free to start anywhere | White, Yellow, Red, Blue, Black | 1.5 h |
| Red is on the machine now | Red, Yellow, White, Blue, Black | 2.25 h |
| As the orders came in | Red, White, Black, Yellow, Blue | 4 h |

With Red on the machine, going straight to White costs 1.5 hours. Through Yellow it is 1 + 0.75 = 1.75 hours, but Yellow is then done too. Every possible order was tried for both cases.

Copy the table from Excel with its title and headings and paste it. Write "hours" in the title or the corner, and the calculator turns the times into minutes. A list works too: from, to, minutes, one change per line. The headings may also say origin and destination. Times in days are not read, because a day is 8 hours in one shop and 24 in another: write hours.

## No table yet? Use your changeover log

Most shops have a log, not a matrix. Paste it as it is: one column such as "White - Black" or "White to Black", one with the minutes. A date column can stay.

| Date | From - To | Duration (min) |
|---|---|---:|
| 2 Dec | White - Red | 20 |
| 3 Dec | Red - White | 90 |
| 5 Dec | White - Red | 26 |

A change timed several times is averaged. A change that was never timed is named, so you know which one to time next.

## Rules of thumb, and where they fail

- **Run all jobs of one mould together.** Three moulds need at least two mould changes. The listed order has five.
- **Go from light to dark.** Usually right. But here WO-106 (8) runs before WO-103 (1): one 18 minute clean lets the next mould change start from the same shade.
- **Always take the cheapest next change.** Easy to do by hand, but it depends on where you start. From WO-104 it finds 106 minutes. From WO-106 it ends at 130.

## Before you use it

- It looks at one machine and **not at due dates**. Use it inside one shift or one day, then check which orders would be late.
- Setup times are often different each way. White to black is quick, black to white is not. A setup time matrix handles that: rows are what just ran, columns are what comes next.
- SMED makes each change shorter. Sequencing makes fewer long ones. Use both.

Have a real list with due dates or several machines? **[Ask Bin](https://binchang2026.github.io/sheet-vs-floor/changeover-sequence-optimization.html#ask-ghsetup)**. Free, no account.

[More factory guides](README.md)
