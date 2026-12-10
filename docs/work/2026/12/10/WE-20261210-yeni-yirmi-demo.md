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

## Yeni talimat: 20 demonun yayına alınması

Togay bu tur demoların yayınlanmasını açıkça istedi; WhatsApp gönderimini yine yasakladı. Yeni yayın Goal'u açıldı. Üretim sahibi pilates_og kaynak build ve izole hosting hazırlığını, koordinatör Netlify/Sheets/Git işlemlerini, kapsam_kontrol bağımsız veri ve canlı çıktı kabulünü yürüttü.

### Yayın öncesi koruma

- Güncel Sheet dışa aktarımı `a3dd2177-05b7-4d53-b311-558ebad26f7f`, önceki0687 ile bütün hücreler, formüller ve biçimler yönünden aynı. SHA256 `e0836a0dc6a0dd71940da31e83eb3f2e285269456cb6b3650b379261fcd58b51`. 690 işletme gerçeği ve 20 yerel/10 yayındaki durum bağımsız kontrolden geçti.
- Mevcut Netlify üretimi `6b1aaa25c2f7f4b7339d8b05` ready idi. Güncel 1.236 dosyalık SiteFiles listesi `/tmp/agens-next20-publish/files-before.json` içine alındı. Hosting worktree dist içindeki demo dışı109 dosya yayındaki Netlify SHA1 ve boyutlarıyla eşleşti; fark/eksik0.
- Genişletilmiş30 manifest ile HTTPS origin/root base build7,22 saniyede tamamlandı.8 guard +30 demo/OG testi geçti. Temiz hosting dalı `7ca6e69→79939eb` fast-forward güncellendi. Import30 demo ve3.363 allowlist dosyası üretti; hash/noindex/host izolasyonu/404/405/HEAD/PrettyURL/503 kontrolleri geçti.
- Eski10'un1.120 public dosyası,10 aktif OG dahil, byte/SHA256 düzeyinde aynı kaldı. Yalnız demo paketi ve manifest genişledi; tema, boot, edge kodu ve işletme gerçekleri değişmedi.
- Koordinatör yalnız `dist/_sites/local-demos` ağacını güncelledi. Önceki paket `/tmp/agens-next20-publish/previous-demos` altında saklandı. Yeni3.363 demo dosyası boyut/SHA256 ile ve diğer109 dosya önceki üretim SHA1 ile tekrar karşılaştırıldı. Üretim API'si deploy öncesinde hâlâ aynı sürümü gösteriyordu.

### Yayın ve canlı kontroller

- Netlify CLI `--prod --no-build --skip-functions-cache` kullanıldı. Ana site tekrar build edilmedi; yeni30 manifesti edge paketine alındı. Deploy `6b1abf47664ebf8d1fbda3db` tamamlandı ve API published_deploy id/ready ile doğrulandı. Yayın:10 Aralık2026 18:03 İstanbul.
- Kanıt dizini `/tmp/agens-next20-publish/`: site-before/site-after/deploy JSON, files-before/files-after ve live-check.log. Son üretim3.476 dosya içeriyor; demo dışı109 dosyanın tamamı yayın öncesiyle boyut/hash düzeyinde aynı.
- Bağımsız canlı kontrol30/30 HTML HTTPS200, doğru canonical/og:url/noindex/işletme adı, aynı slug'daki OG–Twitter JPEG1200×630 ve canlı JPEG/JS byte/hash eşitliğini doğruladı. Her JS'de doğru tek telefon/WhatsApp, tam adres ve Maps URL'si var; diğer29 slug veya localhost sızıntısı yok.30 KVKK sayfası200/noindex ve kendi demosuna doğru dönüş bağlantısı taşıyor.
- Koordinatör CUA ile yeni20 demoyu gerçek HTTPS adreslerinden375px ekranda açtı: loading tamamlanıyor, gerçek header adı, tek doğru telefon, tam adres, hero yüklenmesi ve yatay taşma0. Kanıt `live-ui.json`; uzun Merifiz mobil görünümü de gözle kontrol edildi. Viewport sıfırlandı; iletişim linklerine tıklanmadı.
- Tam HTTP suite başarıyla bitti:30 ana sayfa/KVKK, HTML dışındaki bütün varlıkların SHA'ları, noindex, kök302, bilinmeyen404, POST405/HEAD ve mevcut agency yolları geçti. Log'da hem3.363 dosyalık yerel manifest kabulü hem gerçek HTTP kabulü PASS.

### Takip ve son veri kabulü

- Canlı kabulden sonra her hedefin güncel AL Slug'ı doğrulandı; yalnız yeni20 E/F hücresi `Yayında` ve kendi `https://demo.agensstudio.com/pilates/<slug>/` bağlantısıyla değiştirildi. Her F değeri formül çubuğundan geri okundu. Mevcut30 kayıt görünümü korundu.
- Final XLSX `d1a0fe80-e4d6-4d0b-866b-736004ab107e`, SHA256 `3fd7d49ddf0ac08d218d6f2ca5aa70dc8c576bd6012cc3a4e6b2b868a3c39f92`. Bağımsız karşılaştırmada yalnız20 E +20 F =40 yetkili hücre farklı. Diğer690 alan, G/H/I/J/M/X/AO ve ilk10 gönderim kaydı aynı.
- Takip'te yalnız beklenen hesap önbellekleri değişti: B8 yerel20→0, B9 yayında10→30.16 formül aynı, hata0. Biçimler, validation, filtre, satır/kolon ölçüleri ve koruma aynı. UI'da0 yerel/30 yayında/10 gönderim/552 gönderilmedi/0 yanıt görüldü.
- Kabul edilen final snapshot canonical konuma kopyalanıp mevcut importer ile güncellendi:690 kayıt/565 taslak ve13 importer testi geçti. Önceki Git kataloğuyla karşılaştırmada690 normalized işletme gerçeği aynı; yalnız40 raw demo takip alanı ve kaynak hash metadata'sı güncellendi.

### Git teslimi ve sonuç

- Kaynak README/işaretçi ve güncel katalog/taslak takip metadata'sı `bf148d2` ile Agens Local main'e pushlandı.
- Hosting30 payload/manifest ve genişletilmiş manifest komutunu belirten README `a3eb4c8` ile hem Studio main hem codex/local-demo-hosting dalına pushlandı. Ana Studio çalışma ağacındaki ilgisiz değişiklikler korundu. Bu ana kanıt kaydı ayrı scoped kapanış commit'iyle teslim edilir.
- İstenen20 yeni demo yayında; toplam30 demo ve doğru OG görselleri hazır. Hiç kimseye WhatsApp mesajı veya PDF gönderilmedi. Gönderim sayısı10 olarak kaldı. Bağımsız son kabulde maddi açık bulgu yok; kalan uygulama veya yayın işi bulunmuyor. Sonraki adım kullanıcının yayın bağlantılarını incelemesidir; bu kayıt yeni gönderim yetkisi vermez.
