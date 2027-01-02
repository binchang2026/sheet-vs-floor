/* Reads one benefit per line and says which of five things it cannot see: a baseline, a target, a date, how it is measured, the sum behind the money.
   It only looks for words and numbers. It cannot judge whether the plan is good. */
(function (g) {
  var N = '\\d+(?:[.,]\\d+)*', U = '\\s*(?:%|％|[^\\s\\d，。；、,.;:：()（）~～到至→×x*=＝-]{1,4})?',
    PAIR = [new RegExp('自\\s*(?!1\\d\\d\\s*[年\\/]|20\\d\\d\\s*[年\\/]|\\d{1,2}\\s*[月\\/])' + N + '[^。；，]{0,16}?(?:到|至|→|變成|降為|提升為|提高為|增加為|增為|減為|縮短為|縮為)[^，。；]{0,8}?' + N), new RegExp('(?:從|由|現在|目前|原本|現況|原先)[^，。；]{0,16}?' + N + '[^。；]{0,24}?(?:到|至|→|->|變成|變|降為|提升為|提高為|降成|增加為|增為|減為|縮短為)[^，。；]{0,8}?' + N), new RegExp(N + U + '\\s*(?:→|->|降到|降至|降為|提升到|提升至|提高到|提高至|增加到|增加至|增至|減到|減至|變成|[併減]成|縮短到|縮短至|拉到)\\s*[^，。；\\d]{0,6}' + N), new RegExp(N + '[^。；\\d]{0,14}?[，,、]\\s*[^，。；\\d]{0,8}?(?:後|改成|改為|縮短[為成]|降[為成]|變成|減[為成]|提升為|增[為加]為?)[^，。；\\d]{0,8}' + N), new RegExp(N + U + '\\s*(?:降|減|升|(?<!新)增)\\s*' + N), new RegExp('(?:1\\d\\d|20\\d\\d)\\s*年[^，。；\\d]{0,10}' + N + '[^。；\\d]{0,10}[，,、]\\s*(?:1\\d\\d|20\\d\\d)\\s*年[^，。；\\d]{0,10}' + N)],
    BASE = /(?:目前|現在|現況|原本|原先|去年|之前|過去|基準|平均)[^，。；]{0,18}\d/, REL = /(?:提升|提高|增加|新增|成長|降低|減少|縮短|下降|節省|省下|每[批天日週月年次件][^，。；\d]{0,3}少|改善|多賺|多賣|月增|年增|(?:每[天日週月年]|一年|一個月)[^，。；\d]{0,4}省)[^，。；\d]{0,10}\d/,
    TGT = /(?:累積至?|累計至?|達成?|(?<!團隊|員工|公司)共|完成|產出|取得|申請|導入|促成|創造|預計|衍生|投入)[^，。；\d]{0,12}\d[\d,.]*\s*(?:%|千元|仟元|萬元|元|億元|家|人次|人|名|項|件|單|位|筆|場|間|店|組|款|案|台|支|篇)|(?:專利|商標|新產品|新服務|論文|著作權|產值|營業額|營收|投資額)[^，。；\d]{0,6}\d|[=]\s*\d[\d.,]*\s*%|[≦≧≤≥<>]\s*\d|(?:培訓|訓練|舉辦|辦理|服務|輔導)[^，。；\d]{0,12}\d|(?:降低|減少|縮短|下降|減|少)(?:了)?一?半|歸零|\d\s*(?:秒|分鐘|小時|天|個工作天)\s*內(?!部)|(?:達到|做到|目標|降到|降至|提升到|提升至|提高到|提高至|增加到|增至|縮短到|縮短至|減到|減至|以上|以下|以內)[^，。；]{0,14}\d|\d[^，。；]{0,8}(?:以上|以下|以內)/,
    DATE = /(?:(?:1\d\d|20\d\d)\s*[\/年-]\s*\d{1,2}(?!\d)|(?:1\d\d|20\d\d)\.\d{1,2}\.\d{1,2}|(?<![\d\/])\d{1,2}\/\d{1,2}(?![\d\/])|(?:1\d\d|20\d\d)\s*年|\d{1,2}\s*月(?!額)|第\s*[\d一二三四五六七八九十]{1,3}\s*個月|期末|期中|結案|計畫結束|年底|第[一二三四1-4][季年]|(?:結案|計畫|完成)[^，。；]{0,3}後[^，。；]{0,2}[一二三兩\d][^，。；]{0,2}[月年]|結案當年|上線後[^，。；]{0,4}(?:\d|[一二三半])[^，。；]{0,3}(?:月|週|周|天|年))/,
    HOW = /(?:紀錄|記錄|記下|統計|量測|測量|實測|檢測|測試|試驗|實驗室|報告|報表|[日週月]報(?!廢|修|名|到|價)|帳冊|帳本|證書|問卷|後台|系統(?:資料|數據|記)|抽樣|抽驗|抽\s*\d|碼表|計時|盤點|訂單(?:資料|統計|明細|紀錄|數)|收據|發票|[電水]費單|[^，。；\s\d]{1,4}單(?:日期|據)|比對|係數|計算(?:方式|公式)\s*[:：]|POS|畫一筆|對[^，。；]{0,4}名單)/i,
    MONEY = /\d[\d.,]*\s*(?:億|萬|千)?\s*元|營收|毛利|成本|營業額|產值/, CALC = /÷|[)）]\s*[/／]|\d\s*元?\s*[/／]\s*\d[\d,.]*\s*[=＝]|[×xX*＊乘]\s*\d|\d\s*[^，。；\d]{0,6}\s*[×xX*＊乘]/,
    FRESH = /(?:專利|商標|新產品|新服務|衍生服務|論文|著作權)[^，。；\d]{0,6}\d/,
    VAGUE = /大幅|顯著|有效(?:提升|降低|改善)|優化|強化|提升(?:效率|品質|競爭力|形象|滿意度)|增加營收|創造(?:商機|價值)|數位轉型|更(?:好|快|方便)|改善(?:效率|品質|流程)/g;
  // 國字的數字（四十五分鐘、九成五、百分之二十）：這支只看有沒有數字，不拿來算，所以一律換成一個數字就好。「一起、一次、十分重要、第三季、一年內」不是數字，不動
  var CU = '(?:分鐘|分(?=[，。；、）)]|$)|秒|小時|天|週|星期|個(?:人|百分點|工作天|小時|月)|人|位|名|件|成|次|倍|[億萬千]?元|家|間|台|臺|張|通|支|組|筆|場|箱|顆|片|坪|度|公斤|噸|公噸|款|項|道|趟|班次|%)';
  function han(s) {
    s = s.replace(/[壹貳參肆伍陸柒捌玖拾佰仟]+(?=[萬億元件人])/g, function (x) { return x.replace(/./g, function (c) { return '一二三四五六七八九十百千'['壹貳參肆伍陸柒捌玖拾佰仟'.indexOf(c)]; }); });
    return s.replace(/半(?=小時|天)/g, '5').replace(/百分之[一二兩三四五六七八九十百]+/g, '5%').replace(new RegExp('(^|[^第一二兩三四五六七八九十百千萬])([二兩三四五六七八九十][一二兩三四五六七八九十百千萬億]*|一[一二兩三四五六七八九十百千萬億]+|一(?=成|個人))(?=\\s*' + CU + ')', 'g'), '$15').replace(/(到|至|為|剩|只要|只有|達|由|從|自)一(?=(?:分鐘|小時|天|人|位|件|次|倍|家|台|張|通)(?!起))/g, '$15').replace(/(\d成)[一二三四五六七八九]/g, '$15');
  }
  // 從 PDF 複製，一句話斷成好幾行：接回來。只在看得出沒講完時接，一行一個的清單不動
  function joinLines(t) {
    if (t.indexOf('\t') >= 0) return t; var dot = /[。；;]/.test(t), out = [], end = /[。；;！!？?]$/,
      Z = t.split(/\r?\n/).map(function (l) { return l.trim(); }).filter(Boolean), W = function (l) { return l.replace(/[^\x00-\xff]/g, 'xx').length; }, mx = Math.max.apply(null, Z.map(W)),
      // 沒有句號的每一行都差不多一樣長、最後一行有句號：是同一段被切開的，不是一行一個
      full = Z.length > 1 && mx > 27 && end.test(Z[Z.length - 1]) && Z.every(function (l) { return end.test(l) || /[：:]$/.test(l) || W(l) >= mx * .8 || W(l) >= mx - 8; });
    t.split(/\r?\n/).forEach(function (l) {
      var x = l.trim(), p = out.length ? out[out.length - 1] : '', bul = /^\s*(?:[-•●▪*①-⑩]|[(（]?[一二三四五六七八九十\d]{1,2}[、.．)）])/.test(l);
      if (x && p.trim() && !bul && !/[。；;：:！!？?]$/.test(p.trim()) && (full || /[，、,由從至到為以於及與並的之和前]$/.test(p.trim()) || /^[，、。；為到至%％元]/.test(x) || dot && /^[以並及與之的件個]/.test(x))) out[out.length - 1] = p.trim() + (/\d$/.test(p) && /^\d/.test(x) ? ' ' : '') + x; else out.push(l);
    });
    return out.join('\n');
  }
  // 計畫書的表：抬頭有「現況、目標」或年度，照欄位看，不照句子看
  var H = { base: /現況|現在|目前|現行|基準|原本|(?:計畫|改善|導入|執行|實施)前|before/i, tgt: /目標|KPI|數值|(?:計畫|改善|導入|執行|實施)後|預期|預計|達成|做到|after/i, date: /期限|時程|日期|(?:完成|達成|查核)(?:時間|點)|哪一天|何時/, how: /驗證|驗收|量測|衡量|怎麼量|佐證|資料來源|查核(?:方式|方法)|計算(?:方式|基礎|式)|怎麼算|算法/, year: /^(?:1\d\d|20\d\d)\s*年度?$|^第\s*[一二三1-3]\s*年$|結案/ };
  function table(t) {
    var L = t.split(/\r?\n/), k = L.findIndex(function (l) { return l.trim(); }); if (k < 0 || L[k].indexOf('\t') < 0) return null;
    var h = L[k].split('\t').map(function (x) { return x.normalize('NFKC').trim(); }), c = {}; h.forEach(function (x, i) { if (!i) return; for (var n in H) if (H[n].test(x) && (n === 'date' || n === 'how' || !(H.date.test(x) || H.how.test(x)))) { if (n === 'year') (c.year = c.year || []).push(i); else if (c[n] == null) c[n] = i; break; } });
    if (c.base == null && c.tgt == null && !c.year) return null;
    var R = L.slice(k + 1).filter(function (l) { return l.trim(); }); if (!R.length) return null;
    return R.map(function (l) {
      var d = l.split('\t').map(function (x) { return x.trim(); }), f = one(d.filter(Boolean).join(' ')), num = function (i) { return i != null && /\d/.test((d[i] || '').normalize('NFKC')); }, some = function (i) { return i != null && /[^\s\-—–]/.test(d[i] || ''); };
      f.base = f.base || num(c.base); f.tgt = f.tgt || num(c.tgt) || !!c.year && c.year.some(num); f.rel = false; f.date = f.date || some(c.date) || !!c.year && c.year.some(num); f.how = f.how || some(c.how); f.many = false;
      if (f.money === null && MONEY.test(h.join(' ').normalize('NFKC')) && !/%/.test(d[c.tgt] || '') && /元/.test(h.join(''))) f.money = CALC.test(l.normalize('NFKC')); return f;
    });
  }
  // 一個效益分行寫：標題下面「現況：」「目標：」「期限：」「衡量方式：」，接回同一個
  function nest(t) {
    var K = /^\s*(?:[-•●▪*]\s*)?(?:現況|現在|目前|現行|基準|改善前|導入前|執行前|目標|預期|改善後|導入後|執行後|期限|時程|日期|(?:完成|達成|預計完成)?(?:時間|日期|期限)|(?:衡量|驗證|量測|驗收|計算|評估|查核)(?:方式|方法|標準|指標|依據|公式)?|佐證(?:資料|文件)?|資料來源|算式|怎麼量|怎麼算)\s*[:：]/, out = [], on = false;
    t.split(/\r?\n/).forEach(function (l) {
      var x = l.trim(); if (!x) { out.push(l); return; }
      var i = out.length - 1; while (i >= 0 && !out[i].trim()) i--;
      if (K.test(l) && i >= 0 && (on || !/[。；;]$/.test(out[i].trim())) && !(on && /^\s*(?:[-•●▪*]\s*)?(?:現況|現在|目前|現行|基準|改善前|導入前|執行前)/.test(l) && /現況|現在|目前|現行|基準|改善前|導入前|執行前/.test(out[i])) && !(on && /^\s*(?:[-•●▪*]\s*)?(?:目標|預期|改善後|導入後|執行後)/.test(l) && /(?:目標|預期|改善後|導入後|執行後)\s*[:：]/.test(out[i]))) { out[i] = out[i].trim().replace(/[:：]$/, '') + '，' + x.replace(/^[-•●▪*]\s*/, ''); out.length = i + 1; on = true; } else { out.push(l); on = K.test(l); }
    });
    return out.join('\n');
  }
  // AI 助理寫的計畫書：| 項目 | 現況 | 目標 |、**粗體**、## 標題。表換成定位字元的表，前後的文字分開讀
  function md(t) {
    if (!/^\s*\|.*\|\s*$/m.test(t) && !/\*\*|^\s*#{1,6}\s|^\s*>\s/m.test(t)) return null;
    var out = [], cur = null;
    t.split(/\r?\n/).forEach(function (l) {
      var p = /^\s*\|(.*)\|\s*$/.exec(l), bare = l.replace(/\*\*|__|`/g, '').replace(/(^|[^*\d])\*([^*\s][^*]*)\*(?!\d)/g, '$1$2');
      if (p) { if (/^[\s|:\-—]+$/.test(p[1])) return; if (!cur || !cur.tb) out.push(cur = { tb: 1, L: [] }); cur.L.push(p[1].replace(/\*\*|__|`/g, '').split('|').map(function (x) { return x.trim(); }).join('\t')); return; }
      if (/^\s*#{1,6}\s/.test(l)) { cur = null; if (/效益[一二三四五六七八九十\d]/.test(l)) { out.push(cur = { L: [bare.replace(/^\s*#{1,6}\s+/, '')] }); } return; }
      if (!cur || cur.tb) out.push(cur = { L: [] }); cur.L.push(bare.replace(/^\s*>\s?/, ''));
    });
    return out.map(function (b) { return b.L.join('\n'); }).filter(function (x) { return x.trim(); });
  }
  g.benefitRead = function (text) {
    text = String(text); var bs = md(text); if (bs) return bs.reduce(function (a, b) { return a.concat(g.benefitRead(b)); }, []); var tb = table(text); if (tb) return tb; text = joinLines(nest(text));
    return String(text).replace(/([。；;:：\s])\s*(?=(?:[(（]\d{1,2}[)）]|[(（][一二三四五六七八九十][)）]|[一二三四五六七八九十]、|[①-⑩]|\d{1,2}[、.．](?![\d\s]*\d)\s*[^\d\s]))/g, '$1\n').split(/\r?\n/).map(function (s) { return s.replace(/^\s*(?:[-•●▪*①-⑩]|[(（]?[一二三四五六七八九十]{1,2}[、.)）]|[(（]?\d{1,2}[、)）]|\d{1,2}[.．](?!\d))\s*/, '').trim(); }).filter(function (s) { return s.length > 3 && !(/^[^\d\uFF10-\uFF19]{1,14}[:：]?$/.test(s) && /[:：]$|^(?:預期|量化|質化|計畫)?(?:效益|成果|指標|目標)|^[^，。；、]{0,8}效益$/.test(s)); }).map(one);
  };
  function one(raw) {
      var s = han(raw.normalize('NFKC'));
      var pair = PAIR.some(function (r) { return r.test(s); }), money = MONEY.test(s), v = s.match(VAGUE) || [];
      return { s: raw, many: (s.match(/[。;；](?=.*\S)/g) || []).length + 1 >= 3, base: pair || BASE.test(s) || FRESH.test(s), zero: !pair && !BASE.test(s) && FRESH.test(s), tgt: pair || TGT.test(s) || REL.test(s), rel: !pair && REL.test(s), date: DATE.test(s), how: HOW.test(s), money: money ? CALC.test(s) : null, vague: v.filter(function (x, i) { return v.indexOf(x) === i; }) };
  }
  // 官方一定要填的：增加產值（SIIR、CITD）、促成投資額（CITD）、至少一個不是錢的指標（SIIR）。看整段，不看單一句；回傳沒看到的
  g.benefitMust = function (text) {
    var s = han(String(text).normalize('NFKC').replace(/\*\*|\|/g, ' ')), L = s.split(/[。；;\n]/), any = function (f) { return L.some(f); };
    return { out: !any(function (x) { return /(?:產值|營業額|營收)[^\d]{0,24}\d|\d[\d.,]*\s*[億萬千仟]?\s*元[^\d]{0,8}(?:產值|營業額|營收)/.test(x); }),
      inv: !any(function (x) { return /投資(?!報酬|回收|人|效益|組合)[^\d]{0,16}\d|\d[\d.,]*\s*[億萬千仟]?\s*元[^\d]{0,6}投資(?!報酬|回收|人)/.test(x); }),
      kpi: !s.split(/[。；;\n]|[，,](?!\d{3})/).some(function (x) { return /\d\s*(?:人次|人時|工時|人|位|名|分鐘|小時|秒|天|家|間|處|筆|個(?!月)|件|通|張|次|%|公噸|公斤|度|場|店|組|項|台|支|MPa|步)/i.test(x) && !/投資|就業|產值|營收|營業額|毛利|元/.test(x); }),
      // SIIR 兩種另外要填的：國際化進階創新要有國外產值、國外的通路／據點／客戶；低碳永續要有減碳量（須知第 12、32 頁）
      sea: /國外|海外|跨境|國際化/.test(s) && !any(function (x) { return /(?:國外|海外|跨境|國際)[^。；;，,\n\d]{0,24}\d[\d.,]*\s*(?:[億萬千仟]?\s*元|%)/.test(x); }),
      seaK: /國外|海外|跨境|國際化/.test(s) && !any(function (x) { return /(?:國外|海外|跨境|國際)[^。；;，,\n\d]{0,24}\d[\d.,]*\s*(?:個|家|處|位|名|人|間)/.test(x); }),
      co2: /低碳|減碳|淨零/.test(s) && !any(function (x) { return /碳[^。；;，,\n\d]{0,24}\d[\d.,]*\s*(?:公噸|噸|公斤|kg|t)/i.test(x); }) };
  };
  g.benefitMiss = function (r) { return (r.base ? 0 : 1) + (r.tgt ? 0 : 1) + (r.date ? 0 : 1) + (r.how ? 0 : 1) + (r.money === false ? 1 : 0); };
})(typeof window === 'undefined' ? globalThis : window);
