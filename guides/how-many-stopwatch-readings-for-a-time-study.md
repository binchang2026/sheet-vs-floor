# How many stopwatch readings does a time study need?

It depends on what you want to know. To quote one time within ±5%, you need dozens of readings. To find the slowest station, far fewer.

**[Paste your readings in the free calculator](https://binchang2026.github.io/sheet-vs-floor/time-study-sample-size-calculator.html)**. It names the stations to time again.

## For one time, within ±5% at 95% confidence

| How much the times jump (standard deviation ÷ average) | Readings |
|---:|---:|
| 15% | about 38 |
| 30% | about 141 |

To get the number for your own element, paste its readings alone, one per line. The page gives the average and how many more to take. Six readings of 45, 47, 44, 46, 95, 45 need 216 more: check the 95 first, it may be a stop.

Halve the allowed error and you need about four times as many.

## To find the bottleneck

Five stations, five readings each, in seconds:

| Station | Readings | Average | Chance it is the slowest |
|---|---|---:|---:|
| Cut | 41, 44, 39, 43, 42 | 41.8 | under 1% |
| Sew | 52, 58, 49, 61, 54 | 54.8 | 90% |
| Glue | 47, 45, 50, 46, 48 | 47.2 | 1% |
| Press | 55, 51, 57, 50, 53 | 53.2 | 72% |
| Pack | 38, 36, 41, 37, 39 | 38.2 | under 1% |

“Slowest” here means the slowest, or within 5% of it. That is why Sew and Press can both score high.

Sew looks slowest. Before you spend money on it, time only **Sew and Press**, up to 8 readings each. Cut, Glue and Pack are settled: leave them alone.

## What people get wrong

- **Writing down only the average.** Without the single readings nobody can say how sure it is.
- **Taking all readings in one run.** Ten cycles in a row look alike and make you too sure. Spread them over the shift.
- **Timing every station equally.** Time the two or three that could be the bottleneck.
- **Averaging a watch that was never reset.** In continuous timing each reading is the total so far, so every time is a reading minus the one before it. Cut 41, sew 96, pack 127, cut 179 means 41, 55, 31 and 52 seconds. Paste the raw readings: the calculator sees that they keep rising and subtracts. If one is missing it says so. If the watch was already running when you began, it leaves out the first reading and tells you.
- **Forgetting stops.** A stopwatch does not see breakdowns, rework or a slow day.

## How it was checked

On 2,400 made-up lines of 12 stations with known answers, the calculator said “95% sure” 550 times and was right 542 times.

Two textbook tables, from [these work measurement notes](https://staff.emu.edu.tr:443/adhammackieh/Documents/courses/ieng301-mane301/Lecture-Notes/Lecture%20Notes-set-6.pdf), were pasted as printed. The gear case table (7 elements, 10 cycles, a missing reading and a rating column) gives the same averages. The hex nut table comes from a watch that already stood at 3.15 minutes: the calculator subtracts reading by reading and says that it left out the first one.

Have real readings and are not sure what to fix first? **[Ask Bin](https://binchang2026.github.io/sheet-vs-floor/time-study-sample-size-calculator.html#ask-ghwatch)**. Free, no account.

[More factory guides](README.md)
