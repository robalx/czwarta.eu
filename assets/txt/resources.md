Podstawą dokumentacji są specyfikacje i repozytoria źródłowe\. Poniższe zestawienie dotyczy przede wszystkim monitoringu wizyjnego i jego integracji\. Zawartość będzie uzupełniana o źródła dotyczące Linuxa, paneli HTTP, kolektorów danych oraz zastosowań AI\.

## Źródła i dokumentacja {#zrodla}

- [ONVIF Profiles Specifications ↗](https://www.onvif.org/profiles/){target="_blank" rel="noopener"}<br>{{muted:Oficjalna dokumentacja standardu i profili ONVIF.}}
- [ZoneMinder na GitHub ↗](https://github.com/ZoneMinder/zoneminder){target="_blank" rel="noopener"}<br>{{muted:Kod źródłowy i wiki klasycznego VMS-a.}}
- [Frigate na GitHub ↗](https://github.com/blakeblackshear/frigate){target="_blank" rel="noopener"}<br>{{muted:Dokumentacja, konfiguracja i obecność NVR z AI.}}
- [FFmpeg Streaming Guide ↗](https://trac.ffmpeg.org/wiki/StreamingGuide){target="_blank" rel="noopener"}<br>{{muted:Przykłady transkodowania i strumieniowania.}}
- [OpenCV Documentation ↗](https://docs.opencv.org/){target="_blank" rel="noopener"}<br>{{muted:Przetwarzanie obrazu i video - referencja API.}}
- [MediaMTX ↗](https://github.com/bluenviron/mediamtx){target="_blank" rel="noopener"}<br>{{muted:Ready-to-use proxy RTSP/SRT/WebRTC - most do przeglądarki.}}
- [hls.js ↗](https://github.com/video-dev/hls.js){target="_blank" rel="noopener"}<br>{{muted:Biblioteka JS do odtwarzania HLS w tagu `<video>`.}}
- [gortsplib ↗](https://github.com/bluenviron/gortsplib){target="_blank" rel="noopener"}<br>{{muted:Klient/serwer RTSP w Go do lekkich proxy.}}
- [Home Assistant ↗](https://www.home-assistant.io/){target="_blank" rel="noopener"}<br>{{muted:Platforma automatyzacji domowej z integracją kamer.}}
- [Node-RED ↗](https://nodered.org/){target="_blank" rel="noopener"}<br>{{muted:Wizualny edytor flow do łączenia zdarzeń i logiki.}}

## Deploy na GitHub Pages {#deploy}

Ta witryna jest w pełni statyczna \- żadnego backendu ani build\-stepu\. Hosting na GitHub Pages sprowadza się do wgrania plików i kliknięcia „Save"\.

1. **Wrzuć pliki** do repozytorium (gałąź `main`, katalog root lub `/docs`)\.
1. **Settings → Pages** → Source: *Deploy from a branch* → wybierz gałąź i katalog\.
1. Plik `.nojekyll` (zawarty w paczce) wyłącza filtrowanie Jekyll \- katalog `assets/` serwuje się poprawnie\.
1. **Custom domain**: w polu Custom domain wpisz `czwarta.eu`\. Dla apex dodaj rekordy A wskazujące IP GitHub Pages (`185.199.108-111.153`); dla subdomeny \- CNAME na `USER.github.io`\. Włącz „Enforce HTTPS"\.
1. **Podgląd lokalny**: `python3 -m http.server 8000` w folderze witryny, potem otwórz `http://localhost:8000`\.

{{component:resources-1}}
