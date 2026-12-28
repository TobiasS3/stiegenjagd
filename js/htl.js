/* Stiegenjagd – Fragen für das HTL-Stockwerk. Gleiches Format wie in fragen.js: # FACH STUFE (1 = leicht, kommt nur mehr in der Heißen Kette vor, 3 = mittel, 5 = schwer) */
const HTL_TEXT = `
# NWT 3
Welche dieser IP-Adressen ist privat? | 192.168.1.10 | 8.8.8.8 | 172.217.4.1 | 1.1.1.1 | Der ganze Bereich 192.168 ist für Heimnetze reserviert.
Wie viele Hosts passen in ein /24-Netz? | 254 | 256 | 128 | 512 | Netzadresse und Broadcast fallen weg.
Auf welcher OSI-Schicht arbeitet ein normaler Switch? | Schicht 2 | Schicht 1 | Schicht 3 | Schicht 7 | Er schaut auf die MAC-Adressen.
Wie lang ist eine IPv6-Adresse? | 128 Bit | 32 Bit | 48 Bit | 64 Bit | Eine IPv4-Adresse hat 32 Bit, eine MAC-Adresse 48.
Welche ist die unterste Schicht im OSI-Modell? | Bitübertragung | Vermittlung | Transport | Anwendung | Kabel, Stecker und Signale.
Auf welcher OSI-Schicht arbeiten TCP und UDP? | Schicht 4 | Schicht 2 | Schicht 3 | Schicht 7 | Das ist die Transportschicht.
Welches Protokoll verteilt automatisch IP-Adressen? | DHCP | DNS | FTP | SMTP | DNS übersetzt dafür Namen in IP-Adressen.
Wie viele Bit hat eine IPv4-Adresse? | 32 | 48 | 64 | 128 | 128 hat IPv6, 48 hat eine MAC-Adresse.
Welche Adresse ist der eigene Rechner? | 127.0.0.1 | 192.168.0.1 | 255.255.255.0 | 8.8.8.8 | Auch „localhost“ genannt.
Welchen Port benutzt SSH? | 22 | 21 | 23 | 25 | 23 ist Telnet und unverschlüsselt.
Welchen Port benutzt DNS? | 53 | 67 | 110 | 143 | 67 ist DHCP, 110 POP3 und 143 IMAP.
Auf welcher OSI-Schicht arbeitet ein klassischer Router? | Schicht 3 | Schicht 1 | Schicht 2 | Schicht 7 | Die Vermittlungsschicht. Ein Switch arbeitet auf Schicht 2.
Welchen Port benutzt HTTPS normalerweise? | 443 | 80 | 22 | 25 | Port 80 ist HTTP ohne Verschlüsselung, 22 ist SSH.
Wofür steht VPN? | Virtual Private Network | Verified Public Network | Virtual Protocol Node | Visual Private Net | Es baut einen verschlüsselten Tunnel durchs Internet.
Wofür steht IPS in der Netzwerksicherheit? | Intrusion Prevention System | Internet Protocol Service | Internal Port Scanner | Integrated Proxy Server | Ein IDS erkennt Angriffe nur, ein IPS blockt sie auch.
Wofür steht BYOD? | Bring Your Own Device | Build Your Own Domain | Back Up Your Old Data | Boot Your Own Disk | Man arbeitet mit dem eigenen Gerät im Firmennetz.
Mit welchem Befehl kommt man am Cisco-Switch vom User- in den Privileged-Modus? | enable | configure terminal | login | start | Das Prompt wechselt dann von > auf #.
Mit welchem Befehl kommt man in den globalen Konfigurationsmodus? | configure terminal | enable | interface vlan 1 | show config | Danach steht (config)# im Prompt.
Welcher Befehl gibt einem Cisco-Switch einen neuen Namen? | hostname | name | switch-name | rename | Der Name steht danach gleich im Prompt.
Wo steht die gerade aktive Konfiguration eines Cisco-Geräts? | running-config | startup-config | flash | boot-config | Sie liegt im RAM und ist nach einem Neustart weg.
Was bewirkt „no shutdown“ auf einem Interface? | Es schaltet das Interface ein | Es sperrt das Interface | Es startet den Switch neu | Es speichert alles | Router-Ports sind anfangs abgeschaltet.
Welche Topologie verbindet alle Geräte mit einem Gerät in der Mitte? | Stern | Ring | Bus | Vollvermascht | So ist fast jedes LAN mit Switch aufgebaut.
Wie heißt eine Dateneinheit auf Schicht 2? | Frame | Paket | Segment | Bit | Auf Schicht 3 heißt sie Paket, auf Schicht 4 Segment.
Wie viele Schichten hat das TCP/IP-Modell? | 4 | 7 | 5 | 3 | Das OSI-Modell teilt dasselbe in 7 Schichten.
Welches Netz deckt ein großes Gebiet ab und verbindet LANs? | WAN | PAN | WLAN | SAN | Meistens betreibt es ein Provider.
Welches Protokoll findet zur IP-Adresse die MAC-Adresse? | ARP | DNS | DHCP | ICMP | Es fragt per Broadcast das ganze Netz.
# NWT 5
Welche dieser IP-Adressen ist eine private? | 172.20.5.1 | 172.40.5.1 | 192.169.1.1 | 11.0.0.1 | Privat ist 172.16.0.0 bis 172.31.255.255.
Wie viele Geräte passen in ein /26-Netz? | 62 | 64 | 30 | 126 | 64 Adressen minus Netz- und Broadcast-Adresse.
In welcher Reihenfolge läuft der TCP-Handshake ab? | SYN, SYN-ACK, ACK | ACK, SYN, FIN | SYN, ACK, FIN | HELLO, OK, ACK | Erst danach werden Daten übertragen.
Mit welchem Befehl speichert man die laufende Konfiguration am Cisco-Gerät? | copy running-config startup-config | save config startup | write startup running-config | copy startup-config running-config | Andersherum würde man die alte Konfiguration laden.
Welcher Befehl verschlüsselt alle Klartext-Passwörter in der Cisco-Konfiguration? | service password-encryption | enable secret | crypto key generate | password hide all | Die Verschlüsselung ist schwach, besser ist „enable secret“.
Auf welchem Interface bekommt ein Layer-2-Switch seine Verwaltungsadresse? | VLAN 1 | FastEthernet 0/1 | Console 0 | Loopback 0 | Das ist ein virtuelles Interface, kurz SVI.
Welche Leitungen schaltet „line vty 0 15“ frei? | Fernzugriff per SSH und Telnet | Den Konsolenport | Alle LAN-Ports | Den AUX-Port | 0 bis 15 sind 16 gleichzeitige Verbindungen.
Wie nennt man das Einpacken von Daten beim Weg durch die Schichten nach unten? | Kapselung | Segmentierung | Multiplexing | Modulation | Jede Schicht hängt ihren eigenen Header dran.
Welcher Befehl zeigt kurz alle Interfaces mit IP-Adresse und Status? | show ip interface brief | show running-config | show version | show mac address-table | Praktisch, um tote Ports sofort zu sehen.
Welche Banner-Nachricht sieht jeder vor dem Anmelden? | banner motd | banner exec | hostname text | login note | motd heißt „message of the day“.
Wie heißt die Eigenschaft eines Netzes, trotz Ausfall weiterzulaufen? | Fehlertoleranz | Skalierbarkeit | Konvergenz | Vertraulichkeit | Redundante Wege machen das möglich.
Wie viele Bit hat eine MAC-Adresse? | 48 | 32 | 64 | 128 | Die ersten 24 stehen für den Hersteller.
# SYTB 3
Welcher Linux-Befehl ändert die Rechte einer Datei? | chmod | chown | ls | sudo | chown ändert den Besitzer.
Was ist hexadezimal FF in dezimal? | 255 | 256 | 128 | 15 | 15 mal 16 plus 15.
Welche RAID-Art spiegelt die Daten auf zwei Platten? | RAID 1 | RAID 0 | RAID 5 | RAID 6 | Fällt eine Platte aus, ist alles noch da.
Welches Bauteil führt im Von-Neumann-Rechner die Rechenoperationen aus? | Rechenwerk (ALU) | Steuerwerk | Bussystem | Speicherwerk | Das Steuerwerk sagt ihm, was zu tun ist.
Was ist typisch für die Von-Neumann-Architektur? | Daten und Programm im selben Speicher | Getrennte Speicher für beides | Kein Steuerwerk | Mehrere CPUs | Mit getrennten Speichern heißt sie Harvard-Architektur.
Welcher Bus überträgt, WO im Speicher gelesen wird? | Adressbus | Datenbus | Steuerbus | USB | Der Datenbus bringt dann den Inhalt.
Welcher Linux-Befehl zeigt, in welchem Ordner man gerade ist? | pwd | cd | ls | whoami | Kurz für „print working directory“.
Mit welchem Befehl sucht man in Linux nach Text in Dateien? | grep | find | sort | head | find sucht nach Dateinamen.
Was steht in der ersten Zeile eines Bash-Skripts? | #!/bin/bash | <?bash | // bash | import bash | Man nennt sie Shebang.
Welche Rechte gibt chmod 755 dem Besitzer? | Lesen, schreiben, ausführen | Nur lesen | Lesen und schreiben | Nur ausführen | 7 ist 4 plus 2 plus 1.
Welcher Teil des Betriebssystems verwaltet direkt die Hardware? | Kernel | Shell | Browser | Desktop | Er läuft im geschützten Kernel-Modus.
Welcher Speicher ist am schnellsten? | CPU-Register | RAM | SSD | L2-Cache | Es gibt aber nur ganz wenige davon.
Welcher Windows-Dienst verwaltet Benutzer und Rechner einer Domäne? | Active Directory | Task Manager | Defender | Hyper-V | Der Server dafür heißt Domain Controller.
# SYTB 5
Welche Zahl ist hexadezimal 2F? | 47 | 31 | 45 | 215 | 2 mal 16 plus 15.
Wie viele Bit sind ein Nibble? | 4 | 2 | 6 | 16 | Also genau eine Hexadezimalziffer.
Wie lautet der Befehlszyklus einer CPU in der richtigen Reihenfolge? | Fetch, Decode, Execute | Decode, Fetch, Execute | Execute, Fetch, Decode | Load, Store, Jump | Also holen, verstehen, ausführen.
Welches Register enthält die Adresse des nächsten Befehls? | Befehlszähler | Akkumulator | Statusregister | Stackpointer | Auf Englisch „program counter“.
Wie heißt der Engpass zwischen CPU und Speicher bei Von Neumann? | Von-Neumann-Flaschenhals | Speicherleck | Deadlock | Bus-Kollision | Befehle und Daten teilen sich denselben Weg.
Was ist ein Deadlock? | Prozesse warten endlos aufeinander | Der Speicher ist voll | Ein Prozess ist zu schnell | Die CPU ist zu heiß | Keiner gibt frei, was der andere braucht.
Wie heißt der schnelle Wechsel der CPU zwischen Prozessen? | Kontextwechsel | Interrupt-Sperre | Paging | Swapping | Dabei werden die Register gesichert.
Welcher Linux-Befehl zeigt die letzten Zeilen einer Datei? | tail | head | less | cut | Mit -f läuft die Ausgabe live mit.
Was bedeutet $1 in einem Bash-Skript? | Erstes übergebenes Argument | Anzahl der Argumente | Name des Skripts | Rückgabewert | Die Anzahl steht in $#, der Name in $0.
Was ergibt chmod 640 für alle anderen Benutzer? | Gar keine Rechte | Nur lesen | Lesen und schreiben | Nur ausführen | Besitzer 6, Gruppe 4, andere 0.
# ITSI 3
Wofür steht CIA in der IT-Sicherheit? | Confidentiality, Integrity, Availability | Control, Internet, Access | Code, Identity, Antivirus | Central Intelligence Agency | Vertraulichkeit, Integrität und Verfügbarkeit.
Welche absichtlich unsichere Maschine nimmt man zum Üben? | Metasploitable | Debian Server | Windows 11 | Raspberry Pi OS | Sie gehört nie ins offene Netz.
Was macht das Programm Nmap? | Ports und Geräte scannen | Passwörter speichern | Festplatten verschlüsseln | Viren löschen | Fremde Netze darf man nur mit Erlaubnis scannen.
Was unterscheidet Hashing von Verschlüsselung? | Ein Hash ist nicht umkehrbar | Ein Hash ist geheim | Ein Hash braucht zwei Schlüssel | Ein Hash ist immer länger | Darum speichert man Passwörter gehasht.
Was ist Base64? | Eine Kodierung | Eine Verschlüsselung | Ein Hash | Eine Firewall | Jeder kann es ohne Schlüssel zurückwandeln.
Welche Verschlüsselung nutzt denselben Schlüssel für beide Richtungen? | Symmetrische | Asymmetrische | Hybride | Doppelte | AES ist das bekannteste Beispiel.
Wie nennt man das Ausprobieren aller möglichen Passwörter? | Brute Force | Spoofing | Sniffing | Tailgating | Lange Passwörter machen es praktisch unmöglich.
Mit welchem Programm schneidet man Netzwerkverkehr mit? | Wireshark | Nmap | Photoshop | PuTTY | Mit Telnet sieht man darin sogar das Passwort.
Was sammelt man bei OSINT? | Öffentlich zugängliche Informationen | Geheime Akten | Passwörter aus dem RAM | Funksignale | Bilder verorten gehört auch dazu.
# ITSI 5
Welcher Angriff schleust Datenbankbefehle über ein Eingabefeld ein? | SQL-Injection | Cross-Site-Scripting | Phishing | DDoS | Schutz bieten vorbereitete Abfragen.
Wie viele Bit hat ein SHA-256-Hash? | 256 | 128 | 512 | 64 | Das sind 64 Hexadezimalzeichen.
Welcher Hash gilt als unsicher, weil man Kollisionen findet? | MD5 | SHA-256 | SHA-512 | SHA-3 | Er ist nur 128 Bit lang.
Was hilft gegen Rainbow Tables? | Salt | Base64 | Ein kürzerer Hash | HTTPS | Ein zufälliger Zusatz macht gleiche Passwörter verschieden.
Womit verschlüsselt man bei RSA eine Nachricht an Anna? | Mit Annas öffentlichem Schlüssel | Mit Annas privatem Schlüssel | Mit dem eigenen privaten Schlüssel | Mit einem gemeinsamen Passwort | Nur ihr privater Schlüssel kann sie öffnen.
Welche 3-2-1-Regel gilt für Backups? | 3 Kopien, 2 Medien, 1 außer Haus | 3 Tage, 2 Wochen, 1 Monat | 3 Server, 2 Admins, 1 Passwort | 3 Cloud, 2 USB, 1 Papier | So übersteht man Brand und Ransomware.
Welchen Port benutzt Telnet? | 23 | 22 | 21 | 25 | Alles läuft im Klartext, darum nimmt man heute SSH.
Welches Werkzeug bietet fertige Exploits zum Testen? | Metasploit | Wireshark | Nmap | Hashcat | Die Kommandozeile dazu heißt msfconsole.
# SEW 3
Was ergibt 7 % 3 in C++? | 1 | 2 | 0 | 2,33 | Modulo gibt den Rest der Division.
Mit welchem SQL-Befehl liest man Daten aus? | SELECT | GET | READ | OPEN | Mit WHERE schränkt man ein, was man bekommt.
Wie heißt die Methode, mit der ein C#-Programm startet? | Main | Start | Run | Begin | Sie muss static sein.
Womit gibt man in C# eine Zeile auf der Konsole aus? | Console.WriteLine | System.out.println | print | cout | System.out.println ist Java, cout ist C++.
Was macht ein Konstruktor? | Er richtet ein neues Objekt ein | Er löscht ein Objekt | Er kopiert eine Klasse | Er startet das Programm | Er heißt genau wie die Klasse.
Was bedeutet „static“ bei einer Methode? | Sie gehört zur Klasse, nicht zum Objekt | Sie ist unveränderlich | Sie ist privat | Sie läuft nur einmal | Man ruft sie über den Klassennamen auf.
Was gibt eine Methode mit „void“ zurück? | Nichts | 0 | null | true | Sie macht nur etwas.
Welche Methode überschreibt man, damit ein Objekt schön ausgegeben wird? | ToString | Print | Show | WriteLine | Ohne sie erscheint nur der Klassenname.
Worauf zeigt „this“ in einer Methode? | Auf das aktuelle Objekt | Auf die Klasse | Auf die Main-Methode | Auf den Konstruktor | Damit unterscheidet man Feld und Parameter mit gleichem Namen.
Welche JavaScript-Funktion wiederholt etwas in festen Abständen? | setInterval | setTimeout | repeat | loop | setTimeout läuft nur einmal.
Welche Schleife läuft mindestens einmal? | do-while | while | for | foreach | Die Bedingung wird erst am Schluss geprüft.
# SEW 5
Welche Laufzeit hat Quicksort im Durchschnitt? | O(n log n) | O(n) | O(n²) | O(log n) | Im schlechtesten Fall sind es aber O(n²).
Wie heißt es, wenn ein Konstruktor einen anderen derselben Klasse aufruft? | Constructor Chaining | Overriding | Casting | Boxing | In C# schreibt man dafür : this(…).
Wie viele Methoden darf man gleich nennen, wenn die Parameter verschieden sind? | Beliebig viele | Nur eine | Genau zwei | Höchstens vier | Das heißt Überladen.
Welcher Zugriff ist in C# bei Feldern der Standard? | private | public | protected | static | Ohne Angabe kommt man von außen nicht hin.
Was ergibt 7 / 2 in C# mit ganzen Zahlen? | 3 | 3,5 | 4 | 1 | Der Rest fällt einfach weg.
Womit gibt man in C++ Speicher frei, den man mit new geholt hat? | delete | free | remove | dispose | free gehört zu malloc.
Was speichert ein Zeiger in C++? | Eine Speicheradresse | Einen Text | Einen Dateinamen | Eine Farbe | Mit * kommt man an den Wert dahinter.
Was macht === in JavaScript anders als ==? | Es vergleicht auch den Datentyp | Es weist einen Wert zu | Es ist schneller | Es ignoriert Groß und Klein | „5“ == 5 ist wahr, „5“ === 5 ist falsch.
Was liefert Math.floor(Math.random() * 6) in JavaScript? | Eine Zahl von 0 bis 5 | Eine Zahl von 1 bis 6 | Eine Zahl von 0 bis 6 | Immer 6 | Für einen Würfel zählt man noch 1 dazu.
# MEDT 3
Welches Gestaltgesetz sagt: Was nah beisammen ist, gehört zusammen? | Gesetz der Nähe | Gesetz der Ähnlichkeit | Gesetz der Geschlossenheit | Gesetz der Symmetrie | Darum steht eine Bildunterschrift direkt beim Bild.
Welches Gestaltgesetz fasst gleiche Farben oder Formen zusammen? | Gesetz der Ähnlichkeit | Gesetz der Nähe | Gesetz der Kontinuität | Gesetz der Erfahrung | Knöpfe in gleicher Farbe wirken wie eine Gruppe.
Wofür steht das K in CMYK? | Schwarz (Key) | Koralle | Kontrast | Kobalt | Die Druckplatte für Schwarz heißt „Key“.
Welches Bildformat kann durchsichtige Bereiche speichern? | PNG | JPG | BMP | RAW | JPG füllt sie mit einer Farbe.
Welches Gestaltgesetz lässt uns unvollständige Formen ergänzen? | Gesetz der Geschlossenheit | Gesetz der Nähe | Gesetz der Ähnlichkeit | Gesetz der Bewegung | Das WWF-Logo nutzt genau das.
Wie nennt man eine Schrift mit kleinen Füßchen? | Serifenschrift | Groteskschrift | Schreibschrift | Pixelschrift | Times New Roman ist die bekannteste.
Welche Farbe ist die Komplementärfarbe zu Blau im RGB-Farbkreis? | Gelb | Grün | Rot | Violett | Zusammen ergeben sie Weiß.
Welche Zellen im Auge sehen Farben? | Zapfen | Stäbchen | Pupille | Iris | Die Stäbchen sehen nur hell und dunkel.
Wofür steht „ppi“ oder „dpi“? | Punkte pro Zoll | Preis pro Bild | Pixel pro Sekunde | Druck pro Inhalt | Für guten Druck nimmt man rund 300.
# MEDT 5
Was unterscheidet die Figur vom Grund in der Wahrnehmung? | Die Figur sticht hervor, der Grund tritt zurück | Der Grund ist immer hell | Die Figur ist immer groß | Der Grund hat Farbe | Bei der Rubinschen Vase kippt beides hin und her.
Welche optische Täuschung zeigt gleich lange Linien mit Pfeilspitzen? | Müller-Lyer-Täuschung | Hermann-Gitter | Rubinsche Vase | Penrose-Dreieck | Die Linie mit den Spitzen nach außen wirkt kürzer.
Bei welcher Täuschung sieht man graue Flecken an Kreuzungen, die gar nicht da sind? | Hermann-Gitter | Ponzo-Täuschung | Necker-Würfel | Kanizsa-Dreieck | Schaut man direkt hin, verschwinden sie.
Welches Gestaltgesetz lässt uns gekreuzte Linien als durchgehend sehen? | Gesetz der Kontinuität | Gesetz der Nähe | Gesetz der Prägnanz | Gesetz der Ähnlichkeit | Das Auge folgt am liebsten einer glatten Linie.
Wie heißt das Gestaltgesetz der guten, einfachen Form noch? | Gesetz der Prägnanz | Gesetz der Nähe | Gesetz der Tiefe | Gesetz der Farbe | Das Gehirn nimmt immer die einfachste Deutung.
Wie viele Farben kann ein RGB-Bild mit 8 Bit pro Kanal zeigen? | rund 16,7 Millionen | 256 | 65.536 | rund 1 Million | 256 hoch 3 ergibt 16.777.216.
# NWT 1
Wie heißt der Stecker an einem normalen Netzwerkkabel? | RJ45 | HDMI | USB-C | VGA | Im LAN steckt er in Router, Switch und PC.
Wofür steht LAN? | Local Area Network | Large Access Node | Long Air Network | Linked App Net | WLAN ist dasselbe ohne Kabel.
Mit welchem Befehl prüft man, ob ein Rechner im Netz antwortet? | ping | copy | dir | print | Benannt nach dem Geräusch vom U-Boot-Sonar.
Wie viele Schichten hat das OSI-Modell? | 7 | 4 | 5 | 8 | Ganz oben steht die Anwendungsschicht.
Welches Kabel überträgt Daten mit Licht? | Glasfaser | Koaxial | Twisted Pair | Seriell | Es ist unempfindlich gegen elektrische Störungen.
# SYTB 1
Wofür steht die Abkürzung CPU? | Central Processing Unit | Computer Power Unit | Core Program Utility | Central Program Upload | Der Hauptprozessor, das Rechenherz vom Computer.
Wofür steht RAM? | Random Access Memory | Read And Modify | Rapid Action Module | Run All Memory | Der Arbeitsspeicher vergisst alles, wenn der Strom weg ist.
Welche Dezimalzahl ist binär 1010? | 10 | 5 | 8 | 12 | 8 + 0 + 2 + 0.
Welcher Linux-Befehl zeigt den Inhalt eines Ordners? | ls | cd | pwd | cat | Mit -l sieht man auch die Rechte.
Mit welchem Befehl sieht man in Windows die eigene IP-Adresse? | ipconfig | ifconfig | netstat | hostname | Unter Linux heißt es „ip a“.
# ITSI 1
Wie nennt man Betrug mit gefälschten E-Mails? | Phishing | Fishing | Streaming | Hosting | Man soll dabei Passwörter „herausfischen“.
Welches Linux ist für Penetrationstests gemacht? | Kali | Ubuntu | Mint | Fedora | Die Werkzeuge dafür sind schon installiert.
Wie nennt man Schadsoftware, die Daten verschlüsselt und Geld verlangt? | Ransomware | Spyware | Adware | Rootkit | „Ransom“ heißt Lösegeld.
Was ist Zwei-Faktor-Authentifizierung? | Anmelden mit zwei verschiedenen Nachweisen | Zwei Passwörter hintereinander | Zwei Benutzerkonten | Zwei Firewalls | Zum Beispiel Passwort und Handy-Code.
# SEW 1
Welchen Index hat das erste Element eines Arrays in C++ oder JavaScript? | 0 | 1 | −1 | 10 | Darum ist das letzte Element immer Länge minus 1.
Mit welchem Schlüsselwort erzeugt man ein Objekt? | new | class | make | this | Dabei läuft der Konstruktor.
Was ist eine Klasse? | Ein Bauplan für Objekte | Ein fertiges Objekt | Eine Schleife | Eine Datei | Aus einer Klasse kann man beliebig viele Objekte machen.
Welcher Datentyp speichert nur wahr oder falsch? | bool | int | char | string | Benannt nach George Boole.
# MEDT 1
Welche Sprache gestaltet das Aussehen einer Webseite? | CSS | SQL | HTML | PHP | HTML baut die Struktur, CSS macht sie schön.
Mit welchem HTML-Tag macht man einen Link? | <a> | <link> | <href> | <p> | „href“ ist das Attribut mit der Adresse.
Welche drei Farben mischt ein Bildschirm? | Rot, Grün, Blau | Cyan, Magenta, Gelb | Rot, Gelb, Blau | Grün, Orange, Lila | Alle drei zusammen ergeben Weiß.
Was passiert mit einer Vektorgrafik beim Vergrößern? | Sie bleibt scharf | Sie wird pixelig | Sie wird dunkler | Sie wird kleiner gespeichert | Sie besteht aus Formeln statt aus Pixeln.
`;
/* HTL-Runden für das Schnapp-Duell, gleiches Format wie in schnapp.js */
const HTL_SCHNAPP = [
['SYTB','Welcher Speicher ist am schnellsten?',[['CPU-Register','unter 1 ns'],['L1-Cache','rund 1 ns'],['L3-Cache','rund 10 ns'],['RAM','rund 100 ns'],['SSD','rund 0,1 ms'],['Festplatte','rund 10 ms']]],
['NWT','Welches WLAN ist am neuesten?',[['Wi-Fi 7','2024'],['Wi-Fi 6','2019'],['Wi-Fi 5','2013'],['Wi-Fi 4','2009'],['802.11g','2003'],['802.11b','1999']]],
['NWT','Welches Netz hat den größten Platz für Geräte?',[['/8','16,7 Mio. Hosts'],['/16','65.534 Hosts'],['/22','1.022 Hosts'],['/24','254 Hosts'],['/27','30 Hosts'],['/30','2 Hosts']]],
['ITSI','Was ist am längsten?',[['SHA-512','512 Bit'],['SHA-384','384 Bit'],['SHA-256','256 Bit'],['SHA-1','160 Bit'],['MD5','128 Bit'],['CRC32','32 Bit']]],
['ITSI','Welches Passwort ist am sichersten?',[['Blauer!Traktor7tanztOft','23 Zeichen'],['kX9$vQ2!mZ','10 Zufallszeichen'],['Schnitzel2026','Wort und Jahr'],['Hallo123','Wort und Zahl'],['qwertz','Tastaturreihe'],['1234','überall Platz 1']]],
['SEW','Welche Laufzeit ist am schnellsten?',[['O(1)','immer gleich'],['O(log n)','Binärsuche'],['O(n)','einmal durchgehen'],['O(n log n)','gutes Sortieren'],['O(n²)','Bubblesort'],['O(2ⁿ)','explodiert']]],
['SEW','Welcher C#-Datentyp braucht am meisten Speicher?',[['decimal','16 Byte'],['double','8 Byte'],['int','4 Byte'],['char','2 Byte'],['byte','1 Byte'],['gar keiner','0 Byte']]],
['MEDT','Welche Auflösung hat die meisten Pixel?',[['8K','33 Mio.'],['4K','8,3 Mio.'],['WQHD','3,7 Mio.'],['Full HD','2,1 Mio.'],['HD','0,9 Mio.'],['VGA','0,3 Mio.']]],
['MEDT','Welches Bildformat ist am ältesten?',[['GIF','1987'],['JPEG','1992'],['PNG','1996'],['SVG','2001'],['WebP','2010'],['AVIF','2019']]],
['SYTB','Welches Windows ist am ältesten?',[['Windows 95','1995'],['Windows XP','2001'],['Windows Vista','2007'],['Windows 7','2009'],['Windows 10','2015'],['Windows 11','2021']]]
];
/* Greif zu! [Frage, [7 richtige], [5 falsche], Fach oder nichts] */
const GREIF = [
['Wer spielt bei den Avengers mit?',['Iron Man','Thor','Hulk','Black Widow','Hawkeye','Captain America','Ant-Man'],['Batman','Superman','Wolverine','Aquaman','Flash']],
['Welche Filme sind von Pixar?',['Toy Story','Cars','Oben','Ratatouille','Findet Nemo','WALL·E','Coco'],['Shrek','Ice Age','Madagascar','Minions','Vaiana']],
['Welche Figuren kommen in Harry Potter vor?',['Dobby','Hagrid','Snape','Draco Malfoy','Luna Lovegood','Dumbledore','Voldemort'],['Gandalf','Legolas','Aslan','Katniss','Yoda']],
['Wer war Kaiser oder Kaiserin in Österreich?',['Franz Joseph I.','Karl I.','Ferdinand I.','Franz I.','Sisi','Maria Ludovika','Zita'],['Napoleon','Friedrich der Große','Bismarck','Metternich','Ludwig XIV.']],
['Was gab es schon im alten Rom?',['Fußbodenheizung','Beton','Zeitungen','Latrinen','Wasserleitungen','Gladiatoren','Kolosseum'],['Kartoffeln','Tomaten','Schießpulver','Buchdruck','Steigbügel']],
['Was wurde vor 1900 erfunden?',['Telefon','Glühbirne','Fotografie','Dampflok','Fahrrad','Coca-Cola','Dynamit'],['Fernseher','Penicillin','Laser','Kugelschreiber','Radar']],
['Welche Tiere sind Säugetiere?',['Delfin','Fledermaus','Schnabeltier','Wal','Igel','Seehund','Känguru'],['Pinguin','Hai','Frosch','Schildkröte','Seepferdchen']],
['Was sind chemische Elemente?',['Eisen','Helium','Gold','Schwefel','Jod','Neon','Blei'],['Stahl','Wasser','Bronze','Messing','Ozon']],
['Welche Instrumente bläst man?',['Trompete','Klarinette','Saxofon','Tuba','Oboe','Querflöte','Posaune'],['Geige','Harfe','Xylofon','Cello','Zither']],
['Wer sind oder waren Mitglieder der Beatles oder von Queen?',['John Lennon','Paul McCartney','Ringo Starr','George Harrison','Freddie Mercury','Brian May','Roger Taylor'],['Mick Jagger','Keith Richards','David Bowie','Elton John','Phil Collins']],
['Welche Lieder sind von Metallica?',['One','Enter Sandman','Fuel','Nothing Else Matters','Battery','The Unforgiven','Seek & Destroy'],['Thunderstruck','Paranoid','Ace of Spades','Chop Suey!','Bohemian Rhapsody']],
['Was sind olympische Wintersportarten?',['Biathlon','Curling','Skeleton','Bob','Eishockey','Skispringen','Snowboard'],['Judo','Rudern','Klettern','Squash','Fechten']],
['Welche Spiele sind von Nintendo?',['Mario Kart','Zelda','Splatoon','Animal Crossing','Metroid','Donkey Kong','Super Smash Bros.'],['Sonic','Crash Bandicoot','Halo','God of War','Tomb Raider']],
['Welche Formel-1-Fahrer wurden Weltmeister?',['Max Verstappen','Lewis Hamilton','Niki Lauda','Sebastian Vettel','Kimi Räikkönen','Nico Rosberg','Jochen Rindt'],['Gerhard Berger','Juan Pablo Montoya','Daniel Ricciardo','Mick Schumacher','Alexander Wurz']],
['Welche Pokémon gibt es seit der ersten Generation?',['Pikachu','Glurak','Mewtu','Relaxo','Evoli','Gengar','Karpador'],['Lucario','Togepi','Garchomp','Rayquaza','Plinfa']],
['Was gibt es in Minecraft wirklich?',['Creeper','Enderdrache','Redstone','Lohe','Netherit','Axolotl','Amboss'],['Kupferdrache','Vampir','Laserschwert','Einhorn','Rubinschwert']],
['Was sind Linux-Befehle?',['ls','grep','chmod','mkdir','sudo','cat','touch'],['dir /w','ipconfig','cls','select','regedit'],'SYTB'],
['Was sind Netzwerkprotokolle?',['HTTP','DNS','DHCP','SSH','FTP','ICMP','SMTP'],['HTML','JPEG','USB','CPU','SQL'],'NWT'],
['Was sind Angriffe oder Schadsoftware?',['Phishing','Ransomware','DDoS','SQL-Injection','Trojaner','Wurm','Brute Force'],['Firewall','Backup','VPN','AES','Patch'],'ITSI'],
['Was sind Schlüsselwörter in C#?',['class','static','void','new','return','public','foreach'],['function','def','var_dump','cout','elif'],'SEW'],
['Was sind CSS-Eigenschaften?',['color','margin','padding','display','border','font-size','opacity'],['href','src','onclick','alt','title'],'MEDT']
];
