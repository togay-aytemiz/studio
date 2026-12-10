# WE-20261210-pilates-og-whatsapp-test

- **Kapsam** · Studio + Şablon-Website, Pilates OG amblemi, PDF alt bilgisi kontrolü ve WhatsApp kullanıcı kimliği/test gönderimi.
- **Talep ve düzeltme** · Kullanıcı PDF footer'ında yalnız ikonlu web/e-posta istediğini yineledi. OG'nin yeni logo ile güncellenmesini ve sonrasında aynı kendi test numarasına yeniden mesaj gönderilmesini istedi. Son düzeltmesinde logonun Agens değil, sitede seçilen yeni Pilates amblemi olduğunu ve OG'de eski kalbin kaldığını açıkça belirtti.
- **PDF kontrolü** · Mevcut iki PDF'nin 5+4 sayfasında son alt bilgi metni kontrol edildi. Yalnız `agensstudio.com` ve `hello@agensstudio.com` var. Instagram, telefon ve Web etiketi yok. Tek satırlı ikonlu düzen önceki turda tamamlanmıştı, tekrar değiştirilmedi.
- **OG başlangıç bulgusu** · Şablon-Website'de `verticals/pilates/public/brand/pilates/og-reformer.jpg` eski kalbi taşıyor. Mevcut seçilmiş amblem `assets/brand/movement-mark/mark-05.png`; header/favicons bunu kullanıyor. Yeni OG için yalnız bu logo değişecek, metin ve kompozisyon korunacak. Imagegen ile görsel edit, yeni dosya adıyla metadata/check güncellemesi ayrı alt görev olarak verildi.
- **WhatsApp başlangıç bulgusu** · Mevcut Business profilinde işletme adı `Agens Yazılım Stüdyosu`, ayrı Kullanıcı adı alanı `agensstudio.tr`. Web ekranında rezervasyon/aktif durum bilgisi görülmüyor. Salt okunur kontrol yapıldı, profil değiştirilmedi. Resmi kaynak araştırması ayrı alt görevde yürütülüyor. “Alıcının telefon numarasına gönderdik, bu yüzden kullanıcı adı görünmedi” açıklaması kanıtlanmış değil.
- **Kaynaklar** · [Önceki paket/test kaydı](WE-20261210-paket-paylasim-akisi.md), [mevcut yayın kaydı](WE-20261210-google-sheets-demo-yayini.md). Şablon-Website ilgili kaynakları: `docs/work/2026/12/10/WE-20261210-hareket-amblemi-alternatifleri.md`, `docs/work/2026/12/10/WE-20261210-pilates-favicon-05.md`, `assets/brand/movement-mark/README.md`. Bu turdaki kullanıcı açıklaması ve Business profilinin doğrudan UI gözlemi.
- **Durum** · Devam ediyor. OG kaynak, demo entegrasyonu/canlı doğrulama ve yeni ön izleme oluştuktan sonra tek test gönderimi bekleniyor. İşletmelere mesaj gönderilmeyecek, test satış kaydını değiştirmeyecek. Süre bilinmiyor.

## WhatsApp kimlik kontrolü

- **Resmi dayanak** · [Business kullanıcı adları](https://faq.whatsapp.com/1131753190029163/) aktif kullanıcı adının doğrudan mesajda da görünmesini tanımlar. [Kullanıcı adı sorunları](https://faq.whatsapp.com/1594052115408959/) yalnız rezerve adların henüz müşterilere görünmediğini belirtir. [Yönetim](https://faq.whatsapp.com/25341714002191929/) oluşturma/düzenlemenin Web'de desteklenmediğini belirtir. [İşletme adı](https://faq.whatsapp.com/793641088597363/) görünen isim ile numara ayrımını açıklar. Araştırma `whatsapp_identity` ajanı tarafından resmi kaynaklarla tamamlandı.
- **Sonuç ve sınır** · Ayrı kullanıcı adı alanı doğrudan görüldüğü için bunun yalnız işletme adına yazılmış @metni olduğu söylenemez. Ancak Web profili aktiflik/rezervasyon durumunu göstermedi. Bu testte numaranın görünmesinin kesin kök nedeni doğrulanmadı. Kullanıcı adının kullanıma hazır olup olmadığı birincil telefondaki Business kullanıcı adı alanından kontrol edilmeli. Mesajı alıcının telefon numarasıyla başlatmanın gönderen adını engellediği iddiası desteklenmiyor. Hesap veya profil değişikliği yapılmadı.

## OG üretimi ve canlı yayın hazırlığı

- **İlerleme** · İlk Imagegen düzenlemesinde eski kalp kaldırıldı, ancak kontrolcü yeni figürün onaylı 05 pozundan farklılaştığını gördü. Nihai kabul edilmedi, yalnız amblemi koruyan ikinci dar edit çalışıyor. Yeni varlık adı `og-reformer-05.jpg` ve kaynak metadata/check referansları hazır, entegrasyon nihai görseli bekliyor.
- **Yayın sınırı** · Netlify hesabı erişilebilir, site `agensstudio` ve demo alias'ı doğrulandı. Mevcut son üretim yayını başka bir çalışmada 10 yeni satış adayına geçirilmiş. Bu iş yalnız güncel yayındaki demoların OG varlığı ve metadata'sını değiştirecek, önceki pilot seçimini geri getirmeyecek. İlgisiz ana çalışma ağacı değişiklikleri yayınlanmayacak.

## Dinamik OG hakkında ara soru

- **Kullanıcı sınırı** · Kullanıcı OG'nin header'daki işletme amblemi/marka adı/alt satırla işletmeye özel dinamik üretilip üretilemeyeceğini sordu. Açıkça uygulama istemediğini belirtti. Bu nedenle dinamik OG geliştirmesi kapsama eklenmedi.
- **Yanıt** · Her demo build'inde mevcut `studio.brand` ve logo kaynağından ayrı 1200×630 paylaşım görseli üretmek mümkün. İşletmenin adı, amblemi ve alt başlığı karta yazılabilir, genel “Kendine iyi gel” başlığını zorunlu tutmak gerekmez. Şu an yalnız önceden istenen sabit OG logo düzeltmesi tamamlanıyor.
- **WhatsApp açıklaması** · İşletme adı “Agens Yazılım Stüdyosu”, kullanıcı adı `@agensstudio.tr` olarak sadeleştirildi. Numaranın görünmesinin mesaj gönderimine engel olmadığı ve tek tek/toplu gönderim tercihiyle ilgili olmadığı açıklandı. Gönderen kullanıcı adının neden görünmediğine dair doğrulanmamış neden kesinleştirilmedi.
- **Entegrasyon kanıtı** · Nihai 05 amblemi görseli onaylı referansla karşılaştırıldı. 10 demo üretimi ve 8 yardımcı test + 10 çıktı kontrolü geçti. Temiz Studio hosting worktree'sine 1113 dosya alındı, hash/host/noindex/404 kontrolleri geçti. Eski manifestle karşılaştırmada aynı 10 işletme korundu; farklar OG varlığı, metadata/ilgili JS ve görsel atıflarıyla sınırlı. Canlı yayın ve test gönderimi henüz yapılmadı.

## Yayın paketinde ana siteyi koruma

- Yeniden build edilen ana site JS/HTML çıktısı mevcut üretimden farklılaştığı için üretim `6b1a8bea419e3e072cc3a6c7` dosya listesi temel alındı. Demo dışındaki aynı hash'li statik varlıklar korundu; 4 ana site HTML yanıtı ve bunların mevcut iki JS chunk'ı değişmez deploy adresinden geri alındı. JS SHA-1 değerleri Netlify dosya listesiyle eşleşti. HTML Edge tarafından işlendiğinden canlı HTTP gövdesi esas alındı. Yeni build'in iki ilgisiz JS chunk'ı yalnız üretilmiş dist alanından çıkarıldı. Kaynak dosya silinmedi.
- Netlify kaynak zip indirme uç noktası bu manuel deploy için 404 döndü; bu nedenle kamuya açık değişmez deploy dosyaları kullanıldı. Üretim yayını ve ardından ana site HTTP gövde karşılaştırması yapılacak.

## Canlı yayın ve yeni WhatsApp testi

- **Yayın** · Netlify üretim deploy'u `6b1a90218b670f68f6ebecf8`, başlık `Update Pilates OG with selected movement mark 05`. Canlı Pia OG JPEG SHA-256'sı `0c1270eb4a0636fa29506b36b4e915145e1a17982ff8f903845694f4b6495d3a`; kaynak JPEG ile aynı. Ana site TR/EN ana sayfa ve validate HTML yanıtları korunan yayın paketiyle byte bazında eşleşti.
- **Güncel tablo okuması** · Canlı Sheet normal Google Workspace dışa aktarımıyla tekrar okundu. `İşletmeler` satır 132 `Pia Pilates Stüdyo`, kimlik `maps:0x14d353bb5693dc93:0x24dfb223c95b6847`, slug `pia-pilates-studyo-altindag-1bd164303a`; demo durumu Yayında, gönderim durumu Gönderilmedi. Yalnız örnek seçildi, işletmeye mesaj gönderilmedi.
- **Test gönderimi** · 10 Aralık 2026 **14:43 İstanbul** saatinde kullanıcının `+90 507 469 96 92` numarasına ilk mesaj şablonu Pia adı/linkiyle bir kez gönderildi. Gönder düğmesine basmadan önce `Altındağ Pilates | Pia Pilates Stüdyo Ankara`, açıklama, `demo.agensstudio.com` ve yeni kalpsiz 05 amblemli OG görselinin kartta yüklenmesi DOM + ekran görüntüsüyle doğrulandı. Sonrasında aynı görüşmede `14:43 Teslim edildi` durumu doğrudan görüldü. PDF gönderilmedi.
- **Takip sınırı** · Test yalnız kullanıcıya yapıldı. Sheet üzerinde hiçbir gönderim tarihi, gönderim durumu, not veya işletme verisi değiştirilmedi. Dinamik OG uygulaması ve WhatsApp hesap ayarı değişikliği yapılmadı.

## Son doğrulama ve Git kapsamı

- Canlı HTTP kontrolü tamamlandı: 10 demo sayfası ve KVKK, 1113 dosyalık manifestteki tüm statik varlıkların SHA-256 değerleri, noindex, host izolasyonu ve ana site yolları geçti.
- Bağımsız `kapsam_kontrol` incelemesi somut kusur bulmadı. Kaynakta 7 OG dosyası, hosting'de 52 dosya işlemi dışında dinamik OG/veri/arayüz davranış değişikliği yok.
- Şablon-Website kaynak commit'i `10745a2` (`fix: update Pilates OG with approved movement mark 05`). Kaynak AGENTS/data-contract/importer/demo-utils ve Studio Contact/Footer/e-posta/ortak site değişiklikleri bu OG commit'lerine alınmadı.
- **Sonuç:** PDF alt bilgisi doğrulandı, yeni Pilates OG canlıda, ön izleme beklendikten sonra kullanıcı testine teslim edildi. WhatsApp kimliği açıklandı; numaranın görünmesinin kesin nedeni Web'den doğrulanamadı. Kullanıcı telefondaki kullanıcı adı aktifliğini kontrol edebilir; bu belirsizlik gönderimi engellemiyor. İstenen uygulama/yayın/gönderimde kalan iş yok.

## İşletme markalı OG alternatifleri — yeni talep

- **Talep ve katkı** · Kullanıcı numarayla görünmenin sorun olmadığını, asıl önceliğin WhatsApp ön izlemesi ve işletmenin kendi markasını büyük görmesi olduğunu belirtti. ZG / PILATES & WELLNESS header ekran görüntüsünü görsel referans olarak verdi. Önce arka planı da değişen birkaç alternatif görmek, seçimden sonra dinamik üretime geçmek istiyor.
- **Kapsam** · Üç ön tasarım: sıcak doğal stüdyo, koyu atmosfer, açık ferah stüdyo. Aynı ZG örneği ve onaylı 05 amblemiyle karşılaştırılacak. Bu aşamada dinamik OG kodu, demo rebuild/yayın veya WhatsApp mesajı yok. Önceki gerçek testte 14:43 yeni kartın yüklendiği ve teslim edildiği kaydı geçerli.
- **Yöntem** · Yerleşik Imagegen ile görsel alternatifleri; Chief kapsamında bağımsız görsel/okunaklılık incelemesi. Tasarımlar Şablon-Website design/proposals altında saklanacak.
- **Durum ve kalanlar** · Üretim ve kontrol sürüyor. Tasarım seçimi kullanıcıda; dinamik uygulama seçimin sonrasına bırakıldı. **Süre:** bilinmiyor.

## Seçim: 03 ferah tasarım ve parametrik üretim

- **Togay'ın kararı** · Üçüncü açık/krem tasarımı seçti; her demo linki oluşturulurken yeni OG dosyasının da kodla üretilmesini, metinlerin parametrik basılmasını istedi. Her işletme için yeni yapay zekâ görseli üretilmeyecek.
- **Alternatif kontrolü** · Üç alternatif bağımsız görsel incelemeden geçti. Marka/alt satır doğru, kalp yok, arka planlar farklı. 03 yatay kartta ferah ve okunaklı; dar merkez kare kırpmada soldaki marka kesilebilir. Uygulamada 1200×630 ve açık OG boyutları kullanılacak; küçük kart ve uzun adlar kontrol edilecek.
- **Yeni aşama** · Sabit metinsiz zemin bir kez hazırlanacak; mevcut onaylı amblem ve yerel fontlarla işletmenin `brand.name` / `brand.descriptor` değerleri kodla basılacak. Demo build akışına otomatik bağlı üretim ve metadata uygulanacak. WhatsApp'a yeni mesaj gönderimi bu turda istenmedi.

- **Sabit varlıklar hazır** · Seçilen 03'ten logo/yazı kaldırılarak tek seferlik metinsiz `assets/brand/movement-mark/og-airy-background.png` üretildi. Temsili ferah stüdyo arka planı Imagegen çıktısıdır; demo başına yeniden çağrılmayacak. Orijinal onaylı PNG amblem ayrı katman olarak korunuyor. Instrument Serif ve Inter fontları Google Fonts upstream'den OFL lisansları ve kaynak kaydıyla yerel assets/fonts alanına alındı; render sırasında ağ isteği gerekmeyecek.

- **Ön izleme yeniden gözlendi** · Mevcut test görüşmesi salt okunur açıldı. 14:43 Pia mesajında yeni 05 amblemli önceki statik paylaşım kartı tam görselle yükleniyor; durum şimdi `Okundu`. Yeni mesaj yazılmadı/gönderilmedi. Bu gözlem henüz geliştirilmekte olan parametrik kartın canlı testi değildir.
- **Veri kaynağı yeniden okundu** · Açık ana Google Sheet normal XLSX dışa aktarımıyla güncel okundu. Parametrik kartların marka alanları mevcut seçkinin kayıtlarıyla karşılaştırılıyor. Tabloda değişiklik veya import yapılmadı.

- **Host kontrolü hazırlandı** · Studio `scripts/check-local-demos.mjs` sabit OG dosyaadı yerine metadata'daki işletmeye ait JPG'nin doğru origin/slug yolunda manifestte gerçekten mevcut olduğunu ve Twitter ile aynı olduğunu kontrol ediyor. Böylece hem mevcut yayın paketinin hem yeni hash'li parametrik dosyanın aktarımı doğrulanabilir. Bu değişiklik tek başına bir deploy/import yapmadı.

- **Uygulama ara kontrolü** · Renderer ve Vite bağlantısı oluşturuldu. Bağımsız kaynak incelemesinde işletme bazlı cache/metadata eşleşmesi, yerel varlık kullanımı ve marka nullish fallback'leri uygun bulundu. İlk yerel görselde Fontconfig eksikliği nedeniyle serif fallback görüldü; çıktı nihai kabul edilmedi, taşınabilir font yüklemesi düzeltiliyor.

- **Görsel kabul** · Pango'nun macOS CoreText fallback'i yerel Fontconfig backend/config ile giderildi. Nihai ZG, Pia, uzun Türkçe ad ve boş alt satır örnekleri hem koordinatör hem bağımsız kontrolcü tarafından görüntülendi. Gerçek serif, özgün 05 amblemi, seçilen açık zemin, doğru satır sığdırma ve boş alt satır davranışı geçti. Studio `output/og-preview/` altında kullanıcı örnekleri ve 330 px küçültülmüş kontrol görselleri saklandı. 330 px yatay kart görünümü de gözle kontrol edildi; bu yerel ölçek kontrolüdür, yeni WhatsApp gönderimi değildir.

## Parametrik üretim son doğrulaması

- **Sonuç** · Seçilen 03 ferah şablon `render-og.ts` ve Vite build/metadata akışına bağlandı. `build:demos:pilates` komutu ek el adımı olmadan her işletmeye aynı header marka verileriyle hash'li 1200×630 JPG üretir. Tek stüdyo build ve dev HTTP akışında da aynı görsel sunulur. Build sırasında Imagegen, ağ veya tarayıcı gerekmiyor. Sabit şablon varlıkları ve font/OFL kaynakları repodadır.
- **Kanıt** · Uygulayıcı: lint, 45/45 birim/entegrasyon testi, tek stüdyo build/test:build geçti. Entegrasyon testinde aynı süreçte iki ayrı Vite build ve dev HTTP JPEG/byte eşleşmesi var. Koordinatör: güncel 10 seçili demo gerçek build'i ve 8 yardımcı test + 10 çıktı kontrolü geçti; 10 farklı OG dosya adı gerçek çıktıda mevcut. Studio checker mevcut 1113 dosyalık paket üzerinde geçti. Bağımsız kaynak/görsel incelemesinde açık kusur yok.
- **Kullanıcı çıktısı** · `output/og-preview/zg.jpg` ve `pia.jpg`, gerçek toplu demo build'inin çıktı dosyalarından kopyalandı; uzun ad/boş alt satır örnekleri ve 330px ölçek kontrolleri aynı klasörde. Üç alternatif ve üretim istemleri Şablon-Website `verticals/pilates/design/proposals/og-brand-exploration-2026-12-10/` altında saklandı.
- **Yayın durumu** · Bu parametrik üretim aşamasında canlı Netlify paketi değiştirilmedi, yeni WhatsApp mesajı gönderilmedi ve Sheet hücreleri güncellenmedi. Yerel build/test kanıtı canlı yayın/test gönderimi olarak sunulmayacak. Sonraki demo yayını yeni parametrik OG'leri taşıyacak.
- **Durum ve kalanlar** · Uygulama ve doğrulama tamamlandı; rutin scoped Git kaydı/push son kontrolü yapılıyor. **Süre:** bilinmiyor.

- **Git sonucu** · Şablon-Website scoped kaynak commit'i `c7f9c67` (`feat(pilates): generate branded OG cards during builds`). OG varlıkları/fontlar, 3 alternatif/istem, renderer/Vite/test/protokol ve işaretçi dosyası kaydedildi; ilgisiz AGENTS ve başka kayıt girişleri dışarıda kaldı. Font lisanslarının yalnız satır sonu boşlukları temizlendi; lisans metni korundu, yerel SHA-256 kaynak kaydı yenilendi. Gerekli uygulama/kanıt işi tamamlandı. Studio'da yalnız host doğrulayıcı ve bu ana kayıt ayrıca kaydediliyor.

## Kullanıcı düzeltmesi: yeni OG'nin canlıya alınması ve farklı URL

- **Bulgu/katkı** · Kullanıcı son testte eski “Kendine iyi gel” görselinin kaldığını gördü, başka bir URL ile test istedi. Önceki turda yeni parametrik görseller yalnız yereldeydi; bu yüzden aynı eski canlı görsel gönderildi. Önbellek tek neden gibi gösterilmeyecek.
- **Kapsam** · Ferah parametrik OG'ler demo yayınına aktarılacak, ana site korunacak. Önceki mesajlarda paylaşılmamış bir işletmenin mevcut uzun URL'siyle doğru marka ve ferah OG WhatsApp kartında gözlenince kullanıcı test numarasına tek mesaj gönderilecek. Gerçek işletmelere mesaj veya test kaynaklı takip durumu yazımı yok.
- **Durum** · Yayın paketi hazırlanıyor; canlı doğrulama ve test gönderimi bekleniyor. **Süre:** bilinmiyor.

- **Eşzamanlı yayın teyidi** · Canlı kontrol sırasında başka yetkili çalışmanın son üretim deploy'u `6b1a96aa3a92e612a584e69f` (15:10:34 İstanbul) hazır bulundu. Yeni işletme bazlı OG'ler zaten yayında. Başlangıçta “yalnız yerelde” diye değerlendirilen durum bu güncel kanıtla düzeltilir; yeniden deploy yapılmayacak. ZG canlı meta URL'si `og-36cdb783e60f612c1463.jpg`, gerçek JPEG SHA-256 `d9f3809153517a0768c2b32ffb16db8b7e0d9b32bddd24135a23455198c69bf3` ile kabul edilen yerel çıktı aynı. Gözle ZG/ferah arka plan doğrulandı. Pia WhatsApp kartının eski görünmesi önbellek olasılığıdır, kesin kök neden olarak sunulmadı.
- **Son metin yönlendirmesi** · Kullanıcının yeni fayda paragrafı değişikliği farklı URL testine dahil ediliyor. Uzun URL ve yalnız kullanıcı test alıcısı sınırı aynı.

- **Bağımsız canlı kontrol** · Kontrolcü ZG HTML/JPEG 200, OG/Twitter URL eşitliği, metadata ve gerçek dosyada 1200×630 boyut ve canlı/yerel SHA-256 byte eşitliğini doğruladı. Görselde yeni ferah 03 zemin, özgün 05 amblem ve büyük ZG markası var. Aynı incelemede yeni ilk mesajda sıra/garantili sonuç taahhüdü bulunmadı.
- **Güncel kaynak** · Bu tur canlı Sheet normal XLSX dışa aktarımıyla yeniden okundu. İşletmeler satır19 ZG Pilates Studio, kimlik `maps:0x14d34ff385109269:0x260c298449cf47f0`, slug `zg-pilates-studio-cankaya-a869eea03e`, Yayında ve Gönderilmedi. Mevcut uzun demo bağlantısı aynen kullanıldı.
- **Yeni gerçek test** · 10 Aralık 2026 **15:16 İstanbul** saatinde kullanıcının aynı kayıtlı test numarasına yeni fayda paragrafı ve daha önce gönderilmemiş ZG URL'siyle bir kez gönderildi. Göndermeden önce WhatsApp kartında `Çankaya Pilates | ZG Pilates Studio Ankara`, alan adı ve yeni büyük ZG/ferah görsel doğrudan görüldü. Gönderimden sonra kartın tam görseli yeniden gözlendi ve `15:16 Okundu` doğrulandı. Ara Teslim edildi durumunu bekleyen locator eşleşmeyince yeniden göndermek yerine mevcut mesaj okundu; durumun Okundu'ya geçtiği görüldü. PDF veya ikinci mesaj yok.
- **Sonuç** · İstenen yeni OG farklı URL ile gerçek WhatsApp gönderiminde çalışıyor. Eski slogan yeni ZG kartında yok. ZG işletmesine mesaj, Sheet alanlarında güncelleme veya mükerrer deploy yapılmadı. Yayın başka yetkili çalışmanın mevcut deploy'udur; bu tur canlı doğrulama, yeni metin ve kullanıcı testi tamamlandı. Kalan iş yok.

## Harmoni OG görselini gösterme

- **Talep** · Kullanıcı büyük ZG yazısı nedeniyle parametrik üretimi sorguladı; yalnız Harmoni OG görselini bu sohbette görmek istedi. WhatsApp mesajı veya diğer örnek gönderimi istemedi.
- **Sonuç** · Var olan `renderStudioOg` aynı şablon/font/yerleşim kodu ve `loadStudio` Harmoni marka verisi (`Harmoni` / `Pilates & Wellness`) ile yeniden çalıştırıldı. Kaynak veya tasarım değiştirilmedi, AI görsel çağrısı yapılmadı. Çıktı Studio `output/og-preview/harmoni.jpg` altında 1200×630 JPG. Görsel gözle incelendi; ad tek satırda kendi alanına sığıyor, amblem ve alt satırla çakışmıyor.
- **Kanıt** · Canlı Harmoni HTML OG adresi `brand/pilates/og-8eb0beff06f9a2b2792f.jpg`; yeniden koddan üretilen dosya canlı JPEG ile byte bazında aynı. SHA-256 `8fa99b184282e19fb9a9415dda0b5d51f57d191ed9321383c4f7e5ca2c209726`. Kaynak `fitText` gerçek font ölçülerini ayrılan genişlik/yükseklikle karşılaştırır, uzun metni sarar ve boyutu ayarlar; ZG'ye özel elle yazılmış metin bulunmaz.
- **Durum** · Tamamlandı. Yalnız görsel burada gösteriliyor; WhatsApp/CUA, mesaj, Sheet veya deploy işlemi yok. Kaynak Git yerel/uzak farkı0/0, ilgisiz dosyalar korundu. Süre bilinmiyor.

## Uzun işletme adıyla otomatik sığdırma örneği

- **Talep** · Kullanıcı birkaç satıra taşacak uzun adla yazının otomatik küçültülüp uygun şekilde sığdırılmasını ve yalnız OG görselinin burada gösterilmesini istedi. WhatsApp gönderimi istemedi.
- **Sonuç** · Aynı `renderStudioOg` kodu örnek ad “Harmoni Reformer Pilates, Hareket Eğitimi ve Bütünsel Sağlıklı Yaşam Stüdyosu” ile çalıştırıldı. Bu hayali bir sığdırma girdisidir, gerçek Harmoni kaydı değiştirilmedi. 1200×630 çıktı Studio `output/og-preview/uzun-ad-sigdirma.jpg` altında. `fitText` yazıyı otomatik küçültüp üç satıra yerleştirdi; tüm ad görünür, ayrılan sol alan içinde, amblem veya alt satırla çakışma yok. Nihai dosya gözle incelendi.
- **Kapsam ve durum** · Tamamlandı. Yeni AI çağrısı, kaynak kod değişikliği, yeni gerçek demo kaydı, yayın, Sheet veya WhatsApp işlemi yok. Kaynak Git farkı0/0; yalnız örnek yerel çıktı ve bu kayıt güncellendi. Süre bilinmiyor.

## Tam işletme adını aynen kullanma; genel alt satırı kaldırma

- **Son kullanıcı düzeltmeleri** · `Pilates & Wellness` alt satırı sabit durmasın; işletme adları olduğu gibi doğru kullanılsın. OG ön izlemesi isteniyor, WhatsApp gönderimi yetkisi yok. Önceki çok uzun adın yalnız yapay test girdisi olduğu, gerçek kaydın değiştirilmediği açıklandı.
- **Kaynak düzeltmesi** · OG renderer kısaltılmış header `brand.name` yerine tam `studio.name` kullanıyor. Genel alt açıklama katmanı kaldırıldı; isim harfleri/yazımı korunuyor. Boşalan yer isim alanına eklendi, otomatik satır sığdırma aynı. Regresyon ve veri/OG dokümanları güncellendi. Header veya tablo kayıtları değiştirilmiyor.
- **Durum** · Odaklı testler ve gerçek Harmoni ön izlemesi hazırlanıyor. Yayın/WhatsApp/Sheet işlemi yok. Süre bilinmiyor.

## Netleştirme: AH gerçek isim alt parçası, site ve OG ortak

- **Kullanıcı netleştirmesi** · Tam işletme adı tek blok veya alt satırsız istenmiyor. Hem header hem OG'de gerçek ad doğru iki parçaya ayrılacak: Harmoni üstte, Pilates Studio altta. Kullanıcı paylaştığı ilk10 ekranından sonra açıkça ana tablodaki AH kolonunun yanlış olduğunu belirtti. Sonraki bu talimat, bir önceki tam-ad/alt-satırı-kaldırma yorumunu düzeltiyor.
- **Yeni kapsam** · Ana Sheet'teki AG/AH ve gerçek işletme adları güncel okunacak, AH genellemesinin kapsamı denetlenecek. Açık eşleşen gerçek ad parçaları veri kaynağında düzeltilecek; belirsiz hizmet/Wellness/klinik metinleri uydurulmayacak. Source import/fallback ve header/OG aynı doğru alanları kullanacak. Şimdilik WhatsApp yok.
- **Durum** · Chief ile veri incelemesi, kod düzeltmesi ve bağımsız veri/çıktı kabulü koordine ediliyor. Süre bilinmiyor.

- **Kapsam teyidi** · Kullanıcı AH kolonuna tekrar bakılmasını ve yalnız ilk10 değil listenin **tamamının** düzeltilmesini açıkça istedi. Güncel 690 kayıt bu tur normal Sheets dışa aktarımıyla alındı; başlangıç karşılaştırma görüntüsü `/tmp/agens-ah-audit/before.xlsx`. Kimlik/Slug ve diğer insan alanları bu görüntüye göre korunacak.

- **Tam AH denetimi sonucu** · 690/690 benzersiz kimlik ve Slug korunan plan hazır. 688 AH değişikliği, 2 zaten doğru değer korunuyor. 535 kayıtta AG'den kalan gerçek isim metni, 136 tam AG adında boş alt satır, 19 kişide gerçek adın meslek unvanı. AH449 Mizu ve AH559 Studio27 gerçek adlarında Pilates & Wellness taşıdığı için korunuyor; genel metin her yerde körlemesine silinmiyor. AG ayırma önerileri bu AH-only işleme dahil edilmedi. Önce/plan/TSV `/tmp/agens-ah-audit/` altında.

- **Ana tablo uygulaması** · Filtre geçici kaldırıldı; AH1 başlığının Marka alt satırı olduğu AX'ten doğrulandı. Yazmadan önce yeni dışa aktarımda başlangıca göre hücre farkı0 görüldü. Yalnız AH2:AH691 seçilip doğrulanan690TSV değerleri normal pano/yapıştır ile uygulandı; Google Sheets Drive'a kaydedildi durumunu gösterdi. Yeni normal dışa aktarım `/tmp/agens-ah-audit/after.xlsx`. Koordinatör690AH değerini plana birebir doğruladı:688AH hücresi değişmiş, AH dışı değişiklik0. Harmoni AG25=Harmoni, AH25=Pilates Studio. Kaynak dosya/690isim/kimlikler/iletişim/takip alanları korunmuş. Bağımsız son karşılaştırma ve filtre geri kurma sürüyor.

- **Bağımsız veri kabulü** · İkinci kontrolcü İşletmeler ve Takip'te hücre değerleri + formülleri karşılaştırdı:690AH plana birebir,688AH farkı, diğer alanlarda0fark,16formül korunmuş ve hata hücresi yok. AG/İşletme/özgünad/kimlik/Slug/telefon/izin/gönderim alanları aynı.
- **Görünüm ve kaynak aktarımı** · Önceki Yayında filtresi geri kuruldu ve UI10/690gösterdi. AH25 gerçek seçimi Pilates Studio olarak görüldü. Son dışa aktarım `/tmp/agens-ah-audit/final.xlsx` kabul edilen hücrelerle birebir; yerel ana snapshot bu taze dosyaya eşitlendi, importer690kayıt ve565Pilates taslağını üretti. Gerçek ad ve marka alanları verilere bağlı; header/OG ortak marka alanları tekrar etkin. Güncel10 demo build'i sürüyor. WhatsApp yok.

- **Son kaynak ve görsel kabulü** · Bağımsız kontrolcü gerçek Harmoni build OG'sini ve generated kaydını doğruladı: Harmoni/Pilates Studio,1200×630, ferah03. 565generated JSON'da yalnız563descriptor ve565workbookhash farkı; başka alan farkı0. Katalog690kayıtta yalnız688AH/normalizeddescriptor ve kaynakhash farkı; ad/AG/kimlik/Slug/telefon/insanalanları aynı. Uygulayıcı13importer,45JS,lint,tekstüdyobuild/test:build; koordinatör10demo+8yardımcı+10çıktı ve1123hosthash kontrolü geçti.
- **Yayın hazırlığı** · Güncel ana dalın demo kökü yönlendirme düzeltmesi (485b3a0) hosting worktree'ye alındı. Yalnız demo paketi güncellendi; ana sitenin4HTMLyanıtı mevcut üretimden korundu, diğer tüm statik varlıklar mevcut Netlify manifestSHA'larıyla eşleşti. Geçici demo yedeği publishdışı `/tmp/agens-ah-audit/` altında. Netlify güncel üretime doğru AH/header/OG paketi aktarılıyor; WhatsApp yok.

- **Canlı sonuç** · Netlify üretim `6b1a9e32fd686d95de5ee8d8` hazır. Harmoni canlı sayfası CUA ile açıldı, header `Harmoni` / `Pilates Studio` görüldü. Canlı `og-f43d5cae966f16b0b662.jpg` kabul edilen gerçek build JPEG'iyle byte bazında aynı; önceki genel Wellness yok. Ana sitenin4HTMLyanıtı üretim öncesiyle aynı ve diğer statik payload korunmuş. Kaynak düzeltmesi/import `8bfadf4` ile main'e pushlandı. Tam HTTP suite son sonucu ve hosting Git teslimi tamamlanıyor; yeni WhatsApp mesajı gönderilmedi.

- **Tam HTTP kabulü ve tamamlanma** · Son gerçek HTTPS suite çıkış0: yayındaki10ana/KVKK,1123allowlist dosyası hash'i, doğru header/OG verisi, noindex,302demo-kök yönlendirmesi,404/405/HEAD ve agency yolları geçti. 690AH düzeltmesi, veri importu, site+OG ortak alanları ve gerçek Harmoni görseli tamamlandı. AH dışı hücreler ve formüller korundu; WhatsApp gönderimi yok. Kaynak main/uzak eşitliği doğrulanacak, hosting paketi ve bu kanıt aynı scoped Git grubuyla teslim ediliyor.

- **Git ve son durum** · Kaynak düzeltmesi/veri aktarımı `8bfadf4`; hosting payload/manifest/kanıt `b8e9501`. Eşzamanlı diğer işin031d53e kayıt katkısı korunarak normal merge ile Studio main'e alındı. Kaynak uzak HEAD eşitliği ve hosting push sonucu doğrulandı. Tam690AH düzeltmesi, ortak header/OG kaynağı, güncel10canlıdemo ve gerçek Harmoni ön izlemesi tamamlandı. İstenen işte kalan yok. Genel/boş/gerçek Wellness ayrımı korundu; hiçbir işletmeye ya da kullanıcıya bu aşamada WhatsApp mesajı gönderilmedi.

## Tablo değişikliği ile canlı yayın arasındaki akış sorusu

- **Talep** · Kullanıcı tablonun otomatik okunup okunmadığını, hücre değiştirdiğinde deploy gerekip gerekmediğini sordu. Bu tur açıklama isteniyor, yeni otomasyon/uygulama veya yayın talimatı yok.
- **Doğrulanan mevcut akış** · Google Sheets ana kaynak. Oturum açık tablodan güncel XLSX alınır; importer yerel snapshot dosyasını okuyup stüdyo JSON'larını üretir. Vite build seçili işletme verisini pakete gömer ve parametrik OG'yi üretir; Studio importu yayın dosyaları/manifestini hazırlar; Netlify deploy bu sürümü canlıya taşır. Tabloda hücre değişikliği tek başına otomatik senkron veya deploy başlatmaz. `snapshotMaxAgeHours` tazelik denetimidir, zamanlanmış veri çekme değildir.
- **Ayrım** · AG/AH, telefon, adres ve site içerikleri için yenileme/build/yayın gerekir. Yalnız satış notu, gönderim durumu veya son yanıt değişikliği canlı sayfayı etkilemez ve deploy gerektirmez. OG üretiminin parametrik/otomatik olması, Sheet'in anlık okunması anlamına gelmez.
- **Kanıt ve durum** · `data/google-sheets-source.json`, importer snapshot kontrolü, `build-demos.ts`, `vite.config.ts`, Studio `scripts/import-local-demos.mjs` ve `netlify.toml` salt okunur incelendi. Kaynak Git farkı0/0. Yalnız bu çalışma kaydı güncellendi; otomasyon, mesaj veya deploy başlatılmadı. Açıklama tamamlandı, kod işi yok. Süre bilinmiyor.

## Harmoni güncel mesajla yeniden kullanıcı testi —16:35

- **Talep ve yetki** · Kullanıcı Harmoni linkini güncelilkWhatsAppmesajıyla kendi kayıtlıtestnumarasına tekrar göndermeyi veOGkartınıbeklemeyi açıkça istedi. Yalnız kullanıcı testidir, işletmeye gönderim değildir.
- **Güncel kaynak** · AynıanaGoogleSheet,bu tur normalCUAXLSXdışaaktarımıylaokundu. İşletmeler25:HarmoniPilatesStudio,Yayında;Kimlik maps:0x408209dccc25d93f:0x6a258122440b9208;Slugharmoni-pilates-studio-pursaklar-885c82a138;F25canonicaluzunHTTPS/slashdemo;AGHarmoni/AHPilatesStudio;Gönderilmedi. PaylaşılanSheetsekmesibaşkabrowseroturumundaolduğundanayrıgeçiciokumasekmesikullanıldı,veriyazılmadı.
- **Önizleme kapısı** · WhatsAppgörüşmesindeyazmaalani+90 5074699692hedefinigösterdi;görüşmeninkullanıcıadı@togayaytemiz. Güncel01-demo-whatsapp.txtbirebirHarmoniadıveuzunlinkilehazırlandı. Gönderöncesi karttaPursaklarPilates|HarmoniPilatesStudioAnkara, demo.agensstudio.com ve ferahstüdyogörseli+özgünamblem/Harmoni/PilatesStudioaltadıgözlegörüldü. BoşkarttayadüzlinkteGönder'ebasılmadı.
- **Gerçek sonuç** ·10Aralık2026**16:35İstanbul** saatindetekmesajgönderildi. SonrakiDOM'dadoğrugörüşmedeHarmoniOGkartı,tamgüncelfaydametni,kalınbölümler,aynıuzunURLve16:35Gönderildibutonuoluştu. Teslim/okunduiddiasıyok,tekrargönderimyapılmadı. PDFyok.
- **Kapsam ve durum** ·Tamamlandı. İşletmeninSheetGönderimdurumu/tarihideğiştirilmedi. Mesajgörüşmesiteslimçıktısıolarakişaretlendi,geçiciSheetokumasekmesikapatıldı. Kaynakkod,deployveyaprotokoldeğişikliğiyok;yalnızbukayıtgüncellendi.Sürebilinmiyor.

## Paket mesajı ve PDF kullanıcı testi —16:39

- **Talep ve yetki** · Kullanıcı ilgilenenmüşteriye gönderilecekpaketmesajınıvePDF'yi aynıtestnumarasına göndermeyi açıkça istedi. Alıcı yalnız kayıtlı kullanıcı test numarasıdır; işletmeye gönderim veSheet takipdeğişikliği yok.
- **Belge kabulü** · `output/pdf/Agens Web Paketi Detayları.pdf` değişmeden okundu:başlık doğru,5A4sayfa,82.548bayt,şifre/JavaScript/formyok.5sayfa tazePNG'yerenderedilipgözlekontroledildi;6.000TL+KDVfiyatı,mevcutAgensbaşlığı,web/mailikonlufooter,kapsam/barındırma/ekler/süreçgörünüyor;taslaketiketiyok. PDFdeğiştirilmedi. SHA256: 8861b334e72f617d1a5d540da3873c7d8247e6c8833bb544b84a7db8b8b199a3.
- **Mesaj ve ek** · Güncel `docs/sales/02-paket-whatsapp.txt` aynıfiyatla,tekseferliködeme/kurulum/yayın,isteğebağlıekler,zorunluüyelikolmamasıvealanadı/ücretlibarındırmaistisnasınıkoruyarakPDFaçıklamasınatameklendi. Metinlinksiz;OGkapısıyerinebelgeadıve5sayfalıkönizleme doğrulandı. Yalnız müşteriPDF'si belgeekiolarakseçildi,içfiyatlandırmaPDF'sigönderilmedi.
- **Gönderim kanıtı** · WhatsAppyazmaalani+905074699692ve@togayaytemizgörüşmesieşleşti. Dosyaseçimi APIilebaşladı;WhatsAppmedyaönizlemesiDOMsnapshot'tagörünmeyinceekrandaPDFkapakgörseli,doğruad/5sayfa ve nativeAXAçıklamaalanıdoğrulandı. BirkezGönder'ebasıldı.10Aralık2026**16:39İstanbul** saatinde nativeAX'ta `Agens Web Paketi Detayları.pdf`,5sayfa/PDF/81kB,tampaketmesajıve**16:39Teslimedildi**görüldü. Son ekranbelgekapağı+kalınfiyat+paragraflarlaaynıtekbalonugösterdi.
- **Sonuç ve kapsam** · Tamamlandı. PaketmesajıPDFbelgeekiyletekbirgönderide testalıcıyailetildi. Mükerrermesaj,Sheetdurum/tarihdeğişikliği,PDF/kod/protokoldüzenlemesiveyayın yok. Yalnız bukayıtgüncellendi.Sürebilinmiyor.
