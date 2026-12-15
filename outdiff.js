/* outdiff.js —— 把「你的输出」和「题目要求」逐字比出差别
 *
 * 为什么要有这个文件：原来只说「输出和题目要求不一样」，零基础用户看不出
 * 到底差在哪个字，只能一次次瞎试。这里把差异定位到「第几行第几个字」，
 * 并且专门点名半角/全角这类屏幕上几乎看不出来的坑。
 *
 * 纯逻辑，不碰 DOM，node 可以直接测（tools/outdiff.test.js）。
 * 传进来的两段文本必须是判分用的同一份（已过 normOut），
 * 否则高亮出来的差异会和判分口径不一致，反而误导人。
 */
(function () {
  "use strict";

  /* 输出可能很长（沙盒里 print 一大坨）。超过这些上限就只按行比，
   * 不再逐字算 LCS——避免 O(n*m) 把页面卡死。 */
  const MAX_LINES = 400;
  const MAX_CHARS = 8000;
  const MAX_LINE_CHARS = 400;
  const MAX_NOTES = 4;

  /* 半角 ↔ 全角对照。第一题就要求字符串里用全角，
   * 而结构符号必须半角，这是零基础最高频的一类错。 */
  const WIDTH_PAIRS = [
    [",", "，"], [".", "。"], ["!", "！"], ["?", "？"], [":", "："], [";", "；"],
    ["(", "（"], [")", "）"], ["[", "［"], ["]", "］"], ["{", "｛"], ["}", "｝"],
    ['"', "“"], ['"', "”"], ["'", "‘"], ["'", "’"], ["-", "－"], [" ", "\u3000"],
    ["<", "＜"], [">", "＞"], ["=", "＝"], ["+", "＋"], ["%", "％"], ["#", "＃"],
    ["@", "＠"], ["&", "＆"], ["*", "＊"], ["/", "／"], ["\\", "＼"], ["|", "｜"],
    ["~", "～"], ["^", "＾"], ["_", "＿"], ["$", "＄"]
  ];

  const INVISIBLE = new Map([
    [" ", "空格"], ["\u3000", "全角空格"], ["\t", "制表符 Tab"], ["\r", "回车"]
  ]);

  /** 把看不见的字符换成看得见的记号，只用于展示，不参与比对 */
  function visible(s) {
    return String(s)
      .replace(/ /g, "·")
      .replace(/\u3000/g, "·")
      .replace(/\t/g, "→")
      .replace(/\r/g, "␍");
  }

  function charName(c) { return INVISIBLE.get(c) || null; }

  function isAllSpace(s) { return s.length > 0 && /^[ \t\u3000\r]+$/.test(s); }

  function clip(s, n) {
    n = n || 14;
    const a = Array.from(String(s));
    return a.length > n ? a.slice(0, n).join("") + "…" : a.join("");
  }

  /** 最长公共子序列 → same/del/ins 操作流。a、b 都是字符串数组。
   *  sep：合并相邻同类项时用的分隔符。逐字比用 ""，逐行比必须用 "\n"，
   *  否则相邻的两行会被粘成一行（'1'+'2' → '12'），行号就全错了。 */
  function lcsOps(a, b, sep) {
    sep = sep == null ? "" : sep;
    const n = a.length, m = b.length;
    const dp = [];
    for (let i = 0; i <= n; i++) dp.push(new Uint32Array(m + 1));
    for (let i = n - 1; i >= 0; i--) {
      for (let j = m - 1; j >= 0; j--) {
        dp[i][j] = a[i] === b[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
      }
    }
    const ops = [];
    const push = (t, v) => {
      const last = ops[ops.length - 1];
      if (last && last.t === t) last.v += sep + v; else ops.push({ t, v });
    };
    let i = 0, j = 0;
    while (i < n && j < m) {
      if (a[i] === b[j]) { push("same", a[i]); i++; j++; }
      else if (dp[i + 1][j] >= dp[i][j + 1]) { push("del", a[i]); i++; }
      else { push("ins", b[j]); j++; }
    }
    while (i < n) push("del", a[i++]);
    while (j < m) push("ins", b[j++]);
    return ops;
  }

  /** 一行之内逐字比。返回 [{t:'same'|'del'|'ins', v}] */
  function charDiff(a, b) {
    const ca = Array.from(a), cb = Array.from(b);
    if (ca.length > MAX_LINE_CHARS || cb.length > MAX_LINE_CHARS) {
      return [{ t: "del", v: a }, { t: "ins", v: b }];
    }
    return lcsOps(ca, cb);
  }

  /** 半角/全角配对说明，命中返回一句话，否则 null */
  function widthNote(del, ins) {
    for (const [h, f] of WIDTH_PAIRS) {
      if (del === h && ins === f) return { half: h, full: f, dir: "half-to-full" };
      if (del === f && ins === h) return { half: h, full: f, dir: "full-to-half" };
    }
    return null;
  }

  /** 把一处差异翻译成一句人话 */
  function descChange(lineNo, pos, del, ins) {
    const at = `第 ${lineNo} 行第 ${pos} 个字`;
    const w = widthNote(del, ins);
    if (w) {
      return w.dir === "half-to-full"
        ? `${at}：你用了半角「${w.half}」，题目要全角「${w.full}」`
        : `${at}：你用了全角「${w.full}」，题目要半角「${w.half}」`;
    }
    if (del && ins) {
      const dn = charName(del), inn = charName(ins);
      if (dn && inn) return `${at}：你写的是${dn}，题目要${inn}`;
      if (Array.from(del).length === 1 && Array.from(ins).length === 1) {
        return `${at}：你写的是「${visible(del)}」，题目要「${visible(ins)}」`;
      }
      return `${at}起：你写的是「${clip(visible(del))}」，题目要「${clip(visible(ins))}」`;
    }
    if (del) {
      if (isAllSpace(del)) {
        const n = Array.from(del).length;
        return `${at}起：多了 ${n} 个空白字符（${charName(del[0]) || "空格"}，屏幕上看不见）`;
      }
      return `${at}起：多了「${clip(visible(del))}」，题目这里没有`;
    }
    if (isAllSpace(ins)) {
      const n = Array.from(ins).length;
      return `${at}起：少了 ${n} 个空白字符（${charName(ins[0]) || "空格"}，屏幕上看不见）`;
    }
    return `${at}起：少了「${clip(visible(ins))}」`;
  }

  /**
   * 主入口。
   * @returns {{identical:boolean, truncated:boolean, rows:Array, notes:string[]}}
   *   rows 每行：{kind:'same'|'changed'|'onlyActual'|'onlyExpected',
   *              aNo, bNo, a:[seg]|null, b:[seg]|null, segs:[seg]}
   *   a 列只含 same/del，b 列只含 same/ins。
   */
  function analyze(actual, expected) {
    const A = String(actual == null ? "" : actual);
    const B = String(expected == null ? "" : expected);
    if (A === B) return { identical: true, truncated: false, rows: [], notes: [] };

    const aLines = A.split("\n"), bLines = B.split("\n");
    const truncated = aLines.length > MAX_LINES || bLines.length > MAX_LINES
      || A.length > MAX_CHARS || B.length > MAX_CHARS;

    const rows = [];
    /* 逐行比：合并后的同类项要按 \n 拆回单行，否则行号会错 */
    const ops = [];
    for (const op of lcsOps(aLines, bLines, "\n")) {
      for (const line of op.v.split("\n")) ops.push({ t: op.t, v: line });
    }
    let aNo = 0, bNo = 0, k = 0;

    while (k < ops.length) {
      if (ops[k].t === "same") {
        const v = ops[k].v;
        aNo++; bNo++;
        rows.push({ kind: "same", aNo, bNo, a: [{ t: "same", v }], b: [{ t: "same", v }], segs: [{ t: "same", v }] });
        k++;
        continue;
      }
      const dels = [], inss = [];
      while (k < ops.length && ops[k].t !== "same") {
        if (ops[k].t === "del") dels.push(ops[k].v); else inss.push(ops[k].v);
        k++;
      }
      const pair = Math.min(dels.length, inss.length);
      for (let x = 0; x < pair; x++) {
        aNo++; bNo++;
        const segs = truncated
          ? [{ t: "del", v: dels[x] }, { t: "ins", v: inss[x] }]
          : charDiff(dels[x], inss[x]);
        rows.push({
          kind: "changed", aNo, bNo, segs,
          a: segs.filter(s => s.t !== "ins"),
          b: segs.filter(s => s.t !== "del")
        });
      }
      for (let x = pair; x < dels.length; x++) {
        aNo++;
        rows.push({ kind: "onlyActual", aNo, bNo: null, a: [{ t: "del", v: dels[x] }], b: null, segs: [{ t: "del", v: dels[x] }] });
      }
      for (let x = pair; x < inss.length; x++) {
        bNo++;
        rows.push({ kind: "onlyExpected", aNo: null, bNo, a: null, b: [{ t: "ins", v: inss[x] }], segs: [{ t: "ins", v: inss[x] }] });
      }
    }

    /* ---- 人话说明 ---- */
    const notes = [];
    let total = 0;
    if (A === "" && B !== "") {
      notes.push(`你的程序没有任何输出。题目要求输出：「${clip(visible(B), 24)}」`);
    } else {
      for (const r of rows) {
        if (r.kind === "same") continue;
        if (r.kind === "onlyActual") {
          total++;
          if (notes.length < MAX_NOTES) notes.push(`第 ${r.aNo} 行是多出来的：「${clip(visible(r.a[0].v), 20)}」`);
          continue;
        }
        if (r.kind === "onlyExpected") {
          total++;
          if (notes.length < MAX_NOTES) notes.push(`少了第 ${r.bNo} 行：「${clip(visible(r.b[0].v), 20)}」`);
          continue;
        }
        let pos = 1, i = 0;
        while (i < r.segs.length) {
          if (r.segs[i].t === "same") { pos += Array.from(r.segs[i].v).length; i++; continue; }
          let del = "", ins = "";
          while (i < r.segs.length && r.segs[i].t !== "same") {
            if (r.segs[i].t === "del") del += r.segs[i].v; else ins += r.segs[i].v;
            i++;
          }
          total++;
          if (notes.length < MAX_NOTES) notes.push(descChange(r.aNo, pos, del, ins));
          pos += Array.from(del).length;
        }
      }
      if (total > notes.length) notes.push(`还有 ${total - notes.length} 处不同，下面高亮的地方都是。`);
      if (truncated) notes.push("输出太长，只按行比，没有逐字标。");
    }

    return { identical: false, truncated, rows, notes };
  }

  const api = Object.freeze({ analyze, visible, charDiff, lcsOps });
  if (typeof window !== "undefined") window.PyOutDiff = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})();
