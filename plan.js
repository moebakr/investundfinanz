(function(){
/* Dynamischer Lernplan
   – Ziel bis zur Klausur: jeder Rechenfall 2× eigenständig (zwei Varianten), jede Karteikarte 3× gewusst, eine Prüfungssimulation (+ Kurztest).
   – Beim ersten Öffnen eines Tages wird die verbleibende Arbeit (in geschätzten Minuten) gleichmäßig auf die verbleibenden Lerntage verteilt.
   – Das Tagesziel steht dann für den Tag fest. Liegt etwas liegen, verteilt der nächste Tag automatisch neu. */
const F=window.F,{state,save,modules,icon,esc,btn,link,dl,day,record}=F;
const NEED=2,CARD_MIN=.4,EXAM_MIN={kurz:20,lang:90},EXAM_NAME={kurz:"Kurztest (20 Min.)",lang:"Prüfungssimulation (90 Min.)"};
const stepCache={};const steps=id=>stepCache[id]??(stepCache[id]=F.byId(id).build(0).steps.length);
const roundMin=id=>1.5+2*steps(id);
let AVG=null;const avg=()=>AVG??(AVG=modules.reduce((a,m)=>a+roundMin(m.id),0)/modules.length);
const pd=s=>{const [y,m,d]=String(s).split("-").map(Number);return new Date(y,(m||1)-1,d||1)};
const plus=(d,n)=>{const x=new Date(d);x.setDate(x.getDate()+n);return x};
const examDay=()=>pd(state.settings.examDate);
const daysToExam=()=>Math.round((examDay()-pd(day()))/86400000);
function studyDays(){const out=[];let d=pd(day());const end=examDay();let guard=0;while(d<end&&guard++<400){out.push(day(d));d=plus(d,1)}return out}
const need=id=>{const r=record(id);return Math.max(0,NEED-(r.weak?0:Math.min(NEED,r.wins)))};
const roundsLeft=()=>modules.reduce((n,m)=>n+need(m.id),0);
const roundsLeftMin=()=>modules.reduce((n,m)=>n+need(m.id)*roundMin(m.id),0);
const examsDone=()=>({kurz:state.results.some(r=>r.mode==="kurz"),lang:state.results.some(r=>r.mode==="lang")});
function schedule(days=studyDays()){const n=days.length,done=examsDone(),out={};if(!n||done.lang)return out;const li=Math.max(0,n-2);out.lang=days[li];if(!done.kurz&&n>=3)out.kurz=days[Math.max(0,Math.min(li-1,Math.floor((n-1)/2)))];return out}
function workLeft(){const sched=schedule();return roundsLeftMin()+F.cardsRemaining()*CARD_MIN+Object.keys(sched).reduce((a,k)=>a+EXAM_MIN[k],0)}
function snapshot(){const d=day(),days=studyDays(),n=days.length,sched=schedule(days),rr=roundsLeft(),rMin=roundsLeftMin(),cr=F.cardsRemaining(),cMin=cr*CARD_MIN;
 const exams=Object.keys(sched).filter(k=>sched[k]===d),exMin=exams.reduce((a,k)=>a+EXAM_MIN[k],0),W=workLeft();let rounds=0,cards=0;
 const now=new Date(),h=now.getHours()+now.getMinutes()/60,w0=n>1?Math.min(1,Math.max(.4,(23-h)/5)):1;
 if(n===1){rounds=rr;cards=cr}else if(n>1){const work=Math.max(0,W*w0/(w0+n-1)-exMin),share=rMin+cMin?rMin/(rMin+cMin):0;rounds=rr?Math.min(rr,Math.max(1,Math.ceil(work*share/avg()))):0;cards=cr?Math.min(cr,Math.max(5,Math.ceil(work*(1-share)/CARD_MIN/5)*5)):0}
 return {exam:state.settings.examDate,n,rr,cr,W:Math.round(W),rounds,cards,exams,minutes:Math.round(rounds*avg()+cards*CARD_MIN+exMin),late:w0<1,created:Date.now()}}
function todayPlan(){const d=day();let s=state.plan[d];if(!s||s.exam!==state.settings.examDate){s=state.plan[d]=snapshot();save()}return s}
const planMinutes=s=>s.rounds*avg()+s.cards*CARD_MIN+s.exams.reduce((a,k)=>a+EXAM_MIN[k],0);
function doneMinutes(s,l){return Math.min(l.rounds,s.rounds)*avg()+Math.min(l.cards,s.cards)*CARD_MIN+s.exams.filter(k=>l.exams.includes(k)).reduce((a,k)=>a+EXAM_MIN[k],0)}
function progress(d=day()){const s=d===day()?todayPlan():state.plan[d];if(!s)return null;const l=state.daylog[d]||{rounds:0,cards:0,exams:[]};const tot=planMinutes(s);return tot?Math.min(1,doneMinutes(s,l)/tot):(s.n?1:0)}
const goalMet=(s,l)=>s.n>0&&l.rounds>=s.rounds&&l.cards>=s.cards&&s.exams.every(k=>l.exams.includes(k));
function checkGoal(){if(daysToExam()<=0)return;const s=todayPlan(),l=dl();if(!l.goal&&goalMet(s,l)){l.goal=true;F.gain(50);save();setTimeout(()=>{F.confetti(150);F.toast(`${icon("trophy",20)}<div><b>Tagesziel erreicht! +50 XP</b><span>Alles, was du heute noch machst, entlastet die nächsten Tage.</span></div>`,"gold",6000)},300)}}
const fmtMin=m=>{m=Math.round(m);if(m<=0)return "0 Min.";if(m<60)return `${m} Min.`;const h=Math.floor(m/60),r=m%60;return r?`${h} Std. ${r} Min.`:`${h} Std.`};
const fmtShort=m=>{m=Math.max(0,Math.round(m));return m<60?m+" Min.":Math.floor(m/60)+":"+String(m%60).padStart(2,"0")+" h"};
const plural=(n,one,many)=>n+" "+(n===1?one:many);
function pathOrder(){return modules.map((m,i)=>({m,i})).sort((a,b)=>a.m.topic-b.m.topic||a.i-b.i).map(x=>x.m)}
function tasks(){const s=todayPlan(),l=dl(),out=[],counts={};l.mods.forEach(id=>counts[id]=(counts[id]||0)+1);
 Object.keys(counts).forEach(id=>out.push({kind:"case",id,done:true,times:counts[id]}));
 const left=Math.max(0,s.rounds-l.rounds),today=new Set(l.mods),open=pathOrder().filter(m=>need(m.id)>0);
 const weak=open.filter(m=>record(m.id).weak),second=open.filter(m=>!record(m.id).weak&&record(m.id).wins>=1&&!today.has(m.id)),fresh=open.filter(m=>!record(m.id).weak&&!record(m.id).wins&&!today.has(m.id)),again=open.filter(m=>!record(m.id).weak&&record(m.id).wins>=1&&today.has(m.id));
 const mix=[];for(let i=0;i<Math.max(second.length,fresh.length);i++){if(second[i])mix.push([second[i],"2. Runde"]);if(fresh[i])mix.push([fresh[i],"Neu"])}
 [...weak.map(m=>[m,"Wiederholen"]),...mix,...again.map(m=>[m,"2. Runde"])].slice(0,left).forEach(([m,tag])=>out.push({kind:"case",id:m.id,done:false,tag}));
 if(s.cards)out.push({kind:"cards",done:l.cards>=s.cards,count:s.cards,progress:l.cards});
 s.exams.forEach(k=>out.push({kind:"exam",mode:k,done:l.exams.includes(k)}));return out}
function next(){const t=tasks();return t.find(x=>x.kind==="case"&&!x.done)||t.find(x=>!x.done)||null}
function taskRoute(t){return t.kind==="case"?{act:"start/"+t.id}:t.kind==="cards"?{act:"cards/start"}:{act:"examstart/"+t.mode}}
function taskTitle(t){if(t.kind==="case")return F.byId(t.id).title;if(t.kind==="cards")return "Karteikarten wiederholen";return EXAM_NAME[t.mode]}
function taskRow(t){const r=taskRoute(t);let sub="",tag="";
 if(t.kind==="case"){const m=F.byId(t.id),tp=F.topics[m.topic];sub=`${tp.title} · ${steps(t.id)} ${steps(t.id)===1?"Schritt":"Schritte"} · ca. ${Math.round(roundMin(t.id))} Min.`;tag=t.done?(t.times>1?`${t.times}× erledigt`:"Erledigt"):t.tag}
 else if(t.kind==="cards"){sub=`${Math.min(t.progress,t.count)} von ${t.count} Karten · ca. ${Math.ceil(t.count*CARD_MIN)} Min.`;tag=t.done?"Erledigt":`${Math.max(0,t.count-t.progress)} offen`}
 else{sub=t.mode==="lang"?"Unter Klausurbedingungen: 90 Min., 90 Punkte, ohne Hilfen":"20 Min. gemischte Aufgaben – zeigt dir deine Lücken";tag=t.done?"Erledigt":"Heute geplant"}
 const ic=t.kind==="case"?F.topics[F.byId(t.id).topic].icon:t.kind==="cards"?"cards":"exam",tint=t.kind==="case"?F.topics[F.byId(t.id).topic].tint:t.kind==="cards"?"#fde7d3":"#e1e9fb";
 const pct=t.kind==="cards"?Math.min(100,Math.round(t.progress/t.count*100)):0;
 return `<button class="task ${t.done?"done":""}" data-act="${esc(r.act)}"><span class="taskcheck">${t.done?icon("check",16):""}</span><span class="iconchip" style="--tint:${tint}">${icon(ic,19)}</span><div><b>${esc(taskTitle(t))}</b><small>${esc(sub)}</small>${t.kind==="cards"&&!t.done?`<i class="minibar"><i style="width:${pct}%"></i></i>`:""}</div><span class="status ${t.done?"good":t.tag==="Wiederholen"?"warn":t.tag==="Neu"?"new":""}">${esc(tag)}</span>${icon("chev",16)}</button>`}
function readiness(){const r=modules.reduce((a,m)=>a+(NEED-need(m.id)),0)/(modules.length*NEED),c=1-F.cardsRemaining()/F.cardUnits(),e=Math.max(0,...state.results.map(x=>x.earned/x.points*(x.mode==="lang"?1:.7)));return .6*r+.25*c+.15*e}
function topicReady(t){const list=modules.filter(m=>m.topic===t),r=list.reduce((a,m)=>a+(NEED-need(m.id)),0)/(list.length*NEED||1),c=F.cardStats(t).progress;return .7*r+.3*c}
const longDate=d=>d.toLocaleDateString("de-DE",{weekday:"long",day:"numeric",month:"long"});
const shortDow=d=>d.toLocaleDateString("de-DE",{weekday:"short"}).replace(".","");
/* Zeitleiste bis zur Klausur */
function timeline(compact=false){const today=day(),ex=examDay(),keys=Object.keys(state.plan).sort();let start=keys.length?pd(keys[0]):pd(today);if(start>pd(today))start=pd(today);if((pd(today)-start)/86400000>6)start=plus(pd(today),-6);
 const sched=schedule(),days=studyDays(),n=days.length,s=todayPlan(),l=dl(),todayLeft=Math.max(0,planMinutes(s)-doneMinutes(s,l)),future=n>1?Math.max(0,workLeft()-todayLeft)/(n-1):0;
 const cells=[];let d=new Date(start),guard=0;while(d<=ex&&guard++<30){const k=day(d),isToday=k===today,isExam=d.getTime()===ex.getTime(),past=d<pd(today);let cls="",inner="",label="";
  if(isExam){cls="examday";inner=icon("cap",18);label="Klausur"}
  else if(past){const p=state.plan[k],lg=state.daylog[k];if(p){const pr=progress(k);cls=lg&&lg.goal?"hit":pr>0?"part":"miss";inner=lg&&lg.goal?icon("check",16):`${Math.round(pr*100)}%`;label=lg&&lg.goal?"Ziel ✓":pr>0?"teilweise":"Pause"}else{cls="miss";inner="–";label="Pause"}}
  else if(isToday){const pr=progress(k);cls="today";inner=`<span class="ring mini" style="--value:${Math.round(pr*100)}%"><b>${Math.round(pr*100)}<small>%</small></b></span>`;label=fmtShort(planMinutes(s))}
  else{cls="future";inner=String(d.getDate());label="≈ "+fmtShort(future)}
  const exs=Object.keys(sched).filter(x=>sched[x]===k);
  cells.push(`<div class="tday ${cls}"><span class="tdow">${isToday?"Heute":shortDow(d)}</span><b>${inner}</b>${compact?"":`<small>${esc(label)}</small>`}${exs.length?`<em title="${exs.map(x=>EXAM_NAME[x]).join(", ")}">${icon("exam",12)}${exs.map(x=>x==="lang"?"90":"20").join("+")}</em>`:""}</div>`);d=plus(d,1)}
 return `<div class="timeline">${cells.join("")}</div>`}
function greeting(){const h=new Date().getHours();return h<11?"Guten Morgen":h<17?"Hallo":"Guten Abend"}
function statusLine(){const s=todayPlan(),l=dl(),pr=progress(),yesterday=day(plus(new Date(),-1)),yp=state.plan[yesterday],yl=state.daylog[yesterday];
 if(l.goal)return "Tagesziel geschafft – richtig stark! Alles, was du jetzt noch machst, macht die nächsten Tage leichter.";
 if(s.n===1)return "Letzter Lerntag vor der Klausur. Schließ die letzten Lücken, wiederhol die Formeln – und geh heute früh schlafen.";
 if(yp&&yl&&!yl.goal&&pr<.1)return "Gestern ist etwas liegen geblieben – kein Stress. Dein Plan hat den Rest schon auf die verbleibenden Tage verteilt.";
 if(yp&&!yl&&pr<.1)return "Gestern war Pause? Völlig okay. Der Plan hat sich angepasst – starte einfach mit dem ersten Fall.";
 if(s.late&&pr<.1)return "Du startest heute erst am Abend – deshalb ist dein Tagesziel etwas kleiner. Der Rest verteilt sich auf die kommenden Tage.";
 if(pr>=.75)return "Fast geschafft! Nur noch ein kleines Stück bis zum Tagesziel.";
 if(pr>=.5)return "Mehr als die Hälfte von heute ist erledigt. Bleib dran!";
 if(pr>0)return "Guter Start! Ein Fall nach dem anderen – du kommst voran.";
 return "Dein Plan für heute steht. Fang mit dem ersten Fall an – der Rest ergibt sich.";}
/* Lernplan-Seite */
function page(){const dte=daysToExam(),s=todayPlan(),l=dl(),rr=roundsLeft(),cr=F.cardsRemaining(),sched=schedule(),ready=readiness(),W=workLeft(),n=studyDays().length;
 const examTxt=examDay().toLocaleDateString("de-DE",{weekday:"long",day:"numeric",month:"long",year:"numeric"});
 return `<header class="pagehead"><span class="overline purple">DEIN WEG ZUR KLAUSUR</span><h1>${dte>0?`Noch ${dte} ${dte===1?"Tag":"Tage"}.`:dte===0?"Heute ist Prüfungstag.":"Die Klausur liegt hinter dir."}</h1><p>Klausur am ${esc(examTxt)} · 90 Minuten · 90 Punkte. ${n?`Dir bleiben ${n} ${n===1?"Lerntag":"Lerntage"} (der Prüfungstag selbst zählt nicht mit).`:""}</p></header>
 <section class="panel">${timeline()}<div class="legend"><span><i class="hit"></i>Ziel erreicht</span><span><i class="part"></i>teilweise</span><span><i class="today"></i>heute</span><span><i class="future"></i>geplant</span><span>${icon("exam",13)} Probeklausur</span></div></section>
 <div class="twocol"><section class="panel"><h2>Was noch vor dir liegt</h2><ul class="worklist"><li>${icon("calc",18)}<span><b>${rr} Rechenrunden</b><small>${modules.filter(m=>need(m.id)>0).length} von ${modules.length} Fällen noch nicht sicher</small></span></li><li>${icon("cards",18)}<span><b>${cr} Kartenwiederholungen</b><small>${F.cardStats().secure} von ${F.CARDS.length} Karten sicher</small></span></li><li>${icon("exam",18)}<span><b>${Object.keys(sched).length?Object.keys(sched).map(k=>EXAM_NAME[k]).join(" + "):"Probeklausur erledigt"}</b><small>${Object.keys(sched).length?Object.keys(sched).map(k=>`${EXAM_NAME[k].split(" (")[0]} am ${pd(sched[k]).toLocaleDateString("de-DE",{weekday:"long"})}`).join(" · "):"Weitere Versuche sind jederzeit möglich"}</small></span></li></ul><p class="total">${icon("clock",16)} Insgesamt ≈ <b>${fmtMin(W)}</b>${n?` · im Schnitt <b>${fmtMin(W/n)}</b> pro Tag`:""}</p></section>
 <section class="panel"><h2>Heute</h2><p class="sub">${plural(s.rounds,"Rechenrunde","Rechenrunden")} · ${plural(s.cards,"Karte","Karten")}${s.exams.length?" · "+s.exams.map(k=>EXAM_NAME[k]).join(" + "):""} · ≈ ${fmtMin(planMinutes(s))}</p><div class="progressline"><i class="bar big"><i style="width:${Math.round(progress()*100)}%"></i></i><b>${Math.round(progress()*100)} %</b></div><p class="sub">Geschafft: ${plural(l.rounds,"Runde","Runden")} · ${plural(l.cards,"Karte","Karten")}${l.exams.length?" · "+plural(l.exams.length,"Probeklausur","Probeklausuren"):""}</p>${n>1?`<p class="fine">${icon("info",15)} Schaffst du heute dein Ziel, bleiben ab morgen ≈ ${fmtMin(Math.max(0,W-Math.max(0,planMinutes(s)-doneMinutes(s,l)))/(n-1))} pro Tag. Bleibt etwas liegen, wird es automatisch auf die restlichen Tage verteilt.</p>`:""}${link("home","Zum Tagesplan","btn primary","play")}</section></div>
 <h2 class="sectionh">Prüfungsreife <small class="muted">${Math.round(ready*100)} %</small></h2><div class="panel readylist">${F.topics.map(t=>{const v=topicReady(t.id);return `<a href="#thema/${t.id}"><span class="iconchip" style="--tint:${t.tint}">${icon(t.icon,18)}</span><div><b>${esc(t.title)}</b><i class="bar"><i style="width:${Math.round(v*100)}%"></i></i></div><em>${Math.round(v*100)} %</em></a>`}).join("")}</div>
 <h2 class="sectionh">So funktioniert dein Plan</h2><div class="panel howto"><ol class="stepoutline"><li><b>Ziel bis zur Klausur:</b> Jeder der ${modules.length} Rechenfälle zweimal eigenständig gelöst (mit zwei verschiedenen Zahlenvarianten), jede der ${F.CARDS.length} Karteikarten dreimal gewusst, dazu eine Prüfungssimulation unter echten Zeitbedingungen${sched.kurz?" und vorher ein Kurztest":""}.</li><li><b>Jeden Tag neu verteilt:</b> Beim ersten Öffnen eines Tages wird die restliche Arbeit gleichmäßig auf die verbleibenden Lerntage verteilt. Probeklausur-Tage bekommen dafür weniger Rechenrunden.</li><li><b>Dein Tagesziel steht fest:</b> Es ändert sich im Laufe des Tages nicht. Was du nicht schaffst, landet automatisch auf den restlichen Tagen – was du mehr schaffst, entlastet sie.</li><li><b>Clever gemischt:</b> Neue Fälle wechseln sich mit zweiten Runden von gestern ab (verteiltes Wiederholen). Fälle mit Fehlern kommen zuerst dran.</li></ol>${link("einstellungen","Prüfungsdatum ändern","textlink","calendar")}</div>`}
Object.assign(F,{fmtShort,plural,todayPlan,planTasks:tasks,planNext:next,taskRow,taskRoute,taskTitle,dayProgress:progress,checkGoal,readiness,topicReady,timeline,planPage:page,daysToExam,examDay,studyDays,fmtMin,greeting,statusLine,planMinutes,doneMinutes,needRounds:need,roundsLeft,workLeft,schedule,EXAM_NAME,longDate});
})();
