(function(){
const {add,num:N,pick:P,table:T,de:f,eur:E,v,q,pv,factor}=window.F;
add("zeit",0,"Zeitwert des Geldes","Kap. 1 · PDF-S. 26–37 | Lösung 07.04., S. 2–4","Lege zuerst den Stichtag fest. Für eine Zahlung in der Zukunft multiplizierst du mit dem Aufzinsungsfaktor. Für den heutigen Gegenwert teilst du durch denselben Faktor.",s=>{
 const k=v(s,[1000,2500,4000,1600,3200]),z=v(s,[5,4,6,3,7]),n=v(s,[2,3,4,2,3]),r=z/100,out=k*(1+r)**n;
 return q(`Du legst ${E(k)} für ${n} Jahre zu ${z} % pro Jahr an. Die Bank schreibt die Zinsen am Jahresende gut. Sie werden mitverzinst.`,[
 N("Wie viel Zins erhältst du im ersten Jahr?",k*r,"€",`${E(k)} × ${z} % = ${E(k*r)}.`,"Wandle den Prozentwert in einen Dezimalwert um und multipliziere mit dem Startkapital."),
 N(`Wie hoch ist das Guthaben nach ${n} Jahren?`,out,"€",`${E(k)} × (1 + ${f(r)})^${n} = ${E(out)}.`,"Der Zinsfaktor wird für jedes Jahr einmal angewandt."),
 P("Du willst einen späteren Auszahlungsbetrag mit dem heutigen Guthaben vergleichen. Was tust du?",["Den späteren Betrag auf heute abzinsen.","Beide Beträge mit der Laufzeit multiplizieren.","Die Zinsen vom Startkapital abziehen."],0,"Abzinsen verschiebt die spätere Zahlung auf den heutigen Stichtag.","Beide Alternativen müssen denselben Stichtag haben.")]);});
add("barwert",0,"Barwert und Zinsmodelle","Kap. 1 · PDF-S. 27–39 | Lösung 07.04., S. 2","Bei linearer Verzinsung fallen die Jahreszinsen immer auf den Anfangsbetrag an. Bei Zinseszins wächst die verzinste Basis.",s=>{
 const z=v(s,[4,5,6,8]),n=v(s,[3,4,5,2]),k=v(s,[5000,3500,10000,4500]),r=z/100;
 return q(`Ein Vertrag verspricht in ${n} Jahren ${E(k)}. Der Vergleichszins beträgt ${z} % p. a.`,[
 N("Was ist die Zahlung heute bei jährlichem Zinseszins wert?",k/(1+r)**n,"€",`${E(k)} ÷ ${f(1+r)}^${n} = ${E(k/(1+r)**n)}.`,"Teile den Endbetrag durch den potenzierten Zinsfaktor."),
 N("Welcher Anfangsbetrag genügt bei einfacher, linearer Verzinsung?",k/(1+r*n),"€",`${E(k)} ÷ (1 + ${n} × ${f(r)}) = ${E(k/(1+r*n))}.`,"Bei einfacher Verzinsung wächst der Faktor in jedem Jahr um denselben Betrag.")]);});
add("zinsperiode",0,"Zinsperiode und effektiver Jahreszins","Kap. 1 · PDF-S. 38–41 | Lösung 07.04., S. 5","Teile den nominalen Jahreszins durch die Zahl der Zinsperioden. Für den Jahresendwert verzinst du den Betrag genauso oft.",s=>{
 const k=v(s,[12000,15000,6000,8000]),z=v(s,[6,4,8,3]),m=v(s,[4,2,12,4]),g=(1+z/100/m)**m;
 return q(`${E(k)} werden ein Jahr lang zu ${z} % nominal angelegt. Pro Jahr gibt es ${m} gleich lange Zinsperioden mit Wiederanlage.`,[
 N("Wie hoch ist der Zins je Periode?",z/m,"%",`${z} % ÷ ${m} = ${f(z/m)} %.`,"Verteile den Nominalzins auf die Perioden."),
 N("Wie hoch ist der effektive Jahreszins?",(g-1)*100,"%",`[(1 + ${f(z/m/100,6)})^${m} − 1] × 100 = ${f((g-1)*100)} %.`,"Ziehe vom Jahresfaktor 1 ab."),
 N("Welcher Betrag steht am Jahresende zur Verfügung?",k*g,"€",`${E(k)} × (1 + ${z}/(100 × ${m}))^${m} = ${E(k*g)}.`,"Rechne mit dem ungerundeten Jahresfaktor.")]);});
add("strom",0,"Zahlung oder Aufwand?","Kap. 1 · PDF-S. 13–22 | Lösung 07.04., S. 1","Markiere den Zeitpunkt der Zahlung. Abschreibungen verteilen Anschaffungskosten auf Perioden. Der Zahlungstermin kann davon abweichen.",s=>{
 const k=v(s,[30000,45000,60000,24000]),n=v(s,[5,6,4,8]);return q(`Eine Werkstatt bezahlt heute ${E(k)} für ein Gerät. Es wird ab heute über ${n} volle Jahre linear auf null abgeschrieben.`,[
 P("Wie beginnt die Zahlungsreihe aus Sicht der Werkstatt?",["Mit einer Auszahlung.","Mit einer Einzahlung.","Mit einem Jahresgewinn."],0,"Der Kauf bindet heute Zahlungsmittel. Die künftige Nutzung kann Einzahlungen ermöglichen.","Betrachte das Bankkonto der Werkstatt."),
 N("Welcher jährliche Abschreibungsaufwand ergibt sich?",k/n,"€",`${E(k)} ÷ ${n} = ${E(k/n)}.`,"Verteile die Anschaffungskosten auf die Nutzungsjahre."),
 N("Welche zusätzliche Auszahlung verursacht die Abschreibungsbuchung im zweiten Jahr?",0,"€","Die Zahlung erfolgte beim Kauf. Für die spätere Buchung fließt kein Geld.","Trenne Verbrauch des Vermögenswerts und Geldbewegung.")]);});
add("kosten",1,"Jahreskosten einer Maschine","Kap. 2 statisch · PDF-S. 15–25 | Blatt a, S. 1 | Lösung 14.04.","Trenne Abschreibung, kalkulatorische Zinsen, fixe Betriebskosten und variable Stückkosten. Der Restwert steht in Abschreibung und Kapitalbindung mit unterschiedlichem Vorzeichen.",s=>{
 const k=v(s,[220000,180000,260000,150000]),rest=v(s,[20000,30000,10000,25000]),n=10,z=v(s,[8,6,5,4]),x=20000,fix=v(s,[65000,55000,60000,48000]),kv=v(s,[1.8,1.5,2,1.2]),a=(k-rest)/n,avg=(k+rest)/2,int=avg*z/100,total=fix+x*kv+a+int;
 return q("Ein Betrieb kalkuliert die jährlichen Kosten einer Maschine. Die fixen Betriebskosten enthalten weder Abschreibung noch kalkulatorische Zinsen.",[
 N("Wie hoch ist die lineare Jahresabschreibung?",a,"€",`(${E(k)} − ${E(rest)}) ÷ ${n} = ${E(a)}.`,"Nur der über die Laufzeit verbrauchte Wert wird abgeschrieben."),
 N("Wie viel Kapital ist im Durchschnitt gebunden?",avg,"€",`(${E(k)} + ${E(rest)}) ÷ 2 = ${E(avg)}.`,"Bilde den Mittelwert aus Anfangs- und Endwert."),
 N("Wie hoch sind die jährlichen kalkulatorischen Zinsen?",int,"€",`${E(avg)} × ${z} % = ${E(int)}.`,"Verzinse das durchschnittlich gebundene Kapital."),
 N("Welche Gesamtkosten fallen pro Jahr an?",total,"€",`${E(fix)} + ${f(x)} × ${E(kv)} + ${E(a)} + ${E(int)} = ${E(total)}.`,"Nimm jede der vier Kostenarten genau einmal auf."),
 N("Was kostet ein Stück?",total/x,"€/Stück",`${E(total)} ÷ ${f(x)} = ${E(total/x)} je Stück.`,"Teile die gesamten Kosten durch die Jahresmenge.")],T(["Angabe","Wert"],[["Anschaffung / Restwert",`${E(k)} / ${E(rest)}`],["Laufzeit / Zins",`${n} Jahre / ${z} %`],["Menge / variable Stückkosten",`${f(x)} / ${E(kv)}`],["Fixe Betriebskosten",E(fix)]]));});
add("gewinn",1,"Wenn Qualität den Vergleich dreht","Kap. 2 statisch · PDF-S. 27–33 | Blatt a, S. 2–3 | Lösung 14.04., S. 3","Vergleiche bei unterschiedlichen Preisen die Gewinne. Eine Alternative kann höhere Kosten haben und durch ihren Mehrerlös trotzdem besser abschneiden.",s=>{
 const x=v(s,[20000,10000,15000,12000]),p=v(s,[8,10,9,12]),ka=6.53*x,kb=5.94*x,plus=v(s,[.70,.40,.80,.30]),ga=x*(p+plus)-ka,gb=x*p-kb;
 return q(`Anlage A kostet jährlich ${E(ka)}, B kostet ${E(kb)}. Beide verkaufen ${f(x)} Stück. Der Basispreis ist ${E(p)}. Mit A lässt sich ein Qualitätsaufschlag von ${E(plus)} je Stück erzielen.`,[
 N("Wie hoch ist der Jahresgewinn von A mit Qualitätsaufschlag?",ga,"€",`${f(x)} × ${E(p+plus)} − ${E(ka)} = ${E(ga)}.`,"Addiere den Aufschlag zum Verkaufspreis."),
 N("Wie hoch ist der Jahresgewinn von B?",gb,"€",`${f(x)} × ${E(p)} − ${E(kb)} = ${E(gb)}.`,"Umsatz minus Gesamtkosten ergibt den Gewinn."),
 P("Welche Alternative ist nach dem Gewinnvergleich vorzuziehen?",["Anlage A","Anlage B"],ga>gb?0:1,`A erzielt ${E(ga)}, B erzielt ${E(gb)}. Die Differenz beträgt ${E(Math.abs(ga-gb))}.`,"Der höhere absolute Gewinn entscheidet.")]);});
add("roi",1,"ROI vor und nach Zinsen","Kap. 2 statisch · PDF-S. 35–43 | Blatt a, S. 4 | Lösung 21.04., S. 2–4","Der Gewinn nach kalkulatorischen Zinsen führt zum ROI nach Zinsen. Für den ROI vor Zinsen addierst du diese Zinsen im Zähler wieder hinzu.",s=>{
 const k=v(s,[120000,160000,200000,100000]),i=v(s,[8,5,6,4]),g=v(s,[29400,34000,26000,18000]);return q(`Das durchschnittlich gebundene Kapital beträgt ${E(k)}. Nach kalkulatorischen Zinsen von ${i} % verbleibt ein Jahresgewinn von ${E(g)}.`,[
 N("Wie hoch ist der ROI nach Zinsen?",g/k*100,"%",`${E(g)} ÷ ${E(k)} × 100 = ${f(g/k*100)} %.`,"Setze den gegebenen Gewinn ins Verhältnis zum Durchschnittskapital."),
 N("Wie hoch ist der ROI vor Zinsen?",g/k*100+i,"%",`(${E(g)} + ${E(k*i/100)}) ÷ ${E(k)} × 100 = ${f(g/k*100+i)} %.`,"Rechne den abgezogenen kalkulatorischen Zins zum Gewinn zurück.")]);});
add("amort",1,"Statische Amortisation","Kap. 2 statisch · PDF-S. 45–48 | Blatt a, S. 5 | Lösung 21.04., S. 5","Teile nach Skriptkonvention die Anfangsauszahlung durch den konstanten jährlichen Rückfluss. Ein späterer Verkaufserlös steht vor dem Verkaufszeitpunkt nicht zur Verfügung.",s=>{
 const k=v(s,[280000,180000,160000,250000]),cf=v(s,[39000,45000,42000,60000]),limit=v(s,[5,5,3,4]);return q(`Eine Maschine kostet ${E(k)}. Sie bringt jährlich ${E(cf)} an laufenden Zahlungsüberschüssen. Ein möglicher Verkauf erfolgt erst nach zehn Jahren. Das Unternehmen fordert den Rückfluss innerhalb von ${limit} Jahren.`,[
 N("Wie lange dauert die statische Amortisation?",k/cf,"Jahre",`${E(k)} ÷ ${E(cf)} = ${f(k/cf)} Jahre.`,"Vergleiche Anfangsauszahlung und jährlichen Rückfluss."),
 P("Erfüllt die Maschine die gesetzte Frist?",["Ja, der Rückfluss erfolgt rechtzeitig.","Nein, die Höchstdauer wird überschritten."],k/cf<=limit?0:1,`${f(k/cf)} Jahre liegen ${k/cf<=limit?"innerhalb":"außerhalb"} der Grenze von ${limit} Jahren.`,"Entscheidend ist der Vergleich mit der vorgegebenen Höchstdauer.")]);});
add("kapitalwert",2,"Kapitalwert mit Restwert","Kap. 2 Kapitalwert · PDF-S. 5–20 | Lösung 28.04. a, S. 2–3","Erfasse Zahlungen mit Vorzeichen. Diskontiere jeden Rückfluss zum richtigen Zeitpunkt und addiere den Restwert im letzten Jahr genau einmal.",s=>{
 const k=v(s,[30000,15000,23000,19000]),r=v(s,[.06,.08,.05,.07]),n=v(s,[4,3,3,4]),cf=v(s,[8500,6500,8200,5100]),rest=v(s,[2000,0,1800,600]),cfs=Array(n).fill(cf);cfs[n-1]+=rest;const npv=pv(cfs,r)-k;
 return q(`Die Anschaffung kostet ${E(k)}. Am Ende jedes der ${n} Jahre fließen ${E(cf)} zu. Zusätzlich beträgt der Verkaufserlös am Laufzeitende ${E(rest)}. Kalkulationszins ${f(r*100)} %.`,[
 N("Wie hoch ist der Barwert des gesamten letzten Rückflusses?",cfs[n-1]/(1+r)**n,"€",`(${E(cf)} + ${E(rest)}) ÷ ${f(1+r)}^${n} = ${E(cfs[n-1]/(1+r)**n)}.`,"Addiere den Restwert zum letzten Rückfluss, bevor du abzinst."),
 N("Wie hoch ist der Kapitalwert heute?",npv,"€",`Barwert sämtlicher Rückflüsse ${E(pv(cfs,r))} − Anschaffung ${E(k)} = ${E(npv)}.`,"Auch die Anfangsauszahlung gehört mit negativem Vorzeichen zur Zahlungsreihe."),
 P("Was besagt das Ergebnis bei diesem Kalkulationszins?",["Das Projekt übertrifft die geforderte Verzinsung.","Das Projekt unterschreitet die geforderte Verzinsung."],npv>0?0:1,`Der Kapitalwert ist ${npv>0?"positiv":"negativ"}. Er misst den zusätzlichen Vermögenswert am Anfang.`,"Vergleiche den Kapitalwert mit null.")],null,T(["Jahr","Nettozahlung","Barwert"],cfs.map((c,i)=>[i+1,E(c),E(c/(1+r)**(i+1))])));});
const ins=[95000,100000,110000,115000,120000,118000,112000],outs=[35000,38000,42000,45000,48000,50000,47000];
function seven(s){const scale=v(s,[1,.8,1.2,.9]),rest=30000*scale;const cash=ins.map((x,j)=>(x-outs[j])*scale+(j===6?rest:0));const tbl=T(["Jahr","Einzahlungen","Auszahlungen"],ins.map((x,j)=>[j+1,E(x*scale),E(outs[j]*scale)]));return {scale,rest,cash,tbl}}
add("zielwert",2,"Investitionsgrenze für einen Zielkapitalwert","Blatt b, S. 1 | Kap. 2 Kapitalwert · PDF-S. 5–20","Stelle die Kapitalwertformel nach der Anschaffungsauszahlung um. Der geforderte Mehrwert bleibt als Abstand zum Barwert der Rückflüsse erhalten.",s=>{
 const {scale,rest,cash,tbl}=seven(s),goal=25000*scale,b=pv(cash,.08);return q(`Alle Zahlungen erfolgen am Jahresende. In Jahr 7 kommen ${E(rest)} Verkaufserlös hinzu. Bei 8 % Zins soll ein Kapitalwert von ${E(goal)} bleiben.`,[
 N("Wie hoch ist der gesamte Rückfluss in Jahr 7?",cash[6],"€",`Einzahlungen − Auszahlungen + Restwert = ${E(cash[6])}.`,"Der Verkaufserlös steht zusätzlich zur laufenden Einzahlung zur Verfügung."),
 N("Was ist die Summe aller abgezinsten Rückflüsse?",b,"€",`Σ [(Eₜ − Aₜ) / 1,08ᵗ] + ${E(rest)} / 1,08⁷ = ${E(b)}.`,"Bilde für jede Tabellenzeile den Überschuss und verwende die jeweilige Jahreszahl als Exponenten."),
 N("Wie hoch darf die Anschaffung höchstens sein?",b-goal,"€",`${E(b)} − ${E(goal)} = ${E(b-goal)}.`,"Ziehe den geforderten Kapitalwert von der Barwertsumme ab.")],tbl,T(["Jahr","Rückfluss inkl. Restwert","Barwert"],cash.map((c,j)=>[j+1,E(c),E(c/1.08**(j+1))])));});
add("irr",2,"Internen Zinsfuß eingrenzen","Blatt c, S. 1 | Kap. 2 Interner Zinsfuß · PDF-S. 5–11 | Lösung 28.04. b","Suche zwei Probezinsen, deren Kapitalwerte verschiedene Vorzeichen haben. Interpoliere dazwischen. Die Kapitalwertfunktion ist gekrümmt, daher ist die Interpolation eine Näherung.",s=>{
 const {scale,rest,cash,tbl}=seven(s),k=336428*scale,a=pv(cash,.10)-k,b=pv(cash,.11)-k,rate=10+a/(a-b);
 return q(`Die Anlage kostet ${E(k)} und erzielt im siebten Jahr zusätzlich ${E(rest)} Restwert. Nutze 10 % und 11 % als Probezinsen.`,[
 N("Wie groß ist der Kapitalwert bei 10 %?",a,"€",`Summe der diskontierten Rückflüsse ${E(pv(cash,.10))} − ${E(k)} = ${E(a)}.`,"Berücksichtige den Verkaufserlös in Jahr 7."),
 N("Wie groß ist der Kapitalwert bei 11 %?",b,"€",`${E(pv(cash,.11))} − ${E(k)} = ${E(b)}.`,"Beim höheren Zins haben die Rückflüsse einen geringeren Barwert."),
 N("Welchen internen Zinsfuß liefert lineare Interpolation?",rate,"%",`10 + ${f(a)} ÷ (${f(a)} − (${f(b)})) × (11 − 10) ≈ ${f(rate,4)} %.`,"Starte beim unteren Zins und gehe den Anteil des Wegs bis zum Nulldurchgang.",.012),
 P("Welche Aussage gilt für diese normale Investition bei 8 % Mindestzins?",["Sie übertrifft die Mindestverzinsung.","Sie unterschreitet die Mindestverzinsung."],0,"Die interne Rendite liegt über 8 %. Beim Mindestzins verbleibt ein positiver Kapitalwert.","Vergleiche internen Zinsfuß und Kalkulationszins.")],tbl);});
add("annuitaet",2,"Kapitalwert in Jahreswert übersetzen","Kap. 2 Annuität · PDF-S. 5–10 | Lösung 19.05. a","Der Kapitalwiedergewinnungsfaktor verteilt einen Barwert auf gleichwertige nachschüssige Jahresbeträge.",s=>{
 const c=v(s,[3000,24000,8500,12000]),n=v(s,[4,3,5,6]),r=v(s,[.06,.05,.04,.08]),a=factor(r,n);
 return q(`Ein Investitionsprojekt erzielt heute ${E(c)} Kapitalwert. Die Laufzeit beträgt ${n} Jahre, der Kalkulationszins ${f(r*100)} %.`,[
 N("Wie groß ist der Annuitätenfaktor? (4 Nachkommastellen)",a,"Faktor",`${f(r)} ÷ (1 − ${f(1+r)}^(−${n})) = ${f(a,6)}.`,"Verwende den Kehrwert des Rentenbarwertfaktors.",.00006),
 N("Welchem gleichmäßigen Mehrwert pro Jahr entspricht das?",c*a,"€/Jahr",`${E(c)} × ${f(a,8)} = ${E(c*a)} pro Jahr. Rechne intern ungerundet.`,"Multipliziere den Kapitalwert mit dem genauen Annuitätenfaktor.")]);});
add("darlehen",2,"Annuität und Tilgungsplan","Blatt d, S. 1 | Kap. 3.3 · PDF-S. 10–11 | Lösung 14.07.","Die Jahresrate bleibt konstant. Zinsen entstehen auf die Restschuld am Jahresanfang. Die Differenz zwischen Rate und Zinsen ist Tilgung.",s=>{
 const k=v(s,[120000,90000,140000,80000]),r=v(s,[.04,.05,.03,.06]),n=v(s,[10,8,6,5]),a=k*factor(r,n),z=k*r,tilg=a-z;let bal=k;
 const rows=Array.from({length:n},(_,i)=>{let interest=bal*r,pay=a-interest;bal-=pay;return [i+1,E(a),E(interest),E(pay),E(Math.abs(bal)<.01?0:bal)]});
 return q(`Ein vollständig zu tilgendes Darlehen über ${E(k)} läuft ${n} Jahre bei ${f(r*100)} % p. a. Die Bank erhält am Ende jedes Jahres eine gleich hohe Rate.`,[
 N("Wie hoch ist die jährliche Annuität?",a,"€",`${E(k)} × ${f(r)} ÷ (1 − ${f(1+r)}^(−${n})) = ${E(a)}.`,"Multipliziere die Kreditsumme mit dem Annuitätenfaktor."),
 N("Wie viel Zins enthält die erste Rate?",z,"€",`${E(k)} × ${f(r*100)} % = ${E(z)}.`,"Im ersten Jahr ist die gesamte Kreditsumme offen."),
 N("Wie viel wird im ersten Jahr getilgt?",tilg,"€",`${E(a)} − ${E(z)} = ${E(tilg)}.`,"Die Rate enthält Zins und Tilgung."),
 N("Wie hoch ist der Zins im zweiten Jahr?",(k-tilg)*r,"€",`Restschuld ${E(k-tilg)} × ${f(r*100)} % = ${E((k-tilg)*r)}.`,"Verzinse nur die verbleibende Restschuld.")],null,T(["Jahr","Rate","Zins","Tilgung","Restschuld"],rows));});
add("dynaz",2,"Dynamische Amortisation","Blatt e, S. 1 | Kap. 2 dyn. Amortisation · PDF-S. 5–9 | Lösung 19.05. b","Kumuliere die abgezinsten Einzahlungen. Für eine unterjährige Näherung teile die Deckungslücke durch den abgezinsten Rückfluss im Überschreitungsjahr.",s=>{
 const scale=v(s,[1,.8,1.2,.9]),k=250000*scale,r=v(s,[.08,.06,.09,.07]),cash=[45000,50000,55000,60000,65000,70000,75000].map(c=>c*scale);let sum=0;const rows=cash.map((c,i)=>{const b=c/(1+r)**(i+1);sum+=b;return [i+1,c,b,sum]});const i=rows.findIndex(row=>row[3]>=k),prev=rows[i-1][3],az=i+(k-prev)/rows[i][2];
 return q(`Eine Fertigungsanlage kostet ${E(k)}. Der Kalkulationszins beträgt ${f(r*100)} %. Die Tabelle enthält die Nettozahlungen am Jahresende.`,[
 N("Wie groß ist der Barwert des ersten Rückflusses?",rows[0][2],"€",`${E(cash[0])} ÷ ${f(1+r)} = ${E(rows[0][2])}.`,"Zinse den ersten Überschuss genau eine Periode ab."),
 N("Am Ende welchen Jahres wird die Investition erstmals gedeckt?",i+1,"Jahr",`Nach ${i} Jahren sind ${E(prev)} gedeckt, nach ${i+1} Jahren ${E(rows[i][3])}.`,"Addiere Barwerte, bis die Anschaffung erstmals vollständig gedeckt ist."),
 N("Welche Amortisationsdauer ergibt die lineare unterjährige Näherung?",az,"Jahre",`${i} + (${E(k)} − ${E(prev)}) ÷ ${E(rows[i][2])} ≈ ${f(az)} Jahre. Bei reinen Jahresendzahlungen liegt die tatsächliche Deckung am Ende von Jahr ${i+1}.`,"Nutze den offenen Betrag nach dem letzten ungedeckten Jahr.")],T(["Jahr","Nettozahlung"],rows.map(a=>[a[0],E(a[1])])),T(["Jahr","Barwert","Kumuliert"],rows.map(a=>[a[0],E(a[2]),E(a[3])])));});
})();
