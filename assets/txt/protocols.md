{{component:protocols-1}}

Kamera IP to nie czarna skrzynka — mówi kilkoma standardami\. Wiedza o tym, który protokół za co odpowiada, rozwiązuje 90% problemów „nie widzę obrazu"\. Poniżej cztery warstwy, które spotkasz w niemal każdym urządzeniu\.

{{component:protocols-2}}

## ONVIF {#onvif}

**ONVIF** (Open Network Video Interface Forum) to otwarty standard komunikacji z kamerami IP, niezależny od producenta\. Dzięki niemu można w jednolity sposób odkrywać urządzenia w sieci, konfigurować strumienie, sterować mechaniką PTZ oraz odbierać zdarzenia (rover ruchu, wejście/wyjście, alarmy)\. Standard jest zorganizowany w *profilach*, które określają konkretne możliwości urządzenia — warto sprawdzić, który profil deklaruje Twoja kamera, zanim zaczniesz pisać kod\.

- **Profile S/G/T** — streaming IP, PTZ i zdarzenia (najczęstsze w kamerach konsumenckich/pro)\.
- **Profile C/A** — access control i analiza obrazu (edge analytics)\.
- **Profile Q** — discovery zaawansowane, QoS, TLS\.

{{component:protocols-3}}

{{component:protocols-4}}

## RTSP / RTP {#rtsp}

**RTSP** (Real\-Time Streaming Protocol) to protokół sterowania strumieniem — „odtwarzacz" negocjuje z kamerą sesję, a właściwe pakiety audio/wideo płyną protokołem **RTP**, zazwyczaj przez UDP lub multiplexowane po TCP (`rtsp_transport tcp`)\. Większość kamer IP udostępnia strumień pod klasycznym adresem `rtsp://ip:554/...`, gdzie końcówka ścieżki zależy od producenta\.

{{component:protocols-5}}

{{component:protocols-6}}

## RTMP / HLS / WebRTC — odtwarzanie w przeglądarce {#browser}

RTSP nie jest natywnie obsługiwany w przeglądarce\. Aby pokazać obraz w webowym podglądzie, transkoduje się strumień do formatu przeglądarkowego: najczęściej **HLS**, dla niskich opóźnień **WebRTC**, a do re\-streamingu do CDN\-ów **RTMP**\. HLS jest dziś standardem w nowoczesnych systemach webowych, bo działa w `<video>` z minimalną ilością JavaScriptu (hls\.js)\.

{{component:protocols-7}}

{{component:protocols-8}}

## SIP — dwukierunkowe audio {#sip}

**SIP** (Session Initiation Protocol) to protokół sygnalizacyjny zapożyczony ze świata VoIP\. W monitoringu pojawia się w domofonach IP i bramkach z dwukierunkowym dźwiękiem — zestawia sesję między urządzeniem a klientem (softphone, centrala, webowy interkom przez SIP↔WebRTC gateway)\. Pozwala na dwukierunkowe połączenie audio/wideo między urządzeniami i jest standardem otwartym, więc nie blokuje Cię u jednego producenta\.

## Rekomendator protokołów {#recommender}

Nie jesteś pewien, którego protokołu użyć? Wybierz scenariusz, a poniżej pojawi się rekomendacja i dlaczego\.

{{component:protocols-9}}
