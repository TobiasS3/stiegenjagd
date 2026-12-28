/* Stiegenjagd – mehr Filme und Serien, möglichst bunt gemischt. Gleiches Format wie in fragen.js */
const FILM_TEXT = `
# UNT 1
Welcher Superheld klettert an Wänden und schießt mit Netzen? | Spider-Man | Superman | Thor | Aquaman | Im echten Leben heißt er Peter Parker.
Welches Tier ist Patrick aus „SpongeBob“? | Seestern | Krebs | Qualle | Tintenfisch | Er wohnt unter einem Stein.
Welches Tier ist „Paddington“? | Bär | Hund | Hase | Fuchs | Er liebt Brote mit Orangenmarmelade.
Wie heißt der kleine Hund von Obelix? | Idefix | Struppi | Snoopy | Lassie | Er weint, wenn ein Baum gefällt wird.
Wie heißt die kleine Fee bei „Peter Pan“? | Tinker Bell | Arielle | Merida | Fiona | Früher hieß sie auf Deutsch Naseweis oder Glöckchen.
Womit fliegt Aladdin mit Jasmin durch die Nacht? | Teppich | Besen | Drache | Heißluftballon | Er ist im Film sogar eine eigene Figur.
Wie heißt das rote Rennauto in „Cars“? | Lightning McQueen | Hook | Herbie | Bumblebee | Seine Startnummer ist 95.
Wie heißt das Faultier in „Ice Age“? | Sid | Manni | Diego | Scrat | Scrat ist das Tier mit der Eichel.
Welcher Riesenaffe klettert auf das Empire State Building? | King Kong | Donkey Kong | Caesar | Rafiki | Den ersten Film gab es schon 1933.
Wer spielte den Terminator? | Arnold Schwarzenegger | Sylvester Stallone | Bruce Willis | Vin Diesel | „I’ll be back“ ist sein berühmtester Satz.
Wie heißt der schwarze Drache in „Drachenzähmen leicht gemacht“? | Ohnezahn | Smaug | Mushu | Elliot | Er ist ein Nachtschatten.
Welches Fest feiert man in „Kevin – Allein zu Haus“? | Weihnachten | Thanksgiving | Ostern | Halloween | Seine Familie fliegt ohne ihn nach Paris.
Wo arbeitet Homer Simpson? | Im Atomkraftwerk | In der Brauerei | In der Schule | Im Supermarkt | Sein Chef heißt Mr. Burns.
Welches Spiel spielt Beth in „Das Damengambit“? | Schach | Poker | Dame | Tennis | Nach der Serie waren Schachbretter ausverkauft.
# UNT 3
Welches Auto ist in „Zurück in die Zukunft“ die Zeitmaschine? | DeLorean | Ford Mustang | Porsche 911 | Cadillac | Er braucht 88 Meilen pro Stunde.
Wer spielt Iron Man? | Robert Downey Jr. | Chris Evans | Chris Hemsworth | Mark Ruffalo | Chris Evans ist Captain America, Chris Hemsworth Thor.
Wer spielt Neo in „Matrix“? | Keanu Reeves | Tom Cruise | Brad Pitt | Nicolas Cage | Will Smith hatte die Rolle abgelehnt.
Wie heißt Tom Cruise als Pilot in „Top Gun“? | Maverick | Goose | Iceman | Viper | Der zweite Teil kam erst 36 Jahre später.
Wer spielte in „Gladiator“ den Maximus? | Russell Crowe | Brad Pitt | Gerard Butler | Mel Gibson | Dafür bekam er den Oscar.
Welche Serie spielt an der Nevermore Academy? | Wednesday | Riverdale | The Witcher | Gossip Girl | Das eiskalte Händchen heißt dort Thing.
Wer erzählt in „How I Met Your Mother“ seinen Kindern die Geschichte? | Ted | Marshall | Barney | Carl | Er braucht dafür neun Staffeln.
Wie heißt „Baby Yoda“ aus „The Mandalorian“ wirklich? | Grogu | Yaddle | Jawa | Ewok | Er ist rund 50 Jahre alt und trotzdem ein Kind.
In welcher Stadt spielt „Ratatouille“? | Paris | Lyon | Rom | Brüssel | Die Ratte Remy will dort Koch werden.
Wie heißt der Clown aus Stephen Kings „Es“? | Pennywise | Krusty | Joker | Bozo | Er taucht alle 27 Jahre auf.
Welche Stadt beschützt Batman? | Gotham City | Metropolis | Central City | New Haven | Metropolis ist die Stadt von Superman.
Von welcher Band erzählt der Film „Bohemian Rhapsody“? | Queen | The Beatles | ABBA | The Doors | Rami Malek spielte Freddie Mercury.
Wer spielt „Barbie“ im Kinofilm von 2023? | Margot Robbie | Emma Stone | Scarlett Johansson | Ana de Armas | Den Ken an ihrer Seite spielt Ryan Gosling.
Wer spielt Deadpool? | Ryan Reynolds | Ryan Gosling | Hugh Jackman | Chris Pratt | Er redet im Film ständig direkt mit den Zuschauern.
Wer spielt Wolverine in den „X-Men“-Filmen? | Hugh Jackman | Ryan Reynolds | Liam Neeson | Henry Cavill | Zum ersten Mal war das im Jahr 2000.
Wie heißt die Heldin in „Die Tribute von Panem“? | Katniss Everdeen | Bella Swan | Tris Prior | Hermine Granger | Sie kämpft mit Pfeil und Bogen.
Wie heißt der Vampir, in den sich Bella in „Twilight“ verliebt? | Edward | Jacob | Damon | Stefan | Jacob ist der Werwolf.
Wie heißt der Mond, auf dem „Avatar“ spielt? | Pandora | Arrakis | Tatooine | Asgard | Dort leben die blauen Na’vi.
Wie viele Infinity-Steine gibt es bei Marvel? | 6 | 5 | 7 | 9 | Raum, Zeit, Realität, Macht, Gedanken und Seele.
Wer löscht in „Avengers: Infinity War“ mit einem Fingerschnippen das halbe Leben aus? | Thanos | Loki | Ultron | Hela | Er trägt dabei den Infinity-Handschuh.
Wie heißt der Hammer von Thor? | Mjölnir | Excalibur | Gungnir | Andúril | Nur wer würdig ist, kann ihn heben.
Welchen Sport trainiert „Ted Lasso“ in England? | Fußball | Rugby | Cricket | Darts | Eigentlich ist er Trainer für American Football.
Wer lässt sich in „Prison Break“ absichtlich einsperren? | Michael Scofield | Jack Bauer | John Locke | Neal Caffrey | Den Plan vom Gefängnis hat er sich tätowieren lassen.
Wie heißt der Kopf der Bankräuber in „Haus des Geldes“? | Der Professor | Berlin | Tokio | Denver | Die anderen haben Städte als Decknamen.
Was ist Geralt in „The Witcher“ von Beruf? | Monsterjäger | König | Schmied | Pirat | Man nennt ihn auch den Hexer.
Wo arbeiten die Leute in „Brooklyn Nine-Nine“? | Bei der Polizei | Bei der Feuerwehr | Im Spital | In einer Kanzlei | 99 ist die Nummer vom Revier.
Wer spielt Forrest Gump? | Tom Hanks | Robin Williams | Kevin Costner | Bill Murray | Das Leben ist wie eine Schachtel Pralinen.
Wie heißt das Raumschiff von Han Solo? | Millennium Falke | Enterprise | Nostromo | Discovery | Er hat es beim Kartenspielen gewonnen.
Wie heißt das Raumschiff von Captain Kirk? | Enterprise | Millennium Falke | Galactica | Serenity | Der erste Offizier ist Mr. Spock.
Welche Automarke fährt James Bond am häufigsten? | Aston Martin | Ferrari | Bentley | Lotus | Der DB5 kam zum ersten Mal in „Goldfinger“ vor.
Wie heißt der Volleyball in „Cast Away“, mit dem Tom Hanks redet? | Wilson | Freitag | Spalding | Buddy | Benannt nach der Marke, die draufsteht.
Um welchen Drogenboss geht es in den ersten Staffeln von „Narcos“? | Pablo Escobar | El Chapo | Tony Montana | Al Capone | Er baute sich auf seiner Farm einen eigenen Zoo.
In welchem Bundesland spielt „Der Bergdoktor“? | Tirol | Salzburg | Kärnten | Vorarlberg | Gedreht wird am Wilden Kaiser.
Wer spielte in den 50er-Jahren die Kaiserin „Sissi“? | Romy Schneider | Marlene Dietrich | Hedy Lamarr | Grace Kelly | Beim ersten Film war sie erst 17.
In welcher Stadt spielt „The Sound of Music“? | Salzburg | Wien | Innsbruck | Graz | In Österreich kennt den Film kaum jemand, in den USA jeder.
Wie heißt der Held in „Dragon Ball“? | Son-Goku | Naruto | Ruffy | Vegeta | Vegeta ist zuerst sein größter Gegner.
Wer war in „Der Prinz von Bel-Air“ der Prinz? | Will Smith | Eddie Murphy | Chris Rock | Jamie Foxx | Seine Figur hatte im echten Leben denselben Namen.
Was bringt „John Wick“ im ersten Film zum Ausrasten? | Der Tod seines Hundes | Ein verlorenes Pokerspiel | Eine Kündigung | Ein Strafzettel | Sein Auto haben sie auch noch gestohlen.
# UNT 5
Welcher Regisseur drehte „E.T.“, „Jurassic Park“ und „Der weiße Hai“? | Steven Spielberg | George Lucas | James Cameron | Tim Burton | Auch „Schindlers Liste“ ist von ihm.
In welchem Film sagt ein Bub: „Ich sehe tote Menschen“? | The Sixth Sense | Shining | The Ring | Poltergeist | Bruce Willis spielt darin den Psychologen.
Welcher Film erzählt das Leben vom Betrüger Jordan Belfort? | The Wolf of Wall Street | Catch Me If You Can | The Big Short | Casino | Der echte Belfort hat im Film einen kurzen Auftritt.
Wer spielte den Joker in „The Dark Knight“? | Heath Ledger | Jack Nicholson | Jared Leto | Joaquin Phoenix | Er bekam dafür nach seinem Tod den Oscar.
Wie heißt das Schiff von Jack Sparrow? | Black Pearl | Flying Dutchman | Sea Shepherd | Jolly Roger | Der Flying Dutchman gehört Davy Jones.
Warum vergeht in „Interstellar“ auf einem Planeten die Zeit so langsam? | Wegen eines Schwarzen Lochs | Weil es dort so kalt ist | Wegen zweier Sonnen | Wegen eines Wurmlochs | Eine Stunde dort sind sieben Jahre auf der Erde.
Welche Serie erzählt vom Leben von Queen Elizabeth II.? | The Crown | Downton Abbey | Bridgerton | Victoria | Alle zwei Staffeln wechselten die Schauspieler.
Wer singt den Titelsong zu „Skyfall“? | Adele | Billie Eilish | Sam Smith | Tina Turner | Dafür gab es den Oscar.
Welche Nummer trägt die Hauptfigur in „Squid Game“? | 456 | 001 | 067 | 218 | Es gibt genau 456 Spieler.
Wie viele Gefährten ziehen in „Der Herr der Ringe“ gemeinsam los? | 9 | 7 | 12 | 13 | Genauso viele wie die schwarzen Reiter.
Wer spielt in „Kill Bill“ die Braut? | Uma Thurman | Lucy Liu | Angelina Jolie | Milla Jovovich | Der gelbe Anzug ist eine Verbeugung vor Bruce Lee.
Was weiß die Hauptfigur in „Die Truman Show“ am Anfang nicht? | Er lebt in einer Fernsehshow | Er ist ein Roboter | Er ist schon tot | Er hat einen Zwilling | Die ganze Stadt ist ein riesiges Studio.
Wer ermittelt im Wiener „Tatort“ mit Moritz Eisner? | Bibi Fellner | Lena Odenthal | Charlotte Lindholm | Nina Rubin | Gespielt werden sie von Harald Krassnitzer und Adele Neuhauser.
Wie heißt der Held der Serie „Vikings“? | Ragnar Lothbrok | Erik der Rote | Uhtred | Leif Eriksson | Uhtred ist aus „The Last Kingdom“.
Wer spielt den modernen „Sherlock“ der BBC? | Benedict Cumberbatch | Martin Freeman | Robert Downey Jr. | Tom Hiddleston | Martin Freeman ist Dr. Watson.
Was löst in „The Last of Us“ die Katastrophe aus? | Ein Pilz | Ein Virus | Ein Atomkrieg | Ein Komet | Den Cordyceps-Pilz gibt es wirklich, er befällt aber Insekten.
Auf welchem Spiel basiert die Serie „Arcane“? | League of Legends | Overwatch | Dota 2 | Valorant | Im Mittelpunkt stehen die Schwestern Vi und Jinx.
Wie heißt der Kapitän der Strohhut-Bande in „One Piece“? | Monkey D. Ruffy | Lorenor Zorro | Shanks | Buggy | Im Original heißt er Luffy.
Welches Tier steckt in „Naruto“? | Neunschwänziger Fuchs | Zweiköpfiger Drache | Weißer Tiger | Schwarzer Wolf | Es wurde ihm als Baby eingesperrt.
Wie heißt der Hobbit, der dem Drachen Smaug begegnet? | Bilbo | Frodo | Sam | Pippin | Er ist der Onkel, bei dem Frodo aufwächst.
Wer führte bei den „Der Herr der Ringe“-Filmen Regie? | Peter Jackson | Ridley Scott | Guillermo del Toro | Sam Raimi | In jedem Teil ist er selbst kurz zu sehen.
Wie heißt der Archäologe mit Hut und Peitsche mit Vornamen eigentlich? | Henry | Indiana | Harrison | Jack | Indiana hieß der Hund der Familie.
Welcher Film spielt fast nur in einem Raum mit zwölf Männern? | Die zwölf Geschworenen | Ocean’s 12 | Das dreckige Dutzend | Cube | Einer glaubt als Einziger an die Unschuld.
In welcher Stadt spielt „Rocky“? | Philadelphia | New York | Chicago | Boston | Dort steht sogar eine Rocky-Statue.
Welche Figur spielt Emma Watson in „Harry Potter“? | Hermine Granger | Ginny Weasley | Luna Lovegood | Cho Chang | Beim ersten Dreh war sie zehn Jahre alt.
# UNT 10
Wie heißt der von Christoph Waltz gespielte Zahnarzt in „Django Unchained“? | Dr. King Schultz | Hans Landa | Calvin Candie | Dr. Szell | Dafür bekam Waltz seinen zweiten Oscar.
Wie heißt der Schmuck, um den es in „Titanic“ geht? | Herz des Ozeans | Stern von Afrika | Auge des Tigers | Träne der Isis | Am Ende landet er im Meer.
Welcher Kabarettist spielte mit Alfred Dorfer im Film „Indien“? | Josef Hader | Roland Düringer | Michael Niavarani | Lukas Resetarits | Sie spielen zwei Wirtshaus-Inspektoren.
Wie heißt der Detektiv aus „Komm, süßer Tod“ und „Silentium“? | Simon Brenner | Moritz Eisner | Kurt Ostbahn | Adolf Kottan | Die Bücher sind von Wolf Haas.
In welcher Stadt lernen sich die beiden in „Before Sunrise“ kennen? | Wien | Paris | Prag | Budapest | Eine Szene spielt im Riesenrad.
In welchem Opernhaus kämpft Tom Cruise in „Mission: Impossible – Rogue Nation“? | Wiener Staatsoper | Mailänder Scala | Oper Sydney | Semperoper | Gezeigt wird dabei „Turandot“.
Wer führte bei „Parasite“ Regie? | Bong Joon-ho | Park Chan-wook | Akira Kurosawa | Ang Lee | Von ihm ist auch „Snowpiercer“.
Wer spielte in „Casablanca“ den Barbesitzer Rick? | Humphrey Bogart | Cary Grant | Clark Gable | James Stewart | „Ich seh dir in die Augen, Kleines“ sagt er zu Ilsa.
Wie heißt die Heldin in „Vom Winde verweht“? | Scarlett O’Hara | Rose DeWitt | Ilsa Lund | Holly Golightly | Vivien Leigh bekam für die Rolle den Oscar.
Wer schrieb den Roman zu „Der Pate“? | Mario Puzo | Stephen King | John Grisham | Umberto Eco | Er schrieb auch am Drehbuch mit.
Wer führte bei „Goodfellas“ und „Taxi Driver“ Regie? | Martin Scorsese | Francis Ford Coppola | Brian De Palma | Sergio Leone | Seinen ersten Oscar bekam er erst 2007.
Welche Schauspielerin war als Kind in „Léon – Der Profi“ zu sehen? | Natalie Portman | Kirsten Dunst | Jodie Foster | Scarlett Johansson | Später war sie Padmé in „Star Wars“.
Wer führte bei „Grand Budapest Hotel“ Regie? | Wes Anderson | Tim Burton | Joel Coen | Terry Gilliam | Gedreht wurde in Görlitz.
Wer drehte „Das Boot“? | Wolfgang Petersen | Roland Emmerich | Tom Tykwer | Volker Schlöndorff | Später machte er in Hollywood „Troja“.
Welcher Regisseur drehte „2001“, „Uhrwerk Orange“ und „Full Metal Jacket“? | Stanley Kubrick | Oliver Stone | Sidney Lumet | David Lynch | Er ließ manche Szenen über hundertmal drehen.
Wie heißt der Hacker in „Mr. Robot“? | Elliot Alderson | Kevin Flynn | Neil McCauley | Thomas Anderson | Rami Malek bekam für die Rolle den Emmy.
Wer ermittelte in der ersten Staffel „True Detective“ mit Woody Harrelson? | Matthew McConaughey | Colin Farrell | Vince Vaughn | Mahershala Ali | Die Serie spielt in Louisiana.
Wie heißt die Firma in der Serie „Severance“? | Lumon | Initech | Hooli | Umbrella | Die Angestellten vergessen beim Heimgehen ihre Arbeit.
Wie heißt die reiche Familie in „Succession“? | Roy | Ewing | Carrington | Bluth | Es geht um die Nachfolge in einem Medienkonzern.
Wie heißt die Hauptfigur in „Attack on Titan“? | Eren Jäger | Levi Ackermann | Light Yagami | Edward Elric | Viele Namen in der Serie klingen deutsch.
Wer findet das Notizbuch in „Death Note“? | Light Yagami | Eren Jäger | Spike Spiegel | L Lawliet | Wessen Name darin steht, der stirbt.
Wie heißt der Mann im Hasenkostüm in „Donnie Darko“? | Frank | Harvey | Roger | Jack | Er sagt das Ende der Welt voraus.
Welche Stadt zerstört der Vulkan im Film mit Kit Harington? | Pompeji | Karthago | Troja | Atlantis | Kit Harington spielte auch Jon Schnee.
# UNT 20
Wer schrieb die Romanvorlage zu „Blade Runner“? | Philip K. Dick | Isaac Asimov | William Gibson | Frank Herbert | Der Roman heißt „Träumen Androiden von elektrischen Schafen?“.
Auf welchem Buch basiert „Apocalypse Now“? | Herz der Finsternis | Im Westen nichts Neues | Wem die Stunde schlägt | Der stille Amerikaner | Joseph Conrad schrieb es schon 1899.
In welcher Stadt spielt Hitchcocks „Vertigo“? | San Francisco | Los Angeles | New York | Chicago | Die Szene unter der Golden Gate Bridge ist berühmt.
Welcher Regisseur drehte „Casablanca“? | Michael Curtiz | Billy Wilder | Otto Preminger | Frank Capra | Er kam aus Budapest und drehte vorher auch in Wien.
Wer drehte den Western „Zwölf Uhr mittags“? | Fred Zinnemann | John Ford | Howard Hawks | Fritz Lang | Er wuchs in Wien auf.
Womit filmte Stanley Kubrick in „Barry Lyndon“ bei Kerzenlicht? | Mit Objektiven für die NASA | Mit Infrarotkameras | Mit versteckten Lampen | Mit Unterwasserkameras | Zeiss hatte sie für Fotos vom Mond gebaut.
Welcher Regisseur drehte „Rashomon“ und „Ran“? | Akira Kurosawa | Yasujiro Ozu | Hayao Miyazaki | Takeshi Kitano | In „Rashomon“ erzählt jeder die Tat anders.
Welches Spiel spielt der Ritter in „Das siebente Siegel“ gegen den Tod? | Schach | Karten | Würfel | Mühle | Der Film von Ingmar Bergman ist aus dem Jahr 1957.
Wie heißt der Wissenschaftler im Mittelpunkt der Serie „Chernobyl“? | Waleri Legassow | Andrei Sacharow | Anatoli Djatlow | Juri Gagarin | Djatlow hatte in der Nacht die Schicht geleitet.
Wie heißt der Stummfilm von 1920 mit den schiefen Kulissen? | Das Cabinet des Dr. Caligari | Metropolis | Der Golem | Nosferatu | Er gilt als Klassiker des Expressionismus.
`;
