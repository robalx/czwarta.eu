Można wykorzystać własny serwer i oprogramowanie o otwartym kodzie źródłowym\. Poniżej cztery dojrzałe projekty, które pokrywają spektrum od lekkiej detekcji ruchu po pełny VMS z AI\. Wybór zależy od tego, czy potrzebujesz tylko nagrań, czy też analizy obrazu na żywo\.

{{component:oss-1}}

## ZoneMinder {#zoneminder}

**ZoneMinder** to dojrzały system VMS (Video Management System) pisany pod Linuxa od ponad dwóch dekad\. Wspiera setki kamer jednocześnie, oferuje strefy detekcji ruchu, nagrywanie ciągłe i na zdarzenie, oraz powiadomienia\. Backend w C/C\+\+, frontend w PHP — heavier niż nowsze alternatywy, ale niezwykle stabilny i dobrze udokumentowany\. Świetny, gdy potrzebujesz klasycznego NVR\-a z pełną historią i tradycyjnym podejściem do monitoringu\.

Klasyczny setup to LAMP \+ daemon `zmc` per kamera i `zma` do analizy\. Paczki są w większości dystrybucji (`apt install zoneminder`), a kontener Docker też istnieje\.

## Shinobi {#shinobi}

**Shinobi** to lekka alternatywa napisana w Node\.js\. Wyróżnia się prostą instalacją, webowym UI opartym o JSON i wsparciem dla HLS, nagrywania ciągłego oraz na zdarzenie\. Mniej funkcji niż ZoneMinder, ale zauważalnie lżejszy — dobrze czuje się na małych VPS\-ach i mini\-PC\. Dostępny w wersji Community (open\-source) i Pro\.

## Frigate {#frigate}

**Frigate** to nowoczesny NVR z wbudowaną detekcją obiektów przez AI (TensorFlow Lite, domyślnie model MobileSSD)\. Realnie lokalizuje osoby/samochody/psy zamiast reagować na każdy ruch liści\. Natywnie integruje się z [Home Assistant](./integration.html#home-assistant) przez MQTT \+ entitity camera, a do akceleracji wspiera Google Coral USB/PCIe, Nvidia Jetson oraz OpenVINO\. To dziś pierwszy wybór dla domowego monitoringu z inteligentną analizą\.

{{component:oss-2}}

## Motion / MotionEye {#motion}

**Motion** to leciwy program CLI do detekcji ruchu\. **MotionEye** udostępnia dla niego interfejs webowy\. Materiały opisują konfigurację dla Raspberry Pi i niewielkich instalacji kamer IP; detekcja opiera się na ruchu w obrazie, bez inferencji AI\.

## Porównanie {#compare}

Szybkie zestawienie, by zorientować się, który projekt pasuje do jakiej skali\.

{{component:oss-3}}

{{component:oss-4}}
