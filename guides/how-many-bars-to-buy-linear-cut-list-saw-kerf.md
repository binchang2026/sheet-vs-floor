# How many bars do I need to buy? A linear cut list with the saw kerf counted

You have a cut list for steel tube, angle, rebar, aluminium extrusion or lumber, and stock bars of one length. Two numbers matter before you order: the fewest bars any plan could need, and a plan that reaches it.

**[Paste your own list in the free calculator](https://binchang2026.github.io/sheet-vs-floor/bar-cutting-calculator.html)**. It reads mm, or feet, inches and fractions such as 7' 6 1/2". Length first or quantity first both work: 3500 x 10, 10 x 3500, 10 pcs @ 3500. If a line could mean two things, it asks.

## Worked example

Stock bars of 6000 mm. The saw removes 3 mm per cut.

| Length, mm | Pieces |
|---:|---:|
| 2100 | 7 |
| 1450 | 9 |
| 890 | 12 |
| 620 | 5 |

**Step 1: the lowest number possible.** Add up the pieces: 41,530 mm. Add 33 cuts of 3 mm: 41,629 mm. Divide by 6000: 6.94. So 6 bars can never be enough, and 7 is the best anyone can do.

**Step 2: cut in the order of the list.** Take the pieces from top to bottom and put each one on the first bar with room for it. This list then needs **8 bars**. If you never go back to an earlier bar, it is 9.

**Step 3: mix long and short pieces.** This plan needs **7 bars**, so it cannot be beaten:

| Bars | Cut from each bar, mm | Left over, mm |
|---:|---|---:|
| 3 | 2100, 2100, 890, 890 | 8 |
| 1 | 2100, 1450, 890, 890, 620 | 35 |
| 1 | 1450, 890, 890, 890, 620, 620, 620 | 0 (2 mm trimmed) |
| 1 | 1450, 1450, 1450, 890, 620 | 125 |
| 1 | 1450, 1450, 1450, 1450 | 188 |

One bar in eight is saved, on a list of only 33 pieces.

## How many 12 m bars from a bar bending schedule

A rebar schedule already has the two columns you need: **Total No.** and **Length of each bar**. Copy the rows from Excel with the headings, one bar size at a time, and paste them. Shape codes and the A, B, C sizes are skipped. The length on the schedule is taken as the cut length.

| Bar mark | Size | Total no. | Length of each bar, mm |
|---|---|---:|---:|
| 01 | H12 | 24 | 3600 |
| 02 | H12 | 40 | 2900 |
| 03 | H12 | 60 | 1500 |
| 04 | H12 | 36 | 1150 |

Cut each mark from its own 12 m bars and you need 8 + 10 + 8 + 4 = **30 bars**. Mix the marks and **29** is enough. No plan can do it with 28 (checked with a second solver). Bars cut on a shear lose no kerf, so the saw cut is 0 here.

## A big rebar order: 835 bars from 12 m stock

A list someone [asked about on Microsoft Tech Community](https://techcommunity.microsoft.com/t5/excel/steel-rebars-cutting-list-optimization-using-excel-formulas-for/m-p/1219516), all 16 mm bar, no saw cut:

```
L (m)   3     5.6   7     2.4   8     6     10    3.5
N       100   25    150   70    150   250   70    20
```

Cut in the listed order it takes 533 bars. Mixed, **508**. A second solver proves nobody can do it with 507. That is 25 bars, or 300 m of steel, on one order. Paste the two rows as they are: lengths across the top are read too.

## Two tube or angle sizes in one list

A 2x2x1/4 piece and a 3x3x1/4 piece cannot come off the same bar. If they are added together the total looks fine and the order is wrong. Write the size in front of each line and the calculator checks it:

```
2x2x1/4 36" 7 pcs
2x2x1/4 48" 3 pcs
3x3x1/4 36" 4 pcs
```

With one size, the size is left out and the pieces are planned. With two, it stops and asks for one size at a time. The same goes for `100*100*7 2000 mm 20 qty` in millimetres.

## Should I buy 6 m, 9 m or 12 m bars?

Same schedule, no kerf. Least length you have to buy:

| Stock you can get | Buy | Total length |
|---|---|---:|
| 12 m only | 29 x 12 m | 348 m |
| 9 m only | 38 x 9 m | 342 m |
| 6 m only | 58 x 6 m | 348 m |
| 9 m and 12 m | 20 x 12 m, 11 x 9 m | **339 m** |

The pieces themselves add up to 333.8 m. Adding 6 m bars as a third choice does not get below 339 m. A second solver gave the same five totals. Shorter bars mean more bars to handle, and the price per metre may differ by length, so compare that too. To run your own list, type all the lengths in the stock box: `6 m or 9 m or 12 m`.

## The textbook example: 13 widths from 5600 mm rolls

This is the cutting stock problem shown on [Wikipedia](https://en.wikipedia.org/wiki/Cutting_stock_problem): 219 pieces in 13 widths, no kerf. Paste the two columns, type 5600 as the stock and 0 as the saw cut.

| Way of cutting | Rolls of 5600 mm |
|---|---:|
| In the order of the list | 93 |
| The calculator's plan | **73** |
| Lowest possible | 73 |

## A published rebar cutting list: 1,184 bars of DB16

[This engineering paper](https://ph02.tci-thaijo.org/index.php/eit-researchjournal/article/download/260829/173450/1013612) prints a cutting list of ten lengths from 12.000 m down to 1.500 m, 8,018.1 m in all. Pasted with its headings, no kerf:

| Stock bought | In the paper | The calculator | Lowest possible |
|---|---:|---:|---:|
| 12 m only | 720 bars, 7.2% scrap | 720 bars, 7.2% | 720 bars |
| 12 m and 10 m | 8,254 m, 2.9% scrap | **8,082 m, 0.8%** (416 x 12 m, 309 x 10 m) | 8,080 m |

A second program worked out the last column. The paper may have had site rules that are not in its table, so read the gap as what is worth checking on your own list, not as a mistake in the paper.

## From a SolidWorks weldment cut list or an Inventor parts list

Copy the table to Excel, then paste it as it is:

| ITEM NO. | QTY. | DESCRIPTION | LENGTH | ANGLE1 | ANGLE2 |
|---:|---:|---|---:|---:|---:|
| 1 | 4 | TUBE 40 X 40 | 850 | 45° | 45° |
| 2 | 2 | TUBE 40 X 40 | 1200 | 0° | 45° |

The quantity and the length are found by their headings and the angle columns are left out. Lengths are taken as the longest side, so mitred ends are not nested into each other. An Inventor list with "850.000 mm" under G_L works too. The layouts here were typed from the usual templates: if yours is not read, [send Bin the heading row](https://binchang2026.github.io/sheet-vs-floor/bar-cutting-calculator.html#ask-ghbars).

## What people get wrong

- **Leaving out the kerf.** The third plan row uses 5980 mm of pieces. Six cuts between them take 18 mm, and the last piece is trimmed by 2 mm. With a 5 mm blade it no longer fits.
- **Forgetting the end the clamp holds.** Shorten the stock length by that much before you plan.
- **Mixing sizes in one list.** Plan each size of tube or bar on its own.
- **Ignoring the rack.** Leftovers from the last job should be used first.

## Questions

**Can Excel do this?** A sheet can do step 1. Step 3 is a cutting stock problem: Excel needs the Solver add-in and a list of cutting patterns. The calculator above does it in the browser.

**Can I buy two or three stock lengths?** Yes, up to four. Type 6000 5500 4000 and it says how many of each to buy, and whether that is proven to be the least.

**Half the list is cut already. How many bars do I still need?** Keep the column and paste it: Already cut, Remaining, or a status such as Cut and Open. Only the rest is bought. Example, 6000 mm bars and a 3 mm cut:

| Length | Qty | Already cut |
|---|---|---|
| 2100 | 28 | 12 |
| 1450 | 36 | 0 |
| 900 | 20 | 20 |

The whole list takes 23 bars. What is left takes 15.

**My list has lengths only, no quantities.** Paste the column as it is. Each length counts as one piece.

**Can I paste the list the way I would write it in a message?** Yes. This one was asked on [Microsoft Q&A](https://learn.microsoft.com/en-us/answers/a/9619122):

```
Stock length: 6500mm
Cut sizes:    2100mm x 25
              1800mm x 14
              1200mm x 24
              2400mm x 12
```

The stock length goes into its own box. With a 3 mm saw cut it takes **22 bars**, and no plan can need fewer. Cut in the order of the list it takes 24. "Kerf: 1/8"" and several pieces on one line, such as "2100mm 7 pcs, 1450mm 9 pcs", are read too.

**My list is lumber: 2x4 83" x 7.** Paste it like that, or as 7 - 2x4 x 83". The size is taken off when every line has the same one. Two sizes cannot share a board, so each size gets its own plan: paste 2x4 and 2x6 in one list and it tells you how many of each to buy.

**My frame uses several profiles.** Paste the cut list as it comes out of SolidWorks, Inventor or Onshape, headings included. The size in the Description, Profile or Size column decides which pieces go together. Angle, tube and #4, #5 rebar can be in one list too. Use one stock length for all of them; with one size you can try several.

**Is my list uploaded?** No.

Have a real list that will not fit? **[Ask Bin](https://binchang2026.github.io/sheet-vs-floor/bar-cutting-calculator.html#ask-ghbars)**. Free, no account.

[More factory guides](README.md) · [中文：鋼筋、鋁擠型怎麼切最省料](切料計算-鋼筋鋁擠型怎麼切最省料.md)
