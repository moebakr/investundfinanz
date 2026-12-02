(function(){
const F=window.F;
F.sources=[
["Einführung und Zeitwert","Kap. 1",41,"S. 6 und 8 dokumentieren Prüfungsform und Lernziele. S. 13–22 trennen Zahlung, Erfolg und Kosten. S. 24–41 behandeln lineare, exponentielle und unterjährige Verzinsung.","zeit"],
["Statische Investitionsrechnung","Kap. 2 · Statische Verfahren",53,"Investitionsarten und Planungszwecke, kalkulatorische Kosten, Kosten- und Gewinnvergleich, Rentabilität vor und nach Zinsen sowie statische Amortisation.","kosten"],
["Kapitalwertmethode","Kap. 2 · Dynamische Verfahren",20,"Zahlungsreihe, Kalkulationszins, Rentenbarwertfaktor, Restwert und Entscheidung nach dem Kapitalwert.","kapitalwert"],
["Interner Zinsfuß","Kap. 2 · Dynamische Verfahren",11,"Nullstelle des Kapitalwerts, zwei Probezinsen, Interpolation, Vergleich mit dem Kalkulationszins und Grenzen der Methode.","irr"],
["Annuitätenmethode","Kap. 2 · Dynamische Verfahren",10,"Barwert in gleich hohe nachschüssige Zahlungen umrechnen und einen Kapitalwert als jährlichen Vorteil interpretieren.","annuitaet"],
["Dynamische Amortisation","Kap. 2 · Dynamische Verfahren",19,"Diskontierte Rückflüsse kumulieren, Deckungszeitpunkt ermitteln, anschließende Zahlungen und Veräußerungsalternative beurteilen.","dynaz"],
["Investieren bei Unsicherheit","Kap. 2 · Unsichere Erwartungen",28,"Korrekturverfahren, Szenarien und Sensitivität, Risikoanalyse, Entscheidungsbaum und Portfolioansatz.","risiko"],
["Einführung in die Finanzierung","Kap. 3.1",27,"Finanzplanung nach Zeithorizont, Rentabilität, Sicherheit und Liquidität, Cashflow, Liquiditätsgrade und taggenauer Finanzplan.","liquiplan"],
["Eigenfinanzierung","Kap. 3.2",39,"Beteiligungsfinanzierung, Funktionen des Eigenkapitals, Aktien und Börsengang, ordentliche Kapitalerhöhung und Bezugsrechte.","bezugsrecht"],
["Fremdfinanzierung","Kap. 3.3",30,"Darlehensformen, Anleihen, Lieferantenkredit und Skonto, Aval, Factoring und Leasing.","skonto"],
["Innenfinanzierung","Kap. 3.4",22,"Kapitalfreisetzung, Working Capital, offene und stille Selbstfinanzierung, Rücklagen und Rückstellungen.","innen"],
["Optimierung der Finanzstruktur","Kap. 3.5",30,"Bonität und Kapitalkosten, vertikale und horizontale Bilanzregeln, Kapitalstrukturkennzahlen und Leverage-Effekt.","hebel"],
["Maschinenvergleich","Aufgaben 04.08. · Blatt a",5,"Kostenvergleich für zwei Maschinen, Gewinnvergleich mit Qualitätsaufschlag, ROI vor und nach Zinsen und statische Amortisationsgrenze.","kosten"],
["Zielkapitalwert","Aufgaben 04.08. · Blatt b",1,"Für eine siebenjährige Anlage mit Verkaufserlös die maximal zulässige Anfangsinvestition bestimmen.","zielwert"],
["Interner Zinsfuß","Aufgaben 04.08. · Blatt c",1,"Rendite der siebenjährigen Zahlungsreihe aus Blatt b bei vorgegebenem Kaufpreis bestimmen.","irr"],
["Volltilgungsdarlehen","Aufgaben 04.08. · Blatt d",1,"Konstante Jahresrate berechnen und den Zins- und Tilgungsanteil über die gesamte Laufzeit verfolgen.","darlehen"],
["Abgezinste Amortisationsdauer","Aufgaben 04.08. · Blatt e",1,"Barwerte und kumulierte Barwerte einer siebenjährigen Anlage berechnen, Deckungsjahr und unterjährige Näherung unterscheiden.","dynaz"],
["Zinsrechnung und Begriffe","Lösungen 07.04.",5,"Zahlungsreihen unterscheiden, Zinsmodelle umstellen, Endwerte vergleichen und die Zahl der Zinsperioden beachten.","zinsperiode"],
["Kosten und Gewinn","Lösungen 14.04.",3,"Jahreskosten bei Fahrzeugen, Zinssatz aus Kosten ableiten und Gewinn bei geänderter Auslastung beurteilen.","gewinn"],
["Rentabilität und Rückfluss","Lösungen 21.04.",8,"Zielpreis, ROI vor und nach Zinsen, Auslastung und Amortisationsdauer. Auf Kapitalbindung und Bezugsgröße achten.","roi"],
["Kapitalwert und Rentenfaktoren","Lösungen 28.04. · a",3,"Annuitätenfaktor, konstante Rückflüsse und abgezinster Liquidationserlös.","kapitalwert"],
["Interpolation","Lösungen 28.04. · b",1,"Nullstelle zwischen positivem und negativem Kapitalwert näherungsweise bestimmen und durch Einsetzen prüfen.","irr"],
["Annuität und Entnahme","Lösungen 19.05. · a",2,"Entnahme aus einem Guthaben und jährlicher Mehrwert eines Investitionsprojekts.","annuitaet"],
["Amortisation und Rabatt","Lösungen 19.05. · b",2,"Ein Projekt erreicht bei vollem Preis innerhalb der Nutzungsdauer keine Deckung. Ein Rabatt verändert die kumulierte Zahlungsreihe.","dynaz"],
["Zinssensitivität und Entnahmeplan","Lösungen 16.06.",3,"Wirkung des Kalkulationszinses, Entnahmeplan sowie Richtig/Falsch-Urteile zur Vorteilhaftigkeit.","entnahme"],
["Drei Tilgungspläne","Lösungen 14.07.",3,"Fest-, Raten- und Annuitätendarlehen über die Laufzeit vergleichen. Zinskosten und Höhe der jährlichen Belastung unterscheiden.","kreditarten"]];
F.formulas=[
 [0,"Endwert bei Zinseszins","Kₙ = K₀ · (1 + i)ⁿ","K₀ ist das Startkapital, i der Jahreszins als Dezimalzahl, n die Anzahl der Jahre.","zeit"],
 [0,"Barwert einer Zahlung","K₀ = Kₙ / (1 + i)ⁿ","Stichtag und Zinssatz müssen zur Laufzeit passen.","barwert"],
 [0,"Lineare und unterjährige Verzinsung","Kₙ = K₀ · (1 + i · n)","Bei m Zinsgutschriften pro Jahr mit Wiederanlage gilt Kₙ = K₀ · (1 + i/m)^(m·n).","zinsperiode"],
 [1,"Kalkulatorische Kosten","AfA = (I₀ − L) / n","Durchschnittliche Kapitalbindung = (I₀ + L) / 2. Kalkulatorischer Zins = Kapitalbindung × i.","kosten"],
 [1,"Gewinn und Gewinnschwelle","G = (p − kᵥ) · x − Kfix","Alle jährlichen Fixkosten inklusive kalkulatorischer Kosten berücksichtigen. Bei positivem Stückdeckungsbeitrag liegt die Gewinnschwelle bei Kfix / (p − kᵥ).","gewinn"],
 [1,"Rentabilität","ROIₙZ = GₙZ / Ø Kapital","Für ROI vor Zinsen addierst du die abgezogenen kalkulatorischen Zinsen zum Gewinn. Für Prozentwerte mit 100 multiplizieren.","roi"],
 [1,"Statische Amortisation","AZ = I₀ / Rückfluss pro Jahr","Skriptkonvention für konstante Rückflüsse. Bei indirekter Herleitung prüfen, ob Abschreibungen und kalkulatorische Zinsen im Gewinn abgezogen wurden.","amort"],
 [2,"Kapitalwert","C₀ = −I₀ + Σ zₜ/(1+i)ᵗ + L/(1+i)ⁿ","zₜ ist der laufende Zahlungsüberschuss im Jahr t. Den Restwert L genau einmal berücksichtigen. Ein positiver C₀ zeigt einen Mehrwert über die Mindestverzinsung hinaus.","kapitalwert"],
 [2,"Interner Zinsfuß","r ≈ i₁ + C₁ · (i₂ − i₁)/(C₁ − C₂)","Interpolation mit einem positiven und einem negativen Kapitalwert. Bei nicht normalen Zahlungsreihen können mehrere interne Zinsfüße auftreten.","irr"],
 [2,"Annuität","A = Barwert · i / [1 − (1+i)⁻ⁿ]","Die Formel gilt für konstante Zahlungen am Periodenende. Beim Kredit ist der Barwert die Darlehenssumme, bei einem Investitionsmehrwert der Kapitalwert.","annuitaet"],
 [2,"Dynamische Amortisation","AZ ≈ k + Lückeₖ / Barwertₖ₊₁","k zählt die vollen ungedeckten Jahre. Ist die Summe aller Barwerte kleiner als die Investition, wird die Deckung innerhalb der Laufzeit nicht erreicht.","dynaz"],
 [3,"Erwartungswert","E(C₀) = Σ pⱼ · C₀ⱼ","Die Wahrscheinlichkeiten aller möglichen Zustände summieren sich zu eins. An Entscheidungsknoten nach dem vorgegebenen Ziel wählen.","risiko"],
 [4,"Bezugsrecht","BR = (Kalt − Kneu) / (b + 1)","b ist die Anzahl alter Aktien je junger Aktie. Gleiche Dividendenberechtigung und keine Kosten vorausgesetzt.","bezugsrecht"],
 [4,"Skontoverzicht","i ≈ S/(100−S) · 360/(Z−F)","S ist die Prozentzahl, Z das Zahlungsziel und F die Skontofrist in Tagen. Das Ergebnis ist ein Dezimalzins. Für Prozent mit 100 multiplizieren.","skonto"],
 [5,"Operativer Cashflow","CF = Gewinn + unbare Aufwendungen − unbare Erträge ± Δ Working Capital","Im vereinfachten Fall mindert ein Forderungsanstieg den Cashflow. Ein Anstieg operativer Lieferverbindlichkeiten erhöht ihn.","cashflow"],
 [5,"Liquidität und Deckung","L₂ = (liquide Mittel + kurzfr. Forderungen) / kurzfr. Schulden","L₁ umfasst nur liquide Mittel, L₃ das gesamte Umlaufvermögen. Anlagendeckung II = (EK + langfristiges FK) / Anlagevermögen.","liquigrade"],
 [5,"Leverage","rEK = rGK + (rGK − iFK) · FK/EK","Ohne Steuern und bei konstantem Fremdkapitalzins. Der Hebel wirkt positiv, solange rGK größer als iFK ist.","hebel"]];
const {add,num:N,pick:P,table:T,de:f,eur:E,v,q,pv,factor}=F;
add("entnahme",2,"Entnahmeplan und vorzeitiger Verkauf","Kap. 2 dyn. Amortisation · PDF-S. 12–17 | Lösungen 19.05. a und 16.06.","Vergleiche Verkaufserlös und Fortführungswert am selben Stichtag. Für gleich hohe Entnahmen aus einem Guthaben nutze den Annuitätenfaktor.",s=>{
 const cf=v(s,[12000,15000,10000,16000]),r=v(s,[.05,.06,.04,.08]),sale=v(s,[21500,29000,18000,30000]),rest=pv([cf,cf],r);return q(`Heute kannst du eine Anlage für ${E(sale)} verkaufen. Beim Weiterbetrieb fließen am Ende der nächsten zwei Jahre je ${E(cf)} zu. Danach gibt es keinen Restwert. Vergleichszins ${f(r*100)} %.`,[
 N("Was sind die zwei verbleibenden Rückflüsse heute wert?",rest,"€",`${E(cf)} / ${f(1+r)} + ${E(cf)} / ${f(1+r)}² = ${E(rest)}.`,"Der heutige Entscheidungstag ist dein Bezugszeitpunkt."),
 P("Welche Alternative hat am Entscheidungstag den höheren Wert?",["Weiter betreiben","Jetzt verkaufen"],rest>sale?0:1,`Fortführung ${E(rest)}, sofortiger Verkauf ${E(sale)}.`,"Die historischen Anschaffungskosten sind für diese Wahl bereits versunken."),
 N("Beim Verkauf wird der Erlös angelegt. Wie viel kann am Ende jedes der beiden Jahre gleichmäßig entnommen werden?",sale*factor(r,2),"€",`${E(sale)} × ${f(factor(r,2),8)} = ${E(sale*factor(r,2))}. Danach ist das Konto aufgebraucht.`,"Der Barwert der beiden Entnahmen muss dem Verkaufserlös entsprechen.")]);});
})();
