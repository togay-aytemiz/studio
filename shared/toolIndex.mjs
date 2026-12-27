export const toolRoot = '/araclar/';
export const toolSlugs = {
  web: 'web-sitesi-maliyet-hesaplama',
  mobile: 'mobil-uygulama-maliyet-hesaplama',
  software: 'ozel-yazilim-maliyet-hesaplama',
  roi: 'otomasyon-yatirim-getirisi',
  excel: 'excel-is-takip-tablosu',
  needs: 'web-sitesi-ihtiyac-analizi'
};
export const toolPaths = [toolRoot, ...Object.values(toolSlugs).map(slug => toolRoot + slug + '/')];
export const toolByGuide = {
  'web-sitesi-fiyatlari': toolSlugs.web,
  'mobil-uygulama-fiyatlari': toolSlugs.mobile,
  'ozel-yazilim': toolSlugs.software,
  'whatsapp-otomasyon': toolSlugs.roi,
  'is-takip-programi': toolSlugs.excel,
  'web-sitesi-yaptirmak': toolSlugs.needs
};
export const toolTitles = {
  [toolSlugs.web]: 'Web sitesi maliyet hesaplayıcı',
  [toolSlugs.mobile]: 'Mobil uygulama maliyet hesaplayıcı',
  [toolSlugs.software]: 'Özel yazılım maliyet hesaplayıcı',
  [toolSlugs.roi]: 'Otomasyon yatırım getirisi hesaplayıcı',
  [toolSlugs.excel]: 'Ücretsiz Excel iş takip tablosu',
  [toolSlugs.needs]: 'Web sitesi ihtiyaç analizi'
};

// Generic contact links preserve the tool source without loading a prior quote summary.
export function contactFromPath(pathname) {
  const slug = pathname.split('/')[2];
  return pathname.startsWith(toolRoot) && Object.values(toolSlugs).includes(slug)
    ? '/?fromTool=' + slug + '#contact' : '/#contact';
}
