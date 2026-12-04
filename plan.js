(function(){
/* Dynamischer Tagesplan auf Basis des Lernpfads
   – Offene Arbeit = Lernpfad (Lektionen, Karten, erste Rechenrunde) + Festigen (zweite Runden ★★★, Karten bis Fach 2) + Prüfungssimulation.
   – Beim ersten Öffnen eines Tages wird die offene Arbeit (in geschätzten Minuten) auf die verbleibenden Lerntage verteilt.
   – Erledigtes wird als Lernminuten gutgeschrieben; das Tagesziel steht für den Tag fest. */
const F=window.F,{state,save,modules,icon,esc,btn,link,dl,day,record}=F;
const ST=F.STATIONS,CARD_NEW=.6,CARD_REV=.35,EXAM_MIN={kurz:20,lang:90},EXAM_NAME={kurz:"Kurztest (20 Min.)",lang:"Prüfungssimulation (90 Min.)"};
const stepCache={};const steps=id=>stepCache[id]??(stepCache[id]=F.byId(id).build(0).steps.length);
const roundMin=id=>1.5+2*steps(id);
const pd=s=>{const [y,m,d]=String(s).split("-").map(Number);return new Date(y,(m||1)-1,d||1)};
const plus=(d,n)=>{const x=new Date(d);x.setDate(x.getDate()+n);return x};
const examDay=()=>pd(state.settings.examDate);
const daysToExam=()=>Math.round((examDay()-pd(day()))/86400000);
function studyDays(){const out=[];let d=pd(day());const end=examDay();let guard=0;while(d<end&&guard++<400){out.push(day(d));d=plus(d,1)}return out}
const examDone=()=>state.results.some(r=>r.mode==="lang");
function schedule(days=studyDays()){return !days.length||examDone()?{}:{lang:days[days.length-1]}}
function workLeft(){let first=0,cons=0;
 for(const s of ST){if(!F.stationLessonDone(s))first+=s.min;
  for(const id of s.cards){const c=state.cards[id]||{};if(!F.cardOk(id)){first+=CARD_NEW;cons+=CARD_REV}else cons+=Math.max(0,2-Math.min(2,c.box||0))*CARD_REV}
  for(const m of s.mods){const r=record(m),w=r.weak?0:Math.min(r.wins||0,2),N=F.stationNeed(s),rm=roundMin(m);if(!r.attempts){first+=rm;cons+=(N-1)*rm}else cons+=Math.max(0,N-w)*rm}}
 const exam=examDone()?0:EXAM_MIN.lang;return {first,cons,exam,total:first+cons+exam}}
function pathMix(){let th=0,pr=0;for(const s of ST){th+=s.min+s.cards.length*(CARD_NEW+CARD_REV);pr+=s.mods.reduce((a,m)=>a+roundMin(m)*F.stationNeed(s),0)}const t=Math.round(th/(th+pr)*100);return {theory:t,practice:100-t}}
function snapshot(){const days=studyDays(),n=days.length,w=workLeft(),now=new Date(),h=now.getHours()+now.getMinutes()/60,w0=n>1?Math.min(1,Math.max(.4,(23-h)/5)):1;
 const target=n===1?w.total:n>1?(w.total-w.exam)*w0/(w0+n-1):0;
 return {v:2,exam:state.settings.examDate,n,W:Math.round(w.total),target:Math.round(target),examToday:n===1&&w.exam>0,late:w0<1,created:Date.now()}}
function todayPlan(){const d=day();let s=state.plan[d];if(!s||s.v!==2||s.exam!==state.settings.examDate){s=state.plan[d]=snapshot();save()}return s}
function credit(min){const l=dl();l.min=Math.round(((l.min||0)+min)*10)/10}
function progress(d=day()){const s=d===day()?todayPlan():state.plan[d];if(!s)return null;const l=state.daylog[d]||{};
 if(s.v===2)return s.target>0?Math.min(1,(l.min||0)/s.target):(s.n?1:0);
 const tot=s.minutes||1;return Math.min(1,((l.rounds||0)*7.4+(l.cards||0)*.4)/tot)}
const leftToday=()=>{const s=todayPlan();return Math.max(0,s.target-(dl().min||0))};
function checkGoal(){if(daysToExam()<=0)return;const s=todayPlan(),l=dl();if(!l.goal&&s.target>0&&(l.min||0)>=s.target){l.goal=true;F.gain(50);save();setTimeout(()=>{F.confetti(150);F.toast(`${icon("trophy",20)}<div><b>Tagesziel erreicht! +50 XP</b><span>Alles, was du heute noch machst, entlastet die nächsten Tage.</span></div>`,"gold",6000)},300)}}
/* Welche Stationen schafft man heute voraussichtlich? (Pfad vorwärts simulieren, ~20 % Zeit für Wiederholungen) */
function todayStations(){const l=dl();let budget=leftToday()*.8;const done=(l.st||[]).map(F.stationById).filter(Boolean),next=[];
 for(const s of ST){if(F.stationStage(s)==="done")continue;if(budget<=0&&next.length)break;budget-=(F.stationLessonDone(s)?0:s.min)+F.stationCardsOpen(s).length*CARD_NEW+F.stationModsOpen(s).reduce((a,m)=>a+roundMin(m),0);next.push(s)}
 return {done,next}}
const fmtMin=m=>{m=Math.round(m);if(m<=0)return "0 Min.";if(m<60)return `${m} Min.`;const h=Math.floor(m/60),r=m%60;return r?`${h} Std. ${r} Min.`:`${h} Std.`};
const fmtShort=m=>{m=Math.max(0,Math.round(m));return m<60?m+" Min.":Math.floor(m/60)+":"+String(m%60).padStart(2,"0")+" h"};
const plural=(n,one,many)=>n+" "+(n===1?one:many);
const longDate=d=>d.toLocaleDateString("de-DE",{weekday:"long",day:"numeric",month:"long"});
const shortDow=d=>d.toLocaleDateString("de-DE",{weekday:"short"}).replace(".","");
/* Zeitleiste bis zur Klausur */
function timeline(compact=false){const today=day(),ex=examDay(),keys=Object.keys(state.plan).sort();let start=keys.length?pd(keys[0]):pd(today);if(start>pd(today))start=pd(today);if((pd(today)-start)/86400000>6)start=plus(pd(today),-6);
 const sched=schedule(),n=studyDays().length,s=todayPlan(),w=workLeft(),future=n>1?Math.max(0,w.total-w.exam-leftToday())/(n-1):0;
 const cells=[];let d=new Date(start),guard=0;while(d<=ex&&guard++<30){const k=day(d),isToday=k===today,isExam=d.getTime()===ex.getTime(),past=d<pd(today);let cls="",inner="",label="";
  if(isExam){cls="examday";inner=icon("cap",18);label="Klausur"}
  else if(past){const p=state.plan[k],lg=state.daylog[k];if(p){const pr=progress(k)||0;cls=lg&&lg.goal?"hit":pr>0?"part":"miss";inner=lg&&lg.goal?icon("check",16):`${Math.round(pr*100)}%`;label=lg&&lg.goal?"Ziel ✓":pr>0?"teilweise":"Pause"}else{cls="miss";inner="–";label="Pause"}}
  else if(isToday){const pr=progress(k)||0;cls="today";inner=`<span class="ring mini" style="--value:${Math.round(pr*100)}%"><b>${Math.round(pr*100)}<small>%</small></b></span>`;label=fmtShort(s.target)}
  else{cls="future";inner=String(d.getDate());label="≈ "+fmtShort(future+(sched.lang===k?EXAM_MIN.lang:0))}
  const exs=Object.keys(sched).filter(x=>sched[x]===k);
  cells.push(`<div class="tday ${cls}"><span class="tdow">${isToday?"Heute":shortDow(d)}</span><b>${inner}</b>${compact?"":`<small>${esc(label)}</small>`}${exs.length?`<em title="${exs.map(x=>EXAM_NAME[x]).join(", ")}">${icon("exam",12)}90</em>`:""}</div>`);d=plus(d,1)}
 return `<div class="timeline">${cells.join("")}</div>`}
function greeting(){const h=new Date().getHours();return h<11?"Guten Morgen":h<17?"Hallo":"Guten Abend"}
function statusLine(){const s=todayPlan(),l=dl(),pr=progress()||0,yesterday=day(plus(new Date(),-1)),yp=state.plan[yesterday],yl=state.daylog[yesterday];
 if(l.goal)return "Tagesziel geschafft – richtig stark! Alles, was du jetzt noch machst, macht die nächsten Tage leichter.";
 if(s.n===1)return "Letzter Lerntag vor der Klausur. Schließ die letzten Lücken, mach die Prüfungssimulation – und geh heute früh schlafen.";
 if(yp&&yl&&!yl.goal&&pr<.1)return "Gestern ist etwas liegen geblieben – kein Stress. Dein Plan hat den Rest schon auf die verbleibenden Tage verteilt.";
 if(s.late&&pr<.1)return "Du startest heute erst am Abend – deshalb ist dein Tagesziel etwas kleiner. Der Rest verteilt sich auf die kommenden Tage.";
 if(pr>=.75)return "Fast geschafft! Nur noch ein kleines Stück bis zum Tagesziel.";
 if(pr>=.5)return "Mehr als die Hälfte von heute ist erledigt. Bleib dran!";
 if(pr>0)return "Guter Start! Ein Schritt nach dem anderen – du kommst voran.";
 return "Drück einfach auf „Weiterlernen“ – die App führt dich Schritt für Schritt: erst verstehen, dann einprägen, dann rechnen.";}
/* Lernplan-Seite */
function page(){const dte=daysToExam(),s=todayPlan(),l=dl(),w=workLeft(),sched=schedule(),n=studyDays().length,ps=F.pathStats(),ts=todayStations(),pr=progress()||0;
 const examTxt=examDay().toLocaleDateString("de-DE",{weekday:"long",day:"numeric",month:"long",year:"numeric"});
 return `<header class="pagehead"><span class="overline purple">DEIN WEG ZUR KLAUSUR</span><h1>${dte>0?`Noch ${dte} ${dte===1?"Tag":"Tage"}.`:dte===0?"Heute ist Prüfungstag.":"Die Klausur liegt hinter dir."}</h1><p>Klausur am ${esc(examTxt)} · 90 Minuten · 90 Punkte. ${n?`Dir bleiben ${n} ${n===1?"Lerntag":"Lerntage"} (der Prüfungstag selbst zählt nicht mit).`:""}</p></header>
 <section class="panel">${timeline()}<div class="legend"><span><i class="hit"></i>Ziel erreicht</span><span><i class="part"></i>teilweise</span><span><i class="today"></i>heute</span><span><i class="future"></i>geplant</span><span>${icon("exam",13)} Prüfungssimulation</span></div></section>
 <div class="twocol"><section class="panel"><h2>Was noch vor dir liegt</h2><ul class="worklist"><li>${icon("path",18)}<span><b>Lernpfad: ${ps.total-ps.done} von ${ps.total} Stationen offen</b><small>Lektionen, Karten und erste Rechenrunde · ≈ ${fmtMin(w.first)}</small></span></li><li>${icon("review",18)}<span><b>Festigen</b><small>Zweite Runde der ★★★-Fälle, Karten bis Fach 2 · ≈ ${fmtMin(w.cons)}</small></span></li><li>${icon("exam",18)}<span><b>${sched.lang?"Prüfungssimulation (90 Min.)":"Prüfungssimulation erledigt"}</b><small>${sched.lang?`Geplant am ${pd(sched.lang).toLocaleDateString("de-DE",{weekday:"long"})} – früher, sobald der Pfad durch ist`:"Weitere Versuche sind jederzeit möglich"}</small></span></li></ul><p class="total">${icon("clock",16)} Insgesamt ≈ <b>${fmtMin(w.total)}</b>${n?` · im Schnitt <b>${fmtMin(w.total/n)}</b> pro Tag`:""}</p></section>
 <section class="panel"><h2>Heute</h2><p class="sub">Tagesziel ≈ <b>${fmtMin(s.target)}</b> Lernzeit · geschafft ≈ ${fmtMin(l.min||0)}</p><div class="progressline"><i class="bar big"><i style="width:${Math.round(pr*100)}%"></i></i><b>${Math.round(pr*100)} %</b></div>${ts.next.length?`<p class="sub">Heute dran: ${ts.next.map(x=>`<b>Station ${x.n}</b>`).join(", ")}</p>`:`<p class="sub">Der Lernpfad ist durch – heute wird gefestigt.</p>`}${n>1?`<p class="fine">${icon("info",15)} Schaffst du heute dein Ziel, bleiben ab morgen ≈ ${fmtMin(Math.max(0,w.total-w.exam-leftToday())/(n-1))} pro Tag (plus Prüfungssimulation). Bleibt etwas liegen, wird es automatisch auf die restlichen Tage verteilt.</p>`:""}${btn("guide/go","Weiterlernen","btn primary","play")}</section></div>
 <h2 class="sectionh">Prüfungsreife <small class="muted">${Math.round(F.readiness()*100)} %</small></h2><div class="panel readylist">${F.topics.map(t=>{const list=ST.filter(x=>x.t===t.id),v=list.reduce((a,x)=>a+F.stationProgress(x),0)/(list.length||1);return `<a href="#pfad"><span class="iconchip" style="--tint:${t.tint}">${icon(t.icon,18)}</span><div><b>${esc(t.title)}</b><i class="bar"><i style="width:${Math.round(v*100)}%"></i></i></div><em>${Math.round(v*100)} %</em></a>`}).join("")}</div>
 <h2 class="sectionh">So funktioniert dein Plan</h2><div class="panel howto"><ol class="stepoutline"><li><b>Erst verstehen, dann üben:</b> Jede der ${ST.length} Stationen beginnt mit einer kurzen Lektion. Danach kommen ihre Karteikarten, und erst dann die Rechenfälle.</li><li><b>Wiederholung eingebaut:</b> Alle paar Schritte streut die App Wiederholungen ein – Fälle mit Fehlern, fällige Karten und zweite Runden der ★★★-Fälle (frühestens am nächsten Tag).</li><li><b>Jeden Tag neu verteilt:</b> Beim ersten Öffnen eines Tages wird die offene Lernzeit auf die verbleibenden Lerntage verteilt. Was liegen bleibt, landet automatisch auf den restlichen Tagen.</li><li><b>Zum Schluss:</b> eine Prüfungssimulation unter echten Bedingungen – spätestens am letzten Lerntag.</li></ol>${link("einstellungen","Prüfungsdatum ändern","textlink","calendar")}</div>`}
Object.assign(F,{fmtShort,plural,todayPlan,credit,roundMin,dayProgress:progress,leftToday,checkGoal,timeline,planPage:page,daysToExam,examDay,studyDays,fmtMin,greeting,statusLine,workLeft,schedule,EXAM_NAME,longDate,todayStations,pathMix});
})();
