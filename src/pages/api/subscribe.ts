import type { APIRoute } from 'astro';
import { createClient } from '@supabase/supabase-js';

export const prerender = false;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// Źródło zapisu do kolumny waitlist.source (domyślnie 'landing'). Etykieta
// przychodzi z adresu strony (?src=), więc tylko krótkie [a-z0-9_]; wszystko
// inne to zwykły zapis z landingu.
const SOURCE_RE = /^[a-z0-9_]{1,40}$/;
// Zapis przyjmujemy tylko z naszej strony (przegląd bezpieczeństwa 1.12.2026):
// przeglądarka zawsze wysyła Origin przy POST z fetch, a obca strona nie może
// go podrobić. Bez Content-Type JSON obca strona mogłaby wysłać zapis zwykłym
// formularzem albo fetch z text/plain, bez preflight.
const ALLOWED_ORIGINS = new Set(['https://motoiq.eu', 'https://www.motoiq.eu']);

export function requestAllowed(origin: string | null, contentType: string | null): boolean {
  if (!origin || !ALLOWED_ORIGINS.has(origin)) return false;
  return (contentType ?? '').toLowerCase().split(';')[0].trim() === 'application/json';
}

export const POST: APIRoute = async ({ request, locals }) => {
  if (!requestAllowed(request.headers.get('origin'), request.headers.get('content-type'))) {
    return json({ error: 'Nieprawidłowe żądanie.' }, 403);
  }
  try {
    const body = await request.json().catch(() => null);
    if (!body) return json({ error: 'Nieprawidłowe dane.' }, 400);

    const { name, email, phone, company, src } = body as {
      name?: string;
      email?: string;
      phone?: string;
      company?: string;
      src?: string | null;
    };

    // Honeypot. Bots fill this. Pretend success.
    if (company && company.trim() !== '') {
      return json({ ok: true }, 200);
    }

    const cleanName = (name || '').trim().slice(0, 80);
    const cleanEmail = (email || '').trim().toLowerCase().slice(0, 200);
    const cleanPhone = (phone || '').trim().slice(0, 30);
    const rawSource = typeof src === 'string' ? src.trim().toLowerCase() : '';
    const cleanSource = SOURCE_RE.test(rawSource) ? rawSource : 'landing';

    if (!cleanName) return json({ error: 'Podaj imię.' }, 400);
    if (!EMAIL_RE.test(cleanEmail)) return json({ error: 'Niepoprawny email.' }, 400);
    if (!cleanPhone) return json({ error: 'Podaj numer telefonu.' }, 400);

    const env = (locals as any).runtime?.env;
    const url = env?.SUPABASE_URL ?? import.meta.env.SUPABASE_URL;
    const key = env?.SUPABASE_SERVICE_KEY ?? import.meta.env.SUPABASE_SERVICE_KEY;

    if (!url || !key) {
      console.error('Missing Supabase env');
      return json({ error: 'Serwer nieskonfigurowany.' }, 500);
    }

    const supabase = createClient(url, key, {
      auth: { persistSession: false },
    });

    const { error } = await supabase
      .from('waitlist')
      .insert({
        name: cleanName,
        email: cleanEmail,
        phone: cleanPhone || null,
        source: cleanSource,
      });

    if (error) {
      // Ten sam wynik co przy nowym zapisie: odpowiedź nie zdradza, czy adres
      // już był na liście.
      if (error.code === '23505') {
        return json({ ok: true }, 200);
      }
      console.error(error);
      return json({ error: 'Nie udało się zapisać. Spróbuj za chwilę.' }, 500);
    }

    return json({ ok: true }, 200);
  } catch (err) {
    console.error(err);
    return json({ error: 'Błąd serwera.' }, 500);
  }
};

function json(data: unknown, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}