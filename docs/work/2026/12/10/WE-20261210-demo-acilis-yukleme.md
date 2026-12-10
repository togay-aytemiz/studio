# WE-20261210-demo-acilis-yukleme

- **Kapsam** · Studio hosting ve Şablon-Website/Pilates açılışı.
- **Talep ve katkı** · Kullanıcı demo açılırken3–5sn düz yazı gördüğünü, yükleme görünümü istediğini belirtti. Yazıyı “Redirecting…” olarak netleştirdi; son düzeltmesinde yalnız Google Sheets üzerinden tıklayınca çıktığını söyledi (WhatsApp değil).
- **Kaynaklar** · [Önceki demo/OG kaydı](WE-20261210-pilates-og-whatsapp-test.md); kaynak verticals/pilates/index.html, src/main.tsx, src/App.tsx ve Studio netlify/edge-functions/lib/local-demos.ts.
- **İlk bulgular** · Doğrudan HTTPS Harmoni adresi HTTP200, root boş; uygulamada Redirecting metni yok. HTTPS eğik çizgisiz308 yanıtının gövdesi boş. Kontrolcü HTTP adresinin Netlify301 gövdesinde kullanıcının tarifine uyan Redirecting to https://… metnini buldu; gerçek Sheets tıklama yolu henüz doğrulanmadı. Koordinatör CUA doğrudan HTTPS açılışında tam site gördü.
- **İş bölümü** · Chief: koordinatör gerçek tıklama/yayın/entegrasyon; pilates_og site yanıtından sonraki loading uygulaması; kapsam_kontrol bağımsız kök neden ve kabul kontrolü. Goal açık, kaynak dışı kişisel değişiklikler korunuyor.
- **Durum ve kalanlar** · Devam ediyor. Gerçek Sheets linkini gözle, site loading/error/reduced-motion/mobil kontrollerini tamamla; yalnız yetkili alanı yayınla. Dış yönlendirme yazısı ile site yüklemesini aynı sorun olarak sunma. WhatsApp gönderimi yok.
- **Süre** · Bilinmiyor.

## Gerçek tıklamada kök neden

- **Doğrulama** · CUA ile ana tablodaki F25 seçildi; bağlantı kartı gerçek HTTPS ve son eğik çizgili Harmoni adresini gösterdi. Karttaki link tıklandıktan hemen sonra yeni sekme809938502 `Redirecting` başlığıyla `https://www.google.com/url` adresindeydi (hedef canonical HTTPSdemo, `source=editors`). Sonraki DOM ve URL aynı Harmoni demosuna geçti. Böylece kullanıcının son “yalnız Sheets” düzeltmesi gerçek akışla doğrulandı.
- **Sonuç/karar** · HTTP301 bulgusu kullanıcının gerçek nedeni değildir. Ara sayfa Google tarafından gösteriliyor; kendi sitemizin HTML/CSS'i oraya uygulanamaz. Tablodaki URL'ler doğru; hücreler veya Netlify routing bu gerekçeyle değiştirilmez. Kullanıcıya bu sınır açıklandı. Ayrı olarak istenen site içi profesyonel açılış durumu hazırlanıyor; sabit bekleme eklenmeyecek.
- **Kapsam** · Sheet yalnız okunup F25 seçildi; veri, filtre, gönderim alanı veya WhatsApp mesajı değiştirilmedi. Geçici doğrulama sekmeleri teslim çıktısı değil.

## Uygulama ve yayın izolasyonu

- **Bulgu** · Kaynakta eşzamanlı başka çalışmanın DemoBar/tema seçici düzenlemeleri görüldü (App/Header/index.css/README/şablon dokümanı). Bu görevin kapsamı değiller; bu tur bunlar commit veya yayına dahil edilmeyecek.
- **Hazırlık** · `codex/pilates-boot` dalında `/Users/togay/.codex/worktrees/pilates-boot/agens-local` izole checkout açıldı ve sohbete eklendi. Yalnız bu işin dar dosyaları kopyalanıp test/build edilecek. Mevcut hosting checkout ana dala FF ile güncellendi, diğer kayıtlar korundu.
- **Yayın koruması** · Mevcut Netlify üretim6b1a9e32fd686d95de5ee8d8 hazır;1236dosya manifesti alındı. Hosting dist içindeki demo dışı tüm statik dosyalar mevcut üretim SHA1 değerleriyle eşleşiyor. Ana sitenin4HTML yanıtı mevcut üretimden korunup SHA256 baz çizgisi kaydedildi. Geçici QA sunucusu yalnız127.0.0.1:4352; gecikme/hata senaryoları üretim koduna eklenmiyor.
- **Durum** · Uygulayıcı kaynak loading durumunu hazırlıyor; bağımsız inceleme, izole build/mobil ve hata QA, yayın kabulü bekliyor.

## Kaynak ve ilk QA kabulü

- **Değişiklik** · Kaynakta7dar dosya: index.html/vite.config.ts/main.tsx, HeroAndTrust tek data işareti ve boot.ts/boot.test.ts/boot-build.test.ts. Gerçek ad ve mevcut amblem inlineHTML; root inert/aria-hidden. React commit+yerelCSS+hero load/error/decode hazırda açılır; font/galeri/harita veya yapayminimumsüre beklenmez.15sn bağımsız recovery ve noscript/reducedmotion var.
- **Doğrulama** · İzole checkout50/50JS test,TypeScriptlint,10demo build,8helper test+10demo çıktı kontrolleri geçti. Son7dosya agentçıktısıyla byteeşit. Bağımsız kaynak incelemesi somutP1/P2 bulmadı.
- **Görsel QA** · CUA gerçek tarayıcıda12snJSgecikmesiyle masaüstü ve375px loading görüldü: mevcut logo,HarmoniPilatesStudio,yüklemeçizgisi; yataytaşma yok. Sonraki kontrolde loader kaldırılmış, rootbusytemiz, header+hero hazır. MobilmenüEscape,kapat ve bölümlinkiyle kapanıyor; kaydırmakiliditemiz, sayfaDerslerbölümüne kaydı. Hedef aside.locator.press focusableolmaması nedeniyle başarısızolunca mevcutkapatbutonundanEscapekontrolüyapıldı, uygulamahatasıdeğil.
- **Detektör sınırı** · Tek mekanik tarama2stiluyarısıverdi: mevcutonaylıkrempalet ve yüklemeçizgisinimarqueesanması. Palet mevcutkimlikten, çizgi içeriğisaklayanmarqueedeğilindeterminategösterge;reducedmotiondestekli.Bunlarbilinçlikorundu.
- **Durum** · JSblokaj/hata durumunun gerçek tarayıcı kabulü ve canlı yayın kaldı. GoogleSheetsyönlendirmesideğişmedi.

## Hata QA ve yayın öncesi kabul

- **Gerçek hata testi** · QA sunucusunda JS dosyası503 ile engellendi. CUA15snsonrası açıklayıcı hata ve klavyeden erişilen Yenidenyükle bağlantısını gösterdi; animasyon kalktı, rootinert+aria-hidden korundu. Bekleme locator'ı tam15sngeçiş sınırında timeoutoldu; sonraki gerçek DOM/görsel kurtarma durumunu doğruladı. Ardından tüm optimizegörseller404 yapıldı ve klavyedenEnter ile yenidenyükle denendi:siteaçıldı, loaderkalktı, hero mevcutmetinfallbackinigösterdi, rootbusytemiz. Bozukfotoğraf açılışı kilitlemiyor.
- **Hosting kabulü** · İzole10demo paketi1123allowlistdosyasıyla hosting checkout'a alındı. Yerelhostkontrolü1123hash,noindex,metadata,hostizolasyonu,404/405/HEAD,PrettyURLveeksikoutput503 senaryolarıyla geçti. DemoBar/tema seçici ve diğerçalışmalar yayına dahil değil.
- **Durum** · Kaynak/Git teslimi ve yalnız yeni demo paketi için canlı Netlifyyayını hazırlanıyor. DışGoogle yönlendirmesisınırı korunuyor, WhatsAppmesajıyok.

- **Git kaynak teslimi** · Scoped boot değişikliği186a66b commit'iyle kaydedildi. Kaynakta eşzamanlı8703052tema seçici commit'i görüldüğündenFF birleşme yapılamadı; bu işin sahipli7dosyası izolecommitile byteeşit kontrol+yedek sonrası yerel tekrarlar temizlendi ve normal merge ile her iki katkı korundu. Tema seçici kodunu bu turun yayın paketi içermiyor; payloadizole6df58cb+186a66b'den üretildi.

## Canlı yayın

- **Sonuç** · Netlify üretim6b1aa41d17167099fb290e24 hazır; mevcut10demoda loading yayımlandı. CUA canlı Harmoni reload sonrasında doğruHarmoni/PilatesStudio header, hero kaynağı, loaderfalse, rootbusytemiz ve consoleerror0 gösterdi. Normal hızlı açılışa zorunlubekleme eklenmedi.
- **Koruma** · Ana sitenin4HTML yanıtı önceki üretim SHA256ile aynı. Harmoni OG adresi aynıgerçekadlı `og-f43d5cae966f16b0b662.jpg`; görsel metinleri değişmedi. Payloaddeğişimiyalnız10HTML+10JS+10CSS (önceki20hashedassetyerineyenileri); başka kaynakyoldadeğişim0. Kaynak186a66b/merge7684d74 ve hosting9ece081 kaydedilip pushlandı; Studio main'eFF alındı.
- **Kapsam netleştirmesi** · İlkGoalmetnindeki düz yazıyı kaldırma varsayımı, kullanıcının yalnızGoogleSheetsdüzeltmesi ve gerçekrepro ile sınırlandı: Google'ınRedirecting ara sayfasını değiştirme yetkisi/teknik kontrolümüz yok. İstenen uygulamaaçılışı içinloadingteslimedildi; dışyönlendirmeçözüldüiddiasıyok. Tablodakidoğrulinkler ve WhatsAppakışıdeğişmedi.
- **Durum** · Canlı1123dosyalıHTTPsuite sonucunubekliyor. YerelQA sunucusu durduruldu; geçicisunumsekmesiveviewportoverridetemizlendi.

## Tamamlanma

- **Son kabul** · GerçekHTTPSsuiteçıkış0:10demodaki sayfalar,varlıklar,KVKK,1123hash,noindex,agencyyolları ve önceki yerelhostregresyonları geçti. Canlıtarayıcı kabulü,375px/masaüstüloading ve yüklemehatası testleri tamamlandı; bağımsız kaynak incelemesi geçti. Kaynakmain7684d74/remote0–0; Studiohost9ece081main'ealındıvepushlandı.
- **Sonuç ve sınır** · Profesyonel site içi açılış görünümü yayında, gerçekhazırdurumuna bağlı, yapaybekleme ve sonsuzspinner yok. GoogleSheets'in kendisine aitRedirectingaraekranıdeğiştirilemedi; kullanıcıya bunun ayrıolduğuaçıklandı ve müşteriWhatsApptıklamasınınetkilenmediğikullanıcınınsondüzeltmesiylekorundu. Kaynak/Sheetverisi,OG,diğersitelervekişiseldeğişikliklerkorundu. HiçbirWhatsAppgönderimiyok. Bu sınırlar dahilindegörev tamamlandı; gerekli işkalmadı.
- **Kayıt teslimi** · Öncekibilgisorusunun OG konu kaydında bekleyen yalnızakışaçıklaması da bu son dokümantasyoncommit'ine ekleniyor; başkaçalışmalarınkayıtları veya kodları alınmıyor. İkikökbağlantısı gerçekdosyayageriçözülerekdoğrulandı. Sürebilinmiyor.

## Kullanıcı tercihi: en az1,5saniye

- **Talep ve karar** · Kullanıcı loading çok hızlı geçtiği için1–2sn görünür kalmasını istedi. Önceki yapaybeklemeolmaması kararı bu açık tercih doğrultusunda değişti: minimum1.500ms, site daha geç hazırsa gerçek hazırlık beklenir.
- **Değişiklik** · InlineHTML loaderDOM'undan sonra Performance mark kaydediliyor. React readiness, o andan kalanminimumsüreyle paralelbekliyor; tümhazırlıkbittiktensonra ek1,5sn sayılmıyor.15snrecovery ve hatadalları aynı.
- **Durum** · İki kaynakdosyasında dar düzeltme; izole build ve canlızamanlama kabulü sürüyor. Sürebilinmiyor.

- **Minimumsüre kabulü** · İzolekaynakta TypeScriptlint ve50/50testgeçti,10demo yeniden üretildi;hostkontrolü1123hash/routing/noindexiçin geçti. CUAgerçektarayıcıda yalnızyerelQAHTML'sine eklenengeçicizamanölçerlegörünmesüresi1.501,4msölçüldü. JS2.000msgeciktirilince2.089,3msölçüldü (3,5sn olmadı), yanimimumgerçekyüklemeyleparalel. Ölçerüretimpaketinde yok.
- **Kaynakteslimi** · d934199iki-dosyadeğişikliği main'e kaydedilip pushlandı. Üretimbazçizgisi6b1aa41d17167099fb290e24aynı,4agencyHTMLkorundu;yalnızizoleboottabanındakigüncel10demopayload'ıyayınlanıyor. Diğerçalışmanıntemaseçicisikapsamadahilolmadı.

- **Canlı minimumsüre sonucu** · Netlify6b1aa63fec68c824ab2e442a yayında. CUAcanlıHarmoni açılışında ilkdurumloading/gerçekişletmeadı, ardındanhazır+loaderfalse görüldü. Değişen20canlıHTML/JSdosyası manifestSHA256ile aynı;4agencyHTMLöncekiüretimle aynı. Kaynakd934199,hosting98eec38;herikisiilgiliuzakdala pushlandı. QAölçerizolelocalhost'takaldı,QAservervegeçicisekmeler kapatıldı. Minimum1,5sntercihigerçekyüklemeyleparaleluygulandı;tamamlandı,kalan işyok. WhatsAppgönderimiyok.

## Yumuşak yükleme çıkışı

- **Talep** · Kullanıcı loadingden siteye geçişin ani olduğunu, yumuşak açılmasını istedi. Minimum1,5snkorunuyor.
- **Uygulama** · MevcutinlineCSS ve revealBootContent üzerinde iki opacitykatmanı: loader450mskaybolur,root650msyumuşakaçılır. Roottransform/blur kullanılmıyor,fixedheaderkoordinatlarıkorunuyor. Animasyonsonundainert/aria-hiddenvescrollkiliditemizlenir;animationendkaybolursa750msfallback. Reducedmotiontercihindeçıkışanlık.15snrecoveryaynı.
- **Durum** · İzolekaynakbuild/testvegörselgeçişkabulü hazırlanıyor. Diğertemaçalışmasıyayınaalınmıyor;Sheets/WhatsAppyok.Sürebilinmiyor.

- **İlk geçiş kabulü** · İzole TypeScriptlint,50test ve10demobuild geçti. CUA normalmodda önce,10aravebitmişgerçekekranJPEGkarelerialındı. Reducedmotionuygulamadalışılocalhostfixtureiletest:1.501,3msdoğrudangösterim;OStercihideğiştirilmedi. CUA dışındabrowserotomasyonukullanılmadı,CLIyakalama yerine gerçekCUAkarelerikullanıldı;FPSölçülmedi.
- **Bağımsız motion incelemesi** · Freshimpeccable_motion_reviewer continuity/yerleşimikabul etti;ilkorta karede yüklemeadınınherobaşlığıylaüstüstebinmesinimateryalbulgusaydı. Düzeltme:loaderiçeriği120msöncesoluyor,450msperde/650mssitekatmanlarıkorunuyor. Aynınormal/reducedkareleriyenidenalınacak. Geçicikanıt /tmp/agens-motion-qa;üretimdeQAölçerveyafikstüryok.

- **İkinci ve son motion kabulü** · Freshkontrolcü normal-v2/reduced-v2filmstripvegerçekJPEGkarelerinesonkararSHIPverdi;ilkmateryalbulguresolved. Ortakareloaderadıylaçatışmıyor,header/heroyerindesabit.375pxsondurumyataytaşmasız,rootinertfalse/aria-hiddenvebusytemiz. Reducedfixture1.501,6msdirektgösterdi. AnaCSSgövdesine/dependencyyeyeningirişyok;noFPSprofilerlimitikorundu.
- **Kaynakteslimi** ·9225aa6index.html+boot.tsdeğişikliği source main'e pushlandı.50test/lint/10buildve1123hosthashkontrolügeçti;sonCSSdüzeltmesinden sonra10build/görselkarelertekralındı. Diğerkaynakkodvekişiseldeğişikliklerkorundu;yalnızdemoHTML/JSyenileniyor.

- **Canlı geçiş sonucu** · Netlify6b1aa82e2782304976aa14f4yayında. GerçekCUAcanlıHarmoni önce revealing/loaderaria-hiddentrue,sonra ready/loaderfalse/rootinertfalse gösterdi. Değişen20HTML/JSdosyasıcanlıSHA256ileeşleşti;4agencyHTMLöncekiyleaynı. Mekanikdetektöryalnızmevcutonaylıkremzeminveindeterminateloopumarqueesanan2öncekiuyarıyıverdi;buikiincumbentistisnakorundu. Source9225aa6/hosting770de17pushlandı,hostingmain'eFFalındı. QAserverdurdu,geçicisunumsekmesiveviewportresetlendi. Geçiş tamamlandı,kalanmateryalbulguyok;FPSölçülmedi,akıcılıkgarantisiiddiasıyok. Minimum1,5saniyekorundu,Süre bilinmiyor.
