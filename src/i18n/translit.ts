// Russian written in Latin letters, based on the scheme of the "Русский 2.0"
// project (russian2/docs/transliteration.md), with ё as ë and э as ė (changed
// 2026-11-27). One letter maps to one letter regardless of position; spelling,
// case and punctuation are kept as they are.

const DIAERESIS = '̈';

const letters: Record<string, string> = {
  А: 'A', а: 'a', Б: 'B', б: 'b', В: 'V', в: 'v', Г: 'G', г: 'g',
  Д: 'D', д: 'd', Е: 'E', е: 'e', Ё: 'Ë', ё: 'ë', Ж: 'Ż', ж: 'ż',
  З: 'Z', з: 'z', И: 'I', и: 'i', Й: 'J', й: 'j', К: 'K', к: 'k',
  Л: 'L', л: 'l', М: 'M', м: 'm', Н: 'N', н: 'n', О: 'O', о: 'o',
  П: 'P', п: 'p', Р: 'R', р: 'r', С: 'S', с: 's', Т: 'T', т: 't',
  У: 'U', у: 'u', Ф: 'F', ф: 'f', Х: 'H', х: 'h', Ц: 'C', ц: 'c',
  Ч: 'Ċ', ч: 'ċ', Ш: 'Ṡ', ш: 'ṡ',
  // No precomposed s with diaeresis exists, so щ is two code points
  Щ: 'S' + DIAERESIS, щ: 's' + DIAERESIS,
  // The signs have no capital forms
  Ъ: 'ʺ', ъ: 'ʺ', Ы: 'Y', ы: 'y', Ь: 'ʹ', ь: 'ʹ',
  Э: 'Ė', э: 'ė', Ю: 'Ü', ю: 'ü', Я: 'Ä', я: 'ä',
  // Decomposed ё and й (NFD), mapped whole so the output is always precomposed;
  // letter by letter й would come out as i with a breve.
  ['Е' + DIAERESIS]: 'Ë', ['е' + DIAERESIS]: 'ë',
  'Й': 'J', 'й': 'j',
};

const cyrillic = /[Ее]̈|[Ии]̆|[А-яЁё]/g;

/** Rewrites the Russian letters of a text in Latin, leaving everything else untouched. */
export function transliterate(text: string): string {
  return text.replace(cyrillic, (ch) => letters[ch] ?? ch);
}

// Comments, elements whose content is code rather than text, other tags, and text
const htmlTokens =
  /<!--[\s\S]*?-->|<(script|style|code|pre|textarea)\b[^>]*>[\s\S]*?<\/\1\s*>|<[^>]*>|[^<]+/gi;

// Attributes holding text readers see or that describes the page
const textAttributes = /(\s(?:title|alt|aria-label|placeholder|content)\s*=\s*)("[^"]*"|'[^']*'|[^\s>]+)/gi;

/**
 * Transliterates the text of an HTML page: text nodes, readable attributes and
 * JSON-LD. Code, scripts, styles and URLs are left as they are.
 */
export function transliterateHtml(html: string): string {
  return html.replace(htmlTokens, (token, rawElement?: string) => {
    if (rawElement) {
      // JSON-LD only holds names and descriptions; Cyrillic is never JSON syntax
      return /^<script\b[^>]*type\s*=\s*["']?application\/ld\+json/i.test(token)
        ? transliterate(token)
        : token;
    }
    if (token.startsWith('<!--')) return token;
    if (token.startsWith('<')) {
      return token.replace(textAttributes, (_, name: string, value: string) => name + transliterate(value));
    }
    return transliterate(token);
  });
}

/** Transliterates every string in a structure such as a translations table. */
export function transliterateDeep<T>(value: T): T {
  if (typeof value === 'string') return transliterate(value) as T;
  if (Array.isArray(value)) return value.map(transliterateDeep) as T;
  if (value && typeof value === 'object') {
    return Object.fromEntries(
      Object.entries(value).map(([key, item]) => [key, transliterateDeep(item)]),
    ) as T;
  }
  return value;
}
