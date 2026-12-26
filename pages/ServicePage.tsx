import React from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import FooterCta from '../components/FooterCta';
import { useTranslation } from 'react-i18next';
import { lumisoLink } from '../shared/sectors.mjs';
import { PROJECTS } from '../constants';
import type { services } from '../shared/services.mjs';
import footerCopy from './footerCta.txt?raw';

const footerTitles = JSON.parse(footerCopy);

type ServicePageProps = {
  service: typeof services[number];
  language: 'tr' | 'en';
};

export default function ServicePage({ service, language }: ServicePageProps) {
  const { t } = useTranslation();
  const seyrinde = service.tr.path === '/mobil-uygulama-gelistirme/'
    ? PROJECTS.find(item => item.id === 'seyrinde')
    : undefined;
  const text = service[language];
  const project = PROJECTS.find(item => item.id === service.projectId);
  const english = language === 'en';
  const home = english ? '/en/' : '/';
  const contact = home + '#contact';

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 selection:bg-indigo-500/30">
      <Navbar />
      <main className="mx-auto max-w-6xl px-6 pb-20 pt-24 md:pt-40">
        <header className="grid items-center gap-12 pb-16 lg:grid-cols-2 lg:gap-16 lg:pb-24">
          <div>
            <a href={home + '#services'} className="text-sm font-medium text-indigo-300 hover:text-white">
              {english ? 'All services' : 'Tüm hizmetler'}
            </a>
            <h1 className="mt-6 font-serif text-4xl leading-tight text-balance md:text-6xl">{text.name}</h1>
            <p className="mt-6 text-lg leading-relaxed text-slate-300">{text.intro}</p>
            <a className="mt-8 inline-flex items-center gap-3 rounded-full bg-white px-6 py-3 font-medium text-slate-950 hover:bg-slate-200" href={contact}>
              {text.action} <ArrowRight size={18} aria-hidden />
            </a>
          </div>
          {project && (
            <figure>
              <img className="aspect-video w-full rounded-2xl bg-slate-900 object-contain" src={project.imageUrl} alt={project.title} />
              <figcaption className="mt-5">
                <a className="inline-flex items-center gap-2 font-semibold hover:text-indigo-300" href={project.id === 'lumiso-crm' && english ? lumisoLink('en') : project.projectUrl}>
                  {project.title} <ArrowUpRight size={16} aria-hidden />
                </a>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{text.example}</p>
              </figcaption>
            </figure>
          )}
        </header>
        {seyrinde && (
          <section className="grid items-center gap-8 border-t border-white/10 py-12 md:grid-cols-2 md:gap-16 md:py-20">
            <img className="w-full rounded-2xl" src={seyrinde.imageUrl} alt={english ? 'Job list and customer ticket in Seyrinde' : 'Seyrinde iş listesi ve müşteri fişi'} width={1200} height={630} loading="lazy" />
            <div>
              <h2 className="font-serif text-3xl leading-tight text-balance md:text-4xl">
                {english ? 'Seyrinde, a mobile web app for small shops (PWA)' : 'Seyrinde ile mobil iş takibi (PWA)'}
              </h2>
              <p className="mt-5 leading-relaxed text-slate-300">{t('work.projects.seyrinde.example')}</p>
              <a className="mt-5 inline-flex items-center gap-2 font-semibold text-indigo-300 hover:text-white" href={seyrinde.projectUrl}>
                {t('work.projects.seyrinde.open')} <ArrowUpRight size={16} aria-hidden />
              </a>
            </div>
          </section>
        )}
        <section className="grid gap-8 border-t border-white/10 py-12 md:grid-cols-2 md:gap-16 md:py-20">
          <h2 className="font-serif text-3xl leading-tight text-balance md:text-4xl">{text.heading}</h2>
          <p className="text-lg leading-relaxed text-slate-300">{text.scope}</p>
        </section>
        <section className="border-t border-white/10 pt-12">
          <h2 className="mb-8 font-serif text-3xl">{english ? 'Frequently asked questions' : 'Sık sorulan sorular'}</h2>
          <div className="grid gap-8 md:grid-cols-3">
            {text.questions.map(([question, answer]) => (
              <div key={question}>
                <h3 className="mb-3 text-lg font-semibold text-indigo-300">{question}</h3>
                <p className="leading-relaxed text-slate-300">{answer}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
      <FooterCta title={footerTitles[language]} description={text.prompt} buttonLabel={text.action} href={contact} />
      <Footer />
    </div>
  );
}
