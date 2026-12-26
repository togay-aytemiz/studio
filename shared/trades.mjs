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
      scope: 'Müşteri hepsini birlikte alacaksa işlemleri aynı fişe yazın. Gömlekleri yarın, ceketi hafta sonu alacaksa baştan iki fiş açın. Böylece gömleklerin hazır olduğunu bildirirken ceket açık işlerde kalır.',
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
      scope: 'Keep everything on one ticket if the customer plans to collect it all together. If they need the shirts tomorrow and the jacket at the weekend, open two tickets so you can mark just the shirts ready.',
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
  }
];
