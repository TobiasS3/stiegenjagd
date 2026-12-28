/* Stiegenjagd – Fragen
   So kommt eine eigene Frage dazu: unter die passende Überschrift eine Zeile schreiben:
   Frage | richtige Antwort | falsch | falsch | falsch | kurze Erklärung
   Bei Stufe 20 stehen fünf falsche Antworten statt drei (für den Sechser-Modus bei der 10).
   Überschrift = "# KATEGORIE SCHWIERIGKEIT"  (GEO, HIS, NAT, UNT, SPO, KUL  und  1, 3, 5, 10, 20)
   Die Antworten werden im Spiel automatisch gemischt. */
const FRAGEN_TEXT = `
# GEO 1
Welches Land hat ein rotes Ahornblatt auf der Flagge? | Kanada | Schweiz | Japan | Norwegen | Aus dem Saft vom Ahorn macht man dort Sirup.
Welcher See liegt zwischen Österreich, Deutschland und der Schweiz? | Bodensee | Neusiedler See | Gardasee | Chiemsee | Bregenz liegt direkt am Ufer.
Welches Bundesland ist flächenmäßig das größte in Österreich? | Niederösterreich | Steiermark | Tirol | Oberösterreich | Rund 19.200 Quadratkilometer, die Steiermark ist Zweite.
Durch welche Hauptstadt fließt die Seine? | Paris | London | Rom | Madrid | Die Seine mündet bei Le Havre in den Ärmelkanal.
Welches Land sieht auf der Landkarte aus wie ein Stiefel? | Italien | Griechenland | Portugal | Kroatien | Und Sizilien liegt genau vor der Stiefelspitze.
Wie heißt der größte Ozean der Erde? | Pazifik | Atlantik | Indischer Ozean | Arktischer Ozean | Er ist größer als alle Landflächen der Erde zusammen.
Was ist die Hauptstadt von Spanien? | Madrid | Barcelona | Sevilla | Lissabon | Madrid liegt fast genau in der Mitte des Landes.
An welchem Fluss liegt Linz? | Donau | Inn | Salzach | Mur | Die Donau fließt danach weiter durch die Wachau nach Wien.
Aus wie vielen Bundesländern besteht Österreich? | 9 | 8 | 10 | 16 | 16 sind es in Deutschland.
Welcher Berg ist der höchste der Erde? | Mount Everest | K2 | Kilimandscharo | Mont Blanc | 8.849 Meter über dem Meer.
In welchem Land liegt Amsterdam? | Niederlande | Belgien | Dänemark | Luxemburg | Hauptstadt ist Amsterdam, die Regierung sitzt aber in Den Haag.
Welcher Fluss trennt Braunau vom bayerischen Simbach? | Inn | Donau | Traun | Enns | Der Inn ist dort die Grenze zwischen Österreich und Deutschland.
Welche Stadt nennt man „Big Apple“? | New York | Los Angeles | Chicago | Boston | Den Namen machten Sportreporter in den 1920ern bekannt.
Welches Land ist flächenmäßig das größte der Erde? | Russland | Kanada | China | USA | Rund 17 Millionen Quadratkilometer und elf Zeitzonen.
Auf welchem Kontinent liegt die Sahara? | Afrika | Asien | Australien | Südamerika | Sie ist fast so groß wie die gesamten USA.
Welche Stadt ist die Landeshauptstadt der Steiermark? | Graz | Klagenfurt | Leoben | Bregenz | Graz ist die zweitgrößte Stadt Österreichs.

# GEO 3
Was ist die Hauptstadt von Australien? | Canberra | Sydney | Melbourne | Perth | Ein Kompromiss, weil Sydney und Melbourne sich nicht einigen konnten.
Was ist die Hauptstadt von Kanada? | Ottawa | Toronto | Vancouver | Montreal | Ottawa liegt genau an der Grenze zwischen Ontario und Québec.
Welcher See ist der größte, der zur Gänze in Österreich liegt? | Attersee | Traunsee | Wörthersee | Mondsee | Rund 46 Quadratkilometer. Boden- und Neusiedler See reichen ins Ausland.
Welches Land hat die meisten Einwohner der Erde? | Indien | China | USA | Indonesien | Indien hat China 2023 überholt.
In welchem Land steht der Kilimandscharo? | Tansania | Kenia | Uganda | Äthiopien | Mit 5.895 Metern der höchste Berg Afrikas.
Welche Großstadt liegt auf zwei Kontinenten? | Istanbul | Kairo | Athen | Moskau | Der Bosporus trennt den europäischen vom asiatischen Teil.
Welcher Staat ist der kleinste der Welt? | Vatikanstadt | Monaco | San Marino | Liechtenstein | Nur etwa 0,44 Quadratkilometer.
Welcher Fluss fließt durch Bratislava, Budapest und Belgrad? | Donau | Theiß | Save | Moldau | Kein anderer Fluss fließt durch so viele Hauptstädte: mit Wien sind es vier.
Zu welchem Staat gehört Grönland? | Dänemark | Norwegen | Island | Kanada | Grönland ist autonom, gehört aber zum Königreich Dänemark.
Welches Land grenzt NICHT an Österreich? | Kroatien | Slowenien | Ungarn | Liechtenstein | Österreich hat acht Nachbarn, Kroatien ist keiner davon.
Welcher US-Bundesstaat ist flächenmäßig der größte? | Alaska | Texas | Kalifornien | Montana | Alaska ist mehr als doppelt so groß wie Texas.
In welches Meer mündet die Donau? | Schwarzes Meer | Mittelmeer | Adria | Kaspisches Meer | Das Donaudelta liegt in Rumänien und der Ukraine.
Welche ist die größte Insel der Erde? | Grönland | Neuguinea | Borneo | Madagaskar | Australien zählt als Kontinent, nicht als Insel.
Wie heißt der tiefste Meeresgraben der Erde? | Marianengraben | Tongagraben | Japangraben | Puerto-Rico-Graben | Fast 11.000 Meter tief, der Everest würde komplett darin verschwinden.
Was ist die Hauptstadt der Türkei? | Ankara | Istanbul | Izmir | Antalya | Seit 1923, davor war es Istanbul.

# GEO 5
Was ist die Hauptstadt von Neuseeland? | Wellington | Auckland | Christchurch | Hamilton | Auckland ist zwar viel größer, aber nicht die Hauptstadt.
Was ist die Hauptstadt von Kasachstan? | Astana | Almaty | Taschkent | Bischkek | Die Stadt hieß zwischendurch Nur-Sultan.
Welcher Staat ist komplett von Südafrika umschlossen? | Lesotho | Eswatini | Botswana | Simbabwe | Das ganze Land liegt über 1.000 Meter hoch.
Wie heißt der höchste Berg Nordamerikas? | Denali | Mount Logan | Mount Whitney | Mount Rainier | 6.190 Meter hoch, er steht in Alaska.
Wie heißt die Meerenge zwischen Russland und Alaska? | Beringstraße | Magellanstraße | Hudsonstraße | Davisstraße | An der engsten Stelle sind es nur rund 85 Kilometer.
In welchem Land entspringt der Inn? | Schweiz | Österreich | Italien | Deutschland | Im Engadin, am Malojapass.
Welcher Staat ist flächenmäßig der größte Afrikas? | Algerien | Sudan | Libyen | DR Kongo | Seit der Teilung des Sudan 2011.
Welcher See ist der tiefste der Erde? | Baikalsee | Tanganjikasee | Oberer See | Bodensee | 1.642 Meter tief, er enthält ein Fünftel des flüssigen Süßwassers der Erde.
Mit welchem Nachbarland hat Österreich die längste Grenze? | Deutschland | Italien | Tschechien | Ungarn | Rund 800 Kilometer.
Welches Land hieß früher Ceylon? | Sri Lanka | Myanmar | Thailand | Malaysia | Der Name lebt im Ceylon-Tee weiter.
Welches Land hat als einziges eine Staatsflagge, die nicht viereckig ist? | Nepal | Bhutan | Katar | Mongolei | Sie besteht aus zwei übereinanderliegenden Wimpeln.
Wie heißt der höchste Berg Oberösterreichs? | Hoher Dachstein | Großer Priel | Traunstein | Schafberg | 2.995 Meter, die Grenze zur Steiermark läuft über den Gipfel.
Zu welchem Land gehört die Osterinsel? | Chile | Peru | Neuseeland | Ecuador | Von der chilenischen Küste sind es über 3.500 Kilometer.
Was ist die Hauptstadt der Mongolei? | Ulaanbaatar | Astana | Pjöngjang | Duschanbe | Gilt als kälteste Hauptstadt der Welt.
Welches Land hat die längste Küste der Erde? | Kanada | Australien | Russland | Indonesien | Über 200.000 Kilometer, wegen der vielen arktischen Inseln.
In welchem afrikanischen Land ist Portugiesisch Amtssprache? | Mosambik | Kenia | Senegal | Namibia | Genauso in Angola, beide waren portugiesische Kolonien.

# GEO 10
Welcher Staat hat als einziger ein Gewehr auf der Flagge? | Mosambik | Angola | Simbabwe | Kenia | Es ist eine Kalaschnikow, daneben sind ein Buch und eine Hacke.
Wie heißt die Hauptstadt von Suriname? | Paramaribo | Georgetown | Cayenne | Port of Spain | Die Altstadt aus Holz ist Weltkulturerbe.
Welches Land hat mit seinen Überseegebieten die meisten Zeitzonen? | Frankreich | Russland | USA | China | Zwölf Zeitzonen, Russland kommt auf elf, China hat offiziell nur eine.
Was ist die Hauptstadt von Burkina Faso? | Ouagadougou | Nouakchott | Antananarivo | Yamoussoukro | Dort findet Afrikas größtes Filmfestival statt.
Welche zwei Länder haben nur Nachbarn, die selbst keinen Meerzugang haben? | Liechtenstein und Usbekistan | Andorra und San Marino | Luxemburg und Laos | Tschad und Bolivien | Man nennt sie doppelte Binnenstaaten.
Was ist die Hauptstadt von Kirgisistan? | Bischkek | Duschanbe | Aschgabat | Taschkent | Zu Sowjetzeiten hieß die Stadt Frunse.
Welche dieser Städte liegt am weitesten nördlich? | Rom | New York | Madrid | Peking | Rom liegt auf 41,9° Nord, New York nur auf 40,7°.
Welches Land wird bis auf ein Stück Küste ganz vom Senegal umschlossen? | Gambia | Guinea-Bissau | Togo | Benin | Gambia ist ein schmaler Streifen entlang des gleichnamigen Flusses.
Welches Land hat Naypyidaw als Hauptstadt? | Myanmar | Laos | Kambodscha | Bangladesch | Die Planstadt löste 2005/06 Yangon ab.
Wie heißt der südlichste Punkt Afrikas? | Kap Agulhas | Kap der Guten Hoffnung | Kap Hoorn | Kap Verde | Das Kap der Guten Hoffnung liegt rund 150 Kilometer weiter nordwestlich.
Was ist die Hauptstadt von Bhutan? | Thimphu | Kathmandu | Dhaka | Malé | Dort regeln Polizisten den Verkehr per Hand, Ampeln gibt es keine.
In welchem Land stehen mehr Pyramiden als in Ägypten? | Sudan | Libyen | Peru | Tunesien | Über 200 Stück, gebaut im alten Reich von Kusch.
Welcher Breitengrad ist als Teilungslinie Koreas bekannt? | 38. Breitengrad | 17. Breitengrad | 49. Breitengrad | 25. Breitengrad | Am 17. war Vietnam geteilt, der 49. trennt die USA und Kanada.
Welches Land hat Suriname als östlichen und Venezuela als westlichen Nachbarn? | Guyana | Ecuador | Paraguay | Uruguay | Das einzige Land Südamerikas mit Englisch als Amtssprache.
Wie heißt der tiefstgelegene See der Erde? | Totes Meer | Kaspisches Meer | Assalsee | Eyre-See | Sein Ufer liegt mehr als 430 Meter unter dem Meeresspiegel.
Zwischen welchen Ländern liegt der Titicacasee? | Peru und Bolivien | Chile und Argentinien | Ecuador und Kolumbien | Brasilien und Paraguay | Er liegt auf über 3.800 Metern Höhe.
Welche Wüste gilt als die trockenste außerhalb der Polargebiete? | Atacama | Gobi | Namib | Sahara | An manchen Messstellen in Chile fiel jahrelang kein Tropfen.
Wie heißt die Meerenge zwischen Kopenhagen und Malmö? | Öresund | Skagerrak | Bosporus | Ärmelkanal | Darüber führt eine 8 Kilometer lange Brücke, die in einen Tunnel übergeht.
An welchem Fluss liegt Bagdad? | Tigris | Euphrat | Jordan | Indus | Das Land zwischen Euphrat und Tigris heißt Mesopotamien.
Welche Insel teilen sich Indonesien, Malaysia und Brunei? | Borneo | Sumatra | Java | Sulawesi | Die einzige Insel der Welt mit drei Staaten.
In welchem Land liegt Ushuaia, die Stadt am „Ende der Welt“? | Argentinien | Chile | Neuseeland | Südafrika | Von dort starten die meisten Antarktis-Schiffe.
Welche Landeshauptstadt hat die wenigsten Einwohner? | Eisenstadt | Bregenz | St. Pölten | Klagenfurt | Rund 15.000 Menschen.

# GEO 20
Welches Land hat in Afrika die meisten Nachbarländer? | DR Kongo | Sambia | Sudan | Tschad | Neun Stück. Tansania und Sambia kommen auf acht.
Wie heißt die Hauptstadt von Palau? | Ngerulmud | Majuro | Funafuti | Palikir | Mit nur ein paar hundert Leuten eine der kleinsten Hauptstädte der Welt.
Welcher Fluss ist der längste, der nur in Österreich fließt? | Enns | Traun | Salzach | Ybbs | Rund 254 Kilometer. Die Salzach ist teilweise Grenzfluss zu Bayern.
In welchem Land stürzt der höchste Wasserfall der Erde herab? | Venezuela | Brasilien | Kanada | Sambia | Der Salto Ángel ist 979 Meter hoch.
Welche dieser Hauptstädte liegt am höchsten? | Quito | Bogotá | Addis Abeba | Kathmandu | Auf rund 2.850 Metern. Kathmandu liegt nur auf etwa 1.400.
Welche Tiroler Gemeinde hängt nur an einem Berggipfel mit dem Rest Österreichs zusammen? | Jungholz | Galtür | Reutte | Scharnitz | Am Sorgschrofen. Mit dem Auto muss man über Deutschland fahren.
Welcher Staat hat drei Hauptstädte? | Südafrika | Bolivien | Malaysia | Australien | Pretoria, Kapstadt und Bloemfontein.
Welches Land nennt sich selbst „Sakartwelo“? | Georgien | Armenien | Aserbaidschan | Nordmazedonien | Armenien heißt in der eigenen Sprache Hajastan.
Welcher Staat liegt als einziger auf allen vier Erdhalbkugeln? | Kiribati | Fidschi | Tuvalu | Ecuador | Seine Inseln verteilen sich auf ein Gebiet, das breiter ist als die USA.
Wie heißt der zweithöchste Berg Afrikas? | Mount Kenya | Mount Meru | Ruwenzori | Toubkal | 5.199 Meter hoch.
Welcher Kanal macht den Peloponnes seit 1893 zur Insel? | Kanal von Korinth | Kanal von Patras | Kanal von Marmara | Kanal von Euböa | Er ist unten nur 21 Meter breit.
In welchem Land sind Paschtu und Dari Amtssprachen? | Afghanistan | Pakistan | Iran | Tadschikistan | Dari ist eng mit dem Persischen verwandt.
Wie heißt neben Melilla die zweite spanische Stadt in Nordafrika? | Ceuta | Tanger | Oran | Gibraltar | Sie liegt genau gegenüber von Gibraltar.
Zu welchem Staat gehört die Exklave Cabinda? | Angola | Gabun | Kamerun | Namibia | Ein Stück der DR Kongo liegt dazwischen.
Wie heißt der höchste Berg Nordtirols? | Wildspitze | Zugspitze | Olperer | Serles | Rund 3.770 Meter, in den Ötztaler Alpen.
Welcher Fluss ist der einzige Abfluss des Baikalsees? | Angara | Lena | Ob | Amur | Hinein fließen dafür über 300 Flüsse und Bäche.
In welchem Land bezahlt man mit Tögrög? | Mongolei | Kasachstan | Vietnam | Kirgisistan | Es gibt fast nur Scheine und kaum Münzen.
Welches Land grenzt sowohl ans Rote Meer als auch an den Persischen Golf? | Saudi-Arabien | Vereinigte Arabische Emirate | Jemen | Jordanien | Dazwischen liegen rund 1.200 Kilometer Wüste.
Welche europäische Hauptstadt liegt am weitesten südlich? | Valletta | Athen | Tirana | Lissabon | Malta liegt sogar südlicher als Tunis.

# HIS 1
Womit bezahlte man in Österreich vor dem Euro? | Schilling | Mark | Lira | Franken | Ein Euro waren 13,7603 Schilling.
In welchem Gegenstand versteckten sich die Griechen vor Troja? | In einem Holzpferd | In einem Weinfass | In einem Schiff | In einem Heuwagen | Die Trojaner zogen es selbst in die Stadt.
Wann begann der Zweite Weltkrieg? | 1939 | 1914 | 1933 | 1945 | Am 1. September 1939 mit dem deutschen Überfall auf Polen.
In welchem Jahr endete der Erste Weltkrieg? | 1918 | 1914 | 1921 | 1945 | Der Waffenstillstand galt ab dem 11. November um 11 Uhr.
In welchem Jahr fiel die Berliner Mauer? | 1989 | 1961 | 1979 | 1999 | In der Nacht vom 9. auf den 10. November.
Wer betrat als erster Mensch den Mond? | Neil Armstrong | Buzz Aldrin | Juri Gagarin | Louis Armstrong | Am 21. Juli 1969 unserer Zeit. Aldrin kam rund 20 Minuten später.
Welches Volk baute die Pyramiden von Gizeh? | Die Ägypter | Die Römer | Die Griechen | Die Maya | Die Cheops-Pyramide ist rund 4.500 Jahre alt.
Welches Schiff sank 1912 nach dem Zusammenstoß mit einem Eisberg? | Titanic | Lusitania | Bismarck | Queen Mary | Es war ihre allererste Fahrt.
Wer erreichte 1492 Amerika und glaubte, in Indien zu sein? | Christoph Kolumbus | Ferdinand Magellan | Vasco da Gama | James Cook | Deshalb nannte er die Bewohner „Indios“.
Welche Kaiserin nannte man „Sisi“? | Elisabeth | Maria Theresia | Marie Antoinette | Zita | Sie war die Frau von Kaiser Franz Joseph.
Wo kämpften im alten Rom die Gladiatoren? | Im Kolosseum | Im Pantheon | In den Thermen | Im Vatikan | Bis zu 50.000 Menschen schauten zu.
Welche Revolution begann 1789? | Die Französische | Die Russische | Die Amerikanische | Die Industrielle | Mit dem Sturm auf die Bastille am 14. Juli.
Wer war der erste Präsident der USA? | George Washington | Abraham Lincoln | Thomas Jefferson | Benjamin Franklin | Er regierte von 1789 bis 1797.
Wie hießen die Krieger im alten Japan? | Samurai | Ninjago | Mongolen | Wikinger | Ihr Schwert heißt Katana.
Wie nennt man die Bilderschrift der alten Ägypter? | Hieroglyphen | Runen | Keilschrift | Kyrillisch | Entziffert wurde sie erst 1822.
Nach welchem Kaiser ist der Kaiserschmarrn der Sage nach benannt? | Franz Joseph I. | Napoleon | Nero | Karl der Große | Angeblich ist einem Koch dabei der Palatschinken zerrissen.
Welche Waffe trugen Ritter beim Turnier zu Pferd? | Lanze | Muskete | Bumerang | Harpune | Ziel war es, den Gegner aus dem Sattel zu heben.
Woher kamen die Wikinger? | Aus Skandinavien | Aus Nordafrika | Aus Griechenland | Aus der Mongolei | Hörner hatten ihre Helme übrigens keine.

# HIS 3
Welches Land wurde 1941 in Pearl Harbor angegriffen? | USA | China | Großbritannien | Australien | Danach traten die USA in den Zweiten Weltkrieg ein.
Zwischen wem spielte sich der Kalte Krieg vor allem ab? | USA und Sowjetunion | USA und China | England und Frankreich | Deutschland und Polen | Er hieß „kalt“, weil beide nie direkt gegeneinander kämpften.
Wer war im Zweiten Weltkrieg die meiste Zeit britischer Premierminister? | Winston Churchill | Charles de Gaulle | Margaret Thatcher | Theodore Roosevelt | Später bekam er sogar den Literaturnobelpreis.
Wer führte Indien ohne Gewalt in die Unabhängigkeit? | Mahatma Gandhi | Nelson Mandela | Indira Gandhi | Dalai Lama | 1947 zog sich Großbritannien zurück.
In welchem Land kämpfte Nelson Mandela gegen die Apartheid? | Südafrika | Simbabwe | Kenia | Nigeria | Er saß 27 Jahre im Gefängnis und wurde danach Präsident.
Wer hielt die berühmte Rede „I Have a Dream“? | Martin Luther King | Malcolm X | John F. Kennedy | Barack Obama | 1963 vor 250.000 Menschen in Washington.
Welche Maschine brachte die Industrielle Revolution ins Rollen? | Dampfmaschine | Druckerpresse | Dieselmotor | Fließband | James Watt machte sie richtig brauchbar.
Welche zweite Stadt traf nach Hiroshima eine Atombombe? | Nagasaki | Tokio | Osaka | Kyoto | Drei Tage später, am 9. August 1945.
In welchem Jahr stürzten die Türme des World Trade Centers ein? | 2001 | 1998 | 2003 | 2005 | Am 11. September.
Welche antike Stadt gilt als Wiege der Demokratie? | Athen | Sparta | Rom | Karthago | Mitstimmen durften aber nur freie Männer.
Wer machte die Glühbirne alltagstauglich? | Thomas Edison | Nikola Tesla | Alexander Graham Bell | Carl Benz | Er meldete über 1.000 Patente an.
In welchem Jahr bekam Österreich den Staatsvertrag? | 1955 | 1945 | 1938 | 1995 | Unterzeichnet am 15. Mai im Schloss Belvedere.
Wann trat Österreich der Europäischen Union bei? | 1995 | 1989 | 2002 | 1985 | Zusammen mit Schweden und Finnland.
In welcher Stadt wurde 1914 Thronfolger Franz Ferdinand erschossen? | Sarajevo | Belgrad | Budapest | Prag | Das Attentat war der Auslöser für den Ersten Weltkrieg.
Wer druckte in Europa als Erster mit beweglichen Lettern? | Johannes Gutenberg | Martin Luther | Leonardo da Vinci | Galileo Galilei | Um 1450 in Mainz.
Welche Krankheit nannte man den „Schwarzen Tod“? | Pest | Cholera | Pocken | Malaria | Im 14. Jahrhundert starb etwa ein Drittel der Europäer daran.
Wer war 1961 der erste Mensch im Weltall? | Juri Gagarin | Neil Armstrong | Alan Shepard | John Glenn | Sein Flug dauerte 108 Minuten.
Auf welcher Insel starb Napoleon in Verbannung? | St. Helena | Elba | Korsika | Malta | Von Elba war er noch entkommen, von St. Helena nicht mehr.
Welcher Feldherr zog mit Elefanten über die Alpen? | Hannibal | Julius Cäsar | Alexander der Große | Attila | 218 vor Christus, um Rom anzugreifen.
Wie oft belagerten die Osmanen Wien? | Zweimal | Einmal | Dreimal | Fünfmal | 1529 und 1683, beide Male ohne Erfolg.
Wer veröffentlichte 1517 die 95 Thesen? | Martin Luther | Johannes Calvin | Jan Hus | Thomas Müntzer | Damit begann die Reformation.
Welcher US-Präsident wurde 1963 in Dallas erschossen? | John F. Kennedy | Abraham Lincoln | Richard Nixon | Ronald Reagan | Lincoln wurde ebenfalls ermordet, aber 1865 in Washington.
Welche Stadt begrub der Vesuv im Jahr 79 unter Asche? | Pompeji | Karthago | Troja | Syrakus | Die Asche hat Häuser, Brote und sogar Graffiti bewahrt.
Welche Kaiserin führte in Österreich die Schulpflicht ein? | Maria Theresia | Elisabeth | Katharina die Große | Zita | 1774 mit der „Allgemeinen Schulordnung“.
Welcher Pharao wurde durch sein 1922 entdecktes Grab weltberühmt? | Tutanchamun | Ramses II. | Cheops | Echnaton | Allein der innerste Sarg besteht aus über 100 Kilo Gold.
Welche Stadt hieß früher Konstantinopel? | Istanbul | Athen | Alexandria | Damaskus | Noch früher hieß sie Byzanz.
Wer wurde „Sonnenkönig“ genannt? | Ludwig XIV. | Ludwig XVI. | Heinrich VIII. | Friedrich der Große | Er ließ Schloss Versailles ausbauen und regierte 72 Jahre.
Welches Volk baute Machu Picchu? | Inka | Azteken | Maya | Olmeken | Um 1450, auf rund 2.400 Metern Höhe.
In welcher Stadt ordneten 1814/15 Europas Herrscher den Kontinent neu? | Wien | Paris | Berlin | London | Beim Wiener Kongress wurde angeblich mehr getanzt als verhandelt.

# HIS 5
In welchem Jahr landeten die Alliierten in der Normandie? | 1944 | 1941 | 1943 | 1945 | Am 6. Juni, dem D-Day.
Wie versorgten die Westmächte 1948/49 das abgeriegelte West-Berlin? | Mit Flugzeugen | Mit U-Booten | Mit Lkw-Kolonnen | Mit Zügen | Die Berliner nannten sie Rosinenbomber.
Welcher Skandal kostete Richard Nixon das Präsidentenamt? | Watergate | Irangate | Pentagon Papers | Lewinsky-Affäre | Er trat 1974 als bisher einziger US-Präsident zurück.
In welcher Stadt standen nach 1945 führende Nazis vor Gericht? | Nürnberg | München | Den Haag | Berlin | Die Prozesse begannen im November 1945.
Wer war Spartacus? | Anführer eines Sklavenaufstands | Römischer Kaiser | Griechischer Philosoph | General von Karthago | Er war vorher Gladiator.
Welche Krankheit tötete ab 1918 mehr Menschen als der Erste Weltkrieg? | Spanische Grippe | Cholera | Schwarze Pest | Tuberkulose | Sie kam wahrscheinlich gar nicht aus Spanien.
Welches Volk schuf unter Dschingis Khan ein riesiges Weltreich? | Mongolen | Hunnen | Perser | Chinesen | Es wurde das größte zusammenhängende Landreich der Geschichte.
Seit wann gibt es Euro-Bargeld? | 2002 | 1999 | 1995 | 2004 | Auf Konten gab es den Euro schon drei Jahre vorher.
Wie hieß der letzte Kaiser von Österreich? | Karl I. | Franz Joseph I. | Ferdinand I. | Otto I. | Er regierte nur von 1916 bis 1918.
Wer war 1963 die erste Frau im Weltall? | Walentina Tereschkowa | Sally Ride | Peggy Whitson | Christa McAuliffe | Sie umkreiste die Erde 48 Mal.
In welchem Jahr wurde Karl der Große zum Kaiser gekrönt? | 800 | 476 | 1000 | 1066 | Zu Weihnachten in Rom, vom Papst persönlich.
Welche Schlacht besiegelte 1815 Napoleons Ende? | Waterloo | Austerlitz | Trafalgar | Borodino | Der Ort liegt im heutigen Belgien.
Seit wann dürfen Frauen in Österreich wählen? | 1918 | 1945 | 1901 | 1971 | In der Schweiz auf Bundesebene erst seit 1971.
Wann begann der Dreißigjährige Krieg? | 1618 | 1517 | 1701 | 1756 | Auslöser war der Prager Fenstersturz.
Wer startete die erste Weltumsegelung, starb aber unterwegs? | Ferdinand Magellan | Francis Drake | James Cook | Amerigo Vespucci | Von rund 240 Männern kamen auf dem letzten Schiff nur 18 zurück.
Wie heißt der römische Grenzwall im Norden Englands? | Hadrianswall | Limes | Offa’s Dyke | Atlantikwall | Er war etwa 117 Kilometer lang.
Mit welchem Programm halfen die USA Europa nach 1945 beim Wiederaufbau? | Marshallplan | New Deal | Morgenthau-Plan | Dawes-Plan | Benannt nach Außenminister George C. Marshall.
Wer erreichte 1911 als Erster den Südpol? | Roald Amundsen | Robert Falcon Scott | Ernest Shackleton | Fridtjof Nansen | Scott kam fünf Wochen später und starb auf dem Rückweg.
Welches Land verkaufte 1867 Alaska an die USA? | Russland | Großbritannien | Kanada | Spanien | Für 7,2 Millionen Dollar, also rund 2 Cent pro 4.000 Quadratmeter.
Was landete 1773 aus Protest im Hafen von Boston? | Tee | Tabak | Gold | Baumwolle | Die „Boston Tea Party“ war ein Protest gegen britische Steuern.
Wie viele Ehefrauen hatte Heinrich VIII. von England? | 6 | 4 | 8 | 12 | Zwei davon ließ er hinrichten.
Welches fertig gebaute Atomkraftwerk ging in Österreich nie in Betrieb? | Zwentendorf | Hainburg | Temelín | Theiß | 50,5 Prozent stimmten 1978 dagegen.
Wer rief 1955 „Österreich ist frei!“? | Leopold Figl | Julius Raab | Karl Renner | Bruno Kreisky | Er sagte es im Belvedere, nicht wie oft erzählt am Balkon.
Welcher Kaiser machte im Jahr 330 Byzanz zur neuen Hauptstadt des Römischen Reichs? | Konstantin | Nero | Augustus | Marc Aurel | Er benannte die Stadt gleich nach sich selbst: Konstantinopel.
Wie hieß der letzte russische Zar? | Nikolaus II. | Alexander III. | Peter der Große | Iwan der Schreckliche | Er musste 1917 abdanken.
Vor ungefähr wie vielen Jahren lebte Ötzi? | 5.300 | 1.200 | 2.000 | 25.000 | Er starb durch einen Pfeilschuss in die Schulter.
Zwischen welchen Ländern tobte der Hundertjährige Krieg? | England und Frankreich | Spanien und Portugal | Schweden und Russland | Österreich und Preußen | Er dauerte sogar 116 Jahre, von 1337 bis 1453.

# HIS 10
In welchem Jahr war die Kubakrise? | 1962 | 1953 | 1968 | 1979 | 13 Tage lang drohte ein Atomkrieg.
Welche Stadt gilt als Geburtsort der Renaissance? | Florenz | Venedig | Rom | Mailand | Dank reicher Familien wie den Medici.
Welches Rauschgift löste 1839 einen Krieg zwischen England und China aus? | Opium | Kokain | Tabak | Cannabis | Am Ende bekam Großbritannien Hongkong.
Gegen wen baute China in der Ming-Zeit die Große Mauer aus? | Gegen die Mongolen | Gegen die Russen | Gegen die Japaner | Gegen die Inder | Der bekannteste Teil stammt aus dieser Zeit ab 1368.
In welchem Jahr eroberten die Osmanen Konstantinopel? | 1453 | 1204 | 1529 | 1683 | Damit endete das Byzantinische Reich.
Welche Gegner führten 1896 den kürzesten Krieg der Geschichte? | Großbritannien und Sansibar | Frankreich und Monaco | Spanien und Kuba | Italien und San Marino | Nach etwa 40 Minuten war alles vorbei.
Warum folgte 1582 auf den 4. Oktober gleich der 15. Oktober? | Neuer Kalender | Pest in Rom | Verlorene Wette des Papstes | Sonnenfinsternis | Papst Gregor XIII. führte den gregorianischen Kalender ein.
Wie lautete der Deckname für die Landung der Alliierten in der Normandie? | Overlord | Barbarossa | Market Garden | Seelöwe | Der D-Day war der 6. Juni 1944.
Welches Land führte 1893 als erstes das Frauenwahlrecht ein? | Neuseeland | Finnland | USA | Norwegen | Finnland folgte 1906 als erstes Land Europas.
In welchem Jahr eroberte Wilhelm der Eroberer England? | 1066 | 987 | 1215 | 1415 | In der Schlacht bei Hastings, erzählt auf dem Teppich von Bayeux.
Auf welchem Schiff reiste Charles Darwin um die Welt? | Beagle | Endeavour | Bounty | Mayflower | Fast fünf Jahre lang, und er war ständig seekrank.
Welcher Friedensschluss beendete den Dreißigjährigen Krieg? | Westfälischer Friede | Augsburger Religionsfriede | Friede von Utrecht | Friede von Campo Formio | 1648 in Münster und Osnabrück.
Welcher Herrscher ließ die Terrakotta-Armee bauen? | Qin Shihuangdi | Dschingis Khan | Kublai Khan | Puyi | Er war der erste Kaiser von China.
Welche Stadt war die erste Hauptstadt der USA unter George Washington? | New York | Philadelphia | Boston | Washington, D.C. | Dort legte er 1789 seinen Amtseid ab.
Wer führte 1809 den Tiroler Aufstand gegen Bayern und Franzosen an? | Andreas Hofer | Josef Speckbacher | Michael Gaismair | Peter Anich | Gekämpft wurde vor allem am Bergisel.
Wer war sowjetischer Staatschef während der Kubakrise? | Nikita Chruschtschow | Josef Stalin | Leonid Breschnew | Juri Andropow | 1962 stand die Welt 13 Tage lang am Rand eines Atomkriegs.
Wie hieß Linz zur Römerzeit? | Lentia | Juvavum | Vindobona | Iuvenna | Juvavum war Salzburg, Vindobona war Wien.
Wer entzifferte 1822 die Hieroglyphen? | Jean-François Champollion | Howard Carter | Heinrich Schliemann | Alexander von Humboldt | Geholfen hat ihm der Stein von Rosette.
Welcher österreichische Kanzler wurde 1934 beim Juliputsch ermordet? | Engelbert Dollfuß | Kurt Schuschnigg | Ignaz Seipel | Johann Schober | Die Täter waren österreichische Nationalsozialisten.
Wer grub im 19. Jahrhundert Troja aus? | Heinrich Schliemann | Howard Carter | Arthur Evans | Giovanni Belzoni | Er suchte mit Homers „Ilias“ in der Hand.

# HIS 20
Welcher römische Kaiser wollte angeblich sein Pferd zum Konsul machen? | Caligula | Nero | Tiberius | Commodus | Vespasian | Claudius | Es hieß Incitatus und hatte einen Stall aus Marmor.
Wo schlugen die Germanen im Jahr 9 drei römische Legionen? | Im Teutoburger Wald | Auf dem Lechfeld | Auf den Katalaunischen Feldern | An der Milvischen Brücke | Am Limes bei Mainz | Bei den Pontinischen Sümpfen | Der Anführer Arminius war selbst römischer Offizier.
In welchem Land platzte 1637 eine Spekulationsblase mit Tulpen? | Niederlande | Türkei | England | Belgien | Frankreich | Portugal | Eine einzige Zwiebel kostete zeitweise so viel wie ein Haus.
Welche Firma gab als erste frei handelbare Aktien aus? | Niederländische Ostindien-Kompanie | Deutsche Hanse | Bank der Medici | Hudson’s Bay Company | Britische Ostindien-Kompanie | Fugger aus Augsburg | 1602 in Amsterdam.
Welcher Friedensvertrag regelte 1919 das Ende des Ersten Weltkriegs für Österreich? | Saint-Germain | Versailles | Trianon | Sèvres | Neuilly | Brest-Litowsk | Versailles galt für Deutschland, Trianon für Ungarn.
Welcher englische König musste 1215 die Magna Carta besiegeln? | Johann Ohneland | Richard Löwenherz | Wilhelm der Eroberer | Eduard I. | Heinrich II. | Eduard der Bekenner | Er war der jüngere Bruder von Richard Löwenherz.
Aus welchem Herrscherhaus stammte Kleopatra? | Ptolemäer | Ramessiden | Seleukiden | Achämeniden | Sassaniden | Antoniden | Sie war griechisch-makedonischer Abstammung.
Welches Geschlecht herrschte bis 1246 über Österreich? | Babenberger | Wittelsbacher | Staufer | Welfen | Luxemburger | Hohenzollern | Danach kam nach kurzer Zeit unter Ottokar II. die Herrschaft der Habsburger.
In welchem Jahr endete das Weströmische Reich? | 476 | 395 | 410 | 527 | 455 | 500 | Odoaker setzte den letzten Kaiser ab, der war noch ein Bub.
Welche Schlacht verlor Österreich 1866 gegen Preußen? | Königgrätz | Solferino | Aspern | Leuthen | Austerlitz | Kolin | Danach hatte Preußen in Deutschland das Sagen.
Nach welcher Schlacht entstand die Idee zum Roten Kreuz? | Solferino | Waterloo | Sedan | Verdun | Königgrätz | Leipzig | Henry Dunant sah 1859 die vielen Verwundeten.
Mit welcher Raumkapsel flog die Hündin Laika ins All? | Sputnik 2 | Sputnik 1 | Wostok 1 | Luna 2 | Wostok 2 | Sojus 1 | Am 3. November 1957, einen Rückflug hatte niemand geplant.
Wie hieß die US-Geheimaktion, die deutsche Raketenforscher in die USA holte? | Paperclip | Gladio | Ajax | Mincemeat | Manhattan | Barbarossa | Darunter war auch Wernher von Braun.
Ab welchem Jahr gab es in Österreich den Schilling? | 1925 | 1918 | 1945 | 1955 | 1933 | 1938 | Er löste die Krone ab, die fast nichts mehr wert war.
Welches Volk plünderte 410 unter Alarich Rom? | Westgoten | Vandalen | Hunnen | Langobarden | Ostgoten | Burgunder | Die Vandalen kamen erst 455.
Welche Königin von England regierte nur neun Tage? | Jane Grey | Anne Boleyn | Maria Stuart | Catherine Howard | Maria I. | Anne Neville | Mit etwa 17 Jahren wurde sie hingerichtet.
Welcher Vertrag teilte 1494 die neue Welt zwischen Spanien und Portugal auf? | Tordesillas | Fontainebleau | Saint-Germain | Verdun | Zaragoza | Lissabon | Darum spricht man in Brasilien heute Portugiesisch.
In welchem Jahr landete die „Mayflower“ in Amerika? | 1620 | 1492 | 1666 | 1776 | 1588 | 1692 | Darauf geht das Thanksgiving-Fest zurück.
In welchem Jahr wütete der Große Brand von London? | 1666 | 1212 | 1349 | 1812 | 1588 | 1707 | Das Feuer begann in einer Bäckerei in der Pudding Lane.
Wann wurde die Todesstrafe in Österreich vollständig abgeschafft? | 1968 | 1918 | 1945 | 1987 | 1955 | 1975 | Im normalen Strafverfahren gab es sie seit 1950 nicht mehr.
Welcher Pharao wollte in Ägypten nur mehr einen einzigen Gott erlauben? | Echnaton | Ramses II. | Thutmosis III. | Cheops | Tutanchamun | Sethos I. | Seine Frau war Nofretete.
Welche Stadt zerstörten die Römer 146 vor Christus nach drei Kriegen? | Karthago | Sparta | Alexandria | Troja | Syrakus | Babylon | Dass sie Salz auf die Felder streuten, ist eine Legende.
Wie hieß das Flugzeug, das die Atombombe auf Hiroshima abwarf? | Enola Gay | Bockscar | Memphis Belle | Spruce Goose | Lucky Lady | Air Force One | Benannt nach der Mutter des Piloten. Bockscar flog nach Nagasaki.

# NAT 1
Welche Sprache gestaltet das Aussehen einer Webseite? | CSS | SQL | HTML | PHP | HTML baut die Struktur, CSS macht sie schön.
Wie viele Bit hat ein Byte? | 8 | 4 | 10 | 16 | Damit gehen 256 verschiedene Werte.
Wie heißt der Stecker an einem normalen Netzwerkkabel? | RJ45 | HDMI | USB-C | VGA | Im LAN steckt er in Router, Switch und PC.
Wie nennt man Betrug mit gefälschten E-Mails? | Phishing | Fishing | Streaming | Hosting | Man soll dabei Passwörter „herausfischen“.
Wofür steht LAN? | Local Area Network | Large Access Node | Long Air Network | Linked App Net | WLAN ist dasselbe ohne Kabel.
Mit welchem Befehl prüft man, ob ein Rechner im Netz antwortet? | ping | copy | dir | print | Benannt nach dem Geräusch vom U-Boot-Sonar.
Wie viele Beine hat eine Spinne? | 8 | 6 | 10 | 12 | Insekten haben sechs, Spinnen sind also keine Insekten.
Welcher Planet ist der Sonne am nächsten? | Merkur | Venus | Mars | Erde | Der heißeste ist trotzdem die Venus.
Welche chemische Formel hat Wasser? | H₂O | CO₂ | O₂ | NaCl | Zwei Teile Wasserstoff, ein Teil Sauerstoff.
Welches ist das größte Tier der Erde? | Blauwal | Elefant | Pottwal | Giraffe | Sein Herz ist fast so schwer wie ein kleines Auto.
Welches Tier ist an Land am schnellsten? | Gepard | Löwe | Windhund | Strauß | Er schafft rund 100 km/h, aber nur wenige hundert Meter lang.
Welchen Planeten nennt man den „Roten Planeten“? | Mars | Jupiter | Venus | Saturn | Die Farbe kommt von Eisenoxid, also Rost.
Aus wie vielen Bit besteht ein Byte? | 8 | 2 | 10 | 16 | Damit lassen sich 256 verschiedene Werte darstellen.
Womit misst man die Temperatur? | Thermometer | Barometer | Tachometer | Hygrometer | Das Barometer misst den Luftdruck, das Hygrometer die Feuchtigkeit.
Welches Metall zieht ein Magnet an? | Eisen | Gold | Aluminium | Kupfer | Außerdem noch Nickel und Kobalt.
Welches dieser Tiere ist KEIN Säugetier? | Pinguin | Delfin | Fledermaus | Igel | Pinguine sind Vögel und legen Eier.
Wie heißt das Junge vom Pferd? | Fohlen | Kalb | Kitz | Frischling | Es kann schon kurz nach der Geburt stehen.
Mit welchem Gas füllt man Ballons, damit sie schweben? | Helium | Stickstoff | Sauerstoff | Kohlendioxid | Helium ist leichter als Luft und brennt nicht.
Welches Tier hält Winterschlaf? | Igel | Reh | Fuchs | Hase | Sein Herz schlägt dann nur mehr wenige Male pro Minute.
Wofür steht „WWW“? | World Wide Web | World Web Window | Wide World Wire | Web With Words | Erfunden 1989 von Tim Berners-Lee am CERN.
Welches Betriebssystem hat einen Pinguin als Maskottchen? | Linux | Windows | macOS | Android | Er heißt Tux.
Wie viele Planeten hat unser Sonnensystem? | 8 | 7 | 9 | 12 | Pluto zählt seit 2006 nicht mehr dazu.
Welches Organ pumpt das Blut durch den Körper? | Herz | Lunge | Leber | Niere | Rund 100.000 Schläge pro Tag.

# NAT 3
Welche dieser IP-Adressen ist privat? | 192.168.1.10 | 8.8.8.8 | 172.217.4.1 | 1.1.1.1 | Der ganze Bereich 192.168 ist für Heimnetze reserviert.
Wie viele Hosts passen in ein /24-Netz? | 254 | 256 | 128 | 512 | Netzadresse und Broadcast fallen weg.
Auf welcher OSI-Schicht arbeitet ein normaler Switch? | Schicht 2 | Schicht 1 | Schicht 3 | Schicht 7 | Er schaut auf die MAC-Adressen.
Wie lang ist eine IPv6-Adresse? | 128 Bit | 32 Bit | 48 Bit | 64 Bit | Eine IPv4-Adresse hat 32 Bit, eine MAC-Adresse 48.
Welcher Linux-Befehl ändert die Rechte einer Datei? | chmod | chown | ls | sudo | chown ändert den Besitzer.
Was ist hexadezimal FF in dezimal? | 255 | 256 | 128 | 15 | 15 mal 16 plus 15.
Welche RAID-Art spiegelt die Daten auf zwei Platten? | RAID 1 | RAID 0 | RAID 5 | RAID 6 | Fällt eine Platte aus, ist alles noch da.
Wie viele Schichten hat das OSI-Modell? | 7 | 4 | 5 | 8 | Ganz oben steht die Anwendungsschicht.
Welche ist die unterste Schicht im OSI-Modell? | Bitübertragung | Vermittlung | Transport | Anwendung | Kabel, Stecker und Signale.
Auf welcher OSI-Schicht arbeiten TCP und UDP? | Schicht 4 | Schicht 2 | Schicht 3 | Schicht 7 | Das ist die Transportschicht.
Welches Protokoll verteilt automatisch IP-Adressen? | DHCP | DNS | FTP | SMTP | DNS übersetzt dafür Namen in IP-Adressen.
Wie viele Bit hat eine IPv4-Adresse? | 32 | 48 | 64 | 128 | 128 hat IPv6, 48 hat eine MAC-Adresse.
Welche Adresse ist der eigene Rechner? | 127.0.0.1 | 192.168.0.1 | 255.255.255.0 | 8.8.8.8 | Auch „localhost“ genannt.
Welchen Port benutzt SSH? | 22 | 21 | 23 | 25 | 23 ist Telnet und unverschlüsselt.
Mit welchem HTML-Tag macht man einen Link? | <a> | <link> | <href> | <p> | „href“ ist das Attribut mit der Adresse.
Welchen Index hat das erste Element eines Arrays in C++ oder JavaScript? | 0 | 1 | −1 | 10 | Darum ist das letzte Element immer Länge minus 1.
Was ergibt 7 % 3 in C++? | 1 | 2 | 0 | 2,33 | Modulo gibt den Rest der Division.
Mit welchem SQL-Befehl liest man Daten aus? | SELECT | GET | READ | OPEN | Mit WHERE schränkt man ein, was man bekommt.
Wie lautet das ohmsche Gesetz? | U = R · I | P = U · I | E = m · c² | F = m · a | Spannung ist Widerstand mal Strom.
Welche Laufzeit hat Quicksort im Durchschnitt? | O(n log n) | O(n) | O(n²) | O(log n) | Im schlechtesten Fall sind es aber O(n²).
Welche dieser IP-Adressen ist eine private? | 172.20.5.1 | 172.40.5.1 | 192.169.1.1 | 11.0.0.1 | Privat ist 172.16.0.0 bis 172.31.255.255.
Wie viele Geräte passen in ein /26-Netz? | 62 | 64 | 30 | 126 | 64 Adressen minus Netz- und Broadcast-Adresse.
Welche Zahl ist hexadezimal 2F? | 47 | 31 | 45 | 215 | 2 mal 16 plus 15.
Wie viele Bit sind ein Nibble? | 4 | 2 | 6 | 16 | Also genau eine Hexadezimalziffer.
In welcher Reihenfolge läuft der TCP-Handshake ab? | SYN, SYN-ACK, ACK | ACK, SYN, FIN | SYN, ACK, FIN | HELLO, OK, ACK | Erst danach werden Daten übertragen.
Welchen Port benutzt DNS? | 53 | 67 | 110 | 143 | 67 ist DHCP, 110 POP3 und 143 IMAP.
Auf welcher OSI-Schicht arbeitet ein klassischer Router? | Schicht 3 | Schicht 1 | Schicht 2 | Schicht 7 | Die Vermittlungsschicht. Ein Switch arbeitet auf Schicht 2.
Welchen Port benutzt HTTPS normalerweise? | 443 | 80 | 22 | 25 | Port 80 ist HTTP ohne Verschlüsselung, 22 ist SSH.
Wofür steht die Abkürzung CPU? | Central Processing Unit | Computer Power Unit | Core Program Utility | Central Program Upload | Der Hauptprozessor, das Rechenherz vom Computer.
Für welches Element steht „Au“? | Gold | Silber | Aluminium | Kupfer | Vom lateinischen „aurum“.
Welches ist das größte Organ des Menschen? | Haut | Leber | Lunge | Magen | Beim Erwachsenen bis zu zwei Quadratmeter.
Wie viele Knochen hat ein erwachsener Mensch ungefähr? | 206 | 106 | 306 | 412 | Babys haben rund 300, viele wachsen später zusammen.
Wie schnell ist Licht im Vakuum? | ca. 300.000 km/s | ca. 30.000 km/s | ca. 3.000 km/s | ca. 3 Millionen km/s | In einer Sekunde siebeneinhalb Mal um die Erde.
Wie viele Herzen hat ein Oktopus? | 3 | 1 | 2 | 8 | Und neun Gehirne: ein großes und eines pro Arm.
Welcher Vogel kann rückwärts fliegen? | Kolibri | Schwalbe | Falke | Specht | Er schlägt bis zu 80 Mal pro Sekunde mit den Flügeln.
In welcher Einheit misst man elektrischen Widerstand? | Ohm | Volt | Ampere | Watt | Das Zeichen dafür ist das griechische Omega.
Wie lange braucht das Licht von der Sonne zur Erde? | ca. 8 Minuten | ca. 8 Sekunden | ca. 8 Stunden | ca. 8 Tage | Wir sehen die Sonne also immer in der Vergangenheit.
Welches Gas macht den größten Teil unserer Luft aus? | Stickstoff | Sauerstoff | Kohlendioxid | Argon | Rund 78 Prozent, Sauerstoff nur 21 Prozent.
Wie heißt die Wissenschaft von Dinosauriern und Fossilien? | Paläontologie | Archäologie | Ornithologie | Geologie | Archäologen untersuchen menschliche Kulturen, keine Dinos.
Wofür steht RAM? | Random Access Memory | Read And Modify | Rapid Action Module | Run All Memory | Der Arbeitsspeicher vergisst alles, wenn der Strom weg ist.
Welche Dezimalzahl ist binär 1010? | 10 | 5 | 8 | 12 | 8 + 0 + 2 + 0.
Welcher Himmelskörper verlor 2006 seinen Planetenstatus? | Pluto | Ceres | Eris | Neptun | Er gilt seither als Zwergplanet.
Wie heißt der größte Planet unseres Sonnensystems? | Jupiter | Saturn | Neptun | Uranus | Er wiegt mehr als doppelt so viel wie alle anderen Planeten zusammen.
Womit orientieren sich Fledermäuse im Dunkeln? | Ultraschall-Echo | Wärmebild | Geruch | Magnetfeld-Radar | Sie rufen und hören, was zurückkommt.
Welchen pH-Wert hat reines Wasser? | 7 | 0 | 4 | 14 | Unter 7 ist sauer, über 7 basisch.
Mit welchem Vorgang machen Pflanzen aus Licht Zucker? | Photosynthese | Fermentation | Zellatmung | Osmose | Dabei entsteht nebenbei unser Sauerstoff.
Wie viele Zähne hat ein komplettes Gebiss mit Weisheitszähnen? | 32 | 24 | 28 | 36 | Ohne Weisheitszähne sind es 28.

# NAT 5
Wie viel ist die Wurzel aus 1.764? | 42 | 38 | 44 | 48 | Und nebenbei die Antwort auf alles in „Per Anhalter durch die Galaxis“.
Wie viele Sekunden hat ein Tag? | 86.400 | 64.800 | 72.000 | 96.400 | 24 mal 60 mal 60.
Welche Programmiersprache entstand 1995 in nur etwa zehn Tagen? | JavaScript | TypeScript | Python | ActionScript | Brendan Eich schrieb sie für den Netscape-Browser.
Wer gilt als erste Programmiererin der Welt? | Ada Lovelace | Marie Curie | Grace Hopper | Margaret Hamilton | Sie schrieb schon um 1843 ein Programm für eine nie gebaute Maschine.
Wo liegt der absolute Nullpunkt? | −273,15 °C | −100 °C | −196 °C | −459,67 °C | −459,67 stimmt auch, aber nur in Fahrenheit.
Welche Blutgruppe ist der Universalspender? | 0 negativ | AB positiv | A positiv | B negativ | AB positiv ist dafür der Universalempfänger.
Wer entdeckte 1928 das Penicillin? | Alexander Fleming | Robert Koch | Louis Pasteur | Wilhelm Röntgen | Durch Zufall, weil eine Probe verschimmelt war.
Welcher Österreicher entdeckte die Blutgruppen? | Karl Landsteiner | Ignaz Semmelweis | Erwin Schrödinger | Sigmund Freud | Dafür bekam er 1930 den Nobelpreis.
Worum geht es beim Gedankenexperiment „Schrödingers Katze“? | Quantenmechanik | Evolution | Relativitätstheorie | Vererbung | Die Katze ist zugleich tot und lebendig, bis man nachschaut.
Welches Tier hat blaues Blut? | Pfeilschwanzkrebs | Feuersalamander | Regenwurm | Gottesanbeterin | Es enthält Kupfer statt Eisen und wird in der Medizin verwendet.
Welcher Planet dreht sich „liegend“ um die Sonne? | Uranus | Neptun | Saturn | Mars | Seine Achse ist um fast 98 Grad gekippt.
Wie viele Chromosomen hat eine normale menschliche Körperzelle? | 46 | 23 | 48 | 64 | 23 Paare. Schimpansen haben 48.
Wie heißt der direkte Übergang von fest zu gasförmig? | Sublimation | Kondensation | Diffusion | Kristallisation | Trockeneis macht genau das.
Nach wem ist Bluetooth benannt? | Einem Wikingerkönig | Einem Hai | Einem Zahnarzt | Einem Programmierer | König Harald Blauzahn einte Dänemark, Bluetooth verbindet Geräte.
Womit gibt man die Schärfe von Chilis an? | Scoville | Mohs | Beaufort | Richter | Eine normale Jalapeño hat rund 2.500 bis 8.000 Scoville.
Welcher ist der kleinste Knochen im menschlichen Körper? | Steigbügel | Amboss | Kniescheibe | Zehenglied | Er sitzt im Mittelohr und ist rund 3 Millimeter lang.
Welches Protein transportiert den Sauerstoff im Blut? | Hämoglobin | Insulin | Keratin | Kollagen | Es enthält Eisen und macht das Blut rot.
Welche Wolke bringt Gewitter? | Cumulonimbus | Cirrus | Stratus | Altostratus | Sie kann bis in über 10 Kilometer Höhe wachsen.
Wer knackte im Zweiten Weltkrieg maßgeblich den Enigma-Code? | Alan Turing | Konrad Zuse | John von Neumann | Charles Babbage | In Bletchley Park, aufbauend auf Vorarbeit aus Polen.

# NAT 10
Welcher Mond ist der größte im Sonnensystem? | Ganymed | Titan | Europa | Kallisto | Er umkreist den Jupiter und ist größer als der Merkur.
Welche in Wien geborene Hollywood-Schauspielerin erfand ein Funk-Frequenzsprungverfahren? | Hedy Lamarr | Romy Schneider | Marlene Dietrich | Paula Wessely | Die Idee steckt bis heute in Techniken wie Bluetooth.
Wie lange ist die Halbwertszeit von Kohlenstoff-14 ungefähr? | 5.700 Jahre | 570 Jahre | 57.000 Jahre | 570.000 Jahre | Damit bestimmt man das Alter von Funden wie Ötzi.
Welches Element ist neben Quecksilber bei 20 °C flüssig? | Brom | Jod | Gallium | Natrium | Gallium schmilzt erst bei knapp 30 °C, also in der Hand.
Welcher Österreicher stellte das Ausschließungsprinzip der Quantenphysik auf? | Wolfgang Pauli | Erwin Schrödinger | Ludwig Boltzmann | Christian Doppler | Dafür gab es 1945 den Nobelpreis.
Wie hieß 1988 einer der ersten Würmer im Internet? | Morris-Wurm | ILOVEYOU | Stuxnet | Melissa | Ein Student legte damit Tausende Rechner lahm.
Welches Tier macht würfelförmige Haufen? | Wombat | Koala | Biber | Gürteltier | So kullern sie nicht weg und markieren das Revier.
Welches Mineral hat auf der Mohs-Skala die Härte 1? | Talk | Gips | Kalzit | Quarz | Man kann es mit dem Fingernagel zerkratzen. Diamant hat 10.
In welchem Bereich schaut das James-Webb-Teleskop hauptsächlich? | Infrarot | Ultraviolett | Röntgen | Radiowellen | Darum muss es extrem kalt gehalten werden.
Welches ist das häufigste Metall in der Erdkruste? | Aluminium | Eisen | Kupfer | Titan | Rund 8 Prozent, Eisen etwa 5 Prozent.
Was misst ein Anemometer? | Windgeschwindigkeit | Luftfeuchtigkeit | Erdbebenstärke | Lichtstärke | Die drehenden Schalen auf Wetterstationen sind eines.
In welchem Organ liegen die Langerhans-Inseln? | Bauchspeicheldrüse | Nebennierenrinde | Schilddrüse | Leber | Dort wird das Insulin gebildet.
Welches Tier hat die größten Augen? | Kolosskalmar | Blauwal | Koboldmaki | Vogel Strauß | Rund 27 Zentimeter Durchmesser, größer als ein Fußball.
Welcher Stern ist unserer Sonne am nächsten? | Proxima Centauri | Epsilon Eridani | Beteigeuze | Polarstern | Gut 4,2 Lichtjahre weit weg.
Wer baute 1941 den ersten funktionsfähigen programmgesteuerten Computer, die Z3? | Konrad Zuse | Alan Turing | Charles Babbage | Howard Aiken | In Berlin, aus rund 2.000 alten Relais.
Welche Physikerin aus Wien war an der Entdeckung der Kernspaltung beteiligt, ging beim Nobelpreis aber leer aus? | Lise Meitner | Marie Curie | Marietta Blau | Emmy Noether | Element 109, Meitnerium, trägt ihren Namen.
Wie heißt das Rätsel „So viele Sterne, aber wo sind dann alle Außerirdischen?“ | Fermi-Paradoxon | Zwillingsparadoxon | Olbers-Paradoxon | Russell-Paradoxon | Enrico Fermi soll es beim Mittagessen gefragt haben.
Welches Teilchen wurde 2012 am CERN nachgewiesen? | Higgs-Boson | Neutrino | Graviton | Positron | Vorhergesagt hatte man es schon 1964.
Wer entwickelte 2005 das Programm Git? | Linus Torvalds | Guido van Rossum | Richard Stallman | Bill Gates | Er brauchte es, um am Linux-Kernel weiterarbeiten zu können.
Wofür steht das Elementsymbol W? | Wolfram | Wismut | Wasserstoff | Vanadium | Es hat mit über 3.400 Grad den höchsten Schmelzpunkt aller Metalle.
Welches von Menschen gebaute Objekt ist am weitesten von der Erde entfernt? | Voyager 1 | Pioneer 10 | New Horizons | Voyager 2 | Gestartet 1977 und noch immer unterwegs.
Welches Tier hat das schwerste Gehirn? | Pottwal | Elefant | Blauwal | Orca | Rund 8 Kilo, unseres wiegt etwa 1,4.
Worin breitet sich Schall am schnellsten aus? | In Stahl | In Luft | In Wasser | Im Vakuum | Rund 5.900 Meter pro Sekunde. Im Vakuum gibt es gar keinen Schall.

# NAT 20
Welches Element hat den tiefsten Siedepunkt? | Helium | Wasserstoff | Neon | Stickstoff | Argon | Fluor | Minus 269 Grad, nur vier Grad über dem absoluten Nullpunkt.
Welches Metall leitet Strom am besten? | Silber | Kupfer | Gold | Aluminium | Platin | Eisen | Kupfer ist fast so gut und viel billiger.
Wie heißt der längste Muskel im menschlichen Körper? | Schneidermuskel | Trapezmuskel | Bizeps | Zwillingswadenmuskel | Trizeps | Großer Gesäßmuskel | Er zieht sich quer über den Oberschenkel.
Wofür stehen die Buchstaben bei RSA? | Für drei Nachnamen | Random Secure Algorithm | Royal Security Agency | Rotating Secret Access | Remote Secure Access | Reversible Shift Algorithm | Rivest, Shamir und Adleman veröffentlichten es 1977.
Wer entwickelte die Programmiersprache C? | Dennis Ritchie | Bjarne Stroustrup | James Gosling | Ken Thompson | Brian Kernighan | Guido van Rossum | Stroustrup machte daraus C++, Gosling erfand Java.
Was sollte der Computerwurm Stuxnet zerstören? | Uranzentrifugen im Iran | Banken in Russland | Kraftwerke in China | Satelliten der NASA | Wasserwerke in Israel | Ölplattformen in Norwegen | Er ließ sie zu schnell drehen und meldete den Technikern, alles sei normal.
Welcher Mathematiker bewies in Wien, dass kein Mathe-System alles beweisen kann? | Kurt Gödel | Karl Popper | Ludwig Wittgenstein | John von Neumann | David Hilbert | Alan Turing | Er war ein enger Freund von Albert Einstein.
Wofür steht das Elementsymbol Sb? | Antimon | Zinn | Strontium | Selen | Scandium | Samarium | Vom lateinischen „stibium“.
Wie viele Arten von Quarks gibt es? | 6 | 3 | 4 | 8 | 5 | 12 | Up, Down, Charm, Strange, Top und Bottom.
Welche Einheit hat das Plancksche Wirkungsquantum? | Joulesekunde | Newtonmeter | Watt pro Meter | Volt pro Sekunde | Kilogramm pro Mol | Kelvin | Seit 2019 ist darüber sogar das Kilogramm festgelegt.
Woraus besteht die Atmosphäre des Saturnmonds Titan hauptsächlich? | Stickstoff | Methan | Kohlendioxid | Wasserstoff | Helium | Ammoniak | Es regnet dort flüssiges Methan.
Wie lange dauert ein Tag auf dem Jupiter? | Knapp 10 Stunden | Knapp 30 Stunden | Rund 4 Tage | Rund 58 Tage | Knapp 24 Stunden | Rund 12 Tage | Kein Planet dreht sich schneller.
Welche Base ersetzt in der RNA das Thymin? | Uracil | Guanin | Cytosin | Adenin | Xanthin | Inosin | Die Impfungen von BioNTech und Moderna nutzen eine veränderte Form davon.
Welches Enzym verdoppelt beim Kopieren die DNA? | Polymerase | Amylase | Lipase | Lactase | Helikase | Pepsin | PCR-Tests nutzen genau dieses Enzym.
Wie heißt das Gesetz, nach dem sich die Zahl der Transistoren etwa alle zwei Jahre verdoppelt? | Mooresches Gesetz | Murphys Gesetz | Ohmsches Gesetz | Gesetz von Metcalfe | Gesetz von Amdahl | Wirths Gesetz | Gordon Moore war einer der Gründer von Intel.
Wie heißt die größte Entfernung eines Planeten von der Sonne? | Aphel | Perihel | Zenit | Apogäum | Nadir | Perigäum | Die Erde ist Anfang Juli im Aphel, also mitten im Sommer.
Welche Farbe hat die heißeste Art von Sternen? | Blau | Rot | Gelb | Weiß | Orange | Violett | Rote Sterne sind die kühlsten.

# UNT 1
Wie heißt das grüne Monster, das im Sumpf wohnt und einen sprechenden Esel als Freund hat? | Shrek | Hulk | Grinch | Yoda | Der Name kommt vom Wort „Schreck“.
In welcher Stadt leben die Simpsons? | Springfield | Quahog | South Park | Entenhausen | In welchem Bundesstaat sie liegt, bleibt ein Running Gag.
Wie heißt die Zauberschule von Harry Potter? | Hogwarts | Durmstrang | Narnia | Mordor | Durmstrang ist eine andere Schule aus der Reihe.
Wie heißt der Schneemann in „Die Eiskönigin“? | Olaf | Sven | Kristoff | Hans | Sven ist das Rentier.
Worin wohnt SpongeBob Schwammkopf? | In einer Ananas | In einem Kürbis | In einer Muschel | In einem Stiefel | Patrick wohnt unter einem Stein.
Welcher Superheld ist eigentlich Bruce Wayne? | Batman | Superman | Spider-Man | Iron Man | Er wohnt in Gotham City.
Wer ist der Vater von Luke Skywalker? | Darth Vader | Yoda | Han Solo | Obi-Wan Kenobi | Gesagt wird übrigens nie „Luke, ich bin dein Vater“.
Auf welcher Plattform läuft „Stranger Things“? | Netflix | Disney+ | Sky | Apple TV+ | Die Serie spielt in Hawkins in den 1980ern.
Wie heißt der kleine Löwe in „Der König der Löwen“? | Simba | Mufasa | Scar | Nala | „Simba“ heißt auf Suaheli einfach „Löwe“.
Bei wie vielen Zwergen wohnt Schneewittchen? | 7 | 5 | 6 | 12 | Bei Disney ist Seppl der einzige ohne Bart.
Wer spielte in „Titanic“ den Jack? | Leonardo DiCaprio | Matthew McConaughey | Brad Pitt | Joaquin Phoenix | An seiner Seite: Kate Winslet als Rose.
Aus welchem Land kommt „Squid Game“? | Südkorea | Japan | China | Thailand | Die Kinderspiele darin gibt es dort wirklich.
In welcher Serie wohnt Sheldon Cooper mit Leonard zusammen? | The Big Bang Theory | How I Met Your Mother | Two and a Half Men | Scrubs | Sheldons Platz auf dem Sofa ist heilig.
Welche Farbe haben die Schlümpfe? | Blau | Grün | Gelb | Rot | Erfunden hat sie der Belgier Peyo.
Welcher Hund ermittelte im Wiener Fernsehen mit der Polizei? | Kommissar Rex | Inspektor Columbo | Hachiko | Polizeihund Bello | Und sein Lieblingsessen waren Wurstsemmeln.
Wie heißt der gelbe Schwamm mit der eckigen Hose? | SpongeBob | Patrick | Thaddäus | Mr. Krabs | Er arbeitet als Koch in der Krossen Krabbe.
Welche kleinen gelben Wesen arbeiten für Gru? | Minions | Schlümpfe | Ewoks | Gremlins | Ihr Lieblingsessen sind Bananen.
Welches Spielzeug ist der beste Freund von Cowboy Woody? | Buzz Lightyear | Mr. Potato Head | Slinky Dog | Lotso der Bär | „Bis zur Unendlichkeit und noch viel weiter!“
Welche Waffe benutzen Jedi-Ritter? | Lichtschwert | Bogen | Laserpistole | Zauberstab | Auf Englisch heißt es „lightsaber“.

# UNT 3
Wer führte bei „Titanic“ und „Avatar“ Regie? | James Cameron | Steven Spielberg | Christopher Nolan | George Lucas | Er ist sogar selbst zum Titanic-Wrack getaucht.
Welches Fach unterrichtet Walter White in „Breaking Bad“? | Chemie | Physik | Biologie | Mathematik | Sein Deckname ist Heisenberg.
Wo wurde „Der Herr der Ringe“ gedreht? | Neuseeland | Irland | Island | Schottland | Das Auenland-Dorf kann man bei Matamata besuchen.
Welche Pille zeigt in „Matrix“ die Wahrheit? | Die rote | Die blaue | Die grüne | Die weiße | Mit der blauen vergisst man alles und wacht daheim auf.
Bei welcher Stadt ist Arnold Schwarzenegger geboren? | Graz | Linz | Innsbruck | Klagenfurt | Genauer gesagt im Ort Thal.
Wessen Gesicht zeigen die Masken in „Haus des Geldes“? | Salvador Dalí | Pablo Picasso | Guy Fawkes | Don Quijote | Guy Fawkes ist die Maske aus „V wie Vendetta“.
Von wem ist „Pulp Fiction“? | Quentin Tarantino | Martin Scorsese | Guy Ritchie | David Fincher | Er spielt darin auch selbst mit.
Wie viele Harry-Potter-Kinofilme gibt es? | 8 | 7 | 9 | 10 | Sieben Bücher, aber das letzte wurde auf zwei Filme aufgeteilt.
Welche Fischart ist Nemo? | Clownfisch | Goldfisch | Doktorfisch | Kugelfisch | Dorie ist ein Paletten-Doktorfisch.
Welches Haus hat in „Game of Thrones“ den Schattenwolf im Wappen? | Stark | Lennister | Targaryen | Baratheon | Ihr Spruch: „Der Winter naht.“
Wie heißt der Drogenboss mit den Hühner-Restaurants in „Breaking Bad“? | Gustavo Fring | Saul Goodman | Hank Schrader | Tuco Salamanca | Seine Kette heißt Los Pollos Hermanos.
In welcher Stadt spielt „Peaky Blinders“? | Birmingham | London | Liverpool | Dublin | Die Bande gab es um 1900 wirklich.
Wie heißt der Ort, in dem „Stranger Things“ spielt? | Hawkins | Riverdale | Derry | Sunnydale | In Derry treibt der Clown aus „Es“ sein Unwesen.
Welcher Superheld hat ein Schild aus Vibranium? | Captain America | Doctor Strange | Black Widow | Thor | Thor hat seinen Hammer Mjölnir.
Wer spielt Jack Sparrow in „Fluch der Karibik“? | Johnny Depp | Orlando Bloom | Brad Pitt | Keanu Reeves | Vorbild für die Rolle war Gitarrist Keith Richards.
Wie heißt die Firma in der Serie „The Office“ (US)? | Dunder Mifflin | Initech | Sterling Cooper | Wernham Hogg | Sie verkauft Papier in Scranton.
Wer spielte in „Joker“ von 2019 die Hauptrolle? | Joaquin Phoenix | Heath Ledger | Jared Leto | Jack Nicholson | Er bekam dafür den Oscar, genau wie Ledger vor ihm.
Wie heißt der Anwalt aus „Breaking Bad“, der eine eigene Serie bekam? | Saul Goodman | Mike Ehrmantraut | Jesse Pinkman | Harvey Specter | Die Serie heißt „Better Call Saul“.

# UNT 5
Wie heißt das Café in „Friends“? | Central Perk | MacLaren’s | Café Nervosa | Monk’s | MacLaren’s ist das Pub aus „How I Met Your Mother“.
Für welchen Film bekam Christoph Waltz seinen ersten Oscar? | Inglourious Basterds | Django Unchained | Spectre | Der Gott des Gemetzels | Den zweiten bekam er für „Django Unchained“.
Wer komponierte die Musik zu „Star Wars“ und „Indiana Jones“? | John Williams | Hans Zimmer | Ennio Morricone | Danny Elfman | Auch „Harry Potter“ und „Der weiße Hai“ sind von ihm.
Zu welchem Film ist die Musik NICHT von Hans Zimmer? | Titanic | Interstellar | Gladiator | Inception | Die Titanic-Musik ist von James Horner.
Welcher Film war 1995 der erste komplett am Computer animierte Kinofilm? | Toy Story | Shrek | Antz | Das große Krabbeln | Der erste große Film von Pixar.
Welches Video knackte als erstes eine Milliarde YouTube-Aufrufe? | Gangnam Style | Baby | Despacito | See You Again | Im Dezember 2012.
Welches fiktive Metall kommt aus Wakanda? | Vibranium | Adamantium | Mithril | Kryptonit | Captain Americas Schild besteht daraus.
Welcher Film holte 11 Oscars, genau wie „Ben Hur“ und „Titanic“? | Die Rückkehr des Königs | Das Schweigen der Lämmer | Avatar | Schindlers Liste | Und zwar bei 11 Nominierungen, also alle.
Welches Instrument spielt die Titelmusik von „Der dritte Mann“? | Zither | Akkordeon | Geige | Hackbrett | Anton Karas wurde beim Heurigen entdeckt.
Von welchem Regisseur sind „Psycho“ und „Die Vögel“? | Alfred Hitchcock | Stanley Kubrick | Orson Welles | Roman Polański | Er tauchte in fast allen seiner Filme kurz selbst auf.
Welcher Film handelt von einem Dieb, der in Träume einsteigt? | Inception | Interstellar | Tenet | Shutter Island | Am Ende dreht sich der Kreisel, und keiner weiß, ob er umfällt.
Welche Regel gilt im „Fight Club“ als erste? | Nicht darüber reden | Keine Waffen mitbringen | Niemals aufgeben | Nur bei Vollmond | Und die zweite Regel ist genau dieselbe.
Wer führte bei „Oppenheimer“ Regie? | Christopher Nolan | Denis Villeneuve | Ridley Scott | David Fincher | Der Film bekam 2024 sieben Oscars.
Wie heißt der Planet in „Dune“, auf dem es das Spice gibt? | Arrakis | Tatooine | Pandora | Caladan | Tatooine ist aus „Star Wars“, Pandora aus „Avatar“.
Wie heißt der FBI-Neuling in „Das Schweigen der Lämmer“? | Clarice Starling | Dana Scully | Ellen Ripley | Sarah Connor | Gespielt von Jodie Foster.
In welcher Serie gibt es die Häuser Lennister, Tyrell und Martell? | Game of Thrones | Vikings | The Witcher | The Last Kingdom | Das Vorbild waren die englischen Rosenkriege.
Aus welchem Land kommt die Serie „Dark“? | Deutschland | Dänemark | Schweden | Niederlande | Die erste deutsche Netflix-Serie, sie spielt in Winden.
Welcher Film spielt fast nur in einem Hotel namens Overlook? | Shining | Psycho | Es | Misery | Die Schreibmaschine schreibt immer denselben Satz.
Wie heißt der Android-Jäger in „Blade Runner“? | Rick Deckard | Roy Batty | John McClane | Max Rockatansky | Gespielt von Harrison Ford.
Welcher Film ist in der falschen Reihenfolge erzählt, weil die Hauptfigur sich nichts merkt? | Memento | Sieben | The Game | Donnie Darko | Der Mann lässt sich die Hinweise auf die Haut tätowieren.
Welcher Österreicher spielt den Bösewicht Blofeld in „Spectre“? | Christoph Waltz | Klaus Maria Brandauer | Karl Markovics | Tobias Moretti | Brandauer war dafür der Gegner in „Sag niemals nie“.

# UNT 10
Wie heißt das erste YouTube-Video? | Me at the zoo | Hello World | Charlie bit my finger | First upload | 19 Sekunden vor den Elefanten in San Diego, April 2005.
Wer spielte James Bond in den meisten offiziellen Filmen? | Roger Moore | Sean Connery | Daniel Craig | Pierce Brosnan | Sieben Filme. Connerys siebter zählt nicht zur offiziellen Reihe.
Welcher in Wien geborene Regisseur drehte 1927 „Metropolis“? | Fritz Lang | Billy Wilder | Michael Haneke | Friedrich Wilhelm Murnau | Der Film war damals der teuerste deutsche Film.
Was ist der „Wilhelmsschrei“? | Ein Toneffekt in Hunderten Filmen | Ein Lied von Falco | Ein Bild von Munch | Eine Szene bei Shakespeare | Seit 1951, zu hören etwa in „Star Wars“ und „Indiana Jones“.
Wer spielte 1961 den „Herrn Karl“? | Helmut Qualtinger | Fritz Muliar | Heinz Conrads | Maxi Böhm | Der Monolog löste einen Skandal aus.
Welcher österreichische Regisseur drehte „Das weiße Band“ und „Liebe“? | Michael Haneke | Ulrich Seidl | Stefan Ruzowitzky | Wolfgang Murnberger | „Liebe“ bekam 2013 den Oscar als bester fremdsprachiger Film.
Wie heißt der Bordcomputer in „2001: Odyssee im Weltraum“? | HAL 9000 | Skynet | Mother | WOPR | Verschiebt man jeden Buchstaben um eins, wird aus HAL genau IBM.
Welcher österreichische Film gewann 2008 den Oscar? | Die Fälscher | Revanche | Komm, süßer Tod | Hundstage | Regie: Stefan Ruzowitzky.
Welche Serie hat eine Folge mit dem Titel „Ozymandias“, die oft als beste Serienfolge gilt? | Breaking Bad | Die Sopranos | Lost | The Wire | Benannt nach einem Gedicht über einen gefallenen Herrscher.
Wie heißt die Insel in „Jurassic Park“? | Isla Nublar | Isla Sorna | Skull Island | Tortuga | Isla Sorna ist die zweite Insel und kommt erst in Teil zwei vor.
Wer komponierte die Filmmusik zu „Der Herr der Ringe“? | Howard Shore | Hans Zimmer | John Williams | James Horner | Er bekam dafür drei Oscars.
Welcher Film gewann 2020 als erster nicht englischsprachiger den Oscar als bester Film? | Parasite | Roma | Liebe | Tiger & Dragon | Von Bong Joon-ho aus Südkorea.
In welcher Stadt spielt „Breaking Bad“? | Albuquerque | El Paso | Phoenix | Las Vegas | Im Bundesstaat New Mexico.
Wer führte bei „Alien“ und „Blade Runner“ Regie? | Ridley Scott | James Cameron | Stanley Kubrick | John Carpenter | James Cameron drehte erst „Aliens“, den zweiten Teil.
Welcher Österreicher spielte 1981 die Hauptrolle in „Mephisto“? | Klaus Maria Brandauer | Oskar Werner | Maximilian Schell | Curd Jürgens | Der Film gewann den Oscar für Ungarn.
Wie heißt die Hauptfigur in „Taxi Driver“? | Travis Bickle | Jake LaMotta | Tony Montana | Henry Hill | Gespielt von Robert De Niro, der dafür wirklich Taxi fuhr.
Welcher Schauspieler spielte den „Paten“ Vito Corleone im ersten Teil? | Marlon Brando | Al Pacino | Robert De Niro | James Caan | De Niro spielte ihn im zweiten Teil als jungen Mann.
Von welchem Studio ist „Chihiros Reise ins Zauberland“? | Studio Ghibli | Toei Animation | DreamWorks | Madhouse | Gegründet hat es unter anderem Hayao Miyazaki.
Welche Zahlenreihe spielt in „Lost“ eine wichtige Rolle? | 4 8 15 16 23 42 | 1 1 2 3 5 8 | 3 7 13 21 34 | 6 12 18 24 30 36 | Hurley gewann damit im Lotto, danach verfolgte ihn das Pech.

# UNT 20
Wie heißt das Raumschiff im Film „Alien“? | Nostromo | Serenity | Event Horizon | Discovery One | Sulaco | Prometheus | Benannt nach einem Roman von Joseph Conrad.
Welcher Film gilt als erster abendfüllender Tonfilm? | The Jazz Singer | Goldrausch | Lichter der Großstadt | Metropolis | Steamboat Willie | Der blaue Engel | Er kam 1927 in die Kinos.
Wer hat die meisten Oscars gewonnen? | Walt Disney | John Williams | Steven Spielberg | Alfred Hitchcock | Katharine Hepburn | Edith Head | 22 Stück. Hitchcock gewann nie einen als Regisseur.
Wer spielte in „Terminator 2“ den T-1000? | Robert Patrick | Michael Biehn | Edward Furlong | Lance Henriksen | Bill Paxton | Joe Morton | Für die Rolle übte er zu laufen, ohne sichtbar zu atmen.
In welcher Stadt spielt die Serie „The Wire“? | Baltimore | Chicago | Detroit | Philadelphia | Boston | New Orleans | Der Erfinder war dort Polizeireporter.
Welcher Western ist ein Remake von „Die sieben Samurai“? | Die glorreichen Sieben | Zwölf Uhr mittags | Rio Bravo | Für eine Handvoll Dollar | Spiel mir das Lied vom Tod | Der Mann, der Liberty Valance erschoss | Auch „Für eine Handvoll Dollar“ ist ein Samurai-Remake, aber von „Yojimbo“.
Wessen Tod steht im Mittelpunkt von „Twin Peaks“? | Laura Palmer | Audrey Horne | Dana Scully | Norma Jennings | Donna Hayward | Shelly Johnson | Agent Cooper ermittelt, am liebsten mit Kirschkuchen und Kaffee.
Wie heißt der Regisseur von „Nosferatu“ aus dem Jahr 1922? | Friedrich Wilhelm Murnau | Georg Wilhelm Pabst | Josef von Sternberg | Fritz Lang | Paul Wegener | Ernst Lubitsch | Der Film kopierte „Dracula“ ohne Erlaubnis und sollte vernichtet werden.
Welcher Film gewann 1929 bei der ersten Oscar-Verleihung als bester Film? | Wings | Metropolis | Sunrise | Der Jazzsänger | Der General | Im siebenten Himmel | Die ganze Verleihung dauerte nur rund 15 Minuten.
Wie hieß Tony Sopranos Psychiaterin in „Die Sopranos“? | Jennifer Melfi | Carmela DeAngelis | Adriana La Cerva | Janice | Livia Soprano | Rosalie Aprile | Wegen Panikattacken geht der Mafiaboss in Therapie.
Wie heißt der Schlitten in „Citizen Kane“? | Rosebud | Snowball | Xanadu | Bluebell | Silver Bell | Snowflake | Xanadu ist das riesige Schloss von Kane.
Welcher Wiener drehte „Manche mögen’s heiß“ und „Das Appartement“? | Billy Wilder | Fred Zinnemann | Otto Preminger | Fritz Lang | Erich von Stroheim | Michael Curtiz | Geboren in Galizien, war er in Wien zuerst Reporter.
Wie lautet die Nummer des Hotelzimmers, das man in „Shining“ nicht betreten soll? | 237 | 101 | 1408 | 6 | 217 | 313 | Im Buch von Stephen King ist es Zimmer 217.
Welcher Regisseur drehte „Stalker“ und „Solaris“? | Andrei Tarkowski | Sergei Eisenstein | Akira Kurosawa | Ingmar Bergman | Sergei Bondartschuk | Andrzej Wajda | „Stalker“ entstand rund um verlassene Kraftwerke in Estland.
Wie heißt das Computersystem, das in „WarGames“ fast den Dritten Weltkrieg auslöst? | WOPR | HAL 9000 | Skynet | MU-TH-UR | VIKI | Deep Thought | Danach interessierte sich sogar Präsident Reagan für Computersicherheit.

# SPO 1
In welchem Spiel springt man aus dem „Battle Bus“? | Fortnite | Minecraft | Roblox | Among Us | 100 Leute springen, einer oder ein Team bleibt übrig.
Wie viele Spieler einer Fußballmannschaft stehen beim Anpfiff am Feld? | 11 | 9 | 10 | 12 | Zehn Feldspieler und ein Tormann.
Wie viele Ringe hat das Olympia-Logo? | 5 | 4 | 6 | 7 | Sie stehen für die fünf bewohnten Erdteile.
Welches Monster explodiert in Minecraft? | Creeper | Enderman | Skelett | Zombie | Er entstand aus einem missglückten Schweine-Modell.
Wie heißt der Bruder von Super Mario? | Luigi | Wario | Toad | Yoshi | Seinen ersten Auftritt hatte er 1983.
Welche Sportart spielt man in Wimbledon? | Tennis | Golf | Cricket | Rugby | Auf Rasen und mit weißer Kleidung.
Welche Figur ist beim Schach die stärkste? | Dame | König | Turm | Springer | Sie zieht gerade und schräg, beliebig weit.
Welcher Typ ist das Pokémon Pikachu? | Elektro | Feuer | Wasser | Pflanze | „Pika“ steht auf Japanisch für ein Funkeln.
In welchem Sport wurde Marcel Hirscher berühmt? | Skifahren | Tennis | Fußball | Schwimmen | Achtmal in Folge gewann er den Gesamtweltcup.
Bei welchem Spiel fallen Blöcke von oben, die man zu Reihen schlichtet? | Tetris | Pong | Snake | Pac-Man | Es kommt aus der Sowjetunion.
Welche Farbe hat das Trikot des Führenden bei der Tour de France? | Gelb | Grün | Rosa | Blau | Rosa trägt der Führende beim Giro d’Italia.
Wie nennt man drei Tore eines Spielers in einem Match? | Hattrick | Triple-Double | Tie-Break | Strike | Streng genommen direkt hintereinander und in einer Halbzeit.
Wo fahren die Skifahrer die „Streif“ hinunter? | Kitzbühel | Schladming | Sölden | St. Anton | Sie gilt als schwierigste Abfahrt der Welt.
In welchem Ort fährt die Formel 1 in Österreich? | Spielberg | Mattighofen | Zeltweg | Kapfenberg | Am Red Bull Ring in der Steiermark.
Wie heißt die Abenteurerin aus „Tomb Raider“? | Lara Croft | Samus Aran | Jill Valentine | Ellie | Sie wurde im Jahr 1996 zum Star.
Was bekommt ein Fußballer bei einem Platzverweis? | Rote Karte | Blaue Karte | Weiße Karte | Schwarze Karte | Zweimal Gelb führt ebenfalls dazu.
Womit schlägt man beim Golf den Ball? | Schläger | Queue | Racket | Keule | Queue heißt der Stock beim Billard.

# SPO 3
Wer wurde 2014 Fußball-Weltmeister? | Deutschland | Argentinien | Brasilien | Spanien | 1:0 im Finale durch Mario Götze.
Wer wurde 2022 Fußball-Weltmeister? | Argentinien | Frankreich | Kroatien | Marokko | Im Elfmeterschießen gegen Frankreich.
Wie lang ist ein Marathon? | 42,195 km | 40 km | 41,5 km | 45 km | Die krumme Zahl kommt von den Spielen 1908 in London.
Wie oft wurde Niki Lauda Formel-1-Weltmeister? | 3-mal | 1-mal | 2-mal | 5-mal | 1975, 1977 und 1984.
Mit welcher Startnummer fuhr Valentino Rossi? | 46 | 93 | 27 | 99 | Die 93 gehört Marc Márquez.
In welcher Stadt ist KTM daheim? | Mattighofen | Schwanenstadt | Steyr | Vöcklabruck | KTM steht für Kronreif, Trunkenpolz und Mattighofen.
Wer hat Minecraft erfunden? | Markus Persson | Gabe Newell | Shigeru Miyamoto | John Carmack | Besser bekannt als „Notch“.
Wie heißt der Held in „The Legend of Zelda“? | Link | Zelda | Ganon | Epona | Zelda ist die Prinzessin.
In welcher Stadt spielt „GTA V“? | Los Santos | Vice City | Liberty City | San Fierro | Vorbild ist Los Angeles.
Wo beginnt traditionell die Vierschanzentournee? | Oberstdorf | Garmisch | Innsbruck | Bischofshofen | In Bischofshofen endet sie am 6. Jänner.
Wie heißt beim Golf ein Schlag unter Par? | Birdie | Bogey | Eagle | Albatros | Eagle sind zwei unter Par, Bogey ist einer drüber.
Wie heißt beim Schach der Doppelzug mit König und Turm? | Rochade | Gambit | En passant | Patt | Der einzige Zug, bei dem zwei Figuren bewegt werden.
Wer schoss bei der WM 1986 das Tor mit der „Hand Gottes“? | Diego Maradona | Pelé | Zinédine Zidane | Johan Cruyff | Vier Minuten später traf er zum „Tor des Jahrhunderts“.
Wie viele Punkte braucht man beim Schnapsen, um ein Spiel zu gewinnen? | 66 | 21 | 51 | 100 | Darum heißt ein verwandtes Spiel einfach „Sechsundsechzig“.
Wie viele Punkte bringt beim Darts die Triple 20? | 60 | 40 | 50 | 80 | 50 gibt es für das Bullseye.
Wo sind die Olympischen Sommerspiele 2028? | Los Angeles | Brisbane | Tokio | Madrid | 2032 ist Brisbane an der Reihe.
Wie heißt der Hexer in „The Witcher“? | Geralt | Ezio | Kratos | Dante | Geralt von Riva stammt aus polnischen Büchern.
Wie viele Spieler pro Team stehen beim Volleyball am Feld? | 6 | 5 | 7 | 8 | Beim Beachvolleyball nur zwei.
Bei welchem Klub gewann David Alaba 2022 die Champions League? | Real Madrid | FC Bayern | FC Barcelona | Paris Saint-Germain | Mit den Bayern hatte er sie schon 2013 und 2020 gewonnen.

# SPO 5
Wie ging Österreich gegen Deutschland 1978 in Córdoba aus? | 3:2 | 1:0 | 2:1 | 4:3 | „I wer’ narrisch!“, schrie Reporter Edi Finger.
In welchen Jahren war Innsbruck Austragungsort der Olympischen Winterspiele? | 1964 und 1976 | 1956 und 1972 | 1968 und 1980 | 1960 und 1984 | 1976 sprang man für Denver ein.
Wer gewann 1976 in Innsbruck Gold in der Abfahrt? | Franz Klammer | Toni Sailer | Hermann Maier | Karl Schranz | Im gelben Anzug auf dem Patscherkofel.
Wer wurde als einziger Fahrer erst nach seinem Tod Formel-1-Weltmeister? | Jochen Rindt | Ayrton Senna | Gilles Villeneuve | Jim Clark | 1970 war sein Vorsprung nicht mehr einzuholen.
Wie heißt der vierte Geist in Pac-Man neben Blinky, Pinky und Inky? | Clyde | Stanley | Boo | Casper | Er ist der orange.
In welchem Spiel tauchte Mario 1981 zum ersten Mal auf? | Donkey Kong | Super Mario Bros. | Mario Kart | Duck Hunt | Damals hieß er noch „Jumpman“.
Wer hat Tetris erfunden? | Alexei Paschitnow | Satoshi Tajiri | Hideo Kojima | Sid Meier | 1984 in Moskau auf einem Elektronika-60-Computer.
In welchem Spiel ist „The cake is a lie“? | Portal | Half-Life | BioShock | Fallout | Der Kuchen kommt in der allerletzten Szene doch vor.
Wie viele Spieler hat ein Team beim klassischen Rugby Union? | 15 | 11 | 13 | 18 | 13 sind es beim Rugby League.
Wie viele Punkte hat das Maximum-Break beim Snooker? | 147 | 100 | 155 | 180 | 180 ist das Maximum mit drei Darts.
In welcher Zeit lief Usain Bolt den 100-Meter-Weltrekord? | 9,58 s | 9,69 s | 9,79 s | 9,92 s | Bei der WM 2009 in Berlin.
Aus welcher Höhe sprang Felix Baumgartner 2012 ungefähr ab? | 39 km | 19 km | 29 km | 99 km | Er durchbrach als erster Mensch im freien Fall die Schallmauer.
Für welches Spiel war „Counter-Strike“ ursprünglich eine Mod? | Half-Life | Quake | Doom | Unreal | Zwei Studenten haben sie 1999 gebaut.
Welche Firma macht „League of Legends“? | Riot Games | Blizzard | Valve | Epic Games | Auch „Valorant“ ist von Riot.
Welches Land gewann 1930 die erste Fußball-WM? | Uruguay | Brasilien | Italien | Argentinien | Daheim in Montevideo, 4:2 gegen Argentinien.
Welchen Schachweltmeister schlug 1997 der Computer „Deep Blue“? | Garri Kasparow | Bobby Fischer | Magnus Carlsen | Anatoli Karpow | Gebaut hat ihn IBM.
Wie nannte man Österreichs legendäre Fußballelf der 1930er? | Wunderteam | Goldene Elf | Dream Team | Donauexpress | Star der Mannschaft war Matthias Sindelar.
Wie heißt die Nordschleife am Nürburgring mit Spitznamen? | Grüne Hölle | Schwarzer Teufel | Rote Rennbahn | Letzte Kurve | So taufte sie Jackie Stewart nach seinem Sieg 1968.
Welches Spiel von Atari wurde 1972 zum ersten großen Automaten-Hit? | Pong | Space Invaders | Asteroids | Breakout | Der erste Automat ging kaputt, weil er voller Münzen war.

# SPO 10
Welche zwei Teams spielten 1872 das erste offizielle Fußball-Länderspiel? | Schottland und England | Österreich und Ungarn | Frankreich und Belgien | Uruguay und Argentinien | Es endete 0:0.
Wo gewann Toni Sailer 1956 alle drei Ski-Goldmedaillen? | Cortina d’Ampezzo | Garmisch-Partenkirchen | St. Moritz | Squaw Valley | Damit war er der Star der Spiele.
Wer war 1950 der erste Formel-1-Weltmeister? | Giuseppe Farina | Juan Manuel Fangio | Alberto Ascari | Stirling Moss | Fangio gewann die Titel danach gleich fünfmal.
Welches missratene Spiel vergrub Atari 1983 in der Wüste? | E.T. | Pong | Centipede | Pitfall | 2014 hat man die Module wirklich ausgegraben.
Wie beginnt der berühmte Konami-Code? | Oben, oben, unten, unten | Links, rechts, links, rechts | A, B, A, B | Start, Start, Select | Danach: links, rechts, links, rechts, B, A.
Was ist der letzte Bewerb beim Zehnkampf der Männer? | 1.500-Meter-Lauf | Speerwurf | Stabhochsprung | 400-Meter-Lauf | Danach liegen meistens alle am Boden.
Wer erfand Ende der 1980er den V-Stil beim Skispringen? | Jan Boklöv | Matti Nykänen | Andreas Goldberger | Jens Weißflog | Der Schwede bekam dafür anfangs sogar Punkteabzug.
Welchen Go-Meister besiegte 2016 die KI „AlphaGo“? | Lee Sedol | Ke Jie | Garri Kasparow | Fan Zhendong | 4:1 stand es am Ende in Seoul.
Wie lange dauerte 2010 das längste Tennismatch der Geschichte? | gut 11 Stunden | gut 5 Stunden | gut 7 Stunden | gut 15 Stunden | Isner gegen Mahut in Wimbledon, der letzte Satz ging 70:68 aus.
Welchen Spitznamen hatte Fußballer Matthias Sindelar? | Der Papierene | Der Blonde | Der Kaiser | Der Bomber | Weil er so dünn war und durch jede Abwehr schlüpfte.
Wer war vor Sonic das Maskottchen von Sega? | Alex Kidd | Crash Bandicoot | Rayman | Bomberman | Sein Spiel war auf dem Master System schon eingebaut.
Wie weit sprang Bob Beamon 1968 bei seinem Jahrhundertsprung? | 8,90 m | 8,20 m | 8,55 m | 9,12 m | Der Weltrekord hielt fast 23 Jahre.
Wie schwer ist ein Curlingstein höchstens ungefähr? | 20 kg | 8 kg | 12 kg | 35 kg | Der Granit kommt meist von der schottischen Insel Ailsa Craig.
Wie viele Bälle hat beim Cricket ein „Over“? | 6 | 3 | 9 | 11 | Danach wird vom anderen Ende geworfen.
Welcher Radfahrer hatte den Spitznamen „Der Kannibale“? | Eddy Merckx | Bernard Hinault | Miguel Indurain | Marco Pantani | Weil er den anderen keinen einzigen Sieg gönnte.
Welcher Sport heißt auf Japanisch „Weg des Bogens“? | Kyūdō | Kendō | Aikidō | Judō | Kendō ist der Weg des Schwertes, Judō der sanfte Weg.
In welchem Jahr erschien das erste „Pokémon“-Spiel in Japan? | 1996 | 1989 | 1992 | 1999 | Rot und Grün für den Game Boy.
Welches Grand-Slam-Turnier gewann Thomas Muster 1995? | French Open | Wimbledon | US Open | Australian Open | Danach war er sogar die Nummer 1 der Welt.
Welches Grand-Slam-Turnier gewann Dominic Thiem 2020? | US Open | French Open | Wimbledon | Australian Open | Nach 0:2-Satzrückstand gegen Alexander Zverev.
Welches Studio machte „Doom“? | id Software | Valve | Epic Games | Bungie | 1993 hat es das ganze Genre der Ego-Shooter geprägt.
Welches Studio steckt hinter „Dark Souls“ und „Elden Ring“? | FromSoftware | Capcom | Square Enix | Konami | Berühmt dafür, dass man sehr oft stirbt.
Was ist die berühmte Tetris-Melodie ursprünglich? | Russisches Volkslied | Polnische Hymne | Oper von Mozart | Werbemusik | Es heißt „Korobeiniki“ und handelt von einem Hausierer.
Wie viele Punkte hat ein perfektes Spiel beim Bowling? | 300 | 147 | 200 | 500 | Dafür braucht man zwölf Strikes hintereinander.

# SPO 20
Wo fanden 1924 die ersten Olympischen Winterspiele statt? | Chamonix | St. Moritz | Lake Placid | Oslo | Cortina d’Ampezzo | Garmisch-Partenkirchen | St. Moritz war vier Jahre später dran.
Wer gewann 1953 die erste Vierschanzentournee? | Sepp Bradl | Toni Innauer | Helmut Recknagel | Ernst Vettori | Hubert Neuper | Andreas Goldberger | Er war auch der erste Mensch, der über 100 Meter weit sprang.
Für welches Team fuhr Jochen Rindt, als er 1970 Weltmeister wurde? | Lotus | Ferrari | Brabham | McLaren | BRM | Tyrrell | Er verunglückte im Training in Monza.
Wo holte Brad Binder 2020 den ersten MotoGP-Sieg für KTM? | Brünn | Spielberg | Assen | Mugello | Jerez | Misano | In seinem erst dritten Rennen in der Klasse.
Welcher Österreicher bekam 1978 den Goldenen Schuh als bester Torschütze Europas? | Hans Krankl | Toni Polster | Herbert Prohaska | Bruno Pezzey | Walter Schachner | Kurt Jara | 41 Tore für Rapid in einer Saison.
Wie endete bei der WM 1954 die „Hitzeschlacht“ Österreich gegen Schweiz? | 7:5 | 3:2 | 6:4 | 4:4 | 5:4 | 8:3 | Nach 0:3-Rückstand. Bis heute das torreichste WM-Spiel.
Wer war der erste offizielle Schachweltmeister? | Wilhelm Steinitz | Emanuel Lasker | Paul Morphy | José Raúl Capablanca | Alexander Aljechin | Adolf Anderssen | Er wurde in Prag geboren und studierte in Wien.
Welche war die erste Spielkonsole für daheim? | Magnavox Odyssey | Atari 2600 | ColecoVision | Fairchild Channel F | Intellivision | Sega SG-1000 | Von 1972. Man klebte bunte Folien auf den Fernseher.
In wie vielen Zügen ist jeder Zauberwürfel höchstens lösbar? | 20 | 15 | 26 | 43 | 12 | 32 | 2010 mit viel Rechenleistung von Google bewiesen.
Woher hat die Elo-Zahl beim Schach ihren Namen? | Von einem Physiker | Von einer Stadt | Aus dem Griechischen | Von einer Abkürzung | Vom ersten Weltmeister | Von einer Zeitschrift | Arpad Elo war Physikprofessor in den USA.
Welche Zeitung gründete 1903 die Tour de France? | L’Auto | Le Monde | Le Figaro | France Soir | L’Équipe | Le Vélo | Sie war auf gelbem Papier gedruckt, daher das Gelbe Trikot.
Seit welchem Jahr heißt die Königsklasse im Motorradsport MotoGP? | 2002 | 1995 | 1998 | 2006 | 2000 | 2004 | Davor fuhr man mit 500-Kubik-Zweitaktern.
In welchem Spiel versteckte ein Programmierer 1980 seinen Namen als Easter Egg? | Adventure | Pitfall | Zork | Frogger | Asteroids | Defender | Atari wollte die Namen der Entwickler damals geheim halten.
Gegen welches Land verlor Österreich 1990 in Landskrona blamabel mit 0:1? | Färöer | San Marino | Malta | Luxemburg | Liechtenstein | Andorra | Der Tormann der Färinger trug eine weiße Pudelmütze.
Was gewann Hermann Maier 1998 in Nagano nach seinem Horrorsturz? | Super-G und Riesentorlauf | Abfahrt und Slalom | Kombination und Slalom | Abfahrt und Super-G | Abfahrt und Riesentorlauf | Super-G und Slalom | Drei Tage nach dem Sturz in der Abfahrt.
Mit welcher Weite hält Mike Powell seit 1991 den Weitsprung-Weltrekord? | 8,95 m | 8,79 m | 9,05 m | 9,12 m | 8,86 m | 8,99 m | Damit übertraf er Bob Beamon um fünf Zentimeter.
Wie heißt der Erfinder von „Pokémon“? | Satoshi Tajiri | Shigeru Miyamoto | Hideo Kojima | Masahiro Sakurai | Gunpei Yokoi | Ken Sugimori | Als Kind sammelte er Insekten.

# KUL 1
Welches Instrument hat normalerweise 88 Tasten? | Klavier | Akkordeon | Blockflöte | Harfe | 52 weiße und 36 schwarze.
Welche Band sang „Bohemian Rhapsody“? | Queen | The Beatles | ABBA | U2 | Fast sechs Minuten lang und trotzdem ein Riesenhit.
Wer sang „Thriller“? | Michael Jackson | Prince | Elvis Presley | Stevie Wonder | Das meistverkaufte Album aller Zeiten.
Welcher Maler schnitt sich ein Ohr ab? | Vincent van Gogh | Pablo Picasso | Claude Monet | Salvador Dalí | Zu Lebzeiten verkaufte er kaum ein Bild.
In welcher Stadt wurde Mozart geboren? | Salzburg | Innsbruck | Wien | Augsburg | 1756 in der Getreidegasse.
Mit welcher Marmelade ist die Sachertorte gefüllt? | Marille | Erdbeere | Powidl | Himbeere | Das Hotel Sacher und der Demel stritten jahrelang um das Original.
Wer schrieb „Romeo und Julia“? | William Shakespeare | Johann Wolfgang von Goethe | Charles Dickens | Molière | Die Geschichte spielt in Verona.
Was ist die Hauptzutat von Guacamole? | Avocado | Gurke | Erbsen | Limette | Das Wort kommt von den Azteken.
Aus welchem Fleisch ist ein echtes Wiener Schnitzel? | Kalb | Schwein | Huhn | Pute | Sonst muss es „Wiener Schnitzel vom Schwein“ heißen.
Was heißt „Danke“ auf Italienisch? | Grazie | Gracias | Merci | Obrigado | Gracias ist Spanisch, obrigado Portugiesisch.
Wie sagt man in Deutschland zu Topfen? | Quark | Schmand | Joghurt | Sahne | Beides wird aus Sauermilch gemacht.
Wie heißt die Marille in Deutschland? | Aprikose | Pflaume | Pfirsich | Nektarine | Die berühmtesten kommen aus der Wachau.
Wer sammelte Märchen wie „Hänsel und Gretel“? | Brüder Grimm | Brüder Löwenherz | Hans Christian Andersen | Wilhelm Busch | Jacob und Wilhelm, das erste Buch erschien 1812.
Welche Farbe entsteht, wenn man Blau und Gelb mischt? | Grün | Orange | Violett | Braun | Zumindest im Malkasten. Mit Licht ist es anders.
Wie nennt man in Österreich das Komma? | Beistrich | Strichpunkt | Beiwagerl | Apostroph | Der Strichpunkt ist das Semikolon.
Aus welchem Land kommt Sushi? | Japan | Vietnam | Thailand | Indien | Das Wort meint den gesäuerten Reis, nicht den Fisch.
Wie heißt die Mehrzahl von „Kaktus“ laut Duden? | Kakteen | Kaktusser | Kaktanten | Kakta | Im Alltag hört man auch „Kaktusse“.
Welches Instrument hat normalerweise sechs Saiten? | Gitarre | Geige | Cello | Ukulele | Von tief nach hoch: E, A, D, G, H, E.
Welche Figur wächst in einer Geschichte die Nase beim Lügen? | Pinocchio | Peter Pan | Struwwelpeter | Karlsson | Geschrieben vom Italiener Carlo Collodi.

# KUL 3
Wer gewann 2014 den Song Contest für Österreich? | Conchita Wurst | Udo Jürgens | Cesár Sampson | The Makemakes | Mit „Rise Like a Phoenix“.
Mit welchem Lied gewann JJ 2025 den Song Contest für Österreich? | Wasted Love | Rise Like a Phoenix | Halo | Nobody but You | Eine Mischung aus Oper und Techno.
Aus welchem Land kommt AC/DC? | Australien | USA | England | Kanada | Die Young-Brüder selbst wurden in Schottland geboren.
Wer war Sänger von Nirvana? | Kurt Cobain | Dave Grohl | Eddie Vedder | Chris Cornell | Grohl saß am Schlagzeug und gründete später die Foo Fighters.
Aus welcher Stadt kommen die Beatles? | Liverpool | London | Manchester | Birmingham | Berühmt wurden sie dort im Cavern Club.
Mit welchem Lied gewann ABBA 1974 den Song Contest? | Waterloo | Dancing Queen | Mamma Mia | Fernando | Damit begann ihre Weltkarriere.
Von welcher Band ist „Ba-Ba-Banküberfall“? | EAV | Opus | STS | Seiler und Speer | Ausgeschrieben: Erste Allgemeine Verunsicherung.
Von wem ist „Rock Me Amadeus“? | Falco | Rainhard Fendrich | Wolfgang Ambros | Peter Cornelius | Das erste deutschsprachige Lied auf Platz 1 in den USA.
Von wem ist „Ham kummst“? | Seiler und Speer | Wanda | Bilderbuch | Pizzera & Jaus | 2015 in Österreich wochenlang auf Platz 1.
Wer komponierte „Die Zauberflöte“? | Mozart | Beethoven | Haydn | Schubert | Uraufgeführt 1791 in Wien, zwei Monate vor seinem Tod.
Wer schrieb „Faust“? | Goethe | Schiller | Lessing | Kleist | Er arbeitete fast 60 Jahre lang immer wieder daran.
Worin verwandelt sich Gregor Samsa bei Kafka? | In ein Ungeziefer | In eine Ratte | In einen Raben | In einen Wolf | „Die Verwandlung“ erschien 1915.
Woraus macht man Falafel? | Kichererbsen | Linsen | Kartoffeln | Weizen | In Ägypten nimmt man oft Saubohnen.
Welches Gewürz ist das teuerste der Welt? | Safran | Vanille | Zimt | Kardamom | Für ein Kilo braucht man über 100.000 Blüten.
Welche Sprache spricht man in Brasilien? | Portugiesisch | Spanisch | Brasilianisch | Französisch | Dort leben rund 20-mal so viele Menschen wie in Portugal.
Welches Stilmittel ist „Milch macht müde Männer munter“? | Alliteration | Anapher | Vergleich | Personifikation | Gleiche Anfangslaute hintereinander.
Wie heißt ein Wort mit gegenteiliger Bedeutung? | Antonym | Synonym | Akronym | Pseudonym | Synonyme bedeuten dasselbe.
In welchem Museum hängt die „Mona Lisa“? | Louvre | Prado | Uffizien | Vatikanische Museen | 1911 wurde sie gestohlen und war zwei Jahre weg.
Wogegen kämpft Don Quijote? | Windmühlen | Drachen | Piraten | Wölfe | Er hält sie für Riesen.
Was schmilzt auf dem berühmtesten Bild von Salvador Dalí? | Uhren | Kerzen | Eisberge | Gesichter | Die Idee kam ihm angeblich bei einem Camembert.
Wer schrieb „Pippi Langstrumpf“? | Astrid Lindgren | Christine Nöstlinger | Enid Blyton | Selma Lagerlöf | Den Namen hat ihre kleine Tochter erfunden.
Aus wie vielen Linien besteht ein Notensystem? | 5 | 4 | 6 | 7 | Dazwischen sind vier Zwischenräume.
In welcher Stadt stehen die berühmten Bauten von Antoni Gaudí? | Barcelona | Madrid | Lissabon | Valencia | Zum Beispiel die Casa Batlló und der Park Güell.
Wer ist auf der österreichischen 1-Euro-Münze? | Mozart | Strauss | Maria Theresia | Sisi | Daneben sieht man seine Unterschrift.
Wovor hat man bei Arachnophobie Angst? | Spinnen | Schlangen | Höhe | Engen Räumen | Klaustrophobie ist die Angst vor engen Räumen.
Welcher Komponist wurde taub und schrieb trotzdem weiter? | Beethoven | Bach | Vivaldi | Haydn | Seine 9. Sinfonie hat er nie gehört.
Welche Sprache hat weltweit die meisten Muttersprachler? | Mandarin | Englisch | Spanisch | Hindi | Fast eine Milliarde Menschen.
Wer schrieb die Krimis um Sherlock Holmes? | Arthur Conan Doyle | Agatha Christie | Edgar Wallace | Edgar Allan Poe | Holmes wohnt in der Baker Street 221B.

# KUL 5
Wie hieß Falco wirklich? | Johann Hölzel | Johann Strauss | Hans Krankl | Georg Danzer | Den Namen hat er vom DDR-Skispringer Falko Weißpflog.
Auf welchem Album ist Metallicas „Nothing Else Matters“? | Metallica (Black Album) | Master of Puppets | Ride the Lightning | Load | James Hetfield schrieb es angeblich beim Telefonieren mit seiner Freundin.
Welche Band spielte „Stairway to Heaven“? | Led Zeppelin | Deep Purple | Pink Floyd | Black Sabbath | Als Single ist das Lied nie erschienen.
Welche Band hat das Album mit dem Prisma am Cover? | Pink Floyd | Genesis | Queen | The Doors | „The Dark Side of the Moon“ von 1973.
Aus welchem Land kommt die Band a-ha („Take On Me“)? | Norwegen | Schweden | Dänemark | Finnland | Das gezeichnete Musikvideo ist legendär.
Mit welchem Lied gewann Udo Jürgens 1966 den Song Contest? | Merci, Chérie | Griechischer Wein | Mit 66 Jahren | Aber bitte mit Sahne | Der erste Sieg für Österreich.
Welche österreichische Band landete 1985 den Welthit „Live Is Life“? | Opus | EAV | STS | Bilderbuch | Entstanden bei einem Konzert in Oberwart.
Wer gehört NICHT zum „Club 27“? | Freddie Mercury | Jimi Hendrix | Amy Winehouse | Janis Joplin | Er wurde 45 Jahre alt.
Wie heißt Eminem mit bürgerlichem Namen? | Marshall Mathers | Curtis Jackson | Calvin Broadus | Shawn Carter | Curtis Jackson ist 50 Cent, Shawn Carter ist Jay-Z.
Wer malte das Antikriegsbild „Guernica“? | Pablo Picasso | Salvador Dalí | Joan Miró | Francisco de Goya | Es ist fast acht Meter breit und hängt in Madrid.
Wer schrieb „Im Westen nichts Neues“? | Erich Maria Remarque | Carl Zuckmayer | Friedrich Dürrenmatt | Ernst Jünger | Die Verfilmung von 2022 holte vier Oscars.
Wer ist auf der österreichischen 2-Euro-Münze? | Bertha von Suttner | Maria Theresia | Marie von Ebner-Eschenbach | Gustav Klimt | Sie war 1905 die erste Frau mit dem Friedensnobelpreis.
Von wem ist der Radetzkymarsch? | Johann Strauss Vater | Johann Strauss Sohn | Franz Schubert | Joseph Haydn | Der Donauwalzer ist vom Sohn.
In welchem Ort wurde „Stille Nacht“ zum ersten Mal gesungen? | Oberndorf bei Salzburg | Hallein | St. Wolfgang im Salzkammergut | Mariapfarr | Am Heiligen Abend 1818, mit Gitarrenbegleitung.
Zu welcher Kunstrichtung zählt Gustav Klimt? | Jugendstil | Kubismus | Barock | Impressionismus | Er war erster Präsident der Wiener Secession.
Was mochte Friedensreich Hundertwasser gar nicht? | Gerade Linien | Bäume | Kräftige Farben | Fenster | Er nannte sie „gottlos“.
Wer schrieb „1984“? | George Orwell | Aldous Huxley | Ray Bradbury | H. G. Wells | Von ihm kommt der Satz über den „Großen Bruder“.
Welche Sprache wurde 1887 als Weltsprache erfunden? | Esperanto | Klingonisch | Latein | Suaheli | Vom Augenarzt Ludwik Zamenhof.
Was ist das Besondere am Wort „Reliefpfeiler“? | Rückwärts gelesen gleich | Längstes deutsches Wort | Hat keinen Plural | Enthält jeden Vokal | So ein Wort nennt man Palindrom.
Wie heißt der fünfte Grundgeschmack neben süß, sauer, salzig und bitter? | Umami | Scharf | Kokumi | Herb | Steckt zum Beispiel in Parmesan und Sojasauce.
Was gehört NICHT in originale Spaghetti Carbonara? | Obers | Ei | Pecorino | Guanciale | Cremig wird sie nur durch Ei und Käse.
Von welchem Wiener Gebäck soll das Croissant abstammen? | Kipferl | Semmel | Krapfen | Golatsche | In Frankreich heißt so ein Gebäck bis heute „Viennoiserie“.
Aus welcher Sprache kommt das Wort „Algebra“? | Arabisch | Griechisch | Latein | Hebräisch | Genauso wie Algorithmus, Zucker und Kaffee.
Wie viele Silben hat ein klassisches Haiku? | 17 | 10 | 14 | 21 | Aufgeteilt in 5, 7 und 5.
Wie heißt das Zeichen „&“? | Et-Zeichen | Asterisk | Tilde | Raute | Es ist aus den Buchstaben von „et“ entstanden, Latein für „und“.
Wer schrieb „Der kleine Prinz“? | Antoine de Saint-Exupéry | Jean-Paul Sartre | Alexandre Dumas der Ältere | Jules Verne | Er war auch Pilot und verschwand 1944 bei einem Flug.
Woraus wird Tahini gemacht? | Sesam | Mandeln | Kürbiskerne | Cashews | Ohne Tahini kein richtiger Hummus.
In welcher Stadt wurde Franz Kafka geboren? | Prag | Wien | Brünn | Krakau | Gestorben ist er 1924 in Kierling bei Klosterneuburg.
Wessen Fresken sieht man an der Decke der Sixtinischen Kapelle? | Michelangelo | Leonardo da Vinci | Raffael | Botticelli | Er hat vier Jahre daran gemalt, im Stehen am Gerüst.

# KUL 10
Welches Ereignis inspirierte „Smoke on the Water“? | Casinobrand in Montreux | Vulkanausbruch auf Island | Schiffsunglück bei London | Waldbrand in Kalifornien | Bei einem Zappa-Konzert 1971 schoss jemand eine Leuchtpistole ab.
Welches Musikvideo lief 1981 als erstes auf MTV? | Video Killed the Radio Star | Girls Just Want to Have Fun | Take On Me | Money for Nothing | Von den Buggles. Sehr passend.
Bei welcher Band spielte Keith Moon Schlagzeug? | The Who | The Rolling Stones | Led Zeppelin | The Kinks | Er war das Vorbild für „Tier“ aus der Muppet Show, sagt man.
Wie heißt Lady Gaga wirklich? | Stefani Germanotta | Katheryn Hudson | Alecia Moore | Ashley Frangipane | Katheryn Hudson ist Katy Perry, Alecia Moore ist Pink.
Welcher Blues-Gitarrist spielte auf David Bowies „Let’s Dance“? | Stevie Ray Vaughan | Eric Clapton | Mark Knopfler | John Lee Hooker | Der Texaner war damals noch fast unbekannt.
Welche Band nahm „Livin’ on a Prayer“ auf? | Bon Jovi | Europe | Guns N’ Roses | Journey | Im Lied geht es um Tommy und Gina.
Welche Künstlergruppe gründete Gustav Klimt 1897 mit? | Wiener Secession | Der Blaue Reiter | Die Brücke | Bauhaus | Ihr Spruch: „Der Zeit ihre Kunst, der Kunst ihre Freiheit.“
Wer bekam 2004 den Literaturnobelpreis für Österreich? | Elfriede Jelinek | Peter Handke | Ingeborg Bachmann | Thomas Bernhard | Peter Handke folgte 2019.
Wer schrieb „Der Mann ohne Eigenschaften“? | Robert Musil | Hermann Broch | Joseph Roth | Arthur Schnitzler | Über 1.000 Seiten und trotzdem nie fertig geworden.
Auf welcher Novelle beruht Stanley Kubricks Film „Eyes Wide Shut“? | Traumnovelle | Schachnovelle | Leutnant Gustl | Der Tod in Venedig | Von Arthur Schnitzler, erschienen 1926.
Wer entwickelte die Zwölftonmusik? | Arnold Schönberg | Gustav Mahler | Anton Bruckner | Richard Strauss | Er stammte aus Wien und hatte Angst vor der Zahl 13.
Wer malte die nächtliche Bar in „Nighthawks“? | Edward Hopper | Andy Warhol | Jackson Pollock | Norman Rockwell | Das Bild von 1942 hängt in Chicago.
Aus welcher Sprache kommt das Wort „Roboter“? | Tschechisch | Englisch | Japanisch | Russisch | Karel Čapek verwendete es 1920 in einem Theaterstück.
Aus welcher Sprache stammt „Schokolade“ ursprünglich? | Nahuatl | Quechua | Portugiesisch | Suaheli | Das ist die Sprache der Azteken.
In welchem Ort wurde Egon Schiele geboren? | Tulln | Krems | Melk | Wien | Dort steht heute das Egon-Schiele-Museum.
Wie viele Zeilen hat ein Sonett? | 14 | 8 | 12 | 16 | Meistens zwei Vierzeiler und zwei Dreizeiler.
Welche Stadt erfand Gabriel García Márquez für „Hundert Jahre Einsamkeit“? | Macondo | Comala | Santa María | Yoknapatawpha | Vorbild war sein Geburtsort Aracataca in Kolumbien.
Wie heißt die Malerei auf noch feuchtem Putz? | Fresko | Aquarell | Gouache | Radierung | Das italienische „fresco“ heißt frisch.
Wer schrieb „Ulysses“? | James Joyce | Oscar Wilde | Samuel Beckett | Virginia Woolf | Der ganze Roman spielt an einem Tag: dem 16. Juni 1904.
Aus welchem Land kommt Poutine, also Pommes mit Käse und Bratensauce? | Kanada | Belgien | Frankreich | USA | Genauer gesagt aus Québec.
Wie nennt man einen Satz, der alle Buchstaben des Alphabets enthält? | Pangramm | Anagramm | Palindrom | Lipogramm | Zum Beispiel: „Franz jagt im komplett verwahrlosten Taxi quer durch Bayern.“
Welche drei Schriften mischt man im Japanischen? | Hiragana, Katakana, Kanji | Hangul, Kanji, Pinyin | Kana, Thai, Hangul | Romaji, Farsi, Kanji | Hangul ist die koreanische Schrift.
Welcher Architekt baute das Looshaus am Wiener Michaelerplatz? | Adolf Loos | Otto Wagner | Josef Hoffmann | Hans Hollein | Weil es keinen Schmuck hatte, nannte man es „Haus ohne Augenbrauen“.
Wer komponierte die Oper „Der Ring des Nibelungen“? | Richard Wagner | Giuseppe Verdi | Richard Strauss | Carl Maria von Weber | Alle vier Teile zusammen dauern rund 15 Stunden.
Wer ist der dänische Schlagzeuger von Metallica? | Lars Ulrich | Kirk Hammett | Cliff Burton | Robert Trujillo | Sein Vater war Tennisprofi, er wäre auch fast einer geworden.
Wie heißt das erste Album von Metallica? | Kill ’Em All | Ride the Lightning | Master of Puppets | Garage Inc. | Von 1983, eingespielt mit ganz wenig Geld.
Wer schrieb „Die Blechtrommel“? | Günter Grass | Heinrich Böll | Siegfried Lenz | Max Frisch | Der Held Oskar beschließt mit drei Jahren, nicht mehr zu wachsen.
Welches Stück von Thomas Bernhard löste 1988 in Wien einen Riesenskandal aus? | Heldenplatz | Der Theatermacher | Holzfällen | Vor dem Ruhestand | Vor dem Burgtheater wurde sogar Mist abgeladen.
Wer schrieb den Text der österreichischen Bundeshymne? | Paula von Preradović | Ingeborg Bachmann | Bertha von Suttner | Christine Lavant | Ihr Vorfahre schrieb auch bekannte kroatische Gedichte.
Wer malte den „Garten der Lüste“? | Hieronymus Bosch | Pieter Bruegel | Albrecht Dürer | Jan van Eyck | Das Bild voller seltsamer Wesen hängt in Madrid.
Wer gründete 1919 das Bauhaus? | Walter Gropius | Le Corbusier | Adolf Loos | Otto Wagner | In Weimar, später zog die Schule nach Dessau.
Welches Gewürz stammt von einer Orchidee? | Vanille | Safran | Muskat | Kardamom | Jede Blüte muss man fast überall von Hand bestäuben.
Welches Stilmittel ist „beredtes Schweigen“? | Oxymoron | Hyperbel | Ellipse | Klimax | Zwei Begriffe, die sich eigentlich widersprechen.
Aus welcher Milch macht man Roquefort? | Schafmilch | Kuhmilch | Ziegenmilch | Büffelmilch | Er muss in den Höhlen von Roquefort reifen.

# KUL 20
Wie hieß Freddie Mercury mit bürgerlichem Namen? | Farrokh Bulsara | Reginald Dwight | David Jones | Gordon Sumner | Harold Jenkins | Steven Georgiou | Dwight ist Elton John, Jones war David Bowie und Sumner ist Sting.
Wer spielte beim Woodstock-Festival 1969 als Letzter? | Jimi Hendrix | Janis Joplin | The Who | Joe Cocker | Santana | Creedence Clearwater Revival | Am Montagvormittag, die meisten waren schon heimgefahren.
Unter welchem Namen begann Led Zeppelin? | The New Yardbirds | Smile | Warlock | The Quarrymen | The High Numbers | Earth | Aus Smile wurde Queen, aus den Quarrymen die Beatles.
Welche ist die meistverkaufte Single aller Zeiten? | White Christmas | Candle in the Wind | We Are the World | Last Christmas | Bohemian Rhapsody | Rock Around the Clock | Von Bing Crosby, geschätzt 50 Millionen Stück.
Welches Rap-Lied war das erste auf Platz 1 der US-Charts? | Ice Ice Baby | Rapper’s Delight | Walk This Way | U Can’t Touch This | Fight the Power | Wild Thing | 1990, die Basslinie stammt von „Under Pressure“.
Welche Band sang 1983 die englische Version von Falcos „Der Kommissar“? | After the Fire | Duran Duran | Ultravox | Depeche Mode | Spandau Ballet | Eurythmics | In den USA kam sie bis auf Platz 5.
Wofür steht der Bandname STS? | Für drei Namen | Steirische Tanz-Sänger | Sommer, Tau, Sonne | Straße der Sieger | Für drei Dörfer | Stoahoat, Tuat, Siagt | Steinbäcker, Timischl und Schiffkowitz.
Wer schrieb und sang „I Am from Austria“? | Rainhard Fendrich | Wolfgang Ambros | Georg Danzer | Udo Jürgens | Peter Cornelius | Wilfried | Viele nennen es die heimliche Bundeshymne.
In welcher Tonart steht „Stairway to Heaven“ am Anfang? | a-Moll | C-Dur | e-Moll | d-Moll | g-Moll | D-Dur | Das Lied wird bis zum Schluss immer schneller.
In welcher Stadt entstand 1916 der Dadaismus? | Zürich | Berlin | Paris | Wien | New York | München | Im Cabaret Voltaire.
Welche Dur-Tonart hat drei Kreuze? | A-Dur | D-Dur | E-Dur | G-Dur | H-Dur | F-Dur | Fis, Cis und Gis.
Welches Intervall umfasst sieben Halbtöne? | Quint | Quart | Sext | Terz | Septim | Tritonus | Zum Beispiel von C nach G. Powerchords bestehen daraus.
Welchen Beinamen hat Gustav Mahlers 8. Sinfonie? | Sinfonie der Tausend | Titan | Auferstehung | Die Unvollendete | Pastorale | Tragische | Bei der Uraufführung wirkten über 1.000 Leute mit.
Für wen schrieb Joseph Haydn die Melodie der heutigen deutschen Hymne? | Kaiser Franz | Friedrich der Große | Napoleon | Otto von Bismarck | Maria Theresia | Fürst Esterházy | „Gott erhalte Franz, den Kaiser“ war Österreichs Kaiserhymne.
Welches Stilmittel ist „nicht unbekannt“? | Litotes | Euphemismus | Hyperbel | Ellipse | Oxymoron | Paradoxon | Man bejaht etwas, indem man das Gegenteil verneint.
Welches Stilmittel ist „Die Kunst ist lang, und kurz ist unser Leben“? | Chiasmus | Parallelismus | Anapher | Klimax | Alliteration | Ellipse | Die Satzteile stehen über Kreuz, wie beim griechischen Buchstaben Chi.
Was bedeutet „ephemer“? | Kurzlebig | Uralt | Geheim | Übertrieben | Durchsichtig | Giftig | So wie eine Eintagsfliege, die auf Griechisch so heißt.
Was bedeutet „Serendipität“? | Glücklicher Zufallsfund | Innere Ruhe | Übertriebener Stolz | Heimliche Liebe | Gute Menschenkenntnis | Schlafwandeln | Penicillin, Post-its und die Mikrowelle sind so entstanden.
Welche Sprache steckt hinter der alten Schrift „Linear B“? | Griechisch | Latein | Ägyptisch | Etruskisch | Phönizisch | Hethitisch | Entziffert wurde sie 1952 vom Architekten Michael Ventris.
Welche überraschende Zutat steckt in Worcestersauce? | Sardellen | Kakao | Ananas | Honig | Kaffee | Bananen | Darum ist sie auch nicht vegetarisch.
Wer schrieb den Roman „Radetzkymarsch“? | Joseph Roth | Stefan Zweig | Robert Musil | Franz Werfel | Heimito von Doderer | Hermann Broch | Er erzählt vom Untergang der Monarchie anhand der Familie Trotta.
Welches Werk beendete Stefan Zweig kurz vor seinem Tod in Brasilien? | Schachnovelle | Ungeduld des Herzens | Amok | Sternstunden der Menschheit | Brennendes Geheimnis | Angst | Sie erschien erst danach im Jahr 1942.
Wer baute die Karlskirche in Wien? | Johann Bernhard Fischer von Erlach | Johann Lucas von Hildebrandt | Otto Wagner | Theophil Hansen | Jakob Prandtauer | Balthasar Neumann | Hansen entwarf dafür das Parlament.
In welcher Stadt steht Bruegels „Turmbau zu Babel“ von 1563 im Museum? | Wien | Brüssel | Amsterdam | Madrid | Antwerpen | London | Das Kunsthistorische Museum hat die größte Bruegel-Sammlung der Welt.
Wie nennt man die Technik, bei der bei Caravaggio Licht und Dunkel hart aufeinandertreffen? | Chiaroscuro | Sfumato | Impasto | Grisaille | Trompe-l’œil | Pointillismus | Sfumato ist das Gegenteil, das Weiche bei der Mona Lisa.
Welche Oper schrieb Beethoven als einzige? | Fidelio | Egmont | Der Freischütz | Idomeneo | Euryanthe | Die Zauberflöte | Er überarbeitete sie jahrelang und schrieb vier Ouvertüren dafür.
`;
