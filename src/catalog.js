export const groups = {
  audio: 'Qulaqlıqlar', phone: 'Telefonlar', laptop: 'Noutbuklar',
  watch: 'Saatlar', tv: 'Televizorlar'
}

const specs = {
  audio: ['Batareya', 'Sürücü', 'Çəki'],
  phone: ['Ekran', 'Yaddaş', 'Kamera'],
  laptop: ['Ekran', 'RAM', 'SSD'],
  watch: ['Korpus', 'Batareya', 'Qoruma'],
  tv: ['Ekran', 'Görüntü', 'Tezlik']
}

const rows = [
  ['a1', 'audio', 'Vela Flow', 'Kobalt', '#3652d5', 249, 299, '40 saat', '40 mm', '240 q'],
  ['p1', 'phone', 'Orbita S12', 'Ərik', '#ef9971', 1199, 1349, '6.5″', '256 GB', '50 MP'],
  ['w1', 'watch', 'Ritm One', 'Qrafit', '#39444e', 319, 0, '44 mm', '7 gün', '5 ATM'],
  ['l1', 'laptop', 'LumaBook 14', 'Gümüş', '#98a3b6', 1699, 0, '14″', '16 GB', '512 GB'],
  ['t1', 'tv', 'Prizma View 55', 'Kömür', '#273344', 1049, 1249, '55″', '4K', '120 Hz'],
  ['a2', 'audio', 'Vela Studio', 'Qum', '#c79e77', 349, 0, '60 saat', '45 mm', '265 q'],
  ['w2', 'watch', 'Ritm Move', 'Yasəmən', '#9e85da', 199, 239, '40 mm', '5 gün', '3 ATM'],
  ['p2', 'phone', 'Orbita Mini', 'Nanə', '#65bcab', 799, 0, '6.1″', '128 GB', '48 MP'],
  ['l2', 'laptop', 'LumaBook Pro', 'Gecə', '#414d69', 2299, 2599, '16″', '32 GB', '1 TB'],
  ['a3', 'audio', 'Vela Lite', 'Meşə', '#408377', 159, 0, '28 saat', '35 mm', '215 q'],
  ['t2', 'tv', 'Prizma Kino 65', 'Titan', '#748390', 1599, 0, '65″', '4K', '144 Hz'],
  ['p3', 'phone', 'Orbita Ultra', 'Buz', '#839bd1', 1499, 1699, '6.8″', '512 GB', '96 MP']
]

export const products = rows.map(([id, type, name, color, tint, price, old, ...values]) => ({
  id, type, name, color, tint, price, old,
  specs: specs[type].map((label, i) => [label, values[i]])
}))

export const slides = [
  ['a1', 'Səsi hiss et', '40 saat musiqi, yumşaq yastıqlar və aktiv səs izolyasiyası.', '#dce6ff'],
  ['p1', 'Anı yaxala', '50 MP kamera ilə hər kadrda daha çox detal.', '#ffe6d5'],
  ['w1', 'Ritmini tap', 'Bir şarjla 7 gün. Addımlarını və gündəlik hədəflərini izlə.', '#d6f2e6']
]
