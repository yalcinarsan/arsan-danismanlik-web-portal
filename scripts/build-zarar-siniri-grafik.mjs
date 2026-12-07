/**
 * "Otomotiv Üreticisi Nasıl Para Kazanır?" yazısının Görsel 1'i:
 * Ford Otosan (2021, 2025) ve Tofaş (2021, 2024) için doluluk (kapasite kullanım oranı)
 * ve zarar sınırı (başabaş doluluğu). Çubuğun gri kısmı sabit giderleri karşılamaya giden
 * doluluk, turkuaz kısmı zarar sınırının üstünde kalan doluluk; siyah çizgi zarar sınırı.
 *
 * Veri: şirketlerin halka açık finansal tablolarından yazarın hesabı (ana senaryo: işçilik
 * sabit, diğer üretim genel giderleri değişken). Doluluk şirketlerin açıkladığı oran.
 * Hesaplar vault'taki "Strateji Nasıl Kurulur Bölüm 3 — Hazırlık Notları"nın 12. bölümünde.
 *
 * Biçim: ölçer listesi (her satırda bir oran ve kendi sınırı), vurgu rengi tek: turkuaz.
 * Renkler dataviz doğrulayıcısından geçti (gri yalnızca bağlam; etiketler görünür).
 * Sitenin yalnız-yazı görünümü: beyaz zemin, siyah yazı, Inter, turkuaz #007179.
 *
 * İki ayrı düzen üretir: masaüstü (yazı sütunu 672 px) ve mobil (dar ekran, büyük yazı).
 * Kullanım: node scripts/build-zarar-siniri-grafik.mjs
 */
import { writeFileSync, mkdirSync, rmSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { resolve } from 'node:path';

// ————— VERİ —————
const GRUPLAR = [
  { sirket: 'Ford Otosan', satirlar: [
    { yil: '2021', doluluk: 76, sinir: 27, dusus: 65 },
    { yil: '2025', doluluk: 75, sinir: 51, dusus: 33 },
  ] },
  { sirket: 'Tofaş', satirlar: [
    { yil: '2021', doluluk: 54, sinir: 21, dusus: 61 },
    { yil: '2024', doluluk: 35, sinir: 32, dusus: 8 },
  ] },
];
const KLASOR = 'public/images/articles/otomotiv-ureticisi-nasil-para-kazanir';
const BASLIK = 'Fabrika yüzde kaç dolulukta zarara geçiyor?';
const KAYNAK = 'Kaynak: Şirketlerin halka açık finansal tabloları, yazarın hesabı. Doluluk, şirketlerin açıkladığı oran.';

// ————— Renkler: sitenin paleti —————
const ZEMIN = '#ffffff', INK = '#111111', IKINCIL = '#333333', SOLUK = '#6b6b6b';
const IZ = '#eeeeee', GRI = '#9a9a9a', VURGU = '#007179';
const BOSLUK = 2, YARICAP = 4;

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const metin = (x, y, s, { boyut = 16, agirlik = 400, renk = INK, hiza = 'start' } = {}) =>
  `<text x="${x}" y="${y}" font-family="Inter" font-size="${boyut}" font-weight="${agirlik}" fill="${renk}" text-anchor="${hiza}">${esc(s)}</text>`;

// Sağ ucu yuvarlak, sol ucu kare dikdörtgen (veri ucu yuvarlak, taban kare).
const sagYuvarlak = (x, y, w, h, fill) => {
  if (w <= YARICAP) return `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}"/>`;
  const r = YARICAP;
  return `<path d="M${x},${y} H${x + w - r} Q${x + w},${y} ${x + w},${y + r} V${y + h - r} Q${x + w},${y + h} ${x + w - r},${y + h} H${x} Z" fill="${fill}"/>`;
};

// Bir ölçer: iz (yüzde 100), gri gövde (0 → sınır), 2 px boşluk, turkuaz (sınır → doluluk), sınır çizgisi.
function olcer(p, x0, genislik, y, h, d) {
  const px = (v) => x0 + (v / 100) * genislik;
  p.push(sagYuvarlak(x0, y, genislik, h, IZ));
  p.push(`<rect x="${x0}" y="${y}" width="${(px(d.sinir) - x0).toFixed(1)}" height="${h}" fill="${GRI}"/>`);
  const tx = px(d.sinir) + BOSLUK;
  p.push(sagYuvarlak(tx, y, px(d.doluluk) - tx, h, VURGU));
  // sınır çizgisi: önce 6 px zemin rengi halka, üstüne 2 px siyah
  const sx = px(d.sinir).toFixed(1);
  p.push(`<line x1="${sx}" y1="${y - 9}" x2="${sx}" y2="${y + h + 9}" stroke="${ZEMIN}" stroke-width="6"/>`);
  p.push(`<line x1="${sx}" y1="${y - 9}" x2="${sx}" y2="${y + h + 9}" stroke="${INK}" stroke-width="2"/>`);
  return px;
}

// Açıklama: masaüstünde iki sütunlu iki satır, mobilde alt alta.
function lejant(p, x, y, boyut, sutunAraligi) {
  const ogeler = [
    { tur: 'kutu', renk: GRI, yazi: 'Sabit giderleri karşılayan doluluk' },
    { tur: 'kutu', renk: VURGU, yazi: 'Zarar sınırının üstündeki doluluk' },
    { tur: 'kutu', renk: IZ, yazi: 'Boş kapasite' },
    { tur: 'cizgi', yazi: 'Zarar sınırı' },
  ];
  const k = Math.round(boyut * 0.9), satir = Math.round(boyut * 1.75);
  ogeler.forEach((o, i) => {
    const cx = sutunAraligi ? x + (i % 2) * sutunAraligi : x;
    const cy = sutunAraligi ? y + Math.floor(i / 2) * satir : y + i * satir;
    if (o.tur === 'kutu') p.push(`<rect x="${cx}" y="${cy - k + 2}" width="${k}" height="${k}" rx="3" fill="${o.renk}"/>`);
    else p.push(`<line x1="${cx + k / 2}" y1="${cy - k - 2}" x2="${cx + k / 2}" y2="${cy + 6}" stroke="${INK}" stroke-width="2"/>`);
    p.push(metin(cx + k + 9, cy, o.yazi, { boyut, renk: IKINCIL }));
  });
  return y + (sutunAraligi ? 1 : 3) * satir;
}

// ————— MASAÜSTÜ (yazı sütununda yaklaşık 672 px'e küçülür; en küçük yazı 16 px → 12 px) —————
function masaustu() {
  const W = 900, L = 40, X0 = 116, GEN = 560, SAGKOLON = 860;
  const p = [];
  p.push(metin(L, 54, BASLIK, { boyut: 30, agirlik: 600 }));
  p.push(metin(L, 88, 'Kapasitenin yüzdesi olarak doluluk ve zarar sınırı', { boyut: 19, renk: SOLUK }));
  let y = lejant(p, L, 132, 17, 390) + 26;

  p.push(metin(SAGKOLON, y + 2, 'Satışlar yüzde kaç', { boyut: 16, renk: SOLUK, hiza: 'end' }));
  p.push(metin(SAGKOLON, y + 22, 'düşerse zarar?', { boyut: 16, renk: SOLUK, hiza: 'end' }));
  let ilk = true;
  for (const g of GRUPLAR) {
    p.push(metin(L, y + 22, g.sirket, { boyut: 21, agirlik: 600 }));
    y += 34;
    for (const d of g.satirlar) {
      const by = y + 28, bh = 22;
      p.push(metin(L, by + 17, d.yil, { boyut: 19, renk: IKINCIL }));
      const px = olcer(p, X0, GEN, by, bh, d);
      p.push(metin(px(d.sinir), by - 15, ilk ? `zarar sınırı %${d.sinir}` : `%${d.sinir}`, { boyut: 17, renk: IKINCIL, hiza: 'middle' }));
      p.push(metin(px(d.doluluk) + 10, by + 18, ilk ? `doluluk %${d.doluluk}` : `%${d.doluluk}`, { boyut: 19, agirlik: 600 }));
      p.push(metin(SAGKOLON, by + 19, `%${d.dusus}`, { boyut: 24, agirlik: 600, hiza: 'end' }));
      ilk = false;
      y += 72;
    }
    y += 14;
  }
  // eksen: yalnızca yazılar, ızgara yok (iz çubuğu yüzde 100'ü gösteriyor)
  for (const v of [0, 25, 50, 75, 100]) p.push(metin(X0 + (v / 100) * GEN, y + 8, `%${v}`, { boyut: 16, renk: SOLUK, hiza: 'middle' }));
  y += 32;
  p.push(`<line x1="${L}" y1="${y}" x2="${W - L}" y2="${y}" stroke="#d6d6d6" stroke-width="1"/>`);
  p.push(metin(L, y + 30, KAYNAK, { boyut: 16, renk: SOLUK }));
  return { W, H: y + 54, p };
}

// ————— MOBİL (telefonda yaklaşık 340 px'e küçülür; en küçük yazı 20 px → 12 px) —————
function mobil() {
  const W = 560, L = 28, GEN = W - 2 * L - 66;
  const p = [];
  p.push(metin(L, 52, 'Fabrika yüzde kaç dolulukta', { boyut: 32, agirlik: 600 }));
  p.push(metin(L, 92, 'zarara geçiyor?', { boyut: 32, agirlik: 600 }));
  p.push(metin(L, 132, 'Kapasitenin yüzdesi olarak', { boyut: 21, renk: SOLUK }));
  p.push(metin(L, 160, 'doluluk ve zarar sınırı', { boyut: 21, renk: SOLUK }));
  let y = lejant(p, L, 212, 21, 0) + 44;

  let ilk = true;
  for (const g of GRUPLAR) {
    for (const d of g.satirlar) {
      p.push(metin(L, y + 26, `${g.sirket} ${d.yil}`, { boyut: 25, agirlik: 600 }));
      const by = y + 72, bh = 24;
      const px = olcer(p, L, GEN, by, bh, d);
      p.push(metin(px(d.sinir), by - 15, ilk ? `sınır %${d.sinir}` : `%${d.sinir}`, { boyut: 20, renk: IKINCIL, hiza: 'middle' }));
      p.push(metin(px(d.doluluk) + 9, by + 20, `%${d.doluluk}`, { boyut: 23, agirlik: 600 }));
      p.push(`<text x="${L}" y="${by + 62}" font-family="Inter" font-size="21" fill="${IKINCIL}">Satışlar <tspan font-weight="600" fill="${INK}">%${d.dusus}</tspan> düşerse zarar</text>`);
      ilk = false;
      y += 166;
    }
    y += 14;
  }
  p.push(`<line x1="${L}" y1="${y}" x2="${W - L}" y2="${y}" stroke="#d6d6d6" stroke-width="1"/>`);
  ['Kaynak: Şirketlerin halka açık finansal', 'tabloları, yazarın hesabı. Doluluk,', 'şirketlerin açıkladığı oran.']
    .forEach((t, i) => p.push(metin(L, y + 34 + i * 27, t, { boyut: 20, renk: SOLUK })));
  return { W, H: y + 34 + 2 * 27 + 26, p };
}

// ————— PNG'ye çevir: yerel yazı tipleriyle Chrome —————
mkdirSync(resolve(KLASOR), { recursive: true });
const font = (dosya, agirlik) => `@font-face{font-family:Inter;font-weight:${agirlik};src:url("file://${resolve('scripts/fontlar', dosya)}");}`;
for (const [ad, { W, H, p }] of [['01-zarar-siniri.png', masaustu()], ['01-zarar-siniri-mobil.png', mobil()]]) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}"><rect width="${W}" height="${H}" fill="${ZEMIN}"/>${p.join('\n')}</svg>`;
  const html = `<!doctype html><meta charset="utf-8"><style>${font('Inter-1.ttf', 400)}${font('Inter-2.ttf', 600)}html,body{margin:0;background:${ZEMIN}}</style>${svg}`;
  const tmp = resolve('.zarar-siniri-grafik.html');
  writeFileSync(tmp, html);
  const cikti = resolve(KLASOR, ad);
  execFileSync('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', [
    '--headless', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=2',
    `--window-size=${W},${H}`, `--screenshot=${cikti}`, `file://${tmp}`,
  ], { stdio: 'ignore' });
  rmSync(tmp);
  console.log('yazıldı:', cikti, `${W}x${H}`);
}
