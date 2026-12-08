# Makale Kapak Görseli Rehberi

Bu belge, Arsan Danışmanlık makalelerinde kullanılan karakalem kapak görsellerinin ortak üretim ve yayın standardıdır. Kapak kullanımı isteğe bağlıdır; yalnızca makalenin ana düşüncesine yeni bir okuma katmanı eklediğinde kullanılır.

## Görsel dil

Yeni kapaklar **sade yaklaşımla** yapılır (8 Aralık 2026'da kalıcı kural oldu). İlk örnekleri Strateji Nasıl Kurulur dizisinin üç kapağıdır. Daha önce yapılmış panoramik kapaklar olduğu gibi kalır.

### Değişmeyenler

- Sıcak kırık beyaz kâğıt üzerinde ince, ayrıntılı grafit karakalem.
- 2:1 yatay oran.
- Petrol yeşili sınırlı ve anlam taşıyan vurgu rengidir. Yeni olanı, farkı, yönü veya çözümü işaret eder; yalnızca dekorasyon amacıyla kullanılmaz.
- Görsel bir düşünceyi anlatır. Makaledeki her başlığı resme doldurmak yerine ana gerilimi, karşılaştırmayı veya dönüşümü görünür kılar.

### Sade yaklaşım: aynı el, tek nesne

- Sahne tek bir nesneye ya da tek bir nesne düzenine iner (montaj hattı, stok sahası, araç taşıyıcı tır). Görselin büyük kısmı boş kâğıt kalır.
- İnsan ve arka plan sahnesi yoktur.
- Düzen sayılabilir olur: göz, kaç tanesinin dolu, kaç tanesinin boş olduğunu görebilmelidir (dört dolu, sekiz boş askı; üç sıra, on birer park yeri; sekiz araçlı tır). Oran fikri görsele böyle taşınır.
- Petrol yeşili tek yerdedir: grafit düzenin içindeki tek farklı öğe. Tek başına duran bir nesne baştan sona yeşil olursa renkli bir ilana döner.
- Konu orta yatay bantta durur; telefon ve paylaşım kırpmalarında kaybolmaz.
- Görselde yazı, rakam, plaka, logo ve amblem bulunmaz. Araçlar gerçek bir marka ya da modele benzemez.
- Teknik ilişkiler doğru kurulur: askılar raya, kayışlar araca bağlıdır; araç ve ekipmanın işlevi anlaşılır.
- Kaçınılanlar: kutu kutu bölünmüş infografik düzen; görsel içinde başlık, açıklama ve etiket; ok, grafik ve gösterge; aynı fikri tekrar eden ek nesneler.

### Ölçüt

- Altyazıyı görmeden bakan biri ana fikri tek cümleyle söyleyebilmelidir, telefonda da (makale sayfasında yaklaşık 343×171 piksel).
- İlk deneme bu yüzden altyazısız okunarak sınanır. Nesnenin durumu başka bir şey gibi okunabilir: vinçte asılı otomobil "risk" yerine "yükleme" diye, üstünde kuru yaprak birikmiş otomobil "satılmayan stok" yerine "terk edilmiş araba" diye okundu.

### ChatGPT'ye verilen metin

Kalıp, üretici kapağında ilk denemede onaylanan metinden çıkarıldı:

> Bir makale kapağı istiyorum. Biçim: sıcak kırık beyaz kâğıt üzerinde ince, ayrıntılı grafit karakalem; 2:1 yatay. Görselin büyük kısmı boş kâğıt olarak kalsın. Hiçbir yazı, rakam, logo yok. İnsan ve arka plan sahnesi yok.
>
> Konu: [tek nesne ya da tek nesne düzeni, bakış açısı, kaç tanesi dolu, kaç tanesi boş]. Petrol yeşili yalnızca tek yerde: [hangi öğe]. Geri kalan her şey grafit.
>
> Kaçın: [sahneyi kalabalıklaştıracak tipik öğeler]; ok, grafik, gösterge; aynı fikri tekrar eden ek nesneler. [Bağlantılar gerçekteki gibi olsun.]

Referans görsel gerekiyorsa yalnız sade kapaklardan biri eklenir; eski panoramik kapaklar yoğunluğu geri getirir.

## Altyazı ve erişilebilirlik

Her kapakta iki ayrı metin bulunur:

- `alt`, görselde ne olduğunu görmeyen okur için nesnel ve betimleyici bir açıklamadır.
- `altyazi`, görsel ile makalenin tezi arasındaki bağı kuran kısa bir editoryal cümledir. Görseldeki bütün nesneleri saymaz ve görsel olmadan da anlamlıdır.

Kapak eklendiğinde bu iki alan da zorunludur. Altyazı görselin açıklamasını tekrarlamak yerine okura görseli hangi düşünceyle okuyacağını söyler.

## Üretim ve onay akışı

1. Makalenin ana fikri tek cümleye indirilir.
2. Görseldeki her ana öğenin bu fikir içindeki rolü belirlenir.
3. Yukarıdaki sade yaklaşım ve kalıp metinle ilk taslak üretilir.
4. Taslak önce altyazısız okunur: ana fikir tek cümleyle söylenebiliyor mu, telefonda da? Ardından teknik tutarlılık, gereksiz öğeler, bağlantılar, anlamsız yazılar ve renk dengesi kontrol edilir.
5. Görsel ve altyazı birlikte değerlendirilir; kullanıcı onayından önce web makalesine veya vault’a eklenmez.
6. Onaylanan son PNG'nin kâğıt tonu önceki kapaklara eşitlenir (zemin ortalaması yaklaşık 235/224/206 RGB; çizgiler ve yeşil korunur). Yalnızca bu son PNG `public/images/articles/` altına alınır. Ara taslaklar GitHub deposunun dışında tutulur.
7. `npm run gorsel:makale-kapak` ile hafif masaüstü WebP, mobil WebP ve 1200×630 paylaşım sürümü üretilir.
8. Onaylanan özgün görsel ve altyazı, web makalesiyle birlikte Yazma Projeleri vault’undaki özgün nota da eklenir.
9. `npm run build` çalıştırılır; kapak masaüstü ve dar ekranda kontrol edilir.
10. Kullanıcının yayın onayından sonra `main` dalına gönderilir. Cloudflare Pages dağıtımı tamamlandığında canlı sayfa ayrıca doğrulanır.

## Web yerleşimi

Görsel `public/images/articles/<makale-klasörü>/` altında tutulur ve makalenin frontmatter bölümünde tanımlanır:

```yaml
kapakGorseli:
  src: "/images/articles/<makale-klasörü>/00-karakalem-<kısa-ad>-v1.webp"
  srcMobil: "/images/articles/<makale-klasörü>/00-karakalem-<kısa-ad>-v1-mobile.webp"
  paylasim: "/images/articles/<makale-klasörü>/00-karakalem-<kısa-ad>-v1-og.jpg"
  alt: "Görselin nesnel betimi."
  altyazi: "Görsel ile makalenin ana düşüncesini bağlayan cümle."
```

Özgün PNG üretim ve arşiv kaynağıdır. Sayfada tarayıcı ekran genişliğine göre 960 piksel mobil WebP veya 1774 piksel masaüstü WebP kullanır. 1200×630 JPEG, Open Graph, X kartı ve Article yapılandırılmış verisine bağlanır.

Kapak, makalenin metin ve içerik navigasyonunu birlikte kapsayan genişliğini kullanır. Metin ile sağdaki “Bu sayfada” navigasyonu kapağın altında başlar.

## Obsidian eşleştirmesi

Onaylanan görsel, Yazma Projeleri vault’unda `attachments/` klasörüne kopyalanır. Mevcut frontmatter değiştirilmeden, frontmatter’ın veya varsa mevcut başlık–yazar bloğunun ardından görsel ve italik altyazı eklenir:

```markdown
![[ea-05-00-karakalem-yeni-ekonomi-v1.png]]

*Elektrikli araç tek başına yeni bir ürün değil; çevresinde yeni bir sanayi ve hizmet ekonomisi kuruyor.*
```

## Onaylanan referanslar

### Sade yaklaşım (yeni kapakların referansı)

- **Otomotiv Bayisi Nasıl Para Kazanır?:** Kuşbakışı, neredeyse tamamı dolu bir stok sahasından çıkan tek yeşil otomobil (7 Aralık 2026'da sade yaklaşımla yenilendi).
- **Otomotiv Distribütörü Nasıl Para Kazanır?:** Sekiz otomobil taşıyan iki katlı tır, biri yeşil (7 Aralık 2026'da sade yaklaşımla yenilendi).
- **Otomotiv Üreticisi Nasıl Para Kazanır?:** Dört askısı dolu, sekizi boş bir montaj hattı; sahneyi tek nesneye indiren ilk sade kapak (insan ve arka plan yok, bol boş kâğıt).

Sonraki kapaklar için ton ve yaklaşım referansı bunlardır; yeni görseller bunların kopyası olmak zorunda değildir.

### Önceki panoramik kapaklar (olduğu gibi kalır)

Bu kapaklar ayrıntılı, çok öğeli editoryal panorama diliyle yapıldı. O dönemin kuralı, gerçek şirketler analizin doğrudan aktörü olduğunda ölçülü marka işaretlerine kullanıcı onayıyla izin veriyordu; sade yaklaşımda bu seçenek yoktur.

- **Bir Şirketi Nasıl Okursunuz?:** Faaliyet raporundaki kurumsal sunum, işletmenin gerçek işleyişi ve belgenin dışında kalan değişen pazar arasındaki okuma rotası.
- **Bir Şirket Neye Sahiptir, Kime Borçludur?:** Şirketin bugünkü varlıkları, bunlar üzerindeki banka, tedarikçi ve ortak hakları ile gelecekte değer üretecek kapasitenin ayrımı.
- **Para Nereden Geliyor, Nereye Gidiyor?:** Geniş başlayan gelir akışının işletme katmanlarındaki giderlerle daralarak dönem kârına dönüşmesi ve dışarıda yön değiştiren talep.
- **‘Nakit’ Çok Şey Anlatır!:** Aynı nakit çıkışının bir işletmede geleceğin üretim kapasitesine, diğerinde kapanmayan gündelik açıklara dönüşmesi.
- **Kağıt Üstünde Sağlıklı, Gerçekte Sıkışık Şirketler:** Sağlıklı görünen rapor ile ödeme anındaki nakit yetersizliği arasındaki gerilim; nakdin stok, bekleyen ürün ve alacaklarda izlenen uzun yolu.
- **Bu Şirket Ucuz mu, Pahalı mı?:** Bugünkü fiziksel varlıkların ölçeği ile piyasanın geleceğe uzattığı büyüme ve değer beklentisinin birbirinden ayrılması.
- **Çöküşün Sinyalleri:** Sağlam görünen şirket yapısında farklı noktalardan başlayan küçük çatlakların temelde tek bir gerilim örüntüsünde birleşmesi.
- **Rakamların Bittiği Yer:** Finansal analiz araçlarını başlangıç noktası olarak kullanan kadın analistin üretim, yönetim, müşteri ve dönüşen sektör yönünü aynı bakışta birleştirmesi.
- **Aynı Kâr, Farklı Hikaye:** Aynı sonuca farklı miktarda kaynak bağlayan iki işletmenin karşılaştırması.
- **Otomotivde Neler Oluyor?:** Köklü üreticilerin dönüşüm yükü ile Tesla ve BYD gibi yeni oyuncuların yalın başlangıç avantajı.
- **Bundan Sonra Ne Olacak?:** Geçici daralmalara rağmen kesintisiz ilerleyen elektrikli dönüşüm yönü.
- **Otomotivde Kim Ne Yapmalı?:** Üretici, distribütör ve bayinin eski hiyerarşinin yerine ortak çalışma düzeni kurması.
- **Müşteri Ne Diyor?:** Satıcının ürün anlatısı ile müşterinin kendi hayatındaki karşılığı arasındaki ayrım.
- **Otomotivde Yeni Ekonomi:** Mekanik parça dünyasından batarya, şarj, enerji, yazılım, hizmet ve ihracat ekosistemine geçiş.
- **Türkiye’nin Yolu:** Kamu altyapısı, sanayi ve tüketicinin ortak bir bölgesel hareketlilik koridorunda birleşmesi.
