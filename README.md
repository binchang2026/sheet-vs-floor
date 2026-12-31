# Free factory calculators: linear cut list optimizer (saw kerf), changeover order, delivery date, time study, safety stock, DXF nesting

工廠計算：切料、裁切排料（鋼筋、角鐵、鋁擠型）、換線換模順序、報交期、碼表時間研究、安全庫存、DXF 排版。免費，中英文，不用登入。

**Sheet vs Floor**: what the sheet plans, and what the floor does. Paste your list from Excel or from a chat message, get the answer in the browser.

**[Open the calculators](https://binchang2026.github.io/sheet-vs-floor/)** · **[All guides](https://binchang2026.github.io/sheet-vs-floor/guides.html)** · **[中文說明](https://binchang2026.github.io/sheet-vs-floor/zh/guides.html)**

**Worked examples to read:** [how many bars to buy](guides/how-many-bars-to-buy-linear-cut-list-saw-kerf.md) · [job order with the least changeover](guides/changeover-sequence-from-setup-time-matrix-example.md) · [how many stopwatch readings](guides/how-many-stopwatch-readings-for-a-time-study.md) · [鋼筋、鋁擠型怎麼切最省料](guides/切料計算-鋼筋鋁擠型怎麼切最省料.md) · [reorder points without an app](guides/how-to-calculate-reorder-points-without-an-app-shopify-csv-excel.md) · [how to quote a delivery date](guides/how-to-quote-a-delivery-date-when-the-shop-is-busy.md) · [2027 元旦起堆高機不能載人](guides/2027元旦起堆高機不能載人-小工廠新規定和一年日期表.md) · [過年放假通知中英文範本](guides/過年放假通知範本-中英文-2027-最後收單日怎麼訂.md) · [Taiwan holidays and working days 2027: calendar file](https://binchang2026.github.io/sheet-vs-floor/agent/taiwan-holidays-2027.ics), [JSON](https://binchang2026.github.io/sheet-vs-floor/agent/taiwan-holidays-2027.json) · [補貨點怎麼算](guides/補貨點怎麼算-蝦皮Shopify訂單檔-剩幾個要再訂.md) · [過年前交得出來嗎](guides/過年前交得出來嗎-怎麼跟客人報交期.md)

Got a real case, like a queue of orders or a cutting list? **[Ask Bin](https://binchang2026.github.io/sheet-vs-floor/guides.html#ask-gh)**: paste it, say what you want to know and how to reach you. Free, no account. Bin Chang, in Taiwan. 有真的單子算不出來？**[留話給 Bin](https://binchang2026.github.io/sheet-vs-floor/zh/guides.html#ask-gh)**。

Free factory calculators that simulate the shop floor in the browser. Type or paste your own numbers on each calculator page and the answer changes at once. No sign-up, no upload, no library. English and Traditional Chinese.

| Tool | Question it answers |
|---|---|
| [Time study calculator](https://binchang2026.github.io/sheet-vs-floor/time-study-sample-size-calculator.html) | Paste stopwatch readings: which station is slowest, how sure is that, and how many more readings? |
| [Batch size vs one-piece flow calculator](https://binchang2026.github.io/sheet-vs-floor/batch-size-vs-one-piece-flow-calculator.html) | What does batch size do to lead time? |
| [Changeover sequence calculator](https://binchang2026.github.io/sheet-vs-floor/changeover-sequence-optimization.html) | Paste setup times, a changeover log or a mould and colour list, get the order with the least changeover |
| [Job sequencing calculator](https://binchang2026.github.io/sheet-vs-floor/dispatching-rules-fifo-spt-edd.html) | Paste jobs, hours and due dates (or a textbook table: Job, Days, Due): late jobs under FIFO, SPT, EDD and the order with the fewest late jobs |
| [Reorder point and safety stock calculator](https://binchang2026.github.io/sheet-vs-floor/safety-stock-periodic-review-calculator.html) | Paste orders or daily sales (Shopify, Etsy, Amazon, Shopee or Excel), one product or all of them, say how often you check stock, get a reorder point for each |
| [Job shop lead time calculator](https://binchang2026.github.io/sheet-vs-floor/production-lead-time-calculator-shop-load.html) | When can this new order ship without making another one late? |
| [Injection molding cooling time chart and calculator](https://binchang2026.github.io/sheet-vs-floor/injection-molding-cooling-time-calculator.html) | How long should a moulded part cool? |
| [Warehouse picking route calculator](https://binchang2026.github.io/sheet-vs-floor/warehouse-picking-route-calculator.html) | How far does a picker really walk? |
| [Metric bolt torque chart and calculator](https://binchang2026.github.io/sheet-vs-floor/bolt-torque-calculator-clamp-force.html) | What clamp force does this torque really give? Dry or oiled, M5 to M30. Can stainless A2-70 be torqued like class 8.8? |
| [Material consumption per pair calculator](https://binchang2026.github.io/sheet-vs-floor/shoe-material-consumption-per-pair-calculator.html) | How much material does one pair really use? |
| [Free online nesting, DXF or SVG in and out](https://binchang2026.github.io/sheet-vs-floor/nest.html) | How much leather, fabric or sheet metal does one set need when the real shapes are nested? |
| [Linear cut list calculator](https://binchang2026.github.io/sheet-vs-floor/bar-cutting-calculator.html) | How many bars do you really need to buy? Feet, inches and fractions or mm, one or several stock lengths, leftovers first |

Paste straight from Excel: headings, totals, repeated lines, full-width digits and “1,200” are read correctly. Copy the whole sheet if you like: a title above, a “To” row over a changeover matrix, a number column and notes below are skipped, and changeover times in hours become minutes. Safety stock takes daily, weekly or monthly usage: paste the column, or type 700/wk and 50/wk. Lines such as “Stock length: 6500mm” and “Kerf: 1/8"” above a cut list fill their own boxes. The cut list takes a SolidWorks weldment cut list or an Inventor parts list, 3500 x 10 or 10 x 3500, and messages like “7 @ 2100, 9 @ 1450”; the delivery date page takes “A101 12h due Jan 8”. LINE 上的單直接貼：「2100*7、1450*9」「長2100 要7支」「A101 12小時 1/8交」「白換黑 15分」都讀得懂。 Job lists, stopwatch tables and demand history can keep the column order of your ERP export: the headings are used. Finish date, Requested date, 預計完工 or 需求日 count as the due date when no column says due (SAP, JD Edwards, Odoo style exports), and 04:30 under Expected Duration is four and a half hours. 有抬頭的表，欄位順序不拘。 A line that can mean two things is named, never guessed.

## 中文

新：[SIIR 2027 補助試算：填資本額，看政府最多出多少（1/27 截止）](https://binchang2026.github.io/sheet-vs-floor/zh/siir-2027-subsidy-calculator.html) · [CNC 加工報價怎麼算](guides/CNC加工報價怎麼算-一小時多少-10件和100件差多少.md) · [最低工資調到 30,900，一件貨成本多多少](guides/最低工資調到30900-一件貨成本多多少-報價要不要改.md) · [工廠 AI 診斷補助自付 1 萬，還有買機台抵稅元旦起申請](guides/工廠AI診斷補助-自付1萬-輔導員來之前先備好哪些數字.md)

[切料、排料計算：一支 6 米怎麼切最省，算進鋸片厚度](https://binchang2026.github.io/sheet-vs-floor/zh/bar-cutting-calculator.html) · [批量大小和一件流計算：交期差幾分鐘](https://binchang2026.github.io/sheet-vs-floor/zh/batch-size-vs-one-piece-flow-calculator.html) · [螺絲扭力表和計算：M3 到 M20 鎖幾 N·m、幾公斤，實際夾多緊](https://binchang2026.github.io/sheet-vs-floor/zh/bolt-torque-calculator-clamp-force.html) · [換線順序計算：貼上換模、換色時間，排出最短的順序](https://binchang2026.github.io/sheet-vs-floor/zh/changeover-sequence-optimization.html) · [派工計算：貼今天的單，哪種排法遲最少](https://binchang2026.github.io/sheet-vs-floor/zh/dispatching-rules-fifo-spt-edd.html) · [射出冷卻時間表和計算：ABS、PP、PC、POM 要幾秒、模溫幾度](https://binchang2026.github.io/sheet-vs-floor/zh/injection-molding-cooling-time-calculator.html) · [製造業 MCP 伺服器：給 AI 用的 12 個工廠計算工具](https://binchang2026.github.io/sheet-vs-floor/zh/manufacturing-mcp-server.html) · [交期計算：貼上排隊的單，算新單最快哪天能交](https://binchang2026.github.io/sheet-vs-floor/zh/production-lead-time-calculator-shop-load.html) · [安全庫存、補貨點計算：蝦皮、Shopify 訂單檔貼上就算](https://binchang2026.github.io/sheet-vs-floor/zh/safety-stock-periodic-review-calculator.html) · [每雙、每件用料計算：DXF 線上自動排版，看用布量和損耗](https://binchang2026.github.io/sheet-vs-floor/zh/shoe-material-consumption-per-pair-calculator.html) · [時間研究計算：碼表要量幾次、哪一站最慢](https://binchang2026.github.io/sheet-vs-floor/zh/time-study-sample-size-calculator.html) · [倉庫撿貨路線計算：蛇形走法跟最短路線差多少](https://binchang2026.github.io/sheet-vs-floor/zh/warehouse-picking-route-calculator.html)

## For AI agents

The same calculators as one file an agent can call: [agent/](agent/README.md). Twelve tools (takt, line balance, changeover order, batch lead time, safety stock, promise date, shift roster, mould cooling, picking route, bar cutting, time study, OEE). Node 18 or newer, no packages, no network. MCP Registry name: `io.github.binchang2026/factory-calc`.

## How it is checked

- Picking routes: 1,500 random cases match brute force.
- Changeover order: 60 random cases match brute force.
- Mould cooling: matches Covestro's worked examples (18 s and 24 s) and a step-by-step heat calculation.
- Safety stock: “add the counting gap to the lead time” was simulated on 972 settings. It came within 1 point of the target, or above it, in 960. The other 12 all had a daily swing as large as the average; the worst fell 3.5 points short.
- Safety stock, textbook example: bird feeders, 18 a week, swing 5, lead time 2 weeks, reviewed every 4 weeks, 90% ([course slides](https://zamnolence.github.io/scmo_book/2025/08_Stochastic_InventoryModel.pdf), example 6). Same answer: order up to 124, safety stock 16.
- Time study, textbook tables: the gear case example (7 elements, 10 cycles) in [these course notes](https://staff.emu.edu.tr:443/adhammackieh/Documents/courses/ieng301-mane301/Lecture-Notes/Lecture%20Notes-set-6.pdf) gives the same seven averages. The continuous timing example is read as a running watch.
- Job sequencing: on 600 random lists every order was tried by a second program. 0 differences.
- Slowest station: on 2,400 made-up 12-station lines with known answers, “95% sure” was said 550 times and was right (slowest, or within 5% of it) 542 times. The t values match SciPy.
- Pasted lists: 20,000 random order lists in mixed formats, 0 read wrong.
- Cut list, one stock length: on 400 random lists of 2 to 12 lengths every plan used the lowest number of bars possible. A separate program worked out that number again. 0 differences.
- Textbook cutting stock problem: the 13-width example on [Wikipedia](https://en.wikipedia.org/wiki/Cutting_stock_problem) (5600 mm rolls, 219 pieces, best possible 73). Pasted as it stands, the page gives 73 and says it is proven.
- Job sequencing, textbook table: the five-job example in the [University of Kentucky notes](https://www.uky.edu/~dsianita/300/schedule.html) gives the same total lateness for first come first served (69), SPT (78) and EDD (42). The four-job example in [these machine scheduling notes](https://www.dcc.fc.up.pt/~jpp/mad/machine_scheduling.pdf) also matches: 16 days late in all as listed, 12 at best. Tables with the jobs across the top can be pasted as they are.
- Job sequencing, a third textbook table: the six pipe batches in Figure 7-1 of the [University of Houston scheduling chapter](https://www.bauer.uh.edu/egardner/3301H%20Operations%20Management/OM%20Text/7SCHEDULING-1.pdf). Late jobs, printed and here: first come first served 3, shortest first 2, earliest due date 3, fewest late jobs 1.
- Published rebar list, 1,184 bars in ten lengths ([paper](https://ph02.tci-thaijo.org/index.php/eit-researchjournal/article/download/260829/173450/1013612)): 720 bars of 12 m, the same as the paper. With 12 m and 10 m bars the page buys 8,082 m; the paper bought 8,254 m and the lowest possible is 8,080 m.
- Mixed stock lengths: on 240 random lists of 2 to 12 lengths, 223 plans were proven to buy the least length. A separate program worked out the lowest total again: 0 differences. In 1 of the other 17 it found a shorter plan, by 0.1%.
- A cut list asked about on [Microsoft Q&A](https://learn.microsoft.com/en-us/answers/a/9619122) (6500 mm stock: 2100 x 25, 1800 x 14, 1200 x 24, 2400 x 12) can be pasted as it was written. With a 3 mm saw cut: 22 bars, against 24 when cut in the listed order.
- A 16 mm rebar list asked about on [Microsoft Tech Community](https://techcommunity.microsoft.com/t5/excel/steel-rebars-cutting-list-optimization-using-excel-formulas-for/m-p/1219516): 835 bars in eight lengths from 12 m stock, lengths in one row and quantities in the next. Pasted as it stands: 508 stock bars, against 533 in the listed order. A separate solver proves that 507 is not possible (cut on a shear, no kerf).
- Three more cut lists people asked about in forums can be pasted: [MrExcel](https://mrexcel.com/board/threads/how-to-optimise-material-use-with-vba-and-multiple-solvers.1259475) (6000 mm bars, 4 mm saw cut, 18 pieces: 8 bars), [ExcelForum](https://www.excelforum.com/excel-general/1150418-optimizing-a-cutting-list-for-least-waste.html) (5800 mm bars, “10 x 3500” style, 25 pieces: 17 bars with a 3 mm cut) and [Eng-Tips](https://www.eng-tips.com/threads/optimized-cutting-of-steel-angles-using-excel.337941/latest) (two angle sizes in one list: the page says so, because they cannot share a bar).
- Changeover times as posted on the [SAS community](https://communities.sas.com/t5/Mathematical-Optimization/Job-Shop-Scheduling-Problem/m-p/783228): three orders, a list headed Origin, Destination, Change Time with cells like “10 minutes”. Pasted as it stands, the lowest total is 30 minutes of changeover. The SAS solver printed 90 for the same case: 60 minutes of production plus 30.
- Delivery date and job order: a planning sheet like the one asked about on [ExcelForum](https://www.excelforum.com/excel-formulas-and-functions/1339705-help-production-scheduling-network-days-estimated-job-finish-time-formula.html), with order quantity and pieces per minute instead of hours, is turned into hours: 72,000 pieces at 1,200 a minute is one hour. That sheet has two speeds side by side, rated and real, so the page asks which one counts.
- Mould cooling is where the simple formula is weakest. For an ABS test bar 3.3 mm thick, [RJG's trial](https://rjginc.com/wp-content/uploads/2018/09/Breaking_Down_Cooling_Time_in_Injection_Molding.pdf) reports 18 s from simulation; this page gives 25 s. For a 3 mm ABS box in another study it gives 19 s where full simulation needed about 33 s. Use it to compare designs, then run a trial.
- Bolt torque: stress areas and proof loads match ISO 898-1 tables.
- Material per pair: saved layouts were re-measured with a separate geometry library. No overlaps.

The models are simple on purpose. Each guide page lists its limits. Check with your own data before you change a line.

The site counts visits per day, the kind of place they came from (search, GitHub, an AI assistant, another site), and whether a calculator or the message window was used. It does not record who you are, and your files and numbers stay in your browser.

Found a wrong number? Open an issue with the inputs you used. Issues are public, so leave out customer names.
