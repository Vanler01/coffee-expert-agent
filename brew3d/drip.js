// brew3d/drip.js — ฉากดริป / Pour-over (V60) (v11 · plan §4.10.3)
// ดริปเปอร์กรวย + กระดาษกรอง + กาน้ำคอห่าน + เหยือก + ตาชั่ง · หน่วยเมตร · ตัวเลขบนแผงมาจาก data/machines.json
import { shapes } from "./core.js";

const SERVER_Y = 0.016;                     // เหยือกวางบนตาชั่ง
const DRIP_Y = 0.122;                       // ดริปเปอร์วางบนเหยือก
const KETTLE_REST = [-0.24, 0, 0.02];
const KETTLE_POUR = [-0.135, 0.205, 0];     // ปลายพวยอยู่เหนือกลางดริปเปอร์เมื่อเอียง −0.45 rad
const POUR_TILT = -0.45;

export default {
  id: "drip",
  home: { yaw: 0.45, pitch: 0.3, dist: 0.78, target: [-0.04, 0.12, 0] },
  shadow: 0.6, floor: -0.001,

  build(THREE, M, kit) {
    const { lathe, mesh, box, cyl, group } = shapes(THREE);
    const P = {};
    // ตาชั่ง (ลากไม่ได้) + หน้าจอ
    P.scale = group("scale");
    P.scale.add(box(0.15, 0.016, 0.15, M.plastic, [0, 0.008, 0]));
    // จอ LCD: แผ่นเอียงเข้าหากล้อง (ด้านหน้า +z) วาดใหม่ใน apply()
    P._scaleScreen = kit.screenTex(256, 96);
    const scr = new THREE.Mesh(new THREE.PlaneGeometry(0.05, 0.019), P._scaleScreen.mat);
    scr.position.set(0, 0.0175, 0.062); scr.rotation.x = -1.2; P.scale.add(scr);

    // เหยือกแก้ว + หูจับ + กาแฟในเหยือก
    P.server = group("server");
    P.server.add(mesh(lathe([[0, 0], [0.042, 0], [0.05, 0.03], [0.05, 0.08], [0.045, 0.1], [0.044, 0.1], [0.049, 0.08], [0.049, 0.03], [0.041, 0.002], [0, 0.002]], 24), M.glass));
    P.server.add(box(0.012, 0.06, 0.016, M.plastic, [0.058, 0.05, 0]));
    P.coffee = mesh(lathe([[0, 0], [0.041, 0], [0.048, 0.03], [0.048, 0.07], [0, 0.07]], 24), M.coffee, [0, 0.003, 0], "coffee");
    P.server.add(P.coffee);
    P.rinse = mesh(lathe([[0, 0], [0.041, 0], [0.046, 0.02], [0, 0.02]], 24), M.water, [0, 0.003, 0], "rinse");
    P.server.add(P.rinse);
    P.server.position.set(0, SERVER_Y, 0);

    // ดริปเปอร์กรวยเซรามิก + กระดาษ + ผงกาแฟ + น้ำในกรวย
    P.dripper = group("dripper");
    P.dripper.add(mesh(lathe([[0.012, 0], [0.05, 0], [0.05, 0.006], [0.016, 0.006], [0.064, 0.082], [0.06, 0.082], [0.012, 0.008]], 24), M.ceramic));
    P.dripper.add(box(0.012, 0.03, 0.02, M.ceramic, [0.07, 0.05, 0]));
    P.paper = mesh(lathe([[0.004, 0.006], [0.057, 0.088], [0.055, 0.088], [0.002, 0.008]], 24), M.paper, null, "paper");
    P.dripper.add(P.paper);
    P.grounds = mesh(lathe([[0, 0], [0.006, 0], [0.034, 0.042], [0, 0.046]], 24), M.grounds, [0, 0.008, 0], "grounds");
    P.dripper.add(P.grounds);
    P.pool = mesh(lathe([[0, 0], [0.032, 0], [0.05, 0.03], [0, 0.03]], 24), M.coffee, [0, 0.046, 0], "pool");
    P.dripper.add(P.pool);
    P.dripper.position.set(0, DRIP_Y, 0);

    // กาน้ำคอห่าน: ตัว + ฝา + หูจับ + พวยยาว
    P.kettle = group("kettle");
    P.kettle.add(cyl(0.043, 0.048, 0.09, M.metal, [0, 0.045, 0], 20));
    P.kettle.add(cyl(0.03, 0.04, 0.012, M.metal, [0, 0.096, 0], 20));
    P.kettle.add(cyl(0.008, 0.008, 0.012, M.bakelite, [0, 0.108, 0], 10));
    const handle = new THREE.Mesh(new THREE.TorusGeometry(0.03, 0.006, 6, 12, Math.PI), M.bakelite);
    handle.position.set(-0.05, 0.05, 0); handle.rotation.z = Math.PI / 2; P.kettle.add(handle);
    const spoutTube = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(
      [new THREE.Vector3(0.04, 0.02, 0), new THREE.Vector3(0.085, 0.04, 0), new THREE.Vector3(0.1, 0.09, 0), new THREE.Vector3(0.11, 0.11, 0)]), 12, 0.004, 6), M.metal);
    P.kettle.add(spoutTube);
    // ปลายพวย: หัวฉีดเล็ก ๆ ที่ปลายท่อ (กลุ่มชื่อ spout — ขยับตามกา)
    P.spout = group("spout");
    P.spout.position.set(0.11, 0.11, 0);
    P.spout.add(cyl(0.0035, 0.005, 0.01, M.metal, [0, 0.002, 0], 8));
    P.kettle.add(P.spout);
    // เทอร์โมมิเตอร์บนฝา: ก้านสั้น + หน้าปัดกลม + เข็ม
    P.thermo = group("thermo");
    P.thermo.position.set(0.012, 0.102, 0.022);
    P.thermo.add(cyl(0.0015, 0.0015, 0.014, M.metal, [0, 0.007, 0], 6));
    const tface = cyl(0.011, 0.011, 0.002, M.gaugeFace, [0, 0.025, 0], 20); tface.rotation.x = Math.PI / 2; P.thermo.add(tface);
    const tneedle = box(0.0016, 0.009, 0.0008, M.needle, [0.002, 0.027, 0.0015], -0.6); P.thermo.add(tneedle);
    P.kettle.add(P.thermo);
    P.kettle.position.set(...KETTLE_REST);

    // สายน้ำจากกาลงดริปเปอร์ + สายกาแฟจากดริปเปอร์ลงเหยือก
    P.pourStream = cyl(0.0022, 0.0022, 0.06, M.water, [0, 0.215, 0], 8); P.pourStream.name = "pourStream";
    P.dripStream = cyl(0.0014, 0.0014, 0.06, M.coffee, [0, 0.09, 0], 8); P.dripStream.name = "dripStream";

    const root = new THREE.Group();
    root.add(P.scale, P.server, P.dripper, P.kettle, P.pourStream, P.dripStream);
    return { root, parts: P, removable: ["server", "dripper", "kettle"] };
  },

  // จุดยึดเส้นชี้ (พิกัดท้องถิ่นของชิ้น)
  anchors: { spout: [0, 0.006, 0], thermo: [0, 0.025, 0.003], paper: [0.04, 0.088, 0.04], grounds: [0.015, 0.044, 0.015] },

  apply(step, ctx, instant) {
    const { THREE, P, moveTo, setLevel } = ctx;
    // จอตาชั่ง: ตัวเลขมาจาก ctx.value เท่านั้น
    let l1 = "0.0 g", l2 = "";
    if (step === 1) l1 = ctx.value("dose_g", "g") || "--";
    else if (step === 3) l2 = "TARE";
    else if (step === 4) l1 = "▶ bloom";
    else if (step === 5) l1 = ctx.value("water_ml", "ml") || "--";
    else if (step === 6) l1 = ctx.value("time_s", "s") || "--";
    P._scaleScreen.draw((g, w, h) => {
      g.fillStyle = "#c9d6b8"; g.fillRect(0, 0, w, h);
      g.fillStyle = "#1d2418"; g.textAlign = "center"; g.textBaseline = "middle";
      g.font = "bold " + (l2 ? 44 : 56) + "px sans-serif"; g.fillText(l1, w / 2, l2 ? h * 0.35 : h / 2, w - 16);
      if (l2) { g.font = "bold 26px sans-serif"; g.fillText(l2, w / 2, h * 0.78); }
    });
    const V = (a) => new THREE.Vector3(...a), Q0 = new THREE.Quaternion(), one = new THREE.Vector3(1, 1, 1);
    const d = instant ? 0 : 0.8;
    const pouring = step === 2 || step === 4 || step === 5;
    const tilt = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 0, 1), POUR_TILT);
    moveTo(P.kettle, pouring ? { pos: V(KETTLE_POUR), quat: tilt, scale: one } : { pos: V(KETTLE_REST), quat: Q0, scale: one }, d);
    // ดริปเปอร์: บนเหยือก · ขั้น 7 ยกออกไปวางข้าง ๆ
    moveTo(P.dripper, { pos: V(step === 7 ? [0.17, 0, 0.04] : [0, DRIP_Y, 0]), quat: Q0, scale: one }, d);
    moveTo(P.server, { pos: V(step === 7 ? [0, SERVER_Y, 0.05] : [0, SERVER_Y, 0]), quat: Q0, scale: one }, d);

    P.paper.visible = step >= 2;
    setLevel(P.grounds, step >= 3 ? (step === 4 ? 1.12 : 1) : 0, instant ? 0 : 0.8);          // bloom = ผงฟูขึ้น
    setLevel(P.pool, step === 4 ? 0.35 : step === 5 ? 1 : 0, instant ? 0 : step === 6 ? 3.0 : 1.2);
    setLevel(P.rinse, step === 2 ? 1 : 0, instant ? 0 : 1.2);                                     // น้ำล้างกระดาษ (ขั้น 3 เททิ้ง)
    setLevel(P.coffee, step === 5 ? 0.45 : step >= 6 ? 1 : 0, instant ? 0 : step === 6 ? 3.0 : 1.5);
    P.pourStream.visible = pouring;
    P.dripStream.visible = step === 2 || step === 5 || step === 6;
  },

  view(step) {
    if (step === 7) return { spread: 1.05, tx: 0.03 };
    return { spread: 1 };
  },

  continuous: (step) => step === 2 || step === 4 || step === 5 || step === 6,
  tick(t, { P }) {
    if (P.pourStream.visible) P.pourStream.scale.x = P.pourStream.scale.z = 1 + 0.2 * Math.sin(t / 90);
    if (P.dripStream.visible) P.dripStream.scale.x = P.dripStream.scale.z = 1 + 0.3 * Math.sin(t / 120);
  },
};
