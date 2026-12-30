import { storyImage } from '../constants';
import { stories, storyHub } from '../shared/stories.mjs';
import { findPage } from '../shared/routes.mjs';
import { getDemoSlugFromHost } from '../demos/host';
import { SITE_URL, CONTACT_EMAIL } from '../shared/site.mjs';
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

type MetaConfig = {
  title: string;
  description: string;
  ogTitle: string;
  ogDescription: string;
  ogLocale: string;
  ogImage: string;
};

type RouteMetaConfig = {
  home: MetaConfig;
  validate: MetaConfig;
};

const META_BY_LANG: Record<'tr' | 'en', RouteMetaConfig> = {
  tr: {
    home: {
      title: 'Agens | Ürün odaklı web, mobil ve AI tabanlı yazılımlar',
      description: 'Agens, girişimciler, startup ekipleri ve yazılım ekibi olmayan KOBİ’ler için web, mobil ve AI tabanlı yazılımlar geliştirir.',
      ogTitle: 'Agens – Yazılım geliştirme partneriniz',
      ogDescription: 'Web, mobil ve AI tabanlı yazılımlar geliştiriyoruz. Fikri olan girişimciler ve ekipler için sağlam ürünler.',
      ogLocale: 'tr_TR',
      ogImage: `${SITE_URL}/OG.webp`
    },
    validate: {
      title: 'Fikir Doğrulama | AI destekli teknik fizibilite – Agens',
      description: 'Fikrini yaz, AI destekli fikir asistanı teknik fizibiliteyi, MVP kapsamını ve geliştirme yol haritasını analiz etsin.',
      ogTitle: 'AI Fikir Asistanı – Fikrini doğrula',
      ogDescription: 'Fikrini yaz, AI destekli sistem teknik fizibiliteyi, MVP süresini ve geliştirme aşamalarını analiz etsin.',
      ogLocale: 'tr_TR',
      ogImage: `${SITE_URL}/og-validate-tr.webp`
    }
  },
  en: {
    home: {
      title: 'Agens | Product focused web, mobile and AI powered software',
      description: 'Agens is a boutique technology partner building web, mobile, and AI powered software for entrepreneurs and startups.',
      ogTitle: 'Agens – Your software development partner',
      ogDescription: 'We build web, mobile, and AI powered software for entrepreneurs, startups, and teams without in house developers.',
      ogLocale: 'en_US',
      ogImage: `${SITE_URL}/OG-en.webp`
    },
    validate: {
      title: 'Idea Validation | AI powered technical feasibility – Agens',
      description: 'Describe your idea and get an AI powered technical feasibility, MVP scope, and development roadmap.',
      ogTitle: 'AI Idea Validator – Validate your product idea',
      ogDescription: 'Describe your idea and get an AI powered analysis including technical feasibility, MVP scope, and next steps.',
      ogLocale: 'en_US',
      ogImage: `${SITE_URL}/og-validate-en.webp`
    }
  }
};

const upsertMetaTag = (attr: 'name' | 'property', key: string, content: string) => {
  let element = document.head.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attr, key);
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
};

const upsertLinkTag = (rel: string, href: string, lang?: string) => {
  const selector = lang ? `link[rel="${rel}"][hreflang="${lang}"]` : `link[rel="${rel}"]`;
  let element = document.head.querySelector(selector) as HTMLLinkElement | null;
  if (!element) {
    element = document.createElement('link');
    element.setAttribute('rel', rel);
    if (lang) element.hreflang = lang;
    document.head.appendChild(element);
  }
  element.setAttribute('href', href);
};

const identity = { name: 'Agens', alternateName: 'Agens Studio', url: `${SITE_URL}/` };
const organization = { '@id': `${SITE_URL}/#organization` };
const siteData = [
  {
    '@type': 'Organization', ...organization, ...identity,
    logo: `${SITE_URL}/android-chrome-512x512.png`,
    email: CONTACT_EMAIL,
    sameAs: ['https://www.linkedin.com/company/agens-studio']
  },
  {
    '@type': 'WebSite', '@id': `${SITE_URL}/#website`, ...identity,
    inLanguage: ['tr', 'en'], publisher: organization
  }
];

function setHead(meta: MetaConfig, canonical: string, type: 'article' | 'website') {
    upsertMetaTag('property', 'og:type', type);
    if (canonical.startsWith(SITE_URL + storyHub.path)) {
      document.head.querySelectorAll('meta[property="og:image:width"], meta[property="og:image:height"]').forEach(tag => tag.remove());
    }
    document.title = meta.title;
    upsertMetaTag('name', 'description', meta.description);
    upsertMetaTag('property', 'og:title', meta.ogTitle);
    upsertMetaTag('property', 'og:description', meta.ogDescription);
    upsertMetaTag('property', 'og:locale', meta.ogLocale);
    upsertMetaTag('property', 'og:url', canonical);
    upsertMetaTag('property', 'og:image', meta.ogImage);
    upsertMetaTag('property', 'og:image:type', meta.ogImage.endsWith('.jpg') ? 'image/jpeg' : 'image/webp');
    upsertMetaTag('name', 'twitter:title', meta.ogTitle);
    upsertMetaTag('name', 'twitter:description', meta.ogDescription);
    upsertMetaTag('name', 'twitter:image', meta.ogImage);
    upsertLinkTag('canonical', canonical);
}

function setSchema(graph: object[]) {
    const schema = document.createElement('script');
    schema.id = 'agens-schema';
    schema.type = 'application/ld+json';
    schema.textContent = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c');
    document.head.appendChild(schema);
}

export function setResourceHead(path: string, title: string, description: string, type: 'Article' | 'CollectionPage' | 'WebPage', category?: string, image?: string) {
  document.head.querySelectorAll('link[rel="alternate"][hreflang], #agens-schema, link[rel="preload"][href^="/herobg"]').forEach(tag => tag.remove());
  const canonical = SITE_URL + path;
  const meta = { ...META_BY_LANG.tr.home, ogImage: image ? SITE_URL + image : META_BY_LANG.tr.home.ogImage, title: title + ' | Agens', description, ogTitle: title, ogDescription: description };
  setHead(meta, canonical, type === 'Article' ? 'article' : 'website');
  const graph: object[] = [...siteData];
  if (type === 'Article') {
    graph.push({
      '@type': 'Article', headline: title, description, url: canonical, mainEntityOfPage: canonical,
      author: organization, publisher: organization, image: meta.ogImage, articleSection: category,
      inLanguage: 'tr', datePublished: path.startsWith(storyHub.path) ? '2026-12-30' : '2026-12-27'
    });
  } else {
    graph.push({
      '@type': type, name: title, description, url: canonical, inLanguage: 'tr',
      publisher: organization, isAccessibleForFree: true
    });
  }
  setSchema(graph);
}

const RouteMeta = () => {
  const { pathname } = useLocation();
  const { i18n } = useTranslation();
  const lang = /^\/en(\/|$)/.test(pathname) ? 'en' : 'tr';
  const page = getDemoSlugFromHost(window.location.hostname) ? undefined : findPage(pathname);

  useEffect(() => {
    const currentLang = (i18n.resolvedLanguage || i18n.language || 'tr').split('-')[0];
    if (currentLang !== lang) {
      i18n.changeLanguage(lang);
    }
    document.documentElement.lang = lang;
  }, [i18n, lang]);

  useEffect(() => {
    if (/^\/(rehberler|araclar)(\/|$)/.test(pathname)) return;
    document.head.querySelectorAll('link[rel="alternate"][hreflang], #agens-schema').forEach(tag => tag.remove());
    const path = pathname.replace(/\/+$/, '') + '/';
    if (path === storyHub.path) {
      setResourceHead(path, storyHub.title, storyHub.description, 'CollectionPage');
      return;
    }
    const story = stories.find(item => item.path === path);
    if (story) {
      const image = storyImage(story.projectId);
      setResourceHead(path, story.title, story.description, 'Article', 'Proje hikâyeleri', image);
      return;
    }
    if (!page) return;

    // Prerender serializes this head before the browser loads the published page.
    if (page.tr.path !== '/') {
      document.head.querySelectorAll('link[rel="preload"][href^="/herobg"]').forEach(link => link.remove());
    }

    const localized = page[lang];
    const canonical = SITE_URL + localized.path;
    const defaults = META_BY_LANG[lang];
    const service = 'name' in localized ? localized : null;
    const meta = service ? {
      ...defaults.home, title: service.title, description: service.description,
      ogTitle: service.title, ogDescription: service.description
    } : page.tr.path === '/validate/' ? defaults.validate : defaults.home;

    if ('app' in page && page.app) {
      meta.ogImage = SITE_URL + (page.image ? '/sektorler/' + page.image + '.jpg' : '/Seyrinde.jpg');
    }
    setHead(meta, canonical, 'website');
    upsertLinkTag('alternate', SITE_URL + page.tr.path, 'tr');
    upsertLinkTag('alternate', SITE_URL + page.en.path, 'en');
    upsertLinkTag('alternate', SITE_URL + page.tr.path, 'x-default');

    const graph: object[] = [...siteData];
    if (service) {
      graph.push({
        '@type': 'Service', '@id': canonical + '#service', url: canonical,
        name: service.name, description: service.description, provider: organization
      });
    }
    setSchema(graph);
  }, [lang, page, pathname]);

  return null;
};

export default RouteMeta;
