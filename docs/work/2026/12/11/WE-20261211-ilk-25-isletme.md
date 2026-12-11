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

## Yeni talimat: ilk beş işletmeye gönderim

- **Talep ve yetki** · Togay hazırlanan25işletmenin5'ine gönderim yapılmasını ve her gönderimden sonra kontrollerin protokole eklenmesini açıkça istedi. Sınır yalnız5ilkdemo mesajıdır;diğer20işletme,PDFve takip mesajı kapsam dışıdır.
- **Seçim** · Seçki sırasındaki ilk5:Heda,Art’y,NewBody,Çağlar,Only. GüncelSheet `855f34dd-a64c-4bf8-be93-944ff32fa3b1.xlsx` ihracı alındı. Koordinatör ilk5'in Yayında/kendiHTTPSURL/Gönderilmedi/boştarih/boşyanıt olduğunu kontrol etti;bağımsızkabul sürüyor. WhatsApp09:58Heda örneğinin kullanıcıtesttelefonuna gönderildiği UI'da görüldü,işletmeye yapılmış mesaj sayılmadı.
- **İş bölümü** · Chiefaltında takip_protokolu yalnız iki protokolün her gönderim sonrası kontrol sırasını netleştiriyor. bagimsiz_kontrol yalnız kaynak ve finalhücre/kanıt kabulü yapıyor. Koordinatör tek WhatsApp/Sheets yazıcısı;hermesajöncesi doğrualıcı+OGkapısı,hermesajsonrasıgerçekbalon+demo+Mapstelefoneşleşmesi ve hemen kayıt tamamlanmadan sonraki alıcıya geçmiyor.
- **Durum** · Gönderim hazırlığı;henüz5yeniişletmeden hiçbirine mesaj gönderilmedi. Mevcut10gerçekişletmegönderimi korunur. Kanıt girdileri `/tmp/agens-first5-send/selected.json`. **Süre** · bilinmiyor.

### 1/5 — Heda Pilates Stüdyo

- 11 Aralık2026 **11:44 İstanbul**: `905393256305` alıcısının boş geçmişi ve gerçek telefon başlığı görüldü. Onaylı kısa ilk mesaj kendi uzun demo URL'siyle hazırlandı; göndermeden önce Heda/Pilates Stüdyo görseli,Yenimahalle başlığı ve demo alan adı screenshot+AX ile doğrulandı. Bir kez gönderildi;doğru görüşmede11:44Gönderildi,sonra **Teslim edildi** görüldü. Okundu/yanıt iddiası yok.
- Gönderimden hemen sonra mesajdaki tamURL yeniden açıldı;doğruHeda header,ana ekranloading=falseve tekWAhedefi905393256305 görüldü. KendiMapsftid0x14d349a3fa9f97c3:0x947b7ea432847995 güncelUI Hedaadı,Demetlale407CadNo4/Badresive05393256305telefonunu doğruladı. Maps=Sheet=WAalıcı=demoWA eşitliği geçti.
- Sonraki işletmeye geçmeden AL18Slug/hedefhücrekontrolüyle yalnızG18Gönderildi,I18gerçekT0veM18kontrolnotu yazıldı. NottaT0/mesajsürümü,18Aralık11:44yedigünve10Ocak202711:44otuzgün sınırı,teslimdurumuveotomatikmesajyasağı var. H/Jveaksiyonalanlarıdeğişmedi. AraSheetihracı `947731de-635a-4bcc-95ec-3c14ca316e39.xlsx`.
- Protokolalt işi iki dosyada hergönderimsonrakontrol→hemenkayıt→sonrakialıcı sırasını tamamladı;OGönkapısıkorundu. Bağımsız ilk5freshGO alınmıştı. Devamkapsamı kalan4ilkmesaj;PDFveyatekrargönderim yok.

### 2/5 — Art’y Pilates Stüdyo

- **11:47 İstanbul**:905462160142 tamtelefonaraması @Nilayartypilates hesabını buldu;Kişibilgisi profilindeNilay-Art’yPilatesStüdyoadıve+905462160142 telefonugerçekten görüldü. Geçmişteinsanmesajıyoktu,yalnızşifrelemeveMetaAI/işletmehizmeti bilgilendirmelerivardı. Onaylımetin/kenditamURL,doğruArt’y/PilatesStüdyo görseli/Çankayabaşlığı karttagözlendiktensonrabirkezgönderildi. Doğruyenibalon11:47Gönderildi→**Teslimedildi**;Okunduveyagerçekmüşteriyanıtıiddiasıyok.
- HemenaynıtamURLyenidenaçıldı:doğruArt’yheader,ÖnCebeciDedeEfendiCd1/Ctamadres,loading=falsevetekWA905462160142. KendiMapsftid0x14d34f25f032b7fb:0x683267065914ff6e güncelUIaynıadı/adresi/05462160142telefonunugösterdi. Dörttelefontarafıeşit.
- SonrakialıcıöncesiAL21Slugveherhücreadresi doğrulanarak yalnızG21,I21=2026-12-1111:47,M21T0/sürüm/7-30gün/profil/OG/sonrakikontrolnotuyazıldı. H/J/K/Lkorundu. AraSheetihracı`a5400526-e50b-4020-8a01-84862756899f.xlsx`. BağımsızHeda1/5kabulü3hücre/16formülkorumageçti. Kalan3ilkmesaj.

### 3/5 — New Body Pilates Studio

- **11:49 İstanbul**:tam905334518500aramasıvekompozermesajhedefiaynınumarayıgösterdi;profildeNewBodyPilatesadıve+905334518500gerçekokundu. Geçmişinsanmesajıyok,yalnızMetaAI/işletmebilgilendirmeleri. OGilkandaeksikti;görselliNewBody/PilatesStudio/Çankayakartıyüklenipgözledoğrulanana kadarGönder'ebasılmadı. Sonrabirkezgönderildi;11:49Gönderildi→**Teslimedildi**kanıtıgörüldü.
- GönderimöncesiprofiladresindeNo31D:a/06610ayrıntısı görüldüğüiçinMaps güncelkaynakayrıcaaçıldı:NewBodyadı,aynı05334518500telefonuveSancakCiddeCdNo31/B06550adresigöründü. Aynıdoğrulanmışişletmevebenzersiztelefon olduğundan kullanıcıyetkisiylemesajgönderildi;profiladresiMaps/Sheetkaynağıyerinegeçirilmedi,farkeskiolduğutahminedilmedi.
- GönderimdensonragerçekdemoURLyenidenaçıldı:NewBodyheader,doğruMaps/Sheetileaynıtamadres,loading=falsevetekWA905334518500. AynıMapsftid0x14d3455a3c6962bd:0x628fbea5133fe1fe yenilenipgüncelad/adres/telefontekrarokundu;Maps=Sheet=alıcı=demoWAeşitliğigeçti.
- AL27SlugvehedefhücrekontrolüyleG27/I27/M27hemenyazıldı;M27T0/sürüm/18Aralık11:49ve10Ocak11:49pencereleri/Teslimedildi/OG/sonrakikontrolveprofiladresfarkınıtaşıyor. H/J/K/Lvesiteadresideğişmedi. AraSheet`fe6ad49e-9f10-4b50-8aff-1d97513af900.xlsx`. Kalan2ilkmesaj. Profiladresayrıntısımüşteriteyidigerektirennotolaraksaklandı;ayrımesajgönderilmedi.

### 4/5 — Çağlar Pilates Studio

- **11:51 İstanbul**:tam905462648299araması,gerçektelefonbaşlığı/kompozervedahaönceinsanmesajıolmayan geçmiş doğrulandı. Onaylımetin/kenditamURL,Çağlar/PilatesStudio görseli/Keçiörenbaşlığı screenshotilegörüldükten sonra bir kez gönderildi.11:51Gönderildi→**Teslimedildi**;yanıt/Okunduvarsayılmadı.
- HemenaynıtamURLyenidenaçıldı:Çağlarheader,BağlarbaşıGelenDostSkNo20tamadres,loading=falsevetekWA905462648299. KendiMapsftid0x14d34d0881379505:0x48e81a67771bb8f3 güncelUIÇağlarPilatesStudıoaynıadres/05462648299telefonunu doğruladı. Dörttelefontarafıeşit.
- SonrakialıcıöncesiAL35Slugveherhücreadresi kontrolüyle yalnızG35/I35/M35gerçekT0/sürüm/7-30gün/OG/postchecknotuyazıldı. Diğeralanlarkorundu. AraSheet`70f528f7-1a1c-4490-ace8-da07a5c2ee82.xlsx`. Kalan1ilkmesajOnly;kapsam5'iasmayacak.

### 5/5 — Only Pilates Studio

- CanonicalOnlyURLilkWhatsAppdenemesindegörselsiz/genelalankartıverdi;bu taslak gönderilmedi. CanlıOnlymetadata'sındadoğruÇankayabaşlığıveog-46614eb085b5c74f46b1.jpgvarlığı görüldü. URLyenideneklemeyetmediğinde taslakgerçektenboşaltıldı;protokolünizinverdiğiaynıuzunadres `?v=20261211` sürümüyledoğruOnly/PilatesStudio görseli/Çankayabaşlığı screenshotile doğrulandı. Nealtyapı/yayınyadasiteverisideğiştirildi,nedeönizlemesizgönderim yapıldı.
- **11:55 İstanbul**:tam905013541894telefonaraması,profil/kompozernumarasıveboşinsanmesajgeçmişi görüldü. Onaylımetinkendibağlantısıyla**birkez**gönderildi;11:55Gönderildi→**Teslimedildi**görüldü. GönderilentamURL`https://demo.agensstudio.com/pilates/only-pilates-studio-cankaya-a1d95bddc7/?v=20261211`.
- Hemenbumesajdakiyüzdeyüzaynıquery'liURLyenidenaçıldı:Onlyheader,CumhuriyetİnkılapSkNo2/1tamadres,loading=falsevetekWA905013541894. KendiMapsftid0x14d34f5ca55ce525:0xc8317b34cff17533 güncelUIONLYPİLATESSTUDİOadı/aynıadres/05013541894telefonunugösterdi. Dörttelefon tarafi eşit.
- AL36Slug/hedefhücrekanıtıylayalnızG36/I36/M36yazıldı;M36gerçekT0/sürüm/18Aralık11:55ve10Ocak11:55pencereleri/gerçeksentURL/cacheçözümü/OG/postcheckkanıtıtaşıyor. CanonicaldemoF36değişmedi. FinalSheetihracı`f4bb6082-77b8-4c4c-ad7b-c25a7dc39737.xlsx`. Yetkili5/5mesajtamamlandı;diğer20yeyadaPDF/takipmesajıgönderilmedi. Sonveri/7günhatırlatma/Gitkapanışkontrolüsürüyor.

### Beşlik gönderim sonrası toplu veri kontrolü ve hatırlatma

- Bağımsız855f→f4bbSheetkabulüPASS:yalnız5satırG/I/M=15yetkilihücre,diğer685satırveHizin/Jyanıt/KL/canonicalE-Fkorundu. TakipB10Gönderilmedi552→547,B11Gönderildi10→15hesapönbelleği;16formülbirebir,hata0. Seçki5Gönderildi/20Gönderilmedi;ilk10eskiişletmegönderimikorundu. Gönderildi/Teslimedildi/Okunduayrımıkanıtuyumlu;yalnızTeslimedildigörüldü,yanıtveödemeuydurulmadı.
- YerelseçkiJSONgerçek5T0ileeşitlendi;WhatsAppUIyalnızdakikagösterdiğindenfirstSentAtPrecision=minuteeklendi. firstSentAtdeğerlerininsaniye00kısmıbukayıthassasiyetiniyansıtır,gerçekzamanınsaniyesigörüldüiddiasıyok. OnlysentDemoUrlquery'li,canonicaldemoURLaynı;20işletmeninnullT0veGönderilmedidurumukorundu. sendAuthorizedNow=false,beşlikyetkitamamlandı.
- Mevcut7günhatırlatma `3d9259b9-5d9a-4bcf-b054-79bfe33e06fc` yeniotomasyonoluşturmadan18Aralık2026 **12:00 Europe/Istanbul** saatine güncellendi. SonT011:55'in7tamgünüdolmuşolur. Update/viewveyereltomlACTIVE/COUNT1/12saatidoğrulandı. Yalnızkullanıcıyabildirim;WhatsApp/PDF/e-postaveSheetyazımıyasağıkorundu. Daha geçgönderimlervarsaonlarınkendiT0penceresikontrol edilir.
- İki protokolde hergönderimsonrasıtekakıšaçık:gerçekWAbalonu/durum/alıcı→tamURL→Maps/Sheet/alıcı/demoWAeşleşmesi→aynıkaydıhemenyaz→sonrakialıcı;hata/belirsizlikteotomatikresendyerinedur. ÖnOGkapısıvekalıcıhazırla=yayınkuralıkorundu. Sourcekatalog/READMEsenkronuveGitkapanışısürüyor;uygulama/build/yayınişlemigerekmez.

### Son gönderim kabulü

- Sonnotdüzeltmesi:protokolNot'tatamURLgerektirdiğindenM18/M21/M27/M35öncekideğerlerikorunupyalnızsonunaGönderilenTAMURL+kendiFcanonicaladresieklendi. M36sorguluURLkanıtıveNewBodyprofiladresfarkıkorundu. SonSheet`717af1e3-74b7-4739-8aa8-e9eff9f0fa4e.xlsx`,SHA256`c16caf5d30d218e2cc324a44c986f934f6b053511eff5c31490e2a8777cda395`.
- BağımsızsonGO:başlangıca göreyalnız15G/I/Mhücresi,TakipB10/B11beklenen5gönderimhesabı;16formül,Hizin,Jyanıt,KL,tümcanonicalE-Fvediğer685kayıtbirebirkorundu. Son4Mdeltasıöncekinotprefixlerinitümüylekorudu. SeçkiJSON5sent20unsent,T0dakikahassasiyeti,OnlysentURLve18Aralık12tekhatırlatmasıuyumlu. Yanıtveödemeuydurulmadı.
- Sourcecanonicalsnapshot/import690kayıt/565taslak/562cep sonSHAileeşitlendi;690normalizedpublicişletmeverisideğişmedi.13importertestigeçti;son4not/hashesmetadataaktarımındaaynıtestgereksiztekrarlanmadı. READMEgüncel35yayında/15gerçekişletmegönderimi/buseçki5sent20bekliyor. İki diffcheckgeçti. Buildveyayındeğişmedi;kimseyeekPDF/takip/testveyatekrarmesajgönderilmedi.
- **Durum** · Kullanıcınınyetkilendirdiği5ilkmesajvehersendsonrasıkontrol/kayıttamamlandı. HerbirindeTeslimedildigörüldü;Okunduveyamüşteriyanıtıiddiasıyok. Kalan20içingönderimtalimatıbeklenir. NewBodyikincilWhatsAppprofiladresayrıntısıteyidiiçinaçıknotolarakkalır;Mapssource/demo/alıcıtelefoneşleşmesidoğru. Yalnızkapsamdaki protokol/mesajsürümü/seçki/kayıt/katalog/READMEdeğişiklikleriscopedGitileteslimedilir. **Süre** · kullanıcıyaaitfiilisürebilinmiyor.

## Yeni talimat: kalan yirmiden on işletmeye gönderim

- **Talep ve yetki** · Togay kalan20işletmenin10'una ilk mesaj gönderilmesini açıkça istedi. Kalanliste sırasındaki6–15numaralı Bedformer,Step,Eva,Hera,PSP’lates,E306,PilatesTown,RolFit,HKveBilgen seçildi. Önceki5vebaşka10alıcıtekrar/hedefdışıkalır;PDF,takipvefazladanmesajyok.
- **Başlangıç** · GüncelSheetCUAihracı`d97f31a2-dfeb-48f4-b4d2-83783e6acaa6.xlsx`;10hedefYayında/kendiIdSlugHTTPS/Gönderilmedi/boştarihveyanıt. Gerçekönceki15gönderimkorunur. Kanıt`/tmp/agens-next10-send/selected.json`;bağımsızilkGObekleniyor.
- **Akış** · ChiefkapsamındakoordinatörtekWA/Sheetyazıcısı,bagimsiz_kontrolsaltokunurverikabulü. Heralıcıdaöncealıcı/geçmiş/OGgörselkapısı,tekSend,sonraaynıTAMURL+MapsUI+4telefoneşleşmesi+G/I/Mhemenkayıt;kontrolbitmedensonrakinageçilmez. T0gerçekWAdakikası,7/30günsınırlarınotta. Durumbekleyen/başarısızsagönderildidenmez,otomatikresendyok.
- **Durum** · Yeni10'dagönderimhenüzyok;hazırlıksürüyor. Bu10'unT0larıilk5'tensonraolacağıiçinmevcut7günhatırlatmasınınsaatiuygunşekildeyenideneşitlenecek. **Süre** · bilinmiyor.

### Yeni grubun 1/10 gönderimi — Bedformer

- Bağımsız başlangıç GO: on hedefin kimliği/telefonu tekil, önceki15 dışında; 690 kaydın 15'i gönderilmiş. 13:45 İstanbul Bedformer +905525264321 boş geçmiş/doğru numara ve gerçek logo+reformer OG kartı sonrası bir kez gönderildi. Gerçek balon durumu Gönderildi; Teslim edildi/Okundu varsayılmadı.
- Aynı tam canonical URL yeniden açıldı, Bedformer başlığı/Kızılay Sümer-2 No27 D:B adresi/loading=false/tek wa.me +905525264321; kendi Maps ftid güncel adı/adresi/telefonu eşleşti. Dört telefon eşit. AL37 slug ve hücre adresleriyle G37/I37/M37 hemen yazıldı; 18Aralık13:45/10Ocak13:45 ve otomatik takip yasağı kayıtlı. Snapshot b0208a3d-a6a3-4dea-9a84-27685439fd89.xlsx. Sonraki alıcıya henüz geçilmedi.

### Yeni grubun 2/10 gönderimi — Step Pilates

- 13:46 İstanbul +905056494808 doğru alıcı/boş geçmiş, Step adını taşıyan logo+reformer OG kartı ardından tek gönderim. Gerçek balonda 13:46 Gönderildi; teslim/okunma varsayılmadı.
- Gönderilen canonical tam URL açıldı; Step başlık/Barbaros Güniz No33/2 tam adres/loading=false/tek wa.me aynı telefon. Kendi Maps güncel isim/adres/05056494808 doğrulandı. AL38 slug teyidi ardından yalnız G38/I38/M38 hemen yazıldı. 7/30 gün sınırları18Aralık13:46/10Ocak13:46. Ara snapshot34937ae0-747f-4acc-b3a5-a3008620f0ce.xlsx; kalan8yetkili gönderim.

### Yeni grubun 3/10 gönderimi — Eva

- 13:48 İstanbul +905058838806 boş geçmiş/doğru alıcı ve gerçek Eva OG görsel+başlık sonrası tek gönderim; gerçek balonda Teslim edildi görüldü. Aynı tam URL Eva başlığını/Barbaros Büyükelçi20/3 adresini/tek WA905058838806/loading=false gösterdi. Kendi Maps ismi/tam adresi/05058838806 aynı. AL41 teyidiyle G41/I41/M41 hemen işlendi;18Aralık13:48/10Ocak13:48. Snapshot18035f90-b83c-4a17-8bd3-a0f0827c74c3.xlsx; kalan7.
- İlk2araSheet bağımsız PASS: yalnız altı yetkili hücre ve hesap önbelleği,16formül ve diğer688kayıt aynı. Bedformer13:46'da liste önizlemesinde teşekkür yanıtı göründü; fiyat ilgisi sayılmadı, içeriği gönderim grubu sonrasında ayrıca okunup kaydedilecek, yanıt mesajı gönderilmeyecek.

### Yeni grubun 4/10 gönderimi — Hera

- 13:49 İstanbul +905069301261 doğru alıcı/boş geçmiş ve Hera OG görsel+Etimesgut başlık sonrası tek gönderim; gerçek Teslim edildi balonu. Aynı tam canonical URL Hera başlık/Yeşilova4019 Bayındır2/19 adres/tekWA905069301261/loading=false; kendi Maps tam isim/adres/05069301261 aynı. AL45 slug doğrulandı, yalnız G45/I45/M45 hemen kaydedildi.18Aralık13:49/10Ocak13:49. Snapshotd6103d38-038a-4086-a203-f3810c2b9433.xlsx;kalan6.

### Yeni grubun 5/10 gönderimi — PS P’lates

- 13:50 İstanbul +905350601530 doğru numara/boş geçmiş ve PS P’lates OG başlık/görseli sonrası bir kez gönderildi; Teslim edildi. Aynı tam URL PS başlık/Ön Cebeci Umut11/a adresi/tekWA905350601530/loading=false; kendi Maps adı/tam adres/05350601530 aynı. AL50 slug doğrulandı, G50/I50/M50 hemen işlendi;18Aralık13:50/10Ocak13:50. Snapshot3ea1da09-3512-4d2c-9e64-511b9f95e97a.xlsx;kalan5.
- Eva/Hera bağımsız araPASS: yalnız6yeniGIM hücre/toplam12,16formül/öncekiler/diğer kayıtlar korundu.

### Yeni grubun 6/10 gönderimi — E306

- 13:51 İstanbul +905076069538 doğru alıcı/boş geçmiş, E306 adlı OG görseli/Yenimahalle başlığı ardından tek gönderim; gerçek Teslim edildi. Aynı tam URL E306 başlık/Faras83 kat4 ofis306 tam adres/loading=false/tekWA905076069538; kendi Maps aynı ad/tam adres/05076069538. AL51 slug kontrolüyle G51/I51/M51 hemen yazıldı;18Aralık13:51/10Ocak13:51. Snapshotd7bfba80-7fd2-436b-9049-7bd5f3354980.xlsx;yetkili kalan4.

### Yeni grubun 7/10 gönderimi — Pilates Town

- 13:53 İstanbul +905427494013 doğru alıcı/boş geçmiş ve Pilates Town OG ad/görseli sonrası tek gönderim; Teslim edildi. Gönderilen aynı tam URL Town başlık/TurgutÖzal2177 Akkent6No125 tam adres/loading=false/tekWA905427494013; kendi Maps aynı ad/adres/05427494013. AL53 slug kontrolü ve G53/I53/M53 hemen kayıt tamam;18Aralık13:53/10Ocak13:53. Snapshot5cff276c-e5c9-4b71-be96-8d07a56d34de.xlsx;kalan3.
- PS/E306 bağımsız araPASS: yalnız6yeni GIM/toplam18,16formül ve diğer kayıtlar aynı.

### Yeni grubun 8/10 gönderimi — Rol Fit

- Tam905539802108 aramasında WhatsApp @rolfitpilates için açıkça “Bu numarayla eşleşiyor” gösterdi. Profil açıldı, telefon gizli; protokolün açık numara eşleşmesi yolu kullanıldı ve notta belirtildi. Boş insan geçmişi/doğru hedef/gerçek RolFit OG kartı sonrası 13:54 İstanbul bir kez gönderildi; gerçek Teslim edildi.
- Aynı tam URL RolFit başlık/TurgutÖzal2167 Akkent no3A daire20 adres/loading=false/tekWA905539802108; kendi Maps ROL FİT PİLATES adı/tam adres/05539802108 aynı. AL54 slug ve her hücre kontrolüyle G54/I54/M54 hemen kaydedildi;18Aralık13:54/10Ocak13:54. Snapshot16780b54-1d17-4152-a47d-9cf9e61d8495.xlsx;kalan2.

### Yeni grubun 9/10 gönderimi — HK

- 13:55 İstanbul +905494791983 doğru alıcı/boş geçmiş ve gerçek HK OG kartı sonrası bir kez gönderildi; Teslim edildi. Aynı tam URL HK başlık/Alacaatlı MehmetRifatBörekçi37 tam adres/loading=false/tekWA905494791983; kendi Maps adı/tam adres/05494791983 aynı. AL55 teyidiyle G55/I55/M55 hemen işlendi;18Aralık13:55/10Ocak13:55. Snapshot5fb7407b-d58a-4ef9-89a9-71ab6118fe01.xlsx;kalan1Bilgen.
- Town/RolFit bağımsız araPASS: yalnız6yeniGIM/toplam24,16formül/diğerhücreleraynı;RolFit gizli profil/açık arama eşleşmesi kanıtı doğru ayrılmış.

### Yeni grubun 10/10 gönderimi — Bilgen

- Tam905326329274 aramasında @bilgenpilatestudio “Bu numarayla eşleşiyor” sonucu açık; profil telefon gizli, protokolün numara eşleşmesi yolu not edildi. Boş geçmiş/doğru hedef/gerçek Bilgen OG başlık+görsel sonrası 13:57 İstanbul tek gönderim; Teslim edildi.
- Aynı tam URL Bilgen başlık/YukarıBahçelievler Aşkabat65 D10/4 tam adres/loading=false/tekWA905326329274; kendi Maps isim/tam adres/05326329274 aynı. AL56 slug ve her hücre teyidiyle G56/I56/M56 hemen kaydedildi;18Aralık13:57/10Ocak13:57. Snapshot59704658-7c0f-446e-8a89-3ac034ff7cb5.xlsx. Yetkili10/10 tamam;diğer10/önceki5/PDF/takip yok. Son veri/yanıt/hatırlatma/senkron kontrolü sürüyor.

### Onluk gönderim sonrası kabul ve takip

- Bağımsız10/10SheetPASS: başlangıca yalnız10satırG/I/M=30hücre;Takip537Gönderilmedi/25Gönderildi hesap önbelleği;16formül ve diğer680satır/Hizin/J/KL/canonicalE-F korundu. Bugünküseçki15gönderildi10bekliyor. Sonrakionaalıcı/PDF/takipmesajı yok.
- Bedformer gerçek sohbeti sonradan okundu:13:45ilkbalonu Teslim edildi;13:46gelen “BEDFORMER WELLNESS STUDIO ile iletişime geçtiğiniz için teşekkürler! Size nasıl yardımcı olabiliriz?” standart karşılama. Otomatikliği UI'dan kesin değil;fiyatilgisi/satınalma sayılmadı, yanıt gönderilmedi. EskiM37prefixi birebir korunarak son gözlem/metin eklendi,J37gerçekmetinle yazıldı. Step13:46halenGönderildi;M38korundu. SonSheet e2025c00-2000-405e-9cc0-159327fc6eb2.xlsx.
- SeçkiJSON10gerçekT0/dakikahassasiyeti/sürüm/tamURL/9Teslim1Gönderildi ile eşitlendi;önceki5vekalandiğer10nullT0korundu. sendAuthorizedNow=false,yetki10/10tamam. Protokol güncel35live/25totalsent/seçki15sent10unsentve sayıdanbağımsızhermesajsonrasıkontrol ifadelerine eşitlendi.
- Mevcut3d9259b9-5d9a-4bcf-b054-79bfe33e06fc hatırlatması yeniotomasyon açmadan **18Aralık2026 14:00 Europe/Istanbul** güncellendi;sonT013:57'den7tamgün+3dakika. Toolupdate/viewACTIVEbaşarılı. YalnızTogay'a bu sohbetten bildirim;WhatsApp/PDF/e-posta/Sheetyazımı yok. Fiyat7gün/ödeme30gün bireyselT0pencereleri korundu. Sourceimport/READMEvebağımsızson kabul sürüyor.

### Son onluk kabul ve kaynak senkronu

- Son Sheet e202 SHA256 `be3e51c38c6c3d8eea3b2e01ab5fd67ddd228a69b6061bbd4906a64db67e2153`. Bağımsız karşılaştırma başlangıca31benzersiz İşletmeler hücresi (30G/I/M+J37), yalnızTakipB10/B11önbelleği;16formül/hata0,diğer680satır/önceki15/Hizin/KL/tümcanonicalkaynaklar korundu. M37eski notprefixi korundu. Final JSON/protokol/otomasyon bağımsızGO;ilk5vekalanson10JSONobjectbirebiraynı.
- Local güncel canonical snapshot/import aynı SHA ile690kayıt/565taslak/562cep olarak eşitlendi. 690normalized publicveri0fark;rawyalnız31takipalanı;690catalog/565generatedsourcehashmetadatafinalsnapshotileaynı. README35yayında25totalsent/seçki15sent10unsent. Sayıdanbağımsızprotokolifadesi/pointergüncel.13importertestiveikidiffcheckPASS;build/yayın gerekmedi ve yapılmadı.
- Automationtoml bağımsızACTIVE/COUNT1/18Aralık14:00/currentchat/noexternalmessage/noSheetwrite doğrulandı. Sononmesaj9Teslimedildi/StepGönderildi;Okundu/gerçekfiyattalebi/ödeme iddiası yok. Kullanıcıdan yeni talimat gelmeden kalan10'a gönderim yapılmaz. İş tamam;yalnızkapsamdakiGitkayıtlarınınkapanışı sürüyor. Süre: kullanıcıya aitfiilisüre bilinmiyor.
- Bağımsız kaynak/JSON/protokol/otomasyon sonGO: maddi açık yok. Local scopedcommit `bd46c0c` origin/main'e pushlandı; publicverideğişmeyen570metadata/kayıtdosyası. İlgisiz AGENTSveuntrackedlerkorundu. Studioyalnızprotokol/seçki/buişkaydını commitler;[skip netlify]ilegereksizyayın tetiklenmez. Kalan operasyon işi yok;bundansonrakimüşterimesajı yeni açık talimata bağlıdır.

## Son kalan on işletme için yeni gönderim talimatı

- Kullanıcı kalan10'a ilk mesaj gönderilmesini ve her gönderim sonrası kontrolü açıkça istedi. Chief koordinasyonu: root tek WhatsApp/Sheet yazıcısı, bagimsiz_kontrol salt okunur kabulcü; kaynak senkronu sonra bes_demo'ya devredilecek. Önceki25gerçek işletme gönderimi tekrarlanmaz, PDF/takip/ek mesaj yok.
- FreshSheet1a11f7a1-2655-4b77-b712-54e57cfe1127.xlsx:690kayıt/25sent537unsent128pas. Seçkiorders16–25= C&H,DGM,Mega,Elifİlhan,Merifiz,SRP,Fly,SihirliÇember,TakeCare,Lock;Yayında/kendiHTTPS/unsent/IJboş doğrulandı. Telefon alanı C/Telefon;U/Cep(WhatsApp) bir Evet uygunluk alanıdır,alıcıtelefonuolarakkullanılmaz. Hedefler /tmp/agens-last10-send/selected.json. Henüz yeni gönderim yok; bağımsız GO ve sıralı ön/son kontrollerle ilerlenir.

### Son grubun 1/10 gönderimi — C&H

- Bağımsız başlangıç GO: on hedef kendi kimliği/telefonu/URL'siyle tekil ve önceki25 dışında. C&H tam905515110664 aramasından açıldı, C&H başlığı/telefonlu composer ve insan mesajı olmayan geçmiş görüldü. Meta bilgilendirmeleri müşteri yanıtı sayılmadı. Gerçek C&H OG görsel+başlık sonrası 14:05 İstanbul tek gönderim; gerçek balonda Teslim edildi.
- Aynı tam canonical URL yeniden açıldı: C&H başlığı/YukarıDikmen638No11/A tam adres/loading=false/tekWA905515110664. Kendi Maps C&H adı/tam adres/05515110664 aynı. AL58 slug ve hedef hücre kontrolüyle yalnızG58/I58/M58 hemen kaydedildi;18Aralık14:05/10Ocak14:05 pencereleri. Snapshotee832374-25b0-4304-9f26-1ec19c9ff7c1.xlsx;kalan9.

### Son grubun 2/10 gönderimi — DGM

- DGM tam905315157384 araması/doğru başlık/composer/boş insan geçmişi;gerçekDGM OGbaşlık+görsel sonrası14:06 İstanbul tek gönderim. Gerçek balon Gönderildi;teslim/okunma varsayılmadı. Aynı tam canonicalURL DGMbaşlık/CevizlidereCeyhunAtufKansu153D17adres/loading=false/tekWA905315157384. Kendi Maps aynı ad/tamadres/05315157384. AL59slugveherhücreadreskontrolüyleyalnızG59/I59/M59hemenişlendi;18Aralık14:06/10Ocak14:06. Snapshot3de3d018-9cf9-488a-a042-64cfa9223ecd.xlsx;kalan8.

### Son grubun 3/10 gönderimi — Mega

- Tam905456166045arama/doğru alıcı/boş insan geçmişi ve Mega OGkartı sonrası14:08İstanbul tek mesaj;Teslimedildi. Gönderilen aynı tam URL Mega başlık/Demetgül422No17/B1-21 tamadres/loading=false/tekWA905456166045;kendi Maps aynı ad/adres/05456166045. AL60slugveherhedefhücrekontrolüyleG60/I60/M60hemenkayıt;18Aralık14:08/10Ocak14:08. Snapshotc38e9bd3-fd30-4777-b81a-3ec28438ef1d.xlsx;kalan7. İlk2bağımsızaraPASS:6GIM/16formül/hata0/diğerkayıtlaraynı.

### Son grubun 4/10 gönderimi — Elif İlhan

- Tam905396071939arama/doğru alıcı/boş insan geçmişi ve Elifİlhan OGgörsel+Altındağbaşlık sonrası14:09İstanbul tek gönderim;gerçekGönderildi. Aynı tam URL Elifİlhanbaşlığı/GüneşevlerMehmetAkifErsoy7/A adres/loading=false/tekWA905396071939;kendi Maps aynı ad/tamadres/05396071939. AL62slug/hedefhücrekontrolüyleyalnızG62/I62/M62hemenkaydedildi;18Aralık14:09/10Ocak14:09. Snapshotb826fe27-8732-46a8-a720-c2791f2b46b4.xlsx;kalan6.

### Son grubun 5/10 gönderimi — Merifiz

- Tam905521302303arama/Merifizbaşlık/telefonlucomposer/boşinsangeçmişi ve gerçekMerifizOGkartı ardından14:10İstanbultekSend;Teslimedildi. AynıtamURLMerifizbaşlığı/Taşapınar2901No04/12tamadres/loading=false/tekWA905521302303;kendiMapsaynıad/tamadres/05521302303. AL63slugveherhedefhücre teyidiyleG63/I63/M63hemenyazıldı;18Aralık14:10/10Ocak14:10.
- Aynısohbette14:10gerçekgelen“Merifiz ile iletişime geçtiğiniz için teşekkürler! Size nasıl yardımcı olabiliriz?”M63/J63kaydedildi. Standartkarşılama;otomatikliğikesiniddiaedilmedi,fiyattalebi/satınalma sayılmadı,karşımesajgönderilmedi. SonSnapshot4569e0d0-9080-4813-94af-ec3c154e7ec0.xlsx;kalan5. Mega/Elif bağımsızaraPASS6yeniGIM/16formül/hata0/diğerkayıtlarkorundu.

### Son grubun 6/10 gönderimi — SRP

- Tam905325694635arama/doğrualıcı/boşgeçmiş ve gerçekSRPOGkartı sonrası14:12İstanbultekSend;Teslimedildi. Aynı tamURL SRPbaşlık/Birlik450No39D:C tamadres/loading=false/tekWA905325694635;kendiMaps aynıad/tamadres/05325694635. AL64slugvehedefhücrekontrolüyleG64/I64/M64hemenkayıt;18Aralık14:12/10Ocak14:12. Snapshot6a8aff90-d263-480d-a590-ac11e95d2eb9.xlsx;kalan4.

### Son grubun 7/10 gönderimi — Fly

- Tam905059944806arama/doğrualıcı/boşinsangeçmişi ve gerçekFlyOGkartı sonrası14:13İstanbultekSend;Teslimedildi. Aynı tam URL Flybaşlık/RemziOğuzArıkBüklüm47D6tamadres/loading=false/tekWA905059944806;kendi Maps FlyPilatesTunali/tamadres/05059944806. AL65slugvehedefhücrekontrolüyleG65/I65/M65hemenkayıt;18Aralık14:13/10Ocak14:13. Snapshot1f5b058b-9178-4124-bf3a-eac2095bb995.xlsx;kalan3. Merifiz/SRPbağımsızaraPASS7yenihücre(toplam19)/16formül/hata0/diğerleriaynı.

### Son grubun 8/10 gönderimi — Sihirli Çember

- Tam905365875470aramasında@sihirlicemberpilatesaçık“Bu numarayla eşleşiyor”sonucu;profiltelefonugizli,kontrolsınırınot edildi. Boşinsangeçmişi/doğruhedef/gerçekSihirliÇemberOGkartı sonrası14:14İstanbultekSend;Teslimedildi. Aynı tamURL SihirliÇemberbaşlık/YıldızevlerRabindranathTagore51D29tamadres/loading=false/tekWA905365875470;kendiMaps aynıad/adres/05365875470.
- AL66slugvehedefhücrekontrolüyleyalnızG66/I66/M66hemenkayıt;18Aralık14:14/10Ocak14:14. Snapshotc3ad8f29-d4a4-42f4-8b90-12723421b298.xlsx;kalan2.

### Son grubun 9/10 gönderimi — Take Care

- Tam905322562273arama/doğrualıcı/boşinsangeçmişi ve gerçekTakeCareOGkartı ardından14:16İstanbultekSend;Teslimedildi. AynıtamURLTakeCarebaşlık/BeytepeEnverTürkileri4B D8 tamadres/loading=false/tekWA905322562273;kendiMapsaynıad/tamadres/05322562273. AL67slugvehedefhücrekontrolüyleG67/I67/M67hemenkayıt;18Aralık14:16/10Ocak14:16. Snapshota2bddbcc-7ad9-442a-827d-06e8f2e63a5a.xlsx;kalan1Lock. Fly/SihirlibağımsızaraPASS6yenihücre/toplam25/16formül/hata0/diğerkayıtlarkorundu.

### Son grubun 10/10 gönderimi — Lock

- Tam905414885076arama/pilatesişletmebaşlığı/telefonlucomposer/boşinsangeçmişi ve gerçekLockOGkartı sonrası14:17İstanbultekSend. GerçekbalonGönderildi→Teslimedildi görüldü;çevrimiçi durumuOkundusayılmadı. AynıtamURLLockbaşlık/Ufuktepeİbrikçiler34/Btamadres/loading=false/tekWA905414885076;kendiMapsLockPilatesUfuktepe/tamadres/05414885076.
- AL68slugvehedefhücrekontrolüyleG68/I68/M68hemenkaydedildi;18Aralık14:17/10Ocak14:17. Snapshot922bb1a6-24e5-4a7a-a786-d7ff1b727200.xlsx. Yetkili10/10ilkmesajvehersendsonrasıcheck/kayıttamamlandı. Son10'da8Teslimedildi, DGM/ElifsongözlemGönderildi;diğer25alıcıyatekraryok/PDFvetakipmesajıyok. SonSheetkabul/kaynaksenkronu/hatırlatma/Git kapanışı sürüyor.

### Son seçkinin gönderim kabulü ve hatırlatma

- Bağımsız finalSheetGO:1a11→922btam31benzersizİşletmelerhücresi(30GIM+gerçekMerifizJ63),yalnızTakipB10/B11hesapönbelleği;16formül/hata0,önceki25/diğer680/Hizin/KL/canonicalE-F/diğerJlerkorundu. Toplam35sent527unsent128pas;bugünkü25seçki25sent0unsent. Son10'un8Teslim/DGM-ElifGönderildiayrımıgerçekkanıtlaaynı.
- SeçkiJSONson10gerçekT0/dakikahassasiyeti/sürüm/tamURL/durumlarıylaeşitlendi;önceki15aynı,sendAuthorizedNow=false. Protokol35live35totalsent/buseçki25tamam/son10durumları/MerifizveBedformerkarşılamalarıayrımıileeşitlendi.
- Aynı3d9259b9-5d9a-4bcf-b054-79bfe33e06fchatırlatmasıyeniotomasyonolmadan **18Aralık2026 14:30 Europe/Istanbul** saatinegüncellendi. SonT014:17'nin7tamgününden13dakikasonra. Toolupdate/viewACTIVEbaşarılı;yalnızkullanıcıyabildirim,WhatsApp/PDF/e-posta/yazmaalanı/Sheetmutasyonuyok. 30günödemeölçümü10Ocak2027bireyselT0saatlerindekorunur. Kaynakimport/READMEveGitkapanışı sürüyor.

### Son kaynak senkronu ve kabul

- FinalSheet/canonical snapshot SHA256 `79010052fc156c6a63e4ad628ef39adb5cdc89df0c9b7d0e27c3f439d1c3497a`. Localimport690kayıt/565taslak/562cep;690normalizedpublicveriaynı,rawtam31yetkilihücre(hedef10GIM+J63),16formül/hata0. 13importertestibirkerePASS;manifestdeğişmedi. README/pointer35live35totalsent527unsent128pas/buseçki25sent0unsentileeşitlendi. 565generatedkaynakmetadatahashifinalSnapshotıgösterir;uygulamaveyayındeğişmedi.
- JSON/protokol/automationbağımsızGO:önceki15objectbirebiraynı,son10gerçekdakikaT0/tamURL/8Teslim2Gönderildidoğru. Seçki25/25gerçekgönderim;sonkaydedilendurum22Teslim,Step/DGM/Elif3Gönderildi. Okundu/fiyatilgisi/ödemeuydurulmadı. Aynıtekhatırlatma18Aralık14:30ACTIVE/nocustomercommunication/noSheetwriteuyumlu. Herkaydınkendi7/30günpenceresikorundu. İlgisizyereldeğişikliklere dokunmadan scopedGitkapanışısürüyor. Süre:kullanıcınınfiilisürebilgisi yok.
- Bağımsız kaynak/JSON/Sheet/README/otomasyon sonGO: maddi açık yok. Local `9894ef9` scopedcommit origin/main'e pushlandı;yalnız569metadata/kayıtdosyası. Studioyalnızprotokol/seçki/anaWEkaydınıcommitler. [skip netlify]gereksizyayıntetiklemez. Yetkili25seçkinintamamıilkmesajaldı;tekrarilkmesaj/PDF/takipgönderilmedi. Operasyon tamam;bundansonrakitakipkararıhatırlatmagünündekullanıcıylagörüşülecek.
