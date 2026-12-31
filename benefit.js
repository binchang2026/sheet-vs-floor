/* Reads one benefit per line and says which of five things it cannot see: a baseline, a target, a date, how it is measured, the sum behind the money.
   It only looks for words and numbers. It cannot judge whether the plan is good. */
(function (g) {
  var N = '\\d+(?:[.,]\\d+)*', U = '\\s*(?:%|％|[^\\s\\d，。；、,.;:：()（）~～到至→×x*=＝-]{1,4})?',
    PAIR = [new RegExp('(?:從|由|現在|目前|原本|現況|原先)[^，。；]{0,16}?' + N + '[^。；]{0,24}?(?:到|至|→|->|變成|變|降為|提升為|提高為|降成|增加為|增為|減為)[^，。；]{0,8}?' + N), new RegExp(N + U + '\\s*(?:→|->|降到|降至|降為|提升到|提升至|提高到|提高至|增加到|增加至|增至|減到|減至|變成|縮短到|縮短至|拉到)\\s*[^，。；\\d]{0,6}' + N), new RegExp(N + '[^。；\\d]{0,14}?[，,、]\\s*[^，。；\\d]{0,8}?(?:後|改成|改為|縮短[為成]|降[為成]|變成|減[為成]|提升為|增[為加]為?)[^，。；\\d]{0,8}' + N)],
    BASE = /(?:目前|現在|現況|原本|原先|去年|之前|過去|基準|平均)[^，。；]{0,18}\d/, REL = /(?:提升|提高|增加|新增|成長|降低|減少|縮短|下降|節省|省下|改善|多賺|多賣)[^，。；\d]{0,10}\d/,
    TGT = /[≦≧≤≥<>]\s*\d|(?:達到|做到|目標|降到|降至|提升到|提升至|提高到|提高至|增加到|增至|縮短到|縮短至|減到|減至|以上|以下|以內)[^，。；]{0,14}\d|\d[^，。；]{0,8}(?:以上|以下|以內)/,
    DATE = /(?:(?:1\d\d|20\d\d)\s*[\/年-]\s*\d{1,2}(?!\d)|(?:1\d\d|20\d\d)\.\d{1,2}\.\d{1,2}|(?<![\d\/])\d{1,2}\/\d{1,2}(?![\d\/])|(?:1\d\d|20\d\d)\s*年|\d{1,2}\s*月(?!額)|期末|期中|結案|計畫結束|年底|第[一二三四1-4]季|上線後[^，。；]{0,4}(?:\d|[一二三半])[^，。；]{0,3}(?:月|週|周|天|年))/,
    HOW = /(?:紀錄|記錄|記下|統計|量測|測量|實測|檢測|測試|試驗|實驗室|報告|問卷|後台|系統(?:資料|數據|記)|抽樣|抽驗|抽\s*\d|碼表|計時|盤點|訂單(?:資料|統計|明細|紀錄|數)|收據|發票|POS|畫一筆|名單)/i,
    MONEY = /\d[\d.,]*\s*(?:億|萬|千)?\s*元|營收|毛利|成本|營業額|產值/, CALC = /[×xX*＊乘]\s*\d|\d\s*[^，。；\d]{0,6}\s*[×xX*＊乘]/,
    VAGUE = /大幅|顯著|有效(?:提升|降低|改善)|優化|強化|提升(?:效率|品質|競爭力|形象|滿意度)|增加營收|創造(?:商機|價值)|數位轉型|更(?:好|快|方便)|改善(?:效率|品質|流程)/g;
  g.benefitRead = function (text) {
    return String(text).replace(/([。；;:：\s])\s*(?=(?:[(（]\d{1,2}[)）]|[(（][一二三四五六七八九十][)）]|[一二三四五六七八九十]、|[①-⑩]|\d{1,2}[、.．](?![\d\s]*\d)\s*[^\d\s]))/g, '$1\n').split(/\r?\n/).map(function (s) { return s.replace(/^\s*(?:[-•●▪*①-⑩]|[(（]?[一二三四五六七八九十]{1,2}[、.)）]|[(（]?\d{1,2}[、)）]|\d{1,2}[.．](?!\d))\s*/, '').trim(); }).filter(function (s) { return s.length > 3 && !(/^[^\d\uFF10-\uFF19]{1,14}[:：]?$/.test(s) && /[:：]$|^(?:預期|量化|質化|計畫)?(?:效益|成果|指標|目標)/.test(s)); }).map(function (raw) {
      var s = raw.normalize('NFKC');
      var pair = PAIR.some(function (r) { return r.test(s); }), money = MONEY.test(s), v = s.match(VAGUE) || [];
      return { s: raw, many: (s.match(/[。;；](?=.*\S)/g) || []).length + 1 >= 3, base: pair || BASE.test(s), tgt: pair || TGT.test(s) || REL.test(s), rel: !pair && REL.test(s), date: DATE.test(s), how: HOW.test(s), money: money ? CALC.test(s) : null, vague: v.filter(function (x, i) { return v.indexOf(x) === i; }) };
    });
  };
  g.benefitMiss = function (r) { return (r.base ? 0 : 1) + (r.tgt ? 0 : 1) + (r.date ? 0 : 1) + (r.how ? 0 : 1) + (r.money === false ? 1 : 0); };
})(typeof window === 'undefined' ? globalThis : window);
