# WE-20261210-yeni-yirmi-demo

- **Kapsam:** Studio ve Şablon-Website; sonraki 20 Pilates demosu ve OG hazırlığı.
- **Talep:** Togay, mevcut 10 gönderimin yanıtları beklenirken kalan listeden 20 işletme seçilmesini, web siteleri ile OG görsellerinin hazırlanmasını istedi. Bu tur WhatsApp mesajı veya PDF gönderilmeyecek.
- **Yetki:** Chief ve Goal kullanıldı. Koordinatör, Google Sheets ve entegrasyonun tek yazıcısı; pilates_og üretim manifesti/build sorumlusu; kapsam_kontrol bağımsız veri ve çıktı kontrolcüsü. Proje talimatları yayını ayrı eylem saydığı için yeni 20 demo yerelde hazırlanır; üretim yayını yapılmaz.
- **Başlangıç:** İki depoda fetch sonrası upstream farkı 0/0. İlgisiz kirli dosyalar korundu. Güncel Sheet normal XLSX dışa aktarımı `1fc88f5d-fcbd-4083-8278-085ea66dde92`, SHA256 `8a37d8cc06e3a7c9103743ebd12341ef4c815f7322961c6b18d2694789d34f47`.
- **Süre:** Kullanıcıya ait fiili süre bilinmiyor. Goal çalışma süresi ayrı raporlanır.

## Seçim ve Maps kontrolü

Güncel 690 kayıttan 235 uygun, telefonları benzersiz aday bulundu. Mevcut 10 işletme ve telefonları dışarıda bırakıldı. Kaynak sırasındaki uygun stüdyo markaları seçildi; klinik FizyoRenn ve otel bünyesindeki Bordo bu hazırlığa alınmadı.

Seçilenler: Heda, Art'y, New Body, Çağlar, Only, Bedformer, Step, Eva, Hera, PS P’lates, E306, Pilates Town, Rol Fit, HK, Bilgen, C&H, DGM, Mega, Elif İlhan ve Merifiz. Tam adlar, Kimlik ve Slug alanları korunmuştur. Satırlar: 18, 21, 27, 35, 36, 37, 38, 41, 45, 50, 51, 53, 54, 55, 56, 58, 59, 60, 62, 63.

- Her aday kendi Google Maps `ftid` bağlantısıyla CUA üzerinden açıldı; ad, konum, kategori ve telefon karşılaştırıldı. Seçilen 20 kaydın tamamı Pilates Salonu; gerçek site bağlantısı yok veya yalnız Instagram var. Kaynak AG/AH marka alanları korunarak kullanıldı. Google ekranındaki büyük/küçük harf ve şube ayrıntıları gözlem kanıtında saklandı.
- İlk önerideki Ebruli (satır 46) artık Spor salonu kategorisinde görüldü; yerine Merifiz (satır 63) alındı. Ebruli'nin kaynak kaydı bu tur değiştirilmedi.
- Denetim girdileri: `/tmp/agens-next20-selected.json`, `/tmp/agens-next20-address-plan.json`, `/tmp/agens-next20-maps-observed.json` (dışlanan Ebruli dahil 21 UI gözlemi).
- Bağımsız ön kontrol, seçilen telefonların tüm 690 kayıtta tekil olduğunu, daha önce gönderim bulunmadığını ve AG/AH birleşiminin gerçek adları koruduğunu doğruladı.

## Tam adreslerin ana kaynağa alınması

Bağımsız kontrol 12 kaynak adresinin eksik/kesilmiş olduğunu buldu. Eva'da Kavaklıdere ayrıntısı eksikti; Pilates Town'daki kesilmiş `No:12` aslında `No:125` idi. Doğru işletme ve telefon eşleşmeleri korundu.

- Etkin E filtresinde tüm mevcut durumlar geçici olarak seçildi. Filtre kaldırılıp yeniden oluşturulmadı; böylece gizli satırlara giderken başka görünür satıra yönlenme önlendi.
- Her hedefte güncel AL Slug doğrulandı. Yalnız 12 X adres hücresi Maps'teki tam adresle ve 20 boş AO doğrulama hücresi tarih/telefon/kategori/kontrol notuyla güncellendi. Gönderim ve izin alanlarına dokunulmadı.
- Ara dışa aktarım `a8099d9f-bb07-4cce-953e-d770437d383d`, SHA256 `9b162572793ef91c8566163381512da8a1a26440c22bb347eb33aee13022f7a5`. Bağımsız karşılaştırma yalnız 12 X + 20 AO = 32 hücre farkı buldu. 16 formül, eski 10 gönderim ve diğer bütün alanlar korundu; hata yok.
- Bu güncel görüntü canonical snapshot konumuna kopyalanıp `npm run data:import` ile aktarıldı: 690 kayıt, 565 Pilates taslağı, 562 cep korundu. 13 importer testi geçti. Gerçek veri farkı yalnız 12 adres; importer ayrıca bütün taslakların kaynak hash metadata'sını yeniledi.

## Üretim ve görsel kabul

- `verticals/pilates/demos/expanded-30.json` mevcut 10 pilotu aynı sıra ve aynı contactChecks ile koruyup yeni 20'yi ekler. Build tüm `dist/demos` ağacını manifest seçimiyle atomik değiştirdiği için yalnız 20'lik manifest kullanılmadı.
- Yeni 20 proof kaydı gerçek UI gözlemlerine dayanır. Kaynak adresi değişen 12 kaydın proof.address alanları güncellendi. Kaynak kod, tema, loading ve OG renderer değiştirilmedi; AI görsel çağrısı yapılmadı.
- Son 30-demo build 7,10 saniyede tamamlandı; origin=null ve metadata localhost:4324. Lint, 50 JS testi, 8 seçim/iletişim testi ve 30 demo/OG/KVKK/varlık izolasyonu kontrolü geçti.
- Eski 10 OG'nin dosya adı ve SHA256 değerleri hem önceki yerel çıktı hem Studio `public/_sites/local-demos` üretim kopyasıyla birebir aynı. Eski pilot manifest SHA256: `199f65a8bb9b3fd78937c204fd8754e30b6bccaa9345db3e83dea729e40ccbc8`.
- 20 JPEG ve `output/next-20-demos/og-overview.jpg` final build varlıklarından üretildi. Her teslim JPEG'i final build ile byte düzeyinde eşit. Koordinatör ve bağımsız kontrolcü panoyu gerçekten açıp inceledi: adlar/alt satırlar doğru, kesilme veya çakışma yok. Pilates Town alt satırı boş; Art'y, PS P’lates, C&H, Türkçe adlar ve Merifiz'in uzun alt satırı doğru.
- Yerel Sharp işlemlerinde mevcut NVM Node24.22.1 kullanıldı. Uygulamanın varsayılan Node24.22.3 süreci native imza nedeniyle Sharp'ı açamadı; bağımlılıklar değiştirilmedi.

## Tarayıcı ve takip kabulü

- Koordinatör CUA ile yeni 20 demonun tamamını 375 px ekranda açtı: loading tamamlanması, gerçek header adı, tek doğru WhatsApp hedefi, tam adres, hero görselinin yüklenmesi ve yatay taşma kontrolü geçti. `scrollWidth=375` (20/20). Kanıt: `/tmp/agens-next20-ui-checks.json`.
- Heda masaüstü ve uzun Merifiz mobil görünümü görsel olarak incelendi. Geçici viewport sıfırlandı. Hiçbir WhatsApp bağlantısına tıklanmadı ve mesaj gönderilmedi.
- Başarılı build/UI kontrolünden sonra her AL Slug yeniden doğrulanarak yalnız yeni 20 E/F hücresine `Yerelde hazır` ve kendi `http://localhost:4324/pilates/<slug>/` adresi yazıldı. E filtresi Yayında + Yerelde hazır olarak ayarlandı; 30/690 kayıt görünür.
- Takip ekranında 20 yerelde hazır, 10 yayında, 10 gönderim, 552 gönderilmedi ve 0 yanıt görüldü. Geçici Maps/duplike Sheet sekmeleri kapatıldı; kullanıcının özgün Sheet sekmesi korundu.
- Final dışa aktarım `0687e6dd-96bc-439a-abe6-d47d1a7b1123`, SHA256 `03bba04602a25b843dc822cf1af8b372e70e7f0917262d36cd18eb7660d3db76`. Bağımsız tam karşılaştırmada yalnız 72 yetkili hücre değişmiş: 12 X + 20 AO + 20 E + 20 F. Takip'te yalnız B8 hesap önbelleği 0→20; 16 formül aynı, hata yok. Bütün G/I/M/H/J ve ilk 10 kayıt aynen korunmuş.
- Validation, kolon/satır ölçüleri ve koruma aynı. Yeni 20 F hücresi normal bağlantı stili aldı; diğer hücrelerin semantik biçimleri aynı. Filtre görünürlüğü bilinçli olarak 10'dan 30 hazır/yayındaki kayda genişletildi.
- Final snapshot canonical konuma alınıp yerel katalog yeniden aktarıldı. Son 8 guard + 30 demo/OG/KVKK/izolasyon kontrolü tekrar geçti; genel testler gerekçesiz genişletilmedi.

## Teslim ve durum

- Kaynak manifest, README, canonical katalog/taslaklar ve işaretçi `f451964` ile Agens Local main'e pushlandı; fetch sonrası uzak fark 0/0. 570 dosyanın 565'i generated kaynak hash güncellemesi içerir; gerçek public veri farkı yalnız doğrulanmış 12 adrestir. İlgisiz kirli dosyalar korunmuştur.
- Kullanıcı çıktıları: yerel 30-demo listesi `http://localhost:4324/`, Studio `output/next-20-demos/og-overview.jpg` ve aynı klasörde 20 ayrı OG JPEG. Yerel preview sunucusu (exec oturumu 59626) inceleme için açık bırakıldı; liste sekmesi kullanıcı çıktısı olarak korundu.
- Yeni 20 için Netlify yayını veya WhatsApp/PDF gönderimi yapılmadı. Yerel üretim ile yayın/gönderim ayrı tutuldu. Ana Studio kanıt kaydının Git teslimi ve son bağımsız artifact kabulü kapanışta tamamlanır.

## Kapanış

Bağımsız son artifact/UI kabulü GO: 30/30 çıktı, metadata, 1200×630 OG/Twitter görselleri, tek doğru iletişim, tam adres ve veri izolasyonu doğrulandı. 20/20 mobil UI kanıtı ve 72 hücre/16 formül kabulü geçerli; maddi açık bulgu yok. İstenen 20 yeni yerel web sitesi ve OG hazırlığı tamamlandı. Sonraki adım kullanıcı isterse bu hazırlığın yayına alınmasıdır; bu kayıt yeni yayın/gönderim yetkisi vermez. Studio ana kaydı aşağıdaki scoped commit/push ile teslim edilir.
