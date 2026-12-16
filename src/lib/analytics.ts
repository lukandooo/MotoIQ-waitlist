// Pomiar na motoiq.eu: PostHog EU w trybie bez ciasteczek.
// Definicje zdarzeń i parametrów: motoiq-programme, docs/metrics.md.
//
// Klucz projektu PostHog jest publiczny z założenia (trafia do przeglądarki),
// ale trzymamy go poza kodem: zmienna PUBLIC_POSTHOG_KEY w ustawieniach
// buildu Cloudflare (Workers Builds, Variables). Brak klucza = skrypt PostHog
// nie trafia na stronę (zostaje tylko przepisywanie UTM i atrybuty data-place).
// Tylko klucz projektu phc_: inna wartość (np. wklejony osobisty phx_) wyłącza
// pomiar, zamiast trafić do publicznego HTML.
const rawKey = (import.meta.env.PUBLIC_POSTHOG_KEY ?? '').trim();
export const POSTHOG_KEY: string = /^phc_[A-Za-z0-9_-]{8,}$/.test(rawKey) ? rawKey : '';
export const POSTHOG_HOST = 'https://eu.i.posthog.com';

// Nazwy zdarzeń w jednym miejscu (te same co w docs/metrics.md).
export const EV = {
  seeOffers: 'see_offers_clicked',
  signupCta: 'signup_cta_clicked',
  signup: 'signup_submitted',
  offerCard: 'offer_card_clicked',
} as const;
