import React from 'react';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import RelatedLinks, { serviceLink, storyLinks, toolLink } from '../components/RelatedLinks';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import FooterCta from '../components/FooterCta';
import { toolSlugs } from '../shared/toolIndex.mjs';
import { sectors, sectorGroups } from '../shared/sectors.mjs';
import footerCopy from './footerCta.txt?raw';

type Sector = typeof sectors[number];
const titles = JSON.parse(footerCopy);

export function SectorLinks() {
  const en = useLocation().pathname.startsWith('/en/');
  const lang = en ? 'en' : 'tr';
  return (
    <section id="sektorler" className="bg-slate-950 text-white scroll-mt-20">
      <div className="container mx-auto px-6 pb-24">
        <h2 className="font-serif text-3xl md:text-5xl mb-10">
          {en ? 'Find your industry' : 'Sektörünüze göre çözümler'}
        </h2>
        <div className="grid md:grid-cols-2 gap-x-12 gap-y-5">
          {sectorGroups.map(group => (
            <details key={group.tr} className="group border-t border-white/15">
              <summary className="cursor-pointer py-5 text-lg font-semibold text-indigo-200">
                {group[lang]}
              </summary>
              {group.items.map(s => (
                <a className="flex justify-between items-center gap-2 border-t border-white/10 py-3 hover:text-indigo-300" key={s.id} href={s[lang].path}>
                  {s[lang].name}<ArrowRight className="shrink-0" size={18} aria-hidden />
                </a>
              ))}
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function SeyrindeScreens({ id, ticket, en }: { id: string; ticket: string; en: boolean }) {
  const screens = [
    { src: `/sektorler/${id}-isler.webp`, label: en ? 'Business job list' : 'İşletmenin iş listesi' },
    { src: ticket, label: en ? 'Customer ticket' : 'Müşterinin fişi' }
  ];
  return (
    <figure className="mx-auto w-full max-w-lg text-center">
      <div className="grid justify-items-center gap-8 min-[480px]:grid-cols-2 min-[480px]:gap-6">
        {screens.map(({ src, label }, index) => (
          <a key={src} href={src} target="_blank" rel="noopener"
            className="group block w-full max-w-xs cursor-zoom-in rounded-2xl text-sm font-semibold text-indigo-200 hover:text-white focus-visible:outline-offset-8">
            <span aria-hidden="true">{label}</span>
            <img fetchPriority={index === 0 ? 'high' : 'auto'} loading={index === 0 ? 'eager' : 'lazy'} src={src} alt={label} width={780} height={1688}
              className="mt-4 h-auto w-full rounded-2xl ring-4 ring-slate-800 group-hover:ring-indigo-400" />
            <span className="sr-only">{en ? ' — Enlarge preview' : ' — Görseli büyüt'}</span>
          </a>
        ))}
      </div>
      <figcaption className="mt-5 text-sm text-slate-400">
        {en ? 'The same job on your list and on the customer’s ticket once it’s ready. Tap to enlarge the Turkish examples.' : 'Aynı örnek iş, önce listenizde, hazır olduğunda müşterinin fişinde. Büyütmek için görsele dokunun.'}
      </figcaption>
    </figure>
  );
}

export default function SectorPage({ sector, language }: { sector: Sector; language: 'tr' | 'en' }) {
  const en = language === 'en';
  const text = sector[language];
  const { app, url, id, image } = sector;
  const service = serviceLink(app ? '/is-surecleri-otomasyonu/' : '/kurumsal-web-sitesi/', language);
  const home = en ? '/en/' : '/';
  const contact = home + '?sector=' + id + '#contact';
  const preview = app ? (en ? 'Open Seyrinde in Turkish' : 'Seyrinde’yi aç') : (en ? 'View live demo in Turkish' : 'Canlı demoyu incele');
  const imageSrc = '/sektorler/' + image + '.webp';
  const enlarge = en ? 'Enlarge preview' : 'Görseli büyüt';
  const caption = id === 'guzellik' ? (en ? 'Sample design for a beauty, Pilates and yoga centre' : 'Güzellik, Pilates ve yoga merkezi için örnek tasarım')
    : (en ? 'Sample website design' : 'Örnek web sitesi tasarımı');
  const primary = 'inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold bg-white text-slate-950 hover:bg-indigo-100';
  const secondary = 'inline-flex items-center gap-2 text-sm font-semibold text-indigo-200 hover:text-white py-3';
  return (
    <div className="bg-slate-950 text-slate-50">
      <Navbar />
      <main>
        <div className="mx-auto max-w-6xl px-6 pt-24 md:pt-32 pb-20">
          <header className="grid items-center gap-10 lg:grid-cols-[1.2fr_1fr] pb-16">
            <div>
              <a className="text-sm text-indigo-300 hover:text-white" href={home + '#sektorler'}>{en ? 'All industries' : 'Tüm sektörler'}</a>
              <h1 className="mt-6 font-serif text-4xl md:text-6xl text-balance leading-tight">{text.name}</h1>
              <p className="mt-6 text-lg leading-relaxed text-slate-300">{text.intro}</p>
              <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2">
                {url && <a className={app ? primary : secondary + ' order-last'} href={url} target="_blank" rel="noopener nofollow">{preview}<ArrowUpRight size={17} aria-hidden /></a>}
                <a className={app ? secondary : primary} href={contact}>{text.action}<ArrowRight size={17} aria-hidden /></a>
              </div>
            </div>
            {app ? <SeyrindeScreens id={id} ticket={imageSrc} en={en} /> : <figure className="text-center">
              <a href={url || imageSrc} target="_blank" rel="noopener nofollow" aria-label={url ? preview : enlarge} className="block mx-auto w-fit rounded-3xl">
                <img fetchPriority="high" src={imageSrc} alt={text.name} width={720} height={1056}
                  className="max-h-[29rem] w-auto max-w-full rounded-3xl ring-4 ring-slate-800 shadow-2xl" />
              </a>
              <figcaption className="mt-5 text-sm text-slate-400">
                {caption}
                {!url && <> · <a className="text-indigo-200 underline underline-offset-4" href={imageSrc} target="_blank" rel="noopener">{enlarge}</a></>}
              </figcaption>
            </figure>}
          </header>
          <section className="border-t border-white/15 py-14">
            <h2 className="font-serif text-3xl md:text-4xl text-balance">{text.heading}</h2>
            <p className="max-w-3xl mt-5 text-lg text-slate-300 leading-relaxed">{text.scope}</p>
            <ol className="grid md:grid-cols-3 gap-8 mt-10">
              {text.steps.map(([title,body],i) => (
                <li key={title}>
                  <span className="text-indigo-300 text-sm font-mono">0{i+1}</span>
                  <h3 className="my-3 font-semibold text-xl">{title}</h3>
                  <p className="leading-relaxed text-slate-300">{body}</p>
                </li>
              ))}
            </ol>
            <RelatedLinks label={en ? 'Related service' : 'İlgili hizmet ve örnekler'} links={
              en ? [service] : app
                ? [storyLinks.seyrinde, service]
                : [toolLink(toolSlugs.needs), service]
            } />
            {id === 'fotograf' && (
              <div id="lumiso" className="mt-14 grid scroll-mt-28 items-center gap-8 border-t border-white/15 pt-12 md:grid-cols-2">
                <img src="/Lumiso.webp" alt="Lumiso CRM" className="rounded-xl" loading="lazy" />
                <div>
                  <h2 className="font-serif text-3xl">Lumiso CRM</h2>
                  <p className="my-5 leading-relaxed text-slate-300">
                    {en ? 'Plan the shoot and collect gallery selections in Lumiso. For physical orders, open a separate ticket in Seyrinde. The two tools do not sync automatically.'
                      : 'Çekimi Lumiso’da planlayın ve galeriden müşterinizin seçtiği kareleri alın. Baskı ya da albüm teslimi için Seyrinde’de ayrı bir fiş açın. İki uygulama arasında otomatik veri aktarımı yok.'}
                  </p>
                  <a href={home + '?sector=fotograf&product=lumiso#contact'} className={primary}>
                    {en ? 'Ask about Lumiso' : 'Lumiso hakkında bilgi al'}<ArrowRight size={17} aria-hidden />
                  </a>
                  {!en && <RelatedLinks label="Lumiso projesi" links={[storyLinks['lumiso-crm']]} />}
                </div>
              </div>
            )}
          </section>
          <section className="border-t border-white/15 pt-12">
            <h2 className="mb-8 font-serif text-3xl">{en ? 'Frequently asked questions' : 'Sık sorulan sorular'}</h2>
            {text.questions.map(([question,answer]) => (
              <details key={question} className="border-b border-white/15 py-5">
                <summary className="cursor-pointer text-lg font-medium">{question}</summary>
                <p className="mt-3 max-w-3xl text-slate-300 leading-relaxed">{answer}</p>
              </details>
            ))}
          </section>
        </div>
      </main>
      <FooterCta title={titles[language]} description={text.prompt} buttonLabel={text.action} href={contact} />
      <Footer />
    </div>
  );
}
