/* Year-end bonus: points = pay x months/12 x score; each share = pool x points / all points, rounded to whole dollars, sum kept exact.
   Company supplementary NHI premium = (pay total of the month - insured total) x 2.11%; when normal pay = insured amount that is pool x 2.11% */
(function (g) {
  var SKIP = /合計|總計|小計|平均|總和|total|sum|average/i;
  function num(s) { var t = String(s).normalize('NFKC').replace(/[,\s$]|NT|元|個月|月|分/gi, ''), m = /^(\d+(?:\.\d+)?)(萬|k)?$/i.exec(t); return m ? +m[1] * (m[2] ? (m[2] === '萬' ? 1e4 : 1e3) : 1) : null; }
  g.bonusRead = function (text) {
    var P = [], bad = [], order = null;
    String(text).split(/\r?\n/).forEach(function (l, li) {
      var L = l.normalize('NFKC').replace(/["“”]/g, '').trim(); if (!L) return;
      var c = L.indexOf('\t') >= 0 ? L.split('\t') : /[,，、;]/.test(L.replace(/(\d),(?=\d{3}(?!\d))/g, '$1')) ? L.replace(/(\d),(?=\d{3}(?!\d))/g, '$1').split(/[,，、;]/) : L.split(/\s+/);
      c = c.map(function (x) { return x.trim(); });
      if (!P.length && !order && !c.some(function (x) { return num(x) !== null && num(x) >= 1000; })) {
        var o = {}; c.forEach(function (x, i) { if (/薪|底薪|salary|pay/i.test(x) && o.w == null) o.w = i; else if (/月數|幾個月|幾月|months?/i.test(x) && o.m == null) o.m = i; else if (/考核|考績|係數|評|score|rating/i.test(x) && o.k == null) o.k = i; else if (/姓名|誰|人員|名字|員工|name/i.test(x) && o.n == null) o.n = i; });
        if (o.w != null) { order = o; return; } bad.push(L); return;
      }
      if (SKIP.test(c[0]) || (c[0] === '' && SKIP.test(c.join('')))) return;
      var n, w, m, k;
      if (order) { n = order.n != null ? c[order.n] : c[0]; w = num(c[order.w] || ''); m = order.m != null && c[order.m] ? num(c[order.m]) : 12; k = order.k != null && c[order.k] ? num(c[order.k]) : 1; }
      else {
        var a = c.filter(function (x) { return x !== ''; }), i = a.findIndex(function (x) { return num(x) !== null && num(x) >= 1000; });
        if (i < 0) { bad.push(L); return; } n = a.slice(0, i).join(' ') || '第 ' + (P.length + 1) + ' 位'; w = num(a[i]);
        var r = a.slice(i + 1); if (r.length > 2) { bad.push(L); return; }
        m = 12; k = 1; if (r.length === 2) { m = num(r[0]); k = num(r[1]); } else if (r.length === 1) { var v = num(r[0]); if (v === null) m = null; else if (/月/.test(r[0]) || v > 2) m = v; else if (v === 1 || /\./.test(r[0])) k = v; else m = null; }
      }
      if (!(w >= 1000 && w <= 1e6) || !(m > 0 && m <= 12) || !(k > 0 && k <= 3)) { bad.push(L); return; }
      P.push({ n: n || '第 ' + (P.length + 1) + ' 位', w: w, m: m, k: k });
    });
    return { p: P, bad: bad, noM: !!(order && order.m == null), noK: !!(order && order.k == null) };
  };
  g.bonusSplit = function (P, pool) {
    var pt = P.map(function (x) { return x.w * x.m / 12 * x.k; }), T = pt.reduce(function (a, b) { return a + b; }, 0);
    var e = pt.map(function (x) { return pool * x / T; }), f = e.map(Math.floor), left = pool - f.reduce(function (a, b) { return a + b; }, 0);
    e.map(function (x, i) { return [x - f[i], i]; }).sort(function (a, b) { return b[0] - a[0] || a[1] - b[1]; }).slice(0, left).forEach(function (x) { f[x[1]]++; });
    return { b: f, pt: pt, T: T, extra: Math.round(pool * 0.0211) };
  };
})(typeof window === 'undefined' ? globalThis : window);
