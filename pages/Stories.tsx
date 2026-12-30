import React from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import FooterCta from '../components/FooterCta';
import RelatedLinks, { serviceLink, toolLink } from '../components/RelatedLinks';
import { storyImage } from '../constants';
import { stories, storyHub } from '../shared/stories.mjs';
import { guidePath } from '../shared/guideIndex.mjs';
import footerCopy from './footerCta.txt?raw';

type Story = typeof stories[number];

function Cover({ story, eager }: { story: Story; eager: boolean }) {
  const image = storyImage(story.projectId);
  return <img src={image} alt={story.alt} loading={eager ? 'eager' : 'lazy'}
    className={'w-full rounded-2xl bg-slate-900 object-contain ' + (story.projectId === 'biriko' && eager ? 'aspect-[970/835]' : 'aspect-video')} />;
}

function Directory() {
  return <>
    <h1 className="max-w-3xl font-serif text-5xl text-balance md:text-7xl">{storyHub.title}</h1>
    <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-300">{storyHub.description}</p>
    <div className="mt-14 grid gap-x-10 gap-y-16 md:grid-cols-2">
      {stories.map((story, index) => <a key={story.path} href={story.path} className="group">
        <Cover story={story} eager={index === 0} />
        <h2 className="mt-6 flex items-center justify-between gap-4 font-serif text-3xl group-hover:text-indigo-200">
          {story.name}<ArrowRight size={22} aria-hidden className="shrink-0 text-indigo-300" />
        </h2>
        <p className="mt-3 leading-relaxed text-slate-300">{story.description}</p>
      </a>)}
    </div>
  </>;
}

function ProjectStory({ story }: { story: Story }) {
  const [slug, guideName] = story.guide;
  return <article>
    <a href={storyHub.path} className="inline-flex items-center gap-2 text-sm text-indigo-200 hover:underline">
      <ArrowLeft size={16} aria-hidden />Tüm proje hikâyeleri
    </a>
    <header className="mt-8 grid items-center gap-10 pb-14 lg:grid-cols-2 lg:gap-16 lg:pb-24">
      <div>
        <h1 className="font-serif text-4xl leading-tight text-balance md:text-6xl">{story.title}</h1>
        <p className="mt-6 text-lg leading-relaxed text-slate-300">{story.intro}</p>
        <a className="mt-8 inline-flex items-center gap-3 rounded-full bg-white px-6 py-3 font-medium text-slate-950 hover:bg-slate-200" href="/#contact">
          Benzer bir proje için teklif al <ArrowRight size={18} aria-hidden />
        </a>
      </div>
      <Cover story={story} eager />
    </header>
    {story.sections.map(([title, copy]) => <section key={title} className="grid gap-4 border-t border-white/10 py-10 md:grid-cols-[2fr_3fr] md:gap-16 md:py-14">
      <h2 className="font-serif text-3xl leading-tight text-balance md:text-4xl">{title}</h2>
      <p className="text-lg leading-relaxed text-slate-300">{copy}</p>
    </section>)}
    <section className="border-t border-white/10 pt-10">
      <h2 className="font-serif text-3xl">Kendi projenizi planlayın</h2>
      <RelatedLinks label="İlgili hizmet, rehber ve araç" links={[
        serviceLink(story.service), [guidePath(slug), guideName], toolLink(story.tool)
      ]} />
    </section>
  </article>;
}

export default function Stories({ pathname }: { pathname: string }) {
  const story = stories.find(item => item.path === pathname);
  return <div className="min-h-screen bg-slate-950 text-slate-50 selection:bg-indigo-500/30">
    <Navbar />
    <main className="mx-auto max-w-6xl px-6 pb-20 pt-28 md:pt-40">
      {story ? <ProjectStory story={story} /> : <Directory />}
    </main>
    <FooterCta title={JSON.parse(footerCopy).tr} description={story?.prompt ?? 'Hangi örnek aklınızdaki projeye yakın? Sizin için neyin farklı olacağını anlatın.'} buttonLabel="Projemi anlatayım" />
    <Footer />
  </div>;
}
