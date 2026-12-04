# Finanzatelier · Investition und Finanzierung

Persönlicher Lernraum für die Klausur **Investition und Finanzierung** (90 Minuten, 90 Punkte).
Läuft komplett im Browser (auch offline als Web-App auf dem iPhone), ohne Server und ohne Build-Schritt.

## Was drin ist

- **Heute** – Countdown bis zur Klausur, Tagesziel mit Fortschrittsring und eine konkrete Aufgabenliste.
- **Geführter Lernpfad** – 23 Stationen in der Reihenfolge des Skripts. Jede Station: Lektion (Verstehen) → Karteikarten (Einprägen) → Rechenfälle (Anwenden). Rechenfälle kommen erst, wenn Lektion und Karten sitzen; Wiederholungen werden automatisch eingestreut.
- **Dynamischer Lernplan** – beim ersten Öffnen eines Tages wird die offene Lernzeit
  (Lernpfad, Festigen, Prüfungssimulation) auf die verbleibenden Lerntage verteilt.
  Bleibt etwas liegen, verteilt der nächste Tag automatisch neu.
- **Rechentraining** – 37 Rechenfälle mit Schritt-für-Schritt-Prüfung, Hinweisen und wechselnden Zahlenvarianten.
- **Karteikarten** – ~100 Karten aus Skript und Wiederholungsfragen, Leitner-System mit drei Fächern.
- **Probeklausur** – Kurztest (20 Min.) und Prüfungssimulation (90 Min.) mit Auswertung.
- **Gamification** – XP, 10 Level, 19 Abzeichen, Serien, Konfetti und ein 25/5-Fokus-Timer.
- **Kursmaterial** – alle 26 PDFs (Skript, Aufgabenblätter, Lösungen) im Ordner `material/`; Fundstellen in Rechenfällen und Karteikarten springen direkt auf die passende Seite.
- **Profil & Synchronisierung** – Anmeldung gegen Supabase; der Lernstand ist ans Profil gebunden und auf allen Geräten gleich (offline gelernt wird später zusammengeführt). Die PDFs selbst sind öffentlich erreichbar.
- **Sicherung** – zusätzlich Export/Import per Code oder Datei.

## Veröffentlichen mit GitHub Pages

Settings → Pages → *Deploy from a branch* → Branch `main`, Ordner `/ (root)`.

Der Lernstand liegt lokal im Browser (offline-fähig) und wird über die Supabase-Funktionen `fa_login`, `fa_pull`, `fa_push` und `fa_logout` synchronisiert. Die Tabellen sind per RLS gesperrt; nur diese Funktionen sind öffentlich aufrufbar.
