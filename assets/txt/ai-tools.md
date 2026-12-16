# Automatyzacja i wykorzystanie AI

Automatyzacja łączy komponenty według jawnych reguł; modele AI mogą wspomagać analizę, projektowanie i dokumentowanie, ale nie zastępują deterministycznych mechanizmów wykonawczych ani weryfikacji wyników.

## Integracja systemów i automatyzacja zdarzeń {#workflow}

Integracja zaczyna się od określenia źródła zdarzenia, formatu danych, odbiorcy i skutków błędu. W przepływach opartych na regułach warunek i reakcja są zapisane jawnie: na przykład określony stan usługi może uruchomić powiadomienie, a odebrany pomiar — zapis do archiwum. Taki przebieg można odtworzyć i sprawdzić dla tych samych danych wejściowych.

Przed wykonaniem akcji warto walidować wymagane pola, obsługiwać powtórzone komunikaty i rejestrować błędy transportu. Akcje zmieniające stan systemu powinny mieć ograniczony zakres i jasno określone warunki ponowienia. Model AI może zasugerować kategorię lub streszczenie zdarzenia, ale nie powinien być utożsamiany z regułą ani bezpośrednio uruchamiać nieodwracalnych operacji.

Materiały o integracjach opisują przykładowe przepływy; ich obecność w dokumentacji nie jest deklaracją wdrożenia produkcyjnego. Zobacz również [przetwarzanie i archiwizację danych](./data-storage.html#kolektory) oraz [architekturę integracji i kontrakty danych](./protocols-api.html#przeplyw).

## MQTT i Node-RED {#mqtt-node-red}

MQTT przenosi komunikaty między publikującymi a subskrybującymi komponentami przez brokera. Hierarchia tematów rozdziela rodzaje zdarzeń, a uzgodniony format ładunku pozwala odbiorcy sprawdzić pola, typy i wersję schematu. Dobór poziomu QoS, retencji i zasad ponawiania powinien wynikać z wymagań danego przepływu.

Node-RED pozwala połączyć wejście MQTT z filtrami, warunkami, transformacją komunikatu i wyjściem HTTP, takim jak webhook. Reguła w węźle `switch` pozostaje jawnym warunkiem; węzeł nie staje się mechanizmem AI tylko dlatego, że przetwarza dane. Zachowany opis [Node-RED](./integration.html#node-red) i [MQTT](./integration.html#mqtt) przedstawia przykład przepływu powiązanego z integracjami.

## AI w projektowaniu systemów {#projektowanie}

W pracach nad systemami model może pomóc uporządkować wymagania, wypisać zależności między kolektorem, API, magazynem danych i panelem oraz wskazać scenariusze awarii do rozważenia. Można też wykorzystać go do szkicu kontraktu zdarzenia lub listy przypadków testowych dla brakujących pól, opóźnionych komunikatów i niedostępnego odbiorcy.

Wynik jest propozycją do porównania z rzeczywistymi ograniczeniami: topologią sieci, protokołem, retencją, dostępnością i uprawnieniami. Model nie potwierdza, że projekt spełnia te warunki. Opis [przepływu danych i API](./protocols-api.html#przeplyw) stanowi punkt odniesienia dla takich analiz.

## AI w programowaniu i analizie kodu {#kod}

Model może objaśnić fragment kodu, zestawić ścieżki wykonania, pomóc zinterpretować komunikat błędu lub zaproponować test regresyjny. W analizie zmian użyteczne jest wskazanie plików i ograniczeń, a następnie sprawdzenie propozycji w diffie względem istniejącego zachowania projektu.

Kod wygenerowany lub zmieniony z pomocą modelu wymaga przeglądu, uruchomienia właściwych testów oraz kontroli błędów i przypadków brzegowych. Wynik modelu nie jest dowodem poprawności ani zamiennikiem kompilatora, testów czy analizy statycznej. Zobacz dokumentację [bibliotek i środowisk programistycznych](./libraries.html).

## AI w analizie danych i dokumentowaniu {#dokumentacja}

Przy analizie logów, pomiarów i zdarzeń model może grupować powtarzające się komunikaty, przygotować streszczenie przedziału czasu albo wskazać rekordy wymagające dalszego sprawdzenia. Wnioski trzeba porównać z danymi źródłowymi, uwzględniając braki, duplikaty, strefy czasowe i sposób agregacji.

Przy dokumentowaniu model może przygotować szkic opisu interfejsu, konfiguracji lub procedury odtwarzania danych. Autor powinien potwierdzić nazwy opcji, wartości, linki do źródeł i zgodność tekstu z aktualnym kodem. Materiały o [kolektorach i archiwizacji](./data-storage.html#archiwum) oraz o [protokołach i API](./protocols-api.html) dostarczają kontekstu technicznego.

## Modele lokalne i zdalne środowiska uruchomieniowe {#modele}

Model lokalny działa w środowisku użytkownika lub na serwerze zarządzanym przez operatora. Ogranicza przekazywanie treści do zewnętrznej usługi i może pracować bez połączenia z Internetem, ale jego dobór zależy od pamięci, mocy obliczeniowej, czasu odpowiedzi, równoległości i aktualizacji. Środowiska takie jak `llama.cpp`, `Ollama` czy `vLLM` są przykładami różnych sposobów udostępniania inferencji, a nie deklaracją wdrożenia któregokolwiek z nich w tym projekcie.

Model zdalny udostępniany przez API przenosi część wymagań obliczeniowych poza lokalną infrastrukturę, wprowadzając zależność od sieci, limitów usługi i warunków przetwarzania danych. Przed użyciem należy ustalić, jakie treści mogą opuścić środowisko projektu oraz jak obsłużyć brak odpowiedzi i zmianę wersji modelu. Konkretne uruchomienie wymaga osobnej dokumentacji konfiguracji i przepływu danych.

## Odpowiedzialność i weryfikacja wyników {#odpowiedzialnosc}

Odpowiedzialność za zmianę, analizę i publikowaną dokumentację pozostaje po stronie autora. Wyniki AI należy traktować jako hipotezy do sprawdzenia: w kodzie przez przegląd i testy, w danych przez odniesienie do źródeł i metod agregacji, a w dokumentacji przez kontrolę konfiguracji i odnośników.

Nie należy przekazywać modelowi sekretów, danych dostępowych ani informacji, których przetwarzanie poza kontrolowanym środowiskiem jest niedozwolone. Reguły automatyzacji i uprawnienia do wykonywania akcji powinny być testowalne oraz ograniczone niezależnie od tego, czy model uczestniczył w analizie zdarzenia.

Dokumentacja o [akceleratorach AI w systemach wizyjnych](./integration.html#ai) pozostaje przy projekcie integracji, którego dotyczy. Ta strona opisuje wykorzystanie modeli jako wsparcia prac nad integracjami, przetwarzaniem danych, oprogramowaniem, analizą logów i dokumentacją.
