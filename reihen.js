/* Übungsreihen in ANTON (Mathematik, Klasse 5 bis 13) und die Auswahl für eine Woche.
   Je Zeile: Adresse | Titel | Anzahl Übungen | Stichwörter, das wichtigste zuerst. Stand: 1. Januar 2027 */
const LISTE=`
@mathematik-5-klasse|5. Klasse|5
#thema-01-natuerliche-und-ganze-zahlen
uebungen-12-ganze-zahlen-kennenlernen|Ganze Zahlen kennenlernen|8|gz
#thema-02-addition-und-subtraktion
uebungen-06-addition-und-subtraktion-ganzer-zahlen|Addition und Subtraktion ganzer Zahlen|9|nad gz plu
#thema-05-brueche
uebungen-01-brueche-kennenlernen|Brüche kennenlernen|9|bru
uebungen-02-brueche-zuordnen|Brüche bestimmen und zuordnen|7|bru
uebungen-03-brueche-erweitern-und-kuerzen|Brüche erweitern und kürzen|9|brk bru
uebungen-04-mit-bruechen-rechnen|Mit Brüchen rechnen|10|brr bru
#thema-09-dezimalzahlen
uebungen-02-dz-vergleichen-ordnen|Dezimalzahlen vergleichen und ordnen|5|dez
#thema-06-groessen
uebungen-01-rechnen-mit-laengen|Rechnen mit Längen|9|lae
uebungen-02-sachaufgaben-mit-laengen|Sachaufgaben mit Längen|5|lae sac
uebungen-03-mit-flaecheneinheiten-rechnen|Rechnen mit Flächeninhalten|11|fei fla
uebungen-04-sachaufgaben-mit-flaecheneinheiten|Sachaufgaben mit Flächeneinheiten|5|fei fla sac
uebungen-05-rechnen-mit-volumeneinheiten|Rechnen mit Volumeneinheiten|13|vei vol
uebungen-06-sachaufgaben-mit-volumeneinheiten|Sachaufgaben mit Volumen|5|vei vol sac
#thema-07-geometrie
uebungen-02-koordinatensystem|Koordinatensystem|7|kos
uebungen-05-figuren-kennen|Figuren kennen|9|vie
uebungen-06-flaechen-und-koerper-kennen|Flächen und Körper|9|koe fla
uebungen-07-umfang-von-figuren|Umfang von Figuren|6|umf vie
uebungen-08-flaecheninhalt-von-figuren|Flächeninhalt von Figuren|11|fla vie
uebungen-09-schraegbilder|Schrägbilder|7|net koe
uebungen-10-rauminhalte-berechnen-und-vergleichen|Volumen|8|vol qua
uebungen-11-oberflaecheninhalte-berechnen|Oberflächeninhalte berechnen|6|obf qua
uebungen-12-massstab|Maßstab|8|mas
#thema-08-daten-und-wahrscheinlichkeiten
uebungen-01-diagramme-erfassen-und-darstellen|Diagramme erfassen und darstellen|8|dia ken
uebungen-02-wahrscheinlichkeiten|Wahrscheinlichkeiten|6|wk zuf
@mathematik-6-klasse|6. Klasse|6
#thema-03-brueche
uebungen-01-brueche-und-gemischte-zahlen|Brüche und gemischte Zahlen|7|bru
uebungen-02-brueche-erweitern-kuerzen|Brüche erweitern und kürzen|8|brk bru
uebungen-03-brueche-vergleichen-ordnen|Brüche vergleichen und ordnen|8|bru
uebungen-04-brueche-und-groessen|Brüche und Größen|8|bru
uebungen-05-addieren-subtrahieren|Brüche addieren und subtrahieren|11|brr bru plu
uebungen-06-multiplikation-division|Brüche multiplizieren und dividieren|9|brr bru mal
#thema-04-dezimalzahlen
uebungen-01-dz-kennenlernen|Dezimalzahlen kennenlernen|7|dez
uebungen-02-dz-vergleichen-ordnen|Dezimalzahlen vergleichen|7|dez
uebungen-04-dz-in-brueche|Brüche und Dezimalzahlen|11|bdp dez bru
uebungen-05-dz-brueche-prozent|Dezimalzahlen, Brüche und Prozentangaben|11|bdp pro dez bru
uebungen-07-addieren-subtrahieren|Addition und Subtraktion von Dezimalzahlen|6|dez plu
uebungen-08-multiplizieren-dividieren|Multiplikation und Division von Dezimalzahlen|9|dez mal
#thema-05-ganze-zahlen
uebungen-01-ganze-zahlen-kennenlernen|Ganze Zahlen kennenlernen|9|gz
uebungen-02-addieren-subtrahieren|Ganze Zahlen: Addition und Subtraktion|7|nad gz plu
uebungen-03-multiplizieren-dividieren|Ganze Zahlen: Multiplikation und Division|7|gz mal
uebungen-04-sachaufgaben|Ganze Zahlen: Sachaufgaben|5|gz sac
#thema-06-rationale-zahlen
uebungen-01-rationale-zahlen-kennenlernen|Rationale Zahlen kennenlernen|6|rz
uebungen-02-rationale-zahlen-vergleichen-ordnen|Rationale Zahlen vergleichen und ordnen|7|rz
uebungen-03-koordinatensystem|Koordinatensysteme verstehen|7|kos
uebungen-04-rationale-zahlen-rechnen|Mit rationalen Zahlen rechnen|9|rz plu mal
#thema-07-terme-und-gleichungen
uebungen-01-terme-mit-variablen|Terme und Variablen kennenlernen|7|ter
uebungen-02-terme-berechnen|Terme berechnen|9|ter
uebungen-03-gleichungen-loesen|Gleichungen|7|gle
#thema-08-figuren-und-koerper
uebungen-01-figuren|Figuren|9|vie dre
uebungen-02-koerper|Körper|7|koe
uebungen-03-umfang-flaecheninhalt|Umfang und Flächeninhalt|8|uof umf fla
uebungen-04-oberflaecheninhalte|Oberflächeninhalt|5|obf qua
uebungen-05-rauminhalte-volumen|Volumen|8|vol qua
#thema-09-winkel-symmetrien-abbildungen
uebungen-01-winkel|Winkel kennenlernen|6|win
uebungen-02-winkel-an-geraden-dreiecke-vierecke|Winkel in Dreiecken, Vierecken und an Geraden|7|wsu wig win
uebungen-03-arbeit-mit-dem-zirkel|Zeichnen mit dem Zirkel|6|zir
uebungen-09-massstab|Maßstab|8|mas
#thema-10-daten-und-zufall
uebungen-01-diagramme-tabellen|Diagramme und Tabellen|8|dia ken
uebungen-02-kennwerte|Kennwerte - Mittelwert, Median, Modalwert|7|ken
uebungen-03-haeufigkeiten|Häufigkeiten|6|hau
uebungen-04-wahrscheinlichkeit-zufallsexperiment|Wahrscheinlichkeiten von Zufallsexperimenten|6|wk zuf
#thema-11-zuordnungen
uebungen-01-zuordnungen-schaubilder|Zuordnungen und Schaubilder|6|zwd zuo
uebungen-02-proportional-antiproportional|Proportionale und antiproportionale Zuordnungen|9|poa prp ant zuo
uebungen-03-dreisatz|Dreisatz|8|dre3
@mathematik-7-klasse|7. Klasse|7
#thema-00-ganze-zahlen
uebungen-02-ganze-zahlen-vergleichen-ordnen|Ganze Zahlen vergleichen und ordnen|5|gz
uebungen-03-ganze-zahlen-kosy|Ganze Zahlen im Koordinatensystem|5|kos gz
#thema-01-rationale-zahlen
uebungen-01-rationale-zahlen-kennenlernen|Rationale Zahlen kennenlernen|6|rz
uebungen-02-rationale-zahlen-vergleichen|Rationale Zahlen vergleichen|8|rz
uebungen-03-das-koordinatensystem|Das Koordinatensystem|7|kos
uebungen-04-addieren|Addition rationaler Zahlen|9|nad rz plu
uebungen-05-subtrahieren|Subtraktion rationaler Zahlen|9|nad rz plu
uebungen-06-multiplizieren|Multiplikation rationaler Zahlen|9|rz mal
uebungen-07-dividieren|Dividieren rationaler Zahlen|10|rz mal
uebungen-08-rechengesetze-anwenden|Rechengesetze anwenden|7|rz
uebungen-09-zahlenraetsel|Zahlenrätsel|7|rz sac
#thema-02-terme-und-gleichungen
uebungen-01-terme-mit-variablen|Terme mit Variablen|8|ter
uebungen-02-terme-vereinfachen-umformen|Terme vereinfachen und umformen|7|ter
uebungen-03-terme-berechnen|Terme berechnen|9|ter
uebungen-04-binomische-formeln|Binomische Formeln|7|bin ter
uebungen-05-gleichungen-ungleichungen-aufstellen|Gleichungen und Ungleichungen aufstellen|7|gle
uebungen-06-gleichungen-loesen|Gleichungen lösen|8|gle
uebungen-07-gleichungen-systematisch-loesen|Gleichungen systematisch lösen|11|gle
uebungen-08-lineare-gleichungen|Lineare Gleichungssysteme|11|lgs
uebungen-09-sachaufgaben|Gleichungen: Sachaufgaben|11|gle sac
#thema-03-prozente-zinsen
uebungen-01-vergleichen-mit-prozenten|Vergleichen mit Prozenten|8|pve pro
uebungen-02-prozentsatz-prozentwert-grundwert|Prozentsatz, Prozentwert, Grundwert|10|pgr pro
uebungen-04-zinsrechnung|Zinsrechnung|9|zin
#thema-04-grundkonstruktionen
uebungen-01-linien-strecken-geraden|Linien, Strecken und Geraden|7|str
uebungen-02-winkel|Winkel|7|win
uebungen-03-winkel-an-geraden|Winkel an Geraden|5|wig win
uebungen-04-kreis-und-geraden|Kreis und Geraden|6|krg kre
uebungen-05-zirkelarbeit|Zirkelarbeit|6|zir
#thema-05-dreiecke-vielecke
uebungen-01-punkte-lininen-dreiecke|Besondere Punkte und Linien in Dreiecken|8|zir dre
uebungen-02-winkel-in-dreiecken|Winkel in Dreiecken|8|wsu dre win
uebungen-05-kongruenz-kongruenzsaetze|Kongruenz und Kongruenzsätze|8|kon dre
uebungen-06-winkel-in-vielecken|Winkel in Vielecken|8|wvi vie win
#thema-06-flaechen-koerper
uebungen-01-vielecke|Flächeninhalt und Umfang von Vielecken|10|uof vie fla umf
uebungen-02-dreiecke|Flächeninhalte und Umfang von Dreiecken|7|fdr dre fla umf
uebungen-04-prismen|Oberflächeninhalte und Volumen von Prismen|7|pri obf vol
#thema-07-wahrscheinlichkeit
uebungen-01-diagramme-tabellen-lesen|Diagramme und Tabellen|8|dia ken
uebungen-02-haeufigkeiten|Häufigkeiten|6|hau
uebungen-03-zufallsexperimente|Zufallsexperimente|5|zuf wk
uebungen-04-wahrscheinlichkeiten|Wahrscheinlichkeiten|6|wk zuf
uebungen-05-baumdiagramme-und-pfadregeln|Baumdiagramme und Pfadregeln|6|bau wk
#thema-08-zuordnungen
uebungen-01-zuordnungen-schaubilder|Zuordnungen und Schaubilder|6|zwd zuo
uebungen-02-proportionale-zuordnungen|Proportionale Zuordnungen|7|prp zuo
uebungen-03-dreisatz|Dreisatz|5|dre3
uebungen-04-lineare-funktionen|Lineare Funktionen|9|lin
uebungen-05-antiproportionale-zuordnungen|Antiproportionale Zuordnungen|6|ant zuo
uebungen-06-umgekehrter-dreisatz|Umgekehrter Dreisatz|4|ad3 ant dre3
@mathematik-8-klasse|8. Klasse|8
#thema-01-terme
uebungen-01-terme-variablen|Terme mit Variablen|8|ter
uebungen-02-terme-vereinfachen-umformen|Terme vereinfachen und umformen|7|ter
uebungen-03-addieren-subtrahieren|Terme addieren und subtrahieren|6|ter plu
uebungen-04-multiplizieren-dividieren|Terme multiplizieren und dividieren|9|ter mal
uebungen-05-binomische-formeln|Binomische Formeln|8|bin ter
uebungen-06-aufloesen-von-klammern|Auflösen von Klammern|7|kla ter
uebungen-07-subtrahieren-einer-klammer|Subtrahieren einer Klammer|5|kla ter
uebungen-08-ausklammern|Ausklammern|8|kla ter
uebungen-11-sachaufgaben|Terme: Sachaufgaben|8|ter sac
#thema-02-gleichungen-ungleichungen
uebungen-01-gleichungen-ungleichungen-aufstellen|Gleichungen und Ungleichungen aufstellen|7|gle
uebungen-02-gleichungen-loesen|Gleichungen lösen|8|gle
uebungen-03-ungleichungen-loesen|Ungleichungen lösen|6|ung gle
uebungen-04-lineare-gleichungen-ungleichungen|Lineare Gleichungen und Ungleichungen|8|gle ung
uebungen-05-lineare-gleichungen-variablen|Lineare Gleichungen mit zwei Variablen|5|lgs
uebungen-06-lgs|Lineare Gleichungssysteme (LGS)|10|lgs
uebungen-08-quadratische-gleichungen|Quadratische Gleichungen|8|qgl
uebungen-09-sachaufgaben|Gleichungen: Sachaufgaben|7|gle sac
#thema-03-prozente-zinsen
uebungen-01-vergleichen-mit-prozenten|Vergleichen mit Prozenten|7|pve pro
uebungen-03-prozentangaben-alltag|Prozentangaben im Alltag|7|pal pro
#thema-04-reelle-zahlen
uebungen-01-quadratwurzeln|Quadratwurzeln|8|wur
uebungen-02-reelle-zahlen-kennenlernen|Reelle Zahlen kennenlernen|6|wur
uebungen-03-mit-wurzeln-multiplizieren-dividieren|Mit Wurzeln multiplizieren und dividieren|11|wur mal
uebungen-04-mit-wurzeln-addieren-subtrahieren|Mit Wurzeln addieren und subtrahieren|6|wur plu
#thema-05-flaechen
uebungen-01-dreiecke|Dreiecke|7|dre
uebungen-03-flaecheninhalt-umfang-dreiecke|Flächeninhalt und Umfang von Dreiecken|5|fdr dre fla umf
uebungen-04-flaecheninhalt-umfang-vielecke|Flächeninhalt und Umfang von Vielecken|6|uof vie fla umf
uebungen-05-flaecheninhalt-umfang-kreise|Flächeninhalt und Umfang von Kreisen|8|kre
uebungen-06-rechnen-mit-kreisen|Rechnen mit Kreisen|7|kre
#thema-06-abbildungen
uebungen-01-kongruenz|Kongruenz und Kongruenzsätze|6|kon dre
uebungen-02-aehnlichkeit|Ähnlichkeit|6|aeh
uebungen-03-streckung|Streckung|7|aeh
uebungen-04-strahlensaetze|Strahlensätze|8|aeh
uebungen-05-massstab|Maßstab|7|mas
#thema-07-koerper
uebungen-01-koerpernetze-schraegbilder|Körpernetze und Schrägbilder|8|net koe
uebungen-02-volumen|Volumen von Körpern|6|vol koe pri
uebungen-03-oberflaecheninhalt|Oberflächeninhalt von Körpern|7|obf koe pri
#thema-08-funktionen
uebungen-01-funktionen-kennenlernen|Funktionen kennenlernen|7|fun
uebungen-02-funktionsgleichungen|Funktionsgleichungen|7|fun lin
uebungen-03-prop-funktionen|Proportionale Funktionen|5|prp fun
uebungen-04-antiprop-funktionen|Antiproportionale Funktionen|5|ant fun
uebungen-05-lineare-funktionen|Lineare Funktionen|6|lin fun
uebungen-06-geraden-durch-punkte|Geraden durch Punkte|6|lin
uebungen-07-quadratische-funktionen|Quadratische Funktionen|7|qfu
uebungen-08-potenzfunktionen|Potenzfunktionen|6|pfu
#thema-09-daten-kennwerte
uebungen-01-diagramme|Diagramme|8|dia ken
uebungen-03-boxplots|Boxplots|7|ken
#thema-10-wahrscheinlichkeit
uebungen-01-absolute-relative-haeufigkeit|Absolute und Relative Häufigkeit|6|hau
uebungen-02-zufallsexperimente|Zufallsexperimente|5|zuf wk
uebungen-03-wahrscheinlichkeiten|Wahrscheinlichkeiten|7|wk zuf
uebungen-04-baumdiagramme-pfadregeln|Baumdiagramme und Pfadregeln|8|bau wk
@mathematik-9-10-klasse|9./10. Klasse|9.5
#thema-01-wurzeln-und-potenzen
uebungen-00-reelle-zahlen|Reelle Zahlen|6|wur
uebungen-01-wurzeln|Wurzeln|5|wur
uebungen-02-mit-wurzeln-rechnen|Mit Wurzeln rechnen|7|wur
uebungen-03-potenzen-kennenlernen|Potenzen kennenlernen|8|pot
uebungen-04-zehnerpotenzen|Zehnerpotenzen kennenlernen|6|pot
uebungen-05-potenzgesetze|Potenzgesetze|10|pot
uebungen-06-potenzfunktionen|Potenzfunktionen|9|pfu
#thema-02-quadratische-gleichungen-funktionen
uebungen-01-quadratische-gleichungen|Quadratische Gleichungen|9|qgl
uebungen-02-quadratische-funktionen-kennenlernen|Quadratische Funktionen kennenlernen|6|qfu
uebungen-03-vertikales-verschieben|Vertikales Verschieben einer quadratischen Funktion|8|qfu
uebungen-04-horizontales-verschieben|Horizontales Verschieben einer quadratischen Funktion|8|qfu
uebungen-05-strecken-und-spiegeln|Strecken und Spiegeln einer quadratischen Funktion|11|qfu
uebungen-06-quadratische-funktionen-analysieren|Quadratische Funktionen analysieren|8|qfu
uebungen-07-nullstellen-finden|Nullstellen finden|13|nul qgl qfu
uebungen-08-schnittpunkte|Schnittpunkte|12|qfu
uebungen-09-modellieren|Quadratische Funktionen: Modellieren|9|qfu sac
#thema-03-prozente-und-zinsen
uebungen-01-prozente-wiederholen|Prozente wiederholen|8|pro pgr
uebungen-02-zinsrechnung|Zinsrechnung|7|zin
#thema-04-aehnlichkeit-strahlensaetze
uebungen-01-vergroessern-verkleinern-strecken|Vergrößern, verkleinern, strecken|8|aeh
uebungen-02-aehnlichkeit|Ähnlichkeit|8|aeh
uebungen-03-strahlensaetze|Strahlensätze|9|aeh
#thema-05-rechnen-mit-dreiecken
uebungen-01-satz-des-thales|Der Satz des Thales|8|tha
uebungen-02-satzgruppe-des-pythagoras|Die Satzgruppe des Pythagoras|8|pyt
uebungen-03-pythagoras-sachaufgaben|Sachaufgaben zur Satzgruppe des Pythagoras|8|pyt sac
#thema-06-trigonometrie
uebungen-01-trigonometrie|Trigonometrie|11|tri
uebungen-02-trigonometrie-sachaufgaben|Trigonometrie Sachaufgaben|6|tri sac
uebungen-03-trigonometrie-am-einheitskreis|Trigonometrie am Einheitskreis|10|tri
uebungen-04-trigonometrische-funktionen|Trigonometrische Funktionen|9|tri
#thema-07-flaechen-koerper
uebungen-01-kreis|Der Kreis|9|kre
uebungen-02-kreisausschnitt|Kreisausschnitte|7|kre
uebungen-03-prismen-zylinder|Prismen und Zylinder|9|pri zyl vol obf
uebungen-04-pyramiden|Pyramiden|9|pyr
uebungen-05-kegel|Kegel|7|keg
uebungen-06-die-kugel|Die Kugel|7|kug
uebungen-07-kugelausschnitte|Kugelausschnitte|6|kug
#thema-08-wahrscheinlichkeit
uebungen-01-allgemeines-zaehlprinzip|Das allgemeine Zählprinzip|5|kom
uebungen-02-das-urnenmodell|Das Urnenmodell|8|urn bau
uebungen-03-wahrscheinlichkeiten|Wahrscheinlichkeiten|7|wk zuf
uebungen-04-bernoulli-experimente|Bernoulli-Experimente|11|ber
#thema-09-exponentialfunktion-logarithmus
uebungen-01-lineares-wachstum|Lineares Wachstum|6|exp lin
uebungen-02-exponentielles-wachstum|Exponentielles Wachstum|8|exp
uebungen-03-exponentialfunktion|Die Exponentialfunktion|8|exp
uebungen-04-modellieren|Wachstum: Modellieren|8|exp sac
uebungen-05-logarithmen-kennenlernen|Logarithmen kennenlernen|10|log
uebungen-06-logarithmusfunktion|Die Logarithmusfunktion|7|log
#thema-10-mengenlehre
uebungen-01-mengenoperationen-kennenlernen|Mengenoperationen kennenlernen|9|men
uebungen-02-mengenoperationen-untersuchen|Mengenoperationen untersuchen|5|men
#thema-11-msa
uebungen-01-zahlenbereiche|MSA: Zahlenbereiche|5|pru
uebungen-02-terme|MSA: Terme|9|pru ter
uebungen-03-gleichungen|MSA: Gleichungen|10|pru gle
uebungen-04-prozente-zinsen|MSA: Prozente und Zinsen|8|pru pro zin
uebungen-05-funktionen|MSA: Funktionen|10|pru lin
uebungen-06-flaechen-koerper|MSA: Flächen und Körper|13|pru fla koe vol
uebungen-07-wahrscheinlichkeiten|MSA: Wahrscheinlichkeiten|9|pru wk
@mathematik-11-12-13-klasse-analysis|Oberstufe Analysis|12
#thema-01-01-lineare-quadratische-funktionen
uebungen-01-funktion-und-graph|Funktionen und Graphen|7|fun lin
uebungen-02-funktionen-untersuchen-1|Funktionen untersuchen (1)|5|fun lin qfu
uebungen-03-funktionen-untersuchen-2|Funktionen untersuchen (2)|5|fun lin qfu
uebungen-04-sachanwendungen|Lineare und quadratische Funktionen: Sachanwendungen|7|lin qfu sac
#thema-01-02-potenzfunktionen-wurzelfunktionen
uebungen-01-potenzfunktionen|Potenzfunktionen (1)|8|pfu
uebungen-02-potenzfunktionen-2|Potenzfunktionen (2)|8|pfu
uebungen-03-wurzelfunktionen|Wurzelfunktionen|10|pfu
#thema-02-01-grenzwerte-unendlich
uebungen-01-konvergenz|Konvergenz|8|gre
uebungen-02-divergenz|Divergenz|7|gre
uebungen-05-kompakt|Kompakt: Grenzwerte im Unendlichen|8|gre
#thema-02-02-grenzwerte-x-null
uebungen-01-definitionsluecken-mit-grenzwert|Definitionslücken mit Grenzwert|6|gre
uebungen-02-definitionsluecken-ohne-grenzwert|Definitionslücken ohne Grenzwert|6|gre
#thema-03-01-mittlere-aenderungsrate
uebungen-01-geometrische-bestimmung|Mittlere Änderungsrate geometrisch bestimmen|7|rat
uebungen-02-berechnen|Mittlere Änderungsrate berechnen|9|rat
uebungen-04-kompakt-mittlere-aenderungsrate|Kompakt: Mittlere Änderungsrate|6|rat
#thema-03-02-momentane-aenderungsrate
uebungen-01-naeherungsverfahren|Näherungsverfahren|8|rat
uebungen-03-h-methode-quadratisch|h-Methode Schritt für Schritt: x²|9|rat hme
uebungen-06-kompakt-momentane-aenderungsrate|Kompakt: Momentane Änderungsrate|10|rat hme
#thema-03-03-differenzierbarkeit
uebungen-04-grafisches-ableiten|Grafisches Ableiten|7|abl
#thema-03-04-einfache-ableitungsregeln
uebungen-01-potenzregel|Ableiten: Potenzregel|8|abl reg
uebungen-02-faktorregel|Ableiten: Faktorregel|7|abl reg
uebungen-03-summenregel|Ableiten: Summenregel|7|abl reg
uebungen-09-einfache-ableitungsregeln|Kompakt: Potenz-, Faktor- und Summenregel|9|abl reg
uebungen-03a-ableiten-ueben-1|Ableiten üben (1)|6|abl reg
uebungen-03b-ableiten-ueben-2|Ableiten üben (2)|6|abl reg
uebungen-04-lokale-steigungsprobleme|Lokale Steigungsprobleme|7|tan abl
uebungen-05-tangentenprobleme|Tangentenprobleme|6|tan abl
#thema-03-05-hoehere-ableitungsregeln
uebungen-01-kettenregel|Kettenregel|8|ket reg
uebungen-02-produktregel|Produktregel|8|ket reg
#thema-04-01-symmetrie
uebungen-01-symmetrie-untersuchen|Symmetrie untersuchen|6|sym kur
#thema-04-02-nullstellen
uebungen-01-ausklammern|Nullstellen: Ausklammern|8|nul kur
#thema-04-04-extrempunkte
uebungen-01-extrempunkte-ablesen|Extrempunkte am Graphen ablesen|6|ext kur
uebungen-02-extrempunkte-berechnen-vorzeichenwechsel|Extrempunkte mit dem Vorzeichenwechselkriterium|6|ext kur
uebungen-03-extrempunkte-berechnen-ableitung|Extrempunkte mit der zweiten Ableitung|6|ext kur
#thema-04-05-kruemmungsverhalten
uebungen-02-kruemmung-berechnen|Krümmungsverhalten mit der zweiten Ableitung|5|wen kur
#thema-04-05-wende-sattel-punkte
uebungen-01-wendepunkte-ablesen|Wendepunkte am Graphen ablesen|6|wen kur
uebungen-03-wendepunkt-berechnen-ableitung|Wendepunkte mit der dritten Ableitung|6|wen kur
#thema-04-06-kurvendiskussion-komplett
uebungen-02-funktion02|Kurvendiskussion (1)|5|kur
uebungen-01-funktion01|Kurvendiskussion (2)|5|kur
uebungen-03-funktion03|Kurvendiskussion (3)|5|kur
uebungen-04-funktion04|Kurvendiskussion (4)|5|kur
#thema-08-01-unbestimmtes-integral
uebungen-01-stammfunktion|Stammfunktionen|6|int
uebungen-02-unbestimmtes-integral|Das unbestimmte Integral|5|int
uebungen-04-anfangswertproblem|Anfangswertproblem|6|int
#thema-08-04-integrationsregeln
uebungen-01-potenzregel|Integrieren: Potenzregel|9|int
uebungen-02-faktorregel|Integrieren: Faktorregel|8|int
uebungen-03-summenregel|Integrieren: Summenregel|7|int
uebungen-04-lineare-substitution|Lineare Substitution|7|int
uebungen-05-ganzrationale-funktionen-integrieren|Ganzrationale Funktionen integrieren|6|int
uebungen-06-integrationsregeln-situationsgerecht|Integrationsregeln situationsgerecht anwenden|8|int
uebungen-07-funktionsscharen-integrieren|Funktionsscharen integrieren|6|sch int
@mathematik-11-12-13-klasse-algebra|Oberstufe Geometrie|12
#thema-02-vektoren
uebungen-01-punkte-im-raum|Punkte im Raum|8|vek
uebungen-02-vektoren|Vektoren kennenlernen|7|vek
uebungen-03a-vektoren-addieren|Vektoren addieren|12|vek plu
uebungen-04-vektoren-subtrahieren|Vektoren subtrahieren|11|vek plu
uebungen-05-vektoren-vervielfachen|Vektoren vervielfachen|10|vek mal
uebungen-06-mit-vektoren-rechnen|Mit Vektoren rechnen|7|vek
uebungen-07-kollineariteat|Kollinearität|8|lag vek
uebungen-08-betrag|Betrag eines Vektors|8|abs vek
#thema-03-geraden
uebungen-01-parametergleichung-gerade|Parametergleichungen von Geraden|8|ger
uebungen-02-spurpunkte-von-geraden|Spurpunkte von Geraden|7|ger
#thema-04-ebenen
uebungen-01-parametergleichung-ebene|Parametergleichungen von Ebenen|9|ebe
uebungen-04-spurpunkte-spurgeraden-von-ebenen|Spurpunkte und Spurgeraden von Ebenen|7|ebe
#thema-05-winkel-abstaende
uebungen-01-winkel-vektoren|Winkel zwischen Vektoren|9|wiv vek
uebungen-02-winkel-geraden|Winkel zwischen Geraden|8|wiv ger
uebungen-03-winkel-ebenen|Winkel zwischen Ebenen|8|wiv ebe
uebungen-04-winkel-geraden-ebenen|Winkel zwischen Geraden und Ebenen|6|wiv ger ebe
@mathematik-11-12-13-klasse-stochastik|Oberstufe Stochastik|12
#thema-01-wahrscheinlichkeitsrechnung
uebungen-01-zufallsexperimente-und-wahrscheinlichkeiten|Begriffe der Wahrscheinlichkeitsrechnung|7|wk zuf
uebungen-02-ereignisse-und-mengenlehre|Ereignisse und Mengenlehre|6|men
uebungen-03-rechenoperationen-ereignisse|Rechenoperationen für Ereignisse|8|men
uebungen-05-gesetz-der-grossen-zahlen|Gesetz der großen Zahlen|8|hau wk
uebungen-06-laplace-experimente|Laplace-Experimente|6|zuf wk
uebungen-05-eigenschaften-von-wahrscheinlichkeiten|Eigenschaften von Wahrscheinlichkeiten|8|wk
uebungen-06-mehrstufige-zufallsexperimente-und-baumdiagramme|Mehrstufige Zufallsexperimente und Baumdiagramme|6|bau wk
uebungen-11-urnenmodell|Das Urnenmodell|11|urn bau
#thema-03-kombinatorik
uebungen-01-zaehlprinzip|Allgemeines Zählprinzip|7|kom
uebungen-02-permutationen|Permutationen|9|kom
`;
/* Woran ein Stichwort in Stunde, Arbeitsblatt oder Thema zu erkennen ist. Die Texte sind vorher klein geschrieben und ohne Umlautpunkte. */
const WORT={
  gz:/ganze\w* (und rationale )?zahl|negativ|vorzeichen/,rz:/rational/,nad:/negative? (zahl\w* )?(add|sub)|(addi|subtra)\w* (rational|ganze|negativ)|klammern weglassen/,plu:/addi|subtra|\bplus\b|\bminus\b/,mal:/multipli|dividi|\bmal\b|geteilt/,sac:/sachaufgabe|textaufgabe|anwendung/,
  bru:/\bbruch/,brk:/erweitern|kurzen/,brr:/bruch\w* (addi|subtra|multi|divi|rechn)|mit bruchen rechn/,dez:/dezimal|komma/,bdp:/bruche? in prozent|bruch dezimal|dezimal\w* (und )?prozent|bruch\w* in dezimal/,
  pro:/prozent|rabatt|mehrwertsteuer|grundwert|neuer preis/,pve:/prozent\w* (verstehen|vergleich|darstell)|vergleich\w* mit prozent|was ist prozent|einfache prozent/,pgr:/prozentwert|prozentsatz|grundwert|grundaufgabe|prozentformel|prozentstreifen|prozent\w* berechn|oder formel|gegeben und gesucht|grundbegriffe/,pal:/rabatt|preis|alltag|mehrwertsteuer|skonto/,
  zin:/zins|kapital|kontostand|sparen/,ter:/\bterm/,bin:/binomisch/,kla:/klammer/,gle:/(^| )(lineare )?gleichung(en)?\b(?! mit zwei)/,ung:/ungleichung/,lgs:/gleichungssystem|\blgs\b|zwei variablen/,qgl:/quadratische\w* gleichung|pq formel|mitternacht/,
  win:/winkel|windrose/,wig:/nebenwinkel|scheitelwinkel|stufenwinkel|wechselwinkel/,wsu:/winkelsumme im dreieck|fehlende winkel|dreiecke nach winkeln|winkel (in|im) dreieck|winkel dreieck/,wvi:/winkelsumme im viereck|winkel in viel/,
  dre:/dreieck/,fdr:/flache\w* (des |im |von )?dreieck/,kon:/kongruen|dreiecke? (zeichnen|konstru)|nach seiten/,vie:/viereck|quadrat\b|rechteck|parallelogramm|trapez|raute|drachen/,str:/strecken? und gerade|parallele|senkrechte/,zir:/zirkel|mittelsenkrecht|winkelhalbierend|umkreis|inkreis/,
  umf:/umfang/,fla:/\bflache/,uof:/umfang (rechteck|sach|oder)|flacheninhalt (rechteck|quadrat)|zusammengesetzte figur|umfang oder/,fei:/flacheneinheit/,lae:/\blangen?\b|langeneinheit/,kre:/\bkreis/,krg:/tangente\w* (am|an den) kreis|sekante|passante/,
  koe:/\bkorper/,net:/\bnetz|schragbild/,vol:/volumen|rauminhalt|ruckwarts rechnen/,vei:/liter|volumeneinheit/,obf:/oberflache|mantel/,qua:/quader|wurfel\b/,pri:/prism/,zyl:/zylinder/,pyr:/pyramid/,keg:/kegel/,kug:/kugel/,mas:/massstab/,aeh:/ahnlich|strahlensatz|streckung/,
  zuo:/zuordnung/,prp:/\bproportional/,ant:/antiproportional|produktgleich/,poa:/proportional oder|welche zuordnung|alles gemischt/,dre3:/dreisatz/,ad3:/dreisatz\w* antiprop|antiprop\w* dreisatz|umgekehrt\w* dreisatz/,zwd:/zeitweg|schaubild|diagramme zeichnen/,kos:/koordinatensystem/,
  lin:/lineare\w* funktion|steigung|achsenabschnitt|geradengleichung/,fun:/funktionen? (und|kennen|begriff|verstehen|untersuch)|was ist eine funktion/,qfu:/quadratische\w* funktion|parabel|scheitel(punkt|form)/,pfu:/potenzfunktion|wurzelfunktion/,nul:/nullstell/,exp:/exponent|wachstum|\be funktion/,log:/logarithm/,
  wur:/wurzel|reelle/,pot:/potenz(en|gesetz)|zehnerpotenz/,pyt:/pythagoras/,tha:/thales/,tri:/trigonometr|sinus|kosinus|tangens/,
  zuf:/zufall|laplace|glucks/,wk:/wahrscheinlich|mindestens einmal|prozent im baum/,bau:/baum|pfadregel|mehrstufig|dreistufig|zurucklegen|mit oder ohne/,hau:/haufigkeit|versuch und rechnung/,kom:/kombinatorik|zahlprinzip|permutation|ergebnisse zahlen/,urn:/urne|zurucklegen|mit oder ohne/,ber:/bernoulli|binomialverteilung/,men:/mengenlehre|ereignis/,
  dia:/\bdiagramme? (lesen|und tab)|saulendiagramm|kreisdiagramm|balkendiagramm|\bdiagramme$/,ken:/mittelwert|median|modalwert|kennwert|boxplot|spannweite|\bdaten\b|statistik/,pru:/prufungstraining|prufung|\bmsa\b|\bbbr\b|abschluss/,
  abl:/ableit|differen[tz]i/,reg:/ableitungsregel|potenzregel|faktorregel|summenregel/,ket:/kettenregel|produktregel/,tan:/tangente/,rat:/anderungsrate/,hme:/h methode/,gre:/grenzwert|konvergenz/,sym:/symmetri/,ext:/extrem|hochpunkt|tiefpunkt/,wen:/wendepunkt|sattelpunkt|krummung/,kur:/kurvendiskussion|funktionsuntersuchung/,int:/integral|stammfunktion|integrier/,sch:/schar/,
  vek:/vektor/,ger:/\bgeraden?\b(?! durch)/,ebe:/\bebenen?\b/,lag:/lagebeziehung|kollinear/,abs:/abstand|betrag/,wiv:/winkel zwischen|schnittwinkel|skalarprodukt/};
export const norm=s=>String(s??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/ß/g,'ss').replace(/[^a-z0-9]+/g,' ').replace(/(zeit weg|weg zeit) diagramm/g,'zeitwegdiagramm').trim();
export const REIHEN=(()=>{let k,t;const l=[];for(const z of LISTE.trim().split('\n')){if(z[0]==='@'){const[u,n,g]=z.slice(1).split('|');k={u,n,g:+g}}else if(z[0]==='#')t=z.slice(1);else{const[u,n,a,w]=z.split('|');l.push({id:`${k.u}/${t}/${u}`,n,a:+a,k:k.n,g:k.g,w:w.split(' ')})}}return l})();
export const adresse=r=>`https://anton.app/de/lernen/${r.id}/`;
const woerter=t=>{const s=norm(t);return Object.keys(WORT).filter(w=>WORT[w].test(s))};
/* Eigene Stufe zuerst, dann die darunter. Oberstufe nur für die Oberstufe. */
const stufeF=(g,s)=>{if(s>=11)return g===12?1:g===9.5?.6:0;if(g===12)return 0;const d=s-g;return Math.abs(d)<=.5?1:d<0?d>=-1.5?.55:d>=-2.5?.3:0:d<=1.5?.85:d<=2.5?.72:d<=3.5?.62:.52};
/* Sachaufgaben, Plus und Mal sagen allein nichts über das Thema aus */
const NEBEN=new Set(['sac','plu','mal']);
const karte=(stunden,thema,vorher=[])=>{const T={},dazu=(t,g,max)=>{for(const w of woerter(t)){const q=T[w]??={j:0,v:0};if(max)q.v=Math.min(max,q.v+g);else q.j+=g}};for(const t of stunden)dazu(t,2);if(thema)dazu(thema,1);for(const t of vorher)dazu(t,.35,1);return T};
function punkte(r,T,stufe){const h=T[r.w[0]];let j=0,v=0;r.w.forEach((w,i)=>{const q=T[w];if(!q||!h&&NEBEN.has(w))return;const g=[1,.5,.3,.2][i]||.2;j+=Math.min(q.j,5)*g;v+=q.v*g});
  if(!h)j*=.25,v*=.25;else if(h.j<2)j*=.5;return{p:(j+v*.5)*stufeF(r.g,stufe),j}}
/* Vorschläge für eine Woche.
   stunden: Titel der Stunden in dieser Woche, thema: Name des Themas, vorher: Titel der letzten Wochen, danach und davor: Titel der kommenden und der vergangenen Wochen dieses Themas (je Woche eine Liste),
   frueher: alles davor in diesem Schuljahr, stufe: 5 bis 13, weg: Kennungen, die schon dran waren.
   Was in einer späteren Woche besser passt, wird bis dahin aufgehoben. Was in einer früheren besser gepasst hat, steht weiter hinten. Reicht das Thema nicht, kommt eine Wiederholung dazu (alt), zuletzt auch etwas, das schon dran war (da). */
export function auswahl({stunden=[],thema='',vorher=[],danach=[],davor=[],frueher=[],stufe=7,weg=new Set(),n=3}){
  const T=karte(stunden,thema,vorher),F=danach.map(w=>karte(w,thema)),D=davor.map(w=>karte(w,thema)),haupt=(r,t)=>t[r.w[0]]?.j||0,frei=REIHEN.filter(r=>!weg.has(r.id)&&stufeF(r.g,stufe)>0),aus=[];
  const waehle=P=>{while(aus.length<n&&P.length){const wert=q=>q.p*aus.reduce((a,x)=>a*(x.w[0]===q.r.w[0]?norm(x.n)===norm(q.r.n)?.35:.7:1),1);
    P.sort((a,b)=>wert(b)-wert(a)||Math.abs(a.r.g-stufe)-Math.abs(b.r.g-stufe)||REIHEN.indexOf(a.r)-REIHEN.indexOf(b.r));const q=P.shift();aus.push({...q.r,alt:q.alt,da:q.da})}};
  const P=frei.map(r=>{const{p,j}=punkte(r,T,stufe),a=haupt(r,T)*1.15,mehr=L=>L.some(t=>haupt(r,t)>a&&haupt(r,t)>=2);return{r,p:p*(mehr(F)?.35:mehr(D)?.5:1),voll:p,alt:j<.5}}),neu=()=>{const da=new Set(aus.map(r=>r.id));return q=>!da.has(q.r.id)};
  waehle(P.filter(q=>q.p>.3));
  if(aus.length<Math.min(n,2)){const m=n;n=Math.min(n,2);waehle(P.filter(neu()).filter(q=>q.voll>.6&&q.p>.02));n=m}
  if(aus.length<n){const A=karte([],'',[...frueher,...vorher]),da=new Set(aus.map(r=>r.id));waehle(frei.filter(r=>!da.has(r.id)&&A[r.w[0]]&&!F.some(t=>t[r.w[0]]?.j>=2)).map(r=>({r,p:punkte(r,A,stufe).p,alt:true})).filter(q=>q.p>.1))}
  if(aus.length<Math.min(n,2)){n=2;waehle(REIHEN.filter(r=>weg.has(r.id)&&stufeF(r.g,stufe)>0).map(r=>({r,p:punkte(r,T,stufe).p,da:true})).filter(q=>q.p>.3))}
  return aus}
/* Alles, was zur Woche passt, für die Aufklappliste: Passendes, Wiederholung und schon Verwendetes */
export function liste(o){const l=auswahl({...o,n:20}).filter(r=>!r.da),andere=new Set(REIHEN.filter(r=>!o.weg.has(r.id)).map(r=>r.id));
  return[l.filter(r=>!r.alt),l.filter(r=>r.alt),o.weg.size?auswahl({...o,weg:andere,frueher:[],n:12}).filter(r=>!r.da):[]]}
/* Gehört ein hochgeladenes Ergebnis zu dieser Reihe? Der Dateiname nennt Titel und Kurs. */
const glatt=s=>norm(s).replace(/ae/g,'a').replace(/oe/g,'o').replace(/ue/g,'u');
export const istReihe=(r,titel,datei)=>{const t=glatt(r.n.replace(/^[^:]*: /,'')),f=glatt(datei),k=norm(r.id.split('/')[0]);return(glatt(titel)===t||f.startsWith('report '+t+' '))&&(!/mathematik \d/.test(f)||f.includes(k))};
