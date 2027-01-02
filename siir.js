/* SIIR 116 年度第一梯，個別創新。單位：萬元。規則：官方申請須知第 3、4、21、22、42、44 頁
   補助款 ≦ 自籌款 ≦ 實收資本額；補助最多 150，運動服務最多 200；國際化進階創新 500、運動服務 600（第 3、4 頁）；委外（技術移轉費）不超過補助款 60%，而且每一科目兩邊比例要一致，所以最多是總經費的 60% */
(function (g) {
  var r = function (n) { return Math.round(n * 10) / 10; };
  g.siir = function (capital, total, limit) {
    var CAP = +limit || 150, c = +capital, t = +total;
    if (!(c > 0) || !(t > 0) || !isFinite(c + t)) return null;
    var sub = Math.min(t / 2, CAP), own = t - sub, max = c + Math.min(CAP, c);
    if (own > c) return { ok: false, max: r(max) };              // 自己要出的超過資本額，這個大小不能報
    return { ok: true, sub: r(sub), own: r(own), out: r(t * 0.6), half: r(sub / 2), spend: r(t * 0.4), front: r(t - sub / 2), capped: t / 2 > CAP, max: r(max) };
  };
})(typeof window === 'undefined' ? globalThis : window);
