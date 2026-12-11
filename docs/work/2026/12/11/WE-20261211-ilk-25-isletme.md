# WE-20261211-ilk-25-isletme

- **Kapsam** · Studio ve Şablon-Website; dünkü 20 yayındaki demoya 5 yeni işletme eklenerek 25 kişilik gönderim hazırlığı, 7/30 günlük takip protokolü ve kullanıcı hatırlatması.
- **Talep ve katkı** · Togay bugün 25 işletmeye ulaşmayı hedefledi; şu an hiçbir işletmeye mesaj gönderilmemesini açıkça istedi. Dünkü 20 korunacak, 5 demo hazırlanacak. Yedi gün sonra yalnız kullanıcıyla takip mesajını değerlendirmek üzere haberleşilecek; otomatik müşteri mesajı yasak.
- **Başlangıç kanıtı** · Oturum açık ana Sheet'in 11 Aralık taze XLSX ihracı `aa731cc4-a3e1-4181-b704-10d85235dc36`: 690 kayıt, 30 Yayında, 10 Gönderildi, 552 Gönderilmedi, 128 Pas geç. Dünkü seçkideki 20 kaydın tamamı Yayında/Gönderilmedi; yanıt boş. Kaynak Local deposu fetch sonrası main/upstream 0/0, ilgisiz yerel değişiklikler korunuyor.
- **Kaynaklar** · [Dünkü 20 demo](../10/WE-20261210-yeni-yirmi-demo.md), [WhatsApp protokolü](../../../../protocols/whatsapp-sales.md), Şablon-Website `data/google-sheets-source.json`, `docs/protocols/google-sheets.md`, `verticals/pilates/demos/expanded-30.json`. Güncel ana tablo bu protokollerde bağlantılıdır.
- **Protokol değişikliği** · Chief alt işi `takip_protokolu` iki protokole gerçek ilk gönderim T0'ı, 7 günlük açık kapsam/fiyat talebi, 30 günlük ilk ödeme, benzersiz Kimlik/Slug paydası, olgunlaşmamış gruplar ve ret ayrımı ile yalnız kullanıcıya hatırlatma kuralını ekledi. Mevcut 11 Aralık kısa mesaj içeriği korundu. Koordinatör son içerik kabulünü yapacak.
- **Hatırlatma** · Bu sohbette `3d9259b9-5d9a-4bcf-b054-79bfe33e06fc` kimlikli ACTIVE, tek çalışmalı 18 Aralık 2026 11:00 yerel saat hatırlatması oluşturuldu ve view çağrısıyla doğrulandı. Gerçek gönderimi ve 7 tam günün dolmasını kontrol eder; gönderilmemiş hedefleri gönderilmiş saymaz, müşterilere mesaj yazmaz/göndermez, Sheet değiştirmez. Sonraki geç gönderim tarihleri yalnız önerilir.
- **İlk aşama doğrulaması** · İki protokolün alt ajan diff/içerik kontrolleri geçti. Bu ilk aşamada veri yalnız okunmuştu; sonraki kaynak ve hazırlık değişiklikleri aşağıda kaydedilir.
- **Kapsam sınırı** · Proje kuralına göre yayın ayrıca talimat gerektirir; bu tur yerel hazırlık yapılır, yayın ve WhatsApp gönderimi yapılmaz. **Süre** · bilinmiyor.

## Beş yeni aday ve kaynak düzeltmesi

- Güncel listede dünkü seçimden kalan Bordo (otel bünyesi) ve Ebruli (dünkü canlı kontrolünde spor salonu) dışarıda bırakıldı. Sonraki uygun, tekil cep numaralı stüdyo markaları seçildi: SRP Pilates (64), Fly Pilates (65), Sihirli Çember Pilates (66), Take Care Pilates Stüdyo (67), Lock Pilates (68). Kaynaktaki tam adlar, Kimlik/Slug ve puan/yorum değerleri korunur.
- Koordinatör beşini kendi Maps ftid bağlantılarıyla CUA üzerinden açtı: ad/adres/telefon eşleşiyor, kategori beşinde Pilates Salonu. Kaynak 5,0 puan ve 92/91/91/91/90 yorum güncel görünümle eşleşti. Dördünde Web sitesi ekleyin, Sihirli Çember'de yalnız Instagram bağlantısı görüldü; bu genel internet üzerinde siteleri olmadığına dair kapsamlı araştırma iddiası değildir.
- Aktif E filtresinde tüm üç mevcut durum seçilerek gizli satıra yanlış yazma önlendi. Her yazım öncesi AL Slug ve hedef hücre adresi doğrulandı. Yalnız X64/X66/X67 Maps'teki tam adresle ve boş AO64:AO68 gerçek kontrol notuyla güncellendi. Yeni ihrac `91066e55-6f32-4733-9472-566ba60f4966`; üretici ve bağımsız kontrolcü tam hücre karşılaştırmasını yapacak. Gönderim, izin ve yanıt alanları değiştirilmedi.
- Chief `bes_demo` yeni35 manifest/yerel build ve mevcut importer sahibi; `bagimsiz_kontrol` salt okunur veri/protokol/son artifact kontrolcüsü. Koordinatör tek Sheets yazıcısı ve çalışma kaydı sahibi. Hiçbir WhatsApp arayüzü açılmadı veya mesaj gönderilmedi.

## Yerel demo ve takip kabulü

- Üretici expanded-35 manifestiyle eski30'u koruyarak yeni5 demoyu üretti. Lint,50 JS ve13 importer testi geçti; demo izolasyonu ve önceki varlık karşılaştırması bağımsız kapanışta doğrulanıyor.
- Koordinatör CUA ile yeni5 gerçek localhost sayfasını375px'te açtı: doğru header adı, tam kaynak adresi, tek ve doğru WhatsApp hedefi, hero loaded=true, loading=false ve scrollWidth375 tümünde geçti. SRP ve uzun Take Care header'ı ekran görüntüsüyle incelendi. Viewport sonra sıfırlandı; iletişim bağlantılarına tıklanmadı.
- `output/first-25-demos/` içindeki beş JPEG ve og-overview.jpg üretildi. Koordinatör panoyu gerçekten açıp gerçek marka üst/alt satırları, taşma/kesilme ve doğru beş işletme açısından gözle kabul etti. WhatsApp OG kartı kontrolü yapılmadı; bu gerçek gönderim aşamasının kapısıdır.
- Başarılı yerel kontrol sonrası her AL Slug/gerçek hücre adresi tekrar doğrulanarak yalnız E64:F68 (10hücre) `Yerelde hazır` ve kendi localhost bağlantısıyla güncellendi. E filtresi Yayında+Yerelde hazır olarak geri kuruldu;35/690 görünür. Final ihrac `10c4af60-d604-40c3-b9a5-64ea8b7451cc`; üretici canonical snapshot/importmetadata'yı buna eşitleyecek ve kontrolcü18toplam yetkili hücreyi doğrulayacak.
- [25 işletmelik seçki](../../../../sales/2026-12-11-ilk-25.json) gerçek Kimlik/Slug, ad, ilçe, hazırlık grubu, yerel/canlı demo adresi ve Gönderilmedi durumuyla kaydedildi. İlk20yayında+yeni5yerelde; hiçbir gerçek gönderim zamanı veya yanıt uydurulmadı. Yeni5 yayınlanmadı;25hedefi gerçekleşmiş gönderim sayılmaz.

## Kapanış ve Git teslimi

- Bağımsız son kabul PASS:35 benzersiz manifest kaydı, eski30 studios/contactChecks sıra ve değerleri aynı; yeni5 proof kimlik/telefon/adres/Maps eşleşmesi doğru.35 demo izolasyon/noindex/OG/KVKK ve8guard geçti. Eski3270 statik dosya ve30aktifOG birebir; eski30JS yalnız yerel origin dönüşümüyle aynı. İlgisiz veri/kod/tema değişikliği yok.
- Final Sheet başlangıca göre yalnız18yetkiliİşletmelerhücresi değiştirdi:3adres+5kontrolnotu+10demoalanı. Takip yalnız B8 hesap önbelleği0→5;16formül aynı,hata0. İlk10gönderim ve bütün izin/yanıt/tarih/diğer alanlar korundu. Final snapshot SHA256 `201c6c7009588e518d34989dc935f2189c9ecd7432c40b81efffac06b44c7f38`;canonical aktarım690kayıt/565taslak/562cep. Son aktarımın normalized public verisi kabul edilen build girdisiyle aynı.
- Kaynak manifest,README,katalog/taslak metadata'sı,Sheets protokolü ve işaretçi `414caaf` ile Agens Local main'e commit/pushlandı; fetchsonrası yerel/uzak0/0. Başlangıçtaki AGENTS ve eski kayıt değişiklikleri korunarak kapsam dışında bırakıldı. Studio protokolü, seçki ve bu ana kayıt yerel çalışma alanında güncel; önceki eşzamanlı kısa mesaj ve uygulama değişiklikleri korundu.
- **Durum** · İstenen25işletmelik seçim,5yeni yerelweb/OG,iki protokol ve tekhatırlatma tamamlandı.25kaydı final seçkide Gönderilmedi,ilk20Yayında/yeni5Yereldehazır. Gerçek işletmeye veya kullanıcıya bu tur WhatsApp/PDF gönderimi yok; yeni5üretim yayını yok. Sonraki ayrı adım yeni5demoyu canlıya almak; gerçek gönderim talimatı geldiğinde OGkapısı ve güncel ana tablo kontrolü devam eder.7/30gün gerçekT0ile başlar. **Süre** · bilinmiyor.

## Yeni talimat: beş demonun canlıya alınması

- **Talep ve yetki** · Togay yeni5demonun canlıya alınmasını ve25işletmenin linklerinin gönderime hazırlanmasını açıkça istedi; şu an hiç kimseye mesaj gönderilmeyecek. Önceki yerel hazırlık sınırı bu yeni yayın talimatıyla genişledi; müşteri iletişimi yetkisi verilmedi.
- **Başlangıç** · AnaSheet CUA üzerinden yeniden açılıp taze `86a3a8b0-914b-4af9-9703-d87aeec345c3.xlsx` ihracı alındı; UI35/690görünümü koruyor. Güncel source main/upstream0/0; mevcut Studio/Local kişisel kirli dosyaları korunuyor. Mevcut hostingworktree `/Users/togay/.codex/worktrees/agens-local-demos/studio` kullanılacak.
- **İş bölümü** · Chief üretici `bes_demo`: güncel kaynaktan35HTTPSbuild, yalnız demo payload/manifest hazırlığı ve testler. `bagimsiz_kontrol`: saltokunur üretimkoruması,25hedef/35demo canlı kabulü veSheetfarkdoğrulama. Koordinatör: gerçekdeploy,tekSheetyazıcısı,seçki/protokol/kayıtveGitentegrasyonu. YeniGoal bu kabul ölçütleriyle açıldı.
- **Yayın güveni** · Ana site rebuildedilmeyecek. Önce güncelNetlify üretimdosyalistesi/anaHTMLhash alınır; demo dışı payloadboyut/hash eşleşmeden deploy yapılmaz. Önceki30demo HTTPSbuild dosyaları korunur; yalnız beş yeni demo ve allowlist genişler.
- **Durum** · Devam ediyor; canlıkanıt alınmadan SheetYayında veya genelHTTPSlink yazılmaz. WhatsApp,PDF,testvehatırlatmagönderimi yok. **Süre** · bilinmiyor.

### Yayın öncesi veri ve koruma kontrolü

- Taze86a3ihracı önceki10c4ile semantikolarak aynı:690kayıt,5yerel/30yayında/10gönderim,16formül. Yeni35HTTPSbuild bu kaynaktan üretildi. Önceki30demonun3360dosyası eskihostingmanifestiyle boyut/SHA256 düzeyinde birebir; eski20hedeflink/OG/telefon/adres verisi değişmedi.
- GüncelNetlify üretimi `6b1abf47664ebf8d1fbda3db` ready;3476dosya listesi alındı.109demo dışı publicdosya mevcut dist ile byte/SHA1/size eşleşiyor. API'deki4Netlifyinternal/config kaydı statikpublishten ayrı tutuldu. Dist'teki11eski geliştirmeartığı yayınpaketi dışına yedeklenecek; finalexactpayloadkontrolünden önce GO verilmedi.
- Ana sitenin TR/ENana veTR/ENvalidate dörtHTTPSyanıtı200 veSHA256/bytes kayıtları `/tmp/agens-first25-publish/agency-before.json` içinde alındı. Diğer kanıtlar aynı klasörde `site-before.json`, `files-before.json`, `source-fresh-check.json`, `non-demo-check.json`.
- İşlem yayınhazırlığı aşamasında; gerçekdeployveSheetYayında değişikliği henüz yapılmadı. Koordinatör finalpaket ve bağımsızGO sonrasında mevcutCLIauthile yetkiliyayını gerçekleştirecek.

### Gerçek üretim yayını

- Bağımsız yayınöncesi GO:109publicdemo-dışı dosya SHA1/size eşit,extra0;35demo/3923allowlist. İlk11fazla alarmı macOS case-insensitive yolaliaslarından kaynaklanıyordu; orijinalbyte'lar korundu, gerçekfazlapayload yok. netlify.toml/functions/edge/scripts/shared a3eb4c8yayınkaynağıylabyteaynı.
- Koordinatör deployöncesi getSite ile üretimin hâlâ6b1abf47664ebf8d1fbda3db/ready olduğunu doğruladı; yeniCLIproductiondeploy `6b1bb47fb593d0f0600a9a2c` exit0 ile tamamlandı. Komut no-build+skip-functions-cache ile mevcutizolehostingdist'i kullandı; ana site rebuildedilmedi. Sonuç `/tmp/agens-first25-publish/deploy.json`, songetSite/SiteFiles `site-after.json`/`files-after.json` içinde.
- CanlıtamHTTPasset/meta/OG/kontakt/25hedefkabulü kontrolcüde,beşyeniHTTPSsayfanınCUAmobilgözlemi koordinatörde devam ediyor. Sheet ve seçki canlıkanıttan sonra güncellenecek. YayınWhatsAppvePDFgönderimi sayılmaz; bu tur mesaj yok.

### Canlı kabul ve ana tablo güncellemesi

- SongetSite gerçekproductionid6b1bb47fb593d0f0600a9a2c/ready ve11Aralık2026 11:30İstanbul yayınını doğruladı. Koordinatör agency-before/after karşılaştırmasında4/4anaHTMLHTTPSyanıtı byte/SHA256/statü/finalURL eşit buldu;ana sitekorundu.
- Bağımsız35canlıHTML/OG/noindex/canonical,35OG1200×630vebeklenenSHA,35JSdoğrutelefon/tamadres/Maps/diğer34telefonizolasyonu,35KVKK ve25hedefHTTPS200 geçti. CanlıSiteFiles4036;109demo-dışı publicpayloadveeski30'un3360dosyası eskiüretimleaynı. Kanıt `live-metadata-check.json`;tamassetHTTPsuite sonadımı devam ediyor.
- Koordinatör yeni5gerçekHTTPSsayfayı375pxCUAile açtı:doğruheader,tekdoğruWhatsApphedefi,heroloaded=true,loading=false,scrollWidth375 tümündegeçti;Lockgörselgözlemi yapıldı,viewport sıfırlandı. Hiçbiriletişimlinkinetıklanmadı.
- Gerçekcanlıkabulden sonraALSlug/hedefE:Fhücreadresikontrolüyle yalnız5satırdemoalanları Yayında+canonicalHTTPSolarakdeğiştirildi;herFdeğeri geriokundu. FinaltazeSheetihracı `f91ce7c9-008c-49fe-b2e4-ae8d4d26b75e`;bağımsızhücre/formülkontrolüvesourcecanonicalimporttakibi yapılıyor. Gönderim/izin/yanıt/tarihalanlarınayazılmadı.
- `docs/sales/2026-12-11-ilk-25.json` günceltablodan25/25Yayında+HTTPS+Gönderilmediolarakdoğrulanıpgüncellendi;sendAuthorizedNow=false,firstSentAt=nullkorundu. WhatsAppprotokolüstbilgisi35yayında/25gönderilmemişseçkiileeşitlendi;7/30günT0kuralıve18Aralıkhatırlatmasıdeğişmedi.

### Yayın sonrası kaynak senkronu

- Bağımsız finalSheetkabulü PASS:86a3→f91ce7 yalnızE64:F68=10İşletmelerhücresi veTakipB8(5→0)/B9(30→35) hesapönbelleği.16formül,690kimlikve diğer tümkaynak/iletişim/izin/gönderim/tarih/yanıthücreleri korundu. Kanıt `final-sheet-independent-check.json`.
- FinalcanonicalsnapshotSHA256 `a48670e6fe877360c29b2bfb501a29a5b96649c4438ca1635c7d07c450f768c6`;importer690kayıt/565taslak/562cep.690normalizedpublicveri sonHTTPSbuildgirdisiyleaynı;rawfarkyalnız10demotakipalanıvesourcehashmetadata.13importertesti,35manifest/contactproofguard ve diffcheckgeçti;yenidenbuildgerekmedi. SourceREADME35yayında/25gönderilmedi veHTTPS35komutunagüncellendi.
- Kaynak vehostingScopedGit teslimi hazırlanıyor;tam3923assetHTTPSsuite sonrası sonkabul/kayıtkapanışı yapılacak. Tüm25hedefingönderimdurumuGönderilmedi;ilk10eski gönderimkorunuyor.

### Son yayın kabulü ve teslim

- Bağımsız sonkabul GO;25hedeflinkcanlı,35ana/KVKK/meta/OG/kontakt/izolasyon veactual404/405/HEAD/302guardlarıPASS. Ana4HTML,109demo-dışıpublicdosyaveeski30'un3360dosyası korundu. FinalSheet16formülvehumaniletişimgeçmişi korunmuş;yalnızyetkili10E/Fdeğişti.
- Ağ kontrolünün sınırı:orijinaltamHTTPscript20saniyelikistekzaman aşımındatamamlanamadı;ürün/hashhatasıgözlenmedi. Sonrakiölçülüpcheckpointalınanaudit2250gerçekassetURLGET/SHAbaşarısı ve151uniqueSHAiçeriyordu. Yalnızkalan28benzersiziçeriğin6paralel/30sn/retry3kontrolüPASS;toplam2278gerçekassetpathGET,179/179benzersiziçerikSHA256doğrulandı.3852HTMLdışıassetURL'sininhepsineGETyapıldığıiddiaedilmez. Ayrıca4032publicdosyanıntamamıNetlifyAPIpath/SHA1/sizeilebirebireşleşti(4generatedinternalhariç). Kanıtlar `live-check.log`, `live-assets-checkpoint.json`, `live-assets-unique-content-check.json`, `api-public-path-independent-check.json`, `live-final-guards.json`.
- Kaynaksenkronu/README `32c60ab` ileAgensLocalmain'epushlandı;fark0/0. Hosting35payload/manifest/README `1ca14ca`,Studiomainentegrasyonu `88b9381` ilepushlandı;mainvehostingremotefarkı0/0. BağlıNetlifyGitCD'nin manueldoğrulanmışyayını yenidenbuildiledeğiştirmemesi için yalnızbucommitlerde[skipnetlify]kullanıldı;kalıcıayarveyaCIkorumasıdeğişmedi. Dayanak [Netlify deploy skipping](https://docs.netlify.com/deploy/manage-deploys/manage-deploys-overview/). GitpushsonrasıgetSite aynı6b1bb47fb593d0f0600a9a2c/readyüretiminikorudu.
- **Sonuç** · Yeni5demo yayında;bugünkü25seçkinintamamıdoğrulanmışcanonicalHTTPSbağlantılarıylahazırveGönderilmedi. AnaSheet,yerelseçki,sourcekatalogveişkaydıgüncel. WhatsAppprotokolünün35üstbilgisiyereldegüncel;öncekieşzamanlıkısamesajveuygulamadeğişikliklerikorundu. Bu turhiçkimseyeWhatsApp/PDF/testmesajıgönderilmedi.7/30günT0başlamadı,18Aralıkyalnızkullanıcıhatırlatmasıdeğişmedi. Yetkilendirilmişyayınvebağlantıhazırlığında açıkişkalmadı;sonrakiadım kullanıcınınayrıgönderimtalimatıdır. **Süre** · kullanıcıyaaitfiilisürebilinmiyor.
