/* 過年放假通知：最後收單日＝最後出貨日往回數（做一張單＋前面排隊）個工作天，收單隔天算第 1 天 */
(function (g) {
  var D = 864e5, HOL = ['2027-01-01', '2027-02-28', '2027-03-01', '2027-04-05', '2027-04-06', '2027-04-30', '2027-05-01', '2027-06-09', '2027-09-15', '2027-09-28', '2027-10-11', '2027-10-25', '2027-12-24', '2027-12-25', '2027-12-31'], W = '日一二三四五六', EW = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], EM = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  var P = function (s) { return /^\d{4}-\d\d-\d\d$/.test(s) ? Date.parse(s) : NaN; }, iso = function (t) { return new Date(t).toISOString().slice(0, 10); };
  g.zhDay = function (t) { var d = new Date(t); return (d.getUTCMonth() + 1) + '/' + d.getUTCDate() + '（' + W[d.getUTCDay()] + '）'; };
  g.enDay = function (t, w) { var d = new Date(t); return (w ? EW[d.getUTCDay()] + ' ' : '') + d.getUTCDate() + ' ' + EM[d.getUTCMonth()]; };
  // o.today 今天（給了才看）：最晚收單日過了就 late，now＝今天收的單最快哪天出；st：full 年前排滿、closed 放假中、back 開工了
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
    var by = step(ship, n + q, -1), late = o.today > by, st = !late ? '' : o.today <= ship ? 'full' : o.today < back ? 'closed' : 'back';
    return { late: late, st: st, now: late ? step(o.today, n + q, 1) : 0, from: a, to: b, last: last, ship: ship, back: back, order: by, after: step(back, n - 1, 1), make: n, queue: q };
  };
  // 「4 weeks、4-6 weeks、30 calendar days、兩週、10-15天」換成工作天；換算過的寫在 say，讀不懂回 NaN
  g.workDays = function (s, week, zh) {
    var t = String(s).normalize('NFKC').toLowerCase().replace(/,/g, '').trim(), C = { '半': .5, '一': 1, '二': 2, '兩': 2, '两': 2, '三': 3, '四': 4, '五': 5, '六': 6, '七': 7, '八': 8, '九': 9, '十': 10, one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10 };
    if (t === '') return { n: NaN };
    // 「30 days after deposit、4 weeks ARO、min 4 weeks、4+ weeks、<4 weeks」：拿掉外面那層，再提醒一句
    var from = '', more = 0;
    t = t.replace(/\s+(aro|(?:after|from|upon|once|following)\s+[a-z][a-z \/'-]{1,40})$/, function (w, x) { from = x === 'aro' ? 'the order' : x.replace(/^\S+\s+(?:receipt of |receiving |the |your )*/, 'the '); return ''; })
      .replace(/^(?:min\.?|minimum|at least|至少|最少)\s*(?=\S)/, function () { more = 1; return ''; }).replace(/^(\d+(?:\.\d+)?)\s*\+/, function (w, x) { more = 1; return x; }).replace(/^[<≤]\s*/, '').replace(/^an? (?=month|week)/, '1 ');
    t = t.replace(/^(?:about|around|approx\.?|approximately|up to|within|max\.?|大約|大概|約|最多|~|≈)\s*/, '').replace(/\s*(?:左右|以內|內)$/, '').replace(/^(one|two|three|four|five|six|seven|eight|nine|ten)(?=[\s-])/, function (w) { return C[w]; }).replace(/^[一二兩两三四五六七八九十](?=個|个|週|周|星期|禮拜|天|日|工作|月)/, function (w) { return C[w]; });
    var m = /^(\d+(?:\.\d+)?)(?:\s*(?:-|–|—|~|to|到|至)\s*(\d+(?:\.\d+)?))?[\s-]*(.*)$/.exec(t); if (!m) return { n: NaN };
    var a = +m[1], b = m[2] ? +m[2] : a, u = m[3], n = b, x = b; if (b < a) return { n: NaN };
    if (/^(?:個|个)?\s*(?:週|周|星期|禮拜)$|^(?:weeks?|wks?|w)\.?$/.test(u)) n = Math.ceil(b * week);
    else if (/^(?:months?|mths?|mos?)\.?$|^(?:個|个)月$/.test(u)) n = Math.ceil(b * week * 52 / 12 - 1e-9);
    else if (/^calendar\s*days?$|^(?:個|个)?日曆天$/.test(u)) n = Math.ceil(b * week / 7);
    else if (!/^$|^(?:working|work|business)?[\s-]*(?:days?|d)\.?$|^wd$|^(?:個|个)?(?:工作)?[天日]$/.test(u)) return { n: NaN };
    var tail = zh ? (more ? '寫的是最少，可能更久。' : '') : (more ? ' It may take longer.' : '') + (from ? ' Put the day of ' + from + ' as the order date.' : '') + (/^(?:days?|d)\.?$/.test(u) && n > 5 ? ' Counted as working days; if not, type ' + n + ' calendar days.' : '');
    return { n: n, say: (n !== x ? (zh ? '「' + String(s).trim().slice(0, 12) + '」算成 ' + n + ' 個工作天。' : String(s).trim().slice(0, 18) + ' counted as ' + n + ' working days.') : b !== a ? (zh ? '用比較久的 ' + n + ' 天算。' : 'Used the longer one, ' + n + ' days.') : '') + (n === x && b === a ? tail.trim() : tail) };
  };
  // o.today：驗貨日不能是過去；left＝今天以後到 2/3 還有幾個工作天、got＝下單後到 2/3 一共幾個；mode before 做得完｜part 年前只能先出一部分｜after 年後
  // 國外買家：下單日、工廠要幾個工作天、出問題修幾天。最晚驗貨日＝2/3 出貨往回（修幾天＋再看一天＋出貨前一天）
  g.buyer = function (o) {
    var a = Date.UTC(2027, 1, 4), b = Date.UTC(2027, 1, 10), d = P(o.order), n = +o.need, f = +o.fix;
    if (!(d >= Date.UTC(2026, 11, 1) && d <= Date.UTC(2027, 7, 1))) return { err: 'Pick an order date between December 2026 and July 2027.' };
    if (!(n >= 1 && n <= 90 && n % 1 === 0 && f >= 0 && f <= 20 && f % 1 === 0)) return { err: 'Use whole working days: 1 to 90 to make it, 0 to 20 to fix it.' };
    var work = function (t) { var w = new Date(t).getUTCDay(); return !(t >= a && t <= b) && w !== 0 && w !== 6 && HOL.indexOf(iso(t)) < 0; }, step = function (t, k, s) { while (k > 0) { t += s * D; if (work(t)) k--; } return t; };
    var ship = Date.UTC(2027, 1, 3), done = step(d, n, 1);
    var now = Math.max(d, o.today || 0), ins = step(ship, f + 2, -1), last = step(ship, 1, -1), left = 0, got = 0, k;
    for (k = d + D; k <= ship; k += D) if (work(k)) { got++; if (k > now) left++; }
    var mode = now > ship ? 'after' : done <= ship ? 'before' : 'part', nofix = ins < now;
    return { mode: mode, left: left, got: got, nofix: nofix, see: mode === 'after' ? 0 : !nofix ? ins : last >= now ? last : 0, order: d, done: done, by: step(ship, n, -1), inspect: ins, before: done <= ship, after: d > ship, short: done <= ship && done > step(ship, f + 2, -1) };
  };
  g.holidayText = function (r, co, cu) {
    var Y = new Date(r.from).getUTCFullYear(), me = co || '【公司名】', E = g.enDay, Z = g.zhDay, cn = r.back < Date.UTC(2027, 1, 14) && Y === 2027;
    if (r.st === 'closed' || r.st === 'back') {
      var k = r.st === 'back', po = '\n\nYour open orders: [PO number] will ship on [date].', bye = '\n\nBest regards,\n' + me;
      return {
        en: k ? 'Subject: We are back from Lunar New Year: shipping dates\n\nDear ' + (cu || 'customer') + ',\n\nOur factory in Taiwan reopened on ' + E(r.back, 1) + ' ' + Y + ' after the Lunar New Year holiday.\n\n- New orders confirmed today can ship from ' + E(r.now, 1) + '. We will confirm the date for each order.' + po + '\n\nIf you need parts in the next two months, please tell us the quantity now, so we can keep machine time for you.' + bye
          : 'Subject: Closed for Lunar New Year, back on ' + E(r.back) + '\n\nDear ' + (cu || 'customer') + ',\n\nOur factory in Taiwan is closed for Lunar New Year until ' + E(r.to, 1) + ' ' + Y + '. We are back on ' + E(r.back, 1) + ', and shipping starts again from that day.\n\n- New orders confirmed today can ship from ' + E(r.now, 1) + '. We will confirm the date for each order.' + po + bye,
        zh: (cu || '【客戶】') + '您好，' + (k ? '新年快樂！我們 ' + Z(r.back) + '已經開工。' : '新年快樂！我們休息到 ' + Z(r.to) + '，' + Z(r.back) + '開工，開工後照順序出貨。') + '\n\n今天新下的單，最快 ' + Z(r.now) + '出貨。\n\n目前您的【單號】會在【日期】出貨。接下來要用的，也可以先告訴我數量，我先排。\n\n' + me,
        no: '# 要延期（英文）\nOrder [PO number] was delayed by the Lunar New Year holiday. The new shipping date is [date]. We can ship [300 of 500] pieces first on [date] if that helps. Please tell us which you prefer by [date].\n\n# 要延期（中文）\n【單號】碰到過年，要延到【日期】出貨。可以先出【300】個，其他【日期】補。這樣可以嗎？麻煩【日期】前回我。' + (k ? '' : '\n\n# 放假自動回覆（英文）\nThank you for your email. ' + (co ? co + ' is' : 'Our factory is') + ' closed for Lunar New Year until ' + E(r.to) + ' ' + Y + '. We will reply from ' + E(r.back) + '. For urgent matters, please contact [name, phone].\n\n# 放假自動回覆（中文）\n您好，我們過年休息，' + Z(r.back) + '開工後回覆您。急事請找【姓名、電話】。')
      };
    }
    return {
      en: 'Subject: Lunar New Year ' + Y + ': ' + (r.late ? 'holiday dates and shipping after the holiday' : 'last order date and shipping date') + '\n\nDear ' + (cu || 'customer') + ',\n\nOur factory in Taiwan will be closed for Lunar New Year from ' + E(r.from, 1) + ' to ' + E(r.to, 1) + ' ' + Y + '. We are back on ' + E(r.back, 1) + '.\n\n' + (r.late ? '- Our last shipping date before the holiday is ' + E(r.ship, 1) + '. Production before the holiday is now full.\n- New orders confirmed today can ship from ' + E(r.now, 1) + '. We will confirm the date for each order.\n' : '- To ship before the holiday, please confirm your order by ' + E(r.order, 1) + '.\n- Our last shipping date before the holiday is ' + E(r.ship, 1) + '.\n- Orders confirmed after ' + E(r.order) + ' will ship after the holiday. We will confirm the date for each order.\n') + (cn ? '\nPlease note that Taiwan\'s holiday is shorter than China\'s this year. We reopen on ' + E(r.back) + '; the official holiday in China runs to 13 February.\n' : '') + '\nYour open orders: [PO number] will ship on [date].\n\nIf you need parts in February or March, please tell us the quantity now, so we can keep machine time for you.\n\nBest regards,\n' + me,
      zh: (cu || '【客戶】') + '您好，我們過年 ' + Z(r.from) + '到 ' + Z(r.to) + '休息，' + Z(r.back) + '開工。\n\n' + (r.late ? '年前的單已經排滿，年前最後出貨日是 ' + Z(r.ship) + '。今天新下的單，最快 ' + Z(r.now) + '出貨。' : '年前要交的單，請在 ' + Z(r.order) + '以前給我們。年前最後出貨日是 ' + Z(r.ship) + '。') + '\n\n目前您的【單號】會在【日期】出貨。年後要用的，也可以先告訴我數量，我先排。\n\n' + me,
      no: '# 年前做不完（英文）\nOrder [PO number] cannot be finished before our holiday. The new shipping date is [date]. We can ship [300 of 500] pieces by ' + E(r.ship) + ' if that helps. Please tell us which you prefer by [date].\n\n# 年前做不完（中文）\n【單號】年前做不完，新的出貨日是【日期】。' + Z(r.ship) + '以前可以先出【300】個，其他年後補。這樣可以嗎？麻煩【日期】前回我。\n\n# 放假自動回覆（英文）\n' + 'Thank you for your email. ' + (co ? co + ' is' : 'Our factory is') + ' closed for Lunar New Year from ' + E(r.from) + ' to ' + E(r.to) + ' ' + Y + '. We will reply from ' + E(r.back) + '. For urgent matters, please contact [name, phone].\n\n# 放假自動回覆（中文）\n您好，我們過年休息，' + Z(r.back) + '開工後回覆您。急事請找【姓名、電話】。'
    };
  };
  // 店家公休公告：k 怎麼休（full 全部休息、part 有幾天縮短、book 只接預約、deli 外送照常、net 網店照常下單、staff 公司內部給員工）；today 過了最後一天就只給開工那幾句
  var LN = { '2027-02-04': '小年夜', '2027-02-05': '除夕' }; '一二三四五六七八九十'.split('').forEach(function (c, i) { LN[iso(Date.UTC(2027, 1, 6 + i))] = '初' + c; });
  g.lunarDay = function (t) { return g.zhDay(t) + (LN[iso(t)] || ''); };
  g.shopText = function (o) {
    var a = P(o.from), b = P(o.to), L = g.lunarDay, me = o.name || '【店名】', n = (b - a) / D + 1;
    if (!(a <= b) || n > 31) return { err: '公休的頭尾日期，請再看一次。' };
    var staff = o.k === 'staff'; if (staff && !o.name) me = '【公司名】';
    var back = b + D, span = n === 1 ? L(a) : L(a) + ' 到 ' + L(b), last = a - D; while (new Date(last).getUTCDay() % 6 === 0 || HOL.indexOf(iso(last)) >= 0 || (last >= Date.UTC(2027, 1, 4) && last <= Date.UTC(2027, 1, 10))) last -= D;
    var open = '# 開工第一天，貼公告\n' + me + '開工了，新年快樂！\n' + (o.k === 'net' ? '過年期間的訂單，今天起照順序寄出。' : '今天起照平常時間營業。') + '\n\n# 開工第一天，回訊息\n新年快樂！我們開工了，訊息照順序回，【今天下班前】會回到您。';
    if (staff) {
      var eve = '# 上班前一天，群組提醒\n各位同仁，' + L(back) + '開始上班，照平常時間。新年快樂，明天見！';
      return { back: back, text: o.today > b ? '# 上班第一天，群組\n各位同仁，新年快樂！今天起照平常時間上班。先看機台、水電有沒有正常，有問題馬上跟主管說。' : ('# 公司內部公告\n主旨：' + new Date(a).getUTCFullYear() + ' 年春節放假\n各位同仁：\n\n一、放假：' + span + '\n二、上班：' + L(back) + '，照平常時間\n三、放假前一天下班前：機台、電燈、冷氣關好，門窗鎖好，冰箱的食物帶走。\n四、放假中要上班的：【姓名、日期】。主管先問過本人，薪水照勞動基準法算。\n五、急事找：【姓名、電話】\n\n祝大家新年快樂！\n' + me + '\n\n# LINE 群組，短的\n各位同仁，過年 ' + span + ' 放假，' + L(back) + '上班。下班前請關機台、電燈、冷氣，鎖好門窗。急事找【姓名、電話】。\n\n' + eve) };
    }
    if (o.today > b) return { back: back, text: open + '\n\n# 要改時間的客人\n【客人】您好，您的【預約或訂單】碰到過年，改到【日期】可以嗎？麻煩【日期】前回我。' };
    var head, auto = '您好，我們 ' + span + ' 休息，' + L(back) + '開工後照順序回您。急事請打【電話】。';
    if (o.k === 'part') {
      if (n > 12) return { err: '一天寫一行，最多 12 天。日期請縮短一點。' };
      var d = []; for (var t = a; t <= b; t += D) d.push(L(t) + '：' + (LN[iso(t)] === '除夕' || LN[iso(t)] === '初一' ? '【休息】' : '【11:00 到 15:00】'));
      head = me + '春節營業時間\n\n' + d.join('\n') + '\n' + L(back) + '起，照平常時間。';
      auto = '您好，我們 ' + span + ' 營業時間和平常不一樣，' + L(back) + '恢復正常。每天幾點開，請看公告【連結】。';
    } else if (o.k === 'book') {
      head = me + '春節只接預約\n\n' + span + '，沒有預約請不要直接過來。\n預約請傳：姓名、電話、哪天幾點、要做什麼。\n收到我們回「約好了」才算數。\n\n' + L(back) + '恢復平常營業。';
      auto = '您好，' + span + ' 只接預約。請傳：姓名、電話、哪天幾點、要做什麼。我們回「約好了」才算數。';
    } else if (o.k === 'deli') {
      head = me + '春節外送照常，店裡休息\n\n店裡休息、不能自取：' + span + '\n外送：【平台名稱】照常，能不能點以平台上看到的為準。\n店裡開門：' + L(back);
      auto = '您好，' + span + ' 店裡休息，外送請從【平台名稱】點。' + L(back) + '店裡開門，訊息那天起照順序回。';
    } else if (o.k === 'net') {
      head = me + '春節出貨公告\n\n年前寄出：【' + g.zhDay(last) + '中午 12:00】以前付款的訂單\n休息不出貨：' + span + '\n過年期間照常可以下單，' + L(back) + '起照順序寄出。\n過年前後宅配比較慢，急用的請提早下單。';
      auto = '您好，' + span + ' 休息不出貨，網站照常可以下單，' + L(back) + '起照順序寄出、回訊息。';
    } else head = me + '春節公休\n\n休息：' + span + '\n開工：' + L(back) + '，照平常時間營業\n\n放假中的訊息，開工後照順序回。\n祝大家新年快樂！';
    return { back: back, text: '# 貼門口、臉書、LINE\n' + head + '\n\n# 放假自動回覆\n' + auto + '\n\n# 已經預約或下單的客人\n【客人】您好，您的【預約或訂單】碰到過年，改到【日期】可以嗎？麻煩【日期】前回我。\n\n' + open };
  };
})(typeof window === 'undefined' ? globalThis : window);
