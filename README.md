# Stiegenjagd

**Das Quizduell für zwei am Handy.** Wer zuerst am Dachboden steht, gewinnt.

Spielen: https://tobiass3.github.io/stiegenjagd/

## So startet ihr
1. Seite am Handy öffnen, Namen eingeben, **Spiel eröffnen**.
2. **Link schicken** antippen und an den Freund schicken.
3. Der Freund tippt auf **Ich bin bereit**, dann startet der Host das Spiel.

Der Host lässt die Seite offen, denn sein Handy leitet das Spiel. Lädt jemand neu oder verliert kurz das Internet, geht es danach an derselben Stelle weiter.

## Regeln
- Jede Runde wählst du **1, 3, 5 oder 10** Stufen. 1 ist leicht, 10 ist richtig schwer. Die 10 geht nur dreimal pro Partie, Erdkunde kommt dort nie. Die zweite 10er-Frage hat sechs Antworten und zählt 12.
- Richtig: Du steigst hinauf. Falsch: Der Gegner darf klauen. Richtig geklaut bringt ihm 1, 2, 3 oder 5 Stufen, falsch geklaut kostet ihn gleich viele. Er darf auch passen.
- War vorher ein 50:50 im Spiel, bekommt der Klauer eine neue Frage.
- Jedes neue Thema bringt ein Tortenstück. Die volle Torte mit sechs Stücken bringt 5 Stufen und ein Extra: Turbo, Schild, Nebel, Zeitdruck oder 50:50.
- Ab der roten Tafel in der Mitte darfst du dreimal den Gegner zurückschicken, statt selbst zu steigen.
- Genau auf der Stufe vom Gegner gelandet? Erwischt, er fällt 3 Stufen zurück.
- Drei richtige in Folge bringen 2 Extrastufen.
- In jedem Stock kommt die Spieltafel mit 18 Feldern. Einer tippt ein Minispiel an, es verschwindet danach, und der Gewinner sucht das nächste aus. Nach drei Spielen steigt der Sieger 4 Stufen.
- Joker, jeder einmal: 50:50, Tauschen, Doppelt oder zurück.
- Am Dachboden wartet die letzte Frage. Der Gegner sucht das Thema aus, außer du hast die ganze Torte.

## Eigene Fragen
In `js/fragen.js` unter der passenden Überschrift eine Zeile dazuschreiben:
`Frage | richtige Antwort | falsch | falsch | falsch | kurze Erklärung`

Die Überschriften heißen zum Beispiel `# UNT 3`. Stufe 1 und 3 gehören zu den Zahlen 1 und 3, Stufe 5 und 10 zur 5, Stufe 20 zur 10.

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
