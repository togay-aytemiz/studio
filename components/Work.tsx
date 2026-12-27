import React, { useCallback, useEffect, useId, useRef, useState } from 'react';
import { lumisoLink } from '../shared/sectors.mjs';
import { PROJECTS } from '../constants';
import ScrollReveal from './ScrollReveal';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight, ExternalLink, Pause, Play } from 'lucide-react';
import { useTranslation, Trans } from 'react-i18next';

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

const controlClass = 'inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white transition-colors hover:border-indigo-400 hover:bg-indigo-500/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:border-white/15 disabled:hover:bg-transparent motion-reduce:transition-none';

const Work: React.FC = () => {
  const { t, i18n } = useTranslation();
  const railRef = useRef<HTMLDivElement>(null);
  const railId = useId();
  const hintId = useId();
  const reduceMotion = useReducedMotion();
  const inView = useInView(railRef, { amount: 0.3 });
  const [playing, setPlaying] = useState(true);
  const [hovered, setHovered] = useState(false);
  const [canScroll, setCanScroll] = useState({ previous: false, next: false });

  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;

    const updateControls = () => {
      const end = rail.scrollWidth - rail.clientWidth;
      setCanScroll({ previous: rail.scrollLeft > 2, next: rail.scrollLeft < end - 2 });
    };
    updateControls();
    rail.addEventListener('scroll', updateControls, { passive: true });
    const observer = new ResizeObserver(updateControls);
    observer.observe(rail);
    for (const card of rail.children) observer.observe(card);
    return () => {
      rail.removeEventListener('scroll', updateControls);
      observer.disconnect();
    };
  }, []);

  const scrollProjects = useCallback((direction: 'previous' | 'next') => {
    const rail = railRef.current;
    if (!rail) return;
    const positions = Array.from(rail.children, card => (card as HTMLElement).offsetLeft);
    const target = direction === 'next'
      ? positions.find(position => position > rail.scrollLeft + 2) ?? rail.scrollWidth
      : positions.reverse().find(position => position < rail.scrollLeft - 2) ?? 0;
    rail.scrollTo({ left: target, behavior: reduceMotion ? 'auto' : 'smooth' });
  }, [reduceMotion]);

  useEffect(() => {
    if (reduceMotion || !inView || !playing || hovered || !canScroll.next) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) scrollProjects('next');
    }, 5000);
    return () => window.clearInterval(timer);
  }, [reduceMotion, inView, playing, hovered, canScroll.next, scrollProjects]);

  const pause = () => setPlaying(false);
  const toggleLabel = t(playing ? 'work.pauseScroll' : 'work.resumeScroll');

  const handleRailKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.target !== event.currentTarget) return;
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      scrollProjects(event.key === 'ArrowLeft' ? 'previous' : 'next');
    } else if (event.key === 'Home' || event.key === 'End') {
      event.preventDefault();
      const rail = railRef.current;
      rail?.scrollTo({ left: event.key === 'Home' ? 0 : rail.scrollWidth, behavior: reduceMotion ? 'auto' : 'smooth' });
    }
  };

  const projectLink = (project: typeof PROJECTS[number]) => {
    const english = i18n.resolvedLanguage === 'en';
    if (project.id === 'lumiso-crm' && english) return lumisoLink('en');
    if (project.id === 'neverwane') return `${project.projectUrl}?lang=${english ? 'en' : 'tr'}`;
    return project.projectUrl;
  };

  return (
    <section id="work" className="cv-auto py-8 md:py-40 bg-slate-950 scroll-mt-32 md:scroll-mt-24">
      <div className="container mx-auto px-6">
        <ScrollReveal width="100%">
          <div className="mb-20 max-w-3xl">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-2.5 h-2.5 bg-indigo-500 rounded-sm"></div>
              <span className="text-xs font-bold tracking-widest text-slate-500 dark:text-slate-400 uppercase">{t('work.badge')}</span>
            </div>
            <div className="w-full h-px bg-slate-200 dark:bg-white/10 mb-8"></div>
            <h2 className="text-4xl md:text-5xl font-medium text-slate-900 dark:text-white mb-6 tracking-tight leading-[1.1] font-serif">
              <Trans
                i18nKey="work.title"
                components={{
                  br: <br />,
                  span: <span className="text-indigo-400" />
                }}
              />
            </h2>
            <p className="text-sm md:text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
              {t('work.subtitle')}
            </p>
          </div>
        </ScrollReveal>

        <div className="mb-3 flex items-center justify-between gap-4">
          <p id={hintId} className="text-sm leading-relaxed text-slate-400">
            {t('work.scrollHint')}
          </p>
          <div className="flex shrink-0 gap-2">
            {!reduceMotion && (
              <button
                type="button"
                aria-label={toggleLabel}
                title={toggleLabel}
                aria-controls={railId}
                disabled={!canScroll.next}
                onClick={() => setPlaying(active => !active)}
                className={controlClass}
              >
                {playing ? <Pause size={18} aria-hidden /> : <Play size={18} aria-hidden />}
              </button>
            )}
            <button
              type="button"
              aria-label={t('work.previousProject')}
              aria-controls={railId}
              disabled={!canScroll.previous}
              onClick={() => { pause(); scrollProjects('previous'); }}
              onFocus={pause}
              className={controlClass}
            >
              <ArrowLeft size={20} aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-label={t('work.nextProject')}
              aria-controls={railId}
              disabled={!canScroll.next}
              onClick={() => { pause(); scrollProjects('next'); }}
              onFocus={pause}
              className={controlClass}
            >
              <ArrowRight size={20} aria-hidden="true" />
            </button>
          </div>
        </div>
        <div
          ref={railRef}
          id={railId}
          role="region"
          aria-label={t('work.projectsLabel')}
          aria-describedby={hintId}
          tabIndex={0}
          onKeyDown={handleRailKeyDown}
          onFocus={pause}
          onPointerDown={pause}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          onWheel={event => { if (event.deltaX || event.shiftKey) pause(); }}
          className="relative flex items-stretch gap-6 overflow-x-auto overscroll-x-contain snap-x snap-mandatory py-3 md:gap-8 rounded-3xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-indigo-400 scrollbar-none"
        >
          {PROJECTS.map((project, index) => (
            <motion.article
              key={project.id}
              aria-labelledby={`project-${project.id}-title`}
              initial={reduceMotion || index >= 3 ? false : { opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: reduceMotion ? 0 : 0.5, delay: reduceMotion ? 0 : index * 0.1 }}
              className="group flex shrink-0 basis-[85%] snap-start flex-col bg-[#080c16] border border-white/5 rounded-3xl overflow-hidden hover:border-indigo-500/30 transition-all duration-500 hover:shadow-2xl hover:shadow-indigo-500/10 hover:-translate-y-2 md:basis-[calc((100%_-_2rem)/2)] lg:basis-[calc((100%_-_4rem)/3)] motion-reduce:transition-none motion-reduce:transform-none"
            >
              {/* Image Section */}
              <div className="relative aspect-[16/9] overflow-hidden bg-slate-900">
                {project.id === 'seyrinde' ? (
                  <SeyrindePreview english={i18n.language.startsWith('en')} />
                ) : (
                  <img loading="lazy"
                    src={project.imageUrl}
                    alt={project.title}
                    decoding="async"
                    className={`object-cover object-top w-full h-full group-hover:scale-105 transition-all duration-700 motion-reduce:transition-none motion-reduce:group-hover:scale-100 ${project.inProgress ? 'opacity-40' : 'opacity-90 group-hover:opacity-100'}`}
                  />
                )}

                {/* In Progress Badge */}
                {project.inProgress && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="px-4 py-2 bg-gradient-to-r from-indigo-600/90 to-purple-600/90 backdrop-blur-sm rounded-full border border-white/20 shadow-lg">
                      <div className="flex items-center gap-2">
                        <span className="relative flex h-2 w-2">
                          <span className="animate-ping motion-reduce:animate-none absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
                          <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
                        </span>
                        <span className="text-xs font-semibold text-white tracking-wide">{t('work.inProgressLabel')}</span>
                      </div>
                    </div>
                  </div>
                )}

                {/* Top Right Arrow */}
                <div className="absolute top-4 right-4 w-10 h-10 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-2 group-hover:translate-y-0 motion-reduce:transform-none motion-reduce:transition-none">
                  <ArrowUpRight size={20} />
                </div>
              </div>

              {/* Content Section */}
              <div className="p-6 md:p-8 flex flex-col flex-grow">
                {/* Header */}
                <div className="mb-3 md:mb-4">
                  <span className="text-[10px] font-bold tracking-widest text-indigo-400 uppercase mb-2 md:mb-3 block border border-indigo-500/20 bg-indigo-500/5 w-fit px-2 py-0.5 rounded">
                    {t(`work.projects.${project.id}.category`)}
                  </span>
                  <h3 id={`project-${project.id}-title`} className="text-base md:text-lg font-bold text-white group-hover:text-indigo-200 transition-colors">
                    {t(`work.projects.${project.id}.title`)}
                  </h3>
                </div>

                {/* Description (Solution) */}
                <p className="text-slate-400 text-sm leading-relaxed mb-4 md:mb-6">
                  {t(`work.projects.${project.id}.solution`)}
                </p>

                {/* Bullet Points - If available */}
                {(() => {
                  const bullets = t(`work.projects.${project.id}.bullets`, { returnObjects: true });
                  if (Array.isArray(bullets) && bullets.length > 0) {
                    return (
                      <ul className="space-y-2 mb-6 flex-grow">
                        {bullets.map((bullet: string, idx: number) => (
                          <li key={idx} className="flex items-start gap-2.5 text-slate-400 text-sm">
                            <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 mt-1.5 shrink-0"></span>
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    );
                  }
                  return <div className="flex-grow" />;
                })()}

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2 pt-4 md:pt-6 border-t border-white/5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      lang="en"
                      className="px-2.5 py-1 bg-slate-900 text-slate-500 text-[10px] font-bold uppercase tracking-wider rounded border border-white/5"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Explore Button - If projectUrl exists */}
                {project.projectUrl && (
                  <div className="mt-6 flex justify-end">
                    <a
                      href={projectLink(project)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium rounded-full transition-all shadow-lg shadow-indigo-500/20 hover:shadow-indigo-500/30"
                    >
                      <span>{t(`work.projects.${project.id}.open`, { defaultValue: t('work.explore', { title: t(`work.projects.${project.id}.title`) }) })}</span>
                      <ExternalLink size={16} />
                    </a>
                  </div>
                )}

                {/* In Progress Button - If project is in progress */}
                {project.inProgress && !project.projectUrl && (
                  <div className="mt-6 flex justify-end">
                    <button
                      disabled
                      className="inline-flex items-center gap-2 px-5 py-2.5 bg-slate-700/50 text-slate-400 text-sm font-medium rounded-full cursor-not-allowed border border-white/5"
                    >
                      <span className="relative flex h-2 w-2">
                        <span className="animate-ping motion-reduce:animate-none absolute inline-flex h-full w-full rounded-full bg-slate-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-slate-400"></span>
                      </span>
                      <span>{t('work.inProgressButton')}</span>
                    </button>
                  </div>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Work;
