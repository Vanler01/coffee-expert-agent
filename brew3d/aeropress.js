// brew3d/aeropress.js — ฉากแอโรเพรส (v11 · plan §4.10.3)
// กระบอก + ลูกสูบ + ฝากรอง + กระดาษ + แก้ว · หน่วยเมตร · ตัวเลขบนแผงมาจาก data/machines.json
import { shapes } from "./core.js";

const MUG_TOP = 0.088;
const CHAMBER_ON = [0, MUG_TOP, 0];          // กระบอกตั้งบนแก้ว
const PLUNGER_IN = 0.13;                     // ลูกสูบเสียบปากกระบอก (กันหยด)
const PLUNGER_DOWN = 0.025;                  // กดสุด
const PLUNGER_REST = [0.15, 0, -0.06];
const CAP_REST = [-0.13, 0, 0.05];
const STIR_REST = [0.08, 0.002, 0.09];       // ไม้พายนอนบนโต๊ะข้างแก้ว
const STIR_IN = [0.01, 0.2, 0];              // ขั้น 3: ยืนในกระบอก โผล่ปากกระบอก
const TIMER_AT = [-0.09, 0, 0.13];           // นาฬิกา: หน้าซ้าย ไม่ชนฝากรองกับไม้พาย

export default {
  id: "aeropress",
  home: { yaw: 0.5, pitch: 0.24, dist: 1.0, target: [0.01, 0.16, 0] },
  shadow: 0.6, floor: -0.001,
  // จุดชี้ของ callout (พิกัดในที่ว่างของชิ้นนั้น)
  anchors: {
    marks: [Math.sin(0.5) * 0.0365, 0.14, Math.cos(0.5) * 0.0365],   // ขีดบนสุด
    seal: [0.0335, 0.004, 0],
    stirrer: [0.09, 0, 0],                                             // ปลายด้าม
    timer: [0, 0.023, 0.0153],                                         // จอ
    brew: [0, 0.1, 0],                                                 // ผิวบนของน้ำ
    puck: [0, 0, 0],                                                   // ผิวบนของก้อนกาก
  },

  build(THREE, M, kit) {
    const { lathe, mesh, box, cyl, group } = shapes(THREE);
    const P = {};
    // แก้ว
    P.mug = group("mug");
    P.mug.add(mesh(lathe([[0, 0], [0.04, 0], [0.044, 0.088], [0.041, 0.088], [0.037, 0.004], [0, 0.004]], 20), M.ceramic));
    const handle = new THREE.Mesh(new THREE.TorusGeometry(0.02, 0.005, 6, 12, Math.PI), M.ceramic);
    handle.position.set(0.044, 0.045, 0); handle.rotation.z = -Math.PI / 2; P.mug.add(handle);
    P.mugCoffee = mesh(lathe([[0, 0], [0.037, 0], [0.04, 0.06], [0, 0.06]], 20), M.coffee, [0, 0.005, 0], "mugCoffee");
    P.mug.add(P.mugCoffee);

    // กระบอก: ท่อ + ปีกด้านล่าง + น้ำกาแฟ + ผงกาแฟ (ก้อนกาก)
    P.chamber = group("chamber");
    P.chamber.add(mesh(lathe([[0.034, 0.012], [0.036, 0.012], [0.036, 0.165], [0.034, 0.165]], 24), M.glass));
    P.chamber.add(mesh(lathe([[0.034, 0.012], [0.058, 0.012], [0.058, 0.018], [0.034, 0.018]], 6), M.plastic));
    P.brew = mesh(lathe([[0, 0], [0.034, 0], [0.034, 0.1], [0, 0.1]], 24), M.coffee, [0, 0.014, 0], "brew");
    P.chamber.add(P.brew);
    // ก้อนกาก: mesh ย่อ/ขยาย (ระดับ) อยู่ใน holder ที่เลื่อนตำแหน่ง — แยกกันเพราะ moveTo ของวัตถุเดียวกันจะหยุด tween เก่า
    P.puckHolder = new THREE.Group(); P.puckHolder.position.set(0, 0.014, 0);
    P.puck = cyl(0.033, 0.033, 0.016, M.grounds, [0, 0.008, 0], 24); P.puck.name = "puck";
    P.puck.geometry.translate(0, -0.008, 0);    // จุดอ้างอิงที่ก้น → setLevel โตจากล่างขึ้นบน
    P.puckHolder.add(P.puck);
    P.chamber.add(P.puckHolder);
    // ขีดระดับ 4 ขีดบนผนังกระบอกด้านที่หันหากล้อง (ไม่มีตัวเลข) — เป็นลูกของ chamber จึงขยับตามกัน
    P.marks = group("marks");
    for (let i = 0; i < 4; i++) {
      const y = 0.05 + i * 0.03, a = 0.5;       // a = มุมหันหากล้อง (yaw ของ home)
      const t = mesh(new THREE.BoxGeometry(0.014, 0.0015, 0.0015), M.darkMetal, [Math.sin(a) * 0.0365, y, Math.cos(a) * 0.0365]);
      t.rotation.y = a; P.marks.add(t);
    }
    P.chamber.add(P.marks);

    // ฝากรอง + กระดาษ (ขันใต้กระบอก)
    P.cap = group("cap");
    P.cap.add(mesh(lathe([[0.03, 0], [0.04, 0], [0.04, 0.014], [0.037, 0.014], [0.037, 0.004], [0.03, 0.004]], 20), M.plastic));
    P.cap.add(cyl(0.031, 0.031, 0.002, M.darkMetal, [0, 0.002, 0], 20));
    P.paper = cyl(0.033, 0.033, 0.001, M.paper, [0, 0.0045, 0], 20); P.paper.name = "paper";
    P.cap.add(P.paper);

    // ลูกสูบ: ท่อ + ยางซีลปลาย + ปีกบน
    P.plunger = group("plunger");
    P.plunger.add(mesh(lathe([[0, 0], [0.032, 0], [0.032, 0.008], [0.03, 0.01], [0.03, 0.15], [0.05, 0.15], [0.05, 0.156], [0, 0.156]], 24), M.plastic));
    P.seal = cyl(0.0335, 0.0335, 0.008, M.rubber, [0, 0.004, 0], 24); P.seal.name = "seal";
    P.plunger.add(P.seal);

    // ไม้พาย: วางบนโต๊ะข้างแก้ว (ด้ามอยู่ด้าน +x, ใบพายด้าน -x)
    P.stirrer = group("stirrer");
    P.stirrer.add(box(0.15, 0.004, 0.01, M.plastic, [0.015, 0, 0]));
    P.stirrer.add(box(0.03, 0.004, 0.02, M.plastic, [-0.075, 0, 0]));
    P.stirrer.position.set(...STIR_REST);

    // นาฬิกาจับเวลา: ตั้งบนโต๊ะหน้าซ้าย หันจอหากล้อง
    P.timer = group("timer");
    P.timer.add(box(0.05, 0.035, 0.03, M.plastic, [0, 0.0175, 0]));
    P._timerScreen = kit.screenTex(128, 64);
    const scr = mesh(new THREE.PlaneGeometry(0.036, 0.018), P._timerScreen.mat, [0, 0.023, 0.0153]);
    P.timer.add(scr);
    P.timer.position.set(...TIMER_AT); P.timer.rotation.y = 0.5;

    P.drip = cyl(0.0015, 0.0015, 0.03, M.coffee, [0, 0.075, 0], 8); P.drip.name = "drip";

    const root = new THREE.Group();
    root.add(P.mug, P.chamber, P.cap, P.plunger, P.drip, P.stirrer, P.timer);
    return { root, parts: P, removable: ["chamber", "plunger", "cap", "mug"] };
  },

  apply(step, ctx, instant) {
    const { THREE, P, moveTo, setLevel } = ctx;
    const V = (a) => new THREE.Vector3(...a), Q0 = new THREE.Quaternion(), one = new THREE.Vector3(1, 1, 1);
    const d = instant ? 0 : 0.8;
    // กระบอก: บนแก้ว (0–5) · ขั้น 6 ยกออกไปดันกากทิ้ง
    const chamberAt = step === 6 ? [-0.14, 0.06, 0.02] : CHAMBER_ON;
    moveTo(P.chamber, { pos: V(chamberAt), quat: Q0, scale: one }, d);
    // ฝากรอง: ขั้น 1 วางข้าง · 0 และ 2–5 ขันใต้กระบอก · 6 ถอดออก
    const capOn = step === 0 || (step >= 2 && step <= 5);
    moveTo(P.cap, { pos: V(capOn ? [0, MUG_TOP - 0.002, 0] : CAP_REST), quat: Q0, scale: one }, step === 2 && !instant ? 1.0 : d);
    P.paper.visible = step >= 2 && step <= 5 || step === 0;
    // ลูกสูบ: 0 = เสียบปาก · 1–3 วางข้าง · 4 เสียบกันหยด · 5 กดลงช้า ๆ · 6 ค้างในกระบอก (ดันกาก)
    const py = (y) => [CHAMBER_ON[0], CHAMBER_ON[1] + y, CHAMBER_ON[2]];
    let pp, dur = d;
    if (step === 0 || step === 4) pp = py(PLUNGER_IN);
    else if (step === 5) { pp = py(PLUNGER_DOWN); dur = instant ? 0 : 2.6; }
    else if (step === 6) pp = [chamberAt[0], chamberAt[1] + PLUNGER_DOWN - 0.016, chamberAt[2]];
    else pp = PLUNGER_REST;
    moveTo(P.plunger, { pos: V(pp), quat: Q0, scale: one }, dur);

    setLevel(P.brew, step === 3 || step === 4 ? 1 : step === 5 ? 0.02 : 0, instant ? 0 : step === 5 ? 2.6 : step === 3 ? 1.4 : 0.6);
    setLevel(P.puck, step >= 3 ? 1 : 0, instant ? 0 : 0.6);
    moveTo(P.puckHolder, { pos: V(step === 6 ? [0, -0.012, 0] : [0, 0.014, 0]) }, d);       // ขั้น 6 ก้อนกากถูกดันออกใต้กระบอก
    setLevel(P.mugCoffee, step >= 5 ? 1 : 0, instant ? 0 : step === 5 ? 2.6 : 0.6);
    P.drip.visible = step === 5;
    // ไม้พาย: ขั้น 3 ตั้งขึ้นในกระบอก (ด้ามโผล่ปาก) · ขั้นอื่นนอนบนโต๊ะ
    const sq = new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0, Math.PI / 2));
    moveTo(P.stirrer, step === 3 ? { pos: V(STIR_IN), quat: sq, scale: one } : { pos: V(STIR_REST), quat: Q0, scale: one }, d);
    // จอนาฬิกา: ขั้น 4 แสดงเวลาจากข้อมูล · ขั้นอื่น --:--
    const tv = step === 4 ? ctx.value("time_s", "s") : null;
    P._timerScreen.draw((g, w, h) => {
      g.fillStyle = "#c9d6b4"; g.fillRect(0, 0, w, h);
      g.fillStyle = "#1c2416"; g.textAlign = "center"; g.textBaseline = "middle";
      g.font = "bold 34px monospace"; g.fillText(tv || "--:--", w / 2, h / 2, w - 12);
    });
  },

  view(step) {
    if (step >= 1 && step <= 3) return { spread: 1.1, tx: 0.0 };
    if (step === 6) return { spread: 1.05, tx: -0.05 };
    return { spread: 1 };
  },

  continuous: (step) => step === 5,
  tick(t, { P }) { if (P.drip.visible) P.drip.scale.x = P.drip.scale.z = 1 + 0.3 * Math.sin(t / 110); },
};
