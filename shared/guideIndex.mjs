// This collection is written for Turkish search queries. No translated counterparts yet.
export const guideRoot = '/rehberler/';
export const categories = [
  {
    id: 'web', name: 'Web sitesi ve müşteri kazanımı',
    slugs: ['web-sitesi-fiyatlari', 'web-sitesi-yaptirmak', 'online-randevu-sistemi', 'kuafor-randevu-programi', 'guzellik-merkezi-programi']
  },
  {
    id: 'takip', name: 'İş ve sipariş takibi',
    slugs: ['is-takip-programi', 'siparis-takip-programi', 'musteri-takip-programi', 'oto-servis-programi', 'kuru-temizleme-programi']
  },
  {
    id: 'yazilim', name: 'Mobil uygulama ve özel yazılım',
    slugs: ['mobil-uygulama-fiyatlari', 'mobil-uygulama-gelistirme', 'ozel-yazilim', 'crm-programi', 'whatsapp-otomasyon']
  }
];

export const guidePath = slug => guideRoot + slug + '/';
export const guidePaths = [guideRoot, ...categories.flatMap(group => group.slugs.map(guidePath))];
