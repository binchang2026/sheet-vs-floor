# How to calculate reorder points without an app (Shopify, Etsy, Amazon CSV or Excel)

Stocky is gone and you want to know one thing: at how many left should I order again? Here is one product worked out by hand. The same sales give a reorder point of **72** or **123**. With 72, about 9 orders in 10 arrive after you have run out.

**[Paste your sales report in the free calculator](https://binchang2026.github.io/sheet-vs-floor/safety-stock-periodic-review-calculator.html)**: one product or all of them. It reads the CSV as it is, gives one reorder point per product, and copies back to Excel. No app, no account. The file stays in your browser.

## The sales

Units sold per day, 28 days. The supplier takes 14 days. You look at stock once a week.

| | Mon | Tue | Wed | Thu | Fri | Sat | Sun |
|---|---:|---:|---:|---:|---:|---:|---:|
| Week 1 | 3 | 5 | 2 | 6 | 4 | 8 | 7 |
| Week 2 | 4 | 3 | 5 | 5 | 6 | 9 | 6 |
| Week 3 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Week 4 | 2 | 6 | 4 | 3 | 7 | 8 | 5 |

Week 3 was not a quiet week. The item was sold out.

## The formula

Reorder point = average per day × days to cover + safety stock

Safety stock = 1.645 × daily swing × √(days to cover), for a 95% target

In Excel, with the daily units in B2:B29 and the days to cover in E1:

```
=ROUNDUP(AVERAGE(B2:B29)*E1 + NORM.S.INV(0.95)*STDEV.S(B2:B29)*SQRT(E1), 0)
```

## Two mistakes that make it too low

| | Average per day | Days to cover | Reorder at | Orders that arrive before you run out |
|---|---:|---:|---:|---:|
| Everything as exported | 3.86 | 14 | 72 | about 1 in 10 |
| Sold-out days taken out | 5.14 | 14 | 85 | about 4 in 10 |
| And the week between checks added | 5.14 | 21 | 123 | more than 99 in 100 |

**1. Days with nothing on the shelf count as days nobody wanted it.** 108 sold in 28 days is 3.86 a day. But it was only for sale on 21 of them: 5.14 a day.

**2. The usual formula assumes you watch stock all day.** If you look once a week, stock can fall below the line the day after you looked. You find out 6 days later, and the 14 days only start then. So cover 14 + 7 = 21 days.

123 is on the safe side. The lowest number that still reaches 95% here is 113. The calculator finds that one too when you paste a single product.

The last column was simulated twice, by two programs written separately. They put the middle row at 35% and 39%, so read it as "about".

## Min, max and par level

Many shops know these words from Stocky and other inventory apps.

- **Min** is the reorder point: 123 here.
- **Max**, or **par level**, is the level you fill back up to: min + what sells between two orders. Ordering about every 4 weeks: 5.14 × 28 = 144, so max is 123 + 144 = **267**.
- **How many to order** = max − what is on the shelf − what is already on the way. With 118 left and nothing coming: 267 − 118 = **149**.

If you place an order every week anyway, min and par level are the same number: fill back up to 123 each time. A low stock alert set at 10 for every product does not do this. It ignores how fast each one sells and how long the supplier takes.

## How much stock is normal for a shop?

Divide the stock you hold by one month of sales. US stores, August 2026:

| Kind of store | Months of sales in stock |
|---|---:|
| All retail except cars | 1.19 |
| Food and beverage | 0.82 |
| General merchandise | 1.39 |
| Furniture, home, electronics, appliances | 1.80 |
| Clothing and accessories | 2.02 |
| Building materials and garden | 2.53 |

Source: [US Census Bureau, Manufacturing and Trade Inventories and Sales](https://www2.census.gov/mtis/historical/mtis2608.pdf), seasonally adjusted, preliminary. These are averages of all US stores, big chains included.

Example: a clothing shop sells $40,000 a month and holds $120,000 of stock. That is 3.0 months, against 2.02 on average. The extra month or so is about $39,000 sitting on the shelf. Look first at the items that have not sold in 90 days. The reorder point keeps the good sellers in stock. It does not clear the slow ones.

For factories the numbers are different: [days of inventory, with months of stock by industry](https://binchang2026.github.io/factory-abacus/en/inventory-days.html).

## Getting the numbers out of Shopify

- Use a sales report by **day** and **product**, with **Net items sold** or **Quantity ordered**. 30 to 90 days is enough. The orders export works too, all columns as they are: lines of one order are kept together, and cancelled, voided and refunded orders are left out and counted.
- **Net sales** is money, not pieces. Do not average that column.
- A day with no sale often has no line at all. Then the average comes out too high. With many products in one report, the calculator fills those days with 0. With one product, it tells you how many days are missing.
- Zeros for 5 days or more in a row on something that normally sells are marked "may have sold out", with a second reorder point that leaves those days out.

## Etsy, Amazon, TikTok Shop, WooCommerce, Shopee

Paste the whole order file, all columns as they are.

| Shop | File | What is read |
|---|---|---|
| Etsy | Sold order items (CSV) | Sale Date, Item Name, Variations, Quantity. The file does not say which orders were refunded, so take those out yourself |
| Amazon | All Orders report (tab separated) | purchase-date, product-name, quantity. Cancelled orders are left out |
| TikTok Shop | Order export | Created Time, Product Name, Variation, Quantity. The line that explains the columns is skipped. Cancelled orders are left out and returned pieces are taken off |
| WooCommerce | Advanced Order Export plugin | Order Date, Item Name, Quantity (- Refund). Cancelled orders are left out |
| Shopee | Order export | Order Creation Date, Product Name, Variation Name, Quantity. Cancelled orders are left out and returned pieces are taken off |

On Etsy: Shop Manager → Settings → Options → Download Data → Orders. Pick the order items file, the month and the year. Leave the month empty to get the whole year ([Etsy help](https://help.etsy.com/hc/articles/360000343328)).

The column names come from files and programs people have published. The numbers they were tested with are made up. If yours is not read, tell me which column.

## Where this does not work

- **Slow sellers.** At one sale a week, the formula means little. Look at the most you ever sold in 21 days in a row instead. The calculator lists it next to each reorder point.
- **Seasons and promotions.** Last month does not know about next month's sale.
- **A supplier who says 14 and delivers in 14 to 30.** Use the slow deliveries, not the promise.
- **Stock already on the way.** Compare the reorder point with what is on the shelf plus what is on order.
- **Bundles.** Add the pieces sold inside bundles to each item first.

Still running out, or have a report it cannot read? **[Ask Bin](https://binchang2026.github.io/sheet-vs-floor/safety-stock-periodic-review-calculator.html#ask-ghreorder)**. Free, no account.

Shopify and Stocky are names of Shopify Inc. Etsy, Amazon, TikTok Shop, WooCommerce and Shopee belong to their owners. This page is not connected to any of them. The sales above are made up.

[More factory guides](README.md)
