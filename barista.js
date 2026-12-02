// โหมดบาริสต้า — ตัวแยกข้อความออร์เดอร์ (parseOrder) + คิว/ตัวจับเวลา (create) · ไม่ผูกกับเบราว์เซอร์ → เทสต์ใน node ได้
// เทสต์: node web/test_barista.mjs · สัญญา: docs/plan.md §4.2–4.3
// ไม่มี log ข้อความออร์เดอร์ · ไม่ส่งอะไรออกนอกเครื่อง · เวลาใช้ timestamp จาก now() เท่านั้น (ไม่สะสมด้วย setInterval)
(function (root) {
  "use strict";
  const DEFAULT_PREP_S = 120;
  const IMAGE_MAX_B64 = 150000;
  const MAX_QTY = 20;
  const MAX_INPUT = 2000;
  const DAY_CUTOFF_H = 4;
  const STATS_DAYS = 30;
  const KEY = { queue: "cea.barista.queue", settings: "cea.barista.settings", stats: "cea.barista.stats", custom: "cea.barista.custom" };
  const BAD_INDEX = "cea.barista.badidx";
  const SWEETS = ["none", "less", "normal", "more"];
  const MILKS = ["dairy", "oat", "soy", "almond", "lactose-free"];
  const TEMPS = ["hot", "iced"];
  const DEFAULT_VARIANTS = { latte: { iced: "iced-latte" }, "iced-latte": { hot: "latte" }, cappuccino: { iced: "iced-cappuccino" }, "iced-cappuccino": { hot: "cappuccino" } };

  // ================================================================ parser
  const THAI_DIGITS = "๐๑๒๓๔๕๖๗๘๙";
  const isLatinLetter = (c) => !!c && /[a-zÀ-ɏẠ-ỹ]/.test(c);
  const isLatinWord = (s) => /^[a-zÀ-ɏẠ-ỹ]/.test(s) && /[a-zÀ-ɏẠ-ỹ]$/.test(s);

  // ปรับข้อความให้เทียบง่าย: ตัวเล็ก · เลขไทย → อารบิก · ตัวคั่น → "," · วรรคตอน → ช่องว่าง
  function norm(s) {
    s = String(s == null ? "" : s).normalize("NFD").replace(/[\u0300-\u036f]/g, "").normalize("NFC").toLowerCase();   // ตัดเครื่องหมายกำกับตัวลาติน (café = cafe)
    s = s.replace(/[๐-๙]/g, (c) => String(THAI_DIGITS.indexOf(c)));
    s = s.replace(/[０-９]/g, (c) => String(c.charCodeAt(0) - 0xff10)).replace(/％/g, "%");
    const sw = (n) => (n <= 0 ? " ไม่หวาน " : n < 100 ? " หวานน้อย " : n === 100 ? " หวานปกติ " : " หวานมาก ");   // หวาน 50% ฯลฯ
    s = s.replace(/(?:หวาน|sweet|sugar)\s*(\d+(?:\.\d+)?)\s*%/g, (_, n) => sw(parseFloat(n)));
    s = s.replace(/(?<![\d.])(\d+(?:\.\d+)?)\s*%\s*(?:หวาน|sweet|sugar)/g, (_, n) => sw(parseFloat(n)));
    s = s.replace(/[\n\r;&/，、；]/g, ",").replace(/\+(?!\d)/g, ",");     // "+2" ติดเลข = เลขมีเครื่องหมาย ไม่ใช่ตัวคั่น
    s = s.replace(/[!?~()[\]{}"'`:…“”‘’<>|\\^_=#@$%*]/g, " ");
    s = s.replace(/\.(?!\d)/g, " ").replace(/([^\d])\./g, "$1 ").replace(/^\./, " ");   // เก็บจุดทศนิยม
    s = s.replace(/[\t 　 ]+/g, " ");
    return s.trim();
  }
  function osa1(a, b) {                           // ระยะแก้ไข (OSA) ≤ 1 ?
    if (a === b) return true;
    const la = a.length, lb = b.length;
    if (Math.abs(la - lb) > 1) return false;
    let i = 0;
    while (i < la && i < lb && a[i] === b[i]) i++;
    if (la === lb) {
      if (a.slice(i + 1) === b.slice(i + 1)) return true;                                            // แทนที่ 1 ตัว
      return i + 1 < la && a[i] === b[i + 1] && a[i + 1] === b[i] && a.slice(i + 2) === b.slice(i + 2); // สลับที่
    }
    return la > lb ? a.slice(i + 1) === b.slice(i) : b.slice(i + 1) === a.slice(i);                  // เพิ่ม/ลบ 1 ตัว
  }

  // พจนานุกรมคำ (ไม่ขึ้นกับเมนู)
  const G = (entry, ...words) => words.map((w) => [w, entry]);
  const STATIC = [].concat(
    G({ t: "num", v: 1 }, "หนึ่ง", "หนึง", "one", "a"), G({ t: "num", v: 2 }, "สอง", "two"), G({ t: "num", v: 3 }, "สาม", "three"),
    G({ t: "num", v: 4 }, "สี่", "four"), G({ t: "num", v: 5 }, "ห้า", "five"), G({ t: "num", v: 6 }, "หก", "six"),
    G({ t: "num", v: 7 }, "เจ็ด", "seven"), G({ t: "num", v: 8 }, "แปด", "eight"), G({ t: "num", v: 9 }, "เก้า", "nine"),
    G({ t: "num", v: 10 }, "สิบ", "ten"), G({ t: "num", v: 11 }, "สิบเอ็ด", "eleven"), G({ t: "num", v: 12 }, "สิบสอง", "twelve"),
    G({ t: "num", v: 13 }, "สิบสาม", "thirteen"), G({ t: "num", v: 14 }, "สิบสี่", "fourteen"), G({ t: "num", v: 15 }, "สิบห้า", "fifteen"),
    G({ t: "num", v: 16 }, "สิบหก", "sixteen"), G({ t: "num", v: 17 }, "สิบเจ็ด", "seventeen"), G({ t: "num", v: 18 }, "สิบแปด", "eighteen"),
    G({ t: "num", v: 19 }, "สิบเก้า", "nineteen"), G({ t: "num", v: 20 }, "ยี่สิบ", "twenty"),
    G({ t: "temp", v: "hot" }, "ร้อน", "hot", "warm", "อุ่น"), G({ t: "temp", v: "iced" }, "เย็น", "iced", "ice", "cold", "chilled", "on ice", "ใส่น้ำแข็ง"),
    G({ t: "ptn" }, "ปั่น", "blended", "frappe", "frappé", "smoothie"),
    G({ t: "sweet", v: "less" }, "หวานน้อย", "less sweet", "half sweet", "ลดหวาน", "less sugar", "หวานนิดเดียว"),
    G({ t: "sweet", v: "none" }, "ไม่หวาน", "no sugar", "unsweetened", "ไม่ใส่น้ำตาล", "sugar free", "sugarfree", "no sweet", "without sugar"),
    G({ t: "sweet", v: "normal" }, "หวานปกติ", "normal sweet", "regular sweet", "หวานธรรมดา", "medium sweet", "standard", "หวานกลาง", "sweet"),
    G({ t: "note", v: "+คาราเมล" }, "caramel", "คาราเมล"),
    G({ t: "note", v: "+วานิลลา" }, "vanilla", "วานิลลา", "วนิลา"),
    G({ t: "note", v: "+เฮเซลนัท" }, "hazelnut", "เฮเซลนัท", "เฮเซลนัต"),
    G({ t: "sweet", v: "more" }, "หวานมาก", "extra sweet", "more sweet", "very sweet", "หวานเยอะ", "เพิ่มหวาน"),
    G({ t: "milk", v: "oat" }, "นมโอ๊ต", "นมโอ็ต", "โอ๊ต", "oat milk", "oat", "oatmilk"),
    G({ t: "milk", v: "soy" }, "นมถั่วเหลือง", "ถั่วเหลือง", "soy milk", "soymilk", "soy", "soya"),
    G({ t: "milk", v: "almond" }, "นมอัลมอนด์", "อัลมอนด์", "almond milk", "almond", "อัลมอนต์"),
    G({ t: "milk", v: "lactose-free" }, "นมแลคโตสฟรี", "แลคโตสฟรี", "แล็กโทสฟรี", "lactose free", "lactose-free", "lactosefree"),
    G({ t: "milk", v: "dairy" }, "นมวัว", "นมสด", "dairy", "dairy milk", "whole milk", "regular milk"),
    G({ t: "all" }, "ทั้งหมด", "all", "ทุกแก้ว", "ทุกอัน", "everything", "ทั้งหมดนี้"),
    G({ t: "sep" }, "และ", "กับ", "and", "with", "แล้วก็", ",", "แถม", "plus"),
    G({ t: "fill" }, "แก้ว", "ที่", "cup", "cups", "glass", "glasses", "ขอ", "เอา", "ครับ", "ค่ะ", "คะ", "ค่า", "นะ", "ด้วย", "please", "pls",
      "หน่อย", "จ้า", "ครับผม", "x", "×", "ผม", "ฉัน", "หนู", "อยากได้", "ต้องการ", "สั่ง", "of", "ให้", "for", "i", "want", "would",
      "like", "get", "can", "may", "have", "the", "ขอเป็น", "เป็น", "ช็อต", "shot", "shots",
      "an", "some", "me", "could", "you", "give", "just", "my", "ช่วย", "สัก"),
    G({ t: "note", v: "เพิ่มช็อต" }, "เพิ่มช็อต", "ช็อตเพิ่ม", "extra shot"),
    G({ t: "note", v: "ไม่ใส่น้ำแข็ง" }, "ไม่ใส่น้ำแข็ง", "no ice", "ไม่เอาน้ำแข็ง"),
    G({ t: "note", v: "น้ำแข็งน้อย" }, "น้ำแข็งน้อย", "less ice"),
    G({ t: "note", v: "แยกน้ำแข็ง" }, "แยกน้ำแข็ง"),
    G({ t: "note", v: "ร้อนมาก", temp: "hot" }, "ร้อนมาก", "extra hot"),
    G({ t: "note", v: "เย็นมาก", temp: "iced" }, "เย็นมาก", "extra cold"),
    G({ t: "cofp" }, "กาแฟ", "coffee"),
    G({ t: "sugarw" }, "sugar", "sugars", "น้ำตาล", "ใส่น้ำตาล"),
    G({ t: "temp", v: "iced" }, "เยน"),
    G({ t: "milk", v: "dairy" }, "นมจืด"),
    G({ t: "sweet", v: "less" }, "หวานครึ่ง"),
    G({ t: "sweet", v: "more" }, "หวานพิเศษ"),
  );

  // ข้อความ note (ไทย) → รหัสสำหรับให้ UI แปลภาษา · "น้ำตาล N" มีเลขต่อท้าย (ไม่อยู่ในตาราง)
  const NOTE_KEYS = { "ปั่น": "blended", "+คาราเมล": "caramel", "+วานิลลา": "vanilla", "+เฮเซลนัท": "hazelnut", "เพิ่มช็อต": "extra-shot",
    "ไม่ใส่น้ำแข็ง": "no-ice", "น้ำแข็งน้อย": "less-ice", "แยกน้ำแข็ง": "ice-separate", "ร้อนมาก": "extra-hot", "เย็นมาก": "extra-cold" };

  const aliasTemp = (a) => {                       // alias ที่มีคำบอกอุณหภูมิในตัว
    if (/ปั่น/.test(a)) return { temp: "iced", ptn: true };
    const hot = /ร้อน|(^|[^a-z])hot($|[^a-z])/.test(a), ice = /เย็น|เยน|(^|[^a-z])ice(d)?($|[^a-z])/.test(a);
    if (ice && !hot) return { temp: "iced" };
    if (hot && !ice) return { temp: "hot" };
    return {};
  };

  const lexCache = new WeakMap();
  function buildLex(menus) {
    const entries = new Map();                     // key → entry (คำยาวกว่า/เมนูแรกชนะเมื่อซ้ำ)
    const add = (key, e) => { key = norm(key); if (key && !entries.has(key)) entries.set(key, Object.assign({ key }, e)); };
    for (const [w, e] of STATIC) add(w, e);
    const menuById = Object.create(null);
    const fuzzy = [];
    const ordered = menus.filter((m) => m && m.group === "custom").concat(menus.filter((m) => !(m && m.group === "custom")));   // ของร้านชนะชื่อซ้ำกับเมนูฐาน
    for (const m of ordered) {
      menuById[m.id] = m;
      const tempParen = (x) => /\((?:ร้อน|เย็น|hot|iced?|ปั่น)\)/i.test(String(x || ""));   // "ลาเต้ (ร้อน)" ตัวเต็มไม่ใช้ ไม่งั้นกลืนคำว่าร้อนต่อท้าย
      const names = [...(m.aliases || []), ...[m.th, m.en].filter((x) => !tempParen(x))];
      for (const n of [m.th, m.en]) if (n) names.push(String(n).replace(/\s*\([^)]*\)/g, ""));
      for (const a of names) {
        if (!a) continue;
        const k = norm(a);
        if (!k || entries.has(k)) continue;                 // ซ้ำ/ชนกับคำทั่วไป → ตัวแรกชนะ
        const e = { t: "menu", id: m.id, itemTemp: m.temp };
        Object.assign(e, aliasTemp(k));
        entries.set(k, Object.assign({ key: k }, e));
        if (/^[a-z]+$/.test(k) && k.length >= 5 && String(a).trim().length >= 4) fuzzy.push({ key: k, id: m.id, e: entries.get(k) });
      }
    }
    const buckets = new Map();
    for (const e of entries.values()) {
      e.latin = isLatinLetter(e.key[0]) && isLatinLetter(e.key[e.key.length - 1]);
      e.tailLatin = !e.latin && isLatinLetter(e.key[e.key.length - 1]);
      const c = e.key[0];
      if (!buckets.has(c)) buckets.set(c, []);
      buckets.get(c).push(e);
    }
    for (const arr of buckets.values()) arr.sort((a, b) => b.key.length - a.key.length);
    return { buckets, menuById, fuzzy, entries };
  }
  function lexFor(menus) {
    if (menus && typeof menus === "object") {
      let l = lexCache.get(menus);
      if (!l) { l = buildLex(Array.isArray(menus) ? menus : (menus.menus || [])); lexCache.set(menus, l); }
      return l;
    }
    return buildLex([]);
  }

  function fuzzyMenu(word, lex) {                  // แก้พิมพ์ผิด 1 ตัว เฉพาะตัวลาติน ≥ 5 · กำกวม → ไม่เดา
    if (!/^[a-z]+$/.test(word) || word.length < 5) return null;
    let found = null;
    const tryW = (w) => {
      for (const f of lex.fuzzy) {
        if (f.key[0] !== w[0] || !osa1(w, f.key)) continue;
        if (found && found.id !== f.id) return false;
        found = f;
      }
      return true;
    };
    if (!tryW(word)) return null;
    if (!found && /s$/.test(word) && word.length > 5) { if (!tryW(word.slice(0, -1))) return null; }
    return found ? found.e : null;
  }

  function tokenize(text, lex) {
    const toks = [];
    const n = text.length;
    let unkStart = -1;
    const flush = (end) => {
      if (unkStart < 0) return;
      const run = text.slice(unkStart, end);
      unkStart = -1;
      for (const w of run.split(" ")) {
        const word = w.replace(/^[-,]+|[-,]+$/g, "");
        if (word.length < 2) continue;
        const fz = fuzzyMenu(word, lex);
        if (fz) toks.push({ t: "menu", id: fz.id, itemTemp: fz.itemTemp, raw: word, fuzzy: true });
        else toks.push({ t: "unk", raw: word });
      }
    };
    let i = 0;
    while (i < n) {
      const ch = text[i];
      if (ch === " ") { flush(i); i++; continue; }
      const isD = (c) => c >= "0" && c <= "9";
      const signed = (ch === "-" || ch === "+") && isD(text[i + 1] || "") && (i === 0 || text[i - 1] === " " || text[i - 1] === ",");
      const arr0 = isD(ch) ? lex.buckets.get(ch) : null;
      const digitName = arr0 && arr0.some((e) => e.t === "menu" && text.startsWith(e.key, i) && !(isLatinLetter(text[i + e.key.length]) && isLatinLetter(e.key[e.key.length - 1])));
      if ((isD(ch) || signed) && !digitName) {
        flush(i);
        let j = signed ? i + 2 : i + 1;
        while (j < n && isD(text[j])) j++;
        if (text[j] === "." && isD(text[j + 1] || "")) { j++; while (j < n && isD(text[j])) j++; }
        const raw = text.slice(i, j);
        const sg = !signed && /^ ?sugars?(?![a-z])/.exec(text.slice(j, j + 8));       // "2 sugars" = โน้ตน้ำตาล ไม่ใช่จำนวน
        if (sg && /^\d+$/.test(raw)) { toks.push({ t: "note", v: "น้ำตาล " + raw, raw: raw + sg[0] }); i = j + sg[0].length; continue; }
        // เลขติดลบ → ค่าติดลบ · "+2" → NaN · ทศนิยม → ไม่ใช่จำนวนเต็ม : ทั้งหมดไม่ผ่านช่วง 1–20 → leftover
        toks.push({ t: "num", v: ch === "+" ? NaN : parseFloat(raw), raw });
        i = j; continue;
      }
      let hit = null, len = 0;
      const arr = lex.buckets.get(ch);
      if (arr) {
        const prevLetter = i > 0 && isLatinLetter(text[i - 1]);
        for (const e of arr) {
          if (!text.startsWith(e.key, i)) continue;
          let end = i + e.key.length;
          if (e.tailLatin && isLatinLetter(text[end])) continue;
          if (e.latin) {
            if (prevLetter) continue;
            if (e.t === "menu" && text[end] === "s" && !isLatinLetter(text[end + 1])) end += 1;
            else if (e.t === "menu" && text.startsWith("es", end) && !isLatinLetter(text[end + 2])) end += 2;
            if (isLatinLetter(text[end])) continue;
          }
          hit = e; len = end - i; break;
        }
      }
      if (hit && hit.t === "menu" && unkStart >= 0 && text[i - 1] !== " " && i - Math.max(unkStart, text.lastIndexOf(" ", i - 1) + 1) >= 2) {
        i += len; continue;                    // คำที่ไม่รู้จักติดหน้าชื่อเมนู → ทั้งก้อนเป็นคำที่ไม่รู้จัก (ไม่เดา)
      }
      if (hit && hit.t === "sugarw") {                 // "sugar 2" / "น้ำตาล 2" = โน้ต · "sugar" เดี่ยว = หวานปกติ
        const mm = /^ ?(\d+)(?![\d.%])/.exec(text.slice(i + len, i + len + 12));
        flush(i);
        if (mm) { toks.push({ t: "note", v: "น้ำตาล " + mm[1], raw: text.slice(i, i + len + mm[0].length) }); i += len + mm[0].length; continue; }
        toks.push(/^sugars?$/.test(hit.key) ? { t: "sweet", v: "normal", raw: hit.key } : { t: "unk", raw: hit.key });
        i += len; continue;
      }
      if (hit) {
        flush(i);
        const tk = Object.assign({}, hit, { raw: text.slice(i, i + len) });
        delete tk.key; delete tk.latin;
        toks.push(tk);
        i += len;
        const sfx = hit.t === "menu" && text.startsWith("มาก", i) ? /(ร้อน|เย็น|เยน)$/.exec(hit.key) : null;
        if (sfx) {                               // "ลาเต้ร้อนมาก": ตัวปรับยาวกว่า alias ที่จบกลางคำ → แยกเป็น alias + โน้ต
          const nt = lex.entries.get((sfx[1] === "ร้อน" ? "ร้อน" : "เย็น") + "มาก");
          if (nt) { toks.push({ t: "note", v: nt.v, temp: nt.temp, raw: sfx[1] + "มาก" }); i += 3; }
        }
      } else {
        if (unkStart < 0) unkStart = i;
        i++;
      }
    }
    flush(n);
    return toks;
  }

  const MODS = new Set(["temp", "ptn", "sweet", "milk", "note"]);
  const isName = (t) => t.t === "menu" || t.t === "unk";
  const soft = (t) => t.t === "sep" || t.t === "fill" || MODS.has(t.t);   // ไม่ขวางการเกาะเลขกับชื่อถัดไป

  function parseOrder(text, menus, opts) {
    const lex = lexFor(menus);
    const variants = (opts && isObj(opts.variants) && opts.variants) || (menus && isObj(menus.variants) && menus.variants) || DEFAULT_VARIANTS;
    const dsw = opts && SWEETS.includes(opts.defaultSweet) ? opts.defaultSweet : null;
    const variantOf = (id, temp) => {
      if (!temp || !hasOwn(variants, id) || !isObj(variants[id]) || !hasOwn(variants[id], temp)) return id;
      const t = variants[id][temp];
      return typeof t === "string" && hasOwn(lex.menuById, t) ? t : id;
    };
    let src = String(text == null ? "" : text);
    const truncated = src.length > MAX_INPUT;
    if (truncated) src = src.slice(0, MAX_INPUT);
    const toks0 = tokenize(norm(src), lex);
    // "กาแฟ"/"coffee" นำหน้าชื่อเมนูตรง ๆ = คำเสริม · อยู่เดี่ยว/ก่อนคำอื่น = คำที่ไม่รู้จัก
    const toks = [];
    toks0.forEach((t, i) => {
      if (t.t !== "cofp") { toks.push(t); return; }
      if (!(toks0[i + 1] && toks0[i + 1].t === "menu")) toks.push({ t: "unk", raw: t.raw });
    });
    const leftover = [];
    if (truncated) leftover.push("…");
    for (const t of toks) if (t.t === "unk") { t.lidx = leftover.length; leftover.push(t.raw); }

    // "all/ทั้งหมด" + ตัวปรับที่ติดกัน → ใช้กับทุกแก้ว
    const globals = [];
    const drop = new Set();
    toks.forEach((t, i) => {
      if (t.t !== "all") return;
      drop.add(i);
      for (const dir of [-1, 1]) {
        for (let j = i + dir; j >= 0 && j < toks.length; j += dir) {
          const u = toks[j];
          if (MODS.has(u.t)) { globals.push(u); drop.add(j); }
          else if (u.t === "fill" || u.t === "all") continue;
          else break;
        }
      }
    });
    const seq = toks.filter((_, i) => !drop.has(i));

    const nameIdx = [];
    seq.forEach((t, i) => { if (isName(t)) nameIdx.push(i); });
    if (!nameIdx.length) {
      for (const t of seq) if (t.t === "num" || MODS.has(t.t)) leftover.push(t.raw);
      return { items: [], leftover, ok: false };
    }
    const k = nameIdx.length;
    const slots = nameIdx.map((i) => ({ tok: seq[i], qty: null, qtyRaw: "", mods: [] }));
    const span = (a) => seq.slice(a === 0 ? 0 : nameIdx[a - 1] + 1, a === k ? seq.length : nameIdx[a]);
    const adjNext = (sp, idx) => { for (let j = idx + 1; j < sp.length; j++) if (!soft(sp[j])) return false; return true; };
    const strayNum = (t) => leftover.push(t.raw);

    // ก่อนชื่อแรก
    {
      const sp = span(0);
      const nums = [];
      sp.forEach((t, i) => { if (t.t === "num") nums.push(i); });
      if (nums.length) {
        let pick = nums.filter((i) => adjNext(sp, i)).pop();
        if (pick === undefined) pick = nums[nums.length - 1];
        slots[0].qty = sp[pick].v; slots[0].qtyRaw = sp[pick].raw;
        for (const i of nums) if (i !== pick) strayNum(sp[i]);
      }
      for (const t of sp) if (MODS.has(t.t)) slots[0].mods.push(t);
    }
    for (let a = 0; a < k; a++) {
      const sp = span(a + 1);
      const b = a + 1 < k ? a + 1 : -1;
      const A = slots[a], B = b >= 0 ? slots[b] : null;
      let nums = [];
      sp.forEach((t, i) => { if (t.t === "num") nums.push(i); });
      const candB = () => nums.filter((i) => adjNext(sp, i)).pop();
      const ghostYield = A.tok.t === "unk" && B && B.tok.t === "menu" && B.qty == null && candB() !== undefined && !span(a + 2).some((t) => t.t === "num");
      if (A.qty == null && nums.length && !ghostYield) {
        A.qty = sp[nums[0]].v; A.qtyRaw = sp[nums[0]].raw; nums = nums.slice(1);
        if (A.tok.t === "unk") leftover[A.tok.lidx] += " " + A.qtyRaw;   // เลขของคำที่ไม่รู้จัก อยู่กับคำนั้นใน leftover
      }
      if (B && B.qty == null && nums.length) {
        const c = candB();
        if (c !== undefined && nums.includes(c)) { B.qty = sp[c].v; B.qtyRaw = sp[c].raw; nums = nums.filter((i) => i !== c); }
      }
            for (const i of nums) strayNum(sp[i]);
      // ตัวปรับ: ก่อนตัวคั่นแรก = ของ A · หลังตัวคั่นสุดท้าย (ก่อนชื่อถัดไป) = ของ B · ที่เหลือ = ของ A
      let seg = 0;
      const lastSeg = sp.filter((t) => t.t === "sep").length;
      for (const t of sp) {
        if (t.t === "sep") { seg++; continue; }
        if (!MODS.has(t.t)) continue;
        (B && seg > 0 && seg === lastSeg ? B : A).mods.push(t);
      }
    }

    const items = [];
    const addNote = (it, t) => { if (!it.note.split(", ").includes(t)) it.note = it.note ? it.note + ", " + t : t; };
    const apply = (it, menuTok, m, noTemp) => {
      if (m.t === "temp") { if (!noTemp) it.temp = m.v; }
      else if (m.t === "ptn") { if (!noTemp) { it.temp = "iced"; if (menuTok.itemTemp !== "iced") addNote(it, "ปั่น"); } }
      else if (m.t === "sweet") it.sweet = m.v;
      else if (m.t === "milk") it.milk = m.v;
      else if (m.t === "note") { addNote(it, m.v); if (m.temp && !noTemp) it.temp = m.temp; }
    };
    for (const s of slots) {
      if (s.tok.t !== "menu") continue;
      const qty = s.qty == null ? 1 : s.qty;
      if (!(Number.isInteger(qty) && qty >= 1 && qty <= MAX_QTY)) { leftover.push((s.tok.raw + " " + s.qtyRaw).trim()); continue; }
      const it = { menu_id: s.tok.id, qty, temp: s.tok.temp || null, sweet: null, milk: null, note: "" };
      const tv = new Set(s.tok.temp ? [s.tok.temp] : []);
      for (const m of s.mods) { if (m.t === "temp") tv.add(m.v); else if (m.t === "ptn") tv.add("iced"); else if (m.t === "note" && m.temp) tv.add(m.temp); }
      const conflict = tv.size > 1;                         // เช่น "hot iced" → temp null + บอกใน leftover
      if (conflict) { it.temp = null; leftover.push([s.tok.raw].concat(s.mods.filter((m) => m.t === "temp" || m.t === "ptn").map((m) => m.raw)).join(" ")); }
      for (const m of s.mods) apply(it, s.tok, m, conflict);
      for (const m of globals) {
        if ((m.t === "temp" || m.t === "ptn") && (it.temp != null || conflict)) continue;
        if (m.t === "sweet" && it.sweet != null) continue;
        if (m.t === "milk" && it.milk != null) continue;
        apply(it, s.tok, m, false);
      }
      it.menu_id = variantOf(it.menu_id, it.temp);
      if (it.sweet == null && dsw) {                              // เมนูที่ไม่มีของหวานเลย (mix = ["none"]) ไม่โดนค่าเริ่มต้นที่ไม่ใช่ none
        const mx = lex.menuById[it.menu_id] && lex.menuById[it.menu_id].mix;
        it.sweet = dsw !== "none" && Array.isArray(mx) && mx.length === 1 && mx[0] === "none" ? "none" : dsw;
      }
      items.push(it);
    }
    return { items, leftover, ok: leftover.length === 0 && items.length >= 1 };
  }

  // ================================================================ ตรวจผลจาก AI
  function validateAiItems(raw, menus) {
    const list = Array.isArray(menus) ? menus : (menus && menus.menus) || [];
    const ids = new Set(list.map((m) => m.id));
    const src = Array.isArray(raw) ? raw : raw && Array.isArray(raw.items) ? raw.items : [];
    const leftover = [];
    if (raw && !Array.isArray(raw) && Array.isArray(raw.leftover)) for (const l of raw.leftover) if (typeof l === "string" && l.trim()) leftover.push(l.trim().slice(0, 80));
    const items = [];
    for (const r of src) {
      if (!r || typeof r !== "object") continue;
      const label = String(r.menu_id == null ? (r.note || "?") : r.menu_id).slice(0, 80);
      if (typeof r.menu_id !== "string" || !ids.has(r.menu_id)) { leftover.push(label); continue; }
      let q = r.qty == null ? 1 : typeof r.qty === "string" && r.qty.trim() !== "" ? Number(r.qty) : r.qty;
      if (typeof q !== "number" || !isFinite(q) || Math.round(q) < 1 || Math.round(q) > MAX_QTY) { leftover.push(label); continue; }
      const pick = (v, allowed) => (typeof v === "string" && allowed.includes(v) ? v : null);
      items.push({
        menu_id: r.menu_id, qty: Math.round(q),
        temp: pick(r.temp, TEMPS), sweet: pick(r.sweet, SWEETS), milk: pick(r.milk, MILKS),
        note: typeof r.note === "string" ? r.note.slice(0, 80) : "",
      });
    }
    const unknown_drinks = [];
    if (raw && !Array.isArray(raw) && Array.isArray(raw.unknown_drinks)) {
      for (const u of raw.unknown_drinks) {
        if (typeof u !== "string") continue;
        const t = u.trim();
        if (!t || t.length > 60 || unknown_drinks.includes(t)) continue;
        if (unknown_drinks.length >= 10) break;
        unknown_drinks.push(t);
      }
    }
    return { items, leftover, unknown_drinks };
  }

  // ลบเบอร์โทร (9–10 หลัก หรือ +66… 11–12 หลัก) ก่อนส่ง AI
  function stripPhones(text) {
    const s = String(text == null ? "" : text);
    return s.replace(/\(?\+?\d{2,}\)?(?:[\s.-]\(?\d{2,}\)?){0,5}/g, (m) => {
      const digits = m.replace(/\D/g, "");
      const cc = /^\+?\s*66/.test(m.trim()) || /^\(?\+66/.test(m);
      return (digits.length >= 9 && digits.length <= 10) || (cc && digits.length >= 11 && digits.length <= 12) ? "" : m;
    }).replace(/[ \t]{2,}/g, " ").trim();
  }

  // ================================================================ ที่เก็บ + migrate
  const isObj = (x) => x && typeof x === "object" && !Array.isArray(x);
  const finite = (x) => typeof x === "number" && isFinite(x);
  const clone = (x) => JSON.parse(JSON.stringify(x));
  const hasOwn = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
  const DROP = {};                                   // สัญลักษณ์: ทิ้งออร์เดอร์นี้เงียบ ๆ (เมนูไม่รู้จักหมด)
  let keySeq = 0;
  const rnd = () => Math.random().toString(36).slice(2, 6).padEnd(4, "0");
  const newKey = () => "k" + (keySeq++).toString(36) + rnd() + rnd();

  function fixCups(cups, qty) {
    const out = [];
    for (let i = 0; i < qty; i++) {
      const c = Array.isArray(cups) && isObj(cups[i]) ? cups[i] : {};
      out.push({ start: finite(c.start) ? c.start : null, done: finite(c.done) ? c.done : null });
    }
    return out;
  }
  function fixLabel(l) {
    if (!isObj(l)) return null;
    const th = typeof l.th === "string" ? l.th.trim().slice(0, 60) : "", en = typeof l.en === "string" ? l.en.trim().slice(0, 60) : "";
    return th || en ? { th: th || en, en: en || th } : null;
  }
  function fixItem(it) {
    if (!isObj(it) || typeof it.menu_id !== "string" || !it.menu_id) return null;
    const qty = Math.round(Number(it.qty));
    if (!finite(qty) || qty < 1 || qty > MAX_QTY) return null;
    const f = {
      key: typeof it.key === "string" && it.key && it.key.length <= 40 ? it.key : newKey(),
      menu_id: it.menu_id, qty,
      temp: TEMPS.includes(it.temp) ? it.temp : null,
      sweet: SWEETS.includes(it.sweet) ? it.sweet : null,
      milk: MILKS.includes(it.milk) ? it.milk : null,
      note: typeof it.note === "string" ? it.note.slice(0, 200) : "",
      cups: fixCups(it.cups, qty),
    };
    const lb = fixLabel(it.label);
    if (lb && it.menu_id.startsWith("c-")) {
      f.label = lb;
      if (finite(it.prep_s) && it.prep_s >= 10 && it.prep_s <= 1800) f.prep_s = it.prep_s;
    }      // ชื่อเมนูของร้าน ณ ตอนสั่ง (ลบเมนูแล้วยังแสดงได้)
    return f;
  }
  function fixOrder(o, isKnown) {
    if (!isObj(o) || typeof o.id !== "string" || !o.id || !finite(o.created) || !Array.isArray(o.items)) return null;
    if (!["open", "done", "cancelled"].includes(o.status)) return null;
    const items = [], keys = new Set();
    for (const x of o.items) {
      const f = fixItem(x);
      if (!f) return null;                           // รูปแบบพัง → ทั้ง key ถือว่าเสีย
      if (isKnown && !isKnown(f.menu_id) && !f.label) continue;  // (ของร้านที่ลบแล้วแต่มี label ยังเก็บไว้) menu_id ปลอม/ไม่รู้จัก ("__proto__" ฯลฯ) → ทิ้งรายการนั้น
      if (keys.has(f.key)) f.key = newKey();
      keys.add(f.key); items.push(f);
    }
    if (!items.length) return isKnown ? DROP : null;
    return {
      id: o.id, no: finite(o.no) ? o.no : 0, created: o.created,
      pin: finite(o.pin) ? o.pin : null, status: o.status,
      done_at: finite(o.done_at) ? o.done_at : null,
      note: typeof o.note === "string" ? o.note.slice(0, 200) : "", items,
    };
  }
  function fixSettings(s, dflt, isKnown) {
    const o = { sla_s: dflt.sla_s, soon_s: 60, prep_override: Object.create(null), restock: [], sound: false, default_sweet: "none", learn_prep: true };
    if (!isObj(s)) return o;
    if (finite(s.sla_s) && s.sla_s > 0) o.sla_s = s.sla_s;
    if (finite(s.soon_s) && s.soon_s >= 0) o.soon_s = s.soon_s;
    if (isObj(s.prep_override)) for (const [k, v] of Object.entries(s.prep_override)) if (k !== "__proto__" && (!isKnown || isKnown(k)) && finite(v) && v > 0) o.prep_override[k] = v;
    if (Array.isArray(s.restock)) {
      for (const r of s.restock) {
        if (!isObj(r) || typeof r.id !== "string" || !r.id || !finite(r.every_min) || r.every_min <= 0) continue;
        o.restock.push({ id: r.id, label: typeof r.label === "string" ? r.label.slice(0, 60) : r.id, every_min: r.every_min, last: finite(r.last) ? r.last : 0 });
      }
    }
    if (typeof s.sound === "boolean") o.sound = s.sound;
    if (SWEETS.includes(s.default_sweet)) o.default_sweet = s.default_sweet;
    if (typeof s.learn_prep === "boolean") o.learn_prep = s.learn_prep;
    return o;
  }
  const CUP_MIN_S = 10, CUP_MAX_S = 600, RECENT_MAX = 50, LEARN_WINDOW = 20, LEARN_MIN_N = 5;
  const cleanRecent = (a) => (Array.isArray(a) ? a.filter((x) => finite(x) && x >= CUP_MIN_S && x <= CUP_MAX_S).slice(-RECENT_MAX) : []);
  function fixStats(s, isKnown) {
    if (!isObj(s) || !Array.isArray(s.days)) return null;
    const days = [];
    for (const d of s.days) {
      if (!isObj(d) || typeof d.day !== "string") continue;
      const cup_s = Object.create(null);
      if (isObj(d.cup_s)) for (const [k, v] of Object.entries(d.cup_s)) {
        if (k === "__proto__" || (isKnown && !isKnown(k))) continue;
        if (Array.isArray(v)) { if (finite(v[0]) && finite(v[1])) cup_s[k] = { sum: v[0], n: v[1], recent: [] }; }      // v1 [sum, n] → v2
        else if (isObj(v) && finite(v.sum) && finite(v.n)) cup_s[k] = { sum: v.sum, n: v.n, recent: cleanRecent(v.recent) };
      }
      days.push({ day: d.day, done: finite(d.done) ? d.done : 0, cancelled: finite(d.cancelled) ? d.cancelled : 0, avg_wait_s: finite(d.avg_wait_s) ? d.avg_wait_s : 0, cup_s });
    }
    return { v: 2, days };
  }
  // ---------------- เมนูของร้าน (custom) · plan §4.7
  const COMP_KEYS = { espresso: ["เอสเปรสโซ", "Espresso"], coffee: ["กาแฟ", "Coffee"], milk: ["นม", "Milk"], water: ["น้ำ", "Water"], ice: ["น้ำแข็ง", "Ice"],
    syrup: ["ไซรัป", "Syrup"], sauce: ["ซอส", "Sauce"], cream: ["ครีม", "Cream"], foam: ["ฟองนม", "Foam"], tea: ["ชา", "Tea"], other: ["อื่น ๆ", "Other"] };
  const COMP_UNITS = { shot: ["ช็อต", "shot"], ml: ["มล.", "ml"], g: ["ก.", "g"], pump: ["ปั๊ม", "pump"], tsp: ["ช้อนชา", "tsp"], cm: ["ซม.", "cm"], s: ["วิ", "s"] };
  const CUSTOM_TEMPS = ["hot", "iced", "both"];
  const MAX_CUSTOM = 200;
  const num2 = (x) => String(Math.round(x * 100) / 100);
  function fixComponent(c) {
    if (!isObj(c) || !hasOwn(COMP_KEYS, c.key) || !hasOwn(COMP_UNITS, c.unit)) return null;
    if (!finite(c.amount)) return null;
    const amt = Math.max(0, c.amount);
    let step = 1;
    if (c.step !== undefined && c.step !== null) { if (!finite(c.step) || c.step <= 0) return null; step = c.step; }
    let lo = finite(c.min) ? Math.max(0, c.min) : 0, hi = finite(c.max) ? c.max : (amt > 0 ? amt * 2 : 10);
    if (hi <= 0 && amt > 0) hi = amt;                  // max = 0 แต่ amount > 0 → max = amount
    if (lo > hi) { const t = lo; lo = hi; hi = t; }
    const amount = Math.min(hi, Math.max(lo, amt));
    const lab = (v, d) => (typeof v === "string" && v.trim() ? v.trim().slice(0, 40) : d);
    const dth = COMP_KEYS[c.key][0], den = COMP_KEYS[c.key][1];
    const lth = lab(c.label_th, null), len = lab(c.label_en, null);
    return { key: c.key, label_th: lth || (len && c.key === "other" ? len : dth), label_en: len || (lth && c.key === "other" ? lth : den), amount, unit: c.unit, min: lo, max: hi, step };
  }
  // ตรวจ + เติมช่องที่สร้างเอง (aliases, recipe_*) · ผิด → null · id/created ใส่ทีหลัง
  function fixCustomMenu(raw) {
    if (!isObj(raw)) return null;
    const nm = (v) => (typeof v === "string" ? v.trim() : "");
    let th = nm(raw.th), en = nm(raw.en);
    if (!th && !en) return null;
    th = th || en; en = en || th;
    if (th.length > 60 || en.length > 60) return null;
    if (!CUSTOM_TEMPS.includes(raw.temp)) return null;
    if (!Array.isArray(raw.components) || raw.components.length < 1 || raw.components.length > 12) return null;
    const components = [];
    for (const c of raw.components) { const f = fixComponent(c); if (!f) return null; components.push(f); }
    if (!finite(raw.prep_s)) return null;
    const prep_s = Math.min(1800, Math.max(10, Math.round(raw.prep_s)));
    const aliases = [];
    for (const n of [th, en]) { const a = n.toLowerCase().replace(/^[^\p{L}\p{N}]+/u, "").trim(); if (a && !aliases.includes(a)) aliases.push(a); }
    const part = (c, i) => c["label_" + (i ? "en" : "th")] + " " + num2(c.amount) + " " + COMP_UNITS[c.unit][i];
    const steps = (v) => (typeof v === "string" ? v.trim().slice(0, 1000) : "");
    return {
      th, en, group: "custom", temp: raw.temp, aliases, prep_s, components,
      recipe_th: components.map((c) => part(c, 0)).join(" + "), recipe_en: components.map((c) => part(c, 1)).join(" + "),
      steps_th: steps(raw.steps_th), steps_en: steps(raw.steps_en), source: raw.source === "ai" ? "ai" : "manual",
    };
  }
  function fixCustomStore(o) {
    if (!isObj(o) || !Array.isArray(o.menus)) return null;
    const menus = [], seen = new Set();
    for (const r of o.menus) {
      if (!isObj(r) || typeof r.id !== "string" || !/^c-[a-z0-9-]{1,60}$/.test(r.id) || seen.has(r.id)) continue;
      const m = fixCustomMenu(r);
      if (!m) continue;
      seen.add(r.id);
      menus.push(Object.assign({ id: r.id }, m, { created: finite(r.created) ? r.created : 0 }));
    }
    return { v: 1, menus: menus.slice(0, MAX_CUSTOM) };
  }
  const customShape = (m) => Object.assign(clone(m), { mix: [], batch: false, image: null });
  const slugOf = (m) => {
    const a = (/[a-z0-9]/i.test(m.en) ? m.en : /[a-z0-9]/i.test(m.th) ? m.th : "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 20).replace(/-+$/, "");
    return a || "menu";
  };

  // migrate: ตอนนี้ v1 → v1 · ใช้ไม่ได้/ผิดรูปแบบ → null (ผู้เรียกย้ายไป .bad แล้วเริ่มใหม่)
  // isKnown(menu_id) (ถ้าให้) = ตัวตรวจว่าเมนูมีจริง
  function migrate(obj, kind, dflt, isKnown) {
    if (!isObj(obj) || (kind === "stats" ? obj.v !== 1 && obj.v !== 2 : obj.v !== 1)) return null;
    dflt = dflt || { sla_s: 300 };
    if (!kind) return obj;
    if (kind === "queue") {
      if (typeof obj.day !== "string" || !Array.isArray(obj.orders)) return null;
      const orders = [];
      const seen = new Set();
      for (const raw of obj.orders) {
        const o = fixOrder(raw, isKnown);
        if (o === null) return null;
        if (o === DROP) continue;
        while (seen.has(o.id)) o.id = o.id.replace(/(-[a-z0-9]{4})?$/, "") + "-" + rnd();   // id ซ้ำ → ตั้ง id ใหม่
        seen.add(o.id);
        orders.push(o);
      }
      const n = Number.isInteger(obj.n) && obj.n >= 0 ? obj.n : orders.reduce((m, o) => Math.max(m, o.no), 0);
      return { v: 1, day: obj.day, n, orders };
    }
    if (kind === "settings") return Object.assign({ v: 1 }, fixSettings(obj, dflt, isKnown));
    if (kind === "stats") return fixStats(obj, isKnown);
    if (kind === "custom") return fixCustomStore(obj);
    return null;
  }

  function dayKey(ms) {
    const d = new Date(ms - DAY_CUTOFF_H * 3600000);
    const p = (x) => String(x).padStart(2, "0");
    return d.getFullYear() + "-" + p(d.getMonth() + 1) + "-" + p(d.getDate());
  }

  // ================================================================ คิว
  function create({ data, store, now }) {
    const rawNow = typeof now === "function" ? now : () => Date.now();
    let lastNow = Date.now();
    const clock = () => {                            // เวลาเพี้ยน (NaN/ไม่ใช่เลข) → ใช้ค่าที่ใช้ได้ล่าสุด
      let v; try { v = rawNow(); } catch (e) { v = NaN; }
      if (finite(v) && v > 0) lastNow = v;
      return lastNow;
    };
    const menus = (data && Array.isArray(data.menus)) ? data.menus : [];
    const byId = Object.create(null);
    for (const m of menus) if (m && typeof m.id === "string") byId[m.id] = m;
    const cById = Object.create(null);                // เมนูของร้าน (custom) ตาม id
    const isKnown = (id) => byId[id] !== undefined || cById[id] !== undefined;
    const variants = data && isObj(data.variants) ? data.variants : DEFAULT_VARIANTS;
    let menusCache = null;
    const dflt = { sla_s: data && finite(data.default_sla_s) ? data.default_sla_s : 300 };
    const mem = new Map();
    const st = store && typeof store.getItem === "function" && typeof store.setItem === "function" ? store : {
      getItem: (k) => (mem.has(k) ? mem.get(k) : null), setItem: (k, v) => { mem.set(k, String(v)); }, removeItem: (k) => { mem.delete(k); },
    };
    const sGet = (k) => { try { const v = st.getItem(k); return v == null ? null : String(v); } catch (e) { return null; } };
    const sSet = (k, v) => { try { st.setItem(k, v); return true; } catch (e) { return false; } };
    const sDel = (k) => { try { if (typeof st.removeItem === "function") st.removeItem(k); else st.setItem(k, ""); } catch (e) { /* ข้าม */ } };

    let Q, S, T, C;                    // queue · settings · stats · custom menus
    const last = { queue: undefined, settings: undefined, stats: undefined, custom: undefined };
    const reindex = () => { for (const k of Object.keys(cById)) delete cById[k]; for (const m of C.menus) cById[m.id] = m; menusCache = null; };

    function freshQueue() { return { v: 1, day: dayKey(clock()), n: 0, orders: [] }; }
    function freshSettings() { return Object.assign({ v: 1 }, fixSettings(null, dflt)); }
    function freshStats() { return { v: 2, days: [] }; }
    function freshCustom() { return { v: 1, menus: [] }; }

    function badNames(key) {
      const out = [];
      try { const idx = JSON.parse(sGet(BAD_INDEX) || "{}"); if (isObj(idx) && Array.isArray(idx[key])) out.push(...idx[key]); } catch (e) { /* ข้าม */ }
      try { if (typeof st.length === "number" && typeof st.key === "function") for (let i = 0; i < st.length; i++) { const k = st.key(i); if (k && k.startsWith(key + ".bad.")) out.push(k); } } catch (e) { /* ข้าม */ }
      return Array.from(new Set(out));
    }
    function quarantine(key, raw) {
      let ms = clock();
      while (sGet(key + ".bad." + ms)) ms++;
      const name = key + ".bad." + ms;
      sSet(name, raw);
      const names = badNames(key).filter((x) => sGet(x) || x === name);
      if (!names.includes(name)) names.push(name);
      const ts = (x) => parseInt(x.slice(x.lastIndexOf(".") + 1), 10) || 0;
      names.sort((a, b) => ts(a) - ts(b));
      while (names.length > 3) sDel(names.shift());
      let idx = {};
      try { idx = JSON.parse(sGet(BAD_INDEX) || "{}"); } catch (e) { idx = {}; }
      if (!isObj(idx)) idx = {};
      idx[key] = names;
      sSet(BAD_INDEX, JSON.stringify(idx));
    }
    function loadKey(which) {
      const key = KEY[which];
      const raw = sGet(key);
      last[which] = raw;
      let val = null, bad = false;
      if (raw == null || raw === "") val = null;
      else {
        try { val = migrate(JSON.parse(raw), which, dflt, isKnown); } catch (e) { val = null; }
        if (val == null) bad = true;
      }
      if (bad) quarantine(key, raw);
      if (which === "queue") Q = val || freshQueue();
      else if (which === "settings") S = val || freshSettings();
      else if (which === "stats") T = val || freshStats();
      else { C = val || freshCustom(); reindex(); }
      if (bad) persist(which);
    }
    function persist(which) {                        // true = เขียนแล้วอ่านกลับได้ตรง
      const obj = which === "queue" ? Q : which === "settings" ? S : which === "stats" ? T : C;
      const text = JSON.stringify(obj);
      const ok = sSet(KEY[which], text) && sGet(KEY[which]) === text;
      if (ok) last[which] = text;
      return ok;
    }
    function reload() { loadKey("custom"); loadKey("queue"); loadKey("settings"); loadKey("stats"); }
    function sync() { for (const w of ["custom", "queue", "settings", "stats"]) if (sGet(KEY[w]) !== last[w]) loadKey(w); }

    // ข้ามวันทำการ (ตัดที่ 04:00): done/cancelled ของวันเก่าสรุปลง stats แล้วลบ · open อยู่ต่อ · วันไม่ย้อนกลับ
    // (ตั้งใจ: นาฬิกาย้อนต้องไม่รีเซ็ตเลขคิว · review R5 ไม่รับข้อ "วันอนาคตค้าง" — แก้ที่นาฬิกาเครื่อง)
    function rollover() {
      const today = dayKey(clock());
      if (today <= Q.day) return;
      const closed = Q.orders.filter((o) => o.status !== "open");
      if (closed.length) {
        let d = T.days.find((x) => x.day === Q.day);
        if (!d) { d = { day: Q.day, done: 0, cancelled: 0, avg_wait_s: 0, cup_s: Object.create(null) }; T.days.push(d); }
        let sumWait = d.avg_wait_s * d.done, nDone = d.done;
        const cups = [];
        for (const o of closed) {
          if (o.status === "cancelled") { d.cancelled++; continue; }
          nDone++; sumWait += Math.max(0, ((o.done_at == null ? o.created : o.done_at) - o.created) / 1000);
          for (const it of o.items) for (const c of it.cups) {
            if (c.start == null || c.done == null || !isKnown(it.menu_id)) continue;
            const e = hasOwn(d.cup_s, it.menu_id) ? d.cup_s[it.menu_id] : (d.cup_s[it.menu_id] = { sum: 0, n: 0, recent: [] });
            const sec = Math.max(0, (c.done - c.start) / 1000);
            e.sum += sec; e.n += 1;
            if (sec >= CUP_MIN_S && sec <= CUP_MAX_S) { cups.push({ id: it.menu_id, done: c.done, sec }); }
          }
        }
        cups.sort((a, b) => a.done - b.done);               // เก่า → ใหม่ ต่อท้าย recent
        for (const x of cups) { const e = d.cup_s[x.id]; e.recent.push(x.sec); if (e.recent.length > RECENT_MAX) e.recent.splice(0, e.recent.length - RECENT_MAX); }
        d.done = nDone; d.avg_wait_s = nDone ? sumWait / nDone : 0;
        T.days.sort((a, b) => (a.day < b.day ? -1 : a.day > b.day ? 1 : 0));
        while (T.days.length > STATS_DAYS) T.days.shift();
        persist("stats");
      }
      Q.orders = Q.orders.filter((o) => o.status === "open");
      Q.day = today; Q.n = 0;
      persist("queue");
    }
    const enter = () => { sync(); rollover(); };

    // ธุรกรรม: เขียนไม่สำเร็จ (โควต้าเต็ม/ถูกบล็อก) → ย้อนสถานะในหน่วยความจำกลับ, คืน failVal, ตั้ง Queue.lastError = "storage"
    const snapshot = () => ({ Q: JSON.stringify(Q), S: JSON.stringify(S), T: JSON.stringify(T), C: JSON.stringify(C) });
    const restore = (sn) => { Q = JSON.parse(sn.Q); S = JSON.parse(sn.S); T = JSON.parse(sn.T); C = JSON.parse(sn.C); reindex(); };
    function commit(keys, sn) {
      const written = [];
      for (const w of keys) {
        if (!persist(w)) {
          restore(sn);
          for (const x of written) persist(x);       // ที่เขียนไปแล้วเขียนคืนเป็นของเดิม
          Queue.lastError = "storage";
          return false;
        }
        written.push(w);
      }
      Queue.lastError = null;
      return true;
    }
    function tx(failVal, fn, keys) {
      enter();
      const sn = snapshot();
      const r = fn();
      if (r === null || r === false || r === undefined) return r === undefined ? failVal : r;
      return commit(keys || ["queue"], sn) ? r : failVal;
    }

    // ค่ากลางของเวลาจริงต่อแก้ว: 20 ค่าล่าสุด (วันนี้สด ๆ ก่อน แล้วย้อนวัน) · < 5 ค่า → null
    function learnedPrep(id) {
      if (typeof id !== "string" || !isKnown(id)) return null;
      const live = [];
      for (const o of Q.orders) for (const it of o.items) {
        if (it.menu_id !== id) continue;
        for (const c of it.cups) {
          if (c.start == null || c.done == null) continue;
          const sec = (c.done - c.start) / 1000;
          if (sec >= CUP_MIN_S && sec <= CUP_MAX_S) live.push({ done: c.done, sec });
        }
      }
      live.sort((a, b) => b.done - a.done);
      const xs = live.map((x) => x.sec);
      const todayKey = dayKey(clock());   // v10: วันอนาคต (นาฬิกาเพี้ยน) ไม่ใช้เรียน — ไม่งั้นค้างอันดับแรกตลอด
      const days = T.days.filter((d) => d.day <= todayKey).sort((a, b) => (a.day < b.day ? 1 : a.day > b.day ? -1 : 0));
      for (const d of days) {
        if (xs.length >= LEARN_WINDOW) break;
        const e = hasOwn(d.cup_s, id) ? d.cup_s[id] : null;
        if (e && Array.isArray(e.recent)) for (let i = e.recent.length - 1; i >= 0; i--) xs.push(e.recent[i]);
      }
      const w = xs.slice(0, LEARN_WINDOW);
      if (w.length < LEARN_MIN_N) return null;
      w.sort((a, b) => a - b);
      const h = w.length >> 1;
      const med = w.length % 2 ? w[h] : (w[h - 1] + w[h]) / 2;
      return { s: Math.max(1, Math.round(med)), n: w.length };
    }
    const prep = (id, item) => {
      const o = typeof id === "string" && hasOwn(S.prep_override, id) ? S.prep_override[id] : undefined;
      if (finite(o) && o > 0) return o;
      if (S.learn_prep !== false) { const l = learnedPrep(id); if (l) return l.s; }
      const m = typeof id === "string" ? (byId[id] || cById[id]) : undefined;
      if (m && finite(m.prep_s) && m.prep_s > 0) return m.prep_s;
      return item && !m && finite(item.prep_s) && item.prep_s > 0 ? item.prep_s : DEFAULT_PREP_S;     // เมนูของร้านที่ลบแล้ว: ใช้เวลาที่เก็บไว้กับรายการ
    };
    const find = (id) => (typeof id === "string" ? Q.orders.find((o) => o.id === id) || null : null);
    const cupAt = (o, i, c) => {
      if (!o || !Number.isInteger(i) || !Number.isInteger(c)) return null;
      const it = o.items[i];
      return it && it.cups[c] ? it.cups[c] : null;
    };
    const remaining = (o, t) => {
      let r = 0;
      for (const it of o.items) for (const c of it.cups) {
        if (c.done != null) continue;
        const el = c.start != null ? Math.max(0, (t - c.start) / 1000) : 0;
        r += Math.max(0, prep(it.menu_id, it) - el);
      }
      return r;
    };
    const unfinished = (items) => items.reduce((n, it) => n + it.cups.filter((c) => c.done == null).length, 0);
    const finishIfAllDone = (o) => {
      if (o.status === "open" && o.items.every((it) => it.cups.every((c) => c.done != null))) { o.status = "done"; o.done_at = clock(); o.pin = null; renumberPins(); }
    };
    function renumberPins() {
      Q.orders.filter((o) => o.status === "open" && o.pin != null).sort((a, b) => a.pin - b.pin).forEach((o, i) => { o.pin = i + 1; });
    }
    const out = (o) => clone(o);
    const snap = (f) => { const m = cById[f.menu_id]; if (m) { f.label = { th: m.th, en: m.en }; f.prep_s = m.prep_s; } else { delete f.label; delete f.prep_s; } };
    function allMenus() {
      if (!menusCache) {
        menusCache = menus.concat(C.menus.map(customShape));
        Object.defineProperty(menusCache, "variants", { value: variants, enumerable: false });
      }
      return menusCache;
    }

    function sorted() {
      const t = clock(), sla = S.sla_s * 1000;
      const rows = Q.orders.filter((o) => o.status === "open").map((o) => {
        const rem = remaining(o, t);
        return { o, rem, slack: (o.created + sla - t) / 1000 - rem };
      });
      rows.sort((a, b) => {
        const pa = a.o.pin != null, pb = b.o.pin != null;
        if (pa !== pb) return pa ? -1 : 1;
        if (pa && a.o.pin !== b.o.pin) return a.o.pin - b.o.pin;
        if (a.slack !== b.slack) return a.slack - b.slack;
        if (a.o.created !== b.o.created) return a.o.created - b.o.created;
        return a.o.no - b.o.no;
      });
      let cum = 0;
      return rows.map((r) => {
        cum += r.rem;
        const deadline = r.o.created + sla;
        const late = t + cum * 1000 > deadline;
        const overdue = t > deadline;                // เลยเวลาจริงแล้ว (ต่างจาก late = ประมาณจาก eta)
        const margin = (deadline - (t + cum * 1000)) / 1000;
        const soonFlag = !late && margin < S.soon_s;
        const row = Object.assign(clone(r.o), {
          slack_s: r.slack, remaining_s: r.rem, eta_s: cum, late, overdue,
          reason: { code: r.o.pin != null ? "pinned" : late ? "late" : soonFlag ? "soon" : "ok", minutes: Math.floor(Math.max(0, t - r.o.created) / 60000) },
          _margin: margin,
        });
        row.items.forEach((it) => { it.overdue = overdue && it.cups.some((c) => c.done == null); });
        return row;
      });
    }
    const stripInternal = (rows) => rows.map((r) => { delete r._margin; return r; });

    const Queue = {
      lastError: null,
      menus() { enter(); return allMenus(); },
      customMenus() { enter(); return clone(C.menus); },
      saveCustomMenu(def) {
        return tx(null, () => {
          if (!isObj(def)) return null;
          const old = typeof def.id === "string" ? C.menus.find((m) => m.id === def.id) : null;
          if (!old && C.menus.length >= MAX_CUSTOM) return null;
          Queue.lastError = null;
          const f = fixCustomMenu(def);
          if (!f) return null;
          const vocab = lexFor([]);
          for (const n of [f.th, f.en]) {                                  // ชื่อที่เป็นแค่คำศัพท์ในตัว (ร้อน/หวาน/นม/ตัวเลข/กาแฟ ฯลฯ) ห้ามใช้
            const nn = norm(n), tk = tokenize(nn, vocab);
            let rest = nn;
            for (const x of tk) if (x.t !== "unk" && x.t !== "menu") rest = rest.replace(x.raw, " ");
            if (!/[\p{L}\p{N}]/u.test(rest)) { Queue.lastError = "reserved-name"; return null; }
          }
          let id;
          if (old) id = old.id;
          else do { id = "c-" + slugOf(f) + "-" + rnd(); } while (isKnown(id));
          const cm = Object.assign({ id }, f, { created: old ? old.created : clock() });
          if (old) C.menus[C.menus.indexOf(old)] = cm; else C.menus.push(cm);
          reindex();
          return customShape(cm);
        }, ["custom"]);
      },
      deleteCustomMenu(id) {
        return tx(false, () => {
          const i = typeof id === "string" ? C.menus.findIndex((m) => m.id === id) : -1;
          if (i < 0) return false;
          C.menus.splice(i, 1);
          reindex();
          if (hasOwn(S.prep_override, id)) delete S.prep_override[id];
          return true;
        }, ["custom", "settings"]);
      },
      add(items, note) {
        return tx(null, () => {
          if (!Array.isArray(items) || !items.length) return null;
          const fixed = [];
          for (const it of items) {
            const f = fixItem(Object.assign({}, it, { cups: undefined, key: undefined }));
            if (!f || !isKnown(f.menu_id)) return null;
            snap(f);
            fixed.push(f);
          }
          Q.n += 1;
          let id;
          do { id = Q.day + "#" + Q.n + "-" + rnd(); } while (Q.orders.some((x) => x.id === id));
          const o = { id, no: Q.n, created: clock(), pin: null, status: "open", done_at: null, note: typeof note === "string" ? note.slice(0, 200) : "", items: fixed };
          Q.orders.push(o);
          return out(o);
        });
      },
      update(id, patch) {
        return tx(null, () => {
          const o = find(id);
          if (!o || !isObj(patch)) return null;
          let items = null;
          if (patch.items !== undefined) {
            if (!Array.isArray(patch.items) || !patch.items.length) return null;
            const claimed = new Set(patch.items.filter((x) => isObj(x) && typeof x.key === "string").map((x) => x.key));
            const used = new Set();
            items = [];
            for (let i = 0; i < patch.items.length; i++) {
              const raw = patch.items[i];
              const f = fixItem(Object.assign({}, raw, { cups: undefined, key: undefined }));
              if (!f) return null;
              if (!isKnown(f.menu_id)) {                                       // เมนูของร้านที่ถูกลบแล้ว: รับเฉพาะที่ออร์เดอร์นี้มีอยู่เดิม
                const prev = o.items.find((x) => x.menu_id === f.menu_id && x.label);
                if (!prev) return null;
                if (!f.label) f.label = clone(prev.label);
                if (f.prep_s == null && prev.prep_s != null) f.prep_s = prev.prep_s;
              } else snap(f);
              // จับคู่แก้วตามตัวตนของรายการ (key) ไม่ใช่ตามลำดับ · ไม่มี key → ใช้รายการเดิมที่ลำดับเดียวกัน (ถ้ายังไม่มีใครอ้างถึง)
              let old = null;
              if (isObj(raw) && typeof raw.key === "string" && raw.key) old = o.items.find((x) => x.key === raw.key && !used.has(x.key)) || null;
              else { const c = o.items[i]; if (c && !claimed.has(c.key) && !used.has(c.key)) old = c; }
              if (old) {
                used.add(old.key); f.key = old.key;
                if (old.menu_id === f.menu_id) {
                  const cups = old.cups.map((c) => ({ start: c.start, done: c.done }));
                  while (cups.length > f.qty) {                                  // ลดจำนวน: ทิ้งแก้วที่ยังไม่เริ่มก่อน (จากท้าย)
                    let idx = -1;
                    for (let j = cups.length - 1; j >= 0; j--) if (cups[j].start == null && cups[j].done == null) { idx = j; break; }
                    if (idx < 0) idx = cups.length - 1;
                    cups.splice(idx, 1);
                  }
                  while (cups.length < f.qty) cups.push({ start: null, done: null });
                  f.cups = cups;
                }
              }
              items.push(f);
            }
          }
          if (typeof patch.note === "string") o.note = patch.note.slice(0, 200);
          if (items) {
            const before = unfinished(o.items);
            o.items = items;
            if (o.status === "open") finishIfAllDone(o);
            else if (unfinished(items) > before) { o.status = "open"; o.done_at = null; o.pin = null; }   // เพิ่มแก้วที่ยังไม่เสร็จ → เปิดออร์เดอร์ใหม่
          }
          return out(o);
        });
      },
      move(id, dir) {
        return tx(false, () => {
          if (dir !== -1 && dir !== 1) return false;
          const rows = sorted();
          const i = rows.findIndex((r) => r.id === id);
          const j = i + dir;
          if (i < 0 || j < 0 || j >= rows.length) return false;
          const ids = rows.map((r) => r.id);
          [ids[i], ids[j]] = [ids[j], ids[i]];
          const top = j;                                                       // ตำแหน่งใหม่ของตัวที่ย้าย: บนสุดถึงตรงนี้ → pinned 1..k
          const wasPinned = new Set(rows.filter((r) => r.pin != null).map((r) => r.id));
          const pinnedTail = ids.slice(top + 1).filter((x) => wasPinned.has(x));   // pin เดิมที่อยู่ต่ำกว่า: คงไว้ ต่อท้ายเลข
          ids.slice(0, top + 1).concat(pinnedTail).forEach((oid, n) => { find(oid).pin = n + 1; });
          return true;
        });
      },
      unpin(id) {
        return tx(false, () => {
          const o = find(id);
          if (!o || o.status !== "open" || o.pin == null) return false;
          o.pin = null; renumberPins();
          return true;
        });
      },
      cancel(id) {
        return tx(null, () => {
          const o = find(id);
          if (!o || o.status !== "open") return null;
          o.status = "cancelled"; o.pin = null; o.done_at = clock();
          renumberPins();
          return out(o);
        });
      },
      complete(id) {
        return tx(null, () => {
          const o = find(id);
          if (!o || o.status !== "open") return null;
          const t = clock();
          for (const it of o.items) for (const c of it.cups) if (c.done == null) c.done = t;
          o.status = "done"; o.done_at = t; o.pin = null;
          renumberPins();
          return out(o);
        });
      },
      reopen(id) {
        return tx(null, () => {
          const o = find(id);
          if (!o || o.status === "open") return null;
          o.status = "open"; o.done_at = null; o.pin = null;
          for (const it of o.items) for (const c of it.cups) c.done = null;   // เปิดแล้วต้องทำต่อได้จริง: เก็บ start ล้าง done
          return out(o);
        });
      },
      startCup(id, i, c) {
        return tx(null, () => {
          const o = find(id), cup = cupAt(o, i, c);
          if (!cup || o.status !== "open" || cup.done != null) return null;
          if (cup.start == null) cup.start = clock();
          return out(o);
        });
      },
      stopCup(id, i, c) {
        return tx(null, () => {
          const o = find(id), cup = cupAt(o, i, c);
          if (!cup || o.status !== "open" || cup.done != null) return null;
          const t = clock();
          if (cup.start == null) cup.start = t;
          cup.done = t;
          finishIfAllDone(o);
          return out(o);
        });
      },
      undoCup(id, i, c) {
        return tx(null, () => {
          const o = find(id), cup = cupAt(o, i, c);
          if (!cup || o.status === "cancelled" || cup.done == null) return null;
          cup.done = null;
          if (o.status === "done") { o.status = "open"; o.done_at = null; }
          return out(o);
        });
      },
      list() { enter(); return stripInternal(sorted()); },
      cupState(id, i, c) {
        enter();
        const o = find(id), cup = cupAt(o, i, c);
        if (!cup) return null;
        const target = prep(o.items[i].menu_id, o.items[i]);
        if (cup.done != null) return { elapsed_s: cup.start != null ? Math.max(0, (cup.done - cup.start) / 1000) : 0, target_s: target, level: "done" };
        if (cup.start == null) return { elapsed_s: 0, target_s: target, level: "idle" };
        const el = Math.max(0, (clock() - cup.start) / 1000);
        return { elapsed_s: el, target_s: target, level: el <= target ? "ok" : el <= target * 1.5 ? "warn" : "over" };
      },
      // ลำดับ: overdue (เลยเวลาจริง) → restock → cup-over → late (คาดว่าจะเลย แต่ยังไม่เลย) → soon
      reminders() {
        enter();
        const rows = sorted();
        const t = clock(), sla = S.sla_s * 1000;
        const R = { overdue: [], restock: [], cupOver: [], late: [], soon: [] };
        for (const r of rows) {
          if (r.overdue) R.overdue.push({ kind: "overdue", id: r.id, seconds: (t - (r.created + sla)) / 1000 });
          else if (r.late) R.late.push({ kind: "late", id: r.id, seconds: -r._margin });
          else if (r._margin < S.soon_s) R.soon.push({ kind: "soon", id: r.id, seconds: r._margin });
        }
        for (const r of rows) {
          r.items.forEach((it, ii) => it.cups.forEach((c, ci) => {
            if (c.done != null || c.start == null) return;
            const el = (t - c.start) / 1000, target = prep(it.menu_id, it);
            if (el > target * 1.5) R.cupOver.push({ kind: "cup-over", id: r.id, itemIdx: ii, cupIdx: ci, seconds: el - target });
          }));
        }
        for (const rs of S.restock) {
          const over = (t - rs.last) / 1000 - rs.every_min * 60;
          if (over >= 0) R.restock.push({ kind: "restock", restock_id: rs.id, seconds: over });
        }
        return [].concat(R.overdue, R.restock, R.cupOver, R.late, R.soon);
      },
      settings() { enter(); return clone(S); },
      setSettings(patch) {
        return tx(null, () => {
          if (!isObj(patch)) return clone(S);
          const merged = Object.assign({}, S);
          if (finite(patch.sla_s) && patch.sla_s > 0) merged.sla_s = patch.sla_s;
          if (finite(patch.soon_s) && patch.soon_s >= 0) merged.soon_s = patch.soon_s;
          if (isObj(patch.prep_override)) merged.prep_override = patch.prep_override;
          if (Array.isArray(patch.restock)) merged.restock = patch.restock;
          if (typeof patch.sound === "boolean") merged.sound = patch.sound;
          if (SWEETS.includes(patch.default_sweet)) merged.default_sweet = patch.default_sweet;
          if (typeof patch.learn_prep === "boolean") merged.learn_prep = patch.learn_prep;
          const next = fixSettings(merged, dflt, isKnown);
          if (Array.isArray(patch.restock)) {
            const t = clock();
            next.restock = [];
            for (const r of patch.restock) {
              if (!isObj(r) || typeof r.id !== "string" || !r.id || !finite(r.every_min) || r.every_min <= 0) continue;
              const old = S.restock.find((x) => x.id === r.id);
              next.restock.push({ id: r.id, label: typeof r.label === "string" ? r.label.slice(0, 60) : r.id, every_min: r.every_min, last: finite(r.last) ? r.last : old ? old.last : t });
            }
          }
          S = Object.assign({ v: 1 }, next);
          return clone(S);
        }, ["settings"]);
      },
      restockDone(rid) {
        return tx(false, () => {
          const r = S.restock.find((x) => x.id === rid);
          if (!r) return false;
          r.last = clock();
          return true;
        }, ["settings"]);
      },
      prep(id, item) { enter(); return prep(id, item); },
      learnedPrep(id) { enter(); return learnedPrep(id); },
      history() {
        enter();
        const dn = Q.orders.filter((o) => o.status === "done"), cn = Q.orders.filter((o) => o.status === "cancelled");
        const avg = dn.length ? dn.reduce((s, o) => s + Math.max(0, ((o.done_at == null ? o.created : o.done_at) - o.created) / 1000), 0) / dn.length : 0;
        return { done_today: dn.length, cancelled_today: cn.length, avg_wait_s: avg, days: clone(T.days) };
      },
      exportJSON() {
        enter();
        return JSON.stringify({ app: "cea-barista", v: 1, queue: Q, settings: S, stats: T, custom: C });
      },
      importJSON(text) {
        let obj;
        try { obj = JSON.parse(String(text)); } catch (e) { return { ok: false, error: "not JSON" }; }
        if (!isObj(obj) || obj.app !== "cea-barista" || obj.v !== 1) return { ok: false, error: "not a barista export" };
        let c = null;
        if (obj.custom !== undefined) { c = migrate(obj.custom, "custom"); if (!c) return { ok: false, error: "bad custom" }; }
        const cids = c ? new Set(c.menus.map((m) => m.id)) : null;
        const known = c ? (id) => byId[id] !== undefined || cids.has(id) : isKnown;
        const q = migrate(obj.queue, "queue", dflt, known);
        if (!q) return { ok: false, error: "bad queue" };
        let s = freshSettings(), t = freshStats();
        if (obj.settings !== undefined) { s = migrate(obj.settings, "settings", dflt, known); if (!s) return { ok: false, error: "bad settings" }; }
        if (obj.stats !== undefined) { t = migrate(obj.stats, "stats", dflt, known); if (!t) return { ok: false, error: "bad stats" }; }
        enter();
        const sn = snapshot();
        Q = q; S = s; T = t;
        if (c) { C = c; reindex(); }
        if (!commit(c ? ["custom", "queue", "settings", "stats"] : ["queue", "settings", "stats"], sn)) return { ok: false, error: "storage" };
        rollover();
        return { ok: true };
      },
      clearAll() { return tx(false, () => { Q.orders = []; return true; }); },
      reload() { reload(); },
      migrate,
    };
    reload();
    return Queue;
  }

  const api = { NOTE_KEYS, parseOrder, validateAiItems, stripPhones, create, migrate, dayKey, DEFAULT_PREP_S, IMAGE_MAX_B64 };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.Barista = api;
})(typeof window !== "undefined" ? window : globalThis);
