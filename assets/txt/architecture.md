Typowy system DIY monitoringu to pipeline: kamery mówią po ONVIF/RTSP, lokalny serwer utrzymuje strumienie, NVR nagrywa i buforuje, warstwa detekcji decyduje co jest zdarzeniem, powiadomienia wypychają informację, a archiwum trzyma nagrania\. Kliknij węzeł na diagramie, by zobaczyć szczegóły\.

## Pipeline {#pipeline}

{{component:architecture-1}}

## Warianty i kompromisy {#warianty}

Ten sam pipeline da się ułożyć na kilka sposobów, zależnie od skali i wymagań:

- **Edge vs central** \- detekcja na kamerze (edge analytics) odciąża serwer, ale ogranicza Cię do modeli producenta\. Detekcja centralna (Frigate/YOLO na serwerze) daje swobodę modeli i retencji\.
- **Storage tiers** \- gorący dysk NVMe dla ostatnich 7 dni, NAS dla 30 dni, S3\-compatible (MinIO) dla archiwum poza lokalem\. Retencja wg polityki, nie pojemności\.
- **HA/DR** \- dla istotnych wdrożeń: drugi serwer z repliką nagrań (rsync/restic), backup konfiguracji w gicie, monitoring metryk (Prometheus \+ Grafana)\.

{{component:architecture-2}}
