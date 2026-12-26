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
    const [id, route] = previews[page.tr.path];
    return { ...page, id, app: false, url: 'https://demo.agensstudio.com/' + route + '/' };
  }),
  ...trades.map(page => ({ ...page, id: new URL(page.url).searchParams.get('meslek'), app: true }))
];
