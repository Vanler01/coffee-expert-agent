// brew3d/espresso.js — ฉากเครื่องชงเอสเปรสโซ (v11 · plan §4.10.3)
// ตัวเครื่อง + หัวชง + ด้ามชง (portafilter) + ตะกร้า + แทมเปอร์ + เกจแรงดัน (เข็มขยับตามขั้น) + แก้ว
// หน่วยเมตร · primitive/LatheGeometry เท่านั้น · ตัวเลขบนแผงมาจาก data/machines.json (เกจ: 9 ± 1 บาร์)
import { shapes } from "./core.js";

const GAUGE_MAX = 16;                       // หน้าปัด 0–16 บาร์ กวาด 240°
const angleOf = (bar) => (120 - (bar / GAUGE_MAX) * 240) * Math.PI / 180;
const LOCK = [0, 0.233, 0.08];              // ด้ามชงล็อกอยู่ใต้หัวชง
const BENCH = [0.27, 0.017, 0.11];          // ด้ามชงวางบนเคาน์เตอร์ (ขั้นเตรียมผง)
const TAMP_REST = [0.40, 0, 0.02];
const SC_H = 0.018;                         // ความสูงตาชั่งบนถาดรองน้ำ (แก้วตั้งบนตาชั่ง)
const CUP = [0, 0.02 + SC_H, 0.08];
const BTN = [0.06, 0.315, 0.145];           // ปุ่มชงบนหน้าส่วนยื่น
const BTN_PRESS = 0.0025;                   // กดลึกเข้าตัวเครื่อง 2.5 มม.

export default {
  id: "espresso",
  home: { yaw: 0.5, pitch: 0.26, dist: 1.05, target: [0.04, 0.17, 0.03] },
  // จุดยึดเส้นชี้ (พิกัดท้องถิ่นของชิ้น) — core อ่านจาก scene.anchors เท่านั้น
  // crema = ผิวฝั่งไกลกล้อง เพื่อให้รังสีข้ามขอบแก้วฝั่งใกล้ได้
  anchors: { basket: [0.0285, 0.007, 0], wand: [0, -0.091, 0], gauge: [0, 0, 0.006], scale: [0, 0.009, 0.0505], crema: [-0.008, 0.002, -0.013] },
  shadow: 0.75, floor: -0.001,

  build(THREE, M, kit) {
    const { lathe, mesh, box, cyl, group } = shapes(THREE);
    const P = {};
    const body = new THREE.Group();
    body.add(box(0.27, 0.012, 0.25, M.darkMetal, [0, 0.006, 0.0]));                 // ฐาน
    body.add(box(0.26, 0.34, 0.15, M.metal, [0, 0.18, -0.055]));                    // ตัวเครื่องด้านหลัง
    body.add(box(0.26, 0.07, 0.15, M.metal, [0, 0.315, 0.07]));                     // ส่วนยื่นด้านบน (หัวชงอยู่ใต้)
    body.add(box(0.235, 0.014, 0.13, M.darkMetal, [0, 0.019, 0.07]));               // ถาดรองน้ำหยด
    body.add(box(0.24, 0.006, 0.17, M.darkMetal, [0, 0.352, -0.01]));               // ที่วางแก้วด้านบน
    P.group = cyl(0.036, 0.04, 0.03, M.metal, [0, 0.265, 0.08], 20);                // หัวชง
    body.add(P.group);
    body.add(cyl(0.03, 0.03, 0.002, M.rubber, [0, 0.2495, 0.08], 20));               // ยางซีลใต้หัวชง
    // ก้านไอน้ำด้านขวา
    P.wand = group("wand"); P.wand.position.set(0.115, 0.2, 0.12); P.wand.rotation.z = 0.12;
    P.wand.add(cyl(0.004, 0.004, 0.16, M.metal, [0, 0, 0], 8));                       // ท่อ
    P.wand.add(cyl(0.003, 0.0022, 0.012, M.metal, [0, -0.085, 0], 8));                // หัวพ่นปลายก้าน
    body.add(P.wand);
    body.add(box(0.03, 0.025, 0.02, M.bakelite, [0.105, 0.29, 0.12]));
    // เกจแรงดัน: หน้าปัด + ขอบ + ขีด 0/9/16 + เข็ม
    P.gauge = new THREE.Group(); P.gauge.position.set(-0.075, 0.315, 0.1455);
    const rim = cyl(0.026, 0.026, 0.006, M.metal, [0, 0, 0], 24); rim.rotation.x = Math.PI / 2; P.gauge.add(rim);
    const face = cyl(0.022, 0.022, 0.002, M.gaugeFace, [0, 0, 0.003], 24); face.rotation.x = Math.PI / 2; P.gauge.add(face);
    for (const b of [0, 8, 10, GAUGE_MAX]) {                                          // ขีด: 0 · ช่วง 8–10 (9 ± 1) · 16
      const t = box(0.0016, 0.006, 0.001, b === 8 || b === 10 ? M.needle : M.bakelite, [0, 0, 0.0045]);
      const a = angleOf(b); t.position.x = -Math.sin(a) * 0.017; t.position.y = Math.cos(a) * 0.017; t.rotation.z = a; P.gauge.add(t);
    }
    P.needle = new THREE.Group(); P.needle.position.z = 0.005;
    P.needle.add(box(0.0018, 0.019, 0.001, M.needle, [0, 0.0085, 0]));
    P.needle.rotation.z = angleOf(0);
    P.gauge.add(P.needle);
    body.add(P.gauge);

    // ปุ่มเปิดเครื่อง (ซ้ายล่างของหน้าตัวเครื่อง) + ไฟพร้อมชง
    P.power = group("power"); P.power.position.set(-0.09, 0.07, 0.02);
    P.power.add(box(0.024, 0.034, 0.003, M.bakelite, [0, 0, 0.0015]));
    const rocker = box(0.014, 0.022, 0.008, M.metal, [0, 0, 0.006]); rocker.rotation.x = -0.25; P.power.add(rocker);
    body.add(P.power);
    P.ready = group("ready"); P.ready.position.set(-0.06, 0.07, 0.02);
    const bezel = cyl(0.0062, 0.0062, 0.003, M.metal, [0, 0, 0.0015], 16); bezel.rotation.x = Math.PI / 2; P.ready.add(bezel);
    P._lamp = cyl(0.0045, 0.0045, 0.004, M.needle, [0, 0, 0.003], 16); P._lamp.rotation.x = Math.PI / 2; P.ready.add(P._lamp);
    body.add(P.ready);

    // ปุ่มชง (กลมบนหน้าส่วนยื่น ขวาของเกจ) + ลูกบิดสตีม
    P.brewBtn = group("brewBtn"); P.brewBtn.position.set(...BTN);
    const ring = cyl(0.015, 0.015, 0.003, M.metal, [0, 0, 0.0015], 24); ring.rotation.x = Math.PI / 2; P.brewBtn.add(ring);
    const cap = cyl(0.011, 0.011, 0.007, M.brass, [0, 0, 0.0055], 24); cap.rotation.x = Math.PI / 2; P.brewBtn.add(cap);
    body.add(P.brewBtn);
    P.steamKnob = group("steamKnob"); P.steamKnob.position.set(0.105, 0.315, 0.145);
    const kn = cyl(0.011, 0.011, 0.012, M.bakelite, [0, 0, 0.006], 20); kn.rotation.x = Math.PI / 2; P.steamKnob.add(kn);
    P.steamKnob.add(box(0.002, 0.009, 0.001, M.metal, [0, 0.005, 0.0125]));             // ขีดชี้
    body.add(P.steamKnob);

    // ก๊อกน้ำร้อนใต้ส่วนยื่น (ซ้าย)
    P.hotWater = group("hotWater"); P.hotWater.position.set(-0.1, 0.28, 0.115);
    P.hotWater.add(cyl(0.007, 0.007, 0.008, M.metal, [0, -0.004, 0], 12));
    P.hotWater.add(cyl(0.0035, 0.0035, 0.03, M.metal, [0, -0.023, 0], 8));
    P.hotWater.add(cyl(0.0045, 0.0045, 0.004, M.darkMetal, [0, -0.039, 0], 8));
    body.add(P.hotWater);

    // แท็งก์น้ำโปร่งใสด้านหลังบน: กล่องแก้ว + น้ำ ~70%
    P.tank = group("tank"); P.tank.position.set(0, 0.352, -0.1);
    P.tank.add(box(0.18, 0.07, 0.05, M.glass, [0, 0.035, 0]));
    P.tank.add(box(0.172, 0.0462, 0.042, M.water, [0, 0.0031 + 0.0231, 0]));
    body.add(P.tank);

    // ตาชั่งดิจิทัลบนถาดรองน้ำ + จอ LCD ที่ขอบหน้า (หันมาทางกล้อง)
    const SC_W = 0.12, SC_D = 0.10, SC_Z = 0.08, SC_Y = 0.026;
    P.scale = group("scale"); P.scale.position.set(0, SC_Y, SC_Z);
    P.scale.add(box(SC_W, SC_H, SC_D, M.darkMetal, [0, SC_H / 2, 0]));
    P.scale.add(box(SC_W - 0.004, 0.002, SC_D - 0.004, M.metal, [0, SC_H + 0.001, 0]));   // แผ่นวางด้านบน
    const scr = kit.screenTex(256, 96); P._scaleScreen = scr;
    const lcd = new THREE.Mesh(new THREE.PlaneGeometry(0.046, 0.046 * 96 / 256), scr.mat);
    lcd.position.set(0, SC_H / 2, SC_D / 2 + 0.0005); P.scale.add(lcd);
    body.add(P.scale);

    // ด้ามชง: ตะกร้า + หูจับ + ปากไหล + ผงกาแฟ
    P.portafilter = group("portafilter");
    P.portafilter.add(mesh(lathe([[0, -0.016], [0.026, -0.016], [0.031, 0.012], [0.035, 0.012], [0.035, 0.015], [0.028, 0.015], [0.024, -0.012], [0, -0.012]], 20), M.metal));
    P.portafilter.add(box(0.02, 0.012, 0.012, M.metal, [0, 0.0, 0.04]));
    P.portafilter.add(box(0.026, 0.02, 0.10, M.bakelite, [0, -0.004, 0.095]));
    P.portafilter.add(cyl(0.006, 0.003, 0.014, M.metal, [0, -0.022, 0], 8));
    P.grounds = mesh(lathe([[0, 0], [0.026, 0], [0.027, 0.018], [0.012, 0.024], [0, 0.025]], 20), M.grounds, [0, -0.011, 0], "grounds");
    P.portafilter.add(P.grounds);
    // ตะกร้ากรองโลหะ (ซ้อนในด้ามชง): ผนังทรงกระบอกตื้น + ขอบบน
    P.basket = group("basket"); P.basket.position.y = 0.004;
    P.basket.add(new THREE.Mesh(new THREE.CylinderGeometry(0.0285, 0.0245, 0.014, 24, 1, true), M.metal));
    const lip = new THREE.Mesh(new THREE.TorusGeometry(0.0285, 0.0012, 6, 24), M.metal); lip.rotation.x = Math.PI / 2; lip.position.y = 0.007; P.basket.add(lip);
    P.portafilter.add(P.basket);
    P.portafilter.position.set(...LOCK);

    // แทมเปอร์: ฐานโลหะ + ด้ามไม้
    P.tamper = group("tamper");
    P.tamper.add(cyl(0.0275, 0.0275, 0.012, M.metal, [0, 0.006, 0], 24));
    P.tamper.add(mesh(lathe([[0, 0.012], [0.01, 0.012], [0.008, 0.03], [0.012, 0.06], [0.016, 0.08], [0.012, 0.092], [0, 0.094]], 16), M.wood));
    P.tamper.position.set(...TAMP_REST);

    // แก้ว + กาแฟ + ครีมา
    P.cup = group("cup");
    P.cup.add(mesh(lathe([[0, 0], [0.024, 0], [0.03, 0.055], [0.028, 0.055], [0.022, 0.004], [0, 0.004]], 20), M.ceramic));
    const handle = new THREE.Mesh(new THREE.TorusGeometry(0.012, 0.003, 6, 12, Math.PI), M.ceramic);
    handle.position.set(0.03, 0.03, 0); handle.rotation.z = -Math.PI / 2; P.cup.add(handle);
    P.coffee = mesh(lathe([[0, 0], [0.022, 0], [0.026, 0.035], [0, 0.035]], 20), M.coffee, [0, 0.005, 0], "coffee");
    P.cup.add(P.coffee);
    P.crema = cyl(0.0265, 0.0265, 0.004, M.crema, [0, 0.042, 0], 20);
    P.cup.add(P.crema);
    P.cup.position.set(...CUP);

    // สายกาแฟจากปากไหลลงแก้ว
    P.stream = cyl(0.0018, 0.0012, 0.15, M.coffee, [0, 0.135, 0.08], 8);
    P.stream.name = "stream";

    const root = new THREE.Group();
    root.add(body, P.portafilter, P.tamper, P.cup, P.stream);
    this._T = THREE;
    return { root, parts: P, removable: ["portafilter", "tamper", "cup"] };
  },

  apply(step, ctx, instant) {
    const { THREE, M, P, moveTo, setLevel, tween, ease } = ctx;
    const V = (a) => new THREE.Vector3(...a), Q0 = new THREE.Quaternion(), one = new THREE.Vector3(1, 1, 1);
    const d = instant ? 0 : 0.8;
    const onBench = step >= 1 && step <= 3, atLock = step === 0 || (step >= 4 && step <= 6);
    // ด้ามชง: ล็อก (ขั้น 0, 4–6) · บนเคาน์เตอร์ (1–3) · ขั้น 7 ถอดออกมาเคาะกาก
    const twistQ = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), -0.6);
    if (atLock && step === 4 && !instant) {
      moveTo(P.portafilter, { pos: V([LOCK[0], LOCK[1] - 0.03, LOCK[2] + 0.02]), quat: twistQ, scale: one }, 0.7,
        { done: () => moveTo(P.portafilter, { pos: V(LOCK), quat: Q0, scale: one }, 0.7, { e: ease.out }) });   // เสียบแล้วบิดล็อก
    } else if (atLock) moveTo(P.portafilter, { pos: V(LOCK), quat: Q0, scale: one }, d);
    else if (onBench) moveTo(P.portafilter, { pos: V(BENCH), quat: Q0, scale: one }, d);
    else moveTo(P.portafilter, { pos: V([0.27, 0.05, 0.16]), quat: new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), 0.35), scale: one }, d);

    // ผงกาแฟ: ขั้น 1 ว่าง · 2 ใส่ผง (กอง) · 3–6 แทมป์แล้ว (เตี้ยลง เรียบ) · 7 เคาะทิ้ง
    const g = step === 2 ? 1 : (step >= 3 && step <= 6) ? 0.62 : step === 0 ? 0.62 : 0;
    setLevel(P.grounds, g, instant ? 0 : step === 3 ? 1.4 : 0.8);

    // แทมเปอร์: ขั้น 3 ยกเหนือตะกร้าแล้วกดลง
    if (step === 3) {
      const above = V([BENCH[0], BENCH[1] + 0.07, BENCH[2]]), press = V([BENCH[0], BENCH[1] + 0.005, BENCH[2]]);
      if (instant) moveTo(P.tamper, { pos: press, quat: Q0, scale: one }, 0);
      else moveTo(P.tamper, { pos: above, quat: Q0, scale: one }, 0.7, { done: () => moveTo(P.tamper, { pos: press, quat: Q0, scale: one }, 0.7, { e: ease.in }) });
    } else moveTo(P.tamper, { pos: V(TAMP_REST), quat: Q0, scale: one }, d);

    // แก้ว: บนถาด · ขั้น 7 เลื่อนออกมาเสิร์ฟ
    moveTo(P.cup, { pos: V(step === 7 ? [-0.02, 0.0, 0.2] : CUP), quat: Q0, scale: one }, d);
    const lvl = step === 5 ? 0.55 : step >= 6 ? 1 : 0;
    setLevel(P.coffee, lvl, instant ? 0 : step === 5 ? 3.0 : step === 6 ? 2.0 : 0.6);
    P.crema.visible = step >= 6;
    P.stream.visible = step === 5;

    // ไฟพร้อมชง: ติด (แดงไม่ส่องสว่าง) ขั้น 0, 5–7 · นอกนั้นดับ
    P._lamp.material = (step === 0 || (step >= 5 && step <= 7)) ? M.needle : M.darkMetal;
    // ปุ่มชง: กดลึกเข้าตัวเครื่องขั้น 5–6 · ลูกบิดสตีม: เปิด 1/4 รอบขั้น 7
    const pressed = step === 5 || step === 6;
    moveTo(P.brewBtn, { pos: V([BTN[0], BTN[1], BTN[2] - (pressed ? BTN_PRESS : 0)]), quat: Q0, scale: one }, d);
    const k0 = P.steamKnob.rotation.z, k1 = step === 7 ? -Math.PI / 2 : 0;
    tween(P.steamKnob, instant ? 0 : 0.8, (k) => { P.steamKnob.rotation.z = k0 + (k1 - k0) * k; }, { e: ease.out });

    // จอตาชั่ง: ตัวเลขมาจาก ctx.value เท่านั้น
    const val = (r, u) => (ctx.value ? ctx.value(r, u) : null);
    P._scaleScreen.draw((g, w, h) => {
      g.fillStyle = "#c8d4b4"; g.fillRect(0, 0, w, h);
      g.fillStyle = "#1d2a1d"; g.textBaseline = "middle"; g.textAlign = "right";
      const one1 = (t, x) => { g.font = "bold 56px sans-serif"; g.fillText(t, x, h / 2); };
      if (step === 1) one1(val("dose_g", "g") || "0.0 g", w - 14);
      else if (step === 5) {
        one1("0.0 g", w - 14);
        g.beginPath(); g.moveTo(16, h / 2 - 16); g.lineTo(16, h / 2 + 16); g.lineTo(42, h / 2); g.closePath(); g.fill();   // ไอคอน ▶
      } else if (step === 6) {
        g.font = "bold 40px sans-serif";
        g.fillText(val("yield_g", "g") || "", w - 14, h * 0.28);
        g.fillText(val("time_s", "s") || "", w - 14, h * 0.74);
      }
    });

    // เกจ: ชง = ขึ้นไป ~9 บาร์ · นอกนั้นกลับ 0
    const bar = step === 5 ? 9 : 0, a0 = P.needle.rotation.z, a1 = angleOf(bar);
    tween(P.needle, instant ? 0 : step === 5 ? 1.6 : 0.8, (k) => { P.needle.rotation.z = a0 + (a1 - a0) * k; }, { e: ease.out });
  },

  // ขั้นเตรียมผงบนเคาน์เตอร์: เลื่อนกล้องไปทางขวาให้เห็นด้ามชง + แทมเปอร์
  // ป้ายห้ามทับหน้าปัดเกจตอนกดชง/จับเวลา (core ใช้กรอบบนจอของชิ้นเป็นสิ่งกีดขวาง)
  keepClear: (step) => (step === 5 || step === 6 ? ["gauge"] : []),

  view(step) {
    if (step === 1) return { spread: 0.8, tx: 0.15, ty: 0.05 };          // ชั่งผง: ต้องเห็นทั้งตาชั่ง (กลาง) และตะกร้า (ขวา) แม้จอแคบ
    if (step === 2 || step === 3) return { spread: 0.62, tx: 0.27, ty: 0.06 };
    if (step === 5 || step === 6) return { spread: 0.9, tx: 0.0 };
    return { spread: 1 };
  },

  continuous: (step) => step === 5,
  tick(t, { P }) {
    if (P.stream.visible) P.stream.scale.x = P.stream.scale.z = 1 + 0.25 * Math.sin(t / 110);
  },
};
