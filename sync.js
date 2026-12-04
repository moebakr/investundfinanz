(function(){
/* Geräteübergreifender Lernstand über Supabase.
   Die Tabellen sind von außen gesperrt; die App spricht nur vier Funktionen an:
   fa_login (Name + Passwort → Sitzungs-Token), fa_pull, fa_push (mit Revisionsnummer gegen Überschreiben), fa_logout. */
const F=window.F,{state,icon}=F;
const API="https://walogkgvphalijiwgvtr.supabase.co/rest/v1/rpc/",KEY="sb_publishable_Z58rjIiTfE3jKarf2TW8fw_dVx9DsBC";
const AUTH="finanzatelier-auth",META="finanzatelier-sync";
const readJSON=k=>{try{return JSON.parse(localStorage.getItem(k)||"null")}catch{return null}};
const auth=()=>{const a=readJSON(AUTH);return a&&typeof a==="object"&&a.token?a:null};
let meta=Object.assign({rev:0,dirty:false,last:0},readJSON(META)||{});
const saveMeta=()=>{try{localStorage.setItem(META,JSON.stringify(meta))}catch{}};
const clone=o=>JSON.parse(JSON.stringify(o));
let status=navigator.onLine?"synced":"offline",timer=null,pushing=null;
async function rpc(fn,args,keepalive=false){const body=JSON.stringify(args);const r=await fetch(API+fn,{method:"POST",headers:{apikey:KEY,"Content-Type":"application/json"},body,keepalive:keepalive&&body.length<60000});let b=null;try{b=await r.json()}catch{}
 if(!r.ok){const e=new Error((b&&b.message)||("HTTP "+r.status));e.code=b&&b.message;throw e}return b}
/* ---------- Zusammenführen zweier Lernstände (falls auf zwei Geräten gelernt wurde) ---------- */
const later=(a,b,k="last")=>!a?b:!b?a:(Number(b[k])||0)>(Number(a[k])||0)?b:a;
function merge(L,R){L=L||{};R=R||{};const newer=(L.savedAt||0)>=(R.savedAt||0)?L:R,out=clone(newer);
 out.xp=Math.max(L.xp||0,R.xp||0);out.bestCombo=Math.max(L.bestCombo||0,R.bestCombo||0);out.counter=Math.max(L.counter||0,R.counter||0);out.savedAt=Math.max(L.savedAt||0,R.savedAt||0);
 out.records={};for(const id of new Set([...Object.keys(L.records||{}),...Object.keys(R.records||{})]))out.records[id]=clone(later((L.records||{})[id],(R.records||{})[id]));
 out.cards={};for(const id of new Set([...Object.keys(L.cards||{}),...Object.keys(R.cards||{})]))out.cards[id]=clone(later((L.cards||{})[id],(R.cards||{})[id]));
 out.days={};for(const d of new Set([...Object.keys(L.days||{}),...Object.keys(R.days||{})]))out.days[d]=Math.max((L.days||{})[d]||0,(R.days||{})[d]||0);
 out.daylog={};for(const d of new Set([...Object.keys(L.daylog||{}),...Object.keys(R.daylog||{})])){const a=(L.daylog||{})[d],b=(R.daylog||{})[d];if(!a||!b){out.daylog[d]=clone(a||b);continue}
  out.daylog[d]={min:Math.max(a.min||0,b.min||0),st:[...new Set([...(a.st||[]),...(b.st||[])])],rounds:Math.max(a.rounds||0,b.rounds||0),cards:Math.max(a.cards||0,b.cards||0),exams:[...new Set([...(a.exams||[]),...(b.exams||[])])],mods:(a.mods||[]).length>=(b.mods||[]).length?clone(a.mods||[]):clone(b.mods||[]),xp:Math.max(a.xp||0,b.xp||0),goal:!!(a.goal||b.goal),focus:Math.max(a.focus||0,b.focus||0)}}
 out.plan={};for(const d of new Set([...Object.keys(L.plan||{}),...Object.keys(R.plan||{})])){const a=(L.plan||{})[d],b=(R.plan||{})[d];out.plan[d]=clone(!a?b:!b?a:a.exam!==b.exam?(newer===L?a:b):(a.created||0)<=(b.created||0)?a:b)}
 const res={};for(const r of [...(R.results||[]),...(L.results||[])])if(r&&r.key)res[r.key]=r;out.results=Object.values(res).sort((x,y)=>(y.finished||0)-(x.finished||0));
 out.settings={...(newer.settings||{})};const td=Math.max((L.settings||{}).tourDone||0,(R.settings||{}).tourDone||0);if(td)out.settings.tourDone=td;
 out.lessons={...(R.lessons||{})};for(const [k,v] of Object.entries(L.lessons||{}))out.lessons[k]=out.lessons[k]?Math.min(out.lessons[k],v):v;
 const gL=L.guide||{},gR=R.guide||{};out.guide={...(newer===L?gL:gR),done:{...(gR.done||{}),...(gL.done||{})}};
 out.badges={...(R.badges||{})};for(const [k,v] of Object.entries(L.badges||{}))out.badges[k]=out.badges[k]?Math.min(out.badges[k],v):v;
 const ls=L.stats||{},rs=R.stats||{};out.stats={};for(const k of new Set([...Object.keys(ls),...Object.keys(rs)]))out.stats[k]=typeof(ls[k]??rs[k])==="boolean"?!!(ls[k]||rs[k]):Math.max(Number(ls[k])||0,Number(rs[k])||0);
 return out}
const isEmpty=d=>!d||typeof d!=="object"||!d.records;
const hasProgress=s=>!!(s&&((s.xp||0)>0||Object.keys(s.records||{}).length||Object.keys(s.cards||{}).length||(s.results||[]).length));
/* ---------- Status-Anzeige ---------- */
const LABEL={synced:"Gespeichert",pending:"Speichert …",saving:"Speichert …",offline:"Offline",error:"Nicht synchron"};
function chip(){const s=status;return `<button class="syncchip ${s}" data-act="sync/now" title="${s==="offline"?"Keine Verbindung – dein Fortschritt wird synchronisiert, sobald du wieder online bist.":"Fortschritt wird mit deinem Profil auf allen Geräten gespeichert. Tippen zum Synchronisieren."}">${icon(s==="offline"||s==="error"?"cloudoff":"cloud",16)}<span>${LABEL[s]}</span></button>`}
function setStatus(s){status=s;document.querySelectorAll(".syncslot").forEach(el=>el.innerHTML=chip());document.querySelectorAll("[data-synclast]").forEach(el=>el.textContent=lastText())}
const lastText=()=>meta.last?new Date(meta.last).toLocaleString("de-DE",{weekday:"short",hour:"2-digit",minute:"2-digit"}):"noch nie";
function softRender(){if(document.querySelector("#main input:focus,#main textarea:focus"))return;F.render&&F.render()}
function failed(e){if(e&&e.code==="invalid_session"){try{localStorage.removeItem(AUTH)}catch{}F.render&&F.render();F.toast&&F.toast(`${icon("user",18)}<div><b>Bitte melde dich erneut an</b><span>Deine Sitzung ist abgelaufen. Dein Fortschritt auf diesem Gerät bleibt erhalten.</span></div>`,"",6000);return}
 setStatus(navigator.onLine?"error":"offline")}
/* ---------- Hochladen ---------- */
function schedule(){if(!auth())return;meta.dirty=true;saveMeta();if(status!=="offline")setStatus("pending");clearTimeout(timer);timer=setTimeout(push,1500)}
function push(keepalive=false){if(!auth()||!meta.dirty)return Promise.resolve();if(pushing)return pushing;
 pushing=(async()=>{try{if(!navigator.onLine){setStatus("offline");return}setStatus("saving");
  for(let i=0;i<3;i++){const snap=clone(state),res=await rpc("fa_push",{p_token:auth().token,p_data:snap,p_base_rev:meta.rev},keepalive);
   if(res&&res.ok){meta.rev=res.rev;meta.last=Date.now();meta.dirty=(state.savedAt||0)!==(snap.savedAt||0);saveMeta();setStatus(meta.dirty?"pending":"synced");if(meta.dirty){clearTimeout(timer);timer=setTimeout(push,1500)}return}
   // Konflikt: anderes Gerät hat zwischenzeitlich gespeichert → zusammenführen und erneut senden
   if(!isEmpty(res.data))F.replaceState(merge(clone(state),res.data));meta.rev=res.rev;saveMeta();softRender()}
  setStatus("error")}catch(e){failed(e)}finally{pushing=null}})();return pushing}
/* ---------- Abrufen ---------- */
async function pull(){if(!auth())return;if(!navigator.onLine){setStatus("offline");return}
 try{const res=await rpc("fa_pull",{p_token:auth().token});
  if(res.rev>meta.rev&&!isEmpty(res.data)){if(meta.dirty){F.replaceState(merge(clone(state),res.data));meta.rev=res.rev;saveMeta();schedule()}else{F.replaceState(res.data);meta.rev=res.rev;meta.last=Date.now();saveMeta();setStatus("synced")}softRender()}
  else if(meta.dirty||isEmpty(res.data)){meta.dirty=true;if(res.rev>meta.rev)meta.rev=res.rev;saveMeta();await push()}
  else{meta.last=Date.now();saveMeta();setStatus("synced")}}catch(e){failed(e)}}
/* ---------- Anmelden / Abmelden ---------- */
async function login(name,pass){const res=await rpc("fa_login",{p_profile:name,p_password:pass});
 try{localStorage.setItem(AUTH,JSON.stringify({token:res.token,profile:res.profile}))}catch{}
 if(isEmpty(res.data)){meta={rev:res.rev,dirty:true,last:0}}
 else if(hasProgress(state)){F.replaceState(merge(clone(state),res.data));meta={rev:res.rev,dirty:true,last:0}}
 else{F.replaceState(res.data);meta={rev:res.rev,dirty:false,last:Date.now()}}
 saveMeta();if(meta.dirty)await push();else setStatus("synced");return res}
async function logout(){try{if(meta.dirty)await push()}catch{}const a=auth();try{localStorage.removeItem(AUTH)}catch{}meta={rev:0,dirty:false,last:0};saveMeta();if(a)rpc("fa_logout",{p_token:a.token}).catch(()=>{})}
function markDirty(){meta.dirty=true;saveMeta()}
/* ---------- Auslöser ---------- */
F.onSave=schedule;
document.addEventListener("visibilitychange",()=>{if(document.hidden){if(meta.dirty){clearTimeout(timer);push(true)}}else pull()});
window.addEventListener("online",()=>pull());window.addEventListener("offline",()=>setStatus("offline"));
setInterval(()=>{if(!document.hidden)pull()},60000);
Object.assign(F,{syncAuth:auth,syncLogin:login,syncLogout:logout,syncPull:pull,syncPush:push,syncChip:chip,syncLast:lastText,syncMarkDirty:markDirty,syncMerge:merge});
})();
