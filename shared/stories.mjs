import { toolSlugs } from './toolIndex.mjs';

export const storyHub = {
  path: '/projeler/',
  title: 'Web ve mobil uygulama projelerimiz',
  description: 'Bir terzinin dijital fişinden fotoğraf stüdyosunun müşteri galerisine kadar Agens’in geliştirdiği ürünleri ve ekranların arkasındaki kararları inceleyin.'
};

export const stories = [
  {
    path: '/projeler/seyrinde/',
    projectId: 'seyrinde',
    name: 'Seyrinde',
    title: 'Seyrinde ile mobil iş takibi ve dijital fiş',
    description: 'Bir terzi siparişleri ve kaporaları telefondan nasıl takip eder? Seyrinde’de işletmenin iş listesini müşterinin açtığı dijital fişe bağladık.',
    alt: 'Seyrinde’de işletmenin iş listesi ve teslime hazır paça kısaltma fişi',
    intro: 'Terzi sabah dükkânı açınca bugünkü teslimleri görmek istiyor. Müşterisinin aklında tek bir soru var. “Pantolonumu almaya gelebilir miyim?” Seyrinde’de aynı sipariş için iki ayrı ekran tasarladık.',
    sections: [
      ['Tezgâhta ilk bakılacak liste', 'Terzi paça ölçüsünü, teslim gününü ve aldığı kaporayı telefona kaydeder. Birkaç gün sonra iş listesine baktığında bugün teslim edeceği parçaları ve geciken işleri ayırt edebilir. Ödeme sırasında kalan tutarı ilgili kayıtta bulur.'],
      ['Pantolon hazır olduğunda', 'Müşteri sipariş verirken bir QR kod okutur ya da terzinin gönderdiği fiş bağlantısını açar. Terzi işi hazır olarak işaretleyince aynı fişte güncel durum görünür. Müşterinin uygulama yüklemesine gerek kalmaz.'],
      ['Neden mobil web uygulaması seçtik?', 'İşletme sahibi Seyrinde’yi telefonunun ana ekranına ekleyip gün boyunca tekrar tekrar açabilir. Müşteri ise yalnızca kendi fişine bakmak için tarayıcısını kullanır. Bir web uygulamasıyla (PWA) bu iki kullanım sıklığını da destekledik.']
    ],
    service: '/ozel-web-yazilimi/',
    guide: ['is-takip-programi', 'İş takip programı seçme rehberi'],
    tool: toolSlugs.excel,
    prompt: 'Bir sipariş aldığınızda neleri kaydediyorsunuz? Müşterinin hangi aşamaları görmesini istediğini birlikte belirleyelim.'
  },
  {
    path: '/projeler/biriko/',
    projectId: 'biriko',
    name: 'Biriko',
    title: 'Biriko ile ev işlerini oyuna dönüştüren iOS uygulaması',
    description: 'Çiftler için geliştirdiğimiz Biriko’da dönüşümlü ev işlerinin, ortak takvimin ve kişisel ödüllerin iPhone’da nasıl bir araya geldiğini görün.',
    alt: 'Biriko’nun ev işleri, puanlar ve ödüller için hazırlanan tanıtım ekranı',
    intro: 'Akşam yemeğini bugün kim hazırlayacak? Biriko’yu tasarlarken çiftlerin her hafta yeniden konuştuğu bu tür işleri ortak bir takvime taşıdık. İşin eğlenceli kısmını ise çiftlere bıraktık.',
    sections: [
      ['Her akşam yeniden plan yapmadan', 'Bir çiftin sırayla yemek hazırladığını düşünün. Biriko’da tekrarlayan bir görev oluşturup sırayı dönüşümlü olarak belirleyebilirler. Ortak takvimde ev işleriyle birlikte o hafta planladıkları etkinlikleri de görürler.'],
      ['Bir akşam yemeği kaç puan eder?', 'Biriko’da görevi tamamlayan kişi puan kazanır. Puanların karşılığını çift birlikte seçer. Örneğin biriken puanların ödülü, film gecesinde hangi filmin izleneceğine karar vermek olabilir.'],
      ['Bitmiş işler de görünür', 'Bugünkü listeden silinen bir iş, hafta sonu kimin ne yaptığını konuşurken yeniden önem kazanabilir. Bu yüzden iPhone uygulamasına katkı geçmişini ve istatistikleri de ekledik. Çiftler hangi işleri tamamladıklarına geri dönüp bakabilir.']
    ],
    service: '/mobil-uygulama-gelistirme/',
    guide: ['mobil-uygulama-gelistirme', 'Mobil uygulamanın ilk sürümünü planlama'],
    tool: toolSlugs.mobile,
    prompt: 'Kullanıcıların uygulamanıza hangi işi yapmak için geri döneceğini anlatın. İlk sürümü bu iş üzerinden planlayalım.'
  },
  {
    path: '/projeler/qualy/',
    projectId: 'askqualy',
    name: 'Qualy',
    title: 'Qualy ile yapay zekâ destekli müşteri iletişimi',
    description: 'Qualy’nin WhatsApp, Instagram, Messenger ve Telegram mesajlarını nasıl topladığını, eksik bilgileri sorduğunu ve görüşmeyi ekibe devrettiğini inceleyin.',
    alt: 'Qualy’nin müşteri taleplerini önceliklendiren yapay zekâ asistanının tanıtımı',
    intro: '“Fiyat alabilir miyim?” diye yazan iki müşteriden biri seçeneklere bakıyor, diğeri bu hafta sipariş verecek. Qualy’de satış ekibinin hangi görüşmeye önce döneceğine karar vermesini kolaylaştırmak istedik.',
    sections: [
      ['Dört kanaldan tek gelen kutusuna', 'Ekip WhatsApp, Instagram, Messenger ve Telegram üzerinden gelen konuşmaları aynı panelde takip eder. Bir müşteri Instagram’dan paketleri sorarken başka biri WhatsApp’tan ayrıntılı bir teklif isteyebilir. İki talep de ekibin önündedir.'],
      ['Yanıttan önce eksik bilgiyi bulmak', 'Örneğin bir fotoğraf stüdyosuna yalnızca “Çekim ne kadar?” mesajı geldiğinde, çekim türü ve tarih henüz belli değildir. Qualy’nin asistanı takip sorularıyla bu bilgileri toplayabilir. Yanıtları hazırlarken işletmenin bilgi bankasını ve hazır cevaplarını kullanır.'],
      ['Satış ekibi sözü nerede alır?', 'Qualy konuşmadaki ihtiyacı değerlendirip müşteriye bir puan verir. Ekip hangi taleplere öncelik vereceğini bu puana bakarak seçebilir. Özel fiyat ya da istisna gerektiren bir konuşmayı tek tıkla ekip üyesine aktarabilir.']
    ],
    service: '/yapay-zeka-chatbot/',
    guide: ['whatsapp-otomasyon', 'WhatsApp otomasyonunu planlama'],
    tool: toolSlugs.roi,
    prompt: 'Müşterilerinizin sık sorduğu bir soruyu paylaşın. Asistanın neleri yanıtlayacağını ve ekibinizin ne zaman devreye gireceğini belirleyelim.'
  },
  {
    path: '/projeler/lumiso/',
    projectId: 'lumiso-crm',
    name: 'Lumiso CRM',
    title: 'Lumiso CRM ile fotoğraf stüdyosu yönetimi',
    description: 'Fotoğraf stüdyoları için geliştirdiğimiz Lumiso CRM’de ilk görüşmeden kaporaya, çekim takviminden müşterinin albüm seçimine kadar süreci inceleyin.',
    alt: 'Lumiso CRM’de fotoğraf stüdyosunun günlük planını gösteren yönetim paneli',
    intro: 'Bir düğün çekiminde kapora banka hesabında, çekim saati takvimde, albüme girecek kareler ise mesajlarda kalabiliyor. Lumiso CRM’de stüdyo ekibinin bu bilgileri aynı müşteri kaydından takip etmesini sağladık.',
    sections: [
      ['İlk görüşmeden çekim gününe', 'Stüdyo, tarih soran bir çifti potansiyel müşteri olarak kaydeder. Çift karar verdiğinde ekip çekim seansını planlar ve kaporayı projeye işler. Çekim gününe yaklaşırken hem takvimi hem ödeme durumunu kontrol edebilir.'],
      ['Fotoğraf numaraları yerine galeri', 'Bir çiftin albüm için onlarca kare seçtiğini düşünün. Dosya adlarını yazıp fotoğrafçıya göndermek yerine stüdyonun paylaştığı özel galeride beğendikleri kareleri işaretlerler. Ekip teslim için hangi fotoğrafları hazırlayacağını doğrudan görür.'],
      ['Müşteriyle stüdyonun ekranlarını ayırmak', 'Stüdyo ekibinin birden fazla projeyi araması, filtrelemesi ve ödemeleri takip etmesi gerekir. Müşterinin ihtiyacı ise kendi çekimini inceleyip seçim yapmaktır. Bu yüzden yönetim paneliyle galeriye farklı görevler verdik.']
    ],
    service: '/musteri-portali/',
    guide: ['crm-programi', 'CRM programı seçerken bakılacak özellikler'],
    tool: toolSlugs.software,
    prompt: 'Müşterileriniz bugün hangi dosyaları inceliyor, hangi seçimleri size iletiyor? Portalınızın ilk ekranını birlikte planlayalım.'
  },
  {
    path: '/projeler/neverwane/',
    projectId: 'neverwane',
    name: 'Neverwane Online',
    title: 'Neverwane Online ile tarayıcıda çok oyunculu rol yapma oyunu',
    description: 'Neverwane Online’da Kıyı Köyü’nden Sis Adası’na uzanan yolculuğu, silah üretimini ve çok oyunculu tarayıcı oyununun teknik yapısını keşfedin.',
    alt: 'Neverwane Online’ın sahil ve kale manzaralı oyun kapağı',
    intro: 'Bir oyuncu kendi kılıcını dövmek, arkadaşı ise büyüyle savaşmak istiyor. Neverwane Online’da oyunculara farklı yollarla hazırlanıp aynı zindana birlikte girme imkânı verdik.',
    sections: [
      ['Kıyı Köyü’nde ilk seçim', 'Macera Kıyı Köyü’nde başlar. Oyuncu topladığı cevherlerle silah üretebilir. Kılıç, yay, asa ve hançer arasındaki seçim, sonraki karşılaşmalarda nasıl dövüşeceğini belirler.'],
      ['Aynı büyü için üç yol', 'Bir büyüyü seçtikten sonra da oyuncunun karar vermeye devam etmesini istedik. Örneğin Alev Topu üç ayrı yoldan geliştirilebilir. Sis Adası’na yelken açan arkadaşlar, birlikte keşfedebilecekleri altı zindanda kendi tercihlerini sınayabilir.'],
      ['Tarayıcıda ortak bir dünya', 'İki arkadaş aynı zindanda ilerlerken birinin yaptığı hareketin diğerinin ekranına da ulaşması gerekir. Oyun sahnesini tarayıcıda çizmek için PixiJS, tarayıcı ile Node.js sunucusu arasında anlık veri alışverişi için WebSocket kullandık.']
    ],
    service: '/ozel-web-yazilimi/',
    guide: ['ozel-yazilim', 'Özel yazılım projesinin kapsamını belirleme'],
    tool: toolSlugs.software,
    prompt: 'Ürününüzde aynı anda birden fazla kişinin göreceği veya değiştireceği bilgileri anlatın. İlk çalışan örneği birlikte tanımlayalım.'
  },
  {
    path: '/projeler/omnoo/',
    projectId: 'omnoo',
    name: 'Omnoo',
    title: 'Omnoo için haftalık yemek planlama uygulaması tasarımı',
    description: 'Omnoo’nun mobil uygulama tasarımında ofis ve spor günlerine göre menü oluşturmayı, tarifleri ve ortak alışveriş listesini nasıl ele aldığımızı görün.',
    alt: 'Omnoo’nun örnek günlük menüsünde kereviz çorbası ve fırın tavuk',
    intro: 'Akşam ne pişireceğinize karar verirken buzdolabındaki malzemeler kadar eve kaçta döneceğiniz de önemli. Omnoo’nun mobil uygulama tasarımına bu yüzden haftalık programla başladık.',
    sections: [
      ['Bir haftada farklı akşamlar', 'Ofisten geç dönülen bir günle mutfakta vakit geçirilebilecek bir pazar günü aynı planı gerektirmiyor. Omnoo’da ofis ve spor günlerine göre menü öneren bir haftalık plan kurguladık.'],
      ['Günün menüsünde ne görünmeli?', 'Örnek menüde kereviz çorbasının yanında hazırlama süresi ve kalori bilgisi yer alıyor. Böylece kullanıcı tarifi açmadan önce zamanı olup olmadığına karar verebilir. Pişirmeye başladığında ise adım adım tarife geçer.'],
      ['Bir alışveriş, birkaç tarif', 'Örneğin bir tarifte yarım demet maydanoz gerekiyorsa kalanını haftanın başka bir yemeğinde değerlendirmek mümkün. Menüde ortak malzemeleri gruplayıp haftalık alışveriş listesini bu plana göre oluşturmayı tasarladık.']
    ],
    service: '/mvp-gelistirme/',
    guide: ['mobil-uygulama-fiyatlari', 'Mobil uygulama maliyetini etkileyen kararlar'],
    tool: toolSlugs.mobile,
    prompt: 'Uygulama fikrinizin bir kullanıcının gününde neyi değiştireceğini anlatın. Önce hangi ekranları denememiz gerektiğini belirleyelim.'
  }
];

export const storyPaths = [storyHub.path, ...stories.map(story => story.path)];
