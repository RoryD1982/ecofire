/* Ecofire concept: sample of real products from ecofire.co.za (prices as listed, Dec 2026) */
const UP = 'https://ecofire.co.za/wp-content/uploads/';

const CATEGORIES = [
  { id: 'fireplaces', name: 'Fireplaces', blurb: 'Wood, gas and built-in fires that heat the whole room.', img: UP + '2022/11/Glass-Fire-Place-Ecofire-scaled-1.webp',
    subs: [['wood', 'Wood fireplaces'], ['gas', 'Gas fireplaces'], ['inserts', 'Built-in & inserts']] },
  { id: 'braais', name: 'Braais', blurb: 'Gas, wood and combo braais, built-in or freestanding.', img: UP + '2026/07/PyroWoodGasCombo-Black-1.webp',
    subs: [['combo', 'Combo braais'], ['gas-braai', 'Gas braais'], ['wood-braai', 'Wood braais'], ['kamado', 'Kamado grills']] },
  { id: 'firepits', name: 'Firepits', blurb: 'Outdoor warmth for the patio and garden, all year round.', img: UP + '2026/07/ECOFIRE-Firepit.webp',
    subs: [['gas-pit', 'Gas firepits'], ['wood-pit', 'Wood firepits']] },
  { id: 'pizza', name: 'Pizza ovens', blurb: 'Wood-fired flavour in minutes, at home.', img: UP + '2026/01/Fiamo-Maxi-Lifestyle.jpg',
    subs: [] }
];

// id, name, brand, category, sub, price, wasPrice, image, tag
const PRODUCTS = [
  ['kratki-k12', 'Kratki K12', 'Kratki', 'fireplaces', 'wood', 16900, 21900, '2026/06/Kratki-K12-1.jpg', 'Special'],
  ['godin-galatea-matt-black', 'Godin Galatea Matt Black', 'Godin', 'fireplaces', 'wood', 18196, 0, '2024/11/1654162042097_1654162014651_Godin-GALATEA-Pic.jpg', 'Special'],
  ['godin-givet', 'Godin Givet', 'Godin', 'fireplaces', 'wood', 23096, 0, '2024/11/ChatGPT-Image-May-20-2026-01_02_52-PM.png', 'Special'],
  ['godin-silinda', 'Godin Silinda', 'Godin', 'fireplaces', 'wood', 27296, 0, '2024/11/silinda-lifestyle.jpg', 'Special'],
  ['godin-cobra', 'Godin Cobra', 'Godin', 'fireplaces', 'wood', 27996, 0, '2024/11/Godin-Cobra.jpg', 'Special'],
  ['henley-sherwood-5-wood-fireplace', 'Henley Sherwood 5', 'Henley', 'fireplaces', 'wood', 13995, 0, '2023/07/Sherwood-5kw-with-Logbox.png', ''],
  ['henley-sherwood-8', 'Henley Sherwood 8', 'Henley', 'fireplaces', 'wood', 18995, 0, '2026/09/Henley-8-Square-with-log-Stand.png', ''],
  ['henley-sherwood-12', 'Henley Sherwood 12', 'Henley', 'fireplaces', 'wood', 22995, 0, '2023/07/Henley-–-Sherwood-12.jpg', ''],
  ['soulfires-baby-bell', 'Soulfires Baby Bell', 'Soulfires', 'fireplaces', 'wood', 45000, 0, '2026/02/Soulfires-–-Baby-Bell.png', ''],
  ['soulfires-bellfire', 'Soulfires Bellfire', 'Soulfires', 'fireplaces', 'wood', 58000, 0, '2026/02/Soulfires-–-Bellfire.png', ''],
  ['canature-cube', 'Canature Cube', 'Canature', 'fireplaces', 'wood', 24995, 0, '2026/02/Canature-Cube.jpg', ''],
  ['heeta-600-arc-lb', 'Heeta 600 Arc LB', 'Heeta', 'fireplaces', 'wood', 24890, 0, '2026/01/Heeta-600-Arc-LB.webp', 'New'],
  ['heeta-600-oakley-wood-fireplace', 'Heeta 600 Oakley', 'Heeta', 'fireplaces', 'wood', 28995, 0, '2024/12/Heeta-600-Oakley-Wood-Fireplace.png', ''],
  ['a-i-emberglo-wallart', 'Emberglo WallArt 1000', 'A.I.', 'fireplaces', 'gas', 24995, 0, '2025/11/A.I.-Emberglo-WallArt.jpg', ''],
  ['sentinel-ottawa-ds-tunnel-double-sided', 'Sentinel Ottawa Double-Sided Tunnel', 'Sentinel', 'fireplaces', 'inserts', 21350, 0, '2026/02/Sentinel-Ottawa-Double-Sided-Tunnel.jpg', ''],
  ['canature-taurus-p3f-single-sided', 'Canature Taurus P3F Single-Sided', 'Canature', 'fireplaces', 'inserts', 28950, 0, '2024/04/Canature-Taurus-P3F-Single-Sided.jpg', ''],
  ['hergom-e-30-s', 'Hergom E-30 S', 'Hergom', 'fireplaces', 'inserts', 38400, 0, '2026/02/Hergom-E-30-S.jpg', ''],
  ['hergom-c16-80-insert', 'Hergom C16/80 Insert', 'Hergom', 'fireplaces', 'inserts', 52500, 0, '2026/02/Hergom-C-16-80.jpg', ''],
  ['heeta-1200-wood-fireplace-insert', 'Heeta 1200 Insert', 'Heeta', 'fireplaces', 'inserts', 52995, 0, '2024/11/Heeta-1200-Wood-Fireplace-Insert.jpg', ''],
  ['heeta-1200-double-sided-wood-fireplace-insert', 'Heeta 1200 Double-Sided Insert', 'Heeta', 'fireplaces', 'inserts', 59995, 0, '2024/11/Heeta-1200-Double-Sided-Wood-Fireplace-Insert.jpg', ''],

  ['pyro-wood-gas-combo-braai', 'Ecofire Pyro Wood & Gas Combo 1200', 'Ecofire', 'braais', 'combo', 59995, 0, '2022/11/Pyro_Wood_Gas_Combo_Braai_SS.jpg', 'Bestseller'],
  ['pyro-gas-wood-braai-grill-combo', 'Pyro Gas & Wood Braai Grill Combo', 'Ecofire', 'braais', 'combo', 90800, 0, '2023/03/Pyro_Wood_Gas_Combo_Braai.jpg', ''],
  ['pyro-gas-wood-braai-grill-combo-with-pizza-oven', 'Pyro Combo with Pizza Oven', 'Ecofire', 'braais', 'combo', 103900, 0, '2024/09/Pyro-Gas-Wood-Braai-Grill-Combo-with-Pizza-Oven.jpg', ''],
  ['pyro-gas-braai-grill', 'Pyro Gas Braai Grill 820', 'Ecofire', 'braais', 'gas-braai', 47185, 0, '2023/07/Pyro-Gas-BBQ-Product-Image-820.jpg', ''],
  ['infiniti-built-in-gas-braai', 'Infiniti Built-In Gas Braai', 'Infiniti', 'braais', 'gas-braai', 60260, 0, '2025/10/1000-Multifunction-Gas-Braai-mild-steel-3Cr12-body-painted-black-Deluxe-Stainless-Steel-Doors.jpg', ''],
  ['infiniti-drop-in-gas-grill', 'Infiniti Drop-In Gas Grill', 'Infiniti', 'braais', 'gas-braai', 45820, 0, '2025/10/No-2-Drop-In-Gas-Grill-with-Customised-Canopy.jpg', ''],
  ['modi-wall-mount-braai', 'Modi Wall-Mount Braai', 'Modi', 'braais', 'wood-braai', 69995, 0, '2025/12/Modi-No-Logbox.png', 'New'],
  ['wedgetail-wood-braai-freestanding', 'Wedgetail Freestanding Wood Braai', 'Wedgetail', 'braais', 'wood-braai', 29995, 0, '2025/12/Wedgetail-Wood-Braai-Freestanding.jpg', ''],
  ['classic-joe-grill-series-iii', 'Kamado Joe Classic Joe III', 'Kamado Joe', 'braais', 'kamado', 47332, 0, '2026/01/Classic-Joe-Grill-–-Series-III-1.jpg', ''],
  ['big-joe-grill-series-iii', 'Kamado Joe Big Joe III', 'Kamado Joe', 'braais', 'kamado', 67938, 0, '2026/01/Big-Joe-Grill-–-Series-III-6.jpg', ''],
  ['konnected-joe-digital-grill', 'Kamado Joe Konnected Joe', 'Kamado Joe', 'braais', 'kamado', 59353, 0, '2026/01/Big-Joe-Konnected-Joe-Digital-Grill.jpg', 'New'],

  ['slick-gas-firepit', 'Slick Gas Firepit', 'Ecofire', 'firepits', 'gas-pit', 34995, 0, '2024/11/Slick-Gas-Firepit.jpg', ''],
  ['moov-gas-firepit', 'Moov Gas Firepit', 'Ecofire', 'firepits', 'gas-pit', 30995, 0, '2024/11/Moov-Gas-Firepit.jpg', ''],
  ['rondo-gas-firepit', 'Rondo Gas Firepit', 'Ecofire', 'firepits', 'gas-pit', 32995, 0, '2022/11/ECOFIRE-Rondo-Firepit.jpg', ''],
  ['sirca-gas-firepit', 'Sirca Gas Firepit', 'Ecofire', 'firepits', 'gas-pit', 32995, 0, '2024/11/Sirca-Gas-Firepit.jpg', ''],
  ['carloforno-wood-firepit', 'Carloforno Firepit', 'Ecofire', 'firepits', 'gas-pit', 33995, 0, '2024/11/Carloforno-Wood-Firepit-Scene.jpg', ''],
  ['sirca-wood-firepit', 'Sirca Wood Firepit', 'Ecofire', 'firepits', 'wood-pit', 29995, 0, '2024/11/Sirca-Wood-Firepit.jpg', ''],

  ['fiamo-rosso', 'Fiamo Rosso Pizza Oven', 'Fiamo', 'pizza', '', 14995, 0, '2026/01/Fiamo-Rosso.jpg', ''],
  ['fiamo-roma', 'Fiamo Roma Pizza Oven', 'Fiamo', 'pizza', '', 32995, 0, '2026/01/Fiamo-Roma-1.jpg', ''],
  ['fiamo-maxi', 'Fiamo Maxi Pizza Oven', 'Fiamo', 'pizza', '', 39995, 0, '2026/01/Fiamo-Maxi-Lifestyle.jpg', '']
].map(p => ({ id: p[0], name: p[1], brand: p[2], cat: p[3], sub: p[4], price: p[5], was: p[6], img: UP + p[7], tag: p[8] }));

const SUBNAMES = Object.fromEntries(CATEGORIES.flatMap(c => c.subs));

const CATALOGUES = [
  { name: 'Fireplace catalogue', note: 'Wood, gas, bio-ethanol and suspended units', img: UP + '2022/11/Kratki_ABS2_Wood_Fireplace.jpg', url: 'https://ecofire.co.za/gas-biofuel-suspended-units-range/' },
  { name: 'Braai catalogue', note: 'Gas, wood and combo braais', img: UP + '2022/11/Pyro_Wood_Gas_Combo_Braai.jpg', url: 'https://ecofire.co.za/braais-combo-braais-range/' },
  { name: 'Firepit catalogue', note: 'Gas and wood firepits for outdoor living', img: UP + '2022/11/Ecofire_Slick_Gas_Wood_Firepit.jpg', url: 'https://ecofire.co.za/firepit-range/' }
];

const BRANDS = [
  ['Ecofire', '2020/03/ecofire-logo.jpg'], ['Kratki', '2020/03/kratki-ecofire-logo.jpg'], ['Nestor Martin', '2020/03/NM_NEGRO_page-0001-1.jpg'],
  ['Infiniti Fires', '2020/03/InfinitiFires-logo-white-backgroundB-e1715070946822.png'], ['Henley', '2020/03/henley-stoves-ecofire-logo.jpg'],
  ['Northern Flame', '2020/03/northernflame-ecofire-logo.jpg'], ['Everdure', '2020/03/everdure-heston-blumenthal-ecofire-logo.jpg'],
  ['Canature', '2020/03/canature-ecofire-logo.jpg'], ['Hergom', '2020/03/Hergom_page-0001-1.jpg']
].map(b => ({ name: b[0], img: UP + b[1] }));

const STORE = {
  phone: '+27 10 500 1624', tel: 'tel:+27105001624', email: 'admin@ecofire.co.za',
  address: 'Shop 6B, Lower Level, Fourways Crossing, Cnr Winnie Mandela Dr & Sunrise Blvd, Fourways, Sandton',
  maps: 'https://www.google.com/maps/search/?api=1&query=Ecofire+Fourways+Crossing+Shop+6B',
  hours: [['Mon to Thu', '9:00 to 17:00'], ['Friday', '9:00 to 16:00'], ['Saturday', '9:00 to 13:00'], ['Sunday', 'Closed']]
};
