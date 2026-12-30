import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, CalendarDays, ClipboardList, Smartphone } from 'lucide-react';
import RelatedLinks, { extraTools, serviceLink, storyLinks } from '../components/RelatedLinks';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import FooterCta from '../components/FooterCta';
import { toolRoot, toolTitles, toolByGuide } from '../shared/toolIndex.mjs';
import { setResourceHead } from '../components/RouteMeta';
import { categories, guidePath, guideRoot } from '../shared/guideIndex.mjs';
import { sectors } from '../shared/sectors.mjs';
import { services } from '../shared/services.mjs';
import footerCopy from './footerCta.txt?raw';

type Guide = {
  title: string;
  description: string;
  intro: string;
  sections: { heading: string; paragraphs: string[]; items?: string[] }[];
  checklist: string[];
  target: string;
  cta: string;
  sources?: { label: string; url: string }[];
};

// This collection stays in the lazy guides bundle, off the home page.
const files = import.meta.glob<Guide>('../shared/guides/*.json', { eager: true, import: 'default' });
const readGuide = (slug: string) => files['../shared/guides/' + slug + '.json'];
const icons = { web: CalendarDays, takip: ClipboardList, yazilim: Smartphone };
const hub = {
  title: 'İşletmeler için rehberler',
  description: 'Web sitesi tekliflerini karşılaştırın, iş takibi için örnek tabloları deneyin ve yazılım seçerken hangi soruları soracağınızı belirleyin.'
};
const linkStyle = 'text-indigo-200 underline underline-offset-4 hover:text-white';
const heading = 'font-serif text-3xl leading-tight text-balance text-white';

function GuideList({ slugs }: { slugs: string[] }) {
  return <ul className="divide-y divide-white/10">
    {slugs.map(slug => {
      const guide = readGuide(slug);
      return <li key={slug}>
        <a href={guidePath(slug)} className="group flex items-start justify-between gap-4 py-6">
          <div>
            <h3 className="text-xl font-semibold text-white group-hover:text-indigo-200">{guide.title}</h3>
            <p className="mt-2 leading-relaxed text-slate-300">{guide.description}</p>
          </div>
          <ArrowUpRight className="mt-1 shrink-0 text-indigo-300" aria-hidden />
        </a>
      </li>;
    })}
  </ul>;
}

function Directory() {
  return <>
    <h1 className="font-serif text-5xl md:text-7xl text-balance">{hub.title}</h1>
    <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-300">{hub.description}</p>
    <nav aria-label="Rehber kategorileri" className="mt-8 mb-16 flex flex-wrap gap-3">
      {categories.map(group => <a key={group.id} href={'#' + group.id}
        className="rounded-full border border-indigo-300/40 px-4 py-3 text-sm text-indigo-100 hover:bg-indigo-400/15">{group.name}</a>)}
    </nav>
    {categories.map(group => {
      const Icon = icons[group.id as keyof typeof icons];
      return <section key={group.id} id={group.id} className="scroll-mt-24 grid gap-3 border-t border-white/20 pb-12 pt-4 lg:grid-cols-[1fr_2fr] lg:gap-16">
        <div className="pt-6">
          <Icon size={32} className="mb-5 text-indigo-300" aria-hidden />
          <h2 className={heading}>{group.name}</h2>
        </div>
        <GuideList slugs={group.slugs} />
      </section>;
    })}
  </>;
}

function Paragraph({ text }: { text: string }) {
  if (!text.includes('\t')) return <p className="mt-5">{text}</p>;
  return <div className="mt-5">
    <pre tabIndex={0} aria-label="Örnek takip tablosu" className="mb-3 overflow-x-auto rounded-xl bg-slate-900 p-4 text-sm leading-7">{text}</pre>
    <a className={linkStyle} download="agens-is-takibi.tsv"
      href={'data:text/tab-separated-values;charset=utf-8,' + encodeURIComponent('\uFEFF' + text)}>Excel için örnek tabloyu indir (.tsv)</a>
  </div>;
}

function QuoteComparison({ mobile }: { mobile: boolean }) {
  const [offers, setOffers] = React.useState(mobile
    ? [['180000', '5000', '0'], ['144000', '9000', '0']]
    : [['24000', '0', '3000'], ['18000', '1000', '0']]);
  const cost = (offer: string[]) => Number(offer[0]) + Number(offer[1]) * 12 + Number(offer[2]);
  const format = (value: number) => value.toLocaleString('tr-TR') + ' TL';
  const diff = cost(offers[0]) - cost(offers[1]);
  return <section className="mb-12">
    <h2 className={heading}>İki teklifin ilk yılını karşılaştırın</h2>
    <p className="my-4">Örnekteki tutarları kendi tekliflerinizle değiştirin. Aylık ücrete dahil olan bir gideri yıllık toplama tekrar eklemeyin.</p>
    <div className="grid gap-4 sm:grid-cols-2">
      {offers.map((offer, i) => <fieldset key={i} className="min-w-0 rounded-xl border border-white/20 px-5 pb-5">
        <legend className="px-2 font-semibold text-white">{i ? 'B' : 'A'} teklifi</legend>
        {['Tek seferlik toplam', 'Aylık gider', 'Yıllık ek gider'].map((label, j) => <label key={label} className="mt-3 block text-sm">
          {label} (TL)
          <input inputMode="numeric" value={offer[j]} maxLength={10}
            className="mt-2 w-full rounded-md border border-slate-600 bg-slate-900 p-2 text-base text-white"
            onChange={event => {
              const next = event.currentTarget.value;
              if (/^\d*$/.test(next)) setOffers(offers.map((row, r) => r === i ? row.map((v,c) => c === j ? next : v) : row));
            }} />
        </label>)}
        <output className="mt-4 block font-semibold text-indigo-200">İlk yıl {format(cost(offer))}</output>
      </fieldset>)}
    </div>
    <p className="mt-4" aria-live="polite">{diff === 0 ? 'İlk yıl toplamları aynı.' : (diff < 0 ? 'A' : 'B') + ' teklifi ilk yıl ' + format(Math.abs(diff)) + ' daha düşük.'}</p>
  </section>;
}

function Article({ guide, category, slug }: { guide: Guide; category: typeof categories[number]; slug: string }) {
  const sector = sectors.find(item => item.id === guide.target);
  const target = sector ?? services.find(item => item.projectId === guide.target)!;
  const tool = toolByGuide[slug] ?? extraTools[slug];
  const relatedLink = sector
    ? sector.app ? storyLinks.seyrinde : serviceLink('/kurumsal-web-sitesi/')
    : storyLinks[guide.target];
  const adjacent = category.slugs.indexOf(slug) + 1;
  const related = [...category.slugs.slice(adjacent), ...category.slugs.slice(0, adjacent - 1)].slice(0, 2);
  return <article key={slug}>
    <nav aria-label="Sayfa yolu" className="flex flex-wrap gap-2 text-sm text-indigo-200">
      <a href={guideRoot} className="hover:underline">Rehberler</a><span aria-hidden>/</span>
      <a href={guideRoot + '#' + category.id} className="hover:underline">{category.name}</a>
    </nav>
    <header className="mt-7 max-w-4xl">
      <h1 className="font-serif text-4xl leading-tight text-balance md:text-6xl">{guide.title}</h1>
      <p className="mt-5 text-sm text-slate-400">Agens Studio · <time dateTime="2026-12-27">27 Aralık 2026</time></p>
      <p className="mt-7 max-w-3xl text-xl leading-relaxed">{guide.intro}</p>
    </header>
    <div className="mt-10 grid items-start gap-12 border-t border-white/15 pt-10 lg:grid-cols-[minmax(0,1fr)_18rem] lg:gap-20">
      <div className="min-w-0 max-w-[68ch] text-lg leading-[1.8] text-slate-300">
        {tool && <a href={toolRoot + tool + '/'} className="mb-9 inline-flex items-center gap-2 text-base font-semibold text-indigo-200 hover:underline">
          {toolTitles[tool]} <ArrowRight size={18} aria-hidden />
        </a>}
        {guide.sections.map(section => <section key={section.heading} className="mb-12">
          <h2 className={heading}>{section.heading}</h2>
          {section.paragraphs.map(text => <React.Fragment key={text}><Paragraph text={text} /></React.Fragment>)}
          {section.items && <ul className="mt-5 list-disc space-y-3 pl-6 marker:text-indigo-300">
            {section.items.map(item => <li key={item}>{item}</li>)}
          </ul>}
        </section>)}
        {(slug === 'web-sitesi-fiyatlari' || slug === 'mobil-uygulama-fiyatlari') &&
          <QuoteComparison mobile={slug === 'mobil-uygulama-fiyatlari'} />}
        <section className="rounded-2xl bg-indigo-400/10 p-6 md:p-8">
          <h2 className={heading}>Kontrol listesi</h2>
          {guide.checklist.map(item => <label key={item} className="mt-4 flex cursor-pointer items-start gap-4 text-base leading-7 text-slate-100">
            <input type="checkbox" className="mt-1 h-5 w-5 shrink-0 accent-indigo-300" />{item}
          </label>)}
        </section>
        {guide.sources?.length ? <section className="mt-8 text-base">
          <h2 className="font-semibold text-white">Kaynaklar</h2>
          {guide.sources.map(source => <a key={source.url} className={'mt-2 block ' + linkStyle} href={source.url}>{source.label}</a>)}
        </section> : null}
      </div>
      <aside className="border-t border-white/15 pt-6 lg:sticky lg:top-28 lg:border-0 lg:pt-0">
        {sector && <figure className="mb-6">
          <img src={'/sektorler/' + sector.id + (sector.app ? '-isler' : '') + '.webp'}
            alt={sector.app ? 'Seyrinde’de örnek iş listesi' : sector.tr.name + ' örneği'}
            className="mx-auto max-h-80 rounded-2xl" />
          <figcaption className="mt-3 text-center text-sm text-slate-400">{sector.app ? 'Seyrinde’de örnek iş listesi' : 'Örnek site tasarımı'}</figcaption>
        </figure>}
        <a className="flex items-center justify-between gap-3 rounded-2xl bg-indigo-100 p-5 font-semibold text-slate-950 hover:bg-white" href={target.tr.path}>
          {guide.cta}<ArrowRight className="shrink-0" size={20} aria-hidden />
        </a>
        <RelatedLinks label="İlgili proje veya hizmet" links={[relatedLink]} />
      </aside>
    </div>
    <section className="mt-16 max-w-3xl border-t border-white/15 pt-10">
      <h2 className={heading}>İlgili rehberler</h2>
      <GuideList slugs={related} />
    </section>
  </article>;
}

export default function Guides() {
  const { pathname } = useLocation();
  const slug = pathname.split('/')[2];
  const category = categories.find(group => group.slugs.includes(slug));
  const guide = category && readGuide(slug);
  const meta = guide || hub;
  useEffect(() => {
    setResourceHead(guide ? guidePath(slug) : guideRoot, meta.title, meta.description, guide ? 'Article' : 'CollectionPage', category?.name);
  }, [guide, slug, meta, category]);

  return <div className="bg-slate-950 text-slate-50">
    <Navbar />
    <main className="mx-auto max-w-6xl px-6 pb-20 pt-28 md:pt-40">
      {guide && category ? <Article guide={guide} category={category} slug={slug} /> : <Directory />}
    </main>
    <FooterCta title={JSON.parse(footerCopy).tr} description="Bugün nasıl çalıştığınızı ve değiştirmek istediğiniz adımı anlatın. İlk görüşmenin kapsamını birlikte belirleyelim."
      buttonLabel="Projemi anlatayım" href={guide ? '/?guide=' + slug + '#contact' : '/#contact'} />
    <Footer />
  </div>;
}
