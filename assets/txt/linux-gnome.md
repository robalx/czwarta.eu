## GNOME i Wayland {#gnome}

Obszar obejmuje konfigurację GNOME Shell, GSettings, rozszerzenia, integrację z Wayland oraz testy interakcji z usługami systemowymi i sesją graficzną\.

## Projekt: RDP Session Overlay {#rdp-overlay}

Rozszerzenie GNOME Shell wykrywa aktywne połączenie GNOME Remote Desktop RDP i wyświetla konfigurowalną ramkę na monitorze\. Łączy stan serwera RDP, połączenie TCP oraz uchwyty zdalnego dostępu Muttera, odróżniając zdalną sesję od lokalnego nagrywania ekranu\.

- Przeznaczone dla GNOME Shell 45–48 na Waylandzie; przetestowane na GNOME Shell 48\.
- Instalator kompiluje schemat GSettings, wykonuje kopię poprzedniej wersji i podejmuje próbę przywrócenia jej w razie niepowodzenia\.
- Grubość i kolor ramki można zmieniać w preferencjach rozszerzenia\.

[Repozytorium RDP Session Overlay na GitHub](https://github.com/robalx/rdp-gnome-notifier){target="_blank" rel="noopener"}

Zakres kolejnych notatek może obejmować konfigurację RDP/VNC, bezpieczeństwo dostępu, diagnostykę sesji i ograniczenia różnych środowisk\.

## Administracja i diagnostyka {#admin}

Znajdą tu miejsce skrypty Bash, usługi systemd, logi, porty, procesy, konfiguracja sieci i procedury przywracania ustawień\. Rozwiązania będą opisane tak, aby dało się je samodzielnie zweryfikować\.
