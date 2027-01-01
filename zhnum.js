/* 客人嘴上講的數字：五百萬、約500、500万、1億2千萬、3萬8、三十二。原本就讀得懂的一個字都不動，讀不懂的也原樣交回去，讓那一格自己說看不懂 */
(function (g) {
  var C = { '零': 0, '〇': 0, '一': 1, '二': 2, '兩': 2, '两': 2, '三': 3, '四': 4, '五': 5, '六': 6, '七': 7, '八': 8, '九': 9 }, U = { '十': 10, '百': 100, '千': 1000 }, B = { '萬': 1e4, '億': 1e8 };
  function read(t) {
    var all = 0, sec = 0, n = null, unit = 0, big = Infinity, zero = false, m;
    while (t) {
      if (m = /^\d+(?:\.\d+)?/.exec(t)) { if (n !== null) return null; n = +m[0]; t = t.slice(m[0].length); if (!t && unit && !zero && !/^[1-9]$/.test(m[0])) { if (unit !== 1e4 || !/^[1-9]\d{3}$/.test(m[0])) return null; zero = true; } continue; }
      var c = t[0]; t = t.slice(1);
      if (c in C) { if (!C[c]) { if (n !== null) return null; zero = true; continue; } if (n !== null) return null; n = C[c]; continue; }
      if (c in U) { if (unit && unit < 1e4 && U[c] >= unit) return null; if (n === null) { if (c !== '十') return null; n = 1; } sec += n * U[c]; n = null; unit = U[c]; zero = false; continue; }
      if (c in B) { if (B[c] >= big) return null; sec += n || 0; if (!sec) return null; all += sec * B[c]; sec = 0; n = null; unit = big = B[c]; zero = false; continue; }
      return null;
    }
    if (n !== null) sec += unit && !zero ? n * unit / 10 : n;      // 兩百五＝250、3萬8＝38000；兩百零五＝205
    return all + sec;
  }
  g.zhNum = function (s) {
    var o = String(s), t = o.normalize('NFKC').replace(/[,\s]/g, '').replace(/万/g, '萬').replace(/亿/g, '億').replace(/^(?:大約|大概|差不多|約|~|≈)|(?:左右|上下)$/g, '');
    if (/^(?:NT\$?|\$)?[\d.]+(?:億|千萬|百萬|萬|千)?(?:元整?|[個人位名])?$/i.test(t)) return t;
    var m = /^(?:NT\$?|\$|新台幣|台幣)?([\d.零〇一二兩两三四五六七八九十百千萬億]+)(元整?|塊|[個人位名])?$/i.exec(t); if (!m) return o;
    var v = read(m[1]); if (v === null || !isFinite(v)) return o;
    return /[萬億]/.test(m[1]) ? Math.round(v) / 1e4 + '萬' : v + (/^(元|塊)/.test(m[2] || '') ? '元' : '');
  };
})(typeof window === 'undefined' ? globalThis : window);
