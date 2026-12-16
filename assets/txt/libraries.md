Materiały archiwalne opisują komponenty stosu do przetwarzania obrazu i strumieni: Python/OpenCV, środowisko Node\.js, biblioteki Go, kontenery oraz FFmpeg\. Znajdują się tu opisy ich ról, fragmenty kodu i builder poleceń\.

## Python {#python}

OpenCV udostępnia interfejs do odczytu klatek ze strumienia RTSP\. Poniższy fragment zapisuje jedną klatkę; dalsza analiza wymaga osobnego etapu przetwarzania\.

{{component:libraries-1}}

Ten sam kawałek można owinąć w endpoint FastAPI, by mieć REST\-owy snapshot pod adresem `/snapshot`:

{{component:libraries-2}}

Przydatne biblioteki ekosystemu:

- `opencv-python` \- przetwarzanie obrazu i video, capture z RTSP/RTMP
- `onvif-zeep` \- komunikacja ONVIF (discover, PTZ, zdarzenia)
- `imutils` \- ułatwienia i convenience dla OpenCV
- `flask` / `fastapi` \- wystawienie własnego serwera WWW / API
- `ultralytics` \- YOLOv8 do detekcji obiektów na klatkach

{{component:libraries-3}}

## JavaScript / Node\.js {#node}

Node\.js świetnie nadaje się do warstwy webowej: re\-streaming RTSP do WebSocketów, transkodowanie przez ffmpeg i komunikacja IoT przez MQTT\.

{{component:libraries-4}}

Uwaga: powyższy snippet jest skrócony dla czytelności \- w kodzie obiekt konfiguracyjny otocz nawiasami klamrowymi\. Kluczowe pakiety to `node-rtsp-stream` (strumień do WebSocket), `ffmpeg-static` (binarka ffmpeg bez instalacji) oraz `mqtt` (komunikacja z brokerem IoT)\.

## Go {#go}

Go to świetny wybór na lekki serwer proxy strumieni \- statycznie linkowana binarka, niskie zużycie pamięci, natywna współbieżność\. Biblioteka `gortsplib` implementuje pełnego klienta i serwer RTSP\.

{{component:libraries-5}}

W realnym kodzie pamiętaj o poprawnych nawiasach klamrowych dla bloków funkcji i struct \- powyższy listing jest skrócony\. `gortsplib` pozwala budować własne serwery proxy RTSP, transkodować strumienie i mostkować RTSP ↔ WebRTC\.

## Infra / DevOps {#devops}

Warstwa infrastruktury utrzymuje wszystko w ruchu: transkodowanie, konteneryzację, serwer streamingowy i monitoring metryk\.

- `ffmpeg` \- transkodowanie, zrzuty klatek, segmentacja HLS
- `docker + compose` \- izolacja usług, reprodukowalne wdrożenia
- `nginx + rtmp-module` \- serwer strumieni RTMP/HLS
- `prometheus + grafana` \- monitoring metryk (fps, dropped frames, latency)

{{component:libraries-6}}

## Builder komendy ffmpeg {#builder}

Zamiast sklejać komendę z pamięci \- zbuduj ją interaktywnie\. Wybierz tryb i opcje, a poniżej pojawi się gotowa komenda do skopiowania\.

{{component:libraries-7}}

{{component:libraries-8}}
