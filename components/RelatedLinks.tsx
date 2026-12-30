import React from 'react';
import { ArrowRight } from 'lucide-react';
import { services } from '../shared/services.mjs';
import { toolRoot, toolSlugs, toolTitles } from '../shared/toolIndex.mjs';

type Link = [href: string, label: string];

export function serviceLink(path: string, language: 'tr' | 'en' = 'tr'): Link {
  const page = services.find(item => item.tr.path === path)![language];
  return [page.path, page.name];
}

export function toolLink(slug: string): Link {
  return [toolRoot + slug + '/', toolTitles[slug]];
}

export const storyLinks: Record<string, Link> = {
  'lumiso-crm': ['/projeler/lumiso/', 'Lumiso’da çekimden fotoğraf seçimine müşteri takibi'],
  biriko: ['/projeler/biriko/', 'Biriko’da ev işlerini oyuna dönüştüren mobil deneyim'],
  askqualy: ['/projeler/qualy/', 'Qualy ile müşteri görüşmelerini önceliklendirme'],
  seyrinde: ['/projeler/seyrinde/', 'Seyrinde’de iş listesinden müşteri fişine'],
  neverwane: ['/projeler/neverwane/', 'Neverwane Online’ın çok oyunculu oyun dünyası']
};

// Extra guide matches don't change the primary guide shown on each tool.
export const extraTools: Record<string, string> = {
  'online-randevu-sistemi': toolSlugs.needs,
  'kuafor-randevu-programi': toolSlugs.needs,
  'guzellik-merkezi-programi': toolSlugs.needs,
  'siparis-takip-programi': toolSlugs.excel,
  'musteri-takip-programi': toolSlugs.excel,
  'oto-servis-programi': toolSlugs.excel,
  'kuru-temizleme-programi': toolSlugs.excel,
  'mobil-uygulama-gelistirme': toolSlugs.mobile,
  'crm-programi': toolSlugs.software
};

export default function RelatedLinks({ links, label }: { links: Link[]; label: string }) {
  return <nav aria-label={label} className="mt-5 flex flex-col items-start gap-3">
    {links.map(([href, title]) => <a key={href} href={href}
      className="inline-flex items-center gap-2 text-base leading-relaxed text-indigo-200 hover:underline underline-offset-4">
      {title}<ArrowRight size={17} className="shrink-0" aria-hidden />
    </a>)}
  </nav>;
}
