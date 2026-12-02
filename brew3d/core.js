// brew3d/core.js — ตัวกลาง 3D ของเครื่องชงทุกแบบ (v11 · plan §4.10.3 · แยกจาก ui/moka.js เดิม)
// core ทำ: renderer · กล้องหมุน/ซูม/เลื่อน · วาดเฉพาะตอนมีอะไรเปลี่ยน (render on demand) · tween · แผงขั้นตอน ·
//          ลากชิ้นส่วนแยก/ปัดทิ้ง/ประกอบใหม่ · Esc · WebGL ใช้ไม่ได้ = ข้อความ + ok:false
// ฉาก (brew3d/<id>.js) ทำ: รูปทรง (primitive/LatheGeometry เท่านั้น) + ท่าทางของแต่ละขั้น
//   export default { id, home:{yaw,pitch,dist,target:[x,y,z]}, build(THREE, M) → {root, parts, removable},
//                    apply(step, ctx, instant), view?(step, ctx) → {spread, tx, ty}, continuous?(step) → bool,
//                    tick?(t, ctx), xray?(on, ctx) }
// ข้อความทุกขั้นมาจาก MACHINES (data/machines.json) — ฉากห้ามมีตัวเลขของตัวเอง
import * as THREE from "three";
import { layout, issues, leader } from "./labels.js";

const CSS = `
.bw-stage{pointer-events:none}
.bw-stage > *{pointer-events:auto}
.mk-canvas{position:absolute; inset:0; width:100%; height:100%; touch-action:none; cursor:grab; outline:none}
.mk-canvas.grabbing{cursor:grabbing}
.mk-panel{position:absolute; left:10px; right:10px; bottom:8px; border-radius:16px; padding:10px 12px 9px;
  background:color-mix(in srgb, var(--bg0, var(--panel)) 90%, transparent); border:1px solid var(--line);   /* --bg0 ทึบ (--panel โหมดกระจกโปร่งอยู่แล้ว) */
  -webkit-backdrop-filter:blur(14px) saturate(1.4); backdrop-filter:blur(14px) saturate(1.4);
  box-shadow:0 6px 24px rgba(0,0,0,.12); font-size:13px; line-height:1.5}
html.glass .mk-panel{background:rgba(255,255,255,.82); border-color:rgba(255,255,255,.55)}
@media (prefers-color-scheme: dark){ html.glass .mk-panel{background:rgba(40,30,24,.88); border-color:rgba(255,255,255,.2)} }
.mk-head{display:flex; align-items:center; gap:6px}
.mk-title{font-weight:600; font-size:14px; flex:1; min-width:0}
.mk-panel button{padding:4px 9px; font-size:12.5px; border-radius:9px; background:transparent}
.mk-panel button.on{background:var(--brand); border-color:var(--brand); color:#fff}
.mk-body{margin:4px 0 6px; color:var(--text)}
.mk-chips{display:flex; flex-wrap:wrap; gap:5px; margin-bottom:7px}
.mk-mine{font-size:12px; font-weight:600; color:var(--brand); margin:0 0 5px} .mk-mine:empty{display:none}
.mk-chips span.eg{opacity:.7; font-style:italic}
.mk-chips span{font-size:11.5px; padding:2px 8px; border-radius:999px; background:var(--brand-soft); color:var(--brand); border:1px solid var(--line)}
.mk-nav{display:flex; align-items:center; gap:8px}
.mk-dots{flex:1; display:flex; justify-content:center; gap:5px}
.mk-dots i{width:7px; height:7px; border-radius:50%; background:var(--line); cursor:pointer}
.mk-dots i.on{background:var(--brand); width:16px; border-radius:4px}
.mk-src{font-size:11px; color:var(--muted); margin-top:4px}
.bw-stage.full .mk-panel{max-width:640px; margin:0 auto}
.mk-trash{position:absolute; right:16px; width:64px; height:64px; border-radius:50%; display:grid; place-items:center; font-size:28px;
  background:color-mix(in srgb, var(--panel) 70%, transparent); border:2px dashed var(--line);
  -webkit-backdrop-filter:blur(10px); backdrop-filter:blur(10px); opacity:0; transform:scale(.6); transition:.18s; pointer-events:none}
.mk-trash.show{opacity:1; transform:scale(1)}
.mk-trash.hot{border-color:var(--err); transform:scale(1.15); background:color-mix(in srgb, var(--err) 18%, transparent)}
.mk-hint{position:absolute; left:50%; top:10px; transform:translateX(-50%); font-size:12px; padding:5px 12px; border-radius:999px;
  background:rgba(0,0,0,.62); color:#fff; white-space:nowrap; opacity:0; transition:opacity .4s; pointer-events:none}
.mk-hint.show{opacity:1}
.bw-stage > .mk-lines, .bw-stage > .mk-labels{pointer-events:none}
.mk-lines{position:absolute; inset:0; width:100%; height:100%; overflow:visible}
.mk-lines path{fill:none; stroke:var(--brand); stroke-width:1.4; opacity:.85}
.mk-lines path.occ{stroke-dasharray:3 3; opacity:.4}
.mk-lines circle{fill:var(--brand)}
.mk-labels{position:absolute; inset:0; overflow:hidden}
.mk-lab{position:absolute; left:0; top:0; max-width:260px; padding:2px 8px; border-radius:8px; font-size:12px; line-height:18px; white-space:nowrap;
  overflow:hidden; text-overflow:ellipsis; color:var(--text); background:color-mix(in srgb, var(--panel) 88%, transparent); border:1px solid var(--brand);
  box-shadow:0 2px 8px rgba(0,0,0,.12); will-change:transform}
.mk-lab.all{font-size:11px; line-height:16px; border-color:var(--line); color:var(--muted)}
.mk-lab.occ{opacity:.55}
.mk-lab.badge{width:18px; height:18px; padding:0; border-radius:50%; text-align:center; font-size:11px; line-height:16px; font-weight:600; color:#fff; background:var(--brand); border-color:#fff}
.bw-stage > .mk-labels .mk-lab.badge:not(.all){pointer-events:auto; cursor:pointer; overflow:visible}
.mk-lab.badge:not(.all)::after{content:""; position:absolute; inset:-10px}   /* พื้นที่แตะ ~38 px บนมือถือ ตัวเลขยังเล็ก 18 px (T24) */
.mk-calls li.hl{background:var(--brand-soft); border-radius:6px}
.mk-lab.badge.all{background:var(--muted); font-size:0; width:10px; height:10px}
.mk-lab.hide{display:none}
.mk-calls{margin:0 0 6px; padding-left:1.4em; font-size:12px} .mk-calls:empty{display:none}
.mk-calls li::marker{color:var(--brand); font-weight:600}
@media (max-width:760px){
  .mk-panel{background:color-mix(in srgb, var(--bg0, var(--panel)) 96%, transparent); left:8px; right:8px; padding:8px 10px 7px}
  .mk-body{font-size:12.5px; margin:2px 0 5px} .mk-chips{margin-bottom:5px} .mk-src{display:none} .mk-mode{display:none} }
`;

// ข้อความของแผง (th = ไทย · ภาษาอื่นใช้อังกฤษ)
const UI = {
  th: { xray: "มองทะลุ", xrayT: "มองทะลุตัวเครื่อง", restore: "ประกอบใหม่", hide: "✕ ปิด 3D", hideT: "ปิด 3D (Esc)", full: "⛶ ทับแชท", side: "⇥ ย้ายไปขวา",
        fullT: "ขยายโมเดลเต็มหน้าต่าง ทับแชท", sideT: "ย้ายโมเดลไปโซนด้านขวา ไม่บังแชท (ขยายหน้าต่างให้)", noGL: "เครื่องนี้เปิด 3D (WebGL) ไม่ได้",
        hintT: "ลากหมุน · 2 นิ้วซูม · ลากชิ้นส่วนแยกได้ · ปัดแรง = ทิ้ง", hintM: "ลากหมุน · ล้อซูม · ลากชิ้นส่วนแยกได้ · ปัดแรง/ลากลงถัง = ทิ้ง",
        how: "ลากพื้นว่าง = หมุน · ลากชิ้นส่วน = แยก · ปัดแรง/ลากลงถัง = ทิ้ง", data: "ข้อมูล: data/machines.json · แหล่ง",
        lines: { step: "↗ ขั้นนี้", all: "↗ ทุกชิ้น", off: "↗ ปิด" }, mine: "สูตรของคุณ", eg: "ตัวอย่าง", dose: "กาแฟ", water: "น้ำ", yld: "ได้", linesT: "เส้นชี้: ขั้นนี้ → ทุกชิ้น → ปิด (L)" },
  en: { xray: "X-ray", xrayT: "See through the body", restore: "Reassemble", hide: "✕ Close 3D", hideT: "Close 3D (Esc)", full: "⛶ Over chat", side: "⇥ Move right",
        fullT: "Expand over the chat", sideT: "Move to the right side so the chat stays visible", noGL: "3D (WebGL) is not available on this device",
        hintT: "Drag to rotate · pinch to zoom · drag parts apart · fling = discard", hintM: "Drag to rotate · wheel to zoom · drag parts apart · fling/drop in bin = discard",
        how: "drag empty space = rotate · drag a part = separate · fling/drop in bin = discard", data: "Data: data/machines.json · sources",
        lines: { step: "↗ This step", all: "↗ All parts", off: "↗ Off" }, mine: "Your recipe", eg: "e.g.", dose: "coffee", water: "water", yld: "out", linesT: "Callouts: this step → all parts → off (L)" },
};
const esc = (s) => String(s).replace(/[&<>"]/g, (x) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[x]));

// วัสดุร่วม (ฉากเลือกใช้ · ห้ามสร้างวัสดุเองเพื่อคุม draw call/หน่วยความจำ)
function makeMats() {
  const std = (hex, metal, rough, extra = {}) => new THREE.MeshStandardMaterial({ color: hex, metalness: metal, roughness: rough, flatShading: true, side: THREE.DoubleSide, ...extra });
  return {
    alu: std(0xcdced2, 0.85, 0.32),
    aluGhost: std(0xcdced2, 0.4, 0.3, { transparent: true, opacity: 0.22, depthWrite: false }),
    metal: std(0xd9dadc, 0.9, 0.25),
    metalGhost: std(0xd9dadc, 0.4, 0.3, { transparent: true, opacity: 0.2, depthWrite: false }),
    darkMetal: std(0x3a3b3e, 0.7, 0.45),
    bakelite: std(0x131314, 0, 0.55),
    plastic: std(0x2b2b2e, 0, 0.5),
    rubber: std(0x1f1d1b, 0, 0.9),
    brass: std(0xc79e4d, 0.9, 0.35),
    glass: std(0xdfeaf2, 0.1, 0.05, { transparent: true, opacity: 0.25, depthWrite: false }),
    water: std(0x5a9ef2, 0, 0.1, { transparent: true, opacity: 0.75 }),
    grounds: std(0x4a2d1a, 0, 0.95),
    coffee: std(0x532c12, 0, 0.15),
    crema: std(0xc08a4e, 0, 0.6),
    paper: std(0xf2efe8, 0, 0.9),
    wood: std(0x8a5a33, 0, 0.7),
    ceramic: std(0xf4f1ec, 0, 0.35),
    iron: std(0x2a2a2c, 0.6, 0.6),
    gaugeFace: new THREE.MeshBasicMaterial({ color: 0xf8f6f0 }),
    needle: new THREE.MeshBasicMaterial({ color: 0xc0392b }),
    flame: new THREE.MeshBasicMaterial({ color: 0x408cff, transparent: true, opacity: 0.85, depthWrite: false }),
  };
}

// แสงสะท้อนบนโลหะ: ห้องจำลองเล็ก ๆ → PMREM · ไม่ต้องโหลดไฟล์ HDR
function makeEnv(renderer) {
  const s = new THREE.Scene();
  const g = new THREE.SphereGeometry(5, 24, 12), col = [];
  const top = new THREE.Color(0xf4f1ec), bot = new THREE.Color(0x6b5a4c), c = new THREE.Color();
  const pos = g.attributes.position;
  for (let i = 0; i < pos.count; i++) { c.copy(bot).lerp(top, THREE.MathUtils.clamp(pos.getY(i) / 5 * 0.5 + 0.5, 0, 1)); col.push(c.r, c.g, c.b); }
  g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3));
  s.add(new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide })));
  const lamp = (x, y, z, w, h, k) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(k, k, k), side: THREE.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m); };
  lamp(2.5, 3, 2, 2.5, 1.5, 3); lamp(-3, 1.5, -1, 1.5, 2.5, 1.6);
  const pm = new THREE.PMREMGenerator(renderer);
  const tex = pm.fromScene(s, 0.04).texture;
  pm.dispose(); g.dispose();
  s.traverse((o) => { if (o.geometry) o.geometry.dispose(); if (o.material) o.material.dispose(); });
  return tex;
}

function shadowBlob(size, y) {
  const c = document.createElement("canvas"); c.width = c.height = 128;
  const x = c.getContext("2d"), gr = x.createRadialGradient(64, 64, 4, 64, 64, 64);
  gr.addColorStop(0, "rgba(0,0,0,.38)"); gr.addColorStop(1, "rgba(0,0,0,0)");
  x.fillStyle = gr; x.fillRect(0, 0, 128, 128);
  const t = new THREE.CanvasTexture(c);
  const m = new THREE.Mesh(new THREE.PlaneGeometry(size, size), new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false }));
  m.rotation.x = -Math.PI / 2; m.position.y = y; m.renderOrder = -1;
  return m;
}

export const ease = { io: (k) => k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2, in: (k) => k * k, out: (k) => 1 - (1 - k) * (1 - k) };

// ตัวช่วยรูปทรงสำหรับฉาก (หน่วยเมตร)
export function shapes(THREEref = THREE) {
  const V = (pts) => pts.map(([x, y]) => new THREEref.Vector2(x, y));
  const lathe = (pts, seg = 8) => new THREEref.LatheGeometry(V(pts), seg, Math.PI / 8);
  const mesh = (g, m, p, name) => { const e = new THREEref.Mesh(g, m); if (p) e.position.set(...p); if (name) e.name = name; return e; };
  const box = (w, h, d, m, p, rz = 0) => { const e = mesh(new THREEref.BoxGeometry(w, h, d), m, p); e.rotation.z = rz; return e; };
  const cyl = (rt, rb, h, m, p, seg = 24) => mesh(new THREEref.CylinderGeometry(rt, rb, h, seg), m, p);
  const group = (name) => { const g = new THREEref.Group(); if (name) { g.name = "part." + name; g.userData.part = name; } return g; };
  return { V, lathe, mesh, box, cyl, group };
}

/**
 * mount(host, scene, opts) → View
 * opts = {touch, step, preserve, lang, steps, sources, onHide, mode, onMode, parts, calc, data}
 *   parts = MACHINES.machines[i].parts · calc = ผล BrewCalc.recommend() ของเครื่องนี้ หรือ null · data = MACHINES (v11.1 เส้นชี้)
 *   steps   = MACHINES.machines[i].steps (เลือก th/en ตาม lang · ภาษาอื่นใช้ en)
 *   sources = MACHINES.machines[i].sources (แสดงชื่อแหล่งใต้แผง)
 */
export function mount(host, scene, opts = {}) {
  const lang = opts.lang === "th" ? "th" : "en";
  const L = UI[lang];
  const STEPS = (opts.steps || []).map((s) => ({
    title: lang === "th" ? s.title_th : s.title_en,
    body: lang === "th" ? s.body_th : s.body_en,
    chips: (lang === "th" ? s.chips_th : s.chips_en) || [],
    callouts: Array.isArray(s.callouts) ? s.callouts : [],
  }));
  if (!STEPS.length) STEPS.push({ title: scene.id, body: "", chips: [] });
  const srcText = (opts.sources || []).filter((s) => s.url).map((s) => s.title.replace(/^Wikipedia — /, "Wikipedia — ")).join(", ");

  if (!document.getElementById("bw-css")) { const st = document.createElement("style"); st.id = "bw-css"; st.textContent = CSS; document.head.appendChild(st); }
  host.classList.add("bw-stage");
  host.innerHTML = `
    <canvas class="mk-canvas" tabindex="-1"></canvas>
    <svg class="mk-lines" aria-hidden="true"></svg>
    <div class="mk-labels" aria-hidden="true"></div>
    <div class="mk-hint"></div>
    <div class="mk-trash">🗑</div>
    <div class="mk-panel">
      <div class="mk-head"><div class="mk-title"></div>
        <button data-k="lines" title="${esc(L.linesT)}" hidden></button>
        <button class="mk-x" data-k="xray" title="${esc(L.xrayT)}" ${scene.xray ? "" : "hidden"}>${esc(L.xray)}</button>
        <button data-k="restore" hidden>${esc(L.restore)}</button>
        <button class="mk-mode" data-k="mode" hidden></button>
        <button data-k="hide" title="${esc(L.hideT)}">${esc(L.hide)}</button></div>
      <div class="mk-mine"></div><div class="mk-body"></div><div class="mk-chips"></div><ol class="mk-calls"></ol>
      <div class="mk-nav"><button data-k="prev">◀</button><div class="mk-dots"></div><button data-k="next">▶</button></div>
      <div class="mk-src">${esc(L.data)} ${esc(srcText || "—")} · ${esc(L.how)}</div>
    </div>`;
  const q = (s) => host.querySelector(s);
  const canvas = q(".mk-canvas"), panel = q(".mk-panel"), trash = q(".mk-trash"), hint = q(".mk-hint");

  let renderer;
  try { renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, preserveDrawingBuffer: !!opts.preserve }); }
  catch (e) { panel.querySelector(".mk-body").textContent = L.noGL; return { ok: false, destroy() { host.innerHTML = ""; host.classList.remove("bw-stage"); } }; }
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
  renderer.setClearColor(0x000000, 0);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;

  const world = new THREE.Scene();
  world.environment = makeEnv(renderer);
  const camera = new THREE.PerspectiveCamera(32, 1, 0.01, 10);
  world.add(new THREE.HemisphereLight(0xfff6ec, 0x5a4636, 0.6));
  const sun = new THREE.DirectionalLight(0xffffff, 2.2); sun.position.set(0.35, 0.8, 0.45); world.add(sun);
  const fill = new THREE.DirectionalLight(0xffe8d0, 0.7); fill.position.set(-0.5, 0.35, 0.6); world.add(fill);

  const M = makeMats();
  // จอบนเครื่อง (ตาชั่ง/นาฬิกา): ฉากขอผ่าน kit.screenTex ตอน build · วาดหลังฟอนต์โหลด · dispose ตอน destroy
  const SCREENS = [];
  function screenTex(w, h) {
    const c = document.createElement("canvas"); c.width = w; c.height = h;
    const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
    const mat = new THREE.MeshBasicMaterial({ map: tex }), g = c.getContext("2d");
    SCREENS.push({ tex, mat });
    let seq = 0;
    return { canvas: c, tex, mat, draw(fn) {
      const my = ++seq, run = () => { if (my !== seq || destroyed) return; fn(g, w, h); tex.needsUpdate = true; need(); };
      (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(run);
    } };
  }
  const built = scene.build(THREE, M, { screenTex });
  const P = built.parts || {};
  const root = new THREE.Group(); world.add(root);
  root.add(shadowBlob(scene.shadow || 0.36, scene.floor ?? -0.0305), built.root);
  const PARTS = (built.removable || []).map((k) => P[k]).filter(Boolean);
  PARTS.forEach((p, i) => { if (!p.userData.part) p.userData.part = built.removable[i]; });

  // ---------- v11.1 เส้นชี้: จุดยึด = scene.anchors[ชื่อ] (พิกัดท้องถิ่นของชิ้น) หรือกลาง bbox ท้องถิ่น — คิดครั้งเดียวตอนนี้
  const PARTNAMES = opts.parts && typeof opts.parts === "object" ? opts.parts : {};
  const anchorLocal = new Map();
  root.updateMatrixWorld(true);
  // กันพลาด: anchors ต้องอยู่ระดับฉาก (ไม่ใช่ในค่าที่ build คืน) และชื่อต้องเป็นชิ้นที่มีจริง
  const badAnchors = [...(built.anchors ? ["build().anchors"] : []), ...Object.keys(scene.anchors || {}).filter((n) => !(P[n] && P[n].isObject3D))];
  if (badAnchors.length) console.warn("brew3d anchors ใช้ไม่ได้:", scene.id, badAnchors);
  for (const name of Object.keys(PARTNAMES)) {
    const p = P[name]; if (!p || !p.isObject3D) continue;
    const a = scene.anchors && scene.anchors[name];
    if (Array.isArray(a)) { anchorLocal.set(name, new THREE.Vector3(...a)); continue; }
    const b = new THREE.Box3().setFromObject(p);
    if (!b.isEmpty()) anchorLocal.set(name, p.worldToLocal(b.getCenter(new THREE.Vector3())));
  }

  // ---------- กล้อง (หมุนรอบเป้า) · เลื่อนภาพขึ้นให้พ้นแผงข้อความด้วย setViewOffset
  const H = scene.home || {};
  const HOME = { yaw: H.yaw ?? 0.55, pitch: H.pitch ?? 0.30, dist: H.dist ?? 0.62, target: new THREE.Vector3(...(H.target || [0, 0.07, 0])) };
  let yaw = HOME.yaw, pitch = HOME.pitch, dist = HOME.dist, fitK = 1, spreadK = 1, aspectFree = 1;
  const target = HOME.target.clone();
  function updateCamera() {
    pitch = Math.min(Math.max(pitch, -0.15), 1.45);
    dist = Math.min(Math.max(dist, 0.22), 2.4);
    const d = dist * fitK * spreadK;
    camera.position.set(target.x + Math.cos(pitch) * Math.sin(yaw) * d, target.y + Math.sin(pitch) * d, target.z + Math.cos(pitch) * Math.cos(yaw) * d);
    camera.lookAt(target);
    need();
  }
  let stageW = 1, stageH = 1, panelOff = 0, phCache = 0;
  function resize() {
    const w = host.clientWidth, h = host.clientHeight;
    if (!w || !h) return;
    stageW = w; stageH = h; panelOff = panel.offsetHeight;      // เส้นชี้อ่านค่าที่เก็บไว้ ไม่อ่าน DOM ทุกเฟรม
    renderer.setSize(w, h, false);
    const ph = Math.min(panel.offsetHeight + 16, h * 0.62), free = Math.max(h - ph, 80);
    trash.style.bottom = (ph + 8) + "px"; phCache = ph;
    if (mq.matches !== compact) relayout();
    const full = h + ph, half = 16 * Math.PI / 180;
    camera.fov = 2 * Math.atan(Math.tan(half) * full / free) * 180 / Math.PI;
    camera.aspect = w / full;
    camera.setViewOffset(w, full, 0, ph, w, h);
    camera.updateProjectionMatrix();
    aspectFree = w / free;
    fitK = Math.max(1, 0.95 / aspectFree);         // จอแคบ (มือถือ) → ถอยกล้อง
    updateCamera();
  }

  // ---------- render on demand + tween
  let raf = 0, last = 0, destroyed = false, frames = 0, dragging = false, step = 0;
  const tweens = [];
  const continuous = () => !!(scene.continuous && scene.continuous(step));
  function need() { if (!raf && !destroyed && !document.hidden) raf = requestAnimationFrame(frame); }
  function frame(t) {
    raf = 0;
    const busy = tweens.length || dragging;
    if (!busy && continuous() && t - last < 32) { need(); return; }   // ของไหลอย่างเดียว → ≤ 30 fps
    last = t;
    for (let i = tweens.length - 1; i >= 0; i--) {
      const w = tweens[i], k0 = (t - w.t0) / w.dur;
      if (k0 < 0) continue;
      const k = Math.min(k0, 1);
      w.fn(w.ease(k));
      if (k >= 1) { tweens.splice(i, 1); w.done && w.done(); }
    }
    if (continuous() && scene.tick) scene.tick(t, ctx);
    renderer.render(world, camera); frames++;
    updateLines();
    if (tweens.length || dragging || continuous()) need();
  }
  function tween(key, dur, fn, { done, delay = 0, e = ease.io } = {}) {
    tweens.push({ key, t0: performance.now() + delay * 1000, dur: Math.max(dur, 0.001) * 1000, fn, done, ease: e }); need();
  }
  const stop = (key) => { for (let i = tweens.length - 1; i >= 0; i--) if (tweens[i].key === key) tweens.splice(i, 1); };
  function moveTo(obj, { pos, quat, scale }, dur, o = {}) {
    stop(obj);
    const p0 = obj.position.clone(), q0 = obj.quaternion.clone(), s0 = obj.scale.clone();
    tween(obj, dur, (k) => {
      if (pos) obj.position.lerpVectors(p0, pos, k);
      if (quat) obj.quaternion.slerpQuaternions(q0, quat, k);
      if (scale) obj.scale.lerpVectors(s0, scale, k);
    }, o);
  }
  // ระดับของเหลว: scale y 0..1 · 0 = ซ่อน
  function setLevel(m, s, dur) {
    const tgt = Math.max(s, 0.001);
    if (s > 0) m.visible = true;
    moveTo(m, { scale: new THREE.Vector3(1, tgt, 1) }, dur, { done: () => { if (s === 0) m.visible = false; } });
  }
  let xray = false;
  function setXray(on) {
    if (!scene.xray) return;
    xray = on; scene.xray(on, ctx);
    q('[data-k="xray"]').classList.toggle("on", on); occDirty = true; need();
  }
  const ctx = { THREE, M, P, moveTo, tween, setLevel, need, setXray, ease, stop, get step() { return step; },
                value: (ref, unit = "") => valueOf({ ref, unit }) };

  // ---------- v11.1 เส้นชี้ (plan §4.11.2) · ปุ่มวน ขั้นนี้ → ทุกชิ้น → ปิด · ตัวเลขผ่าน BrewCalc.calloutValue ที่เดียว
  const BC = globalThis.BrewCalc || null;
  const valueOf = (v) => (BC && opts.data ? BC.calloutValue(opts.data, scene.id, v, opts.calc || null) : null);
  const LMODES = ["step", "all", "off"];
  let linesMode = "step";
  try { const v = localStorage.getItem("mk_lines"); if (LMODES.includes(v)) linesMode = v; } catch (e) {}
  const linesBtn = q('[data-k="lines"]'), svg = q(".mk-lines"), labBox = q(".mk-labels"), calls = q(".mk-calls");
  // แตะเลขวงกลม (มือถือ) → ไฮไลต์ข้อความข้อนั้นในแผง
  labBox.addEventListener("click", (e) => {
    const b = e.target.closest(".mk-lab.badge"); if (!b) return;
    const li = calls.children[LAB.findIndex((l) => l.el === b)]; if (!li) return;
    li.classList.add("hl"); li.scrollIntoView({ block: "nearest" }); setTimeout(() => li.classList.remove("hl"), 1500);
  });
  const mq = matchMedia("(max-width:760px)");
  let LAB = [], compact = mq.matches, occDirty = true, lastRes = null, lastSvg = "";
  const _v = new THREE.Vector3(), _box = new THREE.Box3(), occRay = new THREE.Raycaster();
  function hiddenPart(p) { for (let o = p; o; o = o.parent) if (!o.visible || removed.includes(o)) return true; return false; }
  function cycleLines(m) {
    linesMode = LMODES.includes(m) ? m : LMODES[(LMODES.indexOf(linesMode) + 1) % LMODES.length];
    try { localStorage.setItem("mk_lines", linesMode); } catch (e) {}
    relayout();
  }
  // สร้างป้ายใหม่ (เปลี่ยนขั้น/ภาษา/โหมด/ขนาดจอ) — อ่าน DOM วัดขนาดที่นี่ที่เดียว แล้วขอ 1 เฟรม
  function relayout() {
    compact = mq.matches;
    linesBtn.hidden = !anchorLocal.size;
    linesBtn.textContent = L.lines[linesMode];
    linesBtn.classList.toggle("on", linesMode !== "off");
    const list = [];
    if (linesMode === "step") {
      for (const c of STEPS[step].callouts) {
        if (!anchorLocal.has(c.part)) continue;
        let text = lang === "th" ? c.th : c.en;
        if (c.value) { const v = valueOf(c.value); if (v === null) continue; text = BC.fillCallout(text, v); }
        list.push({ part: c.part, text, all: false });
      }
    } else if (linesMode === "all") {
      for (const [n, lab] of Object.entries(PARTNAMES)) if (anchorLocal.has(n)) list.push({ part: n, text: lab[lang] || lab.en, all: true });
    }
    labBox.textContent = ""; svg.textContent = ""; lastSvg = "";
    LAB = list.map((it, i) => {
      const el = document.createElement("div");
      el.className = "mk-lab" + (it.all ? " all" : ""); el.textContent = it.text; el.title = it.text;
      el.style.visibility = "hidden";   // วัดขนาดได้ แต่ไม่โชว์จนกว่า updateLines วางตำแหน่ง (ไม่กองที่มุม)
      labBox.appendChild(el);
      return { ...it, i, el, w: 0, h: 0, occ: it.all ? null : false, last: null };   // all: null = ยังไม่รู้ว่าถูกบัง → ยังไม่โชว์
    });
    for (const l of LAB) { l.w = Math.ceil(l.el.offsetWidth) + 1; l.h = Math.ceil(l.el.offsetHeight); }
    const want = compact && linesMode === "step" ? LAB.map((l) => `<li>${esc(l.text)}</li>`).join("") : "";
    if (calls.innerHTML !== want) { calls.innerHTML = want; requestAnimationFrame(resize); }   // แผงสูงขึ้น → กล้องเลื่อนตาม
    occDirty = true; need();
  }
  // บัง: คิดเฉพาะตอนนิ่ง (ไม่มี tween/ลาก/นิ้ว) · ชนชิ้นตัวเองหรือชนห่างจากจุดยึด < 2 ซม. = มองเห็น · แก้ใส ๆ ไม่นับ · มองทะลุ = ไม่บัง
  function computeOcc() {
    const meshes = [];
    root.traverseVisible((o) => { if (o.isMesh && !(o.material && o.material.transparent && o.material.opacity < 0.5)) meshes.push(o); });
    for (const l of LAB) {
      const was = l.occ; l.occ = false;
      const p = P[l.part];
      if (!xray && !hiddenPart(p)) {
        const wp = anchorLocal.get(l.part).clone().applyMatrix4(p.matrixWorld), dir = wp.sub(camera.position), d = dir.length();
        occRay.set(camera.position, dir.normalize()); occRay.far = d;
        const hit = occRay.intersectObjects(meshes, false)[0];
        if (hit && hit.distance < d - 0.02) { let own = false; for (let o = hit.object; o; o = o.parent) if (o === p) { own = true; break; } l.occ = !own; }
      }
      if (was !== l.occ) l.last = null;
    }
  }
  // ทุกเฟรมที่วาด: project จุดยึด → วางป้าย (labels.js) → เขียนเฉพาะที่ขยับ ≥ 0.5 px
  function updateLines() {
    if (!LAB.length) { if (lastSvg) { svg.textContent = ""; lastSvg = ""; } lastRes = null; return; }
    const settled = !tweens.length && !dragging && pts.size === 0;
    if (!settled) occDirty = true; else if (occDirty) { computeOcc(); occDirty = false; }
    const items = LAB.map((l) => {
      const p = P[l.part];
      // โหมดทุกชิ้น: ไม่โชว์ชิ้นที่อยู่หลังตัวเครื่อง (ลดป้ายแน่น/เส้นไขว้ · มองทะลุแล้วเห็นครบ) (T24 RV-9-37)
      if (hiddenPart(p) || (l.all && l.occ !== false)) return { id: l.i, ax: NaN, ay: NaN, w: l.w, h: l.h };
      _v.copy(anchorLocal.get(l.part)).applyMatrix4(p.matrixWorld).project(camera);
      if (_v.z > 1) return { id: l.i, ax: NaN, ay: NaN, w: l.w, h: l.h };
      return { id: l.i, ax: (_v.x + 1) / 2 * stageW, ay: (1 - _v.y) / 2 * stageH, w: l.w, h: l.h };
    });
    const box = { x0: 6, y0: 6, x1: stageW - 6, y1: stageH - panelOff - 14 };
    const obs = trash.classList.contains("show") ? [{ x0: stageW - 84, y0: stageH - phCache - 76, x1: stageW - 12, y1: stageH - phCache - 4 }] : [];
    // ฉากบอกชิ้นที่ห้ามป้ายทับ (เช่นหน้าปัดเกจตอนชง) → กรอบบนจอของชิ้นเป็นสิ่งกีดขวาง (T24 RV-9-12)
    for (const n of (scene.keepClear ? scene.keepClear(step) : [])) {
      const p = P[n]; if (!p || hiddenPart(p)) continue;
      _box.setFromObject(p); let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
      for (let i = 0; i < 8; i++) {
        _v.set(i & 1 ? _box.max.x : _box.min.x, i & 2 ? _box.max.y : _box.min.y, i & 4 ? _box.max.z : _box.min.z).project(camera);
        const x = (_v.x + 1) / 2 * stageW, y = (1 - _v.y) / 2 * stageH;
        x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y);
      }
      if (x1 > 0 && y1 > 0 && x0 < stageW && y0 < stageH) obs.push({ x0, y0, x1, y1 });
    }
    const res = layout(items, box, obs, { compact: compact && linesMode === "step" });
    lastRes = res;
    let d = "";
    for (const r of res) {
      const l = LAB[r.id], it = items[r.id];
      const key = `${r.mode}|${Math.round(r.x * 2)}|${Math.round(r.y * 2)}|${l.occ ? 1 : 0}`;
      if (l.last !== key) {
        l.last = key;
        l.el.classList.toggle("hide", r.mode === "hidden");
        l.el.classList.toggle("badge", r.mode === "badge");
        l.el.classList.toggle("occ", l.occ);
        l.el.textContent = r.mode === "badge" ? String(l.i + 1) : l.text;
        if (r.mode !== "hidden") { l.el.style.transform = `translate(${r.x.toFixed(1)}px,${r.y.toFixed(1)}px)`; l.el.style.visibility = ""; }
      }
      const ld = leader(r, it.ax, it.ay);
      if (ld) d += `<path d="${ld}"${l.occ ? ' class="occ"' : ""}/><circle cx="${it.ax.toFixed(1)}" cy="${it.ay.toFixed(1)}" r="2.2"/>`;
    }
    if (d !== lastSvg) { svg.innerHTML = d; lastSvg = d; }
  }

  // ---------- ขั้นตอน
  const removed = [];
  function apply(s, instant) {
    const from = step; step = Math.max(0, Math.min(STEPS.length - 1, s | 0));
    for (const e of removed) e.visible = true;
    removed.length = 0; q('[data-k="restore"]').hidden = true;
    scene.apply(step, ctx, !!instant, from);
    const v = scene.view ? scene.view(step, { aspectFree, fitK }) : null;
    const sk0 = spreadK, sk1 = v && v.spread ? v.spread : 1;
    const tx0 = target.x, tx1 = v && v.tx !== undefined ? v.tx : HOME.target.x;
    const ty0 = target.y, ty1 = v && v.ty !== undefined ? v.ty : HOME.target.y;
    tween("cam", instant ? 0 : 0.8, (k) => { spreadK = sk0 + (sk1 - sk0) * k; target.x = tx0 + (tx1 - tx0) * k; target.y = ty0 + (ty1 - ty0) * k; updateCamera(); });
    paint();
  }
  function paint() {
    const S = STEPS[step];
    q(".mk-title").textContent = S.title;
    q(".mk-body").textContent = S.body;
    // เปิดจากหน้าคำนวณ: ข้อความขั้นตอนเป็นตัวอย่างคงที่ (เช่น 18 g → 36 g) → แสดงสูตรของผู้ใช้บนสุด + ป้ายตัวเลขในชิปว่า "ตัวอย่าง" (T24)
    const C = opts.calc && !opts.calc.error ? opts.calc : null;
    q(".mk-mine").textContent = C ? `${L.mine}: ${L.dose} ${C.dose_g} g · ${C.yield ? L.yld + " " + C.water_ml + " g" : L.water + " " + C.water_ml + " ml"} · 1:${C.ratio}` : "";
    q(".mk-chips").innerHTML = S.chips.map((c) => (C && /\d/.test(c) ? `<span class="eg">${esc(L.eg)} ${esc(c)}</span>` : `<span>${esc(c)}</span>`)).join("");
    q(".mk-dots").innerHTML = STEPS.map((_, i) => `<i data-i="${i}" class="${i === step ? "on" : ""}" title="${esc(STEPS[i].title)}"></i>`).join("");
    q('[data-k="prev"]').disabled = step === 0;
    q('[data-k="next"]').disabled = step === STEPS.length - 1;
    relayout();
    requestAnimationFrame(resize);   // ความสูงแผงเปลี่ยนตามข้อความ
  }

  // ---------- ทิ้ง / ประกอบใหม่
  function remove(part, dest, scale, dur) {
    const q1 = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0.3, 1, 0.2).normalize(), Math.PI * 0.8).multiply(part.quaternion);
    removed.push(part);
    moveTo(part, { pos: dest, quat: q1, scale: new THREE.Vector3(scale, scale, scale) }, dur, { e: ease.in, done: () => { if (removed.includes(part)) part.visible = false; } });
    q('[data-k="restore"]').hidden = false;
  }
  function restoreAll() {
    for (const e of removed) { e.visible = true; e.scale.setScalar(0.01); }
    removed.length = 0; q('[data-k="restore"]').hidden = true;
    scene.apply(step, ctx, false, step);
  }

  // ---------- การสัมผัส: 1 นิ้ว/เมาส์ = หมุน หรือ ลากชิ้น · 2 นิ้ว = ซูม + เลื่อน · ล้อ = ซูม · คลิกขวา/Option = เลื่อน
  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
  const pts = new Map();
  let mode = null, part = null, plane = new THREE.Plane(), off = new THREE.Vector3(), samples = [], pinch = null;
  const rel = (e) => { const r = canvas.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top, w: r.width, h: r.height }; };
  function cast(e) {
    const p = rel(e); ndc.set(p.x / p.w * 2 - 1, -(p.y / p.h) * 2 + 1);
    ray.setFromCamera(ndc, camera);
    return ray;
  }
  function pickPart(e) {
    const hit = cast(e).intersectObjects(PARTS.filter((p) => p.visible && !removed.includes(p)), true)[0];
    if (!hit) return null;
    let o = hit.object; while (o && !o.userData.part) o = o.parent;
    return o ? { part: o, point: hit.point } : null;
  }
  const inTrash = (e) => { const r = trash.getBoundingClientRect(); return e.clientX >= r.left - 10 && e.clientX <= r.right + 10 && e.clientY >= r.top - 10 && e.clientY <= r.bottom + 10; };
  function onDown(e) {
    try { canvas.setPointerCapture(e.pointerId); } catch (_) {}
    pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
    hideHint();
    if (pts.size === 2) {
      if (mode === "part") endPart(null);
      const [a, b] = [...pts.values()];
      pinch = { d: Math.hypot(a.x - b.x, a.y - b.y), mx: (a.x + b.x) / 2, my: (a.y + b.y) / 2 };
      mode = "pinch"; return;
    }
    if (pts.size > 2) return;
    samples = [[e.clientX, e.clientY, e.timeStamp]];
    const h = e.button === 0 && !e.altKey ? pickPart(e) : null;
    if (h) {
      mode = "part"; part = h.part; stop(part);
      plane.setFromNormalAndCoplanarPoint(camera.getWorldDirection(new THREE.Vector3()).negate(), h.point);
      off.copy(part.position).sub(part.parent.worldToLocal(h.point.clone()));
      trash.classList.add("show"); dragging = true;
    } else mode = e.button === 2 || e.altKey ? "pan" : "orbit";
    canvas.classList.add("grabbing"); need();
  }
  function panBy(dx, dy) {
    const k = dist * fitK * 0.0016;
    const right = new THREE.Vector3().setFromMatrixColumn(camera.matrixWorld, 0), up = new THREE.Vector3().setFromMatrixColumn(camera.matrixWorld, 1);
    target.addScaledVector(right, -dx * k).addScaledVector(up, dy * k); updateCamera();
  }
  function onMove(e) {
    const prev = pts.get(e.pointerId); if (!prev) return;
    const dx = e.clientX - prev.x, dy = e.clientY - prev.y;
    pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (mode === "pinch" && pts.size === 2) {
      const [a, b] = [...pts.values()], d = Math.hypot(a.x - b.x, a.y - b.y), mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
      if (pinch.d > 0) dist *= pinch.d / Math.max(d, 1);
      panBy(mx - pinch.mx, my - pinch.my);
      pinch = { d, mx, my }; return;
    }
    samples.push([e.clientX, e.clientY, e.timeStamp]); if (samples.length > 8) samples.shift();
    if (mode === "orbit") { yaw -= dx * 0.009; pitch += dy * 0.009; updateCamera(); }
    else if (mode === "pan") panBy(dx, dy);
    else if (mode === "part") {
      const w = cast(e).ray.intersectPlane(plane, new THREE.Vector3());
      if (w) part.position.copy(part.parent.worldToLocal(w).add(off));
      trash.classList.toggle("hot", inTrash(e)); need();
    }
  }
  function localAt(p, world) { return p.parent.worldToLocal(world.clone()); }
  function endPart(e) {
    const p = part; part = null; dragging = false;
    trash.classList.remove("show", "hot");
    if (!e || !p) return;
    if (inTrash(e)) {
      const r = trash.getBoundingClientRect(), c = rel({ clientX: r.left + r.width / 2, clientY: r.top + r.height / 2 });
      ndc.set(c.x / c.w * 2 - 1, -(c.y / c.h) * 2 + 1); ray.setFromCamera(ndc, camera);
      const w = ray.ray.intersectPlane(plane, new THREE.Vector3());
      remove(p, w ? localAt(p, w) : p.position.clone(), 0.05, 0.35); return;
    }
    const recent = samples.filter((s) => e.timeStamp - s[2] < 100);
    if (recent.length < 2) return;
    const f = recent[0], dt = Math.max(e.timeStamp - f[2], 1) / 1000;
    const vx = (e.clientX - f[0]) / dt, vy = (e.clientY - f[1]) / dt;
    if (Math.hypot(vx, vy) > FLING) {
      const now = p.position.clone();
      const w = cast({ clientX: e.clientX + vx * 0.25, clientY: e.clientY + vy * 0.25 }).ray.intersectPlane(plane, new THREE.Vector3());
      const ahead = w ? localAt(p, w) : now.clone();
      remove(p, now.clone().add(ahead.sub(now).multiplyScalar(2.5)), 0.3, 0.45);
    }
  }
  function onUp(e) {
    if (!pts.has(e.pointerId)) return;
    pts.delete(e.pointerId);
    if (mode === "part") endPart(e.type === "pointercancel" ? null : e);
    if (pts.size === 0) { mode = null; canvas.classList.remove("grabbing"); }
    else if (mode === "pinch" && pts.size === 1) mode = null;
    need();
  }
  const FLING = opts.touch ? 1400 : 1600;
  const onWheel = (e) => { e.preventDefault(); dist *= Math.exp(e.deltaY * (e.ctrlKey ? 0.01 : 0.0015)); updateCamera(); hideHint(); };
  const onDbl = (e) => { if (!pickPart(e)) resetView(); };
  function resetView() { yaw = HOME.yaw; pitch = HOME.pitch; dist = HOME.dist; target.copy(HOME.target); updateCamera(); }
  const onCtx = (e) => e.preventDefault();
  canvas.addEventListener("pointerdown", onDown);
  canvas.addEventListener("pointermove", onMove);
  canvas.addEventListener("pointerup", onUp);
  canvas.addEventListener("pointercancel", onUp);
  canvas.addEventListener("wheel", onWheel, { passive: false });
  canvas.addEventListener("dblclick", onDbl);
  canvas.addEventListener("contextmenu", onCtx);

  panel.addEventListener("click", (e) => {
    const b = e.target.closest("button"), dot = e.target.closest(".mk-dots i");
    if (dot) return apply(+dot.dataset.i);
    if (!b) return;
    const k = b.dataset.k;
    if (k === "prev") apply(step - 1);
    else if (k === "next") apply(step + 1);
    else if (k === "xray") setXray(!xray);
    else if (k === "restore") restoreAll();
    else if (k === "hide") opts.onHide && opts.onHide();
    else if (k === "mode") opts.onMode && opts.onMode();
    else if (k === "lines") cycleLines();
  });
  const modeBtn = q('[data-k="mode"]');
  function setMode(m) {
    if (!opts.onMode) return;
    modeBtn.hidden = false;
    modeBtn.textContent = m === "side" ? L.full : L.side;
    modeBtn.title = m === "side" ? L.fullT : L.sideT;
  }
  setMode(opts.mode);
  const onKey = (e) => {
    if (e.target.closest && e.target.closest("textarea,input,select,dialog")) return;
    if (document.querySelector("dialog[open]")) return;
    if (e.key === "ArrowRight") apply(step + 1);
    else if (e.key === "ArrowLeft") apply(step - 1);
    else if (e.key === "Escape") opts.onHide && opts.onHide();
    else if ((e.key === "l" || e.key === "L") && !e.metaKey && !e.ctrlKey && !e.altKey) cycleLines();
  };
  document.addEventListener("keydown", onKey);
  const onVis = () => { if (!document.hidden) need(); };
  document.addEventListener("visibilitychange", onVis);
  const ro = new ResizeObserver(resize); ro.observe(host);

  let hintT = 0;
  function hideHint() { hint.classList.remove("show"); }
  try {
    const n = +localStorage.getItem("mk_hint_n") || 0;
    if (n < 3) {
      localStorage.setItem("mk_hint_n", String(n + 1));
      hint.textContent = opts.touch ? L.hintT : L.hintM;
      requestAnimationFrame(() => hint.classList.add("show"));
      hintT = setTimeout(hideHint, 4000);
    }
  } catch (e) {}

  resize();
  apply(opts.step || 0, true);
  root.position.y = -0.04; root.scale.setScalar(0.85);
  tween(root, 0.55, (k) => { root.position.y = -0.04 * (1 - k); root.scale.setScalar(0.85 + 0.15 * k); }, { e: ease.out });

  return {
    ok: true,
    id: scene.id,
    step: (s) => apply(s),
    setMode,
    get current() { return step; },
    destroy() {
      destroyed = true; cancelAnimationFrame(raf); clearTimeout(hintT);
      ro.disconnect();
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("visibilitychange", onVis);
      world.traverse((o) => { if (o.geometry) o.geometry.dispose(); if (o.material && o.material.map) o.material.map.dispose(); });
      Object.values(M).forEach((m) => m.dispose());
      SCREENS.forEach((x) => { x.tex.dispose(); x.mat.dispose(); });
      world.environment && world.environment.dispose();
      renderer.dispose(); renderer.forceContextLoss();
      host.innerHTML = ""; host.classList.remove("bw-stage");
    },
    // ใช้ทดสอบอัตโนมัติ (ไม่มีผลกับผู้ใช้)
    _test: {
      get frames() { return frames; }, get removed() { return removed.map((p) => p.userData.part); },
      get busy() { return !!(raf || tweens.length); },
      get drawCalls() { return renderer.info.render.calls; },
      get parts() { return PARTS.map((p) => p.userData.part); },
      screenOf(name) {
        const p = P[name], b = new THREE.Box3().setFromObject(p), c = b.getCenter(new THREE.Vector3()).project(camera), r = canvas.getBoundingClientRect();
        return { x: r.left + (c.x + 1) / 2 * r.width, y: r.top + (1 - c.y) / 2 * r.height };
      },
      // กรอบบนจอของชิ้น (8 มุม bounding box) — ชุดซ่อนตำแหน่งเส้นชี้ใช้ตรวจว่าจุดปลายเส้นอยู่บนชิ้นจริง
      screenBox(name) {
        const p = P[name]; if (!p) return null;
        const b = new THREE.Box3().setFromObject(p), r = canvas.getBoundingClientRect(), xs = [], ys = [];
        for (let i = 0; i < 8; i++) {
          const v = new THREE.Vector3(i & 1 ? b.max.x : b.min.x, i & 2 ? b.max.y : b.min.y, i & 4 ? b.max.z : b.min.z).project(camera);
          xs.push(r.left + (v.x + 1) / 2 * r.width); ys.push(r.top + (1 - v.y) / 2 * r.height);
        }
        return { x0: Math.min(...xs), y0: Math.min(...ys), x1: Math.max(...xs), y1: Math.max(...ys) };
      },
      trashCenter() { const r = trash.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; },
      pick(x, y) { const h = pickPart({ clientX: x, clientY: y }); return h ? h.part.userData.part : null; },
      // v11.1 เส้นชี้
      callouts() { return LAB.map((l, i) => { const r = lastRes && lastRes[i]; return { part: l.part, text: l.text, x: r ? r.x : null, y: r ? r.y : null, mode: r ? r.mode : null, occluded: l.occ, invisible: hiddenPart(P[l.part]) }; }); },
      // ชิ้นแรกที่รังสีจากกล้องไปจุดยึดชน (ไว้ debug เส้นประ "ถูกบัง")
      occHit(name) {
        const p = P[name], wp = anchorLocal.get(name).clone().applyMatrix4(p.matrixWorld), dir = wp.clone().sub(camera.position), d = dir.length();
        occRay.set(camera.position, dir.normalize()); occRay.far = d;
        const meshes = []; root.traverseVisible((o) => { if (o.isMesh && !(o.material && o.material.transparent && o.material.opacity < 0.5)) meshes.push(o); });
        const h = occRay.intersectObjects(meshes, false)[0];
        if (!h) return null;
        const chain = []; for (let o = h.object; o; o = o.parent) chain.push(o.name || o.userData.part || o.type);
        const f = (v) => v.toArray().map((x) => +x.toFixed(3));
        return { gap: +(d - h.distance).toFixed(4), chain: chain.slice(0, 4), at: f(wp), hit: f(h.point), cam: f(camera.position) };
      },
      get linesMode() { return linesMode; },
      get continuous() { return continuous(); },
      setLines(m) { cycleLines(m); },
      get allParts() { return Object.keys(P).filter((k) => P[k] && P[k].isObject3D); },
      get missingParts() { return Object.keys(PARTNAMES).filter((n) => !anchorLocal.has(n)); },
      get badAnchors() { return badAnchors; },
      // ตรวจจาก rect จริงใน DOM: ป้ายทับกัน · ทับแผง · ออกนอกฉาก
      layoutIssues() {
        const H = host.getBoundingClientRect(), pr = panel.getBoundingClientRect();
        const res = [...labBox.querySelectorAll(".mk-lab:not(.hide):not(.badge)")].filter((e) => e.style.visibility !== "hidden").map((e) => {
          const r = e.getBoundingClientRect(); return { mode: "label", x: r.left, y: r.top, w: r.width, h: r.height };
        });
        return issues(res, { x0: H.left, y0: H.top, x1: H.right, y1: pr.top });
      },
    },
  };
}
