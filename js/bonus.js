/* Inhalte für Länder-Fragen und Bonusrunden */
// Land: [Kürzel, Name, Region, Stufe Flagge, Stufe Umriss (0 = keiner), Stufe "Welches Land ist markiert" (0 = keine)]
const LAENDER=[
['at','Österreich','eu',0,1,0],['de','Deutschland','eu',0,3,1],['ch','Schweiz','eu',1,3,1],['it','Italien','eu',1,0,1],['fr','Frankreich','eu',1,3,1],['es','Spanien','eu',1,3,1],
['gb','Großbritannien','eu',1,3,1],['pt','Portugal','eu',3,5,3],['no','Norwegen','eu',3,5,3],['se','Schweden','eu',1,5,3],['fi','Finnland','eu',3,5,3],['dk','Dänemark','eu',3,5,3],
['pl','Polen','eu',3,5,3],['cz','Tschechien','eu',3,5,3],['sk','Slowakei','eu',5,10,3],['hu','Ungarn','eu',3,5,3],['si','Slowenien','eu',5,10,3],['hr','Kroatien','eu',3,3,3],
['ro','Rumänien','eu',5,10,5],['bg','Bulgarien','eu',5,10,5],['gr','Griechenland','eu',1,5,3],['tr','Türkei','eu',1,5,3],['ua','Ukraine','eu',1,5,3],['ie','Irland','eu',3,5,3],
['is','Island','eu',3,5,3],['nl','Niederlande','eu',3,10,3],['be','Belgien','eu',3,10,3],['lu','Luxemburg','eu',10,0,5],['ee','Estland','eu',10,0,5],['lv','Lettland','eu',5,0,5],
['lt','Litauen','eu',5,0,5],['al','Albanien','eu',5,0,5],['mk','Nordmazedonien','eu',10,0,10],['me','Montenegro','eu',10,0,10],['md','Moldau','eu',10,0,10],['rs','Serbien','eu',5,0,5],
['ba','Bosnien und Herzegowina','eu',5,0,5],['by','Belarus','eu',10,0,5],['mt','Malta','eu',5,0,0],['cy','Zypern','eu',5,0,0],
['us','USA','we',1,1,0],['ca','Kanada','we',0,3,1],['au','Australien','we',3,1,1],['nz','Neuseeland','we',5,3,3],['mx','Mexiko','we',3,3,3],['cu','Kuba','we',5,5,5],['jm','Jamaika','we',3,0,0],['ru','Russland','we',3,1,0],
['br','Brasilien','sa',1,3,1],['ar','Argentinien','sa',1,5,3],['cl','Chile','sa',5,3,3],['pe','Peru','sa',5,10,5],['co','Kolumbien','sa',5,10,5],['ve','Venezuela','sa',10,0,5],['bo','Bolivien','sa',10,10,5],['uy','Uruguay','sa',5,0,5],['py','Paraguay','sa',10,0,5],['ec','Ecuador','sa',10,0,5],['gy','Guyana','sa',10,0,0],
['cn','China','as',1,3,1],['jp','Japan','as',1,3,1],['kr','Südkorea','as',3,10,5],['kp','Nordkorea','as',5,10,5],['in','Indien','as',3,3,1],['th','Thailand','as',5,5,5],['vn','Vietnam','as',3,5,5],['id','Indonesien','as',5,5,3],['ph','Philippinen','as',5,5,5],['my','Malaysia','as',5,0,5],['mn','Mongolei','as',10,10,3],['kz','Kasachstan','as',10,10,5],['kh','Kambodscha','as',5,0,10],['la','Laos','as',10,0,10],['mm','Myanmar','as',10,0,10],['np','Nepal','as',0,0,5],['bd','Bangladesch','as',10,0,10],['lk','Sri Lanka','as',5,5,5],['pk','Pakistan','as',5,0,5],['af','Afghanistan','as',0,10,5],['uz','Usbekistan','as',10,0,10],
['ir','Iran','na',5,10,0],['sa','Saudi-Arabien','na',5,10,0],['qa','Katar','na',10,0,0],['il','Israel','na',1,0,0],['ae','Vereinigte Arabische Emirate','na',10,0,0],['jo','Jordanien','na',10,0,0],['om','Oman','na',10,0,0],
['eg','Ägypten','af',5,5,3],['za','Südafrika','af',3,3,1],['ma','Marokko','af',3,10,5],['tn','Tunesien','af',5,0,5],['dz','Algerien','af',10,0,5],['ng','Nigeria','af',5,0,5],['gh','Ghana','af',10,0,10],['ke','Kenia','af',5,0,5],['et','Äthiopien','af',10,0,5],['mg','Madagaskar','af',10,3,3],['so','Somalia','af',5,10,5],['na','Namibia','af',10,10,5],['bw','Botswana','af',10,0,10],['sn','Senegal','af',10,0,10],['ly','Libyen','af',0,0,5],['td','Tschad','af',0,0,10],['cd','DR Kongo','af',10,0,5],['ug','Uganda','af',10,0,10],['mz','Mosambik','af',0,0,10],['zw','Simbabwe','af',10,0,10],['cm','Kamerun','af',10,0,10]];

// Schätzfragen: [Frage, Antwort, Einheit, Erklärung]
const SCHAETZEN=[
['Wie hoch ist der Südturm vom Stephansdom?',136,'Meter','Das „Steffl“ war einmal das höchste Gebäude Europas.'],
['Wie hoch ist der Eiffelturm mit Antenne?',330,'Meter','Im Sommer ist er wegen der Wärme sogar ein paar Zentimeter höher.'],
['Wie lang ist die Donau?',2857,'Kilometer','Nur die Wolga ist in Europa länger.'],
['Wie hoch ist der Großglockner?',3798,'Meter','Erstmals bestiegen im Jahr 1800.'],
['Wie weit ist der Mond im Schnitt weg?',384400,'Kilometer','Dazwischen hätten alle anderen Planeten nebeneinander Platz.'],
['In welchem Jahr kam das erste iPhone heraus?',2007,'Jahr','Einen App Store hatte es am Anfang noch nicht.'],
['In welchem Jahr wurde Google gegründet?',1998,'Jahr','In einer Garage in Kalifornien.'],
['In welchem Jahr wurde YouTube gegründet?',2005,'Jahr','Ursprünglich war es als Dating-Seite gedacht.'],
['In welchem Jahr wurde das Wiener Riesenrad gebaut?',1897,'Jahr','Früher hatte es doppelt so viele Waggons.'],
['Wie schwer ist die Pummerin im Stephansdom?',20130,'Kilo','Sie läutet nur zu besonderen Anlässen, zum Beispiel zu Silvester.'],
['Wie viele Staaten sind Mitglied der UNO?',193,'Staaten','Vatikan und Palästina sind nur Beobachter.'],
['Wie viele Elemente hat das Periodensystem?',118,'Elemente','Das letzte ist Oganesson.'],
['Wie viele Quadratkilometer hat Österreich?',83879,'Quadratkilometer','Rund 60 Prozent davon sind Berge.'],
['Wie hoch ist der Burj Khalifa in Dubai?',828,'Meter','Mehr als sechs Stephansdome übereinander.'],

['Wie lange dauerte der erste Motorflug der Brüder Wright?',12,'Sekunden','37 Meter weit, das ist kürzer als ein Jumbojet.'],
['Wie viele Felder hat ein Schachbrett?',64,'Felder','Quadrate in allen Größen gezählt sind es sogar 204.'],
['Wie viele Kinder bekam Maria Theresia?',16,'Kinder','Eine davon war Marie Antoinette.'],
['Wie alt wurde Mozart?',35,'Jahre','Trotzdem schrieb er über 600 Werke.'],
['Wie viele Jahre regierte Kaiser Franz Joseph?',68,'Jahre','Von 1848 bis 1916.'],
['Wie viele Stufen führen auf den Südturm vom Stephansdom?',343,'Stufen','Oben sitzt man dann in der Türmerstube.'],
['Wie viele Kehren hat die Großglockner-Hochalpenstraße?',36,'Kehren','Auf 48 Kilometern.'],
['Wie schnell fliegt die ISS?',28000,'km/h','In 90 Minuten einmal um die Erde.'],
['In welcher Höhe fliegt die ISS ungefähr?',400,'Kilometer','Weniger weit als von Bregenz nach Wien.'],
['Wie groß ist der Umfang der Erde am Äquator?',40075,'Kilometer','Zu Fuß wären das ungefähr ein Jahr Tag und Nacht.'],
['Wie lang war die Berliner Mauer rund um West-Berlin?',155,'Kilometer','Sie stand 28 Jahre lang.'],
['Wie viele Zimmer hat Schloss Schönbrunn?',1441,'Zimmer','Ein paar davon sind heute Mietwohnungen.'],
['Wie schnell ist der Schall in der Luft?',343,'Meter pro Sekunde','Bei 20 Grad. Ein Donner braucht drei Sekunden pro Kilometer.'],
['Wie lang ist die Streif in Kitzbühel?',3312,'Meter','Die Besten brauchen dafür unter zwei Minuten.'],
['Wie viele Stück Würfelzucker stecken in einem Liter Cola?',35,'Stück','Rund 106 Gramm, gerechnet mit 3 Gramm pro Würfel.'],
['Wie viele Minuten brauchte die Titanic zum Sinken?',160,'Minuten','Zwei Stunden und 40 Minuten nach dem Zusammenstoß.'],
['Wie viele Nationen machten 1896 bei den ersten modernen Olympischen Spielen mit?',14,'Nationen','Frauen durften noch nicht antreten.'],
['Wie oft schlägt ein Herz an einem Tag ungefähr?',100000,'Schläge','Das macht rund 35 Millionen im Jahr.'],
['Wie heiß ist die Oberfläche der Sonne?',5500,'Grad Celsius','Im Kern sind es 15 Millionen Grad.'],
['In welchem Jahr wurde die erste E-Mail verschickt?',1971,'Jahr','Dabei kam auch das @-Zeichen zum ersten Mal zum Einsatz.'],
['In welchem Jahr wurde Red Bull in Österreich gegründet?',1984,'Jahr','Verkauft wurde die erste Dose 1987.'],
['Wie lang ist der Neusiedler See?',36,'Kilometer','Und trotzdem ist er nirgends tiefer als zwei Meter.'],


['Wie viele Tage braucht der Merkur einmal um die Sonne?',88,'Tage','Darum hätte man dort rund viermal im Jahr Geburtstag.'],
['Wie viele Zentimeter ist die Mona Lisa hoch?',77,'Zentimeter','Viele Besucher sind enttäuscht, wie klein sie ist.'],
['Wie viele Treffer landete Bayern gegen Barcelona 2020 im Viertelfinale der Champions League?',8,'Tore','8:2, eines der ärgsten Ergebnisse überhaupt.'],
['Wie viele Zentimeter hoch hängt der Basketballkorb?',305,'Zentimeter','Genau zehn Fuß.']
];


// Karten-Duell: [Name, Karte, Breite, Länge]
const ORTE=[
['Kairo','welt',30.04,31.24],['Tokio','welt',35.68,139.69],['New York','welt',40.71,-74.01],['Rio de Janeiro','welt',-22.91,-43.17],['Sydney','welt',-33.87,151.21],['Kapstadt','welt',-33.92,18.42],['Moskau','welt',55.76,37.62],['Mumbai','welt',19.08,72.88],['Los Angeles','welt',34.05,-118.24],['Mexiko-Stadt','welt',19.43,-99.13],['Peking','welt',39.9,116.4],['Dubai','welt',25.2,55.27],['Nairobi','welt',-1.29,36.82],['Buenos Aires','welt',-34.6,-58.38],['Singapur','welt',1.35,103.82],['Machu Picchu','welt',-13.16,-72.55],['Bangkok','welt',13.76,100.5],['Vancouver','welt',49.28,-123.12],['Miami','welt',25.76,-80.19],['Mount Everest','welt',27.99,86.93],['Hawaii (Honolulu)','welt',21.31,-157.86],['Lagos','welt',6.52,3.38],['Chicago','welt',41.88,-87.63],['Auckland','welt',-36.85,174.76],['Seoul','welt',37.57,126.98],
['Paris','europa',48.86,2.35],['Rom','europa',41.9,12.5],['Berlin','europa',52.52,13.4],['Madrid','europa',40.42,-3.7],['London','europa',51.51,-0.13],['Athen','europa',37.98,23.73],['Oslo','europa',59.91,10.75],['Warschau','europa',52.23,21.01],['Istanbul','europa',41.01,28.98],['Barcelona','europa',41.39,2.17],['Dublin','europa',53.35,-6.26],['Lissabon','europa',38.72,-9.14],['Kopenhagen','europa',55.68,12.57],['Prag','europa',50.08,14.44],['Kiew','europa',50.45,30.52],['Bukarest','europa',44.43,26.1],['Helsinki','europa',60.17,24.94],['Neapel','europa',40.85,14.27],['Hamburg','europa',53.55,9.99],['Dubrovnik','europa',42.65,18.09],['Marseille','europa',43.3,5.37],['Amsterdam','europa',52.37,4.9],['Budapest','europa',47.5,19.04],['Stockholm','europa',59.33,18.07],['München','europa',48.14,11.58],
['Wien','oesterreich',48.21,16.37],['Graz','oesterreich',47.07,15.44],['Linz','oesterreich',48.31,14.29],['Salzburg','oesterreich',47.8,13.04],['Innsbruck','oesterreich',47.27,11.39],['Klagenfurt','oesterreich',46.62,14.31],['Bregenz','oesterreich',47.5,9.75],['Eisenstadt','oesterreich',47.85,16.52],['St. Pölten','oesterreich',48.2,15.62],['Braunau am Inn','oesterreich',48.26,13.03],['Hallstatt','oesterreich',47.56,13.65],['Großglockner','oesterreich',47.07,12.69],['Kitzbühel','oesterreich',47.45,12.39],['Mattighofen','oesterreich',48.11,13.15],['Zwentendorf','oesterreich',48.35,15.91],['Villach','oesterreich',46.61,13.85],['Mariazell','oesterreich',47.77,15.32],['Lienz','oesterreich',46.83,12.77],['Spielberg (Red Bull Ring)','oesterreich',47.22,14.76],['Wels','oesterreich',48.16,14.02]];

// Blitzrunde: [Aussage, stimmt?]
const BLITZ=[
['Bananen sind botanisch gesehen Beeren.',1],['Erdbeeren sind botanisch gesehen Beeren.',0],['Ein Tag auf der Venus dauert länger als ein Venusjahr.',1],['Goldfische merken sich nur drei Sekunden.',0],['Kleopatra lebte näher an der Mondlandung als am Bau der Cheops-Pyramide.',1],
['Die Chinesische Mauer sieht man mit freiem Auge vom Mond aus.',0],['Haie gab es schon vor den Bäumen.',1],['Napoleon war für seine Zeit besonders klein.',0],['Ein Blitz ist heißer als die Oberfläche der Sonne.',1],['Wien hat mehr Brücken als Venedig.',1],
['Der Mount Everest wächst jedes Jahr noch ein bisschen.',1],['Oktopusse haben drei Herzen.',1],['In Österreich liegt der tiefste Punkt am Neusiedler See.',1],['Fledermäuse sind blind.',0],['Honig wird bei richtiger Lagerung praktisch nie schlecht.',1],
['Das Känguru kann nicht rückwärts hüpfen.',1],['Der Euro hat auch eine 3-Euro-Umlaufmünze.',0],['Schottlands Nationaltier ist das Einhorn.',1],['Strauße stecken bei Gefahr den Kopf in den Sand.',0],['Die Schweiz ist Mitglied der EU.',0],
['Finnland hat mehr als 100.000 Seen.',1],['In Australien leben mehr Kängurus als Menschen.',1],['Eine Ameise schläft nie.',0],['Der Eiffelturm sollte nach 20 Jahren abgerissen werden.',1],['Mozart hieß mit zweitem Vornamen eigentlich Amadeus, so steht es im Taufbuch.',0],
['Nintendo gab es schon im 19. Jahrhundert.',1],['Der erste Computer-„Bug“ im Logbuch von 1947 war eine echte Motte.',1],['JavaScript ist eine Abkürzung für Java.',0],['Ein Gigabyte ist kleiner als ein Megabyte.',0],['HTML ist eine Programmiersprache wie C++.',0],
['Der Bodensee gehört komplett zu Deutschland.',0],['Alaska und Russland trennen an einer Stelle keine fünf Kilometer.',1],['Die Hauptstadt der Schweiz ist Zürich.',0],['Istanbul ist die Hauptstadt der Türkei.',0],['Österreich grenzt an acht Länder.',1],
['Wasser leitet Strom besser als Kupfer.',0],['Menschen und Giraffen haben gleich viele Halswirbel.',1],['Glas ist eine Flüssigkeit, darum sind alte Fenster unten dicker.',0],['Eisbären haben schwarze Haut.',1],['Pinguine leben am Nordpol.',0],
['Beim Fußball kann direkt aus einem Eckball ein Tor fallen.',1],['Ein Marathon ist genau 42 Kilometer lang.',0],['Tischtennis ist olympisch.',1],['Beim Schach darf der Bauer rückwärts ziehen.',0],['Niki Lauda gründete eine eigene Fluglinie.',1],
['Super Mario ist von Beruf Installateur.',1],['Das Spiel „Tetris“ kommt aus Japan.',0],['Minecraft ist das meistverkaufte Spiel von Nintendo.',0],['„Der Herr der Ringe“ wurde in Neuseeland gedreht.',1],['Darth Vader sagt im Film „Luke, ich bin dein Vater“.',0],
['Falco war als erster deutschsprachiger Sänger Nummer 1 in den USA.',1],['Die Beatles waren zu fünft weltberühmt.',0],['Sigmund Freud ist in Wien geboren.',0],['Die Sachertorte ist nach einem Koch namens Sacher benannt.',1],['Das Croissant wurde in Italien erfunden.',0],
['Pommes heißen auf Englisch „French fries“, stammen aber wahrscheinlich aus Belgien.',1],['Weiße Schokolade enthält Kakaomasse.',0],['Tomaten kommen ursprünglich aus Italien.',0],['Ketchup wurde früher als Medizin verkauft.',1],['Kaugummi bleibt sieben Jahre im Magen.',0],
['Im Zweiten Weltkrieg wurden mehr als 50 Millionen Menschen getötet.',1],['Österreich war einmal eine Seemacht mit eigener Kriegsflotte.',1],['Die Titanic hatte genug Rettungsboote für alle.',0],['Die Wikinger trugen Helme mit Hörnern.',0],['Der Hundertjährige Krieg dauerte länger als 100 Jahre.',1],
['Die Freiheitsstatue war ein Geschenk von England.',0],['Albert Einstein bekam den Nobelpreis für die Relativitätstheorie.',0],['Der Saturn hat eine geringere Dichte als Wasser.',1],['Auf dem Mond gibt es Fußabdrücke, die Millionen Jahre halten können.',1],['Die Sonne ist ein Planet.',0],
['Ein Lichtjahr misst eine Zeitspanne.',0],['Babys haben mehr Knochen als Erwachsene.',1],['Das Herz sitzt ganz rechts in der Brust.',0],['Man benutzt nur 10 Prozent vom Gehirn.',0],['Fingernägel wachsen schneller als Zehennägel.',1],
['Der Inn fließt durch Innsbruck.',1],['Vorarlberg ist das kleinste Bundesland.',0],['Der Wörthersee liegt in Kärnten.',1],['Burgenland gehört erst seit 1921 zu Österreich.',1],['Der Stephansdom steht in Graz.',0]];

// Reihenfolge: [Aufgabe, [[Eintrag, Wert], ...]] – richtig ist aufsteigend nach Wert
const REIHEN=[
['Vom ältesten zum neuesten Ereignis',[['Bau der Cheops-Pyramide',-2560],['Gründung Roms',-753],['Fall Konstantinopels',1453],['Französische Revolution',1789],['Mondlandung',1969]]],
['Vom ältesten zum neuesten Ereignis',[['Buchdruck in Europa',1450],['Kolumbus in Amerika',1492],['Zweite Türkenbelagerung Wiens',1683],['Wiener Kongress',1815],['Untergang der Titanic',1912]]],
['Vom ältesten zum neuesten Ereignis',[['Ende des Ersten Weltkriegs',1918],['Österreichischer Staatsvertrag',1955],['Mauerfall in Berlin',1989],['EU-Beitritt Österreichs',1995],['Euro-Bargeld',2002]]],
['Von der ältesten zur neuesten Erfindung',[['Dampfmaschine von Watt',1769],['Telefon',1876],['Motorflug',1903],['Fernseher mit Farbe',1950],['World Wide Web',1989]]],
['Von der ältesten zur neuesten Konsole',[['Atari 2600',1977],['NES in Europa',1986],['Super Nintendo in Europa',1992],['PlayStation 2',2000],['Nintendo Switch',2017]]],
['Vom ältesten zum neuesten Dienst',[['Google',1998],['Wikipedia',2001],['Facebook',2004],['Instagram',2010],['TikTok',2016]]],
['Vom kleinsten zum größten Planeten',[['Merkur',4879],['Mars',6779],['Erde',12742],['Neptun',49244],['Jupiter',139820]]],
['Von der Sonne nach außen',[['Venus',1],['Erde',2],['Mars',3],['Saturn',5],['Neptun',8]]],
['Vom niedrigsten zum höchsten Berg',[['Ätna',3400],['Großglockner',3798],['Mont Blanc',4806],['Kilimandscharo',5895],['Mount Everest',8849]]],
['Vom kleinsten zum größten Bundesland (Fläche)',[['Wien',415],['Vorarlberg',2602],['Salzburg',7156],['Tirol',12648],['Niederösterreich',19180]]],
['Vom kleinsten zum größten Land (Fläche)',[['Vatikanstadt',.44],['Liechtenstein',160],['Österreich',83879],['Frankreich',550000],['Russland',17100000]]],
['Vom kürzesten zum längsten Fluss',[['Salzach',225],['Inn',517],['Rhein',1230],['Donau',2857],['Amazonas',6400]]],
['Vom langsamsten zum schnellsten Tier',[['Schnecke',.01],['Schildkröte',1],['Igel',8],['Hase',70],['Gepard',110]]],
['Vom leichtesten zum schwersten Tier',[['Maus',.02],['Igel',1],['Wolf',45],['Pferd',500],['Blauwal',150000]]],
['Von der kleinsten zur größten Einheit',[['Bit',1],['Byte',8],['Kilobyte',8000],['Megabyte',8e6],['Gigabyte',8e9]]],
['Von Westen nach Osten',[['Bregenz',9.7],['Innsbruck',11.4],['Salzburg',13],['Linz',14.3],['Wien',16.4]]],
['Von Norden nach Süden',[['Oslo',-59.9],['Berlin',-52.5],['Wien',-48.2],['Rom',-41.9],['Kairo',-30]]],
['Vom niedrigsten zum höchsten Bauwerk',[['Schiefer Turm von Pisa',56],['Freiheitsstatue mit Sockel',93],['Stephansdom',136],['Eiffelturm',330],['Burj Khalifa',828]]],
['Vom frühesten zum spätesten Geburtsjahr',[['Leonardo da Vinci',1452],['Wolfgang Amadeus Mozart',1756],['Gustav Klimt',1862],['Falco',1957],['Marcel Hirscher',1989]]],
['Vom ältesten zum neuesten Film',[['Star Wars (Krieg der Sterne)',1977],['Jurassic Park',1993],['Titanic',1997],['Avatar',2009],['Oppenheimer',2023]]],
['Harry Potter in der richtigen Reihenfolge',[['Stein der Weisen',1],['Kammer des Schreckens',2],['Gefangener von Askaban',3],['Feuerkelch',4],['Halbblutprinz',6]]],
['Vom tiefsten zum höchsten Schmelzpunkt',[['Quecksilber',-39],['Eis',0],['Blei',327],['Gold',1064],['Eisen',1538]]],
['Von wenig zu vielen Spielern pro Team am Feld',[['Beachvolleyball',2],['Basketball',5],['Volleyball',6],['Handball',7],['Fußball',11]]],
['Von wenig zu vielen Einwohnern',[['Liechtenstein',4e4],['Slowenien',2.1e6],['Österreich',9.2e6],['Deutschland',8.4e7],['Indien',1.4e9]]],
['Vom ältesten zum neuesten Spiel',[['Pong',1972],['Pac-Man',1980],['Tetris',1984],['Minecraft (Vollversion)',2011],['Fortnite',2017]]]];

// Finde alle: [Aufgabe, richtige Einträge, falsche Einträge] – zusammen immer neun
const FINDE=[
['Tippe alle EU-Länder an',['Kroatien','Irland','Malta','Lettland','Zypern'],['Schweiz','Norwegen','Serbien','Island']],
['Tippe alle Hauptstädte an',['Bern','Canberra','Ankara','Rabat','Ottawa'],['Zürich','Sydney','Istanbul','Toronto']],
['Tippe alle Säugetiere an',['Delfin','Fledermaus','Schnabeltier','Igel','Wal'],['Pinguin','Hai','Frosch','Strauß']],
['Tippe alle Programmiersprachen an',['Python','Rust','Java','Kotlin','Swift'],['HTML','Linux','Excel','Photoshop']],
['Tippe alle Edelgase an',['Helium','Neon','Argon','Krypton','Xenon'],['Sauerstoff','Stickstoff','Chlor','Wasserstoff']],
['Tippe alle Nachbarländer Österreichs an',['Slowenien','Slowakei','Liechtenstein','Ungarn','Tschechien'],['Kroatien','Polen','Frankreich','Luxemburg']],
['Tippe alle österreichischen Musiker und Bands an',['Wanda','Bilderbuch','Falco','Opus','EAV'],['Die Ärzte','Rammstein','Nena','Kraftwerk']],
['Tippe alle Filme von Christopher Nolan an',['Inception','Interstellar','Tenet','Memento','Dunkirk'],['Avatar','Matrix','Gladiator','Titanic']],
['Tippe alle Pixar-Filme an',['Toy Story','Cars','Ratatouille','Coco','Oben'],['Shrek','Ice Age','Madagascar','Minions']],
['Tippe alle Primzahlen an',['2','13','29','41','97'],['1','27','51','91']],
['Tippe alle Monde vom Jupiter an',['Io','Europa','Ganymed','Kallisto'],['Titan','Triton','Phobos','Deimos','Charon']],
['Tippe alle deutschen Bundesländer an',['Hessen','Sachsen','Bayern','Saarland','Thüringen'],['Franken','Rheinland','Schwaben','Preußen']],
['Was ist bei Olympischen Winterspielen dabei?',['Skeleton','Curling','Biathlon','Bob','Shorttrack'],['Eisstock','Eisklettern','Skijöring','Snowkiten']],
['Tippe alle Nintendo-Spiele an',['Zelda','Metroid','Splatoon','Pikmin','Animal Crossing'],['Sonic','Crash Bandicoot','Minecraft','Tomb Raider']],
['Was ist von Mozart?',['Don Giovanni','Die Zauberflöte','Requiem','Così fan tutte','Figaro'],['Fidelio','Carmen','Aida','Für Elise']],
['Was hat Franz Kafka geschrieben?',['Der Prozess','Das Schloss','Die Verwandlung','Das Urteil'],['Faust','Die Räuber','Homo faber','Effi Briest','Der Steppenwolf']],
['Tippe alle Streichinstrumente an',['Geige','Bratsche','Cello','Kontrabass','Gambe'],['Oboe','Harfe','Gitarre','Klarinette']],
['Welche Flüsse fließen in Österreich?',['Enns','Mur','Drau','Inn','Traun'],['Main','Elbe','Mosel','Weser']],
['Wer war Präsident der USA?',['Truman','Eisenhower','Carter','Wilson','Reagan'],['Churchill','Rockefeller','Franklin','Edison']],
['Welche Städte liegen am Meer?',['Barcelona','Kapstadt','Neapel','Sydney','Dubrovnik'],['Madrid','Moskau','Prag','Nairobi']],
['Was ist botanisch gesehen eine Beere?',['Banane','Tomate','Gurke','Kürbis','Heidelbeere'],['Erdbeere','Himbeere','Kirsche','Apfel']],
['Wer gehört zu Marvel?',['Thor','Hulk','Deadpool','Black Panther','Loki'],['Batman','Flash','Aquaman','Joker']],
['Tippe alle OSI-Schichten an',['Transport','Vermittlung','Sicherung','Sitzung','Darstellung'],['Speicher','Zugriff','Router','Abfrage']],
['Tippe alle Netzwerkprotokolle an',['HTTP','SMTP','DHCP','FTP','DNS'],['HTML','USB','CPU','SQL']],
['Welche Motorradmarken kommen aus Japan?',['Yamaha','Kawasaki','Suzuki','Honda'],['KTM','Ducati','BMW','Triumph','Aprilia']],
['Welche Sprachen stammen vom Latein ab?',['Rumänisch','Portugiesisch','Katalanisch','Italienisch','Französisch'],['Ungarisch','Griechisch','Albanisch','Baskisch']],
['Tippe alle Häuser aus „Game of Thrones“ an',['Stark','Lennister','Tyrell','Graufreud','Baratheon'],['Corleone','Potter','Beutlin','Atreides']],
['Welche Länder liegen am Mittelmeer?',['Algerien','Slowenien','Syrien','Malta','Albanien'],['Portugal','Jordanien','Bulgarien','Serbien']]];
