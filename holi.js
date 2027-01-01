/* 過年放假通知：最後收單日＝最後出貨日往回數（做一張單＋前面排隊）個工作天，收單隔天算第 1 天 */
(function (g) {
  var D = 864e5, HOL = ['2027-01-01', '2027-02-28', '2027-03-01'], W = '日一二三四五六', EW = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], EM = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  var P = function (s) { return /^\d{4}-\d\d-\d\d$/.test(s) ? Date.parse(s) : NaN; }, iso = function (t) { return new Date(t).toISOString().slice(0, 10); };
  g.zhDay = function (t) { var d = new Date(t); return (d.getUTCMonth() + 1) + '/' + d.getUTCDate() + '（' + W[d.getUTCDay()] + '）'; };
  g.enDay = function (t, w) { var d = new Date(t); return (w ? EW[d.getUTCDay()] + ' ' : '') + d.getUTCDate() + ' ' + EM[d.getUTCMonth()]; };
  // o: from, to 放假頭尾；ship 最後出貨日（空白＝年前最後一個工作天）；make 做幾天；queue 前面還要幾天；sat 星期六上班
  g.holiday = function (o) {
    var a = P(o.from), b = P(o.to), n = +o.make, q = +(o.queue || 0);
    if (!(a <= b) || b - a > 40 * D) return { err: '放假的頭尾日期，請再看一次。' };
    if (!(n >= 1 && n <= 90 && n % 1 === 0 && q >= 0 && q <= 120 && q % 1 === 0)) return { err: '幾個工作天，請填整數（做一張單 1 到 90 天，排隊 0 到 120 天）。' };
    var work = function (t) { var w = new Date(t).getUTCDay(); return !(t >= a && t <= b) && w !== 0 && (w !== 6 || !!o.sat) && HOL.indexOf(iso(t)) < 0; };
    var last = a - D; while (!work(last)) last -= D;
    var ship = o.ship ? P(o.ship) : last, back = b + D; while (!work(back)) back += D;
    if (!(ship < a) || !work(ship)) return { err: '最後出貨日要是放假前的工作天，最晚 ' + g.zhDay(last) + '。' };
    var step = function (t, k, s) { while (k > 0) { t += s * D; if (work(t)) k--; } return t; };
    return { from: a, to: b, last: last, ship: ship, back: back, order: step(ship, n + q, -1), after: step(back, n - 1, 1), make: n, queue: q };
  };
  // 國外買家：下單日、工廠要幾個工作天、出問題修幾天。最晚驗貨日＝2/3 出貨往回（修幾天＋再看一天＋出貨前一天）
  g.buyer = function (o) {
    var a = Date.UTC(2027, 1, 4), b = Date.UTC(2027, 1, 10), d = P(o.order), n = +o.need, f = +o.fix, T = ['2027-04-05', '2027-04-06', '2027-04-30', '2027-06-09', '2027-09-15', '2027-09-28', '2027-10-11', '2027-10-25', '2027-12-24', '2027-12-31'];
    if (!(d >= Date.UTC(2026, 11, 1) && d <= Date.UTC(2027, 7, 1))) return { err: 'Pick an order date between December 2026 and July 2027.' };
    if (!(n >= 1 && n <= 90 && n % 1 === 0 && f >= 0 && f <= 20 && f % 1 === 0)) return { err: 'Use whole working days: 1 to 90 to make it, 0 to 20 to fix it.' };
    var work = function (t) { var w = new Date(t).getUTCDay(); return !(t >= a && t <= b) && w !== 0 && w !== 6 && HOL.indexOf(iso(t)) < 0 && T.indexOf(iso(t)) < 0; }, step = function (t, k, s) { while (k > 0) { t += s * D; if (work(t)) k--; } return t; };
    var ship = Date.UTC(2027, 1, 3), done = step(d, n, 1);
    return { order: d, done: done, by: step(ship, n, -1), inspect: step(ship, f + 2, -1), before: done <= ship, after: d > ship, short: done <= ship && done > step(ship, f + 2, -1) };
  };
  g.holidayText = function (r, co, cu) {
    var Y = new Date(r.from).getUTCFullYear(), me = co || '【公司名】', E = g.enDay, Z = g.zhDay, cn = r.back < Date.UTC(2027, 1, 14) && Y === 2027;
    return {
      en: 'Subject: Lunar New Year ' + Y + ': last order date and shipping date\n\nDear ' + (cu || 'customer') + ',\n\nOur factory in Taiwan will be closed for Lunar New Year from ' + E(r.from, 1) + ' to ' + E(r.to, 1) + ' ' + Y + '. We are back on ' + E(r.back, 1) + '.\n\n- To ship before the holiday, please confirm your order by ' + E(r.order, 1) + '.\n- Our last shipping date before the holiday is ' + E(r.ship, 1) + '.\n- Orders confirmed after ' + E(r.order) + ' will ship after the holiday. We will confirm the date for each order.\n' + (cn ? '\nPlease note that Taiwan\'s holiday is shorter than China\'s this year. We reopen on ' + E(r.back) + '; the official holiday in China runs to 13 February.\n' : '') + '\nYour open orders: [PO number] will ship on [date].\n\nIf you need parts in February or March, please tell us the quantity now, so we can keep machine time for you.\n\nBest regards,\n' + me,
      zh: (cu || '【客戶】') + '您好，我們過年 ' + Z(r.from) + '到 ' + Z(r.to) + '休息，' + Z(r.back) + '開工。\n\n年前要交的單，請在 ' + Z(r.order) + '以前給我們。年前最後出貨日是 ' + Z(r.ship) + '。\n\n目前您的【單號】會在【日期】出貨。年後要用的，也可以先告訴我數量，我先排。\n\n' + me,
      no: '# 年前做不完（英文）\nOrder [PO number] cannot be finished before our holiday. The new shipping date is [date]. We can ship [300 of 500] pieces by ' + E(r.ship) + ' if that helps. Please tell us which you prefer by [date].\n\n# 年前做不完（中文）\n【單號】年前做不完，新的出貨日是【日期】。' + Z(r.ship) + '以前可以先出【300】個，其他年後補。這樣可以嗎？麻煩【日期】前回我。\n\n# 放假自動回覆（英文）\n' + 'Thank you for your email. ' + (co ? co + ' is' : 'Our factory is') + ' closed for Lunar New Year from ' + E(r.from) + ' to ' + E(r.to) + ' ' + Y + '. We will reply from ' + E(r.back) + '. For urgent matters, please contact [name, phone].\n\n# 放假自動回覆（中文）\n您好，我們過年休息，' + Z(r.back) + '開工後回覆您。急事請找【姓名、電話】。'
    };
  };
})(typeof window === 'undefined' ? globalThis : window);
