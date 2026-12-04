(function(){
const F=window.F,{state,save,icon,esc,dl,day}=F;

/* ---------- Level ---------- */
const LEVELS=[[0,"Sparschwein"],[100,"Zinssammlerin"],[250,"Barwert-Entdeckerin"],[450,"Kostenvergleicherin"],[700,"Kapitalwert-Kennerin"],[1000,"Zinsfuß-Finderin"],[1350,"Annuitäten-Artistin"],[1750,"Hebel-Meisterin"],[2200,"Bilanz-Virtuosin"],[2700,"Finanz-Königin"]];
function level(xp=state.xp){let i=0;while(i+1<LEVELS.length&&xp>=LEVELS[i+1][0])i++;const cur=LEVELS[i],next=LEVELS[i+1];return {n:i+1,name:cur[1],from:cur[0],to:next?next[0]:null,next:next?next[1]:null,pct:next?(xp-cur[0])/(next[0]-cur[0]):1}}

/* ---------- Toasts ---------- */
function toast(html,kind="",ms=3400){let box=document.querySelector("#toasts");if(!box){box=document.createElement("div");box.id="toasts";box.setAttribute("aria-live","polite");document.body.appendChild(box)}
 const t=document.createElement("div");t.className="toast "+kind;t.innerHTML=html;box.appendChild(t);requestAnimationFrame(()=>t.classList.add("in"));setTimeout(()=>{t.classList.remove("in");setTimeout(()=>t.remove(),400)},ms)}

/* ---------- Konfetti ---------- */
function confetti(amount=90){if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;const colors=["#8b75b5","#ffb38a","#7cc5a6","#f5d06b","#e98bb5","#9fb6f0"];const wrap=document.createElement("div");wrap.className="confetti";wrap.setAttribute("aria-hidden","true");
 for(let i=0;i<amount;i++){const p=document.createElement("i");p.style.left=Math.random()*100+"vw";p.style.background=colors[i%colors.length];p.style.animationDelay=Math.random()*.5+"s";p.style.animationDuration=1.8+Math.random()*1.4+"s";p.style.setProperty("--x",(Math.random()*160-80)+"px");p.style.setProperty("--r",(Math.random()*720-360)+"deg");if(i%3===0)p.style.borderRadius="50%";wrap.appendChild(p)}
 document.body.appendChild(wrap);setTimeout(()=>wrap.remove(),3800)}

/* ---------- XP ---------- */
function gain(n){if(!n)return;const before=level().n;state.xp+=n;dl().xp+=n;const after=level();if(after.n>before){setTimeout(()=>{toast(`${icon("star",18)}<div><b>Level ${after.n} erreicht!</b><span>Du bist jetzt ${esc(after.name)}.</span></div>`,"gold",4800);confetti(120)},350)}}

/* ---------- Abzeichen ---------- */
const lastLang=()=>state.results.filter(r=>r.mode==="lang").map(r=>r.earned/r.points);
const BADGES=[
 ["station1","Erste Station","Die erste Station des Lernpfads durchlaufen.","flag",()=>F.pathStats&&F.pathStats().done>=1],
 ["station12","Halber Pfad","Zwölf Stationen des Lernpfads durchlaufen.","path",()=>F.pathStats&&F.pathStats().done>=12],
 ["stationall","Pfad komplett","Alle Stationen des Lernpfads durchlaufen.","trophy",()=>F.pathStats&&F.pathStats().done>=F.pathStats().total],
 ["start","Erster Schritt","Die erste Rechenrunde abgeschlossen.","play",()=>state.stats.rounds>=1],
 ["clean","Fehlerfrei","Eine Runde komplett ohne Hilfe gelöst.","check",()=>state.stats.cleanRounds>=1],
 ["clean10","Rechenprofi","Zehn Runden ohne Hilfe gelöst.","calc",()=>state.stats.cleanRounds>=10],
 ["combo5","Fünf in Folge","Fünf Rechenschritte nacheinander auf Anhieb richtig.","flame",()=>state.bestCombo>=5],
 ["combo10","Zehnerserie","Zehn Rechenschritte nacheinander auf Anhieb richtig.","bolt",()=>state.bestCombo>=10],
 ["topic","Modul gemeistert","Alle Fälle eines Lernmoduls sind sicher.","cap",()=>F.topics.some(t=>{const l=F.modules.filter(m=>m.topic===t.id);return l.length&&l.every(m=>F.mastered(m.id))})],
 ["day","Tagesziel","Zum ersten Mal das Tagesziel erreicht.","target",()=>Object.values(state.daylog).some(l=>l.goal)],
 ["day3","Dreifach-Ziel","An drei Tagen das Tagesziel erreicht.","trophy",()=>Object.values(state.daylog).filter(l=>l.goal).length>=3],
 ["streak3","Dranbleiberin","An drei Tagen hintereinander gelernt.","flame",()=>streak()>=3],
 ["cards50","Kartenprofi","50 Karteikarten gewusst.","cards",()=>state.stats.cardsRight>=50],
 ["cardsall","Alles im Kasten","Alle Karteikarten stehen im Fach „sicher“.","star",()=>F.cardStats&&F.cardStats().secure===F.cardStats().total],
 ["exam1","Probelauf","Die erste Probeklausur abgegeben.","exam",()=>state.results.length>=1],
 ["pass","Halbe Miete","Mindestens 50 % in einer Prüfungssimulation.","flag",()=>lastLang().some(p=>p>=.5)],
 ["ace","Glanzleistung","Mindestens 80 % in einer Prüfungssimulation.","star",()=>lastLang().some(p=>p>=.8)],
 ["early","Frühaufsteherin","Vor 8 Uhr morgens gelernt.","sun",()=>state.stats.early],
 ["owl","Nachteule","Nach 22 Uhr noch gelernt.","moon",()=>state.stats.late],
 ["focus","Fokussiert","Eine 25-Minuten-Fokuseinheit durchgezogen.","timer",()=>state.stats.focus>=1],
 ["half","Halbzeit","Prüfungsreife von 50 % erreicht.","chart",()=>F.readiness&&F.readiness()>=.5],
 ["ready","Prüfungsbereit","Prüfungsreife von 90 % erreicht.","rocket",()=>F.readiness&&F.readiness()>=.9]];
function checkBadges(){const fresh=[];for(const [id,title,,ic,test] of BADGES){if(state.badges[id])continue;let ok=false;try{ok=test()}catch{}if(ok){state.badges[id]=Date.now();fresh.push([title,ic])}}
 if(fresh.length){save();fresh.forEach(([title,ic],i)=>setTimeout(()=>toast(`${icon(ic,18)}<div><b>Neues Abzeichen</b><span>${esc(title)}</span></div>`,"gold",4200),600+i*900))}}

/* ---------- Serie ---------- */
function streak(){let d=new Date(),count=0;if(!state.days[day(d)])d.setDate(d.getDate()-1);while(state.days[day(d)]){count++;d.setDate(d.getDate()-1)}return count}

/* ---------- Kombo im Rechentraining ---------- */
function combo(hit){if(hit){state.combo++;if(state.combo>state.bestCombo)state.bestCombo=state.combo;if(state.combo>=3&&[3,5,8,10,15,20].includes(state.combo))toast(`${icon("flame",18)}<div><b>${state.combo}er-Serie!</b><span>${state.combo} Schritte nacheinander auf Anhieb richtig.</span></div>`,"warm",2600)}else state.combo=0}

/* ---------- Nach jeder Lernaktivität ---------- */
function afterActivity(){if(F.checkGoal)F.checkGoal();checkBadges()}

/* ---------- Fokus-Timer (Pomodoro) ---------- */
const FOCUS=25,PAUSE=5;
function focusStart(mode="fokus"){state.focus={mode,end:Date.now()+(mode==="fokus"?FOCUS:PAUSE)*60000};save();renderFocus()}
function focusStop(){state.focus=null;save();renderFocus()}
function focusLeft(){if(!state.focus)return 0;return Math.max(0,Math.ceil((state.focus.end-Date.now())/1000))}
function focusChip(){const f=state.focus;if(!f)return `<button class="focuschip" data-act="focus/start" title="25 Minuten konzentriert lernen, dann 5 Minuten Pause">${icon("timer",16)}<span>Fokus 25</span></button>`;
 const s=focusLeft();return `<button class="focuschip on ${f.mode}" data-act="focus/stop" title="Timer beenden">${icon(f.mode==="fokus"?"timer":"heart",16)}<span data-focus>${Math.floor(s/60)}:${String(s%60).padStart(2,"0")}</span><small>${f.mode==="fokus"?"Fokus":"Pause"}</small></button>`}
function renderFocus(){document.querySelectorAll(".focusslot").forEach(el=>el.innerHTML=focusChip())}
function focusTick(){const f=state.focus;if(!f)return;const s=focusLeft();document.querySelectorAll("[data-focus]").forEach(el=>el.textContent=`${Math.floor(s/60)}:${String(s%60).padStart(2,"0")}`);
 if(s>0)return;if(f.mode==="fokus"){state.stats.focus++;dl().focus++;F.touch();gain(10);state.focus=null;save();renderFocus();try{navigator.vibrate&&navigator.vibrate([120,60,120])}catch{}
  toast(`${icon("heart",18)}<div><b>25 Minuten geschafft! +10 XP</b><span>Gönn dir 5 Minuten Pause: aufstehen, Wasser trinken, Augen entspannen.</span><button class="btn soft small" data-act="focus/pause">Pause starten</button></div>`,"good",9000);checkBadges()}
 else{state.focus=null;save();renderFocus();toast(`${icon("timer",18)}<div><b>Pause vorbei</b><span>Bereit für die nächste Runde?</span><button class="btn soft small" data-act="focus/start">Nächste Fokuseinheit</button></div>`,"",9000)}}
function focusAction(act){if(act==="focus/start"){focusStart("fokus");toast(`${icon("timer",18)}<div><b>Fokus läuft – 25 Minuten</b><span>Handy weg, eine Sache zur Zeit. Du schaffst das.</span></div>`);return true}
 if(act==="focus/pause"){focusStart("pause");return true}
 if(act==="focus/stop"){if(confirm("Fokus-Timer beenden?"))focusStop();return true}return false}

/* ---------- Erfolge-Seite ---------- */
function achievements(){const lv=level(),earned=BADGES.filter(b=>state.badges[b[0]]).length;
 return `<header class="pagehead"><span class="overline purple">GAMIFICATION</span><h1>Deine Erfolge</h1><p>Jede Rechenrunde, jede Karteikarte und jede Fokuseinheit bringt dich weiter. Hier siehst du, was du schon geschafft hast.</p></header>
 <section class="panel levelpanel"><div class="levelbadge"><span>Level</span><b>${lv.n}</b></div><div class="levelinfo"><h2>${esc(lv.name)}</h2><p>${F.de(state.xp)} XP gesammelt${lv.to?` · noch ${F.de(lv.to-state.xp)} XP bis „${esc(lv.next)}“`:" · höchstes Level erreicht!"}</p><i class="bar big"><i style="width:${Math.round(lv.pct*100)}%"></i></i></div></section>
 <div class="statgrid">${[["calc",state.stats.rounds,"Rechenrunden"],["check",state.stats.cleanRounds,"ohne Hilfe gelöst"],["cards",state.stats.cardsSeen,"Karten wiederholt"],["flame",state.bestCombo,"beste Serie"],["calendar",streak(),"Tage am Stück"],["timer",state.stats.focus,"Fokuseinheiten"]].map(([ic,v,l])=>`<div class="stat">${icon(ic,18)}<b>${F.de(v)}</b><span>${l}</span></div>`).join("")}</div>
 <h2 class="sectionh">Abzeichen <small class="muted">${earned} von ${BADGES.length}</small></h2>
 <div class="badgegrid">${BADGES.map(([id,title,desc,ic])=>{const got=state.badges[id];return `<div class="badge ${got?"got":""}"><span class="badgeicon">${icon(ic,24)}</span><b>${esc(title)}</b><small>${esc(desc)}</small>${got?`<em>${new Date(got).toLocaleDateString("de-DE",{day:"numeric",month:"short"})}</em>`:""}</div>`}).join("")}</div>
 <h2 class="sectionh">Alle Level</h2><div class="panel levellist">${LEVELS.map(([xp,name],i)=>`<div class="${state.xp>=xp?"reached":""}"><b>${i+1}</b><span>${esc(name)}</span><small>${F.de(xp)} XP</small></div>`).join("")}</div>`}

Object.assign(F,{level,LEVELS,toast,confetti,gain,checkBadges,BADGES,streak,combo,afterActivity,focusChip,focusTick,focusAction,achievements});
})();
