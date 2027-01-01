// ============================================================================
// Wszystkie teksty strony głównej w jednym miejscu.
// ----------------------------------------------------------------------------
// Ten plik edytuje agent od treści (albo Łukasz). Strona tylko go czyta, więc
// zmiana tekstu nie wymaga dotykania układu.
//
// Zasady:
// - limit przy każdym polu to górna granica, żeby układ się nie rozjechał
//   (szczególnie na telefonie 375 px),
// - bez myślników (— i –), bez obietnic, których produkt nie spełnia,
// - pole `accent` to fragment nagłówka w kursywie Fraunces (akcent retro):
//   jedno do czterech słów na końcu nagłówka,
// - jedna forma: „ty” małą literą, bez form czasu przeszłego zdradzających płeć,
// - zakres produktu: 6 modeli (Golf, Passat, A4, Octavia, Kuga, Sportage),
//   źródło prawdy: motoiq-programme, product/src/lib/catalog.ts.
// Teksty zatwierdzone przez Łukasza 29.11.2026.
// ============================================================================

export const landing = {
  meta: {
    title: 'Używane auta z oceną ryzyka · MotoIQ', // do 60 znaków (36); decyzja 16.12.2026, ten sam co lista w aplikacji
    // NOWE pola: dziś te teksty są wpisane na sztywno w src/layouts/Base.astro.
    // Base.astro musi zacząć je czytać stąd (osobna, drobna zmiana w kodzie).
    description: 'Ponad 17 000 ofert używanych aut z Otomoto i sprzedajemy.pl. Przy każdej piszemy, co budzi wątpliwości. Golf, Passat, A4, Octavia, Kuga, Sportage.', // około 150 znaków (146), wyszukiwarki
    ogDescription: 'Używane auto bez zgadywania. Nie bierzemy pieniędzy od sprzedających, więc piszemy wprost, co budzi wątpliwości.', // około 120 znaków (112), podgląd linku
  },

  hero: {
    badge: 'Bez ofert sponsorowanych. Ponad 17 000 ofert', // do 45 znaków (44); liczba aktywnych ofert zaokrąglona w dół
    title: 'Używane auto bez', // razem z accent do 6 słów (4)
    accent: 'zgadywania.',
    lede: 'Nie sprzedajemy aut i nie bierzemy pieniędzy od sprzedających. Przy każdej ofercie z Otomoto i sprzedajemy.pl piszemy, co budzi wątpliwości.', // do 25 słów (20)
    // Od 16.12.2026 (decyzja Łukasza: konwersja do aplikacji): ctaPrimary
    // prowadzi do APP_URL, ctaSecondary do #powiadom.
    ctaPrimary: 'Zobacz oferty', // do 3 słów (2)
    ctaSecondary: 'Zapisz się', // do 3 słów (2)
    modelsHint: 'Albo wybierz swój model', // do 6 słów (4)
    madeIn: 'Polski produkt', // plakietka z flagą obok licznika, do 3 słów (2)
  },

  footer: {
    madeIn: 'Zrobione w Gdańsku', // przy fladze w stopce, do 4 słów (3)
  },

  // Sekcja z wybranymi ofertami z listy aplikacji (16.12.2026). Karty spełniają
  // reguły z motoiq-programme product/src/lib/featured.ts (auto z Polski albo
  // zarejestrowane w PL, zweryfikowane na Otomoto, zielona ocena, znana
  // generacja, bez usterek i poważnych szkód w opisie, przebieg do 150 tys. km
  // i do 20 tys. km na rok, cena 30 do 70 tys. zł i 5 do 20% poniżej podobnych).
  // Nagłówek i opis zatwierdzone przez Łukasza 17.12.2026.
  offers: {
    eyebrow: 'Oferty dziś', // do 3 słów
    title: 'Wybrane oferty', // razem z accent do 6 słów
    accent: 'z dzisiejszej listy.',
    text: 'Z polską rejestracją lub z Polski, bez usterek w opisie, 5 do 20% poniżej podobnych.', // do 15 słów (15); zatwierdzone 17.12
    below: 'poniżej podobnych', // po liczbie procent: „18% poniżej podobnych”
    cta: 'Zobacz wszystkie oferty', // do 4 słów
    fallback: 'Nie udało się wczytać ofert. Pełna lista jest w aplikacji.',
  },

  how: {
    eyebrow: 'Jak to działa', // do 3 słów (3)
    title: 'Z ponad 17 000 ofert na górę trafiają te,', // razem z accent do 14 słów (12)
    accent: 'którym warto się przyjrzeć.',
    // Etykiety na ilustracji placu (do 4 słów każda). Kolory są stałe i znaczą
    // to samo co w aplikacji: dwie zielone (bez zastrzeżeń), jedna czerwona
    // (podwyższone ryzyko). Czerwony = „podwyższone ryzyko”, nie „zastrzeżenia”
    // (te w aplikacji są pomarańczowe), więc etykieta risk musi o tym mówić.
    markers: {
      safe: 'Bez zastrzeżeń', // zielona (2)
      deal: '13 400 zł taniej', // zielona (3)
      risk: 'Podwyższone ryzyko', // czerwona (2)
    },
    hint: 'Przewiń albo dotknij auta', // do 9 słów (4)
    steps: [
      // title: 1 słowo; text: do 15 słów
      { title: 'Zbieramy', text: 'Co noc pobieramy wszystkie ogłoszenia sześciu modeli z Otomoto i sprzedajemy.pl.' }, // 11
      { title: 'Sprawdzamy', text: 'Patrzymy na 8 kluczowych informacji. AI czyta opis i wyłapuje wzmianki o naprawach.' }, // 13
      { title: 'Układamy', text: 'Na górze są oferty bez zastrzeżeń. Przy reszcie piszemy, co budzi wątpliwości.' }, // 12
    ],
  },

  show: {
    eyebrow: 'Co zobaczysz przy ofercie', // do 4 słów (4); nie „przy każdej”, bo cytaty są tylko przy części ofert
    title: 'Trzy rzeczy, które sprawdzamy za ciebie.', // do 8 słów (6)
    // Ikony są stałe i w tej kolejności: tarcza, metka z ceną, dymek.
    features: [
      // title: do 4 słów; text: do 12 słów
      { title: 'Kolor bezpieczeństwa', text: 'Zielony znaczy bez zastrzeżeń, czerwony podwyższone ryzyko. Zawsze z wyjaśnieniem dlaczego.' }, // 11
      { title: 'Ile taniej niż podobne', text: 'Cena na tle tego samego wariantu o zbliżonym roczniku, przebiegu i mocy.' }, // 12
      { title: 'Co pisze sprzedawca', text: 'Gdy opis wspomina o naprawach lub usterkach, AI pokazuje dosłowny fragment.' }, // 11
    ],
    cta: 'Zobacz oferty',
  },

  price: {
    eyebrow: 'Cennik',
    // Zaakceptowane przez Łukasza 1.01.2027. Cena i okres muszą być takie same jak
    // PACKAGE_PRICE i PACKAGE_DAYS w motoiq-programme, product/src/lib/package-sale.ts.
    title: '199 zł', // razem z accent do 6 słów (5)
    accent: 'za 90 dni.',
    // Kierunek Łukasza z 1.01: korzyść prostym językiem, bez nazw funkcji.
    text: 'Najlepsze oferty podane na tacy, bez godzin przeglądania, analizowania i filtrowania. Masz czas, żeby na spokojnie znaleźć auto dla siebie. Płacisz raz.', // 23 słowa, świadomie ponad limit 15
    // Zawartość pakietu (decyzja z 1.01, pkt 7), zgodna z app.motoiq.eu/pakiet.
    items: [
      'Codzienny Wybór dnia: do 5 najlepszych ofert na model',
      'Lista „Polecane przez MotoIQ” z powodami, dla których oferta jest wysoko',
      'Pełny zwrot w 14 dni, także gdy korzystasz z pakietu',
    ],
    // W index.astro: ctaPrimary prowadzi do PACKAGE_URL, ctaSecondary do APP_URL.
    ctaPrimary: 'Zobacz pakiet', // do 3 słów (2)
    ctaSecondary: 'Zobacz oferty', // do 3 słów (2)
  },

  notify: {
    eyebrow: 'Powiadomienia',
    title: 'Nowe modele, portale i plany', // razem z accent do 8 słów (8)
    accent: 'najpierw na maila.',
    text: 'Jeden mail na ważną zmianę. Napisz w odpowiedzi, jaki model mamy dodać następny.', // do 15 słów (13); zobowiązanie: odpowiedzi są czytane
    submit: 'Zapisz mnie', // do 3 słów (2)
    success: 'Gotowe. Napiszemy, gdy dodamy coś ważnego.',
    // Dwa zdania prawne niżej NIE są do przepisywania bez zmiany polityki
    // prywatności (art. 13 RODO); zostają dosłownie.
    legalNoSpam: 'Bez spamu. Bez odsprzedaży listy. Wypiszesz się w każdej chwili, pisząc na kontakt@motoiq.eu.',
  },
} as const;
