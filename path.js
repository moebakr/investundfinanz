(function(){
/* Geführter Lernpfad („Play“)
   Pro Station: ① Verstehen (Lektion) → ② Einprägen (Karteikarten der Station) → ③ Anwenden (Rechenfälle).
   Rechenfälle werden erst vorgeschlagen, wenn die Lektion gelesen ist und jede Karte der Station einmal saß.
   Alle paar Schritte werden Wiederholungen eingestreut: Fälle mit Fehlern, fällige Karten früherer Stationen,
   zweite Runden der besonders klausurrelevanten Fälle (frühestens am Folgetag). */
const F=window.F,{state,save,icon,esc,btn,link,record,day}=F;
const ST=F.STATIONS;
const lessons=()=>state.lessons||(state.lessons={});
const guide=()=>{const g=state.guide&&typeof state.guide==="object"?state.guide:(state.guide={});g.n=Number(g.n)||0;g.lastReview=Number(g.lastReview)||0;if(!g.done||typeof g.done!=="object")g.done={};if(g.cur===undefined)g.cur=null;return g};
const cs=id=>state.cards[id]||{};
/* Eine Karte gilt für den Lernpfad als „gesehen und verstanden“, wenn sie einmal gewusst wurde,
   einmal „unsicher“ war oder dreimal geübt wurde (dann kommt sie später in Wiederholungen wieder). */
const cardOk=id=>{const c=cs(id);return (c.right||0)>=1||(c.unsure||0)>=1||(c.seen||0)>=3};
const lessonDone=s=>!!lessons()[s.id];
const cardsOpen=s=>s.cards.filter(id=>!cardOk(id));
const modsOpen=s=>s.mods.filter(m=>!record(m).attempts);
const need=s=>s.w>=3?2:1;
function stage(s){if(!lessonDone(s))return "lesson";if(cardsOpen(s).length)return "cards";if(modsOpen(s).length)return "practice";return "done"}
const current=()=>ST.find(s=>stage(s)!=="done")||null;
const wins=m=>{const r=record(m);return r.weak?0:Math.min(r.wins||0,2)};
function progress(s){const l=lessonDone(s)?1:0,c=s.cards.reduce((a,id)=>a+Math.min(cs(id).box||0,2)/2,0)/(s.cards.length||1),cOk=s.cards.filter(cardOk).length/(s.cards.length||1),m=s.mods.length?s.mods.reduce((a,id)=>a+Math.min(wins(id),need(s))/need(s),0)/s.mods.length:null;
 return m==null?.3*l+.35*cOk+.35*c:.15*l+.2*cOk+.15*c+.5*m}
const mastered=s=>lessonDone(s)&&s.cards.every(id=>(cs(id).box||0)>=2)&&s.mods.every(m=>wins(m)>=need(s));
const STAGES=[["lesson","Verstehen","book"],["cards","Einprägen","cards"],["practice","Anwenden","calc"]];
function stepper(s,active){const st=stage(s),idx={lesson:0,cards:1,practice:2,done:3}[st];return `<ol class="stepper">${STAGES.map(([k,l,ic],i)=>{const done=i<idx||(i===2&&!s.mods.length&&idx>=2),cur=active?k===active:i===idx;return `<li class="${done?"done":""} ${cur?"cur":""}"><span>${done?icon("check",13):i+1}</span>${l}${i===1?` <small>${s.cards.filter(cardOk).length}/${s.cards.length}</small>`:i===2?` <small>${s.mods.length?s.mods.filter(m=>record(m).attempts).length+"/"+s.mods.length:"–"}</small>`:""}</li>`}).join("")}</ol>`}
const stars=w=>`<span class="stars" title="Klausurrelevanz">${"★".repeat(w)}${"☆".repeat(3-w)}</span>`;
const REL=["","Randthema","klausurrelevant","sehr klausurrelevant"];
const rich=t=>esc(t).replace(/\*\*(.+?)\*\*/g,"<b>$1</b>");
/* ---------- Nächster Schritt ---------- */
function review(consolidate){const now=Date.now(),started=ST.filter(lessonDone);
 const g=guide(),weak=started.flatMap(s=>s.mods).filter(m=>record(m).weak&&!(state.practice&&state.practice.id===m&&!state.practice.done)&&(consolidate||g.n-((g.failN||{})[m]??-99)>=3*Math.max(1,(g.failC||{})[m]||1)));
 if(weak.length)return {kind:"case",id:weak[0],sid:F.modStation(weak[0]).id,review:"Wiederholen"};
 const learned=ST.filter(s=>lessonDone(s)&&!cardsOpen(s).length),dueCards=learned.flatMap(s=>s.cards).filter(id=>(cs(id).box||0)<2&&(cs(id).due||0)<=now);
 if(dueCards.length>=(consolidate?1:4))return {kind:"cards",ids:dueCards.slice(0,10),review:"Mischrunde"};
 const second=ST.filter(s=>stage(s)==="done"&&s.w>=3).flatMap(s=>s.mods).filter(m=>wins(m)===1&&(consolidate||day(new Date(record(m).last||0))!==day()));
 if(second.length)return {kind:"case",id:second[0],sid:F.modStation(second[0]).id,review:"2. Runde"};
 if(consolidate){const weakCards=ST.flatMap(s=>s.cards).filter(id=>(cs(id).box||0)<2).sort((a,b)=>(cs(a).due||0)-(cs(b).due||0));if(weakCards.length)return {kind:"cards",ids:weakCards.slice(0,10),review:"Festigen"};
  const rest=[...ST].sort((a,b)=>b.w-a.w).flatMap(s=>s.mods).filter(m=>wins(m)<2);if(rest.length)return {kind:"case",id:rest[0],sid:F.modStation(rest[0]).id,review:"Extrarunde"}}
 return null}
const examDone=()=>state.results.some(r=>r.mode==="lang");
function nextStep(){const g=guide();
 if(state.practice&&!state.practice.done&&state.practice.guided)return {kind:"resume-case",id:state.practice.id,sid:(F.modStation(state.practice.id)||{}).id};
 if(state.cardSession&&!state.cardSession.done&&state.cardSession.guided)return {kind:"resume-cards",sid:state.cardSession.sid};
 const cur=current();
 if(!cur||(g.n>0&&g.n-g.lastReview>=3)){const r=review(!cur);if(r)return r}
 if(cur){const st=stage(cur);if(st==="lesson")return {kind:"lesson",sid:cur.id};if(st==="cards")return {kind:"cards",sid:cur.id,ids:cardsOpen(cur)};return {kind:"case",sid:cur.id,id:modsOpen(cur)[0]}}
 if(!examDone())return {kind:"exam"};
 return {kind:"free"}}
function describe(st){const s=st.sid?F.stationById(st.sid):null;
 switch(st.kind){case "lesson":return {eyebrow:`STATION ${s.n} VON ${ST.length}`,title:s.title,what:`Schritt 1 von 3 · Verstehen: kurze Lektion mit Formel und Beispiel (≈ ${s.min} Min.)`,s,active:"lesson"};
  case "cards":return st.review?{eyebrow:"WIEDERHOLUNG",title:st.review==="Festigen"?"Karteikarten festigen":"Mischrunde Karteikarten",what:`${st.ids.length} Karten aus Stationen, die du schon gelernt hast – verteiltes Wiederholen`,s:null}:{eyebrow:`STATION ${s.n} VON ${ST.length}`,title:s.title,what:`Schritt 2 von 3 · Einprägen: ${st.ids.length} ${st.ids.length===1?"Karteikarte":"Karteikarten"} zur Lektion`,s,active:"cards"};
  case "case":{const m=F.byId(st.id);return st.review?{eyebrow:st.review==="Wiederholen"?"WIEDERHOLEN":"FESTIGEN",title:m.title,what:st.review==="Wiederholen"?"Dieser Fall hat beim letzten Mal gehakt – jetzt mit neuen Zahlen.":st.review==="2. Runde"?"Zweite Runde mit neuen Zahlen – so sitzt es in der Klausur.":"Zusätzliche Runde zum Festigen.",s:F.modStation(st.id),active:"practice"}:{eyebrow:`STATION ${s.n} VON ${ST.length}`,title:s.title,what:`Schritt 3 von 3 · Anwenden: Rechenfall „${m.title}“`,s,active:"practice"}}
  case "resume-case":return {eyebrow:"WEITERMACHEN",title:F.byId(st.id).title,what:"Deine angefangene Übung ist gespeichert.",s:st.sid?F.stationById(st.sid):null,active:"practice"};
  case "resume-cards":return {eyebrow:"WEITERMACHEN",title:"Karteikarten-Runde",what:"Deine angefangene Runde ist gespeichert.",s:st.sid?F.stationById(st.sid):null,active:"cards"};
  case "exam":return {eyebrow:"ALLE STATIONEN GESCHAFFT",title:"Prüfungssimulation",what:"90 Minuten, 90 Punkte, ohne Hilfen – zeig, was du kannst.",s:null};
  default:return {eyebrow:"ALLES GESCHAFFT",title:"Freies Üben",what:"Du hast den ganzen Pfad durchlaufen. Wiederhole, was du willst.",s:null}}}
function go(){const st=nextStep(),g=guide();
 if(st.kind==="resume-case"){location.hash="aufgabe";return}
 if(st.kind==="resume-cards"){location.hash="karten/lernen";return}
 g.cur={kind:st.kind,sid:st.sid||null,review:st.review||null,id:st.id||null};save();
 if(st.kind==="lesson"){if(location.hash==="#lektion/"+st.sid)F.render(true);else location.hash="lektion/"+st.sid;return}
 if(st.kind==="cards"){F.cardStartIds(st.ids,{guided:true,sid:st.sid||null,review:st.review||null});return}
 if(st.kind==="case"){if(state.practice&&(state.practice.done||!state.practice.guided))state.practice=null;F.start(st.id);if(state.practice){state.practice.guided=true;state.practice.review=st.review||null;save()}return}
 if(st.kind==="exam"){location.hash="pruefung";return}
 location.hash="pfad"}
/* Nach jedem abgeschlossenen Schritt: zählen, Station ggf. feiern */
function stepDone(kind,sid,isReview){const g=guide();g.n++;if(isReview)g.lastReview=g.n;if(kind==="case"&&state.practice){const pid=state.practice.id;g.failN=g.failN||{};g.failC=g.failC||{};if(record(pid).weak){g.failN[pid]=g.n;g.failC[pid]=(g.failC[pid]||0)+1}else delete g.failC[pid]}
 if(sid){const l=F.dl();l.st=l.st||[];if(!l.st.includes(sid))l.st.push(sid);const s=F.stationById(sid);
  if(s&&stage(s)==="done"&&!g.done[sid]){g.done[sid]=Date.now();F.gain(20);setTimeout(()=>{F.confetti(90);F.toast(`${icon("flag",18)}<div><b>Station ${s.n} geschafft! +20 XP</b><span>${esc(s.title)} – verstanden, eingeprägt, angewendet.</span></div>`,"gold",5200)},500)}}
 save();F.afterActivity()}
/* ---------- Lektion ---------- */
let reveal={};
function lessonPage(id){const s=F.stationById(id);if(!s)return mapPage();const rv=reveal[id]??1,steps=s.ex.steps,done=lessonDone(s),guided=guide().cur&&guide().cur.kind==="lesson"&&guide().cur.sid===id;
 return `<header class="pagehead slim">${link("pfad","Lernpfad","textlink","back")}<div class="row evenly"><span class="overline purple">STATION ${s.n} VON ${ST.length} · ${esc(F.topics[s.t].title.toUpperCase())}</span>${stars(s.w)}</div><h1>${esc(s.title)}</h1>${stepper(s,"lesson")}</header>
 <article class="lesson">
 <section class="lsec">${s.intro.map(p=>Array.isArray(p)?`<ul>${p.map(x=>`<li>${rich(x)}</li>`).join("")}</ul>`:`<p>${rich(p)}</p>`).join("")}</section>
 <section class="lsec"><h2>${icon("calc",19)} ${s.formulas.length===1?"Die Formel":"Die Formeln"}</h2>${s.formulas.map(([n,f,x])=>`<div class="fbox"><span>${esc(n)}</span><div class="formula">${esc(f).split(/ {3,}/).map(x=>`<span class="fl">${x}</span>`).join("")}</div>${x?`<small>${esc(x)}</small>`:""}</div>`).join("")}</section>
 <section class="lsec example"><h2>${icon("pen",19)} Beispiel zum Mitrechnen</h2><p class="extask">${rich(s.ex.task)}</p><p class="fine">${icon("bulb",15)} Nimm den Taschenrechner und versuch jeden Schritt selbst, bevor du ihn aufdeckst.</p>
 <ol class="exsteps">${steps.slice(0,rv).map(x=>`<li>${rich(x)}</li>`).join("")}</ol>${rv<steps.length?`<div class="actions">${btn("lesson/reveal/"+id,"Nächsten Schritt zeigen","btn soft","play")}${btn("lesson/all/"+id,"Alle zeigen","textlink")}</div>`:""}</section>
 <section class="lsec merke"><b>${icon("star",17)} Merke</b><p>${rich(s.merke)}</p></section>
 <div class="srcbox"><b>${icon("folder",15)} Ausführlich im Skript</b>${F.srcLinks(s.pdf)}</div></article>
 <div class="lessonfoot"><p>Als Nächstes: <b>${s.cards.length} Karteikarten</b>${s.mods.length?` und <b>${s.mods.length} ${s.mods.length===1?"Rechenfall":"Rechenfälle"}</b>`:""} zu dieser Station.</p><div class="actions">${btn("lesson/done/"+id,done&&!guided?"Weiterlernen":"Verstanden – weiter","btn primary big","play")}${done?link("station/"+id,"Zur Station","btn soft"):""}</div></div>`}
function lessonAction(act){const [,k,id]=act.split("/");const s=F.stationById(id);if(!s)return;
 if(k==="reveal"){reveal[id]=(reveal[id]??1)+1;F.render();setTimeout(()=>document.querySelector(".exsteps li:last-child")?.scrollIntoView({block:"nearest",behavior:"smooth"}),30);return}
 if(k==="all"){reveal[id]=s.ex.steps.length;F.render();return}
 if(k==="done"){const first=!lessonDone(s);if(first){lessons()[id]=Date.now();F.gain(5);F.credit(s.min);F.touch()}const g=guide(),wasGuided=g.cur&&g.cur.kind==="lesson"&&g.cur.sid===id;if(first||wasGuided)stepDone("lesson",id,false);g.cur=null;save();go()}}
/* ---------- Lernpfad-Karte ---------- */
function stationRow(s){const st=stage(s),cur=current(),isCur=cur&&cur.id===s.id,p=Math.round(progress(s)*100),m=mastered(s);
 return `<a class="srow ${st==="done"?"done":""} ${isCur?"cur":""} ${m?"mastered":""}" href="#station/${s.id}"><span class="snum">${st==="done"?icon("check",15):s.n}</span><div><b>${esc(s.title)}</b><small>${esc(s.sub)} · ${s.cards.length} Karten${s.mods.length?` · ${s.mods.length} ${s.mods.length===1?"Fall":"Fälle"}`:""}</small><i class="minibar"><i style="width:${p}%"></i></i></div>${stars(s.w)}${isCur?`<span class="status new">Jetzt dran</span>`:m?`<span class="status good">Sicher</span>`:st==="done"?`<span class="status good">Durchlaufen</span>`:""}${icon("chev",16)}</a>`}
function mapPage(){const done=ST.filter(s=>stage(s)==="done").length,cur=current(),mix=F.pathMix();
 return `<header class="pagehead"><span class="overline purple">DEIN LERNPFAD</span><h1>${done} von ${ST.length} Stationen.</h1><p>Der Pfad folgt der Gliederung deines Skripts. Jede Station hat drei Schritte: <b>Verstehen</b> (Lektion), <b>Einprägen</b> (Karteikarten), <b>Anwenden</b> (Rechenfälle). Rechenfälle kommen erst, wenn du die Grundlagen der Station kennst.</p></header>
 <section class="panel pathhead"><div class="howsteps">${STAGES.map(([k,l,ic],i)=>`<div>${icon(ic,22)}<b>${i+1}. ${l}</b><small>${["Kurze Lektion mit Formel und Beispiel","Die Karteikarten genau dieser Station","Die passenden Rechenfälle"][i]}</small></div>`).join(`<span class="arrow">${icon("chev",18)}</span>`)}</div>
 <div class="actions">${btn("guide/go",cur?`Weiter mit Station ${cur.n}`:"Weiterlernen","btn primary big","play")}</div>
 <p class="fine">${icon("info",15)} ★★★ = sehr klausurrelevant (diese Fälle übst du zweimal). Einschätzung nach den Aufgabenblättern und Lösungen deines Semesters: Dort wurde vor allem Zeitwert, statische und dynamische Investitionsrechnung und Darlehen gerechnet. Dein Pfad besteht zu etwa ${mix.theory} % aus Theorie und zu ${mix.practice} % aus Rechnen.</p></section>
 ${F.topics.map(t=>{const list=ST.filter(s=>s.t===t.id);return `<h2 class="sectionh"><span class="iconchip" style="--tint:${t.tint}">${icon(t.icon,18)}</span> ${esc(t.title)}</h2><div class="stationlist">${list.map(stationRow).join("")}</div>`}).join("")}`}
/* ---------- Stationsseite ---------- */
function stationPage(id){const s=F.stationById(id);if(!s)return mapPage();const st=stage(s),open=cardsOpen(s);
 return `<header class="pagehead slim">${link("pfad","Lernpfad","textlink","back")}<div class="row evenly"><span class="overline purple">STATION ${s.n} VON ${ST.length} · ${esc(F.topics[s.t].title.toUpperCase())}</span>${stars(s.w)}</div><h1>${esc(s.title)}</h1><p>${esc(s.sub)} · ${REL[s.w]}</p>${stepper(s)}</header>
 <div class="stationsteps">
 <section class="panel sstep ${lessonDone(s)?"done":""}"><span class="sstepnum">${lessonDone(s)?icon("check",16):1}</span><div><h2>Verstehen</h2><p>Lektion mit Erklärung, ${s.formulas.length===1?"Formel":"Formeln"} und Beispiel zum Mitrechnen (≈ ${s.min} Min.).</p>${link("lektion/"+s.id,lessonDone(s)?"Lektion nochmal lesen":"Lektion lesen","btn "+(st==="lesson"?"primary":"soft"),"book")}</div></section>
 <section class="panel sstep ${!open.length?"done":""}"><span class="sstepnum">${!open.length?icon("check",16):2}</span><div><h2>Einprägen</h2><p>${s.cards.length} Karteikarten · ${s.cards.length-open.length} schon gesehen · ${s.cards.filter(c=>(cs(c).box||0)>=2).length} sicher.</p>${btn("cards/station/"+s.id,"Karten dieser Station üben","btn "+(st==="cards"?"primary":"soft"),"cards")}</div></section>
 <section class="panel sstep ${s.mods.length&&!modsOpen(s).length?"done":""}"><span class="sstepnum">${s.mods.length&&!modsOpen(s).length?icon("check",16):3}</span><div><h2>Anwenden</h2>${s.mods.length?`<p>${s.w>=3?"Sehr klausurrelevant: jeden Fall zweimal mit verschiedenen Zahlen lösen.":"Jeden Fall einmal eigenständig lösen."}</p><div class="smods">${s.mods.map(m=>{const r=record(m),mm=F.byId(m);return `<button class="smod" data-act="start/${m}"><b>${esc(mm.title)}</b><small>${r.weak?"Wiederholen":wins(m)>=need(s)?"Sicher":r.attempts?`${wins(m)}/${need(s)} gelöst`:"Noch offen"}</small>${icon("play",14)}</button>`}).join("")}</div>${st==="lesson"||st==="cards"?`<p class="fine">${icon("info",15)} Tipp: Erst Lektion und Karten – dann fällt das Rechnen leicht.</p>`:""}`:`<p>Diese Station ist reine Theorie – die Karteikarten sind hier dein Training.</p>`}</div></section></div>
 <div class="srcbox panel"><b>${icon("folder",15)} Im Skript</b>${F.srcLinks(s.pdf)}</div>`}
/* ---------- Kennzahlen für Plan und Startseite ---------- */
function pathStats(){return {done:ST.filter(s=>stage(s)==="done").length,total:ST.length,mastered:ST.filter(mastered).length,lessons:ST.filter(lessonDone).length}}
function readiness(){const tw=ST.reduce((a,s)=>a+s.w,0),p=ST.reduce((a,s)=>a+s.w*progress(s),0)/tw,e=Math.max(0,...state.results.map(x=>x.earned/x.points*(x.mode==="lang"?1:.7)));return .9*p+.1*e}
function action(act){if(act==="guide/go"){go();return true}if(act.startsWith("lesson/")){lessonAction(act);return true}return false}
Object.assign(F,{guideGo:go,guideNext:nextStep,guideDescribe:describe,guideStepDone:stepDone,guideAction:action,stationStage:stage,stationProgress:progress,stationMastered:mastered,stationLessonDone:lessonDone,stationCardsOpen:cardsOpen,stationModsOpen:modsOpen,cardOk,currentStation:current,stationNeed:need,lessonPage,pathMapPage:mapPage,stationPage,stepper,pathStats,readiness,stars});
})();
