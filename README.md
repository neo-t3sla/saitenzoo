# Saitenzoo

Prototyp einer Web-App, mit der Kinder von 4 bis 7 Jahren Gitarre lernen: Gitarre stimmen mit dem Mikrofon und erste Schritte in kurzen, langsamen Lektionen.

**Ausprobieren:** https://neo-t3sla.github.io/saitenzoo/

- Sechs Saiten-Tiere: Emil Elefant (E), Anni Affe (A), Dodo Dino (D), Gina Giraffe (G), Hops Hase (H), Elli Ente (e)
- Stimmen mit Wippe: zu tief = müdes Tier unten, zu hoch = aufgeregtes Tier oben, gestimmt = ±5 Cent für 1 Sekunde
- 15 Lektionen in 2 Stufen (offene Saiten, dann gegriffene Töne), 1 neue pro Tag (im Elternbereich auf 2 oder 3 erhöhbar), nie „falsch“, 3-Versuche-Regel
- Alle Anweisungen werden vorgelesen; Tipp-Modus ohne Mikrofon
- Erster Start: „Wer lernt Gitarre?“ mit Fragen, die Eltern oder ein lesendes Kind beantworten können; dezent darunter Profile von einem anderen Gerät holen (Familienkonto oder Datei, einzeln auswählbar)
- Bis zu 6 Profile in einer Familien-Auswahl: Kinder oben mit ihrem Tier, darunter „Für Große“. Solange es Kinderprofile gibt, öffnen sich Erwachsenenprofile und Elternbereich erst nach 2 Sekunden Halten
- Kleines Profilbild oben rechts: von jedem Bildschirm aus weiterspielen, zum Start oder zu einem anderen Profil. Lektionen, Duett und Ratespiel ruhen, solange das Menü offen ist
- Löschen, Konto und das Ersetzen von Profilen aus einer Datei verlangen eine Rechenaufgabe, solange es Kinderprofile gibt
- Elternbereich: Zahnrad 2 Sekunden halten, mit Wochenüberblick (Übungsminuten, Treffer pro Saite, nächster Schritt)
- Zoo-Karte mit einem Gehege pro Stufe und einer kleinen vorgelesenen Geschichte zu Beginn jeder Stufe
- Die Band spielt mit: Begleitung (Bass, Trommel, Glockenspiel) wird aus der Melodie berechnet; hört das Mikrofon zu, spielt nur das hohe Glockenspiel
- Hör-Ratespiel „Wer singt da?“, Klatschen vor dem Zupfen, Aufwärmen mit Finger-Turnen, Duett mit Mama oder Papa (Griffbilder)
- Belohnungen: Kostüme für die Band, Jahreszeiten im Hintergrund, Überraschung am Geburtstag
- Offline nutzbar über einen Service Worker (`sw.js`); die Startseite und der Elternbereich zeigen, ob App, Stimme und Vornamen vollständig auf dem Gerät liegen
- Mikrofon-Check einmal am Tag vor der ersten Übung: Raumgeräusch, dickste und dünnste Saite. Kommt die Gitarre zu leise an, stellt die App die Empfindlichkeit selbst höher; klingt sie verstimmt, führt ein Knopf zum Stimmen
- Gezielt wiederholen: Töne und Griffe, die oft danebengehen, kommen vor der nächsten Übung kurz dran (`st.trb`)
- Tagesrunde für Kinder: ein Tipp startet Aufwärmen, Wackliges, etwas Neues und ein Lied (etwa 5 Minuten)
- Wochenblick im Elternbereich: für jedes Kind Übungstage, was gut klappt und wobei Hilfe gut tut

Im Kern eine einzige Datei (`index.html`) plus `sw.js` für den Offline-Betrieb, keine Abhängigkeiten außer der Schrift von Google Fonts. Das Mikrofon braucht HTTPS oder eine lokal geöffnete Datei.

## Dateien

- `index.html`: Seitengerüst mit allen Bildschirmen
- `app.css`: Gestaltung (Kinder- und Erwachsenen-Modus)
- `app.js`: Programm (Audio, Stimme, Lektionen, Songbuch, Sync)
- `sw.js`: Offline-Betrieb. `app.js` und `app.css` kommen zuerst aus dem Netz, ohne Netz aus dem Speicher.

Bei jeder neuen Version `VER` in `app.js`, die Endung `?v=` der beiden Verweise in `index.html` und den Cache-Namen in `sw.js` gemeinsam erhöhen. Nach Version 45 zählt die App mit 0.108, 0.109 und so weiter. Browser vergleichen dabei nur, ob sich etwas geändert hat, nicht welche Zahl größer ist.

## Stimme

Die Ansagen spricht „Grady“, eine künstliche Männerstimme aus [Higgsfield](https://higgsfield.ai/audio) (Modell ElevenLabs v4, Stabilität 50 %, Ähnlichkeit 75 %). Die Sätze liegen in `grady.mp3`, die Vornamen in `names-grady.mp3`. Die Positionen stehen in `app.js`: `VIX` für die Sätze, `NIX` und `NDUR` für die Namen. Fehlt ein Satz, nutzt die App die Gerätestimme.

Vor dem Einbau prüfen, dass die MP3 ohne ID3-Kopf beginnt (erste Bytes `FF F3`). Ein vorangestellter Kopf, wie ihn manche Ablagen ergänzen, verschiebt alle Satzpositionen.

Neue Sätze werden mit denselben Einstellungen erzeugt, auf die gleiche Lautstärke gebracht, mit 0,5 s Pause (Namen 0,7 s) hintereinander gelegt, als MP3 (48 kbit/s konstant, 22 050 Hz, mono) hinten angehängt und mit ihrer Position in `VIX` eingetragen; der Kopf der Datei (Info-Rahmen) bekommt dabei die neue Länge.

Die Stimme liegt im Browser in einem eigenen Speicher (`saitenzoo-stimme`), den ein Update nicht löscht. Weil neue Sätze nur hinten angehängt werden, spricht nach einem Update sofort die gespeicherte vorige Fassung; die neue lädt im Hintergrund und ersetzt sie danach. Schlägt das Laden fehl, versucht die App es bis zu dreimal erneut. Ändern sich die Positionen vorhandener Sätze, zum Beispiel bei einer neuen Stimme, braucht die Datei einen neuen Namen, sonst spielt die App alte Aufnahmen an falschen Stellen. Deshalb heißt die Datei seit Version 42 nicht mehr `voice.mp3`.

## Erwachsenen-Modus (ab 11 Jahren)

Eigenes, ruhiges Erscheinungsbild ohne Tiere, hell und dunkel. Die Startseite zeigt einen Übungsplan (5, 10 oder 20 Minuten mit Aufwärmen, Neuem, Wiederholen und Lied), das Wochenziel (Tage pro Woche statt Serie) und das Wunschlied mit den fehlenden Griffen.

- **Songbuch:** 30 bekannte und aktuelle Lieder nur mit Titel und Akkorden (keine Liedtexte) plus vier gemeinfreie Lieder mit Melodie. Jedes Lied lässt sich im Originaltempo anhören: Die Band spielt einen liedtypischen Groove (Schlagzeug, Bass, Klavier, Gitarre mit Raumhall) und klingt mit dem Kapodaster in der Tonart der Aufnahme. Den geschützten Gesang spielt die App nicht, dafür gibt es Links zum Original. Dazu eigene Akkordfolgen, Anschlagmuster, Tempo-Treppe und auf Wunsch Prüfung über das Mikrofon.
- **Geführter Einstieg:** drei Fragen (Vorkenntnisse, Zeit, Musikgeschmack), danach Übungsplan und drei Liedvorschläge.
- **Zum Original mitspielen:** Für 29 Lieder ist ein offizielles Video hinterlegt, ein Tipp auf den ersten Akkord genügt. Eigene YouTube-Links gehen auch: einfügen, viermal im Takt tippen, dann laufen die Akkorde synchron zum Video. Auf Wunsch mit 0,5× oder 0,75× Tempo und mit dem aktuellen Liedteil in Schleife. Gitarrenklang (Akustik, E-Gitarre clean oder verzerrt) und Tempo in 1er-Schritten wählbar.
- **Griff-Bibliothek** mit leichten Varianten, Septakkorden und Barré in vier Stufen.
- **Rhythmus-Werkstatt**, **Akkordwechsel pro Minute**, **Theorie in Häppchen**, **Fingerpicking-Kurs** (6 Lektionen), **Familien-Jam**.
- **Fortschritt:** Kennzahlen, 17 Meilensteine, Aufnahmen für Vorher und Nachher (bleiben im Browser, teilbar als Audiodatei).

## Automatisch mithören (Version 40)
Beim Mitspielen zum YouTube-Video kann die App über das Mikrofon mithören. Das ist erst nach dem Einschalten von „Automatisch mithören“ aktiv (Version 41); beim Ausschalten oder Verlassen des Lieds gibt sie das Mikrofon wieder frei, sofern sie es selbst geöffnet hat. Sie berechnet alle 0,1 s ein Klangbild aus 12 Tonklassen und sucht den Zeitpunkt des ersten Akkords, bei dem die erwarteten Akkorde am besten passen. Danach führt sie den Takt laufend nach: kleine Abweichungen werden sanft ausgeglichen, liegt das Raster einen Takt daneben, wird neu gesucht. Mit Kopfhörern hört das Mikrofon nichts; dann bleiben „Erster Akkord“ und „Vier Mal im Takt tippen“.
