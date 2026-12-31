/* AI 職能提升班・企業專班（115 年 6 月版須知）。單位：萬元。一班補助最多 75；超過的自己出；專業委託費最多補助款的 80%；分兩次各撥一半；至少 30 個有勞保的正職，1 到 5 家 */
(function (g) {
  var r = function (n) { return Math.round(n * 10) / 10; };
  g.KIND = { food: 1, retail: 1, trade: 1, move: 1, design: 1, sport: 1, life: 2, other: 2, school: 0, plant: 0 };      // 1 須知有列 2 要先打電話問 0 不行
  g.aiClass = function (kind, people, firms, total) {
    var p = +people, f = +firms, t = +total;
    if (!(p > 0) || !(t > 0) || !(f >= 1) || !isFinite(p + t)) return null;
    var sub = Math.min(t, 75);
    return { kind: g.KIND[kind], people: p >= 30, more: Math.max(0, Math.ceil(30 - p)), firms: f <= 5, sub: r(sub), own: r(t - sub), out: r(sub * 0.8), half: r(sub / 2), front: r(t - sub / 2), capped: t > 75 };
  };
  g.aiLeft = function (now) { return Math.ceil((Date.UTC(2027, 6, 31, 16) - now) / 864e5); };      // 台北 7/31 結束
})(typeof window === 'undefined' ? globalThis : window);
