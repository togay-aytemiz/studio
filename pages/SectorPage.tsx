import React, { useState } from 'react';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import FooterCta from '../components/FooterCta';
import { sectors } from '../shared/sectors.mjs';
import footerCopy from './footerCta.txt?raw';

type Sector = typeof sectors[number];
const titles = JSON.parse(footerCopy);

export function SectorLinks({ current }: { current?: Sector }) {
  const en = useLocation().pathname.startsWith('/en/');
  const lang = en ? 'en' : 'tr';
  return (
    <section id="sektorler" className="bg-slate-950 text-white scroll-mt-20">
      <div className="container mx-auto px-6 pb-24">
        <h2 className="font-serif text-3xl md:text-5xl mb-10">
          {current ? (en ? 'Explore other industries' : 'Diğer sektörler') : (en ? 'Find your industry' : 'Sektörünüze göre çözümler')}
        </h2>
        <div className="grid md:grid-cols-2 gap-12">
          {[false, true].map(app => (
            <div key={String(app)}>
              <h3 className="text-sm text-indigo-300 font-semibold mb-4">
                {app ? (en ? 'Job tracking with Seyrinde' : 'Seyrinde ile iş takibi') : (en ? 'Web design by Agens' : 'Agens ile web tasarımı')}
              </h3>
              {sectors.filter(s => s.app === app && s !== current).map(s => (
                <a className="flex justify-between items-center gap-2 border-t border-white/15 py-4 hover:text-indigo-300" key={s.id} href={s[lang].path}>
                  {s[lang].name}<ArrowRight className="shrink-0" size={18} aria-hidden />
                </a>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function AppointmentExample({ en }: { en: boolean }) {
  const [choice, setChoice] = useState(0);
  const [time, setTime] = useState('11:00');
  const labels = en ? ['Manicure', 'Gel polish', 'Nail art'] : ['Manikür', 'Kalıcı oje', 'Tırnak tasarımı'];
  return (
    <div className="mt-10 bg-slate-900 rounded-2xl p-6 md:p-9">
      <h3 className="text-xl font-semibold">{en ? 'Try an appointment request' : 'Randevu talebini deneyin'}</h3>
      <div className="grid sm:grid-cols-2 gap-5 my-5">
        <label>{en ? 'Service' : 'Hizmet'}
          <select className="block w-full mt-2 bg-slate-950 rounded-lg p-3" value={choice} onChange={e => setChoice(Number(e.target.value))}>
            {labels.map((name,i) => <option key={i} value={i}>{name}</option>)}
          </select>
        </label>
        <label>{en ? 'Preferred time' : 'Tercih edilen saat'}
          <select className="block w-full mt-2 bg-slate-950 rounded-lg p-3" value={time} onChange={e => setTime(e.target.value)}>
            {['11:00','14:30','17:00'].map(t => <option key={t}>{t}</option>)}
          </select>
        </label>
      </div>
      <p aria-live="polite" className="text-indigo-200">{en ? `Hello, could I book a slot at ${time} for ${labels[choice].toLowerCase()}?` : `Merhaba, ${labels[choice].toLocaleLowerCase('tr')} için saat ${time} uygun mu?`}</p>
      <p className="mt-2 text-sm text-slate-400">{en ? 'Preview only. No message or booking is sent.' : 'Örnek önizleme. Mesaj gönderilmez, randevu oluşturulmaz.'}</p>
    </div>
  );
}

export default function SectorPage({ sector, language }: { sector: Sector; language: 'tr' | 'en' }) {
  const en = language === 'en';
  const text = sector[language];
  const { app, url, id } = sector;
  const home = en ? '/en/' : '/';
  const contact = home + '?sector=' + id + '#contact';
  const preview = app ? (en ? 'Open Seyrinde in Turkish' : 'Seyrinde’yi aç') : (en ? 'View live demo in Turkish' : 'Canlı demoyu incele');
  const caption = app ? (en ? 'Sample customer ticket in Seyrinde' : 'Seyrinde’de örnek müşteri fişi')
    : id === 'guzellik' ? (en ? 'Sample design for a beauty, Pilates and yoga centre' : 'Güzellik, Pilates ve yoga merkezi için örnek tasarım')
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
                <a className={app ? primary : secondary + ' order-last'} href={url} target="_blank" rel="noopener nofollow">{preview}<ArrowUpRight size={17} aria-hidden /></a>
                <a className={app ? secondary : primary} href={contact}>{text.action}<ArrowRight size={17} aria-hidden /></a>
              </div>
            </div>
            <figure className="text-center">
              <a href={url} target="_blank" rel="noopener nofollow" aria-label={preview} className="block mx-auto w-fit rounded-3xl">
                <img src={'/sektorler/' + id + '.webp'} alt={caption} width={app ? 780 : 720} height={app ? 1688 : 1056}
                  className="max-h-[29rem] w-auto max-w-full rounded-3xl ring-4 ring-slate-800 shadow-2xl" />
              </a>
              <figcaption className="mt-5 text-sm text-slate-400">{caption}</figcaption>
            </figure>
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
            {id === 'guzellik' && <AppointmentExample en={en} />}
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
        <SectorLinks current={sector} />
      </main>
      <FooterCta title={titles[language]} description={text.prompt} buttonLabel={text.action} href={contact} />
      <Footer />
    </div>
  );
}
