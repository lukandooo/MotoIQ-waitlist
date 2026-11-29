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
// - zakres produktu: 6 modeli (Golf, Passat, A4, Octavia, Kuga, Sportage),
//   źródło prawdy: motoiq-programme, product/src/lib/catalog.ts.
// Teksty niżej są robocze (29.11.2026), do podmiany.
// ============================================================================

export const landing = {
  meta: {
    title: 'MotoIQ · używane auto bez zgadywania', // do 60 znaków
  },

  hero: {
    badge: 'Ponad 18 000 ofert, sprawdzane co noc', // do 45 znaków; liczba zaokrąglona w dół
    title: 'Używane auto bez', // razem z accent do 6 słów
    accent: 'zgadywania.',
    lede: 'Codziennie przeglądamy ogłoszenia z Otomoto i sprzedajemy.pl. Przy każdym mówimy, czy coś budzi wątpliwości i ile auto jest warte.', // do 25 słów
    ctaPrimary: 'Zobacz oferty', // do 3 słów
    ctaSecondary: 'Jak to działa', // do 3 słów
    modelsHint: 'Albo zacznij od swojego modelu', // do 6 słów
    madeIn: 'Polski produkt', // plakietka z flagą obok licznika, do 3 słów
  },

  footer: {
    madeIn: 'Zrobione w Gdańsku', // przy fladze w stopce, do 4 słów
  },

  how: {
    eyebrow: 'Jak to działa', // do 3 słów
    title: 'Z prawie 19 tysięcy ofert zostaje kilka,', // razem z accent do 14 słów
    accent: 'którym warto się przyjrzeć.',
    // Etykiety na ilustracji placu (do 4 słów każda). Kolory są stałe i znaczą
    // to samo co w aplikacji: dwie zielone (bez zastrzeżeń), jedna czerwona
    // (podwyższone ryzyko). Czerwony = „podwyższone ryzyko”, nie „zastrzeżenia”
    // (te w aplikacji są pomarańczowe), więc etykieta risk musi o tym mówić.
    markers: {
      safe: 'Bez zastrzeżeń',
      deal: '13 400 zł taniej niż podobne',
      risk: 'Podwyższone ryzyko',
    },
    hint: 'Przewiń albo dotknij, żeby zobaczyć, co wyłapujemy', // do 9 słów
    steps: [
      // title: 1 słowo; text: do 15 słów
      { title: 'Zbieramy', text: 'Każdej nocy pobieramy wszystkie ogłoszenia sześciu modeli z dwóch portali.' },
      { title: 'Sprawdzamy', text: 'Przy każdej ofercie patrzymy na 8 kluczowych informacji i porównujemy cenę z podobnymi autami.' },
      { title: 'Układamy', text: 'Na górze lądują oferty bez zastrzeżeń. Przy reszcie piszemy, co nas zaniepokoiło.' },
    ],
  },

  show: {
    eyebrow: 'Przy każdej ofercie', // do 4 słów
    title: 'Trzy rzeczy, których nie ma w ogłoszeniu.', // do 8 słów
    // Ikony są stałe i w tej kolejności: tarcza, metka z ceną, dymek.
    features: [
      // title: do 4 słów; text: do 12 słów
      { title: 'Kolor bezpieczeństwa', text: 'Zielony, bursztynowy albo czerwony, z wyjaśnieniem dlaczego.' },
      { title: 'Ile taniej niż podobne', text: 'Cena porównana z autami o zbliżonym roczniku, przebiegu i mocy.' },
      { title: 'Co pisze sprzedawca', text: 'Dosłowne fragmenty opisu o naprawach i usterkach.' },
    ],
    cta: 'Zobacz oferty',
  },

  price: {
    eyebrow: 'Cennik',
    title: 'Teraz bez opłat.', // razem z accent do 6 słów
    accent: 'Plany wkrótce.',
    text: 'Lista ofert jest otwarta dla wszystkich, bez zakładania konta.', // do 15 słów
    ctaPrimary: 'Zobacz oferty',
    ctaSecondary: 'Daj znać o planach',
  },

  notify: {
    eyebrow: 'Powiadomienia',
    title: 'Nowe modele i funkcje', // razem z accent do 8 słów
    accent: 'prosto na maila.',
    text: 'Jeden mail na ważną zmianę. Bez spamu.', // do 15 słów
    submit: 'Powiadom mnie',
    success: 'Zapisano. Damy znać o nowych funkcjach.',
    // Dwa zdania prawne niżej NIE są do przepisywania bez zmiany polityki
    // prywatności (art. 13 RODO); zostają dosłownie.
    legalNoSpam: 'Bez spamu. Bez odsprzedaży listy. Wypiszesz się w każdej chwili, pisząc na kontakt@motoiq.eu.',
  },
} as const;
