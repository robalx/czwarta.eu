## Przykład: zrzut dziennika systemowego {#kolektory}

Jednorazowy eksport dziennika systemd do formatu JSONL zachowuje jeden rekord JSON na wpis\. To prosty punkt wyjścia do późniejszego filtrowania lub importu do kolektora:

{{component:data-storage-1}}

Polecenie wymaga dostępu do dziennika systemowego\. \`\-\-since\` ogranicza zakres czasowy, plik skompresowany jest osobnym artefaktem, a suma kontrolna pomaga wykryć późniejszą zmianę archiwum\.

## Przykład: segmentowane nagranie FFmpeg {#segmentacja}

Tryb segmentów zapisuje materiał w osobnych plikach co pięć minut bez ponownego kodowania\. Wymaga dostępnego źródła RTSP oraz FFmpeg:

{{component:data-storage-2}}

Dobór kodeków i kontenera zależy od strumienia wejściowego\. Zachowany [builder poleceń FFmpeg](./libraries.html#builder) generuje również przykłady segmentacji MP4 oraz pozostałych trybów\.

## Archiwizacja i retencja {#archiwum}

[Istniejący opis architektury](./architecture.html#warianty) omawia retencję, kopie na NAS i storage tiers\. Uzupełnieniem jest planowanie kopii, weryfikacja sum kontrolnych oraz próbne odtwarzanie danych z archiwum\.
