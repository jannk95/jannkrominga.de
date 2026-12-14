# jannkromminga.de – Ankaufsseite

Statische Website (HTML, CSS, JavaScript), kein Build-Schritt. Veröffentlichung über GitHub Pages.

## Aufbau
- `index.html` – Startseite: Ankaufsprofil, Suchregion, Ablauf, Über mich, Fragen, Formular
- `impressum.html`, `datenschutz.html` – Entwürfe, vor dem Livegang prüfen
- `danke.html` – Seite nach erfolgreichem Absenden
- `styles.css`, `script.js` – Gestaltung, Menü und Formularversand
- `assets/` – Bilder, Karte, Schriften (DM Sans und Manrope, SIL Open Font License)
- `CNAME` – eigene Domain für GitHub Pages

## Formular
Versand über Web3Forms an ankauf@jannkromminga.de. Der öffentliche Web3Forms-Schlüssel steht in `index.html` im Feld `access_key` (er ist zum Einbetten gedacht). Die Empfängeradresse legt das Web3Forms-Konto fest.

## Lokal ansehen
Im Ordner `python3 -m http.server 8000` ausführen und http://localhost:8000 öffnen.
