// เอนจินเว็บเวอร์ชัน — แปลจาก Python ทีละฟังก์ชัน (quick_answers.py, retrieval.py, answer_cache.py, planning.py)
// ข้อมูลทั้งหมดมาจาก data.json ที่ web/export_data.py ส่งออกจากโค้ด Python ตัวจริง
// ทดสอบว่าให้ผลตรงกับ Python ทุกข้อด้วย web/test_engine.mjs (node) — แก้ฝั่งไหนต้องรันเทสต์นั้น
// ใช้ได้ทั้งในเบราว์เซอร์ (globalThis.CoffeeEngine) และ node (import)
(function (root) {
  "use strict";

  // ------------------------------------------------------------ ตัวช่วยให้ผลเหมือน Python
  // Python ปัด .5 ไปหาเลขคู่ (62.5 → "62") แต่ JS toFixed ปัดขึ้น → เขียนเองให้ตรง
  function roundHalfEven(x) {
    const f = Math.floor(x), d = x - f;
    if (Math.abs(d - 0.5) < 1e-9) return f % 2 === 0 ? f : f + 1;
    return Math.round(x);
  }
  // round(x, nd) / f"{x:.{nd}f}" ของ Python: ปัดจากค่าจริงของ float (เหมือน toFixed) แต่ถ้าเสมอกันพอดี (เช่น 0.625) ไปเลขคู่
  function pyFixed(x, nd) {
    const s = x.toFixed(nd), full = Math.abs(x).toFixed(100);
    const dot = full.indexOf("."), tail = full.slice(dot + 1 + nd);
    if (!/^50*$/.test(tail)) return s;
    const kept = full.slice(0, dot + 1 + nd).replace(/\.$/, "");
    return Number(kept.slice(-1)) % 2 === 0 ? (x < 0 ? "-" : "") + kept : s;
  }
  const pyRound = (x, nd) => Number(pyFixed(x, nd));
  function fmt0(x) { return String(roundHalfEven(x)); }
  function fmt1(x) {
    const v = roundHalfEven(x * 10) / 10;
    let s = v.toFixed(1);
    s = s.replace(/0+$/, "").replace(/\.$/, "");
    return s;
  }
  const r = (x) => (x >= 10 ? fmt0(x) : fmt1(x));                       // _r
  const rng = (a, b, unit) => (r(a) === r(b) ? `${r(a)} ${unit}` : `${r(a)}–${r(b)} ${unit}`);
  const fl = (x) => parseFloat(String(x).replace(",", "."));              // _f
  const first = (m) => fl(m.slice(1).find((g) => g !== undefined && g !== ""));
  const format = (tpl, vals) => tpl.replace(/\{(\w+)\}/g, (_, k) => (k in vals ? String(vals[k]) : `{${k}}`));
  const escapeRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const collapse = (t) => String(t || "").split(/\s+/).filter(Boolean).join(" ");
  const THAI = /[฀-๿]/;

  // Python regex → JS RegExp
  // \b และ \w ของ Python รู้จักตัวอักษรทุกภาษา (ไทยด้วย) แต่ของ JS รู้จักแค่ a-z → "50 กรัม" จับไม่ได้
  // จึงแปลงเป็นคลาส Unicode ที่นิยามเหมือน Python: ตัวอักษร + ตัวเลข + _ (สระ/วรรณยุกต์ซ้อนไม่นับ เหมือน Python)
  const W = "\\p{L}\\p{N}_";
  const BOUND = `(?:(?<=[${W}])(?![${W}])|(?<![${W}])(?=[${W}]))`;
  function pyRe(p, flags) {
    let out = "", inClass = false;
    for (let i = 0; i < p.length; i++) {
      const c = p[i];
      if (c === "\\") {
        const n = p[++i];
        if (n === "b" && !inClass) out += BOUND;
        else if (n === "w") out += inClass ? W : `[${W}]`;
        else if (n === "W" && !inClass) out += `[^${W}]`;
        else if (/[A-Za-z0-9]/.test(n) || "\\^$.|?*+()[]{}/-".includes(n)) out += "\\" + n;
        else out += n;                                   // escape ที่ Python ยอมแต่โหมด u ของ JS ไม่ยอม (เช่น \') → ตัวอักษรเฉย ๆ
        continue;
      }
      if (c === "[" && !inClass) inClass = true;
      else if (c === "]" && inClass) inClass = false;
      out += c;
    }
    return new RegExp(out, flags + "u");
  }
  const rxI = (p) => pyRe(p, "i");
  const rx = (p) => pyRe(p, "");

  function create(D) {
    const T = D.topics.map((t) => Object.assign({}, t, { re: rxI(t.rx) }));
    const BY = Object.fromEntries(T.map((t) => [t.id, t]));
    const R = D.rx;
    const COMPLEX = rxI(R.complex), QUESTION = rxI(R.question);
    // v10: คำถามชา/การเสิร์ฟ → agent (เหมือน quick_answers.NOT_LOCAL) · data.json เก่าไม่มี = ไม่กรอง
    const NOT_LOCAL = R.not_local ? rxI(R.not_local) : null, COFFEE_WORD = R.coffee_word ? rxI(R.coffee_word) : null;
    const COFFEE_AMT = rxI(R.coffee_amt), WATER_AMT = rxI(R.water_amt), YIELD_AMT = rxI(R.yield_amt);
    const ANY_G = rxI(R.any_g), ANY_ML = rxI(R.any_ml), CUPS = rxI(R.cups), PER_CUP = rxI(R.per_cup);
    const WANT_COFFEE = rxI(R.want_coffee), SHOT_N = rxI(R.shot_n), DOUBLE = rxI(R.double);
    const CONC = rxI(R.conc), DILUTE = rxI(R.dilute);
    const VARIANT = Object.entries(R.variant).map(([k, p]) => [k, rxI(p)]);
    const GLOSSARY = D.glossary.map(([p, th]) => [rxI(p), th]);
    const SHOTS = new Set(D.shots);
    const RATIO_IDS = Object.keys(D.ratios);   // ลำดับเดียวกับ dict ของ Python
    const flavorRe = Object.fromEntries(Object.keys(D.flavor_cat).map(
      (n) => [n, new RegExp(`(?<![A-Za-z])${escapeRe(n)}(?![A-Za-z])`)]));

    const related = (t, lang) => t.related.filter((id) => BY[id] && BY[id].ask && BY[id].ask[lang])
      .map((id) => BY[id].ask[lang]);

    // ------------------------------------------------------------ เครื่องคิดสูตรชง (quick_answers.brew_calc)
    function special(text, lang) {
      const k = D.calc[lang];
      let m;
      if (BY.coldbrew.re.test(text) && (m = text.match(CONC)) && DILUTE.test(text)) {
        const c = fl(m[1]) * (m[2] ? 1000 : 1);
        if (!(c > 0 && c <= 20000)) return null;
        const w = rng(c / 2, c, "ml"), t = BY.coldbrew;
        return { kind: "calc", id: "coldbrew-dilute", title: format(k.dil_title, { c: r(c), w }),
          lines: [format(k.dil_eq, { c: r(c), w, t: rng(c * 1.5, c * 2, "ml") }), t.lines[lang][t.lines[lang].length - 1]],
          sources: t.labels.slice(), related: related(t, lang) };
      }
      if (BY.turkish.re.test(text)) {
        const cups = text.match(CUPS), vol = text.match(ANY_ML), pre = [];
        let n;
        if (cups) n = parseInt(cups[1], 10);
        else if (vol) {
          const w = first(vol) * (vol[2] ? 1000 : 1);
          n = Math.max(1, roundHalfEven(w / D.cup_ml.turkish));
          pre.push(format(k.tk_cups, { w: r(w), n }));
        } else return null;
        if (!(n > 0 && n <= 50)) return null;
        const t = BY.turkish, c = rng(n * D.turkish_g, n * D.turkish_g, "g");
        return { kind: "calc", id: "turkish", title: format(k.tk_title, { n, w: r(n * D.cup_ml.turkish), c }),
          lines: pre.concat([format(k.tk_eq, { n, c })], t.lines[lang].filter((ln) => !ln.includes("7 g"))),
          sources: t.labels.slice(), related: related(t, lang) };
      }
      return null;
    }

    function brewCalc(text, lang) {
      const sp = special(text, lang);
      if (sp) return sp;
      let method = RATIO_IDS.find((id) => BY[id] && BY[id].re.test(text));
      if (!method) {
        const nr = D.no_ratio.find((id) => BY[id].re.test(text));
        if (nr && (ANY_G.test(text) || ANY_ML.test(text))) {
          const t = BY[nr];
          return { kind: "local", id: nr, title: t.title[lang],
            lines: [format(D.calc[lang].noratio, { m: t.title[lang] })].concat(t.lines[lang]),
            sources: t.labels.slice(), related: related(t, lang) };
        }
        return null;
      }
      if (method === "espresso") method = (VARIANT.find(([, re]) => re.test(text)) || ["espresso"])[0];
      const k = D.calc[lang];
      const topic = BY[SHOTS.has(method) ? "espresso" : method];
      const [nameTh, nameEn, lo, hi] = D.ratios[method];
      const name = lang === "th" ? nameTh : nameEn;
      const rTxt = `1:${r(lo)}` + (hi === lo ? "" : hi === null ? ` ${k.at_least}` : `–1:${r(hi)}`);
      const rEq = hi === lo ? r(lo) : hi === null ? `≥ ${r(lo)}` : `${r(lo)}–${r(hi)}`;
      const hi_ = hi !== null ? hi : lo;
      const more = hi === null ? ` ${k.at_least}` : "";

      const pre = [];
      let coffee = null, yld = null, water = null, m;
      const cups = text.match(CUPS), per = text.match(PER_CUP);
      if (cups && per) {
        const n = parseInt(cups[1], 10), v = first(per);
        water = n * v;
        pre.push(format(k.cups, { n, v: r(v), w: r(water) }));
      } else if (cups && method in D.cup_ml && !ANY_G.test(text) && !ANY_ML.test(text)) {
        const n = parseInt(cups[1], 10), v = D.cup_ml[method];
        water = n * v;
        pre.push(format(k.cupstd, { n, v, w: r(water) }));
      } else if (SHOTS.has(method) && !ANY_G.test(text) && !ANY_ML.test(text) &&
                 ((m = text.match(SHOT_N)) || DOUBLE.test(text))) {
        const n = m ? parseInt(m[1], 10) : 2;
        coffee = n * D.shot_g;
        pre.push(format(k.shots, { n, c: r(coffee) }));
      } else if (SHOTS.has(method) && (m = text.match(YIELD_AMT) || text.match(WATER_AMT))) {
        yld = first(m);
      } else if ((m = text.match(COFFEE_AMT))) {
        coffee = first(m);
      } else if ((m = text.match(WATER_AMT))) {
        water = first(m);
      } else if ((m = text.match(ANY_ML))) {
        water = first(m) * (m[2] ? 1000 : 1);
      } else if ((m = text.match(ANY_G)) && (SHOTS.has(method) || !WANT_COFFEE.test(text))) {
        coffee = first(m);
      } else if (cups) {
        return { kind: "local", id: topic.id, title: topic.title[lang],
          lines: [k.cuphint].concat(topic.lines[lang]), sources: topic.labels.slice(), related: related(topic, lang) };
      } else return null;
      if (SHOTS.has(method) && coffee === null && yld === null && water !== null) { yld = water; water = null; }

      const amount = [coffee, yld, water].find((x) => x !== null);
      if (!(amount > 0 && amount <= 20000)) return null;
      let title, body;
      if (SHOTS.has(method)) {
        let cTxt, outTxt, eq;
        if (coffee !== null) {
          cTxt = rng(coffee, coffee, "g"); outTxt = rng(coffee * lo, coffee * hi_, "g") + more;
          eq = format(k.eq_y, { r: rEq, work: `${r(coffee)} × ${hi === null ? r(lo) : rEq} = ${outTxt}` });
        } else {
          cTxt = rng(yld / hi_, yld / lo, "g"); outTxt = rng(yld, yld, "g");
          if (hi === null) cTxt = `≤ ${r(yld / lo)} g`;
          eq = format(k.eq_d, { r: rEq, work: `${r(yld)} ÷ ${hi === null ? r(lo) : rEq} = ${cTxt}` });
        }
        title = format(k.shot, { m: name, c: cTxt, w: outTxt });
        body = [eq, k.shotfix].concat(topic.lines[lang].filter((ln) => ln.includes("→") && !ln.includes("1:")).slice(0, 1));
      } else {
        let cTxt, wTxt, eq;
        if (coffee !== null) {
          cTxt = rng(coffee, coffee, "g"); wTxt = rng(coffee * lo, coffee * hi_, "g");
          eq = format(k.eq_w, { r: rEq, work: `${r(coffee)} × ${rEq} = ${wTxt}` });
        } else {
          cTxt = rng(water / hi_, water / lo, "g"); wTxt = rng(water, water, "ml");
          eq = format(k.eq_c, { r: rEq, work: `${r(water)} ÷ ${rEq} = ${cTxt}` });
        }
        title = format(k.title, { m: name, c: cTxt, w: wTxt });
        let rest = topic.lines[lang].filter((ln) => !/1:\d/.test(ln));
        if (method === "pourover") {
          const cMid = coffee !== null ? coffee : water / ((lo + hi_) / 2);
          rest = rest.map((ln) => (ln.toLowerCase().startsWith("bloom") ? format(k.bloom, { c: r(cMid), b: r(2 * cMid) }) : ln));
        }
        body = [eq].concat(rest.slice(0, 4));
      }
      return { kind: "calc", id: method, title, lines: pre.concat(body, [format(k.assume, { r: rTxt })]),
        sources: topic.labels.slice(), related: related(topic, lang) };
    }

    // ------------------------------------------------------------ จับคู่ คั่ว × เมนู × เมล็ด (pairings.py)
    const PD = D.pairings || null;
    const PR = PD ? Object.fromEntries(PD.roasts.map((x) => [x.id, x])) : {};
    const PB = PD ? Object.fromEntries(PD.beans.map((x) => [x.id, x])) : {};
    const PM = PD ? Object.fromEntries(PD.menus.map((x) => [x.id, x])) : {};
    const PTAB = { R: PR, B: PB, M: PM };
    const PRX = PD ? Object.fromEntries(Object.entries(PD.rx).map(([k, p]) => [k, rxI(p)])) : {};
    const ATTRS = ["acidity", "body", "sweetness"];
    const latin = (ch) => (ch >= "a" && ch <= "z") || (ch >= "0" && ch <= "9");

    function pFind(text) {
      const s = text.toLowerCase();
      const taken = new Array(s.length).fill(false);
      let hits = [];
      for (const [alias, kind, id, weak] of PD.entries) {
        let start = 0;
        const lat = [...alias].some(latin);
        for (;;) {
          const i = s.indexOf(alias, start);
          if (i < 0) break;
          const j = i + alias.length;
          start = i + 1;
          if (lat && ((i > 0 && latin(s[i - 1])) || (j < s.length && latin(s[j])))) continue;
          if (taken.slice(i, j).some(Boolean)) continue;
          for (let k = i; k < j; k++) taken[k] = true;
          hits.push([i, kind, id, weak]);
        }
      }
      const cmp = (a, b) => (a < b ? -1 : a > b ? 1 : 0);
      hits.sort((a, b) => a[0] - b[0] || cmp(a[1], b[1]) || cmp(a[2], b[2]) || (a[3] - b[3]));
      if (hits.some((h) => h[3]) && hits.some((h) => h[1] === "bean" && !h[3]))
        hits = hits.filter((h) => !(h[1] === "bean" && h[3]));
      const out = { roast: [], bean: [], menu: [] };
      for (const [, kind, id] of hits) if (!out[kind].includes(id)) out[kind].push(id);
      return out;
    }
    const clamp = (x) => Math.max(1, Math.min(5, x));
    function afterRoast(b, rid) {
      const d = PR[rid].d || {};
      return Object.fromEntries(ATTRS.map((a) => [a, clamp(b[a] + (d[a] || 0))]));
    }
    function pScore(rid, mid, bid) {
      const m = PM[mid], b = PB[bid];
      if (rid === "green" || mid === "green-coffee-drink") {
        const ok = rid === "green" && mid === "green-coffee-drink";
        return { verdict: ok ? "ok" : (rid === "green" ? "green" : "no"), sm: ok ? 2 : 0, sb: 0, fit: 0, total: ok ? 4 : 0, adj: {} };
      }
      const sm = m.roast_best.includes(rid) ? 2 : m.roast_ok.includes(rid) ? 1 : 0;
      const sb = b.roast_best.includes(rid) ? 2 : b.roast_ok.includes(rid) ? 1 : 0;
      const adj = afterRoast(b, rid);
      const fit = ATTRS.filter((a) => m.want[a][0] <= adj[a] && adj[a] <= m.want[a][1]).length;
      const total = 2 * sm + 2 * sb + fit;
      const verdict = sm === 0 || sb === 0 || fit < 2 ? "no" : total >= 8 ? "best" : total >= 5 ? "ok" : "no";
      return { verdict, sm, sb, fit, total, adj };
    }
    const byTotal = (rows) => rows.sort((a, b) => b[0].total - a[0].total || a[1] - b[1]).map((r) => [r[2], r[0]]);
    const rankBeans = (mid, rid) => byTotal(PD.beans.map((b, i) => [pScore(rid, mid, b.id), i, b.id]));
    const bestRoast = (mid, bid) => byTotal(PD.roasts.map((r, i) => [r, i]).filter(([r]) => r.id !== "green")
      .map(([r, i]) => [pScore(r.id, mid, bid), i, r.id]));
    const menusFor = (bid, rid) => byTotal(PD.menus.map((m, i) => [m, i]).filter(([m]) => m.id !== "green-coffee-drink")
      .map(([m, i]) => [rid ? pScore(rid, m.id, bid) : bestRoast(m.id, bid)[0][1], i, m.id]));

    const pT = (lang) => PD.T[lang];
    const names = (ids, table, lang, limit) => ids.slice(0, limit).map((i) => PTAB[table][i][lang]).join(pT(lang).sep) || pT(lang).none;
    const shortRoast = (r, lang) => (lang === "th" ? r[lang].split(" (")[0] : r[lang]);
    const roastList = (ids, lang) => ids.map((i) => shortRoast(PR[i], lang)).join(pT(lang).sep);
    function beanLists(mid, rid) {
      const ranked = rankBeans(mid, rid);
      return [ranked.filter(([, s]) => s.verdict === "best").map(([b]) => b).slice(0, 6),
        ranked.filter(([, s]) => s.verdict === "ok").map(([b]) => b).slice(0, 4),
        ranked.slice().reverse().filter(([, s]) => s.verdict === "no").map(([b]) => b).slice(0, 3)];
    }
    function want(m, a, lang) {
      const [lo, hi] = m.want[a], lv = PD.LEVEL[lang];
      return lo === hi ? lv[lo] : format(pT(lang).range, { a: lv[lo], b: lv[hi] });
    }
    function reasons(rid, mid, bid, lang) {
      const t = pT(lang), m = PM[mid], b = PB[bid];
      if (rid === "green") return [t.green];
      const s = pScore(rid, mid, bid);
      const out = [format(t[`r_menu${s.sm}`], { menu: m[lang], list: roastList(m.roast_best, lang) }),
        format(t[`r_bean${s.sb}`], { bean: b[lang], list: roastList(b.roast_best, lang) })];
      for (const a of ATTRS) {
        const v = s.adj[a], ok = m.want[a][0] <= v && v <= m.want[a][1];
        out.push(format(t[ok ? "r_attr_ok" : "r_attr_bad"], { attr: PD.ATTR_NAME[lang][a], lv: PD.LEVEL[lang][v], want: want(m, a, lang) }));
      }
      return out;
    }
    const card = (id, title, lines, sources, lang) => ({ kind: "local", id: `pair:${id}`, title,
      lines: lines.concat([pT(lang).src_note]), sources, related: [] });
    const L = PD ? PD.labels : {};
    const menuLabel = (mid) => L.menu[mid], beanLabel = (bid) => L.bean[bid], roastLabel = (rid) => L.roast[rid];

    function cardMenuRoast(mid, rid, lang) {
      const t = pT(lang), m = PM[mid], r = PR[rid];
      const title = format(t.t_menu_roast, { menu: m[lang], roast: r[lang] });
      if (rid === "green" && mid !== "green-coffee-drink") return card(`${mid}+${rid}`, title, [t.green], [menuLabel(mid), roastLabel(rid)], lang);
      const sm = m.roast_best.includes(rid) ? 2 : m.roast_ok.includes(rid) ? 1 : 0;
      const [best, ok, avoid] = beanLists(mid, rid);
      const lines = [format(t.roast_for_menu, { menu: m[lang], v: PD.VERDICT[lang][sm === 2 ? "best" : sm === 1 ? "ok" : "no"] })];
      if (sm === 0) lines.push(format(t.r_menu0, { menu: m[lang], list: roastList(m.roast_best, lang) }));
      lines.push(format(t.best_beans, { list: names(best, "B", lang, 6) }));
      if (ok.length) lines.push(format(t.ok_beans, { list: names(ok, "B", lang, 4) }));
      if (avoid.length) lines.push(format(t.avoid_beans, { list: names(avoid, "B", lang, 3) }));
      lines.push(format(t.why, { why: m[`why_${lang}`] }));
      return card(`${mid}+${rid}`, title, lines, [menuLabel(mid), roastLabel(rid), L.rule], lang);
    }
    function cardTriple(mid, rid, bid, lang) {
      const t = pT(lang), m = PM[mid], r = PR[rid], b = PB[bid];
      const s = pScore(rid, mid, bid);
      const lines = [PD.VERDICT[lang][s.verdict]].concat(reasons(rid, mid, bid, lang));
      if (s.verdict !== "best") {
        const top = bestRoast(mid, bid).filter(([, sc]) => sc.verdict === "best").map(([x]) => x).slice(0, 2);
        if (top.length) lines.push(format(t.roasts_best, { list: roastList(top, lang) }));
      }
      lines.push(format(t.why, { why: m[`why_${lang}`] }));
      return card(`${mid}+${rid}+${bid}`, format(t.t_triple, { bean: b[lang], roast: r[lang], menu: m[lang] }),
        lines, [menuLabel(mid), beanLabel(bid), roastLabel(rid), L.rule], lang);
    }
    function cardPair(mid, bid, lang) {
      const t = pT(lang), m = PM[mid], b = PB[bid];
      const ranked = bestRoast(mid, bid);
      let lines = ranked.filter(([, s]) => s.verdict !== "no")
        .map(([rid, s]) => format(t.per_roast, { roast: shortRoast(PR[rid], lang), v: PD.VERDICT[lang][s.verdict] })).slice(0, 4);
      if (!lines.length) {
        const alt = rankBeans(mid, m.roast_best[0]).filter(([, s]) => s.verdict === "best").map(([x]) => x).slice(0, 4);
        lines = [PD.VERDICT[lang].no, format(t.r_bean_menu0, { bean: b[lang], menu: m[lang] }),
          format(t.closest, { roast: shortRoast(PR[ranked[0][0]], lang) })]
          .concat(reasons(ranked[0][0], mid, bid, lang).map((x) => "· " + x))
          .concat(alt.length ? [format(t.alt, { menu: m[lang], list: names(alt, "B", lang, 4) })] : []);
      }
      lines.push(format(t.why, { why: m[`why_${lang}`] }));
      return card(`${mid}+${bid}`, format(t.t_pair, { bean: b[lang], menu: m[lang] }), lines, [menuLabel(mid), beanLabel(bid), L.rule], lang);
    }
    function menusLines(bid, rid, lang) {
      const t = pT(lang), ranked = menusFor(bid, rid);
      const best = ranked.filter(([, s]) => s.verdict === "best").map(([x]) => x);
      const ok = ranked.filter(([, s]) => s.verdict === "ok").map(([x]) => x);
      const avoid = ranked.slice().reverse().filter(([, s]) => s.verdict === "no").map(([x]) => x);
      const out = [format(t.menus_best, { list: names(best, "M", lang, 10) })];
      if (ok.length) out.push(format(t.menus_ok, { list: names(ok, "M", lang, 5) }));
      if (avoid.length) out.push(format(t.menus_avoid, { list: names(avoid, "M", lang, 4) }));
      return out;
    }
    function cardBeanRoast(bid, rid, lang) {
      const t = pT(lang), b = PB[bid], r = PR[rid];
      let lines;
      if (rid === "green") lines = [t.green];
      else {
        const sb = b.roast_best.includes(rid) ? 2 : b.roast_ok.includes(rid) ? 1 : 0;
        lines = [format(t[`r_bean${sb}`], { bean: b[lang], list: roastList(b.roast_best, lang) })].concat(menusLines(bid, rid, lang));
      }
      return card(`${bid}+${rid}`, format(t.t_bean_roast, { bean: b[lang], roast: r[lang] }), lines, [beanLabel(bid), roastLabel(rid), L.rule], lang);
    }
    function profile(b, lang) {
      const t = pT(lang);
      const attrs = [...ATTRS, "complexity"].map((a) => `${PD.ATTR_NAME[lang][a]}${lang === "th" ? "" : " "}${PD.LEVEL[lang][b[a]]}`).join(t.sep);
      return format(t.profile, { kind: PD.KIND[lang][b.kind], attrs });
    }
    const IMG = PD ? PD.IMG || {} : {};
    const lookLine = (id, lang) => (IMG[id] && IMG[id][`look_${lang}`] ? [format(pT(lang).look, { look: IMG[id][`look_${lang}`] })] : []);
    function cardLook(kind, id, lang) {
      const it = IMG[id];
      if (!it || !it[`look_${lang}`]) return null;
      const t = pT(lang), x = kind === "menu" ? PM[id] : PB[id];
      const lines = [it[`look_${lang}`],
        it.file && it[`subject_${lang}`] ? format(t.photo, { subject: it[`subject_${lang}`] }) : format(t.no_photo, { reason: (it.reason || "—").split(" (")[0] }),
        kind === "menu" ? x[`recipe_${lang}`] : x[`note_${lang}`]];
      return card(`look:${id}`, format(t.t_look, { name: x[lang] }), lines, [kind === "menu" ? menuLabel(id) : beanLabel(id)], lang);
    }
    // รูปที่แนบกับคำตอบ (pairings.images_for)
    let labelId = null;
    function answerIds(question, cardObj, sources, limit = 3) {
      if (!PD) return [];
      let ids = [];
      const cid = (cardObj && cardObj.id) || "";
      if (cid.startsWith("pair:")) {
        const rest = cid.slice(5);
        if (rest.startsWith("flavor:")) {
          const fl = rest.slice(7);
          ids = ids.concat(PD.beans.filter((b) => b.flavors.includes(fl)).map((b) => b.id).slice(0, limit));
        } else ids = ids.concat((rest.startsWith("look:") ? rest.slice(5) : rest).split("+").filter((x) => PM[x] || PB[x]));
      } else if (!cardObj) {
        const f = pFind(question);
        if (f.menu.length || f.bean.length) return [...new Set(f.menu.concat(f.bean))];   // คำถามระบุชื่อ → แนบเฉพาะที่ถาม
      }
      if (!labelId) labelId = new Map([...PD.menus.map((m) => [menuLabel(m.id), m.id]), ...PD.beans.map((b) => [beanLabel(b.id), b.id])]);
      const found = (sources || []).filter((sl) => labelId.has(sl)).map((sl) => labelId.get(sl));
      ids = ids.concat(cardObj ? found : found.slice(0, 1));
      return [...new Set(ids)];
    }
    // World Coffee Research สงวนลิขสิทธิ์รูป → ลิงก์ให้เปิดดูที่เว็บเจ้าของ (pairings.photo_links)
    function photoLinks(ids, limit = 2) {
      const out = [];
      for (const i of ids) {
        const mp = IMG[i] && IMG[i].more_photos, x = PM[i] || PB[i];
        if (mp && x) out.push({ id: i, name_th: x.th, name_en: x.en, site: mp.site, url: mp.url });
        if (out.length >= limit) break;
      }
      return out;
    }
    function imagesFor(question, cardObj, sources, limit = 3) {
      if (!PD || !Object.keys(IMG).length) return [];
      const out = [], seen = new Set();
      for (const i of answerIds(question, cardObj, sources, limit)) {
        const it = IMG[i];
        if (seen.has(i) || !it || !it.file) continue;
        seen.add(i);
        out.push({ id: i, kind: it.kind, file: it.file, width: it.width ?? null, height: it.height ?? null,
          subject_th: it.subject_th || "", subject_en: it.subject_en || "", credit: it.credit || "", license: it.license || "",
          license_url: it.license_url ?? null, source_page: it.source_page || "" });
        if (out.length >= limit) break;
      }
      return out;
    }
    function cardBean(bid, lang) {
      const t = pT(lang), b = PB[bid];
      const lines = [b[`note_${lang}`], ...lookLine(bid, lang), profile(b, lang), format(t.flavors, { list: b.flavors.join(", ") }),
        format(t.roasts_best, { list: roastList(b.roast_best, lang) })].concat(menusLines(bid, null, lang).slice(0, 2));
      return card(bid, format(t.t_bean, { bean: b[lang] }), lines, [beanLabel(bid), L.rule], lang);
    }
    function cardMenu(mid, lang) {
      const t = pT(lang), m = PM[mid];
      const rs = (ids) => roastList(ids, lang) || t.none;
      const lines = [m[`recipe_${lang}`], ...lookLine(mid, lang), format(t.roasts_best, { list: rs(m.roast_best) }), format(t.roasts_ok, { list: rs(m.roast_ok) })];
      for (const rid of m.roast_best.slice(0, 2)) {
        const [best] = beanLists(mid, rid);
        lines.push(format(t.per_roast, { roast: shortRoast(PR[rid], lang), v: names(best, "B", lang, 5) }));
      }
      lines.push(format(t.why, { why: m[`why_${lang}`] }));
      return card(mid, format(t.t_menu, { menu: m[lang] }), lines, [menuLabel(mid), L.rule], lang);
    }
    function cardRoast(rid, lang) {
      const t = pT(lang), r = PR[rid];
      const menus = PD.menus.filter((m) => m.roast_best.includes(rid)).map((m) => m.id);
      const beans = PD.beans.filter((b) => b.roast_best.includes(rid)).map((b) => b.id);
      const lines = [r[`note_${lang}`], format(t.menus_best, { list: names(menus, "M", lang, 10) }),
        format(t.best_beans, { list: names(beans, "B", lang, 10) })];
      return card(rid, format(t.t_roast, { roast: r[lang] }), lines, [roastLabel(rid), L.rule], lang);
    }
    function cardFlavor(flavor, cat, lang) {
      const t = pT(lang);
      const beans = PD.beans.filter((b) => b.flavors.includes(flavor)).map((b) => b.id);
      const lines = [format(t.best_beans, { list: names(beans, "B", lang, 10) })];
      for (const bid of beans.slice(0, 3)) {
        const b = PB[bid];
        lines.push(`${b[lang]}: ` + format(t.roasts_best, { list: roastList(b.roast_best, lang) }));
      }
      return card(`flavor:${flavor}`, format(t.t_flavor, { flavor }), lines, [L.flavor[cat]], lang);
    }
    const flavorOrder = Object.entries(D.flavor_cat).sort((a, b) => b[0].length - a[0].length || (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0))
      .map(([n, cat]) => [n, cat, new RegExp(`(?<![A-Za-z])${escapeRe(n)}(?![A-Za-z])`, "i")]);
    // ------------------------------------------------------------ รายการ (pairings.catalog) "มีเมนูไหนบ้าง"
    const CAT = PD && PD.CAT;
    const CRX = CAT ? Object.fromEntries(["list_q", "menu_s", "variety_s", "origin_s", "no_milk", "iced", "hot"].map((k) => [k, rxI(CAT[k])])) : {};
    const CMIX = CAT ? CAT.mix.map(([p, vals]) => [rxI(p), vals]) : [];
    const CSP = CAT ? CAT.species.map(([sp, p]) => [sp, rxI(p)]) : [];
    const cap = (x) => x.charAt(0).toUpperCase() + x.slice(1);
    function catalog(text, lang) {
      if (!CAT || !CAT.T[lang] || PRX.block.test(text)) return null;
      const t = CAT.T[lang], f = pFind(text);
      const sp = CSP.filter(([, rx]) => rx.test(text)).map(([x]) => x);
      const named = [...f.menu, ...f.roast, ...f.bean.filter((b) => !sp.includes(b))];
      if (named.length) return null;
      const isList = CRX.list_q.test(text);
      if (CRX.menu_s.test(text) || (isList && (CRX.no_milk.test(text) || CMIX.some(([rx]) => rx.test(text)))
                                    && !CRX.variety_s.test(text) && !CRX.origin_s.test(text))) {
        const noMilk = CRX.no_milk.test(text);
        let mix = null;
        if (!noMilk) for (const [rx, vals] of CMIX) if (rx.test(text)) { mix = vals; break; }
        const iced = CRX.iced.test(text), hot = CRX.hot.test(text);
        const low = text.trim().toLowerCase();
        if (!(isList || ["เมนู", "menu", "drinks"].some((p) => low.startsWith(p)))) return null;
        if (!(isList || noMilk || mix || iced !== hot)) return null;
        const milky = ["milk", "cream", "condensed-milk"];
        let ms = PD.menus.filter((m) => (!noMilk || !m.mix.some((x) => milky.includes(x))) && (!mix || m.mix.some((x) => mix.includes(x))));
        if (iced !== hot) ms = ms.filter((m) => m.temp === (iced ? "iced" : "hot") || m.temp === "both");
        let fl = "";
        if (noMilk) fl += t.f_nomilk;
        else if (mix) fl += mix[0] === "milk" ? t.f_milk : format(t.f_with, { x: t.x[mix[0]] });
        if (iced !== hot) fl += iced ? t.f_iced : t.f_hot;
        if (!ms.length) return { kind: "local", id: "cat:menu", title: format(t.t_menu, { f: fl, n: 0 }), lines: [t.none_found], sources: [], related: [] };
        const lines = [];
        for (const k of ["hot", "iced", "both"]) {
          const names = ms.filter((m) => m.temp === k).map((m) => m[lang]);
          if (names.length) lines.push(`${t[k]} (${names.length}): ` + names.join(", "));
        }
        lines.push(format(t.note, { ex: ms[0][lang] }));
        return { kind: "local", id: "cat:menu", title: format(t.t_menu, { f: fl, n: ms.length }), lines,
          sources: ms.slice(0, 3).map((m) => PD.labels.menu[m.id]),
          related: [format(t.ask_roast, { x: ms[0][lang] }), format(t.ask_roast, { x: ms[ms.length - 1][lang] })] };
      }
      const wantOri = CRX.origin_s.test(text), wantVar = CRX.variety_s.test(text);
      if (!isList || !(wantOri || wantVar || sp.length)) return null;
      const kind = wantOri ? "origin" : "variety";
      const bs = PD.beans.filter((b) => b.kind === kind && (!sp.length || sp.includes(b.species)));
      if (!bs.length) return null;
      const fl = sp.length ? format(t.f_sp, { x: sp.map(cap).join(", ") }) : "";
      const lines = [bs.map((b) => b[lang]).join(", ")];
      if (kind === "variety") {
        const nOri = PD.beans.filter((b) => b.kind === "origin" && (!sp.length || sp.includes(b.species))).length;
        if (nOri) lines.push(format(t.more_var, { n: nOri }));
      }
      lines.push(format(t.note, { ex: bs[0][lang] }));
      return { kind: "local", id: `cat:${kind}`, title: format(t[kind === "variety" ? "t_var" : "t_ori"], { f: fl, n: bs.length }), lines,
        sources: bs.slice(0, 3).map((b) => PD.labels.bean[b.id]),
        related: [format(t.ask_menu, { x: bs[0][lang] }), format(t.ask_roast, { x: bs[bs.length > 1 ? 1 : 0][lang] })] };
    }
    function pairAnswer(text, lang, stage) {
      if (!PD || !PD.T[lang] || PRX.block.test(text)) return null;
      const f = pFind(text);
      if (f.menu.length > 1 || f.roast.length > 1 || f.bean.length > 1) return null;
      const m = f.menu[0] || null, r = f.roast[0] || null, b = f.bean[0] || null;
      const wantBean = PRX.bean_q.test(text), wantRoast = PRX.roast_q.test(text);
      const wantMenu = PRX.menu_q.test(text), wantFit = PRX.fit_q.test(text);
      if (stage === "early") {
        if (PRX.look_q.test(text) && !r && !!m !== !!b) {
          const c = cardLook(m ? "menu" : "bean", m || b, lang);
          if (c) return c;
        }
        if (m && r && b) return cardTriple(m, r, b, lang);
        if (m && r) return cardMenuRoast(m, r, lang);
        if (m && b) return cardPair(m, b, lang);
        if (b && r && (wantMenu || wantFit)) return cardBeanRoast(b, r, lang);
        if (m && (wantBean || wantRoast)) return cardMenu(m, lang);
        if (b && !m && !r && (wantMenu || wantRoast)) return cardBean(b, lang);
        if (r && !m && !b && (wantMenu || wantBean)) return cardRoast(r, lang);
        return null;
      }
      if (b && !m && !r && (wantMenu || wantRoast || wantFit || PRX.flavor_q.test(text))) return cardBean(b, lang);
      if (!(m || r || b) && wantBean)
        for (const [n, cat, re] of flavorOrder)
          if (PD.good_flavors.includes(n) && re.test(text)) return cardFlavor(n, cat, lang);
      return null;
    }

    // ------------------------------------------------------------ v8 ตอบ 2 จังหวะ (verdict.py) — ต้องตรงกับ Python ทุกข้อ
    const VD = D.verdict || null;
    const VRX = VD ? Object.fromEntries(Object.entries(VD.rx).map(([k, p]) => [k, rxI(p)])) : {};
    const VLINE = VD ? rxI(VD.vline) : null, ST_NO = VD ? rxI(VD.stance_no) : null, ST_YES = VD ? rxI(VD.stance_yes) : null;
    const FIRST_SPLIT = VD ? pyRe(VD.first_split, "") : null;
    const VYES = new Set(VD ? VD.yes : []), VNO = new Set(VD ? VD.no : []);
    const vT = (lang) => VD.T[lang in VD.T ? lang : "en"];
    const vlg = (lang) => (VD && lang in VD.T ? lang : "en");

    function classify(text) {
      const t = collapse(text);
      const closed = VRX.closed.test(t) && !VRX.wh.test(t);
      return { type: closed ? "closed" : "open", reason: VRX.reason.test(t), negated: VRX.negated.test(t) };
    }
    function otherFamily(text, bid) {
      const s = text.toLowerCase(), full = (PB[bid].th + " " + PB[bid].en).toLowerCase();
      return PD.entries.some(([alias, , , weak]) => weak && s.includes(alias) && !full.includes(alias));
    }
    function contested(bean, menu, roast) {
      const have = { bean, menu, roast };
      for (const rule of VD.contested || []) {
        const dims = ["bean", "menu", "roast"].filter((k) => k in rule);
        if (dims.length && dims.every((k) => rule[k].includes(have[k]))) return rule;
      }
      return null;
    }
    function weakIds(text) {
      const s = text.toLowerCase(), out = new Set();
      for (const [alias, , id, weak] of PD.entries) if (weak && s.includes(alias)) out.add(id);
      return out;
    }
    function trust(...items) {
      const vals = items.filter((x) => x != null).map((x) => Math.min(1, (x.sources || []).length / 2));
      return vals.length ? pyRound(vals.reduce((a, b) => a + b, 0) / vals.length, 3) : 0;
    }
    function margin(sc) {
      if (sc.verdict === "green" || sc.sm === 0 || sc.sb === 0) return 1;
      if (sc.fit < 2) return pyRound((2 - sc.fit) / 2, 3);
      return pyRound(Math.min(1, Math.abs(sc.total - 4.5) / 6.5), 3);
    }
    function vFields(fx, lang) {
      const t = VD.T[lang], out = {};
      const name = (tbl, id) => PTAB[tbl][id][lang].split(" (")[0];
      if (fx.bean) out[t.field.bean] = name("B", fx.bean);
      if (fx.menu) out[t.field.menu] = name("M", fx.menu);
      if (fx.roast) out[t.field.roast] = name("R", fx.roast);
      if (fx.best_roast) out[t.field[VNO.has(fx.stance) ? "near_roast" : "best_roast"]] = name("R", fx.best_roast);
      const v = PD.VERDICT[lang][fx.stance], sp = v.indexOf(" ");
      out[t.field.result] = sp < 0 ? v : v.slice(sp + 1);
      return out;
    }
    function facts(text, lang = "th") {
      if (!PD) return null;
      const f = pFind(text);
      const ms = f.menu, rs = f.roast, bs = f.bean;
      let many = ms.length > 1 || rs.length > 1 || bs.length > 1;
      const m = ms[0] || null, r = rs[0] || null, b = bs[0] || null;
      if ([m, r, b].filter((x) => x !== null).length < 2) return null;
      const lg = vlg(lang);
      const wk = weakIds(text);
      const weak = [m, r, b].some((x) => x && wk.has(x));
      if (b && !weak && otherFamily(text, b)) many = true;      // "เคนยากับเอธิโอเปีย" = 2 เมล็ด (verdict._other_family)
      let s = weak ? 0.6 : 1.0;
      if (many) s = 0.3;
      const menu = m ? PM[m] : null, bean = b ? PB[b] : null;
      const out = { bean: b, menu: m, roast: r, best_roast: null, conflict: "", contested: "" };
      const rule = contested(b, m, r);
      if (rule) out.contested = rule[`why_${lg}`] || rule.why_en || "";
      let stance, mg;
      if (m && b) {
        let sc;
        if (r) sc = pScore(r, m, b);
        else [out.best_roast, sc] = bestRoast(m, b)[0];
        stance = sc.verdict; mg = margin(sc);
        if (sc.verdict === "no" && sc.sm === 2 && sc.sb === 2) out.conflict = VD.T[lg].conflict_lists;
      } else if (m && r) {
        let sm = menu.roast_best.includes(r) ? 2 : menu.roast_ok.includes(r) ? 1 : 0;
        if (r === "green" || m === "green-coffee-drink") sm = r === "green" && m === "green-coffee-drink" ? 2 : 0;
        stance = { 2: "best", 1: "ok", 0: r === "green" ? "green" : "no" }[sm];
        mg = { 2: 1.0, 1: 0.5, 0: 0.8 }[sm];
      } else if (r === "green") {
        stance = "green"; mg = 1.0;
      } else {
        const sb = bean.roast_best.includes(r) ? 2 : bean.roast_ok.includes(r) ? 1 : 0;
        stance = { 2: "best", 1: "ok", 0: "no" }[sb];
        mg = { 2: 1.0, 1: 0.5, 0: 0.8 }[sb];
      }
      Object.assign(out, { stance, s, margin: mg, m: 1.0, t: trust(menu, bean), clear: !many && !weak });
      out.fields = vFields(out, lg);
      out.sources = [...(m ? [menuLabel(m)] : []), ...(b ? [beanLabel(b)] : []), ...(r ? [roastLabel(r)] : []), L.rule];
      return out;
    }
    function confidence(s, mg, m, t, w) {
      w = w || VD.W.w;
      return pyRound(w[0] * s + w[1] * mg + w[2] * m + w[3] * t, 4);
    }
    function gate(fx, knownLabels, tau) {
      tau = tau == null ? VD.W.tau : tau;
      if (!fx) return { pass: false, conf: 0, tau, fail: ["none"] };
      const conf = confidence(fx.s, fx.margin, fx.m, fx.t);
      const known = knownLabels == null ? null : (knownLabels instanceof Set ? knownLabels : new Set(knownLabels));
      const fresh = known === null || fx.sources.filter((lb) => lb !== L.rule).every((lb) => known.has(lb));
      const fail = [["conf", conf < tau], ["clear", !fx.clear], ["fresh", !fresh], ["conflict", !!fx.conflict], ["contested", !!fx.contested]]
        .filter(([, bad]) => bad).map(([k]) => k);
      return { pass: !fail.length, conf, tau, fail };
    }
    function whyCheck(v, lang) {
      const t = vT(lang).why_check;
      return (v.fail || []).map((k) => (k === "conf" ? t.conf.replace("{c:.2f}", pyFixed(v.conf, 2)).replace("{tau:.2f}", pyFixed(v.tau, 2))
        : k === "conflict" || k === "contested" ? t[k].replace("{why}", v[k] || "") : t[k]));
    }
    function decide(text, lang = "th", knownLabels = null) {
      const lg = vlg(lang), T_ = VD.T[lg];
      const c = classify(text);
      const out = { type: c.type, reason: c.reason, stance: null, locked: false, conf: 0,
        tau: VD.W.tau, fail: [], fields: {}, features: {}, status: "", label: "", sources: [] };
      const fx = facts(text, lg);
      if (c.type !== "closed") {
        if (fx && fx.clear) Object.assign(out, { fields: fx.fields, sources: fx.sources, status: T_.status_pair });
        return out;
      }
      const g = gate(fx, knownLabels);
      Object.assign(out, { conf: g.conf, tau: g.tau, fail: g.fail });
      if (fx) Object.assign(out, { fields: fx.fields, sources: fx.sources,
        features: { s: fx.s, margin: fx.margin, m: fx.m, t: fx.t }, data_stance: fx.stance, conflict: fx.conflict, contested: fx.contested });
      if (g.pass) Object.assign(out, { stance: fx.stance, locked: true, label: T_.stance[fx.stance],
        status: c.reason ? T_.status_explain : T_.status_pair });
      else Object.assign(out, { stance: "check", label: T_.stance.check, status: fx ? T_.status_pair : T_.status_check });
      out.why = whyCheck(out, lg);
      return out;
    }
    // json.dumps(..., ensure_ascii=False) ของ Python มีช่องว่างหลัง , และ :
    const pyDumps = (o) => "{" + Object.entries(o).map(([k, v]) => `${JSON.stringify(k)}: ${JSON.stringify(v)}`).join(", ") + "}";
    function promptBlock(v) {
      if (!v || v.type !== "closed") return "";
      const data = pyDumps(v.fields || {});
      if (v.locked) {
        const word = VD.word[v.stance];
        return "<verdict>\nThe user asked a yes/no question. The first answer was already shown to the user, " +
          `decided from structured data: ${word} (${v.label}).\nData: ${data}\n` +
          `Start your reply with exactly one line "VERDICT: ${word}". Then explain the reasons using this data ` +
          "and the knowledge passages. Do not change the verdict. If you believe the data is wrong, keep the " +
          'verdict line and add one line starting with "NOTE:" that explains the doubt.\n</verdict>';
      }
      const hint = v.fields && Object.keys(v.fields).length ? `\nStructured data (low confidence, not confirmed): ${data}` : "";
      return "<verdict>\nThe user asked a yes/no question that could not be confirmed from structured data." + hint +
        '\nStart your reply with exactly one line: "VERDICT: YES", "VERDICT: NO", "VERDICT: DEPENDS" or ' +
        '"VERDICT: UNKNOWN" (English, uppercase), decided only from the knowledge passages — DEPENDS = the passages ' +
        "say it depends on conditions, UNKNOWN = the passages do not contain the answer. " +
        "Then explain.\n</verdict>";
    }
    // → [YES|NO|DEPENDS|UNKNOWN|null, ข้อความที่เหลือ] (Python คืน tuple)
    function splitAnswer(answer) {
      const m = VLINE.exec(answer || "");
      if (!m || m.index !== 0) return [null, answer];
      return [m[1].toUpperCase(), answer.slice(m[0].length).replace(/^\n+/, "")];
    }
    function textStance(text) {
      const s = String(text || "").trim();
      if (s.startsWith("🧪")) return null;       // AI จำลองแค่แปะข้อความที่ค้นเจอ ไม่มีท่าทีของตัวเอง (verdict.text_stance)
      const m = FIRST_SPLIT.exec(s);
      const first = Array.from(m ? s.slice(0, m.index) : s).slice(0, 200).join("");
      const no = ST_NO.exec(first), yes = ST_YES.exec(first);
      if (no && yes) return no.index <= yes.index ? "NO" : "YES";   // "ได้ครับ ไม่ได้ขมมาก" = YES (verdict.text_stance)
      return no ? "NO" : yes ? "YES" : null;
    }
    function consistent(v, answer) {
      const [ai, body] = splitAnswer(answer);
      const want = v.locked ? (VD.word[v.stance || ""] ?? null) : null;
      if (v.type !== "closed") return { ok: true, ai, want: null, issue: "" };
      if (ai === null) return { ok: false, ai: null, want, issue: 'The reply must start with one line "VERDICT: YES", ' +
        '"VERDICT: NO", "VERDICT: DEPENDS" or "VERDICT: UNKNOWN".' + (want ? ` Use "VERDICT: ${want}".` : "") };
      if (want && ai !== want) return { ok: false, ai, want,
        issue: `Your verdict line says ${ai} but the locked verdict from the data is ${want}. Write "VERDICT: ${want}" ` +
          'and explain it; if you disagree with the data, say so only in a line starting with "NOTE:".' };
      const ts = textStance(body);
      if ((want === "YES" || want === "NO") && ts && ts !== want) return { ok: false, ai, want,
        issue: `The first sentence of your explanation reads as ${ts} but the verdict is ${want}. ` +
          "Rewrite the explanation so it supports the verdict." };
      return { ok: true, ai, want, issue: "" };
    }
    const stanceOf = (word) => ({ YES: "yes", NO: "no", DEPENDS: "depends", UNKNOWN: "unknown" })[word || ""] ?? null;

    // ------------------------------------------------------------ ตอบทันที (quick_answers.answer)
    function matchTopics(text) {
      const hits = T.filter((t) => t.re.test(text));
      const covered = new Set(hits.flatMap((t) => t.covers));
      return hits.filter((t) => !covered.has(t.id));
    }

    function answer(raw, lang) {
      const text = collapse(raw);
      if (!D.langs.includes(lang) || !text || text.length > 200) return null;
      if (NOT_LOCAL && NOT_LOCAL.test(text) && !(COFFEE_WORD && COFFEE_WORD.test(text))) return null;
      const calc = brewCalc(text, lang);
      if (calc) return calc;
      if (!(QUESTION.test(text) || text.length <= R.short)) return null;
      if (!COMPLEX.test(text)) { const cat = catalog(text, lang); if (cat) return cat; }   // รายชื่อจากข้อมูลในเครื่อง
      const pair = pairAnswer(text, lang, "early");                    // คั่ว × เมนู × เมล็ด
      if (pair) return pair;
      const hits = matchTopics(text);
      if (hits.length !== 1) return hits.length ? null : pairAnswer(text, lang, "late");
      const t = hits[0];
      if (COMPLEX.test(text) && !t.allow_compare) return null;
      return { kind: "local", id: t.id, title: t.title[lang], lines: t.lines[lang].slice(),
        sources: t.labels.slice(), related: related(t, lang) };
    }
    const asText = (card) => card.title + "\n" + card.lines.map((l) => `- ${l}`).join("\n");

    // ------------------------------------------------------------ ขยายคำค้น / anchors
    function flavorCats(q) {
      const cats = [];
      for (const [n, cat] of Object.entries(D.flavor_cat)) if (!cats.includes(cat) && flavorRe[n].test(q)) cats.push(cat);
      return cats.slice(0, 2);
    }
    function expandQuery(q) {
      const hits = T.filter((t) => t.re.test(q) && t.labels && t.labels.length);
      const titles = flavorCats(q).map((c) => `กลิ่นรสหมวด ${c}`);
      for (const t of hits.slice(0, 3)) for (const label of t.labels.slice(0, 2)) {
        const title = label.includes("§ ") ? label.split("§ ").slice(1).join("§ ") : label;
        if (!titles.includes(title)) titles.push(title);
      }
      let extra = titles;
      if (!THAI.test(q)) extra = titles.concat(GLOSSARY.filter(([re]) => re.test(q)).map(([, th]) => th));
      return extra.length ? `${q} ${extra.join(" ")}` : q;
    }
    function anchors(text) {
      const s = new Set(T.filter((t) => t.re.test(text)).map((t) => t.id));
      for (const n of Object.keys(D.flavor_cat)) if (flavorRe[n].test(text)) s.add(n);
      for (const d of text.match(/\d+(?:[.,]\d+)?/g) || []) s.add(d);
      return [...s].sort();
    }

    // ------------------------------------------------------------ BM25 (retrieval.py)
    const { k1: K1, b: B, ngram: NG, title_weight: TW } = D.bm25;
    function tokenize(text) {
      const out = (String(text).match(/[a-zA-Z0-9]+/g) || []).map((w) => w.toLowerCase());
      for (const run of String(text).match(/[฀-๿]+/g) || []) {
        if (run.length <= NG) out.push(run);
        else for (let i = 0; i + NG <= run.length; i++) out.push(run.slice(i, i + NG));
      }
      return out;
    }
    const docs = D.chunks.map((c) => { const t = tokenize(c.title); let d = []; for (let i = 0; i < TW; i++) d = d.concat(t); return d.concat(tokenize(c.text)); });
    const freqs = docs.map((d) => { const m = new Map(); for (const w of d) m.set(w, (m.get(w) || 0) + 1); return m; });
    const lengths = docs.map((d) => d.length);
    const avgLen = lengths.reduce((a, b) => a + b, 0) / (lengths.length || 1);
    const df = new Map();
    for (const f of freqs) for (const w of f.keys()) df.set(w, (df.get(w) || 0) + 1);
    const idf = new Map();
    for (const [w, n] of df) idf.set(w, Math.log(1 + (docs.length - n + 0.5) / (n + 0.5)));
    const FILLER = D.bm25.query_filler ? new RegExp(pyRe(D.bm25.query_filler, "gi").source, "gi") : null;   // v10 = retrieval.QUERY_FILLER
    function search(query, k = 5, minScore = 0.5) {
      const ft = FILLER ? tokenize(query.replace(FILLER, " ")) : [];
      const terms = ft.length ? ft : tokenize(query);
      if (!terms.length) return [];
      const scored = [];
      freqs.forEach((f, i) => {
        let s = 0;
        for (const w of terms) {
          const c = f.get(w);
          if (!c) continue;
          s += (idf.get(w) || 0) * (c * (K1 + 1) / (c + K1 * (1 - B + B * lengths[i] / (avgLen || 1))));
        }
        if (s > 0) scored.push([s, i]);
      });
      scored.sort((a, b) => b[0] - a[0]);
      return scored.slice(0, k).filter(([s]) => s >= minScore).map(([s, i]) => ({
        source: D.chunks[i].label, text: D.chunks[i].text, score: Math.round(s * 100) / 100, mode: "bm25" }));
    }

    // ------------------------------------------------------------ hybrid RAG (retrieval.Retriever.hybrid_search + embeddings.fuse)
    // เวกเตอร์ฐานความรู้มาจาก data/kb_vectors.json แต่ย่อเป็น int8 (×127) ใน data.json ให้เว็บโหลดเร็ว → cos ต่างจาก Python ~0.01
    const VEC = (() => {
      const v = D.vectors;
      if (!v || !v.q) return null;
      const bin = typeof atob === "function" ? atob(v.q) : Buffer.from(v.q, "base64").toString("binary");
      const out = new Map();
      v.idx.forEach((ci, n) => {
        const a = new Float32Array(v.dim);
        for (let j = 0; j < v.dim; j++) { const b = bin.charCodeAt(n * v.dim + j); a[j] = (b > 127 ? b - 256 : b) / 127; }
        out.set(D.chunks[ci].label, a);
      });
      return out;
    })();
    const hasVectors = () => !!VEC;
    function fuse(bm, cos, k) {
      const score = new Map();
      for (const lst of [bm, cos]) lst.forEach(([label], i) => score.set(label, (score.get(label) || 0) + 1 / (D.vectors.rrf_k + i + 1)));
      const order = [...score.keys()];
      return order.map((lb, i) => [lb, score.get(lb), i]).sort((a, b) => b[1] - a[1] || a[2] - b[2]).slice(0, k)
        .map(([lb, sc]) => [lb, Math.round(sc * 1e6) / 1e6]);
    }
    // qv = เวกเตอร์ของคำถาม (ได้จาก Gemini/ตัวกลาง) · คืนรูปแบบเดียวกับ search() แต่ mode "hybrid" + cos
    function hybridSearch(query, qv, k = 5, pool = 10) {
      if (!VEC || !qv) return null;
      const bm = search(query, pool).map((h) => [h.source, h.score]);
      const cos = [...VEC].map(([lb, v]) => { let d = 0; for (let j = 0; j < v.length; j++) d += v[j] * qv[j]; return [lb, d]; })
        .sort((a, b) => b[1] - a[1]).slice(0, pool);
      const bmS = new Map(bm), cosS = new Map(cos), by = new Map(D.chunks.map((c) => [c.label, c]));
      return fuse(bm, cos, k).map(([lb]) => ({ source: lb, text: by.get(lb).text, score: bmS.get(lb) || 0,
        cos: Math.round((cosS.get(lb) || 0) * 1000) / 1000, mode: "hybrid" }));
    }

    // ------------------------------------------------------------ cache: คำถามคล้ายกัน (answer_cache.py)
    const TAIL = rx(R.tail);
    function normalize(t) {
      let s = collapse(String(t).toLowerCase());
      for (let i = 0; i < 3; i++) s = s.replace(TAIL, "").trim();
      return s;
    }
    function grams(t) {
      const s = normalize(t).replace(/ /g, "");
      const g = new Set();
      for (let i = 0; i < Math.max(s.length - 2, 1); i++) g.add(s.slice(i, i + 3));
      return g;
    }
    function similarity(a, b) {
      const ga = grams(a), gb = grams(b);
      if (!ga.size || !gb.size) return 0;
      let inter = 0;
      for (const g of ga) if (gb.has(g)) inter++;
      return 2 * inter / (ga.size + gb.size);
    }

    // ------------------------------------------------------------ วางแผน/ตรวจทานในเครื่อง (planning.py โหมดประหยัด)
    const NUM = /\d+(?:[.,]\d+)*/g, LIST_MARK = /^\s*\d+[.)]\s/gm;
    const numbers = (t) => new Set((String(t).replace(LIST_MARK, "").match(NUM) || []).map((n) => n.replace(/,/g, "")));
    function localPlan(q, sources, language) {
      const heads = sources.map((s) => (s.includes("§ ") ? s.split("§ ").slice(1).join("§ ") : s));
      return { intent: collapse(q).slice(0, 160),
        key_information: heads.length ? heads.slice(0, 4) : ["(ค้นล่วงหน้าแล้วไม่พบหัวข้อที่ตรง)"],
        category: "knowledge",
        subgoals: [
          "อ่านข้อความจากฐานความรู้ที่ค้นไว้ล่วงหน้า (" + (heads.slice(0, 3).join(", ") || "ไม่มี") + ")",
          "ถ้ายังไม่พอ ค้นเพิ่มด้วย search_domain ไม่งั้นบอกว่าไม่รู้",
          `เรียบเรียงคำตอบเป็น${language || "ภาษาเดียวกับผู้ใช้"} ตัวเลขต้องตรงกับข้อความที่ค้นได้`] };
    }
    function formatPlan(p) {
      return [`Intent: ${p.intent}`, `Category: ${p.category}`, "Key information:"]
        .concat(p.key_information.map((x) => `- ${x}`), ["Subgoals:"], p.subgoals.map((g, i) => `${i + 1}. ${g}`)).join("\n");
    }
    function localCheck(question, ans, evidence, language) {
      const issues = [];
      if (!ans.trim()) issues.push("The answer is empty.");
      const allowed = new Set([...numbers(evidence), ...numbers(question), ...Array.from({ length: 11 }, (_, i) => String(i))]);
      const extra = [...numbers(ans)].filter((n) => !allowed.has(n)).sort((a, b) => a.length - b.length || (a < b ? -1 : a > b ? 1 : 0));
      if (extra.length) issues.push("These numbers are not in the retrieved knowledge text: " + extra.slice(0, 8).join(", ")
        + ". Use only numbers that appear in the knowledge text, or remove them.");
      if (language && !language.toLowerCase().startsWith("thai") && THAI.test(ans))
        issues.push(`The answer contains Thai text; write it entirely in ${language}.`);
      return { approved: !issues.length, issues, lesson: "" };
    }

    return { answer, asText, brewCalc, expandQuery, anchors, search, tokenize, normalize, similarity,
      localPlan, formatPlan, localCheck, matchTopics, pairAnswer, imagesFor, answerIds, photoLinks, hybridSearch, hasVectors, fuse,
      classify, facts, gate, decide, promptBlock, splitAnswer, textStance, consistent, stanceOf, whyCheck, data: D };
  }

  const api = { create, roundHalfEven, fmt0, fmt1, pyRound, pyFixed };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.CoffeeEngine = api;
})(typeof globalThis !== "undefined" ? globalThis : this);
