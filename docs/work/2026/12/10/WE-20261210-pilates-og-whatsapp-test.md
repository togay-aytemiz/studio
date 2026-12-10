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
