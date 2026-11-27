import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';

// Yalnız-yazı denemesi: "Önemli bir…" diye başlayan paragrafın yanına yanık uyarı lambası (turkuaz).
// Sembolün kendisi sayfadaki sembol setinden (#s-uyari) gelir.
function onemliLamba() {
  const metin = (n) => (n.type === 'text' ? n.value : (n.children || []).map(metin).join(''));
  const gez = (dugum) => {
    if (!dugum.children) return;
    dugum.children = dugum.children.map((c) => {
      if (c.type === 'element' && c.tagName === 'p' && metin(c).trim().startsWith('Önemli bir')) {
        return {
          type: 'element', tagName: 'div', properties: { className: ['onemli'] },
          children: [
            { type: 'element', tagName: 'svg', properties: { className: ['sembol'], ariaHidden: 'true' },
              children: [{ type: 'element', tagName: 'use', properties: { href: '#s-uyari' }, children: [] }] },
            c,
          ],
        };
      }
      gez(c);
      return c;
    });
  };
  return (agac) => gez(agac);
}

export default defineConfig({
  site: 'https://arsandanismanlik.com.tr',
  integrations: [
    tailwind(),
    react(),
    // Sunumlar ve giriş gerektiren iç sayfalar listelenmez.
    // kurum-demo davetli bir sayfa; sitemap'te durması adresini arama
    // motorlarına duyurmak demekti (sayfanın kendisi noindex olsa bile).
    // adaylar = maskesiz yönetici listesi, profilim = adayın kendi profili,
    // dogrula = auth dönüş sayfası. Hiçbirinin dizinde işi yok; ikisinde
    // sayfa düzeyinde noindex de eksik (ayrıca eklenecek).
    sitemap({
      filter: (page) =>
        !/\/(sunumlar|kariyer\/(kurum-demo|adaylar|profilim|dogrula|talepler|temas-yanit|panel|referans))\//.test(page),
    }),
  ],
  markdown: {
    rehypePlugins: [onemliLamba],
    remarkRehype: {
      footnoteLabel: 'Dipnotlar',
      footnoteBackLabel: (referenceIndex, rereferenceIndex) =>
        'Metne dön ' + (referenceIndex + 1) + (rereferenceIndex > 1 ? '-' + rereferenceIndex : ''),
    },
  },
});
