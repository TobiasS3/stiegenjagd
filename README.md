# Stiegenjagd

**Das Quizduell für zwei bis fünf am Handy.** Wer zuerst oben ist, gewinnt.

Spielen: https://tobiass3.github.io/stiegenjagd/

## So startet ihr
1. Seite am Handy öffnen, Namen eingeben, **Spiel eröffnen**.
2. **Link schicken** antippen und an die Freunde schicken (bis zu drei können dazukommen).
3. Alle tippen auf **Ich bin bereit**, dann startet der Host das Spiel.

Der Host lässt die Seite offen, denn sein Handy leitet das Spiel. Lädt jemand neu oder verliert kurz das Internet, geht es danach von selbst an derselben Stelle weiter. Ab drei Spielern kann der Host auch ohne den Fehlenden weiterspielen, und der steigt später wieder ein. Ruckelt es, hilft in der Lobby oder im Menü „Weniger Effekte“ (schaltet sich bei Bedarf auch selbst ein).

## Regeln
- **Sieben Welten, jede mit eigener Art der Fragen:** Keller (freie Wahl), Neon-Disco (viel oder wenig), HTL-Höllenlabor (Schulfächer) oder ohne HTL Atlantis (2, 3 oder 4 Antworten), Dschungel (ein Gegner wählt), Eispalast (nur der Anfang der Frage), Weltall (Countdown) und ganz oben das Dopamin-Reich (alle Themen offen). HTL lässt sich in der Lobby ausschalten. Wer dran ist, wählt eines von drei Themen. Richtig bringt in der 1. Welt 1 Stufe, in der 2. Welt 2 und so weiter. Nach oben hin wird es schwerer. Ein gewähltes Thema kommt für denselben Spieler die nächsten zwei Züge nicht mehr.
- **HTL-Höllenlabor:** Im 3. Stock wählt man ein Fach statt einem Thema: Netzwerktechnik, SYTB (Betriebssysteme), SYTE (Elektronik), IT-Sicherheit, Programmieren oder Medientechnik.
- **Falsch:** Der Gegner darf die Frage übernehmen. Richtig bringt ihm Stufen, falsch schickt ihn ans **Strafrad**. Er darf auch passen. War ein 50:50 im Spiel, bekommt er eine neue Frage. **Ab drei Spielern** dürfen alle anderen übernehmen. Wollen mehrere, entscheidet eine schnelle Kopfrechnung.
- **Risiko:** Nach dem Betreten einer neuen Welt wählt man einmal 1, 3, 5 oder 10 Stufen. Die 10 geht dreimal pro Partie und ist nie Erdkunde. Die zweite 10er hat sechs Antworten und zählt 12.
- **Blitz:** Schnelle richtige Antworten bringen 1 Stufe extra.
- **Level und Erfolge** bleiben am eigenen Handy gespeichert.
- **Serie:** Ab der zweiten richtigen Antwort in Folge gibt es 1, 2, dann 3 Stufen extra.
- **Rad:** Jedes Thema bringt ein Stück. Alle sechs bringen 6 Stufen, ein Extra (Turbo, Zweite Chance, Nebel, Zeitdruck oder 50:50) und die nächste Frage zählt doppelt, dann beginnt ein neues Rad.
- **Chaosfragen:** Nebel, Kopfüber, Wirbelsturm, Schreibmaschine oder Licht aus. Bringen 2 Stufen mehr.
- **Spezialstufen:** Rakete (4 hinauf), Rutsche (3 hinunter), Geschenk (Überraschung), Wackelstufe (bricht bei falscher Antwort).
- **Duelle** an jedem Tor und **Minispiele** dazwischen, der Sieger steigt 4 Stufen, ab drei Spielern der Zweite 2:
  - Schnapp-Duell: sechs Karten, wer schneller ist, schnappt sich die beste
  - Buzzer-Duell: vier Fragen für alle, falsch kostet einen Punkt
  - K.-o.-Runde: zwei Antworten, zwei Leben
  - Greif zu: 15 Felder, acht stimmen, wer falsch greift, ist raus
  - Heiße Kette: Punkte sammeln und rechtzeitig sichern
  - Hoch gepokert, Themen-Sprint, Knapp daneben, Finde die Lüge, Wer oder was bin ich, Was gehört zusammen, Emoji-Rätsel, Die Bombe
  - Schätzduell, Blitzrunde, Bild-Puzzle, Reihenfolge, Finde alle und selten das Karten-Duell
- **Zurückschicken:** Ab dem HTL-Höllenlabor darf man dreimal einen Gegner hinunterschicken, statt selbst zu steigen.
- **Erwischt:** Wer genau beim Gegner landet, wirft ihn 3 Stufen zurück.
- **Schonzeit:** In den ersten beiden Welten kann niemand hinuntergeworfen werden, danach höchstens einmal pro Runde und nie weiter als bis zum Anfang vom HTL-Höllenlabor.
- **Finale:** Ganz oben wartet die letzte Frage. Wer am weitesten unten ist, sucht das Thema aus.
- **GeoProfi:** In der Lobby für jeden Spieler einschaltbar. Er bekommt in Erdkunde nur extrem schwere Fragen mit sechs Antworten. Flaggen gibt es nur bei ihm, auch von US-Bundesstaaten, Kantonen, Regionen und Inselgebieten.

## Eigene Fragen
In `js/fragen.js` unter der passenden Überschrift eine Zeile dazuschreiben:
`Frage | richtige Antwort | falsch | falsch | falsch | kurze Erklärung`

Die Überschriften heißen zum Beispiel `# UNT 3`. Stufe 1 ist leicht, Stufe 20 extrem schwer.

## Aufbau
| Datei | Aufgabe |
|---|---|
| `js/fragen.js`, `js/bilder.js`, `js/bonus.js` | Inhalte |
| `js/schnapp.js` | Karten für das Schnapp-Duell |
| `js/htl.js` | HTL-Fragen, HTL-Duelle und „Greif zu“ |
| `js/geoprofi.js` | Fragen für den GeoProfi |
| `js/geo.js` | Karten und Länderumrisse (erzeugt) |
| `js/katalog.js` | baut daraus den Fragenkatalog |
| `js/motor.js` | Spielleitung, läuft beim Host |
| `js/netz.js` | Direktverbindung von Handy zu Handy (WebRTC), öffentliche MQTT-Server zum Finden und als Reserve |
| `js/buehne.js` | 3D-Neontreppe |
| `js/welten.js` | gemalte Wandbilder der Welten |
| `js/ton.js`, `musik/` | Geräusche und Vorlesestimme, fertige Musikschleifen |
| `js/app.js` | Oberfläche |

Zum Testen in zwei Tabs ohne Internet: `?local` an die Adresse hängen. Die Dateien brauchen einen Webserver, zum Beispiel Live Server in VS Code.

## Quellen
Fotos: Wikimedia Commons (Urheber und Lizenz stehen im Spiel unter „Bilder und Quellen“). Karten: Natural Earth. Bundesländer: @svg-maps/austria (CC BY 4.0). Flaggen: flag-icons (MIT), region-flags und Wikimedia Commons (gemeinfrei). three.js (MIT), MQTT.js (MIT). Schriften: Anybody und Instrument Sans (OFL).
