// Paired routes and copy for the main site. Project IDs refer to the existing portfolio.
export const services = [
  {
    projectId: 'lumiso-crm',
    tr: {
      path: '/ozel-web-yazilimi/',
      name: 'Özel web yazılımı',
      title: 'Özel Web Yazılımı ve Müşteri Portalı Geliştirme | Agens',
      description: 'Excel ve e-postaya dağılmış satış, teslimat ve onay süreçlerinizi tek yerde takip edin. Agens ile özel web yazılımı ve müşteri portalı projenizi planlayın.',
      intro: 'Teklif Excel’de, müşteri onayı e-postada, teslim tarihi bir ekip arkadaşınızın takviminde kalıyor. Herkesin aynı kaydı takip edebileceği web uygulamaları geliştiriyoruz.',
      example: 'Lumiso CRM’de fotoğraf stüdyoları aynı müşteri kaydından çekim tarihini ve kaporayı takip eder. Müşteri fotoğraflarını galeriden seçer, ekip hangi kareleri teslim edeceğini görür.',
      heading: 'Müşteri portalının ilk sürümünde neler olmalı?',
      scope: 'Örneğin bir bayinin siparişini ele alalım. Bayi ürün ve adet seçer, satış ekibi fiyatı onaylar, depo sevkiyat tarihini girer. Bayi, ekibi aramadan siparişinin hangi aşamada olduğunu görebiliyorsa ilk sürüm işini yapıyor.',
      questions: [
        ['Hazır bir CRM yeterli olur mu?', 'Yalnızca müşteri ve görüşme kaydı tutuyorsanız önce hazır bir CRM deneyin. Her bayi farklı bir fiyat listesi görüyorsa veya siparişler tutara göre farklı kişilerin onayından geçiyorsa özel yazılımı değerlendirin.'],
        ['Mevcut kayıtlarımı nasıl taşırım?', 'Önce örnek bir Excel dosyasında aynı müşteriye ait satırları nasıl eşleştireceğimizi belirleriz. Test aktarımında siparişleri ve tutarları eski sistemle karşılaştırırız.'],
        ['Web yazılımı fiyatını ne belirler?', 'Kimin hangi verileri görebildiği, geçmiş kayıtların durumu ve muhasebe bağlantısı iş yükünü değiştirir. Siparişleri dosya olarak dışa aktarmak ile stokları iki sistemde anlık güncellemek ayrı kapsamlardır.']
      ],
      prompt: 'Ekibiniz bugün hangi bilgiyi iki kez giriyor? Kullandığınız araçları ve bu kaydı kimlerin görmesi gerektiğini yazın.',
      action: 'Web projemi anlatayım'
    },
    en: {
      path: '/en/custom-web-development/',
      name: 'Custom web development',
      title: 'Custom Web Development and Customer Portals | Agens',
      description: 'Track sales, approvals and deliveries in one place. Plan a custom web application or customer portal with Agens, from data migration to integrations.',
      intro: 'The quote lives in a spreadsheet, the approval in an email and the delivery date on a colleague’s calendar. We build web apps that let everyone work from the same record.',
      example: 'In Lumiso CRM, photography studios track the shoot date and deposit on the same client record. Clients choose photos in a gallery, so the studio knows which shots to deliver.',
      heading: 'What belongs in the first version of a customer portal?',
      scope: 'Take a wholesale order. A dealer picks products and quantities, sales approves the price and the warehouse sets a dispatch date. The first release earns its keep when dealers can check order status without calling your team.',
      questions: [
        ['Would an off-the-shelf CRM work?', 'If you only need to log contacts and calls, try an existing CRM first. Custom software is worth considering when each dealer sees different prices or an order total determines who can approve it.'],
        ['How do we move existing records?', 'We use a sample spreadsheet to agree on how to match records for the same customer. A trial import lets us compare orders and totals with your original system.'],
        ['What determines the cost of a web app?', 'User permissions, the state of historical records and accounting integrations affect the estimate. Exporting orders to a file takes less work than keeping stock levels in sync across two systems in real time.']
      ],
      prompt: 'What does your team enter twice? Tell us which tools you use and who needs access to the record.',
      action: 'Discuss my web app'
    }
  },
  {
    projectId: 'biriko',
    tr: {
      path: '/mobil-uygulama-gelistirme/',
      name: 'Mobil uygulama geliştirme',
      title: 'iOS ve Android Mobil Uygulama Geliştirme | Agens',
      description: 'Mobil uygulama yaptırmak isteyen ekipler için iOS ve Android geliştirme. İlk sürümün özelliklerini, platform seçimini ve maliyeti Agens ile netleştirin.',
      intro: 'Müşteriniz ders saatini değiştirmek için her seferinde size yazıyorsa boş saatleri telefonundan seçebilsin. iOS ve Android uygulamalarını, kullanıcıların tekrar tekrar yaptığı işlerden yola çıkarak tasarlıyoruz.',
      example: 'Biriko’da çiftler ev işlerini sırayla üstlenir. iPhone uygulaması görev sırası gelen kişiye hatırlatma gönderir ve tamamlanan işleri ortak takvimde gösterir.',
      heading: 'İlk sürümde kullanıcı neyi tamamlayabilmeli?',
      scope: 'Bir ders rezervasyonu uygulamasında üye boş saati bulur, hakkını kullanır ve onay alır. Son kontenjanı iki kişi aynı anda seçerse yalnızca birinin hakkı düşmeli. Bu ayrıntıyı ilk sürümde test eder, arkadaş daveti gibi ek özellikleri sonraya bırakırız.',
      questions: [
        ['Mobil site mi, telefon uygulaması mı?', 'Müşteriniz yılda bir kez form dolduruyorsa mobil uyumlu bir web sayfası yeterli olabilir. Haftalık rezervasyon, düzenli hatırlatma veya çevrimdışı çalışma ihtiyacı varsa uygulamayı değerlendirin.'],
        ['Önce iOS mu, Android mi?', 'Mevcut web trafiğinizdeki cihaz dağılımı ve ilk denemeye katılacak kişilerin telefonları iyi bir başlangıçtır. İki platformu aynı anda hedefliyorsanız test ve mağaza hazırlığını ikisi için de planlarız.'],
        ['Mobil uygulama geliştirme maliyetini ne değiştirir?', 'Hazır bir randevu sistemine bağlanmakla takvim ve üyelik altyapısını baştan kurmak farklı işlerdir. Ödeme, çevrimdışı erişim ve yönetim panelini teklifte ayrı ayrı ele alırız.']
      ],
      prompt: 'Kullanıcı uygulamayı neden tekrar açacak? İlk yapacağı işlemi ve hedeflediğiniz telefonları yazın.',
      action: 'Uygulamamı planlayalım'
    },
    en: {
      path: '/en/mobile-app-development/',
      name: 'Mobile app development',
      title: 'iOS and Android Mobile App Development | Agens',
      description: 'Plan an iOS or Android app with Agens. Decide which features belong in the first release, which devices to support and what affects development costs.',
      intro: 'If customers have to text you every time they reschedule a class, let them pick an open slot on their phone. We design iOS and Android apps around the tasks people come back to.',
      example: 'In Biriko, couples take turns doing household chores. The iPhone app reminds the person whose turn it is and lets both partners see their shared schedule.',
      heading: 'What should a user be able to finish on day one?',
      scope: 'In a class booking app, a member finds a slot, uses a credit and gets confirmation. If two people tap the last spot at once, only one should lose a credit. We test that in the first release. Friend invites can wait.',
      questions: [
        ['Do I need an app or a mobile website?', 'A mobile website may be enough for an annual form. Weekly bookings, recurring reminders or offline work can justify a dedicated app.'],
        ['Should we launch on iOS or Android first?', 'Start with the device mix in your web analytics and the phones your first testers use. If you need both platforms on day one, we plan testing and store submissions for each.'],
        ['What affects mobile app development costs?', 'Connecting to an existing booking system takes different work from building a calendar and membership system from scratch. We scope payments, offline access and admin tools separately.']
      ],
      prompt: 'What will bring users back? Tell us the first task they need to complete and which phones they use.',
      action: 'Plan my app'
    }
  },
  {
    projectId: 'askqualy',
    tr: {
      path: '/yapay-zeka-otomasyonu/',
      name: 'Yapay zekâ otomasyonu',
      title: 'Yapay Zekâ Otomasyonu ve WhatsApp Entegrasyonu | Agens',
      description: 'WhatsApp ve Instagram mesajlarından teklif taleplerini ayırın. Agens ile sık sorulan soruları yanıtlayan ve gerektiğinde ekibinize devreden bir asistan kurun.',
      intro: 'Ekibiniz aynı fiyat sorusunu yanıtlarken satın almaya hazır bir müşterinin mesajı arada kalabilir. WhatsApp ve Instagram taleplerini konuya göre ayıran, eksik bilgileri soran asistanlar geliştiriyoruz.',
      example: 'AskQualy, dört mesajlaşma kanalını tek gelen kutusunda birleştirir. Asistan işletmenin bilgi bankasından yanıt verir. Ekip üyesi konuşmayı devraldığında önceki mesajları da görür.',
      heading: 'Bir teklif talebi ekibinize nasıl ulaşır?',
      scope: '“Düğün çekimi ne kadar?” mesajında asistan önce tarih ve şehir sorar. Standart paketleri onaylı listeden gösterir. Müşteri şehir dışı çekim isterse özel fiyat vermeyi fotoğrafçıya bırakır ve topladığı bilgileri onunla paylaşır.',
      questions: [
        ['Hangi işlerde yapay zekâ gerekir?', 'Her randevudan bir gün önce aynı mesajı göndermek için zamanlayıcı yeterli. Serbest metinden tarih, hizmet türü ve müşteri niyetini çıkarmak için yapay zekâ kullanabiliriz.'],
        ['Yanlış cevap riskini nasıl azaltırız?', 'Yanıt kaynaklarını ve insan onayı gereken konuları birlikte belirleriz. Önce anonim örneklerle yanıtları kontrol eder, bilgi kaynağında cevabı olmayan soruların ekibe gidip gitmediğini sınarız.'],
        ['Otomasyonun aylık maliyeti nasıl hesaplanır?', 'Kanal ücretlerini, konuşma başına mesaj sayısını ve model kullanımını ayrı hesaplarız. Pilot sırasında bir talebi sonuçlandırmak için ekibin harcadığı zamanı da ölçerek maliyetle karşılaştırabilirsiniz.']
      ],
      prompt: 'En sık gelen soruyu kişisel bilgi paylaşmadan yazın. Hangi kanaldan geldiğini ve ne zaman ekibin devralması gerektiğini ekleyin.',
      action: 'Sürecimi anlatayım'
    },
    en: {
      path: '/en/ai-automation/',
      name: 'AI automation',
      title: 'AI Workflow Automation and WhatsApp Integration | Agens',
      description: 'Spot quote requests in WhatsApp and Instagram messages. Build an AI assistant with Agens to answer common questions and hand exceptions to your team.',
      intro: 'While your team answers the same pricing question again, a buyer ready to book can slip through. We build assistants that sort WhatsApp and Instagram messages by intent and ask for missing details.',
      example: 'AskQualy brings four messaging channels into one inbox. The assistant draws on the company’s knowledge base. When a team member takes over, they can see the full conversation.',
      heading: 'How does a quote request reach your team?',
      scope: 'When someone asks “How much for wedding photos?”, the assistant asks for the date and location, then shows approved packages. For a destination wedding, it passes those details to the photographer who sets the custom price.',
      questions: [
        ['Which tasks actually need AI?', 'A timer can send the same reminder the day before every appointment. AI can help extract a date, service type and customer intent from a free-form message.'],
        ['How do you reduce incorrect answers?', 'We agree on approved sources and topics that need human review. We test responses on anonymised examples and check that questions without a documented answer reach the team.'],
        ['What determines monthly running costs?', 'We estimate channel fees, messages per conversation and model usage separately. During a pilot, you can compare the cost with the time your team spends resolving each request.']
      ],
      prompt: 'Share a frequent question without personal details. Tell us which channel it comes through and when your team should step in.',
      action: 'Discuss my workflow'
    }
  }
];
