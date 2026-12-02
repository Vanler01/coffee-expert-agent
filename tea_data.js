// สร้างอัตโนมัติจาก make_barista_data.py (data/tea_history.json + tea_sites.json + tea_history_tr.json) — ห้ามแก้ด้วยมือ
window.TEA_DATA = {
 "_note": "Spread of tea as a graph. confidence: documented = supported by a source we fetched; traditional = legend/tradition; disputed = sources disagree or origin story contested. Thai tea history is poorly documented. See data/tea_quotes.json for supporting quotes.",
 "edges": [
  {
   "confidence": "documented",
   "en": "Tea culture codified in The Classic of Tea",
   "era": "ค.ศ. 760–762",
   "era_en": "760–762 CE",
   "from": "china-origin",
   "how_en": "Tea culture developed further within China",
   "how_th": "วัฒนธรรมชาพัฒนาต่อภายในจีน",
   "mode": "local",
   "th": "วัฒนธรรมชาพัฒนาเป็นตำรา (Cha Jing)",
   "to": "china-tang",
   "via": [
    [
     27.5,
     107
    ],
    [
     29.5,
     114
    ]
   ]
  },
  {
   "confidence": "traditional",
   "en": "Legend of origin vs. Han-dynasty evidence",
   "era": "2737 BCE (ตำนาน) / ศตวรรษที่ 2 BCE",
   "era_en": "2737 BCE (legend) / 2nd century BCE",
   "from": "shennong-legend",
   "how_en": "Legend, not a real journey",
   "how_th": "ตำนาน ไม่ใช่การเดินทางจริง",
   "mode": "legend",
   "th": "ตำนานเล่าต้นกำเนิด ส่วนหลักฐานจริงเริ่มสมัยฮั่น",
   "to": "china-origin",
   "via": []
  },
  {
   "confidence": "documented",
   "en": "Trade of tea for horses with Tibet",
   "era": "ถัง–ซ่ง",
   "era_en": "Tang–Song",
   "from": "china-tang",
   "how_en": "Horse caravans over the Sichuan mountains to Tibet",
   "how_th": "คาราวานม้าผ่านภูเขาซื่อชวนสู่ทิเบต",
   "mode": "land",
   "th": "ค้าชาแลกม้ากับทิเบต",
   "to": "tea-horse-road",
   "via": [
    [
     30.4,
     114.3
    ],
    [
     30.66,
     104.06
    ],
    [
     30.0,
     103.0
    ],
    [
     30.05,
     101.96
    ],
    [
     29.7,
     97.0
    ]
   ]
  },
  {
   "confidence": "documented",
   "en": "Tea seeds from China to Japan (Saichō 805, Eisai 1191)",
   "era": "ค.ศ. 805–1191",
   "era_en": "805–1191 CE",
   "from": "china-tang",
   "how_en": "By ship from Ningbo across the East China Sea",
   "how_th": "เรือจากท่าหนิงปัวข้ามทะเลจีนตะวันออก",
   "mode": "sea",
   "th": "เมล็ดชาจากจีนสู่ญี่ปุ่น (Saichō 805, Eisai 1191)",
   "to": "japan-intro",
   "via": [
    [
     29.9,
     122.6
    ],
    [
     31.0,
     125.5
    ],
    [
     32.6,
     128.2
    ]
   ]
  },
  {
   "confidence": "documented",
   "en": "Song-style powdered tea becomes matcha and chanoyu in Japan",
   "era": "ศตวรรษที่ 14–16",
   "era_en": "14th–16th centuries",
   "from": "japan-intro",
   "how_en": "Song-style powdered tea developed further within Japan",
   "how_th": "ชาผงแบบซ่งพัฒนาต่อในญี่ปุ่น",
   "mode": "local",
   "th": "ชาผงแบบซ่งพัฒนาเป็นมัทฉะและพิธีชงชาในญี่ปุ่น",
   "to": "japan-matcha",
   "via": []
  },
  {
   "confidence": "documented",
   "en": "Tea overland via the Silk Road as 'chai' (exact date unknown)",
   "era": "ไม่ระบุ",
   "era_en": "Not specified",
   "from": "china-tang",
   "how_en": "Overland Silk Road (Xi'an → Dunhuang → Kashgar → Samarkand)",
   "how_th": "เส้นทางสายไหมทางบก (ซีอาน → ตุนหวง → คาชการ์ → ซามาร์คันด์)",
   "mode": "land",
   "th": "ชาไปทางบกตามเส้นทางสายไหมในชื่อ chai (ปีที่แน่ชัดไม่ทราบ)",
   "to": "persia-turkey-arab",
   "via": [
    [
     34.3,
     108.9
    ],
    [
     36.06,
     103.8
    ],
    [
     40.14,
     94.66
    ],
    [
     39.47,
     75.99
    ],
    [
     39.65,
     66.96
    ],
    [
     37.66,
     62.19
    ]
   ]
  },
  {
   "confidence": "disputed",
   "en": "Tea carried by caravan from China to Russia",
   "era": "ศตวรรษที่ 17",
   "era_en": "17th century",
   "from": "china-tang",
   "how_en": "Camel caravans via Mongolia and Siberia (Kyakhta)",
   "how_th": "คาราวานอูฐผ่านมองโกเลียและไซบีเรีย (ด่านเกียคตา)",
   "mode": "land",
   "th": "ชาส่งทางคาราวานจากจีนถึงรัสเซีย",
   "to": "russia",
   "via": [
    [
     39.9,
     116.4
    ],
    [
     40.8,
     114.9
    ],
    [
     50.35,
     106.45
    ],
    [
     52.29,
     104.3
    ],
    [
     56.5,
     84.97
    ],
    [
     58.2,
     68.25
    ]
   ]
  },
  {
   "confidence": "documented",
   "en": "Tea by sea to the Portuguese and Dutch",
   "era": "ค.ศ. 1516–ต้นศตวรรษที่ 17",
   "era_en": "1516 – early 17th century",
   "from": "china-tang",
   "how_en": "Ships from Macau round the Cape of Good Hope to Europe",
   "how_th": "เรือจากมาเก๊า อ้อมแหลมกู๊ดโฮปถึงยุโรป",
   "mode": "sea",
   "th": "ชาไปทางทะเลถึงโปรตุเกสและดัตช์",
   "to": "portugal-netherlands",
   "via": [
    [
     22.2,
     113.55
    ],
    [
     12,
     112
    ],
    [
     3,
     106
    ],
    [
     1.0,
     104.8
    ],
    [
     2.5,
     101.2
    ],
    [
     6.0,
     94.5
    ],
    [
     6,
     80
    ],
    [
     -5,
     70
    ],
    [
     -30,
     42
    ],
    [
     -35.5,
     20
    ],
    [
     -34,
     10
    ],
    [
     -15,
     0
    ],
    [
     5,
     -18
    ],
    [
     20,
     -22
    ],
    [
     33,
     -15
    ]
   ]
  },
  {
   "confidence": "documented",
   "en": "Tea reaches Britain via a Portuguese princess and the Dutch word",
   "era": "ค.ศ. 1657–1664",
   "era_en": "1657–1664 CE",
   "from": "portugal-netherlands",
   "how_en": "North by sea to London",
   "how_th": "ทางเรือขึ้นเหนือถึงลอนดอน",
   "mode": "sea",
   "th": "ชาถึงอังกฤษ ผ่านเจ้าหญิงโปรตุเกสและคำจากดัตช์",
   "to": "britain",
   "via": [
    [
     43.5,
     -10.5
    ],
    [
     48.3,
     -6.0
    ],
    [
     50.0,
     -2.5
    ],
    [
     50.9,
     1.2
    ]
   ]
  },
  {
   "confidence": "disputed",
   "en": "Bergamot-flavoured black tea named Earl Grey (origin of name disputed)",
   "era": "ทศวรรษ 1830–1880",
   "era_en": "1830s–1880s",
   "from": "britain",
   "how_en": "Created and named in England",
   "how_th": "คิดค้น/ตั้งชื่อขึ้นในอังกฤษ",
   "mode": "local",
   "th": "ชาดำแต่งกลิ่นเบอร์กาม็อต ตั้งชื่อ Earl Grey (ที่มาของชื่อโต้แย้ง)",
   "to": "earl-grey",
   "via": [
    [
     53.5,
     -1.2
    ]
   ]
  },
  {
   "confidence": "documented",
   "en": "British introduce tea culture and plantations in Assam",
   "era": "ค.ศ. 1836",
   "era_en": "1836 CE",
   "from": "britain",
   "how_en": "Ships round Africa to Calcutta, then up to Assam",
   "how_th": "เรืออ้อมแอฟริกาถึงกัลกัตตา แล้วขึ้นไปอัสสัม",
   "mode": "sea",
   "th": "อังกฤษนำวัฒนธรรมชาเข้าอินเดียและตั้งไร่ที่อัสสัม",
   "to": "india",
   "via": [
    [
     50.9,
     1.2
    ],
    [
     50.0,
     -2.5
    ],
    [
     48.3,
     -6.0
    ],
    [
     35,
     -16
    ],
    [
     15,
     -24
    ],
    [
     0,
     -12
    ],
    [
     -20,
     4
    ],
    [
     -35.5,
     20
    ],
    [
     -28,
     45
    ],
    [
     -5,
     72
    ],
    [
     8,
     82
    ],
    [
     16,
     86
    ],
    [
     21.6,
     88.2
    ]
   ]
  },
  {
   "confidence": "documented",
   "en": "Tea reaches Thailand from China via trade",
   "era": "ก่อน ค.ศ. 1685",
   "era_en": "Before 1685 CE",
   "from": "china-tang",
   "how_en": "Junk trade via the South China Sea and Gulf of Thailand",
   "how_th": "เรือสำเภาค้าขายผ่านทะเลจีนใต้และอ่าวไทย",
   "mode": "sea",
   "th": "ชาเข้าไทยจากจีนทางการค้า",
   "to": "thailand-early",
   "via": [
    [
     22.2,
     113.55
    ],
    [
     15,
     111.5
    ],
    [
     8.0,
     105.8
    ],
    [
     10.5,
     101.5
    ],
    [
     12.8,
     100.6
    ]
   ]
  },
  {
   "confidence": "disputed",
   "en": "Develops into iced milk tea (poorly documented)",
   "era": "ไม่ระบุ",
   "era_en": "Not specified",
   "from": "thailand-early",
   "how_en": "Developed further within Thailand",
   "how_th": "พัฒนาต่อในประเทศไทย",
   "mode": "local",
   "th": "พัฒนาเป็นชาเย็นใส่นม (ไม่มีเอกสารชัดเจน)",
   "to": "thai-tea-style",
   "via": []
  },
  {
   "confidence": "disputed",
   "en": "Speculation that milk reflects Western/British influence (unconfirmed)",
   "era": "ไม่ระบุ",
   "era_en": "Not specified",
   "from": "britain",
   "how_en": "Influence (unconfirmed), not a real route",
   "how_th": "อิทธิพลทางความคิด (ยังไม่ยืนยัน) ไม่ใช่เส้นทางจริง",
   "mode": "idea",
   "th": "ข้อสันนิษฐานว่านมมาจากอิทธิพลตะวันตก/อังกฤษ (ไม่ยืนยัน)",
   "to": "thai-tea-style",
   "via": []
  }
 ],
 "handwritten_diff_th": [
  "ผังเขียนว่า จีน → ญี่ปุ่น (มัทฉะ): ถูกบางส่วน ญี่ปุ่นได้เมล็ดชาจากจีนปี 805/806 และ Eisai นำชาผงแบบซ่งกลับมาปี 1191 แต่มัทฉะสมัยใหม่ (tencha พรางแสง โม่หิน) ได้รับการพัฒนาในญี่ปุ่นเอง ขณะที่ชาผงในจีนเลิกนิยมสมัยหมิง (Wikipedia: Matcha) การว่า 'Eisai นำมัทฉะมา' เป็นการยกเครดิต (credited) ไม่ใช่ข้อเท็จจริงที่ยืนยันเต็มที่",
  "ผังเขียนว่า จีน → อังกฤษ (ชาแดง/ชาดำ, Earl Grey): ชาแดงในภาษาจีน (hóngchá) คือชาที่อังกฤษเรียก black tea เป็นคำเดียวกัน ส่วนชาไปอังกฤษผ่านการค้าโปรตุเกสและดัตช์ ศัพท์ tea มาทางดัตช์ และธรรมเนียมดื่มชาเข้าราชสำนักผ่าน Catherine of Braganza เจ้าหญิงโปรตุเกส ปี 1662 เราไม่พบแหล่งที่ระบุเส้นทางซื้อชาของอังกฤษในช่วงแรกว่าตรงจากจีนหรือไม่",
  "Earl Grey ไม่ได้มาจากจีน: ที่มาของชื่อยังโต้แย้ง เรื่องเล่าว่าขุนนางจีนทำให้ Earl Grey เป็นเรื่อง 'apocryphal' (Wikipedia) เพราะในเวลานั้นจีนยังไม่ใช้น้ำมันเบอร์กาม็อตแต่งกลิ่นชา และเบอร์กาม็อตปลูกที่คาลาเบรีย อิตาลี ส่วน Jacksons of Piccadilly อ้างปี 1830 และโฆษณาเก่าสุดที่ตรวจสอบได้มาจากทศวรรษ 1880",
  "ผังเขียนว่า จีน → ไทย (ชาไทย): ถูกที่ว่าชาเข้าไทยจากจีนผ่านการค้า (บันทึกอยุธยาปี 1685/1687 ว่าดื่มชาร้อนไม่หวานแบบจีน) แต่ชาไทยแบบเย็นใส่นมไม่ได้มาจากอังกฤษโดยตรงตามหลักฐาน ที่มาของมันไม่มีเอกสารชัดเจน มีเพียงข้อสันนิษฐานว่านมอาจมาจากอิทธิพลตะวันตก/อังกฤษ ในยุคจอมพล ป. หรือธรรมเนียมชาอังกฤษต้นศตวรรษที่ 19 ซึ่งยังไม่ยืนยัน ส่วนที่ว่าผ่านผู้อพยพชาวจีน เราไม่พบแหล่งที่อ้างได้ จึงไม่ระบุ",
  "ผังเขียนว่า จีน → อาหรับ: ชาไปทางบกในชื่อ 'chai' ผ่านเอเชียกลางและเปอร์เซีย (WALS/Wikipedia) ไม่ใช่ทางทะเลแบบยุโรป และตุรกีเพิ่งส่งเสริมการดื่มชาแทนกาแฟหลังออตโตมันล่มสลาย (เริ่มทดลองปลูกที่ไรซ์ปี 1912) ส่วนที่ว่าโลกอาหรับ 'ได้ชาช้า' นั้น เราไม่พบแหล่งที่ระบุปีของโลกอาหรับโดยรวม จึงไม่ยืนยัน มีแต่บันทึกนักเดินทางอาหรับหลังปี 879 ที่กล่าวถึงภาษีชาในกว่างโจว",
  "ผังเป็นเส้นตรงจากจีนออกไป 4 ทาง แต่ความจริงมีเส้นทางอื่นด้วย เช่น ทิเบต (ชา-ม้า) รัสเซีย (คาราวาน) โปรตุเกสและดัตช์ (ทะเล) และอินเดีย ซึ่งมีชาป่าพื้นเมืองในอัสสัมอยู่ก่อนที่อังกฤษนำวัฒนธรรมชาเข้ามาปี 1836 และอังกฤษ → อินเดีย → masala chai (ซึ่งการดื่มชาดำในอินเดียเพิ่มขึ้นหลังแคมเปญของ Indian Tea Association)",
  "ผังไม่มีเส้น 'อังกฤษ → ไทย' ที่ยืนยันได้ จึงวาดเป็นเส้นข้อสันนิษฐาน (disputed) ในไฟล์นี้"
 ],
 "nodes": [
  {
   "confidence": "traditional",
   "emoji": "📜",
   "en": "Legend of Emperor Shennong",
   "era": "ตำนาน ราว 2737 BCE",
   "era_en": "Legend, c. 2737 BCE",
   "geo": {
    "countries": [
     "China"
    ],
    "lat": 34.6,
    "lon": 112.4,
    "place_en": "Central China (legend, no real site)",
    "place_th": "ภาคกลางของจีน (ตำนาน ไม่มีสถานที่จริง)"
   },
   "id": "shennong-legend",
   "short_en": "Shennong legend",
   "short_th": "ตำนานเสินหนง",
   "sources": [
    "https://en.wikipedia.org/wiki/History_of_tea"
   ],
   "summary_en": "Chinese legend says leaves blew into Emperor Shennong's boiled water around 2737 BCE. A legend, not historical evidence. A later Japanese legend says tea grew from Bodhidharma's eyelids.",
   "summary_th": "ตำนานจีนเล่าว่าใบชาปลิวตกลงในน้ำต้มของจักรพรรดิ Shennong ราว 2737 ปีก่อนคริสตกาล เป็นตำนาน ไม่ใช่หลักฐานทางประวัติศาสตร์ ตำนานญี่ปุ่นยุคหลังเล่าว่าชาเกิดจากเปลือกตาของ Bodhidharma",
   "th": "ตำนานจักรพรรดิ Shennong ค้นพบชา"
  },
  {
   "confidence": "documented",
   "emoji": "🌱",
   "en": "China and the botanical origin (Han evidence)",
   "era": "ศตวรรษที่ 2 BCE (หลักฐานกายภาพ); 59 BCE (บันทึกต้มชา)",
   "era_en": "2nd century BCE (physical evidence); 59 BCE (record of brewing tea)",
   "geo": {
    "countries": [
     "China"
    ],
    "lat": 24.5,
    "lon": 101.0,
    "place_en": "Yunnan, SW China",
    "place_th": "ยูนนาน ตะวันตกเฉียงใต้ของจีน"
   },
   "id": "china-origin",
   "short_en": "China, birthplace of tea",
   "short_th": "จีน บ้านเกิดชา",
   "sources": [
    "https://en.wikipedia.org/wiki/History_of_tea",
    "https://en.wikipedia.org/wiki/Tea"
   ],
   "summary_en": "Tea originated around the borderlands of SW China, NE India and N Myanmar. The earliest physical evidence known is tea from Emperor Jing of Han's mausoleum (found 2016), showing Han emperors drank it by the 2nd century BCE; Wang Bao's 59 BCE contract is the first known reference to boiling tea.",
   "summary_th": "ต้นชามีถิ่นกำเนิดบริเวณรอยต่อตะวันตกเฉียงใต้ของจีน อินเดียตะวันออกเฉียงเหนือ และเมียนมาตอนเหนือ หลักฐานกายภาพที่เก่าที่สุดที่ทราบคือตัวอย่างชาจากสุสานจักรพรรดิ Jing แห่งฮั่น (พบปี 2016) บอกว่าราชสำนักฮั่นดื่มชาในศตวรรษที่ 2 BCE และสัญญาของ Wang Bao ปี 59 BCE เป็นการอ้างถึงการต้มชาที่เก่าที่สุดที่ทราบ",
   "th": "จีน/ต้นกำเนิดชา (หลักฐานฮั่นและงานเขียนยุคแรก)"
  },
  {
   "confidence": "documented",
   "emoji": "📖",
   "en": "Tang China: Lu Yu and The Classic of Tea",
   "era": "ค.ศ. 760–762",
   "era_en": "760–762 CE",
   "geo": {
    "countries": [
     "China"
    ],
    "lat": 30.87,
    "lon": 120.09,
    "place_en": "Huzhou, where Lu Yu wrote",
    "place_th": "หูโจว ที่ลู่อวี่เขียนตำรา"
   },
   "id": "china-tang",
   "short_en": "Tang: Lu Yu's Classic",
   "short_th": "ยุคถัง: ตำราชาของลู่อวี่",
   "sources": [
    "https://en.wikipedia.org/wiki/The_Classic_of_Tea",
    "https://en.wikipedia.org/wiki/Matcha"
   ],
   "summary_en": "Lu Yu wrote The Classic of Tea between 760 and 762 CE, the first known tea monograph. His manuscript is lost; the earliest surviving editions are Ming. Song-dynasty 'mo cha' (powdered tea whisked with a bamboo whisk) is the style Japan inherited.",
   "summary_th": "Lu Yu เขียน The Classic of Tea (Cha Jing) ระหว่างปี 760–762 ซึ่งเป็นตำราชาเล่มแรกที่ทราบของโลก ต้นฉบับหายไป ฉบับเก่าสุดที่เหลือมาจากสมัยหมิง ผงชาแบบ 'mo cha' ตีด้วยแปรงไม้ไผ่ในจีนสมัยซ่งเป็นต้นแบบที่ญี่ปุ่นรับไป",
   "th": "จีนสมัยถัง: Lu Yu และ Cha Jing"
  },
  {
   "confidence": "documented",
   "emoji": "🏔️",
   "en": "Tibet and the Tea Horse Road",
   "era": "ราชวงศ์ถัง–ซ่ง เป็นต้นมา",
   "era_en": "Tang–Song dynasties onward",
   "geo": {
    "countries": [],
    "lat": 29.65,
    "lon": 91.1,
    "place_en": "Lhasa, Tibet",
    "place_th": "ลาซา ทิเบต"
   },
   "id": "tea-horse-road",
   "short_en": "Tibet, Tea Horse Road",
   "short_th": "ทิเบต เส้นทางชา-ม้า",
   "sources": [
    "https://en.wikipedia.org/wiki/Tea_Horse_Road"
   ],
   "summary_en": "A network of caravan paths through Sichuan, Yunnan and Tibet where tea was traded for horses from the Tang and Song dynasties onward; some tea was re-exported to India and Nepal. The exact start and peak of the trade are not stated in the source checked.",
   "summary_th": "เส้นทางคาราวานในภูเขาซื่อชวน ยูนนาน และทิเบต ใช้แลกเปลี่ยนชากับม้า ตั้งแต่ราชวงศ์ถังและซ่ง ชาบางส่วนถูกส่งต่อไปอินเดียและเนปาล ปีที่เริ่มค้าอย่างแน่ชัดและช่วงสูงสุดของการค้าแหล่งที่ตรวจไม่ระบุ",
   "th": "ทิเบตและเส้นทางชา-ม้า"
  },
  {
   "confidence": "documented",
   "emoji": "🌰",
   "en": "Japan: tea seeds and Eisai",
   "era": "ค.ศ. 805–1191",
   "era_en": "805–1191 CE",
   "geo": {
    "countries": [
     "Japan"
    ],
    "lat": 33.37,
    "lon": 129.55,
    "place_en": "Hirado, Kyushu (Eisai landed)",
    "place_th": "ฮิราโดะ เกาะคิวชู (ที่ Eisai ขึ้นฝั่ง)"
   },
   "id": "japan-intro",
   "short_en": "Japan gets tea seeds",
   "short_th": "ญี่ปุ่นได้เมล็ดชา",
   "sources": [
    "https://en.wikipedia.org/wiki/History_of_tea",
    "https://en.wikipedia.org/wiki/Eisai",
    "https://en.wikipedia.org/wiki/Matcha"
   ],
   "summary_en": "Per Wikipedia, priest Saichō brought tea seeds to Japan in 805 and Kūkai in 806; Eisai brought seeds back from China in 1191 and wrote Kissa Yōjōki (Drinking Tea for Health). Eisai is credited with bringing back the Song-style powdered tea (credited, not firmly verified).",
   "summary_th": "ตามประวัติที่รวบรวมใน Wikipedia พระ Saichō นำเมล็ดชามาญี่ปุ่นปี 805 และ Kūkai ตามมาปี 806 ส่วนพระ Eisai นำเมล็ดชากลับจากจีนปี 1191 และเขียน Kissa Yōjōki (ดื่มชาเพื่อสุขภาพ) เล่าว่ามีการปลูกชาที่ Seburiyama และ Eisai ถูกยกย่องว่านำชาแบบผงสมัยซ่งกลับมาญี่ปุ่น (credited ไม่ใช่ยืนยันเต็มที่)",
   "th": "ญี่ปุ่น: เมล็ดชาและ Eisai"
  },
  {
   "confidence": "documented",
   "emoji": "🍵",
   "en": "Japan: matcha, chanoyu and Sen no Rikyū",
   "era": "ศตวรรษที่ 14–16",
   "era_en": "14th–16th centuries",
   "geo": {
    "countries": [
     "Japan"
    ],
    "lat": 34.88,
    "lon": 135.8,
    "place_en": "Uji, Kyoto",
    "place_th": "อุจิ เกียวโต"
   },
   "id": "japan-matcha",
   "short_en": "Matcha & tea ceremony",
   "short_th": "มัทฉะ & พิธีชงชา",
   "sources": [
    "https://en.wikipedia.org/wiki/Matcha",
    "https://en.wikipedia.org/wiki/Japanese_tea_ceremony",
    "https://en.wikipedia.org/wiki/Sen_no_Riky%C5%AB"
   ],
   "summary_en": "Powdered tea faded in Ming China but continued in Japan. A stone mill specialised for tea appeared in the 14th century, and Japanese farmers developed shading to make tencha, the root of modern matcha. Sen no Rikyū (1522–1591) reshaped tea culture and the tea ceremony around wabi in the 1500s.",
   "summary_th": "แปรรูปผงชาของจีนยุคซ่งเลิกนิยมในจีนสมัยหมิง แต่คงอยู่ในญี่ปุ่น ในศตวรรษที่ 14 มีโม่หินเฉพาะสำหรับชา และเกษตรกรญี่ปุ่นพัฒนาการพรางแสงเพื่อทำ tencha ซึ่งเป็นรากของมัทฉะสมัยใหม่ Sen no Rikyū (1522–1591) ปฏิรูปวัฒนธรรมชาและพิธีชงชาในศตวรรษที่ 16 ตามแนวสุนทรียะ wabi",
   "th": "ญี่ปุ่น: มัทฉะ พิธีชงชา และ Sen no Rikyū"
  },
  {
   "confidence": "documented",
   "emoji": "🐫",
   "en": "Persia, Turkey and the Arab world (overland 'chai')",
   "era": "บันทึกอาหรับหลัง 879; ตุรกีปลูกชา 1912–1924",
   "era_en": "Arab records after 879; Turkey grows tea 1912–1924",
   "geo": {
    "countries": [
     "Iran",
     "Turkey",
     "Saudi Arabia"
    ],
    "lat": 35.7,
    "lon": 51.4,
    "place_en": "Persia (Iran)",
    "place_th": "เปอร์เซีย (อิหร่าน)"
   },
   "id": "persia-turkey-arab",
   "short_en": "Persia, Turkey, Arabia",
   "short_th": "เปอร์เซีย ตุรกี อาหรับ",
   "sources": [
    "https://en.wikipedia.org/wiki/History_of_tea",
    "https://wals.info/chapter/138",
    "https://en.wikipedia.org/wiki/Tea",
    "https://en.wikipedia.org/wiki/Tea_in_Turkey"
   ],
   "summary_en": "An Arab traveller's account says that after 879 Canton's main revenue was salt and tea duties. Languages that got tea overland tend to use chai-type words (WALS), which Wikipedia says travelled the Silk Road to Central Asia and Persia. In Turkey tea was encouraged as an alternative to coffee after the Ottoman Empire dissolved; trials began in Rize in 1912 and a state nursery in 1924. A date for tea spreading through the wider Arab world was not found in the sources.",
   "summary_th": "บันทึกนักเดินทางอาหรับเขียนว่าหลังปี 879 รายได้หลักของกว่างโจวมาจากภาษีเกลือและชา ภาษาในประเทศที่ได้ชามาทางบกมักใช้คำรูป chai (WALS) และ chai ตามที่ Wikipedia อธิบายเดินทางตามเส้นทางสายไหมเข้าเอเชียกลางและเปอร์เซีย ในตุรกี ชาถูกส่งเสริมให้ดื่มแทนกาแฟหลังล่มสลายของออตโตมัน เริ่มทดลองปลูกที่ไรซ์ปี 1912 และตั้งสถานีเพาะชาปี 1924 ส่วนปีที่ชาเริ่มแพร่ในโลกอาหรับโดยรวม เราไม่พบแหล่งที่ระบุ",
   "th": "เปอร์เซีย ตุรกี และโลกอาหรับ (เส้นทางบก 'chai')"
  },
  {
   "confidence": "disputed",
   "emoji": "🇷🇺",
   "en": "Russia",
   "era": "ศตวรรษที่ 17",
   "era_en": "17th century",
   "geo": {
    "countries": [
     "Russia"
    ],
    "lat": 55.75,
    "lon": 37.6,
    "place_en": "Moscow",
    "place_th": "มอสโก"
   },
   "id": "russia",
   "short_en": "Russia",
   "short_th": "รัสเซีย",
   "sources": [
    "https://en.wikipedia.org/wiki/History_of_tea",
    "https://en.wikipedia.org/wiki/Tea_in_Russia"
   ],
   "summary_en": "Sources disagree on the first date. History of tea says China offered tea to Czar Michael I in 1618 and the Russian ambassador declined; Tea in Russia says tea culture accelerated in 1638 when a Mongol ruler gave the Tsar 4 poods (and mentions 1636 as possible). A treaty for caravan supply followed (1679) and regular imports by 1689.",
   "summary_th": "แหล่งต่างกันเรื่องปีแรก History of tea เล่าว่าจีนมอบชาให้ซาร์ Michael I ในปี 1618 แต่ทูตรัสเซียปฏิเสธ ส่วนบทความ Tea in Russia ว่าวัฒนธรรมชาเร่งตัวในปี 1638 เมื่อผู้ปกครองมองโกลมอบชา 4 pood ให้ซาร์ และอ้างว่าเรื่องปี 1636 กับ Starkov เป็นไปได้ ต่อมามีสนธิสัญญาส่งชาทางคาราวาน (1679) และนำเข้าสม่ำเสมอภายในปี 1689",
   "th": "รัสเซีย"
  },
  {
   "confidence": "documented",
   "emoji": "⛵",
   "en": "Portugal and the Netherlands (sea route to Europe)",
   "era": "ค.ศ. 1516–ต้นศตวรรษที่ 17",
   "era_en": "1516 – early 17th century",
   "geo": {
    "countries": [
     "Portugal",
     "Netherlands"
    ],
    "lat": 38.72,
    "lon": -9.14,
    "place_en": "Lisbon, Portugal",
    "place_th": "ลิสบอน โปรตุเกส"
   },
   "id": "portugal-netherlands",
   "short_en": "Portugal & the Dutch",
   "short_th": "โปรตุเกส & ดัตช์",
   "sources": [
    "https://en.wikipedia.org/wiki/History_of_tea",
    "https://wals.info/chapter/138"
   ],
   "summary_en": "Portuguese ships reached China in 1516 and set up at Macau in 1557, taking the Cantonese-derived word chá. Dutch traders, the main importers into Europe, dealt mainly through Amoy (Xiamen), hence te/thee. Early in the 17th century a Dutch East India Company ship brought the first green tea to Amsterdam.",
   "summary_th": "เรือโปรตุเกสถึงจีนปี 1516 ตั้งท่าที่มาเก๊าปี 1557 และได้คำ chá จากกวางตุ้ง ส่วนพ่อค้าดัตช์ ซึ่งเป็นผู้นำเข้าชารายใหญ่เข้ายุโรป มีคู่ค้าหลักที่เซี่ยเหมิน (Amoy) จึงได้คำ te (thee) ต้นศตวรรษที่ 17 เรือบริษัท Dutch East India Company นำชาเขียวชุดแรกเข้าอัมสเตอร์ดัม",
   "th": "โปรตุเกสและเนเธอร์แลนด์ (ยุโรปทางทะเล)"
  },
  {
   "confidence": "documented",
   "emoji": "🇬🇧",
   "en": "Britain (Catherine of Braganza, afternoon tea)",
   "era": "ค.ศ. 1657–1664 เป็นต้นมา",
   "era_en": "1657–1664 onward",
   "geo": {
    "countries": [
     "United Kingdom"
    ],
    "lat": 51.5,
    "lon": -0.13,
    "place_en": "London",
    "place_th": "ลอนดอน"
   },
   "id": "britain",
   "short_en": "Britain",
   "short_th": "อังกฤษ",
   "sources": [
    "https://en.wikipedia.org/wiki/History_of_tea",
    "https://en.wikipedia.org/wiki/Tea_in_the_United_Kingdom",
    "https://en.wikipedia.org/wiki/Afternoon_tea"
   ],
   "summary_en": "Thomas Garway sold tea in London in 1657 and a newspaper advertised it in 1658. Charles II's 1662 marriage to Portuguese princess Catherine of Braganza brought tea drinking to court; official trade began in 1664. Afternoon tea is attributed to Anna Russell, Duchess of Bedford (traditional attribution; exact year not verified). The word 'tea' reached English via the Dutch.",
   "summary_th": "Thomas Garway ขายชาเป็นใบและเครื่องดื่มในลอนดอนปี 1657 และมีโฆษณาชาในหนังสือพิมพ์ปี 1658 การแต่งงานของ Charles II กับ Catherine of Braganza เจ้าหญิงโปรตุเกสในปี 1662 นำนิสัยดื่มชาเข้าราชสำนัก และการค้าชาอย่างเป็นทางการเริ่มปี 1664 ส่วน afternoon tea ผูกกับ Anna Russell ดัชเชสแห่งเบดฟอร์ด ซึ่งภาพใน Wikipedia ระบุว่าเป็น 'ผู้ก่อตั้ง afternoon tea' (ถือเป็นเรื่องเล่าตามประเพณี ปีที่แน่ชัดเราไม่ยืนยัน) ศัพท์ tea ในอังกฤษมาทางดัตช์ ไม่ใช่ตรงจากจีน",
   "th": "อังกฤษ (Catherine of Braganza, afternoon tea)"
  },
  {
   "confidence": "disputed",
   "emoji": "🍋",
   "en": "Earl Grey (bergamot black tea)",
   "era": "ทศวรรษ 1830 (อ้างโดย Jacksons) ถึงทศวรรษ 1880 (โฆษณาที่ตรวจสอบได้)",
   "era_en": "1830s (Jacksons' claim) to 1880s (verifiable adverts)",
   "geo": {
    "countries": [
     "United Kingdom"
    ],
    "lat": 55.45,
    "lon": -1.6,
    "place_en": "Northumberland, home of the Greys",
    "place_th": "นอร์ธัมเบอร์แลนด์ บ้านตระกูล Grey"
   },
   "id": "earl-grey",
   "short_en": "Earl Grey",
   "short_th": "เอิร์ลเกรย์",
   "sources": [
    "https://en.wikipedia.org/wiki/Earl_Grey_tea",
    "https://en.wikipedia.org/wiki/Black_tea"
   ],
   "summary_en": "The name's origin is disputed. It probably honours Charles Grey, 2nd Earl Grey, but the tale of a Chinese mandarin making it for him is 'apocryphal'. Jacksons of Piccadilly say Lord Grey gave them the recipe in 1830; the earliest verifiable 'Earl Grey' advertisements are from Charlton & Co. in the 1880s. Bergamot is grown mainly in Calabria, Italy.",
   "summary_th": "ที่มาของชื่อยังโต้แย้ง ชื่อน่าจะมาจาก Charles Grey, 2nd Earl Grey เรื่องเล่าว่ามีขุนนางจีนปรุงให้เขาหลังช่วยลูกชายเป็นเรื่อง 'apocryphal' Jacksons of Piccadilly อ้างว่าได้สูตรจาก Lord Grey ปี 1830 โฆษณา 'Earl Grey' ที่ตรวจสอบได้เร็วสุดมาจาก Charlton & Co. ในทศวรรษ 1880 เบอร์กาม็อตปลูกที่คาลาเบรีย อิตาลี ไม่ใช่จีน",
   "th": "Earl Grey (ชาดำเบอร์กาม็อต)"
  },
  {
   "confidence": "documented",
   "emoji": "🇮🇳",
   "en": "India (Assam, British plantations and masala chai)",
   "era": "ค.ศ. 1823–1836 เป็นต้นมา",
   "era_en": "1823–1836 onward",
   "geo": {
    "countries": [
     "India"
    ],
    "lat": 26.2,
    "lon": 92.9,
    "place_en": "Assam",
    "place_th": "อัสสัม"
   },
   "id": "india",
   "short_en": "India, Assam",
   "short_th": "อินเดีย อัสสัม",
   "sources": [
    "https://en.wikipedia.org/wiki/History_of_tea",
    "https://en.wikipedia.org/wiki/Assam_tea",
    "https://en.wikipedia.org/wiki/Masala_chai"
   ],
   "summary_en": "Robert Bruce reportedly found wild tea in Assam around 1823; the British introduced tea culture into India in 1836 and built an industry by offering Assam land to Europeans who would grow tea for export. Tea grew wild in Assam (viewed locally as herbal medicine); consumption stayed low until an Indian Tea Association campaign promoted tea breaks. Masala chai (black tea, milk, spices) came later.",
   "summary_th": "Robert Bruce พบชาป่าในอัสสัมราวปี 1823 อังกฤษนำวัฒนธรรมชาเข้าอินเดียในปี 1836 และตั้งอุตสาหกรรมโดยให้ที่ดินในอัสสัมแก่ชาวยุโรปที่ปลูกชาส่งออก อินเดียมีชาป่าพื้นเมืองอยู่แล้ว (ชาวพื้นถิ่นมองเป็นสมุนไพร) การดื่มชาดำในอินเดียยังต่ำจนมีแคมเปญของ Indian Tea Association ชวนคนงานมีช่วงพักดื่มชา masala chai ที่เป็นชาดำ นม และเครื่องเทศ จึงเป็นเครื่องดื่มที่ตามมาทีหลัง",
   "th": "อินเดีย (อัสสัม แพลนเทชันอังกฤษ และมาซาลาชาย)"
  },
  {
   "confidence": "documented",
   "emoji": "🏯",
   "en": "Thailand: tea in Ayutthaya (hot, Chinese style)",
   "era": "ค.ศ. 1685–1687",
   "era_en": "1685–1687 CE",
   "geo": {
    "countries": [
     "Thailand"
    ],
    "lat": 14.35,
    "lon": 100.57,
    "place_en": "Ayutthaya",
    "place_th": "อยุธยา"
   },
   "id": "thailand-early",
   "short_en": "Ayutthaya Siam",
   "short_th": "ไทย สมัยอยุธยา",
   "sources": [
    "https://en.wikipedia.org/wiki/Thai_tea"
   ],
   "summary_en": "Wikipedia says tea reached Thailand from China through long-standing trade. European accounts show tea drinking in Ayutthaya: in 1685 de Choisy wrote of buying good tea in the market, and in 1687 de La Loubère recorded Thais drinking tea hot and unsweetened in the Chinese manner. Tea leaves were also eaten (miang), predating iced tea. No source found on the role of Chinese immigrants, so none is claimed.",
   "summary_th": "Wikipedia ระบุว่าชาเข้าไทยจากจีนผ่านการค้าที่ยาวนาน บันทึกของชาวยุโรประบุว่าสมัยอยุธยามีการดื่มชา: ปี 1685 de Choisy เขียนว่าซื้อชาดีในตลาด และปี 1687 de La Loubère บันทึกว่าคนไทยดื่มชาร้อนไม่หวานแบบจีนและเสิร์ฟแขก ใบชายังถูกกินเป็นอาหาร เช่น เมี่ยง ซึ่งเก่ากว่าการดื่มชาเย็น เราไม่พบแหล่งที่ยืนยันบทบาทของผู้อพยพชาวจีนต่อชาไทย จึงไม่ระบุ",
   "th": "ไทย: ชาในสมัยอยุธยา (ชาร้อนแบบจีน)"
  },
  {
   "confidence": "disputed",
   "emoji": "🧋",
   "en": "Thai tea (cha yen)",
   "era": "ไม่ทราบแน่ชัด; แบรนด์ ChaTraMue ใช้ชื่อปี 1945",
   "era_en": "Unknown; the ChaTraMue brand cites 1945",
   "geo": {
    "countries": [
     "Thailand"
    ],
    "lat": 13.75,
    "lon": 100.5,
    "place_en": "Bangkok",
    "place_th": "กรุงเทพฯ"
   },
   "id": "thai-tea-style",
   "short_en": "Thai iced milk tea",
   "short_th": "ชาเย็นใส่นม",
   "sources": [
    "https://en.wikipedia.org/wiki/Thai_tea"
   ],
   "summary_en": "The origin of iced milk Thai tea is not well documented. An academic study cited by Wikipedia found it unrelated to oolong drinking in Thailand, compared it with tea still drunk in Burma, and speculated that milk may reflect Western influence in the era of Field Marshal Plaek Phibunsongkhram. Food writers mention speculation about British tea customs in the early 1800s but little documentation exists. The orange colour comes from food colouring; when and why it was added is unclear. ChaTraMue says it adopted its name in 1945.",
   "summary_th": "ที่มาของชาไทยแบบเย็นใส่นมไม่มีเอกสารยืนยันชัดเจน งานวิชาการที่ Wikipedia อ้างพบว่าการพัฒนาไม่เกี่ยวกับการดื่มอู่หลงในไทย เปรียบกับชาที่ยังดื่มในพม่า และสันนิษฐานว่านมอาจมาจากอิทธิพลตะวันตกสมัยจอมพล ป. พิบูลสงคราม นักเขียนอาหารพูดถึงข้อสันนิษฐานเรื่องธรรมเนียมชาอังกฤษต้นศตวรรษที่ 19 แต่หลักฐานน้อย ส่วนสีส้มมาจากสีผสมอาหาร ไม่ทราบเวลาและเหตุผลที่เริ่มใส่ ChaTraMue ระบุว่าใช้ชื่อปัจจุบันปี 1945",
   "th": "ชาไทย (ชาเย็นใส่นม)"
  }
 ],
 "regions": [
  {
   "cont_en": "Asia",
   "cont_th": "เอเชีย",
   "en": "China",
   "id": "china",
   "nodes": [
    "shennong-legend",
    "china-origin",
    "china-tang"
   ],
   "th": "จีน"
  },
  {
   "cont_en": "Asia",
   "cont_th": "เอเชีย",
   "en": "Tibet",
   "id": "tibet",
   "nodes": [
    "tea-horse-road"
   ],
   "th": "ทิเบต"
  },
  {
   "cont_en": "Asia",
   "cont_th": "เอเชีย",
   "en": "Japan",
   "id": "japan",
   "nodes": [
    "japan-intro",
    "japan-matcha"
   ],
   "th": "ญี่ปุ่น"
  },
  {
   "cont_en": "West Asia",
   "cont_th": "เอเชียตะวันตก",
   "en": "Persia & Arabia",
   "id": "west-asia",
   "nodes": [
    "persia-turkey-arab"
   ],
   "th": "เปอร์เซีย & อาหรับ"
  },
  {
   "cont_en": "Asia",
   "cont_th": "เอเชีย",
   "en": "Thailand",
   "id": "thailand",
   "nodes": [
    "thailand-early",
    "thai-tea-style"
   ],
   "th": "ไทย"
  },
  {
   "cont_en": "Europe",
   "cont_th": "ยุโรป",
   "en": "Western Europe",
   "id": "europe",
   "nodes": [
    "portugal-netherlands",
    "britain",
    "earl-grey"
   ],
   "th": "ยุโรปตะวันตก"
  },
  {
   "cont_en": "Europe–Asia",
   "cont_th": "ยุโรป–เอเชีย",
   "en": "Russia",
   "id": "russia",
   "nodes": [
    "russia"
   ],
   "th": "รัสเซีย"
  },
  {
   "cont_en": "Asia",
   "cont_th": "เอเชีย",
   "en": "India",
   "id": "india",
   "nodes": [
    "india"
   ],
   "th": "อินเดีย"
  }
 ],
 "site_regions": [
  {
   "cont_en": "Asia",
   "cont_th": "เอเชีย",
   "en": "East Asia",
   "id": "east-asia",
   "sites": [
    "yunnan-puerh",
    "fujian-wuyi",
    "hangzhou-longjing",
    "uji",
    "shizuoka",
    "taiwan-alishan"
   ],
   "th": "เอเชียตะวันออก"
  },
  {
   "cont_en": "Asia",
   "cont_th": "เอเชีย",
   "en": "South Asia",
   "id": "south-asia",
   "sites": [
    "darjeeling",
    "assam",
    "nilgiri",
    "sri-lanka-hill-country"
   ],
   "th": "เอเชียใต้"
  },
  {
   "cont_en": "Asia",
   "cont_th": "เอเชีย",
   "en": "Southeast Asia",
   "id": "southeast-asia",
   "sites": [
    "thailand-mae-salong"
   ],
   "th": "เอเชียตะวันออกเฉียงใต้"
  },
  {
   "cont_en": "Africa",
   "cont_th": "แอฟริกา",
   "en": "East Africa",
   "id": "africa",
   "sites": [
    "kenya-kericho"
   ],
   "th": "แอฟริกาตะวันออก"
  }
 ],
 "sites": [
  {
   "alt_m": [
    1200,
    1500
   ],
   "confidence": "documented",
   "emoji": "🌳",
   "en": "Yunnan (Pu-erh)",
   "geo": {
    "countries": [
     "China"
    ],
    "lat": 22.2,
    "lon": 100.0,
    "place_en": "Jingmai Mountain and Xishuangbanna, Yunnan",
    "place_th": "ภูเขาจิ่งม่ายและสิบสองปันนา มณฑลยูนนาน"
   },
   "harvest_en": "Spring (April) tea is most prized",
   "harvest_th": "ชาฤดูใบไม้ผลิ (เม.ย.) มีค่าที่สุด",
   "id": "yunnan-puerh",
   "short_en": "Yunnan Pu-erh",
   "short_th": "ยูนนาน ปู๋เอ๋อร์",
   "sources": [
    "https://en.wikipedia.org/wiki/Pu-erh_tea",
    "https://www.nationalgeographic.com/culture/article/tea-ancient-forest-china"
   ],
   "species": [
    "assamica"
   ],
   "summary_en": "Yunnan is home to large-leaf Camellia sinensis var. assamica, used for pu-erh, a post-fermented tea (raw sheng is pressed and aged slowly; ripe shou uses wet piling, wòduī, about 45-60 days). The Jingmai old tea forests sit at 4,000-5,000 ft (about 1,220-1,520 m, our conversion) and have been tended by Blang and Dai peoples for over a thousand years; UNESCO inscribed them in 2023. Spring tea is the most valued.",
   "summary_th": "ยูนนานเป็นถิ่นของชาใบใหญ่ var. assamica (ชา Assam จีน) ใช้ทำปู๋เอ๋อร์ ซึ่งเป็นชาหมักหลังการผลิต (ดิบ sheng อัดแล้วบ่มช้า ๆ / สุก shou ใช้กอง wòduī ราว 45–60 วัน) ป่าชาโบราณจิ่งม่ายอยู่สูงราว 4,000–5,000 ฟุต (ประมาณ 1,220–1,520 ม. ตามที่แปลงเอง) ชาวบลางและไตดูแลมานานกว่าพันปี และได้เป็นมรดกโลก UNESCO ปี 2023 ชาที่เก็บในฤดูใบไม้ผลิมีค่าที่สุด",
   "th": "ยูนนาน (ปู๋เอ๋อร์)"
  },
  {
   "alt_m": [
    600,
    700
   ],
   "confidence": "disputed",
   "emoji": "⛰️",
   "en": "Fujian Wuyi (rock tea)",
   "geo": {
    "countries": [
     "China"
    ],
    "lat": 27.72,
    "lon": 117.68,
    "place_en": "Wuyi Mountains, Fujian",
    "place_th": "ภูเขาอู่อี๋ มณฑลฝูเจี้ยน"
   },
   "harvest_en": "Spring best (May per some sources)",
   "harvest_th": "ฤดูใบไม้ผลิดีที่สุด (พ.ค. บางแหล่งว่า)",
   "id": "fujian-wuyi",
   "short_en": "Wuyi rock tea",
   "short_th": "อู่อี๋ ชาหิน",
   "sources": [
    "https://en.wikipedia.org/wiki/Mount_Wuyi",
    "https://en.wikipedia.org/wiki/Wuyi_tea",
    "https://teadb.org/?p=1033",
    "https://sevencups.com/learn-about-tea/famous-chinese-tea/about-wu-yi-yan-cha/",
    "https://en.wikipedia.org/wiki/Da_Hong_Pao"
   ],
   "species": [
    "sinensis"
   ],
   "summary_en": "The Wuyi Mountains of Fujian (UNESCO World Heritage since 1999) produce oolong and black teas such as Da Hong Pao and Lapsang Souchong (possibly the first black tea). Rock tea (yancha) is fired heavily and often re-roasted over the years. Altitude sources disagree: one gives a 600-700 m peak, another a 650 m average, while a reader comment says below 400 m. Only 6 original Da Hong Pao mother trees remain.",
   "summary_th": "เขาอู่อี๋ในฝูเจี้ยนเป็นมรดกโลก UNESCO ตั้งแต่ปี 1999 ผลิตอูหลงและชาดำหลายชนิด เช่น Da Hong Pao และ Lapsang Souchong (อาจเป็นชาดำแรกของโลก) ชาหิน (yancha) ผ่านการอบไฟแรง รสควันและแร่ และมักอบซ้ำเป็นระยะ ความสูงที่แหล่งหนึ่งให้คือพีคที่ราว 600–700 ม. อีกแหล่งว่าเฉลี่ย 650 ม. แต่ความเห็นหนึ่งว่าต่ำกว่า 400 ม. จึงถือว่าแหล่งขัดกัน ต้นแม่ Da Hong Pao ดั้งเดิมเหลือ 6 ต้น",
   "th": "ฟูเจี้ยน อู่อี๋ (ชาหิน)"
  },
  {
   "alt_m": [
    200,
    500
   ],
   "confidence": "disputed",
   "emoji": "🐉",
   "en": "Hangzhou Longjing",
   "geo": {
    "countries": [
     "China"
    ],
    "lat": 30.2,
    "lon": 120.1,
    "place_en": "Longjing Village, West Lake, Hangzhou, Zhejiang",
    "place_th": "หมู่บ้านหลงจิ่ง ทะเลสาบซีหู หังโจว เจ้อเจียง"
   },
   "harvest_en": "Pre-Qingming (early Apr) is best",
   "harvest_th": "ก่อน Qingming (ต้นเม.ย.) ดีที่สุด",
   "id": "hangzhou-longjing",
   "short_en": "Hangzhou Longjing",
   "short_th": "หังโจว หลงจิ่ง",
   "sources": [
    "https://en.wikipedia.org/wiki/Longjing_tea",
    "https://www.ehangzhou.gov.cn/2018-08/15/c_262281.htm"
   ],
   "species": [
    "sinensis"
   ],
   "summary_en": "Longjing (Dragon Well) is a pan-fired green tea from around West Lake, Hangzhou. The best, pre-Qingming shoots are picked before about 5 April. Pan-firing starts at 80-100 C and lasts 12-15 minutes, giving flat leaves. It became imperial tribute under the Qing (legends disagree on which emperor). Only a 168 km2 area may use the name West Lake Longjing. The 200-500 m figure is the height of mountains around Meijiawu in an uncited article line, so altitude is uncertain.",
   "summary_th": "หลงจิ่ง (Dragon Well) เป็นชาเขียวคั่วกระทะรอบทะเลสาบซีหู หังโจว ยอดเก็บก่อน Qingming (ราว 5 เม.ย.) ราคาสูงสุด การคั่วในกระทะเริ่มที่ 80–100 °C ใช้เวลา 12–15 นาที ได้ใบแบน ราชวงศ์ชิงยกเป็นชาบรรณาการ (ตำนานไม่ตรงกันว่ากษัตริย์องค์ใด) ในจีน ชื่อ West Lake Longjing ใช้ได้เฉพาะพื้นที่ 168 ตร.กม. ความสูง 200–500 ม. เป็นความสูงของภูเขารอบหมู่บ้าน Meijiawu ตามบทความที่ไม่มีอ้างอิง จึงไม่แน่นอน",
   "th": "หังโจว หลงจิ่ง"
  },
  {
   "alt_m": [
    250,
    250
   ],
   "confidence": "documented",
   "emoji": "🍵",
   "en": "Uji, Kyoto",
   "geo": {
    "countries": [
     "Japan"
    ],
    "lat": 34.89,
    "lon": 135.8,
    "place_en": "Uji, southern Kyoto Prefecture",
    "place_th": "เมืองอุจิ ทางใต้ของจังหวัดเกียวโต"
   },
   "harvest_en": "First flush late Apr to late May",
   "harvest_th": "ยอดแรก ปลายเม.ย.–ปลายพ.ค.",
   "id": "uji",
   "short_en": "Uji, Kyoto",
   "short_th": "อุจิ เกียวโต",
   "sources": [
    "https://www.maff.go.jp/e/policies/market/dento_syoku/menu/uzi_tea.html",
    "https://en.wikipedia.org/wiki/Japanese_tea",
    "https://matsukazetea.com/pages/nagatani-tea-farm-ujitawara-region"
   ],
   "species": [
    "sinensis"
   ],
   "summary_en": "Uji is the home of Japan's finest green teas. In 1191 the priest Eisai brought tea seeds from China and gave some to Myoe of Kozan-ji, who planted them at Toganoo and Uji; Uji later overtook Toganoo. Shade-growing (oishita) emerged in the 16th century and gives tencha (matcha powder) and gyokuro (shaded over 20 days). First-flush buds are hand-picked from late April to late May. The 250 m altitude comes from one farm (Ujitawara), not a regional average.",
   "summary_th": "อุจิเป็นต้นกำเนิดชาเขียวชั้นดีของญี่ปุ่น ปี 1191 พระ Eisai นำเมล็ดชามาจากจีน ให้พระ Myōe แห่งวัด Kōzan-ji ซึ่งปลูกที่ Toganoo และ Uji ภายหลังอุจิแซงหน้า ราวศตวรรษที่ 16 เกิดวิธีปลูกพรางแสง (oishita) ใช้ทำ tencha (ผงมัทฉะ) และ gyokuro (พรางแสงเกิน 20 วัน) ยอดแรกเก็บมือปลายเม.ย.–ปลายพ.ค. ความสูงที่พบเป็นตัวเลขจากฟาร์มเดียว (Ujitawara ราว 250 ม.) ไม่ใช่ค่าเฉลี่ยของพื้นที่",
   "th": "อุจิ เกียวโต"
  },
  {
   "alt_m": [
    300,
    600
   ],
   "confidence": "documented",
   "emoji": "🗻",
   "en": "Shizuoka",
   "geo": {
    "countries": [
     "Japan"
    ],
    "lat": 34.98,
    "lon": 138.1,
    "place_en": "Kawane / Makinohara area, Shizuoka Prefecture",
    "place_th": "คาวาเนะ/มากิโนะฮาระ จังหวัดชิซูโอกะ"
   },
   "harvest_en": "First flush late spring, around early May",
   "harvest_th": "ชาแรกปลายฤดูใบไม้ผลิ ราวต้นพ.ค.",
   "id": "shizuoka",
   "short_en": "Shizuoka",
   "short_th": "ชิซูโอกะ",
   "sources": [
    "https://www.itoen-global.com/allabout_greentea/production/regions.php",
    "https://soranews24.com/2021/02/24/shizuoka-prefecture-may-lose-title-of-japans-biggest-tea-producer-to-rising-star-kagoshima/",
    "https://matsukazetea.com/pages/tsuchiya-tea-farm-kawane-region"
   ],
   "species": [
    "sinensis"
   ],
   "summary_en": "Shizuoka lies between Mt. Fuji and the Pacific and has long been Japan's top tea region: about 36% of 2023 aracha per the prefecture (Ito En says about 40%), but Kagoshima is close and overtook it in value in 2019, so Shizuoka is shifting toward tencha for matcha. Kawane gardens are cited at 600 m by one farm and 300 m by another, so 300-600 m is approximate. High-garden first flush comes around early May.",
   "summary_th": "ชิซูโอกะอยู่ระหว่างภูเขาไฟฟูจิกับมหาสมุทรแปซิฟิก เป็นแหล่งชาใหญ่สุดของญี่ปุ่นมานาน ราว 36% ของ aracha ปี 2023 ตามจังหวัด (Ito En ว่าราว 40%) แต่ Kagoshima ตามมาติด (ปี 2019 แซงด้านมูลค่า) ชิซูโอกะหันมาทำ tencha สำหรับมัทฉะมากขึ้น ไร่แถบคาวาเนะอยู่สูง ฟาร์มหนึ่งระบุ 600 ม. อีกแห่ง 300 ม. จึงเป็นช่วงโดยประมาณ ชาแรกของไร่สูงเก็บราวต้นพ.ค.",
   "th": "ชิซูโอกะ"
  },
  {
   "alt_m": [
    600,
    2000
   ],
   "confidence": "documented",
   "emoji": "🏔️",
   "en": "Darjeeling",
   "geo": {
    "countries": [
     "India"
    ],
    "lat": 27.04,
    "lon": 88.26,
    "place_en": "Eastern Himalayan hills, West Bengal",
    "place_th": "เนินเขาหิมาลัยตะวันออก เบงกอลตะวันตก"
   },
   "harvest_en": "4 flushes Mar-Nov (first flush Mar-May)",
   "harvest_th": "เก็บ 4 รอบ มี.ค.–พ.ย. (first flush มี.ค.–พ.ค.)",
   "id": "darjeeling",
   "short_en": "Darjeeling",
   "short_th": "ดาร์จีลิง",
   "sources": [
    "https://en.wikipedia.org/wiki/Darjeeling_tea",
    "https://en.wikipedia.org/wiki/Camellia_sinensis"
   ],
   "species": [
    "sinensis",
    "assamica"
   ],
   "summary_en": "Darjeeling grows on Eastern Himalayan slopes at 600-2,000 m, mainly var. sinensis brought by the British (planted 1841, first commercial gardens 1856), with assamica added later. Mostly black tea, some green, white and oolong. First flush (Mar-May) is light; second flush (May-June) is muscatel. In 2004 it became India's first product with GI protection, and it gained EU PGI status in 2011.",
   "summary_th": "ดาร์จีลิงปลูกบนเนินหิมาลัยสูง 600–2,000 ม. เป็นหลักพันธุ์ var. sinensis ที่อังกฤษนำมา (Campbell ปลูกปี 1841 สวนเชิงพาณิชย์ปี 1856) ภายหลังเติม assamica ตามความต้องการตลาด ทำชาดำเป็นหลัก และบางสวนทำเขียว ขาว อูหลง first flush (มี.ค.–พ.ค.) อ่อนบาง second flush (พ.ค.–มิ.ย.) มีกลิ่น muscatel ปี 2004 เป็นสินค้าอินเดียแรกที่ได้คุ้มครอง GI และปี 2011 ได้ PGI ในสหภาพยุโรป",
   "th": "ดาร์จีลิง"
  },
  {
   "alt_m": [
    0,
    225
   ],
   "confidence": "disputed",
   "emoji": "🌾",
   "en": "Assam",
   "geo": {
    "countries": [
     "India"
    ],
    "lat": 26.6,
    "lon": 93.8,
    "place_en": "Brahmaputra Valley, Assam",
    "place_th": "หุบเขาแม่น้ำพรหมบุตร รัฐอัสสัม"
   },
   "harvest_en": "First flush late Mar; second flush later",
   "harvest_th": "first flush ปลายมี.ค. second flush ตามมา",
   "id": "assam",
   "short_en": "Assam",
   "short_th": "อัสสัม",
   "sources": [
    "https://en.wikipedia.org/wiki/Assam_tea"
   ],
   "species": [
    "assamica"
   ],
   "summary_en": "Assam is the world's largest tea-growing region by production (about 680 million kg a year), on the Brahmaputra lowlands, unlike highland Darjeeling and Nilgiri. It uses var. assamica to make strong, malty black tea, often sold as breakfast tea. In 1823 Robert Bruce saw Singpho people brewing the plant. Altitude is 'at or near sea level'; the 225 m figure is one estate on tourism pages, unverified, so 0-225 m is approximate.",
   "summary_th": "อัสสัมคือแหล่งปลูกชาใหญ่สุดของโลกตามปริมาณผลิต ผลิตราว 680 ล้านกก./ปี บนที่ราบลุ่มพรหมบุตร ซึ่งต่างจากดาร์จีลิงและนีลคีรีที่อยู่ที่สูง ใช้ var. assamica ทำชาดำเข้ม รสมอลต์ มักขายเป็น breakfast tea ปี 1823 Robert Bruce พบต้นชาที่ชาว Singpho ชงดื่ม ความสูงโดยทั่วไป 'ใกล้ระดับน้ำทะเล' ตามบทความ ตัวเลข 225 ม. มาจากเว็บท่องเที่ยวของสวนเดียว ไม่ยืนยัน จึงเป็นค่าประมาณ",
   "th": "อัสสัม"
  },
  {
   "alt_m": [
    1000,
    2500
   ],
   "confidence": "documented",
   "emoji": "🌫️",
   "en": "Nilgiri",
   "geo": {
    "countries": [
     "India"
    ],
    "lat": 11.4,
    "lon": 76.7,
    "place_en": "Western Ghats, Tamil Nadu",
    "place_th": "เทือกเขา Western Ghats รัฐทมิฬนาฑู"
   },
   "harvest_en": "Nearly year-round; dormant Dec-Jan",
   "harvest_th": "เก็บเกือบทั้งปี พักช่วงหนาว ธ.ค.–ม.ค.",
   "id": "nilgiri",
   "short_en": "Nilgiri",
   "short_th": "นีลคีรี",
   "sources": [
    "https://en.wikipedia.org/wiki/Nilgiri_tea"
   ],
   "species": [
    "sinensis"
   ],
   "summary_en": "Nilgiri tea grows in the Western Ghats at about 1,000-2,500 m. The British planted Chinese seed in 1835; commercial production began in 1862. It is var. sinensis, plucked about every 10 days (about 32 pluckings a year), dormant in cold December-January; the first post-dormancy 'frost tea' (Jan-Mar) is prized. Mostly CTC black tea for blending and tea bags, with orthodox tea since the 2000s. GI status in 2008.",
   "summary_th": "ชาของเนินเขา Nilgiri ใน Western Ghats สูงราว 1,000–2,500 ม. อังกฤษนำเมล็ดจีนมาปลูกปี 1835 และผลิตเชิงพาณิชย์ปี 1862 ปลูก var. sinensis เก็บยอดทุก ~10 วัน ราว 32 รอบต่อต้นต่อปี พักช่วงหนาวธ.ค.–ม.ค. ชารอบแรกหลังพักเรียก frost tea ทำชาดำเป็นหลัก ส่วนมากแบบ CTC สำหรับผสมและชาถุง ช่วงหลังเริ่มมี orthodox ด้วย และได้ GI ปี 2008",
   "th": "นีลคีรี"
  },
  {
   "alt_m": [
    1200,
    2000
   ],
   "confidence": "documented",
   "emoji": "🦁",
   "en": "Sri Lanka high country",
   "geo": {
    "countries": [
     "Sri Lanka"
    ],
    "lat": 6.97,
    "lon": 80.77,
    "place_en": "Nuwara Eliya and the central highlands",
    "place_th": "นุวะระเอลิยะและเขตที่สูงตอนกลาง"
   },
   "harvest_en": "Quality seasons follow monsoons",
   "harvest_th": "ฤดูคุณภาพตามมรสุม (ไม่มีเดือนตายตัว)",
   "id": "sri-lanka-hill-country",
   "short_en": "Sri Lanka hills",
   "short_th": "ศรีลังกา ที่สูง",
   "sources": [
    "https://en.wikipedia.org/wiki/Tea_production_in_Sri_Lanka",
    "https://teasrilanka.org/growing-regions"
   ],
   "species": [
    "sinensis",
    "assamica"
   ],
   "summary_en": "Ceylon tea was introduced commercially in 1867 by James Taylor. Sri Lanka grades by elevation: low grown sea level-600 m, mid grown 600-1,200 m, high grown above 1,200 m (Nuwara Eliya averages about 2,000 m; Dimbula exceeds 1,250 m). Both assamica (the majority) and sinensis are grown, mainly orthodox black tea. Quality seasons follow the two monsoons (Dec-Mar and Jun-Sep). Sources differ slightly at grade boundaries.",
   "summary_th": "ชาซีลอนเริ่มปลูกเชิงพาณิชย์ปี 1867 โดย James Taylor ศรีลังกาแบ่งตามความสูง: low grown ระดับน้ำทะเล–600 ม., mid grown 600–1,200 ม., high grown สูงกว่า 1,200 ม. (นุวะระเอลิยะเฉลี่ยราว 2,000 ม., Dimbula เกิน 1,250 ม.) ใช้ทั้ง assamica (ผลิตส่วนใหญ่) และ sinensis ทำชาดำ orthodox เป็นหลัก ฤดูคุณภาพขึ้นกับมรสุมสองรอบ (ธ.ค.–มี.ค. และ มิ.ย.–ก.ย.) แหล่งต่างกันเล็กน้อยที่ขอบเขตระดับ",
   "th": "ศรีลังกา เขตที่สูง"
  },
  {
   "alt_m": [
    1800,
    2500
   ],
   "confidence": "documented",
   "emoji": "🦒",
   "en": "Kenya Kericho",
   "geo": {
    "countries": [
     "Kenya"
    ],
    "lat": -0.37,
    "lon": 35.28,
    "place_en": "Kericho highlands, west of the Rift Valley",
    "place_th": "ที่ราบสูงเคริโช ทางตะวันตกของ Rift Valley"
   },
   "harvest_en": "Picked all year (near the equator)",
   "harvest_th": "เก็บได้ทั้งปี (ใกล้เส้นศูนย์สูตร)",
   "id": "kenya-kericho",
   "short_en": "Kenya Kericho",
   "short_th": "เคนยา เคริโช",
   "sources": [
    "https://en.wikipedia.org/wiki/Kenyan_tea",
    "https://kericho.go.ke/templates/physiographic",
    "https://www.kakuzi.co.ke/tea"
   ],
   "species": [
    "sinensis",
    "assamica"
   ],
   "summary_en": "Tea reached Kenya in 1903 (G.W.L. Caine, Limuru); commercial production began in 1924. The Kericho plateau slopes from 2,500 m to about 1,800 m, with about 2,125 mm of rain a year in the tea zone. Picking runs all year near the equator. Mostly CTC black tea for blending, with smaller volumes of green, white, yellow and purple. Over 49 clones have been released; the sources found do not split sinensis/assamica, so both are listed.",
   "summary_th": "ชาเข้าเคนยาปี 1903 (G.W.L. Caine ปลูกที่ Limuru) ผลิตเชิงพาณิชย์ปี 1924 ที่ราบสูงเคริโชลาดจาก 2,500 ม. ลงมาราว 1,800 ม. ฝนราว 2,125 มม./ปี ในเขตปลูกชา เก็บได้ตลอดปีเพราะอยู่ใกล้เส้นศูนย์สูตร ส่วนใหญ่เป็นชาดำ CTC สำหรับผสม มีเขียว ขาว เหลือง ม่วงน้อยกว่า สถาบันวิจัยพัฒนาพันธุ์ (clone) กว่า 49 พันธุ์ แหล่งที่พบไม่ระบุสัดส่วน sinensis/assamica จึงใส่ทั้งคู่",
   "th": "เคนยา เคริโช"
  },
  {
   "alt_m": [
    1000,
    1400
   ],
   "confidence": "disputed",
   "emoji": "🌄",
   "en": "Taiwan Alishan",
   "geo": {
    "countries": [
     "Taiwan"
    ],
    "lat": 23.51,
    "lon": 120.8,
    "place_en": "Alishan, Chiayi, central Taiwan",
    "place_th": "อาลีซาน เจียอี้ ภาคกลางของไต้หวัน"
   },
   "harvest_en": "Spring (mid-May/June) + winter (late Oct)",
   "harvest_th": "ฤดูใบไม้ผลิ (กลาง พ.ค.–มิ.ย.) + ฤดูหนาว ปลาย ต.ค.",
   "id": "taiwan-alishan",
   "short_en": "Taiwan Alishan",
   "short_th": "ไต้หวัน อาลีซาน",
   "sources": [
    "https://en.wikipedia.org/wiki/High-mountain_tea",
    "https://en.wikipedia.org/wiki/Oolong",
    "https://aboxtik.com/alishan-tea/",
    "https://www.teatrekker.com/alishan"
   ],
   "species": [
    "sinensis"
   ],
   "summary_en": "Alishan is a gaoshan (high-mountain, above 1,000 m) tea area in central Taiwan, making ball-rolled, lightly oxidised oolong (one example 20%). Two harvests: spring and winter (late October); winter tea is gentler. Sources disagree on spring timing (mid-May vs mid-June) and altitude (1,000-1,400 m on Wikipedia; 800-1,600 m elsewhere; one farm about 1,280 m).",
   "summary_th": "อาลีซานเป็นชา gaoshan (ชาภูเขาสูง สูงกว่า 1,000 ม.) ในภาคกลางของไต้หวัน เป็นอูหลงม้วนเป็นเม็ด ออกซิเดชันต่ำ (ตัวอย่าง 20%) กลิ่นหอมหวาน เก็บสองฤดู คือใบไม้ผลิกับฤดูหนาว (ปลาย ต.ค.) ชาหนาวนุ่มกว่า แหล่งต่างกันที่ฤดูใบไม้ผลิ: กลางพ.ค. หรือกลางมิ.ย. และต่างกันที่ความสูง: 1,000–1,400 ม. (วิกิพีเดีย) 800–1,600 ม. หรือฟาร์มหนึ่งราว 1,280 ม.",
   "th": "ไต้หวัน อาลีซาน"
  },
  {
   "alt_m": [
    1200,
    1367
   ],
   "confidence": "documented",
   "emoji": "🇹🇭",
   "en": "Thailand Doi Mae Salong",
   "geo": {
    "countries": [
     "Thailand"
    ],
    "lat": 20.17,
    "lon": 99.62,
    "place_en": "Doi Mae Salong (Santikhiri), Chiang Rai",
    "place_th": "ดอยแม่สลอง (สันติคีรี) เชียงราย"
   },
   "harvest_en": "No source found for harvest season",
   "harvest_th": "ไม่พบแหล่งระบุฤดูเก็บที่ชัดเจน",
   "id": "thailand-mae-salong",
   "short_en": "Doi Mae Salong",
   "short_th": "ดอยแม่สลอง",
   "sources": [
    "https://en.wikipedia.org/wiki/Doi_Mae_Salong"
   ],
   "species": [
    "sinensis"
   ],
   "summary_en": "Doi Mae Salong in Chiang Rai was settled by about 15,000 Kuomintang soldiers in 1961; in 1982 the government granted them residence and Thai citizenship. Tea was introduced from Taiwan in 1973 and oolong is now the main crop, with oolong tasting a headline activity. The summit is 1,367 m (some sources say 1,500 m at the chedi); a travel guide gives about 1,200 m for the village. No citable source for harvest season or variety split was found.",
   "summary_th": "ดอยแม่สลองในเชียงรายตั้งรกรากโดยอดีตทหารจีนคณะชาติ (KMT) ราว 15,000 คนในปี 1961 ปี 1982 รัฐบาลให้สิทธิอยู่อาศัยและสัญชาติไทย ชาถูกนำเข้าจากไต้หวันตั้งแต่ปี 1973 ปัจจุบันอูหลงเป็นพืชหลักและการชิมอูหลงเป็นกิจกรรมเด่น ยอดดอยสูง 1,367 ม. (บางแหล่ง 1,500 ม. ที่เจดีย์) หมู่บ้านเฉลี่ยราว 1,200 ม. ใส่ช่วง 1,200–1,367 ม. ส่วนฤดูเก็บและสัดส่วนสายพันธุ์ไม่พบแหล่งที่อ้างได้",
   "th": "ไทย ดอยแม่สลอง"
  }
 ],
 "tr": {
  "de": {
   "edges": {
    "britain>earl-grey": {
     "how": "In England entstanden und benannt",
     "src": "d6182f8c"
    },
    "britain>india": {
     "how": "Schiffe um Afrika nach Kalkutta, dann hinauf nach Assam",
     "src": "3de8fc26"
    },
    "britain>thai-tea-style": {
     "how": "Einfluss (unbestätigt), keine echte Route",
     "src": "c0241849"
    },
    "china-origin>china-tang": {
     "how": "Die Teekultur entwickelte sich innerhalb Chinas weiter",
     "src": "bba2dc00"
    },
    "china-tang>japan-intro": {
     "how": "Per Schiff von Ningbo über das Ostchinesische Meer",
     "src": "a684b1f1"
    },
    "china-tang>persia-turkey-arab": {
     "how": "Seidenstraße über Land (Xi'an → Dunhuang → Kaschgar → Samarkand)",
     "src": "c9b52883"
    },
    "china-tang>portugal-netherlands": {
     "how": "Schiffe von Macau um das Kap der Guten Hoffnung nach Europa",
     "src": "8a842970"
    },
    "china-tang>russia": {
     "how": "Kamelkarawanen über die Mongolei und Sibirien (Kjachta)",
     "src": "2f7ac18d"
    },
    "china-tang>tea-horse-road": {
     "how": "Pferdekarawanen über die Berge Sichuans nach Tibet",
     "src": "17027d46"
    },
    "china-tang>thailand-early": {
     "how": "Dschunkenhandel über das Südchinesische Meer und den Golf von Thailand",
     "src": "c2bf4e48"
    },
    "japan-intro>japan-matcha": {
     "how": "Pulvertee im Song-Stil entwickelte sich in Japan weiter",
     "src": "3d3ed606"
    },
    "portugal-netherlands>britain": {
     "how": "Auf dem Seeweg nach Norden bis London",
     "src": "d7f9428c"
    },
    "shennong-legend>china-origin": {
     "how": "Legende, keine echte Reise",
     "src": "31163612"
    },
    "thailand-early>thai-tea-style": {
     "how": "Innerhalb Thailands weiterentwickelt",
     "src": "d51ade2f"
    }
   },
   "nodes": {
    "britain": {
     "era": "ab 1657–1664",
     "name": "Großbritannien (Katharina von Braganza, Afternoon Tea)",
     "place": "London",
     "short": "Großbritannien",
     "src": "efe3776a",
     "summary": "Thomas Garway verkaufte 1657 in London Tee, 1658 warb eine Zeitung dafür. Die Heirat Karls II. mit der portugiesischen Prinzessin Katharina von Braganza 1662 brachte das Teetrinken an den Hof; der offizielle Handel begann 1664. Der Afternoon Tea wird Anna Russell, Herzogin von Bedford, zugeschrieben (überlieferte Zuschreibung, Jahr nicht belegt). Das englische Wort „tea“ kam über die Niederländer."
    },
    "china-origin": {
     "era": "2. Jh. v. Chr. (Funde); 59 v. Chr. (Bericht über Teekochen)",
     "name": "China und der botanische Ursprung (Belege aus der Han-Zeit)",
     "place": "Yunnan, Südwestchina",
     "short": "China, Heimat des Tees",
     "src": "00384a97",
     "summary": "Tee stammt aus dem Grenzgebiet von Südwestchina, Nordostindien und Nordmyanmar. Der älteste bekannte Fund ist Tee aus dem Grab von Kaiser Jing der Han (entdeckt 2016); er zeigt, dass Han-Kaiser schon im 2. Jh. v. Chr. Tee tranken. Wang Baos Vertrag von 59 v. Chr. ist die erste bekannte Erwähnung von gekochtem Tee."
    },
    "china-tang": {
     "era": "760–762 n. Chr.",
     "name": "Tang-China: Lu Yu und der Klassiker des Tees",
     "place": "Huzhou, wo Lu Yu schrieb",
     "short": "Tang: Lu Yus Klassiker",
     "src": "82185a26",
     "summary": "Lu Yu schrieb den Klassiker des Tees (Cha Jing) zwischen 760 und 762 n. Chr., die erste bekannte Schrift nur über Tee. Sein Manuskript ist verloren; die ältesten erhaltenen Ausgaben stammen aus der Ming-Zeit. Der „Mo Cha“ der Song-Zeit (Teepulver, mit einem Bambusbesen aufgeschlagen) ist die Art, die Japan übernahm."
    },
    "earl-grey": {
     "era": "1830er (Angabe von Jacksons) bis 1880er (belegbare Anzeigen)",
     "name": "Earl Grey (Schwarztee mit Bergamotte)",
     "place": "Northumberland, Sitz der Familie Grey",
     "short": "Earl Grey",
     "src": "3cb741d3",
     "summary": "Die Herkunft des Namens ist umstritten. Er ehrt wahrscheinlich Charles Grey, 2. Earl Grey, doch die Geschichte vom chinesischen Mandarin, der ihn für ihn mischte, gilt als „apokryph“. Jacksons of Piccadilly sagen, Lord Grey habe ihnen 1830 das Rezept gegeben; die ältesten belegbaren „Earl Grey“-Anzeigen stammen von Charlton & Co. aus den 1880er-Jahren. Bergamotte wird vor allem in Kalabrien (Italien) angebaut."
    },
    "india": {
     "era": "ab 1823–1836",
     "name": "Indien (Assam, britische Plantagen und Masala Chai)",
     "place": "Assam",
     "short": "Indien, Assam",
     "src": "2874d995",
     "summary": "Robert Bruce soll um 1823 in Assam wilden Tee gefunden haben; die Briten führten die Teekultur 1836 in Indien ein und bauten eine Industrie auf, indem sie Europäern Land in Assam für den Exportanbau anboten. In Assam wuchs Tee wild (vor Ort als Heilpflanze gesehen); der Verbrauch blieb gering, bis eine Kampagne der Indian Tea Association Teepausen bewarb. Masala Chai (Schwarztee, Milch, Gewürze) kam später."
    },
    "japan-intro": {
     "era": "805–1191 n. Chr.",
     "name": "Japan: Teesamen und Eisai",
     "place": "Hirado, Kyushu (Eisais Landung)",
     "short": "Japan erhält Teesamen",
     "src": "6bc44153",
     "summary": "Laut Wikipedia brachte der Priester Saichō 805 Teesamen nach Japan, Kūkai 806; Eisai brachte 1191 Samen aus China mit und schrieb das Kissa Yōjōki (Tee trinken für die Gesundheit). Eisai gilt als derjenige, der den Pulvertee im Song-Stil mitbrachte (überliefert, nicht sicher belegt)."
    },
    "japan-matcha": {
     "era": "14.–16. Jahrhundert",
     "name": "Japan: Matcha, Chanoyu und Sen no Rikyū",
     "place": "Uji, Kyoto",
     "short": "Matcha & Teezeremonie",
     "src": "f70c0691",
     "summary": "Pulvertee verschwand im China der Ming-Zeit, blieb aber in Japan erhalten. Im 14. Jahrhundert kam eine eigene Steinmühle für Tee auf, und japanische Bauern entwickelten die Beschattung, um Tencha herzustellen – die Grundlage des heutigen Matcha. Sen no Rikyū (1522–1591) prägte im 16. Jahrhundert Teekultur und Teezeremonie im Geist des Wabi neu."
    },
    "persia-turkey-arab": {
     "era": "arabische Berichte nach 879; Teeanbau in der Türkei 1912–1924",
     "name": "Persien, Türkei und die arabische Welt („Chai“ über Land)",
     "place": "Persien (Iran)",
     "short": "Persien, Türkei, Arabien",
     "src": "6f552b06",
     "summary": "Ein arabischer Reisebericht sagt, dass nach 879 die Haupteinnahmen Kantons aus Salz- und Teesteuern kamen. Sprachen, die Tee über Land erhielten, verwenden meist Wörter vom Typ chai (WALS); laut Wikipedia gelangten sie über die Seidenstraße nach Zentralasien und Persien. In der Türkei wurde Tee nach dem Ende des Osmanischen Reiches als Alternative zu Kaffee gefördert; 1912 begannen Versuche in Rize, 1924 entstand eine staatliche Baumschule. Ein Datum für die Ausbreitung des Tees in der gesamten arabischen Welt fand sich in den Quellen nicht."
    },
    "portugal-netherlands": {
     "era": "1516 – frühes 17. Jahrhundert",
     "name": "Portugal und die Niederlande (Seeweg nach Europa)",
     "place": "Lissabon, Portugal",
     "short": "Portugal & die Niederländer",
     "src": "558007fb",
     "summary": "Portugiesische Schiffe erreichten China 1516 und ließen sich 1557 in Macau nieder; sie übernahmen das kantonesische Wort chá. Niederländische Händler, die wichtigsten Importeure nach Europa, handelten vor allem über Amoy (Xiamen) – daher te/thee. Anfang des 17. Jahrhunderts brachte ein Schiff der Niederländischen Ostindien-Kompanie den ersten grünen Tee nach Amsterdam."
    },
    "russia": {
     "era": "17. Jahrhundert",
     "name": "Russland",
     "place": "Moskau",
     "short": "Russland",
     "src": "917cd6a3",
     "summary": "Die Quellen nennen unterschiedliche erste Daten. „History of tea“ sagt, China habe Zar Michael I. 1618 Tee angeboten und der russische Gesandte habe abgelehnt; „Tea in Russia“ sagt, die Teekultur habe sich 1638 beschleunigt, als ein mongolischer Herrscher dem Zaren 4 Pud schenkte (und nennt 1636 als möglich). Es folgten ein Vertrag über Karawanenlieferungen (1679) und regelmäßige Einfuhren bis 1689."
    },
    "shennong-legend": {
     "era": "Legende, um 2737 v. Chr.",
     "name": "Legende von Kaiser Shennong",
     "place": "Zentralchina (Legende, kein realer Ort)",
     "short": "Shennong-Legende",
     "src": "bfab1e78",
     "summary": "Einer chinesischen Legende nach wehten um 2737 v. Chr. Blätter in das abgekochte Wasser von Kaiser Shennong. Das ist eine Legende, kein historischer Beleg. Eine spätere japanische Legende erzählt, der Tee sei aus den Augenlidern Bodhidharmas gewachsen."
    },
    "tea-horse-road": {
     "era": "ab der Tang- und Song-Zeit",
     "name": "Tibet und die Tee-Pferde-Straße",
     "place": "Lhasa, Tibet",
     "short": "Tibet, Tee-Pferde-Straße",
     "src": "42c2f723",
     "summary": "Ein Netz von Karawanenwegen durch Sichuan, Yunnan und Tibet, auf dem ab der Tang- und Song-Zeit Tee gegen Pferde getauscht wurde; ein Teil des Tees ging weiter nach Indien und Nepal. Beginn und Blütezeit des Handels nennt die geprüfte Quelle nicht genau."
    },
    "thai-tea-style": {
     "era": "unbekannt; die Marke ChaTraMue nennt 1945",
     "name": "Thai-Tee (Cha Yen)",
     "place": "Bangkok",
     "short": "Thailändischer Eis-Milchtee",
     "src": "ea62b4ac",
     "summary": "Die Herkunft des eisgekühlten Thai-Milchtees ist kaum dokumentiert. Eine von Wikipedia zitierte Studie fand keinen Bezug zum Oolong-Trinken in Thailand, verglich ihn mit Tee, der in Burma noch getrunken wird, und vermutete, dass die Milch westlichen Einfluss zur Zeit von Feldmarschall Plaek Phibunsongkhram widerspiegeln könnte. Food-Autoren erwähnen Vermutungen über britische Teesitten im frühen 19. Jahrhundert, doch Belege gibt es kaum. Die orange Farbe stammt von Lebensmittelfarbe; wann und warum sie hinzukam, ist unklar. ChaTraMue gibt an, den Namen 1945 angenommen zu haben."
    },
    "thailand-early": {
     "era": "1685–1687 n. Chr.",
     "name": "Thailand: Tee in Ayutthaya (heiß, nach chinesischer Art)",
     "place": "Ayutthaya",
     "short": "Siam in Ayutthaya",
     "src": "6e34af89",
     "summary": "Laut Wikipedia kam Tee durch langen Handel aus China nach Thailand. Europäische Berichte zeigen Teetrinken in Ayutthaya: 1685 schrieb de Choisy, er habe auf dem Markt guten Tee gekauft, und 1687 hielt de La Loubère fest, dass Thais Tee heiß und ungesüßt nach chinesischer Art tranken. Teeblätter wurden auch gegessen (Miang), lange vor dem Eistee. Zur Rolle chinesischer Einwanderer fand sich keine Quelle, daher wird dazu nichts behauptet."
    }
   },
   "regions": {
    "china": {
     "cont": "Asien",
     "name": "China",
     "src": "1809f376"
    },
    "europe": {
     "cont": "Europa",
     "name": "Westeuropa",
     "src": "b7ec83af"
    },
    "india": {
     "cont": "Asien",
     "name": "Indien",
     "src": "dda65c76"
    },
    "japan": {
     "cont": "Asien",
     "name": "Japan",
     "src": "32193bd5"
    },
    "russia": {
     "cont": "Europa–Asien",
     "name": "Russland",
     "src": "81e80aa2"
    },
    "thailand": {
     "cont": "Asien",
     "name": "Thailand",
     "src": "d815bfca"
    },
    "tibet": {
     "cont": "Asien",
     "name": "Tibet",
     "src": "07f16371"
    },
    "west-asia": {
     "cont": "Westasien",
     "name": "Persien & Arabien",
     "src": "4c33d033"
    }
   },
   "site_regions": {
    "africa": {
     "cont": "Afrika",
     "name": "Ostafrika",
     "src": "a2bd9aca"
    },
    "east-asia": {
     "cont": "Asien",
     "name": "Ostasien",
     "src": "84e02605"
    },
    "south-asia": {
     "cont": "Asien",
     "name": "Südasien",
     "src": "e7653c89"
    },
    "southeast-asia": {
     "cont": "Asien",
     "name": "Südostasien",
     "src": "526b9b3a"
    }
   },
   "sites": {
    "assam": {
     "harvest": "Erste Pflückung Ende März; zweite später",
     "name": "Assam",
     "place": "Brahmaputra-Tal, Assam",
     "short": "Assam",
     "src": "fccf8963",
     "summary": "Assam ist die produktionsstärkste Teeanbauregion der Welt (etwa 680 Millionen kg pro Jahr) und liegt im Tiefland des Brahmaputra, anders als das hochgelegene Darjeeling und Nilgiri. Sie verwendet var. assamica für kräftigen, malzigen Schwarztee, der oft als Frühstückstee verkauft wird. 1823 sah Robert Bruce, wie die Singpho die Pflanze aufbrühten. Die Höhe ist „auf oder nahe Meereshöhe“; die 225 m stammen von einem Gut auf Tourismusseiten, sind ungeprüft, daher sind 0-225 m ungefähr."
    },
    "darjeeling": {
     "harvest": "4 Pflückungen März-Nov. (erste Pflückung März-Mai)",
     "name": "Darjeeling",
     "place": "Hügel des östlichen Himalaya, Westbengalen",
     "short": "Darjeeling",
     "src": "8a51e4c3",
     "summary": "Darjeeling wächst an den Hängen des östlichen Himalaya auf 600-2.000 m, hauptsächlich var. sinensis, die die Briten brachten (gepflanzt 1841, erste kommerzielle Gärten 1856); später kam assamica hinzu. Überwiegend Schwarztee, etwas Grün-, Weiß- und Oolongtee. Der First Flush (März-Mai) ist leicht; der Second Flush (Mai-Juni) ist von Muskatellernote. 2004 wurde er Indiens erstes Produkt mit GI-Schutz und erhielt 2011 den EU-Status g. g. A. (PGI)."
    },
    "fujian-wuyi": {
     "harvest": "Frühling am besten (laut einigen Quellen Mai)",
     "name": "Fujian Wuyi (Felsentee)",
     "place": "Wuyi-Berge, Fujian",
     "short": "Wuyi-Felsentee",
     "src": "3baf19a4",
     "summary": "Die Wuyi-Berge in Fujian (seit 1999 UNESCO-Welterbe) liefern Oolong- und Schwarztees wie Da Hong Pao und Lapsang Souchong (möglicherweise der erste Schwarztee). Felsentee (Yancha) wird stark geröstet und oft über die Jahre nachgeröstet. Die Höhenangaben widersprechen sich: Eine Quelle nennt einen Gipfel von 600-700 m, eine andere im Schnitt 650 m, während ein Leserkommentar von unter 400 m spricht. Nur 6 ursprüngliche Da-Hong-Pao-Mutterbäume sind übrig."
    },
    "hangzhou-longjing": {
     "harvest": "Vor Qingming (Anfang April) ist am besten",
     "name": "Hangzhou Longjing",
     "place": "Dorf Longjing, Westsee, Hangzhou, Zhejiang",
     "short": "Hangzhou Longjing",
     "src": "aba3a62d",
     "summary": "Longjing (Drachenbrunnen) ist ein in der Pfanne gerösteter Grüntee vom Westsee bei Hangzhou. Die besten Triebe, vor Qingming, werden vor etwa dem 5. April gepflückt. Das Pfannenrösten beginnt bei 80-100 °C und dauert 12-15 Minuten, wodurch flache Blätter entstehen. Unter den Qing wurde er kaiserlicher Tribut (die Legenden widersprechen sich, welcher Kaiser). Nur ein Gebiet von 168 km² darf den Namen Westsee-Longjing tragen. Die 200-500 m sind die Höhe der Berge um Meijiawu aus einer Zeile eines Artikels ohne Quelle, daher ist die Höhe unsicher."
    },
    "kenya-kericho": {
     "harvest": "Ganzjährig gepflückt (nahe dem Äquator)",
     "name": "Kenia Kericho",
     "place": "Kericho-Hochland, westlich des Rift Valley",
     "short": "Kenia Kericho",
     "src": "741dfe09",
     "summary": "Tee kam 1903 nach Kenia (G.W.L. Caine, Limuru); die kommerzielle Produktion begann 1924. Das Kericho-Plateau fällt von 2.500 m auf etwa 1.800 m ab, mit rund 2.125 mm Regen im Jahr in der Teezone. Nahe dem Äquator wird das ganze Jahr gepflückt. Überwiegend CTC-Schwarztee für Mischungen, in kleineren Mengen Grün-, Weiß-, Gelb- und Purpurtee. Über 49 Klone wurden freigegeben; die gefundenen Quellen trennen nicht zwischen sinensis und assamica, daher sind beide aufgeführt."
    },
    "nilgiri": {
     "harvest": "Fast ganzjährig; Ruhephase Dez.-Jan.",
     "name": "Nilgiri",
     "place": "Westghats, Tamil Nadu",
     "short": "Nilgiri",
     "src": "98fa7a24",
     "summary": "Nilgiri-Tee wächst in den Westghats auf etwa 1.000-2.500 m. Die Briten pflanzten 1835 chinesischen Samen; die kommerzielle Produktion begann 1862. Es ist var. sinensis, etwa alle 10 Tage gepflückt (rund 32 Pflückungen im Jahr), in der kalten Zeit im Dezember-Januar ruhend; der erste „Frosttee“ nach der Ruhephase (Jan.-März) wird geschätzt. Überwiegend CTC-Schwarztee für Mischungen und Teebeutel, seit den 2000er-Jahren auch Orthodox-Tee. GI-Status 2008."
    },
    "shizuoka": {
     "harvest": "Erste Pflückung im späten Frühling, etwa Anfang Mai",
     "name": "Shizuoka",
     "place": "Gebiet Kawane / Makinohara, Präfektur Shizuoka",
     "short": "Shizuoka",
     "src": "99192d04",
     "summary": "Shizuoka liegt zwischen dem Fuji und dem Pazifik und ist seit Langem Japans wichtigste Teeregion: etwa 36 % des Aracha 2023 laut Präfektur (Ito En nennt etwa 40 %), doch Kagoshima liegt dicht dahinter und hat Shizuoka 2019 beim Wert überholt, weshalb Shizuoka sich zunehmend auf Tencha für Matcha verlegt. Die Gärten von Kawane werden von einem Betrieb mit 600 m und von einem anderen mit 300 m angegeben, daher sind 300-600 m ungefähr. Die erste Pflückung der Hochlagen kommt etwa Anfang Mai."
    },
    "sri-lanka-hill-country": {
     "harvest": "Die Qualitätssaisons folgen den Monsunen",
     "name": "Hochland von Sri Lanka",
     "place": "Nuwara Eliya und das zentrale Hochland",
     "short": "Sri-Lanka-Hügel",
     "src": "cb4a3a2b",
     "summary": "Ceylon-Tee wurde 1867 von James Taylor kommerziell eingeführt. Sri Lanka stuft nach Höhe ein: Low Grown Meereshöhe bis 600 m, Mid Grown 600-1.200 m, High Grown über 1.200 m (Nuwara Eliya liegt im Schnitt bei etwa 2.000 m; Dimbula über 1.250 m). Angebaut werden sowohl assamica (die Mehrheit) als auch sinensis, hauptsächlich Orthodox-Schwarztee. Die Qualitätssaisons folgen den beiden Monsunen (Dez.-März und Juni-Sept.). Die Quellen weichen an den Grenzen der Stufen leicht ab."
    },
    "taiwan-alishan": {
     "harvest": "Frühling (Mitte Mai/Juni) + Winter (Ende Okt.)",
     "name": "Taiwan Alishan",
     "place": "Alishan, Chiayi, Zentraltaiwan",
     "short": "Taiwan Alishan",
     "src": "4f8d6a06",
     "summary": "Alishan ist ein Gaoshan-Teegebiet (Hochgebirge, über 1.000 m) in Zentraltaiwan, das kugelig gerollten, leicht oxidierten Oolong herstellt (ein Beispiel 20 %). Zwei Ernten: Frühling und Winter (Ende Oktober); der Wintertee ist milder. Die Quellen widersprechen sich beim Zeitpunkt im Frühling (Mitte Mai oder Mitte Juni) und bei der Höhe (1.000-1.400 m laut Wikipedia; anderswo 800-1.600 m; ein Betrieb etwa 1.280 m)."
    },
    "thailand-mae-salong": {
     "harvest": "Keine Quelle zur Erntezeit gefunden",
     "name": "Thailand Doi Mae Salong",
     "place": "Doi Mae Salong (Santikhiri), Chiang Rai",
     "short": "Doi Mae Salong",
     "src": "41cdee63",
     "summary": "Doi Mae Salong in Chiang Rai wurde 1961 von etwa 15.000 Kuomintang-Soldaten besiedelt; 1982 gewährte die Regierung ihnen Aufenthaltsrecht und die thailändische Staatsbürgerschaft. Tee wurde 1973 aus Taiwan eingeführt, und Oolong ist heute die Hauptkultur; Oolong-Verkostungen sind eine zentrale Aktivität. Der Gipfel liegt bei 1.367 m (manche Quellen nennen 1.500 m am Chedi); ein Reiseführer gibt für das Dorf etwa 1.200 m an. Eine zitierfähige Quelle zur Erntezeit oder zur Aufteilung der Sorten wurde nicht gefunden."
    },
    "uji": {
     "harvest": "Erste Pflückung Ende April bis Ende Mai",
     "name": "Uji, Kyoto",
     "place": "Uji, südliche Präfektur Kyoto",
     "short": "Uji, Kyoto",
     "src": "ae57e099",
     "summary": "Uji ist die Heimat der feinsten Grüntees Japans. 1191 brachte der Priester Eisai Teesamen aus China mit und gab einige an Myoe von Kozan-ji, der sie in Toganoo und Uji pflanzte; Uji überholte später Toganoo. Der Schattenanbau (oishita) entstand im 16. Jahrhundert und liefert Tencha (Matcha-Pulver) und Gyokuro (über 20 Tage beschattet). Die Knospen der ersten Pflückung werden von Ende April bis Ende Mai von Hand gepflückt. Die 250 m Höhe stammen von einem einzigen Betrieb (Ujitawara), nicht aus einem Regionaldurchschnitt."
    },
    "yunnan-puerh": {
     "harvest": "Frühjahrstee (April) ist am begehrtesten",
     "name": "Yunnan (Pu-Erh)",
     "place": "Jingmai-Berg und Xishuangbanna, Yunnan",
     "short": "Yunnan Pu-Erh",
     "src": "dd331a4b",
     "summary": "Yunnan ist die Heimat der großblättrigen Camellia sinensis var. assamica, die für Pu-Erh verwendet wird, einen nachfermentierten Tee (roher Sheng wird gepresst und langsam gereift; reifer Shou durchläuft eine Nassfermentation, wòduī, von etwa 45-60 Tagen). Die alten Teewälder von Jingmai liegen auf 4.000-5.000 Fuß (etwa 1.220-1.520 m, eigene Umrechnung) und werden seit über tausend Jahren von den Blang und Dai gepflegt; die UNESCO hat sie 2023 aufgenommen. Der Frühjahrstee gilt als der wertvollste."
    }
   }
  },
  "fr": {
   "edges": {
    "britain>earl-grey": {
     "how": "Créé et nommé en Angleterre",
     "src": "d6182f8c"
    },
    "britain>india": {
     "how": "Navires autour de l'Afrique jusqu'à Calcutta, puis remontée vers l'Assam",
     "src": "3de8fc26"
    },
    "britain>thai-tea-style": {
     "how": "Influence (non confirmée), pas une vraie route",
     "src": "c0241849"
    },
    "china-origin>china-tang": {
     "how": "La culture du thé s'est développée en Chine même",
     "src": "bba2dc00"
    },
    "china-tang>japan-intro": {
     "how": "Par bateau depuis Ningbo à travers la mer de Chine orientale",
     "src": "a684b1f1"
    },
    "china-tang>persia-turkey-arab": {
     "how": "Route de la soie terrestre (Xi'an → Dunhuang → Kachgar → Samarcande)",
     "src": "c9b52883"
    },
    "china-tang>portugal-netherlands": {
     "how": "Navires partis de Macao, par le cap de Bonne-Espérance jusqu'en Europe",
     "src": "8a842970"
    },
    "china-tang>russia": {
     "how": "Caravanes de chameaux par la Mongolie et la Sibérie (Kiakhta)",
     "src": "2f7ac18d"
    },
    "china-tang>tea-horse-road": {
     "how": "Caravanes de chevaux à travers les montagnes du Sichuan jusqu'au Tibet",
     "src": "17027d46"
    },
    "china-tang>thailand-early": {
     "how": "Commerce de jonques par la mer de Chine méridionale et le golfe de Thaïlande",
     "src": "c2bf4e48"
    },
    "japan-intro>japan-matcha": {
     "how": "Le thé en poudre de style Song s'est développé au Japon",
     "src": "3d3ed606"
    },
    "portugal-netherlands>britain": {
     "how": "Vers le nord par la mer jusqu'à Londres",
     "src": "d7f9428c"
    },
    "shennong-legend>china-origin": {
     "how": "Légende, pas un vrai voyage",
     "src": "31163612"
    },
    "thailand-early>thai-tea-style": {
     "how": "Développé en Thaïlande même",
     "src": "d51ade2f"
    }
   },
   "nodes": {
    "britain": {
     "era": "à partir de 1657–1664",
     "name": "Grande-Bretagne (Catherine de Bragance, afternoon tea)",
     "place": "Londres",
     "short": "Grande-Bretagne",
     "src": "efe3776a",
     "summary": "Thomas Garway vendit du thé à Londres en 1657 et un journal en fit la publicité en 1658. Le mariage de Charles II avec la princesse portugaise Catherine de Bragance en 1662 fit entrer le thé à la cour ; le commerce officiel commença en 1664. L'afternoon tea est attribué à Anna Russell, duchesse de Bedford (attribution traditionnelle, année non vérifiée). Le mot anglais « tea » est arrivé par les Hollandais."
    },
    "china-origin": {
     "era": "IIe siècle av. J.-C. (preuves matérielles) ; 59 av. J.-C. (mention du thé bouilli)",
     "name": "La Chine et l'origine botanique (preuves de l'époque Han)",
     "place": "Yunnan, sud-ouest de la Chine",
     "short": "Chine, berceau du thé",
     "src": "00384a97",
     "summary": "Le thé est originaire des confins du sud-ouest de la Chine, du nord-est de l'Inde et du nord de la Birmanie. La plus ancienne preuve matérielle connue est du thé retrouvé dans le mausolée de l'empereur Jing des Han (découvert en 2016) : les empereurs Han en buvaient dès le IIe siècle av. J.-C. Le contrat de Wang Bao (59 av. J.-C.) est la première mention connue de thé bouilli."
    },
    "china-tang": {
     "era": "760–762 apr. J.-C.",
     "name": "La Chine des Tang : Lu Yu et le Classique du thé",
     "place": "Huzhou, où écrivit Lu Yu",
     "short": "Tang : le Classique de Lu Yu",
     "src": "82185a26",
     "summary": "Lu Yu écrivit le Classique du thé (Cha Jing) entre 760 et 762, le premier traité connu consacré au thé. Son manuscrit est perdu ; les plus anciennes éditions conservées datent des Ming. Le « mo cha » des Song (thé en poudre battu au fouet de bambou) est la manière dont le Japon a hérité."
    },
    "earl-grey": {
     "era": "années 1830 (selon Jacksons) aux années 1880 (publicités vérifiables)",
     "name": "Earl Grey (thé noir à la bergamote)",
     "place": "Northumberland, terre des Grey",
     "short": "Earl Grey",
     "src": "3cb741d3",
     "summary": "L'origine du nom est controversée. Il honore probablement Charles Grey, 2e comte Grey, mais l'histoire du mandarin chinois qui l'aurait préparé pour lui est jugée « apocryphe ». Jacksons of Piccadilly affirme que Lord Grey leur donna la recette en 1830 ; les plus anciennes publicités vérifiables pour l'« Earl Grey » sont celles de Charlton & Co. dans les années 1880. La bergamote est cultivée surtout en Calabre, en Italie."
    },
    "india": {
     "era": "à partir de 1823–1836",
     "name": "Inde (Assam, plantations britanniques et masala chai)",
     "place": "Assam",
     "short": "Inde, Assam",
     "src": "2874d995",
     "summary": "Robert Bruce aurait trouvé du thé sauvage en Assam vers 1823 ; les Britanniques introduisirent la culture du thé en Inde en 1836 et bâtirent une industrie en offrant des terres en Assam aux Européens qui cultiveraient du thé pour l'export. Le thé poussait à l'état sauvage en Assam (considéré localement comme une plante médicinale) ; la consommation resta faible jusqu'à une campagne de l'Indian Tea Association pour les pauses thé. Le masala chai (thé noir, lait, épices) est venu plus tard."
    },
    "japan-intro": {
     "era": "805–1191 apr. J.-C.",
     "name": "Japon : graines de thé et Eisai",
     "place": "Hirado, Kyushu (débarquement d'Eisai)",
     "short": "Le Japon reçoit le thé",
     "src": "6bc44153",
     "summary": "Selon Wikipédia, le moine Saichō rapporta des graines de thé au Japon en 805 et Kūkai en 806 ; Eisai en rapporta de Chine en 1191 et écrivit le Kissa Yōjōki (Boire du thé pour la santé). On attribue à Eisai l'introduction du thé en poudre de style Song (attribution traditionnelle, non vérifiée avec certitude)."
    },
    "japan-matcha": {
     "era": "XIVe–XVIe siècles",
     "name": "Japon : matcha, chanoyu et Sen no Rikyū",
     "place": "Uji, Kyoto",
     "short": "Matcha et cérémonie du thé",
     "src": "f70c0691",
     "summary": "Le thé en poudre disparut dans la Chine des Ming mais se maintint au Japon. Au XIVe siècle apparut une meule en pierre réservée au thé, et les cultivateurs japonais mirent au point l'ombrage pour produire le tencha, à l'origine du matcha moderne. Sen no Rikyū (1522–1591) refaçonna la culture du thé et la cérémonie autour de l'esthétique wabi au XVIe siècle."
    },
    "persia-turkey-arab": {
     "era": "récits arabes après 879 ; culture du thé en Turquie 1912–1924",
     "name": "Perse, Turquie et monde arabe (« chai » par voie terrestre)",
     "place": "Perse (Iran)",
     "short": "Perse, Turquie, Arabie",
     "src": "6f552b06",
     "summary": "Le récit d'un voyageur arabe indique qu'après 879 les principaux revenus de Canton venaient des taxes sur le sel et le thé. Les langues qui ont reçu le thé par voie terrestre emploient plutôt des mots de type chai (WALS), qui selon Wikipédia ont suivi la route de la soie vers l'Asie centrale et la Perse. En Turquie, le thé fut encouragé comme alternative au café après la dissolution de l'Empire ottoman ; des essais commencèrent à Rize en 1912 et une pépinière d'État fut créée en 1924. Aucune date de diffusion du thé dans l'ensemble du monde arabe n'a été trouvée dans les sources."
    },
    "portugal-netherlands": {
     "era": "1516 – début du XVIIe siècle",
     "name": "Portugal et Pays-Bas (route maritime vers l'Europe)",
     "place": "Lisbonne, Portugal",
     "short": "Portugal et Hollandais",
     "src": "558007fb",
     "summary": "Les navires portugais atteignirent la Chine en 1516 et s'installèrent à Macao en 1557, rapportant le mot chá d'origine cantonaise. Les marchands hollandais, principaux importateurs en Europe, commerçaient surtout via Amoy (Xiamen), d'où te/thee. Au début du XVIIe siècle, un navire de la Compagnie néerlandaise des Indes orientales apporta le premier thé vert à Amsterdam."
    },
    "russia": {
     "era": "XVIIe siècle",
     "name": "Russie",
     "place": "Moscou",
     "short": "Russie",
     "src": "917cd6a3",
     "summary": "Les sources divergent sur la première date. « History of tea » dit que la Chine offrit du thé au tsar Michel Ier en 1618 et que l'ambassadeur russe refusa ; « Tea in Russia » dit que la culture du thé s'accéléra en 1638 quand un souverain mongol offrit 4 pouds au tsar (et cite 1636 comme possible). Suivirent un traité d'approvisionnement par caravanes (1679) et des importations régulières dès 1689."
    },
    "shennong-legend": {
     "era": "Légende, vers 2737 av. J.-C.",
     "name": "La légende de l'empereur Shennong",
     "place": "Chine centrale (légende, aucun lieu réel)",
     "short": "Légende de Shennong",
     "src": "bfab1e78",
     "summary": "Selon une légende chinoise, des feuilles seraient tombées dans l'eau bouillie de l'empereur Shennong vers 2737 av. J.-C. C'est une légende, pas une preuve historique. Une légende japonaise plus tardive raconte que le thé aurait poussé à partir des paupières de Bodhidharma."
    },
    "tea-horse-road": {
     "era": "à partir des Tang et des Song",
     "name": "Le Tibet et la route du thé et des chevaux",
     "place": "Lhassa, Tibet",
     "short": "Tibet, route thé-chevaux",
     "src": "42c2f723",
     "summary": "Un réseau de pistes caravanières à travers le Sichuan, le Yunnan et le Tibet, où le thé s'échangeait contre des chevaux à partir des dynasties Tang et Song ; une partie du thé repartait vers l'Inde et le Népal. La source consultée ne précise ni le début ni l'apogée de ce commerce."
    },
    "thai-tea-style": {
     "era": "inconnue ; la marque ChaTraMue cite 1945",
     "name": "Thé thaï (cha yen)",
     "place": "Bangkok",
     "short": "Thé glacé au lait thaï",
     "src": "ea62b4ac",
     "summary": "L'origine du thé thaï glacé au lait est mal documentée. Une étude citée par Wikipédia le juge sans lien avec la consommation d'oolong en Thaïlande, le compare au thé encore bu en Birmanie et suppose que le lait reflète une influence occidentale à l'époque du maréchal Plaek Phibunsongkhram. Des auteurs culinaires évoquent l'hypothèse des habitudes britanniques du début du XIXe siècle, mais les documents sont rares. La couleur orange vient d'un colorant alimentaire ; on ne sait ni quand ni pourquoi il a été ajouté. ChaTraMue dit avoir adopté son nom en 1945."
    },
    "thailand-early": {
     "era": "1685–1687 apr. J.-C.",
     "name": "Thaïlande : le thé à Ayutthaya (chaud, à la chinoise)",
     "place": "Ayutthaya",
     "short": "Le Siam d'Ayutthaya",
     "src": "6e34af89",
     "summary": "Selon Wikipédia, le thé est arrivé de Chine en Thaïlande par un commerce ancien. Des récits européens montrent qu'on buvait du thé à Ayutthaya : en 1685, l'abbé de Choisy écrit avoir acheté du bon thé au marché, et en 1687 La Loubère note que les Thaïs le boivent chaud et sans sucre, à la chinoise. Les feuilles de thé se mangeaient aussi (miang), bien avant le thé glacé. Aucune source n'a été trouvée sur le rôle des immigrés chinois, donc rien n'est affirmé à ce sujet."
    }
   },
   "regions": {
    "china": {
     "cont": "Asie",
     "name": "Chine",
     "src": "1809f376"
    },
    "europe": {
     "cont": "Europe",
     "name": "Europe de l'Ouest",
     "src": "b7ec83af"
    },
    "india": {
     "cont": "Asie",
     "name": "Inde",
     "src": "dda65c76"
    },
    "japan": {
     "cont": "Asie",
     "name": "Japon",
     "src": "32193bd5"
    },
    "russia": {
     "cont": "Europe–Asie",
     "name": "Russie",
     "src": "81e80aa2"
    },
    "thailand": {
     "cont": "Asie",
     "name": "Thaïlande",
     "src": "d815bfca"
    },
    "tibet": {
     "cont": "Asie",
     "name": "Tibet",
     "src": "07f16371"
    },
    "west-asia": {
     "cont": "Asie occidentale",
     "name": "Perse et Arabie",
     "src": "4c33d033"
    }
   },
   "site_regions": {
    "africa": {
     "cont": "Afrique",
     "name": "Afrique de l'Est",
     "src": "a2bd9aca"
    },
    "east-asia": {
     "cont": "Asie",
     "name": "Asie de l'Est",
     "src": "84e02605"
    },
    "south-asia": {
     "cont": "Asie",
     "name": "Asie du Sud",
     "src": "e7653c89"
    },
    "southeast-asia": {
     "cont": "Asie",
     "name": "Asie du Sud-Est",
     "src": "526b9b3a"
    }
   },
   "sites": {
    "assam": {
     "harvest": "Premier flush fin mars ; second flush plus tard",
     "name": "Assam",
     "place": "Vallée du Brahmapoutre, Assam",
     "short": "Assam",
     "src": "fccf8963",
     "summary": "L'Assam est la plus grande région théicole du monde par la production (environ 680 millions de kg par an), dans les plaines du Brahmapoutre, contrairement au Darjeeling et au Nilgiri, situés en altitude. Elle utilise la var. assamica pour produire un thé noir corsé et malté, souvent vendu comme thé du petit-déjeuner. En 1823, Robert Bruce vit les Singpho infuser la plante. L'altitude est « au niveau de la mer ou près de celui-ci » ; les 225 m correspondent à un domaine cité sur des pages touristiques, non vérifié, donc 0-225 m est approximatif."
    },
    "darjeeling": {
     "harvest": "4 flushs de mars à nov. (premier flush mars-mai)",
     "name": "Darjeeling",
     "place": "Collines de l'Himalaya oriental, Bengale-Occidental",
     "short": "Darjeeling",
     "src": "8a51e4c3",
     "summary": "Le Darjeeling pousse sur les pentes de l'Himalaya oriental à 600-2 000 m, surtout la var. sinensis apportée par les Britanniques (plantée en 1841, premiers jardins commerciaux en 1856), l'assamica s'y ajoutant plus tard. Surtout du thé noir, un peu de vert, de blanc et d'oolong. Le premier flush (mars-mai) est léger ; le second flush (mai-juin) est muscaté. En 2004, il est devenu le premier produit indien protégé par une IG, et il a obtenu le statut d'IGP européenne en 2011."
    },
    "fujian-wuyi": {
     "harvest": "Printemps meilleur (mai selon certaines sources)",
     "name": "Fujian Wuyi (thé de roche)",
     "place": "Monts Wuyi, Fujian",
     "short": "Thé de roche du Wuyi",
     "src": "3baf19a4",
     "summary": "Les monts Wuyi du Fujian (patrimoine mondial de l'UNESCO depuis 1999) produisent des oolongs et des thés noirs tels que le Da Hong Pao et le Lapsang Souchong (peut-être le premier thé noir). Le thé de roche (yancha) est fortement torréfié et souvent retorréfié au fil des ans. Les sources divergent sur l'altitude : l'une donne un sommet de 600-700 m, une autre une moyenne de 650 m, tandis qu'un commentaire de lecteur parle de moins de 400 m. Il ne reste que 6 pieds-mères d'origine du Da Hong Pao."
    },
    "hangzhou-longjing": {
     "harvest": "Avant Qingming (début avril) est le meilleur",
     "name": "Hangzhou Longjing",
     "place": "Village de Longjing, lac de l'Ouest, Hangzhou, Zhejiang",
     "short": "Hangzhou Longjing",
     "src": "aba3a62d",
     "summary": "Le Longjing (Puits du Dragon) est un thé vert poêlé des environs du lac de l'Ouest, à Hangzhou. Les meilleurs bourgeons, ceux d'avant Qingming, sont cueillis avant environ le 5 avril. Le poêlage commence à 80-100 °C et dure 12 à 15 minutes, ce qui donne des feuilles plates. Il est devenu tribut impérial sous les Qing (les légendes divergent sur l'empereur). Seule une zone de 168 km² peut utiliser le nom Longjing du lac de l'Ouest. Les 200-500 m correspondent à la hauteur des montagnes autour de Meijiawu dans une ligne d'article sans source, l'altitude est donc incertaine."
    },
    "kenya-kericho": {
     "harvest": "Cueilli toute l'année (près de l'équateur)",
     "name": "Kenya Kericho",
     "place": "Hautes terres de Kericho, à l'ouest de la vallée du Rift",
     "short": "Kenya Kericho",
     "src": "741dfe09",
     "summary": "Le thé est arrivé au Kenya en 1903 (G.W.L. Caine, Limuru) ; la production commerciale a commencé en 1924. Le plateau de Kericho descend de 2 500 m à environ 1 800 m, avec environ 2 125 mm de pluie par an dans la zone théicole. La cueillette se fait toute l'année près de l'équateur. Surtout du thé noir CTC pour les mélanges, avec de plus faibles volumes de thé vert, blanc, jaune et pourpre. Plus de 49 clones ont été diffusés ; les sources trouvées ne distinguent pas sinensis et assamica, les deux sont donc indiqués."
    },
    "nilgiri": {
     "harvest": "Presque toute l'année ; dormance déc.-janv.",
     "name": "Nilgiri",
     "place": "Ghâts occidentaux, Tamil Nadu",
     "short": "Nilgiri",
     "src": "98fa7a24",
     "summary": "Le thé du Nilgiri pousse dans les Ghâts occidentaux à environ 1 000-2 500 m. Les Britanniques y plantèrent des graines chinoises en 1835 ; la production commerciale débuta en 1862. C'est la var. sinensis, cueillie environ tous les 10 jours (environ 32 cueillettes par an), en dormance pendant le froid de décembre-janvier ; le premier « thé de gel » après la dormance (janv.-mars) est apprécié. Surtout du thé noir CTC pour les mélanges et les sachets, avec du thé orthodoxe depuis les années 2000. Statut d'IG en 2008."
    },
    "shizuoka": {
     "harvest": "Première cueillette en fin de printemps, vers début mai",
     "name": "Shizuoka",
     "place": "Région de Kawane / Makinohara, préfecture de Shizuoka",
     "short": "Shizuoka",
     "src": "99192d04",
     "summary": "Shizuoka s'étend entre le mont Fuji et le Pacifique et est depuis longtemps la première région théicole du Japon : environ 36 % de l'aracha de 2023 selon la préfecture (Ito En dit environ 40 %), mais Kagoshima est proche et l'a dépassée en valeur en 2019, si bien que Shizuoka se tourne vers le tencha pour le matcha. Les jardins de Kawane sont cités à 600 m par une ferme et à 300 m par une autre, donc 300-600 m est approximatif. La première cueillette des jardins d'altitude a lieu vers début mai."
    },
    "sri-lanka-hill-country": {
     "harvest": "Les saisons de qualité suivent les moussons",
     "name": "Hautes terres du Sri Lanka",
     "place": "Nuwara Eliya et les hautes terres centrales",
     "short": "Collines du Sri Lanka",
     "src": "cb4a3a2b",
     "summary": "Le thé de Ceylan a été introduit commercialement en 1867 par James Taylor. Le Sri Lanka classe par altitude : low grown du niveau de la mer à 600 m, mid grown 600-1 200 m, high grown au-dessus de 1 200 m (Nuwara Eliya fait en moyenne environ 2 000 m ; Dimbula dépasse 1 250 m). On cultive à la fois l'assamica (majoritaire) et le sinensis, surtout du thé noir orthodoxe. Les saisons de qualité suivent les deux moussons (déc.-mars et juin-sept.). Les sources diffèrent légèrement aux limites des classes."
    },
    "taiwan-alishan": {
     "harvest": "Printemps (mi-mai/juin) + hiver (fin oct.)",
     "name": "Taïwan Alishan",
     "place": "Alishan, Chiayi, centre de Taïwan",
     "short": "Taïwan Alishan",
     "src": "4f8d6a06",
     "summary": "Alishan est une zone théicole gaoshan (haute montagne, au-dessus de 1 000 m) du centre de Taïwan, qui produit un oolong roulé en boule et légèrement oxydé (un exemple à 20 %). Deux récoltes : printemps et hiver (fin octobre) ; le thé d'hiver est plus doux. Les sources divergent sur la date du printemps (mi-mai ou mi-juin) et sur l'altitude (1 000-1 400 m selon Wikipédia ; 800-1 600 m ailleurs ; une ferme environ 1 280 m)."
    },
    "thailand-mae-salong": {
     "harvest": "Aucune source trouvée pour la saison de récolte",
     "name": "Thaïlande Doi Mae Salong",
     "place": "Doi Mae Salong (Santikhiri), Chiang Rai",
     "short": "Doi Mae Salong",
     "src": "41cdee63",
     "summary": "Doi Mae Salong, à Chiang Rai, fut peuplé en 1961 par environ 15 000 soldats du Kuomintang ; en 1982, le gouvernement leur accorda la résidence et la nationalité thaïlandaise. Le thé a été introduit de Taïwan en 1973 et l'oolong est aujourd'hui la culture principale, la dégustation d'oolong étant une activité phare. Le sommet culmine à 1 367 m (certaines sources disent 1 500 m au chedi) ; un guide de voyage donne environ 1 200 m pour le village. Aucune source citable pour la saison de récolte ou la répartition des variétés n'a été trouvée."
    },
    "uji": {
     "harvest": "Première cueillette de fin avril à fin mai",
     "name": "Uji, Kyoto",
     "place": "Uji, sud de la préfecture de Kyoto",
     "short": "Uji, Kyoto",
     "src": "ae57e099",
     "summary": "Uji est le berceau des plus fins thés verts du Japon. En 1191, le prêtre Eisai rapporta des graines de thé de Chine et en donna à Myoe du Kozan-ji, qui les planta à Toganoo et à Uji ; Uji dépassa ensuite Toganoo. La culture à l'ombre (oishita) est apparue au XVIe siècle et donne le tencha (poudre de matcha) et le gyokuro (ombragé plus de 20 jours). Les bourgeons de la première cueillette sont ramassés à la main de fin avril à fin mai. L'altitude de 250 m provient d'une seule ferme (Ujitawara), non d'une moyenne régionale."
    },
    "yunnan-puerh": {
     "harvest": "Le thé de printemps (avril) est le plus prisé",
     "name": "Yunnan (pu-erh)",
     "place": "Montagne Jingmai et Xishuangbanna, Yunnan",
     "short": "Yunnan pu-erh",
     "src": "dd331a4b",
     "summary": "Le Yunnan est le berceau du Camellia sinensis var. assamica à grandes feuilles, utilisé pour le pu-erh, un thé post-fermenté (le sheng cru est pressé puis vieilli lentement ; le shou mûr subit une fermentation en tas humide, wòduī, d'environ 45 à 60 jours). Les anciennes forêts de théiers de Jingmai se situent à 4 000-5 000 pieds (environ 1 220-1 520 m, conversion de notre part) et sont entretenues par les peuples Blang et Dai depuis plus de mille ans ; l'UNESCO les a inscrites en 2023. Le thé de printemps est le plus apprécié."
    }
   }
  },
  "it": {
   "edges": {
    "britain>earl-grey": {
     "how": "Creato e battezzato in Inghilterra",
     "src": "d6182f8c"
    },
    "britain>india": {
     "how": "Navi intorno all'Africa fino a Calcutta, poi su fino all'Assam",
     "src": "3de8fc26"
    },
    "britain>thai-tea-style": {
     "how": "Influenza (non confermata), non una vera rotta",
     "src": "c0241849"
    },
    "china-origin>china-tang": {
     "how": "La cultura del tè si sviluppò all'interno della Cina",
     "src": "bba2dc00"
    },
    "china-tang>japan-intro": {
     "how": "In nave da Ningbo attraverso il Mar Cinese Orientale",
     "src": "a684b1f1"
    },
    "china-tang>persia-turkey-arab": {
     "how": "Via della seta terrestre (Xi'an → Dunhuang → Kashgar → Samarcanda)",
     "src": "c9b52883"
    },
    "china-tang>portugal-netherlands": {
     "how": "Navi da Macao intorno al Capo di Buona Speranza fino in Europa",
     "src": "8a842970"
    },
    "china-tang>russia": {
     "how": "Carovane di cammelli attraverso Mongolia e Siberia (Kjachta)",
     "src": "2f7ac18d"
    },
    "china-tang>tea-horse-road": {
     "how": "Carovane di cavalli sulle montagne del Sichuan fino al Tibet",
     "src": "17027d46"
    },
    "china-tang>thailand-early": {
     "how": "Commercio di giunche attraverso il Mar Cinese Meridionale e il Golfo di Thailandia",
     "src": "c2bf4e48"
    },
    "japan-intro>japan-matcha": {
     "how": "Il tè in polvere in stile Song si sviluppò ulteriormente in Giappone",
     "src": "3d3ed606"
    },
    "portugal-netherlands>britain": {
     "how": "Verso nord per mare fino a Londra",
     "src": "d7f9428c"
    },
    "shennong-legend>china-origin": {
     "how": "Leggenda, non un vero viaggio",
     "src": "31163612"
    },
    "thailand-early>thai-tea-style": {
     "how": "Sviluppato all'interno della Thailandia",
     "src": "d51ade2f"
    }
   },
   "nodes": {
    "britain": {
     "era": "dal 1657–1664 in poi",
     "name": "Gran Bretagna (Caterina di Braganza, afternoon tea)",
     "place": "Londra",
     "short": "Gran Bretagna",
     "src": "efe3776a",
     "summary": "Thomas Garway vendeva tè a Londra nel 1657 e nel 1658 un giornale ne pubblicò la pubblicità. Il matrimonio di Carlo II con la principessa portoghese Caterina di Braganza nel 1662 portò il tè a corte; il commercio ufficiale iniziò nel 1664. L'afternoon tea è attribuito ad Anna Russell, duchessa di Bedford (attribuzione tradizionale, anno non verificato). La parola inglese «tea» arrivò tramite gli olandesi."
    },
    "china-origin": {
     "era": "II secolo a.C. (prove materiali); 59 a.C. (prima menzione del tè bollito)",
     "name": "La Cina e l'origine botanica (prove dell'epoca Han)",
     "place": "Yunnan, Cina sud-occidentale",
     "short": "Cina, patria del tè",
     "src": "00384a97",
     "summary": "Il tè ha origine nelle zone di confine tra Cina sud-occidentale, India nord-orientale e Myanmar settentrionale. La prova materiale più antica conosciuta è il tè trovato nel mausoleo dell'imperatore Jing degli Han (scoperto nel 2016): gli imperatori Han lo bevevano già nel II secolo a.C. Il contratto di Wang Bao del 59 a.C. è il primo riferimento noto al tè bollito."
    },
    "china-tang": {
     "era": "760–762 d.C.",
     "name": "La Cina Tang: Lu Yu e il Classico del tè",
     "place": "Huzhou, dove scrisse Lu Yu",
     "short": "Tang: il Classico di Lu Yu",
     "src": "82185a26",
     "summary": "Lu Yu scrisse il Classico del tè (Cha Jing) tra il 760 e il 762, il primo trattato noto dedicato al tè. Il manoscritto è andato perduto; le edizioni più antiche rimaste sono di epoca Ming. Il «mo cha» della dinastia Song (tè in polvere sbattuto con un frustino di bambù) è lo stile ereditato dal Giappone."
    },
    "earl-grey": {
     "era": "anni 1830 (secondo Jacksons) – anni 1880 (pubblicità verificabili)",
     "name": "Earl Grey (tè nero al bergamotto)",
     "place": "Northumberland, terra dei Grey",
     "short": "Earl Grey",
     "src": "3cb741d3",
     "summary": "L'origine del nome è controversa. Probabilmente onora Charles Grey, II conte Grey, ma la storia del mandarino cinese che lo preparò per lui è considerata «apocrifa». Jacksons of Piccadilly sostiene che Lord Grey diede loro la ricetta nel 1830; le prime pubblicità verificabili di «Earl Grey» sono di Charlton & Co. negli anni 1880. Il bergamotto si coltiva soprattutto in Calabria."
    },
    "india": {
     "era": "dal 1823–1836 in poi",
     "name": "India (Assam, piantagioni britanniche e masala chai)",
     "place": "Assam",
     "short": "India, Assam",
     "src": "2874d995",
     "summary": "Robert Bruce avrebbe trovato tè selvatico in Assam intorno al 1823; i britannici introdussero la cultura del tè in India nel 1836 e crearono un'industria offrendo terre in Assam agli europei disposti a coltivare tè per l'export. In Assam il tè cresceva spontaneo (considerato localmente un'erba medicinale); il consumo rimase basso finché una campagna dell'Indian Tea Association promosse le pause tè. Il masala chai (tè nero, latte, spezie) arrivò dopo."
    },
    "japan-intro": {
     "era": "805–1191 d.C.",
     "name": "Giappone: semi di tè ed Eisai",
     "place": "Hirado, Kyushu (sbarco di Eisai)",
     "short": "Il Giappone riceve il tè",
     "src": "6bc44153",
     "summary": "Secondo Wikipedia, il monaco Saichō portò semi di tè in Giappone nell'805 e Kūkai nell'806; Eisai riportò semi dalla Cina nel 1191 e scrisse il Kissa Yōjōki (Bere tè per la salute). A Eisai si attribuisce l'arrivo del tè in polvere in stile Song (attribuzione tradizionale, non verificata con certezza)."
    },
    "japan-matcha": {
     "era": "XIV–XVI secolo",
     "name": "Giappone: matcha, chanoyu e Sen no Rikyū",
     "place": "Uji, Kyoto",
     "short": "Matcha e cerimonia del tè",
     "src": "f70c0691",
     "summary": "Il tè in polvere scomparve nella Cina Ming ma continuò in Giappone. Nel XIV secolo comparve una macina di pietra dedicata al tè e i coltivatori giapponesi svilupparono l'ombreggiatura per produrre il tencha, all'origine del matcha moderno. Sen no Rikyū (1522–1591) rinnovò la cultura del tè e la cerimonia secondo l'estetica wabi nel Cinquecento."
    },
    "persia-turkey-arab": {
     "era": "fonti arabe dopo l'879; coltivazione in Turchia 1912–1924",
     "name": "Persia, Turchia e mondo arabo (il «chai» via terra)",
     "place": "Persia (Iran)",
     "short": "Persia, Turchia, Arabia",
     "src": "6f552b06",
     "summary": "Il racconto di un viaggiatore arabo dice che dopo l'879 le entrate principali di Canton erano le tasse su sale e tè. Le lingue che ricevettero il tè via terra usano di solito parole di tipo chai (WALS), che secondo Wikipedia viaggiarono lungo la Via della seta fino all'Asia centrale e alla Persia. In Turchia il tè fu promosso come alternativa al caffè dopo la fine dell'Impero ottomano; le prove iniziarono a Rize nel 1912 e nel 1924 nacque un vivaio statale. Nelle fonti non è stata trovata una data per la diffusione del tè in tutto il mondo arabo."
    },
    "portugal-netherlands": {
     "era": "1516 – inizio XVII secolo",
     "name": "Portogallo e Paesi Bassi (rotta marittima verso l'Europa)",
     "place": "Lisbona, Portogallo",
     "short": "Portogallo e olandesi",
     "src": "558007fb",
     "summary": "Le navi portoghesi raggiunsero la Cina nel 1516 e si stabilirono a Macao nel 1557, portando con sé la parola chá di origine cantonese. I mercanti olandesi, principali importatori in Europa, commerciavano soprattutto tramite Amoy (Xiamen), da cui te/thee. All'inizio del XVII secolo una nave della Compagnia olandese delle Indie orientali portò il primo tè verde ad Amsterdam."
    },
    "russia": {
     "era": "XVII secolo",
     "name": "Russia",
     "place": "Mosca",
     "short": "Russia",
     "src": "917cd6a3",
     "summary": "Le fonti non concordano sulla prima data. «History of tea» dice che nel 1618 la Cina offrì tè allo zar Michele I e l'ambasciatore russo rifiutò; «Tea in Russia» dice che la cultura del tè accelerò nel 1638, quando un sovrano mongolo donò allo zar 4 pud (e cita il 1636 come possibile). Seguirono un trattato per le forniture via carovana (1679) e importazioni regolari dal 1689."
    },
    "shennong-legend": {
     "era": "Leggenda, circa 2737 a.C.",
     "name": "La leggenda dell'imperatore Shennong",
     "place": "Cina centrale (leggenda, nessun luogo reale)",
     "short": "Leggenda di Shennong",
     "src": "bfab1e78",
     "summary": "Una leggenda cinese racconta che intorno al 2737 a.C. alcune foglie caddero nell'acqua bollita dell'imperatore Shennong. È una leggenda, non una prova storica. Una leggenda giapponese più tarda dice che il tè nacque dalle palpebre di Bodhidharma."
    },
    "tea-horse-road": {
     "era": "dalle dinastie Tang e Song in poi",
     "name": "Il Tibet e la Via del tè e dei cavalli",
     "place": "Lhasa, Tibet",
     "short": "Tibet, Via tè-cavalli",
     "src": "42c2f723",
     "summary": "Una rete di piste carovaniere attraverso Sichuan, Yunnan e Tibet dove, dalle dinastie Tang e Song, il tè si scambiava con i cavalli; parte del tè veniva poi riesportata in India e Nepal. La fonte consultata non indica con precisione l'inizio e l'apice di questo commercio."
    },
    "thai-tea-style": {
     "era": "sconosciuta; il marchio ChaTraMue indica il 1945",
     "name": "Tè thailandese (cha yen)",
     "place": "Bangkok",
     "short": "Tè freddo al latte thai",
     "src": "ea62b4ac",
     "summary": "L'origine del tè thailandese freddo al latte è poco documentata. Uno studio citato da Wikipedia lo ritiene estraneo al consumo di oolong in Thailandia, lo confronta con il tè ancora bevuto in Birmania e ipotizza che il latte rifletta un'influenza occidentale all'epoca del maresciallo Plaek Phibunsongkhram. Alcuni autori di cucina citano l'ipotesi delle abitudini britanniche dei primi dell'Ottocento, ma i documenti sono scarsi. Il colore arancione deriva da un colorante alimentare; non si sa quando né perché sia stato aggiunto. ChaTraMue dice di aver adottato il nome nel 1945."
    },
    "thailand-early": {
     "era": "1685–1687 d.C.",
     "name": "Thailandia: il tè ad Ayutthaya (caldo, alla cinese)",
     "place": "Ayutthaya",
     "short": "Il Siam di Ayutthaya",
     "src": "6e34af89",
     "summary": "Secondo Wikipedia il tè arrivò in Thailandia dalla Cina attraverso un commercio di lunga data. Resoconti europei mostrano che ad Ayutthaya si beveva tè: nel 1685 de Choisy scrisse di aver comprato del buon tè al mercato e nel 1687 de La Loubère annotò che i thailandesi lo bevevano caldo e senza zucchero, alla maniera cinese. Le foglie di tè si mangiavano anche (miang), molto prima del tè freddo. Non è stata trovata alcuna fonte sul ruolo degli immigrati cinesi, quindi non si afferma nulla in merito."
    }
   },
   "regions": {
    "china": {
     "cont": "Asia",
     "name": "Cina",
     "src": "1809f376"
    },
    "europe": {
     "cont": "Europa",
     "name": "Europa occidentale",
     "src": "b7ec83af"
    },
    "india": {
     "cont": "Asia",
     "name": "India",
     "src": "dda65c76"
    },
    "japan": {
     "cont": "Asia",
     "name": "Giappone",
     "src": "32193bd5"
    },
    "russia": {
     "cont": "Europa–Asia",
     "name": "Russia",
     "src": "81e80aa2"
    },
    "thailand": {
     "cont": "Asia",
     "name": "Thailandia",
     "src": "d815bfca"
    },
    "tibet": {
     "cont": "Asia",
     "name": "Tibet",
     "src": "07f16371"
    },
    "west-asia": {
     "cont": "Asia occidentale",
     "name": "Persia e Arabia",
     "src": "4c33d033"
    }
   },
   "site_regions": {
    "africa": {
     "cont": "Africa",
     "name": "Africa orientale",
     "src": "a2bd9aca"
    },
    "east-asia": {
     "cont": "Asia",
     "name": "Asia orientale",
     "src": "84e02605"
    },
    "south-asia": {
     "cont": "Asia",
     "name": "Asia meridionale",
     "src": "e7653c89"
    },
    "southeast-asia": {
     "cont": "Asia",
     "name": "Asia sud-orientale",
     "src": "526b9b3a"
    }
   },
   "sites": {
    "assam": {
     "harvest": "Primo raccolto fine marzo; secondo raccolto più tardi",
     "name": "Assam",
     "place": "Valle del Brahmaputra, Assam",
     "short": "Assam",
     "src": "fccf8963",
     "summary": "L'Assam è la più grande regione di coltivazione del tè al mondo per produzione (circa 680 milioni di kg l'anno), nelle pianure del Brahmaputra, a differenza del Darjeeling e del Nilgiri, che sono in altura. Usa la var. assamica per produrre un tè nero forte e maltato, spesso venduto come tè da colazione. Nel 1823 Robert Bruce vide i Singpho preparare un'infusione con la pianta. L'altitudine è «al livello del mare o vicino»; i 225 m sono quelli di una tenuta citata su pagine turistiche, non verificati, quindi 0-225 m è approssimativo."
    },
    "darjeeling": {
     "harvest": "4 raccolti da marzo a nov. (primo raccolto marzo-maggio)",
     "name": "Darjeeling",
     "place": "Colline dell'Himalaya orientale, Bengala Occidentale",
     "short": "Darjeeling",
     "src": "8a51e4c3",
     "summary": "Il Darjeeling cresce sui pendii dell'Himalaya orientale a 600-2.000 m, soprattutto var. sinensis portata dagli inglesi (piantata nel 1841, primi giardini commerciali nel 1856), con l'assamica aggiunta in seguito. Per lo più tè nero, un po' di verde, bianco e oolong. Il first flush (marzo-maggio) è leggero; il second flush (maggio-giugno) è moscato. Nel 2004 è diventato il primo prodotto indiano con protezione IG, e nel 2011 ha ottenuto lo status di IGP dell'UE."
    },
    "fujian-wuyi": {
     "harvest": "Meglio in primavera (maggio secondo alcune fonti)",
     "name": "Fujian Wuyi (tè di roccia)",
     "place": "Monti Wuyi, Fujian",
     "short": "Tè di roccia Wuyi",
     "src": "3baf19a4",
     "summary": "I monti Wuyi del Fujian (patrimonio mondiale UNESCO dal 1999) producono oolong e tè neri come il Da Hong Pao e il Lapsang Souchong (forse il primo tè nero). Il tè di roccia (yancha) viene tostato intensamente e spesso ritostato negli anni. Le fonti sull'altitudine non concordano: una indica un picco di 600-700 m, un'altra una media di 650 m, mentre il commento di un lettore parla di meno di 400 m. Restano solo 6 piante madri originali di Da Hong Pao."
    },
    "hangzhou-longjing": {
     "harvest": "Il pre-Qingming (inizio aprile) è il migliore",
     "name": "Hangzhou Longjing",
     "place": "Villaggio di Longjing, Lago Ovest, Hangzhou, Zhejiang",
     "short": "Hangzhou Longjing",
     "src": "aba3a62d",
     "summary": "Il Longjing (Pozzo del Drago) è un tè verde tostato in padella delle zone intorno al Lago Ovest, a Hangzhou. I germogli migliori, pre-Qingming, si raccolgono prima del 5 aprile circa. La tostatura in padella parte da 80-100 °C e dura 12-15 minuti, dando foglie piatte. Divenne tributo imperiale sotto i Qing (le leggende non concordano su quale imperatore). Solo un'area di 168 km² può usare il nome Longjing del Lago Ovest. I 200-500 m sono l'altezza dei monti attorno a Meijiawu in una riga di un articolo senza fonte, quindi l'altitudine è incerta."
    },
    "kenya-kericho": {
     "harvest": "Raccolto tutto l'anno (vicino all'equatore)",
     "name": "Kenya Kericho",
     "place": "Altopiani di Kericho, a ovest della Rift Valley",
     "short": "Kenya Kericho",
     "src": "741dfe09",
     "summary": "Il tè arrivò in Kenya nel 1903 (G.W.L. Caine, Limuru); la produzione commerciale iniziò nel 1924. L'altopiano di Kericho scende da 2.500 m a circa 1.800 m, con circa 2.125 mm di pioggia l'anno nella zona del tè. La raccolta avviene tutto l'anno vicino all'equatore. Per lo più tè nero CTC per miscele, con volumi minori di tè verde, bianco, giallo e viola. Sono stati rilasciati oltre 49 cloni; le fonti trovate non distinguono tra sinensis e assamica, quindi sono indicate entrambe."
    },
    "nilgiri": {
     "harvest": "Quasi tutto l'anno; riposo vegetativo dic.-gen.",
     "name": "Nilgiri",
     "place": "Ghati occidentali, Tamil Nadu",
     "short": "Nilgiri",
     "src": "98fa7a24",
     "summary": "Il tè Nilgiri cresce nei Ghati occidentali a circa 1.000-2.500 m. Gli inglesi piantarono semi cinesi nel 1835; la produzione commerciale iniziò nel 1862. È var. sinensis, raccolta circa ogni 10 giorni (circa 32 raccolti l'anno), in riposo nel freddo di dicembre-gennaio; il primo «tè di gelo» dopo il riposo (gen.-mar.) è pregiato. Per lo più tè nero CTC per miscele e bustine, con tè ortodosso dagli anni 2000. Status IG nel 2008."
    },
    "shizuoka": {
     "harvest": "Prima raccolta a fine primavera, intorno a inizio maggio",
     "name": "Shizuoka",
     "place": "Zona di Kawane / Makinohara, prefettura di Shizuoka",
     "short": "Shizuoka",
     "src": "99192d04",
     "summary": "Shizuoka si trova tra il monte Fuji e il Pacifico ed è da tempo la principale regione del tè del Giappone: circa il 36% dell'aracha del 2023 secondo la prefettura (Ito En dice circa il 40%), ma Kagoshima è vicina e l'ha superata in valore nel 2019, per cui Shizuoka si sta spostando verso il tencha per il matcha. I giardini di Kawane sono citati a 600 m da un'azienda e a 300 m da un'altra, quindi 300-600 m è approssimativo. La prima raccolta dei giardini in quota arriva intorno a inizio maggio."
    },
    "sri-lanka-hill-country": {
     "harvest": "Le stagioni di qualità seguono i monsoni",
     "name": "Altopiani dello Sri Lanka",
     "place": "Nuwara Eliya e gli altopiani centrali",
     "short": "Colline dello Sri Lanka",
     "src": "cb4a3a2b",
     "summary": "Il tè di Ceylon fu introdotto commercialmente nel 1867 da James Taylor. Lo Sri Lanka classifica per altitudine: low grown dal livello del mare a 600 m, mid grown 600-1.200 m, high grown oltre 1.200 m (Nuwara Eliya ha una media di circa 2.000 m; Dimbula supera i 1.250 m). Si coltivano sia l'assamica (la maggioranza) sia la sinensis, soprattutto tè nero ortodosso. Le stagioni di qualità seguono i due monsoni (dic.-mar. e giu.-set.). Le fonti differiscono leggermente ai confini tra le classi."
    },
    "taiwan-alishan": {
     "harvest": "Primavera (metà maggio/giugno) + inverno (fine ott.)",
     "name": "Taiwan Alishan",
     "place": "Alishan, Chiayi, Taiwan centrale",
     "short": "Taiwan Alishan",
     "src": "4f8d6a06",
     "summary": "Alishan è una zona del tè gaoshan (alta montagna, oltre 1.000 m) di Taiwan centrale, che produce oolong arrotolato a palla e leggermente ossidato (un esempio al 20%). Due raccolti: primavera e inverno (fine ottobre); il tè invernale è più delicato. Le fonti non concordano sui tempi della primavera (metà maggio o metà giugno) e sull'altitudine (1.000-1.400 m su Wikipedia; 800-1.600 m altrove; una azienda circa 1.280 m)."
    },
    "thailand-mae-salong": {
     "harvest": "Nessuna fonte trovata per la stagione del raccolto",
     "name": "Thailandia Doi Mae Salong",
     "place": "Doi Mae Salong (Santikhiri), Chiang Rai",
     "short": "Doi Mae Salong",
     "src": "41cdee63",
     "summary": "Doi Mae Salong, a Chiang Rai, fu popolata nel 1961 da circa 15.000 soldati del Kuomintang; nel 1982 il governo concesse loro la residenza e la cittadinanza thailandese. Il tè fu introdotto da Taiwan nel 1973 e l'oolong è oggi la coltura principale, con la degustazione di oolong come attività di punta. La vetta è a 1.367 m (alcune fonti dicono 1.500 m al chedi); una guida di viaggio indica circa 1.200 m per il villaggio. Non è stata trovata alcuna fonte citabile per la stagione del raccolto o la ripartizione delle varietà."
    },
    "uji": {
     "harvest": "Prima raccolta da fine aprile a fine maggio",
     "name": "Uji, Kyoto",
     "place": "Uji, sud della prefettura di Kyoto",
     "short": "Uji, Kyoto",
     "src": "ae57e099",
     "summary": "Uji è la patria dei migliori tè verdi del Giappone. Nel 1191 il monaco Eisai portò semi di tè dalla Cina e ne diede alcuni a Myoe del Kozan-ji, che li piantò a Toganoo e a Uji; Uji superò poi Toganoo. La coltivazione all'ombra (oishita) nacque nel XVI secolo e dà il tencha (polvere di matcha) e il gyokuro (ombreggiato per oltre 20 giorni). I germogli della prima raccolta si colgono a mano da fine aprile a fine maggio. I 250 m di altitudine vengono da una sola azienda (Ujitawara), non da una media regionale."
    },
    "yunnan-puerh": {
     "harvest": "Il tè primaverile (aprile) è il più pregiato",
     "name": "Yunnan (Pu-erh)",
     "place": "Monte Jingmai e Xishuangbanna, Yunnan",
     "short": "Yunnan Pu-erh",
     "src": "dd331a4b",
     "summary": "Lo Yunnan è la patria della Camellia sinensis var. assamica a foglia larga, usata per il pu-erh, un tè post-fermentato (lo sheng crudo viene pressato e invecchiato lentamente; lo shou maturo prevede una fermentazione in cumulo umido, wòduī, di circa 45-60 giorni). Le antiche foreste di tè di Jingmai si trovano a 4.000-5.000 piedi (circa 1.220-1.520 m, conversione nostra) e sono curate dai popoli Blang e Dai da oltre mille anni; l'UNESCO le ha iscritte nel 2023. Il tè primaverile è il più apprezzato."
    }
   }
  },
  "ja": {
   "edges": {
    "britain>earl-grey": {
     "how": "イギリスで作られ名付けられた",
     "src": "d6182f8c"
    },
    "britain>india": {
     "how": "船でアフリカを回りカルカッタへ、そこからアッサムへ",
     "src": "3de8fc26"
    },
    "britain>thai-tea-style": {
     "how": "影響（未確認）。実際のルートではない",
     "src": "c0241849"
    },
    "china-origin>china-tang": {
     "how": "茶の文化が中国国内でさらに発展",
     "src": "bba2dc00"
    },
    "china-tang>japan-intro": {
     "how": "寧波から船で東シナ海を渡る",
     "src": "a684b1f1"
    },
    "china-tang>persia-turkey-arab": {
     "how": "陸のシルクロード（西安 → 敦煌 → カシュガル → サマルカンド）",
     "src": "c9b52883"
    },
    "china-tang>portugal-netherlands": {
     "how": "マカオから船で喜望峰を回りヨーロッパへ",
     "src": "8a842970"
    },
    "china-tang>russia": {
     "how": "ラクダの隊商がモンゴルとシベリアを経由（キャフタ）",
     "src": "2f7ac18d"
    },
    "china-tang>tea-horse-road": {
     "how": "馬の隊商が四川の山々を越えてチベットへ",
     "src": "17027d46"
    },
    "china-tang>thailand-early": {
     "how": "ジャンク船の交易で南シナ海とタイランド湾を経由",
     "src": "c2bf4e48"
    },
    "japan-intro>japan-matcha": {
     "how": "宋式の粉茶が日本でさらに発展",
     "src": "3d3ed606"
    },
    "portugal-netherlands>britain": {
     "how": "海路で北上しロンドンへ",
     "src": "d7f9428c"
    },
    "shennong-legend>china-origin": {
     "how": "伝説であり、実際の旅ではない",
     "src": "31163612"
    },
    "thailand-early>thai-tea-style": {
     "how": "タイ国内でさらに発展",
     "src": "d51ade2f"
    }
   },
   "nodes": {
    "britain": {
     "era": "1657〜1664年以降",
     "name": "イギリス（キャサリン・オブ・ブラガンザ、アフタヌーンティー）",
     "place": "ロンドン",
     "short": "イギリス",
     "src": "efe3776a",
     "summary": "トーマス・ギャラウェイが1657年にロンドンで茶を売り、1658年には新聞に広告が載りました。1662年にチャールズ2世がポルトガル王女キャサリン・オブ・ブラガンザと結婚して宮廷に喫茶が広まり、1664年に公式の取引が始まりました。アフタヌーンティーはベッドフォード公爵夫人アンナ・ラッセルが始めたとされます（伝統的な説で、年は未確認）。英語の tea はオランダ経由で入りました。"
    },
    "china-origin": {
     "era": "紀元前2世紀（物的証拠）；紀元前59年（茶を煮る記録）",
     "name": "中国と茶の植物学的起源（漢代の証拠）",
     "place": "雲南、中国南西部",
     "short": "中国、茶のふるさと",
     "src": "00384a97",
     "summary": "茶は中国南西部・インド北東部・ミャンマー北部の境界あたりが起源です。知られている最古の物的証拠は漢の景帝の陵墓から出土した茶（2016年発見）で、紀元前2世紀には漢の皇帝が茶を飲んでいたことを示します。王褒の紀元前59年の契約書（僮約）が、茶を煮ることに触れた最古の記録です。"
    },
    "china-tang": {
     "era": "760〜762年",
     "name": "唐代：陸羽と『茶経』",
     "place": "湖州（陸羽が執筆した地）",
     "short": "唐代：陸羽の『茶経』",
     "src": "82185a26",
     "summary": "陸羽は760〜762年に『茶経』を著しました。知られている最古の茶の専門書です。原稿は失われ、現存最古の版は明代のものです。宋代の「末茶」（茶筅で点てる粉茶）が、日本が受け継いだ飲み方です。"
    },
    "earl-grey": {
     "era": "1830年代（ジャクソンズの主張）〜1880年代（確認できる広告）",
     "name": "アールグレイ（ベルガモットの紅茶）",
     "place": "ノーサンバーランド（グレイ家の地）",
     "short": "アールグレイ",
     "src": "3cb741d3",
     "summary": "名前の由来には諸説あります。第2代グレイ伯爵チャールズ・グレイにちなむ可能性が高いものの、中国の官吏が彼のために作ったという話は「作り話」とされます。ピカデリーのジャクソンズは1830年にグレイ卿からレシピを受け取ったと述べていますが、確認できる最古の「Earl Grey」の広告は1880年代のチャールトン社のものです。ベルガモットは主にイタリアのカラブリアで栽培されます。"
    },
    "india": {
     "era": "1823〜1836年以降",
     "name": "インド（アッサム、イギリスの農園、マサラチャイ）",
     "place": "アッサム",
     "short": "インド、アッサム",
     "src": "2874d995",
     "summary": "ロバート・ブルースが1823年ごろアッサムで野生の茶を見つけたとされます。イギリスは1836年にインドへ茶の文化を持ち込み、輸出用に茶を育てるヨーロッパ人にアッサムの土地を与えて産業を築きました。アッサムには野生の茶があり（地元では薬草とみなされていた）、インド国内の消費はインド茶業協会が「ティーブレイク」を広めるまで少ないままでした。マサラチャイ（紅茶・牛乳・スパイス）はその後に生まれました。"
    },
    "japan-intro": {
     "era": "805〜1191年",
     "name": "日本：茶の種と栄西",
     "place": "平戸、九州（栄西が上陸）",
     "short": "日本に茶の種が伝わる",
     "src": "6bc44153",
     "summary": "Wikipediaによると、805年に最澄、806年に空海が茶の種を日本に持ち帰りました。栄西は1191年に中国から種を持ち帰り、『喫茶養生記』を著しました。宋式の粉茶を伝えたのも栄西とされます（通説であり、確証はありません）。"
    },
    "japan-matcha": {
     "era": "14〜16世紀",
     "name": "日本：抹茶・茶の湯・千利休",
     "place": "宇治、京都",
     "short": "抹茶と茶道",
     "src": "f70c0691",
     "summary": "粉茶は明代の中国ですたれましたが、日本では続きました。14世紀には茶専用の石臼が現れ、日本の農家は覆い下栽培で碾茶を作る方法を発展させました。これが現代の抹茶のもとです。千利休（1522〜1591）は1500年代に「わび」を軸に茶の文化と茶の湯を作り変えました。"
    },
    "persia-turkey-arab": {
     "era": "879年以降のアラブの記録；トルコの茶栽培 1912〜1924年",
     "name": "ペルシア・トルコ・アラブ世界（陸路の「チャイ」）",
     "place": "ペルシア（イラン）",
     "short": "ペルシア・トルコ・アラブ",
     "src": "6f552b06",
     "summary": "あるアラブ人旅行者の記録では、879年以降、広州の主な税収は塩と茶でした。陸路で茶を得た言語は chai 型の語を使う傾向があり（WALS）、Wikipediaはこれがシルクロードで中央アジアとペルシアに伝わったとしています。トルコではオスマン帝国の解体後、コーヒーに代わるものとして茶が奨励され、1912年にリゼで試験栽培、1924年に国営の苗木場ができました。アラブ世界全体に茶が広まった年代は資料に見つかりませんでした。"
    },
    "portugal-netherlands": {
     "era": "1516年〜17世紀初め",
     "name": "ポルトガルとオランダ（ヨーロッパへの海路）",
     "place": "リスボン、ポルトガル",
     "short": "ポルトガルとオランダ",
     "src": "558007fb",
     "summary": "ポルトガル船は1516年に中国に着き、1557年にマカオに拠点を置き、広東語由来の「chá」という語を持ち帰りました。ヨーロッパへの主な輸入者だったオランダ商人は主に厦門（アモイ）で取引したため、te/thee となりました。17世紀初め、オランダ東インド会社の船が初めて緑茶をアムステルダムに運びました。"
    },
    "russia": {
     "era": "17世紀",
     "name": "ロシア",
     "place": "モスクワ",
     "short": "ロシア",
     "src": "917cd6a3",
     "summary": "最初の年代は資料によって異なります。「茶の歴史」では1618年に中国がミハイル1世に茶を贈り、ロシアの使節が断ったとされます。「ロシアの茶」では1638年にモンゴルの君主がツァーリに4プード贈ったことで茶の文化が広まったとし、1636年の可能性にも触れています。その後、隊商による供給の条約（1679年）が結ばれ、1689年には定期的な輸入が始まりました。"
    },
    "shennong-legend": {
     "era": "伝説、紀元前2737年ごろ",
     "name": "神農が茶を発見した伝説",
     "place": "中国中部（伝説・実在の場所なし）",
     "short": "神農の伝説",
     "src": "bfab1e78",
     "summary": "中国の伝説では、紀元前2737年ごろ、神農が沸かしていた湯に茶の葉が舞い込んだとされます。これは伝説であり、歴史的な証拠ではありません。後の日本の伝説では、茶の木は達磨のまぶたから生えたとされます。"
    },
    "tea-horse-road": {
     "era": "唐・宋代以降",
     "name": "チベットと茶馬古道",
     "place": "ラサ、チベット",
     "short": "チベット、茶馬古道",
     "src": "42c2f723",
     "summary": "四川・雲南・チベットを通る隊商路の網で、唐・宋代以降、茶と馬が交換されました。一部の茶はインドやネパールへ再輸出されました。確認した資料には、交易の正確な始まりや最盛期は書かれていません。"
    },
    "thai-tea-style": {
     "era": "不明；ブランド ChaTraMue は1945年としている",
     "name": "タイティー（チャーイェン）",
     "place": "バンコク",
     "short": "タイのアイスミルクティー",
     "src": "ea62b4ac",
     "summary": "ミルク入りのアイスタイティーの起源ははっきりした記録がありません。Wikipediaが引用する学術研究は、タイでの烏龍茶の飲用とは関係がないとし、今もビルマで飲まれる茶と比べて、牛乳はピブーンソンクラーム元帥の時代の西洋の影響かもしれないと推測しています。食の書き手は1800年代初めのイギリスの喫茶習慣の影響という説に触れていますが、記録はほとんどありません。オレンジ色は食用色素によるもので、いつ、なぜ加えられたかは不明です。ChaTraMue は1945年に現在の名前にしたとしています。"
    },
    "thailand-early": {
     "era": "1685〜1687年",
     "name": "タイ：アユタヤ時代の茶（中国式の熱いお茶）",
     "place": "アユタヤ",
     "short": "アユタヤのシャム",
     "src": "6e34af89",
     "summary": "Wikipediaによると、茶は長年の交易を通じて中国からタイに伝わりました。ヨーロッパ人の記録によれば、アユタヤでは茶が飲まれていました。1685年にド・ショワジーが市場で良い茶を買ったと書き、1687年にはド・ラ・ルベールが、タイの人々が中国式に砂糖なしの熱い茶を飲むと記録しています。茶葉は食べられてもいました（ミエン）。これはアイスティーより古い習慣です。華人移民の役割についての資料は見つからなかったため、それには触れていません。"
    }
   },
   "regions": {
    "china": {
     "cont": "アジア",
     "name": "中国",
     "src": "1809f376"
    },
    "europe": {
     "cont": "ヨーロッパ",
     "name": "西ヨーロッパ",
     "src": "b7ec83af"
    },
    "india": {
     "cont": "アジア",
     "name": "インド",
     "src": "dda65c76"
    },
    "japan": {
     "cont": "アジア",
     "name": "日本",
     "src": "32193bd5"
    },
    "russia": {
     "cont": "ヨーロッパ・アジア",
     "name": "ロシア",
     "src": "81e80aa2"
    },
    "thailand": {
     "cont": "アジア",
     "name": "タイ",
     "src": "d815bfca"
    },
    "tibet": {
     "cont": "アジア",
     "name": "チベット",
     "src": "07f16371"
    },
    "west-asia": {
     "cont": "西アジア",
     "name": "ペルシア・アラブ",
     "src": "4c33d033"
    }
   },
   "site_regions": {
    "africa": {
     "cont": "アフリカ",
     "name": "東アフリカ",
     "src": "a2bd9aca"
    },
    "east-asia": {
     "cont": "アジア",
     "name": "東アジア",
     "src": "84e02605"
    },
    "south-asia": {
     "cont": "アジア",
     "name": "南アジア",
     "src": "e7653c89"
    },
    "southeast-asia": {
     "cont": "アジア",
     "name": "東南アジア",
     "src": "526b9b3a"
    }
   },
   "sites": {
    "assam": {
     "harvest": "一番摘みは3月下旬、二番摘みはその後",
     "name": "アッサム",
     "place": "アッサム州のブラマプトラ渓谷",
     "short": "アッサム",
     "src": "fccf8963",
     "summary": "アッサムは生産量で世界最大の茶産地(年間約6億8,000万kg)で、高地のダージリンやニルギリと違い、ブラマプトラ川の低地にあります。var. assamica を使い、コクのあるモルティーな紅茶を作り、ブレックファストティーとして売られることが多いです。1823年にロバート・ブルースが、シンポー族がこの植物を煎じているのを目にしました。標高は「海抜ゼロまたはその付近」で、225mという数字は観光ページにある一つの茶園のもので未確認のため、0〜225mは概算です。"
    },
    "darjeeling": {
     "harvest": "年4回の摘採、3〜11月(一番摘みは3〜5月)",
     "name": "ダージリン",
     "place": "東ヒマラヤの丘陵、西ベンガル州",
     "short": "ダージリン",
     "src": "8a51e4c3",
     "summary": "ダージリンは東ヒマラヤの斜面、標高600〜2,000mで栽培され、主にイギリス人が持ち込んだ var. sinensis(1841年に植栽、1856年に最初の商業茶園)で、のちに assamica が加わりました。大半は紅茶で、緑茶、白茶、烏龍茶も少量あります。ファーストフラッシュ(3〜5月)は軽やかで、セカンドフラッシュ(5〜6月)はマスカテルの香りがします。2004年にインド初のGI保護産品となり、2011年にEUのPGIも取得しました。"
    },
    "fujian-wuyi": {
     "harvest": "春が最良(資料によっては5月)",
     "name": "福建武夷(岩茶)",
     "place": "福建省の武夷山",
     "short": "武夷岩茶",
     "src": "3baf19a4",
     "summary": "福建省の武夷山(1999年からUNESCO世界遺産)では、大紅袍や正山小種(おそらく最初の紅茶)といった烏龍茶と紅茶が作られます。岩茶は強く焙煎し、数年にわたって再焙煎されることも多いお茶です。標高については資料により食い違いがあり、ある資料はピーク600〜700m、別の資料は平均650mとし、読者コメントでは400m未満とされています。大紅袍の原木(母樹)は6本しか残っていません。"
    },
    "hangzhou-longjing": {
     "harvest": "明前(4月上旬)が最良",
     "name": "杭州龍井",
     "place": "浙江省杭州の西湖・龍井村",
     "short": "杭州龍井",
     "src": "aba3a62d",
     "summary": "龍井(ドラゴンウェル)は杭州の西湖周辺で作られる釜炒り緑茶です。最良の明前茶は約4月5日より前に摘まれた芽です。釜炒りは80〜100℃で始まり12〜15分続き、平らな葉に仕上がります。清朝に皇帝への献上茶となりました(どの皇帝かは伝説により異なります)。「西湖龍井」の名を使えるのは168km²の地域だけです。200〜500mという数字は、出典のない記事の中の梅家塢周辺の山の高さなので、標高は不確かです。"
    },
    "kenya-kericho": {
     "harvest": "一年中摘採(赤道に近いため)",
     "name": "ケニア・ケリチョ",
     "place": "大地溝帯の西、ケリチョ高地",
     "short": "ケニア・ケリチョ",
     "src": "741dfe09",
     "summary": "茶は1903年にケニアに伝わり(G.W.L.ケイン、リムル)、商業生産は1924年に始まりました。ケリチョ高原は標高2,500mから約1,800mへ傾斜し、茶栽培地帯の年間降水量は約2,125mmです。赤道に近いため摘採は一年中行われます。大半はブレンド向けのCTC紅茶で、緑茶、白茶、黄茶、紫茶も少量あります。49を超えるクローンが公開されています。調べた資料では sinensis と assamica を区別していないため、両方を記載しています。"
    },
    "nilgiri": {
     "harvest": "ほぼ一年中、12〜1月は休眠",
     "name": "ニルギリ",
     "place": "タミル・ナードゥ州の西ガーツ山脈",
     "short": "ニルギリ",
     "src": "98fa7a24",
     "summary": "ニルギリ茶は西ガーツ山脈の標高約1,000〜2,500mで育ちます。イギリス人が1835年に中国の種を植え、商業生産は1862年に始まりました。var. sinensis で、約10日ごとに摘まれ(年に約32回)、寒い12〜1月は休眠します。休眠明け最初の「フロストティー」(1〜3月)は珍重されます。大半はブレンドやティーバッグ向けのCTC紅茶で、2000年代からオーソドックス製法のお茶もあります。2008年にGI認定を受けました。"
    },
    "shizuoka": {
     "harvest": "一番茶は晩春、5月上旬ごろ",
     "name": "静岡",
     "place": "静岡県の川根・牧之原地域",
     "short": "静岡",
     "src": "99192d04",
     "summary": "静岡は富士山と太平洋の間に位置し、長らく日本最大の茶産地です。県によると2023年の荒茶の約36%(伊藤園は約40%)ですが、鹿児島が迫っており、2019年には金額で静岡を上回ったため、静岡は抹茶向けの碾茶へ移りつつあります。川根の茶園は、ある農園では標高600m、別の農園では300mとされているため、300〜600mは概算です。高所の茶園の一番茶は5月上旬ごろです。"
    },
    "sri-lanka-hill-country": {
     "harvest": "品質の良い季節はモンスーンに左右される",
     "name": "スリランカ高地",
     "place": "ヌワラエリヤと中央高地",
     "short": "スリランカの高地",
     "src": "cb4a3a2b",
     "summary": "セイロン茶は1867年にジェームス・テイラーによって商業的に導入されました。スリランカは標高で等級を分けます。ローグロウンは海抜〜600m、ミッドグロウンは600〜1,200m、ハイグロウンは1,200m超です(ヌワラエリヤは平均約2,000m、ディンブラは1,250m超)。assamica(多数派)と sinensis の両方が栽培され、主にオーソドックス製法の紅茶です。品質の良い季節は二つのモンスーン(12〜3月と6〜9月)に従います。等級の境界は資料によって少し異なります。"
    },
    "taiwan-alishan": {
     "harvest": "春(5月中旬/6月)と冬(10月下旬)",
     "name": "台湾・阿里山",
     "place": "台湾中部、嘉義の阿里山",
     "short": "台湾・阿里山",
     "src": "4f8d6a06",
     "summary": "阿里山は台湾中部の高山茶(標高1,000m超)の産地で、球状に丸めた軽発酵の烏龍茶を作ります(一例では酸化度20%)。収穫は春と冬(10月下旬)の2回で、冬茶はよりまろやかです。春の時期(5月中旬か6月中旬か)と標高(Wikipediaでは1,000〜1,400m、他では800〜1,600m、ある農園では約1,280m)について、資料の間で食い違いがあります。"
    },
    "thailand-mae-salong": {
     "harvest": "収穫時期の資料は見つからず",
     "name": "タイ・ドイメーサロン",
     "place": "チェンライのドイメーサロン(サンティキリ)",
     "short": "ドイメーサロン",
     "src": "41cdee63",
     "summary": "チェンライのドイメーサロンには1961年に約15,000人の国民党兵が定住し、1982年に政府が彼らに居住権とタイ国籍を与えました。茶は1973年に台湾から導入され、現在は烏龍茶が主作物で、烏龍茶のテイスティングが目玉の体験です。山頂は1,367m(チェディで1,500mとする資料もあります)、旅行ガイドでは村は約1,200mとされています。収穫時期や品種の内訳について、引用できる資料は見つかりませんでした。"
    },
    "uji": {
     "harvest": "一番茶は4月下旬〜5月下旬",
     "name": "京都・宇治",
     "place": "京都府南部の宇治",
     "short": "京都・宇治",
     "src": "ae57e099",
     "summary": "宇治は日本で最上級の緑茶の産地です。1191年に栄西が中国から茶の種を持ち帰り、その一部を高山寺の明恵に与え、明恵が栂尾と宇治に植えました。のちに宇治が栂尾を追い抜きました。被覆栽培(覆下)は16世紀に生まれ、碾茶(抹茶の粉)と玉露(20日以上遮光)が作られます。一番茶の芽は4月下旬〜5月下旬に手摘みされます。標高250mという数字は一つの農園(宇治田原)のもので、地域の平均ではありません。"
    },
    "yunnan-puerh": {
     "harvest": "春(4月)のお茶が最も珍重される",
     "name": "雲南(プーアル)",
     "place": "雲南省の景邁山とシーサンパンナ",
     "short": "雲南プーアル",
     "src": "dd331a4b",
     "summary": "雲南は大葉種の Camellia sinensis var. assamica の本場で、後発酵茶であるプーアル茶に使われます(生茶=生(シェン)は圧縮してゆっくり熟成させ、熟茶=熟(ショウ)は渥堆(wòduī)という堆積発酵を約45〜60日行います)。景邁の古茶林は標高4,000〜5,000フィート(約1,220〜1,520m、当方による換算)にあり、プーラン族とタイ族が千年以上にわたって管理してきました。2023年にUNESCOに登録されています。春茶が最も尊ばれます。"
    }
   }
  },
  "zh": {
   "edges": {
    "britain>earl-grey": {
     "how": "在英国调制并命名",
     "src": "d6182f8c"
    },
    "britain>india": {
     "how": "船绕过非洲到加尔各答，再北上阿萨姆",
     "src": "3de8fc26"
    },
    "britain>thai-tea-style": {
     "how": "影响（未经证实），并非真实路线",
     "src": "c0241849"
    },
    "china-origin>china-tang": {
     "how": "茶文化在中国境内继续发展",
     "src": "bba2dc00"
    },
    "china-tang>japan-intro": {
     "how": "从宁波乘船横渡东海",
     "src": "a684b1f1"
    },
    "china-tang>persia-turkey-arab": {
     "how": "陆上丝绸之路（西安 → 敦煌 → 喀什 → 撒马尔罕）",
     "src": "c9b52883"
    },
    "china-tang>portugal-netherlands": {
     "how": "船从澳门出发，绕过好望角到欧洲",
     "src": "8a842970"
    },
    "china-tang>russia": {
     "how": "骆驼商队经蒙古和西伯利亚（恰克图）",
     "src": "2f7ac18d"
    },
    "china-tang>tea-horse-road": {
     "how": "马帮翻越四川群山前往西藏",
     "src": "17027d46"
    },
    "china-tang>thailand-early": {
     "how": "帆船贸易经南海和泰国湾",
     "src": "c2bf4e48"
    },
    "japan-intro>japan-matcha": {
     "how": "宋式茶粉在日本进一步发展",
     "src": "3d3ed606"
    },
    "portugal-netherlands>britain": {
     "how": "沿海路北上到伦敦",
     "src": "d7f9428c"
    },
    "shennong-legend>china-origin": {
     "how": "传说，并非真实的旅程",
     "src": "31163612"
    },
    "thailand-early>thai-tea-style": {
     "how": "在泰国境内继续发展",
     "src": "d51ade2f"
    }
   },
   "nodes": {
    "britain": {
     "era": "1657–1664年以来",
     "name": "英国（布拉干萨的凯瑟琳、下午茶）",
     "place": "伦敦",
     "short": "英国",
     "src": "efe3776a",
     "summary": "托马斯·加威于1657年在伦敦售茶，1658年报纸刊登了茶的广告。1662年查理二世迎娶葡萄牙公主布拉干萨的凯瑟琳，把饮茶带入宫廷；1664年开始正式贸易。下午茶一般归功于贝德福德公爵夫人安娜·罗素（传统说法，确切年份未经核实）。英语的 tea 一词经荷兰传入。"
    },
    "china-origin": {
     "era": "公元前2世纪（实物证据）；公元前59年（煮茶记载）",
     "name": "中国与茶的植物起源（汉代证据）",
     "place": "云南，中国西南",
     "short": "中国，茶的故乡",
     "src": "00384a97",
     "summary": "茶起源于中国西南、印度东北和缅甸北部交界一带。已知最早的实物证据是汉景帝陵出土的茶叶（2016年发现），表明汉代皇帝在公元前2世纪已饮茶；王褒公元前59年的《僮约》是已知最早提到煮茶的文字。"
    },
    "china-tang": {
     "era": "公元760–762年",
     "name": "唐代：陆羽与《茶经》",
     "place": "湖州，陆羽著书之地",
     "short": "唐代：陆羽《茶经》",
     "src": "82185a26",
     "summary": "陆羽于公元760至762年间写成《茶经》，是已知最早的茶学专著。原稿已失传，现存最早的版本为明代刻本。宋代的“抹茶”（用竹筅击拂的茶粉）正是日本后来继承的饮法。"
    },
    "earl-grey": {
     "era": "1830年代（Jacksons 的说法）至1880年代（可查证的广告）",
     "name": "伯爵茶（佛手柑红茶）",
     "place": "诺森伯兰，格雷家族故居",
     "short": "伯爵茶",
     "src": "3cb741d3",
     "summary": "名称来源存在争议。可能是为纪念第二代格雷伯爵查尔斯·格雷，但“中国官员为他调制”的故事被认为是杜撰的。伦敦皮卡迪利的 Jacksons 称格雷勋爵于1830年把配方交给他们；可查证的最早“Earl Grey”广告来自1880年代的 Charlton & Co.。佛手柑主要产于意大利卡拉布里亚。"
    },
    "india": {
     "era": "1823–1836年以来",
     "name": "印度（阿萨姆、英国种植园与马萨拉茶）",
     "place": "阿萨姆",
     "short": "印度，阿萨姆",
     "src": "2874d995",
     "summary": "据称罗伯特·布鲁斯约于1823年在阿萨姆发现野生茶树；英国于1836年把茶文化引入印度，并把阿萨姆的土地提供给愿意种茶出口的欧洲人，由此建立茶产业。阿萨姆原本就有野生茶（当地视为草药）；印度国内饮茶量一直很低，直到印度茶叶协会推广“茶歇”。马萨拉茶（红茶、牛奶、香料）是后来才出现的。"
    },
    "japan-intro": {
     "era": "公元805–1191年",
     "name": "日本：茶种与荣西",
     "place": "平户，九州（荣西登岸处）",
     "short": "日本得到茶种",
     "src": "6bc44153",
     "summary": "据维基百科，最澄于805年、空海于806年将茶种带到日本；荣西于1191年从中国带回茶种，并著《吃茶养生记》。一般认为是荣西带回了宋代的茶粉饮法（此说流传较广，但未经确证）。"
    },
    "japan-matcha": {
     "era": "14–16世纪",
     "name": "日本：抹茶、茶道与千利休",
     "place": "宇治，京都",
     "short": "抹茶与茶道",
     "src": "f70c0691",
     "summary": "茶粉在明代中国逐渐失传，却在日本延续下来。14世纪出现了专门磨茶的石磨，日本茶农发展出遮光栽培法制作碾茶，这就是现代抹茶的前身。千利休（1522–1591）在16世纪以“侘”的精神重塑了茶文化与茶道。"
    },
    "persia-turkey-arab": {
     "era": "879年后的阿拉伯记载；土耳其1912–1924年开始种茶",
     "name": "波斯、土耳其与阿拉伯世界（陆路的“chai”）",
     "place": "波斯（伊朗）",
     "short": "波斯、土耳其、阿拉伯",
     "src": "6f552b06",
     "summary": "一位阿拉伯旅行者记载，879年后广州的主要税收来自盐和茶。经陆路得到茶的语言多用 chai 类词语（WALS），维基百科称这些词沿丝绸之路传到中亚和波斯。奥斯曼帝国解体后，土耳其鼓励以茶代替咖啡；1912年在里泽开始试种，1924年建立国营苗圃。所查来源中未找到茶传遍整个阿拉伯世界的年代。"
    },
    "portugal-netherlands": {
     "era": "1516年至17世纪初",
     "name": "葡萄牙与荷兰（海路到欧洲）",
     "place": "里斯本，葡萄牙",
     "short": "葡萄牙与荷兰",
     "src": "558007fb",
     "summary": "葡萄牙船只于1516年抵达中国，1557年在澳门立足，带走了源自粤语的“chá”一词。荷兰商人是向欧洲输入茶叶的主力，主要经厦门交易，因此用 te/thee。17世纪初，一艘荷兰东印度公司的船把第一批绿茶运到阿姆斯特丹。"
    },
    "russia": {
     "era": "17世纪",
     "name": "俄罗斯",
     "place": "莫斯科",
     "short": "俄罗斯",
     "src": "917cd6a3",
     "summary": "各来源对最早年份说法不一。《茶的历史》称1618年中国向沙皇米哈伊尔一世赠茶，俄国使节婉拒；《俄罗斯的茶》称1638年一位蒙古统治者赠给沙皇4普特茶后，饮茶文化迅速发展（也提到1636年的可能）。随后签订了商队供茶的条约（1679年），到1689年已有定期进口。"
    },
    "shennong-legend": {
     "era": "传说，约公元前2737年",
     "name": "神农发现茶的传说",
     "place": "中国中部（传说，无确切地点）",
     "short": "神农传说",
     "src": "bfab1e78",
     "summary": "中国传说称，约公元前2737年，茶叶被风吹进神农氏煮沸的水中。这只是传说，并非史实证据。日本后来的传说则称茶树由达摩的眼皮长成。"
    },
    "tea-horse-road": {
     "era": "唐宋以来",
     "name": "西藏与茶马古道",
     "place": "拉萨，西藏",
     "short": "西藏，茶马古道",
     "src": "42c2f723",
     "summary": "茶马古道是穿越四川、云南和西藏的商队路线网络，自唐宋起在此以茶换马；部分茶叶再转销印度和尼泊尔。所查来源未说明这一贸易的确切起点和鼎盛时期。"
    },
    "thai-tea-style": {
     "era": "不详；ChaTraMue 品牌称始于1945年",
     "name": "泰式奶茶（cha yen）",
     "place": "曼谷",
     "short": "泰式冰奶茶",
     "src": "ea62b4ac",
     "summary": "泰式冰奶茶的起源缺乏可靠记载。维基百科引用的一项学术研究认为它与泰国的乌龙茶饮用无关，并与缅甸至今仍喝的茶作比较，推测加奶可能反映了銮披汶·颂堪元帅时期的西方影响。美食作家提到它可能源于19世纪初英国饮茶习俗的猜测，但几乎没有文献佐证。橙色来自食用色素，何时及为何添加尚不清楚。ChaTraMue 称其于1945年开始使用现名。"
    },
    "thailand-early": {
     "era": "公元1685–1687年",
     "name": "泰国：大城时期的茶（中式热茶）",
     "place": "大城",
     "short": "大城王朝的暹罗",
     "src": "6e34af89",
     "summary": "维基百科称茶是通过长期贸易从中国传入泰国的。欧洲人的记录显示大城已有饮茶习惯：1685年德·舒瓦西写到在市场上买到好茶，1687年德·拉卢贝尔记载泰国人按中国方式喝不加糖的热茶。茶叶也被拿来吃（miang），早于冰茶出现。未找到关于华人移民作用的来源，因此不作此说。"
    }
   },
   "regions": {
    "china": {
     "cont": "亚洲",
     "name": "中国",
     "src": "1809f376"
    },
    "europe": {
     "cont": "欧洲",
     "name": "西欧",
     "src": "b7ec83af"
    },
    "india": {
     "cont": "亚洲",
     "name": "印度",
     "src": "dda65c76"
    },
    "japan": {
     "cont": "亚洲",
     "name": "日本",
     "src": "32193bd5"
    },
    "russia": {
     "cont": "欧亚",
     "name": "俄罗斯",
     "src": "81e80aa2"
    },
    "thailand": {
     "cont": "亚洲",
     "name": "泰国",
     "src": "d815bfca"
    },
    "tibet": {
     "cont": "亚洲",
     "name": "西藏",
     "src": "07f16371"
    },
    "west-asia": {
     "cont": "西亚",
     "name": "波斯与阿拉伯",
     "src": "4c33d033"
    }
   },
   "site_regions": {
    "africa": {
     "cont": "非洲",
     "name": "东非",
     "src": "a2bd9aca"
    },
    "east-asia": {
     "cont": "亚洲",
     "name": "东亚",
     "src": "84e02605"
    },
    "south-asia": {
     "cont": "亚洲",
     "name": "南亚",
     "src": "e7653c89"
    },
    "southeast-asia": {
     "cont": "亚洲",
     "name": "东南亚",
     "src": "526b9b3a"
    }
   },
   "sites": {
    "assam": {
     "harvest": "头茬3月下旬;二茬稍晚",
     "name": "阿萨姆",
     "place": "阿萨姆邦布拉马普特拉河谷",
     "short": "阿萨姆",
     "src": "fccf8963",
     "summary": "阿萨姆是世界上产量最大的产茶区(年产约6.8亿公斤),位于布拉马普特拉河低地,不同于高地的大吉岭和尼尔吉里。它使用 var. assamica 制作浓郁、带麦芽香的红茶,常作为早餐茶出售。1823年罗伯特·布鲁斯看到辛福人在煮这种植物。海拔为“海平面或接近海平面”;225米是旅游网页上某个茶园的数字,未经证实,所以0-225米只是大致范围。"
    },
    "darjeeling": {
     "harvest": "一年4茬,3-11月(头茬3-5月)",
     "name": "大吉岭",
     "place": "东喜马拉雅山区,西孟加拉邦",
     "short": "大吉岭",
     "src": "8a51e4c3",
     "summary": "大吉岭种植于东喜马拉雅山坡,海拔600-2,000米,主要是英国人引入的 var. sinensis(1841年种植,1856年出现首批商业茶园),后来又加入了 assamica。以红茶为主,也有少量绿茶、白茶和乌龙茶。头茬(3-5月)清淡;二茬(5-6月)带麝香葡萄味。2004年它成为印度首个获得地理标志(GI)保护的产品,2011年获得欧盟 PGI 地位。"
    },
    "fujian-wuyi": {
     "harvest": "春季最佳(部分资料称5月)",
     "name": "福建武夷(岩茶)",
     "place": "福建武夷山",
     "short": "武夷岩茶",
     "src": "3baf19a4",
     "summary": "福建武夷山(1999年起为联合国教科文组织世界遗产)出产乌龙茶和红茶,如大红袍和正山小种(可能是最早的红茶)。岩茶重火焙制,常在数年间反复复焙。关于海拔,资料说法不一:一说峰值600-700米,另一说平均650米,而读者评论称低于400米。大红袍原始母树仅剩6株。"
    },
    "hangzhou-longjing": {
     "harvest": "明前茶(4月上旬)最佳",
     "name": "杭州龙井",
     "place": "浙江杭州西湖龙井村",
     "short": "杭州龙井",
     "src": "aba3a62d",
     "summary": "龙井(龙泉井)是产于杭州西湖周边的炒青绿茶。最好的明前茶在约4月5日之前采摘。炒制起始温度为80-100摄氏度,持续12-15分钟,使茶叶扁平。清代成为贡茶(传说对是哪位皇帝说法不一)。只有168平方公里的区域可以使用“西湖龙井”这一名称。200-500米是一篇未注明出处的文章中梅家坞周边山峰的高度,因此海拔并不确定。"
    },
    "kenya-kericho": {
     "harvest": "全年采摘(靠近赤道)",
     "name": "肯尼亚凯里乔",
     "place": "东非大裂谷以西的凯里乔高地",
     "short": "肯尼亚凯里乔",
     "src": "741dfe09",
     "summary": "茶叶于1903年传入肯尼亚(G.W.L. 凯恩,林穆鲁);1924年开始商业生产。凯里乔高原从2,500米下降到约1,800米,茶区年降雨量约2,125毫米。靠近赤道,全年都可采摘。主要是用于拼配的CTC红茶,另有少量绿茶、白茶、黄茶和紫茶。已发布超过49个无性系;我们找到的资料没有区分 sinensis/assamica,所以两者都列出。"
    },
    "nilgiri": {
     "harvest": "几乎全年采摘;12-1月休眠",
     "name": "尼尔吉里",
     "place": "泰米尔纳德邦西高止山脉",
     "short": "尼尔吉里",
     "src": "98fa7a24",
     "summary": "尼尔吉里茶生长在西高止山脉,海拔约1,000-2,500米。英国人于1835年种下中国茶籽;1862年开始商业生产。品种为 var. sinensis,约每10天采摘一次(每年约32次),寒冷的12-1月休眠;休眠后的第一批“霜茶”(1-3月)备受珍视。主要是用于拼配和袋泡茶的CTC红茶,自2000年代起也有传统工艺(orthodox)茶。2008年获得GI地位。"
    },
    "shizuoka": {
     "harvest": "头茬在晚春,约5月上旬",
     "name": "静冈",
     "place": "静冈县川根/牧之原地区",
     "short": "静冈",
     "src": "99192d04",
     "summary": "静冈位于富士山与太平洋之间,长期以来是日本最大的茶产区:据静冈县称约占2023年荒茶的36%(伊藤园称约40%),但鹿儿岛已非常接近,并于2019年在产值上超过静冈,因此静冈正转向为抹茶生产碾茶。川根茶园的海拔,一家农场称600米,另一家称300米,所以300-600米只是大致范围。高海拔茶园的头茬约在5月上旬。"
    },
    "sri-lanka-hill-country": {
     "harvest": "优质茶季随季风而定",
     "name": "斯里兰卡高地",
     "place": "努沃勒埃利亚及中部高地",
     "short": "斯里兰卡高地",
     "src": "cb4a3a2b",
     "summary": "锡兰茶于1867年由詹姆斯·泰勒开始商业引入。斯里兰卡按海拔分级:低地茶为海平面至600米,中地茶600-1,200米,高地茶1,200米以上(努沃勒埃利亚平均约2,000米;汀普拉超过1,250米)。assamica(占多数)和 sinensis 两种都有种植,主要是传统工艺红茶。优质茶季随两个季风而定(12-3月和6-9月)。各资料在分级界限上略有出入。"
    },
    "taiwan-alishan": {
     "harvest": "春季(5月中旬/6月)+冬季(10月下旬)",
     "name": "台湾阿里山",
     "place": "台湾中部嘉义阿里山",
     "short": "台湾阿里山",
     "src": "4f8d6a06",
     "summary": "阿里山是台湾中部的高山(海拔1,000米以上)茶区,生产球形卷曲、轻发酵的乌龙茶(一例为20%)。有两个采收期:春季和冬季(10月下旬);冬茶更柔和。资料在春茶时间(5月中旬还是6月中旬)和海拔上说法不一(维基百科为1,000-1,400米;其他处为800-1,600米;一家农场约1,280米)。"
    },
    "thailand-mae-salong": {
     "harvest": "未找到采收季节的资料",
     "name": "泰国美斯乐山",
     "place": "清莱府美斯乐山(Santikhiri)",
     "short": "美斯乐山",
     "src": "41cdee63",
     "summary": "清莱府的美斯乐山于1961年由约15,000名国民党士兵定居;1982年政府授予他们居留权和泰国国籍。茶叶于1973年从台湾引入,乌龙茶现为主要作物,品尝乌龙茶是主打活动。山顶海拔1,367米(有资料称佛塔处为1,500米);一份旅游指南给出村庄约1,200米。未找到关于采收季节或品种比例的可引用资料。"
    },
    "uji": {
     "harvest": "头茬四月下旬至五月下旬",
     "name": "京都宇治",
     "place": "京都府南部宇治",
     "short": "京都宇治",
     "src": "ae57e099",
     "summary": "宇治是日本最优质绿茶的故乡。1191年,荣西禅师从中国带回茶籽,并分了一些给高山寺的明惠,明惠将其种在栂尾和宇治;宇治后来超过了栂尾。遮阴栽培(覆下)出现于16世纪,可制成碾茶(抹茶粉)和玉露(遮阴20天以上)。头茬嫩芽于4月下旬至5月下旬手工采摘。250米的海拔来自一家农场(宇治田原),并非地区平均值。"
    },
    "yunnan-puerh": {
     "harvest": "春茶(4月)最珍贵",
     "name": "云南(普洱)",
     "place": "云南景迈山与西双版纳",
     "short": "云南普洱",
     "src": "dd331a4b",
     "summary": "云南是大叶种茶树 Camellia sinensis var. assamica 的故乡,用来制作普洱茶,一种后发酵茶(生茶经压制后缓慢陈化;熟茶采用渥堆发酵,约45-60天)。景迈古茶林海拔约4,000-5,000英尺(约1,220-1,520米,为我们自行换算),由布朗族和傣族照料了一千多年,2023年被联合国教科文组织列入世界遗产。春茶最受重视。"
    }
   }
  }
 },
 "words": [
  {
   "form": "cha",
   "languages": [
    "Mandarin",
    "Cantonese",
    "Portuguese",
    "Thai (per Wikipedia: borrowed from Mandarin chá)"
   ],
   "route_en": "Via Macau (Cantonese) or Mandarin-like chá; the Portuguese were first European importers in the 16th century. English first took 'cha' in the 1590s via Portuguese traders.",
   "route_th": "ชาไปทางทะเลผ่านมาเก๊า (สำเนียงกวางตุ้ง) หรือรูปคล้ายแมนดารินจากจีน ใช้ cha/chá",
   "sources": [
    "https://wals.info/chapter/138",
    "https://en.wikipedia.org/wiki/Tea",
    "https://en.wikipedia.org/wiki/Thai_tea"
   ]
  },
  {
   "form": "te",
   "languages": [
    "Dutch",
    "English",
    "Malay/Indonesian",
    "Javanese",
    "Min Nan Chinese"
   ],
   "route_en": "Dutch traders dealt mainly through Amoy (Fujian) and adopted the Min Nan form te (thee), which spread across Europe and the Dutch colonies; English 'tea' arrived in the 17th century.",
   "route_th": "ดัตช์มีคู่ค้าหลักที่เซี่ยเหมิน (Amoy, ฮกเกี้ยน) จึงรับรูป te จากมินใต้ แล้วเผยแพร่ทั่วยุโรปและอาณานิคม; อังกฤษรับ tea ศตวรรษที่ 17",
   "sources": [
    "https://wals.info/chapter/138",
    "https://en.wikipedia.org/wiki/Tea"
   ]
  },
  {
   "form": "chai",
   "languages": [
    "Persian",
    "Central Asian languages (general, per Wikipedia)",
    "Turkish çay (our inference: overland cha-type, not stated by WALS)"
   ],
   "route_en": "A northern Chinese form of cha travelled the overland Silk Road to Central Asia and Persia, taking a Persian ending; WALS says languages that got tea overland rather than from the Dutch tend to use chai-type forms.",
   "route_th": "รูปเสียงจีนเหนือ cha เดินทางทางบกตามเส้นทางสายไหมเข้าเอเชียกลางและเปอร์เซีย ได้ท้ายคำแบบเปอร์เซีย WALS ว่าภาษาที่ได้ชาทางบกโดยไม่ผ่านดัตช์มักใช้รูป chai",
   "sources": [
    "https://wals.info/chapter/138",
    "https://en.wikipedia.org/wiki/Tea"
   ]
  }
 ]
};
