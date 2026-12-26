import { sectors } from './sectors.mjs';
import { services } from './services.mjs';

// These pairs drive both language navigation and the static build.
export const marketingPages = [
  { tr: { path: '/' }, en: { path: '/en/' } },
  { tr: { path: '/validate/' }, en: { path: '/en/validate/' } },
  ...services,
  ...sectors
];

export function findPage(pathname) {
  const path = pathname.replace(/\/+$/, '') + '/';
  return marketingPages.find(page => page.tr.path === path || page.en.path === path);
}
