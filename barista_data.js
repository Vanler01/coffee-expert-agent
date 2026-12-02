// สร้างอัตโนมัติจาก make_barista_data.py — ห้ามแก้ด้วยมือ
window.BARISTA_DATA = {
 "default_sla_s": 300,
 "image_base": "https://vanler01.k14v1999.workers.dev/",
 "menus": [
  {
   "aliases": [
    "aeropress",
    "aero press",
    "แอโรเพรส",
    "แอโร่เพรส",
    "แอร์โรเพรส",
    "แอโรเพรสส์"
   ],
   "batch": false,
   "en": "AeroPress",
   "group": "brew",
   "id": "aeropress",
   "image": {
    "credit": "Craft Coffee Spot",
    "file": "img/menu-aeropress.webp",
    "license": "CC BY 2.0"
   },
   "mix": [
    "none"
   ],
   "prep_s": 180,
   "recipe_en": "~15–18 g coffee, ~200–250 ml water, steep 1–2 min, then press through a paper filter.",
   "recipe_th": "กาแฟ ~15–18 กรัม น้ำ ~200–250 ml แช่ 1–2 นาที แล้วกดผ่านกระดาษกรอง",
   "temp": "hot",
   "th": "แอโรเพรส"
  },
  {
   "aliases": [
    "affogato",
    "afogato",
    "อัฟโฟกาโต้",
    "อัฟโฟกาโต",
    "อาโฟกาโต้",
    "แอฟโฟกาโต้"
   ],
   "batch": false,
   "en": "Affogato",
   "group": "niche",
   "id": "affogato",
   "image": {
    "credit": "Ewan Munro",
    "file": "img/menu-affogato.webp",
    "license": "CC BY-SA 2.0"
   },
   "mix": [
    "ice-cream"
   ],
   "prep_s": 75,
   "recipe_en": "A scoop of vanilla gelato or ice cream drowned in a hot espresso shot.",
   "recipe_th": "ไอศกรีมวานิลลา/เจลาโต 1 สกู๊ป ราดด้วยเอสเปรสโซร้อน 1 ช็อต",
   "temp": "hot",
   "th": "อัฟโฟกาโต้"
  },
  {
   "aliases": [
    "americano",
    "caffe americano",
    "caffè americano",
    "อเมริกาโน่",
    "อเมริกาโน",
    "อเมริกันโน่",
    "อเมริกาโน่เย็น",
    "อเมริกาโน่ร้อน",
    "iced americano",
    "อเมกาโน่",
    "อเมริกาโน้",
    "อเมฯ",
    "อเมร",
    "กาแฟดำ",
    "black coffee"
   ],
   "batch": false,
   "en": "Americano",
   "group": "classic",
   "id": "americano",
   "image": {
    "credit": "Sameer.siddhanti",
    "file": "img/menu-americano.webp",
    "license": "Public domain"
   },
   "mix": [
    "none"
   ],
   "prep_s": 75,
   "recipe_en": "1–2 espresso shots topped up with hot water (or over ice), roughly 1:3–1:5.",
   "recipe_th": "เอสเปรสโซ 1–2 ช็อต แล้วเติมน้ำร้อน (หรือใส่น้ำแข็ง) ประมาณ 1:3–1:5",
   "temp": "both",
   "th": "อเมริกาโน่"
  },
  {
   "aliases": [
    "bicerin",
    "บิเชอริน",
    "บิเซริน",
    "บิเชริน"
   ],
   "batch": false,
   "en": "Bicerin",
   "group": "niche",
   "id": "bicerin",
   "image": {
    "credit": "Takeaway",
    "file": "img/menu-bicerin.webp",
    "license": "CC BY-SA 4.0"
   },
   "mix": [
    "chocolate",
    "milk",
    "cream"
   ],
   "prep_s": 150,
   "recipe_en": "A layered Turin drink: thick drinking chocolate + espresso + milk cream in a small glass, not stirred.",
   "recipe_th": "เครื่องดื่มเป็นชั้นจากตูริน: ช็อกโกแลตร้อนข้น + เอสเปรสโซ + ครีมนม ในแก้วเล็ก ไม่คน",
   "temp": "hot",
   "th": "บิเชอริน"
  },
  {
   "aliases": [
    "breve",
    "caffe breve",
    "caffè breve",
    "breve latte",
    "เบรเว",
    "เบรฟ",
    "เบรเว่"
   ],
   "batch": false,
   "en": "Caffè breve",
   "group": "classic",
   "id": "breve",
   "image": null,
   "mix": [
    "milk",
    "cream"
   ],
   "prep_s": 120,
   "recipe_en": "Espresso with steamed half-and-half (milk and cream).",
   "recipe_th": "เอสเปรสโซ + ฮาล์ฟแอนด์ฮาล์ฟ (นมผสมครีม) สตีมจนเป็นฟอง",
   "temp": "hot",
   "th": "เบรเว (ลาเต้ครีม)"
  },
  {
   "aliases": [
    "ca phe sua da",
    "cà phê sữa đá",
    "vietnamese iced coffee",
    "vietnamese coffee",
    "กาแฟเวียดนาม",
    "กาแฟเวียดนามเย็น",
    "ก่าเฟ่ซัวด๊า",
    "กาแฟนมข้นเวียดนาม"
   ],
   "batch": false,
   "en": "Vietnamese iced coffee (cà phê sữa đá)",
   "group": "fancy",
   "id": "ca-phe-sua-da",
   "image": {
    "credit": "Mike Verdone",
    "file": "img/menu-ca-phe-sua-da.webp",
    "license": "Public domain"
   },
   "mix": [
    "condensed-milk"
   ],
   "prep_s": 300,
   "recipe_en": "Phin-brewed coffee dripped onto ~2–3 tbsp sweetened condensed milk, stirred and poured over ice.",
   "recipe_th": "ดริปกาแฟด้วยฟินลงบนนมข้นหวาน ~2–3 ช้อนโต๊ะ คนให้เข้ากัน แล้วเทลงแก้วน้ำแข็ง",
   "temp": "iced",
   "th": "กาแฟเวียดนามเย็น (ก่าเฟ่ซัวด๊า)"
  },
  {
   "aliases": [
    "cafe de olla",
    "café de olla",
    "mexican coffee",
    "กาเฟเดโอยา",
    "คาเฟ่เดโอย่า",
    "กาแฟเม็กซิกัน"
   ],
   "batch": false,
   "en": "Café de olla",
   "group": "niche",
   "id": "cafe-de-olla",
   "image": {
    "credit": "Luisalvaz",
    "file": "img/menu-cafe-de-olla.webp",
    "license": "CC BY-SA 3.0"
   },
   "mix": [
    "spice",
    "sugar"
   ],
   "prep_s": 420,
   "recipe_en": "Coarse coffee simmered in a clay pot with cinnamon and piloncillo sugar, then strained.",
   "recipe_th": "ต้มกาแฟบดหยาบในหม้อดินกับอบเชยและน้ำตาลปีลอนซีโย (piloncillo) แล้วกรองเสิร์ฟ",
   "temp": "hot",
   "th": "กาเฟเดโอยา (กาแฟเม็กซิกัน)"
  },
  {
   "aliases": [
    "cappuccino",
    "capuccino",
    "cappucino",
    "kapuchino",
    "คาปูชิโน่",
    "คาปูชิโน",
    "คาปู",
    "คาปูชิโน่ร้อน"
   ],
   "batch": false,
   "en": "Cappuccino (hot)",
   "group": "classic",
   "id": "cappuccino",
   "image": {
    "credit": "Vee Satayamas",
    "file": "img/menu-cappuccino.webp",
    "license": "CC BY 2.0"
   },
   "mix": [
    "milk"
   ],
   "prep_s": 120,
   "recipe_en": "1–2 espresso shots + steamed milk + thick foam, about 1:1:1 in a ~150–180 ml cup.",
   "recipe_th": "เอสเปรสโซ 1–2 ช็อต + นมสตีม + ฟองนมหนา สัดส่วน ~1:1:1 ถ้วย ~150–180 ml",
   "temp": "hot",
   "th": "คาปูชิโน่ (ร้อน)"
  },
  {
   "aliases": [
    "cha manao",
    "thai lime tea",
    "thai lemon tea",
    "thai iced lime tea",
    "lime tea",
    "ชามะนาว",
    "ชามะนาวเย็น",
    "ชาดำมะนาว",
    "ชามะนาวไทย"
   ],
   "batch": false,
   "en": "Thai Lime Tea (Cha Manao)",
   "group": "tea",
   "id": "cha-manao",
   "image": null,
   "mix": [
    "tea",
    "citrus",
    "sugar"
   ],
   "prep_s": 75,
   "recipe_en": "120 ml strongly brewed black tea + 20 ml sugar syrup + 20 ml lime juice over a full glass of ice, no milk, optional mint (typical café build, adjustable).",
   "recipe_th": "ชาดำชงเข้ม 120 ml + น้ำเชื่อม 20 ml + น้ำมะนาว 20 ml เทบนน้ำแข็งเต็มแก้ว ไม่ใส่นม อาจเพิ่มใบสะระแหน่ (สูตรร้านโดยประมาณ ปรับได้)",
   "temp": "iced",
   "th": "ชามะนาว"
  },
  {
   "aliases": [
    "clever dripper",
    "เคลฟเวอร์",
    "เคลเวอร์",
    "เคลฟเวอร์ดริปเปอร์",
    "เคลเวอร์ดริปเปอร์"
   ],
   "batch": false,
   "en": "Clever Dripper",
   "group": "brew",
   "id": "clever-dripper",
   "image": {
    "credit": "Clever-NikkyH",
    "file": "img/menu-clever-dripper.webp",
    "license": "CC BY-SA 4.0"
   },
   "mix": [
    "none"
   ],
   "prep_s": 300,
   "recipe_en": "Steep 15 g coffee in 250 ml water (~1:16–1:17) for ~4 min, then set on a cup to open the valve and drain through paper.",
   "recipe_th": "แช่กาแฟ 15 กรัมกับน้ำ 250 ml (~1:16–1:17) ราว 4 นาที แล้ววางบนแก้วให้วาล์วเปิดกรองผ่านกระดาษ",
   "temp": "hot",
   "th": "เคลฟเวอร์ดริปเปอร์"
  },
  {
   "aliases": [
    "coco espresso",
    "coconut espresso",
    "coconut water espresso",
    "coconut americano",
    "coco americano",
    "โคโค่เอสเปรสโซ",
    "เอสเปรสโซมะพร้าว",
    "กาแฟน้ำมะพร้าว",
    "อเมริกาโน่น้ำมะพร้าว",
    "เอสเปรสโซน้ำมะพร้าว"
   ],
   "batch": false,
   "en": "Coco espresso (espresso + coconut water)",
   "group": "fancy",
   "id": "coco-espresso",
   "image": null,
   "mix": [
    "coconut"
   ],
   "prep_s": 75,
   "recipe_en": "Ice + ~150–200 ml coconut water with a double espresso poured on top in layers.",
   "recipe_th": "น้ำแข็ง + น้ำมะพร้าว ~150–200 ml แล้วรินเอสเปรสโซช็อตคู่ลงด้านบนให้เป็นชั้น",
   "temp": "iced",
   "th": "โคโค่เอสเปรสโซ (น้ำมะพร้าว + เอสเปรสโซ)"
  },
  {
   "aliases": [
    "cold brew",
    "coldbrew",
    "cold-brew",
    "โคลด์บรูว์",
    "โคลบรู",
    "โคลด์บรู",
    "สกัดเย็น",
    "กาแฟสกัดเย็น"
   ],
   "batch": true,
   "en": "Cold brew",
   "group": "brew",
   "id": "cold-brew",
   "image": {
    "credit": "Roland Tanglao",
    "file": "img/menu-cold-brew.webp",
    "license": "CC0"
   },
   "mix": [
    "none"
   ],
   "prep_s": 30,
   "recipe_en": "Coarse grounds steeped in cold or room-temperature water 12–24 h as a ~1:4–1:8 concentrate, then filtered and diluted.",
   "recipe_th": "บดหยาบ แช่น้ำเย็นหรืออุณหภูมิห้อง 12–24 ชั่วโมง ทำหัวเชื้อ ~1:4–1:8 แล้วกรองและเจือจาง",
   "temp": "iced",
   "th": "โคลด์บรูว์ (สกัดเย็น)"
  },
  {
   "aliases": [
    "cold drip",
    "kyoto drip",
    "kyoto style",
    "dutch coffee",
    "slow drip",
    "โคลด์ดริป",
    "โคลดริป",
    "เกียวโตดริป",
    "ดัตช์คอฟฟี่",
    "สกัดเย็นแบบหยด"
   ],
   "batch": true,
   "en": "Cold drip (Kyoto / Dutch)",
   "group": "brew",
   "id": "cold-drip",
   "image": {
    "credit": "Misaochan",
    "file": "img/menu-cold-drip.webp",
    "license": "CC BY-SA 3.0"
   },
   "mix": [
    "none"
   ],
   "prep_s": 30,
   "recipe_en": "Ice water dripped slowly (~1 drop/s) through ground coffee in a drip tower over 3–12 hours.",
   "recipe_th": "หยดน้ำเย็นจัด/น้ำแข็งทีละหยด (~1 หยด/วินาที) ผ่านกาแฟบดในหอหยด ใช้เวลา 3–12 ชั่วโมง",
   "temp": "iced",
   "th": "โคลด์ดริป (เกียวโต/ดัตช์)"
  },
  {
   "aliases": [
    "cortado",
    "คอร์ตาโด",
    "คอร์ทาโด้",
    "คอทาโด้",
    "คอร์ตาโด้"
   ],
   "batch": false,
   "en": "Cortado",
   "group": "classic",
   "id": "cortado",
   "image": {
    "credit": "Charles Haynes",
    "file": "img/menu-cortado.webp",
    "license": "CC BY-SA 2.0"
   },
   "mix": [
    "milk"
   ],
   "prep_s": 105,
   "recipe_en": "Espresso cut with an equal amount of lightly textured steamed milk (~1:1).",
   "recipe_th": "เอสเปรสโซ + นมสตีมที่ฟองน้อย สัดส่วน ~1:1",
   "temp": "hot",
   "th": "คอร์ตาโด"
  },
  {
   "aliases": [
    "dalgona",
    "dalgona coffee",
    "whipped coffee",
    "ดัลโกน่า",
    "ดัลโกนา",
    "กาแฟดัลโกน่า",
    "กาแฟตีฟอง"
   ],
   "batch": false,
   "en": "Dalgona coffee",
   "group": "fancy",
   "id": "dalgona",
   "image": {
    "credit": "Wikieditkid",
    "file": "img/menu-dalgona.webp",
    "license": "CC BY-SA 4.0"
   },
   "mix": [
    "milk",
    "sugar"
   ],
   "prep_s": 180,
   "recipe_en": "Instant coffee, sugar and hot water 1:1:1 whipped to a thick foam, spooned over cold milk and ice.",
   "recipe_th": "กาแฟสำเร็จรูป : น้ำตาล : น้ำร้อน 1:1:1 ตีจนเป็นครีมฟู แล้วโปะบนนมเย็นกับน้ำแข็ง",
   "temp": "iced",
   "th": "ดัลโกน่า"
  },
  {
   "aliases": [
    "dirty coffee",
    "dirty latte",
    "เดอร์ตี้",
    "เดอร์ตี้คอฟฟี่",
    "เดิร์ตตี้",
    "เดอร์ตี้กาแฟ"
   ],
   "batch": false,
   "en": "Dirty coffee",
   "group": "niche",
   "id": "dirty-coffee",
   "image": {
    "credit": "Suginami",
    "file": "img/menu-dirty-coffee.webp",
    "license": "CC BY-SA 4.0"
   },
   "mix": [
    "milk"
   ],
   "prep_s": 75,
   "recipe_en": "A hot double ristretto poured over very cold milk with no ice, about 1:2 coffee to milk.",
   "recipe_th": "ริสเตรตโตช็อตคู่ร้อน ราดลงบนนมเย็นจัดโดยไม่ใส่น้ำแข็ง สัดส่วนกาแฟ:นม ~1:2",
   "temp": "iced",
   "th": "เดอร์ตี้คอฟฟี่"
  },
  {
   "aliases": [
    "doppio",
    "double shot",
    "double espresso",
    "ดอปปิโอ",
    "ดอปปิโอ้",
    "ช็อตคู่",
    "เอสเปรสโซช็อตคู่",
    "ดับเบิ้ลช็อต",
    "ดับเบิ้ลเอสเปรสโซ่",
    "ดับเบิ้ลเอสเปรสโซ",
    "ดับเบิ้ล เอสเปรสโซ่"
   ],
   "batch": false,
   "en": "Doppio (double shot)",
   "group": "classic",
   "id": "doppio",
   "image": {
    "credit": "Osman Bas",
    "file": "img/menu-doppio.webp",
    "license": "CC BY 2.0"
   },
   "mix": [
    "none"
   ],
   "prep_s": 60,
   "recipe_en": "A double espresso, ~14–20 g coffee for ~60 ml.",
   "recipe_th": "เอสเปรสโซช็อตคู่ ใช้กาแฟ ~14–20 กรัม ได้ ~60 ml",
   "temp": "hot",
   "th": "ดอปปิโอ (ช็อตคู่)"
  },
  {
   "aliases": [
    "earl grey",
    "earl grey tea",
    "hot earl grey",
    "เอิร์ลเกรย์",
    "เอิร์ลเกรย",
    "เอิร์ลเกรย์ร้อน",
    "ชาเอิร์ลเกรย์"
   ],
   "batch": false,
   "en": "Earl Grey Tea",
   "group": "tea",
   "id": "earl-grey",
   "image": null,
   "mix": [
    "none"
   ],
   "prep_s": 240,
   "recipe_en": "1 rounded teaspoon (or 1 bag) Earl Grey + 240 ml water at 90–98 °C, steep 3–4 min, remove leaves; add milk afterwards if wanted.",
   "recipe_th": "ใบเอิร์ลเกรย์ 1 ช้อนชาพูน (หรือ 1 ถุง) + น้ำ 240 ml ที่ 90–98 °C แช่ 3–4 นาที ยกใบออก เติมนมทีหลังถ้าต้องการ",
   "temp": "hot",
   "th": "ชาเอิร์ลเกรย์"
  },
  {
   "aliases": [
    "egg coffee",
    "ca phe trung",
    "cà phê trứng",
    "vietnamese egg coffee",
    "กาแฟไข่",
    "กาแฟไข่เวียดนาม",
    "ก่าเฟ่จึ๋ง",
    "คาเฟ่จุง"
   ],
   "batch": false,
   "en": "Egg coffee (cà phê trứng)",
   "group": "fancy",
   "id": "egg-coffee",
   "image": {
    "credit": "travel oriented",
    "file": "img/menu-egg-coffee.webp",
    "license": "CC BY-SA 2.0"
   },
   "mix": [
    "egg",
    "condensed-milk",
    "sugar"
   ],
   "prep_s": 420,
   "recipe_en": "Egg yolk whipped with sweetened condensed milk into a custard-like cream, spooned over strong phin-brewed coffee.",
   "recipe_th": "ตีไข่แดงกับนมข้นหวานจนขึ้นฟูเป็นครีม แล้วโปะบนกาแฟเข้มที่ดริปด้วยฟิน",
   "temp": "both",
   "th": "กาแฟไข่เวียดนาม (ก่าเฟ่จึ๋ง)"
  },
  {
   "aliases": [
    "espresso",
    "expresso",
    "เอสเปรสโซ",
    "เอสเปรสโซ่",
    "เอสเพรสโซ",
    "เอ็กซ์เพรสโซ่",
    "ช็อตกาแฟ"
   ],
   "batch": false,
   "en": "Espresso",
   "group": "classic",
   "id": "espresso",
   "image": {
    "credit": "Lemone",
    "file": "img/menu-espresso.webp",
    "license": "CC BY-SA 4.0"
   },
   "mix": [
    "none"
   ],
   "prep_s": 60,
   "recipe_en": "Extracted at ~9 bar, ~1:2 coffee-to-beverage ratio in 25–30 s; single ~30 ml, double ~60 ml.",
   "recipe_th": "สกัดด้วยแรงดัน ~9 บาร์ อัตรากาแฟต่อน้ำกาแฟ ~1:2 ใน 25–30 วินาที ช็อตเดี่ยว ~30 ml ช็อตคู่ ~60 ml",
   "temp": "hot",
   "th": "เอสเปรสโซ"
  },
  {
   "aliases": [
    "espresso con panna",
    "con panna",
    "เอสเปรสโซคอนพันนา",
    "คอนพันนา",
    "คอนแพนนา"
   ],
   "batch": false,
   "en": "Espresso con panna",
   "group": "niche",
   "id": "espresso-con-panna",
   "image": {
    "credit": "Xipirho",
    "file": "img/menu-espresso-con-panna.webp",
    "license": "Public domain"
   },
   "mix": [
    "cream"
   ],
   "prep_s": 75,
   "recipe_en": "1–2 espresso shots topped with whipped cream.",
   "recipe_th": "เอสเปรสโซ 1–2 ช็อต โปะวิปครีม",
   "temp": "hot",
   "th": "เอสเปรสโซคอนพันนา"
  },
  {
   "aliases": [
    "espresso romano",
    "เอสเปรสโซโรมาโน",
    "โรมาโน",
    "เอสเปรสโซเลมอน"
   ],
   "batch": false,
   "en": "Espresso Romano",
   "group": "niche",
   "id": "espresso-romano",
   "image": null,
   "mix": [
    "citrus"
   ],
   "prep_s": 70,
   "recipe_en": "A single espresso served with a slice or twist of lemon on the rim.",
   "recipe_th": "เอสเปรสโซ 1 ช็อต เสิร์ฟพร้อมเลมอนฝานหรือผิวเลมอนที่ขอบถ้วย",
   "temp": "hot",
   "th": "เอสเปรสโซโรมาโน (เลมอน)"
  },
  {
   "aliases": [
    "espresso tonic",
    "espresso and tonic",
    "coffee tonic",
    "เอสเปรสโซโทนิก",
    "เอสเปรสโซ่โทนิค",
    "เอสเปรสโซโทนิค",
    "กาแฟโทนิค",
    "โทนิคกาแฟ"
   ],
   "batch": false,
   "en": "Espresso tonic",
   "group": "fancy",
   "id": "espresso-tonic",
   "image": {
    "credit": "Tail furry",
    "file": "img/menu-espresso-tonic.webp",
    "license": "CC BY-SA 4.0"
   },
   "mix": [
    "tonic"
   ],
   "prep_s": 75,
   "recipe_en": "Ice + ~100–150 ml tonic water, with a double espresso poured on top.",
   "recipe_th": "น้ำแข็ง + โทนิก ~100–150 ml แล้วรินเอสเปรสโซช็อตคู่ลงด้านบน",
   "temp": "iced",
   "th": "เอสเปรสโซโทนิก"
  },
  {
   "aliases": [
    "flat white",
    "flatwhite",
    "แฟลตไวท์",
    "แฟลทไวท์",
    "แฟล็ตไวท์"
   ],
   "batch": false,
   "en": "Flat white",
   "group": "classic",
   "id": "flat-white",
   "image": {
    "credit": "GeorgeMichaelFarewell",
    "file": "img/menu-flat-white.webp",
    "license": "CC BY-SA 4.0"
   },
   "mix": [
    "milk"
   ],
   "prep_s": 120,
   "recipe_en": "A double espresso or ristretto + steamed milk with a thin microfoam, in a ~150–180 ml cup.",
   "recipe_th": "เอสเปรสโซหรือริสเตรตโตช็อตคู่ + นมสตีมเนื้อไมโครโฟมบาง ๆ ถ้วย ~150–180 ml",
   "temp": "hot",
   "th": "แฟลตไวท์"
  },
  {
   "aliases": [
    "freddo cappuccino",
    "freddo capuccino",
    "เฟรดโด้คาปูชิโน่",
    "เฟรดโด้คาปูชิโน",
    "เฟรดโด้คาปู"
   ],
   "batch": false,
   "en": "Freddo cappuccino",
   "group": "niche",
   "id": "freddo-cappuccino",
   "image": {
    "credit": "Andy Li",
    "file": "img/menu-freddo-cappuccino.webp",
    "license": "CC0"
   },
   "mix": [
    "milk"
   ],
   "prep_s": 120,
   "recipe_en": "A freddo espresso topped with cold frothed milk (afrogala).",
   "recipe_th": "เฟรดโด้เอสเปรสโซ แล้วปิดหน้าด้วยฟองนมเย็น (afrogala)",
   "temp": "iced",
   "th": "เฟรดโด้คาปูชิโน่"
  },
  {
   "aliases": [
    "freddo espresso",
    "freddo",
    "เฟรดโด้เอสเปรสโซ",
    "เฟรดโด้",
    "เฟรดโด"
   ],
   "batch": false,
   "en": "Freddo espresso",
   "group": "niche",
   "id": "freddo-espresso",
   "image": {
    "credit": "Irini Xasiotou",
    "file": "img/menu-freddo-espresso.webp",
    "license": "CC BY-SA 4.0"
   },
   "mix": [
    "none"
   ],
   "prep_s": 90,
   "recipe_en": "A double espresso blended or shaken with ice until frothy, poured over fresh ice (sugar optional).",
   "recipe_th": "เอสเปรสโซช็อตคู่ ปั่น/เขย่ากับน้ำแข็งจนเย็นและมีฟอง แล้วเทลงแก้วน้ำแข็ง (ใส่น้ำตาลได้)",
   "temp": "iced",
   "th": "เฟรดโด้เอสเปรสโซ"
  },
  {
   "aliases": [
    "french press",
    "frenchpress",
    "cafetiere",
    "cafetière",
    "press pot",
    "เฟรนช์เพรส",
    "เฟรนช์เพรซ",
    "เฟรนเพรส"
   ],
   "batch": false,
   "en": "French press",
   "group": "brew",
   "id": "french-press",
   "image": {
    "credit": "KoeppiK",
    "file": "img/menu-french-press.webp",
    "license": "CC BY-SA 4.0"
   },
   "mix": [
    "none"
   ],
   "prep_s": 300,
   "recipe_en": "Coarse grind, ~1:12–1:15, steep ~4 min, then press the metal filter.",
   "recipe_th": "บดหยาบ อัตรา ~1:12–1:15 แช่ ~4 นาที แล้วกดฟิลเตอร์โลหะ",
   "temp": "hot",
   "th": "เฟรนช์เพรส"
  },
  {
   "aliases": [
    "gibraltar",
    "จิบรอลตาร์",
    "ยิบรอลตาร์",
    "จิบรอลต้า"
   ],
   "batch": false,
   "en": "Gibraltar",
   "group": "classic",
   "id": "gibraltar",
   "image": {
    "credit": "Brett L.",
    "file": "img/menu-gibraltar.webp",
    "license": "CC BY-SA 2.0"
   },
   "mix": [
    "milk"
   ],
   "prep_s": 105,
   "recipe_en": "A cortado served in a ~4.5 oz (~135 ml) Gibraltar glass: double espresso + an equal amount of steamed milk.",
   "recipe_th": "คอร์ตาโดที่เสิร์ฟในแก้ว Gibraltar ขนาด ~4.5 ออนซ์ (~135 ml): เอสเปรสโซช็อตคู่ + นมสตีมปริมาณเท่ากัน",
   "temp": "hot",
   "th": "จิบรอลตาร์"
  },
  {
   "aliases": [
    "green coffee",
    "green coffee extract",
    "green coffee drink",
    "green bean coffee",
    "กาแฟเขียว",
    "สารสกัดกาแฟเขียว",
    "กาแฟดิบ",
    "เมล็ดกาแฟดิบ",
    "กาแฟสีเขียว"
   ],
   "batch": false,
   "en": "Green coffee extract drink",
   "group": "fancy",
   "id": "green-coffee-drink",
   "image": null,
   "mix": [
    "none"
   ],
   "prep_s": 60,
   "recipe_en": "Made from extract or powder of unroasted coffee beans dissolved in water or mixed into drinks; not normal coffee brewing.",
   "recipe_th": "ใช้สารสกัดหรือผงจากเมล็ดกาแฟที่ไม่ผ่านการคั่ว ละลายน้ำหรือผสมเครื่องดื่ม (ไม่ใช่การชงกาแฟปกติ)",
   "temp": "both",
   "th": "เครื่องดื่มสารสกัดกาแฟเขียว"
  },
  {
   "aliases": [
    "hojicha latte",
    "houjicha latte",
    "hojicha milk tea",
    "roasted green tea latte",
    "โฮจิฉะลาเต้",
    "โฮจิชะลาเต้",
    "โฮจิฉะนม",
    "ฮูจิฉะลาเต้",
    "โฮจิฉะลาเต้เย็น"
   ],
   "batch": false,
   "en": "Hojicha Latte",
   "group": "tea",
   "id": "hojicha-latte",
   "image": null,
   "mix": [
    "milk"
   ],
   "prep_s": 150,
   "recipe_en": "10 g hojicha leaves + 100 ml water at 100 °C, steep 30 s (stronger than Ippodo's 240 ml plain-cup recipe), add 150 ml steamed milk, or pour over ice with cold milk.",
   "recipe_th": "ใบโฮจิฉะ 10 g + น้ำ 100 ml 100 °C แช่ 30 วินาที (เข้มกว่าสูตรดื่มตรงของ Ippodo ที่ใช้น้ำ 240 ml) เติมนมนึ่ง 150 ml หรือเทเย็นบนน้ำแข็ง",
   "temp": "both",
   "th": "โฮจิฉะลาเต้"
  },
  {
   "aliases": [
    "iced cappuccino",
    "ice cappuccino",
    "คาปูชิโน่เย็น",
    "คาปูชิโนเย็น",
    "คาปูเย็น",
    "คาปูเยน"
   ],
   "batch": false,
   "en": "Iced cappuccino",
   "group": "classic",
   "id": "iced-cappuccino",
   "image": {
    "credit": "Andy Li",
    "file": "img/menu-iced-cappuccino.webp",
    "license": "CC0"
   },
   "mix": [
    "milk"
   ],
   "prep_s": 120,
   "recipe_en": "Ice + cold milk + a double espresso, topped with a thick layer of cold milk foam.",
   "recipe_th": "น้ำแข็ง + นมเย็น + เอสเปรสโซ 2 ช็อต แล้วปิดหน้าด้วยฟองนมเย็นหนา",
   "temp": "iced",
   "th": "คาปูชิโน่เย็น"
  },
  {
   "aliases": [
    "iced latte",
    "ice latte",
    "ลาเต้เย็น",
    "ลาเต้ปั่น",
    "เย็นลาเต้",
    "ละเต้เย็น",
    "ลาเต้เยน"
   ],
   "batch": false,
   "en": "Iced latte",
   "group": "classic",
   "id": "iced-latte",
   "image": {
    "credit": "Kritzolina",
    "file": "img/menu-iced-latte.webp",
    "license": "CC BY-SA 4.0"
   },
   "mix": [
    "milk"
   ],
   "prep_s": 90,
   "recipe_en": "Ice + ~150–200 ml cold milk + a double espresso poured on top.",
   "recipe_th": "น้ำแข็ง + นมเย็น ~150–200 ml + เอสเปรสโซ 2 ช็อต ราดด้านบน",
   "temp": "iced",
   "th": "ลาเต้เย็น"
  },
  {
   "aliases": [
    "iced matcha latte",
    "matcha latte iced",
    "cold matcha latte",
    "iced matcha",
    "มัทฉะลาเต้เย็น",
    "มัจฉะลาเต้เย็น",
    "มัชฉะลาเต้เย็น",
    "มัทฉะนมเย็น",
    "มัทฉะเย็น",
    "matcha iced latte",
    "iced latte matcha",
    "ลาเต้มัทฉะเย็น"
   ],
   "batch": false,
   "en": "Iced Matcha Latte",
   "group": "tea",
   "id": "iced-matcha-latte",
   "image": null,
   "mix": [
    "milk"
   ],
   "prep_s": 100,
   "recipe_en": "2 g sifted matcha + 40 ml ~80 °C water, whisk 10–15 s, pour over ice, add 150 ml cold milk.",
   "recipe_th": "มัทฉะ 2 g ร่อน + น้ำ ~80 °C 40 ml ตี 10–15 วินาที เทลงแก้วน้ำแข็ง แล้วเติมนมเย็น 150 ml",
   "temp": "iced",
   "th": "มัทฉะลาเต้เย็น"
  },
  {
   "aliases": [
    "irish coffee",
    "ไอริชคอฟฟี่",
    "ไอริช คอฟฟี่",
    "กาแฟไอริช",
    "ไอริชค็อฟฟี่"
   ],
   "batch": false,
   "en": "Irish coffee",
   "group": "niche",
   "id": "irish-coffee",
   "image": {
    "credit": "jules / stone soup",
    "file": "img/menu-irish-coffee.webp",
    "license": "CC BY 2.0"
   },
   "mix": [
    "alcohol",
    "sugar",
    "cream"
   ],
   "prep_s": 150,
   "recipe_en": "Hot black coffee + Irish whiskey + sugar, floated with lightly whipped cream.",
   "recipe_th": "กาแฟดำร้อน + ไอริชวิสกี้ + น้ำตาล แล้วลอยหน้าด้วยครีมตีพอข้น",
   "temp": "hot",
   "th": "ไอริชคอฟฟี่"
  },
  {
   "aliases": [
    "japanese iced coffee",
    "japanese iced",
    "flash brew",
    "flash chilled",
    "iced pour over",
    "iced drip",
    "ดริปเย็น",
    "ดริปน้ำแข็ง",
    "แฟลชบรูว์",
    "กาแฟเย็นแบบญี่ปุ่น"
   ],
   "batch": false,
   "en": "Japanese iced coffee (flash brew)",
   "group": "brew",
   "id": "japanese-iced",
   "image": {
    "credit": "Robijuniarta",
    "file": "img/menu-japanese-iced.webp",
    "license": "CC BY-SA 4.0"
   },
   "mix": [
    "none"
   ],
   "prep_s": 240,
   "recipe_en": "Pour-over brewed hot directly onto ice, replacing ~30–40% of the water with ice; ~1:15–1:16 overall.",
   "recipe_th": "ดริปด้วยน้ำร้อนลงบนน้ำแข็งทันที โดยแทนน้ำ ~30–40% ด้วยน้ำแข็ง อัตรารวม ~1:15–1:16",
   "temp": "iced",
   "th": "ดริปเย็นแบบญี่ปุ่น (แฟลชบรูว์)"
  },
  {
   "aliases": [
    "latte",
    "cafe latte",
    "caffe latte",
    "caffè latte",
    "hot latte",
    "ลาเต้",
    "ลาเต้ร้อน",
    "คาเฟ่ลาเต้",
    "ละเต้"
   ],
   "batch": false,
   "en": "Caffè latte (hot)",
   "group": "classic",
   "id": "latte",
   "image": {
    "credit": "B adger1",
    "file": "img/menu-latte.webp",
    "license": "CC0"
   },
   "mix": [
    "milk"
   ],
   "prep_s": 120,
   "recipe_en": "1–2 espresso shots + ~150–250 ml steamed milk + a thin (~1 cm) layer of foam.",
   "recipe_th": "เอสเปรสโซ 1–2 ช็อต + นมสตีม ~150–250 ml + ฟองนมบาง ~1 ซม.",
   "temp": "hot",
   "th": "ลาเต้ (ร้อน)"
  },
  {
   "aliases": [
    "latte macchiato",
    "latte machiato",
    "ลาเต้มัคคิอาโต้",
    "ลาเต้มัคคิอาโต",
    "คาราเมลมัคคิอาโต้",
    "caramel macchiato"
   ],
   "batch": false,
   "en": "Latte macchiato",
   "group": "classic",
   "id": "latte-macchiato",
   "image": {
    "credit": "א (Aleph)",
    "file": "img/menu-latte-macchiato.webp",
    "license": "CC BY-SA 2.5"
   },
   "mix": [
    "milk"
   ],
   "prep_s": 120,
   "recipe_en": "Steamed milk (or cold milk over ice) in a tall glass first, with espresso poured in to form layers.",
   "recipe_th": "นมสตีม (หรือนมเย็นกับน้ำแข็ง) ในแก้วสูงก่อน แล้วรินเอสเปรสโซลงไปให้เป็นชั้น",
   "temp": "both",
   "th": "ลาเต้มัคคิอาโต้"
  },
  {
   "aliases": [
    "london fog",
    "london fog latte",
    "earl grey latte",
    "earl grey london fog",
    "vanilla earl grey latte",
    "ลอนดอนฟ็อก",
    "ลอนดอนฟอก",
    "เอิร์ลเกรย์ลาเต้",
    "ลอนดอนฟ็อกลาเต้"
   ],
   "batch": false,
   "en": "London Fog (Earl Grey Latte)",
   "group": "tea",
   "id": "london-fog",
   "image": null,
   "mix": [
    "tea",
    "milk",
    "sugar"
   ],
   "prep_s": 270,
   "recipe_en": "120 ml strong Earl Grey (2 tsp leaves, steep 3–4 min) + 15 ml vanilla syrup + 120 ml steamed milk (55–65 °C).",
   "recipe_th": "ชาเอิร์ลเกรย์เข้ม 120 ml (ใบ 2 ช้อนชา แช่ 3–4 นาที) + ไซรัปวานิลลา 15 ml + นมนึ่ง 120 ml (55–65 °C)",
   "temp": "hot",
   "th": "ลอนดอนฟ็อก (เอิร์ลเกรย์ลาเต้วานิลลา)"
  },
  {
   "aliases": [
    "long black",
    "longblack",
    "ลองแบล็ก",
    "ลองแบล็ค"
   ],
   "batch": false,
   "en": "Long black",
   "group": "classic",
   "id": "long-black",
   "image": {
    "credit": "anthony_p_c",
    "file": "img/menu-long-black.webp",
    "license": "CC BY 2.0"
   },
   "mix": [
    "none"
   ],
   "prep_s": 75,
   "recipe_en": "Hot water in the cup first, then a double espresso pulled on top to keep the crema.",
   "recipe_th": "ใส่น้ำร้อนในถ้วยก่อน แล้วสกัดเอสเปรสโซช็อตคู่ลงด้านบน เพื่อรักษาครีมา",
   "temp": "hot",
   "th": "ลองแบล็ก"
  },
  {
   "aliases": [
    "lungo",
    "ลุงโก้",
    "ลุงโก",
    "ลังโก้"
   ],
   "batch": false,
   "en": "Lungo",
   "group": "classic",
   "id": "lungo",
   "image": {
    "credit": "Olga Ignatyeva",
    "file": "img/menu-lungo.webp",
    "license": "CC BY-SA 4.0"
   },
   "mix": [
    "none"
   ],
   "prep_s": 75,
   "recipe_en": "An espresso pulled long, ~1:3–1:4, roughly twice the volume of a normal shot.",
   "recipe_th": "เอสเปรสโซที่ปล่อยน้ำผ่านนานขึ้น อัตรา ~1:3–1:4 ได้ปริมาณราว 2 เท่าของช็อตปกติ",
   "temp": "hot",
   "th": "ลุงโก้"
  },
  {
   "aliases": [
    "macchiato",
    "espresso macchiato",
    "caffe macchiato",
    "caffè macchiato",
    "machiato",
    "มัคคิอาโต้",
    "มัคคิอาโต",
    "มัคคิอาโต้ร้อน"
   ],
   "batch": false,
   "en": "Caffè macchiato",
   "group": "classic",
   "id": "macchiato",
   "image": {
    "credit": "Jen Arrr",
    "file": "img/menu-macchiato.webp",
    "license": "CC BY-SA 2.0"
   },
   "mix": [
    "milk"
   ],
   "prep_s": 75,
   "recipe_en": "A single espresso 'marked' with a small dollop of milk foam.",
   "recipe_th": "เอสเปรสโซ 1 ช็อต แต้มด้วยฟองนมเล็กน้อย",
   "temp": "hot",
   "th": "มัคคิอาโต้ (เอสเปรสโซมัคคิอาโต้)"
  },
  {
   "aliases": [
    "masala chai",
    "chai",
    "chai tea",
    "indian chai",
    "indian spiced tea",
    "spiced milk tea",
    "chai latte",
    "มาซาลาชาย",
    "มาซาล่าชาย",
    "มาซาลาชา",
    "ชาอินเดีย",
    "ชาเครื่องเทศ"
   ],
   "batch": false,
   "en": "Masala Chai",
   "group": "tea",
   "id": "masala-chai",
   "image": null,
   "mix": [
    "tea",
    "milk",
    "spice",
    "sugar"
   ],
   "prep_s": 300,
   "recipe_en": "Simmer 120 ml water with 120 ml milk plus cardamom, ginger and cinnamon for 3–5 min, add 1 tsp loose Assam tea and simmer 1–2 min more, sweeten to taste, strain.",
   "recipe_th": "ต้มน้ำ 120 ml กับนม 120 ml พร้อมกระวาน ขิง อบเชย 3–5 นาที ใส่ชาอัสสัมร่วน 1 ช้อนชา ต้มต่อ 1–2 นาที ใส่น้ำตาลตามชอบ แล้วกรอง",
   "temp": "hot",
   "th": "มาซาลาชาย (ชาเครื่องเทศอินเดีย)"
  },
  {
   "aliases": [
    "matcha espresso",
    "dirty matcha",
    "matcha espresso fusion",
    "matcha coffee",
    "มัทฉะเอสเปรสโซ",
    "มัทฉะกาแฟ",
    "เดอร์ตี้มัทฉะ",
    "มัจฉะเอสเปรสโซ",
    "ชาเขียวกาแฟ",
    "มัทฉะลาเต้กาแฟ"
   ],
   "batch": false,
   "en": "Matcha espresso (dirty matcha)",
   "group": "fancy",
   "id": "matcha-espresso",
   "image": null,
   "mix": [
    "tea",
    "milk"
   ],
   "prep_s": 120,
   "recipe_en": "Matcha whisked with a little hot water + milk (and ice), with espresso poured on top in a layer.",
   "recipe_th": "มัทฉะละลายน้ำร้อนเล็กน้อย + นม (และน้ำแข็ง) แล้วรินเอสเปรสโซลงด้านบนให้เป็นชั้น",
   "temp": "both",
   "th": "มัทฉะเอสเปรสโซ (เดอร์ตี้มัทฉะ)"
  },
  {
   "aliases": [
    "matcha latte",
    "hot matcha latte",
    "macha latte",
    "matcha milk",
    "มัทฉะลาเต้",
    "มัจฉะลาเต้",
    "มัชฉะลาเต้",
    "มัทฉะลาเต้ร้อน",
    "มัทฉะนม",
    "ลาเต้มัทฉะ",
    "latte matcha",
    "ลาเต้ มัทฉะ"
   ],
   "batch": false,
   "en": "Matcha Latte",
   "group": "tea",
   "id": "matcha-latte",
   "image": null,
   "mix": [
    "milk"
   ],
   "prep_s": 120,
   "recipe_en": "2 g sifted matcha + 40 ml ~80 °C water, whisk 10–15 s, top with 180 ml steamed milk (55–65 °C); serve immediately.",
   "recipe_th": "มัทฉะ 2 g ร่อนใส่ถ้วย + น้ำ 40 ml ~80 °C ตีด้วยชะเซ็น 10–15 วินาที แล้วเติมนมนึ่ง 180 ml (55–65 °C) เสิร์ฟทันที",
   "temp": "hot",
   "th": "มัทฉะลาเต้"
  },
  {
   "aliases": [
    "mocha",
    "caffe mocha",
    "caffè mocha",
    "mochaccino",
    "มอคค่า",
    "ม็อคค่า",
    "มอคคา",
    "มอคค่าเย็น",
    "มอคค่าร้อน"
   ],
   "batch": false,
   "en": "Caffè mocha",
   "group": "classic",
   "id": "mocha",
   "image": {
    "credit": "Ernst Vikne",
    "file": "img/menu-mocha.webp",
    "license": "CC BY-SA 2.0"
   },
   "mix": [
    "milk",
    "chocolate"
   ],
   "prep_s": 135,
   "recipe_en": "1–2 espresso shots + chocolate sauce or powder + steamed milk, often topped with whipped cream.",
   "recipe_th": "เอสเปรสโซ 1–2 ช็อต + ซอส/ผงช็อกโกแลต + นมสตีม มักโปะวิปครีม",
   "temp": "both",
   "th": "มอคค่า"
  },
  {
   "aliases": [
    "moka pot",
    "moka",
    "mokapot",
    "bialetti",
    "stovetop espresso",
    "โมก้าพอท",
    "มอคค่าพอท",
    "โมก้า",
    "หม้อต้มกาแฟ"
   ],
   "batch": false,
   "en": "Moka pot",
   "group": "brew",
   "id": "moka-pot",
   "image": {
    "credit": "Jordon Smith",
    "file": "img/menu-moka-pot.webp",
    "license": "CC BY 3.0"
   },
   "mix": [
    "none"
   ],
   "prep_s": 360,
   "recipe_en": "Grind finer than drip but coarser than espresso, fill water to the valve, medium heat, remove when it starts to sputter.",
   "recipe_th": "บดละเอียดกว่าดริปแต่หยาบกว่าเอสเปรสโซ ใส่น้ำถึงวาล์ว ตั้งไฟกลาง ยกลงเมื่อกาแฟเริ่มพุ่งเป็นฟอง",
   "temp": "hot",
   "th": "โมก้าพอท"
  },
  {
   "aliases": [
    "nitro cold brew",
    "nitro coffee",
    "nitro",
    "ไนโตร",
    "ไนโตรโคลด์บรูว์",
    "กาแฟไนโตร"
   ],
   "batch": true,
   "en": "Nitro cold brew",
   "group": "brew",
   "id": "nitro-cold-brew",
   "image": {
    "credit": "Ems1960",
    "file": "img/menu-nitro-cold-brew.webp",
    "license": "CC BY-SA 4.0"
   },
   "mix": [
    "none"
   ],
   "prep_s": 30,
   "recipe_en": "Cold brew infused with nitrogen and served from a tap for a creamy, fine-bubbled head, usually without ice.",
   "recipe_th": "โคลด์บรูว์อัดก๊าซไนโตรเจน จ่ายจากหัวก๊อก ได้ฟองละเอียดเนื้อครีม มักไม่ใส่น้ำแข็ง",
   "temp": "iced",
   "th": "ไนโตรโคลด์บรูว์"
  },
  {
   "aliases": [
    "oliang",
    "o-liang",
    "oleang",
    "thai iced coffee",
    "thai traditional coffee",
    "โอเลี้ยง",
    "กาแฟโบราณ",
    "โอยั๊วะ",
    "กาแฟถุง",
    "กาแฟถุงผ้า"
   ],
   "batch": true,
   "en": "Oliang (Thai traditional iced coffee)",
   "group": "fancy",
   "id": "oliang",
   "image": {
    "credit": "Chainwit",
    "file": "img/menu-oliang.webp",
    "license": "CC BY-SA 4.0"
   },
   "mix": [
    "sugar"
   ],
   "prep_s": 60,
   "recipe_en": "Traditional Thai coffee powder (dark robusta blended with roasted corn, soybeans and sesame) brewed through a cloth sock, sweetened and poured over ice (oliang) or drunk hot (oyua).",
   "recipe_th": "ผงกาแฟโบราณ (โรบัสต้าคั่วเข้มผสมข้าวโพด ถั่วเหลือง งาคั่ว) ชงผ่านถุงผ้า (ถุงชง) เติมน้ำตาล เทใส่น้ำแข็ง (โอเลี้ยง) หรือดื่มร้อน (โอยั๊วะ)",
   "temp": "both",
   "th": "โอเลี้ยง / กาแฟโบราณ"
  },
  {
   "aliases": [
    "orange espresso",
    "bumble coffee",
    "bumble",
    "orange coffee",
    "orange americano",
    "ส้มเอสเปรสโซ",
    "เอสเปรสโซส้ม",
    "กาแฟส้ม",
    "อเมริกาโน่ส้ม",
    "บัมเบิล",
    "บัมเบิ้ล"
   ],
   "batch": false,
   "en": "Orange espresso (bumble)",
   "group": "fancy",
   "id": "orange-espresso",
   "image": null,
   "mix": [
    "citrus"
   ],
   "prep_s": 90,
   "recipe_en": "Ice + ~100–150 ml fresh orange juice (optionally caramel syrup), with a double espresso poured on top.",
   "recipe_th": "น้ำแข็ง + น้ำส้มคั้น ~100–150 ml (อาจเติมคาราเมลไซรัป) แล้วรินเอสเปรสโซช็อตคู่ลงด้านบน",
   "temp": "iced",
   "th": "ออเรนจ์เอสเปรสโซ (บัมเบิล)"
  },
  {
   "aliases": [
    "phin",
    "phin filter",
    "vietnamese drip",
    "ดริปเวียดนาม",
    "ที่ดริปเวียดนาม",
    "ฟินเวียดนาม",
    "กาแฟดริปเวียดนาม"
   ],
   "batch": false,
   "en": "Vietnamese phin",
   "group": "brew",
   "id": "phin",
   "image": {
    "credit": "Dragfyre",
    "file": "img/menu-phin.webp",
    "license": "CC BY-SA 3.0"
   },
   "mix": [
    "condensed-milk"
   ],
   "prep_s": 300,
   "recipe_en": "~14 g fine-medium coffee in the phin under the press disk, bloom briefly, then add ~120 ml hot water to drip through in ~4–5 min, often onto condensed milk.",
   "recipe_th": "กาแฟบดละเอียดปานกลาง ~14 กรัม ใส่ฟิน กดแผ่นทับ บลูมด้วยน้ำร้อนเล็กน้อย แล้วเติมน้ำ ~120 ml ให้หยดหมดใน ~4–5 นาที มักหยดลงนมข้นหวาน",
   "temp": "both",
   "th": "ฟินเวียดนาม (ดริปเวียดนาม)"
  },
  {
   "aliases": [
    "piccolo",
    "piccolo latte",
    "พิคโคโล่",
    "พิคโคโล",
    "พิคโคโล่ลาเต้",
    "ปิคโคโล่"
   ],
   "batch": false,
   "en": "Piccolo latte",
   "group": "classic",
   "id": "piccolo",
   "image": {
    "credit": "Bex Walton",
    "file": "img/menu-piccolo.webp",
    "license": "CC BY 2.0"
   },
   "mix": [
    "milk"
   ],
   "prep_s": 105,
   "recipe_en": "One ristretto shot topped with latte-style steamed milk in a small ~90–120 ml glass.",
   "recipe_th": "ริสเตรตโต 1 ช็อต + นมสตีมเนื้อลาเต้ ในแก้วเล็ก ~90–120 ml",
   "temp": "hot",
   "th": "พิคโคโล่ลาเต้"
  },
  {
   "aliases": [
    "pour over",
    "pour-over",
    "pourover",
    "hand drip",
    "drip coffee",
    "v60",
    "kalita",
    "kalita wave",
    "chemex",
    "ดริป",
    "กาแฟดริป",
    "ดริปร้อน",
    "พัวร์โอเวอร์",
    "ดริปมือ",
    "เคมเมกซ์",
    "คาลิตะ"
   ],
   "batch": false,
   "en": "Pour-over (V60 / Kalita / Chemex)",
   "group": "brew",
   "id": "pour-over",
   "image": {
    "credit": "GorillaWarfare",
    "file": "img/menu-pour-over.webp",
    "license": "CC BY-SA 1.0"
   },
   "mix": [
    "none"
   ],
   "prep_s": 240,
   "recipe_en": "~1:15–1:17 coffee to water, 90–96°C water, medium-fine grind, ~2:30–4 min total.",
   "recipe_th": "อัตรากาแฟ:น้ำ ~1:15–1:17 น้ำ 90–96°C บดกลางละเอียด เวลารวม ~2:30–4 นาที",
   "temp": "hot",
   "th": "ดริป / พัวร์โอเวอร์ (V60, Kalita, Chemex)"
  },
  {
   "aliases": [
    "red eye",
    "red-eye",
    "redeye",
    "black eye",
    "dead eye",
    "เรดอาย",
    "เร้ดอาย"
   ],
   "batch": false,
   "en": "Red eye",
   "group": "classic",
   "id": "red-eye",
   "image": null,
   "mix": [
    "none"
   ],
   "prep_s": 90,
   "recipe_en": "A cup of drip coffee + one espresso shot (black eye = two, dead eye = three).",
   "recipe_th": "กาแฟดริป 1 แก้ว + เอสเปรสโซ 1 ช็อต (black eye = 2 ช็อต, dead eye = 3 ช็อต)",
   "temp": "hot",
   "th": "เรดอาย"
  },
  {
   "aliases": [
    "ristretto",
    "ristreto",
    "ริสเตรตโต",
    "ริสเทรตโต้",
    "ริสเตรทโต้"
   ],
   "batch": false,
   "en": "Ristretto",
   "group": "classic",
   "id": "ristretto",
   "image": {
    "credit": "Weetjesman",
    "file": "img/menu-ristretto.webp",
    "license": "CC BY-SA 4.0"
   },
   "mix": [
    "none"
   ],
   "prep_s": 60,
   "recipe_en": "A short espresso pulled at ~1:1–1:1.5, about 15–20 ml.",
   "recipe_th": "เอสเปรสโซที่ใช้น้ำน้อยลง อัตรา ~1:1–1:1.5 ได้ช็อตสั้น ~15–20 ml",
   "temp": "hot",
   "th": "ริสเตรตโต"
  },
  {
   "aliases": [
    "sea salt coffee",
    "salted cream coffee",
    "salt coffee",
    "sea salt latte",
    "salted cream americano",
    "กาแฟเกลือ",
    "กาแฟครีมเกลือ",
    "ซีซอลต์",
    "ครีมเกลือ",
    "ซีซอลท์"
   ],
   "batch": false,
   "en": "Sea salt coffee (salted cream)",
   "group": "fancy",
   "id": "sea-salt-coffee",
   "image": {
    "credit": "Arnold Gatilao",
    "file": "img/menu-sea-salt-coffee.webp",
    "license": "CC BY 2.0"
   },
   "mix": [
    "salt",
    "cream",
    "sugar"
   ],
   "prep_s": 120,
   "recipe_en": "A sweetened iced americano topped with sea-salt whipped cream.",
   "recipe_th": "อเมริกาโน่เย็นเติมความหวาน แล้วโปะวิปครีมผสมเกลือทะเลด้านบน",
   "temp": "iced",
   "th": "กาแฟครีมเกลือ (ซีซอลต์คอฟฟี่)"
  },
  {
   "aliases": [
    "sencha",
    "japanese green tea",
    "japanese sencha",
    "sencha tea",
    "เซนฉะ",
    "เซนชะ",
    "ชาเซนฉะ",
    "ชาเขียวญี่ปุ่น",
    "เซ็นฉะ"
   ],
   "batch": false,
   "en": "Sencha (Japanese green tea)",
   "group": "tea",
   "id": "sencha",
   "image": null,
   "mix": [
    "none"
   ],
   "prep_s": 150,
   "recipe_en": "10 g sencha leaves + 210 ml water at 80 °C, steep 60 s without stirring, pour out every drop (Ippodo recipe).",
   "recipe_th": "ใบเซนฉะ 10 g + น้ำ 210 ml ที่ 80 °C แช่ 60 วินาที ไม่คนใบ รินออกให้หมด (สูตร Ippodo)",
   "temp": "hot",
   "th": "เซนฉะ (ชาเขียวญี่ปุ่น)"
  },
  {
   "aliases": [
    "shakerato",
    "caffe shakerato",
    "caffè shakerato",
    "ชาเคอราโต้",
    "เชคเคอราโต้",
    "เชคเกอราโต้",
    "ชาเกราโต้"
   ],
   "batch": false,
   "en": "Caffè shakerato",
   "group": "niche",
   "id": "shakerato",
   "image": {
    "credit": "Jdlrobson",
    "file": "img/menu-shakerato.webp",
    "license": "CC BY-SA 4.0"
   },
   "mix": [
    "sugar"
   ],
   "prep_s": 90,
   "recipe_en": "1–2 espresso shots shaken hard with ice (and syrup) until frothy, strained into a cocktail glass.",
   "recipe_th": "เอสเปรสโซ 1–2 ช็อต + น้ำแข็ง (+ น้ำเชื่อม) เขย่าแรงจนเป็นฟอง กรองเสิร์ฟในแก้วทรงค็อกเทล",
   "temp": "iced",
   "th": "ชาเคอราโต้"
  },
  {
   "aliases": [
    "siphon",
    "syphon",
    "vacuum pot",
    "vac pot",
    "ไซฟอน",
    "ไซฝอน",
    "ไซฟ่อน"
   ],
   "batch": false,
   "en": "Siphon (vacuum pot)",
   "group": "brew",
   "id": "siphon",
   "image": {
    "credit": "Kenny Louie",
    "file": "img/menu-siphon.webp",
    "license": "CC BY 2.0"
   },
   "mix": [
    "none"
   ],
   "prep_s": 300,
   "recipe_en": "Vapor pressure pushes hot water up to steep with the coffee ~1–1.5 min, then vacuum draws it back through a filter; ~1:15.",
   "recipe_th": "ใช้แรงดันไอน้ำดันน้ำร้อนขึ้นกระเปาะบนแช่กับกาแฟ ~1–1.5 นาที แล้วดูดกลับผ่านฟิลเตอร์ อัตรา ~1:15",
   "temp": "hot",
   "th": "ไซฟอน"
  },
  {
   "aliases": [
    "thai tea",
    "thai iced tea",
    "thai milk tea",
    "thai iced milk tea",
    "cha yen",
    "cha yen thai tea",
    "ชาไทย",
    "ชาเย็น",
    "ชานมเย็น",
    "ชาไทยเย็น",
    "ชาเย็นไทย"
   ],
   "batch": false,
   "en": "Thai Iced Milk Tea (Cha Yen)",
   "group": "tea",
   "id": "thai-tea",
   "image": null,
   "mix": [
    "tea",
    "condensed-milk",
    "milk",
    "sugar"
   ],
   "prep_s": 90,
   "recipe_en": "120 ml strongly brewed black tea + 20 g sugar + 30 ml sweetened condensed milk, stir to dissolve, pour over a full glass of ice, float 40 ml evaporated or fresh milk (typical café build, adjustable).",
   "recipe_th": "ชาดำชงเข้ม 120 ml + น้ำตาล 20 g + นมข้นหวาน 30 ml คนละลาย เทลงแก้วน้ำแข็งเต็มแก้ว ราดนมระเหยหรือนมสด 40 ml (สูตรร้านโดยประมาณ ปรับได้)",
   "temp": "iced",
   "th": "ชาไทย (ชาเย็น)"
  },
  {
   "aliases": [
    "thai hot tea",
    "hot thai tea",
    "hot thai milk tea",
    "cha ron",
    "thai tea hot",
    "ชาร้อน",
    "ชานมร้อน",
    "ชาไทยร้อน"
   ],
   "batch": false,
   "en": "Thai Hot Milk Tea (Cha Ron)",
   "group": "tea",
   "id": "thai-tea-hot",
   "image": null,
   "mix": [
    "tea",
    "condensed-milk",
    "milk",
    "sugar"
   ],
   "prep_s": 90,
   "recipe_en": "120 ml strongly brewed black tea at 95 °C + 15 g sugar + 30 ml sweetened condensed milk, stir, add 40 ml warm milk (typical café build, adjustable).",
   "recipe_th": "ชาดำชงเข้ม 120 ml 95 °C + น้ำตาล 15 g + นมข้นหวาน 30 ml คนให้เข้ากัน เติมนมสดอุ่น 40 ml (สูตรร้านโดยประมาณ ปรับได้)",
   "temp": "hot",
   "th": "ชาไทยร้อน (ชาร้อน)"
  },
  {
   "aliases": [
    "turkish coffee",
    "cezve",
    "ibrik",
    "กาแฟตุรกี",
    "กาแฟตุรกีย์",
    "เตอร์กิช"
   ],
   "batch": false,
   "en": "Turkish coffee",
   "group": "brew",
   "id": "turkish",
   "image": {
    "credit": "Alet123",
    "file": "img/menu-turkish.webp",
    "license": "CC BY-SA 4.0"
   },
   "mix": [
    "sugar",
    "spice"
   ],
   "prep_s": 240,
   "recipe_en": "Extra-fine coffee ~1:10 heated in a cezve with water (and sugar) until it foams, not boiled; served unfiltered.",
   "recipe_th": "กาแฟบดละเอียดมาก ~1:10 ต้มในเซซเว (cezve) กับน้ำ (และน้ำตาล) จนขึ้นฟองแต่ไม่เดือด เสิร์ฟพร้อมกากไม่กรอง",
   "temp": "hot",
   "th": "กาแฟตุรกี"
  },
  {
   "aliases": [
    "usucha",
    "thin matcha",
    "traditional matcha",
    "อุสุฉะ",
    "อูสุฉะ",
    "มัทฉะไม่ใส่นม",
    "มัทฉะแบบญี่ปุ่น",
    "มัทฉะดั้งเดิม"
   ],
   "batch": false,
   "en": "Usucha (traditional thin matcha)",
   "group": "tea",
   "id": "usucha",
   "image": null,
   "mix": [
    "none"
   ],
   "prep_s": 90,
   "recipe_en": "2 g sifted matcha + 60 ml water at 80 °C, whisk ~15 s to a creamy foam (koicha: 4 g with 30 ml at 80 °C, stirred slowly).",
   "recipe_th": "มัทฉะ 2 g ร่อน + น้ำ 60 ml ที่ 80 °C ตีด้วยชะเซ็นประมาณ 15 วินาทีจนมีฟองครีม (โคอิฉะ: 4 g กับ 30 ml 80 °C กวนช้า ๆ)",
   "temp": "hot",
   "th": "อุสุฉะ (มัทฉะร้อนแบบญี่ปุ่น ไม่ใส่นม)"
  },
  {
   "aliases": [
    "vienna coffee",
    "einspanner",
    "einspänner",
    "เวียนนา",
    "เวียนนาคอฟฟี่",
    "ไอน์ชเปนเนอร์",
    "ไอน์สแปนเนอร์",
    "ไอน์สเปนเนอร์"
   ],
   "batch": false,
   "en": "Vienna coffee / Einspänner",
   "group": "niche",
   "id": "vienna",
   "image": {
    "credit": "בר",
    "file": "img/menu-vienna.webp",
    "license": "CC BY-SA 3.0"
   },
   "mix": [
    "cream",
    "sugar"
   ],
   "prep_s": 105,
   "recipe_en": "Strong black coffee or a double espresso (lightly sweetened) under a thick cap of whipped cream, sipped through the cream unstirred.",
   "recipe_th": "กาแฟดำเข้มหรือเอสเปรสโซช็อตคู่ (หวานเล็กน้อย) โปะวิปครีมหนา ดื่มผ่านครีมโดยไม่คน",
   "temp": "both",
   "th": "เวียนนาคอฟฟี่ / ไอน์ชเปนเนอร์"
  },
  {
   "aliases": [
    "yuanyang",
    "yuenyeung",
    "yuan yang",
    "yin yong",
    "coffee milk tea",
    "ยวนยาง",
    "หยวนหยาง",
    "กาแฟชานม",
    "ชานมกาแฟ"
   ],
   "batch": false,
   "en": "Yuenyeung (coffee with milk tea)",
   "group": "fancy",
   "id": "yuanyang",
   "image": {
    "credit": "OhanaUnited",
    "file": "img/menu-yuanyang.webp",
    "license": "CC BY-SA 3.0"
   },
   "mix": [
    "tea",
    "milk",
    "sugar"
   ],
   "prep_s": 90,
   "recipe_en": "About 3 parts coffee to 7 parts Hong Kong-style milk tea, hot or iced.",
   "recipe_th": "กาแฟ 3 ส่วน + ชานมฮ่องกง 7 ส่วน เสิร์ฟร้อนหรือเย็น",
   "temp": "both",
   "th": "ยวนยาง (กาแฟผสมชานม)"
  },
  {
   "aliases": [
    "yuzu espresso",
    "yuzu tonic",
    "yuzu coffee",
    "yuzu espresso tonic",
    "yuzu soda",
    "ยูซุ",
    "ยูซุเอสเปรสโซ",
    "ยูสุ",
    "ยูซุโทนิค",
    "ยูซุโซดา",
    "กาแฟยูซุ"
   ],
   "batch": false,
   "en": "Yuzu espresso (yuzu tonic / soda)",
   "group": "fancy",
   "id": "yuzu-espresso",
   "image": null,
   "mix": [
    "citrus",
    "tonic"
   ],
   "prep_s": 90,
   "recipe_en": "2–3 tsp yuzu syrup or marmalade + ice + ~150–200 ml tonic or soda, topped with a shot of espresso.",
   "recipe_th": "ไซรัป/แยมยูซุ 2–3 ช้อนชา + น้ำแข็ง + โทนิกหรือโซดา ~150–200 ml แล้วรินเอสเปรสโซ 1 ช็อตลงด้านบน",
   "temp": "iced",
   "th": "ยูซุเอสเปรสโซ (ยูซุโทนิก/โซดา)"
  }
 ],
 "variants": {
  "cappuccino": {
   "iced": "iced-cappuccino"
  },
  "iced-cappuccino": {
   "hot": "cappuccino"
  },
  "iced-latte": {
   "hot": "latte"
  },
  "iced-matcha-latte": {
   "hot": "matcha-latte"
  },
  "latte": {
   "iced": "iced-latte"
  },
  "matcha-latte": {
   "iced": "iced-matcha-latte"
  },
  "thai-tea": {
   "hot": "thai-tea-hot"
  },
  "thai-tea-hot": {
   "iced": "thai-tea"
  }
 },
 "version": 1
};
