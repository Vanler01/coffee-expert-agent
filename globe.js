// globe.js — ลูกโลก 3D ของชาและกาแฟ (ES module · three.js r187 ออฟไลน์ใน ui/vendor/three) · plan §4.9 v10.1
// ใช้ (โหลดตอนกดปุ่มเท่านั้น): const { mount } = await import("./globe.js");
//   const g = mount(el, { data: window.TEA_DATA | window.COFFEE_DATA, theme: "tea" | "coffee", lang });  g.destroy();
// API: select(key) · setLang(lang) · setLayer("history" | "sites") · destroy() · _step(ms) (ทดสอบ/ถ่ายภาพ)
// ข้อมูล (make_barista_data.py): { nodes, edges, regions, words?, handwritten_diff_th?, sites, site_regions, belt?, tr }
//   ชั้น 🧭 history = nodes/edges/regions · ชั้น 🌱 sites = sites/site_regions (หมุดสูงตามความสูงจริง)
//   ภาษา th/en อยู่ในข้อมูล · zh/ja/de/fr/it อยู่ใน data.tr (แปลโดย AI มีป้าย 🤖) · ไม่มีอ่านออกเสียง (หลัง v11)
// ต้องมี window.WORLD_110M (ui/vendor/world_110m.js) · ภาพโลก ui/vendor/earth-nasa-2048.jpg
// จอแคบ (< 700 px): ลูกโลกบน · ชิปเลื่อนข้าง · เนื้อหาเป็นแผ่นจากล่าง (ปัดลง / ▾ ปิด)
import * as THREE from "three";
import { OrbitControls } from "./vendor/three/OrbitControls.js";

const BASE = new URL(".", import.meta.url).href;

// ข้อความหน้าจอ 7 ภาษา · ai = หมายเหตุเนื้อหาแปลโดย AI (เฉพาะภาษาที่แปลจากอังกฤษ)
const T = {
  th: {
    title: { tea: "ชาเดินทางรอบโลก", coffee: "กาแฟเดินทางรอบโลก" }, hint: "ลากเพื่อหมุน · หมุนล้อ/บีบเพื่อซูม · กดหมุดหรือรายการเพื่ออ่าน",
    layer: { history: "🧭 เดินทางรอบโลก", sites: "🌱 แหล่งปลูกวันนี้" },
    sources: "แหล่งอ้างอิง", how: "เดินทางอย่างไร", from: "มาจาก",
    conf: { documented: "✅ มีหลักฐาน", traditional: "📜 ตำนาน", disputed: "❓ ยังถกเถียง" },
    mode: { sea: "ทางเรือ", land: "ทางบก", local: "พัฒนาในพื้นที่", legend: "ตำนาน", idea: "อิทธิพล (ไม่ใช่เส้นทางจริง)" },
    origin: "จุดเริ่มต้น", reset: "ดูทั้งโลก", close: "ปิด", noGL: "เครื่องนี้แสดงลูกโลก 3D ไม่ได้ (ไม่มี WebGL) — อ่านจากรายการได้ตามปกติ",
    credit: "ภาพโลก NASA (public domain) · เส้นประเทศ Natural Earth · เส้นทางเป็นแนวโดยประมาณ", ai: "",
    alt: "ความสูง", m: "ม.", species: "สายพันธุ์", harvest: "ฤดูเก็บเกี่ยว", all: "ทั้งหมด", belt: "แถบปลูกกาแฟ (coffee belt)", more: "📚 เพิ่มเติม",
    words: "คำว่า “ชา” ในภาษาต่าง ๆ (cha / te / chai)", wForm: "รูปคำ", wLang: "ภาษา", wRoute: "เส้นทาง", diff: "ต่างจากโน้ตลายมือ", diffNote: "(มีเฉพาะภาษาไทย)",
  },
  en: {
    title: { tea: "Tea around the world", coffee: "Coffee around the world" }, hint: "Drag to spin · scroll/pinch to zoom · tap a pin or the list to read",
    layer: { history: "🧭 How it travelled", sites: "🌱 Where it grows today" },
    sources: "Sources", how: "How it travelled", from: "From",
    conf: { documented: "✅ Documented", traditional: "📜 Legend", disputed: "❓ Disputed" },
    mode: { sea: "By sea", land: "Overland", local: "Local development", legend: "Legend", idea: "Influence (not a real route)" },
    origin: "Starting point", reset: "Whole world", close: "Close", noGL: "This device can't show the 3D globe (no WebGL) — the list still works",
    credit: "Earth image NASA (public domain) · borders Natural Earth · routes are approximate", ai: "",
    alt: "Altitude", m: "m", species: "Species", harvest: "Harvest", all: "All", belt: "Coffee belt", more: "📚 More",
    words: "The word “tea” across languages (cha / te / chai)", wForm: "Form", wLang: "Languages", wRoute: "Route", diff: "Differs from the handwritten notes", diffNote: "(Thai only)",
  },
  zh: {
    title: { tea: "茶的环球之旅", coffee: "咖啡的环球之旅" }, hint: "拖动旋转 · 滚轮/双指缩放 · 点击图钉或列表阅读",
    layer: { history: "🧭 传播之路", sites: "🌱 今日产区" },
    sources: "来源", how: "传播方式", from: "来自",
    conf: { documented: "✅ 有文献依据", traditional: "📜 传说", disputed: "❓ 存在争议" },
    mode: { sea: "海路", land: "陆路", local: "本地发展", legend: "传说", idea: "影响（并非真实路线）" },
    origin: "起点", reset: "查看全球", close: "关闭", noGL: "此设备无法显示3D地球（不支持 WebGL）— 仍可通过列表阅读",
    credit: "地球图像 NASA（公有领域）· 国界 Natural Earth · 路线为大致走向", ai: "本文由 AI 从英文翻译，尚未经母语者校对",
    alt: "海拔", m: "米", species: "品种", harvest: "采收季", all: "全部", belt: "咖啡带", more: "📚 更多",
    words: "“茶”在各语言中的说法（cha / te / chai）", wForm: "词形", wLang: "语言", wRoute: "传播路线", diff: "与手写笔记不同之处", diffNote: "（仅泰语）",
  },
  ja: {
    title: { tea: "世界をめぐるお茶", coffee: "世界をめぐるコーヒー" }, hint: "ドラッグで回転 · ホイール/ピンチで拡大 · ピンかリストをタップして読む",
    layer: { history: "🧭 伝わった道", sites: "🌱 いまの産地" },
    sources: "出典", how: "伝わり方", from: "伝来元",
    conf: { documented: "✅ 文献あり", traditional: "📜 伝説", disputed: "❓ 諸説あり" },
    mode: { sea: "海路", land: "陸路", local: "現地で発展", legend: "伝説", idea: "影響（実際のルートではない）" },
    origin: "出発点", reset: "世界全体", close: "閉じる", noGL: "この端末では3D地球儀を表示できません（WebGL なし）— リストから読めます",
    credit: "地球画像 NASA（パブリックドメイン）· 国境 Natural Earth · ルートはおおよそ", ai: "本文は英語から AI が翻訳したもので、ネイティブによる確認はまだです",
    alt: "標高", m: "m", species: "品種", harvest: "収穫期", all: "すべて", belt: "コーヒーベルト", more: "📚 もっと見る",
    words: "各言語の「茶」（cha / te / chai）", wForm: "語形", wLang: "言語", wRoute: "伝わった経路", diff: "手書きノートとの違い", diffNote: "（タイ語のみ）",
  },
  de: {
    title: { tea: "Tee reist um die Welt", coffee: "Kaffee reist um die Welt" }, hint: "Ziehen zum Drehen · Scrollen/Kneifen zum Zoomen · Nadel oder Liste antippen",
    layer: { history: "🧭 Wie er reiste", sites: "🌱 Anbaugebiete heute" },
    sources: "Quellen", how: "Wie er reiste", from: "Von",
    conf: { documented: "✅ Belegt", traditional: "📜 Legende", disputed: "❓ Umstritten" },
    mode: { sea: "Seeweg", land: "Landweg", local: "Vor Ort entwickelt", legend: "Legende", idea: "Einfluss (keine echte Route)" },
    origin: "Ausgangspunkt", reset: "Ganze Welt", close: "Schließen", noGL: "Dieses Gerät kann den 3D-Globus nicht anzeigen (kein WebGL) — die Liste funktioniert",
    credit: "Erdbild NASA (gemeinfrei) · Grenzen Natural Earth · Routen ungefähr", ai: "Von einer KI aus dem Englischen übersetzt, noch nicht von Muttersprachlern geprüft",
    alt: "Höhe", m: "m", species: "Art", harvest: "Ernte", all: "Alle", belt: "Kaffeegürtel", more: "📚 Mehr",
    words: "Das Wort „Tee“ in verschiedenen Sprachen (cha / te / chai)", wForm: "Form", wLang: "Sprachen", wRoute: "Weg", diff: "Abweichungen von den handschriftlichen Notizen", diffNote: "(nur auf Thai)",
  },
  fr: {
    title: { tea: "Le thé autour du monde", coffee: "Le café autour du monde" }, hint: "Glisser pour tourner · molette/pincer pour zoomer · touchez une épingle ou la liste",
    layer: { history: "🧭 Son voyage", sites: "🌱 Où il pousse aujourd'hui" },
    sources: "Sources", how: "Comment il a voyagé", from: "Depuis",
    conf: { documented: "✅ Documenté", traditional: "📜 Légende", disputed: "❓ Controversé" },
    mode: { sea: "Par la mer", land: "Par la terre", local: "Développement local", legend: "Légende", idea: "Influence (pas une vraie route)" },
    origin: "Point de départ", reset: "Monde entier", close: "Fermer", noGL: "Cet appareil ne peut pas afficher le globe 3D (pas de WebGL) — la liste fonctionne",
    credit: "Image de la Terre NASA (domaine public) · frontières Natural Earth · itinéraires approximatifs", ai: "Traduit de l'anglais par une IA, pas encore relu par un locuteur natif",
    alt: "Altitude", m: "m", species: "Espèce", harvest: "Récolte", all: "Tout", belt: "Ceinture du café", more: "📚 Plus",
    words: "Le mot « thé » selon les langues (cha / te / chai)", wForm: "Forme", wLang: "Langues", wRoute: "Parcours", diff: "Différences avec les notes manuscrites", diffNote: "(en thaï uniquement)",
  },
  it: {
    title: { tea: "Il tè intorno al mondo", coffee: "Il caffè intorno al mondo" }, hint: "Trascina per ruotare · rotella/pizzica per lo zoom · tocca un segnaposto o l'elenco",
    layer: { history: "🧭 Il suo viaggio", sites: "🌱 Dove cresce oggi" },
    sources: "Fonti", how: "Come ha viaggiato", from: "Da",
    conf: { documented: "✅ Documentato", traditional: "📜 Leggenda", disputed: "❓ Controverso" },
    mode: { sea: "Via mare", land: "Via terra", local: "Sviluppo locale", legend: "Leggenda", idea: "Influenza (non una vera rotta)" },
    origin: "Punto di partenza", reset: "Tutto il mondo", close: "Chiudi", noGL: "Questo dispositivo non può mostrare il globo 3D (niente WebGL) — l'elenco funziona",
    credit: "Immagine della Terra NASA (pubblico dominio) · confini Natural Earth · rotte approssimative", ai: "Tradotto dall'inglese da un'IA, non ancora revisionato da madrelingua",
    alt: "Altitudine", m: "m", species: "Specie", harvest: "Raccolto", all: "Tutti", belt: "Cintura del caffè", more: "📚 Altro",
    words: "La parola «tè» nelle varie lingue (cha / te / chai)", wForm: "Forma", wLang: "Lingue", wRoute: "Percorso", diff: "Differenze rispetto agli appunti scritti a mano", diffNote: "(solo in thailandese)",
  },
};
const SPECIES_NAME = { arabica: "Arabica", robusta: "Robusta", liberica: "Liberica", excelsa: "Excelsa", sinensis: "var. sinensis", assamica: "var. assamica" };
const MODE_ICON = { sea: "🚢", land: "🐫", local: "⏳", legend: "📜", idea: "💭" };
const MODE_COLOR = { sea: 0x5fd4ff, land: 0xffb347, local: 0x9be37a, legend: 0xc9a7ff, idea: 0xff8fc7 };
// เฉดสีหมุด/กลุ่ม: brand ของธีม ไล่อ่อน → แก่ (อ่านได้บนพื้นอวกาศเข้ม) · hi = สีไฮไลต์ (ป้ายที่เลือก)
const RAMP = {
  tea: ["#e6f6ea", "#9cdcab", "#55b06d", "#c2ebcb", "#76c98b", "#3c9456", "#b0e3bc", "#2c7a45"],
  coffee: ["#f7e6d3", "#e3b48a", "#bf804e", "#efd0b0", "#d39a68", "#a5673a", "#e9c39c", "#8a522c"],
};
const HI = { tea: "#a9d9b2", coffee: "#e3b48a" };
const BAND = (mid) => (mid < 1000 ? 0 : mid <= 1500 ? 1 : 2);   // ค่ากลาง: < 1000 · 1000–1500 (รวมขอบ) · > 1500
const BAND_KEYS = ["low", "mid", "high"];

const CSS = `
.tg{--bg:#f6f3ef;--panel:#fffdfb;--soft:#ffffff;--line:#e6ddd3;--text:#2c2018;--muted:#8a7866;--brand:#7b4b2a;--brand-soft:#f0e4d8;
 --space1:#2a1a10;--space2:#0b0705;position:relative;display:grid;grid-template-columns:290px 1fr;height:100%;min-height:420px;background:var(--bg);color:var(--text);
 font:14px/1.5 -apple-system,"Sukhumvit Set","Thonburi",sans-serif;overflow:hidden;border-radius:14px}
.tg[data-theme=tea]{--bg:#f1f5f0;--panel:#fbfdfa;--soft:#ffffff;--line:#d6e3d4;--text:#1b2a1e;--muted:#687d6b;--brand:#2f5d3a;--brand-soft:#e2eee0;--space1:#10281a;--space2:#050c07}
@media (prefers-color-scheme: dark){
 .tg{--bg:#17120e;--panel:#211a15;--soft:#2c241e;--line:#3d3027;--text:#efe6dc;--muted:#a79383;--brand:#d9a273;--brand-soft:#2e231b}
 .tg[data-theme=tea]{--bg:#0f1611;--panel:#16201a;--soft:#1e2a22;--line:#2e3f33;--text:#e4efe5;--muted:#91a995;--brand:#8cc79a;--brand-soft:#1d2c22}
}
.tg *{box-sizing:border-box}
.tg-side{border-right:1px solid var(--line);background:var(--panel);display:flex;flex-direction:column;min-height:0}
.tg-side h2{margin:0;padding:16px 16px 4px;font-size:17px;color:var(--brand)}
.tg-side .tg-hint{padding:0 16px 10px;color:var(--muted);font-size:12px}
.tg-list{overflow:auto;padding:4px 8px 10px;flex:1}
.tg-more{all:unset;box-sizing:border-box;cursor:pointer;margin:0 12px 12px;padding:8px 12px;border-radius:10px;border:1px solid var(--line);font-size:13px;text-align:center}
.tg-more:hover{background:var(--brand-soft)}
.tg-more[hidden]{display:none}
.tg-reg{margin:2px 0}
.tg-reg>button{all:unset;box-sizing:border-box;cursor:pointer;display:flex;align-items:center;gap:8px;width:100%;padding:8px 10px;border-radius:9px;font-weight:700;font-size:15px}
.tg-reg>button:hover{background:var(--brand-soft)}
.tg-reg>button .dot{width:10px;height:10px;border-radius:50%;flex:none;box-shadow:0 0 0 1px #0002}
.tg-reg>button .cnt{margin-left:auto;color:var(--muted);font-weight:400;font-size:12px}
.tg-reg>button .chev{color:var(--muted);transition:transform .2s}
.tg-reg.open>button .chev{transform:rotate(90deg)}
.tg-items{display:none;padding:0 0 4px 18px}
.tg-reg.open .tg-items{display:block}
.tg-item{all:unset;box-sizing:border-box;cursor:pointer;display:block;width:100%;padding:6px 10px;border-radius:8px;border-left:2px solid var(--line)}
.tg-item small{display:block;color:var(--muted);font-size:11.5px}
.tg-item:hover{background:var(--brand-soft)}
.tg-item.on{background:var(--brand-soft);border-left-color:var(--brand);font-weight:600}
.tg-item.off{opacity:.38}
.tg-stage{position:relative;overflow:hidden;min-width:0;min-height:0;background:radial-gradient(ellipse at 50% 45%,var(--space1) 0%,var(--space2) 72%);color:#fff}
.tg-stage canvas{display:block;width:100%;height:100%;touch-action:none;cursor:grab}
.tg-stage canvas:active{cursor:grabbing}
.tg-head{position:absolute;top:14px;right:18px;text-align:right;pointer-events:none;text-shadow:0 2px 8px #000}
.tg-head b{display:block;font-size:26px;letter-spacing:.5px}
.tg-head span{color:#d6dbe6;font-size:13px}
.tg-tools{position:absolute;top:14px;left:14px;display:flex;gap:6px;flex-wrap:wrap;max-width:calc(100% - 40px)}
.tg-tools .row{display:flex;gap:6px;flex-wrap:wrap;width:100%}
.tg-tools button{all:unset;cursor:pointer;background:#000a;color:#fff;border:1px solid #ffffff33;border-radius:999px;padding:5px 11px;font-size:12.5px}
.tg-tools button:hover{border-color:#ffffff88}
.tg-tools button.on{background:var(--hi);color:#111;border-color:var(--hi);font-weight:700}
.tg-labels{position:absolute;inset:0;pointer-events:none;overflow:hidden}
.tg-lab{position:absolute;transform:translate(-50%,-100%);white-space:nowrap;font-size:12px;padding:2px 8px;border-radius:999px;background:#0b0b0ccc;color:#fff;
 border:1px solid #ffffff2e;pointer-events:auto;cursor:pointer;margin-top:-30px}
.tg-lab.reg{font-weight:700;font-size:13px}
.tg-lab.on{background:var(--hi);color:#111;border-color:var(--hi);font-weight:700;z-index:2}
.tg-trav{position:absolute;transform:translate(-50%,-50%);font-size:22px;filter:drop-shadow(0 2px 4px #000);pointer-events:none}
.tg-card{position:absolute;right:16px;bottom:16px;width:min(400px,calc(100% - 32px));max-height:calc(100% - 90px);overflow:auto;background:var(--panel);color:var(--text);
 border:1px solid var(--line);border-radius:14px;padding:14px 16px;box-shadow:0 12px 40px #0006;transform:translateY(12px);opacity:0;pointer-events:none;transition:.25s}
.tg-card.show{transform:none;opacity:1;pointer-events:auto}
.tg-card h3{margin:0 0 2px;font-size:17px}
.tg-card .era{color:var(--brand);font-size:13px;font-weight:600}
.tg-card .meta{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0}
.tg-card .pill{font-size:12px;padding:2px 9px;border-radius:999px;background:var(--brand-soft);border:1px solid var(--line)}
.tg-card .how{font-size:13px;background:var(--brand-soft);border-radius:10px;padding:7px 10px;margin:8px 0}
.tg-card .how b{display:block;font-size:12px;color:var(--muted);font-weight:600}
.tg-card p{margin:8px 0}
.tg-card table{border-collapse:collapse;width:100%;font-size:12.5px;margin:6px 0}
.tg-card td,.tg-card th{border-bottom:1px solid var(--line);padding:5px 4px;text-align:left;vertical-align:top}
.tg-card ul{padding-left:18px;margin:6px 0;font-size:13px}
.tg-card .src{font-size:12px;color:var(--muted)}
.tg-card .src a{color:var(--brand);word-break:break-all}
.tg-card .x{all:unset;cursor:pointer;position:absolute;top:10px;right:12px;font-size:18px;color:var(--muted)}
.tg-card .ai{font-size:11.5px;color:var(--muted);background:var(--brand-soft);border-radius:8px;padding:5px 9px;margin:6px 0}
.tg-tabs{display:none}
.tg-credit{position:absolute;left:14px;bottom:8px;font-size:10.5px;color:#ffffff88;pointer-events:none}
.tg-nogl{position:absolute;inset:0;display:grid;place-items:center;padding:30px;text-align:center;color:#ddd}
.tg-chips{display:none}
.tg.narrow{grid-template-columns:1fr;grid-template-rows:1fr auto}
.tg.narrow .tg-side{display:none}
.tg.narrow .tg-head{left:0;right:0;text-align:center;top:auto;bottom:10px}
.tg.narrow .tg-head b{font-size:19px}
.tg.narrow .tg-credit{display:none}
.tg.narrow .tg-tools{flex-wrap:nowrap;overflow-x:auto;left:10px;right:10px;max-width:none;scrollbar-width:none;top:10px}
.tg.narrow .tg-tools::-webkit-scrollbar{display:none}
.tg.narrow .tg-tools .row{flex-wrap:nowrap;width:auto;flex:none}
.tg.narrow .tg-tools button{flex:none;padding:5px 9px;font-size:12px}
.tg-card .cr{display:none;font-size:10.5px;color:var(--muted);margin-top:8px}
.tg.narrow .tg-card .cr{display:block}
.tg.narrow .tg-chips{display:flex;gap:8px;overflow-x:auto;padding:10px 12px 14px;background:var(--panel);border-top:1px solid var(--line);scrollbar-width:none}
.tg-chips::-webkit-scrollbar{display:none}
.tg-chip{all:unset;cursor:pointer;flex:none;padding:7px 14px;border-radius:999px;border:1px solid var(--line);font-weight:700;font-size:13.5px;display:flex;gap:6px;align-items:center}
.tg-chip .dot{width:9px;height:9px;border-radius:50%}
.tg-chip.on{background:var(--brand-soft);border-color:var(--brand)}
.tg.narrow .tg-card{left:0;right:0;bottom:0;width:auto;height:58%;max-height:none;z-index:3;border-radius:18px 18px 0 0;padding-top:22px;transform:translateY(100%);opacity:1;transition:transform .3s}
.tg.narrow .tg-card.show{transform:none}
.tg.narrow .tg-card.drag{transition:none}
.tg.narrow .tg-card::before{content:"";position:absolute;top:8px;left:50%;width:42px;height:5px;margin-left:-21px;border-radius:9px;background:var(--line)}
.tg.narrow .tg-card .x{top:12px}
.tg.narrow .tg-tabs{display:flex;gap:6px;overflow-x:auto;margin:0 0 8px;scrollbar-width:none}
.tg-tab{all:unset;cursor:pointer;flex:none;font-size:12.5px;padding:4px 11px;border-radius:999px;border:1px solid var(--line)}
.tg-tab.on{background:var(--brand);color:var(--panel);border-color:var(--brand);font-weight:700}
/* มือถือ/แท็บเล็ต (จอสัมผัส): ไม่มีรายการซ้าย/ชิปล่าง ให้ลูกโลกเต็มจอ หมุนดูเอง · ปุ่ม 📚 ย้ายไปแถวปุ่มบน (BR-011) */
.tg.touch{grid-template-columns:1fr;grid-template-rows:1fr}
.tg.touch .tg-side,.tg.touch .tg-chips{display:none!important}
.tg.touch:not(.narrow) .tg-head{top:auto;bottom:14px}
.tg-tools button.more{display:none}
.tg.touch .tg-tools button.more{display:inline-block}
`;

const D2R = Math.PI / 180;
function vec(lat, lon, r = 1) {      // ตรงกับ UV ของ SphereGeometry: lon 0 = +x, lon +90 = −z
  const c = Math.cos(lat * D2R);
  return new THREE.Vector3(r * c * Math.cos(lon * D2R), r * Math.sin(lat * D2R), -r * c * Math.sin(lon * D2R));
}
function slerpPts(a, b, steps) {     // จุดบนวงกลมใหญ่ระหว่างเวกเตอร์หน่วย a→b
  const out = [], ang = a.angleTo(b), s = Math.sin(ang) || 1;
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    out.push(ang < 1e-6 ? a.clone() : a.clone().multiplyScalar(Math.sin((1 - t) * ang) / s).add(b.clone().multiplyScalar(Math.sin(t * ang) / s)));
  }
  return out;
}
const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const ease = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
const fmtAlt = (a, l) => a.map((v) => v.toLocaleString("en-US")).join("–") + " " + l.m;

export function mount(root, opts = {}) {
  const data = opts.data || {};
  const theme = opts.theme === "coffee" ? "coffee" : "tea";
  let lang = T[opts.lang] ? opts.lang : opts.lang ? "en" : "th";   // ภาษาที่ไม่มี → อังกฤษ
  const L = () => T[lang];
  const ramp = RAMP[theme];
  // จอสัมผัส (มือถือ/แท็บเล็ต): opts.touch จากหน้าแอป หรือเดาเอง · "desk" บังคับแบบคอม
  const TOUCH = opts.touch === "desk" ? false : opts.touch != null ? !!opts.touch
    : typeof matchMedia === "function" && matchMedia("(pointer: coarse)").matches && matchMedia("(hover: none)").matches;

  // ---------- ข้อมูล 2 ชั้น · key = "h:<id>" (ประวัติ) หรือ "s:<id>" (แหล่งปลูก) ----------
  const nodes = Object.fromEntries((data.nodes || []).map((n) => [n.id, n]));
  const sites = Object.fromEntries((data.sites || []).map((s) => [s.id, s]));
  const G = {
    history: (data.regions || []).map((r, i) => ({ r, keys: r.nodes.map((id) => "h:" + id), color: ramp[i % ramp.length], tr: "regions" })),
    sites: (data.site_regions || []).map((r, i) => ({ r, keys: r.sites.map((id) => "s:" + id), color: ramp[(i + 3) % ramp.length], tr: "site_regions" })),
  };
  const groupOf = {};
  for (const lay in G) for (const g of G[lay]) for (const k of g.keys) groupOf[k] = g;
  const own = (o, id) => (Object.prototype.hasOwnProperty.call(o, id) ? o[id] : null);   // กัน key แบบ __proto__
  const itemOf = (k) => (typeof k !== "string" ? null : k.startsWith("h:") ? own(nodes, k.slice(2)) : k.startsWith("s:") ? own(sites, k.slice(2)) : null);
  const incoming = (id) => (data.edges || []).filter((e) => e.to === id);
  let layer = G.history.length ? "history" : "sites";
  let band = null;   // ตัวกรองความสูง (ชั้นแหล่งปลูก): null | 0 | 1 | 2

  // ข้อความตามภาษา: th/en ในข้อมูล · ภาษาอื่นจาก data.tr · ขาด → อังกฤษ
  const TR = () => (data.tr || {})[lang] || {};
  const EN = { name: (o) => o.en, short: (o) => o.short_en || o.en, era: (o) => o.era_en || o.era, place: (o) => o.geo?.place_en, summary: (o) => o.summary_en, harvest: (o) => o.harvest_en };
  const TH = { name: (o) => o.th, short: (o) => o.short_th || o.th, era: (o) => o.era, place: (o) => o.geo?.place_th, summary: (o) => o.summary_th, harvest: (o) => o.harvest_th };
  const tx = (k, f) => {
    const o = itemOf(k); if (!o) return "";
    if (lang === "th") return TH[f](o) || EN[f](o) || "";
    if (lang === "en") return EN[f](o) || "";
    return TR()[k.startsWith("h:") ? "nodes" : "sites"]?.[o.id]?.[f] || EN[f](o) || "";
  };
  const etx = (e) => (lang === "th" ? e.how_th : lang === "en" ? e.how_en : TR().edges?.[e.from + ">" + e.to]?.how) || e.how_en || "";
  const gname = (g) => (lang === "th" ? g.r.th : lang === "en" ? g.r.en : TR()[g.tr]?.[g.r.id]?.name) || g.r.en;
  const gcont = (g) => (lang === "th" ? g.r.cont_th : lang === "en" ? g.r.cont_en : TR()[g.tr]?.[g.r.id]?.cont) || g.r.cont_en;
  const nm = (k) => tx(k, "short");
  const emo = (k) => itemOf(k)?.emoji || "";
  const mid = (s) => (s.alt_m[0] + s.alt_m[1]) / 2;
  const visible = (k) => k.startsWith("h:") ? layer === "history" : layer === "sites" && (band == null || BAND(mid(itemOf(k))) === band);

  if (!document.getElementById("tg-css")) {
    const st = document.createElement("style"); st.id = "tg-css"; st.textContent = CSS; document.head.appendChild(st);
  }
  root.innerHTML = "";
  const el = document.createElement("div"); el.className = "tg"; el.dataset.theme = theme; el.style.setProperty("--hi", HI[theme]);
  root.appendChild(el);
  el.innerHTML = `
   <aside class="tg-side"><h2></h2><div class="tg-hint"></div><nav class="tg-list"></nav><button class="tg-more" hidden></button></aside>
   <section class="tg-stage">
     <div class="tg-labels"></div>
     <div class="tg-head"><b></b><span></span></div>
     <div class="tg-tools"><div class="row lay"></div><div class="row flt"></div></div>
     <div class="tg-credit"></div>
   </section>
   <article class="tg-card" aria-live="polite"></article>
   <div class="tg-chips"></div>`;
  const $ = (s) => el.querySelector(s);
  const stage = $(".tg-stage"), labelsEl = $(".tg-labels"), card = $(".tg-card");

  // ---------- three.js ----------
  let renderer = null;
  try { renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: !!opts.preserve }); } catch (e) { renderer = null; }
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(40, 1, 0.05, 100);
  camera.position.copy(theme === "coffee" ? vec(10, 20, 3.3) : vec(28, 100, 3.3));
  scene.add(camera);
  scene.add(new THREE.AmbientLight(0xffffff, 0.75));
  const sun = new THREE.DirectionalLight(0xffffff, 1.6); sun.position.set(-2, 2, 3); camera.add(sun);
  const globe = new THREE.Group(); scene.add(globe);
  let controls = null;

  const earthMat = new THREE.MeshPhongMaterial({ color: 0xffffff, shininess: 10, specular: 0x222833 });
  new THREE.TextureLoader().load(BASE + "vendor/earth-nasa-2048.jpg", (t) => {
    if (!alive) return t.dispose();
    t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; earthMat.map = t; earthMat.needsUpdate = true;
  });
  globe.add(new THREE.Mesh(new THREE.SphereGeometry(1, 96, 64), earthMat));

  // ชั้นวาดเส้นประเทศ / ไฮไลต์ประเทศ / แถบปลูกกาแฟ (canvas equirectangular → texture)
  const OW = opts.overlayWidth || (Math.min(window.innerWidth, window.innerHeight) < 700 ? 2048 : 4096), OH = OW / 2;
  const oc = document.createElement("canvas"); oc.width = OW; oc.height = OH;
  const og = oc.getContext("2d");
  const overTex = new THREE.CanvasTexture(oc); overTex.colorSpace = THREE.SRGBColorSpace; overTex.anisotropy = 4;
  globe.add(new THREE.Mesh(new THREE.SphereGeometry(1.0015, 96, 64), new THREE.MeshBasicMaterial({ map: overTex, transparent: true, depthWrite: false })));
  const W = window.WORLD_110M || {};
  const px = (lon) => ((lon + 180) / 360) * OW, py = (lat) => ((90 - lat) / 180) * OH;
  function ringPath(r) {
    og.beginPath();
    for (let i = 0; i < r.length; i += 2) {
      const x = px(r[i]), y = py(r[i + 1]);
      if (i && Math.abs(r[i] - r[i - 2]) > 180) og.moveTo(x, y); else if (i) og.lineTo(x, y); else og.moveTo(x, y);
    }
  }
  function drawOverlay(countries, color) {
    og.clearRect(0, 0, OW, OH);
    const b = data.belt;
    if (theme === "coffee" && layer === "sites" && b) {      // แถบปลูกกาแฟ (ค่าจากข้อมูล belt.north/south)
      // north = องศาเหนือ · south = องศาใต้ (ค่าบวกทั้งคู่ในข้อมูล) → เส้นใต้อยู่ที่ละติจูด −south
      og.fillStyle = "rgba(217,162,115,.16)"; og.fillRect(0, py(b.north), OW, py(-b.south) - py(b.north));
      og.setLineDash([OW / 200, OW / 300]); og.strokeStyle = "rgba(240,200,160,.7)"; og.lineWidth = OW / 1400;
      for (const lat of [b.north, -b.south]) { og.beginPath(); og.moveTo(0, py(lat)); og.lineTo(OW, py(lat)); og.stroke(); }
      og.setLineDash([]);
    }
    og.lineJoin = "round"; og.strokeStyle = "rgba(255,255,255,.28)"; og.lineWidth = OW / 2600;
    for (const k in W) for (const r of W[k]) { ringPath(r); og.stroke(); }
    for (const c of countries || []) for (const r of W[c] || []) {
      ringPath(r); og.closePath(); og.fillStyle = color + "40"; og.fill();
      og.strokeStyle = color; og.lineWidth = OW / 900; og.stroke();
    }
    overTex.needsUpdate = true;
  }

  globe.add(new THREE.Mesh(new THREE.SphereGeometry(1.13, 64, 48), new THREE.ShaderMaterial({
    vertexShader: "varying vec3 n;void main(){n=normalize(normalMatrix*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
    fragmentShader: "varying vec3 n;void main(){float i=pow(.72-dot(n,vec3(0,0,1.)),3.);gl_FragColor=vec4(.35,.6,1.,1.)*i;}",
    side: THREE.BackSide, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false,
  })));
  { const g = new THREE.BufferGeometry(), p = [];
    for (let i = 0; i < 900; i++) { const v = new THREE.Vector3().randomDirection().multiplyScalar(30 + Math.random() * 20); p.push(v.x, v.y, v.z); }
    g.setAttribute("position", new THREE.Float32BufferAttribute(p, 3));
    scene.add(new THREE.Points(g, new THREE.PointsMaterial({ color: 0xaebfe6, size: 0.09, sizeAttenuation: true, transparent: true, opacity: 0.8 }))); }

  // ---------- หมุด 3D (เพชร + ก้าน) · แหล่งปลูก: ก้านสูงตามความสูงจริง ----------
  const pins = {};
  const pinGeo = new THREE.OctahedronGeometry(0.022, 0); pinGeo.scale(0.8, 1.5, 0.8);
  const ringGeo = new THREE.RingGeometry(0.018, 0.026, 32);
  const UP = new THREE.Vector3(0, 1, 0);
  const stickCache = {};
  const stickGeo = (h) => stickCache[h] || (stickCache[h] = (() => { const g = new THREE.CylinderGeometry(0.0025, 0.0025, h, 6); g.translate(0, h / 2, 0); return g; })());
  const stickMat = new THREE.MeshPhongMaterial({ color: 0xdfe6f5 });
  function addPin(k, geo, color, h) {
    const col = new THREE.Color(color);
    const g = new THREE.Group(), p = vec(geo.lat, geo.lon);
    g.position.copy(p); g.quaternion.setFromUnitVectors(UP, p.clone().normalize());
    const stick = new THREE.Mesh(stickGeo(h), stickMat);
    const gem = new THREE.Mesh(pinGeo, new THREE.MeshPhongMaterial({ color: col, emissive: col, emissiveIntensity: 0.35, shininess: 80, flatShading: true }));
    gem.position.y = h + 0.025;
    const ring = new THREE.Mesh(ringGeo, new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0, side: THREE.DoubleSide, depthWrite: false }));
    ring.rotation.x = -Math.PI / 2; ring.position.y = 0.002;
    gem.userData.key = k; stick.userData.key = k;
    g.add(stick, gem, ring); globe.add(g);
    pins[k] = { g, gem, stick, ring, p, h, color };
  }
  for (const g of G.history) for (const k of g.keys) { const n = itemOf(k); if (n?.geo) addPin(k, n.geo, g.color, 0.05); }
  for (const g of G.sites) for (const k of g.keys) {
    const s = itemOf(k); if (!s?.geo) continue;
    addPin(k, s.geo, [ramp[0], ramp[1], ramp[2]][BAND(mid(s))], 0.025 + (mid(s) / 3000) * 0.13);   // สีตามช่วงความสูง อ่อน → แก่
  }

  // ---------- เส้นทาง (ชั้นประวัติ) ----------
  const routes = [];
  for (const e of data.edges || []) {
    const a = nodes[e.from]?.geo, b = nodes[e.to]?.geo;
    if (!a || !b) continue;
    const mode = e.mode || "land";
    let pts = [];
    if (mode === "legend" || mode === "idea") {
      const A = vec(a.lat, a.lon), B = vec(b.lat, b.lon), ang = A.angleTo(B);
      const steps = Math.max(24, Math.ceil(ang / D2R));
      pts = slerpPts(A, B, steps).map((v, i) => v.multiplyScalar(1.01 + Math.sin((i / steps) * Math.PI) * (0.06 + ang * 0.22)));
    } else {
      const ll = [[a.lat, a.lon], ...(e.via || []), [b.lat, b.lon]].map(([la, lo]) => vec(la, lo));
      for (let i = 0; i < ll.length - 1; i++) {
        const seg = slerpPts(ll[i], ll[i + 1], Math.max(2, Math.ceil(ll[i].angleTo(ll[i + 1]) / D2R / 1.5)));
        pts.push(...(i ? seg.slice(1) : seg));
      }
      pts = pts.map((v) => v.multiplyScalar(1.006));
    }
    if (pts.length < 2) pts.push(pts[0].clone().multiplyScalar(1.001));
    const curve = new THREE.CatmullRomCurve3(pts, false, "centripetal");
    const mat = new THREE.MeshBasicMaterial({ color: MODE_COLOR[mode], transparent: true, opacity: 0.32, depthWrite: false });
    let obj;
    if (mode === "legend" || mode === "idea") {
      obj = new THREE.Group();
      for (let i = 0; i < 22; i++) obj.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([curve.getPointAt(i / 22), curve.getPointAt((i + 0.5) / 22)]), 2, 0.004, 6, false), mat));
    } else obj = new THREE.Mesh(new THREE.TubeGeometry(curve, Math.min(600, pts.length * 4), 0.0042, 6, false), mat);
    globe.add(obj);
    routes.push({ e, mode, curve, obj, mat, icon: e.to === "tea-horse-road" ? "🐎" : MODE_ICON[mode] });
  }

  // ---------- ป้ายชื่อ HTML ----------
  const labs = [];
  let trav = null;
  function buildLabels() {
    labelsEl.innerHTML = ""; labs.length = 0;
    for (const lay in G) for (const g of G[lay]) {           // ป้ายกลุ่ม (ซูมไกล)
      const k = g.keys.find((x) => pins[x]); if (!k) continue;
      const d = document.createElement("div"); d.className = "tg-lab reg";
      d.innerHTML = `<span style="color:${g.color}">●</span> ${esc(gname(g))}`;
      d.onclick = () => select(k);
      labelsEl.appendChild(d); labs.push({ d, k, g, lay });
    }
    for (const k in pins) {                                   // ป้ายหัวข้อ (ซูมใกล้ / ที่เลือก)
      const d = document.createElement("div"); d.className = "tg-lab";
      d.textContent = `${emo(k)} ${nm(k)}`;
      d.onclick = () => select(k);
      labelsEl.appendChild(d); labs.push({ d, k, lay: k.startsWith("h:") ? "history" : "sites" });
    }
    trav = document.createElement("div"); trav.className = "tg-trav"; trav.style.display = "none"; labelsEl.appendChild(trav);
  }

  // ---------- แผงซ้าย · ชิปมือถือ · ปุ่มชั้น/ตัวกรอง ----------
  function sub(k) {
    const o = itemOf(k);
    return k.startsWith("h:") ? tx(k, "era") : `⛰ ${fmtAlt(o.alt_m, L())}`;
  }
  function buildSide() {
    $(".tg-side h2").textContent = L().title[theme];
    $(".tg-side .tg-hint").textContent = L().hint;
    const bt = data.belt && theme === "coffee" && layer === "sites"            // บอกว่าเส้นประคืออะไร
      ? `┄ ${L().belt} ${data.belt.north}°N – ${data.belt.south}°S · ` : "";
    $(".tg-credit").textContent = bt + L().credit;
    const gs = G[layer];
    $(".tg-list").innerHTML = gs.map((g, i) => `
      <div class="tg-reg" data-g="${i}">
        <button><span class="chev">▸</span><span class="dot" style="background:${g.color}"></span>${esc(gname(g))}<span class="cnt">${g.keys.length}</span></button>
        <div class="tg-items">${g.keys.map((k) => `<button class="tg-item" data-k="${k}">${esc(emo(k))} ${esc(nm(k))}<small>${esc(sub(k))}</small></button>`).join("")}</div>
      </div>`).join("");
    $(".tg-list").querySelectorAll(".tg-reg>button").forEach((b) => (b.onclick = () => {
      const box = b.parentElement, open = box.classList.contains("open");
      el.querySelectorAll(".tg-reg").forEach((x) => x.classList.toggle("open", x === box && !open));   // เปิดทีละกลุ่ม
      if (!open) select(gs[+box.dataset.g].keys.find(visible) || gs[+box.dataset.g].keys[0]);
    }));
    $(".tg-list").querySelectorAll(".tg-item").forEach((b) => (b.onclick = () => select(b.dataset.k)));
    $(".tg-chips").innerHTML = gs.map((g, i) => `<button class="tg-chip" data-g="${i}"><span class="dot" style="background:${g.color}"></span>${esc(gname(g))}</button>`).join("");
    $(".tg-chips").querySelectorAll(".tg-chip").forEach((b) => (b.onclick = () => select(gs[+b.dataset.g].keys.find(visible) || gs[+b.dataset.g].keys[0])));
    const more = $(".tg-more");
    more.hidden = !(layer === "history" && (data.words?.length || data.handwritten_diff_th?.length));
    more.textContent = L().more;
    more.onclick = showMore;
    // ปุ่มชั้น + ตัวกรองความสูง
    const lay = $(".tg-tools .lay");
    lay.innerHTML = ["history", "sites"].filter((x) => G[x].length).map((x) => `<button data-l="${x}" class="${x === layer ? "on" : ""}">${esc(L().layer[x])}</button>`).join("")
      + `<button data-act="reset">🌐 ${esc(L().reset)}</button>`
      + (more.hidden ? "" : `<button data-act="more" class="more">${esc(L().more)}</button>`);
    lay.querySelectorAll("[data-l]").forEach((b) => (b.onclick = () => setLayer(b.dataset.l)));
    const mb = lay.querySelector("[data-act=more]"); if (mb) mb.onclick = showMore;
    lay.querySelector("[data-act=reset]").onclick = () => { closeCard(); flyTo(theme === "coffee" ? 8 : 25, theme === "coffee" ? 20 : 75, Math.max(3.6, fitDist())); };
    const flt = $(".tg-tools .flt");
    flt.innerHTML = layer !== "sites" ? "" : [[null, L().all], [0, `< 1,000 ${L().m}`], [1, `1,000–1,500 ${L().m}`], [2, `> 1,500 ${L().m}`]]
      .map(([v, t]) => `<button data-b="${v}" class="${band === v ? "on" : ""}">⛰ ${esc(t)}</button>`).join("");
    flt.querySelectorAll("[data-b]").forEach((b) => (b.onclick = () => {
      band = b.dataset.b === "null" ? null : +b.dataset.b;
      if (cur && !visible(cur)) closeCard();     // ตัวกรองซ่อนหมุดที่เลือกอยู่ → ปิดการ์ดด้วย
      applyVisibility(); buildSide(); markUI();
    }));
    applyVisibility();
  }
  function applyVisibility() {
    for (const k in pins) pins[k].g.visible = visible(k);
    for (const r of routes) r.obj.visible = layer === "history";
    el.querySelectorAll(".tg-item").forEach((b) => b.classList.toggle("off", !visible(b.dataset.k)));
  }

  // ---------- การ์ดเนื้อหา ----------
  let cur = null;
  const srcList = (o) => `<div class="src"><b>${esc(L().sources)}:</b> ${(Array.isArray(o.sources) ? o.sources : [o.sources]).map((u) => `<br><a href="${esc(u)}" target="_blank" rel="noopener">${esc(u)}</a>`).join("")}</div>`;
  function renderCard() {
    const o = itemOf(cur); if (!o) return;
    const g = groupOf[cur];
    const tabs = g ? g.keys.map((k) => `<button class="tg-tab${k === cur ? " on" : ""}" data-k="${k}">${esc(emo(k))} ${esc(nm(k))}</button>`).join("") : "";
    let body;
    if (cur.startsWith("h:")) {
      const ins = incoming(o.id);
      const how = ins.map((e) => `<div class="how"><b>${esc(L().how)} · ${esc(L().from)} ${esc(emo("h:" + e.from))} ${esc(nm("h:" + e.from))}</b>
          ${e.to === "tea-horse-road" ? "🐎" : MODE_ICON[e.mode] || ""} ${esc(L().mode[e.mode] || "")} — ${esc(etx(e))}</div>`).join("") || `<div class="how">🌱 ${esc(L().origin)}</div>`;
      body = `<div class="era">${esc(tx(cur, "era"))}</div>
        <div class="meta"><span class="pill">${esc(L().conf[o.confidence] || o.confidence)}</span><span class="pill">📍 ${esc(tx(cur, "place"))}</span></div>${how}`;
    } else {
      body = `<div class="era">⛰ ${esc(L().alt)} ${esc(fmtAlt(o.alt_m, L()))}</div>
        <div class="meta"><span class="pill">📍 ${esc(tx(cur, "place"))}</span><span class="pill">🌿 ${esc((o.species || []).map((s) => SPECIES_NAME[s] || s).join(", "))}</span>
        <span class="pill">🗓 ${esc(L().harvest)}: ${esc(tx(cur, "harvest"))}</span><span class="pill">${esc(L().conf[o.confidence] || o.confidence)}</span></div>`;
    }
    card.innerHTML = `<div class="tg-tabs">${tabs}</div>
      <h3>${esc(emo(cur))} ${esc(tx(cur, "name"))}</h3>${body}
      <p>${esc(tx(cur, "summary"))}</p>
      ${L().ai ? `<div class="ai">🤖 ${esc(L().ai)}</div>` : ""}
      ${srcList(o)}<div class="cr">${esc(L().credit)}</div>`;
    card.querySelectorAll(".tg-tab").forEach((b) => (b.onclick = () => select(b.dataset.k)));
  }
  function showMore() {      // 📚 ตาราง cha/te + ต่างจากโน้ตลายมือ (ชาเท่านั้น)
    cur = null; markUI(); drawOverlay([]); setRoutes(null);
    const th = lang === "th";
    const words = (data.words || []).map((w) => `<tr><td><b>${esc(w.form)}</b></td><td>${esc((w.languages || []).join(", "))}</td><td>${esc(th ? w.route_th || w.route_en : w.route_en || w.route_th)}</td></tr>`).join("");
    const diff = (data.handwritten_diff_th || []).map((t) => `<li lang="th">${esc(t)}</li>`).join("");
    card.innerHTML = `${words ? `<h3>${esc(L().words)}</h3><table><tr><th>${esc(L().wForm)}</th><th>${esc(L().wLang)}</th><th>${esc(L().wRoute)}</th></tr>${words}</table>` : ""}
      ${diff ? `<h3 style="margin-top:12px">✏️ ${esc(L().diff)} ${th ? "" : esc(L().diffNote)}</h3><ul>${diff}</ul>` : ""}
      ${srcList({ sources: [...new Set((data.words || []).flatMap((w) => w.sources || []))] })}`;
    card.classList.add("show"); card.scrollTop = 0; el.classList.add("sheet"); resize();
  }
  function closeCard() {
    card.classList.remove("show"); cur = null; markUI(); drawOverlay([]); setRoutes(null);
    el.classList.remove("sheet"); resize();
  }

  // ---------- เลือก ----------
  function markUI() {
    el.querySelectorAll(".tg-item").forEach((b) => b.classList.toggle("on", b.dataset.k === cur));
    const g = cur && groupOf[cur], gi = g ? G[layer].indexOf(g) : -1;
    el.querySelectorAll(".tg-chip").forEach((b) => b.classList.toggle("on", +b.dataset.g === gi));
    if (gi >= 0) el.querySelectorAll(".tg-reg").forEach((b) => b.classList.toggle("open", +b.dataset.g === gi));   // เลือกกลุ่มใหม่ → หุบกลุ่มเดิม
    $(".tg-head b").textContent = g ? `${gcont(g)} : ${gname(g).toUpperCase()}` : L().title[theme];
    $(".tg-head span").textContent = cur ? `${emo(cur)} ${nm(cur)}` : "";
    for (const k in pins) {
      const on = k === cur;
      pins[k].gem.scale.setScalar(on ? 1.45 : 1);
      pins[k].ring.material.opacity = on ? 0.9 : 0;
    }
  }
  function ancestors(id, seen = new Set()) {
    for (const e of incoming(id)) if (!seen.has(e)) { seen.add(e); if (e.mode !== "idea") ancestors(e.from, seen); }
    return seen;
  }
  let anim = null;
  function setRoutes(id) {
    const direct = id ? incoming(id) : [], anc = id ? ancestors(id) : new Set();
    for (const r of routes) {
      const d = direct.includes(r.e), a = anc.has(r.e);
      r.mat.opacity = id ? (d ? 1 : a ? 0.6 : 0.08) : 0.32;
      if (r.obj.geometry) r.obj.geometry.setDrawRange(0, d ? 0 : Infinity);
    }
    anim = direct.length ? { list: routes.filter((r) => direct.includes(r.e)), t0: performance.now() } : null;
    if (trav) trav.style.display = anim ? "" : "none";
  }
  let fly = null, moved = false;
  function fitDist(m = 1.12) {   // ระยะกล้องที่เห็นลูกโลกเต็มวง (จอแคบต้องถอยไกลกว่า)
    const v = (camera.fov * D2R) / 2, hz = Math.atan(Math.tan(v) * camera.aspect);
    return m / Math.sin(Math.min(v, hz));
  }
  function flyTo(lat, lon, dist) {
    if (!controls) return;
    const from = camera.position.clone(), d0 = from.length();
    fly = { a: from.clone().normalize(), b: vec(lat, lon).normalize(), d0, d1: dist ?? Math.min(Math.max(d0, 2.2), 2.8), t0: performance.now(), dur: 1300 };
    controls.autoRotate = false;
  }
  function select(k) {
    const o = itemOf(k); if (!o) return;
    const lay = k.startsWith("h:") ? "history" : "sites";
    if (lay !== layer) { layer = lay; band = null; buildSide(); buildLabels(); }
    if (!visible(k)) { band = null; buildSide(); }
    cur = k;
    el.classList.add("sheet");
    renderCard(); card.classList.add("show"); card.scrollTop = 0; resize();
    markUI();
    const g = groupOf[k];
    drawOverlay(o.geo?.countries, g?.color || HI[theme]);
    setRoutes(lay === "history" ? o.id : null);
    if (o.geo) {
      const ins = lay === "history" ? incoming(o.id).filter((e) => e.mode === "sea" || e.mode === "land" || e.mode === "local") : [];
      const far = ins.map((e) => vec(nodes[e.from].geo.lat, nodes[e.from].geo.lon).angleTo(vec(o.geo.lat, o.geo.lon))).reduce((m, x) => Math.max(m, x), 0);
      if (far > 0.9) {   // เส้นทางยาว (เช่นอ้อมแอฟริกา) → ถอยกล้อง หันไปกลางเส้นทาง
        const c = routes.find((x) => x.e === ins[0]).curve;
        const m = c.getPointAt(0).add(c.getPointAt(0.5)).add(c.getPointAt(1).multiplyScalar(2)).normalize();
        flyTo(Math.asin(m.y) / D2R, Math.atan2(-m.z, m.x) / D2R, Math.max(3.4, fitDist(0.95)));
      } else flyTo(o.geo.lat, o.geo.lon, far > 0.35 ? 2.9 : 2.5);
    }
    if (opts.onSelect) opts.onSelect(k);
  }
  function setLayer(l) {
    if (!G[l]?.length || l === layer) return;
    closeCard(); layer = l; band = null;
    buildSide(); buildLabels(); markUI(); drawOverlay([]);
    if (l === "sites" && theme === "coffee") flyTo(8, 20, Math.max(3.6, fitDist()));
  }

  // ---------- ปัดแผ่นเนื้อหาลงเพื่อปิด (มือถือ) ----------
  { let y0 = null, dy = 0;
    card.addEventListener("touchstart", (e) => { if (!el.classList.contains("narrow") || card.scrollTop > 0) return; y0 = e.touches[0].clientY; dy = 0; card.classList.add("drag"); }, { passive: true });
    card.addEventListener("touchmove", (e) => { if (y0 == null) return; dy = Math.max(0, e.touches[0].clientY - y0); card.style.transform = `translateY(${dy}px)`; }, { passive: true });
    card.addEventListener("touchend", () => { if (y0 == null) return; card.classList.remove("drag"); card.style.transform = ""; y0 = null; if (dy > 80) closeCard(); }); }

  // ---------- คลิกหมุด ----------
  const ray = new THREE.Raycaster(), mouse = new THREE.Vector2();
  let down = null;
  function onDown(e) { down = [e.clientX, e.clientY]; if (controls) controls.autoRotate = false; }
  function onUp(e) {
    if (!down || Math.hypot(e.clientX - down[0], e.clientY - down[1]) > 5) return (down = null);
    down = null;
    const rc = renderer.domElement.getBoundingClientRect();
    mouse.set(((e.clientX - rc.left) / rc.width) * 2 - 1, -((e.clientY - rc.top) / rc.height) * 2 + 1);
    ray.setFromCamera(mouse, camera);
    const hit = ray.intersectObjects(Object.values(pins).filter((p) => p.g.visible).flatMap((p) => [p.gem, p.stick]), false)[0];
    if (hit) select(hit.object.userData.key);
    else if (card.classList.contains("show")) closeCard();   // คลิกที่ว่างบนลูกโลก = ปิดการ์ด (ไม่มีปุ่ม ✕)
  }

  // ---------- ขนาด / วาด ----------
  function resize() {
    const narrow = el.clientWidth < 700;
    el.classList.toggle("narrow", narrow);
    el.classList.toggle("touch", narrow || TOUCH);
    if (!renderer) return;
    const w = stage.clientWidth || 1, h = stage.clientHeight || 1;
    renderer.setSize(w, h, false); camera.aspect = w / h;
    const open = card.classList.contains("show");   // การ์ดเปิด: จอกว้างเลื่อนลูกโลกไปซ้าย · จอแคบเลื่อนขึ้น
    const offX = !narrow && open ? Math.min(card.offsetWidth + 16, w * 0.45) / 2 : 0;
    const offY = narrow && open ? Math.min(card.offsetHeight, h * 0.75) / 2 : 0;
    if (offX || offY) camera.setViewOffset(w, h, offX, offY, w, h); else camera.clearViewOffset();
    camera.updateProjectionMatrix();
    if (controls) controls.maxDistance = Math.max(4.2, fitDist(1.3));
    if (!cur && !moved && !fly) camera.position.setLength(Math.max(3.3, fitDist()));
  }
  const tmp = new THREE.Vector3();
  let pinScale = 1;
  function placeLabels() {
    const w = stage.clientWidth, h = stage.clientHeight, cd = camera.position.length(), cdir = camera.position.clone().normalize();
    const close = cd < 2.45, placed = [];
    const a0 = stage.getBoundingClientRect();
    for (const sel of [".tg-head", ".tg-tools"]) {     // ห้ามป้ายทับหัวเรื่อง/ปุ่ม
      const b = $(sel).getBoundingClientRect();
      if (b.width) placed.push([b.left - a0.left - 6, b.top - a0.top - 4, b.right - a0.left + 6, b.bottom - a0.top + 4]);
    }
    const order = labs.slice().sort((x, y) => (y.k === cur && !y.g) - (x.k === cur && !x.g) || !!x.g - !!y.g);
    for (const o of order) {
      const p = pins[o.k];
      const isOn = !o.g && o.k === cur;
      const show = p && o.lay === layer && (o.g ? !close && !(cur && groupOf[cur] === o.g) && o.g.keys.some(visible) : (close || isOn) && visible(o.k))
        && p.p.clone().normalize().dot(cdir) > 1 / cd + 0.05;
      if (!show) { o.d.style.display = "none"; continue; }
      tmp.copy(p.p).multiplyScalar(1 + (p.h + 0.05) * pinScale * (isOn ? 1.3 : 1)).applyMatrix4(globe.matrixWorld).project(camera);
      o.d.style.display = "";
      o.d.classList.toggle("on", isOn);
      const ow = o.d.offsetWidth, oh = o.d.offsetHeight;
      const x = ((tmp.x + 1) / 2) * w, y0 = ((1 - tmp.y) / 2) * h;
      let y = y0, ok = false;
      for (let k = 0; k < 4 && !ok; k++, y -= oh + 3) {
        const r = [x - ow / 2 - 2, y - 30 - oh, x + ow / 2 + 2, y - 30];
        ok = !placed.some((q) => r[0] < q[2] && r[2] > q[0] && r[1] < q[3] && r[3] > q[1]);
        if (ok) placed.push(r);
      }
      if (!ok && !isOn) { o.d.style.display = "none"; continue; }
      y = ok ? y + oh + 3 : y0;   // ที่เลือกแต่ไม่มีที่ว่าง → วางตำแหน่งเดิมเหนือหมุด
      o.d.style.left = x + "px"; o.d.style.top = y + "px";
    }
  }
  let raf = 0, alive = true;
  function frame(now) { if (!alive) return; raf = requestAnimationFrame(frame); step(now); }
  function step(now) {
    if (!alive || !renderer) return;
    if (fly) {
      const t = Math.min(1, (now - fly.t0) / fly.dur), k = ease(t);
      const ang = fly.a.angleTo(fly.b), s = Math.sin(ang) || 1;
      const dir = ang < 1e-6 ? fly.b.clone() : fly.a.clone().multiplyScalar(Math.sin((1 - k) * ang) / s).add(fly.b.clone().multiplyScalar(Math.sin(k * ang) / s));
      camera.position.copy(dir.multiplyScalar(fly.d0 + (fly.d1 - fly.d0) * k));
      camera.lookAt(0, 0, 0);
      if (t >= 1) fly = null;
    }
    if (controls) controls.update();
    pinScale = Math.min(1.1, Math.max(0.42, (camera.position.length() - 1) / 2.1));
    for (const k in pins) pins[k].g.scale.setScalar(pinScale);
    if (anim) {   // เส้นทางที่เลือก: วาดค่อย ๆ ยาวขึ้น แล้วไอคอนเรือ/อูฐวิ่งตามเส้น
      const t = Math.max(0, (now - anim.t0) / 2200);
      for (const r of anim.list) if (r.obj.geometry) r.obj.geometry.setDrawRange(0, Math.floor(Math.min(1, t) * r.obj.geometry.index.count / 6) * 6);
      const r = anim.list.find((x) => x.mode !== "idea" && x.mode !== "legend") || anim.list[0];
      const u = t < 1 ? t : ((t - 1) * 0.45) % 1;
      tmp.copy(r.curve.getPointAt(Math.min(0.999, u)));
      const vis = tmp.clone().normalize().dot(camera.position.clone().normalize()) > 1 / camera.position.length();
      tmp.applyMatrix4(globe.matrixWorld).project(camera);
      trav.textContent = r.icon; trav.style.display = vis ? "" : "none";
      trav.style.left = ((tmp.x + 1) / 2) * stage.clientWidth + "px";
      trav.style.top = ((1 - tmp.y) / 2) * stage.clientHeight + "px";
    }
    if (cur && pins[cur]) { const s = 1 + 0.35 * Math.sin(now / 260); pins[cur].ring.scale.setScalar(s); pins[cur].ring.material.opacity = 0.9 - (s - 1) * 1.4; }
    renderer.render(scene, camera);
    placeLabels();
  }
  function noGL() {
    if (stage.querySelector(".tg-nogl")) return;
    const d = document.createElement("div"); d.className = "tg-nogl"; d.textContent = L().noGL; stage.appendChild(d);
  }

  buildSide(); buildLabels(); markUI(); drawOverlay([]);
  if (renderer) {
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    stage.prepend(renderer.domElement);
    renderer.domElement.addEventListener("webglcontextlost", (e) => { e.preventDefault(); cancelAnimationFrame(raf); renderer.domElement.style.display = "none"; noGL(); });
    controls = new OrbitControls(camera, renderer.domElement);
    Object.assign(controls, { enablePan: false, enableDamping: true, dampingFactor: 0.08, rotateSpeed: 0.45, zoomSpeed: 0.7,
      minDistance: 1.45, maxDistance: 4.2, autoRotate: true, autoRotateSpeed: 0.35 });
    controls.addEventListener("start", () => { fly = null; moved = true; controls.autoRotate = false; });
    renderer.domElement.addEventListener("pointerdown", onDown);
    renderer.domElement.addEventListener("pointerup", onUp);
    raf = requestAnimationFrame(frame);
  } else noGL();
  const ro = new ResizeObserver(resize); ro.observe(el); resize();

  return {
    select, setLayer,
    _step: (ms) => step(ms ?? performance.now()),   // ทดสอบ/ถ่ายภาพ (หน้าต่างนอกจอไม่ยิง requestAnimationFrame)
    setLang(l) { lang = T[l] ? l : "en"; buildSide(); buildLabels(); markUI(); if (cur) renderCard(); },
    destroy() {    // คืนหน่วยความจำ GPU ทั้งหมด (เปิด-ปิดซ้ำได้ไม่รั่ว)
      alive = false; cancelAnimationFrame(raf); ro.disconnect();
      if (controls) controls.dispose();
      scene.traverse((o) => {
        o.geometry?.dispose?.();
        for (const m of [].concat(o.material || [])) { m.map?.dispose?.(); m.dispose?.(); }
      });
      overTex.dispose(); oc.width = oc.height = 0;
      if (renderer) { renderer.dispose(); renderer.forceContextLoss?.(); }
      root.innerHTML = "";
    },
  };
}
