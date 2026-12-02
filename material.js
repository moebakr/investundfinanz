(function(){
/* Kursmaterial: PDFs im Ordner material/ und Verlinkung der Fundstellen auf die passende Seite. */
const F=window.F,{icon,esc}=F;
const DOCS={kap1:"kap1-einfuehrung",statisch:"kap2-statisch",kapitalwert:"kap2-kapitalwert",izf:"kap2-interner-zinsfuss",annuitaet:"kap2-annuitaet",amortisation:"kap2-amortisation",unsicherheit:"kap2-unsicherheit",k31:"kap3-1-finanzierung",k32:"kap3-2-eigenfinanzierung",k33:"kap3-3-fremdfinanzierung",k34:"kap3-4-innenfinanzierung",k35:"kap3-5-finanzstruktur"};
for(const l of "abcde")DOCS["blatt"+l]="aufgaben-0804"+l;
for(const d of ["0407","0414","0421","0428a","0428b","0519a","0519b","0616","0714"])DOCS["l"+d]="loesungen-"+d;
// Reihenfolge entspricht F.sources (Kursmaterial-Seite)
const ORDER=["kap1","statisch","kapitalwert","izf","annuitaet","amortisation","unsicherheit","k31","k32","k33","k34","k35","blatta","blattb","blattc","blattd","blatte","l0407","l0414","l0421","l0428a","l0428b","l0519a","l0519b","l0616","l0714"];
const url=(key,page)=>DOCS[key]?`./material/${DOCS[key]}.pdf${page>1?"#page="+page:""}`:null;
function resolve(seg){const s=seg.trim();let key=null,m;
 if((m=s.match(/Lösung(?:en)?\s+(\d\d)\.(\d\d)\.?(?:\s*([ab])\b)?/)))key="l"+m[2]+m[1]+(m[3]||"");
 else if((m=s.match(/Blatt\s+([a-e])\b/)))key="blatt"+m[1];
 else if((m=s.match(/Kap\.\s*3\.(\d)/)))key="k3"+m[1];
 else if(/Kap\.\s*2\s+statisch/.test(s))key="statisch";
 else if(/Kap\.\s*2\s+Kapitalwert/.test(s))key="kapitalwert";
 else if(/Kap\.\s*2\s+Interner/.test(s))key="izf";
 else if(/Kap\.\s*2\s+Annuit/.test(s))key="annuitaet";
 else if(/Kap\.\s*2\s+dyn\.\s*Amort/.test(s))key="amortisation";
 else if(/Kap\.\s*2\s+Unsicher/.test(s))key="unsicherheit";
 else if(/Kap\.\s*1\b/.test(s))key="kap1";
 if(!key||!DOCS[key])return null;const p=s.match(/S\.\s*(\d+)/);return {key,page:p?Number(p[1]):1}}
// Karteikarten nutzen die Kapitelnummern des Skripts (2.1 … 3.5)
function cardDoc(src){const s=String(src);let key=null;
 if(/Kap\.\s*1\./.test(s))key="kap1";else if(/Kap\.\s*2\.[12]/.test(s))key="statisch";
 else if(/Kap\.\s*2\.3/.test(s))key=/IZF/.test(s)?"izf":/Annuit/.test(s)?"annuitaet":/Amortisation|Kritik|Wiederholungsfrage|Übung 2/.test(s)?"amortisation":"kapitalwert";
 else if(/Kap\.\s*2\.4/.test(s))key="unsicherheit";else{const m=s.match(/Kap\.\s*3\.(\d)/);if(m)key="k3"+m[1]}
 return key?url(key,1):null}
const a=(href,text,cls="srclink")=>`<a class="${cls}" href="${esc(href)}" target="_blank" rel="noopener">${esc(text)} ${icon("chev",13)}</a>`;
function srcLinks(source){return `<span class="srclinks">${String(source).split("|").map(seg=>{const r=resolve(seg);return r?a(url(r.key,r.page),seg.trim()):`<span>${esc(seg.trim())}</span>`}).join("")}</span>`}
function cardSrc(src){const u=cardDoc(src);return u?a(u,src+" · im Skript öffnen","srclink small"):`<small>${esc(src)}</small>`}
const docUrl=i=>url(ORDER[i],1);
Object.assign(F,{srcLinks,cardSrc,docUrl,pdfUrl:url});
})();
