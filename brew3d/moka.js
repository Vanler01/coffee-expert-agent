// brew3d/moka.js — ฉาก Moka pot (ย้ายจาก ui/moka.js เดิม · รูปทรง/ท่าทางเท่าเดิมทุกค่า)
// หน่วยเมตร · หม้อ 3 ถ้วย สูง ~19 ซม. · LatheGeometry 8 ด้าน = ทรงแปดเหลี่ยม · ข้อความขั้นอยู่ใน data/machines.json
import { shapes } from "./core.js";

export default {
  id: "moka",
  home: { yaw: 0.55, pitch: 0.30, dist: 0.62, target: [-0.02, 0.07, 0] },
  shadow: 0.36, floor: -0.0305,
  // จุดยึดเส้นชี้ (พิกัดท้องถิ่นของชิ้น · เมตร) — กล้อง home อยู่ฝั่ง +x/+z
  anchors: {
    boiler: [0.026, 0.020, 0.042],        // ผนังนอกด้านล่าง หันเข้ากล้อง
    funnel: [0.025, 0.079, 0.037],        // ขอบปากกรวย
    valve: [0, 0.017, 0],                 // ฝาครอบวาล์ว (พิกัดในกลุ่มวาล์วที่หมุนแล้ว)
    filterPlate: [0.010, 0.0905, -0.012], // ผิวแผ่นกรอง
    gasket: [0.021, 0.0915, 0.034],       // วงยางด้านหน้า
    spout: [0, 0.150, 0],                 // ปากบนของท่อกลาง
  },

  build(THREE, M) {
    const { lathe, mesh, box, group } = shapes(THREE);
    const P = {};
    P.boiler = group("boiler"); P.funnel = group("funnel"); P.top = group("top");

    // หม้อล่าง + วาล์วนิรภัย + น้ำ (น้ำสูงสุด y≈0.042 ต่ำกว่าวาล์ว 0.045)
    P.boilerShell = mesh(lathe([[0, 0], [0.052, 0], [0.052, 0.004], [0.044, 0.070], [0.046, 0.072], [0.046, 0.078],
      [0.042, 0.078], [0.040, 0.072], [0.048, 0.006], [0, 0.006]]), M.alu);
    P.boiler.add(P.boilerShell);
    // วาล์ว: กลุ่มทองเหลือง (กระบอก + ฝาครอบ) บนผนังหม้อ ใต้เกลียว · แกนกลุ่ม = แกน +x ของโลก (หมุน −90° รอบ z)
    P.valve = group("valve"); P.valve.position.set(0.042, 0.045, 0); P.valve.rotation.z = -Math.PI / 2;
    P.valve.add(mesh(lathe([[0, 0], [0.005, 0], [0.005, 0.009], [0.003, 0.012], [0, 0.012]], 12), M.brass));
    P.valve.add(mesh(lathe([[0, 0.011], [0.0065, 0.011], [0.0065, 0.015], [0.004, 0.017], [0, 0.017]], 12), M.brass));   // ฝาครอบ
    P.boiler.add(P.valve);
    P.water = mesh(lathe([[0, 0], [0.046, 0], [0.041, 0.036], [0, 0.036]]), M.water, [0, 0.0062, 0], "water");
    P.boiler.add(P.water);

    // กรวยกรอง: ถ้วย + ท่อยาวลงไปในน้ำ + ผงกาแฟ
    P.funnel.add(mesh(lathe([[0, 0.058], [0.036, 0.058], [0.038, 0.076], [0.045, 0.076], [0.045, 0.079],
      [0.035, 0.079], [0.034, 0.061], [0, 0.061]]), M.alu));
    P.funnel.add(mesh(lathe([[0.005, 0.012], [0.007, 0.012], [0.007, 0.058], [0.005, 0.058], [0.005, 0.012]], 12), M.alu));
    P.grounds = mesh(lathe([[0, 0], [0.034, 0], [0.035, 0.016], [0, 0.016]]), M.grounds, [0, 0.0612, 0], "grounds");
    P.funnel.add(P.grounds);

    // หม้อบน: กระโปรงเกลียว + เอว + ตัวหม้อบานออก
    P.topShell = mesh(lathe([[0, 0.094], [0.041, 0.094], [0.047, 0.088], [0.047, 0.068], [0.049, 0.068], [0.049, 0.090],
      [0.044, 0.095], [0.050, 0.170], [0.051, 0.174], [0.047, 0.174], [0.046, 0.170], [0.040, 0.098], [0, 0.098]]), M.alu);
    P.top.add(P.topShell);
    P.gasket = mesh(lathe([[0.024, 0.088], [0.045, 0.088], [0.045, 0.0915], [0.024, 0.0915], [0.024, 0.088]]), M.rubber);   // ยางซีล
    P.top.add(P.gasket);
    P.filterPlate = mesh(lathe([[0, 0.0885], [0.0245, 0.0885], [0.0245, 0.0905], [0, 0.0905]]), M.alu);                   // แผ่นกรอง
    P.top.add(P.filterPlate);
    P.spout = mesh(lathe([[0.005, 0.098], [0.007, 0.098], [0.007, 0.150], [0.005, 0.150], [0.005, 0.098]], 12), M.alu);   // ท่อกลาง
    P.top.add(P.spout);
    P.coffee = mesh(lathe([[0, 0], [0.0395, 0], [0.043, 0.044], [0, 0.044]]), M.coffee, [0, 0.0985, 0], "coffee");
    P.top.add(P.coffee);
    P.stream = mesh(lathe([[0, 0], [0.004, 0], [0.007, 0.009], [0.003, 0.013], [0, 0.014]], 12), M.coffee, [0, 0.150, 0], "stream");
    P.top.add(P.stream);
    P.top.add(box(0.022, 0.006, 0.018, M.alu, [0.055, 0.171, 0], 0.35));          // ปากเท +x
    P.top.add(box(0.026, 0.009, 0.012, M.bakelite, [-0.060, 0.160, 0]));          // ด้ามจับ −x
    P.top.add(box(0.022, 0.008, 0.012, M.bakelite, [-0.056, 0.104, 0]));
    P.top.add(box(0.013, 0.066, 0.015, M.bakelite, [-0.073, 0.132, 0], -0.08));
    P.lid = new THREE.Group(); P.lid.position.set(-0.050, 0.174, 0);              // ฝา: บานพับฝั่งด้ามจับ
    P.lid.add(mesh(lathe([[0, 0], [0.051, 0], [0.051, 0.003], [0.030, 0.010], [0, 0.012]]), M.alu, [0.050, 0, 0]));
    P.lid.add(mesh(lathe([[0, 0], [0.007, 0], [0.007, 0.009], [0.009, 0.013], [0, 0.015]], 12), M.bakelite, [0.050, 0.011, 0]));
    P.top.add(P.lid);

    // เตาแก๊ส (ลากไม่ได้) + เปลวไฟ 14 ดวง
    P.burner = new THREE.Group();
    P.burner.add(mesh(lathe([[0.012, -0.030], [0.040, -0.030], [0.036, -0.012], [0.014, -0.012], [0.012, -0.030]], 16), M.iron));
    for (let k = 0; k < 4; k++) {
      const a = k * Math.PI / 2 + Math.PI / 4;
      const bar = box(0.060, 0.005, 0.006, M.iron, [0.045 * Math.cos(a), -0.0025, 0.045 * Math.sin(a)]);
      bar.rotation.set(0, -a, 0); P.burner.add(bar);
    }
    P.flames = new THREE.Group();
    const cone = lathe([[0, 0], [0.0035, 0], [0, 0.012]], 8);
    for (let k = 0; k < 14; k++) {
      const a = k * 2 * Math.PI / 14;
      const f = mesh(cone, M.flame, [0.030 * Math.cos(a), -0.012, 0.030 * Math.sin(a)]);
      f.quaternion.setFromAxisAngle(new THREE.Vector3(Math.sin(a), 0, -Math.cos(a)), 0.45);
      P.flames.add(f);
    }
    P.burner.add(P.flames);

    const root = new THREE.Group();
    root.add(P.burner, P.boiler, P.funnel, P.top);
    this._T = THREE;
    return { root, parts: P, removable: ["boiler", "funnel", "top"] };
  },

  home3(P, part, s) {
    const T = this._T;
    if (s < 2 || s > 4) return new T.Vector3();
    if (part === P.boiler) return new T.Vector3(-0.13, -0.030, 0.03);
    if (part === P.funnel) return new T.Vector3(0, -0.042, 0.13);
    return new T.Vector3(0.13, -0.098, 0.02);
  },

  apply(step, ctx, instant, from) {
    const { THREE, P, moveTo, setLevel, ease } = ctx;
    const Q0 = new THREE.Quaternion(), one = new THREE.Vector3(1, 1, 1);
    const twist = step === 5 && from !== 5 && !instant;
    for (const p of [P.boiler, P.funnel, P.top]) {
      const dest = { pos: this.home3(P, p, step), quat: Q0, scale: one };
      if (twist && p === P.top) {          // ขันเกลียว: ลอยเหนือหม้อล่างแล้วหมุนลง
        moveTo(p, { pos: new THREE.Vector3(0, 0.035, 0), quat: new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), -Math.PI * 0.9), scale: one }, 0.7,
          { done: () => moveTo(p, dest, 0.9, { e: ease.out }) });
      } else moveTo(p, dest, 0.8);
    }
    const water = step >= 7 ? 0.15 : (step >= 3 ? 1 : 0);
    setLevel(P.water, water, instant ? 0 : step === 7 ? 4.0 : 1.2);
    setLevel(P.grounds, step >= 4 ? 1 : 0, instant ? 0 : 1.0);
    setLevel(P.coffee, step >= 7 ? 1 : 0, instant ? 0 : step === 7 ? 4.0 : 0.6);
    P.flames.visible = step === 6 || step === 7;
    P.stream.visible = step === 7;
    const lidOpen = step === 6 || step === 7;
    moveTo(P.lid, { quat: new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 0, 1), lidOpen ? 1.25 : 0) }, instant ? 0 : 0.6);
    ctx.setXray(step === 3 || step === 4 || step === 7);
  },

  // ขั้น 2–4 ชิ้นส่วนแยกกว้าง ~36 ซม. → ถอยกล้องให้เห็นครบ · ขั้น 6–7 ฝาเปิดสูงขึ้น → ถอยนิดหน่อย
  view(step, { aspectFree, fitK }) {
    if (step >= 2 && step <= 4) return { spread: Math.max(1.15, 1.45 / Math.max(aspectFree, 0.5)) / fitK, tx: 0 };
    return { spread: step === 6 || step === 7 ? 1.18 : 1 };
  },

  continuous: (step) => step === 6 || step === 7,
  tick(t, { P }) {
    if (P.flames.visible) P.flames.children.forEach((f, i) => { f.scale.y = 0.85 + 0.25 * Math.sin(t / 90 + i * 1.7); });
    if (P.stream.visible) P.stream.scale.y = 1.05 + 0.3 * Math.sin(t / 130);
  },
  xray(on, { P, M }) { P.boilerShell.material = P.topShell.material = on ? M.aluGhost : M.alu; },
};
