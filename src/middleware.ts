import { defineMiddleware } from 'astro:middleware';
import { transliterateHtml } from './i18n/translit';

// ru-l pages are rendered from the Russian content and rewritten in Latin
// letters here, so every page, component and Markdown file gets it for free.
// Runs at build time for the prerendered pages.
export const onRequest = defineMiddleware(async (context, next) => {
  const response = await next();
  if (!context.url.pathname.startsWith('/ru-l/')) return response;
  if (!response.headers.get('content-type')?.includes('text/html')) return response;

  return new Response(transliterateHtml(await response.text()), {
    status: response.status,
    statusText: response.statusText,
    headers: response.headers,
  });
});
