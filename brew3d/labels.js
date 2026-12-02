// brew3d/labels.js — วางป้ายเส้นชี้ไม่ให้ทับกัน (v11.1 · plan §4.11.2)
// pure function: ไม่มี DOM ไม่มี THREE → เทสต์ใน node ได้ (web/test_labels.mjs)
//   layout(items, box, obstacles, opts) → [{id, x, y, w, h, side, mode}]
//   items     = [{id, ax, ay, w, h}]  ax/ay = จุดยึดบนจอ (px) · w/h = ขนาดป้าย
//   box       = {x0, y0, x1, y1}       พื้นที่ฉากที่ป้ายอยู่ได้ (เหนือแผงข้อความ)
//   obstacles = [{x0, y0, x1, y1}]     กล่องที่ห้ามทับ (ถังขยะ ฯลฯ)
//   opts      = {compact, gap, reach, badge}
//   mode: "label" = ป้ายข้างชิ้น + เส้น · "badge" = เลขวงกลมบนจุดยึด · "hidden" = จุดยึดอยู่นอกจอ
// วิธี: แบ่งซ้าย/ขวาตามจุดยึดเทียบกลางกล่อง → เรียงตาม y → กระจายลงให้ห่าง ≥ gap → ล้นล่างดันขึ้น →
//       ยังไม่พอ/ชนสิ่งกีดขวาง/ทับกันข้ามฝั่ง → กลายเป็น badge (ไม่มีป้ายไหนทับกันหรือออกนอกกล่อง)

const hit = (a, b) => a.x0 < b.x1 && b.x0 < a.x1 && a.y0 < b.y1 && b.y0 < a.y1;
const rect = (o) => ({ x0: o.x, y0: o.y, x1: o.x + o.w, y1: o.y + o.h });

export function layout(items, box, obstacles = [], opts = {}) {
  const gap = opts.gap ?? 4, reach = opts.reach ?? 56, B = opts.badge ?? 18, M = 2;
  const out = new Map();
  const inBox = (o) => o.ax >= box.x0 && o.ax <= box.x1 && o.ay >= box.y0 && o.ay <= box.y1;
  const badge = (o) => ({ id: o.id, x: o.ax - B / 2, y: o.ay - B / 2, w: B, h: B, side: null, mode: "badge" });
  for (const o of items) {
    if (![o.ax, o.ay].every(Number.isFinite) || !inBox(o)) out.set(o.id, { id: o.id, x: o.ax, y: o.ay, w: 0, h: 0, side: null, mode: "hidden" });
    else if (opts.compact) out.set(o.id, badge(o));
  }
  const cx = (box.x0 + box.x1) / 2;
  const live = items.filter((o) => !out.has(o.id));
  for (const side of ["left", "right"]) {
    const col = live.filter((o) => (o.ax < cx) === (side === "left")).sort((a, b) => a.ay - b.ay || String(a.id).localeCompare(String(b.id)));
    const placed = col.map((o) => {
      const w = Math.min(o.w, box.x1 - box.x0 - 2 * M), h = o.h;
      const x = side === "left" ? Math.max(box.x0 + M, o.ax - reach - w) : Math.min(box.x1 - M - w, o.ax + reach);
      return { o, x, y: o.ay - h / 2, w, h };
    });
    // กระจายลง แล้วดันขึ้นจากขอบล่าง
    for (let i = 0; i < placed.length; i++) {
      const p = placed[i], min = i ? placed[i - 1].y + placed[i - 1].h + gap : box.y0 + M;
      p.y = Math.max(p.y, min);
    }
    for (let i = placed.length - 1; i >= 0; i--) {
      const p = placed[i], max = i < placed.length - 1 ? placed[i + 1].y - gap - p.h : box.y1 - M - p.h;
      p.y = Math.min(p.y, max);
    }
    for (const p of placed) {
      const r = rect(p), ok = r.y0 >= box.y0 && r.y1 <= box.y1 && r.x0 >= box.x0 && r.x1 <= box.x1 && !obstacles.some((ob) => hit(r, ob));
      out.set(p.o.id, ok ? { id: p.o.id, x: p.x, y: p.y, w: p.w, h: p.h, side, mode: "label" } : badge(p.o));
    }
  }
  // ซ้าย/ขวาทับกันได้บนจอแคบ (ป้ายถูกดันชิดขอบ) → ป้ายที่มาทีหลังเป็น badge
  const labels = items.map((o) => out.get(o.id)).filter((r) => r.mode === "label");
  for (let i = 0; i < labels.length; i++)
    for (let j = 0; j < i; j++)
      if (labels[j].mode === "label" && hit(rect(labels[i]), rect(labels[j]))) {
        const o = items.find((x) => x.id === labels[i].id);
        out.set(o.id, badge(o)); labels[i].mode = "badge"; break;
      }
  // badge ซ้อนกัน (จุดยึดใกล้กัน เช่น ชิ้นซ้อนในชิ้น) → เลื่อนตัวหลังไปทางขวาทีละช่อง
  const bs = items.map((o) => out.get(o.id)).filter((r) => r.mode === "badge");
  for (let i = 1; i < bs.length; i++)
    for (let t = 0; t < 6 && bs.slice(0, i).some((b) => hit(rect(bs[i]), rect(b))); t++) bs[i].x += B + 2;
  return items.map((o) => out.get(o.id));
}

// ตรวจผล: ป้าย (mode label) ทับกัน · ทับสิ่งกีดขวาง · ออกนอกกล่อง → จำนวนปัญหา (ใช้ทั้งเทสต์และ core)
export function issues(res, box, obstacles = []) {
  const L = res.filter((r) => r.mode === "label").map(rect);
  let n = 0;
  for (let i = 0; i < L.length; i++) {
    const a = L[i];
    if (a.x0 < box.x0 - 0.5 || a.y0 < box.y0 - 0.5 || a.x1 > box.x1 + 0.5 || a.y1 > box.y1 + 0.5) n++;
    if (obstacles.some((o) => hit(a, o))) n++;
    for (let j = 0; j < i; j++) if (hit(a, L[j])) n++;
  }
  return n;
}

// เส้นจากจุดยึดไปขอบป้าย หักมุม 1 ครั้ง (ออกแนวนอน 10 px จากขอบป้ายแล้วตรงไปจุดยึด)
export function leader(r, ax, ay) {
  if (r.mode !== "label") return null;
  const ex = r.side === "left" ? r.x + r.w : r.x, ey = r.y + r.h / 2, kx = ex + (r.side === "left" ? 10 : -10);
  return `M${ax.toFixed(1)},${ay.toFixed(1)}L${kx.toFixed(1)},${ey.toFixed(1)}L${ex.toFixed(1)},${ey.toFixed(1)}`;
}
