// สร้างอัตโนมัติจาก make_barista_data.py (data/coffee_history.json + coffee_sites.json + coffee_history_tr.json) — ห้ามแก้ด้วยมือ
window.COFFEE_DATA = {
 "_note": "Spread of coffee as a graph. confidence: documented = supported by a source we fetched; traditional = legend/tradition; disputed = sources disagree or the story is partly legend. Main sources: Wikipedia History of coffee and country pages. Via points of sea/land edges are approximate illustrations, not evidence of exact routes.",
 "belt": {
  "north": 25,
  "source": "https://www.ncausa.org/about-coffee/coffee-around-the-world",
  "south": 30
 },
 "edges": [
  {
   "confidence": "traditional",
   "en": "Coffee crosses the Red Sea to Yemen (traditional)",
   "era": "ก่อนศตวรรษที่ 15 ไม่ทราบปีแน่ชัด",
   "era_en": "Before the 15th century, date unknown",
   "from": "ethiopia-kaldi",
   "how_en": "No document gives the route or exact year. The sources we read only say the earliest credible evidence of drinking is in Yemen in the mid-15th century.",
   "how_th": "ไม่พบเอกสารที่ระบุเส้นทางและปีแน่ชัด แหล่งที่เปิดอ่านบอกเพียงว่าหลักฐานดื่มกาแฟที่น่าเชื่อถือเก่าสุดอยู่ในเยเมนกลางศตวรรษที่ 15",
   "mode": "sea",
   "th": "กาแฟข้ามทะเลแดงสู่เยเมน (ตามประเพณี)",
   "to": "yemen-mocha",
   "via": [
    [
     14.2,
     41.6
    ]
   ]
  },
  {
   "confidence": "documented",
   "en": "Coffee spreads from Yemen to Egypt",
   "era": "ต้นศตวรรษที่ 16",
   "era_en": "Early 16th century",
   "from": "yemen-mocha",
   "how_en": "Pilgrims to Mecca spread coffee, and in the early 1500s it reached Mamluk Egypt. The blue line along the Red Sea is an approximate route, not evidence of a specific ship.",
   "how_th": "กาแฟแพร่ผ่านผู้แสวงบุญสู่มักกะฮ์ แล้วไปยังอียิปต์สมัยมัมลุกต้นศตวรรษที่ 16 เส้นสีฟ้าตามทะเลแดงเป็นเส้นทางโดยประมาณ ไม่ใช่หลักฐานของเรือลำใดลำหนึ่ง",
   "mode": "sea",
   "th": "กาแฟแพร่จากเยเมนสู่อียิปต์",
   "to": "cairo-mamluk",
   "via": [
    [
     16.0,
     41.2
    ],
    [
     20.0,
     38.4
    ],
    [
     24.0,
     36.0
    ],
    [
     27.0,
     34.6
    ]
   ]
  },
  {
   "confidence": "documented",
   "en": "Coffee reaches Istanbul via Syrian merchants",
   "era": "ปี 1554",
   "era_en": "1554",
   "from": "cairo-mamluk",
   "how_en": "Merchants from Aleppo and Damascus opened Istanbul's first coffeehouse in 1554. The via points are the merchants' home cities, not a confirmed travel route.",
   "how_th": "พ่อค้าจากอเลปโปและดามัสกัสเปิดร้านกาแฟแห่งแรกในอิสตันบูลปี 1554 จุดผ่านบนเส้นเป็นเมืองต้นทางของพ่อค้า ไม่ใช่เส้นทางเดินทางที่ยืนยัน",
   "mode": "land",
   "th": "กาแฟสู่อิสตันบูลผ่านพ่อค้าซีเรีย",
   "to": "istanbul-1554",
   "via": [
    [
     33.5,
     36.3
    ],
    [
     36.2,
     37.2
    ]
   ]
  },
  {
   "confidence": "documented",
   "en": "Coffee reaches Venice by sea from Egypt",
   "era": "ราวปี 1580",
   "era_en": "c. 1580",
   "from": "cairo-mamluk",
   "how_en": "Venice's trade with Egypt and the East brought coffee to Venice. The sea line is an approximate route.",
   "how_th": "การค้าของเวนิสกับอียิปต์และตะวันออกพากาแฟมาถึงเวนิส เรือในเส้นเป็นเส้นทางโดยประมาณ",
   "mode": "sea",
   "th": "กาแฟสู่เวนิสทางทะเลจากอียิปต์",
   "to": "venice",
   "via": [
    [
     33.0,
     28.0
    ],
    [
     36.5,
     19.0
    ],
    [
     41.5,
     17.0
    ],
    [
     43.5,
     14.5
    ]
   ]
  },
  {
   "confidence": "documented",
   "en": "A trader in Turkish goods brings coffee to England",
   "era": "ปี 1650–1652",
   "era_en": "1650–1652",
   "from": "istanbul-1554",
   "how_en": "Daniel Edwards, a trader in Turkish goods, imported the coffee for London's first coffeehouse. This is an idea line only; we found no source for the shipping route.",
   "how_th": "Daniel Edwards พ่อค้าสินค้าตุรกีนำเข้ากาแฟเพื่อร้านแรกในลอนดอน เส้นนี้เป็นเส้นแนวคิดเท่านั้น เราไม่พบแหล่งที่ระบุเส้นทางเดินเรือ",
   "mode": "idea",
   "th": "พ่อค้าสินค้าตุรกีนำกาแฟสู่อังกฤษ",
   "to": "london-oxford",
   "via": []
  },
  {
   "confidence": "documented",
   "en": "Coffee bushes from Mocha to Amsterdam",
   "era": "ปี 1616",
   "era_en": "1616",
   "from": "yemen-mocha",
   "how_en": "Pieter van den Broecke obtained bushes at Mocha and took them to Amsterdam in 1616. The route around the Cape of Good Hope is approximate.",
   "how_th": "Pieter van den Broecke ได้ต้นกาแฟจากมอคค่ากลับอัมสเตอร์ดัมปี 1616 เส้นทางรอบแหลมกู๊ดโฮปเป็นการประมาณ",
   "mode": "sea",
   "th": "ต้นกาแฟจากมอคค่าสู่อัมสเตอร์ดัม",
   "to": "amsterdam",
   "via": [
    [
     11.5,
     46.0
    ],
    [
     2.0,
     55.0
    ],
    [
     -30.0,
     50.0
    ],
    [
     -37,
     35
    ],
    [
     -38,
     20
    ],
    [
     -16,
     -5
    ],
    [
     0,
     -12
    ],
    [
     15,
     -26
    ],
    [
     43,
     -13
    ],
    [
     46,
     -6
    ],
    [
     50,
     -1
    ],
    [
     50.4,
     0.3
    ],
    [
     51.7,
     2.3
    ],
    [
     52.4,
     3.1
    ]
   ]
  },
  {
   "confidence": "traditional",
   "en": "Baba Budan smuggles beans to India (tradition)",
   "era": "ต้นศตวรรษที่ 17",
   "era_en": "Early 17th century",
   "from": "yemen-mocha",
   "how_en": "A traditional story, not a confirmed route.",
   "how_th": "เรื่องเล่าตามประเพณี ไม่ใช่เส้นทางที่ยืนยัน",
   "mode": "legend",
   "th": "Baba Budan ลักลอบนำเมล็ดสู่อินเดีย (เรื่องเล่า)",
   "to": "india-baba-budan",
   "via": []
  },
  {
   "confidence": "disputed",
   "en": "Seedlings from Malabar to Batavia (some accounts)",
   "era": "ปี 1696 และ 1699",
   "era_en": "1696 and 1699",
   "from": "india-baba-budan",
   "how_en": "Wikipedia's Java coffee page says the Dutch governor in Malabar sent seedlings from Yemen to Batavia, while its History of coffee page says Witsen urged getting plants directly from Mocha. The accounts differ, so this edge is disputed.",
   "how_th": "หน้า Java coffee ใน Wikipedia ว่าผู้ว่าการดัตช์ที่มาลาบาร์ส่งต้นกล้าจากเยเมนไปบาตาเวีย แต่หน้า History of coffee บอกว่า Witsen เร่งให้ได้ต้นกล้าจากมอคค่าโดยตรง สองบันทึกไม่ตรงกัน จึงทำเครื่องหมาย disputed",
   "mode": "sea",
   "th": "ต้นกล้าจากมาลาบาร์สู่บาตาเวีย (บางแหล่ง)",
   "to": "java-batavia",
   "via": [
    [
     6.0,
     80.5
    ],
    [
     3.0,
     88.0
    ],
    [
     -5.5,
     101.8
    ],
    [
     -7.8,
     104.0
    ]
   ]
  },
  {
   "confidence": "documented",
   "en": "Java coffee exported to Europe",
   "era": "ปี 1711–1717",
   "era_en": "1711–1717",
   "from": "java-batavia",
   "how_en": "The VOC shipped the first Java coffee to Europe in 1711 and 2,000 pounds in 1717. The sea route is approximate.",
   "how_th": "VOC ส่งกาแฟชวาไปยุโรปครั้งแรกปี 1711 และ 2,000 ปอนด์ปี 1717 เส้นทางเรือเป็นการประมาณ",
   "mode": "sea",
   "th": "กาแฟชวาส่งออกสู่ยุโรป",
   "to": "amsterdam",
   "via": [
    [
     -8.0,
     104.0
    ],
    [
     -12.0,
     85.0
    ],
    [
     -25.0,
     60.0
    ],
    [
     -37,
     35
    ],
    [
     -38,
     20
    ],
    [
     -16,
     -5
    ],
    [
     0,
     -12
    ],
    [
     15,
     -26
    ],
    [
     43,
     -13
    ],
    [
     46,
     -6
    ],
    [
     50,
     -1
    ],
    [
     50.4,
     0.3
    ],
    [
     51.7,
     2.3
    ],
    [
     52.4,
     3.1
    ]
   ]
  },
  {
   "confidence": "documented",
   "en": "A coffee plant presented during the Utrecht negotiations",
   "era": "ราวปี 1713",
   "era_en": "c. 1713",
   "from": "amsterdam",
   "how_en": "Dutch representatives presented the plant to the French. The exact year is not stated in the source we read (the Treaty of Utrecht dates from 1713). The land line is approximate.",
   "how_th": "ผู้แทนชาวดัตช์มอบต้นกาแฟแก่ฝรั่งเศส ปีที่แน่นอนไม่ได้ระบุในแหล่งที่เปิดอ่าน (สนธิสัญญา Utrecht ลงนามปี 1713) เส้นบกเป็นการประมาณ",
   "mode": "land",
   "th": "ต้นกาแฟเป็นของขวัญในการเจรจา Utrecht",
   "to": "paris-jardin",
   "via": [
    [
     51.2,
     4.4
    ],
    [
     50.6,
     3.1
    ]
   ]
  },
  {
   "confidence": "disputed",
   "en": "De Clieu carries cuttings across the Atlantic",
   "era": "ปี 1720",
   "era_en": "1720",
   "from": "paris-jardin",
   "how_en": "The 1720 date is given by Wikipedia, but the anecdotes about the voyage (shared water, a Dutchman) are unverified. The sea route is approximate.",
   "how_th": "ปี 1720 เป็นข้อเท็จจริงที่ Wikipedia ให้ไว้ แต่เกร็ดระหว่างเดินทาง (แบ่งน้ำ ถูกชาวดัตช์ขัดขวาง) ไม่มีหลักฐานยืนยัน เส้นทางเรือเป็นการประมาณ",
   "mode": "sea",
   "th": "de Clieu นำกิ่งตอนข้ามแอตแลนติก",
   "to": "martinique-declieu",
   "via": [
    [
     50.0,
     -1.0
    ],
    [
     48.5,
     -6.0
    ],
    [
     44.0,
     -14.0
    ],
    [
     33.0,
     -30.0
    ],
    [
     25.0,
     -45.0
    ],
    [
     17.0,
     -58.0
    ]
   ]
  },
  {
   "confidence": "disputed",
   "en": "Brazilian coffee descends genetically from Java",
   "era": "ปี 1727",
   "era_en": "1727",
   "from": "java-batavia",
   "how_en": "Wikipedia says the seeds Palheta smuggled descend from plants taken from Yemen to Batavia, via French Guiana. This line shows lineage, not a ship route, and we found no source covering every step.",
   "how_th": "Wikipedia ว่าเมล็ดที่ Palheta ลักลอบนำเข้าสืบเชื้อสายจากต้นที่นำจากเยเมนไปบาตาเวีย โดยผ่านเฟรนช์เกียนา เส้นนี้แสดงสายพันธุ์ ไม่ใช่เส้นทางเรือ และเราไม่พบแหล่งที่อธิบายทุกช่วง",
   "mode": "idea",
   "th": "สายพันธุ์ต้นกาแฟบราซิลสืบจากชวาในทางพันธุกรรม",
   "to": "brazil-palheta",
   "via": []
  },
  {
   "confidence": "disputed",
   "en": "French missionaries bring coffee to Vietnam (believed)",
   "era": "ปี 1857",
   "era_en": "1857",
   "from": "paris-jardin",
   "how_en": "Wikipedia says 'it is believed' and does not name the source of the plants. This is an idea line only.",
   "how_th": "Wikipedia ใช้คำว่า 'เชื่อกันว่า' ไม่ได้ระบุต้นทางของต้นกล้า เส้นนี้เป็นเส้นแนวคิดเท่านั้น",
   "mode": "idea",
   "th": "มิชชันนารีฝรั่งเศสนำกาแฟสู่เวียดนาม (เชื่อกัน)",
   "to": "vietnam-french",
   "via": []
  }
 ],
 "nodes": [
  {
   "confidence": "traditional",
   "emoji": "🐐",
   "en": "Ethiopian highlands and the Kaldi legend",
   "era": "ตำนาน (บันทึกเก่าสุดปี 1671)",
   "era_en": "Legend (earliest written 1671)",
   "geo": {
    "countries": [
     "Ethiopia"
    ],
    "lat": 7.3,
    "lon": 36.0,
    "place_en": "Southwestern Ethiopian highlands (Kaffa area, approximate)",
    "place_th": "ที่ราบสูงตะวันตกเฉียงใต้ของเอธิโอเปีย (เขต Kaffa โดยประมาณ)"
   },
   "id": "ethiopia-kaldi",
   "short_en": "Kaldi legend",
   "short_th": "ตำนาน Kaldi",
   "sources": [
    "https://en.wikipedia.org/wiki/History_of_coffee",
    "https://en.wikipedia.org/wiki/Coffea_arabica"
   ],
   "summary_en": "Coffea arabica is native to the southwestern highlands of Ethiopia. The legend says a goatherd noticed his goats full of energy after eating berries. The oldest known version is from 1671, so it is probably apocryphal. The name Kaldi seems to be a 20th-century addition. No confirmed evidence of coffee as a drink exists before the 15th century.",
   "summary_th": "กาแฟอาราบิก้าเป็นพืชถิ่นเดิมของที่ราบสูงตะวันตกเฉียงใต้ของเอธิโอเปีย ตำนานเล่าว่าคนเลี้ยงแพะสังเกตเห็นแพะคึกคักหลังกินผลไม้ ฉบับเก่าสุดที่พบอยู่ในงานเขียนปี 1671 จึงน่าจะเป็นเรื่องเล่า ชื่อ Kaldi ดูเหมือนเพิ่มเข้ามาในศตวรรษที่ 20 และยังไม่มีหลักฐานยืนยันว่าดื่มกาแฟก่อนศตวรรษที่ 15",
   "th": "ที่ราบสูงเอธิโอเปียและตำนาน Kaldi"
  },
  {
   "confidence": "documented",
   "emoji": "⛵",
   "en": "Yemen and the port of Mocha",
   "era": "กลางศตวรรษที่ 15–17",
   "era_en": "Mid-15th to 17th century",
   "geo": {
    "countries": [
     "Yemen"
    ],
    "lat": 13.3,
    "lon": 43.25,
    "place_en": "Port of Mocha (Mokha), Red Sea coast of Yemen",
    "place_th": "ท่าเรือมอคค่า (Mokha) ชายฝั่งทะเลแดงของเยเมน"
   },
   "id": "yemen-mocha",
   "short_en": "Yemen · Mocha",
   "short_th": "เยเมน · มอคค่า",
   "sources": [
    "https://en.wikipedia.org/wiki/History_of_coffee",
    "https://en.wikipedia.org/wiki/Yemeni_coffee"
   ],
   "summary_en": "The earliest credible evidence of coffee drinking is from the mid-15th century, in Sufi circles in Yemen, who used it to stay alert during night devotions (it may be older). By 1414 coffee was known in Mecca. A Mecca court banned it in 1511 and Suleiman I overturned the ban in 1524. Until the end of the 17th century the port of Mocha was the world's only gateway for coffee.",
   "summary_th": "หลักฐานน่าเชื่อถือเก่าสุดของการดื่มกาแฟอยู่ราวกลางศตวรรษที่ 15 ในอารามซูฟีของเยเมน ซึ่งใช้กาแฟช่วยให้ตื่นตัวระหว่างสวดตอนกลางคืน (อาจเก่ากว่านั้น) ปี 1414 กาแฟเป็นที่รู้จักในมักกะฮ์แล้ว ศาลศาสนาในมักกะฮ์สั่งห้ามปี 1511 และสุลต่านสุลัยมานที่ 1 ยกเลิกคำสั่งในปี 1524 จนปลายศตวรรษที่ 17 ท่าเรือมอคค่าเป็นประตูส่งออกกาแฟแห่งเดียวของโลก",
   "th": "เยเมนและท่าเรือมอคค่า"
  },
  {
   "confidence": "documented",
   "emoji": "🏛️",
   "en": "Cairo under the Mamluks",
   "era": "ต้นศตวรรษที่ 16",
   "era_en": "Early 16th century",
   "geo": {
    "countries": [
     "Egypt"
    ],
    "lat": 30.04,
    "lon": 31.24,
    "place_en": "Cairo, Egypt",
    "place_th": "ไคโร อียิปต์"
   },
   "id": "cairo-mamluk",
   "short_en": "Cairo",
   "short_th": "ไคโร",
   "sources": [
    "https://en.wikipedia.org/wiki/History_of_coffee"
   ],
   "summary_en": "In the early 1500s coffee spread from Yemen to Mamluk Egypt. Coffeehouses appeared around Al-Azhar University in Cairo and then in Syria, especially Aleppo. Cairo also issued a ban on coffee in 1532.",
   "summary_th": "ต้นศตวรรษที่ 16 กาแฟแพร่จากเยเมนไปยังอียิปต์สมัยมัมลุก ร้านกาแฟผุดขึ้นรอบมหาวิทยาลัยอัลอัซฮาร์ในไคโร และต่อไปยังซีเรียโดยเฉพาะอเลปโป แต่ไคโรก็มีคำสั่งห้ามกาแฟในปี 1532 เช่นกัน",
   "th": "ไคโรในสมัยมัมลุก"
  },
  {
   "confidence": "documented",
   "emoji": "☕",
   "en": "Istanbul and the first coffeehouse",
   "era": "ปี 1554",
   "era_en": "1554",
   "geo": {
    "countries": [
     "Turkey"
    ],
    "lat": 41.02,
    "lon": 28.97,
    "place_en": "Tahtakale district, Istanbul",
    "place_th": "ย่าน Tahtakale อิสตันบูล"
   },
   "id": "istanbul-1554",
   "short_en": "Istanbul",
   "short_th": "อิสตันบูล",
   "sources": [
    "https://en.wikipedia.org/wiki/History_of_coffee"
   ],
   "summary_en": "According to the Ottoman chronicler Ibrahim Pecevi, coffee reached Istanbul in 1554, when two Arab merchants, Hakem of Aleppo and Shems of Damascus, opened the first coffeehouse in the Tahtakale district.",
   "summary_th": "ตามบันทึกของนักประวัติศาสตร์ออตโตมัน İbrahim Peçevi กาแฟมาถึงอิสตันบูลปี 1554 เมื่อพ่อค้าชาวอาหรับสองคน คือ Hakem จากอเลปโปและ Shems จากดามัสกัส เปิดร้านกาแฟแห่งแรกในย่าน Tahtakale",
   "th": "อิสตันบูลและร้านกาแฟแห่งแรก"
  },
  {
   "confidence": "documented",
   "emoji": "🛶",
   "en": "Venice and mainland Europe",
   "era": "ราวปี 1580–1645",
   "era_en": "c. 1580–1645",
   "geo": {
    "countries": [
     "Italy"
    ],
    "lat": 45.44,
    "lon": 12.33,
    "place_en": "Venice, Italy",
    "place_th": "เวนิส อิตาลี"
   },
   "id": "venice",
   "short_en": "Venice",
   "short_th": "เวนิส",
   "sources": [
    "https://en.wikipedia.org/wiki/History_of_coffee"
   ],
   "summary_en": "Trade between the Republic of Venice and Egypt and the East brought coffee in; Venetian merchants sold it to the wealthy at high prices, its introduction to mainland Europe. In 1591 Prospero Alpini was the first to publish a description of the plant in Europe, and in 1645 the first mainland European coffeehouse opened in Venice. Whether the pope blessed coffee in 1600 is unclear.",
   "summary_th": "การค้าระหว่างสาธารณรัฐเวนิสกับอียิปต์และตะวันออกพากาแฟเข้ามา พ่อค้าเวนิสนำไปขายให้คนมั่งมีในราคาแพง นับเป็นจุดเริ่มของกาแฟในยุโรปแผ่นดินใหญ่ ปี 1591 Prospero Alpini ตีพิมพ์คำบรรยายต้นกาแฟเป็นคนแรกในยุโรป และปี 1645 ร้านกาแฟแห่งแรกของยุโรปแผ่นดินใหญ่เปิดที่เวนิส เรื่องที่ว่าสันตะปาปาอวยพรกาแฟปี 1600 ยังไม่แน่ชัดว่าจริงหรือไม่",
   "th": "เวนิสและยุโรปแผ่นดินใหญ่"
  },
  {
   "confidence": "documented",
   "emoji": "🏠",
   "en": "Oxford and London",
   "era": "ปี 1650–1652",
   "era_en": "1650–1652",
   "geo": {
    "countries": [
     "United Kingdom"
    ],
    "lat": 51.51,
    "lon": -0.09,
    "place_en": "London (Cornhill), England",
    "place_th": "ลอนดอน (ย่าน Cornhill) อังกฤษ"
   },
   "id": "london-oxford",
   "short_en": "Oxford · London",
   "short_th": "อ็อกซ์ฟอร์ด · ลอนดอน",
   "sources": [
    "https://en.wikipedia.org/wiki/History_of_coffee"
   ],
   "summary_en": "The first coffeehouse in England opened in Oxford in 1650. The first in London opened in St. Michael's Alley, Cornhill (handbill of 1652). Its proprietor was Pasqua Rosee, servant of Daniel Edwards, a trader in Turkish goods who imported the coffee. In the 17th century coffee also arrived via the British and Dutch East India Companies.",
   "summary_th": "ร้านกาแฟแห่งแรกในอังกฤษเปิดที่อ็อกซ์ฟอร์ดปี 1650 ส่วนร้านแรกในลอนดอนเปิดที่ St. Michael's Alley ย่าน Cornhill (ใบปลิวปี 1652) เจ้าของคือ Pasqua Rosée คนรับใช้ของ Daniel Edwards พ่อค้าสินค้าตุรกีที่นำเข้ากาแฟ ต่อมาในศตวรรษที่ 17 กาแฟยังเข้ามาทางบริษัทอีสต์อินเดียของอังกฤษและดัตช์",
   "th": "อ็อกซ์ฟอร์ดและลอนดอน"
  },
  {
   "confidence": "documented",
   "emoji": "🌷",
   "en": "Amsterdam and the Hortus Botanicus",
   "era": "ปี 1616–1658",
   "era_en": "1616–1658",
   "geo": {
    "countries": [
     "Netherlands"
    ],
    "lat": 52.37,
    "lon": 4.9,
    "place_en": "Amsterdam, Netherlands",
    "place_th": "อัมสเตอร์ดัม เนเธอร์แลนด์"
   },
   "id": "amsterdam",
   "short_en": "Amsterdam",
   "short_th": "อัมสเตอร์ดัม",
   "sources": [
    "https://en.wikipedia.org/wiki/History_of_coffee"
   ],
   "summary_en": "In 1616 the Dutch merchant Pieter van den Broecke obtained closely guarded coffee bushes from Mocha and took them to the Hortus Botanicus in Amsterdam, where they thrived in the greenhouses. In 1658 the Dutch began cultivation in Ceylon (Sri Lanka), later focusing on Java.",
   "summary_th": "ปี 1616 พ่อค้าชาวดัตช์ Pieter van den Broecke ได้ต้นกาแฟที่เฝ้าเก็บหวงแหนจากมอคค่าไปปลูกในสวนพฤกษศาสตร์ Hortus Botanicus ของอัมสเตอร์ดัม ต้นเหล่านี้เจริญงอกงามในเรือนกระจก ปี 1658 ชาวดัตช์เริ่มปลูกกาแฟในซีลอน (ศรีลังกา) ก่อนจะย้ายไปเน้นที่ชวา",
   "th": "อัมสเตอร์ดัมและสวนพฤกษศาสตร์"
  },
  {
   "confidence": "traditional",
   "emoji": "📿",
   "en": "Baba Budan hills, southern India",
   "era": "ต้นศตวรรษที่ 17 (ตามประเพณี)",
   "era_en": "Early 17th century (traditional)",
   "geo": {
    "countries": [
     "India"
    ],
    "lat": 13.39,
    "lon": 75.72,
    "place_en": "Baba Budangiri hills, Chikmagalur, Karnataka",
    "place_th": "เนินเขา Baba Budangiri เมือง Chikmagalur กรณาฏกะ"
   },
   "id": "india-baba-budan",
   "short_en": "Baba Budan",
   "short_th": "บาบา บูดัน",
   "sources": [
    "https://en.wikipedia.org/wiki/History_of_coffee",
    "https://en.wikipedia.org/wiki/Coffee_production_in_India"
   ],
   "summary_en": "Tradition says the Muslim saint Baba Budan smuggled seven coffee beans, hidden in his beard, from Mocha on his way back from pilgrimage to Mecca and planted them in the Chandragiri hills (Baba Budangiri) of Karnataka, the traditional start of coffee growing in India. Export of raw beans was forbidden at the time. The details are tradition; the sources we read give no contemporary document.",
   "summary_th": "ตามเรื่องเล่า นักบุญมุสลิม Baba Budan ลักลอบนำเมล็ดกาแฟเจ็ดเมล็ดซ่อนในเครา กลับจากแสวงบุญที่มักกะฮ์ผ่านมอคค่า ไปปลูกที่เนินเขา Chandragiri (Baba Budangiri) ในรัฐกรณาฏกะ ซึ่งเป็นการปลูกกาแฟครั้งแรกในอินเดียตามประเพณี การส่งออกเมล็ดดิบถูกห้ามในเวลานั้น รายละเอียดเป็นเรื่องเล่าที่ไม่มีเอกสารร่วมสมัยยืนยันในแหล่งที่เราเปิดอ่าน",
   "th": "เนินเขา Baba Budan อินเดียใต้"
  },
  {
   "confidence": "documented",
   "emoji": "🚢",
   "en": "Dutch Java",
   "era": "ปี 1696–1717",
   "era_en": "1696–1717",
   "geo": {
    "countries": [
     "Indonesia"
    ],
    "lat": -6.2,
    "lon": 106.82,
    "place_en": "Batavia (Jakarta), Java",
    "place_th": "บาตาเวีย (จาการ์ตา) เกาะชวา"
   },
   "id": "java-batavia",
   "short_en": "Dutch Java",
   "short_th": "ชวา (ดัตช์)",
   "sources": [
    "https://en.wikipedia.org/wiki/History_of_coffee",
    "https://en.wikipedia.org/wiki/Java_coffee"
   ],
   "summary_en": "The Dutch tried to send Arabica seedlings from Yemen to Batavia (Jakarta) in 1696; the first failed due to flooding, the second shipment in 1699 grew. In 1711 the VOC sent the first Java coffee to Europe, and 2,000 pounds in 1717. Accounts differ on the seedlings' route (via Malabar in India or directly from Mocha).",
   "summary_th": "ชาวดัตช์ลองส่งต้นกาแฟอาราบิก้าจากเยเมนไปบาตาเวีย (จาการ์ตา) ปี 1696 ล้มเหลวเพราะน้ำท่วม ล็อตที่สองปี 1699 ปลูกได้ ปี 1711 บริษัท VOC ส่งกาแฟจากชวาไปยุโรปเป็นครั้งแรก และปี 1717 ส่งได้ราว 2,000 ปอนด์ รายงานแต่ละฉบับบอกที่มาของต้นกล้าไม่ตรงกัน (ผ่านมาลาบาร์ในอินเดีย หรือตรงจากมอคค่า)",
   "th": "ชวา ภายใต้ดัตช์"
  },
  {
   "confidence": "documented",
   "emoji": "🌿",
   "en": "Paris and the Jardin du Roi",
   "era": "ปี 1669 และต้นศตวรรษที่ 18",
   "era_en": "1669 and the early 18th century",
   "geo": {
    "countries": [
     "France"
    ],
    "lat": 48.85,
    "lon": 2.35,
    "place_en": "Paris, France",
    "place_th": "ปารีส ฝรั่งเศส"
   },
   "id": "paris-jardin",
   "short_en": "Paris",
   "short_th": "ปารีส",
   "sources": [
    "https://en.wikipedia.org/wiki/History_of_coffee"
   ],
   "summary_en": "In 1669 Soleiman Agha, ambassador of Sultan Mehmed IV, arrived in Paris with a large quantity of coffee beans and helped make coffee fashionable there. Later Dutch representatives at the negotiations leading to the Treaty of Utrecht presented the French with a coffee plant, grown on at the Jardin du Roi (predecessor of the Jardin des Plantes) in Paris.",
   "summary_th": "ปี 1669 ทูต Soleiman Agha จากสุลต่าน Mehmed IV นำเมล็ดกาแฟมาปารีสจำนวนมากและช่วยให้ชาวปารีสนิยมดื่ม ต่อมาผู้แทนชาวดัตช์ในการเจรจาที่นำไปสู่สนธิสัญญา Utrecht มอบต้นกาแฟแก่ฝรั่งเศส ซึ่งถูกเลี้ยงต่อที่ Jardin du Roi (บรรพบุรุษของ Jardin des Plantes) ในปารีส",
   "th": "ปารีสและ Jardin du Roi"
  },
  {
   "confidence": "disputed",
   "emoji": "🌴",
   "en": "Martinique and Captain de Clieu",
   "era": "ปี 1720",
   "era_en": "1720",
   "geo": {
    "countries": [],
    "lat": 14.64,
    "lon": -61.02,
    "place_en": "Martinique, Caribbean (French territory)",
    "place_th": "มาร์ตินีก หมู่เกาะแคริบเบียน (ดินแดนของฝรั่งเศส)"
   },
   "id": "martinique-declieu",
   "short_en": "Martinique",
   "short_th": "มาร์ตินีก",
   "sources": [
    "https://en.wikipedia.org/wiki/History_of_coffee"
   ],
   "summary_en": "In 1720 Gabriel de Clieu brought coffee seedlings to Martinique, with cuttings from the reluctant botanist Antoine de Jussieu. About 50 years later there were 18,680 trees, and coffee spread to Saint-Domingue (Haiti) from 1734, Mexico and other islands. The tale that he shared his water ration with the plants and guarded them from a Dutchman is an unverified anecdote.",
   "summary_th": "ปี 1720 Gabriel de Clieu นำต้นกล้ากาแฟไปมาร์ตินีกในแคริบเบียน โดยได้กิ่งตอนจากนักพฤกษศาสตร์ Antoine de Jussieu ที่ไม่ค่อยเต็มใจให้ ราว 50 ปีต่อมามี 18,680 ต้น แล้วแพร่ไปซัง-โดแม็งก์ (เฮติ) ปี 1734 เม็กซิโกและเกาะอื่น เรื่องเล่าว่าเขาแบ่งน้ำดื่มให้ต้นกล้าและต้องปกป้องจากชาวดัตช์เป็นเกร็ดที่ยังไม่มีหลักฐานยืนยัน",
   "th": "มาร์ตินีกและกัปตัน de Clieu"
  },
  {
   "confidence": "disputed",
   "emoji": "🇧🇷",
   "en": "Brazil and Palheta",
   "era": "ปี 1727 และศตวรรษที่ 19",
   "era_en": "1727 and the 19th century",
   "geo": {
    "countries": [
     "Brazil"
    ],
    "lat": -1.46,
    "lon": -48.5,
    "place_en": "Belem, Para, Brazil",
    "place_th": "เบเลง รัฐปารา บราซิล"
   },
   "id": "brazil-palheta",
   "short_en": "Brazil",
   "short_th": "บราซิล",
   "sources": [
    "https://en.wikipedia.org/wiki/History_of_coffee",
    "https://en.wikipedia.org/wiki/Coffee_production_in_Brazil"
   ],
   "summary_en": "In 1727 Lt. Col. Francisco de Melo Palheta planted the first coffee in Brazil, in Para, with seeds from French Guiana; King John V of Portugal sent him. The story that the governor's wife slipped him seeds in a bouquet is a legend. Cultivation gathered momentum after independence in 1822, and Brazil became the world's top producer in the mid-19th century (sources give dates from the 1830s to 1852).",
   "summary_th": "ปี 1727 ร้อยโท Francisco de Melo Palheta ปลูกต้นกาแฟต้นแรกในบราซิลที่รัฐปารา ด้วยเมล็ดจากเฟรนช์เกียนา กษัตริย์ John V ของโปรตุเกสส่งเขาไป เรื่องที่ภรรยาผู้ว่าการแอบส่งเมล็ดในช่อดอกไม้เป็นตำนาน การปลูกเริ่มคึกคักหลังเอกราชปี 1822 และบราซิลเป็นผู้ผลิตอันดับหนึ่งของโลกกลางศตวรรษที่ 19 (แหล่งให้ปีต่างกัน ตั้งแต่ทศวรรษ 1830 ถึง 1852)",
   "th": "บราซิลและ Palheta"
  },
  {
   "confidence": "disputed",
   "emoji": "🇻🇳",
   "en": "Vietnam: French era and Doi Moi",
   "era": "ปี 1857–1999",
   "era_en": "1857–1999",
   "geo": {
    "countries": [
     "Vietnam"
    ],
    "lat": 12.67,
    "lon": 108.05,
    "place_en": "Central Highlands, Dak Lak, Vietnam",
    "place_th": "ที่ราบสูงตอนกลาง จ.Dak Lak เวียดนาม"
   },
   "id": "vietnam-french",
   "short_en": "Vietnam",
   "short_th": "เวียดนาม",
   "sources": [
    "https://en.wikipedia.org/wiki/History_of_coffee",
    "https://en.wikipedia.org/wiki/Coffee_production_in_Vietnam"
   ],
   "summary_en": "It is believed that French missionaries first brought coffee to Vietnam in 1857; the first plantations were set up in 1888 in Ninh Binh and Quang Binh provinces of Tonkin. In the 1920s the French opened production zones in the Central Highlands, mainly Dak Lak. After the Doi Moi reforms of 1986 output surged, and in 1999 Vietnam overtook Colombia as the second-largest producer.",
   "summary_th": "เชื่อกันว่ามิชชันนารีฝรั่งเศสนำกาแฟเข้าเวียดนามปี 1857 ส่วนไร่แห่งแรกตั้งขึ้นปี 1888 ที่นิญบิ่ญและกว๋างบิ่ญในตังเกี๋ย ทศวรรษ 1920 ฝรั่งเศสเปิดเขตปลูกในที่ราบสูงตอนกลาง โดยเฉพาะ Dak Lak หลังการปฏิรูป Doi Moi ปี 1986 ผลผลิตพุ่ง และเวียดนามแซงโคลอมเบียเป็นผู้ผลิตอันดับสองของโลกปี 1999",
   "th": "เวียดนามสมัยฝรั่งเศสและยุคปฏิรูป"
  },
  {
   "confidence": "documented",
   "emoji": "🏔️",
   "en": "Thailand: northern royal projects",
   "era": "ทศวรรษ 1970–2015",
   "era_en": "1970s–2015",
   "geo": {
    "countries": [
     "Thailand"
    ],
    "lat": 20.33,
    "lon": 99.82,
    "place_en": "Doi Tung, Chiang Rai",
    "place_th": "ดอยตุง เชียงราย"
   },
   "id": "thailand-royal",
   "short_en": "Thailand · royal",
   "short_th": "ไทย · โครงการหลวง",
   "sources": [
    "https://en.wikipedia.org/wiki/Coffee_production_in_Thailand"
   ],
   "summary_en": "Thailand was a relatively late entrant. In the 1970s King Bhumibol Adulyadej launched coffee projects in the north to give communities a cash crop instead of opium poppies. Thailand became a coffee exporter in 1976, and in 2015 the EU granted Doi Tung and Doi Chang coffees PDO status. The sources we read do not say who first brought coffee to Thailand, so no link is drawn.",
   "summary_th": "ไทยเป็นผู้ผลิตกาแฟรายหลังๆ ทศวรรษ 1970 พระบาทสมเด็จพระปรมินทรมหาภูมิพลอดุลยเดชทรงริเริ่มโครงการกาแฟทางภาคเหนือ เพื่อให้ชุมชนมีพืชเศรษฐกิจแทนการปลูกฝิ่น ไทยเริ่มส่งออกกาแฟปี 1976 และปี 2015 สหภาพยุโรปให้สถานะ PDO แก่กาแฟดอยตุงและดอยช้าง แหล่งที่เราอ่านไม่ระบุว่าใครนำกาแฟเข้าไทยเป็นครั้งแรก จึงไม่วาดเส้นเชื่อม",
   "th": "ไทย โครงการหลวงภาคเหนือ"
  }
 ],
 "regions": [
  {
   "cont_en": "Africa / West Asia",
   "cont_th": "แอฟริกา / เอเชียตะวันตก",
   "en": "Ethiopia and Arabia",
   "id": "horn-arabia",
   "nodes": [
    "ethiopia-kaldi",
    "yemen-mocha"
   ],
   "th": "เอธิโอเปียและอาหรับ"
  },
  {
   "cont_en": "North Africa / West Asia",
   "cont_th": "แอฟริกาเหนือ / เอเชียตะวันตก",
   "en": "Ottoman world",
   "id": "ottoman-world",
   "nodes": [
    "cairo-mamluk",
    "istanbul-1554"
   ],
   "th": "โลกออตโตมัน"
  },
  {
   "cont_en": "Europe",
   "cont_th": "ยุโรป",
   "en": "Europe",
   "id": "europe",
   "nodes": [
    "venice",
    "london-oxford",
    "amsterdam",
    "paris-jardin"
   ],
   "th": "ยุโรป"
  },
  {
   "cont_en": "Asia",
   "cont_th": "เอเชีย",
   "en": "Colonial Asia",
   "id": "colonial-asia",
   "nodes": [
    "india-baba-budan",
    "java-batavia"
   ],
   "th": "เอเชียยุคอาณานิคม"
  },
  {
   "cont_en": "Americas",
   "cont_th": "อเมริกา",
   "en": "The Americas",
   "id": "americas",
   "nodes": [
    "martinique-declieu",
    "brazil-palheta"
   ],
   "th": "อเมริกา"
  },
  {
   "cont_en": "Asia",
   "cont_th": "เอเชีย",
   "en": "Mainland Southeast Asia",
   "id": "se-asia",
   "nodes": [
    "vietnam-french",
    "thailand-royal"
   ],
   "th": "เอเชียตะวันออกเฉียงใต้แผ่นดินใหญ่"
  }
 ],
 "site_regions": [
  {
   "cont_en": "Africa",
   "cont_th": "แอฟริกา",
   "en": "East Africa",
   "id": "east-africa",
   "sites": [
    "yirgacheffe",
    "sidamo",
    "guji",
    "harrar",
    "kenya",
    "rwanda",
    "burundi",
    "tanzania"
   ],
   "th": "แอฟริกาตะวันออก"
  },
  {
   "cont_en": "West Asia",
   "cont_th": "เอเชียตะวันตก",
   "en": "Arabia",
   "id": "arabia",
   "sites": [
    "yemen"
   ],
   "th": "คาบสมุทรอาหรับ"
  },
  {
   "cont_en": "Asia",
   "cont_th": "เอเชีย",
   "en": "South Asia",
   "id": "south-asia",
   "sites": [
    "india-malabar"
   ],
   "th": "เอเชียใต้"
  },
  {
   "cont_en": "Asia",
   "cont_th": "เอเชีย",
   "en": "Southeast Asia",
   "id": "southeast-asia",
   "sites": [
    "sumatra",
    "java",
    "toraja",
    "vietnam",
    "thailand-north",
    "thailand-robusta",
    "laos"
   ],
   "th": "เอเชียตะวันออกเฉียงใต้"
  },
  {
   "cont_en": "North and Central America",
   "cont_th": "อเมริกาเหนือและกลาง",
   "en": "Central America and Mexico",
   "id": "central-america",
   "sites": [
    "guatemala",
    "costa-rica",
    "honduras",
    "el-salvador",
    "panama",
    "mexico"
   ],
   "th": "อเมริกากลางและเม็กซิโก"
  },
  {
   "cont_en": "South America",
   "cont_th": "อเมริกาใต้",
   "en": "South America",
   "id": "south-america",
   "sites": [
    "colombia",
    "brazil",
    "peru"
   ],
   "th": "อเมริกาใต้"
  },
  {
   "cont_en": "North and Central America",
   "cont_th": "อเมริกาเหนือและกลาง",
   "en": "Caribbean",
   "id": "caribbean",
   "sites": [
    "jamaica"
   ],
   "th": "แคริบเบียน"
  },
  {
   "cont_en": "Oceania",
   "cont_th": "โอเชียเนีย",
   "en": "Pacific",
   "id": "pacific",
   "sites": [
    "kona"
   ],
   "th": "แปซิฟิก"
  }
 ],
 "sites": [
  {
   "alt_m": [
    1700,
    2200
   ],
   "confidence": "documented",
   "emoji": "⛰️",
   "en": "Ethiopia · Yirgacheffe",
   "geo": {
    "countries": [
     "Ethiopia"
    ],
    "lat": 6.16,
    "lon": 38.2,
    "place_en": "Yirgachefe town, Gedeo Zone, southern Ethiopia",
    "place_th": "เมือง Yirgachefe เขต Gedeo ทางใต้ของเอธิโอเปีย"
   },
   "harvest_en": "Oct–Jan",
   "harvest_th": "ต.ค.–ม.ค.",
   "id": "yirgacheffe",
   "short_en": "Yirgacheffe",
   "short_th": "เยอกาเชฟ",
   "sources": [
    "https://coffeehunter.com/our-origins/ethiopia/",
    "https://ineffablecoffee.com/en/blogs/origin-monographics/cafe-de-etiopia",
    "https://en.wikipedia.org/wiki/Yirgachefe"
   ],
   "species": [
    "arabica"
   ],
   "summary_en": "Yirgacheffe is part of the Sidamo region but became famous enough to be split into its own micro-region, a trademark of the Ethiopian government. The hills look thickly forested but are heavily populated, with villages growing 'garden coffee' around their homes. There are about 26 cooperatives representing some 43,794 farmers and around 62,004 hectares of garden coffee; production is predominantly washed.",
   "summary_th": "เยอกาเชฟอยู่ในภูมิภาค Sidamo แต่ชื่อเสียงโด่งดังจนถูกแยกเป็นเขตย่อยที่รัฐบาลเอธิโอเปียจดเครื่องหมายการค้า มองเผินๆ เนินเขาดูเหมือนป่าทึบ แต่จริงๆ เป็นพื้นที่ที่มีคนอยู่หนาแน่น มีหมู่บ้านกระจายทั่ว ชาวบ้านปลูกกาแฟแบบ Garden Coffee รอบบ้าน มีสหกรณ์ราว 26 แห่ง สมาชิกราว 43,794 ครัวเรือน และสวนกาแฟราว 62,004 เฮกตาร์ ส่วนใหญ่ผ่านกรรมวิธีแบบล้าง",
   "th": "เอธิโอเปีย เยอกาเชฟ"
  },
  {
   "alt_m": [
    1500,
    2200
   ],
   "confidence": "documented",
   "emoji": "🌄",
   "en": "Ethiopia · Sidamo",
   "geo": {
    "countries": [
     "Ethiopia"
    ],
    "lat": 6.7,
    "lon": 38.4,
    "place_en": "Highlands south of Lake Awasa, Rift Valley, Ethiopia",
    "place_th": "ที่ราบสูงทางใต้ของทะเลสาบ Awasa หุบเขาริฟต์ เอธิโอเปีย"
   },
   "harvest_en": "Oct–Jan",
   "harvest_th": "ต.ค.–ม.ค.",
   "id": "sidamo",
   "short_en": "Sidamo",
   "short_th": "ซิดาโม",
   "sources": [
    "https://coffeehunter.com/our-origins/ethiopia/",
    "https://en.wikipedia.org/wiki/Coffee_production_in_Ethiopia",
    "https://ineffablecoffee.com/en/blogs/origin-monographics/cafe-de-etiopia"
   ],
   "species": [
    "arabica"
   ],
   "summary_en": "Sidamo (or Sidama, the latter referring to the Sidama people while Sidamo was the old province) spans over 20 woredas with varying microclimates and altitudes, so many grades and cup profiles are sold under one name. It is one of Ethiopia's three trademarked regional names (with Harrar and Yirgacheffe), with upwards of 50 cooperatives and over 200 washing stations. Wikipedia says the Sidama area is 'very likely' where coffee originated.",
   "summary_th": "Sidamo (หรือ Sidama ซึ่งหมายถึงชนชาติซิดามา ส่วน Sidamo เป็นชื่อจังหวัดเดิม) ครอบคลุมพื้นที่กว้างกว่า 20 woreda ซึ่งสภาพอากาศและความสูงต่างกัน จึงมีเกรดและรสหลากหลายภายใต้ชื่อเดียว เป็นหนึ่งในสามชื่อเขตที่จดเครื่องหมายการค้าในเอธิโอเปีย (ร่วมกับ Harrar และ Yirgacheffe) มีสหกรณ์กว่า 50 แห่ง สถานีล้างกว่า 200 แห่ง และ Wikipedia ระบุว่าบริเวณนี้ 'น่าจะ' เป็นถิ่นกำเนิดของกาแฟ",
   "th": "เอธิโอเปีย ซิดาโม"
  },
  {
   "alt_m": [
    1500,
    2200
   ],
   "confidence": "disputed",
   "emoji": "🌲",
   "en": "Ethiopia · Guji",
   "geo": {
    "countries": [
     "Ethiopia"
    ],
    "lat": 5.8,
    "lon": 39.0,
    "place_en": "Guji Zone, southern Ethiopia (approximate position)",
    "place_th": "เขต Guji ทางใต้ของเอธิโอเปีย (ตำแหน่งโดยประมาณ)"
   },
   "harvest_en": "Oct–Jan",
   "harvest_th": "ต.ค.–ม.ค.",
   "id": "guji",
   "short_en": "Guji",
   "short_th": "กูจิ",
   "sources": [
    "https://coffeehunter.com/our-origins/ethiopia/",
    "https://en.wikipedia.org/wiki/Coffee_production_in_Ethiopia",
    "https://espressocoffeeguide.com/gourmet-coffee/arabian-and-african-coffees/ethiopian-coffee"
   ],
   "species": [
    "arabica"
   ],
   "summary_en": "The sources we read give no Guji-specific altitude, season or history, so the national Ethiopian range is used as an approximation. Wikipedia only lists Guji among Ethiopian coffee names (with Sidamo, Harar, Yirgacheffe, Kaffa) in the Starbucks trademark dispute. A useful context: since 2008 about 90 percent of Ethiopian coffee has been pooled through the ECX exchange, making traceability to the farm hard.",
   "summary_th": "แหล่งที่เราเปิดอ่านไม่มีความสูง ฤดูเก็บ หรือประวัติเฉพาะของ Guji จึงใช้ช่วงของเอธิโอเปียทั้งประเทศเป็นค่าประมาณ Wikipedia เพียงระบุว่า Guji เป็นหนึ่งในชื่อกาแฟของเอธิโอเปีย (ร่วมกับ Sidamo Harar Yirgacheffe Kaffa) ในข้อพิพาทเครื่องหมายการค้ากับ Starbucks เรื่องที่ควรรู้คือตั้งแต่ปี 2008 กาแฟเอธิโอเปียราว 90 เปอร์เซ็นต์ถูกรวมประมูลผ่านตลาด ECX ทำให้ตามรอยกลับไปถึงฟาร์มได้ยาก",
   "th": "เอธิโอเปีย กูจิ"
  },
  {
   "alt_m": [
    1500,
    2200
   ],
   "confidence": "disputed",
   "emoji": "🏺",
   "en": "Ethiopia · Harrar",
   "geo": {
    "countries": [
     "Ethiopia"
    ],
    "lat": 9.31,
    "lon": 42.12,
    "place_en": "Eastern highlands around Harar, Ethiopia",
    "place_th": "ที่ราบสูงตะวันออก รอบเมือง Harar เอธิโอเปีย"
   },
   "harvest_en": "Oct–Jan",
   "harvest_th": "ต.ค.–ม.ค.",
   "id": "harrar",
   "short_en": "Harrar",
   "short_th": "ฮาราร์",
   "sources": [
    "https://coffeehunter.com/our-origins/ethiopia/",
    "https://en.wikipedia.org/wiki/Harari_coffee",
    "https://en.wikipedia.org/wiki/Harar"
   ],
   "species": [
    "arabica"
   ],
   "summary_en": "Harar lies in Ethiopia's eastern highlands and is one of the oldest coffees still produced, per Wikipedia. In the 19th century Harari coffee was the top grade, against 'Abyssinia', the wild coffee from everywhere else. It comes mostly from native trees on small farms, dry-processed, sorted almost entirely by hand, and traditionally graded longberry, shortberry and Mocha (peaberry). No Harar-specific altitude was found, so the national range is used (the city itself is at 1,885 m).",
   "summary_th": "ฮาราร์อยู่ในที่ราบสูงทางตะวันออกของเอธิโอเปีย Wikipedia ว่าเป็นหนึ่งในกาแฟที่เก่าแก่ที่สุดที่ยังผลิตอยู่ ศตวรรษที่ 19 ฮาราร์เป็นเกรดคุณภาพสูงสุดเทียบกับเกรด Abyssinia ที่เป็นกาแฟป่าจากที่อื่น ส่วนใหญ่มาจากต้นพื้นเมืองในไร่เล็ก แปรรูปแบบตากแห้งและคัดด้วยมือเกือบทั้งหมด จัดเกรด longberry shortberry และ Mocha (peaberry) ความสูงเฉพาะถิ่นไม่พบในแหล่งที่อ่าน จึงใช้ช่วงทั้งประเทศ (เมืองฮาราร์เองสูง 1,885 ม.)",
   "th": "เอธิโอเปีย ฮาราร์"
  },
  {
   "alt_m": [
    1400,
    2000
   ],
   "confidence": "disputed",
   "emoji": "🦒",
   "en": "Kenya",
   "geo": {
    "countries": [
     "Kenya"
    ],
    "lat": -0.42,
    "lon": 36.95,
    "place_en": "Mount Kenya slopes, Nyeri area, central Kenya",
    "place_th": "เนินเขา Mount Kenya เขต Nyeri ตอนกลางของเคนยา"
   },
   "harvest_en": "Oct–Jan main · May–Jul fly crop",
   "harvest_th": "ต.ค.–ม.ค. หลัก · พ.ค.–ก.ค. fly crop",
   "id": "kenya",
   "short_en": "Kenya",
   "short_th": "เคนยา",
   "sources": [
    "https://en.wikipedia.org/wiki/Coffee_production_in_Kenya",
    "https://coffeehunter.com/our-origins/kenya/",
    "https://coffeehunter.com/coffee-seasonality/",
    "https://espressocoffeeguide.com/gourmet-coffee/arabian-and-african-coffees/kenya-coffee"
   ],
   "species": [
    "arabica"
   ],
   "summary_en": "Kenya started growing coffee relatively late. One source says French Holy Ghost Fathers introduced trees from Reunion in 1893, another says the British began around 1900, and Mercanta says Scottish missionaries came first, so the date is not settled. Mission farms near Nairobi were the nucleus of Kenyan coffee. The Kenyan Coffee Board was established in 1933 (Coffee Act). Today it is mostly smallholders in cooperatives, selling through the Nairobi exchange.",
   "summary_th": "เคนยาเริ่มปลูกกาแฟค่อนข้างช้า แหล่งหนึ่งว่าบาทหลวงฝรั่งเศส Holy Ghost Fathers นำต้นกาแฟจากเกาะเรอูนียงมาปี 1893 ส่วนอีกแหล่งว่าอังกฤษเริ่มราวปี 1900 และ Mercanta ว่ามิชชันนารีสกอตแลนด์ก่อน ปีจึงยังไม่ตรงกัน ไร่ของมิชชันที่ใกล้ไนโรบีเป็นแกนกลางที่กาแฟเคนยาเติบโตมา คณะกรรมการกาแฟเคนยาตั้งปี 1933 ปัจจุบันเป็นเกษตรกรรายย่อยผ่านสหกรณ์เป็นหลัก ซื้อขายผ่านตลาดไนโรบี",
   "th": "เคนยา"
  },
  {
   "alt_m": [
    1200,
    1800
   ],
   "confidence": "documented",
   "emoji": "🌋",
   "en": "Rwanda",
   "geo": {
    "countries": [
     "Rwanda"
    ],
    "lat": -2.0,
    "lon": 29.3,
    "place_en": "Western Rwanda near Lake Kivu",
    "place_th": "ทางตะวันตกใกล้ทะเลสาบ Kivu รวันดา"
   },
   "harvest_en": "Mar–Jul",
   "harvest_th": "มี.ค.–ก.ค.",
   "id": "rwanda",
   "short_en": "Rwanda",
   "short_th": "รวันดา",
   "sources": [
    "https://en.wikipedia.org/wiki/Coffee_production_in_Rwanda",
    "https://espressocoffeeguide.com/gourmet-coffee/arabian-and-african-coffees/rwanda-coffee",
    "https://tastingtable.com/1194433/the-floral-and-fruity-notes-of-rwandan-coffee",
    "https://ravecoffee.co.uk/pages/impala-rwanda"
   ],
   "species": [
    "arabica"
   ],
   "summary_en": "Germany introduced coffee to Rwanda in the early 1900s (no exact year given), and under Belgian rule production was compulsory. After the 1994 genocide coffee became a tool for recovery: USAID invested $10 million in washing stations and farmer training in 2001-2006. In 2025 there were 400,000 smallholdings and 97% of output was arabica, mostly Bourbon, at 20,000-22,000 tonnes a year.",
   "summary_th": "เยอรมนีนำกาแฟเข้ารวันดาต้นศตวรรษที่ 20 (แหล่งไม่ให้ปีแน่ชัด) สมัยเบลเยียมบังคับให้ปลูก หลังเหตุการณ์ฆ่าล้างเผ่าพันธุ์ปี 1994 กาแฟกลายเป็นเครื่องมือฟื้นเศรษฐกิจ USAID ลงทุน 10 ล้านดอลลาร์ในสถานีล้างและอบรมเกษตรกรช่วงปี 2001–2006 ปี 2025 มีไร่รายย่อยราว 400,000 แปลง และ 97 เปอร์เซ็นต์เป็นอาราบิก้า ส่วนใหญ่เป็นพันธุ์ Bourbon ผลผลิตราว 20,000–22,000 ตันต่อปี",
   "th": "รวันดา"
  },
  {
   "alt_m": [
    1400,
    2000
   ],
   "confidence": "disputed",
   "emoji": "🌿",
   "en": "Burundi",
   "geo": {
    "countries": [
     "Burundi"
    ],
    "lat": -2.92,
    "lon": 29.63,
    "place_en": "Kayanza province, northern Burundi",
    "place_th": "จังหวัด Kayanza ทางเหนือของบุรุนดี"
   },
   "harvest_en": "Mar–Jul",
   "harvest_th": "มี.ค.–ก.ค.",
   "id": "burundi",
   "short_en": "Burundi",
   "short_th": "บุรุนดี",
   "sources": [
    "https://espressocoffeeguide.com/gourmet-coffee/arabian-and-african-coffees/burundi-coffee",
    "https://coffeereview.com/?p=16833",
    "https://coffeehunter.com/coffee-seasonality/"
   ],
   "species": [
    "arabica"
   ],
   "summary_en": "The Belgians brought arabica to Burundi in the 1930s. Today more than 800,000 families grow coffee, about 250 trees each, mostly Bourbon-related varieties. Burundi and Rwanda share a notorious taint, the 'potato defect', an unpleasant raw-potato smell. The altitude range is an estimate (the country's lowest point is Lake Tanganyika at 772 m and a Kayanza farm is at about 2,000 m); we found no countrywide range in the sources we could open.",
   "summary_th": "ชาวเบลเยียมนำต้นอาราบิก้าเข้าบุรุนดีในทศวรรษ 1930 ปัจจุบันมีครอบครัวปลูกกาแฟกว่า 800,000 ครอบครัว เฉลี่ยราว 250 ต้นต่อครอบครัว ส่วนใหญ่เป็นพันธุ์ใกล้ Bourbon ทั้งบุรุนดีและรวันดามีปัญหาร่วมกันคือ 'potato defect' กลิ่นมันฝรั่งดิบที่ไม่พึงประสงค์ ความสูงในตารางเป็นค่าประมาณ (ที่ต่ำสุดของประเทศคือทะเลสาบ Tanganyika 772 ม. และไร่ใน Kayanza ราว 2,000 ม.) เราไม่พบช่วงความสูงของทั้งประเทศจากแหล่งที่เปิดอ่านได้",
   "th": "บุรุนดี"
  },
  {
   "alt_m": [
    1400,
    1800
   ],
   "confidence": "disputed",
   "emoji": "🏔️",
   "en": "Tanzania · Kilimanjaro",
   "geo": {
    "countries": [
     "Tanzania"
    ],
    "lat": -3.35,
    "lon": 37.35,
    "place_en": "Foothills of Kilimanjaro, northern Tanzania",
    "place_th": "เชิงเขาคิลิมันจาโรทางเหนือของแทนซาเนีย"
   },
   "harvest_en": "Jul–Dec (some sources Oct–Feb)",
   "harvest_th": "ก.ค.–ธ.ค. (บางแหล่ง ต.ค.–ก.พ.)",
   "id": "tanzania",
   "short_en": "Kilimanjaro",
   "short_th": "คิลิมันจาโร",
   "sources": [
    "https://en.wikipedia.org/wiki/Coffee_production_in_Tanzania",
    "https://espressocoffeeguide.com/gourmet-coffee/arabian-and-african-coffees/tanzania-coffee",
    "https://coffeebeancorral.com/blog/post/tanzanian-coffee-guide",
    "https://coffeehunter.com/our-origins/tanzania/"
   ],
   "species": [
    "arabica",
    "robusta"
   ],
   "summary_en": "Wikipedia says coffee arrived from Ethiopia in the 16th century, and the Haya people of the northwest used to boil Robusta beans, steam them with herbs and chew the mixture as a stimulant; the beans also served as currency. In 1911 German colonists mandated Arabica planting in Bukoba. Arabica is about 70% of output, Robusta 30%, over 90% of farms are smallholdings, and North Kilimanjaro is one of nine main Arabica regions.",
   "summary_th": "Wikipedia ว่ากาแฟเข้ามาจากเอธิโอเปียในศตวรรษที่ 16 และชาวฮายาทางตะวันตกเฉียงเหนือเคยต้มเมล็ดโรบัสต้าผสมสมุนไพรแล้วเคี้ยวเป็นยากระตุ้น ทั้งใช้เมล็ดเป็นสิ่งแลกเปลี่ยนด้วย ปี 1911 ชาวเยอรมันบังคับให้ปลูกอาราบิก้าในบูโคบา อาราบิก้าราว 70 เปอร์เซ็นต์ โรบัสต้า 30 เปอร์เซ็นต์ เกษตรกรรายย่อยกว่า 90 เปอร์เซ็นต์ และเหนือคิลิมันจาโรเป็นหนึ่งในเก้าเขตหลักของอาราบิก้า",
   "th": "แทนซาเนีย คิลิมันจาโร"
  },
  {
   "alt_m": [
    1200,
    2000
   ],
   "confidence": "documented",
   "emoji": "☕",
   "en": "Colombia",
   "geo": {
    "countries": [
     "Colombia"
    ],
    "lat": 5.07,
    "lon": -75.52,
    "place_en": "Eje Cafetero (Caldas, Quindio, Risaralda)",
    "place_th": "ภูมิภาค Eje Cafetero (Caldas Quindío Risaralda)"
   },
   "harvest_en": "Sep–Jan main · Apr–Jun mitaca",
   "harvest_th": "ก.ย.–ม.ค. หลัก · เม.ย.–มิ.ย. mitaca",
   "id": "colombia",
   "short_en": "Colombia",
   "short_th": "โคลอมเบีย",
   "sources": [
    "https://en.wikipedia.org/wiki/Coffee_production_in_Colombia",
    "https://espressocoffeeguide.com/gourmet-coffee/coffees-of-the-americas/colombian-coffee",
    "https://coffeehunter.com/our-origins/colombia/",
    "https://coffeehunter.com/coffee-seasonality/"
   ],
   "species": [
    "arabica"
   ],
   "summary_en": "The earliest written testimony of coffee in Colombia is from 1730 by Jesuit priest Jose Gumilla; the first recorded commercial production was in 1808, with 100 bags exported from Cucuta. The Coffee Growers Federation (FNC) was founded in 1927 and now represents over 500,000 producers, mostly small family farms. UNESCO listed the Coffee Cultural Landscape in 2011. The fictional Juan Valdez has appeared in adverts since 1958. Two flowerings a year give near year-round supply.",
   "summary_th": "บันทึกเก่าสุดเรื่องกาแฟในโคลอมเบียคือปี 1730 ของบาทหลวงเยซูอิต José Gumilla การผลิตเชิงพาณิชย์ครั้งแรกที่บันทึกไว้คือปี 1808 ส่งออก 100 กระสอบจากกูกูตา สหพันธ์ผู้ปลูกกาแฟ FNC ตั้งปี 1927 ปัจจุบันมีสมาชิกกว่า 500,000 ราย ส่วนใหญ่เป็นฟาร์มครอบครัวเล็ก ปี 2011 UNESCO ขึ้นทะเบียน 'ภูมิทัศน์วัฒนธรรมกาแฟ' เป็นมรดกโลก ตัวละคร Juan Valdez ปรากฏในโฆษณาตั้งแต่ปี 1958 และเนื่องจากมีสองฤดูออกดอก จึงมีผลผลิตเกือบทั้งปี",
   "th": "โคลอมเบีย"
  },
  {
   "alt_m": [
    400,
    1600
   ],
   "confidence": "documented",
   "emoji": "🇧🇷",
   "en": "Brazil",
   "geo": {
    "countries": [
     "Brazil"
    ],
    "lat": -21.5,
    "lon": -45.4,
    "place_en": "Southern Minas Gerais, Brazil",
    "place_th": "ภาคใต้ของรัฐ Minas Gerais บราซิล"
   },
   "harvest_en": "May–Sep",
   "harvest_th": "พ.ค.–ก.ย.",
   "id": "brazil",
   "short_en": "Brazil",
   "short_th": "บราซิล",
   "sources": [
    "https://en.wikipedia.org/wiki/Coffee_production_in_Brazil",
    "https://espressocoffeeguide.com/gourmet-coffee/coffees-of-the-americas/brazil-coffee",
    "https://coffeehunter.com/our-origins/brazil/"
   ],
   "species": [
    "arabica",
    "robusta"
   ],
   "summary_en": "Brazil produces about a third of the world's coffee on some 27,000 sq km, with Minas Gerais alone about half. Most is harvested in the dry season, June to September, in one big crop, and the flat terrain allows mechanised harvesting, which Mercanta says only Brazil uses. The black frost of 1975 pushed growers toward Minas Gerais, and in 1999 Brazil pioneered the Cup of Excellence. Average coffee altitude is about 1,100 m.",
   "summary_th": "บราซิลผลิตราวหนึ่งในสามของกาแฟโลก พื้นที่ราว 27,000 ตร.กม. อยู่ใน Minas Gerais ซึ่งให้ราวครึ่งหนึ่งของประเทศ กาแฟส่วนใหญ่เก็บในฤดูแล้งมิ.ย.–ก.ย. เป็นรอบใหญ่ครั้งเดียว ภูมิประเทศราบทำให้ใช้เครื่องเก็บเกี่ยวได้ ซึ่ง Mercanta ว่าบราซิลเป็นประเทศเดียวที่ใช้ ปี 1975 น้ำค้างแข็งดำทำลายไร่ในภาคใต้ ผู้ปลูกย้ายไป Minas Gerais ปี 1999 บราซิลบุกเบิกการประกวด Cup of Excellence ความสูงเฉลี่ยราว 1,100 ม.",
   "th": "บราซิล"
  },
  {
   "alt_m": [
    1000,
    1800
   ],
   "confidence": "documented",
   "emoji": "🦙",
   "en": "Peru",
   "geo": {
    "countries": [
     "Peru"
    ],
    "lat": -11.1,
    "lon": -75.3,
    "place_en": "Chanchamayo valley, central Peru",
    "place_th": "หุบเขา Chanchamayo เปรูตอนกลาง"
   },
   "harvest_en": "May–Sep (some sources from Mar)",
   "harvest_th": "พ.ค.–ก.ย. (บางแหล่ง เริ่ม มี.ค.)",
   "id": "peru",
   "short_en": "Peru",
   "short_th": "เปรู",
   "sources": [
    "https://en.wikipedia.org/wiki/Coffee_production_in_Peru",
    "https://coffeehunter.com/our-origins/peru/",
    "https://coffeehunter.com/coffee-seasonality/"
   ],
   "species": [
    "arabica"
   ],
   "summary_en": "Coastal Peruvian coffee was long mainly for home use; the first exports, to Germany and England, began in 1887, and the Oroya railway helped open the Chanchamayo valley. About 70% is Typica and 20% Caturra, and smallholders group into cooperatives such as CENFROCAFE in Jaen, with over 80 farm associations. About 75% of the growing area lies at 1,000-1,800 m.",
   "summary_th": "กาแฟชายฝั่งเปรูใช้บริโภคในประเทศเป็นหลักมานาน การส่งออกไปเยอรมนีและอังกฤษเริ่มปี 1887 และทางรถไฟ Oroya ช่วยเปิดหุบเขา Chanchamayo ราว 70 เปอร์เซ็นต์เป็น Typica 20 เปอร์เซ็นต์ Caturra และเกษตรกรรายย่อยรวมกลุ่มเป็นสหกรณ์ เช่น CENFROCAFE ที่ Jaén ซึ่งมีมากกว่า 80 สมาคมฟาร์ม ราว 75 เปอร์เซ็นต์ของพื้นที่ปลูกอยู่ที่สูง 1,000–1,800 ม.",
   "th": "เปรู"
  },
  {
   "alt_m": [
    1200,
    1700
   ],
   "confidence": "disputed",
   "emoji": "🌋",
   "en": "Guatemala",
   "geo": {
    "countries": [
     "Guatemala"
    ],
    "lat": 14.56,
    "lon": -90.73,
    "place_en": "Antigua valley, Guatemala",
    "place_th": "หุบเขา Antigua กัวเตมาลา"
   },
   "harvest_en": "Nov–Apr",
   "harvest_th": "พ.ย.–เม.ย.",
   "id": "guatemala",
   "short_en": "Guatemala",
   "short_th": "กัวเตมาลา",
   "sources": [
    "https://en.wikipedia.org/wiki/Coffee_production_in_Guatemala",
    "https://coffeehunter.com/our-origins/guatemala/",
    "https://espressocoffeeguide.com/gourmet-coffee/coffees-of-the-americas/guatemala-coffee"
   ],
   "species": [
    "arabica"
   ],
   "summary_en": "Jesuit missionaries most likely introduced coffee to Guatemala. In the 19th century liberal governments opened land for coffee, such as the 1873 law declaring some coastal lands baldios to be sold cheaply and Decree 170 of 1877. There are as many as 300 microclimates, and eight regions producing Strictly Hard Bean have been defined, such as Acatenango, grown under dense shade on slopes up to 2,000 m near the Fuego volcano. Wikipedia gives 500-1,500 m, so altitude sources differ.",
   "summary_th": "คาดว่ามิชชันนารีเยซูอิตนำกาแฟเข้ากัวเตมาลา ศตวรรษที่ 19 รัฐเสรีนิยมเปิดที่ดินให้ปลูก เช่นกฎหมายปี 1873 ที่ประกาศที่ดินชายฝั่งบางส่วนเป็น baldíos ขายราคาถูก และ Decree 170 ปี 1877 ปัจจุบันมีไมโครคลิเมตราว 300 แบบ และมีการกำหนด 8 เขตที่ผลิตเมล็ดแข็ง SHB เช่น Acatenango ที่ปลูกใต้ร่มไม้หนาบนเนินสูงถึง 2,000 ม. ใกล้ภูเขาไฟ Fuego ส่วน Wikipedia ให้ไร่อยู่ที่ 500–1,500 ม. จึงมีข้อมูลต่างกัน",
   "th": "กัวเตมาลา"
  },
  {
   "alt_m": [
    1200,
    1700
   ],
   "confidence": "documented",
   "emoji": "🌳",
   "en": "Costa Rica",
   "geo": {
    "countries": [
     "Costa Rica"
    ],
    "lat": 9.65,
    "lon": -84.0,
    "place_en": "Los Santos and Central Valley, Costa Rica",
    "place_th": "เขต Los Santos และ Central Valley คอสตาริกา"
   },
   "harvest_en": "Nov–Mar",
   "harvest_th": "พ.ย.–มี.ค.",
   "id": "costa-rica",
   "short_en": "Costa Rica",
   "short_th": "คอสตาริกา",
   "sources": [
    "https://en.wikipedia.org/wiki/Coffee_production_in_Costa_Rica",
    "https://coffeehunter.com/our-origins/costa-rica/",
    "https://espressocoffeeguide.com/gourmet-coffee/coffees-of-the-americas/costa-rica-coffee"
   ],
   "species": [
    "arabica"
   ],
   "summary_en": "Coffee growing in Costa Rica began in 1779 on the Central Plateau. In the 19th century the government strongly encouraged it by offering plots of land, transforming the colonial economy into organised export production. About 90% of its 50,000 farmers are smallholders. The finest coffee is grown at 1,200-1,700 m in a shorter winter season; lower coffee is of lower quality, per the sources.",
   "summary_th": "การปลูกกาแฟในคอสตาริกาเริ่มปี 1779 ที่ที่ราบสูงกลาง Meseta Central ศตวรรษที่ 19 รัฐบาลส่งเสริมอย่างจริงจังโดยแจกที่ดิน ทำให้เกิดการผลิตเพื่อส่งออกที่เปลี่ยนเศรษฐกิจอาณานิคมของประเทศ ราว 90 เปอร์เซ็นต์ของเกษตรกร 50,000 รายเป็นรายย่อย กาแฟที่ดีที่สุดปลูกที่ 1,200–1,700 ม. ในฤดูหนาวสั้นๆ ส่วนที่ต่ำกว่า 1,200 ม. คุณภาพต่ำกว่าตามแหล่งที่อ่าน",
   "th": "คอสตาริกา"
  },
  {
   "alt_m": [
    1100,
    1650
   ],
   "confidence": "documented",
   "emoji": "🌽",
   "en": "Honduras",
   "geo": {
    "countries": [
     "Honduras"
    ],
    "lat": 14.15,
    "lon": -88.03,
    "place_en": "Marcala-Montecillos, Honduras",
    "place_th": "เขต Marcala-Montecillos ฮอนดูรัส"
   },
   "harvest_en": "Nov–Apr",
   "harvest_th": "พ.ย.–เม.ย.",
   "id": "honduras",
   "short_en": "Honduras",
   "short_th": "ฮอนดูรัส",
   "sources": [
    "https://en.wikipedia.org/wiki/Coffee_production_in_Honduras",
    "https://coffeehunter.com/our-origins/honduras/",
    "https://espressocoffeeguide.com/gourmet-coffee/coffees-of-the-americas/honduras-coffee"
   ],
   "species": [
    "arabica"
   ],
   "summary_en": "In the 19th century Honduran coffee was in its infancy; soil and climate matched Guatemala's but transport to the coast was lacking. In 1894 output was about 20,000 quintals, of which only 10% was exported. Today there are six regions: Copan, Opalaca, Montecillos, Comayagua, El Paraiso and Agalta. Over 95% of farmers rely on family labour, unusual in Central America where farmers are ageing. Sources give 1,000-1,650 m.",
   "summary_th": "ศตวรรษที่ 19 กาแฟฮอนดูรัสยังอยู่ในช่วงเริ่มต้น แม้ดินและอากาศคล้ายกัวเตมาลาแต่ขาดถนนและท่าเรือ ปี 1894 ผลผลิตราว 20,000 quintal ส่งออกเพียง 10 เปอร์เซ็นต์ ปัจจุบันมี 6 เขต ได้แก่ Copán Opalaca Montecillos Comayagua El Paraíso และ Agalta เกษตรกรกว่า 95 เปอร์เซ็นต์ใช้แรงงานครอบครัวเกือบทั้งหมด ซึ่งไม่ธรรมดาในอเมริกากลางที่ประชากรเกษตรกรสูงวัย ความสูงต่างกันตามแหล่ง 1,000–1,650 ม.",
   "th": "ฮอนดูรัส"
  },
  {
   "alt_m": [
    1200,
    1500
   ],
   "confidence": "disputed",
   "emoji": "🌺",
   "en": "El Salvador",
   "geo": {
    "countries": [
     "El Salvador"
    ],
    "lat": 13.85,
    "lon": -89.8,
    "place_en": "Apaneca-Ilamatepec range, western El Salvador",
    "place_th": "เทือกเขา Apaneca-Ilamatepec ทางตะวันตกของเอลซัลวาดอร์"
   },
   "harvest_en": "Nov–Mar",
   "harvest_th": "พ.ย.–มี.ค.",
   "id": "el-salvador",
   "short_en": "El Salvador",
   "short_th": "เอลซัลวาดอร์",
   "sources": [
    "https://en.wikipedia.org/wiki/Coffee_production_in_El_Salvador",
    "https://coffeehunter.com/our-origins/el-salvador/",
    "https://espressocoffeeguide.com/gourmet-coffee/coffees-of-the-americas/el-salvador-coffee"
   ],
   "species": [
    "arabica"
   ],
   "summary_en": "El Salvador first grew coffee for home use in the early 19th century; by mid-century the government favoured it with tax breaks, military-service exemptions for workers and no export duties for new producers. By 1880 it was nearly the sole export crop. Coffee needs a certain altitude, unlike indigo. PROCAFE recognises seven regions that differ mainly in altitude and flavour. In the 1984-85 harvest guerrillas demanded a 'war tax' from eastern plantations. Regional altitudes span 500-2,365 m.",
   "summary_th": "เอลซัลวาดอร์ปลูกกาแฟใช้เองในต้นศตวรรษที่ 19 ถึงกลางศตวรรษ รัฐบาลจึงสนับสนุนด้วยการลดภาษี ยกเว้นเกณฑ์ทหารให้คนงาน และยกเลิกภาษีส่งออก ปี 1880 กาแฟแทบเป็นสินค้าส่งออกเดียว กาแฟโตดีเฉพาะระดับความสูงหนึ่ง ต่างจากคราม สถาบัน PROCAFÉ แบ่ง 7 เขต แต่ละเขตต่างกันที่ความสูงและรส ช่วงสงครามกลางเมืองปี 1984–85 กองโจรเรียก 'ภาษีสงคราม' จากไร่ทางตะวันออก ความสูงตามเขตกว้างมาก 500–2,365 ม.",
   "th": "เอลซัลวาดอร์"
  },
  {
   "alt_m": [
    1000,
    1600
   ],
   "confidence": "disputed",
   "emoji": "💎",
   "en": "Panama · Boquete",
   "geo": {
    "countries": [
     "Panama"
    ],
    "lat": 8.78,
    "lon": -82.43,
    "place_en": "Boquete valley, Chiriqui, Panama",
    "place_th": "หุบเขา Boquete เขต Chiriquí ปานามา"
   },
   "harvest_en": "Nov–Mar",
   "harvest_th": "พ.ย.–มี.ค.",
   "id": "panama",
   "short_en": "Boquete",
   "short_th": "โบเกเต",
   "sources": [
    "https://en.wikipedia.org/wiki/Coffee_production_in_Panama",
    "https://coffeehunter.com/our-origins/panama/",
    "https://espressocoffeeguide.com/gourmet-coffee/coffees-of-the-americas/panama-coffee"
   ],
   "species": [
    "arabica"
   ],
   "summary_en": "Coffee was grown in the Boquete valley by the early 20th century, and Boquete is considered the best region. The Geisha variety arrived via Tanzania and Costa Rica in the 1960s, but its outstanding profile was only recognised in 2004; in 2019 one pound of Geisha sold for $1,029 at auction. Altitude figures differ widely: 700-1,070 m (Wikipedia), 1,000-1,600 m (Mercanta), 1,200-2,000 m (another guide).",
   "summary_th": "ปานามามีการปลูกกาแฟในหุบเขา Boquete ตั้งแต่ต้นศตวรรษที่ 20 และ Boquete ถือเป็นแหล่งที่ดีที่สุด พันธุ์ Geisha มาถึงปานามาทางแทนซาเนียและคอสตาริกาในทศวรรษ 1960 แต่รสโดดเด่นของมันถูกค้นพบจริงปี 2004 และปี 2019 กาแฟ Geisha หนึ่งปอนด์ขายประมูลได้ 1,029 ดอลลาร์ ตัวเลขความสูงต่างกันมาก (700–1,070 ม. ตาม Wikipedia, 1,000–1,600 ม. ตาม Mercanta, 1,200–2,000 ม. ตามคู่มืออื่น)",
   "th": "ปานามา โบเกเต"
  },
  {
   "alt_m": [
    330,
    1600
   ],
   "confidence": "disputed",
   "emoji": "🌶️",
   "en": "Mexico · Chiapas",
   "geo": {
    "countries": [
     "Mexico"
    ],
    "lat": 16.2,
    "lon": -92.0,
    "place_en": "Chiapas state, southern Mexico",
    "place_th": "รัฐ Chiapas ทางใต้ของเม็กซิโก"
   },
   "harvest_en": "Nov–Mar",
   "harvest_th": "พ.ย.–มี.ค.",
   "id": "mexico",
   "short_en": "Chiapas",
   "short_th": "เชียปัส",
   "sources": [
    "https://en.wikipedia.org/wiki/Coffee_production_in_Mexico",
    "https://coffeehunter.com/our-origins/mexico/",
    "https://espressocoffeeguide.com/gourmet-coffee/coffees-of-the-americas/mexican-coffee"
   ],
   "species": [
    "arabica"
   ],
   "summary_en": "Coffee reached Veracruz in the late 18th century and Chiapas in the late 19th century, which became the main growing region. In 1989 the state dismantled INMECAFE, which had controlled production since the 1970s, leaving smallholders (mostly 10 ha or fewer) exposed to price volatility. In 1982 there were 497,456 ha under coffee, and in the 1970s-80s it sustained over two million people. Our altitude range comes only from Veracruz districts we could find, so it is an estimate.",
   "summary_th": "กาแฟเข้าสู่ Veracruz ปลายศตวรรษที่ 18 และเข้าสู่ Chiapas ปลายศตวรรษที่ 19 ซึ่งต่อมาเป็นเขตปลูกหลักของประเทศ ปี 1989 รัฐยุบ INMECAFE หน่วยงานที่ควบคุมการผลิตมาตั้งแต่ทศวรรษ 1970 ทำให้เกษตรกรรายย่อย (ส่วนใหญ่มีไม่เกิน 10 เฮกตาร์) ต้องเผชิญราคาผันผวนโดยไม่มีตาข่ายรองรับ ปี 1982 มีพื้นที่ปลูก 497,456 เฮกตาร์ ช่วง 1970–80 กาแฟเลี้ยงชีพกว่าสองล้านคน ตัวเลขความสูงของเราเป็นเพียงอำเภอใน Veracruz เท่าที่หาได้ จึงเป็นค่าประมาณ",
   "th": "เม็กซิโก เชียปัส"
  },
  {
   "alt_m": [
    1110,
    1600
   ],
   "confidence": "documented",
   "emoji": "🦧",
   "en": "Indonesia · Sumatra",
   "geo": {
    "countries": [
     "Indonesia"
    ],
    "lat": 4.63,
    "lon": 96.85,
    "place_en": "Gayo highlands around Takengon, northern Sumatra",
    "place_th": "ที่ราบสูง Gayo รอบเมือง Takengon เกาะสุมาตราเหนือ"
   },
   "harvest_en": "May–Sep",
   "harvest_th": "พ.ค.–ก.ย.",
   "id": "sumatra",
   "short_en": "Sumatra",
   "short_th": "สุมาตรา",
   "sources": [
    "https://en.wikipedia.org/wiki/Coffee_production_in_Indonesia",
    "https://en.wikipedia.org/wiki/Mandheling",
    "https://coffeehunter.com/our-origins/indonesia/",
    "https://coffeehunter.com/coffee-seasonality/"
   ],
   "species": [
    "arabica"
   ],
   "summary_en": "In northern Sumatra coffee was first grown near Lake Toba in 1888 and in the Gayo highlands near Lake Laut Tawar in 1924. The name Mandheling comes from the Mandailing people of the Tapanuli region and is a trade name, not a district. The traditional method is Giling Basah (wet hulling): growers pulp at the farm and dry briefly before hulling. Gayo coffee is grown by smallholders under shade trees and is registered as a Geographical Indication in Indonesia, the EU and the UK.",
   "summary_th": "ในสุมาตราเหนือ มีการปลูกกาแฟใกล้ทะเลสาบ Toba ครั้งแรกปี 1888 และที่ที่สูง Gayo ใกล้ทะเลสาบ Laut Tawar ในปี 1924 ชื่อ Mandheling มาจากชนชาติ Mandailing แห่งแถบ Tapanuli และเป็นชื่อการค้า ไม่ใช่ชื่อเขต วิธีดั้งเดิมคือ Giling Basah (wet hulling) ที่เกษตรกรปอกเปลือกที่ฟาร์มและตากสั้นๆ ก่อนกะเทาะ กาแฟ Gayo ปลูกใต้ร่มไม้โดยเกษตรกรรายย่อยและขึ้นทะเบียนสถานที่ภูมิศาสตร์ (GI) ในอินโดนีเซีย สหภาพยุโรป และสหราชอาณาจักร",
   "th": "อินโดนีเซีย สุมาตรา"
  },
  {
   "alt_m": [
    1370,
    1400
   ],
   "confidence": "documented",
   "emoji": "🌋",
   "en": "Indonesia · Java",
   "geo": {
    "countries": [
     "Indonesia"
    ],
    "lat": -8.06,
    "lon": 114.24,
    "place_en": "Ijen Plateau, East Java",
    "place_th": "ที่ราบสูง Ijen ชวาตะวันออก"
   },
   "harvest_en": "May–Sep",
   "harvest_th": "พ.ค.–ก.ย.",
   "id": "java",
   "short_en": "Java",
   "short_th": "ชวา",
   "sources": [
    "https://en.wikipedia.org/wiki/Coffee_production_in_Indonesia",
    "https://en.wikipedia.org/wiki/Java_coffee",
    "https://coffeehunter.com/our-origins/indonesia/"
   ],
   "species": [
    "arabica",
    "robusta"
   ],
   "summary_en": "In the late 1800s Dutch colonists established large plantations on the Ijen Plateau in East Java; the five largest estates (Blawan, Jampit, Pancoer, Kayumas, Tugosari) cover over 4,000 hectares. In 1876 coffee rust (Hemileia vastatrix) wiped out most Arabica Typica across Indonesia, and Robusta was introduced to East Java in 1900 as a substitute. The Ijen estates use the wet process with quality control. Altitude figures are 'more than 1,400 m' (Wikipedia) and about 1,370 m (Mercanta).",
   "summary_th": "ปลายศตวรรษที่ 19 ชาวดัตช์ตั้งไร่ใหญ่บนที่ราบสูง Ijen ในชวาตะวันออก ห้าไร่ใหญ่ได้แก่ Blawan Jampit Pancoer Kayumas และ Tugosari รวมกว่า 4,000 เฮกตาร์ ปี 1876 โรคราสนิมกาแฟ Hemileia vastatrix กวาดล้างอาราบิก้า Typica ไปเกือบหมดทั่วอินโดนีเซีย ปี 1900 จึงนำโรบัสต้าเข้าชวาตะวันออกแทน ไร่ที่ Ijen ใช้กรรมวิธีล้างพร้อมควบคุมคุณภาพ ความสูงที่ได้มาคือ 'มากกว่า 1,400 ม.' (Wikipedia) และราว 1,370 ม. (Mercanta)",
   "th": "อินโดนีเซีย ชวา"
  },
  {
   "alt_m": [
    1400,
    1800
   ],
   "confidence": "disputed",
   "emoji": "🛖",
   "en": "Indonesia · Sulawesi Toraja",
   "geo": {
    "countries": [
     "Indonesia"
    ],
    "lat": -3.05,
    "lon": 119.8,
    "place_en": "Toraja and Enrekang highlands, South Sulawesi",
    "place_th": "ที่ราบสูง Toraja และ Enrekang เกาะสุลาเวสีใต้"
   },
   "harvest_en": "Jul–Sep (some sources Jun–Dec)",
   "harvest_th": "ก.ค.–ก.ย. (บางแหล่ง มิ.ย.–ธ.ค.)",
   "id": "toraja",
   "short_en": "Toraja",
   "short_th": "โทราจา",
   "sources": [
    "https://en.wikipedia.org/wiki/Coffee_production_in_Indonesia",
    "https://espressocoffeeguide.com/gourmet-coffee/asian-indonesian-and-pacific-coffees/indonesia-coffee/sulawesi-coffee",
    "https://quantumroasters.co.uk/a/blog/post/sulawesi-indonesia"
   ],
   "species": [
    "arabica"
   ],
   "summary_en": "The main high-altitude Arabica region of Sulawesi is the Toraja highlands and the Enrekang district to the south, traded through the town of Kalosi, which became a well-known specialty brand. Under the Dutch the coffee was sold as Kalossi, after the market. Mamasa and Gowa also produce but are less known; most coffee is smallholder grown. Sources give different altitudes (1,100-1,800 m and 1,400-1,900 m) and seasons, so we use the overlap and mark it disputed.",
   "summary_th": "เขตหลักของอาราบิก้าที่สูงบนเกาะสุลาเวสีคือที่ราบสูง Toraja และอำเภอ Enrekang ทางใต้ ซึ่งซื้อขายกันผ่านเมือง Kalosi จนกลายเป็นแบรนด์กาแฟพิเศษ ยุคดัตช์ใช้ชื่อกาแฟนี้ตามตลาด Kalossi ส่วนเขต Mamasa และ Gowa ก็ปลูกแต่มีชื่อน้อยกว่า ส่วนใหญ่ปลูกโดยเกษตรกรรายย่อย แหล่งต่างๆ ให้ความสูงต่างกัน (1,100–1,800 ม. และ 1,400–1,900 ม.) และฤดูเก็บต่างกัน เราจึงใช้ช่วงที่ซ้อนกันและทำเครื่องหมาย disputed",
   "th": "อินโดนีเซีย สุลาเวสี โทราจา"
  },
  {
   "alt_m": [
    1000,
    2400
   ],
   "confidence": "disputed",
   "emoji": "🏜️",
   "en": "Yemen (Mocha)",
   "geo": {
    "countries": [
     "Yemen"
    ],
    "lat": 15.2,
    "lon": 43.6,
    "place_en": "Haraz mountains, western Yemen",
    "place_th": "เทือกเขา Haraz ทางตะวันตกของเยเมน"
   },
   "harvest_en": "Summer and winter harvests (months not found)",
   "harvest_th": "ฤดูร้อนและฤดูหนาว (ไม่พบเดือนแน่ชัด)",
   "id": "yemen",
   "short_en": "Yemen",
   "short_th": "เยเมน",
   "sources": [
    "https://library.sweetmarias.com/wp-content/uploads/2021/05/Yemeni-Green-Coffee-Sector-Information.pdf",
    "https://espressocoffeeguide.com/gourmet-coffee/arabian-and-african-coffees/yemen-coffee",
    "https://en.wikipedia.org/wiki/Yemeni_coffee"
   ],
   "species": [
    "arabica"
   ],
   "summary_en": "Yemeni coffee grows on mountain terraces and in narrow valleys at roughly 1,000 to 2,400 m above the Tihama plain, the fields looking as if hung on the slopes. It was exported through the port of Mocha, so the beans were called 'Mocha'. Most cherries are dried whole on rooftops. An industry sheet puts the area at about 34,497 hectares with around one million people involved. Altitude figures differ between sources, and exact harvest months were not found.",
   "summary_th": "กาแฟเยเมนปลูกบนขั้นบันไดภูเขาและหุบเขาแคบ ที่สูงตั้งแต่ราว 1,000 ถึง 2,400 ม. เหนือที่ราบ Tihama ทุ่งกาแฟเหมือนแขวนอยู่ตามไหล่เขา เมื่อก่อนส่งออกทางท่าเรือ Mocha จนเมล็ดถูกเรียกว่า 'Mocha' ตามชื่อท่า เชอร์รีส่วนใหญ่ตากทั้งผลบนดาดฟ้า เอกสารอุตสาหกรรมระบุว่าพื้นที่ปลูกราว 34,497 เฮกตาร์ และมีผู้เกี่ยวข้องราวหนึ่งล้านคน ตัวเลขความสูงจากแหล่งต่างๆ ไม่ตรงกัน เดือนเก็บเกี่ยวที่แน่นอนหาไม่พบ",
   "th": "เยเมน (มอคค่า)"
  },
  {
   "alt_m": [
    700,
    1500
   ],
   "confidence": "documented",
   "emoji": "🌬️",
   "en": "India · Monsooned Malabar",
   "geo": {
    "countries": [
     "India"
    ],
    "lat": 12.9,
    "lon": 75.2,
    "place_en": "Malabar coast, Karnataka and Kerala, India",
    "place_th": "ชายฝั่งมาลาบาร์ รัฐกรณาฏกะและเกรละ อินเดีย"
   },
   "harvest_en": "Pick Nov–Feb · monsoon Jun–Sep",
   "harvest_th": "ปลูก พ.ย.–ก.พ. · ลมมรสุม มิ.ย.–ก.ย.",
   "id": "india-malabar",
   "short_en": "Monsooned Malabar",
   "short_th": "มอนซูนมาลาบาร์",
   "sources": [
    "https://en.wikipedia.org/wiki/Monsooned_Malabar",
    "https://en.wikipedia.org/wiki/Coffee_production_in_India",
    "https://coffeehunter.com/our-origins/india/",
    "https://coffeehunter.com/coffee-seasonality/"
   ],
   "species": [
    "arabica"
   ],
   "summary_en": "Under British rule raw coffee shipped to Europe in wooden vessels spent almost six months sailing around the Cape of Good Hope, where humidity and sea air turned the beans pale yellow. When faster ships kept beans fresh they lacked that character, so a process was devised to recreate it. Sun-dried, graded AA and A, the beans wait in warehouses, then are exposed to monsoon winds for about 12-16 weeks from June to September, raked and turned until they swell and turn pale gold. It holds Indian GI status.",
   "summary_th": "ยุคอังกฤษ เมล็ดกาแฟดิบถูกส่งไปยุโรปด้วยเรือไม้ใช้เวลาเกือบหกเดือนอ้อมแหลมกู๊ดโฮป ความชื้นและอากาศทะเลทำให้เมล็ดจากเขียวเป็นเหลืองซีด เมื่อเรือเร็วขึ้นเมล็ดกลับสดจนขาดลักษณะเดิม จึงมีการสร้างกรรมวิธีเลียนแบบ เมล็ดตากแห้งและคัดเกรด AA กับ A เก็บในโกดังรอมรสุม แล้วเปิดรับลมมรสุมราว 12–16 สัปดาห์ ตั้งแต่มิ.ย.–ก.ย. คอยพลิกเกลี่ยเป็นระยะ จนเมล็ดพองใหญ่และสีทองซีด ได้รับสถานะ GI ของอินเดีย ส่วนต้นกาแฟอินเดียเริ่มจากตำนาน Baba Budan",
   "th": "อินเดีย Monsooned Malabar"
  },
  {
   "alt_m": [
    914,
    1676
   ],
   "confidence": "documented",
   "emoji": "🏝️",
   "en": "Jamaica Blue Mountain",
   "geo": {
    "countries": [
     "Jamaica"
    ],
    "lat": 18.05,
    "lon": -76.65,
    "place_en": "Blue Mountains, eastern Jamaica",
    "place_th": "เทือกเขา Blue Mountains ทางตะวันออกของจาเมกา"
   },
   "harvest_en": "mid-Aug–May",
   "harvest_th": "กลางส.ค.–พ.ค.",
   "id": "jamaica",
   "short_en": "Blue Mountain",
   "short_th": "บลูเมาน์เทน",
   "sources": [
    "https://en.wikipedia.org/wiki/Jamaican_Blue_Mountain_Coffee",
    "https://espressocoffeeguide.com/gourmet-coffee/coffees-of-the-americas/jamaica-coffee",
    "https://rocksteadycoffee.com/pages/harvest"
   ],
   "species": [
    "arabica"
   ],
   "summary_en": "Coffee came to Jamaica in 1728 as Typica. The Blue Mountains rise to 2,256 m with a cool, misty, high-rainfall climate. The Coffee Industry Regulation Act says Blue Mountain coffee must come from the parishes of St Andrew, St Thomas, Portland and St Mary and be certified by the state authority. Over 80% is exported to Japan, a relationship that began with the shipment of 9 January 1967, now marked as Blue Mountain Coffee Day.",
   "summary_th": "กาแฟเข้าจาเมกาปี 1728 เป็นพันธุ์ Typica เทือกเขา Blue Mountains สูงถึง 2,256 ม. อากาศเย็นชื้นมีหมอก ฝนมาก กฎหมาย Coffee Industry Regulation Act กำหนดว่ากาแฟที่ติดฉลาก Blue Mountain ต้องมาจากเขตตำบล St Andrew St Thomas Portland และ St Mary และได้รับการรับรองจากหน่วยงานของรัฐ เกินกว่า 80 เปอร์เซ็นต์ส่งออกไปญี่ปุ่น ซึ่งเริ่มจากการส่งออกที่ท่า Kingston วันที่ 9 มกราคม 1967 และเป็นรากของวัน Blue Mountain Coffee Day",
   "th": "จาเมกา บลูเมาน์เทน"
  },
  {
   "alt_m": [
    152,
    975
   ],
   "confidence": "documented",
   "emoji": "🌺",
   "en": "Hawaii · Kona",
   "geo": {
    "countries": [
     "United States of America"
    ],
    "lat": 19.62,
    "lon": -155.93,
    "place_en": "Kona district, Big Island of Hawaii, Hualalai and Mauna Loa slopes",
    "place_th": "เขต Kona เกาะฮาวายใหญ่ ภูเขา Hualalai และ Mauna Loa"
   },
   "harvest_en": "Aug–Jan",
   "harvest_th": "ส.ค.–ม.ค.",
   "id": "kona",
   "short_en": "Kona",
   "short_th": "โคนา",
   "sources": [
    "https://en.wikipedia.org/wiki/Kona_coffee",
    "https://espressocoffeeguide.com/gourmet-coffee/asian-indonesian-and-pacific-coffees/hawaii-coffee"
   ],
   "species": [
    "arabica"
   ],
   "summary_en": "Reverend Samuel Ruggles brought coffee to the Kona district in 1828 from Brazilian cuttings, and the English merchant Henry Nicholas Greenwell later helped build the Kona brand. The belt runs along Route 190 at 500-3,200 feet (about 152-975 m) with about 800 farms, mostly under 5 acres. A Liberica rootstock found nematode-resistant in 2001 is grafted with the Guatemala variety as 'Fukunaga'. Hawaii law lets 'Kona blend' labels hold only about 10% Kona.",
   "summary_th": "บาทหลวง Samuel Ruggles นำต้นกาแฟมาเขต Kona ปี 1828 จากกิ่งตอนของบราซิล และพ่อค้าอังกฤษ Henry Nicholas Greenwell ช่วยสร้างแบรนด์ Kona ต่อมา แถบกาแฟยาวตามเส้นทาง 190 ที่ระดับ 500–3,200 ฟุต (ราว 152–975 ม.) ฟาร์มราว 800 แห่ง ส่วนใหญ่เล็กกว่า 5 เอเคอร์ ปี 2001 พบว่าต้นตอ Liberica ทนไส้เดือนฝอย ปัจจุบันต่อกับพันธุ์ Guatemala เป็น 'Fukunaga' กฎหมายฮาวายอนุญาตให้ฉลาก 'Kona blend' มี Kona เพียงราว 10 เปอร์เซ็นต์",
   "th": "ฮาวาย โคนา"
  },
  {
   "alt_m": [
    500,
    1000
   ],
   "confidence": "documented",
   "emoji": "🛵",
   "en": "Vietnam · Central Highlands",
   "geo": {
    "countries": [
     "Vietnam"
    ],
    "lat": 12.67,
    "lon": 108.05,
    "place_en": "Dak Lak plateau (Buon Ma Thuot), Vietnam",
    "place_th": "ที่ราบสูง Dak Lak (Buôn Ma Thuột) เวียดนาม"
   },
   "harvest_en": "Oct–Feb (Robusta)",
   "harvest_th": "ต.ค.–ก.พ. (โรบัสต้า)",
   "id": "vietnam",
   "short_en": "Central Highlands",
   "short_th": "ที่ราบสูงตอนกลาง",
   "sources": [
    "https://en.wikipedia.org/wiki/Coffee_production_in_Vietnam",
    "https://en.wikipedia.org/wiki/Central_Highlands_(Vietnam)",
    "https://coffeehunter.com/our-origins/vietnam/",
    "https://coffeehunter.com/coffee-seasonality/"
   ],
   "species": [
    "robusta",
    "arabica"
   ],
   "summary_en": "The Central Highlands hold about 60% of Vietnam's basalt soil, and coffee is the region's most important industrial crop, over 290,000 hectares. The French opened Dak Lak production in the 1920s; the Vietnam War then disrupted the Buon Ma Thuot area and agriculture was collectivised. After the 1986 Doi Moi reforms output surged, and in 1999 Vietnam overtook Colombia as second-largest producer. Robusta is 97% of output. The individual plateaus sit at about 500-1,000 m.",
   "summary_th": "ที่ราบสูงตอนกลางมีดินบะซอลต์แดงคิดเป็นราว 60 เปอร์เซ็นต์ของดินบะซอลต์ทั้งประเทศ กาแฟเป็นพืชอุตสาหกรรมสำคัญที่สุด พื้นที่ปลูกกว่า 290,000 เฮกตาร์ ฝรั่งเศสเปิดเขตปลูกใน Dak Lak ช่วงทศวรรษ 1920 ต่อมาสงครามเวียดนามกระทบพื้นที่ Buôn Ma Thuột จากนั้นรัฐรวมเกษตรเป็นของส่วนรวม หลังการปฏิรูป Doi Moi ปี 1986 ผลผลิตพุ่ง ปี 1999 เวียดนามแซงโคลอมเบียเป็นอันดับสอง โรบัสต้าคิดเป็น 97 เปอร์เซ็นต์ของผลผลิต ที่ราบสูงแต่ละแห่งสูงราว 500–1,000 ม.",
   "th": "เวียดนาม ที่ราบสูงตอนกลาง"
  },
  {
   "alt_m": [
    1000,
    1600
   ],
   "confidence": "documented",
   "emoji": "👑",
   "en": "Northern Thailand (Doi Chang, Doi Tung)",
   "geo": {
    "countries": [
     "Thailand"
    ],
    "lat": 20.0,
    "lon": 99.7,
    "place_en": "Northern highlands, Chiang Rai",
    "place_th": "เทือกเขาทางเหนือ จ.เชียงราย"
   },
   "harvest_en": "Nov–Mar",
   "harvest_th": "พ.ย.–มี.ค.",
   "id": "thailand-north",
   "short_en": "Doi Chang · Doi Tung",
   "short_th": "ดอยช้าง · ดอยตุง",
   "sources": [
    "https://en.wikipedia.org/wiki/Coffee_production_in_Thailand",
    "https://en.wikipedia.org/wiki/Doi_Tung",
    "https://www.motherearthgardener.com/plant-profiles/thailands-coffee-crop-ze0z1811zgsch/"
   ],
   "species": [
    "arabica"
   ],
   "summary_en": "In the 1970s King Bhumibol launched coffee projects in the north to give communities a cash crop instead of opium. Thailand became an exporter in 1976. Doi Tung has about 15 sq km of coffee, around 3.5 million trees, with almost half the population farming coffee, and the EU granted Doi Tung and Doi Chang PDO status in 2015. The altitude here comes from one source (The World Atlas of Coffee); Wikipedia says 800-1,200 m suits organic coffee.",
   "summary_th": "ทศวรรษ 1970 พระบาทสมเด็จพระปรมินทรมหาภูมิพลอดุลยเดชทรงริเริ่มโครงการกาแฟภาคเหนือเพื่อให้ชุมชนมีพืชเศรษฐกิจแทนการปลูกฝิ่น ไทยเริ่มส่งออกกาแฟปี 1976 ที่ดอยตุง มีสวนกาแฟราว 15 ตร.กม. ราว 3.5 ล้านต้น เกือบครึ่งของประชากรทำกาแฟ และสหภาพยุโรปให้สถานะ PDO แก่กาแฟดอยตุงกับดอยช้างปี 2015 ความสูงในตารางมาจากตำราเดียว (World Atlas of Coffee) ส่วน Wikipedia ว่าที่สูง 800–1,200 ม. เหมาะกับกาแฟอินทรีย์",
   "th": "ไทย ภาคเหนือ (ดอยช้าง ดอยตุง)"
  },
  {
   "alt_m": [
    80,
    490
   ],
   "confidence": "disputed",
   "emoji": "🥥",
   "en": "Southern Thai Robusta (Chumphon, Ranong)",
   "geo": {
    "countries": [
     "Thailand"
    ],
    "lat": 10.8,
    "lon": 99.2,
    "place_en": "Tha Sae district, Chumphon",
    "place_th": "อำเภอท่าแซะ จ.ชุมพร"
   },
   "harvest_en": "Dec–Jan (some sources to Feb)",
   "harvest_th": "ธ.ค.–ม.ค. (บางแหล่ง ถึงก.พ.)",
   "id": "thailand-robusta",
   "short_en": "Chumphon · Ranong",
   "short_th": "ชุมพร · ระนอง",
   "sources": [
    "https://en.wikipedia.org/wiki/Coffee_production_in_Thailand",
    "https://en.wikipedia.org/wiki/Chumphon_province",
    "https://arccjournals.com/journal/indian-journal-of-agricultural-research/AF-865",
    "https://www.motherearthgardener.com/plant-profiles/thailands-coffee-crop-ze0z1811zgsch/"
   ],
   "species": [
    "robusta"
   ],
   "summary_en": "Southern Thailand grows mainly Robusta, in Chumphon, Surat Thani, Nakhon Si Thammarat, Krabi, Phang Nga and Ranong. Wikipedia reports about 80,000 tons of southern Robusta, roughly a quarter consumed domestically, and says Chumphon alone is about 60% of national coffee. A study of plantations in four provinces measured altitudes of only 82-483 m, whereas The World Atlas of Coffee gives 800-1,200 m; they conflict and we chose the measured values.",
   "summary_th": "ภาคใต้ของไทยปลูกโรบัสต้าเป็นหลัก ในจังหวัดชุมพร สุราษฎร์ธานี นครศรีธรรมราช กระบี่ พังงา และระนอง Wikipedia ระบุว่าโรบัสต้าจากภาคใต้ราว 80,000 ตัน ซึ่งราวหนึ่งในสี่ถูกบริโภคในประเทศ และจังหวัดชุมพรมีสัดส่วนราว 60 เปอร์เซ็นต์ของกาแฟทั้งประเทศ งานวิจัยตรวจแปลงใน 4 จังหวัดพบความสูงเพียง 82–483 ม. ขณะที่ตำรา World Atlas of Coffee ให้ 800–1,200 ม. จึงขัดกันและเราเลือกค่าที่วัดจริง",
   "th": "ไทย โรบัสต้าภาคใต้ (ชุมพร ระนอง)"
  },
  {
   "alt_m": [
    800,
    1350
   ],
   "confidence": "documented",
   "emoji": "🐘",
   "en": "Laos · Bolaven Plateau",
   "geo": {
    "countries": [
     "Laos"
    ],
    "lat": 15.1,
    "lon": 106.2,
    "place_en": "Bolaven Plateau, southern Laos",
    "place_th": "ที่ราบสูง Bolaven ภาคใต้ของลาว"
   },
   "harvest_en": "Nov–Jan (Arabica) · Feb–Mar (Robusta)",
   "harvest_th": "พ.ย.–ม.ค. (อาราบิก้า) · ก.พ.–มี.ค. (โรบัสต้า)",
   "id": "laos",
   "short_en": "Bolaven",
   "short_th": "โบลาเวน",
   "sources": [
    "https://en.wikipedia.org/wiki/Coffee_production_in_Laos",
    "https://en.wikipedia.org/wiki/Bolaven_Plateau",
    "https://rove.me/to/laos/coffee-harvest"
   ],
   "species": [
    "arabica",
    "robusta"
   ],
   "summary_en": "The French brought coffee plants to Laos around 1915, first trying the north before finding the south ideal thanks to mineral-rich volcanic soil. About 95% of Lao coffee is harvested on the Bolaven Plateau, at roughly 1,000-1,350 m. Coffee is the fifth largest export, about 20,000 tons a year of which 5,000 are Arabica, and the government encourages more Arabica because it sells higher. Output fell during the war years and has since recovered.",
   "summary_th": "ฝรั่งเศสนำต้นกาแฟมาลาวราวปี 1915 ลองปลูกทางเหนือก่อน แล้วพบว่าภาคใต้เหมาะที่สุดเพราะดินภูเขาไฟอุดมแร่ธาตุ ราว 95 เปอร์เซ็นต์ของกาแฟลาวมาจากที่ราบสูง Bolaven ซึ่งสูงราว 1,000–1,350 ม. กาแฟเป็นสินค้าส่งออกอันดับห้า ผลผลิตราว 20,000 ตันต่อปี เป็นอาราบิก้า 5,000 ตัน รัฐบาลส่งเสริมให้เกษตรกรปลูกอาราบิก้ามากขึ้นเพราะขายได้ราคาดีกว่า การผลิตลดลงในช่วงสงครามแล้วกลับมาฟื้นตัว",
   "th": "ลาว ที่ราบสูงโบลาเวน"
  }
 ],
 "tr": {
  "de": {
   "edges": {
    "amsterdam>paris-jardin": {
     "how": "Niederländische Vertreter überreichten den Franzosen die Pflanze. Das genaue Jahr wird in der von uns gelesenen Quelle nicht genannt (der Frieden von Utrecht datiert von 1713). Die Landlinie ist ungefähr.",
     "src": "8e46c238"
    },
    "cairo-mamluk>istanbul-1554": {
     "how": "Kaufleute aus Aleppo und Damaskus eröffneten 1554 das erste Kaffeehaus Istanbuls. Die Zwischenpunkte sind die Heimatstädte der Kaufleute, keine bestätigte Reiseroute.",
     "src": "d670b8cd"
    },
    "cairo-mamluk>venice": {
     "how": "Venedigs Handel mit Ägypten und dem Orient brachte den Kaffee nach Venedig. Die Seelinie ist eine ungefähre Route.",
     "src": "5f3de72c"
    },
    "ethiopia-kaldi>yemen-mocha": {
     "how": "Kein Dokument nennt die Route oder das genaue Jahr. Die von uns gelesenen Quellen sagen nur, dass der früheste glaubwürdige Beleg für das Trinken aus dem Jemen Mitte des 15. Jahrhunderts stammt.",
     "src": "c37cfef6"
    },
    "india-baba-budan>java-batavia": {
     "how": "Wikipedias Seite zu Java-Kaffee sagt, der niederländische Gouverneur in Malabar habe Setzlinge aus dem Jemen nach Batavia geschickt, während die Seite zur Geschichte des Kaffees sagt, Witsen habe gedrängt, Pflanzen direkt aus Mokka zu holen. Die Berichte weichen voneinander ab, daher ist diese Verbindung umstritten.",
     "src": "1a3d6a6f"
    },
    "istanbul-1554>london-oxford": {
     "how": "Daniel Edwards, ein Händler für türkische Waren, importierte den Kaffee für Londons erstes Kaffeehaus. Dies ist nur eine Ideenlinie; für die Transportroute fanden wir keine Quelle.",
     "src": "e6e5c109"
    },
    "java-batavia>amsterdam": {
     "how": "Die VOC verschiffte 1711 den ersten Java-Kaffee nach Europa und 1717 2.000 Pfund. Die Seeroute ist ungefähr.",
     "src": "c66a48bb"
    },
    "java-batavia>brazil-palheta": {
     "how": "Laut Wikipedia stammen die von Palheta geschmuggelten Samen von Pflanzen ab, die aus dem Jemen nach Batavia gebracht wurden, über Französisch-Guayana. Diese Linie zeigt die Abstammung, nicht eine Schiffsroute, und wir fanden keine Quelle, die jeden Schritt abdeckt.",
     "src": "9ec14ceb"
    },
    "paris-jardin>martinique-declieu": {
     "how": "Das Datum 1720 nennt Wikipedia, aber die Anekdoten über die Reise (geteiltes Wasser, ein Niederländer) sind unbestätigt. Die Seeroute ist ungefähr.",
     "src": "7427e864"
    },
    "paris-jardin>vietnam-french": {
     "how": "Wikipedia sagt „man nimmt an“ und nennt die Herkunft der Pflanzen nicht. Dies ist nur eine Ideenlinie.",
     "src": "4fdc1d51"
    },
    "yemen-mocha>amsterdam": {
     "how": "Pieter van den Broecke beschaffte 1616 in Mokka Sträucher und brachte sie nach Amsterdam. Die Route um das Kap der Guten Hoffnung ist ungefähr.",
     "src": "b3436e17"
    },
    "yemen-mocha>cairo-mamluk": {
     "how": "Mekka-Pilger verbreiteten den Kaffee, und Anfang des 16. Jahrhunderts erreichte er das mamlukische Ägypten. Die blaue Linie am Roten Meer ist eine ungefähre Route, kein Beleg für ein bestimmtes Schiff.",
     "src": "cf4eed64"
    },
    "yemen-mocha>india-baba-budan": {
     "how": "Eine überlieferte Geschichte, keine bestätigte Route.",
     "src": "248955d3"
    }
   },
   "nodes": {
    "amsterdam": {
     "era": "1616–1658",
     "name": "Amsterdam und der Hortus Botanicus",
     "place": "Amsterdam, Niederlande",
     "short": "Amsterdam",
     "src": "9f586e71",
     "summary": "1616 beschaffte der niederländische Kaufmann Pieter van den Broecke streng bewachte Kaffeesträucher aus Mokka und brachte sie in den Hortus Botanicus in Amsterdam, wo sie in den Gewächshäusern gediehen. 1658 begannen die Niederländer mit dem Anbau auf Ceylon (Sri Lanka) und konzentrierten sich später auf Java."
    },
    "brazil-palheta": {
     "era": "1727 und das 19. Jahrhundert",
     "name": "Brasilien und Palheta",
     "place": "Belém, Pará, Brasilien",
     "short": "Brasilien",
     "src": "eef6b54e",
     "summary": "1727 pflanzte Oberstleutnant Francisco de Melo Palheta in Pará den ersten Kaffee in Brasilien, mit Samen aus Französisch-Guayana; König Johann V. von Portugal hatte ihn entsandt. Die Geschichte, die Frau des Gouverneurs habe ihm Samen in einem Blumenstrauß zugesteckt, ist eine Legende. Der Anbau nahm nach der Unabhängigkeit 1822 Fahrt auf, und Brasilien wurde Mitte des 19. Jahrhunderts zum größten Produzenten der Welt (Quellen nennen Daten von den 1830er-Jahren bis 1852)."
    },
    "cairo-mamluk": {
     "era": "Anfang des 16. Jahrhunderts",
     "name": "Kairo unter den Mamluken",
     "place": "Kairo, Ägypten",
     "short": "Kairo",
     "src": "15452d11",
     "summary": "Anfang des 16. Jahrhunderts gelangte Kaffee vom Jemen ins mamlukische Ägypten. Rund um die Al-Azhar-Universität in Kairo entstanden Kaffeehäuser, danach in Syrien, vor allem in Aleppo. Auch in Kairo wurde 1532 ein Kaffeeverbot erlassen."
    },
    "ethiopia-kaldi": {
     "era": "Legende (früheste schriftliche Fassung 1671)",
     "name": "Das äthiopische Hochland und die Kaldi-Legende",
     "place": "Südwestliches Hochland Äthiopiens (Region Kaffa, ungefähr)",
     "short": "Kaldi-Legende",
     "src": "a2fd5bc7",
     "summary": "Coffea arabica stammt aus dem südwestlichen Hochland Äthiopiens. Der Legende nach bemerkte ein Ziegenhirte, dass seine Ziegen nach dem Fressen von Beeren voller Energie waren. Die älteste bekannte Fassung stammt von 1671, ist also wahrscheinlich apokryph. Der Name Kaldi scheint ein Zusatz des 20. Jahrhunderts zu sein. Vor dem 15. Jahrhundert gibt es keinen gesicherten Beleg für Kaffee als Getränk."
    },
    "india-baba-budan": {
     "era": "Frühes 17. Jahrhundert (überliefert)",
     "name": "Baba-Budan-Berge, Südindien",
     "place": "Baba-Budangiri-Berge, Chikmagalur, Karnataka",
     "short": "Baba Budan",
     "src": "5723d4dc",
     "summary": "Der Überlieferung nach schmuggelte der muslimische Heilige Baba Budan auf der Rückreise von der Pilgerfahrt nach Mekka sieben Kaffeebohnen, im Bart versteckt, aus Mokka und pflanzte sie in den Chandragiri-Bergen (Baba Budangiri) in Karnataka, der traditionelle Beginn des Kaffeeanbaus in Indien. Der Export roher Bohnen war damals verboten. Die Einzelheiten sind Überlieferung; die von uns gelesenen Quellen nennen kein zeitgenössisches Dokument."
    },
    "istanbul-1554": {
     "era": "1554",
     "name": "Istanbul und das erste Kaffeehaus",
     "place": "Stadtteil Tahtakale, Istanbul",
     "short": "Istanbul",
     "src": "ab95a57d",
     "summary": "Nach dem osmanischen Chronisten Ibrahim Pecevi kam der Kaffee 1554 nach Istanbul, als zwei arabische Kaufleute, Hakem aus Aleppo und Shems aus Damaskus, im Stadtteil Tahtakale das erste Kaffeehaus eröffneten."
    },
    "java-batavia": {
     "era": "1696–1717",
     "name": "Niederländisch-Java",
     "place": "Batavia (Jakarta), Java",
     "short": "Niederländisch-Java",
     "src": "844103a7",
     "summary": "Die Niederländer versuchten 1696, Arabica-Setzlinge aus dem Jemen nach Batavia (Jakarta) zu schicken; die erste Sendung scheiterte an einer Überschwemmung, die zweite von 1699 wuchs an. 1711 schickte die VOC den ersten Java-Kaffee nach Europa, 1717 dann 2.000 Pfund. Die Berichte über den Weg der Setzlinge (über Malabar in Indien oder direkt aus Mokka) weichen voneinander ab."
    },
    "london-oxford": {
     "era": "1650–1652",
     "name": "Oxford und London",
     "place": "London (Cornhill), England",
     "short": "Oxford · London",
     "src": "13196f49",
     "summary": "Das erste Kaffeehaus Englands öffnete 1650 in Oxford. Das erste in London öffnete in St. Michael's Alley, Cornhill (Handzettel von 1652). Sein Betreiber war Pasqua Rosee, Diener von Daniel Edwards, einem Händler für türkische Waren, der den Kaffee importierte. Im 17. Jahrhundert kam Kaffee auch über die britische und die niederländische Ostindien-Kompanie ins Land."
    },
    "martinique-declieu": {
     "era": "1720",
     "name": "Martinique und Kapitän de Clieu",
     "place": "Martinique, Karibik (französisches Gebiet)",
     "short": "Martinique",
     "src": "2f19d7d5",
     "summary": "1720 brachte Gabriel de Clieu Kaffeesetzlinge nach Martinique, mit Stecklingen vom widerwilligen Botaniker Antoine de Jussieu. Etwa 50 Jahre später gab es 18.680 Bäume, und der Kaffee verbreitete sich ab 1734 nach Saint-Domingue (Haiti), Mexiko und auf andere Inseln. Die Erzählung, er habe seine Wasserration mit den Pflanzen geteilt und sie vor einem Niederländer bewacht, ist eine unbestätigte Anekdote."
    },
    "paris-jardin": {
     "era": "1669 und Anfang des 18. Jahrhunderts",
     "name": "Paris und der Jardin du Roi",
     "place": "Paris, Frankreich",
     "short": "Paris",
     "src": "6a28d650",
     "summary": "1669 kam Soleiman Agha, Botschafter von Sultan Mehmed IV., mit einer großen Menge Kaffeebohnen nach Paris und trug dazu bei, Kaffee dort in Mode zu bringen. Später überreichten niederländische Vertreter bei den Verhandlungen, die zum Frieden von Utrecht führten, den Franzosen eine Kaffeepflanze, die im Jardin du Roi (Vorläufer des Jardin des Plantes) in Paris weiter gezogen wurde."
    },
    "thailand-royal": {
     "era": "1970er-Jahre–2015",
     "name": "Thailand: königliche Projekte im Norden",
     "place": "Doi Tung, Chiang Rai",
     "short": "Thailand · königlich",
     "src": "e7fc167c",
     "summary": "Thailand war ein relativ später Einsteiger. In den 1970er-Jahren startete König Bhumibol Adulyadej im Norden Kaffeeprojekte, um den Gemeinden eine Einkommenspflanze anstelle von Schlafmohn zu geben. Thailand wurde 1976 Kaffeeexporteur, und 2015 verlieh die EU den Kaffees von Doi Tung und Doi Chang den Status einer g. U. (PDO). Die von uns gelesenen Quellen sagen nicht, wer den Kaffee zuerst nach Thailand brachte, daher wird keine Verbindung gezogen."
    },
    "venice": {
     "era": "ca. 1580–1645",
     "name": "Venedig und das europäische Festland",
     "place": "Venedig, Italien",
     "short": "Venedig",
     "src": "fd1aa045",
     "summary": "Der Handel der Republik Venedig mit Ägypten und dem Orient brachte den Kaffee ins Land; venezianische Kaufleute verkauften ihn zu hohen Preisen an die Reichen, womit er auf dem europäischen Festland eingeführt wurde. 1591 veröffentlichte Prospero Alpini als Erster in Europa eine Beschreibung der Pflanze, und 1645 öffnete in Venedig das erste Kaffeehaus des europäischen Festlands. Ob der Papst den Kaffee 1600 segnete, ist unklar."
    },
    "vietnam-french": {
     "era": "1857–1999",
     "name": "Vietnam: Französische Zeit und Đổi Mới",
     "place": "Zentrales Hochland, Đắk Lắk, Vietnam",
     "short": "Vietnam",
     "src": "4d875f9e",
     "summary": "Man nimmt an, dass französische Missionare den Kaffee 1857 erstmals nach Vietnam brachten; die ersten Plantagen wurden 1888 in den Provinzen Ninh Bình und Quảng Bình in Tonkin angelegt. In den 1920er-Jahren schufen die Franzosen Anbauzonen im Zentralen Hochland, vor allem in Đắk Lắk. Nach den Đổi-Mới-Reformen von 1986 stieg die Produktion stark an, und 1999 überholte Vietnam Kolumbien als zweitgrößter Produzent."
    },
    "yemen-mocha": {
     "era": "Mitte des 15. bis 17. Jahrhundert",
     "name": "Jemen und der Hafen Mokka",
     "place": "Hafen Mokka (Mokha), Rotmeerküste des Jemen",
     "short": "Jemen · Mokka",
     "src": "85785c72",
     "summary": "Der früheste glaubwürdige Beleg für Kaffeetrinken stammt aus der Mitte des 15. Jahrhunderts, aus Sufi-Kreisen im Jemen, die ihn nutzten, um bei nächtlichen Andachten wach zu bleiben (er könnte älter sein). Um 1414 war Kaffee in Mekka bekannt. Ein Gericht in Mekka verbot ihn 1511, und Süleyman I. hob das Verbot 1524 auf. Bis Ende des 17. Jahrhunderts war der Hafen Mokka das einzige Tor der Welt für Kaffee."
    }
   },
   "regions": {
    "americas": {
     "cont": "Amerika",
     "name": "Amerika",
     "src": "32252bad"
    },
    "colonial-asia": {
     "cont": "Asien",
     "name": "Koloniales Asien",
     "src": "bc3e2044"
    },
    "europe": {
     "cont": "Europa",
     "name": "Europa",
     "src": "fc7de3b9"
    },
    "horn-arabia": {
     "cont": "Afrika / Westasien",
     "name": "Äthiopien und Arabien",
     "src": "37d6c59a"
    },
    "ottoman-world": {
     "cont": "Nordafrika / Westasien",
     "name": "Osmanische Welt",
     "src": "a600c1e1"
    },
    "se-asia": {
     "cont": "Asien",
     "name": "Festland-Südostasien",
     "src": "5b012e78"
    }
   },
   "site_regions": {
    "arabia": {
     "cont": "Westasien",
     "name": "Arabien",
     "src": "b807265d"
    },
    "caribbean": {
     "cont": "Nord- und Mittelamerika",
     "name": "Karibik",
     "src": "8acb6b82"
    },
    "central-america": {
     "cont": "Nord- und Mittelamerika",
     "name": "Mittelamerika und Mexiko",
     "src": "4d3c9c34"
    },
    "east-africa": {
     "cont": "Afrika",
     "name": "Ostafrika",
     "src": "a2bd9aca"
    },
    "pacific": {
     "cont": "Ozeanien",
     "name": "Pazifik",
     "src": "faf55f2f"
    },
    "south-america": {
     "cont": "Südamerika",
     "name": "Südamerika",
     "src": "484512bb"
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
    "brazil": {
     "harvest": "Mai–Sep",
     "name": "Brasilien",
     "place": "Süd-Minas-Gerais, Brasilien",
     "short": "Brasilien",
     "src": "b3593024",
     "summary": "Brasilien erzeugt etwa ein Drittel des Kaffees der Welt auf rund 27.000 km², wobei allein Minas Gerais etwa die Hälfte ausmacht. Das meiste wird in der Trockenzeit von Juni bis September in einer großen Ernte eingebracht, und das flache Gelände erlaubt mechanisierte Ernte, die laut Mercanta nur Brasilien einsetzt. Der schwarze Frost von 1975 drängte die Anbauer nach Minas Gerais, und 1999 führte Brasilien als Pionier den Cup of Excellence ein. Die durchschnittliche Anbauhöhe beträgt etwa 1.100 m."
    },
    "burundi": {
     "harvest": "Mär–Jul",
     "name": "Burundi",
     "place": "Provinz Kayanza, Nordburundi",
     "short": "Burundi",
     "src": "bc322e4f",
     "summary": "Die Belgier brachten die Arabica in den 1930er-Jahren nach Burundi. Heute bauen mehr als 800.000 Familien Kaffee an, etwa 250 Bäume pro Familie, meist Bourbon-verwandte Sorten. Burundi und Ruanda teilen einen berüchtigten Fehler, den „Kartoffelgeschmack“ (potato defect), einen unangenehmen Geruch nach rohen Kartoffeln. Die Höhenspanne ist eine Schätzung (der tiefste Punkt des Landes ist der Tanganjikasee auf 772 m, eine Farm in Kayanza liegt auf etwa 2.000 m); in den von uns einsehbaren Quellen fanden wir keine landesweite Spanne."
    },
    "colombia": {
     "harvest": "Sep–Jan Haupternte · Apr–Jun Mitaca",
     "name": "Kolumbien",
     "place": "Eje Cafetero (Caldas, Quindío, Risaralda)",
     "short": "Kolumbien",
     "src": "e2068ee0",
     "summary": "Das früheste schriftliche Zeugnis über Kaffee in Kolumbien stammt von 1730 vom Jesuitenpater José Gumilla; die erste verzeichnete kommerzielle Produktion war 1808, mit 100 Säcken, die aus Cúcuta exportiert wurden. Der Kaffeeanbauerverband (FNC) wurde 1927 gegründet und vertritt heute über 500.000 Erzeuger, meist kleine Familienbetriebe. Die UNESCO nahm 2011 die Kulturlandschaft des Kaffees in die Liste auf. Der fiktive Juan Valdez erscheint seit 1958 in der Werbung. Zwei Blüten pro Jahr sorgen für ein fast ganzjähriges Angebot."
    },
    "costa-rica": {
     "harvest": "Nov–Mär",
     "name": "Costa Rica",
     "place": "Los Santos und Valle Central, Costa Rica",
     "short": "Costa Rica",
     "src": "dd62a38b",
     "summary": "Der Kaffeeanbau in Costa Rica begann 1779 auf der Zentralhochebene. Im 19. Jahrhundert förderte ihn die Regierung nachdrücklich durch die Vergabe von Landparzellen und wandelte die Kolonialwirtschaft in eine organisierte Exportproduktion um. Etwa 90 % der 50.000 Betriebe sind Kleinbetriebe. Der feinste Kaffee wächst auf 1.200–1.700 m in einer kürzeren Wintersaison; Kaffee aus tieferen Lagen hat laut den Quellen eine geringere Qualität."
    },
    "el-salvador": {
     "harvest": "Nov–Mär",
     "name": "El Salvador",
     "place": "Gebirge Apaneca-Ilamatepec, Westen von El Salvador",
     "short": "El Salvador",
     "src": "cc692196",
     "summary": "El Salvador baute Anfang des 19. Jahrhunderts erstmals Kaffee für den Eigenbedarf an; um die Jahrhundertmitte begünstigte die Regierung ihn mit Steuererleichterungen, Befreiung der Arbeiter vom Militärdienst und Verzicht auf Ausfuhrzölle für neue Erzeuger. Bis 1880 war er fast die einzige Exportpflanze. Kaffee braucht eine gewisse Höhe, anders als Indigo. PROCAFE erkennt sieben Regionen an, die sich hauptsächlich in Höhe und Geschmack unterscheiden. In der Ernte 1984–85 forderten Guerillas eine „Kriegssteuer“ von Plantagen im Osten. Die regionalen Höhen reichen von 500 bis 2.365 m."
    },
    "guatemala": {
     "harvest": "Nov–Apr",
     "name": "Guatemala",
     "place": "Antigua-Tal, Guatemala",
     "short": "Guatemala",
     "src": "dcf86f46",
     "summary": "Jesuitenmissionare führten den Kaffee in Guatemala höchstwahrscheinlich ein. Im 19. Jahrhundert öffneten liberale Regierungen Land für den Kaffee, etwa das Gesetz von 1873, das einige Küstenländereien zu baldíos erklärte, die billig verkauft werden sollten, und das Dekret 170 von 1877. Es gibt bis zu 300 Mikroklimata, und acht Regionen, die Strictly Hard Bean erzeugen, sind definiert, etwa Acatenango, angebaut unter dichtem Schatten an Hängen bis 2.000 m nahe dem Vulkan Fuego. Wikipedia nennt 500–1.500 m, die Höhenangaben der Quellen weichen also voneinander ab."
    },
    "guji": {
     "harvest": "Okt–Jan",
     "name": "Äthiopien · Guji",
     "place": "Guji-Zone, Südäthiopien (ungefähre Lage)",
     "short": "Guji",
     "src": "29de4e75",
     "summary": "Die von uns gelesenen Quellen nennen keine Guji-spezifische Höhe, Saison oder Geschichte, daher wird als Näherung der äthiopische Landesbereich verwendet. Wikipedia führt Guji nur im Markenstreit mit Starbucks unter den äthiopischen Kaffeenamen auf (mit Sidamo, Harar, Yirgacheffe, Kaffa). Nützlicher Hintergrund: Seit 2008 werden etwa 90 Prozent des äthiopischen Kaffees über die Börse ECX gebündelt, was die Rückverfolgbarkeit bis zur Farm erschwert."
    },
    "harrar": {
     "harvest": "Okt–Jan",
     "name": "Äthiopien · Harrar",
     "place": "Östliches Hochland um Harar, Äthiopien",
     "short": "Harrar",
     "src": "a1af22bf",
     "summary": "Laut Wikipedia liegt Harar im östlichen Hochland Äthiopiens und ist einer der ältesten noch erzeugten Kaffees. Im 19. Jahrhundert war Harari-Kaffee die Spitzenqualität, im Gegensatz zu „Abessinien“, dem Wildkaffee von überall sonst. Er stammt meist von einheimischen Bäumen auf kleinen Farmen, wird trocken aufbereitet, fast vollständig von Hand sortiert und traditionell in Longberry, Shortberry und Mokka (Perlbohne) eingeteilt. Es wurde keine Harar-spezifische Höhe gefunden, daher wird der Landesbereich verwendet (die Stadt selbst liegt auf 1.885 m)."
    },
    "honduras": {
     "harvest": "Nov–Apr",
     "name": "Honduras",
     "place": "Marcala-Montecillos, Honduras",
     "short": "Honduras",
     "src": "de9a1e08",
     "summary": "Im 19. Jahrhundert steckte der honduranische Kaffee in den Kinderschuhen; Boden und Klima entsprachen denen Guatemalas, aber es fehlte der Transport zur Küste. 1894 betrug die Erzeugung etwa 20.000 Quintales, von denen nur 10 % exportiert wurden. Heute gibt es sechs Regionen: Copán, Opalaca, Montecillos, Comayagua, El Paraíso und Agalta. Über 95 % der Bauern stützen sich auf Familienarbeit, ungewöhnlich in Mittelamerika, wo die Bauern altern. Quellen nennen 1.000–1.650 m."
    },
    "india-malabar": {
     "harvest": "Ernte Nov–Feb · Monsun Jun–Sep",
     "name": "Indien · Monsooned Malabar",
     "place": "Malabarküste, Karnataka und Kerala, Indien",
     "short": "Monsooned Malabar",
     "src": "6c680f9a",
     "summary": "Unter britischer Herrschaft war der Rohkaffee auf dem Weg nach Europa in Holzschiffen fast sechs Monate um das Kap der Guten Hoffnung unterwegs, wo Feuchtigkeit und Seeluft die Bohnen hellgelb färbten. Als schnellere Schiffe die Bohnen frisch hielten, fehlte ihnen dieser Charakter, und so wurde ein Verfahren entwickelt, ihn nachzubilden. Die sonnengetrockneten, in AA und A sortierten Bohnen lagern in Lagerhäusern und werden dann etwa 12–16 Wochen von Juni bis September den Monsunwinden ausgesetzt, geharkt und gewendet, bis sie aufquellen und hellgolden werden. Es besitzt den indischen GI-Status."
    },
    "jamaica": {
     "harvest": "Mitte Aug–Mai",
     "name": "Jamaika Blue Mountain",
     "place": "Blue Mountains, Ostjamaika",
     "short": "Blue Mountain",
     "src": "9b8b39b2",
     "summary": "Der Kaffee kam 1728 als Typica nach Jamaika. Die Blue Mountains erheben sich bis 2.256 m mit kühlem, nebligem, niederschlagsreichem Klima. Der Coffee Industry Regulation Act schreibt vor, dass Blue-Mountain-Kaffee aus den Gemeinden St. Andrew, St. Thomas, Portland und St. Mary stammen und von der staatlichen Behörde zertifiziert sein muss. Über 80 % werden nach Japan exportiert, eine Beziehung, die mit der Lieferung vom 9. Januar 1967 begann und heute als Blue Mountain Coffee Day begangen wird."
    },
    "java": {
     "harvest": "Mai–Sep",
     "name": "Indonesien · Java",
     "place": "Ijen-Plateau, Ostjava",
     "short": "Java",
     "src": "619b1f9b",
     "summary": "In den späten 1800er-Jahren legten niederländische Kolonisten auf dem Ijen-Plateau in Ostjava große Plantagen an; die fünf größten Güter (Blawan, Jampit, Pancoer, Kayumas, Tugosari) umfassen über 4.000 Hektar. 1876 vernichtete der Kaffeerost (Hemileia vastatrix) den Großteil der Arabica Typica in ganz Indonesien, und 1900 wurde Robusta als Ersatz in Ostjava eingeführt. Die Ijen-Güter nutzen die Nassaufbereitung mit Qualitätskontrolle. Die Höhenangaben lauten „mehr als 1.400 m“ (Wikipedia) und etwa 1.370 m (Mercanta)."
    },
    "kenya": {
     "harvest": "Okt–Jan Haupternte · Mai–Jul Fly Crop",
     "name": "Kenia",
     "place": "Hänge des Mount Kenya, Gebiet Nyeri, Zentralkenia",
     "short": "Kenia",
     "src": "f9faa75e",
     "summary": "Kenia begann relativ spät mit dem Kaffeeanbau. Eine Quelle sagt, französische Spiritaner hätten 1893 Bäume von Réunion eingeführt, eine andere, die Briten hätten um 1900 begonnen, und Mercanta sagt, schottische Missionare seien zuerst gekommen, das Datum ist also nicht geklärt. Missionsfarmen bei Nairobi waren der Kern des kenianischen Kaffees. Das Kenya Coffee Board wurde 1933 gegründet (Coffee Act). Heute sind es überwiegend Kleinbauern in Genossenschaften, die über die Börse von Nairobi verkaufen."
    },
    "kona": {
     "harvest": "Aug–Jan",
     "name": "Hawaii · Kona",
     "place": "Distrikt Kona, Big Island von Hawaii, Hänge des Hualalai und Mauna Loa",
     "short": "Kona",
     "src": "34a3ec65",
     "summary": "Reverend Samuel Ruggles brachte 1828 Kaffee aus brasilianischen Stecklingen in den Distrikt Kona, und der englische Kaufmann Henry Nicholas Greenwell trug später zum Aufbau der Marke Kona bei. Der Gürtel verläuft entlang der Route 190 auf 500–3.200 Fuß (etwa 152–975 m) mit rund 800 Farmen, meist unter 5 Acres. Eine 2001 als nematodenresistent befundene Liberica-Unterlage wird mit der Guatemala-Sorte als „Fukunaga“ gepfropft. Hawaiis Gesetz erlaubt „Kona Blend“-Etiketten mit nur etwa 10 % Kona."
    },
    "laos": {
     "harvest": "Nov–Jan (Arabica) · Feb–Mär (Robusta)",
     "name": "Laos · Bolaven-Plateau",
     "place": "Bolaven-Plateau, Südlaos",
     "short": "Bolaven",
     "src": "f7a07b6b",
     "summary": "Die Franzosen brachten um 1915 Kaffeepflanzen nach Laos, versuchten es zuerst im Norden, bevor sie den Süden dank des mineralreichen Vulkanbodens als ideal erkannten. Etwa 95 % des laotischen Kaffees werden auf dem Bolaven-Plateau geerntet, auf etwa 1.000–1.350 m. Kaffee ist das fünftgrößte Exportgut, etwa 20.000 Tonnen pro Jahr, davon 5.000 Arabica, und die Regierung fördert mehr Arabica, weil er teurer verkauft wird. Die Erzeugung ging in den Kriegsjahren zurück und hat sich seither erholt."
    },
    "mexico": {
     "harvest": "Nov–Mär",
     "name": "Mexiko · Chiapas",
     "place": "Bundesstaat Chiapas, Südmexiko",
     "short": "Chiapas",
     "src": "3c95d5d4",
     "summary": "Der Kaffee erreichte Veracruz im späten 18. Jahrhundert und Chiapas im späten 19. Jahrhundert, das zur Hauptanbauregion wurde. 1989 löste der Staat INMECAFE auf, das seit den 1970er-Jahren die Produktion kontrolliert hatte, wodurch Kleinbauern (meist 10 ha oder weniger) Preisschwankungen ausgesetzt waren. 1982 waren 497.456 ha mit Kaffee bepflanzt, und in den 1970er–80er-Jahren sicherte er über zwei Millionen Menschen den Lebensunterhalt. Unsere Höhenspanne stammt nur aus Bezirken in Veracruz, die wir finden konnten, ist also eine Schätzung."
    },
    "panama": {
     "harvest": "Nov–Mär",
     "name": "Panama · Boquete",
     "place": "Boquete-Tal, Chiriquí, Panama",
     "short": "Boquete",
     "src": "bf5c4a2d",
     "summary": "Im Boquete-Tal wurde Anfang des 20. Jahrhunderts bereits Kaffee angebaut, und Boquete gilt als beste Region. Die Sorte Geisha kam in den 1960er-Jahren über Tansania und Costa Rica, ihr herausragendes Profil wurde aber erst 2004 erkannt; 2019 wurde bei einer Auktion ein Pfund Geisha für 1.029 $ verkauft. Die Höhenangaben unterscheiden sich stark: 700–1.070 m (Wikipedia), 1.000–1.600 m (Mercanta), 1.200–2.000 m (ein anderer Führer)."
    },
    "peru": {
     "harvest": "Mai–Sep (manche Quellen ab Mär)",
     "name": "Peru",
     "place": "Chanchamayo-Tal, Zentralperu",
     "short": "Peru",
     "src": "5c3f68fc",
     "summary": "Der Kaffee der peruanischen Küste war lange vor allem für den Eigenbedarf bestimmt; die ersten Exporte nach Deutschland und England begannen 1887, und die Oroya-Eisenbahn half, das Chanchamayo-Tal zu erschließen. Etwa 70 % sind Typica und 20 % Caturra, und Kleinbauern schließen sich zu Genossenschaften wie CENFROCAFE in Jaén zusammen, mit über 80 Bauernverbänden. Etwa 75 % der Anbaufläche liegen auf 1.000–1.800 m."
    },
    "rwanda": {
     "harvest": "Mär–Jul",
     "name": "Ruanda",
     "place": "Westruanda am Kivusee",
     "short": "Ruanda",
     "src": "55820c45",
     "summary": "Deutschland führte den Kaffee Anfang der 1900er-Jahre in Ruanda ein (kein genaues Jahr genannt), und unter belgischer Herrschaft war die Produktion Pflicht. Nach dem Völkermord von 1994 wurde Kaffee ein Mittel des Wiederaufbaus: USAID investierte 2001–2006 10 Millionen Dollar in Waschstationen und Schulung von Bauern. 2025 gab es 400.000 Kleinbetriebe, und 97 % der Erzeugung waren Arabica, überwiegend Bourbon, bei 20.000–22.000 Tonnen pro Jahr."
    },
    "sidamo": {
     "harvest": "Okt–Jan",
     "name": "Äthiopien · Sidamo",
     "place": "Hochland südlich des Awasa-Sees, Rift Valley, Äthiopien",
     "short": "Sidamo",
     "src": "35b531fc",
     "summary": "Sidamo (oder Sidama; Letzteres bezeichnet das Volk der Sidama, während Sidamo die alte Provinz war) umfasst über 20 Woredas mit unterschiedlichen Mikroklimata und Höhenlagen, sodass viele Qualitätsstufen und Tassenprofile unter einem Namen verkauft werden. Es ist einer der drei geschützten Regionalnamen Äthiopiens (mit Harrar und Yirgacheffe), mit über 50 Genossenschaften und mehr als 200 Waschstationen. Laut Wikipedia ist das Sidama-Gebiet „sehr wahrscheinlich“ der Ursprung des Kaffees."
    },
    "sumatra": {
     "harvest": "Mai–Sep",
     "name": "Indonesien · Sumatra",
     "place": "Gayo-Hochland um Takengon, Nordsumatra",
     "short": "Sumatra",
     "src": "48dee865",
     "summary": "In Nordsumatra wurde Kaffee erstmals 1888 nahe dem Toba-See und 1924 im Gayo-Hochland nahe dem Laut-Tawar-See angebaut. Der Name Mandheling stammt vom Volk der Mandailing in der Region Tapanuli und ist ein Handelsname, kein Anbaugebiet. Die traditionelle Methode ist Giling Basah (Nassschälung): Die Bauern entpulpen auf der Farm und trocknen kurz vor dem Schälen. Gayo-Kaffee wird von Kleinbauern unter Schattenbäumen angebaut und ist in Indonesien, der EU und dem Vereinigten Königreich als geografische Angabe eingetragen."
    },
    "tanzania": {
     "harvest": "Jul–Dez (manche Quellen Okt–Feb)",
     "name": "Tansania · Kilimandscharo",
     "place": "Fuß des Kilimandscharo, Nordtansania",
     "short": "Kilimandscharo",
     "src": "8ec5cf75",
     "summary": "Laut Wikipedia kam der Kaffee im 16. Jahrhundert aus Äthiopien, und die Haya im Nordwesten kochten früher Robusta-Bohnen, dämpften sie mit Kräutern und kauten die Mischung als Stimulans; die Bohnen dienten auch als Zahlungsmittel. 1911 ordneten deutsche Kolonisten den Anbau von Arabica in Bukoba an. Arabica macht etwa 70 % der Erzeugung aus, Robusta 30 %, über 90 % der Betriebe sind Kleinbetriebe, und Nord-Kilimandscharo ist eine von neun Haupt-Arabica-Regionen."
    },
    "thailand-north": {
     "harvest": "Nov–Mär",
     "name": "Nordthailand (Doi Chang, Doi Tung)",
     "place": "Nördliches Hochland, Chiang Rai",
     "short": "Doi Chang · Doi Tung",
     "src": "939cdb51",
     "summary": "In den 1970er-Jahren startete König Bhumibol im Norden Kaffeeprojekte, um den Gemeinden eine Einkommenspflanze anstelle von Opium zu geben. Thailand wurde 1976 Exporteur. Doi Tung hat etwa 15 km² Kaffee, rund 3,5 Millionen Bäume, wobei fast die Hälfte der Bevölkerung Kaffee anbaut, und die EU verlieh Doi Tung und Doi Chang 2015 den PDO-Status. Die Höhe stammt hier aus einer Quelle (The World Atlas of Coffee); Wikipedia sagt, 800–1.200 m eigneten sich für Biokaffee."
    },
    "thailand-robusta": {
     "harvest": "Dez–Jan (manche Quellen bis Feb)",
     "name": "Südthailändischer Robusta (Chumphon, Ranong)",
     "place": "Distrikt Tha Sae, Chumphon",
     "short": "Chumphon · Ranong",
     "src": "5bf4dd5a",
     "summary": "Südthailand baut hauptsächlich Robusta an, in Chumphon, Surat Thani, Nakhon Si Thammarat, Krabi, Phang Nga und Ranong. Wikipedia nennt etwa 80.000 Tonnen südlichen Robusta, von denen etwa ein Viertel im Inland verbraucht wird, und sagt, allein Chumphon mache etwa 60 % des nationalen Kaffees aus. Eine Studie über Plantagen in vier Provinzen maß Höhen von nur 82–483 m, während The World Atlas of Coffee 800–1.200 m angibt; sie widersprechen sich, und wir haben die gemessenen Werte gewählt."
    },
    "toraja": {
     "harvest": "Jul–Sep (manche Quellen Jun–Dez)",
     "name": "Indonesien · Sulawesi Toraja",
     "place": "Hochland von Toraja und Enrekang, Südsulawesi",
     "short": "Toraja",
     "src": "e0184dde",
     "summary": "Die wichtigste Arabica-Hochlandregion Sulawesis ist das Toraja-Hochland und der Distrikt Enrekang im Süden, gehandelt über die Stadt Kalosi, die zu einer bekannten Spezialitätenmarke wurde. Unter den Niederländern wurde der Kaffee nach dem Markt als Kalossi verkauft. Auch Mamasa und Gowa erzeugen Kaffee, sind aber weniger bekannt; das meiste wird von Kleinbauern angebaut. Quellen nennen unterschiedliche Höhen (1.100–1.800 m und 1.400–1.900 m) und Saisons, daher nutzen wir die Überschneidung und kennzeichnen sie als umstritten."
    },
    "vietnam": {
     "harvest": "Okt–Feb (Robusta)",
     "name": "Vietnam · Zentrales Hochland",
     "place": "Hochebene Đắk Lắk (Buôn Ma Thuột), Vietnam",
     "short": "Zentrales Hochland",
     "src": "91f5e641",
     "summary": "Das Zentrale Hochland besitzt etwa 60 % des Basaltbodens Vietnams, und Kaffee ist die wichtigste Industriepflanze der Region, auf über 290.000 Hektar. Die Franzosen begannen in den 1920er-Jahren mit der Produktion in Đắk Lắk; der Vietnamkrieg störte dann das Gebiet um Buôn Ma Thuột, und die Landwirtschaft wurde kollektiviert. Nach den Đổi-Mới-Reformen von 1986 stieg die Produktion stark, und 1999 überholte Vietnam Kolumbien als zweitgrößter Produzent. Robusta macht 97 % der Erzeugung aus. Die einzelnen Plateaus liegen auf etwa 500–1.000 m."
    },
    "yemen": {
     "harvest": "Sommer- und Winterernte (Monate nicht gefunden)",
     "name": "Jemen (Mokka)",
     "place": "Haraz-Berge, Westjemen",
     "short": "Jemen",
     "src": "4f2c65e0",
     "summary": "Jemenitischer Kaffee wächst auf Bergterrassen und in engen Tälern auf etwa 1.000 bis 2.400 m über der Tihama-Ebene, die Felder sehen aus, als hingen sie an den Hängen. Er wurde über den Hafen Mokka exportiert, daher hießen die Bohnen „Mokka“. Die meisten Kirschen werden ganz auf Dächern getrocknet. Ein Branchenblatt nennt eine Fläche von etwa 34.497 Hektar mit rund einer Million beteiligter Menschen. Die Höhenangaben unterscheiden sich zwischen den Quellen, und die genauen Erntemonate wurden nicht gefunden."
    },
    "yirgacheffe": {
     "harvest": "Okt–Jan",
     "name": "Äthiopien · Yirgacheffe",
     "place": "Stadt Yirgachefe, Gedeo-Zone, Südäthiopien",
     "short": "Yirgacheffe",
     "src": "90f0da22",
     "summary": "Yirgacheffe gehört zur Region Sidamo, wurde aber so berühmt, dass es als eigene Mikroregion abgespalten wurde, eine Marke der äthiopischen Regierung. Die Hügel wirken dicht bewaldet, sind aber dicht besiedelt, und die Dörfer bauen „Gartenkaffee“ rund um ihre Häuser an. Es gibt etwa 26 Genossenschaften mit rund 43.794 Bauern und etwa 62.004 Hektar Gartenkaffee; die Aufbereitung erfolgt überwiegend gewaschen."
    }
   }
  },
  "fr": {
   "edges": {
    "amsterdam>paris-jardin": {
     "how": "Des représentants néerlandais offrirent la plante aux Français. L'année exacte n'est pas donnée dans la source que nous avons lue (le traité d'Utrecht date de 1713). La ligne terrestre est approximative.",
     "src": "8e46c238"
    },
    "cairo-mamluk>istanbul-1554": {
     "how": "Des marchands d'Alep et de Damas ouvrirent le premier café d'Istanbul en 1554. Les points de passage sont les villes d'origine des marchands, non un itinéraire de voyage confirmé.",
     "src": "d670b8cd"
    },
    "cairo-mamluk>venice": {
     "how": "Le commerce de Venise avec l'Égypte et l'Orient fit arriver le café à Venise. La ligne maritime est un itinéraire approximatif.",
     "src": "5f3de72c"
    },
    "ethiopia-kaldi>yemen-mocha": {
     "how": "Aucun document ne donne l'itinéraire ni l'année exacte. Les sources que nous avons lues disent seulement que la plus ancienne preuve crédible de consommation se trouve au Yémen au milieu du XVe siècle.",
     "src": "c37cfef6"
    },
    "india-baba-budan>java-batavia": {
     "how": "La page Wikipédia sur le café de Java dit que le gouverneur néerlandais du Malabar envoya des plants du Yémen à Batavia, tandis que sa page sur l'histoire du café dit que Witsen conseilla de se procurer des plants directement à Moka. Les récits divergent ; ce lien est donc contesté.",
     "src": "1a3d6a6f"
    },
    "istanbul-1554>london-oxford": {
     "how": "Daniel Edwards, négociant en marchandises turques, importa le café pour le premier café de Londres. Ce n'est qu'une ligne indicative ; nous n'avons trouvé aucune source sur l'itinéraire d'expédition.",
     "src": "e6e5c109"
    },
    "java-batavia>amsterdam": {
     "how": "La VOC expédia le premier café de Java en Europe en 1711, puis 2 000 livres en 1717. L'itinéraire maritime est approximatif.",
     "src": "c66a48bb"
    },
    "java-batavia>brazil-palheta": {
     "how": "Selon Wikipédia, les graines que Palheta fit passer en contrebande descendent de plants emportés du Yémen à Batavia, via la Guyane française. Cette ligne montre une filiation, non une route maritime, et nous n'avons trouvé aucune source couvrant chaque étape.",
     "src": "9ec14ceb"
    },
    "paris-jardin>martinique-declieu": {
     "how": "La date de 1720 est donnée par Wikipédia, mais les anecdotes sur la traversée (eau partagée, un Néerlandais) ne sont pas vérifiées. L'itinéraire maritime est approximatif.",
     "src": "7427e864"
    },
    "paris-jardin>vietnam-french": {
     "how": "Wikipédia dit « on pense » et ne nomme pas la source des plants. Ce n'est qu'une ligne indicative.",
     "src": "4fdc1d51"
    },
    "yemen-mocha>amsterdam": {
     "how": "Pieter van den Broecke obtint des plants à Moka et les emporta à Amsterdam en 1616. L'itinéraire par le cap de Bonne-Espérance est approximatif.",
     "src": "b3436e17"
    },
    "yemen-mocha>cairo-mamluk": {
     "how": "Les pèlerins de La Mecque répandirent le café, qui atteignit l'Égypte mamelouke au début des années 1500. La ligne bleue le long de la mer Rouge est un itinéraire approximatif, non la preuve d'un navire précis.",
     "src": "cf4eed64"
    },
    "yemen-mocha>india-baba-budan": {
     "how": "Une histoire traditionnelle, non un itinéraire confirmé.",
     "src": "248955d3"
    }
   },
   "nodes": {
    "amsterdam": {
     "era": "1616–1658",
     "name": "Amsterdam et l'Hortus Botanicus",
     "place": "Amsterdam, Pays-Bas",
     "short": "Amsterdam",
     "src": "9f586e71",
     "summary": "En 1616, le marchand néerlandais Pieter van den Broecke obtint à Moka des caféiers jalousement gardés et les rapporta à l'Hortus Botanicus d'Amsterdam, où ils prospérèrent dans les serres. En 1658, les Néerlandais commencèrent la culture à Ceylan (Sri Lanka), puis se concentrèrent sur Java."
    },
    "brazil-palheta": {
     "era": "1727 et XIXe siècle",
     "name": "Le Brésil et Palheta",
     "place": "Belém, Pará, Brésil",
     "short": "Brésil",
     "src": "eef6b54e",
     "summary": "En 1727, le lieutenant-colonel Francisco de Melo Palheta planta le premier café au Brésil, dans le Pará, avec des graines de Guyane française ; le roi Jean V de Portugal l'y avait envoyé. L'histoire selon laquelle l'épouse du gouverneur lui aurait glissé des graines dans un bouquet est une légende. La culture prit de l'ampleur après l'indépendance de 1822, et le Brésil devint le premier producteur mondial au milieu du XIXe siècle (les sources donnent des dates allant des années 1830 à 1852)."
    },
    "cairo-mamluk": {
     "era": "Début du XVIe siècle",
     "name": "Le Caire sous les Mamelouks",
     "place": "Le Caire, Égypte",
     "short": "Le Caire",
     "src": "15452d11",
     "summary": "Au début des années 1500, le café se répandit du Yémen à l'Égypte mamelouke. Des cafés apparurent autour de l'université Al-Azhar au Caire, puis en Syrie, surtout à Alep. Le Caire promulgua aussi une interdiction du café en 1532."
    },
    "ethiopia-kaldi": {
     "era": "Légende (plus ancienne trace écrite : 1671)",
     "name": "Les hauts plateaux éthiopiens et la légende de Kaldi",
     "place": "Hauts plateaux du sud-ouest de l'Éthiopie (région de Kaffa, approximatif)",
     "short": "Légende de Kaldi",
     "src": "a2fd5bc7",
     "summary": "Coffea arabica est originaire des hauts plateaux du sud-ouest de l'Éthiopie. Selon la légende, un chevrier remarqua que ses chèvres étaient pleines d'énergie après avoir mangé des baies. La plus ancienne version connue date de 1671 ; elle est donc probablement apocryphe. Le nom de Kaldi semble être un ajout du XXe siècle. Il n'existe aucune preuve confirmée du café en tant que boisson avant le XVe siècle."
    },
    "india-baba-budan": {
     "era": "Début du XVIIe siècle (tradition)",
     "name": "Collines de Baba Budan, Inde du Sud",
     "place": "Collines de Baba Budangiri, Chikmagalur, Karnataka",
     "short": "Baba Budan",
     "src": "5723d4dc",
     "summary": "Selon la tradition, le saint musulman Baba Budan fit sortir en contrebande de Moka sept grains de café cachés dans sa barbe, à son retour d'un pèlerinage à La Mecque, et les planta dans les collines de Chandragiri (Baba Budangiri) au Karnataka, début traditionnel de la culture du café en Inde. L'exportation de grains crus était alors interdite. Les détails relèvent de la tradition ; les sources que nous avons lues ne donnent aucun document d'époque."
    },
    "istanbul-1554": {
     "era": "1554",
     "name": "Istanbul et le premier café",
     "place": "Quartier de Tahtakale, Istanbul",
     "short": "Istanbul",
     "src": "ab95a57d",
     "summary": "Selon le chroniqueur ottoman Ibrahim Pecevi, le café arriva à Istanbul en 1554, lorsque deux marchands arabes, Hakem d'Alep et Shems de Damas, ouvrirent le premier café dans le quartier de Tahtakale."
    },
    "java-batavia": {
     "era": "1696–1717",
     "name": "Java néerlandaise",
     "place": "Batavia (Jakarta), Java",
     "short": "Java néerlandaise",
     "src": "844103a7",
     "summary": "Les Néerlandais tentèrent d'envoyer des plants d'arabica du Yémen à Batavia (Jakarta) en 1696 ; le premier envoi échoua à cause d'une inondation, le second, en 1699, poussa. En 1711, la VOC envoya en Europe le premier café de Java, puis 2 000 livres en 1717. Les récits divergent sur l'itinéraire des plants (via le Malabar en Inde ou directement depuis Moka)."
    },
    "london-oxford": {
     "era": "1650–1652",
     "name": "Oxford et Londres",
     "place": "Londres (Cornhill), Angleterre",
     "short": "Oxford · Londres",
     "src": "13196f49",
     "summary": "Le premier café d'Angleterre ouvrit à Oxford en 1650. Le premier de Londres ouvrit à St. Michael's Alley, Cornhill (tract de 1652). Son propriétaire était Pasqua Rosee, serviteur de Daniel Edwards, négociant en marchandises turques qui importait le café. Au XVIIe siècle, le café arriva aussi par les Compagnies des Indes orientales britannique et néerlandaise."
    },
    "martinique-declieu": {
     "era": "1720",
     "name": "La Martinique et le capitaine de Clieu",
     "place": "Martinique, Caraïbes (territoire français)",
     "short": "Martinique",
     "src": "2f19d7d5",
     "summary": "En 1720, Gabriel de Clieu apporta des plants de caféier à la Martinique, avec des boutures obtenues du botaniste réticent Antoine de Jussieu. Une cinquantaine d'années plus tard, il y avait 18 680 arbres, et le café gagna Saint-Domingue (Haïti) à partir de 1734, le Mexique et d'autres îles. L'histoire selon laquelle il partagea sa ration d'eau avec les plants et les garda d'un Néerlandais est une anecdote non vérifiée."
    },
    "paris-jardin": {
     "era": "1669 et début du XVIIIe siècle",
     "name": "Paris et le Jardin du Roi",
     "place": "Paris, France",
     "short": "Paris",
     "src": "6a28d650",
     "summary": "En 1669, Soleiman Aga, ambassadeur du sultan Mehmed IV, arriva à Paris avec une grande quantité de grains de café et contribua à rendre le café à la mode. Plus tard, des représentants néerlandais aux négociations menant au traité d'Utrecht offrirent aux Français un caféier, cultivé ensuite au Jardin du Roi (prédécesseur du Jardin des Plantes) à Paris."
    },
    "thailand-royal": {
     "era": "années 1970–2015",
     "name": "Thaïlande : projets royaux du Nord",
     "place": "Doi Tung, Chiang Rai",
     "short": "Thaïlande · royal",
     "src": "e7fc167c",
     "summary": "La Thaïlande fut un entrant relativement tardif. Dans les années 1970, le roi Bhumibol Adulyadej lança des projets de café dans le Nord pour donner aux communautés une culture de rente à la place du pavot à opium. La Thaïlande devint exportatrice de café en 1976, et en 2015 l'UE accorda aux cafés de Doi Tung et de Doi Chang le statut d'AOP (PDO). Les sources que nous avons lues ne disent pas qui a introduit le café en Thaïlande, aucun lien n'est donc tracé."
    },
    "venice": {
     "era": "vers 1580–1645",
     "name": "Venise et l'Europe continentale",
     "place": "Venise, Italie",
     "short": "Venise",
     "src": "fd1aa045",
     "summary": "Le commerce de la République de Venise avec l'Égypte et l'Orient fit entrer le café ; les marchands vénitiens le vendaient à prix élevé aux riches, ce qui marque son introduction en Europe continentale. En 1591, Prospero Alpini fut le premier à publier une description de la plante en Europe, et en 1645 le premier café d'Europe continentale ouvrit à Venise. On ne sait pas si le pape a béni le café en 1600."
    },
    "vietnam-french": {
     "era": "1857–1999",
     "name": "Vietnam : époque française et Doi Moi",
     "place": "Hauts plateaux du centre, Dak Lak, Vietnam",
     "short": "Vietnam",
     "src": "4d875f9e",
     "summary": "On pense que des missionnaires français ont introduit le café au Vietnam en 1857 ; les premières plantations furent créées en 1888 dans les provinces de Ninh Binh et Quang Binh au Tonkin. Dans les années 1920, les Français ouvrirent des zones de production dans les hauts plateaux du centre, principalement à Dak Lak. Après les réformes du Doi Moi de 1986, la production explosa, et en 1999 le Vietnam dépassa la Colombie pour devenir le deuxième producteur mondial."
    },
    "yemen-mocha": {
     "era": "Milieu du XVe au XVIIe siècle",
     "name": "Le Yémen et le port de Moka",
     "place": "Port de Moka (Mokha), côte yéménite de la mer Rouge",
     "short": "Yémen · Moka",
     "src": "85785c72",
     "summary": "La plus ancienne preuve crédible de consommation de café date du milieu du XVe siècle, dans les cercles soufis du Yémen, qui l'utilisaient pour rester éveillés pendant les dévotions nocturnes (il pourrait être plus ancien). Vers 1414, le café était connu à La Mecque. Un tribunal de La Mecque l'interdit en 1511, et Soliman Ier annula l'interdiction en 1524. Jusqu'à la fin du XVIIe siècle, le port de Moka fut la seule porte d'entrée du café dans le monde."
    }
   },
   "regions": {
    "americas": {
     "cont": "Amériques",
     "name": "Les Amériques",
     "src": "32252bad"
    },
    "colonial-asia": {
     "cont": "Asie",
     "name": "Asie coloniale",
     "src": "bc3e2044"
    },
    "europe": {
     "cont": "Europe",
     "name": "Europe",
     "src": "fc7de3b9"
    },
    "horn-arabia": {
     "cont": "Afrique / Asie occidentale",
     "name": "Éthiopie et Arabie",
     "src": "37d6c59a"
    },
    "ottoman-world": {
     "cont": "Afrique du Nord / Asie occidentale",
     "name": "Monde ottoman",
     "src": "a600c1e1"
    },
    "se-asia": {
     "cont": "Asie",
     "name": "Asie du Sud-Est continentale",
     "src": "5b012e78"
    }
   },
   "site_regions": {
    "arabia": {
     "cont": "Asie occidentale",
     "name": "Arabie",
     "src": "b807265d"
    },
    "caribbean": {
     "cont": "Amérique du Nord et centrale",
     "name": "Caraïbes",
     "src": "8acb6b82"
    },
    "central-america": {
     "cont": "Amérique du Nord et centrale",
     "name": "Amérique centrale et Mexique",
     "src": "4d3c9c34"
    },
    "east-africa": {
     "cont": "Afrique",
     "name": "Afrique de l'Est",
     "src": "a2bd9aca"
    },
    "pacific": {
     "cont": "Océanie",
     "name": "Pacifique",
     "src": "faf55f2f"
    },
    "south-america": {
     "cont": "Amérique du Sud",
     "name": "Amérique du Sud",
     "src": "484512bb"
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
    "brazil": {
     "harvest": "mai–sept.",
     "name": "Brésil",
     "place": "Sud du Minas Gerais, Brésil",
     "short": "Brésil",
     "src": "b3593024",
     "summary": "Le Brésil produit environ un tiers du café mondial sur quelque 27 000 km², le Minas Gerais seul en fournissant environ la moitié. La plus grande partie est récoltée en saison sèche, de juin à septembre, en une seule grande récolte, et le terrain plat permet la récolte mécanisée, que selon Mercanta seul le Brésil utilise. Le gel noir de 1975 poussa les producteurs vers le Minas Gerais, et en 1999 le Brésil fut pionnier de la Cup of Excellence. L'altitude moyenne des caféiers est d'environ 1 100 m."
    },
    "burundi": {
     "harvest": "mars–juil.",
     "name": "Burundi",
     "place": "Province de Kayanza, nord du Burundi",
     "short": "Burundi",
     "src": "bc322e4f",
     "summary": "Les Belges introduisirent l'arabica au Burundi dans les années 1930. Aujourd'hui, plus de 800 000 familles cultivent le café, environ 250 arbres chacune, surtout des variétés apparentées au Bourbon. Le Burundi et le Rwanda partagent un défaut notoire, le « défaut de la pomme de terre » (potato defect), une désagréable odeur de pomme de terre crue. La fourchette d'altitude est une estimation (le point le plus bas du pays est le lac Tanganyika à 772 m et une ferme de Kayanza se situe à environ 2 000 m) ; nous n'avons trouvé aucune fourchette nationale dans les sources que nous avons pu ouvrir."
    },
    "colombia": {
     "harvest": "sept.–janv. principale · avr.–juin mitaca",
     "name": "Colombie",
     "place": "Eje Cafetero (Caldas, Quindío, Risaralda)",
     "short": "Colombie",
     "src": "e2068ee0",
     "summary": "Le plus ancien témoignage écrit sur le café en Colombie date de 1730, du père jésuite José Gumilla ; la première production commerciale enregistrée date de 1808, avec 100 sacs exportés de Cúcuta. La Fédération des caféiculteurs (FNC) fut fondée en 1927 et représente aujourd'hui plus de 500 000 producteurs, surtout de petites exploitations familiales. L'UNESCO a inscrit le paysage culturel du café en 2011. Le personnage fictif de Juan Valdez apparaît dans les publicités depuis 1958. Deux floraisons par an assurent un approvisionnement quasi permanent."
    },
    "costa-rica": {
     "harvest": "nov.–mars",
     "name": "Costa Rica",
     "place": "Los Santos et Vallée centrale, Costa Rica",
     "short": "Costa Rica",
     "src": "dd62a38b",
     "summary": "La culture du café au Costa Rica a commencé en 1779 sur le Plateau central. Au XIXe siècle, le gouvernement l'encouragea fortement en offrant des parcelles de terre, transformant l'économie coloniale en production organisée pour l'exportation. Environ 90 % de ses 50 000 exploitants sont de petits exploitants. Le meilleur café pousse à 1 200–1 700 m, pendant une saison hivernale plus courte ; le café des altitudes plus basses est de moindre qualité, selon les sources."
    },
    "el-salvador": {
     "harvest": "nov.–mars",
     "name": "Salvador",
     "place": "Chaîne d'Apaneca-Ilamatepec, ouest du Salvador",
     "short": "Salvador",
     "src": "cc692196",
     "summary": "Le Salvador a d'abord cultivé le café pour la consommation domestique au début du XIXe siècle ; vers le milieu du siècle, le gouvernement le favorisa par des exonérations fiscales, des exemptions de service militaire pour les ouvriers et l'absence de droits d'exportation pour les nouveaux producteurs. En 1880, il était presque la seule culture d'exportation. Le café a besoin d'une certaine altitude, contrairement à l'indigo. PROCAFE reconnaît sept régions qui diffèrent surtout par l'altitude et la saveur. Lors de la récolte 1984-85, des guérilleros exigèrent un « impôt de guerre » des plantations de l'est. Les altitudes régionales vont de 500 à 2 365 m."
    },
    "guatemala": {
     "harvest": "nov.–avr.",
     "name": "Guatemala",
     "place": "Vallée d'Antigua, Guatemala",
     "short": "Guatemala",
     "src": "dcf86f46",
     "summary": "Des missionnaires jésuites ont très probablement introduit le café au Guatemala. Au XIXe siècle, les gouvernements libéraux ouvrirent des terres au café, comme la loi de 1873 déclarant certaines terres côtières baldíos à vendre à bas prix, et le décret 170 de 1877. Il existe jusqu'à 300 microclimats, et huit régions produisant du Strictly Hard Bean ont été définies, comme Acatenango, cultivé sous un couvert dense sur des pentes allant jusqu'à 2 000 m près du volcan Fuego. Wikipédia donne 500–1 500 m ; les sources divergent donc sur l'altitude."
    },
    "guji": {
     "harvest": "oct.–janv.",
     "name": "Éthiopie · Guji",
     "place": "Zone de Guji, sud de l'Éthiopie (position approximative)",
     "short": "Guji",
     "src": "29de4e75",
     "summary": "Les sources que nous avons lues ne donnent ni altitude, ni saison, ni histoire propres au Guji ; on utilise donc la fourchette nationale éthiopienne comme approximation. Wikipédia ne cite le Guji que parmi les noms de cafés éthiopiens (avec Sidamo, Harar, Yirgacheffe, Kaffa) dans le litige de marque avec Starbucks. Contexte utile : depuis 2008, environ 90 % du café éthiopien est mis en commun via la bourse ECX, ce qui rend la traçabilité jusqu'à la ferme difficile."
    },
    "harrar": {
     "harvest": "oct.–janv.",
     "name": "Éthiopie · Harrar",
     "place": "Hauts plateaux de l'est autour de Harar, Éthiopie",
     "short": "Harrar",
     "src": "a1af22bf",
     "summary": "Selon Wikipédia, Harar se trouve dans les hauts plateaux de l'est de l'Éthiopie et produit l'un des plus anciens cafés encore cultivés. Au XIXe siècle, le café harari était le meilleur grade, face à « l'Abyssinie », le café sauvage de partout ailleurs. Il provient surtout d'arbres locaux sur de petites exploitations, est traité à sec, trié presque entièrement à la main, et traditionnellement classé longberry, shortberry et moka (peaberry). Aucune altitude propre à Harar n'a été trouvée ; la fourchette nationale est donc utilisée (la ville elle-même est à 1 885 m)."
    },
    "honduras": {
     "harvest": "nov.–avr.",
     "name": "Honduras",
     "place": "Marcala-Montecillos, Honduras",
     "short": "Honduras",
     "src": "de9a1e08",
     "summary": "Au XIXe siècle, le café hondurien en était à ses débuts ; sol et climat égalaient ceux du Guatemala, mais le transport vers la côte faisait défaut. En 1894, la production était d'environ 20 000 quintaux, dont seulement 10 % étaient exportés. Aujourd'hui, il y a six régions : Copán, Opalaca, Montecillos, Comayagua, El Paraíso et Agalta. Plus de 95 % des agriculteurs dépendent de la main-d'œuvre familiale, ce qui est inhabituel en Amérique centrale où les agriculteurs vieillissent. Les sources donnent 1 000–1 650 m."
    },
    "india-malabar": {
     "harvest": "Récolte nov.–févr. · mousson juin–sept.",
     "name": "Inde · Monsooned Malabar",
     "place": "Côte du Malabar, Karnataka et Kerala, Inde",
     "short": "Monsooned Malabar",
     "src": "6c680f9a",
     "summary": "Sous la domination britannique, le café cru expédié vers l'Europe passait près de six mois en mer sur des navires en bois autour du cap de Bonne-Espérance, où l'humidité et l'air marin faisaient pâlir les grains en jaune. Quand des navires plus rapides ont gardé les grains frais, ils n'avaient plus ce caractère, et un procédé fut conçu pour le recréer. Séchés au soleil, classés AA et A, les grains attendent en entrepôt, puis sont exposés aux vents de mousson pendant environ 12 à 16 semaines de juin à septembre, ratissés et retournés jusqu'à ce qu'ils gonflent et prennent une teinte or pâle. Il bénéficie du statut d'IG indien."
    },
    "jamaica": {
     "harvest": "mi-août–mai",
     "name": "Jamaïque Blue Mountain",
     "place": "Blue Mountains, est de la Jamaïque",
     "short": "Blue Mountain",
     "src": "9b8b39b2",
     "summary": "Le café est arrivé en Jamaïque en 1728 sous forme de Typica. Les Blue Mountains s'élèvent jusqu'à 2 256 m avec un climat frais, brumeux et très pluvieux. Le Coffee Industry Regulation Act dispose que le café Blue Mountain doit provenir des paroisses de St Andrew, St Thomas, Portland et St Mary et être certifié par l'autorité d'État. Plus de 80 % sont exportés vers le Japon, une relation née de l'expédition du 9 janvier 1967, aujourd'hui célébrée comme la Journée du café Blue Mountain."
    },
    "java": {
     "harvest": "mai–sept.",
     "name": "Indonésie · Java",
     "place": "Plateau d'Ijen, Java oriental",
     "short": "Java",
     "src": "619b1f9b",
     "summary": "À la fin des années 1800, des colons néerlandais établirent de grandes plantations sur le plateau d'Ijen, à Java oriental ; les cinq plus grands domaines (Blawan, Jampit, Pancoer, Kayumas, Tugosari) couvrent plus de 4 000 hectares. En 1876, la rouille du caféier (Hemileia vastatrix) anéantit la plupart des arabicas Typica d'Indonésie, et le robusta fut introduit à Java oriental en 1900 pour les remplacer. Les domaines d'Ijen utilisent le procédé humide avec contrôle de la qualité. Les chiffres d'altitude sont « plus de 1 400 m » (Wikipédia) et environ 1 370 m (Mercanta)."
    },
    "kenya": {
     "harvest": "oct.–janv. principale · mai–juil. fly crop",
     "name": "Kenya",
     "place": "Pentes du mont Kenya, région de Nyeri, centre du Kenya",
     "short": "Kenya",
     "src": "f9faa75e",
     "summary": "Le Kenya a commencé à cultiver le café relativement tard. Une source dit que les Pères du Saint-Esprit français ont introduit des arbres de La Réunion en 1893, une autre que les Britanniques ont commencé vers 1900, et Mercanta dit que des missionnaires écossais sont venus les premiers ; la date n'est donc pas établie. Les fermes des missions près de Nairobi furent le noyau du café kényan. Le Kenya Coffee Board fut créé en 1933 (Coffee Act). Aujourd'hui, ce sont surtout des petits exploitants en coopératives, qui vendent par la bourse de Nairobi."
    },
    "kona": {
     "harvest": "août–janv.",
     "name": "Hawaï · Kona",
     "place": "District de Kona, Grande Île d'Hawaï, pentes du Hualalai et du Mauna Loa",
     "short": "Kona",
     "src": "34a3ec65",
     "summary": "Le révérend Samuel Ruggles apporta le café dans le district de Kona en 1828 à partir de boutures brésiliennes, et le marchand anglais Henry Nicholas Greenwell contribua plus tard à bâtir la marque Kona. La zone longe la route 190 à 500–3 200 pieds (environ 152–975 m), avec environ 800 fermes, surtout de moins de 5 acres. Un porte-greffe Liberica jugé résistant aux nématodes en 2001 est greffé avec la variété Guatemala sous le nom de « Fukunaga ». La loi d'Hawaï autorise les étiquettes « Kona blend » à ne contenir qu'environ 10 % de Kona."
    },
    "laos": {
     "harvest": "nov.–janv. (arabica) · févr.–mars (robusta)",
     "name": "Laos · Plateau des Bolovens",
     "place": "Plateau des Bolovens, sud du Laos",
     "short": "Bolovens",
     "src": "f7a07b6b",
     "summary": "Les Français apportèrent des caféiers au Laos vers 1915, essayant d'abord le nord avant de trouver le sud idéal grâce à son sol volcanique riche en minéraux. Environ 95 % du café lao est récolté sur le plateau des Bolovens, à environ 1 000–1 350 m. Le café est la cinquième exportation, environ 20 000 tonnes par an dont 5 000 d'arabica, et le gouvernement encourage davantage d'arabica car il se vend plus cher. La production a chuté pendant les années de guerre et s'est depuis redressée."
    },
    "mexico": {
     "harvest": "nov.–mars",
     "name": "Mexique · Chiapas",
     "place": "État du Chiapas, sud du Mexique",
     "short": "Chiapas",
     "src": "3c95d5d4",
     "summary": "Le café est arrivé à Veracruz à la fin du XVIIIe siècle et au Chiapas à la fin du XIXe siècle, qui est devenu la principale région de culture. En 1989, l'État a démantelé l'INMECAFE, qui contrôlait la production depuis les années 1970, laissant les petits exploitants (surtout 10 ha ou moins) exposés à la volatilité des prix. En 1982, il y avait 497 456 ha de café, et dans les années 1970-80 il faisait vivre plus de deux millions de personnes. Notre fourchette d'altitude provient uniquement de districts de Veracruz que nous avons pu trouver ; c'est donc une estimation."
    },
    "panama": {
     "harvest": "nov.–mars",
     "name": "Panama · Boquete",
     "place": "Vallée de Boquete, Chiriquí, Panama",
     "short": "Boquete",
     "src": "bf5c4a2d",
     "summary": "Le café était cultivé dans la vallée de Boquete dès le début du XXe siècle, et Boquete est considérée comme la meilleure région. La variété Geisha est arrivée via la Tanzanie et le Costa Rica dans les années 1960, mais son profil exceptionnel n'a été reconnu qu'en 2004 ; en 2019, une livre de Geisha s'est vendue 1 029 $ aux enchères. Les chiffres d'altitude diffèrent largement : 700–1 070 m (Wikipédia), 1 000–1 600 m (Mercanta), 1 200–2 000 m (un autre guide)."
    },
    "peru": {
     "harvest": "mai–sept. (certaines sources dès mars)",
     "name": "Pérou",
     "place": "Vallée de Chanchamayo, centre du Pérou",
     "short": "Pérou",
     "src": "5c3f68fc",
     "summary": "Le café de la côte péruvienne fut longtemps surtout destiné à la consommation domestique ; les premières exportations, vers l'Allemagne et l'Angleterre, commencèrent en 1887, et le chemin de fer de l'Oroya aida à ouvrir la vallée de Chanchamayo. Environ 70 % est du Typica et 20 % du Caturra, et les petits exploitants se regroupent en coopératives comme CENFROCAFE à Jaén, avec plus de 80 associations d'agriculteurs. Environ 75 % de la zone de culture se situe à 1 000–1 800 m."
    },
    "rwanda": {
     "harvest": "mars–juil.",
     "name": "Rwanda",
     "place": "Ouest du Rwanda, près du lac Kivu",
     "short": "Rwanda",
     "src": "55820c45",
     "summary": "L'Allemagne introduisit le café au Rwanda au début des années 1900 (aucune année exacte donnée), et sous la domination belge la production était obligatoire. Après le génocide de 1994, le café devint un outil de reconstruction : l'USAID investit 10 millions de dollars dans des stations de lavage et la formation des agriculteurs en 2001-2006. En 2025, il y avait 400 000 petites exploitations et 97 % de la production était de l'arabica, surtout du Bourbon, à raison de 20 000 à 22 000 tonnes par an."
    },
    "sidamo": {
     "harvest": "oct.–janv.",
     "name": "Éthiopie · Sidamo",
     "place": "Hauts plateaux au sud du lac Awasa, vallée du Rift, Éthiopie",
     "short": "Sidamo",
     "src": "35b531fc",
     "summary": "Le Sidamo (ou Sidama ; ce dernier désigne le peuple sidama, tandis que Sidamo était l'ancienne province) couvre plus de 20 woredas aux microclimats et altitudes variés, de sorte que de nombreux grades et profils en tasse sont vendus sous un seul nom. C'est l'un des trois noms régionaux éthiopiens protégés (avec Harrar et Yirgacheffe), avec plus de 50 coopératives et plus de 200 stations de lavage. Wikipédia dit que la région sidama est « très probablement » l'origine du café."
    },
    "sumatra": {
     "harvest": "mai–sept.",
     "name": "Indonésie · Sumatra",
     "place": "Hauts plateaux du Gayo autour de Takengon, nord de Sumatra",
     "short": "Sumatra",
     "src": "48dee865",
     "summary": "Dans le nord de Sumatra, le café fut d'abord cultivé près du lac Toba en 1888, puis dans les hauts plateaux du Gayo près du lac Laut Tawar en 1924. Le nom Mandheling vient du peuple mandailing de la région de Tapanuli et est un nom commercial, non un district. La méthode traditionnelle est le Giling Basah (décorticage humide) : les producteurs dépulpent à la ferme et font sécher brièvement avant le décorticage. Le café du Gayo est cultivé par de petits exploitants sous des arbres d'ombrage et est enregistré comme indication géographique en Indonésie, dans l'UE et au Royaume-Uni."
    },
    "tanzania": {
     "harvest": "juil.–déc. (certaines sources oct.–févr.)",
     "name": "Tanzanie · Kilimandjaro",
     "place": "Contreforts du Kilimandjaro, nord de la Tanzanie",
     "short": "Kilimandjaro",
     "src": "8ec5cf75",
     "summary": "Selon Wikipédia, le café est arrivé d'Éthiopie au XVIe siècle, et les Haya du nord-ouest faisaient bouillir des grains de robusta, les cuisaient à la vapeur avec des herbes et mâchaient le mélange comme stimulant ; les grains servaient aussi de monnaie. En 1911, des colons allemands imposèrent la plantation d'arabica à Bukoba. L'arabica représente environ 70 % de la production, le robusta 30 %, plus de 90 % des exploitations sont de petites exploitations, et le nord du Kilimandjaro est l'une des neuf principales régions d'arabica."
    },
    "thailand-north": {
     "harvest": "nov.–mars",
     "name": "Nord de la Thaïlande (Doi Chang, Doi Tung)",
     "place": "Hauts plateaux du nord, Chiang Rai",
     "short": "Doi Chang · Doi Tung",
     "src": "939cdb51",
     "summary": "Dans les années 1970, le roi Bhumibol lança des projets de café dans le Nord pour donner aux communautés une culture de rente à la place de l'opium. La Thaïlande devint exportatrice en 1976. Doi Tung compte environ 15 km² de café, quelque 3,5 millions d'arbres, et presque la moitié de la population cultive le café ; l'UE a accordé à Doi Tung et Doi Chang le statut d'AOP (PDO) en 2015. L'altitude indiquée ici provient d'une seule source (The World Atlas of Coffee) ; Wikipédia dit que 800–1 200 m conviennent au café biologique."
    },
    "thailand-robusta": {
     "harvest": "déc.–janv. (certaines sources jusqu'en févr.)",
     "name": "Robusta du sud de la Thaïlande (Chumphon, Ranong)",
     "place": "District de Tha Sae, Chumphon",
     "short": "Chumphon · Ranong",
     "src": "5bf4dd5a",
     "summary": "Le sud de la Thaïlande cultive surtout du robusta, à Chumphon, Surat Thani, Nakhon Si Thammarat, Krabi, Phang Nga et Ranong. Wikipédia rapporte environ 80 000 tonnes de robusta du sud, dont environ un quart consommé dans le pays, et dit que Chumphon représente à lui seul environ 60 % du café national. Une étude de plantations dans quatre provinces a mesuré des altitudes de seulement 82–483 m, alors que The World Atlas of Coffee donne 800–1 200 m ; elles se contredisent et nous avons choisi les valeurs mesurées."
    },
    "toraja": {
     "harvest": "juil.–sept. (certaines sources juin–déc.)",
     "name": "Indonésie · Toraja, Sulawesi",
     "place": "Hauts plateaux de Toraja et d'Enrekang, Sulawesi du Sud",
     "short": "Toraja",
     "src": "e0184dde",
     "summary": "La principale région d'arabica de haute altitude de Sulawesi est constituée des hauts plateaux de Toraja et du district d'Enrekang au sud, commercialisés par la ville de Kalosi, devenue une marque de spécialité réputée. Sous les Néerlandais, le café était vendu sous le nom de Kalossi, d'après le marché. Mamasa et Gowa produisent aussi mais sont moins connus ; la plupart du café est cultivé par de petits exploitants. Les sources donnent des altitudes (1 100–1 800 m et 1 400–1 900 m) et des saisons différentes ; nous utilisons donc le recoupement et le marquons comme contesté."
    },
    "vietnam": {
     "harvest": "oct.–févr. (robusta)",
     "name": "Vietnam · Hauts plateaux du centre",
     "place": "Plateau de Dak Lak (Buon Ma Thuot), Vietnam",
     "short": "Hauts plateaux du centre",
     "src": "91f5e641",
     "summary": "Les hauts plateaux du centre détiennent environ 60 % des sols basaltiques du Vietnam, et le café y est la plus importante culture industrielle, sur plus de 290 000 hectares. Les Français ouvrirent la production de Dak Lak dans les années 1920 ; la guerre du Vietnam perturba ensuite la région de Buon Ma Thuot et l'agriculture fut collectivisée. Après les réformes du Doi Moi de 1986, la production explosa, et en 1999 le Vietnam dépassa la Colombie pour devenir le deuxième producteur. Le robusta représente 97 % de la production. Les plateaux se situent à environ 500–1 000 m."
    },
    "yemen": {
     "harvest": "Récoltes d'été et d'hiver (mois non trouvés)",
     "name": "Yémen (Moka)",
     "place": "Montagnes du Haraz, ouest du Yémen",
     "short": "Yémen",
     "src": "4f2c65e0",
     "summary": "Le café yéménite pousse sur des terrasses de montagne et dans d'étroites vallées, à environ 1 000 à 2 400 m au-dessus de la plaine de la Tihama, les champs semblant suspendus aux pentes. Il était exporté par le port de Moka, d'où le nom de « Moka » donné aux grains. La plupart des cerises sont séchées entières sur les toits. Une fiche sectorielle donne une superficie d'environ 34 497 hectares et environ un million de personnes concernées. Les chiffres d'altitude diffèrent selon les sources, et les mois exacts de récolte n'ont pas été trouvés."
    },
    "yirgacheffe": {
     "harvest": "oct.–janv.",
     "name": "Éthiopie · Yirgacheffe",
     "place": "Ville de Yirgachefe, zone de Gedeo, sud de l'Éthiopie",
     "short": "Yirgacheffe",
     "src": "90f0da22",
     "summary": "Yirgacheffe fait partie de la région du Sidamo mais est devenu assez célèbre pour être séparé en micro-région à part entière, une marque déposée du gouvernement éthiopien. Les collines semblent densément boisées mais sont très peuplées, les villages cultivant du « café de jardin » autour de leurs maisons. Il y a environ 26 coopératives représentant quelque 43 794 agriculteurs et environ 62 004 hectares de café de jardin ; la production est majoritairement lavée."
    }
   }
  },
  "it": {
   "edges": {
    "amsterdam>paris-jardin": {
     "how": "I rappresentanti olandesi regalarono la pianta ai francesi. L'anno esatto non è indicato nella fonte che abbiamo letto (il Trattato di Utrecht risale al 1713). La linea terrestre è approssimativa.",
     "src": "8e46c238"
    },
    "cairo-mamluk>istanbul-1554": {
     "how": "Mercanti di Aleppo e Damasco aprirono la prima caffetteria di Istanbul nel 1554. I punti intermedi sono le città d'origine dei mercanti, non un percorso di viaggio confermato.",
     "src": "d670b8cd"
    },
    "cairo-mamluk>venice": {
     "how": "Il commercio di Venezia con l'Egitto e l'Oriente portò il caffè a Venezia. La linea marittima è un percorso approssimativo.",
     "src": "5f3de72c"
    },
    "ethiopia-kaldi>yemen-mocha": {
     "how": "Nessun documento indica il percorso o l'anno esatto. Le fonti che abbiamo letto dicono solo che la più antica prova credibile del consumo si trova nello Yemen a metà del XV secolo.",
     "src": "c37cfef6"
    },
    "india-baba-budan>java-batavia": {
     "how": "La pagina di Wikipedia sul caffè di Giava dice che il governatore olandese del Malabar inviò piantine dallo Yemen a Batavia, mentre la sua pagina sulla storia del caffè dice che Witsen sollecitò di procurarsi le piante direttamente a Mocha. I resoconti divergono, perciò questo collegamento è contestato.",
     "src": "1a3d6a6f"
    },
    "istanbul-1554>london-oxford": {
     "how": "Daniel Edwards, commerciante di merci turche, importò il caffè per la prima caffetteria di Londra. È solo una linea indicativa; non abbiamo trovato alcuna fonte sul percorso di spedizione.",
     "src": "e6e5c109"
    },
    "java-batavia>amsterdam": {
     "how": "La VOC spedì il primo caffè di Giava in Europa nel 1711 e 2.000 libbre nel 1717. Il percorso marittimo è approssimativo.",
     "src": "c66a48bb"
    },
    "java-batavia>brazil-palheta": {
     "how": "Secondo Wikipedia, i semi che Palheta portò di contrabbando discendono da piante portate dallo Yemen a Batavia, via Guyana francese. Questa linea mostra una discendenza, non una rotta navale, e non abbiamo trovato alcuna fonte che copra ogni passaggio.",
     "src": "9ec14ceb"
    },
    "paris-jardin>martinique-declieu": {
     "how": "La data del 1720 è fornita da Wikipedia, ma gli aneddoti sul viaggio (acqua condivisa, un olandese) non sono verificati. Il percorso marittimo è approssimativo.",
     "src": "7427e864"
    },
    "paris-jardin>vietnam-french": {
     "how": "Wikipedia dice «si ritiene» e non indica la fonte delle piante. È solo una linea indicativa.",
     "src": "4fdc1d51"
    },
    "yemen-mocha>amsterdam": {
     "how": "Pieter van den Broecke ottenne le piante a Mocha e le portò ad Amsterdam nel 1616. Il percorso intorno al Capo di Buona Speranza è approssimativo.",
     "src": "b3436e17"
    },
    "yemen-mocha>cairo-mamluk": {
     "how": "I pellegrini della Mecca diffusero il caffè, che all'inizio del Cinquecento raggiunse l'Egitto mamelucco. La linea blu lungo il Mar Rosso è un percorso approssimativo, non la prova di una nave specifica.",
     "src": "cf4eed64"
    },
    "yemen-mocha>india-baba-budan": {
     "how": "Una storia tradizionale, non un percorso confermato.",
     "src": "248955d3"
    }
   },
   "nodes": {
    "amsterdam": {
     "era": "1616–1658",
     "name": "Amsterdam e l'Hortus Botanicus",
     "place": "Amsterdam, Paesi Bassi",
     "short": "Amsterdam",
     "src": "9f586e71",
     "summary": "Nel 1616 il mercante olandese Pieter van den Broecke ottenne a Mocha piante di caffè gelosamente custodite e le portò all'Hortus Botanicus di Amsterdam, dove prosperarono nelle serre. Nel 1658 gli olandesi iniziarono la coltivazione a Ceylon (Sri Lanka), concentrandosi poi su Giava."
    },
    "brazil-palheta": {
     "era": "1727 e XIX secolo",
     "name": "Il Brasile e Palheta",
     "place": "Belém, Pará, Brasile",
     "short": "Brasile",
     "src": "eef6b54e",
     "summary": "Nel 1727 il tenente colonnello Francisco de Melo Palheta piantò il primo caffè in Brasile, nel Pará, con semi della Guyana francese; il re Giovanni V del Portogallo lo aveva inviato. La storia secondo cui la moglie del governatore gli avrebbe fatto avere dei semi in un mazzo di fiori è una leggenda. La coltivazione prese slancio dopo l'indipendenza del 1822, e il Brasile divenne il primo produttore mondiale a metà dell'Ottocento (le fonti indicano date dal 1830 al 1852)."
    },
    "cairo-mamluk": {
     "era": "Inizio del XVI secolo",
     "name": "Il Cairo sotto i Mamelucchi",
     "place": "Il Cairo, Egitto",
     "short": "Il Cairo",
     "src": "15452d11",
     "summary": "All'inizio del Cinquecento il caffè si diffuse dallo Yemen all'Egitto mamelucco. Intorno all'Università di Al-Azhar al Cairo comparvero le caffetterie, poi in Siria, soprattutto ad Aleppo. Anche il Cairo emise un divieto sul caffè nel 1532."
    },
    "ethiopia-kaldi": {
     "era": "Leggenda (prima fonte scritta: 1671)",
     "name": "Gli altopiani etiopi e la leggenda di Kaldi",
     "place": "Altopiani dell'Etiopia sud-occidentale (area di Kaffa, approssimativo)",
     "short": "Leggenda di Kaldi",
     "src": "a2fd5bc7",
     "summary": "Coffea arabica è originaria degli altopiani sud-occidentali dell'Etiopia. Secondo la leggenda, un capraio notò che le sue capre erano piene di energia dopo aver mangiato delle bacche. La versione più antica nota risale al 1671, perciò è probabilmente apocrifa. Il nome Kaldi sembra un'aggiunta del XX secolo. Non esistono prove confermate del caffè come bevanda prima del XV secolo."
    },
    "india-baba-budan": {
     "era": "Inizio del XVII secolo (tradizione)",
     "name": "Colline di Baba Budan, India meridionale",
     "place": "Colline di Baba Budangiri, Chikmagalur, Karnataka",
     "short": "Baba Budan",
     "src": "5723d4dc",
     "summary": "Secondo la tradizione, il santo musulmano Baba Budan fece uscire di contrabbando da Mocha sette chicchi di caffè nascosti nella barba, al ritorno da un pellegrinaggio alla Mecca, e li piantò sulle colline di Chandragiri (Baba Budangiri) nel Karnataka, l'inizio tradizionale della coltivazione del caffè in India. L'esportazione di chicchi grezzi era allora vietata. I dettagli sono tradizione; le fonti che abbiamo letto non indicano alcun documento coevo."
    },
    "istanbul-1554": {
     "era": "1554",
     "name": "Istanbul e la prima caffetteria",
     "place": "Quartiere di Tahtakale, Istanbul",
     "short": "Istanbul",
     "src": "ab95a57d",
     "summary": "Secondo il cronista ottomano Ibrahim Pecevi, il caffè arrivò a Istanbul nel 1554, quando due mercanti arabi, Hakem di Aleppo e Shems di Damasco, aprirono la prima caffetteria nel quartiere di Tahtakale."
    },
    "java-batavia": {
     "era": "1696–1717",
     "name": "Giava olandese",
     "place": "Batavia (Giacarta), Giava",
     "short": "Giava olandese",
     "src": "844103a7",
     "summary": "Nel 1696 gli olandesi tentarono di inviare piantine di arabica dallo Yemen a Batavia (Giacarta); il primo carico fallì a causa di un'inondazione, il secondo del 1699 attecchì. Nel 1711 la VOC mandò in Europa il primo caffè di Giava, e 2.000 libbre nel 1717. I resoconti divergono sul percorso delle piantine (via Malabar in India o direttamente da Mocha)."
    },
    "london-oxford": {
     "era": "1650–1652",
     "name": "Oxford e Londra",
     "place": "Londra (Cornhill), Inghilterra",
     "short": "Oxford · Londra",
     "src": "13196f49",
     "summary": "La prima caffetteria d'Inghilterra aprì a Oxford nel 1650. La prima di Londra aprì a St. Michael's Alley, Cornhill (volantino del 1652). Il suo proprietario era Pasqua Rosee, servitore di Daniel Edwards, commerciante di merci turche che importava il caffè. Nel XVII secolo il caffè arrivò anche tramite le Compagnie delle Indie Orientali britannica e olandese."
    },
    "martinique-declieu": {
     "era": "1720",
     "name": "La Martinica e il capitano de Clieu",
     "place": "Martinica, Caraibi (territorio francese)",
     "short": "Martinica",
     "src": "2f19d7d5",
     "summary": "Nel 1720 Gabriel de Clieu portò piantine di caffè alla Martinica, con talee ottenute dal riluttante botanico Antoine de Jussieu. Circa 50 anni dopo c'erano 18.680 alberi, e il caffè si diffuse a Saint-Domingue (Haiti) dal 1734, in Messico e in altre isole. La storia secondo cui avrebbe diviso la sua razione d'acqua con le piante e le avrebbe protette da un olandese è un aneddoto non verificato."
    },
    "paris-jardin": {
     "era": "1669 e inizio del XVIII secolo",
     "name": "Parigi e il Jardin du Roi",
     "place": "Parigi, Francia",
     "short": "Parigi",
     "src": "6a28d650",
     "summary": "Nel 1669 Soleiman Agha, ambasciatore del sultano Maometto IV, arrivò a Parigi con una grande quantità di chicchi di caffè e contribuì a rendere il caffè di moda. Più tardi, rappresentanti olandesi ai negoziati che portarono al Trattato di Utrecht regalarono ai francesi una pianta di caffè, coltivata poi al Jardin du Roi (precursore del Jardin des Plantes) a Parigi."
    },
    "thailand-royal": {
     "era": "anni Settanta–2015",
     "name": "Thailandia: progetti reali del nord",
     "place": "Doi Tung, Chiang Rai",
     "short": "Thailandia · reale",
     "src": "e7fc167c",
     "summary": "La Thailandia è arrivata relativamente tardi. Negli anni Settanta il re Bhumibol Adulyadej avviò progetti di caffè nel nord per dare alle comunità una coltura da reddito al posto del papavero da oppio. La Thailandia divenne esportatrice di caffè nel 1976, e nel 2015 l'UE concesse ai caffè di Doi Tung e Doi Chang lo status di DOP (PDO). Le fonti che abbiamo letto non dicono chi portò per primo il caffè in Thailandia, perciò non viene tracciato alcun collegamento."
    },
    "venice": {
     "era": "1580 circa–1645",
     "name": "Venezia e l'Europa continentale",
     "place": "Venezia, Italia",
     "short": "Venezia",
     "src": "fd1aa045",
     "summary": "Il commercio della Repubblica di Venezia con l'Egitto e l'Oriente portò il caffè; i mercanti veneziani lo vendevano ai ricchi a prezzi elevati, e fu così introdotto nell'Europa continentale. Nel 1591 Prospero Alpini fu il primo a pubblicare in Europa una descrizione della pianta, e nel 1645 la prima caffetteria dell'Europa continentale aprì a Venezia. Non è chiaro se il papa abbia benedetto il caffè nel 1600."
    },
    "vietnam-french": {
     "era": "1857–1999",
     "name": "Vietnam: epoca francese e Doi Moi",
     "place": "Altopiani centrali, Dak Lak, Vietnam",
     "short": "Vietnam",
     "src": "4d875f9e",
     "summary": "Si ritiene che missionari francesi abbiano portato per primi il caffè in Vietnam nel 1857; le prime piantagioni furono create nel 1888 nelle province di Ninh Binh e Quang Binh nel Tonchino. Negli anni Venti i francesi aprirono zone di produzione negli altopiani centrali, soprattutto a Dak Lak. Dopo le riforme del Doi Moi del 1986 la produzione aumentò rapidamente, e nel 1999 il Vietnam superò la Colombia diventando il secondo produttore mondiale."
    },
    "yemen-mocha": {
     "era": "Metà del XV–XVII secolo",
     "name": "Lo Yemen e il porto di Mocha",
     "place": "Porto di Mocha (Mokha), costa yemenita del Mar Rosso",
     "short": "Yemen · Mocha",
     "src": "85785c72",
     "summary": "La più antica prova credibile del consumo di caffè risale alla metà del XV secolo, negli ambienti sufi dello Yemen, che lo usavano per restare svegli durante le devozioni notturne (potrebbe essere più antico). Nel 1414 il caffè era noto alla Mecca. Un tribunale della Mecca lo vietò nel 1511, e Solimano I annullò il divieto nel 1524. Fino alla fine del XVII secolo il porto di Mocha fu l'unica porta d'accesso del caffè al mondo."
    }
   },
   "regions": {
    "americas": {
     "cont": "Americhe",
     "name": "Le Americhe",
     "src": "32252bad"
    },
    "colonial-asia": {
     "cont": "Asia",
     "name": "Asia coloniale",
     "src": "bc3e2044"
    },
    "europe": {
     "cont": "Europa",
     "name": "Europa",
     "src": "fc7de3b9"
    },
    "horn-arabia": {
     "cont": "Africa / Asia occidentale",
     "name": "Etiopia e Arabia",
     "src": "37d6c59a"
    },
    "ottoman-world": {
     "cont": "Nord Africa / Asia occidentale",
     "name": "Mondo ottomano",
     "src": "a600c1e1"
    },
    "se-asia": {
     "cont": "Asia",
     "name": "Sud-est asiatico continentale",
     "src": "5b012e78"
    }
   },
   "site_regions": {
    "arabia": {
     "cont": "Asia occidentale",
     "name": "Arabia",
     "src": "b807265d"
    },
    "caribbean": {
     "cont": "Nord e Centro America",
     "name": "Caraibi",
     "src": "8acb6b82"
    },
    "central-america": {
     "cont": "Nord e Centro America",
     "name": "America Centrale e Messico",
     "src": "4d3c9c34"
    },
    "east-africa": {
     "cont": "Africa",
     "name": "Africa orientale",
     "src": "a2bd9aca"
    },
    "pacific": {
     "cont": "Oceania",
     "name": "Pacifico",
     "src": "faf55f2f"
    },
    "south-america": {
     "cont": "Sud America",
     "name": "Sud America",
     "src": "484512bb"
    },
    "south-asia": {
     "cont": "Asia",
     "name": "Asia meridionale",
     "src": "e7653c89"
    },
    "southeast-asia": {
     "cont": "Asia",
     "name": "Sud-est asiatico",
     "src": "526b9b3a"
    }
   },
   "sites": {
    "brazil": {
     "harvest": "mag–set",
     "name": "Brasile",
     "place": "Minas Gerais meridionale, Brasile",
     "short": "Brasile",
     "src": "b3593024",
     "summary": "Il Brasile produce circa un terzo del caffè mondiale su circa 27.000 km², con il solo Minas Gerais che ne dà circa la metà. La maggior parte viene raccolta nella stagione secca, da giugno a settembre, in un unico grande raccolto, e il terreno pianeggiante consente la raccolta meccanizzata, che secondo Mercanta usa solo il Brasile. La gelata nera del 1975 spinse i coltivatori verso il Minas Gerais, e nel 1999 il Brasile fu pioniere della Cup of Excellence. L'altitudine media del caffè è di circa 1.100 m."
    },
    "burundi": {
     "harvest": "mar–lug",
     "name": "Burundi",
     "place": "Provincia di Kayanza, Burundi settentrionale",
     "short": "Burundi",
     "src": "bc322e4f",
     "summary": "I belgi portarono l'arabica in Burundi negli anni Trenta. Oggi più di 800.000 famiglie coltivano il caffè, circa 250 piante ciascuna, per lo più varietà affini al Bourbon. Burundi e Ruanda condividono un difetto famigerato, il «difetto della patata» (potato defect), uno sgradevole odore di patata cruda. L'intervallo di altitudine è una stima (il punto più basso del paese è il lago Tanganica a 772 m e una fattoria di Kayanza è a circa 2.000 m); nelle fonti che siamo riusciti ad aprire non abbiamo trovato un intervallo nazionale."
    },
    "colombia": {
     "harvest": "set–gen principale · apr–giu mitaca",
     "name": "Colombia",
     "place": "Eje Cafetero (Caldas, Quindío, Risaralda)",
     "short": "Colombia",
     "src": "e2068ee0",
     "summary": "La più antica testimonianza scritta sul caffè in Colombia risale al 1730, del gesuita José Gumilla; la prima produzione commerciale registrata è del 1808, con 100 sacchi esportati da Cúcuta. La Federazione dei Coltivatori di Caffè (FNC) fu fondata nel 1927 e rappresenta oggi oltre 500.000 produttori, per lo più piccole aziende familiari. L'UNESCO ha iscritto il Paesaggio culturale del caffè nel 2011. Il personaggio immaginario Juan Valdez compare nelle pubblicità dal 1958. Due fioriture all'anno garantiscono un'offerta quasi continua."
    },
    "costa-rica": {
     "harvest": "nov–mar",
     "name": "Costa Rica",
     "place": "Los Santos e Valle Central, Costa Rica",
     "short": "Costa Rica",
     "src": "dd62a38b",
     "summary": "La coltivazione del caffè in Costa Rica iniziò nel 1779 sull'Altopiano Centrale. Nell'Ottocento il governo la incoraggiò fortemente offrendo appezzamenti di terra, trasformando l'economia coloniale in una produzione organizzata per l'esportazione. Circa il 90% dei suoi 50.000 agricoltori sono piccoli produttori. Il caffè migliore cresce a 1.200-1.700 m in una stagione invernale più breve; il caffè delle quote più basse è di qualità inferiore, secondo le fonti."
    },
    "el-salvador": {
     "harvest": "nov–mar",
     "name": "El Salvador",
     "place": "Catena di Apaneca-Ilamatepec, El Salvador occidentale",
     "short": "El Salvador",
     "src": "cc692196",
     "summary": "El Salvador coltivò per la prima volta il caffè per uso domestico all'inizio dell'Ottocento; verso la metà del secolo il governo lo favorì con sgravi fiscali, esenzioni dal servizio militare per i lavoratori e nessun dazio all'esportazione per i nuovi produttori. Nel 1880 era quasi l'unica coltura di esportazione. Il caffè richiede una certa altitudine, a differenza dell'indaco. PROCAFE riconosce sette regioni che differiscono soprattutto per altitudine e sapore. Nel raccolto 1984-85 i guerriglieri pretesero una «tassa di guerra» dalle piantagioni orientali. Le altitudini regionali vanno da 500 a 2.365 m."
    },
    "guatemala": {
     "harvest": "nov–apr",
     "name": "Guatemala",
     "place": "Valle di Antigua, Guatemala",
     "short": "Guatemala",
     "src": "dcf86f46",
     "summary": "Missionari gesuiti molto probabilmente introdussero il caffè in Guatemala. Nell'Ottocento i governi liberali aprirono terre al caffè, come la legge del 1873 che dichiarava baldíos alcune terre costiere da vendere a basso prezzo, e il decreto 170 del 1877. Ci sono fino a 300 microclimi, e sono state definite otto regioni che producono Strictly Hard Bean, come Acatenango, coltivato sotto fitta ombra su pendii fino a 2.000 m vicino al vulcano Fuego. Wikipedia indica 500-1.500 m, perciò le fonti sull'altitudine divergono."
    },
    "guji": {
     "harvest": "ott–gen",
     "name": "Etiopia · Guji",
     "place": "Zona di Guji, Etiopia meridionale (posizione approssimativa)",
     "short": "Guji",
     "src": "29de4e75",
     "summary": "Le fonti che abbiamo letto non danno altitudine, stagione o storia specifiche del Guji, perciò si usa come approssimazione l'intervallo nazionale etiope. Wikipedia cita il Guji solo tra i nomi dei caffè etiopi (con Sidamo, Harar, Yirgacheffe, Kaffa) nella disputa sul marchio con Starbucks. Un contesto utile: dal 2008 circa il 90 per cento del caffè etiope viene raccolto tramite la borsa ECX, il che rende difficile la tracciabilità fino alla fattoria."
    },
    "harrar": {
     "harvest": "ott–gen",
     "name": "Etiopia · Harrar",
     "place": "Altopiani orientali intorno a Harar, Etiopia",
     "short": "Harrar",
     "src": "a1af22bf",
     "summary": "Secondo Wikipedia, Harar si trova negli altopiani orientali dell'Etiopia ed è uno dei caffè più antichi ancora prodotti. Nell'Ottocento il caffè harari era il grado migliore, rispetto all'«Abissinia», il caffè selvatico di ogni altro luogo. Proviene soprattutto da alberi autoctoni in piccole aziende, è lavorato a secco, selezionato quasi interamente a mano e tradizionalmente classificato longberry, shortberry e Mocha (peaberry). Non è stata trovata un'altitudine specifica per Harar, perciò si usa l'intervallo nazionale (la città stessa si trova a 1.885 m)."
    },
    "honduras": {
     "harvest": "nov–apr",
     "name": "Honduras",
     "place": "Marcala-Montecillos, Honduras",
     "short": "Honduras",
     "src": "de9a1e08",
     "summary": "Nell'Ottocento il caffè dell'Honduras era agli inizi; suolo e clima erano pari a quelli del Guatemala, ma mancava il trasporto verso la costa. Nel 1894 la produzione era di circa 20.000 quintali, dei quali solo il 10% veniva esportato. Oggi ci sono sei regioni: Copán, Opalaca, Montecillos, Comayagua, El Paraíso e Agalta. Oltre il 95% degli agricoltori si affida alla manodopera familiare, il che è insolito in America Centrale, dove gli agricoltori invecchiano. Le fonti indicano 1.000-1.650 m."
    },
    "india-malabar": {
     "harvest": "Raccolta nov–feb · monsone giu–set",
     "name": "India · Monsooned Malabar",
     "place": "Costa del Malabar, Karnataka e Kerala, India",
     "short": "Monsooned Malabar",
     "src": "6c680f9a",
     "summary": "Sotto il dominio britannico il caffè crudo spedito in Europa trascorreva quasi sei mesi su navi di legno intorno al Capo di Buona Speranza, dove l'umidità e l'aria di mare facevano diventare i chicchi giallo pallido. Quando navi più veloci mantennero freschi i chicchi, questi persero quel carattere, e fu ideato un processo per ricrearlo. Essiccati al sole e classificati AA e A, i chicchi attendono nei magazzini, poi sono esposti ai venti monsonici per circa 12-16 settimane da giugno a settembre, rastrellati e rivoltati finché si gonfiano e diventano oro pallido. Ha lo status di IG indiana."
    },
    "jamaica": {
     "harvest": "metà ago–mag",
     "name": "Giamaica Blue Mountain",
     "place": "Blue Mountains, Giamaica orientale",
     "short": "Blue Mountain",
     "src": "9b8b39b2",
     "summary": "Il caffè arrivò in Giamaica nel 1728 come Typica. Le Blue Mountains raggiungono i 2.256 m con un clima fresco, nebbioso e molto piovoso. Il Coffee Industry Regulation Act stabilisce che il caffè Blue Mountain deve provenire dalle parrocchie di St Andrew, St Thomas, Portland e St Mary ed essere certificato dall'autorità statale. Oltre l'80% è esportato in Giappone, un rapporto iniziato con la spedizione del 9 gennaio 1967, oggi celebrata come Blue Mountain Coffee Day."
    },
    "java": {
     "harvest": "mag–set",
     "name": "Indonesia · Giava",
     "place": "Altopiano di Ijen, Giava orientale",
     "short": "Giava",
     "src": "619b1f9b",
     "summary": "Alla fine dell'Ottocento i coloni olandesi stabilirono grandi piantagioni sull'altopiano di Ijen a Giava orientale; le cinque tenute più grandi (Blawan, Jampit, Pancoer, Kayumas, Tugosari) coprono oltre 4.000 ettari. Nel 1876 la ruggine del caffè (Hemileia vastatrix) distrusse la maggior parte dell'Arabica Typica in tutta l'Indonesia, e nel 1900 la Robusta fu introdotta a Giava orientale come sostituto. Le tenute di Ijen usano il metodo umido con controllo di qualità. Le cifre sull'altitudine sono «più di 1.400 m» (Wikipedia) e circa 1.370 m (Mercanta)."
    },
    "kenya": {
     "harvest": "ott–gen principale · mag–lug fly crop",
     "name": "Kenya",
     "place": "Pendici del Monte Kenya, zona di Nyeri, Kenya centrale",
     "short": "Kenya",
     "src": "f9faa75e",
     "summary": "Il Kenya iniziò a coltivare il caffè relativamente tardi. Una fonte dice che i Padri dello Spirito Santo francesi introdussero alberi da La Réunion nel 1893, un'altra che gli inglesi iniziarono intorno al 1900, e Mercanta dice che i primi furono missionari scozzesi, perciò la data non è stabilita. Le fattorie delle missioni vicino a Nairobi furono il nucleo del caffè keniano. Il Kenya Coffee Board fu istituito nel 1933 (Coffee Act). Oggi sono per lo più piccoli produttori in cooperative, che vendono tramite la borsa di Nairobi."
    },
    "kona": {
     "harvest": "ago–gen",
     "name": "Hawaii · Kona",
     "place": "Distretto di Kona, Big Island delle Hawaii, pendici dell'Hualalai e del Mauna Loa",
     "short": "Kona",
     "src": "34a3ec65",
     "summary": "Il reverendo Samuel Ruggles portò il caffè nel distretto di Kona nel 1828 da talee brasiliane, e il mercante inglese Henry Nicholas Greenwell contribuì in seguito a costruire il marchio Kona. La fascia corre lungo la Route 190 a 500-3.200 piedi (circa 152-975 m) con circa 800 fattorie, per lo più sotto i 5 acri. Un portinnesto di Liberica risultato resistente ai nematodi nel 2001 viene innestato con la varietà Guatemala come «Fukunaga». La legge delle Hawaii consente a etichette «Kona blend» di contenere solo circa il 10% di Kona."
    },
    "laos": {
     "harvest": "nov–gen (Arabica) · feb–mar (Robusta)",
     "name": "Laos · Altopiano dei Bolaven",
     "place": "Altopiano dei Bolaven, Laos meridionale",
     "short": "Bolaven",
     "src": "f7a07b6b",
     "summary": "I francesi portarono piante di caffè in Laos intorno al 1915, provando prima il nord prima di trovare ideale il sud grazie al suolo vulcanico ricco di minerali. Circa il 95% del caffè laotiano è raccolto sull'altopiano dei Bolaven, a circa 1.000-1.350 m. Il caffè è la quinta esportazione, circa 20.000 tonnellate l'anno di cui 5.000 di Arabica, e il governo incoraggia più Arabica perché si vende a prezzi più alti. La produzione calò negli anni di guerra e da allora si è ripresa."
    },
    "mexico": {
     "harvest": "nov–mar",
     "name": "Messico · Chiapas",
     "place": "Stato del Chiapas, Messico meridionale",
     "short": "Chiapas",
     "src": "3c95d5d4",
     "summary": "Il caffè raggiunse Veracruz alla fine del Settecento e il Chiapas alla fine dell'Ottocento, che divenne la principale regione di coltivazione. Nel 1989 lo Stato smantellò l'INMECAFE, che controllava la produzione dagli anni Settanta, lasciando i piccoli produttori (per lo più 10 ha o meno) esposti alla volatilità dei prezzi. Nel 1982 c'erano 497.456 ha coltivati a caffè, e negli anni Settanta-Ottanta sostentava oltre due milioni di persone. Il nostro intervallo di altitudine proviene solo da distretti di Veracruz che abbiamo potuto trovare, perciò è una stima."
    },
    "panama": {
     "harvest": "nov–mar",
     "name": "Panama · Boquete",
     "place": "Valle di Boquete, Chiriquí, Panama",
     "short": "Boquete",
     "src": "bf5c4a2d",
     "summary": "Il caffè era coltivato nella valle di Boquete già all'inizio del Novecento, e Boquete è considerata la regione migliore. La varietà Geisha arrivò tramite Tanzania e Costa Rica negli anni Sessanta, ma il suo profilo eccezionale fu riconosciuto solo nel 2004; nel 2019 una libbra di Geisha fu venduta a 1.029 $ all'asta. Le cifre sull'altitudine differiscono molto: 700-1.070 m (Wikipedia), 1.000-1.600 m (Mercanta), 1.200-2.000 m (un'altra guida)."
    },
    "peru": {
     "harvest": "mag–set (alcune fonti da mar)",
     "name": "Perù",
     "place": "Valle di Chanchamayo, Perù centrale",
     "short": "Perù",
     "src": "5c3f68fc",
     "summary": "Il caffè della costa peruviana fu a lungo destinato soprattutto al consumo domestico; le prime esportazioni, verso Germania e Inghilterra, iniziarono nel 1887, e la ferrovia dell'Oroya contribuì ad aprire la valle di Chanchamayo. Circa il 70% è Typica e il 20% Caturra, e i piccoli produttori si raggruppano in cooperative come CENFROCAFE a Jaén, con oltre 80 associazioni di agricoltori. Circa il 75% dell'area coltivata si trova a 1.000-1.800 m."
    },
    "rwanda": {
     "harvest": "mar–lug",
     "name": "Ruanda",
     "place": "Ruanda occidentale, vicino al lago Kivu",
     "short": "Ruanda",
     "src": "55820c45",
     "summary": "La Germania introdusse il caffè in Ruanda all'inizio del Novecento (non è indicato l'anno esatto), e sotto il dominio belga la produzione era obbligatoria. Dopo il genocidio del 1994 il caffè divenne uno strumento di ripresa: l'USAID investì 10 milioni di dollari in stazioni di lavaggio e formazione degli agricoltori nel 2001-2006. Nel 2025 c'erano 400.000 piccole aziende e il 97% della produzione era arabica, soprattutto Bourbon, con 20.000-22.000 tonnellate l'anno."
    },
    "sidamo": {
     "harvest": "ott–gen",
     "name": "Etiopia · Sidamo",
     "place": "Altopiani a sud del lago Awasa, Rift Valley, Etiopia",
     "short": "Sidamo",
     "src": "35b531fc",
     "summary": "Il Sidamo (o Sidama; quest'ultimo indica il popolo sidama, mentre Sidamo era la vecchia provincia) si estende su più di 20 woreda con microclimi e altitudini diversi, perciò molti gradi e profili in tazza sono venduti con un solo nome. È uno dei tre nomi regionali etiopi registrati come marchio (con Harrar e Yirgacheffe), con oltre 50 cooperative e più di 200 stazioni di lavaggio. Wikipedia dice che l'area sidama è «molto probabilmente» il luogo d'origine del caffè."
    },
    "sumatra": {
     "harvest": "mag–set",
     "name": "Indonesia · Sumatra",
     "place": "Altopiani del Gayo intorno a Takengon, Sumatra settentrionale",
     "short": "Sumatra",
     "src": "48dee865",
     "summary": "Nel nord di Sumatra il caffè fu coltivato per la prima volta vicino al lago Toba nel 1888 e negli altopiani del Gayo vicino al lago Laut Tawar nel 1924. Il nome Mandheling deriva dal popolo mandailing della regione di Tapanuli ed è un nome commerciale, non un distretto. Il metodo tradizionale è il Giling Basah (decorticazione a umido): i produttori spolpano in fattoria e fanno asciugare brevemente prima della decorticazione. Il caffè del Gayo è coltivato da piccoli produttori sotto alberi da ombra ed è registrato come Indicazione Geografica in Indonesia, nell'UE e nel Regno Unito."
    },
    "tanzania": {
     "harvest": "lug–dic (alcune fonti ott–feb)",
     "name": "Tanzania · Kilimangiaro",
     "place": "Pendici del Kilimangiaro, Tanzania settentrionale",
     "short": "Kilimangiaro",
     "src": "8ec5cf75",
     "summary": "Secondo Wikipedia, il caffè arrivò dall'Etiopia nel XVI secolo, e gli Haya del nord-ovest facevano bollire chicchi di Robusta, li cuocevano al vapore con erbe e masticavano il composto come stimolante; i chicchi servivano anche come moneta. Nel 1911 i coloni tedeschi imposero la coltivazione dell'Arabica a Bukoba. L'Arabica è circa il 70% della produzione, la Robusta il 30%, oltre il 90% delle aziende sono piccole, e il Kilimangiaro settentrionale è una delle nove principali regioni dell'Arabica."
    },
    "thailand-north": {
     "harvest": "nov–mar",
     "name": "Thailandia settentrionale (Doi Chang, Doi Tung)",
     "place": "Altopiani settentrionali, Chiang Rai",
     "short": "Doi Chang · Doi Tung",
     "src": "939cdb51",
     "summary": "Negli anni Settanta il re Bhumibol avviò progetti di caffè nel nord per dare alle comunità una coltura da reddito al posto dell'oppio. La Thailandia divenne esportatrice nel 1976. Doi Tung ha circa 15 km² di caffè, circa 3,5 milioni di piante, con quasi metà della popolazione che coltiva caffè, e l'UE ha concesso a Doi Tung e Doi Chang lo status di DOP (PDO) nel 2015. L'altitudine qui proviene da una sola fonte (The World Atlas of Coffee); Wikipedia dice che 800-1.200 m sono adatti al caffè biologico."
    },
    "thailand-robusta": {
     "harvest": "dic–gen (alcune fonti fino a feb)",
     "name": "Robusta della Thailandia meridionale (Chumphon, Ranong)",
     "place": "Distretto di Tha Sae, Chumphon",
     "short": "Chumphon · Ranong",
     "src": "5bf4dd5a",
     "summary": "La Thailandia meridionale coltiva soprattutto Robusta, a Chumphon, Surat Thani, Nakhon Si Thammarat, Krabi, Phang Nga e Ranong. Wikipedia riporta circa 80.000 tonnellate di Robusta del sud, circa un quarto consumato nel paese, e dice che Chumphon da sola è circa il 60% del caffè nazionale. Uno studio sulle piantagioni di quattro province ha misurato altitudini di soli 82-483 m, mentre The World Atlas of Coffee indica 800-1.200 m; sono in conflitto e abbiamo scelto i valori misurati."
    },
    "toraja": {
     "harvest": "lug–set (alcune fonti giu–dic)",
     "name": "Indonesia · Toraja, Sulawesi",
     "place": "Altopiani di Toraja ed Enrekang, Sulawesi meridionale",
     "short": "Toraja",
     "src": "e0184dde",
     "summary": "La principale regione di Arabica d'alta quota di Sulawesi sono gli altopiani di Toraja e il distretto di Enrekang a sud, commerciato tramite la città di Kalosi, diventata una nota marca specialty. Sotto gli olandesi il caffè era venduto come Kalossi, dal nome del mercato. Anche Mamasa e Gowa producono ma sono meno noti; la maggior parte del caffè è coltivata da piccoli produttori. Le fonti indicano altitudini diverse (1.100-1.800 m e 1.400-1.900 m) e stagioni diverse, perciò usiamo la parte in comune e la segnaliamo come contestata."
    },
    "vietnam": {
     "harvest": "ott–feb (Robusta)",
     "name": "Vietnam · Altopiani centrali",
     "place": "Altopiano di Dak Lak (Buon Ma Thuot), Vietnam",
     "short": "Altopiani centrali",
     "src": "91f5e641",
     "summary": "Gli altopiani centrali detengono circa il 60% del suolo basaltico del Vietnam, e il caffè è la coltura industriale più importante della regione, su oltre 290.000 ettari. I francesi aprirono la produzione a Dak Lak negli anni Venti; poi la guerra del Vietnam sconvolse l'area di Buon Ma Thuot e l'agricoltura fu collettivizzata. Dopo le riforme del Doi Moi del 1986 la produzione aumentò rapidamente, e nel 1999 il Vietnam superò la Colombia come secondo produttore. La Robusta è il 97% della produzione. I singoli altopiani si trovano a circa 500-1.000 m."
    },
    "yemen": {
     "harvest": "Raccolti estivo e invernale (mesi non trovati)",
     "name": "Yemen (Mocha)",
     "place": "Monti Haraz, Yemen occidentale",
     "short": "Yemen",
     "src": "4f2c65e0",
     "summary": "Il caffè yemenita cresce su terrazze di montagna e in strette valli a circa 1.000-2.400 m sopra la pianura della Tihama, con i campi che sembrano appesi ai pendii. Veniva esportato attraverso il porto di Mocha, perciò i chicchi erano chiamati «Mocha». La maggior parte delle ciliegie viene essiccata intere sui tetti. Una scheda di settore indica un'area di circa 34.497 ettari con circa un milione di persone coinvolte. Le cifre sull'altitudine differiscono tra le fonti, e i mesi esatti del raccolto non sono stati trovati."
    },
    "yirgacheffe": {
     "harvest": "ott–gen",
     "name": "Etiopia · Yirgacheffe",
     "place": "Città di Yirgachefe, zona di Gedeo, Etiopia meridionale",
     "short": "Yirgacheffe",
     "src": "90f0da22",
     "summary": "Yirgacheffe fa parte della regione del Sidamo ma è diventato abbastanza famoso da essere separato come microregione a sé, un marchio del governo etiope. Le colline sembrano fittamente boscose ma sono densamente popolate, con villaggi che coltivano «caffè da giardino» intorno alle case. Ci sono circa 26 cooperative che rappresentano circa 43.794 agricoltori e circa 62.004 ettari di caffè da giardino; la produzione è prevalentemente lavata."
    }
   }
  },
  "ja": {
   "edges": {
    "amsterdam>paris-jardin": {
     "how": "オランダの代表が植物をフランスに贈りました。正確な年は私たちが読んだ資料に記されていません(ユトレヒト条約は1713年)。陸の線はおおよそのものです。",
     "src": "8e46c238"
    },
    "cairo-mamluk>istanbul-1554": {
     "how": "アレッポとダマスカスの商人が1554年にイスタンブール初のコーヒーハウスを開きました。経由地は商人の出身都市であり、確認された旅の経路ではありません。",
     "src": "d670b8cd"
    },
    "cairo-mamluk>venice": {
     "how": "ヴェネツィアのエジプトや東方との交易がコーヒーをヴェネツィアにもたらしました。海の線はおおよその経路です。",
     "src": "5f3de72c"
    },
    "ethiopia-kaldi>yemen-mocha": {
     "how": "経路も正確な年も記した文書はありません。私たちが読んだ資料は、飲用の最古の信頼できる証拠が15世紀半ばのイエメンにあると述べているだけです。",
     "src": "c37cfef6"
    },
    "india-baba-budan>java-batavia": {
     "how": "ウィキペディアの「ジャワコーヒー」の項は、マラバールのオランダ総督がイエメンから苗木をバタビアへ送ったとし、「コーヒーの歴史」の項はウィツェンがモカから直接苗を入手するよう促したとしています。説が分かれているため、この線は争いがあります。",
     "src": "1a3d6a6f"
    },
    "istanbul-1554>london-oxford": {
     "how": "トルコ物産商ダニエル・エドワーズがロンドン初のコーヒーハウス用にコーヒーを輸入しました。これはイメージの線にすぎず、輸送経路の資料は見つかりませんでした。",
     "src": "e6e5c109"
    },
    "java-batavia>amsterdam": {
     "how": "VOCは1711年に初のジャワコーヒーを、1717年に2,000ポンドをヨーロッパへ送りました。海の経路はおおよそのものです。",
     "src": "c66a48bb"
    },
    "java-batavia>brazil-palheta": {
     "how": "ウィキペディアによれば、パリェタが持ち出した種子は、イエメンからバタビアに運ばれた木の子孫で、仏領ギアナ経由です。この線は系統を示すもので船の航路ではなく、すべての段階を網羅する資料は見つかりませんでした。",
     "src": "9ec14ceb"
    },
    "paris-jardin>martinique-declieu": {
     "how": "1720年という日付はウィキペディアによりますが、航海の逸話(水を分け合ったこと、オランダ人)は確認されていません。海の経路はおおよそのものです。",
     "src": "7427e864"
    },
    "paris-jardin>vietnam-french": {
     "how": "ウィキペディアは「信じられている」としており、木の出どころは示していません。これはイメージの線にすぎません。",
     "src": "4fdc1d51"
    },
    "yemen-mocha>amsterdam": {
     "how": "ピーテル・ファン・デン・ブルッケは1616年にモカで木を入手し、アムステルダムに運びました。喜望峰を回る経路はおおよそのものです。",
     "src": "b3436e17"
    },
    "yemen-mocha>cairo-mamluk": {
     "how": "メッカへの巡礼者がコーヒーを広め、1500年代初めにマムルーク朝のエジプトに届きました。紅海沿いの青い線はおおよその経路で、特定の船の証拠ではありません。",
     "src": "cf4eed64"
    },
    "yemen-mocha>india-baba-budan": {
     "how": "伝承の話であり、確認された経路ではありません。",
     "src": "248955d3"
    }
   },
   "nodes": {
    "amsterdam": {
     "era": "1616〜1658年",
     "name": "アムステルダムと植物園",
     "place": "オランダ、アムステルダム",
     "short": "アムステルダム",
     "src": "9f586e71",
     "summary": "1616年、オランダの商人ピーテル・ファン・デン・ブルッケは、厳重に守られていたコーヒーの木をモカで入手し、アムステルダムの植物園(Hortus Botanicus)に持ち込みました。木は温室でよく育ちました。1658年、オランダ人はセイロン(スリランカ)で栽培を始め、のちにジャワに重点を移しました。"
    },
    "brazil-palheta": {
     "era": "1727年と19世紀",
     "name": "ブラジルとパリェタ",
     "place": "ブラジル、パラー州ベレン",
     "short": "ブラジル",
     "src": "eef6b54e",
     "summary": "1727年、フランシスコ・デ・メロ・パリェタ中佐が、仏領ギアナの種子を使ってパラー州にブラジル初のコーヒーを植えました。ポルトガル王ジョアン5世が彼を派遣しました。総督夫人が花束に種子を忍ばせて渡したという話は伝説です。1822年の独立後に栽培が勢いを増し、19世紀半ばにブラジルは世界最大の生産国となりました(資料によって年は1830年代から1852年までまちまちです)。"
    },
    "cairo-mamluk": {
     "era": "16世紀初め",
     "name": "マムルーク朝下のカイロ",
     "place": "エジプト、カイロ",
     "short": "カイロ",
     "src": "15452d11",
     "summary": "1500年代初め、コーヒーはイエメンからマムルーク朝のエジプトに広まりました。カイロのアズハル大学の周辺にコーヒーハウスが現れ、その後シリア、特にアレッポにも広がりました。カイロでも1532年にコーヒー禁止令が出されました。"
    },
    "ethiopia-kaldi": {
     "era": "伝説(最古の文献は1671年)",
     "name": "エチオピア高原とカルディの伝説",
     "place": "エチオピア南西部高地(カファ地方、おおよその位置)",
     "short": "カルディの伝説",
     "src": "a2fd5bc7",
     "summary": "アラビカコーヒーノキ(Coffea arabica)はエチオピア南西部の高地が原産です。伝説では、ヤギ飼いが、実を食べたヤギが元気いっぱいになったことに気づいたといいます。知られている最古の版は1671年のもので、おそらく作り話でしょう。カルディという名前は20世紀に付け加えられたようです。15世紀以前にコーヒーが飲み物として用いられたことを示す確かな証拠はありません。"
    },
    "india-baba-budan": {
     "era": "17世紀初め(伝承)",
     "name": "南インドのババ・ブダン丘陵",
     "place": "カルナータカ州チクマガルール、ババ・ブダンギリ丘陵",
     "short": "ババ・ブダン",
     "src": "5723d4dc",
     "summary": "伝承によれば、イスラム教の聖者ババ・ブダンが、メッカ巡礼の帰りにモカから七粒のコーヒー豆をひげに隠して持ち出し、カルナータカ州のチャンドラギリ丘陵(ババ・ブダンギリ)に植えたとされ、これがインドのコーヒー栽培の伝統的な始まりです。当時、生豆の輸出は禁じられていました。詳細は伝承であり、私たちが読んだ資料には同時代の文書は見当たりません。"
    },
    "istanbul-1554": {
     "era": "1554年",
     "name": "イスタンブールと最初のコーヒーハウス",
     "place": "イスタンブール、タフタカレ地区",
     "short": "イスタンブール",
     "src": "ab95a57d",
     "summary": "オスマンの年代記作者イブラヒム・ペチェヴィによれば、コーヒーは1554年にイスタンブールに到来し、アレッポのハケムとダマスカスのシェムスという二人のアラブ商人がタフタカレ地区に最初のコーヒーハウスを開きました。"
    },
    "java-batavia": {
     "era": "1696〜1717年",
     "name": "オランダ領ジャワ",
     "place": "ジャワ島、バタビア(ジャカルタ)",
     "short": "オランダ領ジャワ",
     "src": "844103a7",
     "summary": "オランダ人は1696年にイエメンからバタビア(ジャカルタ)へアラビカの苗木を送ろうとしました。最初は洪水で失敗し、1699年の2回目の船積みが育ちました。1711年にVOCが初のジャワコーヒーをヨーロッパへ送り、1717年には2,000ポンドを送りました。苗木の経路(インドのマラバール経由か、モカから直接か)については、説が分かれています。"
    },
    "london-oxford": {
     "era": "1650〜1652年",
     "name": "オックスフォードとロンドン",
     "place": "イングランド、ロンドン(コーンヒル)",
     "short": "オックスフォード · ロンドン",
     "src": "13196f49",
     "summary": "イングランド初のコーヒーハウスは1650年にオックスフォードで開店しました。ロンドン初の店はコーンヒルのセント・マイケルズ・アレーに開店しました(1652年のビラによる)。店主はパスカ・ロゼーで、コーヒーを輸入したトルコ物産商ダニエル・エドワーズの使用人でした。17世紀には、英国とオランダの東インド会社を通じてもコーヒーが入ってきました。"
    },
    "martinique-declieu": {
     "era": "1720年",
     "name": "マルティニークとド・クリュー船長",
     "place": "マルティニーク、カリブ海（フランス領）",
     "short": "マルティニーク",
     "src": "2f19d7d5",
     "summary": "1720年、ガブリエル・ド・クリューがコーヒーの苗木をマルティニークに運びました。挿し穂は、気乗りしなかった植物学者アントワーヌ・ド・ジュシューから得たものです。約50年後には18,680本の木があり、コーヒーは1734年からサン=ドマング(ハイチ)、メキシコ、その他の島々に広がりました。彼が水の配給を植物と分け合い、オランダ人から守ったという話は、確認されていない逸話です。"
    },
    "paris-jardin": {
     "era": "1669年と18世紀初め",
     "name": "パリと王の庭園",
     "place": "フランス、パリ",
     "short": "パリ",
     "src": "6a28d650",
     "summary": "1669年、スルタン・メフメト4世の大使ソレイマン・アガが大量のコーヒー豆を携えてパリに到着し、コーヒーを流行させる一助となりました。のちに、ユトレヒト条約につながる交渉に出席したオランダの代表がフランスにコーヒーの木を贈り、パリの王の庭園(Jardin du Roi、植物園の前身)で育てられました。"
    },
    "thailand-royal": {
     "era": "1970年代〜2015年",
     "name": "タイ:北部ロイヤル・プロジェクト",
     "place": "チェンライ、ドイトゥン",
     "short": "タイ · ロイヤル",
     "src": "e7fc167c",
     "summary": "タイは比較的遅れて参入しました。1970年代にプミポン・アドゥンヤデート国王が、地域社会にケシの代わりとなる換金作物を与えるため、北部でコーヒー事業を始めました。タイは1976年にコーヒー輸出国となり、2015年にEUがドイトゥンとドイチャンのコーヒーにPDO(原産地呼称保護)の地位を与えました。私たちが読んだ資料にはタイに最初にコーヒーを持ち込んだ人が書かれていないため、線は引いていません。"
    },
    "venice": {
     "era": "1580年頃〜1645年",
     "name": "ヴェネツィアとヨーロッパ大陸",
     "place": "イタリア、ヴェネツィア",
     "short": "ヴェネツィア",
     "src": "fd1aa045",
     "summary": "ヴェネツィア共和国とエジプトや東方との交易がコーヒーをもたらし、ヴェネツィアの商人が富裕層に高値で売りました。これがヨーロッパ大陸への導入です。1591年にプロスペロ・アルピーニがヨーロッパで初めてこの植物の記述を発表し、1645年にヨーロッパ大陸初のコーヒーハウスがヴェネツィアに開店しました。1600年に教皇がコーヒーを祝福したかどうかは不明です。"
    },
    "vietnam-french": {
     "era": "1857〜1999年",
     "name": "ベトナム:フランス統治期とドイモイ",
     "place": "ベトナム、ダクラク省中部高原",
     "short": "ベトナム",
     "src": "4d875f9e",
     "summary": "フランス人宣教師が1857年にベトナムへ初めてコーヒーを持ち込んだと信じられています。最初の農園は1888年にトンキンのニンビン省とクアンビン省に作られました。1920年代にフランス人は中部高原、主にダクラクに生産地帯を開きました。1986年のドイモイ改革の後に生産量が急増し、1999年にベトナムはコロンビアを抜いて世界第2位の生産国になりました。"
    },
    "yemen-mocha": {
     "era": "15世紀半ば〜17世紀",
     "name": "イエメンとモカ港",
     "place": "モカ(モッカ)港、イエメンの紅海沿岸",
     "short": "イエメン · モカ",
     "src": "85785c72",
     "summary": "コーヒーを飲んでいたことを示す最古の信頼できる証拠は15世紀半ばのイエメンのスーフィー教団のもので、夜の礼拝の間に眠気を防ぐために用いていました(もっと古い可能性もあります)。1414年にはメッカでコーヒーが知られていました。1511年にメッカの法廷が禁止し、1524年にスレイマン1世が禁令を覆しました。17世紀末まで、モカ港は世界で唯一のコーヒーの出口でした。"
    }
   },
   "regions": {
    "americas": {
     "cont": "アメリカ大陸",
     "name": "アメリカ大陸",
     "src": "32252bad"
    },
    "colonial-asia": {
     "cont": "アジア",
     "name": "植民地アジア",
     "src": "bc3e2044"
    },
    "europe": {
     "cont": "ヨーロッパ",
     "name": "ヨーロッパ",
     "src": "fc7de3b9"
    },
    "horn-arabia": {
     "cont": "アフリカ / 西アジア",
     "name": "エチオピアとアラビア",
     "src": "37d6c59a"
    },
    "ottoman-world": {
     "cont": "北アフリカ / 西アジア",
     "name": "オスマン世界",
     "src": "a600c1e1"
    },
    "se-asia": {
     "cont": "アジア",
     "name": "東南アジア大陸部",
     "src": "5b012e78"
    }
   },
   "site_regions": {
    "arabia": {
     "cont": "西アジア",
     "name": "アラビア",
     "src": "b807265d"
    },
    "caribbean": {
     "cont": "北米・中米",
     "name": "カリブ海",
     "src": "8acb6b82"
    },
    "central-america": {
     "cont": "北米・中米",
     "name": "中米とメキシコ",
     "src": "4d3c9c34"
    },
    "east-africa": {
     "cont": "アフリカ",
     "name": "東アフリカ",
     "src": "a2bd9aca"
    },
    "pacific": {
     "cont": "オセアニア",
     "name": "太平洋",
     "src": "faf55f2f"
    },
    "south-america": {
     "cont": "南米",
     "name": "南米",
     "src": "484512bb"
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
    "brazil": {
     "harvest": "5月〜9月",
     "name": "ブラジル",
     "place": "ブラジル、ミナスジェライス州南部",
     "short": "ブラジル",
     "src": "b3593024",
     "summary": "ブラジルは世界のコーヒーの約3分の1を、約27,000平方キロメートルで生産しており、ミナスジェライス州だけで約半分を占めます。大半は6月から9月の乾季に一度の大きな収穫で摘まれ、平坦な地形のため機械収穫が可能で、Mercanta によれば機械収穫を行うのはブラジルだけです。1975年の黒い霜が生産者をミナスジェライスへと向かわせ、1999年にブラジルはカップ・オブ・エクセレンスを先駆けて開始しました。コーヒーの平均標高は約1,100メートルです。"
    },
    "burundi": {
     "harvest": "3月〜7月",
     "name": "ブルンジ",
     "place": "ブルンジ北部、カヤンザ県",
     "short": "ブルンジ",
     "src": "bc322e4f",
     "summary": "ベルギー人が1930年代にブルンジへアラビカを持ち込みました。現在80万を超える家庭がコーヒーを栽培し、1家庭あたり約250本、大半はブルボン系の品種です。ブルンジとルワンダは、生のジャガイモのような不快な匂いという悪名高い欠点「ポテトディフェクト」を共有しています。標高の範囲は推定です(国内最低地点のタンガニーカ湖は772メートル、カヤンザの農園は約2,000メートル)。開くことのできた資料には全国の範囲は見つかりませんでした。"
    },
    "colombia": {
     "harvest": "9月〜1月が主収穫 · 4月〜6月はミタカ",
     "name": "コロンビア",
     "place": "コーヒー生産地帯(カルダス、キンディオ、リサラルダ)",
     "short": "コロンビア",
     "src": "e2068ee0",
     "summary": "コロンビアのコーヒーに関する最古の文献上の証言は、1730年のイエズス会司祭ホセ・グミージャによるものです。記録された最初の商業生産は1808年で、ククタから100袋が輸出されました。コーヒー生産者連合会(FNC)は1927年に設立され、現在50万人を超える生産者を代表しており、大半は小規模な家族経営の農園です。ユネスコは2011年にコーヒー文化的景観を登録しました。架空のフアン・バルデスは1958年から広告に登場しています。年2回の開花により、ほぼ一年中供給があります。"
    },
    "costa-rica": {
     "harvest": "11月〜3月",
     "name": "コスタリカ",
     "place": "コスタリカ、ロス・サントスとセントラルバレー",
     "short": "コスタリカ",
     "src": "dd62a38b",
     "summary": "コスタリカのコーヒー栽培は1779年に中央高原で始まりました。19世紀には政府が土地の区画を提供して強く奨励し、植民地経済を組織的な輸出生産へと変えました。約50,000の農家のうち約90%が小規模農家です。最上級のコーヒーは標高1,200〜1,700メートルで、より短い冬の季節に育ちます。資料によれば、それより低い所のコーヒーは品質が劣ります。"
    },
    "el-salvador": {
     "harvest": "11月〜3月",
     "name": "エルサルバドル",
     "place": "エルサルバドル西部、アパネカ-イラマテペック山脈",
     "short": "エルサルバドル",
     "src": "cc692196",
     "summary": "エルサルバドルは19世紀初めに自家用としてコーヒーを初めて栽培しました。世紀半ばまでに政府は税の優遇、労働者の兵役免除、新規生産者への輸出関税免除でコーヒーを優遇しました。1880年までにほぼ唯一の輸出作物となりました。藍とは異なり、コーヒーには一定の標高が必要です。PROCAFEは七つの地域を認めており、違いは主に標高と風味です。1984-85年の収穫期には、ゲリラが東部の農園に「戦争税」を要求しました。地域ごとの標高は500〜2,365メートルにわたります。"
    },
    "guatemala": {
     "harvest": "11月〜4月",
     "name": "グアテマラ",
     "place": "グアテマラ、アンティグア渓谷",
     "short": "グアテマラ",
     "src": "dcf86f46",
     "summary": "おそらくイエズス会の宣教師がグアテマラにコーヒーを持ち込みました。19世紀に自由主義政権がコーヒーのために土地を開放し、たとえば1873年の法律は一部の沿岸の未利用地(baldíos)を安く売却すると宣言し、1877年には布告第170号が出されました。微気候は最大300あり、ストリクトリー・ハード・ビーンを産する八つの地域が定められています。たとえばアカテナンゴは、フエゴ火山の近く、標高2,000メートルまでの斜面で濃い日陰のもとに栽培されます。ウィキペディアは500〜1,500メートルとしており、標高の資料は一致しません。"
    },
    "guji": {
     "harvest": "10月〜1月",
     "name": "エチオピア · グジ",
     "place": "エチオピア南部グジ・ゾーン(おおよその位置)",
     "short": "グジ",
     "src": "29de4e75",
     "summary": "私たちが読んだ資料にはグジ固有の標高、季節、歴史が書かれていないため、エチオピア全国の範囲を近似として使っています。ウィキペディアは、スターバックスの商標紛争の項で、グジをシダモ、ハラール、イルガチェフェ、カファとともにエチオピアのコーヒー名として挙げているだけです。参考になる背景:2008年以降、エチオピアのコーヒーの約90パーセントがECX取引所を通じてまとめられ、農園までのトレーサビリティが難しくなっています。"
    },
    "harrar": {
     "harvest": "10月〜1月",
     "name": "エチオピア · ハラール",
     "place": "エチオピア、ハラール周辺の東部高地",
     "short": "ハラール",
     "src": "a1af22bf",
     "summary": "ウィキペディアによれば、ハラールはエチオピア東部の高地にあり、現在も生産されている最古のコーヒーの一つです。19世紀には、他のあらゆる場所の野生コーヒーである「アビシニア」に対し、ハラリのコーヒーが最高級でした。主に小規模農園の在来種の木から採れ、ドライ精製で、ほぼすべて手作業で選別され、伝統的にロングベリー、ショートベリー、モカ(ピーベリー)に等級分けされます。ハラール固有の標高は見つからなかったため、全国の範囲を使っています(町自体は標高1,885メートル)。"
    },
    "honduras": {
     "harvest": "11月〜4月",
     "name": "ホンジュラス",
     "place": "ホンジュラス、マルカラ-モンテシージョス",
     "short": "ホンジュラス",
     "src": "de9a1e08",
     "summary": "19世紀のホンジュラスのコーヒーはまだ揺籃期で、土壌と気候はグアテマラと同等でしたが、海岸への輸送手段がありませんでした。1894年の生産量は約20,000キンタルで、輸出されたのは10%だけでした。現在は六つの地域があります:コパン、オパラカ、モンテシージョス、コマヤグア、エル・パライソ、アガルタ。95%以上の農家が家族労働に頼っており、農家の高齢化が進む中米では珍しいことです。資料は1,000〜1,650メートルとしています。"
    },
    "india-malabar": {
     "harvest": "収穫11月〜2月 · モンスーン処理6月〜9月",
     "name": "インド · モンスーンド・マラバール",
     "place": "インド、カルナータカ州とケララ州のマラバール海岸",
     "short": "モンスーンド・マラバール",
     "src": "6c680f9a",
     "summary": "英国統治下では、ヨーロッパへ運ばれる生豆は木造船で喜望峰を回って約6か月航海し、湿気と海風で豆が淡黄色になりました。より速い船で豆が新鮮なまま届くようになると、その特徴が失われたため、それを再現する工程が考案されました。天日乾燥し、AAとAに等級分けされた豆は倉庫で待機し、その後6月から9月にかけて約12〜16週間モンスーンの風にさらされ、熊手で掻いて返され、膨らんで淡い金色になります。インドのGIの地位を持っています。"
    },
    "jamaica": {
     "harvest": "8月中旬〜5月",
     "name": "ジャマイカ・ブルーマウンテン",
     "place": "ジャマイカ東部、ブルー山脈",
     "short": "ブルーマウンテン",
     "src": "9b8b39b2",
     "summary": "コーヒーは1728年にティピカとしてジャマイカに来ました。ブルー山脈は標高2,256メートルに達し、涼しく霧が多く降水量の多い気候です。コーヒー産業規制法は、ブルーマウンテンコーヒーはセント・アンドリュー、セント・トーマス、ポートランド、セント・メアリーの各教区産で、国の機関の認証を受けなければならないと定めています。80%以上が日本に輸出されており、その関係は1967年1月9日の出荷に始まり、この日は現在ブルーマウンテンコーヒーの日とされています。"
    },
    "java": {
     "harvest": "5月〜9月",
     "name": "インドネシア · ジャワ",
     "place": "東ジャワ、イジェン高原",
     "short": "ジャワ",
     "src": "619b1f9b",
     "summary": "1800年代後半、オランダ人入植者が東ジャワのイジェン高原に大規模農園を築きました。五大農園(Blawan、Jampit、Pancoer、Kayumas、Tugosari)は4,000ヘクタールを超えます。1876年にコーヒーさび病(Hemileia vastatrix)がインドネシア全土のアラビカ・ティピカの大半を壊滅させ、1900年に代替としてロブスタが東ジャワに導入されました。イジェンの農園は品質管理を伴うウェット精製を用いています。標高の数字は「1,400メートル超」(ウィキペディア)と約1,370メートル(Mercanta)です。"
    },
    "kenya": {
     "harvest": "10月〜1月が主収穫 · 5月〜7月はフライクロップ",
     "name": "ケニア",
     "place": "ケニア中部ニエリ地域、ケニア山の斜面",
     "short": "ケニア",
     "src": "f9faa75e",
     "summary": "ケニアのコーヒー栽培は比較的遅く始まりました。ある資料はフランスのホーリー・ゴースト神父会が1893年にレユニオンから木を導入したとし、別の資料は英国人が1900年頃に始めたとし、Mercanta はスコットランドの宣教師が最初だとしているため、時期は確定していません。ナイロビ近郊の伝道農場がケニアコーヒーの中核でした。ケニア・コーヒー委員会は1933年(コーヒー法)に設立されました。現在は主に協同組合に属する小規模農家で、ナイロビ取引所を通じて販売しています。"
    },
    "kona": {
     "harvest": "8月〜1月",
     "name": "ハワイ · コナ",
     "place": "ハワイ島コナ地区、ホアラライ山とマウナロア山の斜面",
     "short": "コナ",
     "src": "34a3ec65",
     "summary": "サミュエル・ラグルズ牧師が1828年にブラジルの挿し木からコナ地区にコーヒーを持ち込み、のちに英国人商人ヘンリー・ニコラス・グリーンウェルがコナのブランド確立に貢献しました。産地は190号線沿いの標高500〜3,200フィート(約152〜975メートル)に延び、約800の農園があり、大半は5エーカー未満です。2001年に線虫抵抗性があると分かったリベリカの台木に、グアテマラ品種を接ぎ木したものは「フクナガ」と呼ばれます。ハワイの法律では、「コナブレンド」表示にコナコーヒーが約10%しか入っていなくてもよいとされています。"
    },
    "laos": {
     "harvest": "11月〜1月(アラビカ)· 2月〜3月(ロブスタ)",
     "name": "ラオス · ボロベン高原",
     "place": "ラオス南部、ボロベン高原",
     "short": "ボロベン",
     "src": "f7a07b6b",
     "summary": "フランス人は1915年頃にラオスへコーヒーの木を持ち込み、最初は北部を試みましたが、ミネラル豊富な火山性土壌のおかげで南部が理想的だと分かりました。ラオスのコーヒーの約95%はボロベン高原の標高およそ1,000〜1,350メートルで収穫されます。コーヒーは5番目に大きな輸出品で、年間約20,000トン、うち5,000トンがアラビカであり、より高く売れるため政府はアラビカの増産を奨励しています。生産量は戦争の年月に落ち込み、その後回復しました。"
    },
    "mexico": {
     "harvest": "11月〜3月",
     "name": "メキシコ · チアパス",
     "place": "メキシコ南部、チアパス州",
     "short": "チアパス",
     "src": "3c95d5d4",
     "summary": "コーヒーは18世紀末にベラクルスに、19世紀末にチアパスに到達し、チアパスが主要産地となりました。1989年に国は、1970年代から生産を管理していたINMECAFEを解体し、小規模農家(大半は10ヘクタール以下)は価格変動にさらされることになりました。1982年にはコーヒーの作付面積が497,456ヘクタールあり、1970〜80年代には200万人以上を支えていました。ここの標高の範囲は見つけられたベラクルスの地区のものだけに基づくため、推定です。"
    },
    "panama": {
     "harvest": "11月〜3月",
     "name": "パナマ · ボケテ",
     "place": "パナマ、チリキ県ボケテ渓谷",
     "short": "ボケテ",
     "src": "bf5c4a2d",
     "summary": "ボケテ渓谷では20世紀初めまでにコーヒーが栽培されており、ボケテは最良の産地とされています。ゲイシャ種は1960年代にタンザニアとコスタリカを経由して到来しましたが、その卓越したプロファイルが認められたのは2004年になってからで、2019年にはゲイシャ1ポンドがオークションで1,029ドルで売れました。標高の数字は大きく異なります:700〜1,070メートル(ウィキペディア)、1,000〜1,600メートル(Mercanta)、1,200〜2,000メートル(別のガイド)。"
    },
    "peru": {
     "harvest": "5月〜9月(資料によっては3月から)",
     "name": "ペルー",
     "place": "ペルー中部、チャンチャマヨ渓谷",
     "short": "ペルー",
     "src": "5c3f68fc",
     "summary": "ペルー沿岸のコーヒーは長く主に自家消費用でした。最初の輸出は1887年にドイツと英国へ始まり、オロヤ鉄道がチャンチャマヨ渓谷の開発を助けました。約70%がティピカ、20%がカトゥーラで、小規模農家はハエンのCENFROCAFEのような協同組合にまとまっており、80を超える農家組合があります。栽培面積の約75%は標高1,000〜1,800メートルにあります。"
    },
    "rwanda": {
     "harvest": "3月〜7月",
     "name": "ルワンダ",
     "place": "ルワンダ西部、キブ湖の近く",
     "short": "ルワンダ",
     "src": "55820c45",
     "summary": "ドイツが1900年代初めにルワンダへコーヒーを導入しました(正確な年は示されていません)。ベルギー統治下では生産が義務づけられました。1994年のジェノサイドの後、コーヒーは復興の手段となり、USAIDは2001〜2006年にウォッシングステーションと農家の研修に1,000万ドルを投じました。2025年には40万の小規模農園があり、生産量の97%がアラビカで、大半はブルボン、年間2万〜2.2万トンです。"
    },
    "sidamo": {
     "harvest": "10月〜1月",
     "name": "エチオピア · シダモ",
     "place": "エチオピア、リフトバレーのアワサ湖南の高地",
     "short": "シダモ",
     "src": "35b531fc",
     "summary": "シダモ(Sidama とも。後者はシダマ人を指し、Sidamo は旧州名)は20を超えるウォレダにまたがり、微気候や標高が多様なため、さまざまな等級やカッププロファイルが一つの名前で売られています。ハラール、イルガチェフェと並ぶエチオピアの商標登録された三つの地域名の一つで、50以上の協同組合と200を超えるウォッシングステーションがあります。ウィキペディアは、シダマ地域がコーヒーの起源である可能性が「非常に高い」と述べています。"
    },
    "sumatra": {
     "harvest": "5月〜9月",
     "name": "インドネシア · スマトラ",
     "place": "スマトラ島北部、タケゴン周辺のガヨ高原",
     "short": "スマトラ",
     "src": "48dee865",
     "summary": "スマトラ島北部では、コーヒーは1888年にトバ湖の近くで、1924年にラウト・タワール湖近くのガヨ高原で初めて栽培されました。マンデリンという名前はタパヌリ地方のマンダイリン人に由来し、地区名ではなく商標名です。伝統的な方法はギリン・バサ(ウェットハル)で、生産者は農園で果肉を除き、短時間乾燥させてから脱殻します。ガヨコーヒーは日陰樹の下で小規模農家が栽培し、インドネシア、EU、英国で地理的表示として登録されています。"
    },
    "tanzania": {
     "harvest": "7月〜12月(資料によっては10月〜2月)",
     "name": "タンザニア · キリマンジャロ",
     "place": "タンザニア北部、キリマンジャロの麓",
     "short": "キリマンジャロ",
     "src": "8ec5cf75",
     "summary": "ウィキペディアによれば、コーヒーは16世紀にエチオピアから伝わり、北西部のハヤ人はロブスタ豆を煮てハーブとともに蒸し、その混合物を興奮剤として噛んでいました。豆は通貨としても使われました。1911年にドイツ人入植者がブコバでアラビカの植栽を義務づけました。アラビカは生産量の約70%、ロブスタは30%、農場の90%以上が小規模で、北キリマンジャロはアラビカの九つの主要産地の一つです。"
    },
    "thailand-north": {
     "harvest": "11月〜3月",
     "name": "タイ北部(ドイチャン、ドイトゥン)",
     "place": "チェンライ北部の高地",
     "short": "ドイチャン · ドイトゥン",
     "src": "939cdb51",
     "summary": "1970年代にプミポン国王が、地域社会にアヘンの代わりとなる換金作物を与えるため、北部でコーヒー事業を始めました。タイは1976年に輸出国となりました。ドイトゥンには約15平方キロメートルのコーヒーがあり、約350万本の木があって、人口のほぼ半分がコーヒー栽培に従事しており、2015年にEUがドイトゥンとドイチャンにPDOの地位を与えました。ここの標高は一つの資料(『ワールド・アトラス・オブ・コーヒー』)によるもので、ウィキペディアは800〜1,200メートルがオーガニックコーヒーに適するとしています。"
    },
    "thailand-robusta": {
     "harvest": "12月〜1月(資料によっては2月まで)",
     "name": "タイ南部のロブスタ(チュンポン、ラノーン)",
     "place": "チュンポン県、ターセー郡",
     "short": "チュンポン · ラノーン",
     "src": "5bf4dd5a",
     "summary": "タイ南部では主にロブスタを、チュンポン、スラートターニー、ナコンシータマラート、クラビ、パンガー、ラノーンで栽培しています。ウィキペディアは南部のロブスタを約80,000トン、そのうち約4分の1が国内消費と報告し、チュンポンだけで全国のコーヒーの約60%としています。四つの県の農園を調べた研究は標高をわずか82〜483メートルと測定しましたが、『ワールド・アトラス・オブ・コーヒー』は800〜1,200メートルとしており、両者は食い違うため、実測値を選びました。"
    },
    "toraja": {
     "harvest": "7月〜9月(資料によっては6月〜12月)",
     "name": "インドネシア · スラウェシ・トラジャ",
     "place": "南スラウェシ、トラジャ高地とエンレカン高地",
     "short": "トラジャ",
     "src": "e0184dde",
     "summary": "スラウェシの主要な高標高アラビカ産地は、トラジャ高地とその南のエンレカン県で、カロシの町を通じて取引され、有名なスペシャルティブランドとなりました。オランダ統治下では、このコーヒーは市場の名にちなんでカロッシとして売られていました。マサマとゴワも生産しますが知名度は低く、コーヒーの大半は小規模農家が栽培しています。資料によって標高(1,100〜1,800メートルと1,400〜1,900メートル)や季節が異なるため、重なる部分を用い、争いありと表示しています。"
    },
    "vietnam": {
     "harvest": "10月〜2月(ロブスタ)",
     "name": "ベトナム · 中部高原",
     "place": "ベトナム、ダクラク高原(ブオンマトゥオット)",
     "short": "中部高原",
     "src": "91f5e641",
     "summary": "中部高原にはベトナムの玄武岩土壌の約60%があり、コーヒーはこの地域で最も重要な工業作物で、29万ヘクタールを超えます。フランス人は1920年代にダクラクで生産を始めました。その後ベトナム戦争でブオンマトゥオット周辺が混乱し、農業は集団化されました。1986年のドイモイ改革の後に生産量が急増し、1999年にベトナムはコロンビアを抜いて第2位の生産国となりました。ロブスタが生産量の97%です。個々の高原は標高約500〜1,000メートルにあります。"
    },
    "yemen": {
     "harvest": "夏と冬に収穫(月は見つからず)",
     "name": "イエメン(モカ)",
     "place": "イエメン西部、ハラズ山地",
     "short": "イエメン",
     "src": "4f2c65e0",
     "summary": "イエメンのコーヒーは、山の段々畑や狭い谷で、ティハーマ平野からおよそ1,000〜2,400メートルの高さに育ち、畑は斜面に吊り下げられたように見えます。モカ港から輸出されたため、豆は「モカ」と呼ばれました。コーヒーチェリーの大半は屋根の上で丸ごと乾燥されます。ある業界資料は、面積を約34,497ヘクタール、関わる人を約100万人としています。標高の数字は資料によって異なり、正確な収穫月は見つかりませんでした。"
    },
    "yirgacheffe": {
     "harvest": "10月〜1月",
     "name": "エチオピア · イルガチェフェ",
     "place": "エチオピア南部ゲデオ・ゾーン、イルガチェフェの町",
     "short": "イルガチェフェ",
     "src": "90f0da22",
     "summary": "イルガチェフェはシダモ地方の一部ですが、独立した小産地として分けられるほど有名になり、エチオピア政府の商標となっています。丘は鬱蒼とした森に見えますが人口が多く、村々が家の周りで「ガーデンコーヒー」を育てています。約26の協同組合があり、約43,794人の農家と約62,004ヘクタールのガーデンコーヒーを代表しています。生産は主にウォッシュドです。"
    }
   }
  },
  "zh": {
   "edges": {
    "amsterdam>paris-jardin": {
     "how": "荷兰代表把这种植物赠送给法国人。我们读到的资料没有说明确切年份(《乌得勒支条约》签于1713年)。陆上线条是大致的。",
     "src": "8e46c238"
    },
    "cairo-mamluk>istanbul-1554": {
     "how": "来自阿勒颇和大马士革的商人于1554年开设了伊斯坦布尔的第一家咖啡馆。途经点是商人的家乡城市,并非已证实的旅行路线。",
     "src": "d670b8cd"
    },
    "cairo-mamluk>venice": {
     "how": "威尼斯与埃及及东方的贸易把咖啡带到了威尼斯。海上线条是大致路线。",
     "src": "5f3de72c"
    },
    "ethiopia-kaldi>yemen-mocha": {
     "how": "没有文献记载路线或确切年份。我们读到的资料只说,最早可信的饮用证据出现在15世纪中叶的也门。",
     "src": "c37cfef6"
    },
    "india-baba-budan>java-batavia": {
     "how": "维基百科的“爪哇咖啡”条目说,马拉巴尔的荷兰总督把幼苗从也门送到巴达维亚;而其“咖啡的历史”条目说,维特森(Witsen)主张直接从摩卡取得植株。说法不一,因此这条连线存在争议。",
     "src": "1a3d6a6f"
    },
    "istanbul-1554>london-oxford": {
     "how": "经营土耳其货物的商人丹尼尔·爱德华兹为伦敦第一家咖啡馆进口了咖啡。这只是示意线;我们没有找到关于运输路线的资料。",
     "src": "e6e5c109"
    },
    "java-batavia>amsterdam": {
     "how": "荷属东印度公司于1711年首次把爪哇咖啡运往欧洲,1717年运去2,000磅。海上路线是大致的。",
     "src": "c66a48bb"
    },
    "java-batavia>brazil-palheta": {
     "how": "维基百科称,帕列塔走私的种子源自从也门带到巴达维亚的植株,经法属圭亚那而来。这条线表示谱系,而不是船的航线,我们也没有找到涵盖每个环节的资料。",
     "src": "9ec14ceb"
    },
    "paris-jardin>martinique-declieu": {
     "how": "1720年这一日期出自维基百科,但关于航程的轶事(分享饮水、一名荷兰人)未经证实。海上路线是大致的。",
     "src": "7427e864"
    },
    "paris-jardin>vietnam-french": {
     "how": "维基百科说的是“据信”,并未说明植株的来源。这只是示意线。",
     "src": "4fdc1d51"
    },
    "yemen-mocha>amsterdam": {
     "how": "彼得·范登·布罗克于1616年在摩卡取得灌木并带到阿姆斯特丹。绕过好望角的路线是大致的。",
     "src": "b3436e17"
    },
    "yemen-mocha>cairo-mamluk": {
     "how": "前往麦加的朝圣者传播了咖啡,16世纪初传到马穆鲁克治下的埃及。沿红海的蓝线只是大致路线,并不证明某艘具体的船。",
     "src": "cf4eed64"
    },
    "yemen-mocha>india-baba-budan": {
     "how": "一个传统故事,并非已证实的路线。",
     "src": "248955d3"
    }
   },
   "nodes": {
    "amsterdam": {
     "era": "1616–1658年",
     "name": "阿姆斯特丹与植物园",
     "place": "荷兰阿姆斯特丹",
     "short": "阿姆斯特丹",
     "src": "9f586e71",
     "summary": "1616年,荷兰商人彼得·范登·布罗克(Pieter van den Broecke)从摩卡取得了严加看守的咖啡灌木,带到阿姆斯特丹的植物园(Hortus Botanicus),它们在温室中长势良好。1658年荷兰人开始在锡兰(斯里兰卡)种植咖啡,后来转而集中于爪哇。"
    },
    "brazil-palheta": {
     "era": "1727年及19世纪",
     "name": "巴西与帕列塔",
     "place": "巴西帕拉州贝伦",
     "short": "巴西",
     "src": "eef6b54e",
     "summary": "1727年,陆军中校弗朗西斯科·德梅洛·帕列塔(Francisco de Melo Palheta)用来自法属圭亚那的种子在帕拉州种下了巴西第一批咖啡;他是由葡萄牙国王若昂五世派去的。总督夫人把种子藏在花束里塞给他的故事只是传说。1822年独立后咖啡种植逐渐加速,19世纪中叶巴西成为世界最大生产国(各来源给出的年份从1830年代到1852年不等)。"
    },
    "cairo-mamluk": {
     "era": "16世纪初",
     "name": "马穆鲁克治下的开罗",
     "place": "埃及开罗",
     "short": "开罗",
     "src": "15452d11",
     "summary": "16世纪初,咖啡从也门传到马穆鲁克治下的埃及。开罗的爱资哈尔大学周围出现了咖啡馆,随后传到叙利亚,尤其是阿勒颇。开罗也在1532年颁布了咖啡禁令。"
    },
    "ethiopia-kaldi": {
     "era": "传说(最早文字记载为1671年)",
     "name": "埃塞俄比亚高地与卡尔迪传说",
     "place": "埃塞俄比亚西南高地(卡法地区,大致位置)",
     "short": "卡尔迪传说",
     "src": "a2fd5bc7",
     "summary": "阿拉比卡咖啡(Coffea arabica)原产于埃塞俄比亚西南高地。传说一位牧羊人发现山羊吃了浆果后精力充沛。已知最早的版本出自1671年,因此很可能是杜撰的。“卡尔迪”这个名字似乎是20世纪才加上的。15世纪以前,没有确凿证据表明咖啡曾被当作饮品。"
    },
    "india-baba-budan": {
     "era": "17世纪初(传统说法)",
     "name": "印度南部巴巴布丹山",
     "place": "卡纳塔克邦奇克马加卢尔,巴巴布丹吉里山",
     "short": "巴巴布丹",
     "src": "5723d4dc",
     "summary": "据传统说法,穆斯林圣人巴巴·布丹(Baba Budan)从麦加朝圣归来途中,把七粒咖啡豆藏在胡须里从摩卡走私出来,种在卡纳塔克邦的钱德拉吉里山(巴巴布丹吉里),这被视为印度咖啡种植的传统起点。当时生豆禁止出口。细节属于传说;我们读到的资料中没有当时的文献记载。"
    },
    "istanbul-1554": {
     "era": "1554年",
     "name": "伊斯坦布尔与第一家咖啡馆",
     "place": "伊斯坦布尔塔赫塔卡莱区",
     "short": "伊斯坦布尔",
     "src": "ab95a57d",
     "summary": "据奥斯曼编年史家易卜拉欣·佩切维(Ibrahim Pecevi)记载,咖啡于1554年传入伊斯坦布尔,当时两位阿拉伯商人——阿勒颇的哈基姆(Hakem)和大马士革的舍姆斯(Shems)——在塔赫塔卡莱区开设了第一家咖啡馆。"
    },
    "java-batavia": {
     "era": "1696–1717年",
     "name": "荷属爪哇",
     "place": "爪哇巴达维亚(雅加达)",
     "short": "荷属爪哇",
     "src": "844103a7",
     "summary": "荷兰人于1696年尝试把阿拉比卡幼苗从也门运到巴达维亚(雅加达);第一批因洪水而失败,1699年的第二批成活。1711年荷属东印度公司(VOC)首次把爪哇咖啡运往欧洲,1717年运去2,000磅。关于幼苗的路线(经印度马拉巴尔,还是直接从摩卡),各种说法不一。"
    },
    "london-oxford": {
     "era": "1650–1652年",
     "name": "牛津与伦敦",
     "place": "英国伦敦(康希尔)",
     "short": "牛津 · 伦敦",
     "src": "13196f49",
     "summary": "英国第一家咖啡馆于1650年在牛津开业。伦敦第一家开在康希尔的圣迈克尔巷(1652年的传单为证)。店主是帕斯夸·罗塞(Pasqua Rosee),他是土耳其货物商人丹尼尔·爱德华兹(Daniel Edwards)的仆人,咖啡正是爱德华兹进口的。17世纪咖啡也经由英国和荷兰东印度公司传入。"
    },
    "martinique-declieu": {
     "era": "1720年",
     "name": "马提尼克与德克利上尉",
     "place": "马提尼克，加勒比海（法国领土）",
     "short": "马提尼克",
     "src": "2f19d7d5",
     "summary": "1720年,加布里埃尔·德克利(Gabriel de Clieu)把咖啡幼苗带到马提尼克,插条来自不情愿的植物学家安托万·德朱西厄(Antoine de Jussieu)。约50年后已有18,680棵树,咖啡并从1734年起传到圣多明各(海地)、墨西哥及其他岛屿。关于他把自己的水配给分给植物、并防范一名荷兰人的故事,是未经证实的轶事。"
    },
    "paris-jardin": {
     "era": "1669年及18世纪初",
     "name": "巴黎与国王花园",
     "place": "法国巴黎",
     "short": "巴黎",
     "src": "6a28d650",
     "summary": "1669年,苏丹穆罕默德四世的大使苏莱曼·阿加(Soleiman Agha)带着大量咖啡豆抵达巴黎,帮助咖啡在当地成为时尚。后来,出席促成《乌得勒支条约》谈判的荷兰代表向法国人赠送了一株咖啡植物,在巴黎的国王花园(Jardin du Roi,植物园的前身)继续培育。"
    },
    "thailand-royal": {
     "era": "1970年代–2015年",
     "name": "泰国:北部皇家项目",
     "place": "清莱府双东(Doi Tung)",
     "short": "泰国 · 皇家",
     "src": "e7fc167c",
     "summary": "泰国是相对较晚的进入者。1970年代,普密蓬·阿杜德国王在北部发起咖啡项目,让社区以经济作物取代罂粟。泰国于1976年成为咖啡出口国,2015年欧盟授予双东和双昌咖啡PDO(受保护原产地名称)地位。我们读到的资料没有说明是谁最先把咖啡带到泰国,因此不画连线。"
    },
    "venice": {
     "era": "约1580–1645年",
     "name": "威尼斯与欧洲大陆",
     "place": "意大利威尼斯",
     "short": "威尼斯",
     "src": "fd1aa045",
     "summary": "威尼斯共和国与埃及及东方的贸易把咖啡带了进来;威尼斯商人以高价卖给富人,这是咖啡传入欧洲大陆的开端。1591年普罗斯佩罗·阿尔皮尼(Prospero Alpini)率先在欧洲发表了对这种植物的描述,1645年欧洲大陆第一家咖啡馆在威尼斯开业。1600年教皇是否为咖啡祝福尚不清楚。"
    },
    "vietnam-french": {
     "era": "1857–1999年",
     "name": "越南:法国时期与革新开放",
     "place": "越南得乐省中部高原",
     "short": "越南",
     "src": "4d875f9e",
     "summary": "据信法国传教士于1857年首次把咖啡带到越南;1888年在东京(北圻)的宁平省和广平省建立了第一批种植园。1920年代法国人在中部高原(主要是得乐省)开辟了产区。1986年革新开放(Doi Moi)改革后产量激增,1999年越南超过哥伦比亚,成为第二大生产国。"
    },
    "yemen-mocha": {
     "era": "15世纪中叶至17世纪",
     "name": "也门与摩卡港",
     "place": "摩卡港(Mokha),也门红海沿岸",
     "short": "也门 · 摩卡",
     "src": "85785c72",
     "summary": "最早可信的饮用咖啡证据出自15世纪中叶也门的苏菲派圈子,他们用咖啡在夜间礼拜时保持清醒(可能更早)。1414年咖啡已为麦加所知。1511年麦加的法庭禁止咖啡,1524年苏莱曼一世推翻了禁令。直到17世纪末,摩卡港一直是世界上唯一的咖啡出口门户。"
    }
   },
   "regions": {
    "americas": {
     "cont": "美洲",
     "name": "美洲",
     "src": "32252bad"
    },
    "colonial-asia": {
     "cont": "亚洲",
     "name": "殖民地亚洲",
     "src": "bc3e2044"
    },
    "europe": {
     "cont": "欧洲",
     "name": "欧洲",
     "src": "fc7de3b9"
    },
    "horn-arabia": {
     "cont": "非洲 / 西亚",
     "name": "埃塞俄比亚与阿拉伯",
     "src": "37d6c59a"
    },
    "ottoman-world": {
     "cont": "北非 / 西亚",
     "name": "奥斯曼世界",
     "src": "a600c1e1"
    },
    "se-asia": {
     "cont": "亚洲",
     "name": "东南亚大陆",
     "src": "5b012e78"
    }
   },
   "site_regions": {
    "arabia": {
     "cont": "西亚",
     "name": "阿拉伯",
     "src": "b807265d"
    },
    "caribbean": {
     "cont": "北美和中美洲",
     "name": "加勒比",
     "src": "8acb6b82"
    },
    "central-america": {
     "cont": "北美和中美洲",
     "name": "中美洲和墨西哥",
     "src": "4d3c9c34"
    },
    "east-africa": {
     "cont": "非洲",
     "name": "东非",
     "src": "a2bd9aca"
    },
    "pacific": {
     "cont": "大洋洲",
     "name": "太平洋",
     "src": "faf55f2f"
    },
    "south-america": {
     "cont": "南美洲",
     "name": "南美洲",
     "src": "484512bb"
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
    "brazil": {
     "harvest": "5月–9月",
     "name": "巴西",
     "place": "巴西米纳斯吉拉斯州南部",
     "short": "巴西",
     "src": "b3593024",
     "summary": "巴西生产约占全球三分之一的咖啡,种植面积约27,000平方公里,仅米纳斯吉拉斯州就占约一半。大多在6月至9月的旱季一次性大收,平坦的地形允许机械化采收,Mercanta称只有巴西这样做。1975年的黑霜促使种植者转向米纳斯吉拉斯,1999年巴西首创了卓越杯(Cup of Excellence)。咖啡平均海拔约1,100米。"
    },
    "burundi": {
     "harvest": "3月–7月",
     "name": "布隆迪",
     "place": "布隆迪北部卡扬扎省",
     "short": "布隆迪",
     "src": "bc322e4f",
     "summary": "比利时人于1930年代把阿拉比卡带到布隆迪。如今有80多万个家庭种植咖啡,每户约250棵树,多为波旁相关品种。布隆迪和卢旺达都有一种臭名昭著的瑕疵,即“土豆味”(potato defect),一种令人不快的生土豆气味。海拔范围是估计值(该国最低点坦噶尼喀湖为772米,而卡扬扎的一个农场约在2,000米);我们能打开的资料中没有找到全国范围的数据。"
    },
    "colombia": {
     "harvest": "9月–1月主收 · 4月–6月米塔卡(mitaca)",
     "name": "哥伦比亚",
     "place": "咖啡轴心区(卡尔达斯、金迪奥、里萨拉尔达)",
     "short": "哥伦比亚",
     "src": "e2068ee0",
     "summary": "哥伦比亚咖啡最早的文字证词出自1730年耶稣会神父何塞·古米利亚(Jose Gumilla);有记录的首次商业生产在1808年,从库库塔出口了100袋。咖啡种植者联合会(FNC)成立于1927年,如今代表50多万名生产者,大多是小型家庭农场。联合国教科文组织于2011年列入咖啡文化景观。虚构人物胡安·巴尔德斯(Juan Valdez)自1958年起出现在广告中。每年两次开花,使供应近乎全年不断。"
    },
    "costa-rica": {
     "harvest": "11月–3月",
     "name": "哥斯达黎加",
     "place": "哥斯达黎加洛斯桑托斯和中央谷地",
     "short": "哥斯达黎加",
     "src": "dd62a38b",
     "summary": "哥斯达黎加的咖啡种植于1779年始于中央高原。19世纪政府通过提供土地大力鼓励种植,把殖民经济转变为有组织的出口生产。约50,000名农户中约90%是小农。最优质的咖啡种在海拔1,200–1,700米、冬季较短的地带;据资料,较低处的咖啡品质较差。"
    },
    "el-salvador": {
     "harvest": "11月–3月",
     "name": "萨尔瓦多",
     "place": "萨尔瓦多西部阿帕内卡-伊拉马特佩克山脉",
     "short": "萨尔瓦多",
     "src": "cc692196",
     "summary": "萨尔瓦多19世纪初首次种植咖啡供自家饮用;到世纪中叶,政府以税收减免、免除工人兵役以及对新生产者免收出口税来扶持咖啡。到1880年它几乎成为唯一的出口作物。与靛蓝不同,咖啡需要一定的海拔。PROCAFE认定七个产区,主要在海拔和风味上有所不同。1984–85年收获季,游击队向东部种植园索要“战争税”。各产区海拔跨度为500–2,365米。"
    },
    "guatemala": {
     "harvest": "11月–4月",
     "name": "危地马拉",
     "place": "危地马拉安提瓜河谷",
     "short": "危地马拉",
     "src": "dcf86f46",
     "summary": "耶稣会传教士很可能把咖啡引入了危地马拉。19世纪,自由派政府开放土地种植咖啡,例如1873年的法律宣布某些沿海闲置土地(baldíos)可廉价出售,以及1877年的第170号法令。多达300种小气候,已划定八个出产极硬豆(Strictly Hard Bean)的产区,例如阿卡特南戈,种在富埃戈火山附近海拔达2,000米的山坡上,处于茂密的遮荫之下。维基百科给出500–1,500米,所以各来源的海拔不一致。"
    },
    "guji": {
     "harvest": "10月–1月",
     "name": "埃塞俄比亚 · 古吉",
     "place": "埃塞俄比亚南部古吉地区(大致位置)",
     "short": "古吉",
     "src": "29de4e75",
     "summary": "我们读到的资料没有给出古吉特有的海拔、季节或历史,因此用埃塞俄比亚全国范围作为近似。维基百科只是在星巴克商标争议中把古吉与西达摩、哈拉、耶加雪菲、卡法一并列为埃塞俄比亚咖啡名称。一点有用的背景:自2008年起,埃塞俄比亚约90%的咖啡通过ECX交易所集中,使追溯到农场变得困难。"
    },
    "harrar": {
     "harvest": "10月–1月",
     "name": "埃塞俄比亚 · 哈拉",
     "place": "埃塞俄比亚哈拉周围的东部高地",
     "short": "哈拉",
     "src": "a1af22bf",
     "summary": "据维基百科,哈拉位于埃塞俄比亚东部高地,是仍在生产的最古老的咖啡之一。19世纪,哈拉里咖啡是最高等级,相对于来自其他各处的野生咖啡“阿比西尼亚”。它主要产自小农场的本地树种,采用干法处理,几乎完全手工挑选,传统上分为长豆(longberry)、短豆(shortberry)和摩卡(圆豆)。没有找到哈拉特有的海拔,因此采用全国范围(城市本身海拔1,885米)。"
    },
    "honduras": {
     "harvest": "11月–4月",
     "name": "洪都拉斯",
     "place": "洪都拉斯马尔卡拉-蒙特西略斯",
     "short": "洪都拉斯",
     "src": "de9a1e08",
     "summary": "19世纪洪都拉斯咖啡尚处于起步阶段;土壤和气候与危地马拉相当,但缺乏通往海岸的运输。1894年产量约为20,000昆塔尔(quintal),其中仅10%出口。如今有六个产区:科潘、奥帕拉卡、蒙特西略斯、科马亚瓜、埃尔帕拉伊索和阿尔甘塔。超过95%的农户依靠家庭劳动力,这在农民日益老龄化的中美洲并不多见。资料给出1,000–1,650米。"
    },
    "india-malabar": {
     "harvest": "采收11月–2月 · 季风处理6月–9月",
     "name": "印度 · 季风马拉巴",
     "place": "印度卡纳塔克邦和喀拉拉邦的马拉巴海岸",
     "short": "季风马拉巴",
     "src": "6c680f9a",
     "summary": "英国统治时期,运往欧洲的生咖啡装在木船上,绕过好望角航行近六个月,潮湿和海风使咖啡豆变成淡黄色。后来船只更快、咖啡豆保持新鲜,却缺少那种特色,于是人们设计了一种工艺来重现它。经日晒、分级为AA和A后,咖啡豆在仓库中等待,然后在6月至9月暴露于季风约12–16周,经耙动翻动,直到膨胀并变成淡金色。它拥有印度GI地位。"
    },
    "jamaica": {
     "harvest": "8月中旬–5月",
     "name": "牙买加蓝山",
     "place": "牙买加东部蓝山",
     "short": "蓝山",
     "src": "9b8b39b2",
     "summary": "咖啡于1728年以铁比卡的形式传入牙买加。蓝山高达2,256米,气候凉爽多雾、降雨量大。《咖啡产业监管法》规定,蓝山咖啡必须产自圣安德鲁、圣托马斯、波特兰和圣玛丽教区,并经国家机构认证。超过80%出口到日本,这一关系始于1967年1月9日的那批货,这一天现在被定为蓝山咖啡日。"
    },
    "java": {
     "harvest": "5月–9月",
     "name": "印度尼西亚 · 爪哇",
     "place": "东爪哇伊真高原",
     "short": "爪哇",
     "src": "619b1f9b",
     "summary": "19世纪末,荷兰殖民者在东爪哇的伊真高原建立了大型种植园;五大庄园(Blawan、Jampit、Pancoer、Kayumas、Tugosari)占地超过4,000公顷。1876年咖啡锈病(Hemileia vastatrix)摧毁了印度尼西亚大部分阿拉比卡铁比卡,1900年罗布斯塔作为替代品被引入东爪哇。伊真庄园采用湿法处理并有品质管控。海拔数字为“1,400米以上”(维基百科)和约1,370米(Mercanta)。"
    },
    "kenya": {
     "harvest": "主收10月–1月 · 5月–7月为小收(fly crop)",
     "name": "肯尼亚",
     "place": "肯尼亚中部尼耶里地区肯尼亚山山坡",
     "short": "肯尼亚",
     "src": "f9faa75e",
     "summary": "肯尼亚种植咖啡相对较晚。一种说法是法国圣灵神父会于1893年从留尼汪引入咖啡树,另一种说法是英国人约在1900年开始,Mercanta则说苏格兰传教士最先到来,所以日期尚无定论。内罗毕附近的教会农场是肯尼亚咖啡的核心。肯尼亚咖啡局于1933年成立(《咖啡法》)。如今以合作社中的小农为主,通过内罗毕交易所销售。"
    },
    "kona": {
     "harvest": "8月–1月",
     "name": "夏威夷 · 科纳",
     "place": "夏威夷大岛科纳地区,华拉莱山和冒纳罗亚山山坡",
     "short": "科纳",
     "src": "34a3ec65",
     "summary": "塞缪尔·拉格尔斯牧师(Reverend Samuel Ruggles)于1828年用巴西的插条把咖啡带到科纳地区,英国商人亨利·尼古拉斯·格林威尔(Henry Nicholas Greenwell)后来帮助建立了科纳品牌。产区沿190号公路分布,海拔500–3,200英尺(约152–975米),约有800个农场,多数不足5英亩。2001年发现一种利比里卡砧木具有抗线虫能力,与危地马拉品种嫁接,称为“福永”(Fukunaga)。夏威夷法律允许“科纳拼配”标签中只含约10%的科纳咖啡。"
    },
    "laos": {
     "harvest": "11月–1月(阿拉比卡)· 2月–3月(罗布斯塔)",
     "name": "老挝 · 波罗芬高原",
     "place": "老挝南部波罗芬高原",
     "short": "波罗芬",
     "src": "f7a07b6b",
     "summary": "法国人约在1915年把咖啡植株带到老挝,起初尝试北部,后来发现南部因富含矿物质的火山土而十分理想。约95%的老挝咖啡在波罗芬高原收获,海拔约1,000–1,350米。咖啡是第五大出口商品,每年约2万吨,其中5,000吨是阿拉比卡,政府鼓励多种阿拉比卡,因为售价更高。战争年代产量下降,此后已恢复。"
    },
    "mexico": {
     "harvest": "11月–3月",
     "name": "墨西哥 · 恰帕斯",
     "place": "墨西哥南部恰帕斯州",
     "short": "恰帕斯",
     "src": "3c95d5d4",
     "summary": "咖啡于18世纪末传到韦拉克鲁斯,19世纪末传到恰帕斯,后者成为主要产区。1989年国家解散了自1970年代起控制生产的INMECAFE,使小农(多数10公顷或以下)暴露于价格波动之中。1982年咖啡种植面积为497,456公顷,1970–80年代养活了200多万人。我们的海拔范围只来自能找到的韦拉克鲁斯地区,因此是估计值。"
    },
    "panama": {
     "harvest": "11月–3月",
     "name": "巴拿马 · 博克特",
     "place": "巴拿马奇里基省博克特河谷",
     "short": "博克特",
     "src": "bf5c4a2d",
     "summary": "博克特河谷在20世纪初已种植咖啡,博克特被视为最佳产区。瑰夏(Geisha)品种于1960年代经坦桑尼亚和哥斯达黎加传来,但其出众的风味直到2004年才被认可;2019年一磅瑰夏在拍卖会上以1,029美元成交。海拔数字差别很大:700–1,070米(维基百科)、1,000–1,600米(Mercanta)、1,200–2,000米(另一份指南)。"
    },
    "peru": {
     "harvest": "5月–9月(部分资料从3月起)",
     "name": "秘鲁",
     "place": "秘鲁中部昌恰马约河谷",
     "short": "秘鲁",
     "src": "5c3f68fc",
     "summary": "秘鲁沿海的咖啡长期主要供自家饮用;1887年开始首次出口到德国和英国,奥罗亚铁路帮助开发了昌恰马约河谷。约70%是铁比卡,20%是卡图拉,小农组成合作社,例如哈恩的CENFROCAFE,拥有80多个农户协会。约75%的种植面积位于海拔1,000–1,800米。"
    },
    "rwanda": {
     "harvest": "3月–7月",
     "name": "卢旺达",
     "place": "卢旺达西部基伍湖附近",
     "short": "卢旺达",
     "src": "55820c45",
     "summary": "德国于20世纪初把咖啡引入卢旺达(未给出确切年份),比利时统治时期强制生产。1994年种族灭绝之后,咖啡成为复苏的工具:美国国际开发署(USAID)在2001–2006年向水洗站和农民培训投入了1,000万美元。2025年有40万块小农地,97%的产量是阿拉比卡,主要是波旁,每年2万–2.2万吨。"
    },
    "sidamo": {
     "harvest": "10月–1月",
     "name": "埃塞俄比亚 · 西达摩",
     "place": "埃塞俄比亚裂谷阿瓦萨湖以南高地",
     "short": "西达摩",
     "src": "35b531fc",
     "summary": "西达摩(Sidamo,或Sidama;后者指西达玛人,而Sidamo是旧省名)跨越20多个县(woreda),小气候和海拔各异,因此许多等级和杯测风味都以同一名称出售。它是埃塞俄比亚三个注册商标产区名称之一(另两个是哈拉和耶加雪菲),拥有50多个合作社和200多个水洗站。维基百科称,西达玛地区“很可能”是咖啡的起源地。"
    },
    "sumatra": {
     "harvest": "5月–9月",
     "name": "印度尼西亚 · 苏门答腊",
     "place": "苏门答腊北部塔肯贡周围的加由高地",
     "short": "苏门答腊",
     "src": "48dee865",
     "summary": "在苏门答腊北部,咖啡于1888年首先种植在多巴湖附近,1924年种植在劳特塔瓦尔湖附近的加由高地。“曼特宁”(Mandheling)这个名称来自塔帕努里地区的曼特宁人(Mandailing),是贸易名称而非产区。传统方法是湿刨法(Giling Basah):种植者在农场去果肉,短暂晾干后即脱壳。加由咖啡由小农在遮荫树下种植,在印度尼西亚、欧盟和英国注册为地理标志(GI)。"
    },
    "tanzania": {
     "harvest": "7月–12月(部分资料为10月–2月)",
     "name": "坦桑尼亚 · 乞力马扎罗",
     "place": "坦桑尼亚北部乞力马扎罗山麓",
     "short": "乞力马扎罗",
     "src": "8ec5cf75",
     "summary": "维基百科称咖啡于16世纪从埃塞俄比亚传来,西北部的哈亚人(Haya)过去把罗布斯塔豆煮过,加香草蒸,再嚼食混合物作为兴奋剂;咖啡豆也用作货币。1911年德国殖民者强制在布科巴种植阿拉比卡。阿拉比卡约占产量的70%,罗布斯塔占30%,超过90%的农场是小农户,北乞力马扎罗是九大阿拉比卡主产区之一。"
    },
    "thailand-north": {
     "harvest": "11月–3月",
     "name": "泰国北部(双昌、双东)",
     "place": "清莱府北部高地",
     "short": "双昌 · 双东",
     "src": "939cdb51",
     "summary": "1970年代,普密蓬国王在北部发起咖啡项目,让社区以经济作物取代鸦片。泰国于1976年成为出口国。双东约有15平方公里的咖啡,约350万棵树,几乎一半的人口以种咖啡为生,2015年欧盟授予双东和双昌PDO地位。这里的海拔来自一份资料(《世界咖啡地图集》);维基百科称800–1,200米适合有机咖啡。"
    },
    "thailand-robusta": {
     "harvest": "12月–1月(部分资料到2月)",
     "name": "泰国南部罗布斯塔(春蓬、拉廊)",
     "place": "春蓬府塔塞县",
     "short": "春蓬 · 拉廊",
     "src": "5bf4dd5a",
     "summary": "泰国南部主要种植罗布斯塔,分布在春蓬、素叻他尼、洛坤、甲米、攀牙和拉廊。维基百科称南部罗布斯塔约有8万吨,约四分之一在国内消费,并称仅春蓬就约占全国咖啡的60%。一项对四个府种植园的研究测得海拔仅82–483米,而《世界咖啡地图集》给出800–1,200米;二者相互矛盾,我们选择了实测值。"
    },
    "toraja": {
     "harvest": "7月–9月(部分资料为6月–12月)",
     "name": "印度尼西亚 · 苏拉威西多拉查",
     "place": "南苏拉威西多拉查和恩雷康高地",
     "short": "多拉查",
     "src": "e0184dde",
     "summary": "苏拉威西主要的高海拔阿拉比卡产区是多拉查高地及其以南的恩雷康县,经由卡洛西(Kalosi)镇交易,该名称成为著名的精品品牌。荷兰统治时期,这种咖啡以集市命名,称为Kalossi。马马萨和戈瓦也有出产,但知名度较低;大部分咖啡由小农种植。资料给出的海拔(1,100–1,800米和1,400–1,900米)和季节不同,因此我们采用重叠部分并标注为有争议。"
    },
    "vietnam": {
     "harvest": "10月–2月(罗布斯塔)",
     "name": "越南 · 中部高原",
     "place": "越南得乐高原(邦美蜀)",
     "short": "中部高原",
     "src": "91f5e641",
     "summary": "中部高原拥有越南约60%的玄武岩土壤,咖啡是该地区最重要的工业作物,种植面积超过29万公顷。法国人于1920年代开辟了得乐省的生产;随后越南战争扰乱了邦美蜀地区,农业被集体化。1986年革新开放改革后产量激增,1999年越南超过哥伦比亚成为第二大生产国。罗布斯塔占产量的97%。各个高原的海拔约为500–1,000米。"
    },
    "yemen": {
     "harvest": "夏季和冬季收获(未找到具体月份)",
     "name": "也门(摩卡)",
     "place": "也门西部哈拉兹山脉",
     "short": "也门",
     "src": "4f2c65e0",
     "summary": "也门咖啡生长在山地梯田和狭窄山谷中,高出提哈马平原约1,000至2,400米,田地看上去像挂在山坡上。它经摩卡港出口,所以这些豆子被称为“摩卡”。大部分咖啡果在屋顶上整颗晒干。一份行业资料称种植面积约34,497公顷,涉及约一百万人。各来源的海拔数字不同,也没有找到确切的收获月份。"
    },
    "yirgacheffe": {
     "harvest": "10月–1月",
     "name": "埃塞俄比亚 · 耶加雪菲",
     "place": "埃塞俄比亚南部格迪奥地区耶加雪菲镇",
     "short": "耶加雪菲",
     "src": "90f0da22",
     "summary": "耶加雪菲属于西达摩地区,但因名气太大而被单独划为一个小产区,是埃塞俄比亚政府的注册商标。山丘看似林木茂密,实则人口稠密,村民在房前屋后种植“庭院咖啡”。约有26个合作社,代表约43,794名农户和约62,004公顷庭院咖啡;产品以水洗为主。"
    }
   }
  }
 }
};
