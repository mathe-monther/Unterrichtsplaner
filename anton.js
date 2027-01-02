/* ANTON: Hausaufgaben Woche für Woche auswerten.
   Namen und Ergebnisse liegen nur auf diesem Gerät. Sie gehen weder ins Konto noch in die Sicherungen der Planung. */
import*as R from'./reihen.js?v=679fd167';
let A;const C=new Map();
const $=q=>document.querySelector(q),e=s=>A.e(s);
const MODI=[['sterne','Die Sterne'],['gemischt','Halb Bearbeiten, halb Sterne'],['bearbeitet','Nur, ob sie bearbeitet ist']],ZIEL=[[3,'3 Sternen'],[2.5,'2,5 Sternen'],[2,'2 Sternen']],GEW=[['thema','Jedes Thema zählt gleich'],['uebung','Jede Übung zählt gleich']];
const NORMAL={mode:'sterne',target:3,weight:'thema'};
/* Notentabelle: ab x % gibt es y Punkte */
const NOTEN=[[95,15],[90,14],[85,13],[80,12],[75,11],[70,10],[65,9],[60,8],[55,7],[50,6],[45,5],[40,4],[35,3],[20,2],[10,1],[0,0]];
const S=v=>v==null?'':String(v).trim(),hat=(o,k)=>Object.prototype.hasOwnProperty.call(o,k),uid=p=>p+Date.now().toString(36)+Math.random().toString(36).slice(2,7);
/* Überall dieselbe Rundung: Anzeige, Farbe, Punkte, Excel und PDF */
const rund=p=>Math.round(p+1e-9),pz=p=>p==null?'–':rund(p)+' %',farbe=p=>p==null?'n':rund(p)>=80?'g':rund(p)>=50?'m':'s';
const punkte=p=>p==null?null:NOTEN.find(([g])=>rund(p)>=g)?.[1]??0;
const mittel=a=>a.length?a.reduce((x,y)=>x+y,0)/a.length:null,zahlT=n=>String(Math.round(n*10)/10).replace('.',','),coll=new Intl.Collator('de');
const mz=(n,a,b)=>n===1?'1 '+a:n+' '+b;

/* ---------- Kalenderwochen ---------- */
const kwVon=d=>{const[y,m,t]=d.split('-').map(Number),x=new Date(Date.UTC(y,m-1,t));x.setUTCDate(x.getUTCDate()+4-(x.getUTCDay()||7));return{kw:Math.ceil(((x-Date.UTC(x.getUTCFullYear(),0,1))/864e5+1)/7),year:x.getUTCFullYear()}};
const moVon=w=>{const x=new Date(Date.UTC(w.year,0,4));x.setUTCDate(4-(x.getUTCDay()||7)+1+(w.kw-1)*7);return x.toISOString().slice(0,10)};
const sj=d=>+d.slice(0,4)-(d.slice(5)<'08-01'?1:0),kwT=w=>'KW '+w.kw,tage=w=>{const m=moVon(w);return A.spanne(m,A.plus(m,4))};
const nachZeit=(a,b)=>a.year-b.year||a.kw-b.kw,gl=(a,b)=>a.kw===b.kw&&a.year===b.year;
/* Woche, in der gerade Schule ist; in den Ferien die letzte davor */
const freieWo=mo=>[0,1,2,3,4].every(i=>A.schulfrei(A.plus(mo,i)));
const schulwo=()=>{let m=A.montag(A.heute());for(let i=0;i<8&&freieWo(m);i++)m=A.plus(m,-7);return kwVon(m)};
/* Das zweite Halbjahr beginnt in der Woche nach dem Noteneintrag im Jahresplan. Steht dort keiner: nach den Winterferien, bei Q1 bis Q4 nach den Weihnachtsferien.
   Der Noteneintrag wird mitgespeichert, damit alte Schuljahre gleich bleiben, wenn der Jahresplan wechselt. */
const grenze=(k,y)=>{if(/q\s*[1-4]/i.test(k.n))return A.montag(y+1+'-01-04');const n=A.noten(k,y)||C.get(k.id)?.g?.[y];return n?A.plus(A.montag(n),7):A.montag(A.winter(y)||y+1+'-02-01')};
const halb=(k,m)=>m<grenze(k,sj(m))?1:2;
/* Gewählter Zeitraum: U.y Schuljahr, U.h 1 oder 2 (0: ganzes Schuljahr). Vorgabe ist das laufende Halbjahr, ohne Ergebnisse darin das letzte mit Ergebnissen */
function zeit(k,c){const h=A.montag(A.heute()),l=c.weeks.at(-1);if(U.y==null){const m=!l||c.weeks.some(w=>sj(moVon(w))===sj(h)&&halb(k,moVon(w))===halb(k,h))?h:moVon(l);U.y=sj(m);U.h=halb(k,m)}
  const y=U.y,n=`${y}/${String(y+1).slice(2)}`,g=grenze(k,y),frei=d=>!(new Date(d+'T12:00').getDay()%6)||A.schulfrei(d);let a=A.plus(g,-1),b=g;while(frei(a))a=A.plus(a,-1);while(frei(b))b=A.plus(b,1);
  return{js:[...new Set([sj(h),y,...c.weeks.map(w=>sj(moVon(w)))])].sort((a,b)=>b-a),n:U.h?`${U.h}. Halbjahr ${n}`:`Schuljahr ${n}`,drin:w=>{const m=moVon(w);return sj(m)===y&&(!U.h||halb(k,m)===U.h)},bis:a,ab:b}}
/* Zu einer Woche gehen; liegt sie im anderen Halbjahr, wechselt auch das */
const geh=w=>{const k=A.K(U.kid),m=moVon(w);U.v='w';U.w=w.id;if(!zeit(k,C.get(U.kid)).drin(w)){U.y=sj(m);U.h=halb(k,m)}};

/* ---------- Speichern, nur auf dem Gerät ---------- */
const leer=()=>({settings:{...NORMAL},roster:null,mapping:{},g:{},weeks:[]});
const regel=s=>({mode:MODI.some(m=>m[0]===s?.mode)?s.mode:'sterne',target:[2,2.5,3].includes(+s?.target)?+s.target:3,weight:s?.weight==='uebung'?'uebung':'thema'});
function pruefe(c){return{settings:regel(c.settings),roster:Array.isArray(c.roster?.students)?c.roster:null,mapping:c.mapping&&typeof c.mapping==='object'?c.mapping:{},g:Object.fromEntries(Object.entries(c.g||{}).filter(([y,d])=>/^\d{4}$/.test(y)&&/^\d{4}-\d\d-\d\d$/.test(d))),
  weeks:(Array.isArray(c.weeks)?c.weeks:[]).filter(w=>w&&+w.kw>=1&&+w.kw<=53&&+w.year>2000).map(w=>({id:S(w.id)||uid('w'),kw:+w.kw,year:+w.year,topics:(Array.isArray(w.topics)?w.topics:[]).filter(t=>t&&Array.isArray(t.exercises)&&Array.isArray(t.keys)&&t.data&&typeof t.data==='object')})).sort(nachZeit)}}
let info={};
async function laden(kid){info=await A.lokal.hole('anton-info')||{};const d=await A.lokal.hole('anton:'+kid);const c=d?pruefe(d):leer();if(!d&&info.regel)c.settings=regel(info.regel);C.set(kid,c);return c}
async function sichern(kid){const c=C.get(kid),y=sj(A.heute()),n=A.K(kid)&&A.noten(A.K(kid),y);if(n)c.g={...c.g,[y]:n};c.weeks.sort(nachZeit);try{await A.lokal.lege('anton:'+kid,c);info=await A.lokal.hole('anton-info')||{};info={...info,k:{...info.k,[kid]:c.weeks.length||(c.roster?1:0)}};if(!info.k[kid])delete info.k[kid];if(c.weeks.length)info.neu=Date.now();await A.lokal.lege('anton-info',info);return true}catch(q){A.say('Das konnte nicht gespeichert werden. Ist der Speicher auf dem Gerät voll?');return false}}
export async function weg(kid){C.delete(kid);await A.lokal.weg('anton:'+kid);const i=await A.lokal.hole('anton-info');if(i?.k){delete i.k[kid];await A.lokal.lege('anton-info',i)}}

/* ---------- Dateien lesen ---------- */
const skript=u=>new Promise((ok,no)=>{const s=document.createElement('script');s.src=u;s.onload=ok;s.onerror=()=>{s.remove();no(new Error('Dafür braucht der Planer einmal Internet.'))};document.head.append(s)});
export const holeX=async()=>{if(!window.XLSX)await skript('./lib/xlsx.js');return window.XLSX};
const holeP=async()=>{if(!window.jspdf)await skript('./lib/jspdf.js');if(!window.jspdf.jsPDF.API.autoTable)await skript('./lib/jspdf-tabelle.js');return window.jspdf.jsPDF};
async function text(f){const b=await f.arrayBuffer();try{return new TextDecoder('utf-8',{fatal:true}).decode(b)}catch(q){return new TextDecoder('windows-1252').decode(b)}}
export function csv(t){t=t.replace(/^\ufeff/,'');const k=t.split(/\r?\n/,1)[0]||'',d=[',',';','\t'].map(c=>[c,k.split(c).length]).sort((a,b)=>b[1]-a[1])[0][0],z=[];let r=[],f='',q=false;
  for(let i=0;i<t.length;i++){const c=t[i];if(q){if(c==='"'){if(t[i+1]==='"'){f+='"';i++}else q=false}else f+=c}else if(c==='"')q=true;else if(c===d){r.push(f);f=''}else if(c==='\n'){r.push(f);z.push(r);r=[];f=''}else if(c!=='\r')f+=c}
  if(f!==''||r.length){r.push(f);z.push(r)}return z.filter(r=>r.some(v=>v.trim()))}
const num=v=>{if(v==null||v==='')return null;const n=typeof v==='number'?v:parseFloat(String(v).replace(',','.'));return isFinite(n)?n:null};
const istAnton=h=>{const t=(h||[]).map(x=>S(x).toLowerCase());return t.some(x=>/übung|uebung|exercise/.test(x))&&t.some(x=>/stern|pokal|star/.test(x))};
/* „report_dreisatz_7_c_mathe_klasse (2).csv“: Thema, Gruppe und ein Schlüssel, an dem dieselbe Datei wiederzuerkennen ist */
export function ausName(n){let s=n.replace(/\.[^.]+$/,'').replace(/[\s_-]*\(\d+\)$/,'').replace(/(klasse)[\s_-]+\d+$/i,'$1').replace(/^report_/i,'');const key=s.toLowerCase(),c=s.match(/_[a-zäöüß]+_\d+_klasse$/i);if(c)s=s.slice(0,c.index);
  let th=s,gr='';const m=s.match(/_(\d+)_?([a-z])_/i);if(m&&m.index>0){th=s.slice(0,m.index);gr=m[1]+m[2].toLowerCase()}th=th.replace(/_+/g,' ').trim();return{title:th?th[0].toUpperCase()+th.slice(1):n,gr,key}}
export function thema(z,datei){const h=z[0].map(S),ix=(re,f)=>{const i=h.findIndex(x=>re.test(x));return i>=0?i:f},iU=ix(/übung|uebung|exercise/i,0),iN=ix(/^name|schüler|student/i,1),iS=ix(/stern|pokal|star/i,2),iV=ix(/versuch|attempt/i,3),iA=ix(/ausgeblendet|hidden/i,4),ueb=[],um=new Map(),roh=[];
  for(const r of z.slice(1)){const u=S(r[iU]),n=S(r[iN]).replace(/\s+/g,' ');if(!u||!n)continue;if(!um.has(u)){um.set(u,ueb.length);ueb.push(u)}roh.push({u,n,s:num(r[iS]),v:num(r[iV]),a:/^(ja|yes|true|wahr|1)$/i.test(S(r[iA]))})}
  /* Gleiche Namen unterscheidet die Datei nur über die Reihenfolge */
  const da=new Map(),max=new Map();for(const x of roh){const k=x.u+'\0'+x.n,i=(da.get(k)||0)+1;da.set(k,i);x.i=i;max.set(x.n,Math.max(max.get(x.n)||0,i))}
  const data={},keys=[];for(const x of roh){const k=max.get(x.n)>1?`${x.n} (${x.i})`:x.n;if(!hat(data,k)){data[k]=Array(ueb.length).fill(null);keys.push(k)}data[k][um.get(x.u)]=x.s!=null||x.v!=null||x.a?[x.s,x.v,...(x.a?[1]:[])]:null}
  const f=ausName(datei);return{id:uid('t'),fileName:datei,title:f.title,group:f.gr,exercises:ueb,keys,data,dups:[...max].filter(q=>q[1]>1).map(q=>q[0]),added:new Date().toISOString()}}
const norm=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/ß/g,'ss').replace(/ı/g,'i').replace(/[^a-z0-9]+/g,' ').trim();
/* Klassenliste: findet die Zeile mit den Spaltennamen, auch wenn darüber noch eine Überschrift steht */
const VOR=/^(vorname|rufname|first ?name)/i,NACH=/^(nachname|familienname|zuname|last ?name|surname)/i,NAM=/^(name|namen|name ?[,/(].*|sch(ü|ue)ler(in|innen)?([ ,/*:(].*)?|sus|kind|kinder)$/i,ANT=/^anton(-| )?(name)?$/i;
export function liste(z,datei){z=z.map(r=>Array.isArray(r)?r.map(S):[]).filter(r=>r.some(Boolean));const wert=r=>r.reduce((a,c)=>a+(c.length>28?0:VOR.test(c)||NACH.test(c)?3:NAM.test(c)?2:ANT.test(c)?1:0),0);
  let hi=-1,best=0;z.slice(0,12).forEach((r,i)=>{const w=wert(r);if(w>best){best=w;hi=i}});
  const r=z.slice(hi+1),h=hi>=0?z[hi]:[],f=re=>h.findIndex(x=>re.test(x));let iV=f(VOR),iN=f(NACH),iE=f(NAM),iA=f(ANT),sp;
  if(iV>=0&&iN<0&&iE>=0&&iE!==iV){iN=iE;iE=-1}
  if(iV<0&&iN<0&&iE<0){/* Ohne Spaltennamen: höchstens zwei Spalten, in denen fast nur Wörter stehen */
    const b=Math.max(0,...r.map(q=>q.length));sp=[...Array(b).keys()].filter(i=>i!==iA&&r.filter(q=>/^[^\d]{2,}$/.test(q[i]||'')&&norm(q[i]).length>1).length>=Math.max(1,r.length*.6)).slice(0,2);if(!sp.length)return{fileName:datei,students:[],nameInfo:''}}
  const students=[],ids=new Set();for(const q of r){const v=iV>=0?q[iV]||'':'',n=iN>=0?q[iN]||'':'',x=iE>=0?q[iE]||'':'',d=((v||n)?[v,n].filter(Boolean).join(' '):sp?sp.map(i=>q[i]).filter(Boolean).join(' '):x).replace(/\s+/g,' ');
    if(!/[^\d\W]|[^\x00-\x7f]/.test(d)||/^(durchschnitt|summe|gesamt|klassenschnitt|mittelwert|anzahl|stand:|klasse$)/i.test(d))continue;const vn=v||(x?x.includes(',')?S(x.split(',')[1]):x.split(/\s+/)[0]:'');
    let id=norm(d)||'sus',k=2;while(ids.has(id))id=norm(d)+'#'+k++;ids.add(id);students.push({id,display:d,first:vn,last:n,anton:iA>=0?q[iA]||'':''})}
  const sn=[iV,iN,iE].filter(i=>i>=0).map(i=>h[i]);return{fileName:datei,students,nameInfo:sn.join(' und ')}}
/* Was steckt in den Dateien? */
async function lies(fs){const o={themen:[],liste:null,sich:null,f:[]};
  for(const f of fs){const x=(f.name.split('.').pop()||'').toLowerCase();try{let z=null;
    if(x==='pdf'){o.f.push(`„${f.name}“ ist ein PDF. Lade in ANTON bitte die CSV-Datei herunter.`);continue}
    if(x==='json'){const d=JSON.parse(await text(f));if(Array.isArray(d?.classes))o.sich={datei:f.name,d};else o.f.push(`„${f.name}“ ist keine ANTON-Sicherung.`);continue}
    if(/^(xlsx|xls|xlsm|ods)$/.test(x)){const X=await holeX(),w=X.read(await f.arrayBuffer(),{type:'array'}),n=w.SheetNames.find(n=>/^übersicht$/i.test(n.trim()))||w.SheetNames[0];z=X.utils.sheet_to_json(w.Sheets[n],{header:1,defval:'',raw:true,blankrows:false})}
    else if(/^(csv|txt|tsv)$/.test(x))z=csv(await text(f));else{o.f.push(`„${f.name}“ kann ich nicht lesen. Ich brauche die CSV-Dateien aus ANTON, eine Klassenliste oder eine Sicherung.`);continue}
    if(!z.length){o.f.push(`„${f.name}“ ist leer.`);continue}
    if(istAnton(z[0])){const t=thema(z,f.name);t.exercises.length?o.themen.push(t):o.f.push(`In „${f.name}“ stehen keine Übungen.`)}
    else{const l=liste(z,f.name);l.students.length?o.liste=l:o.f.push(`In „${f.name}“ habe ich keine Namen gefunden. Am besten heißt die Spalte „Name“ oder „Vorname“ und „Nachname“.`)}
  }catch(q){console.error(q);o.f.push(/Internet/.test(q?.message)?q.message:`„${f.name}“ konnte nicht gelesen werden.`)}}return o}

/* ---------- ANTON-Namen und Klassenliste ---------- */
const lev=(a,b)=>{if(!a.length)return b.length;if(!b.length)return a.length;let p=Array.from({length:b.length+1},(_,j)=>j);for(let i=1;i<=a.length;i++){const c=[i];for(let j=1;j<=b.length;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));p=c}return p[b.length]},aehn=(a,b)=>1-lev(a,b)/Math.max(a.length,b.length,1);
const wochenN=w=>[...new Set(w.topics.flatMap(t=>t.keys))],alleN=c=>[...new Set(c.weeks.flatMap(wochenN))];
function guete(k,s){const a=norm(k.replace(/\s\(\d+\)$/,''));if(!a)return 0;const at=a.split(' '),d=norm(s.display),v=norm(s.first);if(a===d||a===norm(s.first+' '+s.last)||v&&a===v)return 100;const t=new Set((d+' '+v+' '+norm(s.last)).split(' ').filter(Boolean));if(at.every(x=>t.has(x)))return 92;
  const m=at.reduce((q,x)=>q+Math.max(0,...[...t].map(r=>aehn(x,r))),0)/at.length,v1=v.split(' ')[0];return Math.round(Math.max(80*m,v1&&at[0]===v1?70+20*m:0))}
/* fl: noch zu prüfen */
export function zuordnen(c){const r={a:new Map(),fl:new Set()};if(!c.roster)return r;const ks=alleN(c),da=new Set(ks),be=new Set(),nimm=(i,k)=>{r.a.set(i,k);if(k)be.add(k)},L=c.roster.students;
  for(const s of L)if(hat(c.mapping,s.id)){const k=c.mapping[s.id];if(k===''||da.has(k)&&!be.has(k))nimm(s.id,k)}
  for(const s of L)if(!r.a.has(s.id)&&s.anton&&da.has(s.anton)&&!be.has(s.anton))nimm(s.id,s.anton);
  const p=[];for(const s of L)if(!r.a.has(s.id))for(const k of ks)if(!be.has(k)){const g=guete(k,s);if(g>=45)p.push({s,k,g})}p.sort((a,b)=>b.g-a.g);
  const top=new Map();for(const q of p){const t=top.get(q.k);if(!t)top.set(q.k,{g:q.g,n:1});else if(t.g===q.g)t.n++}
  for(const q of p){if(r.a.has(q.s.id)||be.has(q.k))continue;nimm(q.s.id,q.k);if(q.g<90||/\s\(\d+\)$/.test(q.k)||top.get(q.k).n>1)r.fl.add(q.s.id)}return r}

/* ---------- Auswertung ---------- */
const getan=r=>!!r&&((r[1]||0)>0||(r[0]||0)>0);
const wertU=(r,s)=>{const d=getan(r)?1:0,st=r&&r[0]!=null?Math.min(Math.max(r[0],0)/s.target,1):0;return s.mode==='bearbeitet'?d:s.mode==='sterne'?st:.5*d+.5*st};
export function themaErg(t,k,s){if(!k||!hat(t.data,k))return null;let sum=0,n=0,d=0;const ex=t.exercises.map((u,i)=>{const r=t.data[k][i];if(r&&r[2])return{u,r,weg:1};n++;sum+=wertU(r,s);if(getan(r))d++;return{u,r}});return n?{p:sum/n*100,sum,n,d,ex}:null}
export function wocheErg(w,k,s){const t=w.topics.map(t=>themaErg(t,k,s)),v=t.filter(Boolean),su=f=>v.reduce((a,q)=>a+q[f],0);return{t,d:su('d'),n:su('n'),p:!v.length?null:s.weight==='thema'?mittel(v.map(q=>q.p)):su('sum')/su('n')*100}}
const zeilen=(c,z)=>{const l=c.roster?c.roster.students.map(s=>({id:s.id,n:s.display,k:z.a.get(s.id)||'',fl:z.fl.has(s.id)})):alleN(c).sort(coll.compare).map(k=>({id:'k:'+k,n:k,k}));return l};
const fremde=(c,z,ks)=>{if(!c.roster)return[];const be=new Set([...z.a.values()]);return ks.filter(k=>!be.has(k))};
const regelT=s=>(s.mode==='sterne'?`Pro Übung zählen die Sterne: ${zahlT(s.target)} Sterne sind 100 %, weniger anteilig. Nicht bearbeitet sind 0 %.`:s.mode==='bearbeitet'?'Pro Übung zählt nur, ob sie bearbeitet ist: ja 100 %, nein 0 %.':`Pro Übung: die Hälfte fürs Bearbeiten, die Hälfte für die Sterne (${zahlT(s.target)} Sterne sind die volle Hälfte).`)+' '+(s.weight==='thema'?'Die Woche ist der Mittelwert der Themen.':'Die Woche ist der Mittelwert aller Übungen.');
const notenT='Punkte: ab '+NOTEN.filter(q=>q[1]).map(([g,p])=>g+' % = '+p).join(', ')+', darunter 0.';

/* ---------- Vorschlag: zwei bis drei Übungsreihen für die Woche ---------- */
/* Gespeichert an der Klasse, je Woche: l gezeigte Reihen, o geöffnete. Ergebnisse oder Namen stehen dort nicht. */
const stufe=k=>{const n=+A.kz(k.n).match(/\d+/)?.[0];return/mathe/i.test(k.f)&&n>=5&&n<=13?n:0};
const vorWo=n=>{let m=A.montag(A.heute());if(A.heute()>A.plus(m,4))m=A.plus(m,7);for(let i=0,s=0;i<16;i++,m=A.plus(m,7))if(!freieWo(m)&&s++===n)return m;return null};
function lage(k,mo){const y=sj(mo),L=A.stunden(k.id).filter(s=>sj(s.d)===y),wo=m=>L.filter(s=>A.montag(s.d)===m),hier=wo(mo),T=[...new Set(hier.map(s=>s.th).filter(Boolean))],th=T.length?T:[A.thema(k,mo)].filter(Boolean),vor=L.filter(s=>s.d<mo),
  wochen=f=>[...new Set(L.filter(s=>th.includes(s.th)&&f(s)).map(s=>A.montag(s.d)))].map(m=>wo(m).filter(s=>th.includes(s.th)).map(s=>s.t)),danach=wochen(s=>s.d>A.plus(mo,6)).slice(0,8),davor=wochen(s=>s.d<mo);
  return{stunden:hier.map(s=>s.t),thema:th.join(', '),vorher:vor.slice(-10).map(s=>s.t),danach,davor,frueher:vor.slice(0,-10).flatMap(s=>[s.t,s.th])}}
function dran(k,c,mo){const weg=new Set();for(const[m,w]of Object.entries(k.av||{}))if(m!==mo&&sj(m)===sj(mo))for(const i of w.o||[])if(!w.l||w.l.includes(i))weg.add(i);
  for(const w of c.weeks)if(sj(moVon(w))===sj(mo)&&moVon(w)!==mo)for(const t of w.topics)for(const r of R.REIHEN)if(R.istReihe(r,t.title,t.fileName))weg.add(r.id);
  if(mo===vorWo(1))for(const r of gezeigt(k,c,vorWo(0)))weg.add(r.id);return weg}
const gezeigt=(k,c,mo)=>{const q=k.av?.[mo],l=q?.l?.map(i=>R.REIHEN.find(r=>r.id===i)).filter(Boolean);return l?.length?l:R.auswahl({...lage(k,mo),stufe:stufe(k),weg:dran(k,c,mo)})};
const gruppen=['Passt zu dieser Woche','Zum Wiederholen','Schon verwendet'];
function vorschlag(k,c){if(!stufe(k))return'';const mo=vorWo(U.vn||0);if(!mo)return'';const l=gezeigt(k,c,mo),g=lage(k,mo),o=k.av?.[mo]?.o||[],dies=mo===A.montag(A.heute()),zu=[...new Set(g.stunden)].slice(0,4).join(', ')||g.thema,L=l.length?R.liste({...g,stufe:stufe(k),weg:dran(k,c,mo)}):[],kurs=r=>`${r.k}, ${r.a} Übungen`;
  /* Was in einer anderen Zeile schon steht, fehlt in der Liste; die eigene Reihe ist immer dabei */
  const wahlL=r=>{const da=L.some(q=>q.some(x=>x.id===r.id));return L.map((q,i)=>{const z=[...(i||da?[]:[r]),...q].filter(x=>x.id===r.id||!l.some(y=>y.id===x.id));return z.length?`<optgroup label="${gruppen[i]}">${z.map(x=>`<option value="${e(x.id)}" ${x.id===r.id?'selected':''}>${e(x.n)} (${e(kurs(x))})</option>`).join('')}</optgroup>`:''}).join('')};
  return`<section class="vs"><h2>Vorschlag für ${dies?'diese Woche':'die Woche ab '+A.fmt(mo,{day:'numeric',month:'long'})}</h2>${zu?`<p>Passend zu: ${e(zu)}</p>`:''}${l.map((r,i)=>{const offen=o.includes(r.id),art=L[2]?.some(x=>x.id===r.id)?', schon verwendet':L[1]?.some(x=>x.id===r.id)?', zum Wiederholen':'';return`<div class="vr"><label class="vw"><span><strong>${e(r.n)}</strong><small>${e(kurs(r))}${art}${offen?', <b>geöffnet</b>':''}</small></span>${A.ic('down')}<select data-vw="${i}" aria-label="${i+1}. Übung wählen">${wahlL(r)}</select></label><button class="btn ${offen?'lite':''}" data-an="vso" data-i="${e(r.id)}">In ANTON öffnen</button></div>`}).join('')||`<p class="empty">${g.stunden.length||g.thema?'Dazu gibt es in ANTON nichts Passendes.':'Für diese Woche ist noch nichts geplant.'}</p>`}<button class="txt" data-an="vsw">${U.vn?'Zurück zu dieser Woche':'Nächste Woche zeigen'}</button></section>`}
async function vsMerk(f){const k=A.K(U.kid),c=C.get(U.kid),mo=vorWo(U.vn||0),q=k.av?.[mo]||{},n={l:gezeigt(k,c,mo).map(r=>r.id),o:[...q.o||[]]};if(f(n)!==false)await A.merke(k,{...k.av,[mo]:n})}
function vsTipp(art,i){if(art==='vsw'){U.vn=U.vn?0:1;return neu()}
  window.open(R.adresse(R.REIHEN.find(q=>q.id===i)),'_blank','noopener');return vsMerk(n=>{if(n.o.includes(i))return false;n.o.push(i)})}

/* ---------- Anzeige ---------- */
let U={kid:null};
const neuU=kid=>({kid,v:null,w:null,kl:null,y:null,h:null,so:'liste',auf:new Set()});
const dieWoche=c=>{const l=c.weeks.filter(zeit(A.K(U.kid),c).drin);return l.find(w=>w.id===U.w)||l.at(-1)||null};
export function start(a){A=a;document.addEventListener('visibilitychange',()=>{/* in einem anderen Tab geändert? */
  if(!document.hidden&&U.kid&&$('#anton')&&!$('#dan')?.open)laden(U.kid).then(()=>{if($('#anton'))zeig($('#anton'),A.K(U.kid))})})}
export function zeig(el,k){if(U.kid!==k.id){U=neuU(k.id);C.delete(k.id)}
  const c=C.get(k.id);if(!c){el.innerHTML='<div class="an"><h1>ANTON</h1><p class="ut">Einen Moment …</p></div>';laden(k.id).then(()=>{if(U.kid===k.id&&el.isConnected)zeig(el,k)}).catch(()=>{if(el.isConnected)el.innerHTML='<div class="an"><h1>ANTON</h1><p class="ut">Auf diesem Gerät lässt sich nichts speichern. Ist das Browserfenster privat?</p></div>'});return}
  const z=zeit(k,c),wl=c.weeks.filter(z.drin),w=dieWoche(c),ue=U.v==='u'||!w,y=el.querySelector('.anw')?.scrollLeft||0,x0=el.querySelector('.tw')?.scrollLeft||0,kn=A.kl(A.kz(k.n));
  el.innerHTML=`<div class="an"><h1>ANTON</h1><p class="ut">${e(kn)}</p>${vorschlag(k,c)}${!c.weeks.length?anfang(c):`<div class="ul1"><button class="btn go" data-an="hoch">${A.ic('hoch')}Dateien hochladen</button><button class="btn lite" data-an="liste">Klassenliste</button><button class="btn lite" data-an="regel">Bewertung</button><button class="btn lite" data-an="save">Speichern</button></div>
  <div class="ahz"><div role="group" aria-label="Zeitraum">${[[1,'1. Halbjahr'],[2,'2. Halbjahr'],[0,'Ganzes Schuljahr']].map(([h,n])=>`<button data-an="hj" data-i="${h}" aria-pressed="${U.h===h}">${n}</button>`).join('')}</div>${z.js.length>1?`<select data-sj aria-label="Schuljahr">${z.js.map(y=>`<option value="${y}" ${y===U.y?'selected':''}>${y}/${String(y+1).slice(2)}</option>`).join('')}</select>`:''}<span>${U.h===1?'bis '+A.fmt(z.bis,{day:'numeric',month:'long'}):U.h===2?'ab '+A.fmt(z.ab,{day:'numeric',month:'long'}):''}</span></div>
  <div class="anw"><button data-an="ueb" aria-pressed="${!!ue}">Übersicht</button>${wl.map(x=>`<button data-an="wo" data-i="${e(x.id)}" aria-pressed="${!ue&&x===w}">${kwT(x)}</button>`).join('')}</div>${ue?uebersicht(k,c):woche(k,c,w)}`}
  <p class="anf">Namen und Ergebnisse liegen nur auf diesem Gerät.${A.fremd()?' Auf diesem fremden Computer sind sie nach dem Schließen weg.':c.weeks.length?' '+sichT()+' <button class="txt" data-an="sichsp">Jetzt sichern</button>':''}</p></div>`;
  const q=el.querySelector('.anw'),tw=el.querySelector('.tw');if(tw)tw.scrollLeft=x0;if(q){q.scrollLeft=y;const s=q.querySelector('[aria-pressed=true]');if(s&&(s.offsetLeft+s.offsetWidth>q.scrollLeft+q.clientWidth||s.offsetLeft<q.scrollLeft))q.scrollLeft=s.offsetLeft-q.clientWidth/2}}
const neu=()=>{const el=$('#anton');if(el&&U.kid)zeig(el,A.K(U.kid))};
const sichT=()=>{const d=info.sicher;return d?`Letzte Sicherung: ${A.fmt(d,{day:'numeric',month:'long'})}.`:'Es gibt noch keine Sicherung.'};
const anfang=c=>`<section class="anl"><h2>Noch keine Ergebnisse</h2><p>Lade in ANTON für jedes Thema die CSV-Datei herunter und wähle hier alle auf einmal aus. Du siehst zuerst, was darin steht und in welche Woche es kommt.</p><div class="bs"><button class="btn go" data-an="hoch">${A.ic('hoch')}Dateien hochladen</button><button class="btn lite" data-an="liste">Klassenliste${c.roster?': '+c.roster.students.length+' Namen':''}</button></div><p class="aln">Du hast schon Ergebnisse auf deiner bisherigen ANTON-Seite? Klicke dort auf „Sicherung speichern“ und hier auf <button class="txt" data-an="sichlad">Sicherung laden</button></p></section>`;
function hinweise(c,z,ks){const f=z.fl.size,u=fremde(c,z,ks),d=[...new Set(c.weeks.flatMap(w=>w.topics.flatMap(t=>t.dups||[])))],l=[];
  if(f||u.length)l.push(`<div class="anh"><p>${[f&&`<b>${mz(f,'Name ist','Namen sind')} noch nicht geprüft.</b> Bis dahin können Ergebnisse beim falschen Kind stehen.`,u.length&&`<b>Niemandem zugeordnet:</b> ${u.slice(0,8).map(e).join(', ')}${u.length>8?' und '+(u.length-8)+' weitere':''}.`].filter(Boolean).join('<br>')}</p><button class="btn" data-an="zu">Namen prüfen</button></div>`);
  if(d.length)l.push(`<div class="anh"><p><b>${d.map(e).join(', ')}</b> gibt es in ANTON mehrmals. Die Datei unterscheidet gleiche Namen nur über die Reihenfolge. Sicher ist es erst, wenn die Namen in ANTON verschieden sind, zum Beispiel „${e(d[0])} K.“.</p></div>`);return l.join('')}
const sortiert=(l,p)=>U.so==='liste'?l:[...l].sort((a,b)=>{const x=p(a),y=p(b);return x==null||y==null?(x==null)-(y==null)||coll.compare(a.n,b.n):U.so==='ab'?y-x:x-y});
const kopfN=`<button data-an="so" data-s="liste">Name</button>`,kopfP=t=>`<button data-an="so" data-s="p">${t}${U.so==='ab'?' ↓':U.so==='auf'?' ↑':''}</button>`;
const ch=p=>p==null?'<span class="nix">–</span>':`<s class="${farbe(p)}">${pz(p)}</s>`;
const legende='<p class="anle"><s class="g">ab 80 %</s><s class="m">50 bis 79 %</s><s class="s">unter 50 %</s></p>';
function woche(k,c,w){const s=c.settings,z=zuordnen(c),ks=wochenN(w),l=zeilen(c,z).filter(r=>c.roster||ks.includes(r.k)).map(r=>({...r,e:wocheErg(w,r.k,s)})),m=l.filter(r=>r.e.p!=null),ohne=l.length-m.length,sp=w.topics.length+4;
  const zl=r=>{const an=m.includes(r)&&U.auf.has(r.id);return`<tr class="${r.fl?'pr':''} ${r.fr?'fr':''}"><th scope="row">${e(r.n)}</th>${r.e.t.map(t=>`<td>${t?`<b>${pz(t.p)}</b><small>${t.d} von ${t.n}</small>`:'<span class="nix">–</span>'}</td>`).join('')}<td class="su">${ch(r.e.p)}</td><td class="pk">${punkte(r.e.p)??'–'}</td><td>${r.e.p!=null?`<button class="ico" data-an="auf" data-i="${e(r.id)}" aria-expanded="${an}" aria-label="Einzelne Übungen von ${e(r.n)}">${A.ic(an?'up':'down')}</button>`:''}</td></tr>${an?`<tr class="det"><td colspan="${sp}"><div>${w.topics.map((t,i)=>r.e.t[i]?`<section><h4>${e(t.title)}</h4>${r.e.t[i].ex.map(x=>`<p><span>${e(x.u)}</span><b>${x.weg?'zählt nicht':!getan(x.r)?'offen':(x.r[0]!=null?zahlT(x.r[0])+' ★':'bearbeitet')+(x.r[1]?`, ${mz(x.r[1],'Versuch','Versuche')}`:'')}</b></p>`).join('')}</section>`:'').join('')}</div></td></tr>`:''}`};
  const fr=fremde(c,z,ks).map(q=>({id:'k:'+q,n:q,k:q,fr:1,e:wocheErg(w,q,s)}));fr.forEach(r=>{if(r.e.p!=null)m.push(r)});
  const ms=m.filter(r=>!r.fr);
  return`<header class="anx"><div><h2>${kwT(w)}, ${tage(w)}</h2><p>${ms.length?`Klassenschnitt <b>${pz(mittel(ms.map(r=>r.e.p)))}</b>${[[ms.filter(r=>r.e.d===r.e.n).length,'alles bearbeitet'],[ms.filter(r=>!r.e.d).length,'nichts bearbeitet'],[c.roster?ohne:0,'ohne Daten']].filter(q=>q[0]).map(q=>`, ${q[1]}: ${q[0]}`).join('')}`:'Noch keine Ergebnisse'}</p></div><button class="txt" data-an="wow">${A.ic('pen')}Woche ändern</button></header>${hinweise(c,z,ks)}
  ${w.topics.length?`<div class="tw"><table class="ant"><thead><tr><th>${kopfN}</th>${w.topics.map(t=>`<th><button class="thk" data-an="th" data-i="${e(t.id)}" title="Umbenennen, verschieben oder löschen">${e(t.title)}${A.ic('pen')}</button><small>${mz(t.exercises.length,'Übung','Übungen')}</small></th>`).join('')}<th class="su">${kopfP('Woche')}</th><th>Punkte</th><th></th></tr></thead><tbody>${sortiert(l,r=>r.e.p).map(zl).join('')}${fr.length?`<tr class="tr1"><td colspan="${sp}">Nur in ANTON, niemandem zugeordnet</td></tr>${fr.map(zl).join('')}`:''}</tbody></table></div>${legende}`:'<p class="empty">In dieser Woche ist kein Thema mehr.</p>'}`}
/* Alles, was Übersicht, Excel, PDF und Kopieren brauchen */
function ueb(k,c){const zr=zeit(k,c),ws=c.weeks.filter(zr.drin),z=zuordnen(c),s=c.settings,mach=r=>{const v=ws.map(w=>wocheErg(w,r.k,s).p);return{...r,v,p:mittel(v.filter(x=>x!=null))}};
  const ks=[...new Set(ws.flatMap(wochenN))],l=zeilen(c,z).filter(r=>c.roster||ks.includes(r.k)).map(mach);return{n:zr.n,ws,z,ks,l,fr:fremde(c,z,ks).map(q=>mach({id:'k:'+q,n:q,k:q,fr:1})),sp:ws.map((_,i)=>mittel(l.map(r=>r.v[i]).filter(x=>x!=null))),ges:mittel(l.map(r=>r.p).filter(x=>x!=null))}}
function uebersicht(k,c){const o=ueb(k,c),zl=r=>`<tr class="${r.fl?'pr':''} ${r.fr?'fr':''}"><th scope="row">${e(r.n)}</th>${r.v.map(v=>`<td>${ch(v)}</td>`).join('')}<td class="su">${r.p==null?'<span class="nix">–</span>':`<b>${pz(r.p)}</b>`}</td><td class="pk">${punkte(r.p)??'–'}</td></tr>`;
  return`<header class="anx"><div><h2>Übersicht, ${o.n}</h2>${o.ws.length?`<p>${mz(o.ws.length,'Woche','Wochen')}, Durchschnitt <b>${pz(o.ges)}</b></p>`:''}</div></header>${o.ws.length?hinweise(c,o.z,o.ks):''}
  ${o.ws.length?`<div class="tw"><table class="ant"><thead><tr><th>${kopfN}</th>${o.ws.map(w=>`<th><button data-an="wo" data-i="${e(w.id)}" title="${tage(w)}">${kwT(w)}</button></th>`).join('')}<th class="su">${kopfP('Schnitt')}</th><th>Punkte</th></tr></thead><tbody>${sortiert(o.l,r=>r.p).map(zl).join('')}${o.fr.length?`<tr class="tr1"><td colspan="${o.ws.length+3}">Nur in ANTON, niemandem zugeordnet</td></tr>${o.fr.map(zl).join('')}`:''}</tbody><tfoot><tr><th scope="row">Klasse</th>${o.sp.map(v=>`<td>${pz(v)}</td>`).join('')}<td class="su">${pz(o.ges)}</td><td></td></tr></tfoot></table></div>${legende}`:'<p class="empty">In diesem Zeitraum gibt es noch keine Ergebnisse.</p>'}`}

/* ---------- Fenster ---------- */
let DL=null;
function dlg(h,breit){DL=null;let d=$('#dan');if(!d){d=document.createElement('dialog');d.id='dan';d.setAttribute('aria-labelledby','dant');d.innerHTML='<form method="dialog"></form>';document.body.append(d);d.querySelector('form').onsubmit=v=>{v.preventDefault();DL?.ok?.()}}
  d.classList.toggle('breit',!!breit);d.firstChild.innerHTML=h;if(!d.open)d.showModal();d.scrollTop=0;return d}
const zu=()=>{$('#dan')?.close();DL=null},kn=(t,z='Abbrechen')=>`<div class="acts">${t?`<button class="btn">${t}</button>`:''}<button class="btn lite" type="button" data-close>${z}</button></div>`;
const wahl=(id,l,w)=>`<select id="${id}">${l.map(([v,t])=>`<option value="${e(v)}" ${String(v)===String(w)?'selected':''}>${e(t)}</option>`).join('')}</select>`;
/* Wochen zur Auswahl: das ganze Schuljahr ohne Ferien, neueste zuerst */
function wochenL(c,dazu){const h=A.montag(A.heute()),y=sj(A.heute()),l=[];for(let m=h;sj(m)===y&&l.length<60;m=A.plus(m,-7))if(!freieWo(m)||c.weeks.some(w=>moVon(w)===m))l.push(m);if(dazu&&!l.includes(dazu))l.push(dazu);for(const w of c.weeks)if(!l.includes(moVon(w)))l.push(moVon(w));l.sort().reverse();
  return l.map(m=>{const w=kwVon(m),d=c.weeks.find(x=>gl(x,w));return[m,`${kwT(w)}, ${tage(w)}${m===h?' (diese Woche)':''}${d?.topics.length?', '+mz(d.topics.length,'Thema','Themen')+' da':''}`]})}
const wocheAn=(c,m)=>{const q=kwVon(m);let w=c.weeks.find(x=>gl(x,q));if(!w){w={id:uid('w'),...q,topics:[]};c.weeks.push(w);c.weeks.sort(nachZeit)}return w};
/* Dieselbe Datei noch einmal: ersetzt den alten Stand, der eigene Name des Themas bleibt */
function dazu(w,ts){let n=0;for(const t of ts){const k=ausName(t.fileName).key,i=w.topics.findIndex(x=>ausName(x.fileName).key===k);if(i<0)w.topics.push(t);else{const a=w.topics[i];w.topics[i]={...t,id:a.id,title:a.title===ausName(a.fileName).title?t.title:a.title};n++}}return n}
async function dateien(fs){if(!fs.length||!U.kid)return;const kid=U.kid,c=C.get(kid)||await laden(kid),o=await lies([...fs]);if(kid!==U.kid)return;
  if(o.sich)return sichDlg(o.sich);if(o.themen.length)return hochDlg(o);if(o.liste)return listeDlg(o.liste,o.f);if(o.f.length)dlg(`<h2 id="dant">Das hat nicht geklappt</h2>${o.f.map(x=>`<p>${e(x)}</p>`).join('')}${kn('','Schließen')}`)}
function hochDlg(o){const kid=U.kid,k=A.K(kid),c=C.get(kid),eig=A.kz(k.n).match(/^(\d+)\s*([a-z])$/i),ek=eig&&(eig[1]+eig[2]).toLowerCase(),std=moVon(c.weeks.find(w=>w.id===U.kl)||schulwo());
  const falsch=t=>ek&&t.group&&t.group!==ek;
  dlg(`<h2 id="dant">ANTON-Dateien, ${e(A.kl(A.kz(k.n)))}</h2><label for="an-wo">In welche Woche?</label>${wahl('an-wo',wochenL(c,std),std)}<div class="anli">${o.themen.map((t,i)=>`<label class="hk"><input type="checkbox" data-t="${i}" ${falsch(t)?'':'checked'}><span>${e(t.title)}<small>${mz(t.exercises.length,'Übung','Übungen')}, ${mz(t.keys.length,'Name','Namen')}<i data-er="${i}"></i></small>${falsch(t)?`<small class="ro1">Diese Datei gehört zur ${e(t.group)}, nicht zur ${e(ek)}.</small>`:''}</span></label>`).join('')}</div>${o.liste?`<p>Dazu eine Klassenliste mit ${o.liste.students.length} Namen. Sie kommt danach dran.</p>`:''}${o.f.map(x=>`<p class="ro1">${e(x)}</p>`).join('')}${kn('Übernehmen')}`);
  const er=()=>{const q=kwVon($('#an-wo').value),w=c.weeks.find(x=>gl(x,q));o.themen.forEach((t,i)=>{$(`[data-er="${i}"]`).textContent=w?.topics.some(x=>ausName(x.fileName).key===ausName(t.fileName).key)?', ersetzt den bisherigen Stand':''})};$('#an-wo').onchange=er;er();
  DL={ok:async()=>{const ts=o.themen.filter((_,i)=>$(`#dan [data-t="${i}"]`).checked);if(!ts.length)return A.say('Wähle mindestens eine Datei aus.');const w=wocheAn(c,$('#an-wo').value);dazu(w,ts);zu();U.auf.clear();U.kl=null;geh(w);const ok=await sichern(kid);neu();if(ok)A.say(`${mz(ts.length,'Thema steht','Themen stehen')} jetzt in ${kwT(w)}.`);if(o.liste)listeDlg(o.liste,[])}}}
function listeDlg(neuL,f=[]){const kid=U.kid,c=C.get(kid),r=c.roster,k=A.kl(A.kz(A.K(kid).n));
  if(!neuL){dlg(`<h2 id="dant">Klassenliste, ${e(k)}</h2><p>${r?`${mz(r.students.length,'Name','Namen')} aus „${e(r.fileName)}“.`:'Die Liste ist freiwillig. Mit ihr siehst du die vollen Namen in deiner Reihenfolge und wer in ANTON fehlt.'}</p><div class="acts"><button class="btn" type="button" data-an="listew">${r?'Andere Liste wählen':'Liste wählen'}</button>${r&&c.weeks.length?'<button class="btn lite" type="button" data-an="zu">Namen prüfen</button>':''}${r?'<button class="btn lite" type="button" data-an="listeweg">Entfernen</button>':''}<button class="btn lite" type="button" data-close>Schließen</button></div><small>Excel oder CSV mit einer Spalte „Name“ oder „Vorname“ und „Nachname“.</small>`);return}
  dlg(`<h2 id="dant">Klassenliste, ${e(k)}</h2><h3>${mz(neuL.students.length,'Name','Namen')} gefunden</h3><ol class="ann">${neuL.students.map(s=>`<li>${e(s.display)}</li>`).join('')}</ol>${r?`<p>Sie ersetzt die bisherige Liste mit ${r.students.length} Namen.</p>`:''}${f.map(x=>`<p class="ro1">${e(x)}</p>`).join('')}${kn('Übernehmen')}`,1);
  DL={ok:async()=>{const ids=new Set(neuL.students.map(s=>s.id));c.roster=neuL;c.mapping=Object.fromEntries(Object.entries(c.mapping).filter(([i])=>ids.has(i)));zu();const ok=await sichern(kid);neu();const z=zuordnen(c);if(ok&&c.weeks.length&&(z.fl.size||fremde(c,z,alleN(c)).length))zuDlg();else if(ok)A.say('Die Klassenliste ist gespeichert.')}}}
/* Wer ist wer? Unsichere stehen oben */
function zuDlg(){const kid=U.kid,c=C.get(kid),z=zuordnen(c),ks=alleN(c).sort(coll.compare),L=[...c.roster.students].sort((a,b)=>rang(a)-rang(b)),w=new Map(z.a);function rang(s){return z.fl.has(s.id)?0:z.a.get(s.id)?2:1}
  const zeig1=()=>{const be=new Set([...w.values()]),fr=ks.filter(k=>!be.has(k));$('#an-fr').innerHTML=fr.length?`<b>Noch niemandem zugeordnet:</b> ${fr.map(e).join(', ')}`:'Alle ANTON-Namen sind zugeordnet.'};
  dlg(`<h2 id="dant">Namen prüfen</h2><p>Links steht deine Klassenliste, rechts der Name aus ANTON. Das gilt für alle Wochen.</p><p id="an-fr"></p><div class="anz1">${L.map(s=>`<label class="${z.fl.has(s.id)?'pr':''}"><span>${e(s.display)}${z.fl.has(s.id)?'<small>Bitte prüfen</small>':''}</span><select data-z="${e(s.id)}"><option value="">Keiner</option>${ks.map(k=>`<option ${k===z.a.get(s.id)?'selected':''}>${e(k)}</option>`).join('')}</select></label>`).join('')}</div>${kn('Passt, speichern')}`,1);zeig1();
  $('#dan').querySelectorAll('[data-z]').forEach(q=>{const v0=()=>w.get(q.dataset.z)||'';q.onchange=()=>{const v=q.value;if(v)for(const[i,k]of w)if(k===v&&i!==q.dataset.z){w.set(i,'');const o=$('#dan').querySelector(`[data-z="${CSS.escape(i)}"]`);if(o)o.value=''}w.set(q.dataset.z,v);zeig1()};q.value=v0()});
  /* Wer heute noch nicht in ANTON ist, darf später von selbst gefunden werden */
  DL={ok:async()=>{const m={};for(const s of c.roster.students){const k=w.get(s.id)||'';if(k||z.a.get(s.id))m[s.id]=k}c.mapping=m;zu();if(await sichern(kid))A.say('Die Namen sind geprüft.');neu()}}}
function regelDlg(){const kid=U.kid,c=C.get(kid),s=c.settings;dlg(`<h2 id="dant">Bewertung, ${e(A.kl(A.kz(A.K(kid).n)))}</h2><label for="an-m">Was zählt bei einer Übung?</label>${wahl('an-m',MODI,s.mode)}<div id="an-zb"><label for="an-z">100 % gibt es ab</label>${wahl('an-z',ZIEL,s.target)}</div><label for="an-g">Wie zählt die Woche?</label>${wahl('an-g',GEW,s.weight)}<p class="anr" id="an-t"></p><small>${notenT}</small><small>Gilt für alle Wochen dieser Klasse.</small>${kn('Speichern')}`);
  const l=()=>regel({mode:$('#an-m').value,target:$('#an-z').value,weight:$('#an-g').value}),t=()=>{$('#an-t').textContent=regelT(l());$('#an-zb').hidden=$('#an-m').value==='bearbeitet'};for(const i of['m','z','g'])$('#an-'+i).onchange=t;t();
  DL={ok:async()=>{c.settings=l();info=await A.lokal.hole('anton-info')||{};info.regel=c.settings;await A.lokal.lege('anton-info',info);zu();await sichern(kid);neu();A.say('Die Bewertung ist gespeichert.')}}}
function saveDlg(){const c=C.get(U.kid),w=dieWoche(c),ue=U.v==='u',o=ueb(A.K(U.kid),c);dlg(`<h2 id="dant">Speichern</h2><h3>Als Datei</h3>${!w?`<p>Im ${o.n} gibt es noch keine Ergebnisse. Wähle oben einen anderen Zeitraum.</p>`:`<p>${o.n}, ${mz(o.ws.length,'Woche','Wochen')}. Den Zeitraum wählst du oben auf der Seite.</p><div class="acts an0"><button class="btn" type="button" data-an="xl">Excel</button><button class="btn lite" type="button" data-an="pu">PDF Übersicht</button><button class="btn lite" type="button" data-an="pw">PDF ${kwT(w)}</button><button class="btn lite" type="button" data-an="kop">${ue?'Übersicht':kwT(w)} kopieren</button></div>`}
  <h3>Sicherung</h3><p>Die Ergebnisse liegen nur auf diesem Gerät. Speichere ab und zu eine Sicherung mit allen Klassen. Damit kommen sie auch auf ein anderes Gerät.${info.sicher?' '+sichT():''}</p><div class="acts an0"><button class="btn" type="button" data-an="sichsp">Sicherung speichern</button><button class="btn lite" type="button" data-an="sichlad">Sicherung laden</button></div><p id="an-s" role="status"></p><div class="acts"><button class="btn lite" type="button" data-close>Schließen</button><button class="txt del" type="button" data-an="alles">Ergebnisse dieser Klasse löschen</button></div>`)}
function themaDlg(i){const kid=U.kid,c=C.get(kid),w=dieWoche(c),t=w.topics.find(x=>x.id===i);if(!t)return;const m=moVon(w);dlg(`<h2 id="dant">Thema ändern</h2><label for="an-n">Name</label><input id="an-n" maxlength="80" value="${e(t.title)}" autocomplete="off"><label for="an-wo">Woche</label>${wahl('an-wo',wochenL(c,m),m)}<small>Aus der Datei ${e(t.fileName)}</small><div class="acts"><button class="btn">Speichern</button><button class="btn lite" type="button" data-close>Abbrechen</button><button class="txt del" type="button" data-an="thweg" data-i="${e(i)}">Löschen</button></div>`);
  DL={ok:async()=>{t.title=S($('#an-n').value).replace(/\s+/g,' ')||ausName(t.fileName).title;const n=$('#an-wo').value;if(n!==m){w.topics=w.topics.filter(x=>x!==t);const q=wocheAn(c,n);dazu(q,[t]);if(!w.topics.length)c.weeks=c.weeks.filter(x=>x!==w);geh(q)}zu();await sichern(kid);neu()}}}
function wocheDlg(){const kid=U.kid,c=C.get(kid),w=dieWoche(c),m=moVon(w);dlg(`<h2 id="dant">${kwT(w)} ändern</h2><label for="an-wo">Zu welcher Woche gehören die Ergebnisse?</label>${wahl('an-wo',wochenL(c,m),m)}<small>Steht dort schon etwas, kommen die Themen dazu.</small><div class="acts"><button class="btn">Speichern</button><button class="btn lite" type="button" data-close>Abbrechen</button><button class="txt del" type="button" data-an="woweg">Woche löschen</button></div>`);
  DL={ok:async()=>{const n=$('#an-wo').value;if(n!==m){const q=kwVon(n),z=c.weeks.find(x=>gl(x,q));if(z){dazu(z,w.topics);c.weeks=c.weeks.filter(x=>x!==w);geh(z)}else Object.assign(w,q),geh(w)}zu();await sichern(kid);neu()}}}

/* ---------- Sicherung: gleiche Form wie auf der früheren ANTON-Seite ---------- */
const ab=(n,b)=>{const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=n;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),20000)};
export async function sicherung(){const i=await A.lokal.hole('anton-info')||{},cl=[];for(const kid of Object.keys(i.k||{})){const c=await A.lokal.hole('anton:'+kid);if(c)cl.push({id:kid,name:A.kz(A.K(kid)?.n||'Klasse'),groupSlug:'',...c})}if(!cl.length)return false;
  ab(`ANTON-Sicherung_${A.heute()}.json`,new Blob([JSON.stringify({app:'anton-wochenbewertung',version:2,classes:cl,activeClassId:cl[0].id,defaults:i.regel||NORMAL,lastBackup:new Date().toISOString()})],{type:'application/json'}));info={...i,sicher:A.heute()};await A.lokal.lege('anton-info',info);return true}
function sichDlg(s){const kid=U.kid,cl=s.d.classes.filter(c=>c&&typeof c==='object').map(c=>({n:S(c.name)||'Klasse',c:pruefe(c)})).filter(q=>q.c.weeks.length||q.c.roster),ks=A.klassen(),kern=n=>{const m=norm(n).match(/(\d+)\s*(q\s*\d|[a-z](?![a-z]))?/);return m?m[0].replace(/\s+/g,''):norm(n)};
  if(!cl.length)return dlg(`<h2 id="dant">Sicherung laden</h2><p>In „${e(s.datei)}“ stehen keine Ergebnisse.</p>${kn('','Schließen')}`);
  const pass=n=>{const t=ks.filter(k=>kern(k.n)===kern(n));return t.length===1?t[0].id:cl.length===1?kid:''};
  dlg(`<h2 id="dant">Sicherung laden</h2><p>Welche Klasse gehört wohin? Was hier schon steht, bleibt. Gibt es ein Thema zweimal, gilt die neuere Datei.</p><div class="anz1">${cl.map((q,i)=>`<label><span>${e(q.n)}<small>${mz(q.c.weeks.length,'Woche','Wochen')}${q.c.roster?', '+q.c.roster.students.length+' Namen':''}</small></span>${wahl('an-k'+i,[['','Nicht übernehmen'],...ks.map(k=>[k.id,A.kl(A.kz(k.n))])],pass(q.n))}</label>`).join('')}</div>${kn('Übernehmen')}`,1);
  DL={ok:async()=>{const z=cl.map((q,i)=>[$('#an-k'+i).value,q.c]).filter(q=>q[0]);if(!z.length)return A.say('Wähle mindestens eine Klasse aus.');for(const[i,n]of z){const c=C.get(i)||await laden(i),leerW=!c.weeks.length;
      for(const w of n.weeks){const q=c.weeks.find(x=>gl(x,w));if(!q){c.weeks.push({...w,id:uid('w')});continue}for(const t of w.topics){const a=q.topics.find(x=>ausName(x.fileName).key===ausName(t.fileName).key);if(!a)q.topics.push(t);else if((t.added||'')>(a.added||''))q.topics[q.topics.indexOf(a)]=t}}
      if(leerW)c.settings=n.settings;c.g={...n.g,...c.g};if(!c.roster){c.roster=n.roster;c.mapping=n.mapping}else c.mapping={...n.mapping,...c.mapping};await sichern(i)}zu();Object.assign(U,{v:'u',w:null,kl:null,y:null});neu();A.say(`${mz(z.length,'Klasse ist','Klassen sind')} übernommen.`)}}}

/* ---------- Excel, PDF, Kopieren ---------- */
const datei=s=>A.kz(s).replace(/[^\wäöüÄÖÜß-]+/g,'-').replace(/^-|-$/g,'')||'Klasse',status=t=>{const q=$('#an-s');if(q)q.textContent=t;else A.say(t)};
export function mappe(X,k,c){const o=ueb(k,c),s=c.settings,L=X.utils.encode_col,R=c.roster?1:0,B=1+R,W=o.ws.length,kn=A.kl(A.kz(k.n)),P='0" %"',wb=X.utils.book_new();
  /* In den Zellen stehen die genauen Werte, gerundet wird nur die Anzeige. So kommt Excel auf dieselben Punkte. */
  const kopf=['Name',...(R?['ANTON-Name']:[]),...o.ws.map(kwT),'Durchschnitt','Punkte'],ws=X.utils.aoa_to_sheet([[`ANTON-Hausaufgaben, ${kn}, ${o.n}`],[`Stand ${A.fmt(A.heute(),{day:'numeric',month:'long',year:'numeric'})}. ${regelT(s)}`],[],kopf,...o.l.map(r=>[r.n,...(R?[r.k]:[])])]),setz=(r,i,v,f,z)=>{if(v==null&&!f)return;if(v!=null)v=Math.round(v*1e6)/1e6;ws[X.utils.encode_cell({r,c:i})]=v==null?{t:'s',v:'',f}:{t:'n',v,...(f?{f}:{}),...(z?{z}:{})}};
  const n0=4,n1=n0+o.l.length;o.l.forEach((r,j)=>{const z=n0+j,x=z+1,a=L(B+W)+x;r.v.forEach((v,i)=>setz(z,B+i,v,null,P));setz(z,B+W,r.p,`IFERROR(AVERAGE(${L(B)}${x}:${L(B+W-1)}${x}),"")`,P);setz(z,B+W+1,punkte(r.p),`IF(${a}="","",LOOKUP(ROUND(${a},0),{${NOTEN.map(q=>q[0]).reverse()}},{${NOTEN.map(q=>q[1]).reverse()}}))`)});
  ws[X.utils.encode_cell({r:n1,c:0})]={t:'s',v:'Klasse'};[...o.sp,o.ges].forEach((v,i)=>setz(n1,B+i,v,`IFERROR(AVERAGE(${L(B+i)}${n0+1}:${L(B+i)}${n1}),"")`,P));ws['!ref']=X.utils.encode_range({s:{r:0,c:0},e:{r:n1,c:B+W+1}});
  const br=z=>{const b=[];z.forEach(r=>r.forEach((v,i)=>b[i]=Math.max(b[i]||7,Math.min(40,String(v??'').length+2))));return b.map(wch=>({wch}))};ws['!cols']=br([kopf,...o.l.map(r=>[r.n,...(R?[r.k]:[])])]);X.utils.book_append_sheet(wb,ws,'Übersicht');const nm=new Set(['Übersicht']);
  for(const w of o.ws){const h=['Name',...(R?['ANTON-Name']:[]),...w.topics.flatMap(t=>[t.title,'bearbeitet']),'Woche','Punkte'],ks=wochenN(w),l=zeilen(c,o.z).filter(r=>R||ks.includes(r.k)).map(r=>({...r,e:wocheErg(w,r.k,s)})),d=[[`ANTON-Hausaufgaben, ${kn}, ${kwT(w)}, ${tage(w)}`],[regelT(s)],[],h,...l.map(r=>[r.n,...(R?[r.k]:[]),...r.e.t.flatMap(t=>t?[t.p,`${t.d} von ${t.n}`]:[null,null]),r.e.p,punkte(r.e.p)]),[],['Übungen'],...w.topics.map(t=>[t.title,t.exercises.join(', ')])],q=X.utils.aoa_to_sheet(d);
    for(let r=4;r<4+l.length;r++)for(let i=B;i<h.length-1;i++){const z=q[X.utils.encode_cell({r,c:i})];if(z?.t==='n')z.z=P}q['!cols']=br(d.slice(3,4+l.length).map(r=>r.map(v=>typeof v==='number'?rund(v)+' %':v)));let n=kwT(w),i=2;while(nm.has(n))n=`${kwT(w)} (${i++})`;nm.add(n);X.utils.book_append_sheet(wb,q,n)}return{wb,o}}
const hjN=()=>U.h?`_${U.h}-Halbjahr`:'_Schuljahr';
async function excel(){const k=A.K(U.kid),c=C.get(U.kid);status('Die Datei wird erstellt …');try{const X=await holeX(),{wb}=mappe(X,k,c),n=`ANTON_${datei(k.n)}${hjN()}_${A.heute()}.xlsx`;ab(n,new Blob([X.write(wb,{bookType:'xlsx',type:'array'})],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'}));status('Gespeichert: '+n)}catch(q){console.error(q);status(q?.message||'Das hat nicht geklappt.')}}
const FA={g:[207,230,227],m:null,s:[251,217,200]};
/* Mit der Schrift des Planers, damit Şeyma und Yağmur auch im PDF richtig geschrieben sind */
async function pdf(titel,unter,kopf,zl,pr,name){status('Das PDF wird erstellt …');try{const P=await holeP(),sch=await Promise.all(['400','800'].map(async g=>{const r=await fetch(`./lib/nunito-${g}.ttf`);if(!r.ok)throw new Error('Dafür braucht der Planer einmal Internet.');const b=new Uint8Array(await r.arrayBuffer());let s='';for(let i=0;i<b.length;i+=8192)s+=String.fromCharCode(...b.subarray(i,i+8192));return btoa(s)})),quer=kopf.length>12,d=new P({orientation:quer?'landscape':'portrait',unit:'mm',format:'a4'});
  d.addFileToVFS('n4.ttf',sch[0]);d.addFont('n4.ttf','Nunito','normal');d.addFileToVFS('n8.ttf',sch[1]);d.addFont('n8.ttf','Nunito','bold');const b=d.internal.pageSize.getWidth(),h=d.internal.pageSize.getHeight();
  d.setFont('Nunito','bold');d.setFontSize(17);d.setTextColor(30,74,80);d.text(titel,14,18);d.setFont('Nunito','normal');d.setFontSize(9.5);d.setTextColor(90,105,107);const u=d.splitTextToSize(unter,b-28);d.text(u,14,24.5);
  d.autoTable({startY:25+u.length*4.4+2,head:[kopf],body:zl,theme:'plain',margin:{left:14,right:14,bottom:15,top:14},styles:{font:'Nunito',fontSize:kopf.length>22?6.5:kopf.length>14?7.8:kopf.length>8?8.6:10,cellPadding:1.5,halign:'center',valign:'middle',lineColor:[223,229,228],lineWidth:.2,textColor:[29,43,45]},headStyles:{fillColor:[30,74,80],textColor:255,fontStyle:'bold'},columnStyles:{0:{halign:'left',fontStyle:'bold'}},
    didParseCell:q=>{if(q.column.index===0)q.cell.styles.halign='left';if(q.section!=='body')return;const p=pr[q.row.index]?.[q.column.index];if(p!=null&&FA[farbe(p)])q.cell.styles.fillColor=FA[farbe(p)];if(!pr[q.row.index]){q.cell.styles.fontStyle='bold';q.cell.styles.fillColor=[241,245,244]}if(q.column.index>=kopf.length-2)q.cell.styles.fontStyle='bold'}});
  const n=d.getNumberOfPages();for(let i=1;i<=n;i++){d.setPage(i);d.setFont('Nunito','normal');d.setFontSize(8.5);d.setTextColor(90,105,107);d.text('Erstellt am '+A.fmt(A.heute(),{day:'numeric',month:'long',year:'numeric'}),14,h-7);d.text(`Seite ${i} von ${n}`,b-14,h-7,{align:'right'})}
  ab(name,d.output('blob'));status('Gespeichert: '+name)}catch(q){console.error(q);status(q?.message||'Das hat nicht geklappt.')}}
function pdfW(){const k=A.K(U.kid),c=C.get(U.kid),w=dieWoche(c),z=zuordnen(c),ks=wochenN(w),l=zeilen(c,z).filter(r=>c.roster||ks.includes(r.k)).map(r=>({...r,e:wocheErg(w,r.k,c.settings)})),sp=w.topics.map((_,i)=>mittel(l.map(r=>r.e.t[i]?.p).filter(x=>x!=null)));
  return pdf(`ANTON, ${A.kl(A.kz(k.n))}, ${kwT(w)} (${tage(w)})`,`${regelT(c.settings)} Themen: ${w.topics.map(t=>`${t.title} (${mz(t.exercises.length,'Übung','Übungen')})`).join(', ')}.`,['Name',...w.topics.map(t=>t.title),'Bearbeitet','Woche','Punkte'],[...l.map(r=>[r.n,...r.e.t.map(t=>pz(t?.p)),r.e.n?`${r.e.d} von ${r.e.n}`:'–',pz(r.e.p),String(punkte(r.e.p)??'–')]),['Klasse',...sp.map(pz),'',pz(mittel(l.map(r=>r.e.p).filter(x=>x!=null))),'']],l.map(r=>[null,...r.e.t.map(t=>t?.p),null,r.e.p]),`ANTON_${datei(k.n)}_KW${w.kw}.pdf`)}
function pdfU(){const k=A.K(U.kid),c=C.get(U.kid),o=ueb(k,c);return pdf(`ANTON, ${A.kl(A.kz(k.n))}, ${o.n}`,`${mz(o.ws.length,'Woche','Wochen')}. ${regelT(c.settings)} Der Schnitt zählt nur Wochen mit Ergebnissen.`,['Name',...o.ws.map(kwT),'Schnitt','Punkte'],[...o.l.map(r=>[r.n,...r.v.map(pz),pz(r.p),String(punkte(r.p)??'–')]),['Klasse',...o.sp.map(pz),pz(o.ges),'']],o.l.map(r=>[null,...r.v,r.p]),`ANTON_${datei(k.n)}_Uebersicht${hjN()}_${A.heute()}.pdf`)}
function kopieren(){const k=A.K(U.kid),c=C.get(U.kid),r0=p=>p==null?'':rund(p);let z;if(U.v==='u'){const o=ueb(k,c);z=[['Name',...o.ws.map(kwT),'Schnitt','Punkte'],...o.l.map(r=>[r.n,...r.v.map(r0),r0(r.p),punkte(r.p)??''])]}else{const w=dieWoche(c),x=zuordnen(c),ks=wochenN(w);z=[['Name',...w.topics.map(t=>t.title),kwT(w),'Punkte'],...zeilen(c,x).filter(r=>c.roster||ks.includes(r.k)).map(r=>{const q=wocheErg(w,r.k,c.settings);return[r.n,...q.t.map(t=>r0(t?.p)),r0(q.p),punkte(q.p)??'']})]}
  const t=z.map(r=>r.join('\t')).join('\n');(navigator.clipboard?.writeText(t)||Promise.reject()).then(()=>status('Kopiert. Füge es in Excel ein.'),()=>status('Kopieren geht in diesem Browser nicht. Nimm bitte die Excel-Datei.'))}

/* ---------- Tippen ---------- */
function waehle(art){let i=$('#an-i');if(!i){i=document.createElement('input');i.type='file';i.id='an-i';i.hidden=true;document.body.append(i);i.onchange=()=>{const f=[...i.files];i.value='';dateien(f)}}i.multiple=art==='hoch';i.accept=art==='sich'?'.json,application/json':art==='liste'?'.xlsx,.xls,.xlsm,.ods,.csv,.txt':'.csv,.txt,.xlsx,.xls,.json';i.click()}
export const drop=f=>dateien(f);
export function tipp(b){const c=C.get(U.kid),i=b.dataset.i;if(!c)return;
  switch(b.dataset.an){
    case'vso':case'vsw':return vsTipp(b.dataset.an,i);
    case'hoch':return waehle('hoch');case'liste':return listeDlg();case'listew':return waehle('liste');case'regel':return regelDlg();case'save':return saveDlg();case'zu':return zuDlg();
    case'listeweg':return A.zweimal(b,'Wirklich entfernen?',async()=>{c.roster=null;c.mapping={};zu();await sichern(U.kid);neu()});
    case'ueb':U.v='u';return neu();case'wo':U.v='w';U.w=U.kl=i;U.auf.clear();return neu();
    case'hj':U.h=+i;U.v='u';U.kl=null;return neu();
    case'so':U.so=b.dataset.s==='liste'?'liste':U.so==='ab'?'auf':'ab';return neu();
    case'auf':U.auf.has(i)?U.auf.delete(i):U.auf.add(i);return neu();
    case'wow':return wocheDlg();case'th':return themaDlg(i);
    case'thweg':return A.zweimal(b,'Wirklich löschen?',async()=>{const w=dieWoche(c);w.topics=w.topics.filter(t=>t.id!==i);if(!w.topics.length)c.weeks=c.weeks.filter(x=>x!==w);zu();await sichern(U.kid);neu()});
    case'woweg':return A.zweimal(b,'Wirklich löschen?',async()=>{const w=dieWoche(c);c.weeks=c.weeks.filter(x=>x!==w);U.w=null;zu();await sichern(U.kid);neu()});
    case'alles':return A.zweimal(b,'Wirklich alles löschen?',async()=>{zu();await weg(U.kid);U=neuU(U.kid);neu();A.say('Die ANTON-Ergebnisse dieser Klasse sind gelöscht.')});
    case'xl':return excel();case'pu':return pdfU();case'pw':return pdfW();case'kop':return kopieren();
    case'sichsp':return sicherung().then(ok=>{status(ok?'Die Sicherung ist gespeichert. Leg sie an einen sicheren Ort.':'Es gibt noch nichts zu sichern.');neu()});case'sichlad':return waehle('sich')}}
document.addEventListener('change',v=>{if(v.target.matches?.('#anton [data-vw]')){const s=v.target;return void vsMerk(n=>{n.l[+s.dataset.vw]=s.value})}
  if(v.target.matches?.('#anton [data-sj]')){U.y=+v.target.value;U.v='u';U.kl=null;neu()}});
