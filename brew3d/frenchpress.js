// brew3d/frenchpress.js — ฉากเฟรนช์เพรส (v11 · plan §4.10.3)
// โถแก้ว + โครงโลหะ + ก้านกด/ตะแกรง + ฝา + แก้ว · หน่วยเมตร · ตัวเลขบนแผงมาจาก data/machines.json
import { shapes } from "./core.js";

const LID_Y = 0.158;                        // ฝาวางบนปากโถ
const ROD_UP = 0, ROD_DOWN = -0.128;         // ก้าน/ตะแกรงเลื่อนลงเทียบกับฝา
const PLUNGER_REST = [0.16, 0, -0.05];
const CUP = [0.2, 0, 0.09];

export default {
  id: "frenchpress",
  // จุดยึดเส้นชี้: ชิ้นที่ซ้อนอยู่ในโถแก้ว/ล้อมด้วยแก้ว ชี้ที่ขอบฝั่งกล้อง (พิกัดท้องถิ่น)
  anchors: {
    mesh: [0.02, 0, 0.037], fillLine: [0.0225, 0.11, 0.041], timer: [0, 0.02, 0.017],
    grounds: [0.02, 0.017, 0.036], brew: [0.02, 0.07, 0.037],
  },
  home: { yaw: 0.5, pitch: 0.28, dist: 0.8, target: [0.05, 0.1, 0] },
  shadow: 0.6, floor: -0.001,

  build(THREE, M, kit) {
    const { lathe, mesh, box, cyl, group } = shapes(THREE);
    const P = {};
    // โถ: แก้ว + ฐาน/ขอบโลหะ + หูจับ + ปากเท + ผงกาแฟ + กาแฟ
    P.carafe = group("carafe");
    P.carafe.add(mesh(lathe([[0, 0.004], [0.044, 0.004], [0.046, 0.15], [0.0445, 0.15], [0.0425, 0.006], [0, 0.006]], 24), M.glass));
    P.carafe.add(mesh(lathe([[0, 0], [0.05, 0], [0.05, 0.012], [0.046, 0.012], [0.046, 0.004], [0, 0.004]], 24), M.metal));
    P.carafe.add(mesh(lathe([[0.046, 0.13], [0.049, 0.13], [0.049, 0.152], [0.046, 0.152]], 24), M.metal));
    P.carafe.add(box(0.012, 0.11, 0.018, M.plastic, [-0.066, 0.08, 0]));
    P.carafe.add(box(0.02, 0.012, 0.018, M.plastic, [-0.055, 0.13, 0]));
    P.carafe.add(box(0.02, 0.012, 0.018, M.plastic, [-0.055, 0.03, 0]));
    P.carafe.add(box(0.012, 0.004, 0.014, M.metal, [0.05, 0.151, 0], 0.4));
    P.grounds = mesh(lathe([[0, 0], [0.041, 0], [0.041, 0.02], [0, 0.02]], 24), M.grounds, [0, 0.007, 0], "grounds");
    P.carafe.add(P.grounds);
    P.brew = mesh(lathe([[0, 0], [0.042, 0], [0.043, 0.12], [0, 0.12]], 24), M.coffee, [0, 0.008, 0], "brew");
    P.brew.material = M.coffee;
    P.carafe.add(P.brew);
    // ขีดระดับน้ำ: แถบบางรอบแก้วที่ ~85% ของความสูงกาแฟ (ลูกของโถ เอียงตามโถ)
    P.fillLine = mesh(lathe([[0.0458, 0.109], [0.0468, 0.109], [0.0468, 0.111], [0.0458, 0.111]], 24), M.darkMetal, null, "fillLine");
    P.carafe.add(P.fillLine);

    // ก้านกด: ฝา (อยู่กับที่) + ก้าน/ปุ่ม/ตะแกรง (เลื่อนขึ้นลง)
    P.plunger = group("plunger");
    P.plunger.add(cyl(0.05, 0.05, 0.008, M.metal, [0, 0.004, 0], 24));
    P.rod = new THREE.Group();
    P.rod.add(cyl(0.0025, 0.0025, 0.2, M.metal, [0, 0.03, 0], 8));
    P.rod.add(mesh(lathe([[0, 0], [0.012, 0], [0.014, 0.012], [0.008, 0.02], [0, 0.021]], 16), M.bakelite, [0, 0.13, 0]));
    P.mesh = cyl(0.042, 0.042, 0.004, M.darkMetal, [0, -0.068, 0], 24); P.mesh.name = "mesh";   // ตะแกรงโลหะ (ลูกของก้าน เลื่อนตามก้าน)
    P.rod.add(P.mesh);
    P.plunger.add(P.rod);
    P.plunger.position.set(0, LID_Y, 0);

    // แก้วเสิร์ฟ
    P.cup = group("cup");
    P.cup.add(mesh(lathe([[0, 0], [0.03, 0], [0.036, 0.075], [0.034, 0.075], [0.028, 0.004], [0, 0.004]], 20), M.ceramic));
    P.cupCoffee = mesh(lathe([[0, 0], [0.028, 0], [0.033, 0.06], [0, 0.06]], 20), M.coffee, [0, 0.005, 0], "cupCoffee");
    P.cup.add(P.cupCoffee);
    P.cup.position.set(...CUP);

    P.pour = cyl(0.003, 0.003, 0.05, M.coffee, [0.2, 0.1, 0.09], 8); P.pour.name = "pour";

    // นาฬิกาจับเวลา: ตั้งบนโต๊ะ หน้าขวาของโถ หันเข้ากล้อง (ไม่ถอดได้)
    P.timer = group("timer");
    P.timer.add(box(0.05, 0.035, 0.03, M.plastic, [0, 0.0175, 0]));
    P.timer.add(cyl(0.006, 0.006, 0.005, M.plastic, [0.016, 0.0375, 0], 12));
    P._timerScreen = kit.screenTex(128, 64);
    const tscr = new THREE.Mesh(new THREE.PlaneGeometry(0.038, 0.019), P._timerScreen.mat);
    tscr.position.set(0, 0.02, 0.0156); P.timer.add(tscr);
    P.timer.position.set(0.07, 0, 0.17); P.timer.rotation.y = 0.5;

    const root = new THREE.Group();
    root.add(P.carafe, P.plunger, P.cup, P.pour, P.timer);
    return { root, parts: P, removable: ["carafe", "plunger", "cup"] };
  },

  apply(step, ctx, instant) {
    const { THREE, P, moveTo, setLevel, tween } = ctx;
    const V = (a) => new THREE.Vector3(...a), Q0 = new THREE.Quaternion(), one = new THREE.Vector3(1, 1, 1);
    const d = instant ? 0 : 0.8;
    // ฝา/ก้าน: บนโถ (0, 3–5) · วางข้าง (1–2)
    const onTop = step === 0 || step >= 3;
    // ขั้น 5 เทใส่แก้ว: โถเอียงไปทางแก้ว (ฝาติดไปด้วย)
    const pourQ = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 0, 1), -1.05);
    const carafeAt = step === 5 ? [0.11, 0.105, 0.09] : [0, 0, 0];
    moveTo(P.carafe, { pos: V(carafeAt), quat: step === 5 ? pourQ : Q0, scale: one }, d);
    if (step === 5) {
      const lidPos = V([0, LID_Y, 0]).applyQuaternion(pourQ).add(V(carafeAt));
      moveTo(P.plunger, { pos: lidPos, quat: pourQ, scale: one }, d);
    } else moveTo(P.plunger, { pos: V(onTop ? [0, LID_Y, 0] : PLUNGER_REST), quat: Q0, scale: one }, d);
    // ก้าน: ขึ้นสุดจนถึงขั้น 3 · กดลงขั้น 4 (ช้า ๆ) · ค้างล่าง
    const r0 = P.rod.position.y, r1 = step >= 4 ? ROD_DOWN : ROD_UP;
    tween(P.rod, instant ? 0 : step === 4 ? 2.2 : 0.6, (k) => { P.rod.position.y = r0 + (r1 - r0) * k; });

    setLevel(P.grounds, step >= 2 ? 1 : 0, instant ? 0 : 0.8);
    setLevel(P.brew, step >= 2 && step <= 4 ? 1 : step === 5 ? 0.25 : 0, instant ? 0 : step === 2 ? 1.6 : step === 5 ? 2.4 : 0.8);
    setLevel(P.cupCoffee, step === 5 ? 1 : 0, instant ? 0 : step === 5 ? 2.4 : 0.6);
    P.pour.visible = step === 5;
    // จอนาฬิกา: ขั้น 3 แสดงเวลาจากข้อมูล · ขั้นอื่น --:--
    const tv = step === 3 ? ctx.value("time_s", "s") : null;
    P._timerScreen.draw((g, w, h) => {
      g.fillStyle = "#c9d6b4"; g.fillRect(0, 0, w, h);
      g.fillStyle = "#1d241a"; g.textAlign = "center"; g.textBaseline = "middle";
      g.font = tv ? "bold 44px monospace" : "bold 40px monospace";
      g.fillText(tv || "--:--", w / 2, h / 2, w - 12);
    });
  },

  view(step) {
    if (step === 1 || step === 2) return { spread: 1.05, tx: 0.08 };
    if (step === 5) return { spread: 1.0, tx: 0.12 };
    return { spread: 1 };
  },

  continuous: (step) => step === 5,
  tick(t, { P }) { if (P.pour.visible) P.pour.scale.x = P.pour.scale.z = 1 + 0.25 * Math.sin(t / 100); },
};
