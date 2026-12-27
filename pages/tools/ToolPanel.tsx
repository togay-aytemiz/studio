import React, { useEffect } from 'react';
import { recordToolEvent } from '../../services/toolMetrics';
import { useLocation } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

type Props = {
  children: React.ReactNode;
  label: string;
  result: string;
  detail: React.ReactNode;
  summary: string | null;
};

export function ToolPanel({children, label, result, detail, summary}: Props) {
  const slug = useLocation().pathname.split('/')[2];
  useEffect(() => {
    const visit = () => {
      if (document.visibilityState !== 'visible') return;
      document.removeEventListener('visibilitychange', visit);
      recordToolEvent(slug, 'visit');
    };
    document.addEventListener('visibilitychange', visit);
    visit();
    return () => document.removeEventListener('visibilitychange', visit);
  }, [slug]);

  function prepareQuote() {
    recordToolEvent(slug, 'click');
    // Keep project details out of URLs, server logs and analytics.
    try {
      sessionStorage.setItem('agens-tool-' + slug, summary || '');
    } catch { /* The contact form still works without browser storage. */ }
  }
  return <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:gap-14">
    <div className="min-w-0">{children}</div>
    <section className="min-w-0 rounded-3xl border border-indigo-300/25 bg-gradient-to-b from-indigo-500/20 to-slate-900 p-5 sm:p-8">
      <div aria-live="polite" aria-atomic="true">
        <h2 className="mb-2 text-sm font-medium text-indigo-200">{label}</h2>
        <output className="block text-balance text-3xl font-semibold leading-tight tracking-tight text-white [overflow-wrap:anywhere]">{result}</output>
      </div>
      <div className="mt-5 space-y-4 border-t border-white/15 pt-5 text-base leading-relaxed text-slate-200">{detail}</div>
      {summary && <>
        <a href={'/?tool=' + slug + '#contact'} onClick={prepareQuote}
          className="mt-7 flex items-center justify-between gap-2 rounded-full bg-indigo-100 px-5 py-4 text-sm font-bold text-slate-950 hover:bg-white">
          Bu proje için teklif al <ArrowRight size={18} aria-hidden />
        </a>
        <p className="mt-3 text-sm leading-relaxed text-slate-300">Özeti iletişim formunda düzenleyip gönderebilirsiniz.</p>
      </>}
    </section>
  </div>;
}
