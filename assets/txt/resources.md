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

## Publikacja na GitHub Pages {#deploy}

Witryna jest publikowana z istniejącego repozytorium GitHub, z gałęzi `main` i katalogu głównego. Plik `CNAME` wskazuje domenę `czwarta.eu`, a `.nojekyll` wyłącza przetwarzanie Jekyll. Projekt nie wymaga procesu budowania.

Treści podstron są przechowywane w plikach Markdown w katalogu &#8243;assets/txt/&#8243; i osadzane za pomocą wspólnego renderera JavaScript zdefiniowanego w &#8243;assets/app.js&#8243;. Struktura stron jest zapisana w HTML, a ich prezentacja w CSS.

Aby uruchomić lokalny podgląd, wykonaj w katalogu głównym witryny:

```bash
python3 -m http.server 8000
```

Następnie otwórz `http://localhost:8000`.

Więcej informacji zawiera [oficjalna dokumentacja GitHub Pages](https://docs.github.com/en/pages).

{{component:resources-1}}
