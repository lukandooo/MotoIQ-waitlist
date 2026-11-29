# MotoIQ landing (motoiq.eu): start dla agenta

- **Wdrożenie jest automatyczne po merge do `main`** (Cloudflare Workers Builds). Merge robi wyłącznie Łukasz. Każde zadanie na osobnej gałęzi od `origin/main`, PR do `main`.
- **Każdy PR dostaje podgląd** pod adresem `*.workers.dev` (komentarz bota w PR). Podgląd ma `X-Robots-Tag: noindex` i nie zapisuje formularza (`src/middleware.ts`), bo ma te same zmienne co produkcja.
- **System wizualny „Zmierzch”** (od 29.11.2026): tokeny w `src/styles/global.css`, wspólne z aplikacją (repo motoiq-programme, `product/`). Zielony, bursztynowy i czerwony są tylko dla ratingu bezpieczeństwa. Zachód słońca to dekoracja. Nie przywracać starego stylu (mono, niebieski akcent, siatka).
- **Czcionki tylko z `/fonts`**, nigdy z Google Fonts (polityka prywatności, sekcja 8).
- **Żadnych logotypów marek aut** ani urządzeń. Sylwetki aut ogólne.
- **Teksty pisze Łukasz.** Agent proponuje miejsce i długość, pilnuje spójności. Bez myślników (— i –), nic, czego produkt nie robi. Zakres: 6 modeli (Golf, Passat, A4, Octavia, Kuga, Sportage); źródło prawdy `product/src/lib/catalog.ts` w motoiq-programme.
- **Formularz** (`/api/subscribe`) zapisuje do produkcyjnej tabeli `waitlist`. Zmiana pól wymaga zmiany polityki prywatności w tym samym PR.
- Mobile first, `prefers-reduced-motion`, Lighthouse mobile co najmniej 90.
- Sekrety nigdy w repo.
