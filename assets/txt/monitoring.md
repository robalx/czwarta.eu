## Istniejące materiały {#materialy}

{{component:monitoring-1}}

## Archiwum: monitoring od strony deweloperskiej {#archiwum-quickstart}

Pierwotny przegląd skupiał się na protokołach, lokalnych NVR/VMS, integracjach i architekturze\. Powstał dla osób zainteresowanych implementacją systemu i otwartymi rozwiązaniami\. Poniższe przykłady i odnośniki zachowują zakres dawnych materiałów\.

{{component:monitoring-2}}

To zachowany fragment dawnego quickstartu, a nie kompletna konfiguracja Frigate: przed uruchomieniem należy przygotować konfigurację, podstawić własne dane i sprawdzić wymagania urządzenia\.

### Krótki przewodnik {#quickstart}

1. Wykryj urządzenia w swojej sieci przez `onvif-cli discover` albo sprawdź standardowe porty poleceniem `nmap -p 554,3702 192.168.1.0/24`\. Uruchamiaj wykrywanie wyłącznie w sieci, do której masz uprawnienia\.
1. Pobierz URL RTSP z konfiguracji urządzenia; typowe ścieżki mogą zawierać `/stream1` lub `/h264/channel1`\.
1. Sprawdź strumień za pomocą `ffprobe -rtsp_transport tcp -i rtsp://...`, a potem zapisz pojedynczą klatkę albo użyj zachowanego [buildera FFmpeg](./libraries.html#builder)\.
1. Przejrzyj [systemy NVR/VMS](./oss.html) i [diagram architektury](./architecture.html), aby dobrać sposób rejestracji i retencji\.

Te materiały są dla osób, które chcą zrozumieć przepływ od kamery i protokołu do rejestracji, integracji lub analizy obrazu\. Przykłady wymagają dostosowania do urządzeń i środowiska; serwis nie porównuje ofert ani nie rekomenduje dostawców\.

## Kontekst {#zakres}

Monitoring wizyjny jest jednym z wcześniejszych projektów, a nie osią całej witryny\. Zachowane opracowania obejmują lokalne systemy, retencję nagrań i integracje; nie stanowią rankingu ani promocji produktów lub dostawców\.
