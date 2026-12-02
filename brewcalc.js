// brewcalc.js — หาค่าผสมของเครื่องชง 5 แบบ + วิธีแก้รส (v11 · plan §4.10.2)
// ไม่ผูกกับเบราว์เซอร์ (ไม่มี DOM) → เทสต์ใน node ได้: node web/test_brewcalc.mjs
// ทุกค่าที่ออกมาอยู่ในช่วงของ data/machines.json เสมอ (clamp) · ไม่ throw กับ input แปลก · ไม่ใช้ AI ไม่ใช้เน็ต
(function (root) {
  "use strict";
  const ROASTS = ["light", "medium", "medium-dark", "dark"];
  const ROAST_TH = { light: "คั่วอ่อน", medium: "คั่วกลาง", "medium-dark": "คั่วกลางค่อนเข้ม", dark: "คั่วเข้ม" };
  // คั่วอ่อนต้องสกัดมากขึ้น (น้ำร้อนกว่า) · คั่วเข้มสกัดน้อยลง (brewing.md "อุณหภูมิน้ำ": อ่อน 93–96 · เข้ม 88–92)
  const ROAST_TEMP = { light: 1, medium: 0, "medium-dark": -1, dark: -1 };
  const MAX_WATER = 5000;   // ml · กันตัวเลขพิมพ์ผิดหลักพัน

  const r05 = (x) => Math.round(x * 2) / 2;
  const r1 = (x) => Math.round(x * 10) / 10;
  const clamp = (x, lo, hi) => Math.min(hi, Math.max(lo, x));
  const W = (th, en) => ({ th, en });

  function level(v, name, warnings) {
    if (v === undefined || v === null || v === "") return 0;
    const n = Number(v);
    if (!Number.isFinite(n)) { warnings.push(W(`ค่า ${name} ไม่ใช่ตัวเลข ใช้ "ปกติ" แทน`, `${name} is not a number — using "normal"`)); return 0; }
    const k = clamp(Math.round(n), -1, 1);
    if (k !== n) warnings.push(W(`ค่า ${name} ต้องเป็น −1, 0 หรือ 1 ปัดเป็น ${k}`, `${name} must be −1, 0 or 1 — rounded to ${k}`));
    return k;
  }
  function posNum(v) { const n = Number(v); return v !== null && v !== "" && Number.isFinite(n) && n > 0 ? n : null; }

  // เลือกครึ่งช่วง: s > 0 → ครึ่งบน · s < 0 → ครึ่งล่าง · 0 → ทั้งช่วง
  function half(range, s) {
    const [lo, hi] = range;
    if (lo === hi || !s) return [lo, hi];
    const mid = Math.round((lo + hi) / 2);
    return s > 0 ? [mid, hi] : [lo, mid];
  }

  function machineOf(data, id) {
    return data && Array.isArray(data.machines) ? data.machines.find((m) => m.id === id) || null : null;
  }

  function recommend(data, input) {
    const o = input && typeof input === "object" ? input : {};
    const m = machineOf(data, o.machine);
    if (!m) return { error: "unknown_machine" };
    const why = [], warnings = [];
    const strength = level(o.strength, "strength", warnings);
    const acidity = level(o.acidity, "acidity", warnings);
    const body = level(o.body, "body", warnings);
    let roast = o.roast === undefined || o.roast === null || o.roast === "" ? "medium" : o.roast;
    if (!ROASTS.includes(roast)) { warnings.push(W(`ไม่รู้จักระดับคั่ว "${String(roast).slice(0, 20)}" ใช้คั่วกลางแทน`, `Unknown roast "${String(roast).slice(0, 20)}" — using medium`)); roast = "medium"; }
    if (m.roasts && m.roasts.length && !m.roasts.includes(roast))
      warnings.push(W(`${ROAST_TH[roast]}ไม่อยู่ในช่วงที่แหล่งข้อมูลแนะนำสำหรับ${m.th} (${m.roasts.map((r) => ROAST_TH[r]).join(", ")}) ยังชงได้แต่รสอาจไม่ดีที่สุด`,
        `${roast} roast is outside the recommended range for ${m.en} (${m.roasts.join(", ")}) — it still works but may not taste its best`));

    // ---- อัตราส่วน: กลางช่วง · เข้มขึ้น → ไปทาง lo · อ่อนลง → ไปทาง hi
    const [rlo, rhi] = m.ratio;
    let ratio = r1(rlo + (rhi - rlo) * (strength > 0 ? 0.25 : strength < 0 ? 0.75 : 0.5));
    ratio = clamp(ratio, rlo, rhi);
    const isEsp = m.id === "espresso";
    if (strength && rlo === rhi) {
      why.push(W(`อัตราส่วน 1:${ratio} = ค่ามาตรฐานของเครื่อง`, `Ratio 1:${ratio} = the machine's standard`));
      warnings.push(W(`ข้อมูลของ${m.th}มีอัตราส่วนเดียว (1:${rlo}) จึงไม่เลื่อนอัตราส่วน ลองปรับความละเอียดการบดหรือดูปุ่มแก้รสแทน`,
        `${m.en} has a single ratio in the data (1:${rlo}), so it is not shifted — adjust grind or use the taste fixes instead`));
    } else if (strength) why.push(W(`อัตราส่วน 1:${ratio} — ${strength > 0 ? "เข้มขึ้น จึงใช้น้ำน้อยลงต่อกาแฟ" : "อ่อนลง จึงใช้น้ำมากขึ้นต่อกาแฟ"} (ช่วงของเครื่อง 1:${rlo}–1:${rhi})`,
      `Ratio 1:${ratio} — ${strength > 0 ? "stronger, so less water per gram" : "lighter, so more water per gram"} (machine range 1:${rlo}–1:${rhi})`));
    else why.push(W(`อัตราส่วน 1:${ratio} = ${rlo === rhi ? "ค่ามาตรฐานของเครื่อง" : "กลางช่วงของเครื่อง"}${isEsp ? " (น้ำกาแฟที่ได้ต่อผง 1 กรัม)" : ""}`,
      `Ratio 1:${ratio} = ${rlo === rhi ? "the machine's standard" : "middle of the machine's range"}${isEsp ? " (liquid out per gram in)" : ""}`));

    // ---- ปริมาณ: ถ้วย (moka) > น้ำ ml > ค่าเริ่มต้น
    const D = m.dose_g;
    let water = null, dose;
    const cups = posNum(o.cups), wml = posNum(o.water_ml);
    if (o.cups !== undefined && o.cups !== null && o.cups !== "" && cups === null) warnings.push(W("จำนวนถ้วยต้องเป็นตัวเลขมากกว่า 0", "Cups must be a number above 0"));
    if (o.water_ml !== undefined && o.water_ml !== null && o.water_ml !== "" && wml === null) warnings.push(W("ปริมาณน้ำต้องเป็นตัวเลขมากกว่า 0", "Water must be a number above 0"));
    if (cups !== null && m.cup_ml) {
      const n = Math.max(1, Math.round(cups));                 // 0.4 ถ้วย → 1 ถ้วย (ไม่ใช่ "0 ถ้วย = 0 ml")
      water = Math.min(n * m.cup_ml, MAX_WATER);
      if (n * m.cup_ml > MAX_WATER) warnings.push(W(`น้ำเกิน ${MAX_WATER} ml ใช้ ${MAX_WATER} ml`, `Water above ${MAX_WATER} ml — using ${MAX_WATER} ml`));
      else why.push(W(`${n} ถ้วย × ${m.cup_ml} ml = น้ำ ${water} ml`, `${n} cups × ${m.cup_ml} ml = ${water} ml water`));
    } else {
      if (cups !== null) warnings.push(W(`จำนวนถ้วยใช้ได้เฉพาะ Moka Pot · ${m.th}ใช้ปริมาณน้ำแทน`, `Cups only apply to the moka pot — ${m.en} uses water amount`));
      if (wml !== null) water = Math.min(wml, MAX_WATER);
      if (wml !== null && wml > MAX_WATER) warnings.push(W(`น้ำเกิน ${MAX_WATER} ml ใช้ ${MAX_WATER} ml`, `Water above ${MAX_WATER} ml — using ${MAX_WATER} ml`));
    }
    if (water === null) {
      dose = D.default;
      water = r05(dose * ratio);
      why.push(W(`ไม่ได้ระบุปริมาณ ใช้กาแฟ ${dose} g ตามค่าเริ่มต้นของเครื่อง`, `No amount given — using the default ${dose} g`));
    } else {
      dose = r05(water / ratio);
      if (dose < D.min || dose > D.max) {
        const d2 = clamp(dose, D.min, D.max);
        warnings.push(W(`กาแฟ ${dose} g อยู่นอกช่วงที่เครื่องนี้รับได้ (${D.min}–${D.max} g) ปรับเป็น ${d2} g และคิดน้ำใหม่`,
          `${dose} g is outside this machine's range (${D.min}–${D.max} g) — using ${d2} g and recalculating water`));
        dose = d2;
        water = r05(dose * ratio);
      }
    }

    // ---- อุณหภูมิ: คั่ว + ความเปรี้ยว (อยากเปรี้ยวน้อยลง = สกัดมากขึ้น = ร้อนขึ้น)
    let temp = null;
    if (m.temp_c) {
      const s = clamp(ROAST_TEMP[roast] - acidity, -1, 1);
      temp = half(m.temp_c, s);
      if (s) why.push(W(`น้ำ ${temp[0]}–${temp[1]} °C (ช่วง${s > 0 ? "บน" : "ล่าง"}ของ ${m.temp_c[0]}–${m.temp_c[1]} °C) เพราะ${[ROAST_TEMP[roast] > 0 ? "คั่วอ่อนต้องสกัดมากขึ้น" : ROAST_TEMP[roast] < 0 ? "คั่วเข้มสกัดน้อยลงกันขม" : "", acidity < 0 ? "อยากให้เปรี้ยวน้อยลง" : acidity > 0 ? "อยากให้สดใสขึ้น" : ""].filter(Boolean).join(" และ")}`,
        `Water ${temp[0]}–${temp[1]} °C (${s > 0 ? "upper" : "lower"} part of ${m.temp_c[0]}–${m.temp_c[1]} °C) because ${[ROAST_TEMP[roast] > 0 ? "light roasts need more extraction" : ROAST_TEMP[roast] < 0 ? "darker roasts need less to avoid bitterness" : "", acidity < 0 ? "you want less acidity" : acidity > 0 ? "you want more brightness" : ""].filter(Boolean).join(" and ")}`));
    } else if (m.id === "moka") {
      why.push(W("Moka Pot ไม่มีตัวเลขอุณหภูมิในแหล่ง: ใช้น้ำร้อนเติมตั้งแต่แรก ไฟอ่อนถึงกลาง", "The moka pot has no temperature figure in the sources: start with hot water on low–medium heat"));
    }

    // ---- เวลา: เปรี้ยวน้อยลง/บอดี้หนาขึ้น = นานขึ้น
    let time = null;
    if (m.time_s) {
      const s = clamp(-acidity + body, -1, 1);
      time = half(m.time_s, s);
      if ((acidity || body) && m.time_s[0] === m.time_s[1])      // เวลาเดียว → เตือน ไม่ใช่ "ช่วงบนของ 240–240"
        warnings.push(W(`${m.th}มีเวลาเดียวในข้อมูล (${m.time_s[0]} วินาที) จึงไม่เลื่อนเวลา`, `${m.en} has a single time in the data (${m.time_s[0]} s), so it is not shifted`));
      else if (s) why.push(W(`เวลา ${time[0]}–${time[1]} วินาที (ช่วง${s > 0 ? "บน" : "ล่าง"}ของ ${m.time_s[0]}–${m.time_s[1]}) เพราะ${s > 0 ? "อยากเปรี้ยวน้อยลงหรือบอดี้หนาขึ้น" : "อยากสดใสขึ้นหรือบอดี้บางลง"}`,
        `Time ${time[0]}–${time[1]} s (${s > 0 ? "upper" : "lower"} part of ${m.time_s[0]}–${m.time_s[1]}) because you want ${s > 0 ? "less acidity or more body" : "more brightness or lighter body"}`));
    } else if (body || acidity) {
      warnings.push(W(`${m.th}ไม่จับเวลา (ดูด้วยตาและฟังเสียง) จึงปรับเวลาไม่ได้`, `${m.en} is not timed (watch and listen), so time can't be adjusted`));
    }

    return {
      machine: m.id, dose_g: dose, water_ml: water, ratio,
      grind_rank: m.grind_rank, grind_th: m.grind_th, grind_en: m.grind_en,
      temp_c: temp, time_s: time, pressure_bar: m.pressure_bar.slice(), roast,
      yield: isEsp, why, warnings,
    };
  }

  function fix(data, machine, symptom) {
    const m = machineOf(data, machine);
    if (!m) return { error: "unknown_machine" };
    const f = (data.fixes || []).find((x) => x.symptom === symptom);
    if (!f) return { error: "unknown_symptom" };
    const out = f.actions
      .filter((a) => !((a.param === "temp" && !m.temp_c) || (a.param === "time" && !m.time_s)))
      .map((a) => ({ param: a.param, dir: a.dir, th: a.th, en: a.en }));
    if (m.id === "moka" && data.moka_tips && data.moka_tips[symptom])
      for (const t of data.moka_tips[symptom]) out.push({ param: "tip", dir: 0, th: t.th, en: t.en });
    return out;
  }

  // ---- v11.1 เส้นชี้ (plan §4.11.1): ตัวเลขบนเส้นมาจากที่นี่ที่เดียว
  // calc = ผล recommend() ของเครื่องเดียวกัน หรือ null (ใช้ค่ามาตรฐาน) · คืน null = ไม่มีค่า → ซ่อนเส้น
  const fmt = (x) => String(Math.round(x * 100) / 100);   // 2 ทศนิยม ตัดศูนย์ (aeropress 0.25 bar)
  const span = (a) => (Array.isArray(a) ? (a[0] === a[1] ? fmt(a[0]) : `${fmt(a[0])}–${fmt(a[1])}`) : fmt(a));
  function calloutValue(data, machineId, value, calc) {
    const m = machineOf(data, machineId);
    if (!m || !value || typeof value !== "object") return null;
    const c = calc && typeof calc === "object" && !calc.error && calc.machine === m.id ? calc : null;
    const unit = value.unit ? (value.unit === "°C" ? " °C" : " " + value.unit) : "";
    const out = (v) => (v === null || v === undefined ? null : v + unit);
    const mid = (a) => (a[0] + a[1]) / 2;
    switch (value.ref) {
      case "pressure_bar": { const a = (c || m).pressure_bar; return !a || (a[0] === 0 && a[1] === 0) ? null : out(span(a)); }
      case "time_s": case "temp_c": { const a = c ? c[value.ref] : m[value.ref]; return a ? out(span(a)) : null; }
      case "dose_g": return out(fmt(c ? c.dose_g : m.dose_g.default));
      case "ratio": return out("1:" + span(c ? c.ratio : m.ratio));
      case "yield_g":
        if (m.id !== "espresso") return null;
        return out(fmt(c ? c.dose_g * c.ratio : m.dose_g.default * mid(m.ratio)));   // มาตรฐาน = dose × ratio กลาง (18 g → 36 g ตามขั้นตอน)
      case "water_ml":
        if (m.id === "espresso") return null;
        return out(fmt(c ? c.water_ml : m.dose_g.default * mid(m.ratio)));
      default: return null;
    }
  }
  const fillCallout = (text, v) => String(text || "").split("{v}").join(v === null || v === undefined ? "" : v);

  const api = { recommend, fix, calloutValue, fillCallout, ROASTS };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.BrewCalc = api;
})(typeof window !== "undefined" ? window : globalThis);
