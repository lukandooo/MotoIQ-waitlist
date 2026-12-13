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

  // http → https (przegląd 1.12.2026): formularz przyjmuje zapis tylko
  // z Origin https://motoiq.eu, więc strona nie może działać po http.
  // Cloudflare „Always Use HTTPS” robi to samo wcześniej; to jest zabezpieczenie.
  if (!preview && context.url.protocol === 'http:' && !host.startsWith('localhost') && !host.startsWith('127.0.0.1')) {
    const url = new URL(context.request.url);
    url.protocol = 'https:';
    return Response.redirect(url.toString(), 301);
  }

  if (preview && context.url.pathname.startsWith('/api/')) {
    return new Response(
      JSON.stringify({ error: 'To jest podgląd. Formularz działa tylko na motoiq.eu.' }),
      { status: 403, headers: { 'Content-Type': 'application/json', 'X-Robots-Tag': 'noindex, nofollow' } },
    );
  }

  const response = await next();
  if (preview) response.headers.set('X-Robots-Tag', 'noindex, nofollow');
  // Nagłówki bezpieczeństwa (przegląd 1.12.2026, D1): strona z formularzem
  // nie może być osadzana w ramce. HSTS: tydzień od 1.12, rok od 13.12 (bez includeSubDomains i preload).
  // Bez pełnego CSP: strona ma skrypty inline i PostHog; frame-ancestors
  // wystarcza na ramki.
  const h = response.headers;
  h.set('Content-Security-Policy', "frame-ancestors 'none'");
  h.set('X-Frame-Options', 'DENY');
  h.set('X-Content-Type-Options', 'nosniff');
  h.set('Referrer-Policy', 'strict-origin-when-cross-origin');
  h.set('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
  if (!preview) h.set('Strict-Transport-Security', 'max-age=31536000');
  return response;
});
