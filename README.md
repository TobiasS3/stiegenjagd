# Stiegenjagd

**Das Quizduell für zwei am Handy.** Wer zuerst am Dachboden steht, gewinnt.

Spielen: https://tobiass3.github.io/stiegenjagd/

## So startet ihr
1. Seite am Handy öffnen, Namen eingeben, **Spiel eröffnen**.
2. **Link schicken** antippen und an den Freund schicken.
3. Der Freund tippt auf **Ich bin bereit**, dann startet der Host das Spiel.

Der Host lässt die Seite offen, denn sein Handy leitet das Spiel. Lädt jemand neu oder verliert kurz das Internet, geht es danach an derselben Stelle weiter.

## Regeln
- Jede Runde wählst du **1, 3, 5 oder 10** Stufen. Je mehr, desto schwerer die Frage. Die Farbe der Zielstufe bestimmt das Thema.
- Richtig: Du steigst hinauf. Falsch: Der Gegner darf klauen und bekommt 1, 2, 3 oder 5 Stufen.
- Ab der roten Tafel in der Mitte darfst du dreimal den Gegner zurückschicken, statt selbst zu steigen.
- Genau auf der Stufe vom Gegner gelandet? Erwischt, er fällt 3 Stufen zurück.
- Drei richtige in Folge bringen 2 Extrastufen.
- In jedem Stock gibt es eine Bonusrunde: Schätzduell, Karten-Duell, Blitzrunde, Bild-Puzzle oder Reihenfolge.
- Joker, jeder einmal: 50:50, Tauschen, Doppelt oder zurück.
- Am Dachboden wartet die letzte Frage. Der Gegner sucht das Thema aus, außer du hast alle sechs Farben gesammelt.

## Eigene Fragen
In `js/fragen.js` unter der passenden Überschrift eine Zeile dazuschreiben:
`Frage | richtige Antwort | falsch | falsch | falsch | kurze Erklärung`

## Aufbau
| Datei | Aufgabe |
|---|---|
| `js/fragen.js`, `js/bilder.js`, `js/bonus.js` | Inhalte |
| `js/geo.js` | Karten und Länderumrisse (erzeugt) |
| `js/katalog.js` | baut daraus den Fragenkatalog |
| `js/motor.js` | Spielleitung, läuft beim Host |
| `js/netz.js` | Verbindung über mehrere öffentliche MQTT-Server gleichzeitig |
| `js/buehne.js` | 3D-Stiegenhaus |
| `js/ton.js` | Musik, Geräusche, Vorlesestimme |
| `js/app.js` | Oberfläche |

Zum Testen in zwei Tabs ohne Internet: `?local` an die Adresse hängen. Die Dateien brauchen einen Webserver, zum Beispiel Live Server in VS Code.

## Quellen
Fotos: Wikimedia Commons (Urheber und Lizenz stehen im Spiel unter „Bilder und Quellen“). Karten: Natural Earth. Bundesländer: @svg-maps/austria (CC BY 4.0). Flaggen: flag-icons (MIT). three.js (MIT), MQTT.js (MIT). Schriften: Anybody und Instrument Sans (OFL).
