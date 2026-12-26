import { studios } from './studios.mjs';
import { trades } from './trades.mjs';

// Public previews only. These examples do not represent client endorsements.
const previews = {
  '/sektorler/pilates-studyosu-web-sitesi/': ['pilates', 'pilates/fitpit-pilates-training-studio-yenimahalle-114eb6c32e'],
  '/sektorler/guzellik-merkezi-web-sitesi/': ['guzellik', 'ankara/onur-ozer-vip-estetik-merkezi-pilates-yoga-studyosu-kadin-erkek-cankaya-0f63591992'],
  '/sektorler/fizyoterapi-klinigi-web-sitesi/': ['fizyoterapi', 'ankara/art-of-physiotherapy-umitkoy-manuel-skolyoz-terapi-ve-reformer-klinik-ge-acc0e47613']
};

export const sectors = [
  ...studios.map(page => {
    const preview = previews[page.tr.path];
    if (!preview) return { ...page, id: page.id, app: false, url: null, image: null };
    const [id, route] = preview;
    return { ...page, id, app: false, url: 'https://demo.agensstudio.com/' + route + '/', image: id };
  }),
  ...trades.map(page => {
    const profession = new URL(page.url).searchParams.get('meslek');
    const id = page.id ?? profession;
    return { ...page, id, app: true, image: id === 'baski' ? null : profession };
  })
];

export const sectorGroups = [
  { tr: 'Spor ve eğitim', en: 'Sports and training', ids: ['pilates', 'yuzme', 'antrenor', 'fitness'] },
  { tr: 'Bakım ve sağlık', en: 'Beauty and health', ids: ['guzellik', 'kuafor', 'fizyoterapi'] },
  { tr: 'Stüdyo ve üretim', en: 'Studios and production', ids: ['fotograf', 'album', 'baski', 'uretim'] },
  { tr: 'Atölye ve servis', en: 'Shops and repairs', ids: ['terzi', 'temizleme', 'ayakkabi', 'bisiklet', 'oto', 'telefon'] }
].map(group => ({ ...group, items: group.ids.map(id => sectors.find(item => item.id === id)) }));

const photography = sectors.find(item => item.id === 'fotograf');
export const lumisoLink = lang => photography[lang].path + '#lumiso';
