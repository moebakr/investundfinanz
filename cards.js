(function(){
const F=window.F,{state,save,icon,esc,btn,link,dl}=F;
/* Karteikarten aus Skript, Wiederholungsfragen und Lösungen.
   Aufbau: [Modul, Frage, Antwort, Fundstelle]. Neue Karten nur ans Ende eines Moduls anhängen (IDs bleiben stabil). */
const RAW={
0:[
["Was ist eine Investitionsentscheidung?","Die Tätigung einer Auszahlung, um damit in der Zukunft einen höheren Rückfluss finanzieller Mittel zu erzielen. Ziel: optimale Verwendung finanzieller Mittel.","Kap. 1.1"],
["Was ist eine Finanzierungsentscheidung?","Die Bereitstellung der finanziellen Mittel, die zur Durchführung einer Investition benötigt werden. Ziel: optimale Beschaffung finanzieller Mittel.","Kap. 1.1"],
["Wo findest du Investition und Finanzierung in der Bilanz?","Investition = Aktivseite: Verwendung der Mittel (Anlage- und Umlaufvermögen). Finanzierung = Passivseite: Herkunft der Mittel (Eigenkapital der Eigentümer, Fremdkapital der Gläubiger).","Kap. 1.1"],
["Wie sieht die typische Zahlungsreihe einer Investition aus – und die einer Finanzierung?","Investition: beginnt mit einer Auszahlung, danach folgen Einzahlungen (Rückflüsse). Finanzierung: beginnt mit einer Einzahlung, danach folgen Auszahlungen (Zins und Tilgung).","Kap. 1.1"],
["Wodurch sind Zahlungsströme charakterisiert?","Durch ihre Höhe, ihre zeitliche Struktur und ihr Risiko (Eintrittswahrscheinlichkeiten, Schwankungsbreiten).","Kap. 1.1"],
["Was versteht man unter dem Cashflow?","Den Einzahlungsüberschuss aus der wirtschaftlichen Tätigkeit in einem Zeitraum – die Zu- oder Abnahme des Liquiditätsbestands. Er zeigt Zahlungskraft und Innenfinanzierungspotenzial.","Kap. 1.1 · Kap. 3.1"],
["Aufzinsen oder abzinsen – wann was?","Aufzinsen ermittelt den zukünftigen Wert (Endwert). Abzinsen ermittelt den heutigen Wert zukünftiger Zahlungen (Barwert). Beides macht Zahlungen zu verschiedenen Zeitpunkten vergleichbar.","Kap. 1.2"],
["Lineare vs. exponentielle Verzinsung?","Linear: Zinsen werden nicht mitverzinst, Zinsbetrag konstant: Kₙ = K₀ · (1 + i · n). Exponentiell (Zinseszins): Zinsen werden dem Kapital zugeschlagen: Kₙ = K₀ · (1 + i)ⁿ. Nach genau einem Jahr sind beide gleich.","Kap. 1.2"],
["Was ist der Barwert – und warum ist er kleiner als der spätere Betrag?","Der heutige Wert einer zukünftigen Zahlung bei gegebenem Zins: K₀ = Kₙ / (1 + i)ⁿ. Er ist kleiner, weil heute verfügbares Geld bis dahin verzinslich angelegt werden könnte.","Kap. 1.2"],
["Wann sind zwei Zahlungen äquivalent?","Wenn ihre Zeitwerte zu jedem Zeitpunkt übereinstimmen. Beispiel bei 10 %: 8.264,46 € (2018) ~ 10.000 € (2020) ~ 16.105,10 € (2025).","Kap. 1.2"],
["Auszahlung, Aufwand, Kosten – worin liegt der Unterschied?","Auszahlung = Abfluss liquider Mittel. Aufwand = Wertverzehr laut Finanzbuchhaltung. Kosten = betriebsbedingter Wertverzehr laut KLR. Beispiel: Eine Kredittilgung ist eine Auszahlung, aber kein Aufwand.","Kap. 1.1"],
["Nenne zwei erfolgsneutrale Auszahlungen.","Tilgung eines Kredits und Dividendenausschüttung – Geld fließt ab, ohne dass ein Aufwand entsteht.","Kap. 1.1"],
["Was sind Anders- und Zusatzkosten?","Kalkulatorische Kosten. Anderskosten: Aufwand wird in der KLR anders bewertet (z. B. kalkulatorische Abschreibungen). Zusatzkosten: kein Aufwand steht gegenüber (z. B. kalkulatorische Zinsen, kalkulatorische Miete).","Kap. 1.1"],
["Wie berechnest du den effektiven Jahreszins bei unterjähriger Verzinsung?","i_eff = (1 + i/m)ᵐ − 1, m = Zinsperioden pro Jahr. Je häufiger verzinst wird, desto höher der Effektivzins.","Kap. 1.2"],
["3,5 % jährlich oder 3,45 % monatlich verzinst – was ist besser?","3,45 % monatlich: (1 + 0,0345/12)¹² − 1 ≈ 3,505 % > 3,5 %. Die häufigere Zinsgutschrift gleicht den niedrigeren Nominalzins knapp aus.","Kap. 1.2 · Übung Banken"]],
1:[
["Von welchen Annahmen gehen die statischen Verfahren aus?","Entscheidung unter Sicherheit, vollständige Information, die zeitliche Struktur der Zahlungen bleibt unberücksichtigt, Betrachtung einer fiktiven Durchschnittsperiode (meist ein Jahr), Grundlage sind Kosten und Leistungen, keine Steuern.","Kap. 2.2"],
["Nenne die vier statischen Verfahren und ihr Ziel.","Kostenvergleich (Kosten minimieren) · Gewinnvergleich (Gewinn maximieren) · Rentabilitätsvergleich (Rentabilität maximieren) · statische Amortisation (Amortisationszeit minimieren).","Kap. 2.2"],
["Entscheidungsregel der Kostenvergleichsrechnung?","Wähle die Investition mit den niedrigsten durchschnittlichen Gesamtkosten pro Periode. Bei unterschiedlichen Mengen: Stückkosten vergleichen.","Kap. 2.2"],
["Welche Kostenarten gehören in den Kostenvergleich?","Fixe Betriebskosten, variable Kosten (Menge × Stückkosten), kalkulatorische Abschreibung (I₀ − L)/n und kalkulatorische Zinsen auf das durchschnittlich gebundene Kapital (I₀ + L)/2 · i.","Kap. 2.2"],
["Welche Größe vernachlässigt die Kostenvergleichsrechnung?","Die Erlöse. Sie ist nur sinnvoll, wenn die Alternativen gleiche Leistungen bzw. Erlöse bringen – sonst Gewinnvergleich.","Kap. 2.2"],
["Vor- und Nachteile der Gewinnvergleichsrechnung?","+ bezieht Inputs und Outputs ein, verschiedene Leistungsspektren vergleichbar, Gewinn ist eine interessante Zielgröße. − eingeschränkt bei unterschiedlichen Nutzungsdauern und unterschiedlichem Kapitaleinsatz, Durchschnittsbildung verzerrt.","Kap. 2.2"],
["Welche Größe vernachlässigt der Gewinnvergleich – und welches Verfahren behebt das?","Den unterschiedlichen Kapitaleinsatz. Der Rentabilitätsvergleich setzt den Gewinn ins Verhältnis zum durchschnittlich gebundenen Kapital.","Kap. 2.2"],
["ROI nach Zinsen vs. ROI vor Zinsen?","Nach Zinsen: Gewinn / Ø Kapital – positiv ⇒ absolut vorteilhaft. Vor Zinsen: (Gewinn + kalkulatorische Zinsen) / Ø Kapital – finanzierungsunabhängig, vergleichbar mit Mindestrendite oder Kreditzins.","Kap. 2.2"],
["Woodhouse: Gewinn 25.000 €, Anschaffung 550.000 €, kein Restwert, i = 10 %. ROI vor Zinsen?","Ø Kapital = 550.000 / 2 = 275.000 €. ROI vor Zinsen = (25.000 + 10 % · 275.000) / 275.000 = 52.500 / 275.000 = 19,09 %. (Nach Zinsen: 9,09 %)","Kap. 2.2 · Beispiel"],
["Wie berechnest du die statische Amortisationsdauer?","AZ = Anschaffungsauszahlung I₀ / Ø jährlicher Rückfluss. Rückfluss direkt: Einzahlungen − laufende zahlungswirksame Kosten. Indirekt: Gewinn + abgezogene kalkulatorische Kosten (Abschreibung, kalk. Zinsen).","Kap. 2.2"],
["Entscheidungsregel der Amortisationsrechnung?","Mehrere Alternativen: die kürzeste Amortisationsdauer gewinnt. Eine Alternative: Vergleich mit einer Soll-Amortisationsdauer. Sie ist vor allem ein Maß für das Risiko.","Kap. 2.2"],
["Hauptkritik an den statischen Verfahren?","Kein Zeitwert des Geldes (keine Zinseszinsen), Durchschnittsperiode statt tatsächlicher Zahlungsreihe; die Amortisationsrechnung ignoriert Rückflüsse nach dem Amortisationszeitpunkt.","Kap. 2.2"],
["Welche Investitionszwecke unterscheidet man?","Ersatzinvestition (Kapazität erhalten), Erweiterungsinvestition (Kapazität erhöhen), Rationalisierungsinvestition (Kosten senken, Wirtschaftlichkeit verbessern).","Kap. 2.1"],
["Wodurch sind Investitionsentscheidungen charakterisiert?","Hohe Kapitalbindung, langfristig (meist 5–10 Jahre), starke Wechselwirkung mit anderen Unternehmensbereichen, höherer Fixkostenanteil, kaum oder nur teuer umkehrbar.","Kap. 2.1"]],
2:[
["Was unterscheidet dynamische von statischen Verfahren?","Exakte Erfassung der Ein- und Auszahlungen über die Nutzungsdauer statt Durchschnitt, Zinseszinsen und zeitliche Struktur werden berücksichtigt, Vergleich mit einer Alternativrendite (Kalkulationszins = Opportunitätskosten).","Kap. 2.3"],
["Was ist der Kapitalwert?","Der Barwert aller Ein- und Auszahlungen einer Investition in t = 0: C₀ = −I₀ + Σ (Eₜ − Aₜ)/(1 + i)ᵗ + L/(1 + i)ⁿ.","Kap. 2.3 Kapitalwert"],
["Was sagt ein positiver Kapitalwert aus?","Die Investition erwirtschaftet die geforderte Mindestverzinsung und zusätzlich einen Vermögenszuwachs in Höhe von C₀ (heutiger Wert). Bei C₀ < 0 ist die Finanzanlage zum Kalkulationszins besser.","Kap. 2.3 Kapitalwert"],
["Was beschreibt der Kalkulationszinssatz?","Die Kapitalbeschaffungskosten bzw. geforderte Mindestrendite des Investors inkl. Risikozuschlägen. Orientierung: FK-Zins, erwartete EK-Rendite oder Mischsatz plus Risikoanteil. Höheres Risiko ⇒ höherer Zins.","Kap. 2.3"],
["Wie wirkt ein höherer Kalkulationszins auf den Kapitalwert einer normalen Investition?","Der Kapitalwert sinkt, weil die künftigen Rückflüsse stärker abgezinst werden. Bei niedrigerem Zins steigt er.","Kap. 2.3 · Übung 2"],
["Definition des internen Zinsfußes?","Der Zinssatz, bei dem der Kapitalwert genau null ist. Er beschreibt die Rendite der Investition und hängt nur von der Zahlungsreihe ab, nicht vom vorgegebenen Kalkulationszins.","Kap. 2.3 IZF"],
["Entscheidungsregel der Interne-Zinsfuß-Methode?","r > i: vorteilhaft · r = i: indifferent · r < i: unvorteilhaft (r = interner Zinsfuß, i = Kalkulationszins).","Kap. 2.3 IZF"],
["Wie bestimmst du den internen Zinsfuß näherungsweise?","Kapitalwerte mit zwei Versuchszinsen berechnen (einer positiv, einer negativ), dann linear interpolieren: r ≈ i₁ + C₁ · (i₂ − i₁)/(C₁ − C₂).","Kap. 2.3 IZF"],
["Wann führt die IZF-Methode zu falschen Ergebnissen?","Bei nicht konventionellen Zahlungsreihen (mehr als ein Vorzeichenwechsel) und bei sich ausschließenden Investitionen mit unterschiedlich hohem Kapitaleinsatz. Im Konfliktfall entscheidet der Kapitalwert.","Kap. 2.3 IZF"],
["Kalkulationszinsfuß vs. interner Zinsfuß?","Kalkulationszins: von außen vorgegebene Mindestverzinsung. Interner Zinsfuß: aus der Zahlungsreihe errechnete Rendite, bei der C₀ = 0 ist.","Kap. 2.3 · Wiederholungsfrage"],
["Was ist eine Annuität?","Eine in gleichen Abständen wiederkehrende Zahlung konstanter Höhe. Annuitätenmethode: AN = C₀ · Wiedergewinnungsfaktor = C₀ · i(1 + i)ⁿ / ((1 + i)ⁿ − 1).","Kap. 2.3 Annuität"],
["Annuitätenmethode vs. Kapitalwertmethode?","Kapitalwert = einmaliger Vermögenszuwachs heute. Annuität = derselbe Vorteil als gleichbleibender Jahresbetrag. Gleiche Entscheidung; eine sinnvolle Annuität setzt einen positiven Kapitalwert voraus.","Kap. 2.3 · Wiederholungsfrage"],
["Rentenbarwertfaktor vs. Wiedergewinnungsfaktor?","RBF = ((1 + i)ⁿ − 1) / (i(1 + i)ⁿ) macht aus gleichen Zahlungen einen Barwert. Der Wiedergewinnungsfaktor (Annuitätenfaktor) ist der Kehrwert und macht aus einem Barwert gleiche Zahlungen.","Kap. 2.3"],
["Was ermittelt die dynamische Amortisationsrechnung?","Ab wann der kumulierte Kapitalwert (Summe der abgezinsten Rückflüsse − I₀) erstmals ≥ 0 wird – also ab wann sich die Investition inklusive Zinsen rechnet. Unterjährig per linearer Interpolation.","Kap. 2.3 Amortisation"],
["Warum dauert die dynamische Amortisation länger als die statische?","Weil die Rückflüsse abgezinst und damit kleiner sind – es braucht mehr Perioden, bis die Anschaffungsauszahlung gedeckt ist.","Kap. 2.3 Amortisation"],
["Was wird an den dynamischen Verfahren kritisiert?","Zahlungsreihen sind kaum genau vorhersehbar, Unsicherheit bleibt unberücksichtigt, der „richtige“ Kalkulationszins ist schwer zu bestimmen, Zahlungen lassen sich oft schwer einem Projekt zuordnen.","Kap. 2.3 · Kritik"],
["Welche Grundannahmen gelten für die dynamischen Verfahren?","Cashflow-Betrachtung über die Lebensdauer, sichere Erwartungen über Höhe und Zeitpunkt, bekannte Nutzungsdauer, Zeitwert des Geldes, gegebener Kalkulationszins, Barwertkonzept.","Kap. 2.3"],
["Solarium: Gerät 15.000 €, 3 Jahre je 6.500 € Rückfluss, 8 %. Lohnt es sich?","C₀ = 6.500 · (1/1,08 + 1/1,08² + 1/1,08³) − 15.000 = 6.500 · 2,5771 − 15.000 ≈ 1.751 € > 0 ⇒ vorteilhaft.","Kap. 2.3 · Aufgabe 1"]],
3:[
["Welche Verfahren zur Berücksichtigung von Unsicherheit kennst du?","Korrekturverfahren, Sensitivitätsanalyse (z. B. Dreifachrechnung, kritische Werte), Risikoanalyse, Entscheidungsbaumverfahren, portfoliotheoretische Ansätze.","Kap. 2.4"],
["Wie funktioniert das Korrekturverfahren?","Ein-/Auszahlungen, Nutzungsdauer und Kalkulationszins werden nach dem Prinzip der Vorsicht pauschal mit Risikozu- bzw. -abschlägen korrigiert. Vorteilhaft, wenn der Kapitalwert trotzdem positiv bleibt.","Kap. 2.4"],
["Kritik am Korrekturverfahren?","+ einfach und kostengünstig. − Doppelerfassung von Risiken, auch sichere Größen werden korrigiert, Investitionen werden „totgerechnet“, willkürliche subjektive Zu-/Abschläge ohne analytische Grundlage.","Kap. 2.4"],
["Welche zwei Fragen beantwortet die Sensitivitätsanalyse?","1) Welche Inputgröße beeinflusst das Ergebnis am stärksten? 2) In welchen Grenzen darf eine Inputgröße schwanken, ohne dass sich die Vorteilhaftigkeit ändert (kritischer Wert)?","Kap. 2.4"],
["Was ist die Dreifachrechnung?","Eine Sensitivitätsanalyse mit drei Werten einer Inputgröße – optimistisch, realistisch, pessimistisch – und den jeweiligen Kapitalwerten.","Kap. 2.4"],
["Schwächen der Sensitivitätsanalyse?","Unklar, warum gerade diese Inputs variiert werden; Inputs werden als unabhängig unterstellt; die Ergebnisbandbreite hat keine Eintrittswahrscheinlichkeiten.","Kap. 2.4"],
["Was leistet die Risikoanalyse?","Sie ermittelt eine Wahrscheinlichkeitsverteilung der Ergebnisgröße (z. B. Kapitalwert) und daraus ein Risikoprofil. Sie liefert keinen Entscheidungsvorschlag – die Entscheidung hängt von der Risikoneigung ab.","Kap. 2.4"],
["Wie gehst du beim Entscheidungsbaum vor?","Von hinten nach vorne rechnen: an Zufallsknoten Erwartungswerte bilden, an Entscheidungsknoten die beste Alternative wählen. + Folgeentscheidungen, übersichtlich. − subjektive Wahrscheinlichkeiten.","Kap. 2.4"],
["Kernaussage der Portfoliotheorie (Markowitz)?","„Lege nicht alle Eier in einen Korb.“ Das Portfoliorisiko hängt vor allem von den Korrelationen ab – durch Diversifikation sinkt das Gesamtrisiko unter das durchschnittliche Einzelrisiko.","Kap. 2.4"],
["Risiko vs. Ungewissheit?","Risiko: mögliche Umweltzustände und ihre Eintrittswahrscheinlichkeiten sind bekannt. Ungewissheit: mögliche Zustände bekannt, Wahrscheinlichkeiten aber nicht.","Kap. 2.4"],
["Projekt: 75 % Chance auf 8.000 €, sonst −4.000 € Kapitalwert. Erwartungswert und Verlustwahrscheinlichkeit?","E(C₀) = 0,75 · 8.000 + 0,25 · (−4.000) = 5.000 €. Die Verlustwahrscheinlichkeit beträgt trotzdem 25 %.","Kap. 2.4"]],
4:[
["Was ist das magische Dreieck der Finanzplanung?","Liquidität (Zahlungsfähigkeit – Grundvoraussetzung), Sicherheit (Kapitalerhalt, Risiko minimieren), Rentabilität (Wirtschaftlichkeit, Kapitalkosten minimieren). Zusatzziel: Unabhängigkeit. Die Ziele konkurrieren.","Kap. 3.1"],
["Welche Ziele verfolgt die Finanzplanung?","Kostenminimale Finanzierung wählen, Überliquidität verhindern (Zinsverlust minimieren), Unterliquidität verhindern (Insolvenzrisiko minimieren).","Kap. 3.1"],
["Welche Fristigkeiten der Finanzplanung gibt es?","Langfristig/strategisch: > 5 Jahre · mittelfristig: ca. 2–5 Jahre · kurzfristig: einige Monate bis 1 Jahr · Liquiditätsplanung: tagesgenau.","Kap. 3.1"],
["Nach welchen Grundsätzen erstellst du einen kurzfristigen Finanzplan?","Vollständigkeit, Bruttoprinzip (keine Saldierung), Termingenauigkeit (tageweise), Betragsgenauigkeit – rollierend geplant.","Kap. 3.1"],
["Eigen- vs. Fremdfinanzierung (nach Rechtsstellung)?","Eigen: Mittel fließen dauerhaft ins Eigenkapital, Mitsprache und Gewinnbeteiligung, Haftung. Fremd: Mittel erhöhen das Fremdkapital, befristet, feste Zins-/Tilgungsansprüche, keine Mitsprache.","Kap. 3.1"],
["Außen- vs. Innenfinanzierung (nach Mittelherkunft)?","Außen: Mittel von externen Kapitalgebern (Einlagen, Kredite). Innen: Mittel aus dem Unternehmen – erwirtschaftet (Gewinne, Abschreibungen, Rückstellungen) oder durch Kapitalfreisetzung.","Kap. 3.1"],
["Welche Funktionen hat das Eigenkapital für das Unternehmen?","Gründungs-, Finanzierungs-, Haftungs-, Vertrauens- und Ausgleichsfunktion sowie Maßgröße für Kreditwürdigkeit und Gewinnverteilung.","Kap. 3.2"],
["Wie ist das Eigenkapital nach § 266 HGB gegliedert?","I. Gezeichnetes Kapital · II. Kapitalrücklage · III. Gewinnrücklagen (gesetzliche, für Anteile an einem herrschenden Unternehmen, satzungsmäßige, andere) · IV. Gewinn-/Verlustvortrag · V. Jahresüberschuss/-fehlbetrag.","Kap. 3.2"],
["Welche Rechte hat ein Aktionär?","Teilnahme und Stimmrecht in der Hauptversammlung, Dividendenrecht, Informationsrecht, Bezugsrecht bei Kapitalerhöhungen, Anteil am Liquidationserlös.","Kap. 3.2"],
["Stammaktie vs. Vorzugsaktie?","Stammaktie: Stimmrecht, Bezugsrecht, Dividende, Liquidationserlös. Vorzugsaktie: Vorzug bei der Dividende (z. B. Mehr- oder Vorabdividende), dafür kein Stimmrecht.","Kap. 3.2"],
["Welche Arten der Kapitalerhöhung bei der AG gibt es?","1) Ordentliche (neue Aktien gegen Einlage) · 2) Bedingte (für Bezugsrechte Dritter, z. B. Wandelanleihen, Mitarbeiter) · 3) Genehmigtes Kapital (max. ½ Grundkapital, max. 5 Jahre) · 4) Aus Gesellschaftsmitteln (Umbuchung, kein Geldzufluss).","Kap. 3.2"],
["Warum gibt es das Bezugsrecht?","Es schützt die Altaktionäre: Ausgleich des Vermögensnachteils (Kurs sinkt auf den Mischkurs) und Wahrung der Stimmrechtsverhältnisse. Nicht genutzte Bezugsrechte kann man verkaufen.","Kap. 3.2"],
["Wie berechnest du den rechnerischen Wert des Bezugsrechts?","BR = (K_alt − K_neu) / (b + 1), b = Bezugsverhältnis alte : neue Aktien. Skript: (120 − 102) / (5 + 1) = 3 €, Mischkurs 117 €.","Kap. 3.2"],
["Kapitalerhöhung aus Gesellschaftsmitteln – fließt Geld zu?","Nein. Rücklagen werden in Grundkapital umgebucht (Berichtigungsaktien). Die Zusammensetzung des Eigenkapitals ändert sich, die Höhe nicht.","Kap. 3.2"],
["Welche drei Darlehensarten gibt es?","Festdarlehen: nur Zinsen, Tilgung am Ende. Ratendarlehen: gleiche Tilgung, sinkende Zinsen ⇒ sinkende Rate. Annuitätendarlehen: gleiche Rate, Zinsanteil sinkt, Tilgungsanteil steigt.","Kap. 3.3"],
["100.000 €, 10 %, 5 Jahre: Welche Darlehensform kostet die meisten Zinsen?","Festdarlehen 50.000 € · Annuitätendarlehen 31.898,74 € · Ratendarlehen 30.000 €. Je schneller getilgt wird, desto weniger Zinsen.","Kap. 3.3 · Beispiel"],
["Aktie vs. Anleihe?","Anleihe = Fremdkapital: fester Zins, befristet, vorrangige Rückzahlung, kein Leitungsanspruch. Aktie = Eigenkapital: erfolgsabhängige Dividende, unbefristet, nachrangig (Restbetrag), indirekte Mitsprache über HV und AR.","Kap. 3.3"],
["Was ist ein Gesellschafterdarlehen?","Ein Darlehen eines Gesellschafters an seine eigene Gesellschaft – Fremdkapital von Eigenkapitalgebern. Vorteil: Gläubigeranspruch in der Insolvenz; die Kreditlinie bei der Bank wird nicht belastet.","Kap. 3.3"],
["Wandelanleihe vs. Optionsanleihe?","Wandelanleihe: Umtausch in Aktien – der Gläubiger wird Aktionär und ist kein FK-Geber mehr. Optionsanleihe: zusätzliches Bezugsrecht – man bleibt Gläubiger und wird zusätzlich Aktionär.","Kap. 3.3"],
["Was ist ein Avalkredit?","Kreditleihe: Die Bank übernimmt eine Bürgschaft für eine Verpflichtung ihres Kunden. Sie verleiht ihre Bonität, zahlt kein Geld aus (Eventualverbindlichkeit). Beispiele: Zoll- oder Mietbürgschaft.","Kap. 3.3"],
["Welche drei Funktionen hat Factoring?","Finanzierungsfunktion (Ankauf und Bevorschussung der Forderungen), Delkrederefunktion (Übernahme des Ausfallrisikos), Dienstleistungsfunktion (Debitorenbuchhaltung, Mahnwesen, Inkasso).","Kap. 3.3"],
["Echtes vs. unechtes, offenes vs. stilles Factoring?","Echt: Factor trägt das Ausfallrisiko; unecht: es bleibt beim Unternehmen. Offen: Kunden werden informiert; still: Kunden erfahren nichts davon.","Kap. 3.3"],
["Was ist Leasing – und was bedeutet „Pay as you earn“?","Mittel- bis langfristige Überlassung von Anlagegütern gegen Leasingraten. Die Raten fallen parallel zur Nutzung an – das Objekt finanziert sich quasi selbst, keine Vorausfinanzierung nötig.","Kap. 3.3"],
["Was kostet ein Lieferantenkredit?","Den entgangenen Skonto. Jahreszins ≈ Skonto/(100 − Skonto) · 360/(Zahlungsziel − Skontofrist). Beispiel 2 % / 10 Tage, netto 30 Tage: ≈ 36,7 % p. a. – meist sehr teuer.","Kap. 3.3"],
["Kundenanzahlung als Finanzierung – Vor- und Nachteile?","Kredit des Abnehmers an den Lieferanten durch Zahlung vor der Leistung. + günstig, bankunabhängig, Abnahme gesichert. − stärkere Abhängigkeit vom Kunden.","Kap. 3.3"],
["Was ist ein Kontokorrentkredit?","Kurzfristiger Kreditrahmen auf dem Geschäftskonto zur Überbrückung von Liquiditätsengpässen. Hohe Zinsen, aber nur auf den genutzten Betrag; Rückführung über Zahlungseingänge.","Kap. 3.3"],
["Welche Möglichkeiten der Innenfinanzierung gibt es?","Aus Umsätzen: thesaurierte Gewinne (offene/stille Selbstfinanzierung), Abschreibungen, Rückstellungen. Aus Kapitalfreisetzung: Vermögensumschichtung, Rationalisierung, Sale-and-lease-back, Working-Capital-Management.","Kap. 3.4"],
["Offene vs. stille Selbstfinanzierung?","Offen: ausgewiesener Gewinn wird in Gewinnrücklagen eingestellt – nur nach Steuern, in der Bilanz sichtbar. Still: Gewinn wird durch Bewertung gar nicht ausgewiesen (stille Reserven) – Steuern werden in die Zukunft verschoben.","Kap. 3.4"],
["Vorteile der Selbstfinanzierung?","Keine Zins- und Tilgungszahlungen, stärkeres Eigenkapital (Kreditwürdigkeit ↑, Krisenanfälligkeit ↓), keine Zweckbindung, Dividendenkontinuität durch Rücklagen.","Kap. 3.4"],
["Rücklagen vs. Rückstellungen?","Rücklagen sind Eigenkapital (z. B. aus einbehaltenen Gewinnen). Rückstellungen sind Fremdkapital für ungewisse Verbindlichkeiten (Höhe/Zeitpunkt unbekannt, z. B. Pensionen, Prozesse, Garantien).","Kap. 3.4"],
["Warum haben Pensionsrückstellungen einen starken Finanzierungseffekt?","Der Aufwand wird sofort gebucht (mindert Steuern und Ausschüttungen), die Auszahlung kommt erst Jahre später – bis dahin wirkt das Geld wie zinsloses Fremdkapital.","Kap. 3.4"],
["Wie funktioniert Sale-and-lease-back?","Ein Vermögensgegenstand wird an eine Leasinggesellschaft verkauft und sofort zurückgeleast. Das Unternehmen erhält Liquidität, nutzt das Objekt weiter und zahlt künftig Leasingraten.","Kap. 3.4"],
["Wie optimierst du das Working Capital?","Forderungen aus L+L reduzieren, Vorräte senken, Verbindlichkeiten aus L+L ausweiten – so sinkt das gebundene Kapital.","Kap. 3.4"],
["Was misst das Kurs-Gewinn-Verhältnis (KGV)?","Aktienkurs / Gewinn je Aktie, z. B. 20 € / 1,50 € = 13,3. Je niedriger das KGV, desto preisgünstiger die Aktie.","Kap. 3.2"]],
5:[
["Liquiditätsgrade und ihre Richtwerte?","1. Grad = liquide Mittel / kurzfr. Verbindlichkeiten (ca. 10–20 %). 2. Grad = (liquide Mittel + kurzfr. Forderungen) / kurzfr. Verb. (≥ 100 %). 3. Grad = Umlaufvermögen / kurzfr. Verb. (ca. 200 %).","Kap. 3.1"],
["Kritik an Liquiditätskennzahlen?","Stichtagsbezogen und oft veraltet, nur durchschnittliche Deckung, künftige Zahlungen und offene Kreditlinien fehlen, Bilanzwerte nicht nach Liquidierbarkeit bewertet.","Kap. 3.1"],
["Eigenkapitalquote, Fremdkapitalquote, Verschuldungsgrad?","EK-Quote = EK / Gesamtkapital · FK-Quote = FK / Gesamtkapital · Verschuldungsgrad v = FK / EK.","Kap. 3.5"],
["Was besagt die goldene Bilanzregel (Fristenkongruenz)?","Langfristig gebundenes Vermögen soll langfristig finanziert sein. Anlagendeckung I: EK ≥ AV · II: EK + langfr. FK ≥ AV · III: EK + langfr. FK ≥ AV + eiserne Bestände.","Kap. 3.5"],
["Was besagt die vertikale Kapitalstrukturregel?","Sie betrachtet nur die Passivseite (FK zu EK). Strenge Form: FK : EK = 1 : 1. Je höher der Verschuldungsgrad, desto höher das Risiko für die Kapitalgeber.","Kap. 3.5"],
["Eigenkapitalrentabilität und Gesamtkapitalrentabilität?","rEK = Gewinn / Eigenkapital. rGK = (Gewinn + FK-Zinsen) / (EK + FK). Umsatzrentabilität = Gewinn / Umsatz.","Kap. 3.5"],
["Wie lautet die Leverage-Formel?","rEK = rGK + (rGK − iFK) · FK/EK. Solange rGK > iFK, steigert zusätzliches Fremdkapital die Eigenkapitalrendite.","Kap. 3.5"],
["Wann wirkt der Leverage-Effekt negativ – welche Risiken gibt es?","Wenn rGK < iFK: Mit steigender Verschuldung sinkt die EK-Rendite. Risiken: rGK fällt in schlechten Zeiten, Marktzinsen steigen, Gläubiger verlangen bei höherer Verschuldung mehr Zins.","Kap. 3.5"],
["Immobilie 1 Mio. €, Gewinn 80.000 €. EK-Rendite ohne und mit 500.000 € Kredit zu 5 %?","Ohne FK: 80.000 / 1.000.000 = 8 %. Mit FK: (80.000 − 25.000) / 500.000 = 11 %. Formel: 8 + (8 − 5) · 1 = 11 %.","Kap. 3.5 · Aufgabe"],
["Warum ist Eigenkapital teurer als Fremdkapital?","EK-Geber tragen das höhere Risiko: Verluste treffen zuerst das Eigenkapital. Höheres Risiko ⇒ höhere Verzinsungswünsche (Pure Rate + Risikozuschläge).","Kap. 3.5"],
["Wie berechnest du die durchschnittlichen Kapitalkosten?","i = EK/GK · iEK + FK/GK · iFK. Der theoretisch optimale Verschuldungsgrad liegt im Minimum der durchschnittlichen Kapitalkosten.","Kap. 3.5"],
["Was ist das Bonitätsrisiko – und wie wird es eingestuft?","Die Gefahr, dass ein Kreditnehmer Zins und Tilgung nicht leisten kann oder will. Einstufung qualitativ (Markt, Management) und quantitativ (Verschuldung, Cashflows, Profitabilität), am Kapitalmarkt per Rating (AAA … D).","Kap. 3.5"],
["Wie wirken steigende Zinsen auf fest vs. variabel verzinste Darlehen?","Fest: Finanzierungskosten bleiben gleich. Variabel: Zinsen und Finanzierungskosten steigen. Bei fallenden Zinsen ist es umgekehrt.","Kap. 3.5"],
["Wie ermittelst du den operativen Cashflow indirekt (vereinfacht)?","Jahresüberschuss + nicht zahlungswirksame Aufwendungen (z. B. Abschreibungen) − nicht zahlungswirksame Erträge − Zunahme Forderungen/Vorräte + Zunahme Verbindlichkeiten L+L.","Kap. 3.1 · 3.4"],
["Welche Ziele verfolgt die Optimierung der Finanzierung?","Kapitalstruktur bewerten und stabilisieren, kostengünstigste und risikoärmste Finanzierung wählen, Finanzierung an den Investitionsbedarf anpassen, Liquidität sichern.","Kap. 3.5"]]};
const CARDS=[];for(const t of Object.keys(RAW))RAW[t].forEach(([q,a,src],i)=>CARDS.push({id:`k${t}-${i+1}`,t:Number(t),q,a,src}));
const MAXBOX=3,INTERVAL=[0,10*60000,12*3600000,2*86400000];
const st=id=>state.cards[id]||{box:0,due:0,seen:0,right:0,wrong:0,last:0};
const units=()=>CARDS.length*MAXBOX;
const remaining=()=>CARDS.reduce((n,c)=>n+MAXBOX-Math.min(MAXBOX,st(c.id).box),0);
function stats(topic=null){const list=CARDS.filter(c=>topic==null||c.t===topic);const now=Date.now();return {total:list.length,secure:list.filter(c=>st(c.id).box>=MAXBOX).length,learning:list.filter(c=>st(c.id).seen&&st(c.id).box<MAXBOX).length,fresh:list.filter(c=>!st(c.id).seen).length,due:list.filter(c=>st(c.id).seen&&st(c.id).box<MAXBOX&&st(c.id).due<=now).length,progress:list.reduce((n,c)=>n+Math.min(MAXBOX,st(c.id).box),0)/(list.length*MAXBOX||1)}}
function queue(topic,size){const now=Date.now(),pool=CARDS.filter(c=>topic==null||c.t===topic),s=c=>st(c.id);
 const dueNow=pool.filter(c=>s(c).seen&&s(c).box<MAXBOX&&s(c).due<=now).sort((a,b)=>s(a).due-s(b).due);
 const fresh=pool.filter(c=>!s(c).seen);
 const later=pool.filter(c=>s(c).seen&&s(c).box<MAXBOX&&s(c).due>now).sort((a,b)=>s(a).due-s(b).due);
 const secure=pool.filter(c=>s(c).box>=MAXBOX).sort((a,b)=>s(a).last-s(b).last);
 return [...dueNow,...fresh,...later,...secure].slice(0,size).map(c=>c.id)}
function start(topic=null,size=15){const ids=queue(topic,size);if(!ids.length)return;state.cardSession={ids,i:0,shown:false,topic,stats:{right:0,unsure:0,wrong:0},xp:0,requeued:{}};save();if(location.hash==="#karten/lernen")F.render();else location.hash="karten/lernen"}
function rate(grade){const s=state.cardSession;if(!s||!s.shown)return;const id=s.ids[s.i],c=st(id),now=Date.now();c.seen++;c.last=now;
 if(grade===2){c.box=Math.min(MAXBOX,c.box+1);c.right++;s.stats.right++;state.stats.cardsRight++}
 else if(grade===1){s.stats.unsure++;if(!s.requeued[id]){s.requeued[id]=1;s.ids.push(id)}}
 else{c.box=0;c.wrong++;s.stats.wrong++;if((s.requeued[id]||0)<2){s.requeued[id]=(s.requeued[id]||0)+1;s.ids.splice(Math.min(s.ids.length,s.i+4),0,id)}}
 c.due=now+INTERVAL[grade===2?c.box:grade===1?Math.max(1,Math.min(c.box,1)):0];state.cards[id]=c;
 const x=grade===2?3:1;s.xp+=x;F.gain(x);state.stats.cardsSeen++;dl().cards++;F.touch();
 s.i++;s.shown=false;if(s.i>=s.ids.length)s.done=true;save();F.afterActivity();F.render();
 if(s.done&&s.stats.right>=Math.max(1,s.ids.length*.7))F.confetti(60)}
const topicName=t=>F.topics[t].title;
function overview(){const all=stats(),plan=F.todayPlan?F.todayPlan():null,todo=plan?Math.max(0,plan.cards-dl().cards):0;
 return `<header class="pagehead"><span class="overline purple">AKTIVES ERINNERN</span><h1>Karteikarten</h1><p>Begriffe, Definitionen, Vor- und Nachteile – genau die Wiederholungsfragen aus dem Skript. Erst selbst antworten, dann umdrehen. Was du weißt, wandert ein Fach weiter. Was hakt, kommt bald wieder.</p></header>
 <div class="cardhero panel"><div><span class="overline">${todo?"HEUTE NOCH":"HEUTIGES KARTENZIEL"}</span><h2>${todo?`${todo} Karten bis zum Tagesziel`:"Tagesziel für Karten erreicht"}</h2><p>${all.due?`${all.due} Karten sind jetzt fällig. `:""}${all.fresh?`${all.fresh} Karten hast du noch nie gesehen.`:"Du hast schon jede Karte einmal gesehen."}</p><div class="actions">${btn("cards/start","Runde starten (15 Karten)","btn primary","play")}${btn("cards/start/30","Lange Runde (30)","btn soft")}</div></div>
 <div class="boxes" aria-label="Lernfächer">${[["Neu",all.fresh,"fresh"],["In Arbeit",all.learning,"learn"],["Sicher",all.secure,"secure"]].map(([l,n,c])=>`<div class="${c}"><b>${n}</b><span>${l}</span></div>`).join("")}</div></div>
 <h2 class="sectionh">Nach Modul üben</h2><div class="cardtopics">${F.topics.map(t=>{const s=stats(t.id);return `<button class="cardtopic" data-act="cards/start/15/${t.id}"><span class="iconchip" style="--tint:${t.tint}">${icon(t.icon)}</span><div><b>${esc(t.title)}</b><small>${s.total} Karten · ${s.secure} sicher${s.due?` · ${s.due} fällig`:""}</small><i class="minibar"><i style="width:${Math.round(s.progress*100)}%"></i></i></div>${icon("play",15)}</button>`}).join("")}</div>
 <h2 class="sectionh">Alle Karten zum Nachlesen</h2><p class="sub">Zum Durchblättern vor der Klausur. Lernwirksamer ist aber das Abfragen oben.</p>
 ${F.topics.map(t=>`<details class="panel detailcase"><summary>${esc(t.title)} <small>${CARDS.filter(c=>c.t===t.id).length} Karten</small></summary>${CARDS.filter(c=>c.t===t.id).map(c=>`<div class="glossrow"><b>${esc(c.q)}</b><p>${esc(c.a)}</p>${F.cardSrc(c.src)}</div>`).join("")}</details>`).join("")}`}
function session(){const s=state.cardSession;if(!s)return overview();
 if(s.done){const n=s.stats.right+s.stats.unsure+s.stats.wrong,plan=F.todayPlan?F.todayPlan():null,todo=plan?Math.max(0,plan.cards-dl().cards):0;
  return `<header class="pagehead"><span class="overline purple">RUNDE GESCHAFFT</span><h1>${s.stats.right>=n*.8?"Stark erinnert!":s.stats.right>=n*.5?"Gut gemacht.":"Jede Wiederholung zählt."}</h1><p>${n} Antworten · +${s.xp} XP</p></header>
  <section class="panel"><div class="summarynumbers"><div><strong class="okc">${s.stats.right}</strong><span>gewusst</span></div><div><strong class="midc">${s.stats.unsure}</strong><span>unsicher</span></div><div><strong class="badc">${s.stats.wrong}</strong><span>nochmal</span></div></div>
  <p>${todo?`Noch <b>${todo} Karten</b> bis zu deinem heutigen Kartenziel.`:"Dein Kartenziel für heute ist erfüllt. Jede weitere Karte entlastet die nächsten Tage."} Unsichere Karten kommen automatisch wieder.</p>
  <div class="actions">${btn("cards/start","Nächste Runde","btn primary","review")}${link("home","Zum Tagesplan","btn soft","overview")}${btn("cards/end","Kartenübersicht","textlink")}</div></section>`}
 const id=s.ids[s.i],c=CARDS.find(x=>x.id===id),cs=st(id),t=F.topics[c.t];
 return `<header class="pagehead slim">${btn("cards/end","Runde beenden","textlink","back")}<div class="row evenly"><span class="overline purple">KARTE ${s.i+1} VON ${s.ids.length}</span><span class="chip">${icon("cards",14)} Fach ${Math.min(MAXBOX,cs.box)} / ${MAXBOX}</span></div><div class="segments">${s.ids.map((_,i)=>`<i class="${i<s.i?"filled":i===s.i?"current":""}"></i>`).join("")}</div></header>
 <article class="flash ${s.shown?"shown":""}" style="--tint:${t.tint}"><span class="flashtopic">${icon(t.icon,16)} ${esc(t.title)}</span><h2>${esc(c.q)}</h2>
 ${s.shown?`<div class="flashanswer"><p>${esc(c.a)}</p>${F.cardSrc(c.src)}</div>`:`<p class="flashtip">${icon("bulb",15)} Formuliere deine Antwort zuerst im Kopf oder laut – das Erinnern ist das eigentliche Lernen.</p>`}</article>
 <div class="flashactions">${s.shown?`${btn("cards/rate/0","Nochmal","btn rate bad")}${btn("cards/rate/1","Unsicher","btn rate mid")}${btn("cards/rate/2","Gewusst","btn rate ok")}`:btn("cards/show","Antwort zeigen","btn primary wide")}</div>
 <p class="fine keys">${icon("info",14)} Tastatur: Leertaste = umdrehen · 1 = Nochmal · 2 = Unsicher · 3 = Gewusst</p>`}
function action(act){const p=act.split("/");if(p[0]!=="cards")return false;
 if(p[1]==="start"){start(p[3]!=null?Number(p[3]):null,p[2]?Number(p[2]):15);return true}
 if(p[1]==="show"){if(state.cardSession){state.cardSession.shown=true;save();F.render()}return true}
 if(p[1]==="rate"){rate(Number(p[2]));return true}
 if(p[1]==="end"){state.cardSession=null;save();location.hash="karten";return true}return false}
document.addEventListener("keydown",e=>{if(location.hash!=="#karten/lernen"||!state.cardSession||state.cardSession.done)return;if(/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))return;
 if((e.key===" "||e.key==="Enter")&&!state.cardSession.shown){e.preventDefault();action("cards/show")}else if(state.cardSession.shown&&["1","2","3"].includes(e.key)){e.preventDefault();rate(Number(e.key)-1)}});
Object.assign(F,{CARDS,cardsRemaining:remaining,cardUnits:units,cardStats:stats,cardsPage:id=>id==="lernen"?session():overview(),cardAction:action,cardStart:start});
})();
