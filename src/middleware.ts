import { defineMiddleware } from 'astro:middleware';

// Podglądy Cloudflare (każdy PR dostaje adres *.workers.dev) służą do oglądania
// wariantów. Nie mogą trafić do wyszukiwarek ani zapisywać na prawdziwą listę
// powiadomień, bo mają te same zmienne co produkcja.
export function isPreviewHost(host: string): boolean {
  return host.toLowerCase().split(':')[0].endsWith('.workers.dev');
}

export const onRequest = defineMiddleware(async (context, next) => {
  const host = context.request.headers.get('host') ?? '';

  // Redirect motoiq.app (and www.motoiq.app) → motoiq.eu
  if (host.includes('motoiq.app')) {
    const url = new URL(context.request.url);
    url.hostname = 'motoiq.eu';
    return Response.redirect(url.toString(), 301);
  }

  const preview = isPreviewHost(host);

  if (preview && context.url.pathname.startsWith('/api/')) {
    return new Response(
      JSON.stringify({ error: 'To jest podgląd. Formularz działa tylko na motoiq.eu.' }),
      { status: 403, headers: { 'Content-Type': 'application/json', 'X-Robots-Tag': 'noindex, nofollow' } },
    );
  }

  const response = await next();
  if (preview) response.headers.set('X-Robots-Tag', 'noindex, nofollow');
  return response;
});
