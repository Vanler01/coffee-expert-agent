// สร้างอัตโนมัติจาก make_machines_data.py (ต้นทาง data/machines.json) — ห้ามแก้ด้วยมือ
(function (root) {
  var MACHINES = {
   "fixes": [
    {
     "actions": [
      {
       "dir": -1,
       "en": "Grind finer",
       "param": "grind",
       "th": "บดละเอียดขึ้น"
      },
      {
       "dir": 1,
       "en": "Use hotter water",
       "param": "temp",
       "th": "เพิ่มอุณหภูมิน้ำ"
      },
      {
       "dir": 1,
       "en": "Extract longer",
       "param": "time",
       "th": "เพิ่มเวลาสกัด"
      }
     ],
     "en": "Sour and thin",
     "symptom": "sour",
     "th": "เปรี้ยวแหลม บาง"
    },
    {
     "actions": [
      {
       "dir": 1,
       "en": "Grind coarser",
       "param": "grind",
       "th": "บดหยาบขึ้น"
      },
      {
       "dir": -1,
       "en": "Use cooler water",
       "param": "temp",
       "th": "ลดอุณหภูมิน้ำ"
      },
      {
       "dir": -1,
       "en": "Extract shorter",
       "param": "time",
       "th": "ลดเวลาสกัด"
      }
     ],
     "en": "Bitter and astringent",
     "symptom": "bitter",
     "th": "ขม ฝาด"
    },
    {
     "actions": [
      {
       "dir": 1,
       "en": "Use more coffee",
       "param": "dose",
       "th": "เพิ่มปริมาณกาแฟ"
      },
      {
       "dir": -1,
       "en": "Use less water",
       "param": "ratio",
       "th": "ลดปริมาณน้ำ"
      }
     ],
     "en": "Weak and watery",
     "symptom": "weak",
     "th": "จืด บาง"
    },
    {
     "actions": [
      {
       "dir": -1,
       "en": "Use less coffee (the reverse of \"weak\")",
       "param": "dose",
       "th": "ลดปริมาณกาแฟ (กลับด้านของข้อ \"จืด\")"
      },
      {
       "dir": 1,
       "en": "Use more water (the reverse of \"weak\")",
       "param": "ratio",
       "th": "เพิ่มปริมาณน้ำ (กลับด้านของข้อ \"จืด\")"
      }
     ],
     "en": "Too strong",
     "symptom": "strong",
     "th": "เข้มเกิน หนักเกิน"
    }
   ],
   "lessons": [
    {
     "body_en": "Pressure is what pushes water through the grounds. Espresso uses 9 bar (Italian standard 9 ± 1 bar); if the machine has a gauge, check the needle sits around 9 bar while brewing. A moka pot uses 1–2 bar of steam pressure, an AeroPress under 1 bar from your hand, and drip and French press use no pressure — just gravity or steeping.",
     "body_th": "แรงดันคือสิ่งที่ดันน้ำผ่านผงกาแฟ เอสเปรสโซใช้ 9 บาร์ (มาตรฐานอิตาลี 9 ± 1 บาร์) ถ้าเครื่องมีเกจ ให้ดูเข็มตอนชงว่าขึ้นมาอยู่แถว 9 บาร์ · Moka Pot ใช้แรงดันไอน้ำ 1–2 บาร์ · AeroPress ใช้แรงกดมือต่ำกว่า 1 บาร์ · ดริปและเฟรนช์เพรสไม่ใช้แรงดัน อาศัยแรงโน้มถ่วงหรือการแช่",
     "id": "gauge",
     "machines": [
      "espresso",
      "moka",
      "aeropress",
      "drip",
      "frenchpress"
     ],
     "sources": [
      {
       "title": "Wikipedia — Espresso",
       "url": "https://en.wikipedia.org/wiki/Espresso"
      },
      {
       "title": "Wikipedia — Moka pot",
       "url": "https://en.wikipedia.org/wiki/Moka_pot"
      },
      {
       "title": "Wikipedia — AeroPress",
       "url": "https://en.wikipedia.org/wiki/AeroPress"
      }
     ],
     "title_en": "Pressure and the gauge",
     "title_th": "แรงดันและเกจ"
    },
    {
     "body_en": "Contact time is a main extraction variable: espresso 25–30 s · drip 2:30–3:30 total (bloom 30–45 s) · French press 4 min steep · AeroPress 1–2 min steep then 20–30 s press · moka pot is not timed — take it off when you hear the gurgle. Too short = under-extracted (sour), too long = over-extracted (bitter).",
     "body_th": "เวลาสัมผัสระหว่างน้ำกับกาแฟเป็นตัวแปรหลักของการสกัด: เอสเปรสโซ 25–30 วินาที · ดริปรวม 2:30–3:30 นาที (Bloom 30–45 วินาที) · เฟรนช์เพรสแช่ 4 นาที · AeroPress แช่ 1–2 นาทีแล้วกด 20–30 วินาที · Moka Pot ไม่จับเวลา ให้ฟังเสียงเดือดฟู่แล้วยกลงทันที · สั้นไป = สกัดน้อย (เปรี้ยว) ยาวไป = สกัดเกิน (ขม)",
     "id": "timing",
     "machines": [
      "espresso",
      "drip",
      "frenchpress",
      "aeropress",
      "moka"
     ],
     "sources": [
      {
       "title": "Wikipedia — Espresso",
       "url": "https://en.wikipedia.org/wiki/Espresso"
      },
      {
       "title": "Wikipedia — Drip coffee",
       "url": "https://en.wikipedia.org/wiki/Drip_coffee"
      }
     ],
     "title_en": "Timing",
     "title_th": "การจับเวลา"
    },
    {
     "body_en": "Tamping means packing and levelling the grounds in the basket before pulling espresso. Tamping skill affects the shot; packing too hard makes it run slow or drip. A moka pot must not be tamped — just level the top.",
     "body_th": "การแทมป์คือการกดอัดและปาดผงกาแฟในตะกร้าให้แน่นและหน้าเรียบก่อนชงเอสเปรสโซ ทักษะการแทมป์มีผลต่อคุณภาพช็อต อัดแน่นเกินไปน้ำจะไหลช้าหรือหยด · ส่วน Moka Pot ห้ามกดอัด แค่ปาดหน้าให้เรียบ",
     "id": "tamp",
     "machines": [
      "espresso",
      "moka"
     ],
     "sources": [
      {
       "title": "Wikipedia — Espresso",
       "url": "https://en.wikipedia.org/wiki/Espresso"
      },
      {
       "title": "Wikipedia — Moka pot",
       "url": "https://en.wikipedia.org/wiki/Moka_pot"
      }
     ],
     "title_en": "Tamping",
     "title_th": "การแทมป์ (กดอัด)"
    },
    {
     "body_en": "Coarse to fine: cold brew · French press · Chemex · V60 · AeroPress · moka pot · espresso · Turkish. A burr grinder gives far more even particles than a blade grinder, so extraction is more even. Grind right before brewing — ground coffee loses aroma in 15–30 minutes.",
     "body_th": "เรียงจากหยาบไปละเอียด: Cold Brew · French Press · Chemex · V60 · AeroPress · Moka Pot · Espresso · Turkish · เครื่องบดแบบเฟือง (Burr) ให้ขนาดสม่ำเสมอกว่าแบบใบมีดมาก ทำให้สกัดสม่ำเสมอ · บดก่อนชงทันทีเพราะกาแฟบดแล้วเสียกลิ่นใน 15–30 นาที",
     "id": "grind",
     "machines": [
      "moka",
      "espresso",
      "drip",
      "frenchpress",
      "aeropress"
     ],
     "sources": [
      {
       "title": "Wikipedia — Burr mill",
       "url": "https://en.wikipedia.org/wiki/Burr_mill"
      },
      {
       "title": "Wikipedia — French press",
       "url": "https://en.wikipedia.org/wiki/French_press"
      }
     ],
     "title_en": "Grind size",
     "title_th": "ความละเอียดของการบด"
    },
    {
     "body_en": "Pour-over V60: light to medium · French press: medium to medium-dark · moka pot: medium-dark · espresso: medium to medium-dark (milk drinks medium-dark to dark) · AeroPress: light to medium. Light roasts want hotter water (93–96 °C), dark roasts 88–92 °C. Rest beans 3–7 days after roasting for drip and 7–21 days for espresso.",
     "body_th": "ดริป V60: คั่วอ่อนถึงกลาง · เฟรนช์เพรส: กลางถึงกลางค่อนเข้ม · Moka Pot: กลางค่อนเข้ม · เอสเปรสโซ: กลางถึงกลางค่อนเข้ม (เมนูนมใช้กลางค่อนเข้มถึงเข้ม) · AeroPress: อ่อนถึงกลาง · คั่วอ่อนใช้น้ำร้อนกว่า (93–96 °C) คั่วเข้มใช้ 88–92 °C · พักเมล็ดหลังคั่ว 3–7 วันสำหรับดริป และ 7–21 วันสำหรับเอสเปรสโซ",
     "id": "bean",
     "machines": [
      "drip",
      "frenchpress",
      "moka",
      "espresso",
      "aeropress"
     ],
     "sources": [
      {
       "file": "data/coffee/roast.md",
       "title": "Coffee Expert Agent — data/coffee/roast.md"
      },
      {
       "file": "data/coffee/brewing.md",
       "title": "Coffee Expert Agent — data/coffee/brewing.md"
      }
     ],
     "title_en": "Choosing beans and roast",
     "title_th": "เลือกเมล็ดและระดับคั่ว"
    }
   ],
   "machines": [
    {
     "cup_ml": 50,
     "dose_g": {
      "default": 15,
      "max": 90,
      "min": 5
     },
     "emoji": "🫖",
     "en": "Moka pot",
     "grind_en": "Medium-fine (coarser than espresso)",
     "grind_rank": 3,
     "grind_th": "กลางค่อนละเอียด (หยาบกว่าเอสเปรสโซ)",
     "id": "moka",
     "notes": [],
     "parts": {
      "boiler": {
       "en": "Boiler",
       "th": "หม้อต้มล่าง"
      },
      "burner": {
       "en": "Stove",
       "th": "เตา"
      },
      "coffee": {
       "en": "Coffee",
       "th": "กาแฟ"
      },
      "filterPlate": {
       "en": "Filter plate",
       "th": "แผ่นกรอง"
      },
      "funnel": {
       "en": "Funnel filter",
       "th": "กรวยใส่ผง"
      },
      "gasket": {
       "en": "Gasket",
       "th": "ยางซีล"
      },
      "grounds": {
       "en": "Grounds",
       "th": "ผงกาแฟ"
      },
      "lid": {
       "en": "Lid",
       "th": "ฝา"
      },
      "spout": {
       "en": "Centre column",
       "th": "เสากลาง"
      },
      "top": {
       "en": "Top chamber",
       "th": "ห้องบน"
      },
      "valve": {
       "en": "Safety valve",
       "th": "วาล์วนิรภัย"
      },
      "water": {
       "en": "Water",
       "th": "น้ำ"
      }
     },
     "pressure_bar": [
      1,
      2
     ],
     "ratio": [
      10,
      10
     ],
     "roasts": [
      "medium-dark"
     ],
     "sources": [
      {
       "title": "Wikipedia — Moka pot",
       "url": "https://en.wikipedia.org/wiki/Moka_pot"
      },
      {
       "file": "data/coffee/brewing.md",
       "title": "Coffee Expert Agent — data/coffee/brewing.md"
      }
     ],
     "steps": [
      {
       "body_en": "Steam in the lower chamber pushes hot water up through the grounds into the top chamber at about 1–2 bar (espresso uses 9 bar). The coffee is strong like espresso but has no crema.",
       "body_th": "ไอน้ำในหม้อล่างดันน้ำร้อนผ่านผงกาแฟขึ้นไปเก็บที่หม้อบน ด้วยแรงดันราว 1–2 บาร์ (เอสเปรสโซใช้ 9 บาร์) ได้กาแฟเข้มคล้ายเอสเปรสโซแต่ไม่มีครีมา",
       "callouts": [
        {
         "en": "Boiler: holds the water",
         "part": "boiler",
         "th": "หม้อต้มล่าง: ใส่น้ำ",
         "value": null
        },
        {
         "en": "Funnel: holds the grounds",
         "part": "funnel",
         "th": "กรวย: ใส่ผงกาแฟ",
         "value": null
        },
        {
         "en": "Top chamber: coffee rises here",
         "part": "top",
         "th": "ห้องบน: กาแฟไหลขึ้นมาที่นี่",
         "value": null
        },
        {
         "en": "Steam pressure {v}",
         "part": "valve",
         "th": "แรงดันไอน้ำ {v}",
         "value": {
          "ref": "pressure_bar",
          "unit": "bar"
         }
        }
       ],
       "chips_en": [
        "1–2 bar",
        "1 cup ≈ 50 ml",
        "sizes 1–18 cups"
       ],
       "chips_th": [
        "แรงดัน 1–2 บาร์",
        "1 ถ้วย ≈ 50 ml",
        "ขนาด 1–18 ถ้วย"
       ],
       "lesson": "gauge",
       "title_en": "Moka pot",
       "title_th": "Moka pot (หม้อต้มกาแฟ)"
      },
      {
       "body_en": "Use a medium-dark roast, ground medium-fine: finer than drip but coarser than espresso. Grind right before brewing — ground coffee loses aroma within 15–30 minutes.",
       "body_th": "ใช้เมล็ดคั่วกลางค่อนเข้ม บดกลางค่อนละเอียด ละเอียดกว่าดริปแต่หยาบกว่าเอสเปรสโซ บดก่อนชงทันที เพราะกาแฟบดแล้วเสียกลิ่นใน 15–30 นาที",
       "callouts": [
        {
         "en": "Medium-fine, coarser than espresso",
         "part": "funnel",
         "th": "บดกลาง-ละเอียด หยาบกว่าเอสเปรสโซ",
         "value": null
        },
        {
         "en": "Dose {v}",
         "part": "funnel",
         "th": "ผงต่อรอบ {v}",
         "value": {
          "ref": "dose_g",
          "unit": "g"
         }
        }
       ],
       "chips_en": [
        "Full City / medium-dark roast",
        "medium-fine grind",
        "suggested: Brazil · Colombia"
       ],
       "chips_th": [
        "คั่ว Full City / Medium-Dark",
        "บด กลางค่อนละเอียด",
        "เมล็ดแนะนำ: บราซิล · โคลอมเบีย"
       ],
       "lesson": "grind",
       "title_en": "1 · Grind",
       "title_th": "1 · บดกาแฟ"
      },
      {
       "body_en": "Unscrew the top chamber and lift out the funnel. You get 3 parts: the boiler (with the safety valve), the funnel filter, and the top chamber (with a rubber gasket and filter plate underneath).",
       "body_th": "หมุนหม้อบนออกจากหม้อล่าง แล้วยกกรวยกรองขึ้น จะได้ 3 ชิ้น: หม้อล่าง (มีวาล์วนิรภัย) · กรวยกรอง · หม้อบน (มียางซีลกับแผ่นกรองอยู่ด้านล่าง)",
       "callouts": [
        {
         "en": "Boiler with safety valve",
         "part": "boiler",
         "th": "หม้อต้ม (มีวาล์วนิรภัย)",
         "value": null
        },
        {
         "en": "Funnel lifts out",
         "part": "funnel",
         "th": "กรวยกรอง ยกออกได้",
         "value": null
        },
        {
         "en": "Top: filter plate and gasket",
         "part": "top",
         "th": "ห้องบน มีแผ่นกรองกับยางซีล",
         "value": null
        },
        {
         "en": "Safety valve",
         "part": "valve",
         "th": "วาล์วนิรภัย",
         "value": null
        }
       ],
       "chips_en": [
        "boiler",
        "funnel",
        "top + gasket"
       ],
       "chips_th": [
        "หม้อล่าง",
        "กรวยกรอง",
        "หม้อบน + ยางซีล"
       ],
       "lesson": null,
       "title_en": "2 · Take it apart",
       "title_th": "2 · ถอดชิ้นส่วน"
      },
      {
       "body_en": "Fill the boiler no higher than the safety valve. Tip: start with hot water to shorten the time the coffee is exposed to heat.",
       "body_th": "เติมน้ำในหม้อล่างไม่เกินระดับวาล์วนิรภัย เคล็ดลับ: ใช้น้ำร้อนเติมตั้งแต่แรก ช่วยลดเวลาที่กาแฟโดนความร้อน",
       "callouts": [
        {
         "en": "Water to coffee {v}",
         "part": "water",
         "th": "น้ำ : กาแฟ {v}",
         "value": {
          "ref": "ratio",
          "unit": ""
         }
        },
        {
         "en": "Never fill above this valve",
         "part": "valve",
         "th": "เติมน้ำไม่เกินวาล์วนี้",
         "value": null
        }
       ],
       "chips_en": [
        "3-cup pot ≈ 150 ml",
        "below the valve",
        "hot water is fine"
       ],
       "chips_th": [
        "หม้อ 3 ถ้วย ≈ 150 ml",
        "ไม่เกินวาล์ว",
        "ใช้น้ำร้อนได้"
       ],
       "lesson": null,
       "title_en": "3 · Add water",
       "title_th": "3 · เติมน้ำ"
      },
      {
       "body_en": "Fill the funnel with grounds and level the top. Do not press it down (no tamping, unlike espresso).",
       "body_th": "ใส่กาแฟบดลงกรวยกรอง ปาดหน้าให้เรียบ ไม่ต้องกดอัด (ไม่แทมป์ ต่างจากเอสเปรสโซ)",
       "callouts": [
        {
         "en": "Level it, do not press",
         "part": "grounds",
         "th": "เกลี่ยให้เรียบ ห้ามกด",
         "value": null
        },
        {
         "en": "Fill the funnel",
         "part": "funnel",
         "th": "เติมผงจนเต็มกรวย",
         "value": null
        }
       ],
       "chips_en": [
        "coffee:water ≈ 1:10",
        "150 ml water → ≈ 15 g coffee",
        "no tamping"
       ],
       "chips_th": [
        "กาแฟ:น้ำ ≈ 1:10",
        "น้ำ 150 ml → กาแฟ ≈ 15 g",
        "ไม่ต้องกดอัด"
       ],
       "lesson": "tamp",
       "title_en": "4 · Add coffee",
       "title_th": "4 · ใส่กาแฟ"
      },
      {
       "body_en": "Put the funnel back into the boiler, then screw the top chamber on tightly.",
       "body_th": "วางกรวยกลับลงหม้อล่าง แล้วขันหม้อบนเข้ากับหม้อล่างให้แน่น",
       "callouts": [
        {
         "en": "Keep the gasket clean or it leaks",
         "part": "gasket",
         "th": "ยางซีลต้องสะอาด ไม่งั้นรั่ว",
         "value": null
        },
        {
         "en": "Screw the top on tight",
         "part": "top",
         "th": "ขันห้องบนให้แน่น",
         "value": null
        }
       ],
       "chips_en": [
        "funnel into boiler",
        "screw the top on tight"
       ],
       "chips_th": [
        "กรวยลงหม้อล่าง",
        "ขันหม้อบนให้แน่น"
       ],
       "lesson": null,
       "title_en": "5 · Reassemble",
       "title_th": "5 · ประกอบกลับ"
      },
      {
       "body_en": "Use low to medium heat and keep the lid open to watch. Timing depends on the stove and pot size, so watch and listen instead of using a timer.",
       "body_th": "ตั้งไฟอ่อนถึงกลาง เปิดฝาไว้เพื่อดูกาแฟไหล · เวลาขึ้นกับเตาและขนาดหม้อ ให้ดูกาแฟกับฟังเสียงแทนการจับเวลา",
       "callouts": [
        {
         "en": "Low to medium heat",
         "part": "burner",
         "th": "ไฟอ่อนถึงกลาง",
         "value": null
        },
        {
         "en": "Keep the lid open to watch",
         "part": "lid",
         "th": "เปิดฝาไว้ดู",
         "value": null
        },
        {
         "en": "Pressure builds to {v}",
         "part": "valve",
         "th": "แรงดันขึ้นถึง {v}",
         "value": {
          "ref": "pressure_bar",
          "unit": "bar"
         }
        }
       ],
       "chips_en": [
        "low–medium heat",
        "lid open"
       ],
       "chips_th": [
        "ไฟอ่อน–กลาง",
        "เปิดฝาดู"
       ],
       "lesson": "timing",
       "title_en": "6 · On the stove",
       "title_th": "6 · ตั้งบนเตา"
      },
      {
       "body_en": "The water heats until steam pushes it up through the grounds. Coffee flows out of the centre column into the top chamber.",
       "body_th": "น้ำในหม้อล่างร้อนจนไอน้ำดันน้ำขึ้นผ่านผงกาแฟ กาแฟไหลออกจากท่อกลางมาเก็บที่หม้อบน",
       "callouts": [
        {
         "en": "Coffee flows from the column",
         "part": "spout",
         "th": "กาแฟไหลออกจากเสากลาง",
         "value": null
        },
        {
         "en": "Coffee collects in the top",
         "part": "coffee",
         "th": "กาแฟรวมในห้องบน",
         "value": null
        }
       ],
       "chips_en": [
        "steam pushes water up",
        "coffee from the column"
       ],
       "chips_th": [
        "ไอน้ำดันน้ำขึ้น",
        "กาแฟออกจากท่อกลาง"
       ],
       "lesson": null,
       "title_en": "7 · Coffee rises",
       "title_th": "7 · กาแฟไหลขึ้น"
      },
      {
       "body_en": "When you hear the gurgling hiss, take it off the heat at once and cool the base in cold water to stop extraction, then pour.",
       "body_th": "เมื่อได้ยินเสียงเดือดฟู่ให้ยกลงทันที แล้วแช่ฐานในน้ำเย็นเพื่อหยุดการสกัด จากนั้นรินเสิร์ฟ",
       "callouts": [
        {
         "en": "Hear the hiss: off the heat",
         "part": "burner",
         "th": "ได้ยินเสียงฟู่ ยกลงทันที",
         "value": null
        },
        {
         "en": "Cool the base in cold water",
         "part": "boiler",
         "th": "แช่ก้นในน้ำเย็น หยุดสกัด",
         "value": null
        },
        {
         "en": "Pour and serve",
         "part": "top",
         "th": "รินเสิร์ฟ",
         "value": null
        }
       ],
       "chips_en": [
        "hiss = off the heat",
        "cool the base"
       ],
       "chips_th": [
        "ได้ยินเสียงฟู่ = ยกลง",
        "แช่ฐานในน้ำเย็น"
       ],
       "lesson": "timing",
       "title_en": "8 · Off the heat and serve",
       "title_th": "8 · ยกลงและเสิร์ฟ"
      }
     ],
     "temp_c": null,
     "th": "หม้อต้มโมก้า (Moka pot)",
     "time_s": null
    },
    {
     "dose_g": {
      "default": 18,
      "max": 21,
      "min": 7
     },
     "emoji": "☕",
     "en": "Espresso machine",
     "grind_en": "Very fine, like flour",
     "grind_rank": 2,
     "grind_th": "ละเอียดมากคล้ายแป้ง",
     "id": "espresso",
     "notes": [
      {
       "en": "Espresso ratio = grams of liquid out per gram of grounds: normal 1:2 · ristretto 1:1–1:1.5 (stronger, sweeter) · lungo 1:3 or more (thinner, more bitter)",
       "th": "ratio ของเอสเปรสโซ = น้ำกาแฟที่ได้ (กรัม) ต่อกาแฟบด 1 กรัม: ปกติ 1:2 · Ristretto 1:1–1:1.5 (เข้ม หวานกว่า) · Lungo 1:3 ขึ้นไป (บาง ขมกว่า)"
      },
      {
       "en": "Extraction time 25–30 s (the Italian INEI standard is wider: 25 ± 5 s at 9 ± 1 bar)",
       "th": "เวลาสกัดใช้ 25–30 วินาที (มาตรฐาน INEI ของอิตาลีกว้างกว่า: 25 ± 5 วินาที แรงดัน 9 ± 1 บาร์)"
      }
     ],
     "parts": {
      "basket": {
       "en": "Basket",
       "th": "ตะกร้า"
      },
      "brewBtn": {
       "en": "Brew button",
       "th": "ปุ่มชง"
      },
      "crema": {
       "en": "Crema",
       "th": "ครีมา"
      },
      "cup": {
       "en": "Cup",
       "th": "แก้ว"
      },
      "gauge": {
       "en": "Pressure gauge",
       "th": "เกจแรงดัน"
      },
      "grounds": {
       "en": "Grounds",
       "th": "ผงกาแฟ"
      },
      "group": {
       "en": "Group head",
       "th": "หัวชง"
      },
      "hotWater": {
       "en": "Hot water tap",
       "th": "ก๊อกน้ำร้อน"
      },
      "portafilter": {
       "en": "Portafilter",
       "th": "ด้ามชง"
      },
      "power": {
       "en": "Power switch",
       "th": "ปุ่มเปิดเครื่อง"
      },
      "ready": {
       "en": "Ready light",
       "th": "ไฟพร้อมชง"
      },
      "scale": {
       "en": "Scale",
       "th": "ตาชั่ง"
      },
      "steamKnob": {
       "en": "Steam knob",
       "th": "ลูกบิดสตีม"
      },
      "tamper": {
       "en": "Tamper",
       "th": "แทมเปอร์"
      },
      "tank": {
       "en": "Water tank",
       "th": "แท็งก์น้ำ"
      },
      "wand": {
       "en": "Steam wand",
       "th": "ก้านสตีม"
      }
     },
     "pressure_bar": [
      8,
      10
     ],
     "ratio": [
      1,
      3
     ],
     "roasts": [
      "medium",
      "medium-dark",
      "dark"
     ],
     "sources": [
      {
       "title": "Wikipedia — Espresso",
       "url": "https://en.wikipedia.org/wiki/Espresso"
      },
      {
       "title": "Wikipedia — Espresso machine (Portafilter)",
       "url": "https://en.wikipedia.org/wiki/Espresso_machine"
      },
      {
       "file": "data/coffee/brewing.md",
       "title": "Coffee Expert Agent — data/coffee/brewing.md"
      },
      {
       "file": "data/coffee/serving.md",
       "title": "Coffee Expert Agent — data/coffee/serving.md (สตีมนม)"
      }
     ],
     "steps": [
      {
       "body_en": "A pump forces hot water through tightly packed grounds in the basket at about 9 bar, giving a concentrated shot with crema — the base of lattes, cappuccinos and mochas.",
       "body_th": "ปั๊มดันน้ำร้อนผ่านผงกาแฟที่อัดแน่นในตะกร้าด้วยแรงดันราว 9 บาร์ ได้กาแฟเข้มข้นที่มีครีมา และเป็นฐานของลาเต้ คาปูชิโน่ มอคค่า",
       "callouts": [
        {
         "en": "Switch on, wait for ready",
         "part": "power",
         "th": "เปิดเครื่อง รอไฟพร้อม",
         "value": null
        },
        {
         "en": "Gauge: {v} while brewing",
         "part": "gauge",
         "th": "เกจ: ระหว่างชงต้องอยู่ {v}",
         "value": {
          "ref": "pressure_bar",
          "unit": "bar"
         }
        },
        {
         "en": "Group head: water {v}",
         "part": "group",
         "th": "หัวชง: น้ำ {v}",
         "value": {
          "ref": "temp_c",
          "unit": "°C"
         }
        },
        {
         "en": "Steam wand: froths milk",
         "part": "wand",
         "th": "ก้านสตีม: ตีฟองนม",
         "value": null
        }
       ],
       "chips_en": [
        "9 ± 1 bar",
        "90–94 °C water",
        "25–30 s"
       ],
       "chips_th": [
        "แรงดัน 9 ± 1 บาร์",
        "น้ำ 90–94 °C",
        "25–30 วินาที"
       ],
       "lesson": "gauge",
       "title_en": "Espresso machine",
       "title_th": "เครื่องชงเอสเปรสโซ"
      },
      {
       "body_en": "Weigh the coffee: single ~7 g · double ~14–18 g (the app's standard recipe uses 18 g). Grind very fine, like flour, right before brewing.",
       "body_th": "ชั่งกาแฟ: ช็อตเดี่ยว ~7 g · ช็อตคู่ ~14–18 g (สูตรมาตรฐานในแอปใช้ 18 g) บดละเอียดมากคล้ายแป้ง และบดก่อนชงทันที",
       "callouts": [
        {
         "en": "Grind fine like flour",
         "part": "basket",
         "th": "บดละเอียดแบบแป้ง",
         "value": null
        },
        {
         "en": "Weigh {v} coffee",
         "part": "scale",
         "th": "ชั่งผง {v}",
         "value": {
          "ref": "dose_g",
          "unit": "g"
         }
        }
       ],
       "chips_en": [
        "single ~7 g",
        "double ~14–18 g",
        "very fine"
       ],
       "chips_th": [
        "Single ~7 g",
        "Double ~14–18 g",
        "บดละเอียดมาก"
       ],
       "lesson": "grind",
       "title_en": "1 · Weigh and grind",
       "title_th": "1 · ชั่งและบด"
      },
      {
       "body_en": "Take the portafilter off the group head, wipe the basket dry, then fill it evenly with grounds.",
       "body_th": "ถอดด้ามชง (portafilter) ออกจากหัวชง เช็ดตะกร้าให้แห้ง แล้วใส่ผงกาแฟให้กระจายเต็มตะกร้า",
       "callouts": [
        {
         "en": "Wipe the basket dry",
         "part": "basket",
         "th": "เช็ดตะกร้าให้แห้งก่อน",
         "value": null
        },
        {
         "en": "Take it off the group head",
         "part": "portafilter",
         "th": "ถอดออกจากหัวชง",
         "value": null
        },
        {
         "en": "Spread the grounds evenly",
         "part": "grounds",
         "th": "เกลี่ยผงให้ทั่ว",
         "value": null
        }
       ],
       "chips_en": [
        "portafilter",
        "dry basket",
        "even bed"
       ],
       "chips_th": [
        "ด้ามชง portafilter",
        "ตะกร้าแห้ง",
        "ผงกระจายเท่ากัน"
       ],
       "lesson": null,
       "title_en": "2 · Dose the basket",
       "title_th": "2 · ใส่ผงลงตะกร้า"
      },
      {
       "body_en": "Press the grounds with the tamper so the bed is packed and level. Tamping skill directly affects the shot; packing too hard makes it run slow or drip.",
       "body_th": "กดอัดผงกาแฟด้วยแทมเปอร์ให้แน่นและหน้าเรียบเสมอ ทักษะการแทมป์มีผลต่อคุณภาพช็อตโดยตรง ถ้าอัดแน่นเกินไปน้ำจะไหลช้าหรือหยด",
       "callouts": [
        {
         "en": "Press firm and level",
         "part": "tamper",
         "th": "กดให้แน่นและเรียบ",
         "value": null
        },
        {
         "en": "Keep the bed level",
         "part": "basket",
         "th": "ผิวผงต้องเรียบ ไม่เอียง",
         "value": null
        }
       ],
       "chips_en": [
        "press level",
        "not tilted",
        "too tight = slow"
       ],
       "chips_th": [
        "กดให้เรียบ",
        "ไม่เอียง",
        "แน่นเกิน = ไหลช้า"
       ],
       "lesson": "tamp",
       "title_en": "3 · Tamp",
       "title_th": "3 · แทมป์ (กดอัด)"
      },
      {
       "body_en": "Lock the portafilter into the group head. It seals against the machine's gasket so high-pressure water goes through the puck.",
       "body_th": "ใส่ด้ามชงเข้าหัวชงแล้วบิดล็อกให้แน่น ด้ามชงจะประกบกับยางซีลของเครื่อง ทำให้น้ำแรงดันสูงผ่านผงกาแฟได้",
       "callouts": [
        {
         "en": "Lock into the group head",
         "part": "group",
         "th": "ล็อกด้ามชงเข้าหัวชง",
         "value": null
        },
        {
         "en": "Turn until it seals",
         "part": "portafilter",
         "th": "บิดจนแน่น ไม่รั่ว",
         "value": null
        }
       ],
       "chips_en": [
        "twist to lock",
        "seals to the group"
       ],
       "chips_th": [
        "บิดล็อก",
        "ซีลกับหัวชง"
       ],
       "lesson": null,
       "title_en": "4 · Lock in",
       "title_th": "4 · ใส่ด้ามชงเข้าเครื่อง"
      },
      {
       "body_en": "Put the cup on a scale and start the shot. Watch the pressure gauge rise to about 9 bar as a thin stream starts to flow.",
       "body_th": "วางแก้วบนตาชั่ง กดชง แล้วดูเข็มเกจแรงดันขึ้นไปราว 9 บาร์ น้ำกาแฟเริ่มไหลออกเป็นสายเล็ก ๆ",
       "callouts": [
        {
         "en": "Press to brew, start the timer",
         "part": "brewBtn",
         "th": "กดชง แล้วเริ่มจับเวลา",
         "value": null
        },
        {
         "en": "Needle should read {v}",
         "part": "gauge",
         "th": "เข็มต้องอยู่ {v}",
         "value": {
          "ref": "pressure_bar",
          "unit": "bar"
         }
        },
        {
         "en": "Cup on the scale, tare",
         "part": "scale",
         "th": "วางแก้วบนตาชั่ง ตั้งศูนย์",
         "value": null
        },
        {
         "en": "Ready light on before brewing",
         "part": "ready",
         "th": "ไฟพร้อมต้องติดก่อนชง",
         "value": null
        }
       ],
       "chips_en": [
        "needle ~9 bar",
        "thin steady stream"
       ],
       "chips_th": [
        "เข็ม ~9 บาร์",
        "สายเล็กต่อเนื่อง"
       ],
       "lesson": "gauge",
       "title_en": "5 · Brew and watch the gauge",
       "title_th": "5 · กดชงและดูเกจ"
      },
      {
       "body_en": "Stop at about twice the dose in liquid (18 g → 36 g) within 25–30 s. Too fast = grind too coarse; slow or dripping = grind too fine or tamped too hard.",
       "body_th": "หยุดเมื่อได้น้ำกาแฟราวสองเท่าของผง (18 g → 36 g) ในเวลา 25–30 วินาที ไหลเร็วเกิน = บดหยาบไป ไหลช้า/หยด = บดละเอียดไปหรืออัดแน่นเกิน",
       "callouts": [
        {
         "en": "Stop at {v}",
         "part": "scale",
         "th": "หยุดที่ {v}",
         "value": {
          "ref": "yield_g",
          "unit": "g"
         }
        },
        {
         "en": "Stop within {v}",
         "part": "brewBtn",
         "th": "ใช้เวลา {v} แล้วกดหยุด",
         "value": {
          "ref": "time_s",
          "unit": "s"
         }
        },
        {
         "en": "Too fast: grind finer",
         "part": "cup",
         "th": "ไหลเร็วไป = บดละเอียดขึ้น",
         "value": null
        },
        {
         "en": "Crema covers the shot",
         "part": "crema",
         "th": "ครีมาคลุมหน้ากาแฟ",
         "value": null
        }
       ],
       "chips_en": [
        "1:2 → 18 g in, 36 g out",
        "25–30 s"
       ],
       "chips_th": [
        "1:2 → 18 g ได้ 36 g",
        "25–30 วินาที"
       ],
       "lesson": "timing",
       "title_en": "6 · Time and stop",
       "title_th": "6 · จับเวลาและหยุด"
      },
      {
       "body_en": "Milk drinks: keep just the steam-wand tip under the milk surface to let air in for up to 10 s, then go deeper so the milk spins, and stop at about 55–65 °C (never boil). Wipe the wand right away. Then knock out the puck and rinse the portafilter.",
       "body_th": "เมนูนม: จุ่มเฉพาะปลายก้านสตีมใต้ผิวนมให้อากาศเข้าไม่เกิน 10 วินาที แล้วจุ่มลึกขึ้นให้นมหมุนวน ตีจนนมอุ่นราว 55–65 °C (ห้ามเดือด) เช็ดก้านทันที · จากนั้นเคาะกากออกจากตะกร้าและล้างด้ามชง",
       "callouts": [
        {
         "en": "Hot water: for an americano",
         "part": "hotWater",
         "th": "ก๊อกน้ำร้อน: ทำอเมริกาโน",
         "value": null
        },
        {
         "en": "Open the steam for milk",
         "part": "steamKnob",
         "th": "บิดเปิดไอน้ำเพื่อทำนม",
         "value": null
        },
        {
         "en": "Wand tip just under the milk",
         "part": "wand",
         "th": "ปลายก้านใต้ผิวนม",
         "value": null
        },
        {
         "en": "Knock out and rinse",
         "part": "portafilter",
         "th": "เคาะกากทิ้ง ล้างด้าม",
         "value": null
        }
       ],
       "chips_en": [
        "milk 55–65 °C",
        "tip first, then deeper",
        "knock out the puck"
       ],
       "chips_th": [
        "นม 55–65 °C",
        "ปลายก้านก่อน แล้วลึกขึ้น",
        "เคาะกาก"
       ],
       "lesson": null,
       "title_en": "7 · Steam milk (milk drinks) and knock out",
       "title_th": "7 · สตีมนม (เมนูนม) และเคาะกาก"
      }
     ],
     "temp_c": [
      90,
      94
     ],
     "th": "เครื่องชงเอสเปรสโซ",
     "time_s": [
      25,
      30
     ]
    },
    {
     "dose_g": {
      "default": 20,
      "max": 40,
      "min": 10
     },
     "emoji": "🫗",
     "en": "Pour-over (V60)",
     "grind_en": "Medium-fine, like granulated sugar",
     "grind_rank": 5,
     "grind_th": "กลางค่อนละเอียด คล้ายน้ำตาลทราย",
     "id": "drip",
     "notes": [],
     "parts": {
      "coffee": {
       "en": "Coffee",
       "th": "กาแฟ"
      },
      "dripper": {
       "en": "Dripper",
       "th": "ดริปเปอร์"
      },
      "grounds": {
       "en": "Grounds",
       "th": "ผงกาแฟ"
      },
      "kettle": {
       "en": "Gooseneck kettle",
       "th": "กาคอห่าน"
      },
      "paper": {
       "en": "Paper filter",
       "th": "กระดาษกรอง"
      },
      "scale": {
       "en": "Scale",
       "th": "ตาชั่ง"
      },
      "server": {
       "en": "Server",
       "th": "เหยือก"
      },
      "spout": {
       "en": "Spout",
       "th": "ปลายพวย"
      },
      "thermo": {
       "en": "Thermometer",
       "th": "ที่วัดอุณหภูมิ"
      }
     },
     "pressure_bar": [
      0,
      0
     ],
     "ratio": [
      15,
      17
     ],
     "roasts": [
      "light",
      "medium"
     ],
     "sources": [
      {
       "title": "Wikipedia — Drip coffee",
       "url": "https://en.wikipedia.org/wiki/Drip_coffee"
      },
      {
       "file": "data/coffee/brewing.md",
       "title": "Coffee Expert Agent — data/coffee/brewing.md"
      }
     ],
     "steps": [
      {
       "body_en": "Hot water is poured over grounds in a paper-lined cone and drains by gravity — no pressure. The cup is clean with clear aroma.",
       "body_th": "รินน้ำร้อนผ่านผงกาแฟในกรวยที่รองด้วยกระดาษกรอง น้ำไหลลงด้วยแรงโน้มถ่วง ไม่ใช้แรงดัน ได้รสสะอาดและกลิ่นชัด",
       "callouts": [
        {
         "en": "Dripper: gravity, no pressure",
         "part": "dripper",
         "th": "ดริปเปอร์: ไหลด้วยแรงโน้มถ่วง",
         "value": null
        },
        {
         "en": "Gooseneck controls the pour",
         "part": "kettle",
         "th": "กาคอห่าน คุมสายน้ำ",
         "value": null
        },
        {
         "en": "Server catches the coffee",
         "part": "server",
         "th": "เหยือกรับกาแฟ",
         "value": null
        },
        {
         "en": "Scale: weight and timer",
         "part": "scale",
         "th": "ตาชั่ง: ชั่งน้ำและจับเวลา",
         "value": null
        }
       ],
       "chips_en": [
        "no pressure",
        "1:15–1:17",
        "92–96 °C"
       ],
       "chips_th": [
        "ไม่ใช้แรงดัน",
        "1:15–1:17",
        "92–96 °C"
       ],
       "lesson": "gauge",
       "title_en": "Pour-over",
       "title_th": "ดริป / Pour-over"
      },
      {
       "body_en": "Weigh the coffee, e.g. 20 g for 300–340 g of water. Grind medium-fine like granulated sugar. Light to medium roasts suit it best.",
       "body_th": "ชั่งกาแฟ เช่น 20 g ต่อน้ำ 300–340 g บดกลางค่อนละเอียดคล้ายน้ำตาลทราย เหมาะกับเมล็ดคั่วอ่อนถึงคั่วกลาง",
       "callouts": [
        {
         "en": "Medium-fine like sugar",
         "part": "dripper",
         "th": "บดกลาง-ละเอียดแบบน้ำตาลทราย",
         "value": null
        },
        {
         "en": "Weigh {v} coffee",
         "part": "scale",
         "th": "ชั่งผง {v}",
         "value": {
          "ref": "dose_g",
          "unit": "g"
         }
        }
       ],
       "chips_en": [
        "20 g → 300–340 g water",
        "sugar-like grind"
       ],
       "chips_th": [
        "20 g → น้ำ 300–340 g",
        "บดคล้ายน้ำตาลทราย"
       ],
       "lesson": "grind",
       "title_en": "1 · Weigh and grind",
       "title_th": "1 · ชั่งและบด"
      },
      {
       "body_en": "Place the paper filter in the dripper over the server, wet it with hot water, then discard the rinse water.",
       "body_th": "วางกระดาษกรองในดริปเปอร์บนเหยือก รินน้ำร้อนล้างกระดาษให้เปียกทั่ว แล้วเทน้ำล้างทิ้ง",
       "callouts": [
        {
         "en": "Rinse the paper",
         "part": "paper",
         "th": "ราดน้ำร้อนล้างกระดาษ",
         "value": null
        },
        {
         "en": "Discard the rinse water",
         "part": "server",
         "th": "เททิ้งน้ำล้าง",
         "value": null
        }
       ],
       "chips_en": [
        "paper filter",
        "rinse hot",
        "discard"
       ],
       "chips_th": [
        "กระดาษกรอง",
        "ล้างน้ำร้อน",
        "เทน้ำทิ้ง"
       ],
       "lesson": null,
       "title_en": "2 · Rinse the filter",
       "title_th": "2 · พับกระดาษและล้าง"
      },
      {
       "body_en": "Add the grounds, shake level, set everything on the scale and tare. Water at 92–96 °C.",
       "body_th": "ใส่ผงกาแฟ เขย่าให้หน้าเรียบ วางทั้งชุดบนตาชั่งแล้วกดศูนย์ น้ำร้อน 92–96 °C",
       "callouts": [
        {
         "en": "On the scale, tare",
         "part": "scale",
         "th": "วางบนตาชั่ง กดตั้งศูนย์",
         "value": null
        },
        {
         "en": "Water {v}",
         "part": "thermo",
         "th": "น้ำ {v}",
         "value": {
          "ref": "temp_c",
          "unit": "°C"
         }
        },
        {
         "en": "Shake the bed level",
         "part": "grounds",
         "th": "เขย่าผงให้เรียบ",
         "value": null
        }
       ],
       "chips_en": [
        "level bed",
        "scale = 0",
        "92–96 °C"
       ],
       "chips_th": [
        "หน้าเรียบ",
        "ตาชั่ง = 0",
        "92–96 °C"
       ],
       "lesson": null,
       "title_en": "3 · Add coffee, tare",
       "title_th": "3 · ใส่ผงและตั้งตาชั่ง"
      },
      {
       "body_en": "Pour about twice the coffee weight in water (20 g → ~40 g) and wait 30–45 s for the gas to escape; the bed puffs up.",
       "body_th": "รินน้ำประมาณสองเท่าของน้ำหนักกาแฟ (20 g → ~40 g) แล้วรอ 30–45 วินาทีให้ก๊าซออก ผงจะฟูขึ้น",
       "callouts": [
        {
         "en": "Pour about twice the dose",
         "part": "spout",
         "th": "เทน้ำราวสองเท่าของผง",
         "value": null
        },
        {
         "en": "Bed puffs up, wait",
         "part": "grounds",
         "th": "ผงฟูขึ้น (bloom) รอสักครู่",
         "value": null
        }
       ],
       "chips_en": [
        "2× coffee weight",
        "wait 30–45 s"
       ],
       "chips_th": [
        "น้ำ 2 เท่าของกาแฟ",
        "รอ 30–45 วินาที"
       ],
       "lesson": "timing",
       "title_en": "4 · Bloom",
       "title_th": "4 · Bloom"
      },
      {
       "body_en": "Pour in steady circles until you reach the target water weight; a gooseneck kettle makes the stream easy to control.",
       "body_th": "รินน้ำเป็นวงกลมต่อเนื่องจนครบน้ำหนักน้ำที่ตั้งไว้ ด้วยกาน้ำคอห่านจะคุมสายน้ำได้ง่าย",
       "callouts": [
        {
         "en": "Pour in steady circles",
         "part": "spout",
         "th": "เทวนเป็นวง สายน้ำนิ่ง",
         "value": null
        },
        {
         "en": "Water to coffee {v}",
         "part": "scale",
         "th": "น้ำ : กาแฟ {v}",
         "value": {
          "ref": "ratio",
          "unit": ""
         }
        }
       ],
       "chips_en": [
        "steady circles",
        "gooseneck kettle"
       ],
       "chips_th": [
        "วงกลมต่อเนื่อง",
        "กาคอห่าน"
       ],
       "lesson": null,
       "title_en": "5 · Pour in circles",
       "title_th": "5 · รินเป็นวง"
      },
      {
       "body_en": "Let it drain completely; total time 2:30–3:30. Much faster → grind finer; much slower → grind coarser.",
       "body_th": "ปล่อยให้น้ำไหลผ่านจนหมด เวลารวมทั้งหมด 2:30–3:30 นาที ถ้าเร็วกว่านี้มากลองบดละเอียดขึ้น ถ้าช้ากว่ามากลองบดหยาบขึ้น",
       "callouts": [
        {
         "en": "Total time {v}",
         "part": "scale",
         "th": "เวลารวม {v}",
         "value": {
          "ref": "time_s",
          "unit": "s"
         }
        },
        {
         "en": "Too fast: grind finer",
         "part": "dripper",
         "th": "ไหลเร็วไป = บดละเอียดขึ้น",
         "value": null
        },
        {
         "en": "Coffee collects here",
         "part": "server",
         "th": "กาแฟรวมในเหยือก",
         "value": null
        }
       ],
       "chips_en": [
        "total 2:30–3:30"
       ],
       "chips_th": [
        "รวม 2:30–3:30"
       ],
       "lesson": "timing",
       "title_en": "6 · Draw down",
       "title_th": "6 · รอน้ำไหลหมด"
      },
      {
       "body_en": "Lift off the dripper, throw away the filter with the grounds, and serve.",
       "body_th": "ยกดริปเปอร์ออก ทิ้งกระดาษพร้อมกาก แล้วรินเสิร์ฟ",
       "callouts": [
        {
         "en": "Lift off the dripper",
         "part": "dripper",
         "th": "ยกดริปเปอร์ออก",
         "value": null
        },
        {
         "en": "Bin the filter and grounds",
         "part": "paper",
         "th": "ทิ้งกระดาษพร้อมกาก",
         "value": null
        },
        {
         "en": "Pour and serve",
         "part": "server",
         "th": "รินเสิร์ฟ",
         "value": null
        }
       ],
       "chips_en": [
        "bin filter + grounds"
       ],
       "chips_th": [
        "ทิ้งกระดาษ + กาก"
       ],
       "lesson": null,
       "title_en": "7 · Serve",
       "title_th": "7 · เสิร์ฟ"
      }
     ],
     "temp_c": [
      92,
      96
     ],
     "th": "ดริป / Pour-over (V60)",
     "time_s": [
      150,
      210
     ]
    },
    {
     "dose_g": {
      "default": 20,
      "max": 60,
      "min": 10
     },
     "emoji": "🫙",
     "en": "French press",
     "grind_en": "Coarse, like breadcrumbs",
     "grind_rank": 7,
     "grind_th": "หยาบ คล้ายเกล็ดขนมปัง",
     "id": "frenchpress",
     "notes": [],
     "parts": {
      "brew": {
       "en": "Coffee",
       "th": "กาแฟ"
      },
      "carafe": {
       "en": "Carafe",
       "th": "โถแก้ว"
      },
      "cup": {
       "en": "Cup",
       "th": "แก้ว"
      },
      "fillLine": {
       "en": "Fill line",
       "th": "ขีดระดับน้ำ"
      },
      "grounds": {
       "en": "Grounds",
       "th": "ผงกาแฟ"
      },
      "mesh": {
       "en": "Metal mesh",
       "th": "ตะแกรงโลหะ"
      },
      "plunger": {
       "en": "Lid and plunger",
       "th": "ฝาและก้านกด"
      },
      "rod": {
       "en": "Plunger rod",
       "th": "ก้านกด"
      },
      "timer": {
       "en": "Timer",
       "th": "นาฬิกา"
      }
     },
     "pressure_bar": [
      0,
      0
     ],
     "ratio": [
      15,
      15
     ],
     "roasts": [
      "medium",
      "medium-dark"
     ],
     "sources": [
      {
       "title": "Wikipedia — French press",
       "url": "https://en.wikipedia.org/wiki/French_press"
      },
      {
       "file": "data/coffee/brewing.md",
       "title": "Coffee Expert Agent — data/coffee/brewing.md"
      }
     ],
     "steps": [
      {
       "body_en": "Grounds steep in hot water, then a metal mesh is pressed down — no pressure. Heavy body with coffee oils in the cup.",
       "body_th": "แช่ผงกาแฟในน้ำร้อนแล้วกดตะแกรงโลหะลง ไม่ใช้แรงดัน ได้บอดี้หนักและมีน้ำมันกาแฟติดมาด้วย",
       "callouts": [
        {
         "en": "Steeps, no pressure",
         "part": "carafe",
         "th": "แช่ผงในน้ำร้อน ไม่มีแรงดัน",
         "value": null
        },
        {
         "en": "Mesh pushes grounds down",
         "part": "mesh",
         "th": "ตะแกรงกดกากลงก้น",
         "value": null
        },
        {
         "en": "Lid with plunger",
         "part": "plunger",
         "th": "ฝาพร้อมก้านกด",
         "value": null
        }
       ],
       "chips_en": [
        "4 min steep",
        "1:15",
        "93–96 °C"
       ],
       "chips_th": [
        "แช่ 4 นาที",
        "1:15",
        "93–96 °C"
       ],
       "lesson": "gauge",
       "title_en": "French press",
       "title_th": "เฟรนช์เพรส"
      },
      {
       "body_en": "Grind coarse like breadcrumbs. Too fine makes the plunger hard to push and lets grounds slip past the mesh into the cup.",
       "body_th": "บดหยาบคล้ายเกล็ดขนมปัง ถ้าบดละเอียดเกินไปจะกดก้านยากและผงเล็ดลอดตะแกรงลงไปในแก้ว",
       "callouts": [
        {
         "en": "Coarse like breadcrumbs",
         "part": "carafe",
         "th": "บดหยาบแบบเกล็ดขนมปัง",
         "value": null
        },
        {
         "en": "Too fine slips past the mesh",
         "part": "mesh",
         "th": "บดละเอียดไป ผงลอดตะแกรง",
         "value": null
        }
       ],
       "chips_en": [
        "breadcrumb-coarse",
        "too fine = hard to press"
       ],
       "chips_th": [
        "หยาบคล้ายเกล็ดขนมปัง",
        "ละเอียดเกิน = กดยาก"
       ],
       "lesson": "grind",
       "title_en": "1 · Grind coarse",
       "title_th": "1 · บดหยาบ"
      },
      {
       "body_en": "Put the grounds in the carafe and pour 93–96 °C water at 1:15 (e.g. 20 g to 300 g water).",
       "body_th": "ใส่ผงกาแฟลงโถ แล้วเทน้ำร้อน 93–96 °C ในอัตราส่วน 1:15 (เช่น 20 g ต่อน้ำ 300 g)",
       "callouts": [
        {
         "en": "Coffee {v}",
         "part": "grounds",
         "th": "ผง {v}",
         "value": {
          "ref": "dose_g",
          "unit": "g"
         }
        },
        {
         "en": "Water to coffee {v}",
         "part": "fillLine",
         "th": "น้ำ : กาแฟ {v}",
         "value": {
          "ref": "ratio",
          "unit": ""
         }
        },
        {
         "en": "Water {v}",
         "part": "brew",
         "th": "น้ำ {v}",
         "value": {
          "ref": "temp_c",
          "unit": "°C"
         }
        }
       ],
       "chips_en": [
        "1:15",
        "20 g → 300 g"
       ],
       "chips_th": [
        "1:15",
        "20 g → 300 g"
       ],
       "lesson": null,
       "title_en": "2 · Coffee and water",
       "title_th": "2 · ใส่ผงและน้ำ"
      },
      {
       "body_en": "Set the lid with the plunger on top (don't press yet) and time 4 minutes.",
       "body_th": "วางฝาพร้อมก้านกดไว้ด้านบน (ยังไม่กด) แล้วจับเวลา 4 นาที",
       "callouts": [
        {
         "en": "Steep {v}",
         "part": "timer",
         "th": "แช่ {v}",
         "value": {
          "ref": "time_s",
          "unit": "s"
         }
        },
        {
         "en": "Lid on, don't press yet",
         "part": "plunger",
         "th": "วางฝา ยังไม่กด",
         "value": null
        }
       ],
       "chips_en": [
        "4 minutes",
        "don't press yet"
       ],
       "chips_th": [
        "4 นาที",
        "ยังไม่กด"
       ],
       "lesson": "timing",
       "title_en": "3 · Lid on, steep 4 min",
       "title_th": "3 · ปิดฝาแช่ 4 นาที"
      },
      {
       "body_en": "Press the plunger down slowly all the way; the mesh pushes the grounds to the bottom.",
       "body_th": "กดก้านกรองลงช้า ๆ จนสุด ตะแกรงจะดันกากลงไปก้นโถ",
       "callouts": [
        {
         "en": "Press slowly all the way",
         "part": "rod",
         "th": "กดลงช้า ๆ จนสุด",
         "value": null
        },
        {
         "en": "Mesh pushes grounds down",
         "part": "mesh",
         "th": "ตะแกรงดันกากลงก้น",
         "value": null
        }
       ],
       "chips_en": [
        "press slowly",
        "all the way"
       ],
       "chips_th": [
        "กดช้า ๆ",
        "จนสุด"
       ],
       "lesson": null,
       "title_en": "4 · Press slowly",
       "title_th": "4 · กดลงช้า ๆ"
      },
      {
       "body_en": "Pour everything out right after pressing; left in the carafe it keeps extracting and turns bitter.",
       "body_th": "รินกาแฟออกจากโถทันทีหลังกด ถ้าทิ้งไว้ในโถกาแฟจะสกัดต่อจนขม",
       "callouts": [
        {
         "en": "Pour it all out now",
         "part": "carafe",
         "th": "รินออกให้หมดทันที",
         "value": null
        },
        {
         "en": "Left in the carafe = bitter",
         "part": "cup",
         "th": "ค้างในโถนาน = ขม",
         "value": null
        }
       ],
       "chips_en": [
        "pour now",
        "left in = bitter"
       ],
       "chips_th": [
        "รินทันที",
        "ทิ้งไว้ = ขม"
       ],
       "lesson": null,
       "title_en": "5 · Pour at once",
       "title_th": "5 · รินออกทันที"
      }
     ],
     "temp_c": [
      93,
      96
     ],
     "th": "เฟรนช์เพรส (French press)",
     "time_s": [
      240,
      240
     ]
    },
    {
     "dose_g": {
      "default": 15,
      "max": 20,
      "min": 14
     },
     "emoji": "🧪",
     "en": "AeroPress",
     "grind_en": "Medium to medium-fine",
     "grind_rank": 4,
     "grind_th": "กลางถึงกลางค่อนละเอียด",
     "id": "aeropress",
     "notes": [
      {
       "en": "Hand-press pressure: sources differ, roughly 0.25–0.75 bar (under 1 bar, so it is not true espresso)",
       "th": "แรงดันจากมือกด: แต่ละแหล่งระบุต่างกันราว 0.25–0.75 บาร์ (ต่ำกว่า 1 บาร์ จึงไม่ใช่เอสเปรสโซจริง)"
      },
      {
       "en": "Roast: brewing.md says any roast works, roast.md says light to medium — the app follows light–medium and warns outside it",
       "th": "ระดับคั่ว: brewing.md บอกว่าใช้ได้ทุกระดับ แต่ roast.md บอกคั่วอ่อนถึงคั่วกลาง — แอปยึดคั่วอ่อน–กลางและเตือนเมื่อเลือกนอกช่วงนี้"
      }
     ],
     "parts": {
      "brew": {
       "en": "Coffee",
       "th": "กาแฟ"
      },
      "cap": {
       "en": "Filter cap",
       "th": "ฝากรอง"
      },
      "chamber": {
       "en": "Chamber",
       "th": "กระบอก"
      },
      "marks": {
       "en": "Level marks",
       "th": "ขีดระดับ"
      },
      "mug": {
       "en": "Mug",
       "th": "แก้ว"
      },
      "paper": {
       "en": "Paper filter",
       "th": "กระดาษกรอง"
      },
      "plunger": {
       "en": "Plunger",
       "th": "ลูกสูบ"
      },
      "puck": {
       "en": "Puck",
       "th": "ก้อนกาก"
      },
      "seal": {
       "en": "Rubber seal",
       "th": "ยางลูกสูบ"
      },
      "stirrer": {
       "en": "Stirrer",
       "th": "ไม้คน"
      },
      "timer": {
       "en": "Timer",
       "th": "นาฬิกา"
      }
     },
     "pressure_bar": [
      0.25,
      0.75
     ],
     "ratio": [
      12,
      15
     ],
     "roasts": [
      "light",
      "medium"
     ],
     "sources": [
      {
       "title": "Wikipedia — AeroPress",
       "url": "https://en.wikipedia.org/wiki/AeroPress"
      },
      {
       "file": "data/coffee/brewing.md",
       "title": "Coffee Expert Agent — data/coffee/brewing.md"
      }
     ],
     "steps": [
      {
       "body_en": "Grounds steep in the chamber, then you push the plunger by hand through a paper filter at under 1 bar. Flexible and easy to carry.",
       "body_th": "แช่ผงกาแฟในกระบอกแล้วใช้มือกดลูกสูบดันน้ำผ่านกระดาษกรอง แรงดันต่ำกว่า 1 บาร์ ยืดหยุ่นสูงและพกพาง่าย",
       "callouts": [
        {
         "en": "Grounds steep in here",
         "part": "chamber",
         "th": "แช่ผงในกระบอก",
         "value": null
        },
        {
         "en": "Hand press, {v}",
         "part": "plunger",
         "th": "กดด้วยมือ แรงดัน {v}",
         "value": {
          "ref": "pressure_bar",
          "unit": "bar"
         }
        },
        {
         "en": "Cap holds the paper filter",
         "part": "cap",
         "th": "ฝาใส่กระดาษกรอง",
         "value": null
        }
       ],
       "chips_en": [
        "< 1 bar",
        "1:12–1:15",
        "80–90 °C"
       ],
       "chips_th": [
        "< 1 บาร์",
        "1:12–1:15",
        "80–90 °C"
       ],
       "lesson": "gauge",
       "title_en": "AeroPress",
       "title_th": "แอโรเพรส"
      },
      {
       "body_en": "Weigh 14–20 g (competition-standard recipes) and grind medium to medium-fine.",
       "body_th": "ชั่งกาแฟ 14–20 g (สูตรมาตรฐานการแข่งขัน) บดกลางถึงกลางค่อนละเอียด",
       "callouts": [
        {
         "en": "Dose {v}, medium-fine",
         "part": "chamber",
         "th": "ผง {v} บดกลางถึงกลางละเอียด",
         "value": {
          "ref": "dose_g",
          "unit": "g"
         }
        }
       ],
       "chips_en": [
        "14–20 g",
        "medium grind"
       ],
       "chips_th": [
        "14–20 g",
        "บดกลาง"
       ],
       "lesson": "grind",
       "title_en": "1 · Weigh and grind",
       "title_th": "1 · ชั่งและบด"
      },
      {
       "body_en": "Put a paper filter in the cap, rinse it, screw the cap onto the chamber and set it on the mug.",
       "body_th": "ใส่กระดาษกรองในฝากรอง รินน้ำร้อนล้าง แล้วขันฝาเข้ากับกระบอก วางบนแก้ว",
       "callouts": [
        {
         "en": "Rinse the paper",
         "part": "paper",
         "th": "ล้างกระดาษด้วยน้ำร้อน",
         "value": null
        },
        {
         "en": "Screw the cap on",
         "part": "cap",
         "th": "ขันฝาเข้ากระบอก",
         "value": null
        },
        {
         "en": "Set on the mug",
         "part": "mug",
         "th": "วางบนแก้ว",
         "value": null
        }
       ],
       "chips_en": [
        "cap + paper",
        "on the mug"
       ],
       "chips_th": [
        "ฝากรอง + กระดาษ",
        "วางบนแก้ว"
       ],
       "lesson": null,
       "title_en": "2 · Filter in the cap",
       "title_th": "2 · ใส่กระดาษกรอง"
      },
      {
       "body_en": "Add the grounds, pour 80–90 °C water at 1:12–1:15 (200–230 ml) and stir gently.",
       "body_th": "ใส่ผงกาแฟ แล้วเทน้ำ 80–90 °C ในอัตราส่วน 1:12–1:15 (น้ำ 200–230 ml) คนเบา ๆ",
       "callouts": [
        {
         "en": "Water to coffee {v}",
         "part": "marks",
         "th": "น้ำ : กาแฟ {v}",
         "value": {
          "ref": "ratio",
          "unit": ""
         }
        },
        {
         "en": "Water {v}",
         "part": "brew",
         "th": "น้ำ {v}",
         "value": {
          "ref": "temp_c",
          "unit": "°C"
         }
        },
        {
         "en": "Stir gently",
         "part": "stirrer",
         "th": "คนเบา ๆ",
         "value": null
        }
       ],
       "chips_en": [
        "80–90 °C",
        "200–230 ml water"
       ],
       "chips_th": [
        "80–90 °C",
        "น้ำ 200–230 ml"
       ],
       "lesson": null,
       "title_en": "3 · Coffee and water",
       "title_th": "3 · ใส่ผงและน้ำ"
      },
      {
       "body_en": "Seat the plunger just enough to stop dripping and steep 1–2 minutes (the inverted method gives better control of steep time).",
       "body_th": "ใส่ลูกสูบพอให้ปิดกระบอกกันน้ำหยด แล้วแช่ 1–2 นาที (วิธีกลับหัว Inverted ช่วยคุมเวลาแช่ได้ดีกว่า)",
       "callouts": [
        {
         "en": "Steep {v}",
         "part": "timer",
         "th": "แช่ {v}",
         "value": {
          "ref": "time_s",
          "unit": "s"
         }
        },
        {
         "en": "Seat the plunger to stop drips",
         "part": "seal",
         "th": "เสียบลูกสูบกันหยด",
         "value": null
        }
       ],
       "chips_en": [
        "steep 1–2 min",
        "inverted works"
       ],
       "chips_th": [
        "แช่ 1–2 นาที",
        "Inverted ได้"
       ],
       "lesson": "timing",
       "title_en": "4 · Steep 1–2 min",
       "title_th": "4 · แช่ 1–2 นาที"
      },
      {
       "body_en": "Press the plunger down slowly over about 20–30 s; your hand makes under 1 bar of pressure.",
       "body_th": "กดลูกสูบลงช้า ๆ ประมาณ 20–30 วินาที แรงกดของมือสร้างแรงดันต่ำกว่า 1 บาร์",
       "callouts": [
        {
         "en": "Press slowly, {v}",
         "part": "plunger",
         "th": "กดช้า ๆ แรงดัน {v}",
         "value": {
          "ref": "pressure_bar",
          "unit": "bar"
         }
        },
        {
         "en": "Coffee into the mug",
         "part": "mug",
         "th": "กาแฟไหลลงแก้ว",
         "value": null
        }
       ],
       "chips_en": [
        "press 20–30 s",
        "< 1 bar"
       ],
       "chips_th": [
        "กด 20–30 วินาที",
        "< 1 บาร์"
       ],
       "lesson": "gauge",
       "title_en": "5 · Press slowly",
       "title_th": "5 · กดลงช้า ๆ"
      },
      {
       "body_en": "Lift the chamber off the mug, remove the cap and push the puck and filter straight into the bin.",
       "body_th": "ยกกระบอกออกจากแก้ว ถอดฝากรองแล้วดันกากกับกระดาษทิ้งลงถังได้เลย",
       "callouts": [
        {
         "en": "Remove the cap",
         "part": "cap",
         "th": "ถอดฝากรอง",
         "value": null
        },
        {
         "en": "Pop the puck in the bin",
         "part": "puck",
         "th": "ดันกากทิ้งถังขยะ",
         "value": null
        },
        {
         "en": "Lift off the mug",
         "part": "chamber",
         "th": "ยกกระบอกออกจากแก้ว",
         "value": null
        }
       ],
       "chips_en": [
        "pop the puck"
       ],
       "chips_th": [
        "ดันกากทิ้ง"
       ],
       "lesson": null,
       "title_en": "6 · Serve and pop the puck",
       "title_th": "6 · เสิร์ฟและดันกากทิ้ง"
      }
     ],
     "temp_c": [
      80,
      90
     ],
     "th": "แอโรเพรส (AeroPress)",
     "time_s": [
      60,
      120
     ]
    }
   ],
   "moka_tips": {
    "bitter": [
     {
      "en": "Take it off the heat as soon as you hear the gurgle and cool the base in cold water",
      "th": "ยกลงทันทีเมื่อได้ยินเสียงเดือดฟู่ แล้วแช่ฐานในน้ำเย็นเพื่อหยุดการสกัด"
     },
     {
      "en": "Start with hot water to cut the time the coffee sits on the heat",
      "th": "ใช้น้ำร้อนเติมตั้งแต่แรก ลดเวลาที่กาแฟโดนความร้อน"
     }
    ],
    "sour": [
     {
      "en": "No temperature/time control: grind a little finer (still coarser than espresso)",
      "th": "ไม่มีปุ่มคุมอุณหภูมิ/เวลา: ลองบดละเอียดขึ้นทีละน้อย (ยังต้องหยาบกว่าเอสเปรสโซ)"
     }
    ],
    "strong": [],
    "weak": []
   }
  };
  if (typeof module !== "undefined" && module.exports) module.exports = MACHINES;
  else root.MACHINES = MACHINES;
})(typeof window !== "undefined" ? window : globalThis);
