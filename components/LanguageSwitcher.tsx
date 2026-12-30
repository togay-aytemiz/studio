import React from 'react';
import { findPage } from '../shared/routes.mjs';
import { Globe } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const LanguageSwitcher = () => {
    const { pathname, hash } = useLocation();
    const isEnglishRoute = pathname.startsWith('/en');
    const newLang = isEnglishRoute ? 'tr' : 'en';
    if (pathname.startsWith('/projeler') || pathname.startsWith('/rehberler') || pathname.startsWith('/araclar')) {
        return <a href="/en/" lang="en" className="text-sm text-slate-300 hover:text-white">English homepage</a>;
    }
    const nextPath = findPage(pathname)?.[newLang].path ?? (isEnglishRoute
        ? pathname.replace(/^\/en(\/|$)/, '/')
        : `/en${pathname}`);

    return (
        <Link
            to={nextPath + hash}
            hrefLang={newLang}
            className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/20 dark:bg-white/5 hover:bg-white/30 dark:hover:bg-white/10 transition-colors border border-white/30 dark:border-white/10 text-sm text-white dark:text-gray-300"
            aria-label={isEnglishRoute ? 'Switch to Turkish' : 'İngilizceye geç'}
        >
            <Globe className="w-4 h-4" />
            <span>{isEnglishRoute ? 'EN' : 'TR'}</span>
        </Link>
    );
};

export default LanguageSwitcher;
