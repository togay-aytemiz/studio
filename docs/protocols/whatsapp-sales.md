# WhatsApp demo ve web paketi gönderimi

Bu protokol ilk demo paylaşımını ve ilgilenen müşteriye paket PDF'si gönderimini yönetir. Mesajları hazırlamak veya bu protokolü yazmak, dışarıya gönderim talimatı değildir. Kullanıcı belirli müşteri için gönderim istediğinde aşağıdaki akışı uygula.

**Güncel gönderim durumu (10 Aralık 2026): Mevcut 10 yayındaki işletmenin ilk gönderimi tamamlandı.** İlk üçten sonra kullanıcı talimatıyla kalan Reviva, Flow.8, ZG, Peony, Harmoni, Basel ve Pia’ya kendi demo bağlantılarıyla birer kez gönderildi; durum/tarih/kontrol notları ana tabloya işlendi. Bu kayıtlar yeniden ilk mesaj almaz. Yeni işletme veya takip/PDF gönderimi yeni kullanıcı talimatına bağlıdır. Kullanıcının test numarasıyla yapılan denemeler işletme gönderimi sayılmaz.

## Demo hazırlama ve yayın yetkisi

- **11 Aralık 2026 kalıcı kullanıcı tercihi:** İşletme demosu için “hazırla” talimatı; uygun işletmeleri seçme, demo ve OG görselini üretme, mevcut demo altyapısına entegre ederek canlıya alma, HTTPS bağlantılarını doğrulama ve ana tablonun ilgili demo alanlarını güncellemeyi kapsar. Yerel hazırlıktan sonra ayrıca yayın onayı isteme; işi doğrulanmış, paylaşılabilir canlı bağlantılarla tamamla.
- Kullanıcı açıkça “yalnız yerelde”, “yayınlama” veya benzeri bir sınır koyarsa o talimatta kal. Bu tercih mevcut demo altyapısındaki işletme önizlemeleri içindir; yeni altyapı/ücretli hizmet kurma veya müşteri sitesini kendi alan adına taşıma yetkisi sağlamaz. Ana siteyi, önceki demoları ve işletme verisi izolasyonunu koru; noindex, OG ve iletişim kontrollerini sürdür. Yayın başarısızsa kaydı Yayında yapma; gerçek durumu ve engeli bildir.
- “Şimdilik mesaj gönderme” demo hazırlığını ve yayınını durdurmaz. İlk mesaj, takip mesajı, PDF veya başka müşteri iletişimi için kullanıcının ayrıca açık gönderim talimatını bekle. Yayın, `Gönderim durumu`, `Son gönderim tarihi`, `Son yanıt` veya 7/30 günlük T0 başlangıcı oluşturmaz.

## Kullanıcının test numarası

- Kullanıcının kendi numarası: `0507 469 96 92`, uluslararası `+90 507 469 96 92`, WhatsApp hedefi `905074699692`. Kullanıcı bunun test alıcısı olarak protokole kaydedilmesini açıkça istedi. Agens'in müşteriye gösterilen işletme numarasıyla karıştırma.
- “Bana örnek/test mesajı gönder” talimatında bu numarayı kullan. Güncel tablodan yayındaki bir işletmenin demo linkini seçebilirsin. Mesajın alıcısı işletme değil, kullanıcıdır. İşletmenin numarasına test gönderme.
- Aynı link ön izleme kapısını testte de uygula. Test talimatı PDF gönderimini ayrıca kapsamıyorsa yalnız örnek ilk mesajı gönder.
- Kullanıcının test numarasına gönderimi, örnek alınan işletmenin `Gönderim durumu` veya `Son gönderim tarihi` alanına yazma. Testi yerel çalışma kaydında alıcının kullanıcı olduğu açıkça belirtilerek kaydet. İşletmeye gerçek gönderim yapılırsa aşağıdaki normal takip akışı uygulanır.

## Kaynaklar

- **Takip listemiz:** [Agens Local Veri Tablosu](https://docs.google.com/spreadsheets/d/1nuvJrOzQVd4KyjTJOU4bILFsGvwC2hVkFAcAZ8kt6oM/edit?gid=1485398711#gid=1485398711). Müşteri ve demo bağlantıları için güncel ana kaynak budur. `İşletmeler` ana kayıt, `Takip` özet sayfasıdır.
- **Müşteri PDF'si:** [Agens Web Paketi Detayları.pdf](<../../output/pdf/Agens Web Paketi Detayları.pdf>). Paket gönderimindeki tek müşteri eki budur. İç fiyatlandırma rehberi, üretim kodu ve sayfa PNG'leri müşteri eki değildir.
- **Mesajlar:** [ilk demo mesajı](../sales/01-demo-whatsapp.txt), [PDF eşlik mesajı](../sales/02-paket-whatsapp.txt). WhatsApp kalın yazısı için tek yıldız kullanılır. Kısa paragraflar, gerektiğinde liste ve az sayıda emoji korunur.
- İşletme verisi ve takip kaydı işlemlerinde Şablon-Website'nin [Google Sheets protokolünü](<../../../../Şablon-Website/docs/protocols/google-sheets.md>) ve kendi proje talimatlarını uygula. O deponun `data/google-sheets-source.json` dosyası aynı Sheet'i tanımlar. Ana tabloyu yerel Excel ile değiştirme.

## Önce müşteriyi eşleştir

1. Güncel `İşletmeler` sayfasında müşteriyi bul. `Kimlik` ve `Slug` ile eşleştir. Benzer isimleri ve şubeleri ayır. Kullanıcının belirttiği alıcı ile satırdaki işletme/iletişim bilgisinin aynı olduğunu doğrula. Alıcı belirsizse tek kısa soru sor.
2. İlk demo gönderiminde aynı satırın `Demo durumu` ve `Demo bağlantısı` alanlarını oku. `Yayında` olan HTTPS bağlantısının doğru işletmeyi açtığını kontrol et. Kaynak işletmenin `Site adresi` alanını demo bağlantısı sanma. Yerelde hazır veya başarısız demo gönderilmez.
3. `Cep (WhatsApp)`, `Cep uygunluğu`, `İletişim izni`, `Gönderim durumu` ve `Son yanıt` alanlarını dikkate al. Cep uygunluğu tek başına iletişim izni değildir. Önceki yanıt ve görüşme bağlamını koru. Gönderimden önce mükerrer mesaj olup olmadığını kontrol et.

Tablo erişilemiyorsa müşteri/link eşleştirmesini eski görüntüden güncelmiş gibi yapma. Kaynak sınırını bildir. Tablo URL'sini müşteriye gönderme, yalnız onun demo bağlantısını kullan.

## İlk demo mesajı

1. Kullanıcının o müşteri için demo paylaşma talimatını uygula. Genel metin hazırlama talebinde mesajı bu sohbette sun, WhatsApp'a gönderme.
2. Hitabı `Merhaba 👋`, tanıtımı `Agens yazılım firmasından size ulaşıyorum.` olarak kullan. Kişi adı alanı yoktur. Yorumlardan, işletme adından veya birden fazla çalışanın adından muhatap adı tahmin etme. `{{isletme_adi}}` ve `{{demo_linki}}` alanlarını ilgili satırdan doldur. “Hazırladığımız” ifadesini yalnız o işletmenin demosu gerçekten hazırsa kullan.
3. Girişten hemen sonra `Dilerseniz tek seferlik bir ödemeyle bu site sizin olabilir 🤩` davetini ekle. Böylece ücretli site uyarlama teklifinin amacı başta anlaşılır. Fayda paragrafında logo/içerik, müşteri yorumları, hizmet ve iletişim bilgilerinin tek adreste sunulması ile Google'da daha kolay bulunmayı destekleme anlatılır. Kullanıcının son düzeltmesiyle aşağıda yeniden `sizin web siteniz olacak` denmez. Google'da kolayca üst sıra, belirli sıra veya trafik garantisi verilmez; bu fayda müşterinin gerçek yayına alınan sitesine yöneliktir, noindex demo için sıralama iddiası değildir. Zorunlu Agens aylık/yıllık üyeliği olmadığını belirt. Alan adı/barındırma giderleri ilk mesajda anlatılmaz; bu ayrıntılar ilgilenene gönderilen paket mesajında ve PDF'de korunur. Ek hizmetler isteğe bağlıdır. Kaynak kod devri veya tasarımın münhasırlığı ayrıca tanımlanmadıkça sınırsız fikri mülkiyet taahhüdü ekleme. İlk mesajda sayısal fiyat/PDF vermek yerine ilgilenirse kapsam ve fiyatı paylaşma davetini koru.
4. Tek bir açık demo URL'si kullan. Kullanıcının 10 Aralık kararıyla takip tablosundaki mevcut uzun bağlantı korunur; kısa adres veya link kısaltıcı kullanılmaz. Gönderimden önce aşağıdaki **ön izleme kapısını** uygula.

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

- Gönderimden sonra doğru görüşmede mesajın ve gerekiyorsa PDF belge balonunun oluştuğunu doğrula. Bekleyen/başarısız işareti varsa gönderildi deme. Gönderildi bilgisi, teslim edildi veya okundu anlamına gelmez.
- Sonuç belirsizse önce konuşmayı kontrol et. Bilgilendirme/modal ekranı giden balonu gizleyebilir; ekran kapandıktan sonra aynı konuşmanın gerçek geçmişini yeniden oku. Otomatik tekrar deneyerek çift mesaj oluşturma. Yeni bağlayıcı koşul kabulü gerektiren bir ekranda devam etmeden eylem anında kullanıcı onayı al.
- Kullanıcı adı gösterilen alıcıda profil telefonunu doğrula. Telefon gizliyse WhatsApp’ın tam telefon numarası aramasında aynı hesaba verdiği açık “Bu numarayla eşleşiyor” sonucunu kullan ve notta profilin gizli olduğunu belirt; telefon alanı görünmüş gibi raporlama.
- **Her gönderimden hemen sonra, sonraki alıcıya geçmeden önce:** Mesajdaki gerçek demo linkini yeniden aç; doğru işletmenin ana sayfasının yüklendiğini kontrol et. Aynı satırın Google Maps `ftid` bağlantısındaki işletme adı/adres/telefonunu güncel oku. Maps telefonu = tablodaki telefon = mesajın gönderildiği WhatsApp alıcısı eşleşmesini doğrula. Bir uyuşmazlık veya açılış hatasında sonraki gönderimi durdur; gerçekleşmiş gönderimi silmeden sorunu ve düzeltme ihtiyacını kaydet.
- Gönderim doğrulanınca aynı `Kimlik` / `Slug` satırında mevcut `Gönderim durumu` seçeneğini ve `Son gönderim tarihi` alanını hemen güncelle. Tarih/saat İstanbul saatidir. Kontrol sonucunu gerekiyorsa `Not` alanına, mevcut notları koruyarak ekle; PDF gönderimiyse belirt. Gerçek gönderimin durumunu, sonradan görülen site/telefon hatasını gizlemek için boş bırakma. `Son yanıt` yalnız gerçek müşteri yanıtıyla değişir. Gönderim yapılmadıysa durum/tarih yazılmaz; `Takip` istatistikleri elle düzenlenmez.
- Satıra yazmadan önce güncel kimlik ve seçili hücre adresini kontrol et. İş bitince yeniden dışa alınan tabloda yalnız yetkili gönderim hücrelerinin değiştiğini, diğer kayıtların ve formüllerin korunduğunu doğrula.
- WhatsApp'a veya dosya ekleme aracına erişim yoksa bu sohbette metni ve doğru PDF'yi birlikte sun, dışarıya gönderilmediğini açıkça belirt. Araç kısıtı nedeniyle “gönderildi” iddiasında bulunma.

## PDF bakımı

Müşteri dosyasının adı ve üst bilgisi taslak etiketi taşımaz. İç rehber dışarı gönderilmez. Paket değiştiğinde üretim kaynağını, müşteri PDF'sini ve ilgili mesajı birlikte güncelle. PDF'yi render edip görünümü, fiyatı, iletişim bağlantılarını ve sayfa sınırlarını kontrol et. PDF repo içinde yerel dosya olarak saklanır, bu protokol herkese açık web yayını gerektirmez.
