# Lebenslauf — Aliaksandr Safronenka

Formelles, streng monochromes akademisches Dossier und Lebenslauf-Portfolio im Schweizer Monografie-Stil (Deutsch & Englisch).

## Merkmale
- **Zweisprachig (DE / EN):** Vollständige Umschaltung zwischen Deutsch und Englisch ohne Neuladen (`js/data.js` & `js/data-en.js`).
- **Datengetriebene Architektur:** Neue Wettbewerbserfolge, Halbjahresnoten oder Projekte lassen sich in wenigen Zeilen ergänzen; sämtliche Zähler, Filter, Diagramme und Detailansichten aktualisieren sich automatisch.
- **Interaktive Notenkurve & Wettbewerbsregister:** Monochrome SVG-Notenentwicklung mit Fadenkreuz-Messung sowie tabellarisches Wettbewerbsregister mit ausfahrbarem Lese-Panel (3-Säulen-Analyse pro Wettbewerb).
- **Druck- & PDF-fähig:** Integriertes `@media print`-Stylesheet für direkten PDF-Export aus dem Browser.

## Lokal starten
Da ES-Module verwendet werden, genügt ein beliebiger statischer HTTP-Server:

```sh
python -m http.server 8766
```

Danach im Browser `http://localhost:8766` öffnen.
