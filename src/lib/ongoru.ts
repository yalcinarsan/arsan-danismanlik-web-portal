// Öngörü defteri: metin src/icerik/ongoru-defteri.md'de, burada yalnız tipler ve yardımcılar var.
import { frontmatter } from '../icerik/ongoru-defteri.md';

export type Gidisat = 'destekliyor' | 'ters' | 'erken';

export interface Ongoru {
  id: string;
  baslik: string;
  alinti: string;
  /** Yazının dosya adı (slug). */
  yazi: string;
  vade: string;
  gidisat: Gidisat;
  ana_sayfada?: boolean;
  bugun: string;
  bakilan: string;
  dogru: string;
  ters: string;
  /** Yazıdaki söz sonradan düzeltildiyse: tarihli not. Söz değişmez. */
  duzeltme?: string;
  duzeltme_tarihi?: string;
  kaynaklar: { ad: string; url: string }[];
}

interface Defter {
  seo_baslik: string;
  seo_aciklama: string;
  h1: string;
  giris: string;
  son_kontrol: string;
  sonraki_kontrol: string;
  ana_sayfa_metin: string;
  yazi_sonu_baslik: string;
  notlar: { baslik: string; metin: string }[];
  ongoruler: Ongoru[];
}

export const defter = frontmatter as unknown as Defter;

export const GIDISAT_AD: Record<Gidisat, string> = {
  destekliyor: 'Veri destekliyor',
  ters: 'Veri ters gidiyor',
  erken: 'Henüz erken',
};

export const DEFTER_YOLU = '/ongoru-defteri';
