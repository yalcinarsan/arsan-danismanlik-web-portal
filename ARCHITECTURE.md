# Arsan Danışmanlık — Sistem Mimarisi ve Karar Günlüğü

Bu dosya iki şeyi bir arada tutar:

1. **Sistem Özeti** — bugün itibarıyla neyin nerede, nasıl çalıştığının güncel fotoğrafı. Bir şey değiştiğinde bu bölüm güncellenir (üzerine yazılır, eskisi git geçmişinde kalır).
2. **Karar Günlüğü** — önemli kararların tarihli kaydı: ne karar verildi, neden. Bu bölüm **eklene eklene büyür**, geçmiş girdiler silinmez/değiştirilmez.

Amaç: proje büyüdükçe "biz buna neden böyle karar vermiştik?" sorusuna geri dönüp bakabilmek.

---

## 1. Sistem Özeti

### Site & kod
- **Framework:** [Astro](https://astro.build) — statik site üretici (dil değil; JavaScript/TypeScript tabanlı bir framework). Sayfaların çoğu düz HTML olarak üretilir; etkileşim gereken yerlerde (grafikler, kayıt formu) **React** "island"ları gömülüdür, sadece o parçalar tarayıcıda canlanır. Stil: **Tailwind CSS**.
- **Repo:** [`yalcinarsan/arsan-danismanlik-web-portal`](https://github.com/yalcinarsan/arsan-danismanlik-web-portal) (public). Git kökü bu klasör (`arsandanismanlik-web/`).
- **Yayınlama akışı:** `main` dalına her `git push`, **Cloudflare Pages**'i otomatik tetikler (~1-2 dk içinde canlıya çıkar). Elle bir "yayınla" adımı yok — commit atmak = yayınlamak.
- **Yerel geliştirme:** `npm run dev` (port 4321).
- **Otomotiv Satış Ağı (OSA):** Ürün tanıtımı `/otomotiv-satis-dagitim-sistemi/` adresinde; ana sayfa ve `/hizmetlerimiz` üzerindeki ortak kısa kart bu sayfaya bağlanıyor. Çalışan uygulama ayrı alt alanda: `platform.arsandanismanlik.com.tr`.

### Hosting & domain
- **Site hosting:** Cloudflare Pages, **ücretsiz** katman.
- **DNS:** Cloudflare'de yönetiliyor (nameserver seviyesinde). Alan adının **registrar'ı (kayıt firması) Bulutino** — Cloudflare değil, sadece DNS yönlendirmesi orada.
- **E-posta: Cloudflare'in DIŞINDA, Güzel Hosting'de ve ÜCRETLİ** (yıllık ~750 TL, yenileme Ekim). Site hosting'i bedelsiz ama e-posta ayrı bir hizmet — biri diğerini kapsamıyor.

### İçerik modeli — CMS yok, git-tabanlı
- Makaleler `src/content/articles/` altında birer **markdown dosyası** (Astro "Content Collections" — hafif bir şema/liste sistemi, geleneksel bir CMS değil).
- Görsel ve tablolar `public/images/articles/` altında makale klasörlerinde tutuluyor; yazı içindekiler `<figure>/<figcaption>` ile makaleye gömülüyor.
- Makale kapağı isteğe bağlı. Kullanıldığında frontmatter içindeki masaüstü ve mobil görsel yolları, 1200×630 paylaşım görseli, `alt` ve `altyazi` alanları birlikte tanımlanıyor. Kapak, metin ile içerik navigasyonunun ortak genişliğini kullanıyor; metin ve sağdaki navigasyon kapağın altında başlıyor. Tarayıcı uygun boyuttaki WebP’yi seçiyor; paylaşım görseli Open Graph, X kartı ve Article yapılandırılmış verisinde kullanılıyor.
- Kapaklarda sıcak kırık beyaz zeminli grafit karakalem ve anlam taşıyan petrol yeşili vurgu esas; 8 Aralık 2026'dan beri yeni kapaklar sade yaklaşımla (tek nesne, bol boş kâğıt, tek yeşil fark) yapılıyor. Üretim, erişilebilirlik, web–vault eşleştirmesi ve yayın standardı [MAKALE-GORSEL-DILI.md](MAKALE-GORSEL-DILI.md) içinde tutuluyor.
- **Sıkı taşıma kuralı:** makaleler kaynağından **birebir tam metin** taşınıyor (özet/parafraz yok), **bold vurgular** da orijinaline birebir uyuyor.
- Bu yaklaşımın bilinçli sınırı: içerik düzenlemek git+markdown bilgisi (ya da bu oturum) gerektiriyor — tek başına tarayıcıdan "yaz-yayınla" yapılamıyor. Şu an (tek yazar, ayda birkaç makale) bu yeterli; ölçek büyürse git üzerine hafif bir arayüz (Keystatic, Decap CMS gibi) eklenebilir.

### SEO & keşfedilirlik
- `sitemap-index.xml` (otomatik üretiliyor), `robots.txt` (arama motorları + AI botları — GPTBot/ClaudeBot/PerplexityBot vb. — açıkça davetli), dinamik `/llms.txt` (AI'lara atıf politikasını anlatan makine-okunur metin).
- JSON-LD: her sayfada Organization/Person/WebSite; her makalede Article (yazar = Yalçın Arsan, lisans = CC BY 4.0).
- **İçerik lisansı:** CC BY 4.0 — "kullan, paylaş, üzerine kur, yeter ki atıfla." Her makalede görünür not olarak da var.
- Google Search Console'a kayıtlı ve sitemap gönderilmiş.

### Otomotiv İnsanı (İK/yetenek platformu) — ayrı iş modeli
- Danışmanlık hizmeti satışının dışında, **ikinci bir iş modeli** olarak kurgulanıyor.
- **Veritabanı: Supabase** (Frankfurt/EU bölgesi — KVKK gerekçesiyle bilinçli seçildi), proje ref `wwpkgwndgephkuwpnjov`.
- **Faz 1 (şu an):** yalnızca **aday (birey) tarafı** var — kürate aday havuzu. Kurum/işveren tarafı henüz yok (Faz 2).
- **Giriş modeli:** şifresiz e-posta (magic-link). Aday kendi kaydını görür/düzenler/siler (RLS ile korunan); public site sadece anonim toplam istatistik görebilir (`public_stats()`), tek tek kayıt hiçbir yerden okunamaz.
- **Ayırt edici özellik — kademeli görünürlük:** aday kaydını Açık / Tek Taraf Kör / Çift Taraf Kör olarak işaretleyebiliyor; çift taraf körde kimlikler ancak karşılıklı rızayla açılıyor (gizli executive search'ün ürünleşmiş hali). *(Veritabanı değerleri `acik` / `tek_kor` / `cift_kor` olarak kaldı; 2026-07-18'de yalnızca görünen etiketler değişti.)*
- Sayfalar: `/kariyer` (herkese açık "çok yakında" tanıtım) → `/kariyer/otomotiv-insani` (koyu temalı manifesto sayfası, metni `src/icerik/otomotiv-insani.md`'den geliyor, koddan ayrı düzenlenebilir) → `/kariyer/kayit` (kayıt formu).
- **Canlıya alınmadan önce şart:** KVKK aydınlatma metni + açık rıza — taslağı yazıldı, hukukçu onayı bekliyor.

---

## 2. Bilinen kısıtlar / açık kararlar

- İçerik yayınlama tek başına (bensiz) yapılamıyor — git+markdown akışı gerekiyor.
- Otomotiv İnsanı "Aday havuzu" kayıt CTA'sı bilinçli olarak **pasif** ("çok yakında") — KVKK metni onaylanmadan herkese açık duyurulmayacak.
- Kurum (işveren) tarafı, eğitim işlevleri, tam pazar yeri — yön belirlendi (bkz. Karar Günlüğü 2026-07-16), şema henüz uygulanmadı (Faz 2-3).
- **Sertifikasyon alanı v1'de serbest metin** olarak canlı forma eklendi (`adaylar.sertifikalar`). İleride değerlendirilecek: (a) sık sertifikaları yapılandırılmış/seçilebilir formata terfi, (b) fiziksel sertifikanın taranmış PDF / görsel yüklemesi istenip istenmeyeceği. İş listesinde bekliyor.

---

## 3. Karar Günlüğü

**2026-12-29 — Öngörü defteri**
Yazılardaki öngörüler güncel veriyle test ediliyor: `/ongoru-defteri` sayfası, ana sayfada `ana_sayfada: true` olan üç öngörü, ilgili yazıların sonunda "Bu yazıdaki öngörüler". Bütün metin ve durum tek dosyada (`src/icerik/ongoru-defteri.md`); tipler `src/lib/ongoru.ts`, parçalar `OngoruIsareti.astro` ve `OngoruListesi.astro`. İki kural: alıntılar yazıdan birebir alınır, ölçütler (Aralık 2026) sonradan değiştirilmez. Bir görüş değişirse eski söz silinmez, altına tarihli `duzeltme` yazılır. Sonraki kontrol: Mayıs 2027.

**2026-12-13 — Supabase projesi otomatik istekle uyanık tutuluyor**
Supabase, "otomotiv insani" projesi için duraksatma uyarısı gönderdi: ücretsiz planda 7 gün boyunca yeterli veritabanı isteği almayan proje duraksatılır ve OI sayfaları çalışmaz. Son kullanıcı girişi 29 Kasım'daydı; site gerçek kullanımda ama trafiği düzenli değil. Belgeye göre günde birkaç istek yetiyor. Çözüm: `.github/workflows/supabase-uyanik-tut.yml` günde üç kez girişsiz ziyaretçinin de çağırabildiği `public_stats` fonksiyonunu çağırır (yalnız okur, veri değiştirmez). Anahtarlar depo sırlarında; depo herkese açık olduğu için dosyaya yazılmadı. Alternatif: Pro plan (ayda 25 dolar); ücretli projede duraksatma hiç olmaz. GitHub 60 gün commit almayan depoda zamanlanmış işi kapatır; bu depo sık güncellendiği için sorun değil.

**2026-12-08 — Makale kapaklarında sade yaklaşım kalıcı kural**
Strateji Nasıl Kurulur dizisinin üretici kapağında, kapakların tekdüzeleştiği, çok öğe taşıdığı ve okurun sahneyi doğru yorumlayıp yorumlamadığının belli olmadığı gerekçesiyle sade bir yaklaşım denendi; bayi ve distribütör kapakları da aynı dille yenilendi (7 Aralık). Yalçın bu yaklaşımın kalıcı olmasına karar verdi. Kâğıt, grafit çizgi, petrol yeşili ve 2:1 oran aynı kalıyor; sahne tek nesneye ya da sayılabilir bir nesne düzenine iniyor, insan ve arka plan yok, görselin büyük kısmı boş kâğıt, yeşil tek yerde. Ölçüt: altyazıyı görmeden bakan biri ana fikri tek cümleyle söyleyebilmeli, telefonda da. Yazı, logo ve amblem yok; önceki kuraldaki ölçülü marka işareti seçeneği yeni kapaklarda kullanılmıyor. Önceki panoramik kapaklar olduğu gibi kalıyor. Ayrıntı: [MAKALE-GORSEL-DILI.md](MAKALE-GORSEL-DILI.md).

**2026-10-20 — Kayıt formu marka listesi büyütüldü (39 → 55)**
Bir aday Tesla'nın listede olmadığını bildirdi. Liste 23 Temmuz'da yazım tutarlılığı için hızlıca kurulmuştu, hangi markanın neden girdiğine dair bir ölçüt yazılmamıştı. Tesla'ya ek olarak adayların "Diğer" alanına elle yazdığı otomotiv markaları listeye alındı: BMC, Chevrolet, Jaecoo, Karsan, Lexus, Maxus, Mazda, Omoda, SsangYong, Subaru, Temsa. Yalçın'ın kararıyla iki teker, tarım ve dorse markaları da seçenek oldu: Agrolia, Honda Motosiklet, Tırsan, Volta ve tek seçenek olarak "Vespa / Aprilia / Piaggio" (aynı grup). Artık üretilmeyen markalar (Rover, Saab, Daewoo) ve holding/şirket adları (Musoshi, HBS) "Diğer"de kalır. Ölçüt: liste, "Diğer"e elle yazılanlara bakılarak büyütülür; eski kayıtlar düzenleme açılınca kendiliğinden listeyle eşleşir, veritabanında değişiklik gerekmez.

**2026-10-20 — Otomotiv İnsanı: ortak giriş parçası ve görünür hata yazıları**
Giriş akışı (oturum kontrolü, giriş bağlantısı formu, çıkış) altı bileşende ayrı ayrı yazılıydı; `src/components/ortak/Giris.tsx`'e taşındı (`useOturum`, `GirisFormu`, `OturumSatiri`, `YoneticiYetkisiz`). Form stilleri `src/lib/formStil.ts`, dağılım hesapları `src/lib/dagilim.ts`, bilgi satırı/özet kartı/hata kutusu `src/components/ortak/Parcalar.tsx`'te. Giriş gerektiren her ekranın başında "Şu hesapla girildi: … · Çıkış yap" satırı var; canlı testte yönetici ve test kurum pencereleri karışmıştı. Kayıt formu tarayıcının kendi doğrulamasını kapatıp (`noValidate`) boş zorunlu alanların hepsini "Eksik: …" kutusunda sayar, ilk eksik alana kaydırır ve eksik alanları kırmızı çerçeveler. Kurum ekranında temas talebi hatası, yönetici ekranlarında "CV açılamadı" ve talep durumu hatası listenin altında değil, ilgili kartın içinde çıkar. "Zaten kayıtlıysan" notu yalnız kayıt sayfasının e-posta ekranında. Temas e-postası adayın adını referans e-postasındaki gibi düzeltir (`adDuzelt`). Kaynak: sistem denetimi 18 Eki, bulgu 8 ve 10.

**2026-09-28 — Üçüncü makale serisi: Strateji Nasıl Kurulur**
Yeni seri anahtarı `strateji-nasil-kurulur` (kategori `strateji`) şemaya, makale yerleşimindeki seri etiketlerine ve `llms.txt`'ye eklendi. İlk yazı “Otomotiv Bayisi Nasıl Para Kazanır?”. Makaleler sayfasında seri en üstte; devam eden seriler için `devamEdiyor` alanı “Devam eden seri · N bölüm yayında” etiketini gösteriyor, `birlesik` (Tek sayfada oku) artık isteğe bağlı ve tek aylık seride tarih aralığı tek ay olarak yazılıyor. Yazıdaki iki şirket örneği halka açık tablolardan, isimsiz betimlemeyle veriliyor (“önde gelen bir otomotiv perakende grubu”, “çok markalı bir distribütör grubu”); kaynaklarda şirket adı ve bağlantısı yok. Dar ekranda geniş tabloların sayfayı taşırmaması için makale gövdesindeki tablolar 640 pikselin altında kendi içinde yatay kayıyor (bütün makalelere uygulanır, masaüstü değişmez). Başabaş grafiği `scripts/build-basabas-grafik.mjs` ile, X sürümü için tablo görselleri `scripts/build-x-tablo-gorselleri.mjs` ile üretiliyor. Kapak, yayından sonra kullanıcı tarafından ChatGPT ile hazırlanıp eklenecek.

**2026-09-08 — Otomotivde Elektrifikasyon kapak setinin tamamlanması**
Serinin eksik dört kapağı kullanıcıyla tek tek değerlendirilerek tamamlandı: “Otomotivde Neler Oluyor?”, “Bundan Sonra Ne Olacak?”, “Otomotivde Kim Ne Yapmalı?” ve “Türkiye’nin Yolu”. Böylece altı yazının tamamı ortak karakalem diline kavuştu. Gerçek şirketler analizin doğrudan aktörü olduğunda doğru ve ölçülü marka işaretlerinin kullanılabileceği; her kapağın onaydan sonra özgün PNG, web/paylaşım sürümleri ve Obsidian eşleştirmesiyle birlikte tamamlanacağı kararı kalıcı standarda eklendi. Kalan Şirket Analizi kapaklarının kavram haritası [MAKALE-GORSEL-PLANI.md](MAKALE-GORSEL-PLANI.md) içinde tutuluyor.

**2026-09-07 — Makalelerde karakalem kapak dili ve geniş yerleşim**
12 Temmuz’daki “kapak kullanılmayacak” kararı, üç pilotun birlikte değerlendirilmesinden sonra revize edildi. Kapak hâlâ zorunlu değil; makalenin ana düşüncesine editoryal bir katman eklediğinde kullanılacak. Ortak dil sıcak kırık beyaz kâğıt üzerinde grafit karakalem ve anlam taşıyan petrol yeşili vurgu olarak belirlendi. `kapakGorseli` veri yapısında masaüstü ve mobil görsel, paylaşım sürümü, erişilebilir `alt` metni ve editoryal altyazı birlikte zorunlu. Kapak metin ve içerik navigasyonunun toplam genişliğine taşındı; sağdaki navigasyon kapağın altında başlıyor. İlk referanslar “Aynı Kâr, Farklı Hikaye”, “Müşteri Ne Diyor?” ve “Otomotivde Yeni Ekonomi”. Onaylanan kapaklar web deposuna ve Yazma Projeleri vault’undaki özgün nota birlikte ekleniyor; ara taslaklar GitHub’a alınmıyor. Özgün PNG’den hafif WebP ve 1200×630 paylaşım sürümleri `npm run gorsel:makale-kapak` ile üretiliyor. Ayrıntılı standart: [MAKALE-GORSEL-DILI.md](MAKALE-GORSEL-DILI.md).

**2026-08-31 — Ürün sayfasının ikinci metin revizyonu**
Kamuya açık ürün adı **Otomotiv Satış Ağı (OSA)** olarak netleştirildi. Obsidian'daki kaynak metne göre sorun tanımı, kurulum modeli, çalışan çekirdek, hedef kurumlar ve Arsan Danışmanlık gerekçesi güncellendi. Terminolojide “bayi” yazımı esas alındı.

**2026-08-31 — Otomotiv Satış ve Dağıtım Sistemi ürün sayfası**
Ürünün kamuya açık anlatısı, Arsan Danışmanlık sitesi içinde bağımsız `/otomotiv-satis-dagitim-sistemi/` adresine yerleştirildi; ana sayfa ile Hizmetlerimiz sayfasındaki ortak kısa kart bu adrese bağlandı. Ürün anlatısının düzenleme kaynağı Online Otomobil Satış Platformu Obsidian vault'undaki `A - Ürün/Web Sitesi - Ürün Sayfası Taslağı.md`; site kodu yayımlanan sunum katmanı olarak kalır. Çalışan referans uygulama ayrı `platform.arsandanismanlik.com.tr` alt alanında yaşamaya devam eder; erişim gerektirmeyen tam demo hazır olana kadar kamuya açık ürün sayfasından bu giriş ekranına bağlantı verilmez.

**2026-07-07 — Site yeniden inşası, teknoloji seçimi**
Coda Sites'tan ayrılıp kod-tabanlı bir yapıya geçme kararı. Framework: **Astro** seçildi (içerik ağırlıklı, gerektiğinde React island). Yeni, tek bir repo (`arsandanismanlik-web`) açıldı.

**2026-07-10/11 — DNS/hosting geçişi: Cloudflare Pages**
Site Cloudflare Pages'e taşındı. Sebep: `*.pages.dev` adresleri Türkiye'de bazı ISP'ler tarafından DNS-hijack'liydi; custom domain (kendi alan adımız) bunu aştı. Kesintisiz geçiş için önce Coda'ya "köprü" DNS kayıtları kondu, sonra nameserver Cloudflare'e çevrildi. E-posta bilinçli olarak **Güzel'de bırakıldı**, sadece DNS kayıtları taşındı.

**2026-07-11 — SEO + AI-atıf katmanı**
Kullanıcı, yazdıklarının AI sistemleri tarafından **atıfla** kullanılmasını istiyor (yazdıklarının dolaşımı danışmanlık işine hizmet ediyor). Bu yüzden: robots.txt AI botlarına açık, CC BY 4.0 lisansı, `/llms.txt`, JSON-LD yazar bilgisi. Canonical, Medium/X yerine kendi siteye çevrildi (site = kaynak-ev kararı).

**2026-07-12 — Makale görsel kuralı: kapak yok**
İlk taşımalarda bazı makalelere kapak/banner görseli eklenmişti. Karar: **kapak görseli hiç kullanılmayacak**, sadece yazı-içi fonksiyonel tablo/grafik. Geriye dönük olarak var olan kapaklar kaldırıldı.

**2026-07-12 — Otomotiv İnsanı: üç fazlı ürün stratejisi**
Faz 1 = anonim vitrin + manuel/kürate eşleştirme (işveren kaydı yok) → Faz 2 = işveren self-servis sorgu → Faz 3 = iki taraflı pazar yeri. Faz 1'in asıl amacı: aday toplamadan önce **talep testi** ("bu fikre gerçekten ihtiyaç var mı?").

**2026-07-12 — Kademeli görünürlük modeli**
Otomotiv İnsanı'nın ana farklılaşması olarak Açık/Tek-kör/Çift-kör görünürlük seçeneği kararlaştırıldı. Gerekçe: otomotiv sektörü küçük ve sadakati yüksek — "mevcut işvereni duymadan fırsat keşfi" adaylar için en güçlü vaat.

**2026-07-12 — Veritabanı: Supabase, bölge: Frankfurt (EU)**
Alternatifler (Airtable/Notion/Coda) "kiralamak" olarak değerlendirildi; Supabase = kendi Postgres'imiz, taşınabilir, kilitlenme yok. Bölge özellikle **Frankfurt/EU** seçildi — KVKK'nın yurt dışı aktarım kurallarına göre Asya'dan çok daha savunulabilir.

**2026-07-12 — Giriş modeli: şifresiz magic-link (B seçeneği)**
Tartışılan seçenekler: (A) hiç doğrulama yok — hızlı ama ciddiyetsiz/spam riski; (B) şifresiz e-posta doğrulama — düşük sürtünme + doğrulanmış kimlik; (C) tam şifreli hesap — güvenilir ama yüksek sürtünme. **B seçildi**: niş, motive bir kitle için doğrulama önemli ama şifre gereksiz sürtünme.

**2026-07-13 — Cloudflare Pages build ortamı: Node 20 → 22**
Supabase istemci kütüphanesi build sırasında (statik ön-render aşamasında) çalıştırılıyor ve Node ≥22 gerektiriyor (native `WebSocket` desteği). Cloudflare'in varsayılan `NODE_VERSION=20` ortamı build'i patlatıyordu (`Node.js detected but native WebSocket not found`). Çözüm: proje ortam değişkeni `NODE_VERSION=22` yapıldı.
*Öğrenilen ders:* Astro statik build'de ortam değişkenleri **build zamanında** koda gömülüyor; Cloudflare paneline env eklenmeden yapılan push, git'te "başarılı" görünse de canlı deploy sessizce başarısız olabiliyor. Her önemli push sonrası Cloudflare'in **Deployments** listesinden durum kontrol edilmeli — push başarısı ≠ deploy başarısı.

**2026-07-13 — Otomotiv İnsanı sayfa yapısı: teaser + ayrı manifesto sayfası**
`/kariyer` sayfası orijinal açık-temalı "çok yakında" tanıtımı olarak kaldı; tam manifesto (koyu kil-kahve temalı) ayrı bir alt sayfaya (`/kariyer/otomotiv-insani`) taşındı, teaser'daki kutu ona bağlanan bir buton oldu. Gerekçe: iki farklı okuyucu niyeti (hızlı göz atma vs. derinlemesine okuma) ayrı sayfalarda daha iyi hizmet buluyor.

**2026-07-16 — Otomotiv İnsanı gelir modeli**
Bireysel üyelik **uzun vadede ücretsiz** kalacak; kurumsal tarafta havuza erişim **kurumsal üyelik** gerektirecek. Model: **hibrit** — sabit abonelik + opsiyonel yerleştirme komisyonu (klasik executive-search komisyon-only modelinden farklı). Faz 1 için görünürlük/eşleştirme **manuel** kalıyor (otomatik değil) — bilinçli tercih: Faz 1'in amacı zaten talep testi, otomasyon yatırımı bu aşamada gereksiz karmaşıklık. Hedef tarihler: **Faz 1 (aday havuzu açılışı) — 1 Ağustos 2026**; **Faz 2 (kurumsal taraf) — 1 Ekim 2026, ilgi düzeyi doğrularsa.**

**2026-07-16 — Kurum/kurumsal_uye ayrımı ve mavi yaka taksonomisi (tasarım, şema henüz yok)**
`kurum` ⊃ `kurumsal_uye` ayrımı kararlaştırıldı: her tüzel kişilik (şubeler dahil) ayrı bir `kurum` kaydı, tek bir `kurum_tipi` alanı taşıyor (örn. "Otokoç Ataşehir" ve "Otokoç Genel Merkez" iki ayrı kayıt). Mavi yaka (teknisyen/servis) tarafı için üç eksen netleşti: teknik uzmanlık kategorileri (ilk taslak onaylandı), kıdem merdiveni — kurumsal/yetkili-bayi dili seçildi: **Teknisyen → Kıdemli Teknisyen → Şef Teknisyen → Servis Müdürü** — ve kanal listesine **bağımsız servis** eklendi (mevcut "diğer" yanına). Sertifikasyon ekseni (4. olası eksen) henüz ele alınmadı.

**2026-07-16 — Kurum/pozisyon mimarisi: hafif versiyon şimdi, ağır versiyon havuz büyüyünce**
`kurumlar` ve `pozisyonlar` enum değil **ayrı tablo** olacak (kendi nitelikleri — genel müdür adı, hiyerarşi — olduğu için). Hiyerarşi (kurum ⊃ şube, pozisyon ⊃ raporlama hattı) standart **kendine referans veren üst-kolon** deseniyle modellenecek (`ust_kurum_id`, `ust_pozisyon_id`), gerekirse Postgres `WITH RECURSIVE` ile okunacak. Pozisyon/kurum adı girişi **typeahead + yeni ekle** deseniyle büyüyecek (kullanıcı yazdıkça sözlük genişler, admin müdahalesi gerekmez) — enum'un aksine. **Şimdilik kapsam:** adayın kendi profilinde tek seviyelik "kime raporluyorsun" gibi hafif bir alan yeterli. **Ağır versiyon** (kurumun tam org şeması, isim isim) aday havuzu OEM/distribütör/bayi tarafında **yüzlerce** kayda ulaşınca değerlendirilecek — o zamana kadar bilinçli olarak ertelendi.

**2026-07-16 — EA Verileri: EPDK verisi ile Türkiye uzun vadeli tahmin eksikliğini hafifletme planı**
IEA Türkiye için satış/pazar payı projeksiyonu yayınlamıyor — Türkiye grafiğinde (`turkiyeConfig`) bu yüzden 2035 tahmini yok. Plan: **EPDK'nın araç parkı (stok) tahminlerini** ek seri olarak eklemek (satış adedi değil, ama yerelde IEA'dan sonra en güvenilir ikinci kaynak). Henüz uygulanmadı — veri kaynağı + `evDataTransforms.ts`/`chartConfigs.ts` değişikliği gerekecek.

**2026-07-16 — Otomotiv İnsanı: adayın kendi profilini görüntüleme sayfası**
`/kariyer/profilim` eklendi — aday aynı magic-link akışıyla giriş yapıp `adaylar` tablosundaki kendi satırını (mevcut "aday kendi kaydini gorur" RLS politikasıyla) görüntüleyebiliyor. Şimdilik salt-okunur (düzenleme/silme arayüzü yok, RLS bunu destekliyor ama sayfa henüz yazılmadı). Enum→etiket eşlemeleri `KayitFormu.tsx` ile paylaşılan `src/lib/adayTaksonomi.ts`'e çıkarıldı.

**2026-07-16 — İçerik arşivleme akışı: Tana (taslak) → Obsidian (temiz arşiv)**
Makaleler artık X'te yayınlanıp oradan geri çekilmek yerine, kaynağında (kullanıcının Tana workspace'i, bitince Claude Obsidian "Yazma Projeleri" vault'una taşıyor) tutulacak — X sadece dağıtım kanalı olacak. Gerekçe: X'ten metin+görsel geri çekmek (DOM inceleme, bold yeniden inşası, görsel indirme) pahalı ve token-yoğun bir işti (bkz. "Otomotivde Yeni Ekonomi" migrasyonu). Detay: kullanıcının kişisel hafıza sisteminde (`feedback_tana_obsidian_content_pipeline`).

**2026-07-16 — Mavi yaka taksonomisi 4. eksen: sertifikasyon (beyana dayalı serbest metin, v1)**
Mavi yaka (teknisyen/servis) taksonomisine sertifikasyon dördüncü eksen olarak eklendi. Gerekçe: mavi yakada — özellikle yetkili servisten gelenlerde — yetkinliği somutlaştıran çok sayıda resmi belge var (marka/OEM sertifikaları, MYK belgeleri) ve platformun "elektrifikasyona hazır insan" vaadi için **yüksek voltaj (HV) / EA eğitimi** kritik bir filtre. **v1 yaklaşımı:** yapılandırılmış enum değil, **beyana dayalı serbest metin** — aday sahip olduğu eğitim/sertifikaları kendi ifadesiyle isim isim girer (HV eğitimi dahil). İleride veri biriktikçe sık tekrar edenler sabit/seçilebilir değişkenlere terfi ettirilecek (pozisyon/kurum'daki "büyüyen sözlük" deseniyle aynı). Uygulama, mavi yaka/kurumlar batch'iyle birlikte yapılacak (henüz şema yok) — "önce anlaş, sonra tek seferde kodla" ilkesi gereği tek başına canlı forma eklenmiyor.

**2026-08-19 — Kurum görünümü: erişim ve maskeleme sunucuya taşındı (Faz 1.5)**
Kurum demo ekranı `adaylar` tablosunu `select('*')` ile çekip maskelemeyi tarayıcıda yapıyordu; erişim de `KurumDemo.tsx` içindeki sabit e-posta karşılaştırmasıydı. Yalnızca Yalçın'ın ekran paylaşımıyla gösterdiği sürece sorun değildi, ama kurum temsilcilerinin **kendi başlarına girmesi** istendiği anda ikisi de yetersiz: tarayıcıya inen ham satır DevTools ile görülür, JavaScript karşılaştırması atlanır. Çözüm `public_stats()` ile aynı desen — `security definer` fonksiyon RLS'i baypas eder ama yalnızca güvenli alanları döndürür; farkı agregat değil satır döndürmesi, o yüzden bir de davetli listesi var. Eklenenler: `kurum_erisim` tablosu (RLS açık, **bilerek politikasız** → yalnızca service_role ve fonksiyon görür) ve `kurum_havuzu()` fonksiyonu. **Hassas sütunlar fonksiyonun dönüş tipinde hiç yok** (ad, e-posta, telefon, son_kurum, son_pozisyon, serbest_metin, cv_path) — arayüz hatası bile sızdıramaz. Şehir yerine **bölge** dönüyor: 34 kişilik havuzda şehir + kanal + kıdem + marka birleşimi kimliği tahmin ettirebiliyor, dışarıya açarken bir kademe geri çekildi (Yalçın kendi gösterirken şehir görüyordu). Faz 2 beklenmedi; bu, kurumsal tarafın kendisi değil yalnızca görüntüleme erişimi. Giriş bağlantısı da listeye bağlandı: `kurum_erisimi_var()` (yalnızca boolean döner, liste sızmaz) form gönderilmeden önce sorgulanıyor, tanımlı olmayan adrese hiç e-posta çıkmıyor ve Supabase'de boşuna hesap açılmıyor. Bu **akış kontrolü**, güvenlik sınırı değil — biri bu adımı atlayıp kendine link yollatsa bile girişte `kurum_havuzu()` 403 döner. Dosya: `supabase/kurum-erisim.sql`. **Not:** `AdaylarListesi.tsx` (maskesiz yönetici listesi) hâlâ eski desende — sabit e-posta + doğrudan tablo sorgusu; oradaki gerçek sınır RLS ve `adaylar` üzerindeki canlı SELECT politikasının `schema.sql` ile aynı olduğu **teyit edilmeli.**
