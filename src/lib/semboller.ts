// Yalnız-yazı denemesi: hangi yerde hangi sembol. Sembollerin kendisi components/semboller/.
import type { SembolAdi } from '../components/semboller/Sembol.astro';

export const MENU_SEMBOL: Record<string, SembolAdi> = {
  '/hizmetlerimiz': 'anahtar',
  '/makaleler': 'far',
  '/ev-verileri': 'grafik',
  '/kariyer': 'direksiyon',
  '/referanslar': 'kemer',
};

export const SERI_SEMBOL: Record<string, SembolAdi> = {
  'strateji-nasil-kurulur': 'vites',
  'beyond-the-balance-sheet': 'gosterge',
  'otomotivde-elektrifikasyon': 'fis',
};

/** Listelerde dizinin kısa adı (sembolün yanında). */
export const SERI_AD: Record<string, string> = {
  'strateji-nasil-kurulur': 'Strateji Nasıl Kurulur',
  'beyond-the-balance-sheet': 'Bilançonun Ötesinde',
  'otomotivde-elektrifikasyon': 'Otomotivde Elektrifikasyon',
};

const AYLAR = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'];
export const tarihYaz = (d: Date) => `${d.getDate()} ${AYLAR[d.getMonth()]} ${d.getFullYear()}`;
