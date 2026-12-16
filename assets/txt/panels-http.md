## Realizacje paneli {#realizacje}

Każda karta prowadzi do galerii oryginalnych zrzutów ekranu\. Materiały są prezentowane osobno, bez kadrowania i łączenia; kliknięcie otwiera pełny obraz\.

{{component:panels-http-1}}

{{component:panels-http-2}}

{{component:panels-http-3}}

{{component:panels-http-4}}

{{component:panels-http-5}}

{{component:panels-http-6}}

## Przykład: status usługi przez HTTP/JSON {#status-http}

Poniższy fragment pokazuje warstwę przeglądarkową panelu\. Usługa lub adapter po stronie serwera musi wystawić punkt końcowy `/api/status` zwracający na przykład `{"state":"ok"}`\. Samodzielna witryna statyczna nie udostępnia takiego API\.

{{component:panels-http-7}}

Tekst jest wstawiany przez `textContent`, a nie interpretowany jako HTML\. W realnym wdrożeniu należy ograniczyć dostęp do API, zweryfikować źródło danych i zdecydować, jak często odpytywać usługę\.

## Wizualizacja danych {#wizualizacja}

Ten sam wzorzec można rozszerzyć o czas ostatniej aktualizacji, liczniki, wykresy i listy zdarzeń\. Dane i status błędu powinny być widoczne osobno; panel nie powinien udawać, że nieaktualny odczyt jest bieżący\.

## Źródła i materiały {#dane}

Panel może prezentować dane z lokalnego HTTP API, MQTT za pośrednictwem adaptera, plików lub kolektorów\. Zobacz również [przykłady rejestrowania i archiwizacji](./data-storage.html) oraz [materiały o protokołach i integracjach](./protocols-api.html)\.
