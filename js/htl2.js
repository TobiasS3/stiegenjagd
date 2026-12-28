/* Stiegenjagd – zweiter Teil HTL-Fragen, näher am Stoff der 3. Klasse und schwerer. Gleiches Format wie in htl.js */
const HTL_TEXT2 = `
# NWT 5
Welcher Cisco-Modus hat das Prompt „Switch#“? | Privileged EXEC | User EXEC | Global Configuration | Line Configuration | Im User-Modus steht statt dem # noch ein >.
Welches Prompt sieht man im Interface-Modus? | Switch(config-if)# | Switch(config)# | Switch(config-line)# | Switch(int)> | Hinein kommt man zum Beispiel mit „interface vlan 1“.
Welcher Befehl springt aus jedem Konfigurationsmodus direkt in den Privileged-Modus? | end | exit | quit | logout | Strg+Z macht dasselbe, exit geht nur eine Ebene zurück.
Mit welcher Tastenkombination bricht man am Cisco-Gerät eine hängende DNS-Suche ab? | Strg+Umschalt+6 | Strg+Alt+Entf | Strg+S | Strg+Umschalt+9 | Verhindern kann man sie mit „no ip domain-lookup“.
Wo speichert ein Cisco-Gerät die startup-config? | NVRAM | RAM | ROM | Flash | Der NVRAM behält seinen Inhalt auch ohne Strom.
Wo liegt das Betriebssystem IOS auf einem Cisco-Gerät? | Flash | NVRAM | RAM | ROM | Beim Start wird es in den RAM geladen.
Welcher Befehl löscht die gespeicherte Startkonfiguration? | erase startup-config | delete running-config | no startup-config | clear config all | Danach noch „reload“, dann ist das Gerät wieder leer.
Welcher Befehl schützt den Privileged-Modus mit einem gehashten Passwort? | enable secret | enable password | line password | login local | enable password steht im Klartext in der Konfiguration.
Welchen Befehl braucht eine Line nach „password“, damit das Passwort auch abgefragt wird? | login | enable | activate | no shutdown | Ohne login ist das gesetzte Passwort wirkungslos.
Welcher Befehl gibt einem Layer-2-Switch sein Standard-Gateway? | ip default-gateway | ip route gateway | set gateway | default-router | Ohne Gateway erreicht man ihn nur aus dem eigenen Netz.
Wofür ist „line console 0“ zuständig? | Konsolenkabel | SSH | Telnet | Webbrowser | Für SSH und Telnet sind die vty-Lines da.
Wofür steht QoS? | Quality of Service | Quantity of Signals | Queue of Switches | Quick Operating System | Sprache und Video bekommen damit Vorrang.
Wie heißt die Eigenschaft eines Netzes, ohne Umbau mitwachsen zu können? | Skalierbarkeit | Fehlertoleranz | Quality of Service | Vertraulichkeit | Eines der vier Merkmale zuverlässiger Netze.
Was ist ein Extranet? | Firmennetz mit Zugang für Partner | Das offene Internet | Netz nur für die eigenen Mitarbeiter | Reservenetz für Notfälle | Nur für eigene Mitarbeiter wäre es ein Intranet.
Wie heißt ein Netz, das Daten, Sprache und Video gemeinsam überträgt? | Konvergiertes Netz | Hybrides Netz | Paralleles Netz | Virtuelles Netz | Früher gab es für Telefon und Daten eigene Leitungen.
Wie nennt man eine Übertragung an eine ausgewählte Gruppe von Geräten? | Multicast | Unicast | Broadcast | Simplex | Unicast geht an einen, Broadcast an alle.
Auf welcher OSI-Schicht werden Daten umgewandelt, komprimiert und verschlüsselt? | Darstellungsschicht | Sitzungsschicht | Transportschicht | Sicherungsschicht | Das ist Schicht 6.
Welche Adresse ändert sich ohne NAT bei jedem Router auf dem Weg? | Ziel-MAC-Adresse | Ziel-IP-Adresse | Quell-IP-Adresse | Ziel-Port | Die IP-Adressen bleiben vom Start bis zum Ziel gleich.
Wie viele OSI-Schichten fasst TCP/IP in seiner Anwendungsschicht zusammen? | 3 | 2 | 1 | 4 | Es sind die Schichten 5, 6 und 7.
Welche Organisation macht Standards wie 802.3 und 802.11? | IEEE | IETF | ICANN | IANA | Die IETF schreibt die RFCs, etwa für TCP und IP.
Wofür steht UTP bei Netzwerkkabeln? | Unshielded Twisted Pair | Universal Transfer Protocol | United Telecom Port | Unified Twisted Plug | Mit Schirmung heißt es STP.
Wie lang darf ein Kupfer-Netzwerkkabel (Ethernet) höchstens sein? | 100 Meter | 50 Meter | 185 Meter | 500 Meter | Danach braucht man einen Switch oder Glasfaser.
Wie heißt die Störung durch das Signal im benachbarten Adernpaar? | Crosstalk | Attenuation | Jitter | Latenz | Das Verdrillen der Adern hilft dagegen.
Wie nennt man das Schwächerwerden eines Signals entlang der Leitung? | Dämpfung | Übersprechen | Kollision | Jitter | Auf Englisch „attenuation“.
Welche Glasfaser nimmt man für sehr weite Strecken? | Singlemode | Multimode | Twisted Pair | Koaxial | Ihr Kern ist nur rund 9 Mikrometer dick.
Was misst der Durchsatz (Throughput) in einem Netz? | Wirklich übertragene Bits pro Zeit | Höchste mögliche Datenrate | Verzögerung beim Senden | Anzahl der Geräte | Die höchste mögliche Datenrate heißt Bandbreite.
Wie heißt der Durchsatz ohne den ganzen Protokoll-Overhead? | Goodput | Bandbreite | Latenz | Payload | Also nur die Daten, die man wirklich haben will.
Wie ist ein Crossover-Kabel belegt? | Ein Ende T568A, eines T568B | Beide Enden T568A | Beide Enden T568B | Nur vier Adern verbunden | Heute gleichen die Ports das mit Auto-MDIX selbst aus.
Mit welchem Kabel verbindet man einen PC mit dem Cisco-Konsolenport? | Rollover | Crossover | Straight-Through | Koaxial | Die Belegung ist an einem Ende genau umgedreht.
Welche Kabelkategorie schafft 10 Gbit/s über volle 100 Meter? | Cat 6a | Cat 5e | Cat 6 | Cat 5 | Cat 6 schafft das nur bis rund 55 Meter.
Welcher Befehl zeigt die gelernten MAC-Adressen eines Switches? | show mac address-table | show arp cache | show ip route | show vlan brief | Dort steht, welche MAC an welchem Port hängt.
Was macht ein Switch mit einem Frame, dessen Ziel-MAC er nicht kennt? | An alle anderen Ports schicken | Sofort verwerfen | An den Absender zurückschicken | Den Router fragen | Das nennt man Flooding.
Welche Subnetzmaske gehört zu /26? | 255.255.255.192 | 255.255.255.224 | 255.255.255.128 | 255.255.255.240 | 128 plus 64 ergibt 192.
Welche Broadcast-Adresse hat das Netz 192.168.5.0/24? | 192.168.5.255 | 192.168.5.0 | 192.168.5.254 | 255.255.255.0 | Die .0 am Ende ist die Netzadresse.
Welche Adresse gibt sich ein Windows-PC selbst, wenn kein DHCP antwortet? | 169.254.x.x | 127.0.0.1 | 192.168.0.x | 10.0.0.x | Das heißt APIPA. Ins Internet kommt man damit nicht.
Wofür steht SOHO bei Netzwerken? | Small Office, Home Office | Secure Online Host | Single Office, High Output | System of Hosts Online | Gemeint sind kleine Netze daheim oder im Büro.
# SYTB 5
Was macht das Steuerwerk der CPU? | Befehle holen und entschlüsseln | Zahlen addieren | Dateien speichern | Den Bildschirm ansteuern | Gerechnet wird im Rechenwerk, der ALU.
In welchem Register steht der Befehl, der gerade ausgeführt wird? | Befehlsregister | Befehlszähler | Akkumulator | Stackpointer | Der Befehlszähler zeigt schon auf den nächsten.
Welcher Bus läuft nur in eine Richtung, nämlich weg von der CPU? | Adressbus | Datenbus | Steuerbus | USB | Der Datenbus geht in beide Richtungen.
Wie viel Speicher kann man mit 32 Adressleitungen ansprechen? | 4 GB | 2 GB | 16 GB | 32 GB | 2 hoch 32 Byte sind rund 4 Milliarden.
Welche Architektur trennt Befehls- und Datenspeicher? | Harvard | Von Neumann | CISC | Cambridge | Viele Mikrocontroller arbeiten so.
Womit meldet ein Gerät der CPU, dass etwas passiert ist? | Mit einem Interrupt | Mit einem Deadlock | Mit einem Reboot | Mit einem Thread | Die CPU unterbricht dann kurz ihre Arbeit.
Wie heißt es, wenn das System Speicher auf die Festplatte auslagert? | Swapping | Caching | Spooling | Mapping | Das ist viel langsamer als echter RAM.
Was teilen sich alle Threads eines Prozesses? | Den Speicherbereich | Den Stack | Die Register | Den Befehlszähler | Darum müssen sie aufeinander aufpassen.
Welches Scheduling gibt jedem Prozess reihum gleich viel Zeit? | Round Robin | First Come, First Served | Shortest Job First | Prioritätssteuerung | Die Zeitscheibe dauert nur ein paar Millisekunden.
In welchem Zustand ist ein Prozess, der auf eine Eingabe wartet? | Blockiert | Bereit | Rechnend | Beendet | Kommt die Eingabe, wird er wieder „bereit“.
Worüber bittet ein Programm den Kernel um etwas, etwa eine Datei zu öffnen? | System Call | Desktop | Bootloader | Task-Manager | Dabei wechselt die CPU in den Kernel-Modus.
Welcher Linux-Befehl zeigt laufende Prozesse live an? | top | ps | ls | df | ps zeigt nur eine Momentaufnahme.
Welches Signal schickt „kill -9“ an einen Prozess? | SIGKILL | SIGTERM | SIGSTOP | SIGHUP | Der Prozess kann es nicht abfangen.
Was steht in einem Bash-Skript in $? | Exit-Code vom letzten Befehl | Anzahl der Argumente | Eigene Prozessnummer | Name des Skripts | 0 heißt, der Befehl hat geklappt.
Was steht in einem Bash-Skript in $#? | Anzahl der Argumente | Alle Argumente | Erstes Argument | Letzter Exit-Code | Alle auf einmal bekommt man mit $@.
Welcher Exit-Code heißt unter Linux „alles gut gegangen“? | 0 | 1 | 200 | 255 | Jede andere Zahl bedeutet einen Fehler.
Wie prüft man in Bash bei Zahlen auf „größer als“? | -gt | -lt | -eq | -ge | -gt steht für „greater than“.
Was prüft [ -d "$1" ] in einem Bash-Skript? | Ob $1 ein Ordner ist | Ob $1 leer ist | Ob $1 eine Zahl ist | Ob $1 gelöscht wurde | Für normale Dateien nimmt man -f.
Womit endet ein if-Block in Bash? | fi | endif | done | esac | done schließt Schleifen, esac ein case.
Wie heißt es, wenn die Ausgabe eines Befehls direkt in den nächsten läuft? | Pipe | Redirect | Alias | Job | Das Zeichen dafür ist der senkrechte Strich.
Was macht >> in der Linux-Shell? | An eine Datei anhängen | Eine Datei überschreiben | Eine Datei einlesen | Zwei Dateien vergleichen | Ein einzelnes > würde den alten Inhalt löschen.
Welcher Befehl zählt die Zeilen einer Datei? | wc -l | ls -l | cat -n | cut -l | wc heißt „word count“.
Welche Zahl gehört zu den Rechten rw-r--r--? | 644 | 755 | 640 | 664 | 6 ist lesen und schreiben, 4 nur lesen.
Was erlaubt das x bei den Rechten eines Ordners? | Hineinwechseln | Löschen | Umbenennen | Verstecken | Bei Dateien heißt x ausführen.
In welcher Datei stehen unter Linux die Benutzerkonten? | /etc/passwd | /etc/shadow | /etc/hosts | /home/users | Die Passwort-Hashes liegen in /etc/shadow.
Womit verteilt man in einer Windows-Domäne Einstellungen an alle PCs? | Gruppenrichtlinien | Freigaben | Batch-Dateien | Laufwerksbuchstaben | Kurz GPO, vom englischen „Group Policy Object“.
Worin ordnet man Benutzer und Computer im Active Directory? | Organisationseinheiten | Partitionen | Subnetze | Bibliotheken | Kurz OU, vom englischen „Organizational Unit“.
Ohne welchen Dienst findet man in einer Active-Directory-Domäne den Domain Controller nicht? | DNS | FTP | SMTP | HTTP | Darum trägt man am Client den DC als DNS-Server ein.
Welches Windows-Dateisystem kennt Berechtigungen pro Datei? | NTFS | FAT32 | exFAT | FAT16 | FAT32 kann außerdem keine Dateien über 4 GB.
Welcher Windows-Befehl holt Gruppenrichtlinien sofort neu? | gpupdate /force | ipconfig /renew | sfc /scannow | net start | Sonst dauert es bis zu zwei Stunden.
Was gilt übers Netz, wenn Freigabe- und NTFS-Rechte verschieden sind? | Das strengere Recht | Immer das NTFS-Recht | Immer das Freigabe-Recht | Das großzügigere Recht | Darum gibt man oft bei der Freigabe viel und regelt alles mit NTFS.
Welche Zahl ist binär 1101 0110? | 214 | 198 | 230 | 212 | 128 + 64 + 16 + 4 + 2.
Wie viele Platten dürfen bei RAID 6 gleichzeitig ausfallen? | 2 | 1 | 3 | 0 | RAID 5 verkraftet nur eine.
Wie schreibt man 200 hexadezimal? | C8 | B8 | D0 | C4 | 12 mal 16 plus 8.
# ITSI 5
Welche Nmap-Option erkennt die Versionen der Dienste? | -sV | -sn | -p | -O | -O versucht das Betriebssystem zu erraten.
Was macht „nmap -sn“? | Nur schauen, wer im Netz lebt | Alle 65.535 Ports scannen | Versionen erkennen | Passwörter raten | Man nennt das Ping-Scan, Ports werden dabei nicht geprüft.
Mit welchem Benutzer und Passwort meldet man sich bei Metasploitable 2 an? | msfadmin / msfadmin | kali / kali | root / toor | admin / 1234 | kali / kali gehört zu Kali Linux.
Welcher FTP-Dienst auf Metasploitable 2 ist für seine Hintertür bekannt? | vsftpd 2.3.4 | FileZilla | ProFTPD 1.3 | OpenSSH | 2011 stand kurz eine manipulierte Version zum Download.
Wie heißt der Teil eines Angriffs, der nach dem Exploit am Ziel läuft? | Payload | Patch | Proxy | Parser | Der Exploit ist der Türöffner, die Payload die Fracht.
Wie viele Hexadezimalzeichen hat ein MD5-Hash? | 32 | 64 | 40 | 16 | 128 Bit geteilt durch 4 Bit pro Zeichen.
Welcher Hash ist genau 40 Hexadezimalzeichen lang? | SHA-1 | MD5 | SHA-256 | SHA-512 | 160 Bit geteilt durch 4.
Mit welchem Zeichen füllt Base64 am Ende auf? | = | # | % | * | Daran erkennt man Base64 oft sofort.
Um wie viel wird ein Text durch Base64 länger? | Um rund ein Drittel | Auf das Doppelte | Um ein Zehntel | Gar nicht | Aus 3 Byte werden 4 Zeichen.
Was kommt heraus, wenn man ROT13 zweimal anwendet? | Der Originaltext | Ein sicherer Text | Nur Großbuchstaben | Ein Hash | 13 und 13 sind 26, also einmal ums Alphabet.
Welche Verschlüsselung verschiebt jeden Buchstaben um gleich viele Stellen? | Caesar | Vigenère | Enigma | RSA | Mit 25 Versuchen hat man sie geknackt.
Wie heißt es, wenn zwei verschiedene Eingaben denselben Hash ergeben? | Kollision | Salt | Signatur | Redundanz | Bei MD5 kann man das gezielt herbeiführen.
Womit erstellt man eine digitale Signatur? | Eigener privater Schlüssel | Eigener öffentlicher Schlüssel | Fremder privater Schlüssel | Gemeinsames Passwort | Prüfen kann sie dann jeder mit dem öffentlichen.
Wie nennt man Passwort-Raten mit einer fertigen Wortliste? | Wörterbuchangriff | Brute Force | Rainbow Table | Keylogging | Brute Force probiert wirklich alle Kombinationen.
Wie heißt die bekannte Passwortliste mit rund 14 Millionen Einträgen? | rockyou.txt | password.db | kali.lst | hackme.txt | Sie stammt aus einem Datenleck von 2009.
Womit findet man heraus, wo ein Foto im Netz noch vorkommt? | Rückwärts-Bildersuche | Whois | Traceroute | Portscan | Beim Verorten von Bildern ist das der erste Schritt.
In welchen Bilddaten kann der Aufnahmeort eines Fotos stecken? | EXIF | HTML | RGB | DPI | Viele soziale Netzwerke löschen sie beim Hochladen.
Wofür steht IMINT? | Imagery Intelligence | Internet Mining Tool | Image Interface | Internal Integrity | Also Informationen, die man aus Bildern gewinnt.
Wie heißt ein Angriff, bei dem man sich unbemerkt zwischen zwei Partner schaltet? | Man-in-the-Middle | Denial of Service | Social Engineering | Brute Force | Verschlüsselung mit geprüften Zertifikaten schützt davor.
Was ist eine Zero-Day-Lücke? | Lücke, für die es noch keinen Patch gibt | Lücke, die 24 Stunden alt ist | Virus ohne Namen | Abgelaufenes Zertifikat | Der Hersteller hatte null Tage Zeit zum Reagieren.
Wie heißt Phishing, das genau auf eine Person zugeschnitten ist? | Spear-Phishing | Smishing | Vishing | Spamming | Smishing kommt per SMS, Vishing per Anruf.
Welcher Angriff täuscht im LAN falsche MAC-Zuordnungen vor? | ARP-Spoofing | SQL-Injection | Phishing | Tailgating | Der Verkehr läuft dann über den Angreifer.
Welches Schutzziel stärkt ein Backup am meisten? | Verfügbarkeit | Vertraulichkeit | Anonymität | Authentizität | Es ist das A in CIA.
Welches Schutzziel prüft man mit dem Hash einer Datei? | Integrität | Vertraulichkeit | Verfügbarkeit | Anonymität | Ändert sich nur ein Bit, ist der Hash komplett anders.
Wie groß ist ein Block bei AES? | 128 Bit | 256 Bit | 64 Bit | 512 Bit | Der Schlüssel darf 128, 192 oder 256 Bit haben.
Welcher Angriff führt fremdes JavaScript im Browser des Opfers aus? | Cross-Site-Scripting | SQL-Injection | ARP-Spoofing | Brute Force | Abgekürzt XSS.
Auf welchem Port läuft die Windows-Dateifreigabe (SMB)? | 445 | 443 | 3389 | 21 | Über SMB verbreitete sich 2017 auch WannaCry.
Auf welchem Port läuft Remotedesktop (RDP)? | 3389 | 445 | 22 | 8080 | Den lässt man nie offen im Internet stehen.
Wo liegen unter Linux die Passwort-Hashes? | /etc/shadow | /etc/passwd | /var/log | /root/hash | Lesen darf die Datei nur root.
Womit einigen sich zwei Partner über eine offene Leitung auf einen Schlüssel? | Diffie-Hellman | Base64 | Caesar | MD5 | Zuhörer können das Geheimnis nicht berechnen.
# SEW 5
Was gibt Console.WriteLine(int.Parse("12") + 3) aus? | 15 | 123 | 12 | Eine Fehlermeldung | Parse macht aus dem Text eine echte Zahl.
Was ergibt "12" + 3 in C#? | "123" | 15 | "15" | Einen Compilerfehler | Mit einem String wird das Plus zum Aneinanderhängen.
Was liefert "a;b;c".Split(';').Length? | 3 | 2 | 5 | 1 | Split liefert ein Array mit a, b und c.
Was liefert "HTL Braunau".Length? | 11 | 10 | 12 | 9 | Das Leerzeichen zählt mit.
Was liefert "Stiege".Substring(1, 3)? | "tie" | "Sti" | "ieg" | "tieg" | Ab Index 1 genau 3 Zeichen.
Was liefert "Hallo".IndexOf('l')? | 2 | 3 | 4 | 1 | Gezählt wird ab 0, gefunden wird das erste l.
Was liefert IndexOf in C#, wenn das Zeichen gar nicht vorkommt? | −1 | 0 | null | Eine Exception | 0 geht nicht, das wäre ja die erste Stelle.
Was passiert bei int.Parse("abc")? | FormatException | Ergebnis ist 0 | Ergebnis ist null | Compilerfehler | Mit TryParse vermeidet man den Absturz.
Welche C#-Methode wandelt Text in eine Zahl um, ohne abzustürzen? | TryParse | Parse | ToString | Split | Sie gibt true oder false zurück.
Wie setzt man in C# eine Variable direkt in einen Text ein? | $"Hallo {name}" | "Hallo $name" | "Hallo %name" | "Hallo {{name}}" | Das heißt String-Interpolation.
Was macht „Punkt b = a;“, wenn Punkt eine Klasse ist? | Beide zeigen auf dasselbe Objekt | b wird eine Kopie | a ist danach null | Es gibt einen Compilerfehler | Ändert man b, ändert sich darum auch a.
Welche Exception kommt, wenn man eine Methode auf null aufruft? | NullReferenceException | IndexOutOfRangeException | FormatException | OverflowException | Meistens hat man das new vergessen.
Was passiert mit dem Standardkonstruktor, wenn man einen mit Parametern schreibt? | Er verschwindet | Er bleibt immer da | Er wird static | Er läuft zuerst | Braucht man ihn trotzdem, muss man ihn selbst schreiben.
Wie ruft ein C#-Konstruktor einen anderen derselben Klasse auf? | : this(…) | : base(…) | super(…) | new this(…) | base ruft den Konstruktor der Oberklasse.
Wie oft gibt es ein static-Feld, wenn man 10 Objekte erzeugt? | 1-mal | 10-mal | 11-mal | Gar nicht | Es gehört zur Klasse, darum eignet es sich als Zähler.
Worauf kann eine static-Methode nicht direkt zugreifen? | Auf normale Felder | Auf static-Felder | Auf ihre Parameter | Auf lokale Variablen | Sie weiß ja nicht, um welches Objekt es geht.
Welchen Wert hat ein int-Feld in C#, wenn man nichts zuweist? | 0 | null | −1 | Zufällig | Bei bool ist es false, bei string null.
Was gibt „int i = 5; Console.Write(i++);“ aus? | 5 | 6 | 4 | 55 | Erst wird ausgegeben, dann erhöht. ++i würde 6 zeigen.
Was ergibt 10 / 4 * 2.0 in C#? | 4 | 5 | 2,5 | 20 | 10 / 4 ist mit ganzen Zahlen nur 2.
Wie oft läuft for (int i = 2; i < 10; i += 3)? | 3-mal | 2-mal | 4-mal | 8-mal | Mit i gleich 2, 5 und 8.
Was bedeutet Kapselung bei Klassen? | Felder privat, Zugriff über Methoden | Alles steht in einer einzigen Datei | Jede Klasse hat nur ein Feld | Es gibt keinen Konstruktor | So kann niemand von außen Unsinn hineinschreiben.
Mit welchem Wort ersetzt man in C# eine geerbte Methode? | override | overload | replace | static | Genau das macht man bei ToString.
Was zeigt das „Apfelmännchen“? | Die Mandelbrot-Menge | Die Fibonacci-Folge | Eine Sinuskurve | Alle Primzahlen | Gerechnet wird mit komplexen Zahlen.
Welcher ist der letzte gültige Index bei new int[5]? | 4 | 5 | 6 | 1 | Bei Index 5 kommt eine IndexOutOfRangeException.
Was liefert typeof [] in JavaScript? | "object" | "array" | "list" | "undefined" | Ob es ein Array ist, prüft man mit Array.isArray.
Was ergibt "5" - 3 in JavaScript? | 2 | "53" | NaN | "2" | Beim Minus wird der Text zur Zahl, beim Plus nicht.
Welches JavaScript-Wort verbietet, eine Variable neu zuzuweisen? | const | let | var | static | let darf man später ändern.
Was bedeutet das & in „void f(int &x)“ in C++? | Übergabe als Referenz | Übergabe als Kopie | Logisches UND | Speicher freigeben | Ändert die Funktion x, ändert sich das Original.
Welchen Datentyp liefert prompt() in JavaScript nach einer Eingabe? | String | Number | Boolean | Array | Zum Rechnen wandelt man ihn mit Number() um.
Womit stoppt man in JavaScript einen Timer von setInterval? | clearInterval | stopInterval | endTimer | removeInterval | Dafür muss man sich die ID vom Timer merken.
Welche Array-Methode hängt in JavaScript hinten etwas an? | push | pop | shift | unshift | pop nimmt das letzte Element wieder weg.
Was heißt es, wenn zwei Methoden gleich heißen, aber andere Parameter haben? | Überladen | Überschreiben | Vererben | Kapseln | Auf Englisch „overloading“.
# MEDT 5
Was sieht man beim Kanizsa-Dreieck, obwohl es gar nicht gezeichnet ist? | Ein helles Dreieck | Eine graue Kugel | Ein Gesicht | Eine Treppe | Das Gehirn ergänzt die fehlenden Kanten.
Bei welcher Täuschung wirken zwei gleiche Balken auf Bahnschienen verschieden lang? | Ponzo-Täuschung | Zöllner-Täuschung | Hermann-Gitter | Rubinsche Vase | Der obere wirkt weiter weg und darum größer.
Bei welcher Täuschung wirkt ein Kreis zwischen großen Kreisen kleiner, als er ist? | Ebbinghaus-Täuschung | Ponzo-Täuschung | Necker-Würfel | Zöllner-Täuschung | Zwischen kleinen Kreisen wirkt er dafür größer.
Was kippt beim Necker-Würfel hin und her? | Die räumliche Lage | Die Farbe | Die Helligkeit | Die Anzahl der Ecken | Man sieht ihn einmal von oben und einmal von unten.
Wie heißt das unmögliche Dreieck, das man nie bauen könnte? | Penrose-Dreieck | Kanizsa-Dreieck | Necker-Dreieck | Rubin-Dreieck | Der Künstler Escher hat solche Figuren berühmt gemacht.
Bei welcher Täuschung wirken parallele Linien durch kurze Querstriche schief? | Zöllner-Täuschung | Ebbinghaus-Täuschung | Hermann-Gitter | Kanizsa-Dreieck | Mit dem Lineal sieht man, dass sie gerade sind.
Welches Gestaltgesetz wirkt, wenn sich Elemente gemeinsam bewegen? | Gesetz des gemeinsamen Schicksals | Gesetz der Nähe | Gesetz der Prägnanz | Gesetz der Symmetrie | Ein Vogelschwarm wirkt darum wie ein Ganzes.
Welches Gestaltgesetz nutzt man, wenn man Elemente in einen Rahmen setzt? | Gesetz der gemeinsamen Region | Gesetz der Ähnlichkeit | Gesetz der Kontinuität | Gesetz der Prägnanz | Karten und Kästen auf Webseiten arbeiten so.
Welches Gestaltgesetz wirkt, wenn eine Linie zwei Punkte verbindet? | Gesetz der Verbundenheit | Gesetz der Nähe | Gesetz der Symmetrie | Gesetz der Geschlossenheit | Es ist oft stärker als Nähe oder gleiche Farbe.
Wofür sind die Stäbchen im Auge da? | Sehen bei wenig Licht | Farben unterscheiden | Scharfstellen | Augen befeuchten | In der Nacht sind darum alle Katzen grau.
Welcher Teil des Auges regelt, wie viel Licht hineinkommt? | Iris | Linse | Netzhaut | Hornhaut | Bei der Kamera macht das die Blende.
Wo auf der Netzhaut sieht man am schärfsten? | Im gelben Fleck | Im blinden Fleck | Ganz am Rand | Beim Sehnerv | Dort sitzen die Zapfen besonders dicht.
Warum hat das Auge einen blinden Fleck? | Dort tritt der Sehnerv aus | Dort ist die Linse trüb | Dort ist die Pupille | Dort sind nur Zapfen | Das Gehirn füllt die Lücke unbemerkt auf.
Welcher Teil des Auges stellt auf nah und fern scharf? | Linse | Iris | Netzhaut | Pupille | Das heißt Akkommodation.
Welche Farbmischung benutzt ein Drucker? | Subtraktive | Additive | Relative | Negative | Je mehr Farbe, desto dunkler wird es.
Was ergeben Rot und Grün zusammen auf einem Bildschirm? | Gelb | Braun | Orange | Violett | Das ist additive Mischung, bei Wasserfarben wird es braun.
Welche Farbe hat der Hexwert #FF00FF? | Magenta | Cyan | Gelb | Orange | Voll Rot und voll Blau, kein Grün.
Welche Farbe hat der Hexwert #00FFFF? | Cyan | Magenta | Gelb | Dunkelblau | Voll Grün und voll Blau, kein Rot.
Was liegt im CSS-Box-Modell zwischen Inhalt und Rahmen? | padding | margin | outline | gap | margin ist der Abstand außerhalb vom Rahmen.
Welcher CSS-Selektor wählt das Element mit id="kopf"? | #kopf | .kopf | *kopf | @kopf | Der Punkt steht für Klassen.
Womit ordnet man in CSS Elemente flexibel in einer Reihe an? | display: flex | position: fixed | overflow: auto | display: block | Mit justify-content verteilt man dann den Platz.
Welches Attribut beschreibt ein Bild für Screenreader? | alt | src | href | rel | Es erscheint auch, wenn das Bild nicht lädt.
Welcher Kontrast entsteht durch Farben, die sich im Farbkreis gegenüberliegen? | Komplementärkontrast | Hell-Dunkel-Kontrast | Kalt-Warm-Kontrast | Qualitätskontrast | Zum Beispiel Blau und Orange auf vielen Filmplakaten.
In wie viele Felder teilt die Drittelregel ein Bild? | 9 | 3 | 6 | 12 | Wichtiges setzt man auf die Schnittpunkte der Linien.
Welches Verhältnis hat der Goldene Schnitt ungefähr? | 1 : 1,618 | 1 : 1,414 | 1 : 1,333 | 1 : 2 | 1 : 1,414 hat ein A4-Blatt.
Welche Blende lässt am meisten Licht in die Kamera? | f/1,8 | f/4 | f/8 | f/22 | Kleine Zahl heißt große Öffnung und unscharfer Hintergrund.
Was bewirkt ein hoher ISO-Wert beim Fotografieren? | Helleres Bild, mehr Rauschen | Dunkleres Bild, mehr Schärfe | Mehr Farben | Weniger Speicherplatz | Darum erhöht man ihn nur, wenn es dunkel ist.
Welches Bildformat wirft beim Speichern Bilddaten weg? | JPEG | PNG | BMP | SVG | Bei jedem neuen Speichern wird es ein bisschen schlechter.
Mit wie vielen Bildern pro Sekunde laufen Kinofilme meistens? | 24 | 50 | 12 | 60 | Ab ungefähr 16 Bildern sieht man eine Bewegung.
Wie heißt es, wenn man nur bemerkt, worauf man gerade achtet? | Selektive Wahrnehmung | Periphere Wahrnehmung | Additive Wahrnehmung | Räumliches Sehen | Den Gorilla im Basketball-Video übersehen darum viele.
Wie viel Prozent der Informationen nehmen wir ungefähr mit den Augen auf? | 80 | 50 | 30 | 99 | Darum ist Gestaltung so wichtig.
# NWT 3
Welches Protokoll ist die sichere Alternative zu Telnet? | SSH | FTP | SNMP | HTTP | Telnet schickt auch das Passwort im Klartext.
Welches Gerät verbindet verschiedene Netze miteinander? | Router | Switch | Hub | Patchpanel | Er entscheidet anhand der IP-Adresse.
# MEDT 3
Welche Farbe hat der Hexwert #00FF00? | Grün | Rot | Blau | Gelb | Die Reihenfolge ist Rot, Grün, Blau.
Welches HTML-Element ist die wichtigste Überschrift? | <h1> | <h6> | <head> | <title> | Sie soll pro Seite nur einmal vorkommen.
# SYTE 3
Welche Einheit hat der elektrische Widerstand? | Ohm | Volt | Ampere | Watt | Das Zeichen dafür ist der griechische Buchstabe Omega.
Wie lautet das Ohmsche Gesetz? | U = R · I | U = R / I | U = P · I | U = I / R | Spannung ist Widerstand mal Strom.
Welches Bauteil speichert elektrische Ladung? | Kondensator | Widerstand | Diode | Transistor | Seine Kapazität misst man in Farad.
Welches Bauteil lässt Strom nur in eine Richtung durch? | Diode | Spule | Widerstand | Sicherung | Der Strich am Gehäuse zeigt die Kathode.
Wofür steht LED? | Light Emitting Diode | Low Energy Device | Light Electric Display | Linear Energy Diode | Das längere Bein ist der Pluspol.
Welches Gatter liefert nur dann 1, wenn beide Eingänge 1 sind? | AND | OR | XOR | NOR | Beim OR reicht schon ein Eingang.
Welche Arduino-Funktion läuft beim Start genau einmal? | setup | loop | main | begin | Danach läuft loop immer wieder.
Womit legt man beim Arduino fest, ob ein Pin Ein- oder Ausgang ist? | pinMode | digitalWrite | analogRead | setPin | Zum Beispiel pinMode(13, OUTPUT).
Welche Spannung liefert ein normaler USB-Anschluss? | 5 Volt | 12 Volt | 3,3 Volt | 9 Volt | Genau damit läuft auch ein Arduino Uno.
Welche Farbe hat der Schutzleiter? | Grün-Gelb | Blau | Braun | Schwarz | Blau ist der Neutralleiter.
Welche Frequenz hat unser Stromnetz? | 50 Hertz | 60 Hertz | 100 Hertz | 230 Hertz | In den USA sind es 60 Hertz.
# SYTE 5
Warum braucht eine LED einen Vorwiderstand? | Er begrenzt den Strom | Er macht sie heller | Er speichert Energie | Er dreht die Polung um | Ohne ihn brennt sie meistens sofort durch.
Welcher Vorwiderstand passt für eine 2-V-LED mit 20 mA an 5 V? | 150 Ohm | 250 Ohm | 15 Ohm | 1000 Ohm | 3 Volt bleiben übrig, geteilt durch 0,02 Ampere.
Wie groß ist der Gesamtwiderstand von zwei 100-Ohm-Widerständen parallel? | 50 Ohm | 200 Ohm | 100 Ohm | 25 Ohm | In Reihe wären es 200 Ohm.
Was ist in einer Reihenschaltung überall gleich groß? | Der Strom | Die Spannung | Der Widerstand | Die Leistung | Bei der Parallelschaltung ist es die Spannung.
Wie viel Leistung hat ein Gerät mit 12 Volt und 2 Ampere? | 24 Watt | 6 Watt | 14 Watt | 48 Watt | Leistung ist Spannung mal Strom.
Welchen Wert hat ein Widerstand mit den Ringen Braun, Schwarz, Rot? | 1 kΩ | 100 Ω | 10 kΩ | 210 Ω | 1 und 0, dann zwei Nullen dazu.
Welchen Wert hat ein Widerstand mit den Ringen Gelb, Violett, Braun? | 470 Ω | 47 Ω | 4,7 kΩ | 740 Ω | Gelb ist 4, Violett 7, Braun heißt eine Null.
Was bedeutet der goldene Ring am Ende eines Widerstands? | 5 % Toleranz | 1 % Toleranz | Hohe Leistung | Er ist vergoldet | Ein silberner Ring steht für 10 Prozent.
Über welchen Anschluss steuert man einen Bipolartransistor? | Basis | Kollektor | Emitter | Drain | Ein kleiner Basisstrom schaltet einen großen Strom.
Wie heißt der Steueranschluss bei einem MOSFET? | Gate | Basis | Source | Anode | Er braucht nur Spannung und fast keinen Strom.
Wie viel Spannung fällt an einer normalen Siliziumdiode ungefähr ab? | 0,7 Volt | 5 Volt | 0,07 Volt | 2,5 Volt | Bei Schottky-Dioden sind es nur rund 0,3 Volt.
In welcher Einheit misst man die Induktivität einer Spule? | Henry | Farad | Tesla | Siemens | Farad gehört zum Kondensator.
Was sagt die Knotenregel von Kirchhoff? | Zufluss und Abfluss sind gleich | Alle Spannungen sind gleich | Strom fließt im Kreis | Widerstände addieren sich | Es geht dabei um die Ströme an einer Verzweigung.
Was liefert ein Spannungsteiler aus zwei gleichen Widerständen an 10 Volt? | 5 Volt | 10 Volt | 20 Volt | 2,5 Volt | Die Spannung teilt sich genau in der Mitte.
Welche Werte liefert analogRead beim Arduino Uno? | 0 bis 1023 | 0 bis 255 | 0 bis 5 | 0 bis 4095 | Der Wandler hat 10 Bit.
Welche Werte darf man beim Arduino Uno an analogWrite übergeben? | 0 bis 255 | 0 bis 1023 | 0 bis 100 | −1 bis 1 | Heraus kommt ein PWM-Signal mit 8 Bit.
Wofür steht PWM? | Pulsweitenmodulation | Power Watt Meter | Parallelwiderstand | Pin Write Mode | Damit dimmt man LEDs oder regelt Motoren.
Mit welcher Spannung arbeiten die Pins vom ESP32? | 3,3 Volt | 5 Volt | 12 Volt | 1,5 Volt | 5 Volt direkt am Pin können ihn zerstören.
Welche zwei Leitungen benutzt I²C? | SDA und SCL | MISO und MOSI | TX und RX | D+ und D− | Eine für die Daten, eine für den Takt.
Welches Bussystem hat die Leitungen MISO, MOSI, SCK und CS? | SPI | I²C | UART | CAN | Es ist schneller als I²C, braucht aber mehr Leitungen.
Wohin verbindet man bei UART den Pin TX? | Mit RX vom Partner | Mit TX vom Partner | Mit Masse | Mit 5 Volt | Was einer sendet, muss der andere empfangen.
Was liest man bei INPUT_PULLUP, wenn der Taster nach Masse gedrückt ist? | LOW | HIGH | 512 | Gar nichts | Losgelassen zieht der Widerstand den Pin auf HIGH.
Wie heißt es, wenn ein Taster beim Drücken mehrmals schaltet? | Prellen | Flackern | Schwingen | Takten | Man wartet per Software ein paar Millisekunden ab.
Warum vermeidet man delay in größeren Arduino-Programmen? | Es hält alles andere an | Es löscht Variablen | Es braucht viel Strom | Es geht nur einmal | Besser ist es, die Zeit mit millis zu vergleichen.
Was liefert ein NAND-Gatter, wenn beide Eingänge 1 sind? | 0 | 1 | Undefiniert | Den alten Wert | Bei allen anderen Kombinationen kommt 1 heraus.
Welches Gatter liefert 1, wenn die zwei Eingänge verschieden sind? | XOR | AND | NOR | NAND | Ein Halbaddierer nutzt es für die Summe.
Wie viel kann sich ein einzelnes Flipflop merken? | 1 Bit | 1 Byte | 4 Bit | 1 Kilobyte | Acht davon ergeben ein Register für ein Byte.
Wie schließt man ein Amperemeter an? | In Reihe | Parallel | Nur an Masse | An beide Pole der Batterie | Es muss ja der ganze Strom durchfließen.
Was kann passieren, wenn man einen Elko falsch herum einbaut? | Er platzt | Er lädt doppelt | Er wird zur Spule | Gar nichts | Der helle Streifen markiert den Minuspol.
Was schützt den Transistor beim Abschalten eines Relais? | Freilaufdiode | Kühlkörper | Sicherung | Potentiometer | Die Spule erzeugt sonst eine hohe Spannungsspitze.
Wie viele Dioden hat ein Brückengleichrichter? | 4 | 2 | 1 | 6 | Er macht aus Wechselspannung pulsierende Gleichspannung.
Was braucht ein Transformator, damit er funktioniert? | Wechselspannung | Gleichspannung | Eine Batterie | Einen Mikrocontroller | Nur ein wechselndes Magnetfeld erzeugt Spannung.
Was misst der Sensor HC-SR04? | Abstand | Temperatur | Helligkeit | Gas | Er schickt Ultraschall aus und wartet auf das Echo.
Was misst der Sensor DHT22? | Temperatur und Luftfeuchte | Abstand | Beschleunigung | Lautstärke | Der kleinere Bruder heißt DHT11.
Bei welchem Fehlerstrom löst ein FI-Schalter für Steckdosen aus? | 30 mA | 3 A | 16 A | 300 A | 16 Ampere hat der Leitungsschutzschalter.
Aus welchem Material sind die meisten Mikrochips? | Silizium | Kupfer | Aluminium | Germanium | Es wird aus Quarzsand gewonnen.
`;
const HTL_SCHNAPP2 = [
['NWT','Welcher Port ist am niedrigsten?',[['FTP','21'],['SSH','22'],['SMTP','25'],['DNS','53'],['HTTP','80'],['HTTPS','443']]],
['NWT','Welche OSI-Schicht liegt am weitesten unten?',[['Bitübertragung','Schicht 1'],['Sicherung','Schicht 2'],['Vermittlung','Schicht 3'],['Transport','Schicht 4'],['Sitzung','Schicht 5'],['Darstellung','Schicht 6']]],
['NWT','Was braucht am meisten Bit?',[['IPv6-Adresse','128 Bit'],['MAC-Adresse','48 Bit'],['IPv4-Adresse','32 Bit'],['Portnummer','16 Bit'],['VLAN-ID','12 Bit'],['TTL','8 Bit']]],
['NWT','Welche Reichweite ist am größten?',[['Singlemode-Glasfaser','viele Kilometer'],['Multimode-Glasfaser','rund 500 m'],['Netzwerkkabel','100 m'],['WLAN im Haus','rund 30 m'],['Bluetooth am Handy','rund 10 m'],['NFC','rund 4 cm']]],
['SYTB','Welche Hexadezimalzahl ist am größten?',[['FF','255'],['C8','200'],['A0','160'],['7F','127'],['40','64'],['1F','31']]],
['SYTB','Welcher Anschluss ist am schnellsten?',[['Thunderbolt 4','40 Gbit/s'],['USB 3.2 Gen 2x2','20 Gbit/s'],['USB 3.1 Gen 2','10 Gbit/s'],['SATA III','6 Gbit/s'],['USB 2.0','480 Mbit/s'],['USB 1.1','12 Mbit/s']]],
['SYTB','Welches Betriebssystem ist am ältesten?',[['Unix','1969'],['MS-DOS','1981'],['Linux','1991'],['Windows XP','2001'],['iOS','2007'],['Android','2008']]],
['SYTB','Welches chmod erlaubt insgesamt am meisten?',[['777','alles für alle'],['755','7 von 9 Rechten'],['644','4 von 9 Rechten'],['600','2 von 9 Rechten'],['400','1 von 9 Rechten'],['000','gar nichts']]],
['ITSI','Welcher Schlüssel ist am längsten?',[['RSA-4096','4096 Bit'],['RSA-2048','2048 Bit'],['RSA-1024','1024 Bit'],['AES-256','256 Bit'],['AES-128','128 Bit'],['DES','56 Bit']]],
['ITSI','Welche Schadsoftware kam zuerst?',[['Morris-Wurm','1988'],['ILOVEYOU','2000'],['Conficker','2008'],['Stuxnet','2010'],['Emotet','2014'],['WannaCry','2017']]],
['ITSI','Welche Verschlüsselung ist am ältesten?',[['Caesar','um 50 v. Chr.'],['Vigenère','16. Jahrhundert'],['Enigma','1918'],['DES','1977'],['Blowfish','1993'],['AES','2001']]],
['SEW','Was ergibt in C# die größte Zahl?',[['3 * 7','21'],['100 / 6','16'],['40 % 25','15'],['"Programm".Length','8'],['7 / 2','3'],['9 % 3','0']]],
['SEW','Welche Programmiersprache ist am neuesten?',[['Swift','2014'],['Kotlin','2011'],['Go','2009'],['C#','2000'],['JavaScript','1995'],['C++','1985']]],
['SEW','Welche for-Schleife läuft am öftesten?',[['i = 0; i <= 10; i++','11-mal'],['i = 0; i < 10; i++','10-mal'],['i = 1; i < 10; i++','9-mal'],['i = 0; i < 10; i += 2','5-mal'],['i = 10; i > 6; i--','4-mal'],['i = 5; i < 5; i++','gar nicht']]],
['MEDT','Welche Farbe ist am hellsten?',[['#FFFFFF','Weiß'],['#CCCCCC','Hellgrau'],['#999999','Grau'],['#666666','Dunkelgrau'],['#333333','fast Schwarz'],['#000000','Schwarz']]],
['MEDT','Welche Blende lässt am meisten Licht herein?',[['f/1,4','sehr weit offen'],['f/2,8','weit offen'],['f/4','offen'],['f/8','mittel'],['f/11','eng'],['f/22','fast zu']]],
['MEDT','Welches Papierformat ist am größten?',[['A0','1 m²'],['A2','¼ m²'],['A3','2 × A4'],['A4','Schulblatt'],['A5','Schulheft'],['A7','Zettel']]]
,
['SYTE','Welcher Widerstand ist am größten?',[['1 MΩ','1.000.000 Ohm'],['47 kΩ','47.000 Ohm'],['4,7 kΩ','4.700 Ohm'],['470 Ω','470 Ohm'],['10 Ω','10 Ohm'],['100 mΩ','0,1 Ohm']]],
['SYTE','Welche Spannung ist am höchsten?',[['Hochspannungsleitung','bis 380.000 V'],['ÖBB-Oberleitung','15.000 V'],['Steckdose','230 V'],['Autobatterie','12 V'],['USB','5 V'],['AA-Batterie','1,5 V']]],
['SYTE','Was braucht am meisten Leistung?',[['E-Herd mit allen Platten','rund 7000 W'],['Wasserkocher','rund 2000 W'],['Gaming-PC','rund 500 W'],['Fernseher','rund 100 W'],['LED-Lampe','rund 9 W'],['Einzelne kleine LED','0,04 W']]],
['SYTE','Welcher Kondensator speichert am meisten?',[['1 F','Superkondensator'],['1000 µF','großer Elko'],['10 µF','kleiner Elko'],['100 nF','Keramik'],['10 nF','Folie'],['22 pF','am Quarz']]]
];
const GREIF_HTL2 = [
['Was sind private IP-Adressen?',['10.0.0.5','10.200.1.1','172.16.0.9','172.31.4.4','192.168.1.1','192.168.255.1','172.20.8.8'],['172.32.0.1','192.169.1.1','8.8.8.8','11.1.1.1','100.1.1.1'],'NWT'],
['Welche Befehle kennt ein Cisco-Switch?',['enable','configure terminal','show version','reload','no shutdown','hostname','banner motd'],['sudo reboot','show wifi','start switch','make vlan','ls -l'],'NWT'],
['Welche Protokolle gehören zur Anwendungsschicht?',['HTTP','FTP','SMTP','DNS','DHCP','SSH','IMAP'],['TCP','UDP','IP','ICMP','ARP'],'NWT'],
['Was gehört zu einem Von-Neumann-Rechner?',['Rechenwerk','Steuerwerk','Speicherwerk','Eingabewerk','Ausgabewerk','Bussystem','Befehlszähler'],['Router','Browser','Compiler','Firewall','Domäne'],'SYTB'],
['Was sind Betriebssysteme?',['Debian','Windows 11','macOS','Android','FreeBSD','iOS','Unix'],['Word','Chrome','Bash','Python','VirtualBox'],'SYTB'],
['Was versteht die Bash?',['echo','fi','done','read','exit','export','alias'],['console.log','using System','var_dump','cls','regedit'],'SYTB'],
['Was sind Werkzeuge in Kali Linux?',['Nmap','Wireshark','Hydra','John the Ripper','Metasploit','Burp Suite','Aircrack-ng'],['Photoshop','Excel','Steam','AutoCAD','Outlook'],'ITSI'],
['Was sind Hash-Verfahren?',['MD5','SHA-1','SHA-256','SHA-512','bcrypt','SHA-3','RIPEMD-160'],['AES','RSA','Base64','ROT13','DES'],'ITSI'],
['Was sind Datentypen in C#?',['int','double','bool','char','string','decimal','long'],['number','varchar','text','real','integer'],'SEW'],
['Was kann ein string in C#?',['Length','Split','Substring','IndexOf','Replace','ToUpper','Trim'],['Push','strlen','Size','Explode','Cut'],'SEW'],
['Was sind Gestaltgesetze?',['Nähe','Ähnlichkeit','Geschlossenheit','Prägnanz','Kontinuität','Symmetrie','Verbundenheit'],['Helligkeit','Geschwindigkeit','Lautstärke','Auflösung','Belichtung'],'MEDT'],
['Was sind optische Täuschungen?',['Müller-Lyer','Hermann-Gitter','Ponzo','Necker-Würfel','Kanizsa-Dreieck','Zöllner','Ebbinghaus'],['Drittelregel','Farbkreis','Serife','Blende','Weißabgleich'],'MEDT'],
['Was sind HTML-Tags?',['div','span','img','table','ul','form','section'],['color','margin','flex','padding','width'],'MEDT'],
['Was sind elektronische Bauteile?',['Widerstand','Kondensator','Diode','Transistor','Spule','Relais','Quarz','Potentiometer'],['Compiler','Cookie','Browser','Ordner','Treiber','Pixel','Cloud'],'SYTE'],
['Was gibt es in der Arduino-Sprache?',['digitalWrite','digitalRead','analogRead','pinMode','delay','millis','HIGH','setup'],['alert','WriteLine','MsgBox','SELECT','innerHTML','printf_s','chmod'],'SYTE']
];
