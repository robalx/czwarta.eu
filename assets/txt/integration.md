System monitoringu wizyjnego rzadko działa w izolacji\. Deweloperzy łączą go z platformami automatyzacji (**Home Assistant**, **OpenHAB**), wizualnymi edytorami flow (**Node\-RED**) oraz własnymi mikroserwisami opartymi na MQTT i REST API\. Detekcja oparta na AI może być realizowana lokalnie (akceleratory edge) lub poprzez API\.

## Home Assistant {#home-assistant}

**Home Assistant** to wiodąca platforma open\-source automatyki domowej\. Kamerę RTSP podpinasz jako encję `camera`, a Frigate integruje się natywnie przez MQTT \- tworzy encje kamery, sensorów detekcji (person/car/\.\.\.) oraz binary sensorów zajętości\. Automacje reagują na zdarzenia: „jeśli osoba na bramie po 22:00 \- zapal światło i wyślij powiadomienie"\.

{{component:integration-1}}

## Node\-RED {#node-red}

**Node\-RED** to wizualny edytor flow oparty o Node\.js \- łączy zdarzenia z logiką bez pisania kodu\. Typowy flow monitoringu: wejście MQTT z Frigate (`frigate/events`) → node funkcji filtrujący obiekty → switch (osoba vs samochód) → wyjścia (powiadomienie Telegram, webhook, zapis do bazy)\. Świetne do prototypowania logiki reaktywnej, zanim przeniesiesz ją w stały kod\.

## MQTT \- krwiobieg IoT {#mqtt}

**MQTT** to lekki protokół pub/sub, naturalny klej między kamerami, NVR i automatyzacją\. Broker (mosquitto, vernemq) pośredniczy w wiadomościach, a tematy strukturują dane\. Frigate publikuje zdarzenia detekcji, HA je subskrybuje, Node\-RED reaguje\.

{{component:integration-2}}

## Akceleratory AI {#ai}

Detekcja AI bywa realizowana lokalnie (edge) lub poprzez API\. Wybór zależy od opóźnień, prywatności i budżetu\. Lokalna inferencja na akceleratorze utrzymuje dane w Twojej sieci \- kluczowe dla prywatności\. API (rozpoznawanie twarzy, OCR tablic) jest wygodne, ale wysyła klatki poza dom\.

{{component:integration-3}}

{{component:integration-4}}
