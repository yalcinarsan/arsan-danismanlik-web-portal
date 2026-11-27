import type { ChartConfig } from './evDataTransforms';

// Koyu kahve zemin için açık tonlar. SLATE = logodaki mavinin açık hâli (mavi = veri).
const CLAY = '#007179'; // denemede: turkuaz (öne çıkan seri)
const SLATE = '#111111';
const OLIVE = '#9a9a9a';
const INK = '#2b2b2b';
const STONE = '#6b6b6b';
// Otomotiv İnsanı manifesto sayfasının arka planıyla aynı koyu kahve (bkz. kariyer/otomotiv-insani.astro).
const KOYU_KAHVE = '#444444';

/**
 * Koyu tema öncesindeki "sıcak kağıt" paleti — açık zemin için çözülmüş hâli.
 * Site koyu zemine geçti ama sunum deck'lerinin zemini hâlâ krem ve grafik
 * kartı beyaz; orada yukarıdaki açık tonlar kayboluyor (ör. INK #faf7f2,
 * beyaz üstüne beyaz). Deck sayfaları bu eşlemeyle eski renklere dönüyor.
 * Yeni bir renk eklenirse açık zemin karşılığı da buraya yazılmalı.
 */
export const ACIK_ZEMIN_PALETI: Record<string, string> = {
  [CLAY]: '#b5623c',
  [SLATE]: '#4a6670',
  [OLIVE]: '#7a8b5a',
  [INK]: '#2c2620',
  [STONE]: '#857a69',
  [KOYU_KAHVE]: '#453629',
};
/** Açık zeminde eksen yazısı ve ızgara (evDataTransforms'un koyu tema öncesi değerleri). */
export const ACIK_ZEMIN_YAZI = '#4a4238';
export const ACIK_ZEMIN_IZGARA = '#e7ddcf';

const LIGHT_DUTY = ['Cars', 'Vans'];

/** 1 — Dünya, güç ünitesine göre satış. Otomobil + hafif ticari toplamı. */
export const worldPowertrainConfig: ChartConfig = {
  kind: 'powertrain-sales',
  title: 'Dünya elektrikli araç satışları — güç ünitesine göre',
  yAxisTitle: 'Adet',
  series: [
    { region: 'World', parameter: 'EV sales', powertrain: 'BEV', modes: LIGHT_DUTY, label: 'BEV (tam elektrikli)', color: CLAY },
    { region: 'World', parameter: 'EV sales', powertrain: 'PHEV', modes: LIGHT_DUTY, label: 'PHEV (şarjlı hibrit)', color: SLATE },
    { region: 'World', parameter: 'EV sales', powertrain: 'FCEV', modes: LIGHT_DUTY, label: 'FCEV (yakıt hücreli)', color: OLIVE },
  ],
};

/** 2 — Adet olarak Dünya ve Avrupa. Türkiye ölçek farkı ve projeksiyon yokluğu nedeniyle 4. grafikte. */
export const regionSalesConfig: ChartConfig = {
  kind: 'region-sales',
  title: 'Elektrikli araç satışları — Dünya ve Avrupa',
  yAxisTitle: 'Adet',
  series: [
    { region: 'World', parameter: 'EV sales', powertrain: 'EV', modes: LIGHT_DUTY, label: 'Dünya', color: INK },
    { region: 'Europe', parameter: 'EV sales', powertrain: 'EV', modes: LIGHT_DUTY, label: 'Avrupa', color: SLATE },
  ],
};

/**
 * 3 — Pazar payı. Yalnızca otomobil: IEA paydayı (toplam pazar) yayınlamadığı için
 * otomobil ve hafif ticari payları toplanamaz; toplanırsa yanlış olur.
 */
export const regionShareConfig: ChartConfig = {
  kind: 'region-share',
  title: 'Elektrikli araç pazar payı — Dünya, Avrupa, Türkiye',
  yAxisTitle: 'Yeni otomobil satışları içindeki pay',
  percent: true,
  series: [
    { region: 'World', parameter: 'EV sales share', powertrain: 'EV', modes: ['Cars'], label: 'Dünya', color: INK },
    { region: 'Europe', parameter: 'EV sales share', powertrain: 'EV', modes: ['Cars'], label: 'Avrupa', color: SLATE },
    { region: 'Turkiye', parameter: 'EV sales share', powertrain: 'EV', modes: ['Cars'], label: 'Türkiye', color: CLAY },
  ],
};

/** 4 — Türkiye satış + pazar payı: satış (sol eksen) ve pazar payı (sağ eksen). */
export const turkiyeSatisConfig: ChartConfig = {
  kind: 'turkiye-detail',
  title: 'Türkiye — elektrikli otomobil satışı ve pazar payı',
  yAxisTitle: 'Adet',
  y2AxisTitle: 'Pazar payı',
  series: [
    { region: 'Turkiye', parameter: 'EV sales', powertrain: 'EV', modes: ['Cars'], label: 'Yıllık satış (adet)', color: CLAY },
    {
      region: 'Turkiye',
      parameter: 'EV sales share',
      powertrain: 'EV',
      modes: ['Cars'],
      label: 'Pazar payı (%)',
      color: SLATE,
      onRightAxis: true,
    },
  ],
};

/** 5 — Türkiye araç parkı (kümülatif stok), tek başına — satış/pazar payından çok farklı ölçekte. */
export const turkiyeStokConfig: ChartConfig = {
  kind: 'turkiye-detail',
  title: 'Türkiye — elektrikli otomobil araç parkı',
  yAxisTitle: 'Adet',
  series: [
    {
      region: 'Turkiye',
      parameter: 'EV stock',
      powertrain: 'EV',
      modes: ['Cars'],
      label: 'Araç parkı (adet)',
      color: STONE,
      // IEA Türkiye için projeksiyon yayınlamıyor; EPDK'nın 22/4/2026 tarihli, Orta
      // senaryo araç parkı (otomobil) projeksiyonu kullanıldı.
      projeksiyon2035: 5629051,
    },
  ],
};

/**
 * 6 — Dünya toplam araç pazarı (tüm güç üniteleri) + EA payı. IEA toplam pazarı
 * doğrudan yayınlamadığı için "EV sales" / "EV sales share" oranından türetiliyor
 * (bkz. evDataTransforms.ts'deki buildWorldTotalMarket notu). series[0] bar
 * (türetilmiş toplam), series[1] sağ eksende çizgi (EA payı).
 */
export const worldTotalMarketConfig: ChartConfig = {
  kind: 'world-total-market',
  title: 'Dünya toplam araç pazarı ve elektrikli araç payı',
  yAxisTitle: 'Adet (toplam pazar, türetilmiş)',
  y2AxisTitle: 'EA payı',
  series: [
    { region: 'World', parameter: 'EV sales', powertrain: 'EV', modes: ['Cars'], label: 'Toplam araç pazarı', color: KOYU_KAHVE },
    { region: 'World', parameter: 'EV sales share', powertrain: 'EV', modes: ['Cars'], label: 'EA payı', color: CLAY, onRightAxis: true },
  ],
};

export const evChartConfigs = [worldPowertrainConfig, regionSalesConfig, regionShareConfig, turkiyeSatisConfig, turkiyeStokConfig, worldTotalMarketConfig];
