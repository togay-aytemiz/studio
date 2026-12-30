import React, { useCallback, useEffect, useId, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight, ChevronRight, LayoutGrid, Pause, Play, Plus, RotateCcw, X } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { lumisoLink } from '../shared/sectors.mjs';
import { stories } from '../shared/stories.mjs';
import { PROJECTS } from '../constants';
import type { ProjectItem } from '../types';

function SeyrindePreview({ english }: { english: boolean }) {
  return (
    <div className="absolute inset-0 overflow-hidden bg-[#ffd60a] motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-105">
      <img loading="lazy" src="/sektorler/terzi-isler.webp" width={780} height={1688} decoding="async"
        alt={english ? 'Seyrinde job list with overdue and upcoming alterations' : 'Seyrinde’de terzinin geciken işleri ve yaklaşan teslimleri'}
        className="absolute left-[7%] top-[8%] z-10 w-[48%] rounded-[10%/5%] border-[3px] border-black shadow-xl" />
      <img loading="lazy" src="/sektorler/terzi.webp" width={780} height={1688} decoding="async"
        alt={english ? 'Customer ticket showing trousers ready for pickup' : 'Paça kısaltma işinin teslime hazır olduğunu gösteren müşteri fişi'}
        className="absolute right-[8%] top-[19%] w-[34%] rotate-[5deg] rounded-[10%/5%] border-[3px] border-black shadow-lg" />
    </div>
  );
}

const total = PROJECTS.length;
const number = (n: number) => String(n).padStart(2, '0');
const controlClass = 'grid size-11 place-items-center rounded-full border border-white/20 transition-colors enabled:hover:bg-white/10 disabled:opacity-30';

function ProjectLink({ project }: { project: ProjectItem }) {
  const { t, i18n } = useTranslation();
  const english = i18n.resolvedLanguage === 'en';
  let href = project.projectUrl;
  if (!href) return <span className="text-sm text-slate-300">{t('work.inProgressButton')}</span>;
  if (project.id === 'lumiso-crm' && english) href = lumisoLink('en');
  if (project.id === 'neverwane') href += english ? '?lang=en' : '?lang=tr';

  const label = t(project.id === 'seyrinde' ? 'work.seyrindeLink' : 'work.visit');
  return (
    <a href={href} target="_blank" rel="noopener noreferrer"
      aria-label={project.id === 'seyrinde' ? t('work.projects.seyrinde.open') : `${label} · ${project.title}`}
      className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#5138f6] px-[22px] text-white transition-colors hover:bg-indigo-600 max-[360px]:px-4">
      {label} <ArrowUpRight size={18} aria-hidden />
    </a>
  );
}

function ProjectDetails({ project }: { project: ProjectItem }) {
  const { t } = useTranslation();
  const key = `work.projects.${project.id}`;
  const bullets = t(`${key}.bullets`, { returnObjects: true }) as string[];
  return (
    <div className="px-5 pb-6 sm:px-7">
      <p className="mb-3 text-sm font-semibold text-indigo-300">{t(`${key}.category`)}</p>
      <p className="leading-relaxed text-slate-200">{t(`${key}.solution`)}</p>
      <ul className="my-5 list-disc space-y-2 pl-5 text-[15px] leading-relaxed text-slate-300 marker:text-indigo-400">
        {bullets.map(bullet => <li key={bullet}>{bullet}</li>)}
      </ul>
      <h4 className="border-t border-white/10 pt-5 font-semibold">{t('work.technologies')}</h4>
      <ul className="mt-3 flex flex-wrap gap-2 text-sm text-slate-200" lang="en">
        {project.stack.map(tech => <li className="rounded-md bg-white/[.07] px-2.5 py-1" key={tech}>{tech}</li>)}
      </ul>
      <div className="mt-6 text-[15px] font-semibold"><ProjectLink project={project} /></div>
    </div>
  );
}

export default function Work() {
  const { t, i18n } = useTranslation();
  const railRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const railId = useId();
  const dialogTitle = useId();
  const reduceMotion = useReducedMotion();
  const inView = useInView(railRef, { amount: 0.3 });
  const [playing, setPlaying] = useState(true);
  const [hovered, setHovered] = useState(false);
  const [panel, setPanel] = useState<'all' | ProjectItem | null>(null);
  const [{ first, last }, setRange] = useState({ first: 0, last: 0 });
  const atEnd = last === total - 1;

  useEffect(() => {
    const rail = railRef.current!;
    const [card, next] = Array.from(rail.children) as HTMLElement[];
    if (!next) return;
    const update = () => {
      const step = next.offsetLeft - card.offsetLeft;
      if (!step) return;
      const count = Math.max(1, Math.round(rail.clientWidth / step));
      const start = Math.max(0, Math.min(total - count, Math.round(rail.scrollLeft / step)));
      const end = start + count - 1;
      setRange(old => old.first === start && old.last === end ? old : { first: start, last: end });
    };
    update();
    rail.addEventListener('scroll', update, { passive: true });
    const observer = new ResizeObserver(update);
    observer.observe(rail);
    observer.observe(card);
    return () => {
      rail.removeEventListener('scroll', update);
      observer.disconnect();
    };
  }, []);

  const goTo = useCallback((index: number, instant = false) => {
    const rail = railRef.current!;
    const target = rail.children[index] as HTMLElement;
    if (target) rail.scrollTo({ left: target.offsetLeft, behavior: reduceMotion || instant ? 'auto' : 'smooth' });
  }, [reduceMotion]);

  useEffect(() => {
    if (!inView || reduceMotion || !playing || hovered || atEnd || panel) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) goTo(first + 1);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [inView, reduceMotion, playing, hovered, atEnd, panel, first, goTo]);

  useEffect(() => {
    if (panel) dialogRef.current?.showModal();
  }, [panel]);

  const pause = () => setPlaying(false);
  const move = (index: number) => {
    pause();
    goTo(index);
  };

  const handleRailKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.target !== event.currentTarget) return;
    const destinations: Record<string, number> = {
      ArrowLeft: first - 1, ArrowRight: first + 1, Home: 0, End: total - 1
    };
    if (Object.hasOwn(destinations, event.key)) {
      event.preventDefault();
      move(destinations[event.key]);
    }
  };

  const selectProject = (index: number) => {
    dialogRef.current?.close();
    goTo(index, true);
    const card = railRef.current!.children[index] as HTMLElement;
    card.focus({ preventScroll: true });
    card.closest('section')?.scrollIntoView({ block: 'start' });
  };

  const toggleLabel = t(atEnd ? 'work.restart' : playing ? 'work.pauseScroll' : 'work.resumeScroll');
  const range = first === last ? number(first + 1) : `${number(first + 1)}–${number(last + 1)}`;

  return (
    <section id="work" className="cv-auto bg-[#020617] text-slate-50">
      <div className="container mx-auto px-[21px] md:px-6">
        <div className="flex items-center justify-between gap-2">
          <h2 className="font-serif text-[clamp(30px,9vw,37px)] leading-[1.18] font-[520] tracking-[-.04em] md:text-5xl">
            {t('work.title')}<span className="text-[#938dff]">.</span>
          </h2>
          <button type="button" className="inline-flex min-h-11 items-center gap-1.5 text-sm font-[550] text-[#c5c7e5] hover:text-white md:text-base"
            aria-haspopup="dialog" onClick={() => { pause(); setPanel('all'); }}>
            <LayoutGrid size={16} aria-hidden /> {t('work.viewAll')}
          </button>
        </div>

        {!i18n.language.startsWith('en') && (
          <a className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-indigo-300 hover:text-white" href="/projeler/">
            Proje hikâyelerini oku <ArrowRight size={16} aria-hidden />
          </a>
        )}
        <div ref={railRef} id={railId} role="region" aria-label={t('work.projectsLabel')} tabIndex={0}
          onKeyDown={handleRailKeyDown} onFocus={pause} onPointerDown={pause}
          onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
          onWheel={event => { if (event.deltaX || event.shiftKey) pause(); }}
          className="work-rail scrollbar-none relative flex snap-x snap-mandatory gap-6 overflow-x-auto overscroll-x-contain md:gap-8">
          {PROJECTS.map(project => {
            const title = t(`work.projects.${project.id}.title`);
            const story = !i18n.language.startsWith('en') && stories.find(item => item.projectId === project.id);
            return (
              <article key={project.id} aria-labelledby={`project-${project.id}-title`} tabIndex={-1}
                className="group flex min-w-0 shrink-0 basis-full snap-start flex-col md:basis-[calc((100%_-_2rem)/2)] lg:basis-[calc((100%_-_4rem)/3)]">
                <div className="work-art relative isolate overflow-hidden rounded-[17px] bg-[#11152b] after:absolute after:inset-0 after:rounded-[inherit] after:inset-ring after:inset-ring-white/10">
                  {project.id === 'seyrinde' ? (
                    <SeyrindePreview english={i18n.language.startsWith('en')} />
                  ) : (
                    <img loading="lazy" decoding="async" src={project.imageUrl} alt={project.title}
                      className={`size-full object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.025] ${project.id === 'neverwane' ? 'object-center' : 'object-top'}`} />
                  )}
                </div>
                <h3 id={`project-${project.id}-title`} className="mb-[9px] text-[clamp(22px,6.6vw,28px)] leading-[1.22] font-[720] tracking-[-.036em] text-[#fafbfd] md:text-2xl xl:text-[28px]">
                  {story ? <a className="hover:text-indigo-300" href={story.path}>{title}</a> : title}
                </h3>
                <p className="work-summary grow text-pretty text-[#b7c1d6]">{t(`work.projects.${project.id}.summary`)}</p>
                <div className="work-actions flex flex-wrap items-center gap-x-6 gap-y-1 text-[15px] font-semibold max-[360px]:gap-x-3">
                  <ProjectLink project={project} />
                  <button type="button" aria-haspopup="dialog" aria-label={`${t('work.details')} · ${project.title}`}
                    onClick={() => { pause(); setPanel(project); }}
                    className="inline-flex min-h-12 items-center gap-2 text-[#e5e9ff] hover:text-white">
                    {t('work.details')} <Plus size={17} className="text-[#b9b5fe]" aria-hidden />
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        <div className="work-controls flex items-center justify-between gap-2 border-t border-[#bbc7f22e]">
          <div className="flex items-center gap-[9px] text-[15px] font-[560] tracking-[.02em] text-[#9da9c3] tabular-nums">
            <span className="sr-only" aria-live={playing && !reduceMotion ? 'off' : 'polite'}>{t('work.position', { range, total })}</span>
            <strong aria-hidden className="text-[#f6f7ff]">{range}</strong>
            <span aria-hidden className="h-[3px] w-[clamp(40px,16vw,70px)] overflow-hidden rounded-full bg-[#26324c] md:w-28">
              <span className="block h-full rounded-full bg-[#817aff] motion-safe:transition-[width]" style={{ width: `${(last + 1) / total * 100}%` }} />
            </span>
            <span aria-hidden>{number(total)}</span>
          </div>
          <div className="flex gap-[9px]">
            {!reduceMotion && (
              <button type="button" title={toggleLabel} aria-label={toggleLabel} aria-controls={railId}
                className="grid size-11 place-items-center rounded-full text-[#ced5ea] hover:bg-white/10"
                onClick={() => {
                  if (atEnd) goTo(0, true);
                  setPlaying(atEnd || !playing);
                }}>
                {atEnd ? <RotateCcw size={18} aria-hidden /> : playing ? <Pause size={18} aria-hidden /> : <Play size={18} aria-hidden />}
              </button>
            )}
            <button type="button" aria-label={t('work.previousProject')} aria-controls={railId} disabled={first === 0}
              onFocus={pause} onClick={() => move(first - 1)} className={controlClass}>
              <ArrowLeft size={20} aria-hidden />
            </button>
            <button type="button" aria-label={t('work.nextProject')} aria-controls={railId} disabled={atEnd}
              onFocus={pause} onClick={() => move(first + 1)} className={controlClass}>
              <ArrowRight size={20} aria-hidden />
            </button>
          </div>
        </div>
      </div>

      <dialog ref={dialogRef} aria-labelledby={dialogTitle} onClose={() => setPanel(null)}
        onClick={event => { if (event.target === event.currentTarget) event.currentTarget.close(); }}
        className="m-auto max-h-[88dvh] w-[min(32rem,calc(100%-1.5rem))] overscroll-contain rounded-2xl border border-white/15 bg-slate-950 text-slate-50 shadow-xl backdrop:bg-black/70">
        {panel && (
          <div>
            <div className="sticky top-0 z-10 flex items-center justify-between gap-3 bg-slate-950 py-4 pr-3 pl-5 sm:pl-7">
              <h3 id={dialogTitle} className="text-xl font-bold tracking-tight">
                {panel === 'all' ? t('work.title') : panel.title}
              </h3>
              <button type="button" className={controlClass} aria-label={t('work.close')} onClick={() => dialogRef.current?.close()}>
                <X size={20} aria-hidden />
              </button>
            </div>
            {panel === 'all' ? (
              <ul className="divide-y divide-white/10 px-3 pb-3">
                {PROJECTS.map((project, index) => (
                  <li key={project.id}>
                    <button type="button" className="flex w-full items-center gap-3 rounded-lg px-2 py-3 text-left hover:bg-white/5" onClick={() => selectProject(index)}>
                      <img src={project.imageUrl} alt="" className="h-11 w-[68px] rounded-md object-cover object-top" />
                      <span className="grow">
                        <span className="block font-semibold">{project.title}</span>
                        <span className="block text-sm text-slate-400">{t(`work.projects.${project.id}.category`)}</span>
                      </span>
                      <ChevronRight size={18} aria-hidden className="shrink-0 text-indigo-300" />
                    </button>
                  </li>
                ))}
              </ul>
            ) : <ProjectDetails project={panel} />}
          </div>
        )}
      </dialog>
    </section>
  );
}
