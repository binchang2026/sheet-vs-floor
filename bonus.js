/* Year-end bonus: points = pay x months/12 x score; each share = pool x points / all points, rounded to whole dollars, sum kept exact.
   Company supplementary NHI premium = (pay total of the month - insured total) x 2.11%; when normal pay = insured amount that is pool x 2.11% */
(function (g) {
  var SKIP = /合計|總計|小計|平均|總和|total|sum|average/i;
  // 年資寫「5年」「3年2個月」：那一年做滿 12 個月；「8個月」照寫的。有「年資」那一欄、每一格都寫幾年或幾個月才當成做幾個月，只寫 5 的不猜
  function tenure(t) {
    var L = t.split('\n'), Y = /(^|[\t ,、])(\d{1,2})\s*年(?:\s*\d{1,2}\s*個月)?(?=$|[\t ,、\r])/, h = L.findIndex(function (l) { return /(^|\t)年資(?=\t|\r|$)/.test(l); });
    if (h >= 0) { var j = L[h].split('\t').map(function (x) { return x.trim(); }).indexOf('年資'), D = L.slice(h + 1).filter(function (l) { return /\d/.test(l) && !SKIP.test(l); });
      if (!D.length || !D.every(function (l) { return /^\d{1,2}\s*(?:年(?:\s*\d{1,2}\s*個月)?|個月)$/.test((l.split('\t')[j] || '').trim()); })) return t;
      L[h] = L[h].replace('年資', '在職月數'); }
    return L.map(function (l) { return l.replace(Y, function (_, a, n) { return +n > 0 ? a + '12' : _; }); }).join('\n');
  }
  // 時薪的人：時薪 × 一個月幾小時，換成一個月的薪水再分。「200×80」「時薪200 80小時」，或表裡有「時薪」「每月時數」兩欄；只有時薪、沒有小時的不猜
  var hr = 0;
  function hourly(t) {
    hr = 0; var L = t.split('\n'), H = /^(?:平均)?(?:每個?月|一個?月|月)?(?:平均)?(?:工作|上班)?(?:時數|工時|小時|小時數)$/, V = function (s) { var m = /^(?:時薪)?\s*(\d{1,3}(?:\.\d+)?)\s*(?:元|小時|時|h|hrs?)?$/i.exec(String(s || '').normalize('NFKC').trim()); return m ? +m[1] : NaN; };
    var at = L.findIndex(function (l) { var c = l.split('\t').map(function (x) { return x.trim(); }); return c.indexOf('時薪') >= 0 && c.some(function (x) { return H.test(x); }); });
    if (at >= 0) {
      var c = L[at].split('\t').map(function (x) { return x.trim(); }), a = c.indexOf('時薪'), b = c.findIndex(function (x) { return H.test(x); }), w = c.findIndex(function (x) { return /月薪|本薪|底薪/.test(x) && !/投保/.test(x); });
      if (w < 0) { w = a; c[a] = '月薪'; } c[b] = '工時'; L[at] = c.join('\t');
      for (var i = at + 1; i < L.length; i++) { var d = L[i].split('\t'), p = V(d[a]), q = V(d[b]); if (p >= 150 && p < 1000 && q > 0 && q <= 300 && (w === a || !String(d[w] || '').trim())) { d[w] = String(Math.round(p * q)); hr++; L[i] = d.join('\t'); } }
    }
    var R = /(^|[^\d.,]|[^\d.,],)(?:時薪\s*)?(\d{3}(?:\.\d+)?)\s*(?:元)?\s*(?:[\/每一]?\s*(?:小時|時|h|hr)(?![\u4e00-\u9fff\w]))?(?:\s*[x×*＊Ｘ乘]\s*(\d{1,3}(?:\.\d+)?)\s*(?:個?小時|時|h|hrs?)?|[\s,，、]+(?:每個?月|一個?月|月)?\s*(?:約|做)?\s*(\d{1,3}(?:\.\d+)?)\s*(?:個?小時|時|h|hrs?))(?![\d.\w\u4e00-\u9fff])/i;
    return L.map(function (l) { return l.replace(R, function (all, s, p, x, y) { var q = +(x || y); if (!(+p >= 150 && q > 0 && q <= 300)) return all; hr++; return s + (/[\s,，、;]$|^$/.test(s) ? '' : l.indexOf('\t') >= 0 ? '\t' : ' ') + Math.round(p * q); }); }).join('\n');
  }
  function num(s) { var t = String(s).normalize('NFKC').replace(/[,\s$]|NT|元|個月|月|分/gi, ''), m = /^(\d+(?:\.\d+)?)(萬|k)?$/i.exec(t); if (!m && g.zhNum && /^\d[\d.]*[萬万千]\d/.test(t)) m = /^(\d+(?:\.\d+)?)(萬|k)?$/i.exec(g.zhNum(t)); return m ? +m[1] * (m[2] ? (m[2] === '萬' ? 1e4 : 1e3) : 1) : null; }
  // 考核寫 110% 就是 1.1；沒有 % 的 90 不猜
  // 甲乙丙（A B C）照頁面上建議的 1.1、1.0、0.9，畫面會說；優、丁每家不一樣，不猜
  var GR0 = { '甲': 1.1, '乙': 1, '丙': 0.9, A: 1.1, B: 1, C: 0.9 }, GR = GR0, graded = 0;
  // 自己訂每一等幾倍：名單裡加一行「優=1.3 甲=1.1 乙=1 丙=0.8」。寫「甲=2個月」的不收：總額是固定的，照倍數分不會剛好 2 個月
  var G1 = '([特優甲乙丙丁戊良可ABCDS])等?\\s*[=:]\\s*(\\d+(?:\\.\\d+)?)\\s*(倍|%)?', GL = new RegExp('^(?:考[核績])?\\s*' + G1 + '(?:[\\s,、;]+' + G1 + ')*$', 'i');
  function gradeLine(L) { if (!GL.test(L)) return null; var o = {}, m, re = new RegExp(G1, 'ig'), ok = 1; while ((m = re.exec(L))) { var v = m[3] === '%' ? Math.round(+m[2] * 100) / 1e4 : +m[2], k = m[1].toUpperCase(); if (v > 3 || (k in o && o[k] !== v)) ok = 0; o[k] = v; } return ok ? o : null; }
  function score(s) { var q = /^([特優甲乙丙丁戊良可ABCDS])[等級]?$/i.exec(String(s).normalize('NFKC').trim()); if (q && q[1].toUpperCase() in GR) { graded++; return GR[q[1].toUpperCase()]; } var m = /^(\d+(?:\.\d+)?)\s*%$/.exec(String(s).normalize('NFKC').trim()); return m ? Math.round(+m[1] * 100) / 1e4 : num(s); }
  // 到職日：2026/8/16、115/08/16、115.8.16、2026年8月16日、Excel 的 46250（只在有「到職日」那一欄時）
  function hire(s, col) {
    var t = String(s).normalize('NFKC').trim(), m = /^(?:民國)?\s*(\d{2,4})\s*[\/.年-]\s*(\d{1,2})\s*[\/.月-]\s*(\d{1,2})\s*日?(?:\s+\d{1,2}:\d{2}(?::\d{2})?)?$/.exec(t), y, d;
    if (m) { y = +m[1]; if (y < 200) { if (y < 40) return null; y += 1911; } if (y < 1950 || y > 2100) return null; d = new Date(Date.UTC(y, m[2] - 1, +m[3])); return d.getUTCMonth() === m[2] - 1 && d.getUTCDate() === +m[3] ? d : null; }
    if (col && (m = /^(?:19[5-9]\d|20\d\d)(?:0[1-9]|1[0-2])(?:[0-2]\d|3[01])$/.exec(t))) return hire(t.slice(0, 4) + '/' + t.slice(4, 6) + '/' + t.slice(6), 0);
    return col && /^\d{5}$/.test(t) && +t > 20000 && +t < 60000 ? new Date(Date.UTC(1899, 11, 30) + t * 864e5) : null;
  }
  function worked(d, Y) { // 那一年做了幾個月，不滿一個月的照天數，小數一位；還沒到職是 -1
    if (d.getUTCFullYear() < Y) return 12; if (d.getUTCFullYear() > Y) return -1;
    var mo = d.getUTCMonth(), dim = new Date(Date.UTC(Y, mo + 1, 0)).getUTCDate();
    return Math.round((11 - mo + (dim - d.getUTCDate() + 1) / dim) * 10) / 10 || 0.03; // 12/31 到職也算一天
  }
  // 抬頭：像的欄很多（投保薪資、日薪、年終月數、留停月數），拿錯會默默算錯；每一種先挑最準的字，沒用到的欄說出來
  function pick(c, list, no) { for (var k = 0; k < list.length; k++) for (var i = 0; i < c.length; i++) if (list[k].test(c[i]) && !(no && no.test(c[i]))) return i; return null; }
  function head(c) {
    var o = {}, pay = /薪|salary|\bpay\b|wage/i, noP = /投保|勞保|健保|日薪|時薪|年薪|等級|職等|級距|級別|實領|實發|加給|津貼|去年|上次|調薪|insured|hour|daily|annual|year/i;
    o.w = pick(c, [/月薪|monthly/i, /本薪|底薪|基本薪|base/i, pay], noP);
    o.d = pick(c, [/到職|入職|報到|到任|hired?\b|start date|join/i]); o.q = pick(c, [/離職|退職|termination|leave date/i]);
    o.m = pick(c, [/(在職|服務|工作|任職|做).*月|worked/i, /月數|幾個月|幾月|months?/i], /年終|獎|留停|留職|請假|缺勤|去年|基數|bonus/i);
    o.k = pick(c, [/(考核|考績|績效).*(係數|倍)|係數|multiplier/i, /考核|考績|評等|評分|score|rating/i, /評/], /評語|評論|備註|去年|獎金|comment/i);
    o.n = pick(c, [/姓名|名字|\bname\b/i, /^誰|人員|員工|name/i], /編號|工號|代號|部門|公司|department|\bid\b/i);
    o.un = c.filter(function (x, i) { return i !== o.w && i !== o.m && i !== o.k && /加給|津貼|全勤|allowance|留停|留職|請假|缺勤|事假|出勤|年終|基數|bonus/i.test(x) && !/去年/.test(x); }).join('、');
    if (o.w != null && c.filter(function (x) { return pay.test(x) && !/加給|津貼|等級|職等|級/.test(x); }).length > 1) o.used = c[o.w];
    if (o.w == null && c.some(function (x) { return pay.test(x); })) o.none = c.filter(function (x) { return pay.test(x); })[0];
    return o;
  }
  g.bonusRead = function (text, now) { text = tenure(hourly(String(text)));
    graded = 0; now = now || new Date(); var Y = now.getMonth() < 6 ? now.getFullYear() - 1 : now.getFullYear(), late = [], byDate = 0, extra = '', used = '', none = '', left = [];
    var P = [], bad = [], order = null, own = null, rows = String(text).split(/\r?\n/).filter(function (l) {
      var o = gradeLine(l.normalize('NFKC').replace(/["“”]/g, '').trim()); if (!o) return true; own = own || {}; for (var k in o) own[k] = o[k]; return false; });
    GR = own || GR0; // 自己訂了就只用自己訂的，少寫一等會問，不拿預設的混
    rows.forEach(function (l, li) {
      var L = l.normalize('NFKC').replace(/["“”]/g, '').trim(); if (!L) return;
      var c = L.indexOf('\t') >= 0 ? L.split('\t') : /[,，、;]/.test(L.replace(/(\d),(?=\d{3}(?!\d))/g, '$1')) ? L.replace(/(\d),(?=\d{3}(?!\d))/g, '$1').split(/[,，、;]/) : L.split(/\s+/);
      c = c.map(function (x) { return x.trim(); });
      if (!P.length && !order && !c.some(function (x) { return num(x) !== null && num(x) >= 1000; })) {
        var o = head(c); if (o.none) none = o.none;
        if (o.w == null && !o.none && c.filter(Boolean).length === 1 && /年終|獎金|名單|清冊|公司|年度/.test(L)) return; // 表上面的標題
        if (o.w != null) { order = o; extra = o.un; used = o.used; return; } bad.push(L); return;
      }
      if (/^備註/.test(c[0]) || SKIP.test(c[0]) || (order && order.n != null && SKIP.test(c[order.n] || '')) || c.some(function (x) { return /^(合計|總計|小計|sub-?total|total)$/i.test(x); }) || (c[0] === '' && SKIP.test(c.join('')))) return;
      var n, w, m, k;
      if (order) { n = order.n != null ? c[order.n] : c[0]; w = num(c[order.w] || ''); k = order.k != null && c[order.k] ? score(c[order.k]) : 1;
        m = order.m != null && c[order.m] ? num(c[order.m]) : null;
        if (m === null && !(order.m != null && c[order.m])) { if (order.d != null) { var h = hire(c[order.d] || '', 1); m = h ? worked(h, Y) : null; if (h) byDate++; } else m = 12; } }
      else {
        var hd = null, a = c.filter(function (x) { if (x === '') return false; var h = hire(x); if (h && !hd) { hd = h; return false; } return true; }), i = a.findIndex(function (x) { return num(x) !== null && num(x) >= 1000; });
        if (i < 0) { bad.push(L); return; } n = a.slice(0, i).join(' ') || '第 ' + (P.length + 1) + ' 位'; w = num(a[i]);
        var r = a.slice(i + 1); if (r.length > 2) { bad.push(L); return; }
        m = 12; k = 1; if (r.length === 2) { m = num(r[0]); k = score(r[1]); } else if (r.length === 1) { var G = /%|^[特優甲乙丙丁戊良可ABCDS][等級]?$/i.test(r[0]), v = G ? null : num(r[0]); if (G) { k = score(r[0]); v = 1; r[0] = '.'; } if (v === null) m = null; else if (/月/.test(r[0]) || v > 2) m = v; else if (r[0] === '.') ; else if (v === 1 || /\./.test(r[0])) k = v; else m = null; }
        if (hd) { if (r.length === 2) { bad.push(L); return; } if (m === 12) { m = worked(hd, Y); byDate++; } }
      }
      if (order && order.q != null && /\d/.test(c[order.q] || '')) { var lv = hire(c[order.q], 1); if (!lv) { bad.push(L); return; } if (+lv < +now) { left.push(n); return; } }
      if (m === -1 && w >= 1000) { late.push(n); return; }
      if (!(w >= 1000 && w <= 1e6) || !(m > 0 && m <= 12) || !((k > 0 || (k === 0 && own)) && k <= 3)) { bad.push(L); return; }
      P.push({ n: n || '第 ' + (P.length + 1) + ' 位', w: w, m: m, k: k });
    });
    return { p: P, hourly: hr, bad: bad, graded: graded, own: own, year: Y, late: late, left: left, used: used, none: none, byDate: byDate, extra: extra, noM: !!(order && order.m == null && order.d == null), noK: !!(order && order.k == null) };
  };
  g.bonusSplit = function (P, pool) {
    var pt = P.map(function (x) { return x.w * x.m / 12 * x.k; }), T = pt.reduce(function (a, b) { return a + b; }, 0);
    var e = pt.map(function (x) { return pool * x / T; }), f = e.map(Math.floor), left = pool - f.reduce(function (a, b) { return a + b; }, 0);
    e.map(function (x, i) { return [x - f[i], i]; }).sort(function (a, b) { return b[0] - a[0] || a[1] - b[1]; }).slice(0, left).forEach(function (x) { f[x[1]]++; });
    return { b: f, pt: pt, T: T, tax: f.map(g.bonusTax), extra: Math.round(pool * 0.0211) };
  };
  // 非每月給付的薪資：一次給付未達 90,501 元（116 年度扣繳稅額表，扶養 0 人的起扣標準）免扣；達到的，整筆 × 5%。每年換年度要重查
  g.bonusTax = function (b) { return b >= 90501 ? Math.floor(b * 5 / 100) : 0; };
})(typeof window === 'undefined' ? globalThis : window);
