(function(){
const topics=[
 ["Grundlagen","Zahlungsströme und Zeitwert","Ein- und Auszahlungen zeitlich einordnen und auf einen gemeinsamen Stichtag bringen.","sprout","#e9e1fa"],
 ["Statische Verfahren","Maschinen wirtschaftlich vergleichen","Kosten, Gewinn, Rentabilität und Rückfluss für ein typisches Jahr vergleichen.","layers","#d9eee8"],
 ["Dynamische Verfahren","Mit Zahlungsreihen entscheiden","Kapitalwert, internen Zinsfuß, Annuität und Amortisationszeit herleiten.","trend","#ffe2c9"],
 ["Investieren unter Unsicherheit","Risiken einschätzen","Szenarien durchrechnen, Wahrscheinlichkeiten gewichten und Entscheidungen begründen.","branch","#e1e9fb"],
 ["Finanzierungsformen","Kapital beschaffen und freisetzen","Eigen-, Fremd- und Innenfinanzierung anhand konkreter Geschäftsvorfälle unterscheiden.","wallet","#f7dfec"],
 ["Finanzanalyse","Liquidität und Kapitalstruktur","Zahlungsfähigkeit beurteilen, Bilanzpositionen verknüpfen und den Leverage-Effekt berechnen.","chart","#e7e9ca"]
].map(([title,subtitle,desc,icon,tint],id)=>({id,title,subtitle,desc,icon,tint}));
const de=(n,d=2)=>Number(n).toLocaleString("de-DE",{maximumFractionDigits:d});
const eur=n=>de(n)+" €";
const num=(label,answer,unit,formula,hint,tol=.015)=>({label,answer,unit,formula,hint,tol});
const pick=(label,options,answer,formula,hint)=>({label,options,answer,formula,hint});
const table=(heads,rows)=>({heads,rows});
const modules=[];
function add(id,topic,title,source,method,build){modules.push({id,topic,title,source,method,build})}
const round=n=>Math.round((n+Number.EPSILON)*100)/100;
const factor=(r,n)=>r/(1-(1+r)**-n);
const pv=(cash,r)=>cash.reduce((a,c,i)=>a+c/(1+r)**(i+1),0);
const v=(seed,list)=>list[((seed%list.length)+list.length)%list.length];
const q=(context,steps,tbl,solutionTable)=>({context,steps,table:tbl,solutionTable});
window.F={topics,modules,add,num,pick,table,de,eur,round,factor,pv,v,q};
})();
