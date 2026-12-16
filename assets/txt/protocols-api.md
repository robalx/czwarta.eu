## Od źródła danych do odbiorcy {#przeplyw}

Przykładowy przepływ techniczny: kolektor pobiera dane, normalizuje je do wspólnego formatu, przekazuje przez HTTP lub MQTT, a odbiorca zapisuje je albo prezentuje na panelu\. Granice między etapami ułatwiają testowanie i wymianę pojedynczego komponentu\.

{{component:protocols-api-1}}

## Przykładowy kontrakt zdarzenia {#kontrakt}

Wspólny format wiadomości pozwala producentom i odbiorcom wymieniać dane niezależnie od brokera MQTT lub implementacji API\. Poniższy JSON ilustruje taki kontrakt; nie jest to API udostępniane przez tę statyczną witrynę\.

{{component:protocols-api-2}}

- Ustal nazwy pól, typy i wersjonowanie formatu\.
- Przekazuj czas zdarzenia z określoną strefą czasową, najlepiej UTC\.
- Rozróżniaj błędną odpowiedź, brak danych i nieaktualny odczyt\.
- Kontroluj uwierzytelnianie, uprawnienia i walidację po stronie odbiorcy\.

## Dalsze przykłady i archiwum {#materialy}

Przejdź do [przykładu panelu HTTP/JSON](./panels-http.html), zachowanych [materiałów o integracjach](./integration.html) albo do [archiwum protokołów wykorzystywanych w dawnym projekcie monitoringu](./protocols.html)\. Monitoring pozostaje tam kontekstem historycznym, nie zakresem całego działu\.
