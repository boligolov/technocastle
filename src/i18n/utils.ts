import {
  translations, defaultLang, languages, contentLangs, langTags, dateLocales,
  type Lang, type ContentLang,
} from './translations';

const langCodes = Object.keys(languages) as Lang[];

const langPrefix = new RegExp(`^/(${langCodes.join('|')})(/|$)`);

export function getLangFromUrl(url: URL): Lang {
  const [, lang] = url.pathname.split('/');
  if (lang in translations) return lang as Lang;
  return defaultLang;
}

export function t(lang: Lang) {
  return translations[lang];
}

// Internal URLs always end with a slash, matching the built directory layout,
// the canonical URLs and the sitemap.
export function withTrailingSlash(path: string): string {
  return path.endsWith('/') ? path : path + '/';
}

/** Adds the trailing slash to site-relative links, leaving external URLs untouched. */
export function internalHref(href: string): string {
  return href.startsWith('/') && !/[?#]/.test(href) ? withTrailingSlash(href) : href;
}

/** Languages that show content written in `lang`: Russian is also shown in Latin letters. */
export function displayLangs(lang: ContentLang): Lang[] {
  return langCodes.filter(l => contentLangs[l] === lang);
}

/**
 * internalHref that also moves a link to the content's own language over to
 * `lang`, e.g. /ru/ links shown on /ru-l/ pages. Other links stay as written.
 */
export function localizedHref(lang: Lang, href: string): string {
  const linkLang = href.match(langPrefix)?.[1];
  const moved = linkLang === contentLangs[lang]
    ? href.replace(langPrefix, `/${lang}$2`)
    : href;
  return internalHref(moved);
}

export function localizedPath(lang: Lang, path: string): string {
  const clean = path.replace(langPrefix, '/');
  return withTrailingSlash(`/${lang}${clean}`);
}

export function switchLangPath(currentPath: string, newLang: Lang): string {
  const stripped = currentPath.replace(langPrefix, '/');
  return withTrailingSlash(`/${newLang}${stripped}`);
}

export {
  translations, defaultLang, languages, contentLangs, langTags, dateLocales,
  type Lang, type ContentLang,
};
