(function(){
const F=window.F,{state,save,byId,seed,icon,esc,btn,link,tabl,field,correct,answer,formatVal,log,record}=F;
const pathTo=h=>{if(location.hash==="#"+h)F.render(true);else location.hash=h};
function start(id,sourceSeed=null){
 const m=byId(id);if(!m)return;
 if(state.practice&&!state.practice.done&&state.practice.id===id&&sourceSeed===null){pathTo("aufgabe");return}
 if(state.practice&&!state.practice.done&&state.practice.id!==id&&!confirm("Die laufende Übung durch diesen neuen Fall ersetzen? Dein bisher abgeschlossener Lernfortschritt bleibt gespeichert."))return;
 const variant=sourceSeed??seed(id);state.practice={id,variant,index:0,parts:[],done:false,started:Date.now()};save();pathTo("aufgabe");
}
function part(s,i){return s.parts[i]||(s.parts[i]={value:"",mistakes:0,hint:false,revealed:false,ok:false,feedback:""})}
const praise=["Richtig gerechnet","Genau so","Sauber gelöst","Treffer","Perfekt"];
function practice(){
 const s=state.practice;if(!s)return F.empty("Noch keine Runde gestartet","Wähle einen Fall aus dem Rechentraining oder starte deinen Tagesplan.","home","Zum Tagesplan","calc");
 const m=byId(s.id);if(!m){state.practice=null;save();return F.empty("Fall nicht gefunden","Wähle einen anderen Fall.","training","Rechentraining","calc")}
 const a=m.build(s.variant),st=a.steps[s.index],t=F.topics[m.topic];if(s.done)return result(s,m,a);
 const p=part(s,s.index),finished=p.ok||p.revealed,firstTry=p.ok&&!p.mistakes&&!p.hint,sta=F.modStation(m.id),unread=sta&&!F.stationLessonDone(sta);
 return `<header class="pagehead slim">${s.guided?link("home","Startseite","textlink","back"):link("einheit/"+m.id,"Zur Fallübersicht","textlink","back")}${s.guided&&sta?`<p class="guidectx">${icon("path",15)} Lernpfad · ${s.review?esc(s.review)+" · ":""}Station ${sta.n}: ${esc(sta.title)}</p>`:""}<h1>${esc(m.title)}</h1><p>${esc(t.title)} · Geführte Übung${state.combo>=2?` · <span class="combo">${icon("flame",15)} ${state.combo}er-Serie</span>`:""}</p></header>${unread?`<div class="banner soft">${icon("book",18)}<span>Diese Station hast du noch nicht gelernt. Lies kurz die Lektion – dann fällt der Fall viel leichter.</span>${link("lektion/"+sta.id,"Lektion lesen","btn soft")}</div>`:""}<div class="workgrid"><article class="panel taskpanel"><div class="row evenly"><span class="overline purple">RECHENSCHRITT ${s.index+1} VON ${a.steps.length}</span>${icon("pen")}</div><div class="segments">${a.steps.map((_,i)=>`<i class="${i<s.index||finished&&i===s.index?"filled":i===s.index?"current":""}"></i>`).join("")}</div><div class="case"><b>Ausgangslage</b><p>${esc(a.context)}</p>${tabl(a.table)}</div><h2 id="step-title">${esc(st.label)}</h2>${field(st,p.value,"practice-answer",s.variant,s.index,finished)}${!st.options?'<small class="entrytip">Ergebnis auf zwei Nachkommastellen runden, sofern die Aufgabe keine andere Genauigkeit nennt. Zwischenwerte ungerundet weiterverwenden.</small>':""}<div id="field-note" class="fieldnote" role="status"></div>
 ${p.feedback==="wrong"&&!finished?`<div class="feedback warn" role="status"><b>Noch ein Versuch</b><p>${esc(st.hint)}</p></div>`:""}
 ${p.hint&&!finished?`<div class="feedback note"><b>Ansatz</b><p>${esc(st.hint)}</p></div>`:""}
 ${finished?`<div class="feedback ${p.ok?"good":"note"} pop" role="status"><b>${icon(p.ok?"check":"bulb",17)} ${p.ok?(firstTry?praise[(s.index+s.variant)%praise.length]+" · +5 XP":"Richtig – mit Unterstützung"):"Musterlösung"} · ${esc(answer(st))}</b><p>${esc(st.formula)}</p></div><div class="actions">${btn("nextstep",s.index+1===a.steps.length?"Runde auswerten":"Nächster Schritt","btn primary")}</div>`:
 `<div class="actions">${btn("checkstep","Antwort prüfen","btn primary","check")}${!p.hint?btn("hint","Hinweis","btn soft","bulb"):""}${p.hint||p.mistakes?btn("reveal","Lösung ansehen","textlink"):""}</div>`}</article>
 <aside class="panel notebox">${sta?`<h3>${icon("calc",17)} Die Formel${sta.formulas.length>1?"n":""}</h3>${sta.formulas.map(([n,fx])=>`<div class="fmini"><span>${esc(n)}</span><code>${esc(fx).split(/ {3,}/).map(x=>`<span class="fl">${x}</span>`).join("")}</code></div>`).join("")}${link("lektion/"+sta.id,"Lektion mit Beispiel öffnen","textlink","book")}`:""}<h3 class="mt">Dein Rechenweg</h3><p>${esc(m.method)}</p><details><summary>Im Skript nachschlagen</summary>${F.srcLinks(m.source)}</details><div class="saved">${icon("save",15)} Automatisch gespeichert</div></aside></div>`;
}
function result(s,m,a){const r=record(m.id),own=s.parts.filter(p=>p.ok&&!p.hint&&!p.mistakes&&!p.revealed).length,pr=Math.round((F.dayProgress()||0)*100);
 const nextBtn=btn("guide/go","Weiter im Lernpfad","btn primary big","play");
 return `<header class="pagehead"><span class="overline purple">RUNDENAUSWERTUNG</span><h1>${s.clean?"Eigenständig gelöst.":"Runde abgeschlossen."}</h1><p>${esc(m.title)}</p></header><section class="panel resultpanel ${s.clean?"won":""}"><div class="summarynumbers"><div><strong>+${s.points}</strong><span>XP verdient</span></div><div><strong>${own}/${a.steps.length}</strong><span>ohne Hilfe</span></div><div><strong>${pr} %</strong><span>Tagesziel</span></div></div><p>${s.clean?(F.mastered(m.id)?"Du hast zwei Varianten eigenständig gelöst. Der Fall ist jetzt <b>sicher</b>.":"Super! Eine zweite eigenständig gelöste Variante – am besten an einem anderen Tag – macht diesen Fall sicher."):"Kein Problem: Genau so lernt man. Der Fall kommt im Lernpfad bald mit neuen Zahlen wieder – dann sitzt er. Schau dir vorher gern den Lösungsweg unten an."}</p><div class="actions">${nextBtn}${btn("start/"+m.id,"Neue Variante","btn soft","review")}</div></section><h2 class="sectionh">Dein Lösungsweg</h2>${a.steps.map((st,i)=>`<div class="panel resultrow"><span class="overline">SCHRITT ${i+1}</span><h3>${esc(st.label)}</h3><p>${esc(st.formula)}</p><small>${s.parts[i].revealed?"Lösung angesehen":s.parts[i].hint||s.parts[i].mistakes?"Mit Unterstützung":"Eigenständig"}</small></div>`).join("")}${a.solutionTable?`<section class="panel"><h3>Vollständige Rechentabelle</h3>${tabl(a.solutionTable)}</section>`:""}`;}
function action(act){const [k,id]=act.split("/");if(k==="start"||k==="original"){start(id,k==="original"?0:null);return true}
 const s=state.practice;if(!s||s.done||!["checkstep","hint","reveal","nextstep"].includes(k))return false;
 const a=byId(s.id).build(s.variant),st=a.steps[s.index],p=part(s,s.index);
 if(k==="checkstep"){
  if(p.ok||p.revealed)return true;
  if(p.value===""||p.value==null||!st.options&&!Number.isFinite(F.parseNum(p.value))){document.querySelector("#field-note").textContent=st.options?"Wähle zuerst eine Antwort.":"Gib eine Zahl ein, zum Beispiel −125,50.";return true}
  if(correct(st,p.value)){p.ok=true;p.feedback="right";F.combo(!p.mistakes&&!p.hint)}else{p.mistakes++;p.feedback="wrong";F.combo(false)}
 }else if(k==="hint"){p.hint=true}else if(k==="reveal"){p.revealed=true;F.combo(false)}
 else{if(!p.ok&&!p.revealed)return true;if(s.index+1<a.steps.length){s.index++}else{
 s.done=true;const cleanCount=s.parts.filter(p=>p.ok&&!p.hint&&!p.mistakes&&!p.revealed).length;s.clean=cleanCount===a.steps.length;s.points=cleanCount*5+(s.clean?10:0)+2;save();log(s.id,s.variant,s.clean,s.points);if(s.guided&&F.guideStepDone)F.guideStepDone("case",(F.modStation(s.id)||{}).id,!!s.review);if(s.clean)F.confetti(s.clean&&F.mastered(s.id)?110:50);
 }}
 save();F.render(k==="nextstep");if(k==="checkstep"&&p.ok)setTimeout(()=>document.querySelector('[data-act="nextstep"]')?.focus(),30);return true;
}
F.practiceInput=(name,value)=>{if(name!=="practice-answer"||!state.practice||state.practice.done)return;part(state.practice,state.practice.index).value=value;save()};
Object.assign(F,{practice,practiceAction:action,start});
})();
