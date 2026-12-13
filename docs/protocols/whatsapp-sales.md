# WhatsApp demo ve web paketi gönderimi

Bu protokol ilk demo paylaşımını ve ilgilenen müşteriye paket PDF'si gönderimini yönetir. Mesajları hazırlamak veya bu protokolü yazmak, dışarıya gönderim talimatı değildir. Kullanıcı belirli müşteri için gönderim istediğinde aşağıdaki akışı uygula.

**Güncel durum (11 Aralık 2026): 60 demo yayında; toplam 51 işletmeye ilk mesaj gönderildi (50 arayüz kaydı, Petra için 1 kullanıcı teyidi).** Önceki günün 10 işletmesi ve 11 Aralık’ın [ilk 25 işletmelik seçkisi](../sales/2026-12-11-ilk-25.json) korunur. İlk seçkinin son kayıtlı durumları 22 Teslim edildi; Step, DGM ve Elif İlhan için Gönderildi’dir. Bu durumlar yeni turda yeniden gözlenmiş sayılmaz. Bedformer ve Merifiz’in standart karşılamaları fiyat/kapsam talebi veya satın alma onayı sayılmaz. Only’nin `?v=20261211` tam gönderilen varyantı Not alanında korunur; canonical bağlantı değişmez.

Kullanıcı [ikinci 25 işletmelik seçkinin](../sales/2026-12-11-ikinci-25.json) ilk mesajlarını göndermeyi açıkça yetkilendirdi. Bu grupta ilk 15 gönderim 15:19–15:35 arasında doğrulandı ve her birinin kontrolleri sonrası G/I/M hemen işlendi. Son gözlenen durumlar 13 Teslim edildi, NB Fit ve Lora için Gönderildi’dir. Trio’nun 15:21 ders/eğitim karşılama yanıtı J/M’ye kaydedildi; fiyat talebi sayılmaz, otomatikliği kesinleşmedi. Pilates Time’ın doğru kartla gönderilen `?v=20261211` varyantı M’de, canonical adres F’de korunur.

**Kesinti ve kullanıcı teyidi:** Kullanıcı, spam işaretlemesi nedeniyle WhatsApp’ın 24 saat beklettiğini ve en son Petra’ya gönderildiğini bildirdi. İkinci grupta böylece 16 gönderim var: 15’i arayüzde doğrulandı, Petra kullanıcı tarafından teyit edildi. Petra’nın gerçek balon/durum/dakikası görülmedi; son Sheet görüntüsündeki G100/I100 henüz güncellenmedi. Petra’ya ilk mesaj tekrar gönderilmez. Erişim döndüğünde önce mevcut mesajın saati/durumu okunup aynı satıra işlenir; T0 için saat uydurulmaz. Sonraki dokuz işletmeye başlanmadı; kullanıcı bunları 12 Aralık Cumartesi veya 14 Aralık Pazartesi değerlendirecek. Bunlar kesin gönderim randevusu değildir; kısıt kalkıp kullanıcı devam dediğinde ilerlenir. Gönderimler şu an beklemededir.

Kullanıcıya tek takip değerlendirmesi hatırlatması **18 Aralık 2026 saat 16:00 Europe/Istanbul** için güncellendi; ilk seçkiyi ve ikinci seçkinin doğrulanmış T0’larını birlikte ele alır; yalnız yedi tam günü dolanları değerlendirir. Belirsiz/gönderilmeyenler için pencere başlamaz. Otomatik müşteri mesajı yoktur. Hazırlık/yayın ve kullanıcı testleri işletme gönderimi sayılmaz.

## Günlük gönderim sınırı ve hesap kısıtı

- **11 Aralık 2026 kullanıcı kararı:** O gün işletmelere ilk mesaj sayısı **41 = ilk grup 25 + ikinci grup 16**; Petra kullanıcı teyidiyle dahildir. 10 Aralık’ın 10 işletmesi ve kullanıcıya test mesajları bu 41’in içinde değildir. Bu, WhatsApp’ın ilan ettiği teknik limiti değil, kullanıcının belirlediği sabit referansı ifade eder.
- Sonraki günlerde uygulanacak tavan **floor(41 × 0,70) = 28 gönderim/gün**dür. 29 gönderim %70’i aşar. 41’e kadar çıkma; hedef doldurmak zorunlu değildir. Referans, sonraki günkü gerçekleşen sayıdan yeniden hesaplanmaz; değiştirilmesi kullanıcı kararı gerektirir.
- Gün `Europe/Istanbul` takvim günüdür. Her dışa dönük satış gönderiminden önce o günün gerçekleşen ve belirsiz girişimlerini kontrol et; gün toplamı 28 olacaksa son gönderime izin ver, 28’e ulaşıldıysa kalanları başka güne bırak. İlk demo, takip ve paket/PDF gönderimleri aynı kotayı paylaşır; aynı alıcıya ek satış gönderimi de kotadan düşer. Belirsiz bir Send girişimi sonucunu öğrenene kadar kotada bir kez sayılır, yeniden gönderilerek çoğaltılmaz. Gelen mesajlar kotayı tüketmez.
- Spam, geçici engel veya bekleme uyarısında tüm yeni satış gönderimlerini durdur; platformun gösterdiği süre dolmadan deneme yapma. 11 Aralık için kullanıcı **24 saat** kısıt bildirdi; başlangıç/bitiş saati doğrulanmadığı için kesin açılış saati uydurma. Takvim gününün değişmesi kısıtı sona erdirmez. Erişim normale dönüp kullanıcı devam dediğinde kalan liste ve günlük kota yeniden kontrol edilir; otomatik gönderim veya tekrar denemesi kurulmaz.
- Her gönderimde mevcut alıcı/OG ve gönderim sonrası kontrol kapıları korunur. Günlük kotanın altında olmak, hesabın kısıtsız olduğunu veya gönderim güvenliğini kanıtlamaz.

## Mesajlar arasında bekleme

- **12 Aralık 2026 kullanıcı tercihi:** Onaylanmış bir satış listesinde ardışık iki gönderim arasında **en az 10 dakika** bırak. Önceki gerçek gönderim zamanından 10 dakika dolmuş ve o işletmenin gönderim sonrası kontrolleri ile tablo kaydı bitmiş olmalıdır; sonraki mesaj ancak iki koşul da sağlanınca gönderilebilir. Kontroller 10 dakikadan uzun sürerse beklemeyi telafi etmek için mesajları sıkıştırma.
- Yirmi gönderimde ilk ve son mesaj arasında 19 aralık vardır: **en az 190 dakika (3 saat 10 dakika)**; kontroller veya kesintiler toplam süreyi uzatabilir. Kullanıcıya toplu gönderim talebinin bu süreye yayılacağını açıkla. Günlük 28 gönderim tavanı ve her gönderim sonrası kontrol aynen korunur.
- Bu süre kullanıcının çalışma temposudur; WhatsApp tarafından onaylı güvenli aralık anlamına gelmez. Alıcının iletişim izni ve hesabın kısıtsız olduğu doğrulanmadan süre dolmuş diye gönderime başlanmaz. Kısıt/uyarıda liste bekler. Bu tercih tek başına yeni gönderim talimatı, zamanlanmış görev veya otomatik yeniden deneme oluşturmaz.

## Spam önleme ve ilk temas

**12 Aralık 2026 kullanıcı kararı:** Kişiye özel ad ve linkle tek tek gönderilen mesajlar da 11 Aralık'ta spam işaretlemesine ve 24 saat kısıta yol açtı. WhatsApp spam tespitinde metne değil davranışa bakar: rehberinde olmayan çok kişiye ilk kez yazmak, ilk mesajda link, düşük yanıt, alıcının engellemesi/şikayeti ve kısa sürede yoğun gönderim. Sonraki ilk temaslarda şu kurallar geçerlidir:

1. **Önce rehbere kaydet.** Göndermeden önce işletme numarasını telefon rehberine işletme adı ve ilçesiyle kaydet (ör. `Room Pilates · Ümraniye`). Bu, gönderen tarafta eşleştirme ve takip içindir; alıcı tarafındaki spam sinyalini tek başına kaldırmaz. Asıl olumlu sinyal alıcının yanıt vermesidir.
2. **İlk mesaj linksizdir, sitenin telefon görüntüsüyle gider.** İlk mesajda demo linki, kısaltıcı veya başka URL yoktur. OG kartı yerine o işletmenin canlı demosundan alınmış telefon ekran görüntüsü (Şablon-Website `verticals/pilates/scripts/mobile-screenshot.mjs`, 480 × 704 CSS piksel, DPR 3, 1440 × 2112 PNG) görsel olarak eklenir ve mesaj metni görselin açıklaması olarak yazılır. Göndermeden önce görselde doğru işletme adının göründüğü ve dosya adının aynı Slug olduğu kontrol edilir; başka işletmenin görseli gönderilmez. "Niye bir web siteniz olmalı?" maddeleri ilk mesajda kalır. Metin izin sorusu değil teklif cümlesiyle biter ("İsterseniz sitenin bağlantısını ve paket detaylarını da gönderebilirim"). Demo linki yalnız yanıttan sonra ikinci mesajda gönderilir; link ön izleme kapısı o mesajda uygulanır. Paket/fiyat istenirse mevcut PDF akışı izlenir.
3. **Her ilk mesajda ret satırı.** Mesajın sonunda alıcının bir daha mesaj almamayı seçebileceği satır bulunur (`Bu tür mesajlar almak istemiyorsanız RET yazmanız yeterli.`). RET veya benzeri ret yanıtı gelirse aynı satırın `İletişim izni` ve `Not` alanına ret işlenir; o işletmeye takip, PDF veya yeni kampanya mesajı gönderilmez. Türk mevzuatında esnaf/tacire önceden onay şartı yoktur ama adreslerin İleti Yönetim Sistemi'ne (İYS) kaydı ve retlerin işlenmesi beklenir; İYS kaydı açık konudur ve kullanıcı kararı gerektirir.
4. **Yanıtsız kişiye tek takip.** İlk mesaja yanıt gelmezse en erken 3 gün sonra en çok bir kısa takip yapılabilir; bu da ayrıca kullanıcı talimatı ister ve günlük kotaya sayılır. Okundu durumu yanıt veya izin sayılmaz.
5. **Hacim ve tempo.** Günlük 28 tavanı ve 10 dakika aralık aynen geçerlidir. Yeni kalıbın ilk günlerinde tavanı doldurmak zorunlu değildir; yanıt oranı görülene kadar düşük hacim önerilir. Herhangi bir spam/kısıt uyarısında gönderim durur.
6. **Ücretli toplu gönderim.** WhatsApp Business Platform (API) ücretlidir ama Meta işletmenin başlattığı mesaj için alıcının önceden izin vermesini şart koşar; engelleme/şikayet kalite puanını düşürür, kademeli gönderim yasağı ve hesap kilidi gelir. Haritalardan toplanan listeye API ile soğuk gönderim yapılmaz. Resmi olmayan toplu gönderim araçları kullanılmaz. API ancak izin vermiş kişiler ve kullanıcı kararıyla değerlendirilir.
7. **Başka kanaldan ön temas (isteğe bağlı).** Telefon veya Instagram DM'de kısa temas kurup "linki WhatsApp'tan göndereyim mi?" izni almak, WhatsApp'taki ilk mesajı yanıt beklenen bir konuşmaya çevirir. Bu kanallar da kullanıcının açık talimatıyla kullanılır.

Kaynaklar: [Meta izin kuralı](https://developers.facebook.com/documentation/business-messaging/whatsapp/getting-opt-in), [Meta yaptırımları](https://developers.facebook.com/documentation/business-messaging/whatsapp/policy-enforcement), [Ticari İletişim ve Ticari Elektronik İletiler Hakkında Yönetmelik](https://resmigazete.gov.tr/eskiler/2015/07/20150715-4.htm), [İYS](https://ticaret.gov.tr/ic-ticaret/ticari-elektronik-iletiler/ileti-yonetim-sistemi-iys). Hukuki görüş değildir.

## Demo hazırlama ve yayın yetkisi

- **11 Aralık 2026 kalıcı kullanıcı tercihi:** İşletme demosu için “hazırla” talimatı; uygun işletmeleri seçme, demo ve OG görselini üretme, mevcut demo altyapısına entegre ederek canlıya alma, HTTPS bağlantılarını doğrulama ve ana tablonun ilgili demo alanlarını güncellemeyi kapsar. Yerel hazırlıktan sonra ayrıca yayın onayı isteme; işi doğrulanmış, paylaşılabilir canlı bağlantılarla tamamla.
- Kullanıcı açıkça “yalnız yerelde”, “yayınlama” veya benzeri bir sınır koyarsa o talimatta kal. Bu tercih mevcut demo altyapısındaki işletme önizlemeleri içindir; yeni altyapı/ücretli hizmet kurma veya müşteri sitesini kendi alan adına taşıma yetkisi sağlamaz. Ana siteyi, önceki demoları ve işletme verisi izolasyonunu koru; noindex, OG ve iletişim kontrollerini sürdür. Yayın başarısızsa kaydı Yayında yapma; gerçek durumu ve engeli bildir.
- “Şimdilik mesaj gönderme” demo hazırlığını ve yayınını durdurmaz. İlk mesaj, takip mesajı, PDF veya başka müşteri iletişimi için kullanıcının ayrıca açık gönderim talimatını bekle. Yayın, `Gönderim durumu`, `Son gönderim tarihi`, `Son yanıt` veya 7/30 günlük T0 başlangıcı oluşturmaz.

## İlk temas görselinde şablon kontrolü

Her işletmede ve kullanıcı testinde [kilitli şablon kuralını](../../sites/local-demos/README.md#locked-template) uygula. İlk temas ölçüsü **480 × 704 CSS piksel, DPR 3** olarak kilitlidir. Yalnız kullanıcının açık onayıyla değiştir.

1. Kimlik ve Slug ile işletmenin kendi güncel canlı HTTPS adresini eşleştir. Şablon-Website deposundaki `verticals/pilates/scripts/mobile-screenshot.mjs` aracıyla sayfanın kaydırılmamış ilk ekranını çek. Eklenecek `<slug>.png` dosyası **1440 × 2112 piksel ham PNG** olmalı. Yapay kırpma, yeniden ölçekleme veya kenar ekleme yapma.
2. Tam görüntüyü canlı açılışla karşılaştır. Tema çubuğu, 05 amblemi, işletme adı, fotoğraf, başlık ve alt iletişim çubuğunu incele. Telefon hedeflerini canlı sayfada doğrula. Ana eylemin (CTA) ne kadarının göründüğünü kaydet.
3. WhatsApp’ta ortadan kare önizlemeyi dosyayı değiştirmeden kontrol et. Tam genişlikte **CSS y = 112–592** aralığı ham görüntüde **y = 336–1776 piksel** aralığına karşılık gelir. Alt sınır hariçtir. İşletme adının veya logonun kesildiği dosyaları belirle ve kaybı bildir. İlk mesaja yalnız özgün dikey dosya eklenir.
4. Kare kontrolünü benzetim olarak kaydet. Gerçek bir WhatsApp önizlemesi gözlendiğinde hangi cihazda ne göründüğünü ayrıca belirt. Her cihazda aynı kadrajı veya CTA’nın tamamının görüneceğini garanti etme.

Şablon farklıysa gönderimi durdur. Ekran görüntüsü eskimişse canlı sayfayı doğruladıktan sonra yenile. Ayrı gönderim yetkisi olmadan test veya işletme mesajı gönderme.

## Kullanıcının test numarası

- Kullanıcının kendi numarası: `0507 469 96 92`, uluslararası `+90 507 469 96 92`, WhatsApp hedefi `905074699692`. Kullanıcı bunun test alıcısı olarak protokole kaydedilmesini açıkça istedi. Agens'in müşteriye gösterilen işletme numarasıyla karıştırma.
- “Bana örnek/test mesajı gönder” talimatında bu numarayı kullan. Güncel tablodan yayındaki bir işletmenin demo linkini seçebilirsin. Mesajın alıcısı işletme değil, kullanıcıdır. İşletmenin numarasına test gönderme.
- Aynı link ön izleme kapısını testte de uygula. Test talimatı PDF gönderimini ayrıca kapsamıyorsa yalnız örnek ilk mesajı gönder.
- Test sonrası demo açılışını ve alıcının kullanıcı test numarası olduğunu ayrı doğrula. Demodaki işletme telefonu ile kullanıcı test telefonunun eşit olması beklenmez; işletmelere gerçek gönderimdeki Maps–tablo–alıcı eşitliği kuralı test alıcısını değiştirmez.
- Kullanıcının test numarasına gönderimi, örnek alınan işletmenin `Gönderim durumu` veya `Son gönderim tarihi` alanına yazma. Testi yerel çalışma kaydında alıcının kullanıcı olduğu açıkça belirtilerek kaydet. İşletmeye gerçek gönderim yapılırsa aşağıdaki normal takip akışı uygulanır.

## Kaynaklar

- **Takip listemiz:** [Agens Local Veri Tablosu](https://docs.google.com/spreadsheets/d/1nuvJrOzQVd4KyjTJOU4bILFsGvwC2hVkFAcAZ8kt6oM/edit?gid=1485398711#gid=1485398711). Müşteri ve demo bağlantıları için güncel ana kaynak budur. `İşletmeler` ana kayıt, `Takip` özet sayfasıdır.
- **Müşteri PDF'si:** [Agens Web Paketi Detayları.pdf](<../../output/pdf/Agens Web Paketi Detayları.pdf>). Paket gönderimindeki tek müşteri eki budur. İç fiyatlandırma rehberi, üretim kodu ve sayfa PNG'leri müşteri eki değildir.
- **Mesajlar:** [ilk demo mesajı](../sales/01-demo-whatsapp.txt) (linksiz, telefon görüntüsüyle), [yanıttan sonraki link mesajı](../sales/01b-demo-link-whatsapp.txt), [PDF eşlik mesajı](../sales/02-paket-whatsapp.txt). WhatsApp kalın yazısı için tek yıldız kullanılır. Kısa paragraflar, gerektiğinde liste ve az sayıda emoji korunur.
- İşletme verisi ve takip kaydı işlemlerinde Şablon-Website'nin [Google Sheets protokolünü](<../../../../Şablon-Website/docs/protocols/google-sheets.md>) ve kendi proje talimatlarını uygula. O deponun `data/google-sheets-source.json` dosyası aynı Sheet'i tanımlar. Ana tabloyu yerel Excel ile değiştirme.

## Önce müşteriyi eşleştir

1. Güncel `İşletmeler` sayfasında müşteriyi bul. `Kimlik` ve `Slug` ile eşleştir. Benzer isimleri ve şubeleri ayır. Kullanıcının belirttiği alıcı ile satırdaki işletme/iletişim bilgisinin aynı olduğunu doğrula. Alıcı belirsizse tek kısa soru sor.
2. İlk demo gönderiminde aynı satırın `Demo durumu` ve `Demo bağlantısı` alanlarını oku. `Yayında` olan HTTPS bağlantısının doğru işletmeyi açtığını kontrol et. Kaynak işletmenin `Site adresi` alanını demo bağlantısı sanma. Yerelde hazır veya başarısız demo gönderilmez.
3. `Cep (WhatsApp)`, `Cep uygunluğu`, `İletişim izni`, `Gönderim durumu` ve `Son yanıt` alanlarını dikkate al. Cep uygunluğu tek başına iletişim izni değildir. Önceki yanıt ve görüşme bağlamını koru. Gönderimden önce mükerrer mesaj olup olmadığını kontrol et.

Tablo erişilemiyorsa müşteri/link eşleştirmesini eski görüntüden güncelmiş gibi yapma. Kaynak sınırını bildir. Tablo URL'sini müşteriye gönderme, yalnız onun demo bağlantısını kullan.

## İlk demo mesajı

1. Kullanıcının o müşteri için demo paylaşma talimatını uygula. Genel metin hazırlama talebinde mesajı bu sohbette sun, WhatsApp'a gönderme.
**12 Aralık 2026 onayı:** Spam önleme kararıyla ilk temas iki mesajlı akışa geçti. Kullanıcı linksiz, telefon görüntüsüyle giden [ilk mesajı](../sales/01-demo-whatsapp.txt) ve yanıttan sonra gönderilen [link mesajını](../sales/01b-demo-link-whatsapp.txt) onayladı. 11 Aralık'taki linkli ilk mesaj kullanılmaz.

2. Onaylı metnin tek kaynağı `docs/sales/01-demo-whatsapp.txt` dosyasıdır. `Merhaba 👋` hitabını, `Agens yazılım firmasından yazıyorum.` tanıtımını ve işletme için site hazırladığımızı belirten girişi koru. İlk mesajda yalnız `{{isletme_adi}}` doldurulur; `{{demo_linki}}` yalnız `01b-demo-link-whatsapp.txt` içinde, yanıttan sonra kullanılır. İkisi de güncel satırdan doldurulur. Yorumlardan veya çalışan adlarından kişi adı tahmin etme. “Tasarladık” ve görsel yalnız o işletmenin gerçek demosu yayındaysa kullanılır.
3. **12 Aralık onaylı sıra:** İlk mesaj: o işletmenin demosundan alınmış telefon ekran görüntüsü + açıklama olarak giriş (“… için bir web sitesi tasarladık. Görselde sitenin telefonda nasıl göründüğünü görebilirsiniz.”) → “Niye bir web siteniz olmalı?” başlığı altında yalnız dört kısa emojili fayda → “İsterseniz sitenin bağlantısını ve paket detaylarını da gönderebilirim 🙂” teklifi → italik RET satırı. İlk mesajda link yoktur; izin sorusu (“göndereyim mi?”) kullanılmaz. Olumlu yanıt gelirse ikinci mesaj `01b-demo-link-whatsapp.txt` ile demo linki gönderilir; paket/fiyat istenirse PDF akışı izlenir. Madde açıklamaları ve önceki uzun fayda paragrafı eklenmez. İlk mesajda tek seferlik ödeme, aylık/yıllık üyelik, sayısal fiyat veya PDF yoktur; alan adı/barındırma ve diğer ücret koşulları ilgilenene gönderilen paket mesajı/PDF içinde korunur. Google ve yapay zeka görünürlüğü müşterinin gerçek yayına alınacak sitesi için amaçlanan faydalardır; noindex demo için sıralama, “en iyi” önerisi, müşteri veya trafik garantisi verilmez. Kaynak kod devri ya da münhasır tasarım taahhüdü eklenmez.
4. Link mesajında tek bir açık demo URL'si kullan. Kullanıcının 10 Aralık kararıyla takip tablosundaki mevcut uzun bağlantı korunur; kısa adres veya link kısaltıcı kullanılmaz. Link mesajını göndermeden önce aşağıdaki **ön izleme kapısını** uygula; ilk mesajda bunun yerine görselin doğru işletmeye ait olduğu kontrol edilir.

## Ön izleme kapısı: link görünmesi yeterli değil

1. Mesajı doğru WhatsApp görüşmesinin yazma alanına hazırla ve demo URL'sini yerleştir. Gönder tuşuna henüz basma.
2. OG/link ön izleme kartının yüklenmesini bekle. Kartta doğru demo/işletme başlığı, alan adı ve beklenen görselin oluştuğunu gözle doğrula. Yalnız URL, yükleme göstergesi veya boş görsel gönderime hazır sayılmaz.
3. İlk denemede en çok 30 saniye kısa gözlemlerle bekle. Kart oluşmazsa URL'yi bir kez kaldırıp yeniden yapıştır, en çok 30 saniye daha gözle. Gönderim sırasında kartın hâlâ görünür olduğunu kontrol et.
4. Kart hâlâ yoksa **gönderme**. Kullanıcıya ön izlemenin gelmediğini söyle ve URL/erişim/OG sorununu gider. Kartın oluştuğu doğrulanana kadar gönderimi beklet. Sürenin dolması gönderime izin vermez. Linki kısaltarak veya başka linkle değiştirerek kuralı aşma.
5. Doğru başlıkla birlikte eski görsel gelirse gönderme. Canlı OG görselinin güncel olduğunu doğrula. Kullanıcının onayladığı aynı uzun demo adresinin sürüm sorgusu (ör. `?v=20261210`) önbelleği yenilemek için kullanılabilir; alan adı ve Slug aynı kalır, yeni kartın doğru görseli gözle doğrulanır. Gönderilen tam varyantı `Not` alanına yaz; tablodaki canonical bağlantıyı sırf önbellek için değiştirme. Başka işletme linki veya kısaltıcı kullanma.
6. PDF eşlik mesajına demo veya başka web linki eklenecekse aynı kapı o link için de geçerlidir. Linksiz PDF mesajında web ön izlemesi aranmaz, belge eki doğrulanır.

## “Bu müşteriye paket detaylarını gönder”

1. Kullanıcı bu talimatı verdiğinde ve alıcı belliyse yeniden izin istemeden o müşteriye paket eşlik mesajını **PDF belge ekiyle birlikte** gönder. Müşterinin yalnız “ilgileniyoruz” demesi, kendiliğinden toplu/otomatik gönderim başlatmaz. İlgi, fiyat ve paket sorusuna uygun metni hazırla.
2. Yukarıdaki müşteri PDF'sini aç. Adını, okunabildiğini, başlığını ve güncel baz fiyatı kontrol et. Şu an baz fiyat 6.000 TL + KDV'dir. PDF ve mesaj farklı fiyat söylüyorsa önce tutarsızlığı çöz. Dosya eksikse üretim kaynağı `output/pdf/agens-paket-belgeleri.py` ile yeniden üret ve PDF kontrollerini tamamla.
3. `02-paket-whatsapp.txt` metnini görüşmenin hitabına uyarla. Mesajdaki fiyatı güncel müşteri PDF'sinden doğrula. Alan adı/barındırma istisnalarını koru. Müşteri henüz satın alma onayı vermemişken hizmet başlamış veya anlaşma tamamlanmış gibi yazma.
4. Dosyayı WhatsApp'ta **belge eki** olarak seç. Ekte görünen adın tam `Agens Web Paketi Detayları.pdf` olduğunu doğrula. Yerel dosya yolu yazmak, yalnız bağlantı göndermek veya “ekte” deyip dosya eklememek gönderimi tamamlamaz.
5. Göndermeden önce alıcı, son mesaj, doğru PDF ve varsa link ön izlemesini kontrol et. Amaç ve alıcı değişmediyse kullanıcıdan ikinci kez onay isteme.

## Sonucu doğrula ve kaydet

### Her gönderimden sonra, sonraki işletmeye geçmeden kontrol

Aşağıdaki akış her işletme için tek tek tamamlanır. Mesajları topluca gönderip kontrolleri sona bırakma. Gönderim öncesindeki alıcı, mükerrer mesaj ve OG ön izleme kapısı aynen geçerlidir.

1. **Gerçek gönderimi doğrula.** Doğru WhatsApp görüşmesinde az önce gönderilen yeni mesaj balonunu, tam içeriğini ve görünen tarih/saat ile gerçek durumunu kontrol et; PDF gönderimiyse doğru belge balonunu da doğrula. Bekleyen veya başarısız işaretinde “gönderildi” deme. Gönderildi, teslim edildi ve okundu durumlarını birbirinin yerine kullanma. Kullanıcı adı görünen alıcının profil telefonunu doğrula; telefon gizliyse WhatsApp'ın tam telefon aramasında aynı hesap için gösterdiği açık “Bu numarayla eşleşiyor” sonucunu kullan ve bu kanıt sınırını not et.
2. **Gönderilen tam URL'yi yeniden aç.** Yeni mesajdaki demo bağlantısını, varsa sürüm sorgusu dahil birebir aç. Doğru işletmenin ana ekranının gerçekten yüklendiğini, işletme adını ve iletişim bilgilerini kontrol et. Mesajdaki adres yerine başka canonical adresi veya yerel demoyu kontrol etmiş gibi davranma; yanlış işletme, açılış hatası veya eksik iletişim kontrolüyle ilerleme.
3. **Dört kaynaktaki iletişimi eşleştir.** Aynı `Kimlik` / `Slug` satırının kendi Google Maps `ftid` bağlantısını açıp güncel işletme adını, tam adresini ve telefonunu oku. Ad/adresin tablo ve demoyla aynı işletmeyi gösterdiğini, **Maps telefonu = ana tablodaki telefon = mesajın gönderildiği WhatsApp alıcısı = demodaki WhatsApp hedefi** olduğunu doğrula. Yalnız eski proof, işletme adı veya telefonun bir kısmıyla eşleşme varsayma. Kullanıcıya yapılan test gönderimlerinde yukarıdaki test-alıcısı istisnası geçerlidir.
4. **Aynı kaydı hemen güncelle.** Sonraki işletmeye geçmeden gerçek seçili hücre adresini ve `Kimlik` / `Slug` eşleşmesini yeniden doğrula; aynı satırın `Gönderim durumu` (G), `Son gönderim tarihi` (I), `Not` ve ilgili mevcut sonraki aksiyon alanlarını yalnız gerçek sonuca göre işle. Tarih/saat İstanbul saatidir. Mevcut notları koruyarak tam gönderilen URL'yi, görülen gerçek WhatsApp durumunu ve demo/Maps/telefon kontrol sonucunu ekle; PDF gönderimiyse belirt. İlk gönderimin T0 değeri ve mesaj sürümü korunur, 7/30 günlük pencereler T0'dan hesaplanır; sonraki gönderim T0'ı sıfırlamaz. `Son yanıt` yalnız gerçek müşteri yanıtıyla değişir. Takip aksiyonunu planlamak, müşteriye otomatik takip mesajı gönderme yetkisi değildir.
5. **Hata veya belirsizlikte dur.** Yanlış alıcı/URL, telefon veya adres uyuşmazlığı, açılış hatası, bekleyen durum ya da gönderimin gerçekleşip gerçekleşmediğine dair belirsizlik varsa sonraki işletmeye geçme. Önce aynı görüşmenin gerçek geçmişini yeniden oku; bilgilendirme/modal ekranı balonu gizlediyse ekran kapandıktan sonra kontrol et. Otomatik yeniden göndererek çift mesaj oluşturma. Doğrulanmış gerçek gönderimi silme veya kontrol hatasını gizlemek için durum/tarihini boş bırakma; gerçekleşen sonucu ve açık sorunu aynı kayıtta ayrı yaz. Gönderim doğrulanamıyorsa gönderilmiş tarih/durum uydurma, belirsizliği `Not` ve iş kaydına geçir. Düzeltme veya gerekli kullanıcı kararı sonuçlanana kadar yeni gönderimi beklet. Yeni bağlayıcı koşul kabulü gerektiren ekranda devam etmeden eylem anında kullanıcı onayı al.

- İş bitince yeniden dışa alınan güncel tabloda yalnız yetkili gönderim/not/aksiyon hücrelerinin değiştiğini, diğer kayıtların ve formüllerin korunduğunu doğrula. `Takip` istatistikleri elle düzenlenmez.
- WhatsApp'a veya dosya ekleme aracına erişim yoksa bu sohbette metni ve gerekiyorsa doğru PDF'yi birlikte sun, dışarıya gönderilmediğini açıkça belirt. Araç kısıtı nedeniyle “gönderildi” iddiasında bulunma.

## İlk gönderimden sonra 7 ve 30 günlük ölçüm

- Her işletme `Kimlik` ve `Slug` ile bir kez sayılır. Başlangıç zamanı **T0**, doğrulanmış ilk gerçek işletme mesajının İstanbul (`Europe/Istanbul`) tarih ve saatidir. Listeye seçilme, demo hazırlama/yayınlama ve kullanıcı testleri T0 başlatmaz. Önceki metni alan ilk 10 işletme ile yeni metnin gönderim grubu ayrı değerlendirilir.
- İlk gönderim kaydında T0 ve kullanılan mesaj sürümünü mevcut `Not` alanına, insan notlarını koruyarak ekle; aynı bilgiyi iş kaydında işletme kimliğiyle sakla. Takip/PDF gönderimi `Son gönderim tarihi` alanını değiştirse de **ilk gönderimin T0 değeri değişmez**. Yeni sütun veya durum seçeneği bu protokol nedeniyle kendiliğinden oluşturulmaz.
- **7 günlük fiyat talebi oranı:** T0 ile T0 + 7 gün arasında açıkça kapsam/fiyat isteyen benzersiz işletme sayısı / aynı grubun ilk mesaj gönderilen benzersiz işletme sayısı. “Detayları/fiyatı paylaşın” sayılır; ret, otomatik yanıt ve yalnız beğeni sayılmaz. Herhangi bir yanıt sayısı ve teslim durumu tanı için ayrıca tutulur; teslim edildi veya okundu bilgisi varsayılmaz.
- **30 günlük ödeme dönüşümü (ana KPI):** T0 ile T0 + 30 gün arasında kaporası veya ilk ödemesi gerçekten alınmış benzersiz işletme sayısı / aynı grubun ilk mesaj gönderilen benzersiz işletme sayısı. Sözlü “başlayalım” veya fiyat talebi ödeme sayılmaz. Ödeme kanıtı doğrulanmadan satış kaydı üretilmez.
- Her işletmenin penceresi kendi T0 değerinden hesaplanır. 7/30 günü henüz dolmamış işletmeler ve pencere dışındaki geç yanıt/ödemeler ayrı gösterilir; olgunlaşmamış gruplar tamamlanmış gruplarla aynı sonuçmuş gibi karşılaştırılmaz. Bir işletmenin tekrar mesajları paydayı veya müşteri sayısını artırmaz.

## Yedinci gün kullanıcıyla takip kararı

1. T0 + 7 gün dolduğunda yalnız kullanıcıya bu sohbette hatırlat ve takip adaylarını birlikte değerlendirmeyi öner. **Hatırlatma, işletmeye otomatik WhatsApp mesajı, PDF veya başka ileti gönderme talimatı değildir.** Gerçek gönderim kaydı olmayan işletme için takip süresi başlamaz; bugünkü hedefte bulunması 18 Aralık'ta kesin takip adayı olduğu anlamına gelmez.
2. Hatırlatma sırasında ana tablodaki gerçek ilk gönderim, son yanıt, izin ve güncel görüşme bağlamını kontrol et. Satın alanları, açıkça reddedenleri ve yeniden iletişim istemeyenleri takip adaylarından ayır. Yanıt vermiş ve görüşmesi sürenleri yanıtsızlarla aynı metne sokma; yalnız mevcut kanıtı raporla.
3. Kullanıcıyla kimlere, ne zaman ve hangi metinle takip yapılacağını konuş. Kullanıcının ayrıca açık gönderim talimatı gelmeden kimseye mesaj gönderme; sessizlik, hatırlatma zamanının gelmesi veya “7 gün geçti” gönderim yetkisi sağlamaz. `Son yanıt`, gönderim durumu ve tarihi varsayımla güncellenmez.
4. Planlanan ilk gönderim tarihi değişirse kullanıcı hatırlatmasını gerçek T0 kayıtlarına göre yeniden değerlendir. Tarih odaklı hatırlatma henüz gönderim yapılmadığını görürse bunu kullanıcıya bildir; gönderim veya takip tamamlanmış gibi sunma.

## PDF bakımı

Müşteri dosyasının adı ve üst bilgisi taslak etiketi taşımaz. İç rehber dışarı gönderilmez. Paket değiştiğinde üretim kaynağını, müşteri PDF'sini ve ilgili mesajı birlikte güncelle. PDF'yi render edip görünümü, fiyatı, iletişim bağlantılarını ve sayfa sınırlarını kontrol et. PDF repo içinde yerel dosya olarak saklanır, bu protokol herkese açık web yayını gerektirmez.
