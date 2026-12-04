(function(){
/* Einmalige Einführungstour mit Spotlight auf die echten Bedienelemente.
   Startet einmal automatisch auf der Startseite (settings.tourDone wird mit dem Profil synchronisiert)
   und lässt sich in den Einstellungen manuell erneut starten. */
const F=window.F,{state,save,icon,esc}=F;
const STEPS=[
 {title:"Deine App ist neu aufgebaut",icon:"spark",html:"Ab jetzt erklärt dir die App alles, <b>bevor</b> sie dich abfragt – du kannst wirklich bei null anfangen. Diese kurze Tour zeigt dir in einer Minute, wie du ab jetzt lernst."},
 {sel:[".startcard .btn.huge"],title:"Dein wichtigster Knopf",icon:"play",html:"Drück einfach auf <b>„Weiterlernen“</b>. Die App führt dich immer zum nächsten sinnvollen Schritt – du musst nichts selbst planen oder suchen."},
 {sel:[".startcard .stepper",".startcard"],title:"Drei Schritte pro Station",icon:"path",html:"<ol><li><b>Verstehen:</b> kurze Lektion mit Formel und Beispiel zum Mitrechnen</li><li><b>Einprägen:</b> die Karteikarten genau dazu</li><li><b>Anwenden:</b> Rechenfälle – erst, wenn die Basis sitzt</li></ol>"},
 {sel:[".progresspanel"],title:"Dein Tagesziel",icon:"target",html:"Die App verteilt den ganzen Stoff bis zur Klausur auf die restlichen Tage. Hier siehst du, wie viel Lernzeit heute dran ist. Schaffst du mal weniger, rechnet der Plan am nächsten Tag automatisch neu."},
 {sel:[".todaystations",".tlpanel"],title:"Dein Weg heute",icon:"calendar",html:"Diese Stationen stehen heute an. Wiederholungen früherer Stationen – Karten und Fälle, die noch gehakt haben – streut die App automatisch dazwischen."},
 {sel:['#rail a[href="#pfad"]','.bottomnav a[href="#pfad"]'],title:"Alle 23 Stationen",icon:"path",html:"Unter <b>Lernpfad</b> siehst du alle Stationen in der Reihenfolge des Skripts. Die Sterne zeigen, wie klausurrelevant eine Station ist (★★★ = sehr)."},
 {sel:[".freeuse"],title:"Frei üben",icon:"cards",html:"Karteikarten, Rechentraining, Probeklausur und Formelsammlung kannst du zusätzlich jederzeit frei nutzen – unabhängig vom Lernpfad."},
 {sel:[".topright"],title:"Immer gespeichert",icon:"cloud",html:"Die <b>Wolke</b> zeigt, dass dein Fortschritt gespeichert ist – auf Handy und Laptop derselbe. Mit <b>„Fokus 25“</b> startest du einen 25-Minuten-Timer mit Pause danach."},
 {title:"So lernst du am besten",icon:"heart",final:true,html:"<ul><li>Leg den <b>Taschenrechner</b> neben dich und rechne die Beispiele selbst, bevor du aufdeckst.</li><li>Bewerte Karteikarten <b>ehrlich</b> – „Nochmal“ ist kein Scheitern, die Karte kommt einfach wieder.</li><li><b>Fehler sind okay:</b> Fälle, die hakten, kommen später mit neuen Zahlen zurück.</li><li>Lieber <b>mehrere Einheiten mit Pausen</b> als ein Marathon.</li></ul><p class=\"tourfine\">Die Tour findest du jederzeit unten in den Einstellungen.</p>"}];
let i=0,root=null,timer=null;
const visible=el=>{if(!el)return false;const r=el.getBoundingClientRect();return r.width>0&&r.height>0&&getComputedStyle(el).visibility!=="hidden"};
function target(st){for(const s of st.sel||[]){const el=[...document.querySelectorAll(s)].find(visible);if(el)return el}return null}
function build(){root=document.createElement("div");root.className="tour";root.setAttribute("role","dialog");root.setAttribute("aria-modal","true");root.setAttribute("aria-label","Einführungstour");
 root.innerHTML=`<div class="tourshade"></div><div class="tourspot"></div><div class="tourcard" tabindex="-1"></div>`;document.body.appendChild(root);
 root.addEventListener("click",e=>{const a=e.target.closest("[data-tour]");if(!a)return;const k=a.dataset.tour;if(k==="next")go(i+1);else if(k==="back")go(i-1);else if(k==="skip")finish();else if(k==="start"){finish();F.guideGo()}})}
function card(){const st=STEPS[i],last=i===STEPS.length-1,nx=last&&F.guideNext?F.guideNext():null,cur=nx&&nx.sid&&!nx.review&&!String(nx.kind).startsWith("resume")?F.stationById(nx.sid):null;
 return `<button class="tourx" data-tour="skip" aria-label="Tour beenden">${icon("close",17)}</button><span class="tourstep">${icon(st.icon,15)} ${i+1} von ${STEPS.length}</span><h2>${esc(st.title)}</h2><div class="tourbody">${st.html}</div>
 <div class="tourdots">${STEPS.map((_,k)=>`<i class="${k===i?"on":k<i?"past":""}"></i>`).join("")}</div>
 <div class="touractions">${i>0?`<button class="btn soft" data-tour="back">Zurück</button>`:`<button class="textlink" data-tour="skip">Überspringen</button>`}${last?`<button class="btn primary" data-tour="start">${icon("play",16)}${cur?`Los geht's mit Station ${cur.n}`:"Los geht's"}</button>`:`<button class="btn primary" data-tour="next">${i===0?"Tour starten":"Weiter"}</button>`}</div>`}
function place(){if(!root)return;const st=STEPS[i],el=target(st),spot=root.querySelector(".tourspot"),c=root.querySelector(".tourcard"),mobile=innerWidth<760,cw=Math.min(380,innerWidth-24);c.style.width=cw+"px";
 if(!el){spot.style.opacity="0";spot.style.visibility="hidden";root.querySelector(".tourshade").classList.add("dim");c.classList.add("center");c.style.left=(innerWidth-cw)/2+"px";c.style.top=Math.max(16,(innerHeight-c.offsetHeight)/2)+"px";return}
 root.querySelector(".tourshade").classList.remove("dim");c.classList.remove("center");const pad=8,R=el.getBoundingClientRect(),H=innerHeight-(mobile&&!el.closest(".bottomnav")?72:0),ch=c.offsetHeight;
 /* Sehr hohe Ziele (z. B. lange Listen) nur oben hervorheben, damit die Karte darunter Platz hat */
 const maxH=Math.max(60,H-R.top-ch-2*pad-24),r={left:R.left,right:R.right,width:R.width,top:R.top,height:R.top>=0&&R.height>maxH&&!el.closest(".bottomnav,#rail")?maxH:R.height};r.bottom=r.top+r.height;
 const sTop=Math.max(2,r.top-pad),sBot=Math.min(innerHeight-2,r.bottom+pad);
 Object.assign(spot.style,{opacity:"1",visibility:"visible",left:r.left-pad+"px",top:sTop+"px",width:r.width+2*pad+"px",height:Math.max(20,sBot-sTop)+"px"});
 const below=H-r.bottom-pad,above=r.top-pad;
 const top=below>=ch+20?r.bottom+pad+12:above>=ch+20?r.top-pad-ch-12:H-ch-12;
 const left=mobile?(innerWidth-cw)/2:Math.min(Math.max(12,r.left),innerWidth-cw-12);c.style.left=left+"px";c.style.top=Math.max(12,top)+"px"}
/* Ziel so in den Blick scrollen, dass die Erklärkarte darunter Platz hat (sofort, ohne Animation – zuverlässig auf allen Geräten) */
function reveal(el){if(!el||el.closest("#rail,.bottomnav"))return;const r=el.getBoundingClientRect(),ch=root.querySelector(".tourcard").offsetHeight||280,zone=innerWidth<760?64:84,bottomBar=innerWidth<760?76:0;
 const want=r.height+ch+40<=innerHeight-zone-bottomBar?zone:Math.max(zone,(innerHeight-r.height)/2);if(Math.abs(r.top-want)>8)window.scrollTo({top:Math.max(0,scrollY+r.top-want),behavior:"auto"})}
function go(n){if(n<0||n>=STEPS.length)return;i=n;const c=root.querySelector(".tourcard");c.innerHTML=card();reveal(target(STEPS[i]));place();c.focus({preventScroll:true})}
function start(){if(root)return;if((location.hash.slice(1).split("/")[0]||"home")!=="home"){location.hash="home";setTimeout(start,450);return}
 document.body.classList.remove("menu-open");build();i=0;go(0);timer=setInterval(place,250);addEventListener("resize",place);document.addEventListener("keydown",keys)}
function keys(e){if(!root)return;if(e.key==="Escape")finish();else if(e.key==="ArrowRight"||e.key==="Enter"&&!e.target.closest("button"))go(i+1);else if(e.key==="ArrowLeft")go(i-1)}
function finish(){if(!root)return;clearInterval(timer);removeEventListener("resize",place);document.removeEventListener("keydown",keys);root.remove();root=null;state.settings.tourDone=Date.now();save()}
/* Einmal automatisch – nur für angemeldete Nutzerinnen auf der Startseite */
function maybeStart(){if(root||state.settings.tourDone||!(F.syncAuth&&F.syncAuth()))return;if(F.daysToExam&&F.daysToExam()<0)return;setTimeout(()=>{if(!state.settings.tourDone&&F.syncAuth())start()},600)}
Object.assign(F,{tourStart:start,tourMaybeStart:maybeStart,tourActive:()=>!!root});
})();
