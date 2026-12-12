# WE-20261212-spam-onleme-ilk-temas

- **Kapsam** · Studio WhatsApp satış protokolü ve ilk mesaj şablonu.
- **Talep ve katkı** · Togay kişiye özel tek tek gönderdiği mesajların spam işaretlendiğini, ücretli toplu gönderim seçeneğini sordu. Yanıttan sonra spam önleme kurallarının kaydedilmesini, bir sonraki mesajda link konmamasını, kişinin önce rehbere kaydedilmesini ve mesajın altına "Bu tarz mesajlar almak istemiyorsanız RET yazmanız yeterli" satırının eklenmesini istedi.
- **Sonuç** · Protokole "Spam önleme ve ilk temas" bölümü eklendi: önce rehbere kaydet, linksiz ilk mesaj, her ilk mesajda ret satırı ve retlerin `İletişim izni`/`Not` alanına işlenmesi, yanıtsız kişiye en erken 3 gün sonra tek takip (ayrı talimatla), mevcut 28/gün ve 10 dakika kuralları, ücretli API'nin izinsiz listeye kullanılmaması, isteğe bağlı telefon/Instagram ön teması. İlk mesaj bölümüne iki taslağa bağlantı ve "onaylanana kadar taslak, yeni gönderim yok" notu eklendi. Yeni dosyalar: `docs/sales/01-demo-whatsapp-v2-taslak.txt` (linksiz ilk mesaj + ret satırı), `docs/sales/01b-demo-link-whatsapp-taslak.txt` (olumlu yanıttan sonra link ve dört fayda). Onaylı `01-demo-whatsapp.txt` değişmedi.
- **Kaynaklar** · Meta izin ve yaptırım sayfaları, Ticari İletişim yönetmeliği (RG 15.07.2015), İYS sayfası (bağlantılar protokolde); ücretli seçenek değerlendirmesi Şablon-Website `docs/work/2026/12/12/WE-20261212-yeni-dikey-adaylari.md` içinde.
- **Doğrulama** · `git diff --check` geçti; protokol ve taslaklar yeniden okundu. Şablonlarda iki değişken (`{{isletme_adi}}`, `{{demo_linki}}`) ayrı mesajlara dağıldı. Dış gönderim, Sheet veya site değişikliği yok.
- **Durum ve kalanlar** · Taslak metinler kullanıcı onayı bekliyor. İYS kaydı açık konu. Sheet'te ret değerinin hangi seçenekle işleneceği ilk ret geldiğinde mevcut alanlara göre belirlenecek.
- **Süre** · Bilinmiyor.

## İkinci taslak: telefon görüntüsü ve "gönderebilirim"

- **Talep ve katkı** · Togay "göndereyim mi?" sorusunu beğenmedi. OG/link yerine sitenin telefondaki ekran görüntüsünün eklenmesini, metnin "gönderebilirim" diye teklif etmesini ve "Niye bir web siteniz olmalı?" bölümünün kalmasını istedi.
- **Sonuç** · `01-demo-whatsapp-v2-taslak.txt`: giriş + "Görselde sitenin telefonda nasıl göründüğünü görebilirsiniz", dört fayda maddesi, "İsterseniz sitenin bağlantısını ve paket detaylarını da gönderebilirim 🙂", ret satırı; linksiz. `01b-demo-link-whatsapp-taslak.txt`: yanıttan sonra kısa link mesajı. Protokolün 2. kuralı görsel ekleme, görselde doğru işletme adı ve Slug eşleşmesi kontrolüyle güncellendi. Ekran görüntüleri Şablon-Website `verticals/pilates/scripts/mobile-screenshot.mjs` ile canlı demodan alınır (390×844, 3x, azaltılmış hareket).
- **Doğrulama** · Pia Pilates demosunda görüntü alındı (1170×2532, yatay taşma yok, işletme adı ve hero tam görünüyor). İlk denemede başsız Chrome pencere boyutuyla sayfa sağdan kesildi; cihaz emülasyonuna geçildi. Açılış geçişi soluk göründüğü için azaltılmış hareket ve yazı tipi beklemesi eklendi. `git diff --check` geçti. Dış gönderim yok.
- **Durum** · İkinci taslak kullanıcı onayı bekliyor; onayla `01-demo-whatsapp.txt` değiştirilecek.
