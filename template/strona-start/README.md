# Strona Start — pakiet dla małej firmy

Lekki starter strony wizytówkowej dla lokalnych usług. Do wdrożenia wystarczą pliki statyczne i hosting typu Cloudflare Pages. Nie ma bazy danych, panelu administracyjnego ani zależności od zewnętrznych bibliotek.

## Co jest w pakiecie

- `index.html` — semantyczna, responsywna strona z sekcjami oferty, realizacji, cen, FAQ i kontaktu.
- `styles.css` — jeden zestaw komponentów sterowany zmiennymi CSS; art direction można zmienić przez kilka tokenów.
- `site.js` — renderowanie zawartości z `site-config.js`, ukrywanie nieużywanych sekcji, menu mobilne i kopiowalny e-mail.
- `site-config.js` — jedyne miejsce na nazwę, usługi, ceny, dane kontaktowe, linki i styl firmy.
- `master-prompt.md` — instrukcja dla agenta, który analizuje podane linki/materiały, ustala kierunek artystyczny i przygotowuje nową wersję strony.
- `kontakty-i-maile.csv` — prosty arkusz do listy leadów; zawiera formułę szkicu maila w wierszu 2, którą można przeciągnąć w dół. Otwórz w Excelu lub Arkuszach Google i sprawdź formułę po imporcie, bo separator argumentów zależy od ustawień programu.

## Zmiana firmy

Uzupełnij `site-config.js`. W `theme` ustaw kolory, krój, promień narożników i nazwę wariantu; resztę treści wpisz w `content`. Puste listy i puste wartości wyłączają odpowiednie sekcje. Zdjęcia mogą być lokalnymi plikami w folderze `assets/` albo URL-ami, do których firma ma prawa.

Podgląd lokalny: otwórz `index.html` w przeglądarce. Publikacja: wrzuć folder na Cloudflare Pages jako statyczny projekt (bez kroku budowania). Po przekazaniu klientowi strona nadal działa bez naszego serwera.

## Formularz kontaktowy

Kontakt używa `mailto:` i zwykłych linków `tel:`. To działa bez backendu, ale formularz otwiera program pocztowy klienta i nie zapisuje zgłoszeń. Jeśli firma chce pewne dostarczanie formularzy, należy podpiąć usługę formularzową albo mały endpoint i opisać ten koszt w ofercie.

## Ważne przed publikacją

Sprawdź dane kontaktowe, ceny, obszar działania, prawa do zdjęć, zgodę na publikację opinii oraz wymagane informacje prawne firmy. Nie wpisuj obietnic, certyfikatów ani gwarancji, których klient nie potwierdził. Ustaw własną domenę i sprawdź, kto będzie jej właścicielem oraz płatnikiem.
