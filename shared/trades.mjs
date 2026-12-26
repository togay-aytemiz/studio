// Seyrinde's public welcome links select a trade. The shop chooses the actual work.
export const trades = [
  {
    url: 'https://app.seyrinde.com/?meslek=terzi',
    tr: {
      path: '/sektorler/terzi-is-takip-programi/',
      label: 'Terzi',
      name: 'Terzi iş takip programı',
      title: 'Terzi İş Takip Programı ve Dijital Tadilat Fişi | Agens',
      description: 'Seyrinde ile paça ölçüsünü, teslim gününü ve kaporayı aynı tadilat fişine yazın. Müşteriniz işi telefonundan takip etsin.',
      intro: 'Müşteri iki pantolon bıraktı. Birinin paçası kısalacak, diğerinin beli daralacak. Seyrinde’de hangi parçayı ne zaman teslim edeceğinizi telefonunuzdan takip edin.',
      heading: 'Cuma gününe hangi tadilatlar yetişecek?',
      scope: 'İşe başlamadan önce o gün için söz verdiğiniz işleri açın. Teslim günleri farklıysa her parçaya ayrı fiş açarak biten pantolonu diğerini bekletmeden teslim edebilirsiniz.',
      steps: [
        ['Tadilatı yazın', 'Paça kısaltmayı seçin. Kumaşın rengini ve kaç santim kısaltacağınızı özel nota ekleyin.'],
        ['Teslim gününü paylaşın', 'Günü belirleyin ve aldığınız kaporayı kaydedin. Müşteriye tezgâhta fişin QR kodunu gösterin.'],
        ['Askıdan teslim edin', 'Müşteri geldiğinde fiş numarasıyla arayın. Askı yerini ve kalan tutarı kontrol edip teslimi kaydedin.']
      ],
      questions: [
        ['Müşteri ölçü notumu görür mü?', 'Özel not dükkânda kalır. Paylaşmadan önce müşteriye açılacak fişi ayrı olarak görebilirsiniz.'],
        ['Müşterinin uygulama kurması gerekir mi?', 'Hayır. QR kodu taradığında veya paylaştığınız bağlantıya dokunduğunda fiş telefonunun tarayıcısında açılır.'],
        ['Tadilat fiyatı henüz belli değilse?', 'Fiyatı boş bırakıp kaporayı kaydedebilirsiniz. Toplamı girdiğinizde fişte kalan tutarı görürsünüz.']
      ],
      prompt: 'Atölyenizde ölçü alma, prova ve teslimi nasıl planlıyorsunuz? Size özel bir takip ekranı için Agens’e yazın.',
      action: 'Atölyemi anlatayım'
    },
    en: {
      path: '/en/industries/tailor-job-tracking/',
      label: 'Tailoring',
      name: 'Job tracking for tailors',
      title: 'Tailor Job Tracking and Alteration Tickets | Agens',
      description: 'Keep hem measurements, deposits and pickup dates together in Seyrinde. Give customers a digital alteration ticket they can check on their phone.',
      intro: 'A customer drops off two pairs of trousers. One needs a shorter hem and the other needs the waist taken in. Track each alteration and its pickup date on your phone with Seyrinde.',
      heading: 'Which alterations are due on Friday?',
      scope: 'Check the work due today before you start sewing. If the customer wants one pair back sooner, create separate tickets so you can hand it over while the other stays in the shop.',
      steps: [
        ['Describe the alteration', 'Select hemming. Add the fabric colour and the length to take off in a private note.'],
        ['Share the pickup date', 'Set a date, record the deposit and show the customer the QR code for their ticket.'],
        ['Find the right hanger', 'Look up the ticket number at pickup. Check the hanger location and the balance before recording collection.']
      ],
      questions: [
        ['Can customers see my measurements?', 'Private notes stay with the shop. You can preview the customer copy before sharing it.'],
        ['Do customers need to install an app?', 'No. Scanning the QR code or opening the link brings up the ticket in their browser.'],
        ['Can I take a deposit before quoting a price?', 'Yes. Leave the price blank and record the deposit. The balance appears once you enter the total.']
      ],
      prompt: 'Tell Agens how you handle measurements, fittings and collections to plan a custom tool for your workshop.',
      action: 'Discuss my workshop'
    }
  },
  {
    url: 'https://app.seyrinde.com/?meslek=temizleme',
    tr: {
      path: '/sektorler/kuru-temizleme-takip-programi/',
      label: 'Kuru temizleme',
      name: 'Kuru temizleme takip programı',
      title: 'Kuru Temizleme Takip Programı ve Teslim Fişi | Agens',
      description: 'Seyrinde ile kuru temizleme siparişlerini parça sayısı ve askı yerine göre takip edin. Hazır bekleyen giysileri ve kime haber verdiğinizi görün.',
      intro: 'Bir ceket temizlenecek, üç gömlek ütülenecek. Seyrinde ile giysileri teslim alırken sayın, hazır olduklarında hangi askıda beklediklerini fişten bulun.',
      heading: 'Tek fiş mi, ayrı teslim günleri mi?',
      scope: 'Müşteri hepsini birlikte alacaksa işlemleri aynı fişe yazın. Gömlekleri yarın, ceketi hafta sonu alacaksa baştan iki fiş açın. Böylece gömleklerin hazır olduğunu bildirirken ceket açık işlerde kalır. Kürk temizleme işi kabul ediyorsanız parçayı ayrı fişe kaydedin. Teslim alırken gördüğünüz izleri özel nota yazın ve müşteriye o parçanın teslim gününü verin.',
      steps: [
        ['Parçaları sayın', 'Ceket temizliği ve gömlek ütülemeyi seçin. Her kaleme ait adedi girin.'],
        ['Askı yerini ekleyin', 'İş tamamlanınca askı kodunu kaydedin. Fişi hazır olarak işaretleyin.'],
        ['Bekleyenleri kontrol edin', 'Hazır listesinden haber bekleyenleri açın. Mesajı kontrol edip WhatsApp üzerinden gönderin.']
      ],
      questions: [
        ['Müşteri fişini bulamazsa ne yaparım?', 'Kaydettiğiniz ad, telefon veya askı koduyla arayabilirsiniz. Teslimden önce giysi bilgisini ve adedi müşteriyle karşılaştırın.'],
        ['Müşteriye otomatik mesaj gider mi?', 'Hayır. Gönderimi siz yaparsınız. Uygulamaya dönüp haber verdiğinizi işaretlediğinizde son haber zamanını görebilirsiniz.'],
        ['Hangi giysiler uzun süredir bekliyor?', 'Hazır listesinde bekleme süresini görürsünüz. Uzun süredir alınmayan işlerin kaç gün sonra bu gruba gireceğini siz belirlersiniz.']
      ],
      prompt: 'Şubelerinizle temizleme atölyesi arasında giysileri nasıl takip ettiğinizi anlatın. Size özel yazılım ihtiyacını birlikte değerlendirelim.',
      action: 'Teslim sürecimi konuşalım'
    },
    en: {
      path: '/en/industries/dry-cleaning-order-tracking/',
      label: 'Dry cleaning',
      name: 'Dry cleaning order tracking',
      title: 'Dry Cleaning Order Tracking and Pickup Tickets | Agens',
      description: 'Record garment counts and hanger locations with Seyrinde. Check which dry cleaning orders are waiting for pickup and who still needs a call.',
      intro: 'One jacket needs cleaning and three shirts need pressing. Count the garments at drop-off and use the Seyrinde ticket to find the right hanger at pickup.',
      heading: 'One ticket or two pickup dates?',
      scope: 'Keep everything on one ticket if the customer plans to collect it all together. If they need the shirts tomorrow and the jacket at the weekend, open two tickets so you can mark just the shirts ready. If you offer fur cleaning, open a separate ticket for the garment. Record existing marks in a private note and agree on a collection date for that piece.',
      steps: [
        ['Count the garments', 'Select jacket cleaning and shirt pressing. Enter the quantity for each line.'],
        ['Record the hanger', 'Save the hanger code when the garments are ready. Mark the ticket ready for pickup.'],
        ['Check who needs a message', 'Open the list of customers awaiting notice. Review the message and send it through WhatsApp.']
      ],
      questions: [
        ['What if a customer loses the ticket?', 'Search by a saved name, phone number or hanger code. Confirm the garments and quantities with the customer before handing them over.'],
        ['Does the app send messages automatically?', 'You decide when to send each message. Return to the app and confirm you contacted the customer to record the time.'],
        ['Which orders have been waiting the longest?', 'The ready list shows how long garments have been waiting. Choose how many days count as a long wait for your shop.']
      ],
      prompt: 'Tell Agens how garments move between your collection points and cleaning facility so we can scope a custom tracking system.',
      action: 'Discuss my pickup process'
    }
  },
  {
    url: 'https://app.seyrinde.com/?meslek=ayakkabi',
    tr: {
      path: '/sektorler/ayakkabi-tamiri-is-takibi/',
      label: 'Ayakkabı tamiri',
      name: 'Ayakkabı tamiri iş takibi',
      title: 'Ayakkabı Tamircileri İçin İş ve Raf Takibi | Agens',
      description: 'Seyrinde ile tamire gelen ayakkabıyı çift olarak kaydedin. Taban değişiminden teslim gününe kadar raf yerini ve son haber zamanını takip edin.',
      intro: 'Rafta birbirine benzeyen üç çift siyah bot var. Seyrinde’de fiş numarasından doğru çifti bulun, ne zaman hazır olduğunu ve müşteriye en son ne zaman haber verdiğinizi görün.',
      heading: 'Geçen haftadan beri hangi çift rafta?',
      scope: 'Hazır listesindeki bekleme süresine bakın. Henüz haber vermediğiniz müşterilerle daha önce ulaştıklarınızı ayırın. Aynı kişiye tekrar yazmadan önce son haber zamanını kontrol edin.',
      steps: [
        ['Çifti tarif edin', 'Taban değişimini seçin. Botun rengini ve ayırt edici bir ayrıntıyı dükkân notuna yazın.'],
        ['Rafı kaydedin', 'Onarım bitince çiftin yerini fişe ekleyin. Müşteriye hazır olduğunu bildirip haber kaydını işaretleyin.'],
        ['Teslimi kapatın', 'Fiş numarasından rafı bulun. Tamiri müşteriyle kontrol edip aldığınız ödemeyi ve teslimi kaydedin.']
      ],
      questions: [
        ['İki çift ayakkabıyı nasıl kaydederim?', 'Aynı işlemi görecek ayakkabılar için çift sayısını girin. Farklı günlerde teslim edilecek çiftlere ayrı fiş açın.'],
        ['Müşteri telefon numarası bırakmak istemezse?', 'Tezgâhta müşteriye fişin QR kodunu gösterebilirsiniz. Müşteri bağlantıyı telefonuna kaydedip işin durumuna bakabilir.'],
        ['Teslimden sonra düzeltme gerekirse?', 'Önceki fişten düzeltme açın. Nedeni ve yeni tarihi kaydederken ilk teslim ve ödeme bilgileri korunur.']
      ],
      prompt: 'Dükkânınızda rafları, tamirleri ve teslimleri nasıl düzenliyorsunuz? Özel yazılım için Agens’e yazın.',
      action: 'Dükkânımı anlatayım'
    },
    en: {
      path: '/en/industries/shoe-repair-tracking/',
      label: 'Shoe repair',
      name: 'Job tracking for shoe repair shops',
      title: 'Shoe Repair Tickets and Shelf Tracking | Agens',
      description: 'Record shoes by the pair in Seyrinde. Find the right shelf, check how long repairs have been waiting and see when you last contacted the customer.',
      intro: 'Three pairs of black boots look alike on the shelf. Use the Seyrinde ticket number to find the right pair, check when it was ready and see when you last contacted the customer.',
      heading: 'Which pairs have been waiting since last week?',
      scope: 'Check the waiting time on the ready list. Separate customers who still need a first call from those you have already contacted. Check the last contact time before sending a reminder.',
      steps: [
        ['Identify the pair', 'Select sole replacement. Note the colour and a distinctive feature of the boots in your shop notes.'],
        ['Save the shelf location', 'Once the repair is complete, add the shelf to the ticket. Contact the customer and record that you reached out.'],
        ['Record collection', 'Look up the shelf by ticket number. Check the repair with the customer and record payment and pickup.']
      ],
      questions: [
        ['How do I record two pairs?', 'Enter the pair count for shoes that need the same repair. Use separate tickets for different pickup dates.'],
        ['What if a customer prefers to keep their phone number private?', 'Show the ticket QR code at the counter. Customers can save the link on their phone to check progress.'],
        ['What if the customer returns for an adjustment?', 'Reopen the original ticket for a correction. Record the reason and new date while keeping the first collection and payment on file.']
      ],
      prompt: 'Tell Agens how you organise repairs, shelves and collections to plan a custom system for your shop.',
      action: 'Discuss my repair shop'
    }
  },
  {
    url: 'https://app.seyrinde.com/?meslek=bisiklet',
    tr: {
      path: '/sektorler/bisiklet-servis-takip-programi/',
      label: 'Bisiklet servisi',
      name: 'Bisiklet servis takip programı',
      title: 'Bisiklet Servis Takip Programı ve Tamir Fişi | Agens',
      description: 'Fren ayarı, zincir değişimi ve ek iş onaylarını Seyrinde’de kaydedin. Bisikletin teslim gününü ve kalan servis ücretini tek fişte görün.',
      intro: 'Fren ayarı için gelen bisikletin zinciri de değişecek. Seyrinde’de ilk servis talebini, sonradan çıkan işi ve müşterinin verdiği onayı aynı fişte takip edin.',
      heading: 'Ek işlem ücrete ne zaman yansır?',
      scope: 'Zincir değişiminin tutarını müşteriye iletin. Onayı telefonla veya mesajla aldıktan sonra gününü ve kanalını fişe girin. Siz onayı kaydedene kadar ek bedel müşterinin gördüğü tutara yansımaz.',
      steps: [
        ['Servis fişini açın', 'Fren ayarını seçin. Bisikletin modelini, ayırt edici rengini ve söz verdiğiniz günü kaydedin.'],
        ['Ek işi netleştirin', 'Zincir değişimi için müşteriyle görüşün. Onayı kaydedin ve teslim gününü gerekiyorsa güncelleyin.'],
        ['Bisikleti teslim edin', 'Müşteriyle yapılan işlemleri gözden geçirin. Kaporadan sonra kalan tutarı kontrol edip ödemeyi kaydedin.']
      ],
      questions: [
        ['Müşteri ek işlemi fiş üzerinden onaylayabilir mi?', 'Onayı doğrudan müşteriden alırsınız. Fiş, hangi gün ve hangi kanaldan onay aldığınızı kaydeder.'],
        ['Parça beklerken teslim günü değişirse?', 'Fişteki tarihi güncelleyin. Müşteri daha önce paylaştığınız bağlantıdan güncel tarihi görebilir.'],
        ['Servis ücretinin bir kısmı sonra ödenecekse?', 'Teslim sırasında aldığınız tutarı girin. Kalan borcu Alacaklar sekmesinden takip edip ödeme geldiğinde kaydedin.']
      ],
      prompt: 'Atölyenizde parça siparişiyle servis takibini nasıl bir araya getirmek istiyorsunuz? Agens ile kapsamı belirleyin.',
      action: 'Servis yazılımını konuşalım'
    },
    en: {
      path: '/en/industries/bike-repair-tracking/',
      label: 'Bike repair',
      name: 'Bike repair shop software',
      title: 'Bike Repair Tracking and Service Tickets | Agens',
      description: 'Track brake adjustments, chain replacements and approvals for extra work in Seyrinde. Keep pickup dates and outstanding balances on one service ticket.',
      intro: 'A bike comes in for a brake adjustment and you spot a worn chain. In Seyrinde, keep the original request, the extra work and the customer’s approval on one service ticket.',
      heading: 'When does an extra repair change the total?',
      scope: 'Quote the chain replacement to the customer. Once they agree by phone or message, record the date and channel on the ticket. The extra charge appears in the customer total only after you log approval.',
      steps: [
        ['Open a service ticket', 'Choose brake adjustment and record the bike model, distinctive colour and promised pickup date.'],
        ['Confirm the extra work', 'Discuss the chain replacement with the customer. Log approval and update the pickup date if necessary.'],
        ['Hand back the bike', 'Review the work with the rider. Check the balance after the deposit and record payment.']
      ],
      questions: [
        ['Can riders approve extra work on the ticket?', 'Collect approval directly from the rider. The ticket records when and how they agreed.'],
        ['What if a part arrives late?', 'Update the pickup date on the ticket. The rider can check the new date using the link you already shared.'],
        ['What if the rider pays only part of the bill?', 'Enter the amount received at pickup. Track the outstanding balance in receivables and record the rest when it arrives.']
      ],
      prompt: 'Talk to Agens about a custom system that brings parts ordering and repair tracking together in your workshop.',
      action: 'Discuss my service workflow'
    }
  },
  {
    id: 'fotograf',
    url: 'https://app.seyrinde.com/?meslek=fotograf',
    tr: {
      path: '/sektorler/fotograf-studyosu-takip-programi/',
      label: 'Fotoğraf stüdyosu',
      name: 'Fotoğraf stüdyosu takip programı',
      title: 'Fotoğrafçı CRM ve Baskı Takibi | Lumiso ve Seyrinde | Agens',
      description: 'Lumiso ile çekim takviminizi ve müşteri galerilerinizi yönetin. Seyrinde ile baskı siparişlerine teslim günü verin ve müşteriye dijital fiş sunun.',
      intro: 'Bir çift düğün fotoğraflarını seçerken tezgâhtaki müşteri baskılarını almaya geliyor. Lumiso çekimden galeri teslimine kadar projeyi, Seyrinde ise dükkândaki baskı siparişini takip etmenizi sağlar.',
      heading: 'Çekim için Lumiso, baskı için Seyrinde',
      scope: 'Stüdyonuz randevuyla çalışıyorsa Lumiso CRM’de çekim gününü ve kaporayı kaydedin. Çoğunlukla vesikalık çekiyor veya dosyadan baskı alıyorsanız Seyrinde’de doğrudan teslim fişi açabilirsiniz.',
      steps: [
        ['Çekimi planlayın', 'Lumiso’da müşteri talebini projeye dönüştürün. Seansı takvimde ayırın.'],
        ['Kareleri seçtirin', 'Galeriyi Lumiso üzerinden paylaşın. Müşterinin seçtiği kareleri baskıya hazırlayın.'],
        ['Baskıyı teslim edin', 'Seyrinde’de yeni bir fiş açın. Ebat, kâğıt ve adedi girin. Zarf hazır olduğunda müşteriye haber verin.']
      ],
      questions: [
        ['İki uygulamayı da kullanmam gerekir mi?', 'Hayır. Yalnızca dijital galeri teslim ediyorsanız Lumiso ile ilerleyebilirsiniz. Tezgâhtan aldığınız baskı işleri için Seyrinde tek başına kullanılabilir.'],
        ['Seçilen fotoğraflar fişe otomatik gelir mi?', 'İki uygulama ayrı çalışır. Galerideki seçimi kontrol edip baskı bilgilerini Seyrinde’ye siz girersiniz.'],
        ['Baskı müşterisi galeriyi de görür mü?', 'Seyrinde bağlantısı yalnız ilgili işin fişini açar. Galeriyi ayrıca Lumiso üzerinden paylaşırsınız.']
      ],
      prompt: 'Çekimden baskıya geçerken hangi bilgileri tekrar yazıyorsunuz? Stüdyonuza özel bir bağlantı için ihtiyaçlarınızı konuşalım.',
      action: 'Stüdyo işleyişimi anlatayım'
    },
    en: {
      path: '/en/industries/photography-studio-software/',
      label: 'Photography studio',
      name: 'Photography studio software',
      title: 'Photography CRM and Print Order Tracking | Agens',
      description: 'Manage shoots and client galleries with Lumiso CRM. Use Seyrinde to record print sizes, paper choices and pickup dates at the counter.',
      intro: 'A couple is choosing wedding photos while a walk-in customer collects prints. Lumiso handles the shoot and gallery. Seyrinde keeps track of the print order at your counter.',
      heading: 'Use Lumiso for shoots and Seyrinde for prints',
      scope: 'For bookings, record the session date and deposit in Lumiso CRM. If most customers bring files or come in for ID photos, you can start with a pickup ticket in Seyrinde.',
      steps: [
        ['Book the session', 'Turn the enquiry into a project in Lumiso and reserve a time for the shoot.'],
        ['Collect favourites', 'Send the Lumiso gallery to the client and prepare the selected images for printing.'],
        ['Hand over the prints', 'Create a separate Seyrinde ticket with the size, paper and quantity. Let the customer know when the envelope is ready.']
      ],
      questions: [
        ['Do I need both apps?', 'No. Lumiso can handle a digital gallery delivery on its own. For counter orders you can use Seyrinde alone.'],
        ['Do selections transfer automatically?', 'The apps run separately. Check the gallery selections and enter the print details in Seyrinde yourself.'],
        ['Does the pickup link open the gallery?', 'It opens just the Seyrinde ticket for that order. You share gallery access separately through Lumiso.']
      ],
      prompt: 'Which details do you retype between the gallery and the print counter? Talk to Agens about a custom integration.',
      action: 'Discuss my studio workflow'
    }
  },
  {
    id: 'uretim',
    url: 'https://app.seyrinde.com/?meslek=uretim',
    tr: {
      path: '/sektorler/ozel-imalat-siparis-takibi/',
      label: 'Özel imalat',
      name: 'Özel imalat sipariş takibi',
      title: 'Özel İmalat Sipariş ve Ölçü Takibi | Agens',
      description: 'Ölçüye göre üretim yapan atölyeler için Seyrinde. Malzemeyi kimin getireceğini, sipariş ölçülerini, kaporayı ve teslim gününü aynı fişte tutun.',
      intro: 'Çerçeve siparişinde 30 × 40 cm yazıyor. Bu ölçü camın mı, dış kenarın mı? Seyrinde’de siparişi alırken ölçü türünü belirtin. Kesim başlarken ustanın elinde doğru bilgi olsun.',
      heading: 'Malzeme gelmeden önce siparişi netleştirin',
      scope: 'Müşteri kumaşı getirecek, atölye ahşabı alacaksa her iki ayrıntıyı da kaydedin. Kumaşı teslim aldığınızda siparişi açıp elinizdeki parçayı istenen ölçüyle karşılaştırın.',
      steps: [
        ['Ölçüyü alın', 'Özel üretim fişinde iç veya dış ölçüyü seçin. En ve boyu santimetre olarak girin.'],
        ['Malzemeyi belirtin', 'Malzeme türünü ve kimin sağlayacağını işaretleyin. Ek parçaları özel nota yazın.'],
        ['Kapora ve teslimi takip edin', 'İlk ödemeyi kaydedin. Ürünü verirken fişten kalan tutarı kontrol edin.']
      ],
      questions: [
        ['Kişiye özel yazı müşterinin fişinde görünür mü?', 'Kişiselleştirme alanı atölyede kalır. Ürüne işlenecek metnin yazımını üretimden önce müşteriye ayrıca doğrulatın.'],
        ['Malzeme fiyatı belli olmadan kapora alabilir miyim?', 'Evet. Toplamı boş bırakıp aldığınız tutarı girin. Fiyatı belirlediğinizde kalan tutarı görebilirsiniz.'],
        ['Aynı müşteri yeni ölçü isterse ne yaparım?', 'Yeni bir sipariş için önceki işi tekrarlayın. Ölçüler yeni fişe taşınmadığı için güncel ölçüyü yeniden girin.']
      ],
      prompt: 'Kesim, montaj ve teslim arasında hangi bilgilerin kaybolduğunu anlatın. Atölyenizin ihtiyaçlarını birlikte belirleyelim.',
      action: 'Üretim sürecimi konuşalım'
    },
    en: {
      path: '/en/industries/custom-manufacturing-order-tracking/',
      label: 'Custom manufacturing',
      name: 'Made-to-order workshop tracking',
      title: 'Custom Manufacturing Order and Measurement Tracking | Agens',
      description: 'Use Seyrinde to record dimensions, material supply, deposits and collection dates for made-to-order workshop jobs.',
      intro: 'A frame order says 30 × 40 cm. Does that describe the glass or the outside edge? Specify the measurement type in Seyrinde so the maker can check before cutting.',
      heading: 'Agree on materials before work starts',
      scope: 'If the customer supplies the fabric and you buy the wood, record both details. When the fabric arrives, open the order to check its size against the agreed dimensions.',
      steps: [
        ['Take measurements', 'Choose inside or outside dimensions on the custom production ticket. Enter width and height in centimetres.'],
        ['Record materials', 'Specify the material and who supplies it. List extra components in a private note.'],
        ['Check the balance', 'Record the deposit and check what remains due when the customer collects the item.']
      ],
      questions: [
        ['Will the inscription appear on the customer ticket?', 'The personalisation field stays in the workshop. Confirm the spelling separately with the customer before production.'],
        ['Can I take a deposit before pricing materials?', 'Yes. Record the payment and leave the total blank. The balance appears when you enter the price.'],
        ['What if a returning customer needs a different size?', 'Repeat the previous job to start a new order. Measurements do not carry over, so enter the new dimensions.']
      ],
      prompt: 'Tell Agens where details get lost between cutting, assembly and pickup. We can plan a tool around your workshop.',
      action: 'Discuss my production process'
    }
  },
  {
    id: 'album',
    url: 'https://app.seyrinde.com/?meslek=fotograf',
    tr: {
      path: '/sektorler/fotograf-albumu-siparis-takibi/',
      label: 'Fotoğraf albümü imalatı',
      name: 'Fotoğraf albümü sipariş takibi',
      title: 'Fotoğraf Albümü İmalatı ve Sipariş Takibi | Agens',
      description: 'Düğün albümü ve aile kopyalarını ebat, kapak ve teslim gününe göre ayırın. Seyrinde ile stüdyoya hangi albümün hazır olduğunu bildirin.',
      intro: 'Bir düğün için büyük albüm, iki aile albümü ve bir kutu hazırlıyorsunuz. Stüdyo ana albümü önce istiyor. Seyrinde’de teslim gününe göre ayrı fiş açın, aile kopyaları açık işlerde kalsın.',
      heading: 'Aynı düğünün albümlerini nasıl ayırırsınız?',
      scope: 'Her fişe stüdyonun verdiği aynı sipariş kodunu özel not olarak yazın. Ana albümü kendi ölçüsüyle kaydedin. İki aile albümünün özellikleri aynıysa tek fişte adedi iki seçin.',
      steps: [
        ['Baskıyı tanımlayın', 'Fotoğraf stüdyosu şablonunda albüm baskısını seçin. Özel ebat gerekiyorsa ölçüyü santimetreyle girin.'],
        ['Kapağı kontrol edin', 'Kapak rengi, kutu seçimi ve baskıya onay verilen dosya sürümünü özel nota ekleyin.'],
        ['Takımı paketleyin', 'Fişteki adetle kutudaki albümleri karşılaştırın. Hazır olan siparişin bağlantısını stüdyoya iletin.']
      ],
      questions: [
        ['Stüdyo tasarımı fiş üzerinden onaylayabilir mi?', 'Tasarım onayını kendi kanalınızda alın. Hangi dosyanın onaylandığını ve tarihi atölye notuna yazın.'],
        ['Aile albümleri farklı boydaysa?', 'Her boy için ayrı fiş açın. Paketleme sırasında her birinin ebat ve adet bilgisini kendi fişinden kontrol edin.'],
        ['Sonradan bir kopya daha istenirse?', 'İşi tekrarlayıp yeni adedi ve teslim gününü belirleyin. Kapak ile baskı ölçüsünü tekrar doğrulayın.']
      ],
      prompt: 'Kaç stüdyodan sipariş alıyorsunuz? Tasarım onayı ve üretim sırasını birlikte yönetmek için Agens’e yazın.',
      action: 'Albüm atölyem için görüşelim'
    },
    en: {
      path: '/en/industries/photo-album-order-tracking/',
      label: 'Photo album production',
      name: 'Photo album order tracking',
      title: 'Wedding and Photo Album Production Tracking | Agens',
      description: 'Organise wedding albums and parent copies by size, cover and due date. Let the studio check which album is ready with a Seyrinde ticket.',
      intro: 'One wedding order includes a large album, two parent copies and a box. The studio needs the main album first. Separate Seyrinde tickets let you hand it over while the other copies stay open.',
      heading: 'Keep albums from the same wedding together',
      scope: 'Put the same studio reference in the private note on each ticket. Record the main album at its own size. For two identical parent copies, use one ticket with a quantity of two.',
      steps: [
        ['Specify the print', 'Choose album printing in the photography template. Enter custom dimensions in centimetres if required.'],
        ['Check the cover', 'Note the cover colour, box choice and approved file version in the private workshop note.'],
        ['Pack the set', 'Check the number of albums in the box against the ticket. Send the studio the link for the completed order.']
      ],
      questions: [
        ['Can a studio approve the layout on the ticket?', 'Collect design approval through your usual channel. Record the approved file version and date in a private note.'],
        ['What if each parent copy has a different size?', 'Create a ticket per size and check quantities and dimensions on each ticket when packing.'],
        ['What about a reprint later?', 'Repeat the job and set a new quantity and date. Reconfirm the cover and print dimensions.']
      ],
      prompt: 'How many studios send you orders? Talk to Agens about managing proof approvals and production queues together.',
      action: 'Discuss my album workshop'
    }
  },
  {
    id: 'baski',
    url: 'https://app.seyrinde.com/?meslek=uretim',
    tr: {
      path: '/sektorler/matbaa-baski-siparis-takibi/',
      label: 'Matbaa ve baskı',
      name: 'Matbaa ve baskı sipariş takibi',
      title: 'Matbaa İş Takibi ve Baskı Sipariş Programı | Agens',
      description: 'Kartvizit, broşür ve etiket siparişlerinde baskı adedini, kâğıdı ve teslim tarihini Seyrinde ile takip edin. Tekrar baskıda son onayı kontrol edin.',
      intro: 'Müşteri geçen ayki etiketten bin tane daha istiyor ama bu kez adres değişti. Seyrinde’de yeni siparişe güncel dosya adını yazın. Baskıdan önce ekip hangi sürümü açacağını bilsin.',
      heading: 'Baskı öncesi son kontrol',
      scope: 'Müşteri kartvizitleri bugün alacak, broşürler yarın katlanacaksa iki fiş açın. Kartvizitleri teslim ettiğinizde broşür siparişi yarının işlerinde görünür.',
      steps: [
        ['İşi açın', 'Özel üretimde Baskı işlemini seçin. Adedi, bitmiş ürünün ölçüsünü ve kâğıt türünü girin.'],
        ['Provayı doğrulayın', 'Onayı müşteriden alın. Dosya adını ve onay tarihini özel nota yazın.'],
        ['Paketleri sayın', 'Paket sayısıyla paket başına adedi çarpıp siparişle karşılaştırın. Teslimde kalan tutarı kontrol edin.']
      ],
      questions: [
        ['Baskı dosyasını nerede tutmalıyım?', 'Dosyayı matbaanızın arşivinde tutun. Fişe klasör ve sürüm adını ekleyin.'],
        ['Kesim veya laminasyonu nasıl belirtirim?', 'Baskı sonrası işleri özel nota yazın. Ayrı fiyat verdiğiniz bir işlemi yeni kalem olarak ekleyebilirsiniz.'],
        ['Müşteri kâğıdı kendisi getirirse?', 'Malzemeyi müşterinin sağladığını seçin. Teslim aldığınız kâğıdın gramajını ve miktarını not edin.']
      ],
      prompt: 'Tekliften baskıya hangi bilgileri yeniden giriyorsunuz? Matbaanıza özel bir sipariş ekranı için görüşelim.',
      action: 'Baskı sürecimi anlatayım'
    },
    en: {
      path: '/en/industries/print-shop-order-tracking/',
      label: 'Print shop',
      name: 'Print shop order tracking',
      title: 'Print Shop Job Tickets and Order Tracking | Agens',
      description: 'Track print quantities, paper specifications and pickup dates for cards, labels and leaflets. Record the approved file version in Seyrinde.',
      intro: 'A client wants another thousand labels with a new address. Put the current file name on a new Seyrinde ticket so the press operator can check the version before printing.',
      heading: 'Check the order before the press runs',
      scope: 'If the client needs business cards today and the leaflets still need folding tomorrow, open two tickets. Hand over the cards and keep the leaflet order open.',
      steps: [
        ['Record the run', 'Choose printing in the custom production template. Enter the quantity, finished dimensions and paper stock.'],
        ['Confirm the proof', 'Obtain approval from the client and record the file name and approval date in a private note.'],
        ['Count the packs', 'Multiply packs by units per pack and compare the result with the order. Check the balance at pickup.']
      ],
      questions: [
        ['Where should I keep the artwork?', 'Keep the file in your print archive. Add the folder and version name to the ticket.'],
        ['How do I include trimming or lamination?', 'Note finishing instructions privately. Add a separate line for a service you charge for individually.'],
        ['What if the client supplies paper?', 'Select the client as the material supplier and note the weight and quantity received.']
      ],
      prompt: 'Which details do you retype between quoting and printing? Ask Agens about an order screen for your print shop.',
      action: 'Discuss my print workflow'
    }
  },
  {
    id: 'oto',
    url: 'https://app.seyrinde.com/',
    tr: {
      path: '/sektorler/oto-servis-is-takibi/',
      label: 'Oto servisi',
      name: 'Oto servis iş takibi',
      title: 'Oto Servis İş Takibi ve Araç Kabul Fişi | Agens',
      description: 'Seyrinde ile araç kabulünde bakım talebini kaydedin. Sonradan çıkan parçanın onayını, teslim gününü ve kalan ödemeyi aynı servis fişinde takip edin.',
      intro: 'Araç periyodik bakım için geldi. Kontrolde ek bir parça ihtiyacı çıktı. Seyrinde’de ilk talebi ve sonradan onaylanan işi ayrı kalemlerde tutun.',
      heading: 'Araç sahibine hangi tutarı söylediniz?',
      scope: 'Ek işin ücretini araç sahibine bildirin. Telefonla veya mesajla onay aldığınızda günü ve kanalı kaydedin. Teslim sırasında ilk bakım bedeliyle ek ücreti ayrı ayrı açıklayabilirsiniz.',
      steps: [
        ['Aracı teslim alın', 'Kayıtta Diğer seçeneğini kullanın. Bakım veya arıza tespitini seçip kabulde gördüğünüz hasarı yazın.'],
        ['Ek işi kaydedin', 'Değişmesi gereken parçayı belirtin. Müşteriyle anlaştığınız ücreti ve onayı kaydedin.'],
        ['Teslime çağırın', 'Kontroller bitince fişi hazır olarak işaretleyin. Araç sahibine takip bağlantısını gönderin.']
      ],
      questions: [
        ['Parça beklerken işi nasıl takip ederim?', 'Fişi açık tutun. Beklediğiniz parçayı özel nota yazın. Teslim günü değişirse müşteriye haber verin.'],
        ['Bu fiş stoktan parça düşer mi?', 'Fiş servis işini ve ödemeyi takip eder. Parça miktarlarını stok sisteminizde güncelleyin.'],
        ['Araç sahibinin hesap açması gerekir mi?', 'Hayır. Araç sahibi paylaştığınız bağlantıdan o işin durumunu görebilir.']
      ],
      prompt: 'Araç kabulü, parça stoğu ve usta planlaması için nasıl bir ekrana ihtiyacınız var? Agens ile görüşün.',
      action: 'Servisim için görüşelim'
    },
    en: {
      path: '/en/industries/auto-repair-job-tracking/',
      label: 'Auto repair',
      name: 'Auto repair job tracking',
      title: 'Auto Repair Job Tracking and Service Tickets | Agens',
      description: 'Record vehicle intake, additional work approvals, pickup dates and balances on a Seyrinde service ticket for your garage.',
      intro: 'A car comes in for routine servicing and the inspection turns up another part to replace. Keep the original request and the approved extra work on separate lines in Seyrinde.',
      heading: 'What price did the owner agree to?',
      scope: 'Quote the extra work to the owner. Once they approve by phone or message, record the date and channel. You can then explain each charge at pickup.',
      steps: [
        ['Check the car in', 'Choose Diğer (Other) at signup. Select maintenance or diagnostics and note visible damage on arrival.'],
        ['Add the extra work', 'Identify the replacement part. Record the agreed price and the approval you received.'],
        ['Arrange pickup', 'Mark the job ready after final checks. Send the owner the tracking link.']
      ],
      questions: [
        ['What if a part is on order?', 'Keep the job open and note the outstanding part privately. Tell the owner if the pickup date changes.'],
        ['Does a ticket deduct parts from inventory?', 'The ticket covers work and payments. Update parts quantities in your inventory system.'],
        ['Does the owner need an account?', 'No. The owner can check this job using the link you share.']
      ],
      prompt: 'Tell Agens how you handle vehicle intake, parts and technician assignments so we can plan a custom garage system.',
      action: 'Discuss my garage'
    }
  },
  {
    id: 'telefon',
    url: 'https://app.seyrinde.com/',
    tr: {
      path: '/sektorler/telefon-tamiri-takip-programi/',
      label: 'Telefon tamiri',
      name: 'Telefon tamiri takip programı',
      title: 'Telefon Tamiri Takip Programı ve Cihaz Kabul Fişi | Agens',
      description: 'Seyrinde ile cihazın teslim alındığı durumu, kutudaki aksesuarları ve tamir ücretini kaydedin. Müşteriye başka bir cihazdan açabileceği takip fişi verin.',
      intro: 'Müşterinin telefonu tamirdeyken takip bağlantısını nasıl açacak? Seyrinde’de cihazı teslim alırken fiş numarasını verin. Müşteri yanındaki başka bir telefondan QR kodunu da okutabilir.',
      heading: 'Aynı model iki cihaz rafta yan yana',
      scope: 'Cihazı ve yanında bırakılan kabloyu aynı poşete koyun. Fiş numarasını poşete yazın, raf yerini kaydedin. Teslimde numarayı, cihaz rengini ve aksesuarları birlikte kontrol edin.',
      steps: [
        ['Cihazı kaydedin', 'Kayıtta Diğer seçeneğini kullanın. Arıza tespitini seçin, modeli ve mevcut çizikleri yazın.'],
        ['Ücreti netleştirin', 'Tespit bitince müşteriye fiyatı bildirin. Parça değişimi için aldığınız onayı kaydedin.'],
        ['Teslimi tamamlayın', 'Müşteriyle cihazı kontrol edin. Aksesuarları geri verin ve ödemeyi fişe işleyin.']
      ],
      questions: [
        ['Telefon kilit kodunu nereye yazmalıyım?', 'Kilit kodunu veya hesap parolasını fişe yazmayın. Gereken kontrolleri cihaz sahibiyle birlikte planlayın.'],
        ['Arıza tespiti bitmeden ücret girmem gerekir mi?', 'Fiyatı boş bırakabilirsiniz. Toplamı belirledikten sonra fişe ekleyin.'],
        ['Müşteri bağlantıyı açamıyorsa?', 'Fiş numarasıyla işi bulun. Müşteriyle kararlaştırdığınız başka bir kanaldan teslim bilgisini paylaşın.']
      ],
      prompt: 'Birden fazla şubede cihaz kabulü ve parça takibi yapıyorsanız nasıl çalıştığınızı anlatın. Özel yazılımı birlikte planlayalım.',
      action: 'Tamir sürecimi konuşalım'
    },
    en: {
      path: '/en/industries/phone-repair-tracking/',
      label: 'Phone repair',
      name: 'Phone repair tracking software',
      title: 'Phone Repair Tracking and Device Intake Tickets | Agens',
      description: 'Record device condition, accessories and repair charges in Seyrinde. Offer a tracking ticket your customer can open on another device.',
      intro: 'How will a customer check the repair when their phone is on your bench? Give them the Seyrinde ticket number at intake. They can also scan the QR code with another phone.',
      heading: 'Two identical phones on the same shelf',
      scope: 'Bag the phone and cable together. Write the ticket number on the bag and save its shelf location. At pickup, match the number, device colour and accessories.',
      steps: [
        ['Log the device', 'Choose Diğer (Other) at signup. Select diagnostics and record the model and any existing scratches.'],
        ['Agree on a price', 'Quote the repair after diagnosis and record the approval for any parts replacement.'],
        ['Complete the handover', 'Check the phone with the customer, return the accessories and record the payment.']
      ],
      questions: [
        ['Where should I record the passcode?', 'Keep device passcodes and account passwords off the ticket. Plan any necessary checks with the owner.'],
        ['Do I need a price before diagnosis?', 'Leave the price blank until you have a quote. Enter the total once agreed.'],
        ['What if the customer cannot open the link?', 'Find the job by ticket number and share collection details through another channel agreed with the customer.']
      ],
      prompt: 'If you handle devices and parts across multiple branches, tell Agens how your teams work. We can plan a custom repair system.',
      action: 'Discuss my repair workflow'
    }
  }
];
