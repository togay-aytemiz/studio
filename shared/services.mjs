// Paired routes and copy for the main site. Project IDs refer to the existing portfolio.
export const services = [
  {
    projectId: 'lumiso-crm',
    tr: {
      path: '/ozel-web-yazilimi/',
      name: 'Özel web yazılımı',
      title: 'İşletmeler İçin Özel Web Yazılımı Geliştirme | Agens',
      description: 'Excel ve e-postaya dağılmış satış, teslimat ve onay süreçlerinizi tek yerde takip edin. Agens ile ekibinizin kullanacağı web uygulamasını planlayın.',
      intro: 'Teklif Excel’de, müşteri onayı e-postada, teslim tarihi bir ekip arkadaşınızın takviminde kalıyor. Herkesin aynı kaydı takip edebileceği web uygulamaları geliştiriyoruz.',
      example: 'Lumiso CRM’de fotoğraf stüdyoları aynı müşteri kaydından çekim tarihini ve kaporayı takip eder. Müşteri fotoğraflarını galeriden seçer, ekip hangi kareleri teslim edeceğini görür.',
      heading: 'İlk sürümde hangi iş akışı yer almalı?',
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
      title: 'Custom Web Application Development for Businesses | Agens',
      description: 'Track sales, approvals and deliveries in one place. Plan a web application for your team with Agens, from data migration to integrations.',
      intro: 'The quote lives in a spreadsheet, the approval in an email and the delivery date on a colleague’s calendar. We build web apps that let everyone work from the same record.',
      example: 'In Lumiso CRM, photography studios track the shoot date and deposit on the same client record. Clients choose photos in a gallery, so the studio knows which shots to deliver.',
      heading: 'Which workflow should we build first?',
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
  },
  {
    projectId: 'lumiso-crm',
    tr: {
      path: '/kurumsal-web-sitesi/',
      name: 'Kurumsal web sitesi tasarımı',
      title: 'Kurumsal Web Sitesi Tasarımı ve Geliştirme | Agens',
      description: 'Hizmetlerinizi örnek çalışmalarla anlatan, mobilde teklif almayı kolaylaştıran ve ekibinizin güncelleyebildiği kurumsal web siteleri tasarlıyoruz.',
      intro: 'Bir alıcı sitenize girdiğinde kendi işine benzeyen bir örnek arar. Hizmetlerinizi ilgili projelerle birlikte sunuyor, ziyaretçinin o sayfadan teklif istemesini sağlıyoruz.',
      example: 'Lumiso CRM’de fotoğrafçılar ne yapabileceklerini gerçek ekranlardan görebilir. Bir çekimin takvimdeki yerini ve müşterinin fotoğraf seçtiği galeriyi ayrı ayrı inceleyebilirler.',
      heading: 'Hangi hizmetlere ayrı sayfa açmalı?',
      scope: 'Örneğin bir mobilya üreticisinin otel projeleriyle ev mutfakları farklı alıcılara hitap eder. Otel sayfasında oda sayısını, üretim kapasitesini ve teslim takvimini ele alırız. Mutfak sayfasında önce bitmiş işleri gösterir, ardından ölçü randevusu sunarız.',
      questions: [
        ['Eski sitemin adresleri değişir mi?', 'Önce arama trafiği alan sayfaları çıkarırız. Adresi değişen her sayfayı yeni sitedeki karşılığına yönlendiririz.'],
        ['İçeriği kim günceller?', 'Ekibiniz sık sık yeni proje ekliyorsa yönetim panelinde görsel, açıklama ve ilgili hizmet alanları hazırlarız. Birlikte örnek bir proje yayımlarız.'],
        ['Fiyatı ne belirler?', 'Özgün sayfa tasarımlarının sayısı, içerik hazırlığı, dil seçenekleri ve tekliflerin CRM’e aktarılması gibi işleri ayrı ayrı fiyatlandırırız.']
      ],
      prompt: 'Varsa sitenizin adresini ve en çok hangi hizmet için talep almak istediğinizi yazın.',
      action: 'Web sitesi teklifi iste'
    },
    en: {
      path: '/en/corporate-web-design/',
      name: 'Corporate web design',
      title: 'Corporate Website Design and Development | Agens',
      description: 'Show buyers relevant work and let them request a quote from their phone. We build corporate websites that your team can update as your business grows.',
      intro: 'Buyers want to see work like theirs before they contact you. We pair each service with relevant projects and give visitors a way to request a quote right on that page.',
      example: 'Lumiso CRM gives photographers a concrete view of the product, from a shoot on the calendar to the gallery where clients choose their photos.',
      heading: 'Which services need their own pages?',
      scope: 'A furniture maker serving both hotels and homeowners has two distinct audiences. For hotels, we could show room counts, production capacity and delivery schedules. For kitchens, we would lead with finished work and an option to book a measuring visit.',
      questions: [
        ['Will my existing URLs change?', 'We identify the pages that bring in search traffic. Where an address changes, we redirect it to the corresponding page on the new site.'],
        ['Can we publish our own projects?', 'We can set up fields for photos, copy and related services in your content editor. We publish a sample project with your team.'],
        ['What affects the quote?', 'We price distinct page layouts, content preparation, languages and integrations such as sending enquiries to your CRM separately.']
      ],
      prompt: 'Share your current website if you have one and the service you want more enquiries for.',
      action: 'Request a website quote'
    }
  },
  {
    projectId: 'biriko',
    tr: {
      path: '/mvp-gelistirme/',
      name: 'Girişimler için MVP geliştirme',
      title: 'Startup MVP Geliştirme ve İlk Ürün Tasarımı | Agens',
      description: 'İlk müşterinizin deneyebileceği bir MVP geliştirelim. Ürün fikrinizi tek bir kullanım senaryosuna indirin ve pilotta neyi ölçeceğinizi belirleyin.',
      intro: 'İlk müşteriniz ürünü neden ikinci kez açsın? Bu soruyu gerçek kullanıcılarla sınayabileceğiniz bir ilk sürüm geliştiriyoruz. Hangi özelliklerin bekleyebileceğini birlikte belirliyoruz.',
      example: 'Biriko’da çiftler ev işlerini paylaşır ve tamamladıkları görevler için puan toplar. Böyle bir üründe ilk deneme, iki kişinin aynı görev listesine tekrar dönüp dönmediğini ölçebilir.',
      heading: 'İlk sürümden neleri çıkarabiliriz?',
      scope: 'Örneğin özel ders pazarında önce öğrencinin öğretmen bulup ders ayırtmasını sınayalım. İlk öğretmenleri ekibiniz elle ekleyebilir. Öğrenci talep bırakır, öğretmen saati onaylar. İkinci dersini ayırtan öğrenci sayısı, sonraki yatırım kararınıza yardımcı olur.',
      questions: [
        ['Önce prototip yeterli mi?', 'Kullanıcıların ekranları anlayıp anlamadığını görmek için tıklanabilir bir prototip yeterli olabilir. Gerçek sipariş veya tekrar kullanım ölçülecekse çalışan bir sürüm gerekir.'],
        ['Süre ve bütçeyi nasıl netleştiririz?', 'İlk kullanıcının tamamlayacağı işi, gerekli bağlantıları ve pilotta elle yapabileceğiniz işleri listeleriz. Tahmini bu kapsama göre çıkarırız.'],
        ['Pilottan sonra ne olacak?', 'Kullanıcıların nerede ayrıldığını görüşme notlarıyla birlikte inceleriz. Sonraki sürümde hangi sorunu çözeceğinize bu bulgularla karar verebilirsiniz.']
      ],
      prompt: 'İlk kullanıcınız kim ve ürünü açtığında hangi işi bitirebilmeli? Fikrinizi birkaç cümleyle anlatın.',
      action: 'MVP kapsamını görüşelim'
    },
    en: {
      path: '/en/mvp-development/',
      name: 'MVP development for startups',
      title: 'Startup MVP Design and Development | Agens',
      description: 'Build a first release that customers can try. We help founders choose a core task, decide what to leave out and measure how people use the pilot.',
      intro: 'What would bring your first customer back? We build a minimum viable product to test that question with real users. Together we decide which features can wait.',
      example: 'In Biriko, couples share chores and earn points for completed tasks. A pilot for a product like this could measure whether both partners return to the shared list.',
      heading: 'What can we leave out of the first release?',
      scope: 'Take a tutoring marketplace. First, test whether a student can find a tutor and book a lesson. Your team can add the first tutors by hand. Students send requests and tutors confirm times. The number of students who book again can guide your next investment.',
      questions: [
        ['Would a prototype be enough?', 'A clickable prototype can show whether people understand the screens. To measure real orders or repeat use, you need a working release.'],
        ['How do you estimate cost and time?', 'We map the task your first user needs to complete, the required integrations and the work you can handle manually during the pilot. That defines the estimate.'],
        ['What happens after the pilot?', 'We look at where users drop out alongside their interview feedback. You can use that evidence to choose the next problem to tackle.']
      ],
      prompt: 'Tell us who your first user is and what they need to finish when they open your product.',
      action: 'Discuss my MVP scope'
    }
  },
  {
    projectId: 'lumiso-crm',
    tr: {
      path: '/saas-yazilim-gelistirme/',
      name: 'SaaS yazılım geliştirme',
      title: 'B2B SaaS Yazılım Geliştirme ve Abonelik Sistemleri | Agens',
      description: 'Birden fazla şirkete abonelikle sunacağınız B2B SaaS ürününü tasarlayalım. Firma hesaplarını, ekip yetkilerini ve paket sınırlarını birlikte planlayın.',
      intro: 'Yeni bir müşteri kazandığınızda ekibiniz her seferinde ayrı kurulum yapıyorsa büyümek zorlaşır. Her firmanın kendi hesabını açıp ekibini davet edebildiği abonelik tabanlı yazılımlar geliştiriyoruz.',
      example: 'Fotoğraf stüdyoları için geliştirdiğimiz Lumiso CRM, çekim planı, kapora ve galeri teslimini aynı projede toplar. Bu iş akışı, ürünü farklı stüdyolara sunmanın temelini oluşturur.',
      heading: 'Paket değişince müşterinin verileri ne olur?',
      scope: 'Örneğin bir firma beş kişilik paketten üç kişilik pakete geçiyor. Yönetici önce aktif kalacak üyeleri seçebilir. Eski kayıtların sahibi görünmeye devam eder. Bu tür kuralları ödeme ve yetki ekranlarını hazırlamadan önce netleştiririz.',
      questions: [
        ['Firmaların kayıtlarını nasıl ayırırsınız?', 'Her istekte kullanıcının ilgili firmaya ve kayda erişimini denetleriz. Bir firmanın hesabıyla diğerinin dosyasını açmayı deneyerek sınırları test ederiz.'],
        ['Pilot sürüme ödeme sistemi şart mı?', 'İlk şirketlere faturayı doğrudan kesiyorsanız abonelik tarihlerini panelden yöneterek başlayabilirsiniz. Otomatik yenilemeyi daha sonra ekleyebiliriz.'],
        ['Hangi giderler düzenli olur?', 'Sunucu, dosya depolama, e-posta ve ödeme hizmetlerini kullanım senaryolarına göre hesaplarız. Böylece yeni bir müşteri eklemenin yaklaşık maliyetini görebilirsiniz.']
      ],
      prompt: 'Ürünü hangi şirketlere satmak istediğinizi ve bugün her yeni müşteri için neleri elle yaptığınızı yazın.',
      action: 'SaaS projemi görüşelim'
    },
    en: {
      path: '/en/saas-development/',
      name: 'SaaS development',
      title: 'B2B SaaS Development and Subscription Software | Agens',
      description: 'Build a B2B subscription product for multiple companies. Plan company accounts, team permissions, pricing tiers and the cost of serving each new customer.',
      intro: 'Setting up a separate installation for every new customer slows down sales. We build subscription software where each company can set up its own account and invite its team.',
      example: 'We built Lumiso CRM around the work photography studios share. Each project brings together shoot scheduling, deposits and gallery delivery.',
      heading: 'What happens to customer data when a plan changes?',
      scope: 'Suppose a company switches from five seats to three. The administrator could choose which members stay active while past records still show the original authors. We agree on these rules before building billing and access controls.',
      questions: [
        ['How do you separate company records?', 'We check access to the company and the requested record on each request. Tests include trying to open a file from another company’s account.'],
        ['Does a pilot need online payments?', 'If you invoice the first customers directly, you can start by managing subscription dates in an admin panel. We can add automatic renewals later.'],
        ['Which costs recur?', 'We estimate hosting, storage, email and payment costs for different usage patterns so you can see the likely cost of adding a customer.']
      ],
      prompt: 'Tell us which companies you plan to sell to and what you do manually for each new account today.',
      action: 'Discuss my SaaS product'
    }
  },
  {
    projectId: 'lumiso-crm',
    tr: {
      path: '/musteri-portali/',
      name: 'Müşteri portalı geliştirme',
      title: 'Müşteri Portalı Geliştirme ve Online Onay Sistemi | Agens',
      description: 'Müşterileriniz sipariş durumunu görebilsin, dosya yükleyip son taslağı onaylayabilsin. Mevcut sisteminize bağlı bir müşteri portalı geliştirelim.',
      intro: 'Bir müşteri eski taslağı onayladığında hangi dosyanın üretime gireceği karışır. Her müşterinin güncel dosyayı, bekleyen kararları ve önceki onaylarını görebildiği bir portal hazırlıyoruz.',
      example: 'Lumiso CRM’de fotoğrafçı çekimden sonra müşteriye özel bir galeri paylaşır. Müşteri istediği kareleri işaretler. Stüdyo albüme girecek fotoğrafları aynı galeride görür.',
      heading: 'Bir müşteri onayını nasıl kaydederiz?',
      scope: 'Bir matbaa ambalaj tasarımını yükler. Müşteri baskı öncesi düzeltme isterse yorumunu o sürüme ekler. Matbaa yeni dosyayı yüklediğinde müşteri son hâlini onaylar. Üretim ekibi hangi sürümü kimin ne zaman onayladığını görür.',
      questions: [
        ['Herkes hesap açmak zorunda mı?', 'Tek seferlik bir inceleme için süresi sınırlı bağlantı uygun olabilir. Düzenli siparişlerde ve hassas belgelerde kimlik doğrulama adımını dosyanın niteliğine göre belirleriz.'],
        ['Mevcut sipariş programım kalabilir mi?', 'Programın veri paylaşımı seçeneklerini inceleriz. Uygun bir bağlantı varsa durum bilgisini doğrudan oradan okuyabiliriz.'],
        ['Müşterim hangi bilgileri görür?', 'Müşteriye açık alanları birlikte seçeriz. Örneğin tahmini teslim tarihini paylaşırken maliyet hesabını ve iç yazışmaları ekibinize ayırabiliriz.']
      ],
      prompt: 'Müşterilerinizin en sık sorduğu durumu veya e-postayla onayladığı belge türünü yazın.',
      action: 'Portal teklifi iste'
    },
    en: {
      path: '/en/customer-portal-development/',
      name: 'Customer portal development',
      title: 'Customer Portal Development and Online Approvals | Agens',
      description: 'Give clients a place to check orders, upload files and approve the latest draft. Connect a custom customer portal to your existing software.',
      intro: 'When a client signs off on an old draft, production has to stop and check which file to use. We build portals where clients can see the current file, pending decisions and past approvals.',
      example: 'In Lumiso CRM, photographers share a private gallery after a shoot. The client selects photos and the studio sees which shots to include in the album.',
      heading: 'How do we record client approval?',
      scope: 'A print shop uploads a packaging design. The client leaves corrections against that version. When the printer uploads the revised file, the client approves it. Production can see exactly who approved which version and when.',
      questions: [
        ['Does every client need an account?', 'An expiring link may suit a one-off review. For ongoing orders and sensitive documents, we choose an identity check suited to the material.'],
        ['Can I keep my order software?', 'We review its data sharing options. With a suitable integration the portal can read order status directly from your system.'],
        ['What can clients see?', 'We choose the fields to share with clients. For instance, you could show a delivery estimate while keeping costs and internal notes private.']
      ],
      prompt: 'Tell us which updates clients request most often or what they approve by email today.',
      action: 'Request a portal quote'
    }
  },
  {
    projectId: 'askqualy',
    tr: {
      path: '/yapay-zeka-chatbot/',
      name: 'Yapay zekâ chatbot geliştirme',
      title: 'Web Sitesi için Yapay Zekâ Chatbot Geliştirme | Agens',
      description: 'Web sitenizde ürün sorularını kendi dokümanlarınızla yanıtlayan ve belirsiz talepleri destek ekibine aktaran bir yapay zekâ asistanı geliştirelim.',
      intro: 'Bir alıcı ürünün kendi cihazıyla çalışıp çalışmayacağını öğrenmek için bütün kataloğu okumak zorunda kalmasın. Web siteniz için doğru modeli soran ve yanıtı onayladığınız belgelerde arayan bir sohbet asistanı geliştiriyoruz.',
      example: 'AskQualy’de asistan, işletmenin bilgi bankasını kullanır ve eksik bilgileri müşteriye sorar. Gerektiğinde ekip üyesi konuşmayı geçmişiyle birlikte devralır.',
      heading: 'Belgede yanıt yoksa asistan ne yapmalı?',
      scope: 'Bir yedek parça kataloğunda aynı modelin farklı üretim yılları olabilir. Asistan yıl bilgisini ister. Uyum tablosunda o yıl yoksa müşteriye bunu söyler ve parça koduyla model bilgisini bir uzmana iletmeyi önerir.',
      questions: [
        ['Hangi içerikleri hazırlamalıyım?', 'Güncel katalog, kullanım kılavuzu ve sık sorulan sorularla başlayabiliriz. İki kaynak çelişirse hangisinin geçerli olduğunu ekibiniz belirler.'],
        ['Cevapları nasıl test ederiz?', 'Yanıtını bildiğimiz soruları, eksik bilgi içeren talepleri ve kapsam dışı örnekleri ayrı ayrı deneriz. Hatalı yanıtları ve gereksiz devirleri inceleriz.'],
        ['Aylık maliyeti ne etkiler?', 'Görüşme sayısı, konuşmaların uzunluğu ve kullanılan model maliyeti etkiler. Pilot görüşmelerden yola çıkarak aylık kullanım için bir aralık hesaplayabiliriz.']
      ],
      prompt: 'Ziyaretçilerinizin sorduğu bir ürün sorusunu ve ekibinizin yanıtı nerede bulduğunu paylaşın.',
      action: 'Chatbot projemi görüşelim'
    },
    en: {
      path: '/en/ai-chatbot-development/',
      name: 'AI chatbot development',
      title: 'AI Chatbot Development for Websites | Agens',
      description: 'Answer product questions on your website using your own documentation. Build an AI chatbot that passes uncertain cases to a member of your support team.',
      intro: 'A buyer should be able to check compatibility without reading your entire catalogue. We build website assistants that ask for the right model and look for an answer in documents you approve.',
      example: 'The AskQualy assistant draws on a company knowledge base and asks customers for missing details. A team member can take over with the conversation history at hand.',
      heading: 'What if the documents have no answer?',
      scope: 'A parts catalogue might list several model years. The assistant asks for the year. If the compatibility chart skips that year, the assistant explains the gap and offers to send the model and part number to a specialist.',
      questions: [
        ['Which materials should I prepare?', 'Start with current catalogues, manuals and common questions. Your team decides which source takes precedence when documents disagree.'],
        ['How do you test answers?', 'We test known answers, incomplete questions and topics outside the agreed scope separately. We review incorrect replies and unnecessary handovers.'],
        ['What affects monthly costs?', 'Conversation volume, message length and model choice all matter. Pilot conversations help us estimate a monthly range.']
      ],
      prompt: 'Share a question your visitors ask and where your team looks up the answer.',
      action: 'Discuss my chatbot'
    }
  },
  {
    projectId: 'askqualy',
    tr: {
      path: '/whatsapp-bot/',
      name: 'WhatsApp bot geliştirme',
      title: 'WhatsApp Bot Geliştirme ve CRM Entegrasyonu | Agens',
      description: 'WhatsApp üzerinden gelen talepleri satış ekibinize aktarın. Botun hangi bilgileri soracağını, CRM kaydını ve temsilciye geçişi birlikte planlayalım.',
      intro: 'Müşteri WhatsApp’ta ölçülerini yazıp fotoğraf gönderiyor. Satış temsilcisi konuşmaya katıldığında aynı bilgileri tekrar sormasın. Teklif için gereken ayrıntıları toplayan ve ekibinize aktaran bir bot kuruyoruz.',
      example: 'AskQualy’de WhatsApp mesajları ekibin ortak gelen kutusuna düşer. Temsilci müşterinin önceki yanıtlarını görerek konuşmaya devam eder.',
      heading: 'WhatsApp mesajı nasıl teklif kaydına dönüşür?',
      scope: 'Örneğin bir nakliye firması için bot önce çıkış ve varış ilçelerini, ardından taşınma tarihini sorabilir. Müşteri bu bilgileri ilk mesajında verdiyse yalnızca eksik alanları ister. Satış ekibi kaydı açar, araç durumunu kontrol eder ve fiyatı kendisi verir.',
      questions: [
        ['Mevcut numaramı kullanabilir miyim?', 'Önce numaranın hangi hesapta kayıtlı olduğunu ve bağlantı seçeneklerini kontrol ederiz. Geçiş planını numaranızda değişiklik yapmadan önce paylaşırız.'],
        ['Temsilci devralınca bot susar mı?', 'Devri açık bir işlem olarak tasarlarız. Temsilci konuşmayı aldığında otomatik yanıtlar durur. Botun ne zaman yeniden devreye gireceğini birlikte belirleriz.'],
        ['CRM bağlantısı olmadan başlayabilir miyiz?', 'Evet. İlk aşamada talepleri ortak kutuda ekibinize yönlendirebiliriz. Hangi alanlara ihtiyaç duyduğunuz netleşince CRM bağlantısını ekleyebiliriz.']
      ],
      prompt: 'WhatsApp üzerinden hangi talebi aldığınızı ve temsilcinin fiyat vermeden önce neleri bilmesi gerektiğini yazın.',
      action: 'WhatsApp bot teklifi iste'
    },
    en: {
      path: '/en/whatsapp-bot-development/',
      name: 'WhatsApp bot development',
      title: 'WhatsApp Bot Development and CRM Integration | Agens',
      description: 'Route WhatsApp enquiries to sales with the details needed for a quote. Plan the questions, CRM records and handover to a human agent with Agens.',
      intro: 'A customer has already sent measurements and photos on WhatsApp. Your sales rep should be able to pick up there. We build bots that collect the details needed for a quote and pass them to your team.',
      example: 'In AskQualy, WhatsApp messages arrive in a shared inbox. A sales rep can read previous answers before joining the conversation.',
      heading: 'How does a WhatsApp message become a quote request?',
      scope: 'For a removals company, the bot could ask for pickup and delivery areas and a moving date. It skips details the customer already gave. A sales rep opens the request, checks vehicle availability and sets the price.',
      questions: [
        ['Can I keep my number?', 'We check its current account and connection options. We share the migration plan before making any changes to the number.'],
        ['Does the bot stop when a rep joins?', 'We design an explicit handover that pauses automated replies when a rep takes over. Together we decide when the bot may resume.'],
        ['Can we start without a CRM?', 'Yes. We can route requests to your team in a shared inbox first. Once you know which fields you need, we can connect your CRM.']
      ],
      prompt: 'Tell us what people request on WhatsApp and what a sales rep needs to know before quoting.',
      action: 'Request a WhatsApp bot quote'
    }
  },
  {
    projectId: 'seyrinde',
    tr: {
      path: '/is-surecleri-otomasyonu/',
      name: 'İş süreçleri otomasyonu',
      title: 'İş Süreçleri Otomasyonu ve Sistem Entegrasyonu | Agens',
      description: 'Sipariş, teslim ve onay bilgilerini programlar arasında elle taşımayı azaltın. Tekrarlanan işleri ve ekip onayı gereken adımları birlikte belirleyelim.',
      intro: 'Satış ekibi siparişi onayladıktan sonra depo aynı bilgileri kendi listesine yeniden mi yazıyor? Kayıtları kullandığınız sistemler arasında aktarıyor, yalnızca kontrol gerektiren işleri ilgili kişiye yönlendiriyoruz.',
      example: 'Seyrinde’de atölyenin teslim durumunu güncellemesiyle müşteri aynı bilgiyi dijital fişinde görür. İkinci bir liste tutmaya gerek kalmaz.',
      heading: 'Aktarım yarıda kesilirse ne olur?',
      scope: 'Örneğin depo programı bir siparişi kaydetti ancak bağlantı koptuğu için yanıt dönmedi. Tekrar göndermeden önce sipariş numarasıyla kaydı kontrol ederiz. Sonuç belirsizse sorumlunun incelemesi için kayıt açarız.',
      questions: [
        ['Nereden başlamalıyız?', 'Bir hafta boyunca en çok tekrar edilen işlemi, kaç kez yapıldığını ve süresini kaydedin. Hataları düzeltmek için harcadığınız zamanı da hesaba katın.'],
        ['Yapay zekâ gerekir mi?', 'Sipariş onaylandığında depo kaydı açmak için sabit bir kural yeterli olabilir. Serbest metin içeren talepleri ayırmak ayrıca değerlendirilir.'],
        ['Yatırımın karşılığını nasıl ölçeriz?', 'Pilot öncesi ve sonrasında tamamlanan işlem başına harcanan süreyi karşılaştırırız. Manuel kontrolleri, hata düzeltmelerini ve aylık giderleri de hesaba katarız.']
      ],
      prompt: 'Hangi iki program arasında veri aktardığınızı ve bu işi günde kaç kez yaptığınızı paylaşın.',
      action: 'Otomasyon teklifi iste'
    },
    en: {
      path: '/en/business-process-automation/',
      name: 'Business process automation',
      title: 'Business Process Automation and Integration | Agens',
      description: 'Reduce manual entry between order, delivery and approval systems. Identify which steps can run on rules and where your team needs to review exceptions.',
      intro: 'Does your warehouse team retype orders that sales already approved? We connect the systems you use and route exceptions to the person who can resolve them.',
      example: 'When a workshop updates a job in Seyrinde, the customer sees the change on their digital ticket. The shop only updates one record.',
      heading: 'What if a transfer stops halfway?',
      scope: 'Suppose the warehouse system saves an order but the connection drops before it confirms. We check the order number before sending it again. If the result is unclear, we flag it for review.',
      questions: [
        ['Where should we start?', 'Track how often your team repeats a task over a week and how long it takes. Include time spent correcting errors.'],
        ['Do we need AI?', 'A fixed rule can create a warehouse record after an order gets approval. Sorting free-form requests might call for a different approach.'],
        ['How do we measure the return?', 'We compare time per completed transaction before and after the pilot. We account for manual checks, corrections and monthly operating costs.']
      ],
      prompt: 'Tell us which systems you copy data between and how often you do it each day.',
      action: 'Request an automation quote'
    }
  },
  {
    projectId: 'lumiso-crm',
    tr: {
      path: '/yazilim-modernizasyonu/',
      name: 'Yazılım modernizasyonu',
      title: 'Eski Yazılımları Yenileme ve Veri Taşıma | Agens',
      description: 'Mevcut yazılımınızı aşamalı yenileyin. Kritik iş kurallarını, veri aktarımını, eski ve yeni sistemin birlikte çalışacağı dönemi planlayalım.',
      intro: 'Ekibiniz eski programla günlük siparişleri alırken yeni sürüme nasıl geçecek? Önce aksaması en pahalı işleri belirliyor, her modül için ayrı bir geçiş ve geri dönüş planı hazırlıyoruz.',
      example: 'Lumiso CRM’de bir çekime ait kapora ve kalan ödeme aynı projeye bağlıdır. Böyle bir sistemi taşırken hem tutarların hem de bağlı oldukları projenin doğru kaldığını kontrol etmek gerekir.',
      heading: 'Yeni sürüme geçmeye nasıl karar veririz?',
      scope: 'Örnek bir ayın siparişlerini iki sistemde de işleyelim. İptal, kısmi ödeme ve iade sonrası kalan bakiyeleri müşteri bazında karşılaştırırız. Farkların nedenini bulduktan sonra bir ekiple geçişi dener, diğer ekipler için takvimi belirleriz.',
      questions: [
        ['Her şeyi baştan yazmak gerekir mi?', 'Bakımı süren ve ihtiyaçlarınızı karşılayan parçaları koruyabiliriz. Önce kodu, bağımlılıkları ve sorun yaşadığınız işlemleri inceleriz.'],
        ['Eski verilere ne olur?', 'Hangi kayıtların taşınacağını, hangilerinin arşivde kalacağını belirleriz. Deneme aktarımında kayıt sayılarını ve örnek işlemleri kontrol ederiz.'],
        ['Kesinti süresini nasıl planlarsınız?', 'Deneme geçişini zamanlar, son değişikliklerin nasıl aktarılacağını ve hangi durumda geri dönüleceğini yazarız. Kesinti ihtiyacını bu provaya göre değerlendiririz.']
      ],
      prompt: 'Mevcut uygulamanızda en çok zorlandığınız işlemi ve geçiş sırasında çalışması gereken bölümleri yazın.',
      action: 'Yenileme planını görüşelim'
    },
    en: {
      path: '/en/software-modernisation/',
      name: 'Software modernisation',
      title: 'Legacy Software Modernisation and Data Migration | Agens',
      description: 'Upgrade existing software in stages. Plan how to preserve business rules, migrate data and run old and new systems side by side during the transition.',
      intro: 'Your team still needs to take orders while you switch systems. We identify the tasks that would cost the most to interrupt and plan a rollout and rollback for each module.',
      example: 'Lumiso CRM links a deposit and outstanding payment to a particular shoot. A migration like this needs checks on both the amounts and the project they belong to.',
      heading: 'How do we know when to switch?',
      scope: 'Take a month of orders and process them in both systems. We compare balances per customer after cancellations, partial payments and refunds. Once we understand the differences, we trial the switch with one team before scheduling the rest.',
      questions: [
        ['Do we need a full rewrite?', 'We can keep supported components that still meet your needs. We start by reviewing the code, dependencies and tasks that cause problems.'],
        ['What happens to historical data?', 'We decide which records to migrate and which to archive. A trial migration lets us check record counts and sample transactions.'],
        ['How do you plan for downtime?', 'We time a rehearsal and document how to transfer last-minute changes and when to roll back. That helps us estimate any downtime.']
      ],
      prompt: 'Tell us what slows you down in your current application and what must keep running during the switch.',
      action: 'Discuss my upgrade plan'
    }
  },
  {
    projectId: 'seyrinde',
    tr: {
      path: '/webden-mobil-uygulamaya/',
      name: 'Web uygulamasını mobil uygulamaya dönüştürme',
      title: 'Web Uygulamasını Mobile Taşıma ve PWA Geliştirme | Agens',
      description: 'Mevcut web uygulamanızı telefona taşıyın. PWA ve mağaza uygulaması seçeneklerini, mevcut üyelikleri ve yeniden kullanabileceğiniz altyapıyı inceleyelim.',
      intro: 'Sahadaki çalışanınız tek bir teslimatı kaydetmek için telefonda geniş bir tabloyu kaydırıyor olabilir. Mevcut sisteminizi inceleyip en sık yapılan işleri telefon ekranına göre yeniden tasarlıyoruz.',
      example: 'Seyrinde bir mobil web uygulaması (PWA). Terzi uygulamayı telefonunun ana ekranına ekleyebilir. Müşteri ise dijital fişini bir bağlantıyla açar.',
      heading: 'PWA mı, mağaza uygulaması mı?',
      scope: 'Müşterinin ara sıra sipariş durumuna baktığı bir sayfa için mobil tarayıcı yeterli olabilir. Kurye gün boyu kamera kullanacak ve bağlantı kesildiğinde teslimat kaydedecekse önce bu işlemleri hedef telefonlarda deneriz. Dağıtım ve cihaz gereksinimlerine göre uygulama türünü seçeriz.',
      questions: [
        ['Kullanıcılar tekrar üye olacak mı?', 'Mevcut giriş sistemini ve oturum yönetimini inceleriz. Uygun bir bağlantı varsa kullanıcılar aynı hesapla devam edebilir.'],
        ['Web sürümünü koruyabilir miyiz?', 'Evet. Örneğin yönetici masaüstünde teslimatları planlarken kurye aynı kayıtları telefondan güncelleyebilir. Çakışan değişiklikler için kuralları birlikte belirleriz.'],
        ['Dönüşüm maliyetini ne belirler?', 'Mevcut veri bağlantılarının yeterliliği, mobilde gereken ekranlar, çevrimdışı çalışma ve mağaza hazırlığı bütçeyi etkiler. Önce en sık yapılan işlemi değerlendiririz.']
      ],
      prompt: 'Web uygulamanızın adresini ve kullanıcıların telefonda zorlandığı işlemi paylaşın. Giriş bilgisi göndermenize gerek yok.',
      action: 'Mobil dönüşümü görüşelim'
    },
    en: {
      path: '/en/web-to-mobile-app/',
      name: 'Web to mobile app conversion',
      title: 'Web to Mobile App Conversion and PWA Development | Agens',
      description: 'Bring your web application to mobile. Compare a progressive web app with a store release and check which accounts and backend services you can reuse.',
      intro: 'A driver might have to scroll across a desktop table on a phone just to record one delivery. We review your existing application and redesign frequent tasks for a phone screen.',
      example: 'Seyrinde is a progressive web app (PWA). A tailor can add it to the phone’s home screen while a customer opens a digital ticket from a link.',
      heading: 'Should you choose a PWA or a store app?',
      scope: 'A browser may cover an occasional order status check. A courier might need to use the camera all day and record deliveries offline. We test those tasks on the intended phones, then choose a format based on device and distribution needs.',
      questions: [
        ['Will users need new accounts?', 'We review your current sign-in and session handling. If the system supports integration, users can keep their accounts.'],
        ['Can we keep the web version?', 'Yes. A manager could schedule deliveries on desktop while a driver updates the same records on mobile. We agree on rules for conflicting edits.'],
        ['What determines conversion costs?', 'Existing APIs, mobile screens, offline work and app store preparation all affect the budget. We assess the most frequent task first.']
      ],
      prompt: 'Share your web app URL and a task users struggle with on mobile. Please leave out any login details.',
      action: 'Discuss my mobile migration'
    }
  }
];
