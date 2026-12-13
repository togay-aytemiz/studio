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

- Yapilan her isten sonra:
  - 1 satirlik commit mesaji oner.
  - Yapilan isi plain Turkce acikla.
  - Kalan is varsa belirt; yoksa next step onerisi ver.
