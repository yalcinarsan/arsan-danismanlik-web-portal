---
# Öngörü defterinin TÜM metni burada: defter sayfası, ana sayfadaki kısa bölüm ve
# yazıların sonundaki "Bu yazıdaki öngörüler" listesi hep bu dosyadan beslenir.
#
# KURALLAR
# - alinti: yazıdan BİREBİR alınır, değiştirilmez.
# - dogru / ters: ölçütler Aralık 2026'da yazıldı, sonradan değiştirilmez.
# - gidisat: destekliyor (▲) · ters (▼) · erken (△). Her kontrolde güncellenir.
# - Kontrol yapınca: son_kontrol, gidisat, bugun ve gerekiyorsa kaynaklar değişir.
# - ana_sayfada: true olanlar ana sayfada görünür (en çok üç tane).
# - Sıralama: vadesi en yakın olan en üstte.

seo_baslik: "Öngörü defteri"
seo_aciklama: "Yalçın Arsan'ın otomotiv ve elektrifikasyon yazılarındaki öngörüler, vadesi ve ölçütüyle birlikte veriyle karşılaştırılıyor."

h1: "Öngörü defteri"
giris: >-
  Yayınladığımız yazılarda yer alan öngörüleri, zaman zaman güncel veriyle test ediyoruz. Bu
  öngörülerin yaklaşık bir vadesi ve ne olursa "yanıldık" sayılacağını söyleyen bir ölçütü var.
son_kontrol: "Aralık 2026"
sonraki_kontrol: "Mayıs 2027"

ana_sayfa_metin: >-
  Yayınladığımız yazılarda yer alan öngörüleri, zaman zaman güncel veriyle test ediyoruz.
yazi_sonu_baslik: "Bu yazıdaki öngörüler"

notlar:
  - baslik: "Elektrikli ne demek?"
    metin: >-
      Fişe takılıp şarj edilemeyen araçlar elektrikli sayılmaz. Dünya verisinde IEA'nın tanımı
      geçerli: fişe takılan hibritler elektriklidir. Türkiye verisinde ODMD'nin tanımı geçerli:
      fişe takılan hibritler elektrikliye girmez.
  - baslik: "Ölçütler ne zaman yazıldı?"
    metin: >-
      Aralık 2026'da, yani yazılardan sonra ve o günkü verilere bakılarak. Bundan sonra değişmeyecek.

ongoruler:
  - id: turkiye-yuzde-20
    baslik: "Türkiye'de elektriklinin payı kalıcı olarak %20'yi aşar"
    alinti: "2026 sonunda %20 eşiğinin üzerine kalıcı biçimde çıkmasını yüksek ihtimal görüyorum."
    yazi: otomotivde-elektrifikasyon-04-musteri-ne-diyor
    vade: "Haziran 2027"
    gidisat: destekliyor
    ana_sayfada: true
    bugun: "Pay ekimde %22,3, kasımda %22,2 oldu. Yılın ilk on bir ayında ise %19,9."
    bakilan: "Türkiye'de satılan yeni otomobiller içinde elektriklilerin payı."
    dogru: "2026'nın son çeyreğinde ve 2027'nin ilk iki çeyreğinde pay %20'nin üstünde kalırsa."
    ters: "Bu üç çeyreğin birinde bile %20 ya da altında kalırsa."
    kaynaklar:
      - { ad: "ODMD, 2 Aralık 2026", url: "https://www.odmd.org.tr/folders/2837/categorial1docs/6210/ODMD%20Bas%C4%B1n%20Bulteni%202%20Aral%C4%B1k%202026.pdf" }
      - { ad: "ODMD, 3 Kasım 2026", url: "https://www.odmd.org.tr/folders/2837/categorial1docs/6198/ODMD%20Bas%C4%B1n%20Bulteni%203%20Kas%C4%B1m%202026.pdf" }

  - id: her-tur-arac
    baslik: "Geleneksel markalar gelecekte her tür (hibrit, benzinli, dizel) aracın müşteri için anlamlı olmaya devam edeceği söylemine tutunur"
    alinti: "Geleneksel markalar \"her tür aracı barındıran gelecek\" söylemine tutunacak."
    yazi: otomotivde-elektrifikasyon-02-bundan-sonra-ne-olacak
    vade: "2028 sonu"
    gidisat: destekliyor
    ana_sayfada: true
    bugun: >-
      Stellantis 2030'a kadar elektrikli, hibrit ve içten yanmalı modelleri birlikte çıkaracağını
      açıkladı. Honda ağırlığı hibrite kaydırdı. On gruptan üçüne bakıldı, yedisi sonraki kontrolde.
    bakilan: "On büyük geleneksel grubun resmi planı: Toyota, Volkswagen, Hyundai-Kia, Stellantis, GM, Ford, Honda, Nissan, BMW, Mercedes-Benz."
    dogru: "En az sekizi içten yanmalı ya da hibrit modelleri elektrikliyle birlikte sürdürürse."
    ters: "Üçü ya da daha fazlası yalnız elektrikliye geçiş tarihi verip buna uyarsa."
    kaynaklar:
      - { ad: "Stellantis, 21 Mayıs 2026", url: "https://www.sec.gov/Archives/edgar/data/1605484/000160548426000047/a99205222026_stla.htm" }
      - { ad: "Honda, 14 Mayıs 2026", url: "https://global.honda/en/newsroom/news/2026/c260514beng.html" }
      - { ad: "Ford, 23 Temmuz 2026", url: "https://www.fromtheroad.ford.com/eur/en/articles/2026/ford-and-geely-auto-join-forces-in-europe" }

  - id: turkiye-gecis
    baslik: "Türkiye'de elektrikliye geçiş hızlanır"
    alinti: "Bu üç faktör birleştiğinde Türkiye için öngörüm: EA geçişi daha da hızlanacak."
    yazi: otomotivde-elektrifikasyon-04-musteri-ne-diyor
    vade: "2029 sonu"
    gidisat: destekliyor
    bugun: >-
      Pay ilk on bir ayda %17,8'den %19,9'a çıktı. Ama artış yavaşladı ve satılan adet %8,6 düştü;
      pay, toplam pazar daha hızlı daraldığı için yükseldi.
    bakilan: "Türkiye'de satılan yeni otomobiller içinde elektriklilerin yıllık payı."
    dogru: "2029'un payı 2025'in payından (%17,7) yüksekse."
    ters: "Yüksek değilse."
    kaynaklar:
      - { ad: "ODMD, 2 Aralık 2026", url: "https://www.odmd.org.tr/folders/2837/categorial1docs/6210/ODMD%20Bas%C4%B1n%20Bulteni%202%20Aral%C4%B1k%202026.pdf" }
      - { ad: "Anadolu Ajansı, 8 Ocak 2026", url: "https://www.aa.com.tr/tr/enerjiterminali/elektrik/turkiyede-2025te-yaklasik-200-bin-elektrikli-arac-satildi/53899" }

  - id: ticari-arac
    baslik: "Ticari araçta geçiş otomobilden yavaş olur"
    alinti: "Ticari araçta geçiş daha yavaş olacak."
    yazi: otomotivde-elektrifikasyon-02-bundan-sonra-ne-olacak
    vade: "2030 verisi"
    gidisat: destekliyor
    bugun: "2025'te dünyada elektriklinin payı otomobilde %25, kamyonda %9, hafif ticaride %4."
    bakilan: "Dünyada yeni satışlarda elektriklinin payı: otomobil, hafif ticari, kamyon."
    dogru: "Hafif ticari ve kamyonun payı 2030'da otomobilin gerisinde kalırsa."
    ters: "İkisinden biri otomobile yetişir ya da onu geçerse."
    kaynaklar:
      - { ad: "IEA, otomobil", url: "https://www.iea.org/reports/global-ev-outlook-2026/trends-in-electric-cars" }
      - { ad: "IEA, diğer araçlar", url: "https://www.iea.org/reports/global-ev-outlook-2026/trends-in-other-EV-modes" }
      - { ad: "IEA veri aracı", url: "https://www.iea.org/data-and-statistics/data-tools/global-ev-data-explorer" }

  - id: geleneksel-ureticiler
    baslik: "Geleneksel üreticiler dönüşüme tam olarak adapte olamaz"
    alinti: "Geleneksel üreticiler tarihsel olarak donanım şirketleri ve bu paradigma değişimine adaptasyon sancıları çekiyor. Sancı çekmek de yanlış tarif olur: Hiç bir şekilde adapte olamıyor (ve bence olamayacaklar…)"
    duzeltme: >-
      "Hiç bir şekilde" fazla kesin bir ifadeydi. Doğrusu: tam olarak adapte olamayacaklar.
    duzeltme_tarihi: "Aralık 2026"
    yazi: otomotivde-elektrifikasyon-01-neler-oluyor
    vade: "2031"
    gidisat: destekliyor
    bugun: "Gartner'ın 2026 sıralamasında ilk dokuzda geleneksel üretici yok. Hyundai-Kia onuncu, Mercedes-Benz on birinci."
    bakilan: "Araştırma şirketi Gartner'ın yıllık dijital üretici sıralaması. Raporun tamamı ücretli, sıralar basından okunuyor."
    dogru: "2031'e kadar ilk beşe geleneksel üretici girmezse."
    ters: "Biri girerse."
    kaynaklar:
      - { ad: "Gartner sıralaması, basından, 21 Ağustos 2026", url: "https://eletric-vehicles.com/general/tesla-chinese-brands-lead-gartner-digital-index-as-ai-widens-gap/" }

  - id: bayi-sayisi
    baslik: "Bayi sayısı azalır, kalanlar güçlenir"
    alinti: "Benim beklentim: bayi sayısı bazı pazarlarda azalacak ama hayatta kalanlar da epey güçlenecek."
    yazi: otomotivde-elektrifikasyon-02-bundan-sonra-ne-olacak
    vade: "2031"
    gidisat: erken
    bugun: >-
      İtalya'da bayi işletenlerin sayısı bir yılda %5 azaldı. ABD'de bayi sayısı sabit, bayi başına
      satış düştü. Güçlenmeyi görmek için erken.
    bakilan: "Bayi sayısı ve bayi başına satış: İtalya, Avrupa geneli ve ABD."
    dogru: "En az birinde bayi sayısı azalır ve orada bayi başına satış artarsa."
    ters: "Hiçbirinde azalmazsa ya da azaldığı yerde bayi başına satış düşerse."
    kaynaklar:
      - { ad: "Quintegia, 27 Mayıs 2026", url: "https://www.quintegia.it/en/?p=25479" }
      - { ad: "NADA, 2026 yarı yıl", url: "https://www.nada.org/media/4694/download" }
      - { ad: "Autohaus, 14 Ocak 2026", url: "https://www.autohaus.de/nachrichten/autohandel/europas-autohandel-im-umbruch-alte-netze-schrumpfen-neue-marken-gewinnen-hinzu-3756204" }

  - id: birlesmeler
    baslik: "Ana markalarda birleşmeler, ortaklıklar ve marka kapanmaları görülür"
    alinti: "Önümüzdeki 5–7 yıl içinde ciddi birleşme, ortaklık ve hatta marka kapanmaları göreceğiz."
    yazi: otomotivde-elektrifikasyon-02-bundan-sonra-ne-olacak
    vade: "Mart 2033"
    gidisat: destekliyor
    bugun: >-
      Ortaklık var: Ford ile Geely İspanya'da ortak şirket kuracağını duyurdu, Stellantis ile Dongfeng
      Avrupa için ortak şirket planlıyor. Resmen duyurulmuş bir birleşme ya da marka kapanması yok.
    bakilan: "Mart 2026'dan sonra ana markaların kendi duyurduğu birleşme, ortaklık ve marka kapatma kararları. Basın iddiası sayılmaz."
    dogru: "Üç türün her birinden en az bir örnek çıkarsa."
    ters: "Mart 2031'de hâlâ ne birleşme ne marka kapanması varsa."
    kaynaklar:
      - { ad: "Ford, 23 Temmuz 2026", url: "https://www.fromtheroad.ford.com/eur/en/articles/2026/ford-and-geely-auto-join-forces-in-europe" }
      - { ad: "Stellantis, 21 Mayıs 2026", url: "https://www.sec.gov/Archives/edgar/data/1605484/000160548426000047/a99205222026_stla.htm" }

  - id: kati-hal-batarya
    baslik: "Katı hal batarya 2035'ten önce yaygınlaşmaz"
    alinti: "Benim beklentim: 2035 öncesi katı hal bataryanın yaygın, uygun maliyetli ticari üretimi zor görünüyor."
    yazi: otomotivde-elektrifikasyon-02-bundan-sonra-ne-olacak
    vade: "2034 sonu"
    gidisat: erken
    bugun: "Toyota 2027–2028 hedefini koruyor. İşe küçük adetle başlayacağını, asıl zorluğun maliyet olduğunu söylüyor."
    bakilan: "Katı hal bataryanın yeni elektrikli otomobillerdeki payı ve fiyatı. Yarı katı bataryalar sayılmaz."
    dogru: "2035'ten önce hem yaygın hem uygun maliyetli hale gelmezse."
    ters: "2035'ten önce yeni elektrikli otomobillerin en az %10'unda kullanılır ve lityum iyondan en çok %10 pahalı olursa."
    kaynaklar:
      - { ad: "Toyota Times, 22 Aralık 2026 (Japonca)", url: "https://toyotatimes.jp/toyota_news/toyota_technology_day/003.html" }

  - id: icten-yanmali-nis
    baslik: "İçten yanmalı yeni araç satışları niş (küçük) bir segment haline gelir"
    alinti: "Benim tahminim: en geç 10 yıl içinde yeni içten yanmalı yeni araç satışları küçük bir niş segmente dönüşecek."
    duzeltme: >-
      10 yıl erken bir tarihti. Elektrikliler yeni araç satışında yarıyı 2035'te geçer; içten
      yanmalıların küçük bir nişe inmesi 2040–2050 arasını bulur.
    duzeltme_tarihi: "Aralık 2026"
    yazi: otomotivde-elektrifikasyon-02-bundan-sonra-ne-olacak
    vade: "2035 ve 2050 verisi"
    gidisat: erken
    ana_sayfada: true
    bugun: "2025'te dünyada satılan yeni otomobillerin %25'i elektrikliydi. IEA 2026 için %29 bekliyor."
    bakilan: "Dünyada satılan yeni otomobiller içinde elektriklilerin payı."
    dogru: "Elektriklinin payı 2035'te %50'yi geçer, 2050'de elektrikli olmayanlar %20'nin altına inerse."
    ters: "Bu iki basamaktan biri tutmazsa."
    kaynaklar:
      - { ad: "IEA, Global EV Outlook 2026", url: "https://www.iea.org/reports/global-ev-outlook-2026/executive-summary" }
      - { ad: "IEA, 30 Temmuz 2026", url: "https://www.iea.org/news/quarterly-sales-of-electric-cars-break-records-in-several-key-markets-amid-energy-crisis" }
---
