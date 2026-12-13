# AGENTS

## Genel Kurallar

- Basitten basla, gereksiz mimari karmasikliga girme.
- Tek repo, tek deploy oncelikli; ayrisma ihtiyaci dogarsa sonra ele alinir.
- Ortak katmanlar tasarimsiz olmalidir: auth, api client, utils, types.
- Agens Local işletme demolarında her dikey için [kilitli özgün şablon](sites/local-demos/README.md#locked-template) zorunludur. Yeni işletme, sektör, şehir, toplu hazırlık, içe aktarma, yayın ve mobil ekran çekiminde bu kuralı uygula. Yalnız kullanıcı açıkça şablon değişikliği isterse değiştir.
- Agens Local dışındaki demolar kendi yerleşimlerini kurabilir.
- `/validate` sayfasi demo degildir, asla subdomain'e tasinmaz.
- DRY (Don't Repeat Yourself): Ortak mantik birden fazla yerde tekrar ediyorsa
  tasarimsiz ortak katmana alin.
- Her sayfada AGENS footer sabit kalir.
- Footer'dan hemen once bir CTA olacak ve bu CTA 'footerCta.txt' dosyasında, FooterCTA reusable component olmali ve tum sayfalarda ayni iskeletle
  kullanilmalidir.

## Iletisim ve Raporlama

- Demo hazırlama talebi, mevcut demo altyapısında canlı yayını ve HTTPS bağlantılarının doğrulanmasını da kapsar; ayrıca yayın onayı bekleme. Kullanıcı yalnız yerel çalışma isterse bu sınırı koru. Müşteriye mesaj/PDF gönderimi ayrı açık talimat gerektirir. Ayrıntılar: [demo hazırlama ve yayın yetkisi](docs/protocols/whatsapp-sales.md#demo-hazırlama-ve-yayın-yetkisi).

- İlk temas görselini hazırlarken, yenilerken veya seçerken testler dahil [480 × 704 CSS piksel çekim kilidini ve kare önizleme kontrolünü](docs/protocols/whatsapp-sales.md#ilk-temas-görselinde-şablon-kontrolü) uygula.

- Yapilan her isten sonra:
  - 1 satirlik commit mesaji oner.
  - Yapilan isi plain Turkce acikla.
  - Kalan is varsa belirt; yoksa next step onerisi ver.
