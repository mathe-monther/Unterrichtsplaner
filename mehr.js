/* Werkzeuge, die man nicht ständig braucht. Sie stehen hinter „Mehr“ und im Kalender:
   Drucken, Nachholzettel, Notiz, Zufallsname, Arbeitsform, Wochenblick, Thema kopieren. */
let A,$,e,ic,M={};
export function start(a){A=a;({$,e,ic}=a);zieher();
  document.addEventListener('click',v=>{if(!v.target.closest?.('#fly,[data-mx="fly"],[data-xs=""],[data-tfm]'))flyZu()});
  addEventListener('blur',flyZu);
  $('#dmx').addEventListener('close',()=>{M.stopp=true;M={};$('#dmx').innerHTML=''});
  $('#dmx').addEventListener('input',v=>{if(v.target.closest('[data-neu]')&&M.f)fertig('');if(v.target.dataset.nach)NACH[v.target.dataset.nach]?.()})}
const dlg=h=>{const d=$('#dmx');d.innerHTML=h;if(!d.open)d.showModal();d.scrollTop=0},zu=()=>$('#dmx').close();
const kn=(mx,t,ab='Abbrechen')=>`<div class="acts">${t?`<button class="btn" type="button" data-mx="${mx}" id="mx-ok">${t}</button>`:''}<button class="btn lite" type="button" data-close>${ab}</button></div>`;
const wa=(attr,t,s)=>`<button type="button" class="wa" ${attr}><b>${t}</b><small>${s}</small></button>`;
const status=t=>{const q=$('#mx-s');if(q)q.textContent=t};
const name=k=>A.kl(A.kz(k.n)),DK={weekday:'long',day:'numeric',month:'long'},NACH={};
const zahl=(id,min,max)=>{const n=Math.round(+$(id)?.value||0);return Math.min(max,Math.max(min,n))};

/* ---------- Die Auswahl hinter „Mehr“ ---------- */
function menue(art,i){
  if(art==='stunde'){const s=A.ST().find(q=>q.id===i),k=A.K(s.k);return dlg(`<h2 id="dmxt">${e(s.st)}</h2>
    ${wa(`data-mx="brief" data-i="${e(i)}"`,'Nachricht an die Klasse',s.ge?`Zuletzt kopiert am ${A.fmt(s.ge,{day:'numeric',month:'long'})}.`:'Fertiger Text mit dem Arbeitsblatt, zum Einfügen in itslearning.')}
    ${wa(`data-mx="notiz" data-i="${e(i)}"`,'Notiz für mich','Zum Beispiel: AB04 war zu lang. Im Unterricht ist sie nicht zu sehen.')}
    ${wa(`data-mx="druck" data-i="s|${e(i)}"`,'Arbeitsblätter drucken',`Ein PDF mit der richtigen Anzahl für die ${e(name(k))}.`)}
    ${wa(`data-mx="zettel" data-i="${e(i)}"`,'Nachholzettel','Ein PDF für Schüler, die gefehlt haben, ohne Lösungen.')}
    ${wa(`data-aus="${e(i)}"`,'Ausfall oder verlegen','Die Stunde fällt aus oder findet an einem anderen Tag statt.')}
    ${wa(`data-vtr="${e(i)}"`,'Vertretung','Du vertrittst selbst oder wirst vertreten.')}
    ${wa(`data-co="${e(i)}"`,'Stunde kopieren','Dieselbe Stunde noch einmal an einem anderen Tag.')}${kn('','','Schließen')}`)}
  const k=A.K(A.S.k);
  if(art==='thema')return dlg(`<h2 id="dmxt">${e(i)}</h2>
    ${wa(`data-mx="druck" data-i="t|${e(i)}"`,'Arbeitsblätter drucken',`Ein PDF mit der richtigen Anzahl für die ${e(name(k))}.`)}
    ${wa(`data-mx="kopie" data-i="${e(i)}"`,'In eine andere Klasse kopieren','Mit allen Dateien und Stunden. Die Termine werden neu verteilt.')}${kn('','','Schließen')}`);
  dlg(`<h2 id="dmxt">${e(name(k))}</h2>
    ${wa('data-mx="druck" data-i="k|"','Arbeitsblätter drucken',`Ein PDF mit der richtigen Anzahl für die ${e(name(k))}.`)}
    ${wa('data-mx="namen"','Namen für den Zufall','Damit der Planer im Unterricht jemanden auslosen kann.')}
    ${wa('data-mx="holen"','Thema aus einer anderen Klasse holen','Auch aus dem Archiv, mit allen Dateien und Stunden.')}${kn('','','Schließen')}`)}

/* ---------- PDF: gemeinsame Teile ---------- */
const lib=()=>import('./lib/pdf-lib.js'),A4=[595.28,841.89];
const bytes=async d=>new Uint8Array(await(await A.speicher.datei(d.id)).arrayBuffer());
/* Legt ein Blatt n-mal in das PDF. Inhalte liegen nur einmal in der Datei, sie bleibt also klein. */
async function legeEin(P,doc,d,n,beids){const b=await bytes(d);
  if(d.t==='pdf'){const q=await P.load(b,{ignoreEncryption:true});if(q.isEncrypted)throw new Error('gesperrt');const m=q.getPageCount(),s=await doc.copyPages(q,Array.from({length:m*n},(_,i)=>i%m));
    s.forEach((p,i)=>{doc.addPage(p);if(beids&&m%2&&i%m===m-1)doc.addPage([p.getWidth(),p.getHeight()])});return}
  let g;if(b[0]===0x89)g=await doc.embedPng(b);else if(b[0]===0xff)g=await doc.embedJpg(b);
  else{const q=await createImageBitmap(new Blob([b])),c=document.createElement('canvas');c.width=q.width;c.height=q.height;c.getContext('2d').drawImage(q,0,0);g=await doc.embedPng(c.toDataURL('image/png'))}
  const v=Math.min(515/g.width,760/g.height);for(let i=0;i<n;i++){const s=doc.addPage(A4);s.drawImage(g,{x:(A4[0]-g.width*v)/2,y:A4[1]-40-g.height*v,width:g.width*v,height:g.height*v});if(beids)doc.addPage(A4)}}
function fertig(t,f){status(t);const q=$('#mx-f');if(!q)return;M.u=M.f=null;q.hidden=!f;$('#mx-ok').hidden=!!f;if(!f)return;
  /* Die Adresse bleibt eine Stunde gültig, auch wenn das Fenster zu ist: das PDF ist vielleicht noch in einem Tab offen */
  const u=M.u=URL.createObjectURL(f);M.f=f;setTimeout(()=>URL.revokeObjectURL(u),36e5);for(const a of q.querySelectorAll('a'))a.href=M.u;q.querySelectorAll('[download]').forEach(a=>a.download=f.name);const s=q.querySelector('[data-mx=teil]');s.hidden=!navigator.canShare?.({files:[f]})}
/* Eine Arbeit nach der anderen. m gehört zu diesem Fenster: Wird es geschlossen, meldet sich die Arbeit nicht mehr. */
async function arbeite(f){const b=$('#mx-ok'),m=M;if(b.disabled)return;b.disabled=true;const sag=t=>{if(m===M)status(t)},gib=(t,d)=>{if(m===M)fertig(t,d)};try{await f(sag,gib,m)}catch(q){if(!m.stopp)console.error(q);sag('Das hat nicht geklappt. Bitte prüfe das Internet und versuche es noch einmal.')}finally{b.disabled=false}}
const dat=t=>t.replace(/[^\wäöüÄÖÜß-]+/g,'-').replace(/^-+|-+$/g,'');

/* ---------- Blätter zählen ---------- */
/* Gleiche Nummer = ein Blatt in mehreren Niveaus */
function gruppen(ids){const g=new Map();for(const i of ids){const d=A.D_(i);if(!d||A.istLoe(d.n))continue;const q=A.kern(d.n)||d.n;
    const x=g.get(q)||g.set(q,{t:A.abNr(d.n)?'AB'+A.abNr(d.n).padStart(2,'0'):A.titelAus(d.n)||d.n,l:[]}).get(q);if(!x.l.includes(d))x.l.push(d)}
  return[...g.values()]}
const leicht=d=>/^fl/i.test(A.nv(d));

/* ---------- Aufgaben antippen: heute gemacht und Hausaufgabe ---------- */
/* Liest „Aufgabe 1“, „Aufgabe 2“ … aus dem Blatt. Es gilt die längste Reihe ohne Lücke, „Buch, Aufgabe 9“ zählt also nicht mit. */
export function reihe(t){const z=new Set([...t.matchAll(/(?<![a-zäöüß])(?:Aufgaben?|Aufg\.)\s*(?:Nr\.?\s*)?(\d{1,2})(?!\d)/gi)].map(q=>+q[1]));let r=null;
  for(const n of z){if(z.has(n-1))continue;let m=n;while(z.has(m+1))m++;if(!r||m-n>r[1]-r[0])r=[n,m]}return r&&(r[0]===1||r[1]>r[0])?r:0}
async function liesAufgaben(d){if(d.t!=='pdf')return 0;const p=await(await A.holePdf()).getDocument({data:await bytes(d)}).promise;try{let t='';for(let n=1;n<=Math.min(p.numPages,12);n++)t+=(await(await p.getPage(n)).getTextContent()).items.map(i=>i.str+(i.hasEOL?'\n':'')).join('')+'\n';return reihe(t)}finally{p.destroy?.()}}
const blaetterG=s=>gruppen(A.vorn(s.ab||[]).filter(i=>A.D_(i)?.t!=='html'&&!A.geheim(A.D_(i))));
/* W: die Stunde, deren Aufgaben gerade zu sehen sind. auf = {g:{AB03:[1,2]},h:{AB03:[3]}}, g = gemacht, h = Hausaufgabe */
let W=null;const ohneL=a=>{const r={};for(const k of['g','h']){const q=Object.entries(a?.[k]||{}).filter(x=>x[1].length);if(q.length)r[k]=Object.fromEntries(q)}return Object.keys(r).length?r:null};
const liste=l=>{const t=[];for(let i=0;i<l.length;){let j=i;while(l[j+1]===l[j]+1)j++;if(j-i>1)t.push(l[i]+' bis '+l[j]);else for(let n=i;n<=j;n++)t.push(l[n]);i=j+1}return t.length>1?t.slice(0,-1).join(', ')+' und '+t.at(-1):String(t[0])};
const nrT=l=>(l.length>1?'Aufgaben ':'Aufgabe ')+liste(l);
/* Welche Aufgaben es in diesem Niveau gibt. Ohne Angabe im Blatt gelten alle. */
const gibtEs=(g,v)=>{const l=g?.l.filter(d=>A.nv(d)===v&&d.au)||[];return n=>!l.length||l.some(d=>d.au[0]<=n&&n<=d.au[1])};
const nurIn=(g,n)=>{if(!g||g.l.length<2||!g.l.every(d=>d.au))return'';const l=g.l.filter(d=>d.au[0]<=n&&n<=d.au[1]);return l.length&&l.length<g.l.length?[...new Set(l.map(A.nv))].filter(Boolean).join(' und '):''};
/* v: Niveau, für das der Text ist. '' heißt alle, dann steht dabei, was es nur in einem Niveau gibt. Ohne v nur die Nummern. */
function teileA(auf,art,G,v){const o=t=>{const i=G.findIndex(g=>g.t===t);return i<0?99:i};return Object.entries(auf?.[art]||{}).sort((a,b)=>o(a[0])-o(b[0])).map(([t,l])=>{const g=G[o(t)],n=v?l.filter(gibtEs(g,v)):l;if(!n.length)return null;
    const m=new Map();if(v==='')for(const q of n){const w=nurIn(g,q);if(w)m.set(w,[...(m.get(w)||[]),q])}return[t,nrT(n)+(m.size?` (${[...m].map(([w,q])=>m.size===1&&q.length===n.length?'nur '+w:nrT(q)+' nur '+w).join(', ')})`:'')]}).filter(Boolean)}
const aufText=(auf,art,G,v)=>teileA(auf,art,G,v).map(q=>q[0]?q.join(', '):q[1]).join('; ');
export const gemacht=s=>aufText(s.auf,'g',blaetterG(s));
const nummern=(g,i)=>{const l=g.l.filter(d=>d.au),a=l.length?Math.min(...l.map(d=>d.au[0])):1,b=l.length?Math.max(...l.map(d=>d.au[1])):6,z=new Set(Array.from({length:b-a+1},(_,n)=>a+n));for(const k of['g','h'])for(const n of W.auf[k][g.t]||[])z.add(n);for(let n=7;n<=(W.mehr[i]||0);n++)z.add(n);return[...z].sort((x,y)=>x-y)};
const reiheH=art=>W.G.map((g,i)=>{const l=nummern(g,i);return`<div class="az"><b>${g.t?e(g.t)+', ':''}Aufgabe</b><div class="ac" role="group" aria-label="${art==='g'?'Heute gemacht':'Hausaufgabe'}${g.t?', '+e(g.t):''}">${l.map(n=>{const w=nurIn(g,n);return`<button type="button" data-mx="auf" data-i="${art}|${i}|${n}" aria-pressed="${!!W.auf[art][g.t]?.includes(n)}">${n}${w?`<small>nur ${e(w)}</small>`:''}</button>`}).join('')}${l.at(-1)<20?`<button type="button" class="noch" data-mx="aufmehr" data-i="${i}" aria-label="Noch eine Aufgabe" title="Noch eine Aufgabe">${ic('plus')}</button>`:''}</div></div>`}).join('');
const maleA=()=>{const q=$(W.feld)?.closest('.se,dialog');q?.querySelectorAll('[data-ar]').forEach(r=>{const f=r.contains(document.activeElement)&&document.activeElement.dataset.i;r.innerHTML=reiheH(r.dataset.ar);if(f)r.querySelector(`[data-i="${f}"]`)?.focus()})};
/* Beginnt mit der Auswahl für eine Stunde. Was noch nicht abgelesen ist, kommt gleich nach. */
export function aufStart(s,feld){const a=structuredClone(s.auf||{}),w=W={id:s.id,feld,G:blaetterG(s),auf:{g:a.g||{},h:a.h||{}},mehr:{}};if(!w.G.length)w.G=[{t:'',l:[]}];zaehle(w);return{g:reiheH('g'),h:reiheH('h'),post:!!w.G[0].l.length}}
async function zaehle(w){for(const d of w.G.flatMap(g=>g.l))if(d.au==null)try{const au=await liesAufgaben(d),q=A.D_(d.id);if(!q)continue;await A.save('dateien',d.id,{...A.pur(q),au});if(W===w)maleA()}catch(q){/* ohne Internet oder geschützt: dann gilt 1 bis 6 */}}
export const aufWert=id=>W?.id===id?ohneL(W.auf):undefined;
function aufTipp(i){const[art,x,nn]=i.split('|'),t=W.G[+x].t,n=+nn,a=W.auf,T=$(W.feld),alt=aufText(ohneL(a),'h',W.G),l=new Set(a[art][t]);l.has(n)?l.delete(n):l.add(n);a[art][t]=[...l].sort((p,q)=>p-q);
  /* Eine Aufgabe ist entweder gemacht oder Hausaufgabe */
  const o=art==='g'?'h':'g';a[o][t]=(a[o][t]||[]).filter(q=>q!==n);
  const neu=aufText(ohneL(a),'h',W.G);if(alt!==neu)T.value=(alt&&T.value.includes(alt)?T.value.replace(alt,()=>neu):[neu,T.value].filter(q=>q.trim()).join('\n')).replace(/^[\s;,.]+/,'').trimEnd();
  maleA();T.dispatchEvent(new Event('input',{bubbles:true}))}
/* Fehlt eine Nummer, kommt sie mit „+“ dazu und bleibt beim Blatt gemerkt */
function aufMehr(i){const g=W.G[+i],n=nummern(g,+i).at(-1)+1;W.mehr[i]=n;for(const d of g.l){const q=A.D_(d.id);if(q)A.save('dateien',d.id,{...A.pur(q),au:[q.au?q.au[0]:1,n]})}maleA()}
/* Wer den Text selbst ändert, hat das letzte Wort */
export function aufGetippt(){if(!W)return;const t=aufText(ohneL(W.auf),'h',W.G);if(t&&!$(W.feld)?.value.includes(t)){W.auf.h={};maleA()}}
/* N Schüler, davon F mit dem FL-Blatt */
export function anzahl(g,N,F){const fl=g.l.filter(leicht),n=g.l.filter(d=>!leicht(d));
  if(!fl.length)return{l:n.map(d=>[d,N]),ohne:F>0&&n.some(d=>A.nv(d))};
  if(!n.length)return{l:fl.map(d=>[d,F]),nur:F<N};
  return{l:[...n.map(d=>[d,N-F]),...fl.map(d=>[d,F])]}}
function druckDlg(wo){const[art,i]=[wo.slice(0,1),wo.slice(2)],s=art==='s'?A.ST().find(q=>q.id===i):null,kid=s?s.k:A.S.k,k=A.K(kid),th=s?s.th:art==='t'?i:null,t=A.heute(),q=k.dr||{};
  const L=A.ST().filter(x=>x.k===kid&&!x.lek&&x.erl!==2&&x.ab.some(a=>A.D_(a))&&(!th||x.th===th)).sort(A.by),O=[],ab=L.filter(x=>x.d>=t),mo=[...new Set((th?L:ab).map(x=>A.montag(x.d)))],ids=l=>[...new Set(l.flatMap(x=>A.vorn(x.ab)))];
  if(s?.ab.length)O.push(['Nur diese Stunde',ids([s])]);
  if(th&&ab.length&&ab.length<L.length)O.push(['Alles ab heute',ids(ab)]);
  if(th&&L.length)O.push(['Das ganze Thema',ids(L)]);
  for(const m of mo.slice(0,th?40:8))O.push([`Woche ${A.spanne(m,A.plus(m,4))}`,ids(L.filter(x=>A.montag(x.d)===m))]);
  const im=new Set(L.flatMap(x=>x.ab));if(th)for(const g of gruppen(A.DT().filter(d=>d.k===kid&&d.th===th&&d.t!=='html'&&!im.has(d.id)).map(d=>d.id)))O.push([g.t,g.l.map(d=>d.id)]);
  if(!O.length)return dlg(`<h2 id="dmxt">Arbeitsblätter drucken</h2><p>${th?'Zu diesem Thema':'Für die nächsten Wochen'} gibt es noch keine Arbeitsblätter. Lade sie zuerst beim Thema hoch.</p>${kn('','','Schließen')}`);
  const vor=!s&&!th?Math.max(0,O.findIndex((_,n)=>mo[n]>=A.montag(t))):0;M={...M,O,kid};
  dlg(`<h2 id="dmxt">Arbeitsblätter drucken</h2><p class="mxp">${e(name(k))}. Du bekommst ein PDF, in dem jedes Blatt schon so oft liegt, wie du es brauchst. Du druckst es nur einmal.</p>
    <div data-neu><label for="mx-w">Was</label><select id="mx-w">${O.map((o,n)=>`<option value="${n}" ${n===vor?'selected':''}>${e(o[0])}</option>`).join('')}</select>
    <div class="zwei"><label>Schüler<input id="mx-n" type="number" inputmode="numeric" min="1" max="60" value="${q.n||''}" placeholder="26"></label><label>Davon FL oder FLuM<input id="mx-fl" type="number" inputmode="numeric" min="0" max="60" value="${q.f??''}" placeholder="0"></label></div>
    <label class="hk" for="mx-b"><input type="checkbox" id="mx-b" ${q.b?'checked':''}><span>Ich drucke beidseitig<small>Jedes Blatt fängt dann auf einer neuen Vorderseite an.</small></span></label></div>
    <p id="mx-s" role="status"></p><div id="mx-f" hidden><a class="btn" target="_blank" rel="noopener">Öffnen und drucken</a><a class="btn lite" download>Speichern</a><button class="btn lite" type="button" data-mx="teil">Teilen</button></div>${kn('druckp','PDF erstellen','Schließen')}`)}
const drucke=()=>arbeite(async(sag,gib,m)=>{const N=zahl('#mx-n',0,60),F=Math.min(N,zahl('#mx-fl',0,60)),b=$('#mx-b').checked,k=A.K(M.kid),G=gruppen(M.O[+$('#mx-w').value][1]);
  if(!N){$('#mx-n').focus();return sag('Trage ein, wie viele Schüler in der Klasse sind.')}
  $('#mx-fl').value=F;if(JSON.stringify(k.dr)!==JSON.stringify({n:N,f:F,b}))A.save('klassen',k.id,{...A.pur(k),dr:{n:N,f:F,b}});
  const{PDFDocument:P}=await lib(),doc=await P.create(),ohne=[],nur=[],fehlt=[],web=[],zuP=[];doc.setTitle('Arbeitsblätter '+name(k));let nr=0;
  for(const g of G){if(m.stopp)return;sag(`Blatt ${++nr} von ${G.length} …`);const a=anzahl(g,N,F);if(a.ohne)ohne.push(g.t);if(a.nur)nur.push(g.t);
    for(const[d,n]of a.l){if(!n)continue;if(d.t==='html'){web.push(d.n);continue}try{await legeEin(P,doc,d,n,b)}catch(q){(/gesperrt|parse|invalid|PDF/i.test(q?.message)?zuP:fehlt).push(d.n)}}}
  if(m.stopp)return;const z=doc.getPageCount();if(!z)return sag(fehlt.length?`Diese Dateien fehlen: ${fehlt.join(', ')}. Dafür brauchst du Internet.`:zuP.length?`Diese Dateien sind geschützt oder beschädigt: ${zuP.join(', ')}. Drucke sie bitte einzeln.`:'Hier gibt es nichts zu drucken.');
  const f=new File([await doc.save()],`${dat(k.n)}_${dat(G.length>1?G[0].t+' bis '+G.at(-1).t:G[0].t)}.pdf`,{type:'application/pdf'});
  gib(`Fertig, ${z===1?'1 Seite':z+' Seiten'}.`+(ohne.length?` Kein FL-Blatt gibt es bei ${ohne.join(', ')}. Dort liegt das normale Blatt ${N}-mal.`:'')+(nur.length?` Nur als FL-Blatt gibt es ${nur.join(', ')}. Für die anderen Schüler ist dort nichts dabei.`:'')+(web.length?` HTML-Seiten kann ich nicht drucken: ${web.join(', ')}.`:'')+(fehlt.length?` Es fehlt: ${fehlt.join(', ')}. Dafür brauchst du Internet.`:'')+(zuP.length?` Geschützt oder beschädigt, bitte einzeln drucken: ${zuP.join(', ')}.`:''),f)});

/* ---------- Nachholzettel ---------- */
function zettelDlg(id){const s=A.ST().find(q=>q.id===id),k=A.K(s.k),mo=A.montag(s.d),W=A.ST().filter(x=>x.k===s.k&&A.montag(x.d)===mo&&x.erl!==2&&A.sk(x)<=A.sk(s)).sort(A.by),V=A.ST().filter(x=>x.k===s.k&&x.d>=A.plus(mo,-7)&&x.erl!==2&&A.sk(x)<=A.sk(s)).sort(A.by);
  const O=[['Nur diese Stunde',[s]],...(W.length>1?[[`Diese Woche bis hierher, ${A.anz(W.length)}`,W]]:[]),...(V.length>W.length?[[`Zwei Wochen bis hierher, ${A.anz(V.length)}`,V]]:[])],niv=[...new Set(V.concat(W,[s]).flatMap(x=>x.ab.map(i=>A.nv(A.D_(i)))).filter(Boolean))].sort((a,b)=>(b==='GR-ER')-(a==='GR-ER')),n0=A.naechsterT(s),n=n0&&n0.d>A.heute()?n0:A.slotNach(k,A.heute(),'23:59')||n0;M={...M,O,kid:s.k};
  dlg(`<h2 id="dmxt">Nachholzettel</h2><p class="mxp">${e(name(k))}, ${A.fmt(s.d,DK)}. Vorne steht, was ihr gemacht habt, dahinter kommen die Arbeitsblätter. Lösungen sind nicht dabei.</p>
    <div data-neu><label for="mx-w">Gefehlt</label><select id="mx-w">${O.map((o,i)=>`<option value="${i}">${e(o[0])}</option>`).join('')}</select>
    ${niv.length>1?`<label for="mx-v">Niveau</label><select id="mx-v">${niv.map(v=>`<option>${e(v)}</option>`).join('')}<option value="">Beide</option></select>`:''}
    <label for="mx-d">Abgeben bis</label><input type="date" id="mx-d" value="${n?.d||''}"></div>
    <p id="mx-s" role="status"></p><div id="mx-f" hidden><a class="btn" download>Speichern</a><button class="btn lite" type="button" data-mx="teil">Teilen</button><button class="btn lite" type="button" data-mx="its">Speichern und itslearning öffnen</button></div>
    <details class="mxd"><summary>itslearning</summary><label for="mx-i">Link zu deinem Kurs</label><input id="mx-i" type="url" inputmode="url" value="${e(k.itl||'')}" placeholder="https://…" autocomplete="off"><small>Öffne den Kurs der ${e(name(k))} in itslearning und kopiere die Adresse hierher. Das machst du nur einmal.</small></details>${kn('zettelp','PDF erstellen','Schließen')}`)}
const link=t=>{try{const u=new URL(t.trim());return u.protocol==='https:'?u.href:''}catch(q){return''}};
const itlMerken=()=>{const k=A.K(M.kid),u=$('#mx-i').value.trim(),l=link(u);if(u&&!l)return null;if((k.itl||'')!==l)A.save('klassen',k.id,{...A.pur(k),itl:l});return l};
function its(){const l=itlMerken();if(!l){const d=$('#dmx details');d.open=true;$('#mx-i').focus();return status(l===null?'Der Link muss mit https:// anfangen.':'Trage unten einmal den Link zu deinem Kurs ein.')}
  const a=document.createElement('a');a.href=M.u;a.download=M.f.name;a.click();open(l,'_blank','noopener');status(`Gespeichert als „${M.f.name}“. Ziehe die Datei jetzt in deinen Kurs.`)}
const zettel=()=>arbeite(async(sag,gib,m)=>{itlMerken();const L=M.O[+$('#mx-w').value][1],v=$('#mx-v')?.value||'',bis=$('#mx-d').value,k=A.K(M.kid),{PDFDocument:P,StandardFonts:F,rgb}=await lib(),doc=await P.create(),n=await doc.embedFont(F.Helvetica),f=await doc.embedFont(F.HelveticaBold),pet=rgb(.12,.29,.31),gr=rgb(.35,.41,.42),fehlt=[];sag('Das PDF wird erstellt …');
  doc.setTitle('Nachholzettel '+name(k));let p=doc.addPage(A4),y=775;const X=62,B=471;
  const tag=d=>A.fmt(d,DK).replace(/\. /g,'.\u00a0');const zeile=(t,{g=12,fo=n,c=rgb(0,0,0),x=X,ab=5}={})=>{for(const abs of A.lat(t).split('\n')){let z='';const raus=()=>{if(y<62){p=doc.addPage(A4);y=775}p.drawText(z,{x,y,size:g,font:fo,color:c});y-=g*1.42;z=''};
      for(let w of abs.split(' ')){while(fo.widthOfTextAtSize(w,g)>B-(x-X)){let m=w.length;while(fo.widthOfTextAtSize(w.slice(0,m),g)>B-(x-X))m--;if(z)raus();z=w.slice(0,m);raus();w=w.slice(m)}if(z&&fo.widthOfTextAtSize(z+' '+w,g)>B-(x-X))raus();z=z?z+' '+w:w}raus()}y-=ab};
  zeile('Nachholzettel',{g:25,fo:f,c:pet,ab:3});zeile(name(k)+', '+k.f,{g:13,c:gr,ab:16});
  p.drawText('Name:',{x:X,y,size:12,font:f});p.drawLine({start:{x:X+44,y:y-3},end:{x:X+300,y:y-3},thickness:.8,color:gr});y-=34;
  zeile(L.length>1?'Du hast gefehlt. Das haben wir in den Stunden gemacht:':'Du hast gefehlt. Das haben wir in der Stunde gemacht:',{ab:10});
  const bl=new Map(),zuP=[];
  for(const s of L){if(y<150){p=doc.addPage(A4);y=775}zeile(tag(s.d),{g:13.5,fo:f,c:pet,ab:1});
    if(s.lek)zeile(`${s.lek}${s.lt?': '+s.lt:''}. Sprich mich an, damit wir einen Termin zum Nachschreiben finden.`,{ab:12});
    else{zeile('Thema: '+A.themaT(s)+(s.th&&s.th!==A.themaT(s)?' ('+s.th+')':''),{ab:1});
      const G=gruppen(A.vorn(s.ab).filter(i=>!A.geheim(A.D_(i))&&A.D_(i)?.t!=='html'));for(const g of G){const w=v&&g.l.filter(d=>A.nv(d)===v);for(const d of w?.length?w:g.l)bl.set(d.id,d)}
      if(G.length)zeile((G.length>1?'Arbeitsblätter: ':'Arbeitsblatt: ')+G.map(g=>g.t).join(', '),{ab:1});
      const ge=aufText(s.auf,'g',blaetterG(s),v);if(ge)zeile('Im Unterricht gemacht: '+ge,{ab:1});const nx=A.naechsterT(s);if(s.hn)zeile('Hausaufgabe: '+s.hn+(nx?` (bis ${tag(nx.d)})`:''),{ab:1});y-=11}}
  if(y<150){p=doc.addPage(A4);y=775}
  if(bl.size||L.some(s=>s.hn)){zeile('Deine Aufgabe',{g:13.5,fo:f,c:pet,ab:1});zeile((bl.size?'Bearbeite '+(bl.size>1?'die Arbeitsblätter':'das Arbeitsblatt')+(L.some(s=>s.hn)?' und die Hausaufgabe':''):'Mach die Hausaufgabe')+(bis?` und zeig mir alles bis ${tag(bis)}.`:' und zeig mir danach alles.')+' Wenn du etwas nicht verstehst, frag mich.')}
  for(const d of bl.values())try{await legeEin(P,doc,d,1,false)}catch(q){(/gesperrt|parse|invalid|PDF/i.test(q?.message)?zuP:fehlt).push(d.n)}
  const z=doc.getPageCount();gib(`Fertig, ${z===1?'1 Seite':z+' Seiten'}.`+(fehlt.length?` Es fehlt: ${fehlt.join(', ')}. Dafür brauchst du Internet.`:'')+(zuP.length?` Geschützt oder beschädigt, bitte einzeln mitgeben: ${zuP.join(', ')}.`:''),new File([await doc.save()],`Nachholzettel_${dat(k.n)}_${L.at(-1).d}.pdf`,{type:'application/pdf'}))});

/* ---------- Nachricht an die Klasse ---------- */
const VORLAGE='Liebe Schülerinnen und Schüler,\n\n[Blatt]\n\nFalls ihr nicht im Unterricht wart, macht bitte die Aufgaben zu Hause.\n\nViele Grüße',ITS='https://berlin.itslearning.com/',FRIST=30;
const vorlage=()=>A.STAND.get('nachricht')?.t||VORLAGE;
/* Verschickt wird ein Niveau oder mit '' alles. Blätter ohne Niveau gehen immer mit. Vorgabe ist GR-ER. */
const niveaus=s=>[...new Set(blaetterG(s).flatMap(g=>g.l.map(A.nv)).filter(Boolean))].sort((a,b)=>(b==='GR-ER')-(a==='GR-ER'));
const vorgabe=s=>{const n=niveaus(s);return n.includes('GR-ER')?'GR-ER':n.length===1?n[0]:''};
const briefG=(s,v)=>blaetterG(s).map(g=>({t:g.t,l:v?g.l.filter(d=>!A.nv(d)||A.nv(d)===v):g.l})).filter(g=>g.l.length);
/* Aufgaben von Blättern, die nicht mitgehen, stehen auch nicht im Text */
const nurMit=(s,G)=>{const w=blaetterG(s).map(g=>g.t).filter(t=>!G.some(g=>g.t===t)),f=o=>Object.fromEntries(Object.entries(o||{}).filter(q=>!w.includes(q[0])));return s.auf?{g:f(s.auf.g),h:f(s.auf.h)}:null};
/* Was sich von Stunde zu Stunde ändert: Blatt, Tag, gemachte Aufgaben und Hausaufgabe */
function teile(s,v=vorgabe(s)){const G=briefG(s,v),auf=nurMit(s,G),n=G.map(g=>{const t=A.titelAus(g.l[0].n);return g.t===t||!t?g.t:g.t+' '+t}),t=A.heute(),tag=s.d===t?'von heute':s.d===A.plus(t,-1)?'von gestern':'vom '+A.fmt(s.d,{day:'numeric',month:'long'}),titel=n.length>1?n.slice(0,-1).join(', ')+' und '+n.at(-1):n[0]||'',nx=A.naechsterT(s),
    ge=teileA(auf,'g',G,v),h0=aufText(s.auf,'h',blaetterG(s)),hn=(h0&&s.hn?.includes(h0)?s.hn.replace(h0,()=>aufText(auf,'h',G,v)):s.hn||'').replace(/^[\s;,.]+/,'').trim(),getan=!ge.length?'':ge.length===1?`In der Stunde haben wir ${/^Aufgaben/.test(ge[0][1])?'die ':''}${ge[0][1]} gemacht.`:`In der Stunde haben wir gemacht: ${ge.map(q=>q.join(', ')).join('; ')}.`;
  return{v,G,titel,tag,blatt:`anbei ${n.length>1?'die Arbeitsblätter':'das Arbeitsblatt'} ${tag}: ${titel}.${getan?'\n\n'+getan:''}${hn?`${getan?'\n':'\n\n'}Hausaufgabe${nx?` bis ${A.fmt(nx.d,DK)}`:''}: ${hn}`:''}`}}
const fuelle=(v,x)=>v.replaceAll('[Blatt]',()=>x.blatt).replaceAll('[Titel]',()=>x.titel).replaceAll('[Tag]',()=>x.tag);
export const leeren=(t,x)=>{const a=t.replace(x.blatt,()=>'[Blatt]');return a!==t?a:t.replaceAll(x.titel,()=>'[Titel]').replaceAll(x.tag,()=>'[Tag]')};
/* Der Link steht allein in der Zeile nach dem Blatt, dann wird er überall als Link erkannt */
export const mitLink=(t,x,u)=>{const z=t.split('\n'),i=z.findIndex(q=>q.includes(x.titel));i<0?z.push('',u):z.splice(i+1,0,u);return z.join('\n')};
/* Am Handy gibt es „Teilen“, am Rechner geht alles mit einem Knopf */
const handy=()=>matchMedia('(pointer:coarse)').matches,adr=u=>u.includes('#')?u:u+'#planer';
/* Das PDF wird schon beim Öffnen vorbereitet, dann ist es beim Tippen sofort da */
const vorPdf=m=>{if(m.f2?.v!==m.x.v){const q=m.f2={v:m.x.v,p:briefPdf(m.x)};q.p.catch(()=>{if(m.f2===q)m.f2=null})}return m.f2.p};
function briefDlg(id){A.endeMerken();const s=A.ST().find(q=>q.id===id),k=A.K(s.k),x=teile(s);M={...M,id,kid:s.k,x};if(!x.G.length)return dlg(`<h2 id="dmxt">Nachricht an die Klasse</h2><p>In dieser Stunde liegt kein Arbeitsblatt, das man verschicken kann.</p>${kn('','','Schließen')}`);
  const niv=niveaus(s),c=A.speicher.cloud,h=handy(),teilB=navigator.canShare?.({files:[new File(['x'],'a.pdf',{type:'application/pdf'})]})?'<button type="button" class="wa" data-mx="bteil"><b>Teilen</b><small>Öffnet das Teilen-Menü mit dem PDF. Der Text ist zusätzlich kopiert.</small></button>':'';
  dlg(`<h2 id="dmxt">Nachricht an die Klasse</h2><p class="mxp">${e(name(k))}, ${A.fmt(s.d,DK)}</p><textarea id="mx-t" class="brief" rows="9" maxlength="3000" aria-label="Text der Nachricht">${e(fuelle(vorlage(),x))}</textarea>
    ${niv.length>1?`<label for="mx-v">Blatt</label><select id="mx-v" data-nach="brief">${[...niv,''].map(v=>`<option value="${e(v)}" ${v===x.v?'selected':''}>${v?'Nur '+e(v):e(niv.join(' und '))}</option>`).join('')}</select>`:''}
    <label class="hk" for="mx-m"><input type="checkbox" id="mx-m"><span>Diesen Text auch für die nächsten Nachrichten nehmen</span></label>
    ${c?'<button type="button" class="wa stark" id="mx-ok" data-mx="blink"><b>Kopieren, mit Link zum Blatt</b></button>':''}
    <button type="button" class="wa${c?'':' stark" id="mx-ok'}" data-mx="${h?'bpdf':'balles'}"><b>${h?'Text kopieren und PDF speichern':'Kopieren, PDF laden, itslearning öffnen'}</b></button>
    ${h?teilB:''}
    <p id="mx-s" role="status"></p><div id="mx-g" class="bs" hidden><button type="button" class="btn" data-mx="bnoch" hidden>Text jetzt kopieren</button><a class="btn" id="mx-i" target="_blank" rel="noopener" href="${e(adr(k.itl||ITS))}">itslearning öffnen</a></div>
    ${teilB&&!h?`<details class="mxd"><summary>Andere Wege</summary>${teilB}</details>`:''}
    ${c?'<details class="mxd" id="mx-l"><summary>Verschickte Links</summary><div id="mx-ll"><p class="mxp">Einen Moment …</p></div></details>':''}${kn('','','Schließen')}`);
  $('#mx-l')?.addEventListener('toggle',v=>{if(v.target.open)links()});vorPdf(M)}
/* Anderes Blatt gewählt: Titel und Aufgaben im Text passen sich an, eigene Änderungen bleiben */
NACH.brief=()=>{const x=teile(A.ST().find(q=>q.id===M.id),$('#mx-v').value),T=$('#mx-t');T.value=T.value.replace(M.x.blatt,()=>x.blatt);M.x=x;vorPdf(M)};
const zusatz=(v,t)=>v&&v!=='GR-ER'?t+v:'';
/* Ein einzelnes PDF bleibt genau so, wie es ist. Mehrere kommen in eine Datei. */
async function briefPdf(x){const l=x.G.flatMap(g=>g.l),n=x.G.length>1?x.G[0].t+'-bis-'+x.G.at(-1).t:x.titel;let b;
  if(l.length===1&&l[0].t==='pdf')b=await bytes(l[0]);else{const{PDFDocument:P}=await lib(),doc=await P.create();doc.setTitle(x.titel);for(const d of l)try{await legeEin(P,doc,d,1,false)}catch(q){if(q?.message==='gesperrt')q.blatt=d.n;throw q}b=await doc.save()}
  return new File([b],dat(n+zusatz(x.v,'-'))+'.pdf',{type:'application/pdf'})}
/* Kopieren direkt beim Tippen anmelden, auch wenn der Text erst gleich fertig ist. Sonst lehnt Safari es ab. */
async function kopiereText(p){p=Promise.resolve(p);p.catch(()=>{});try{await navigator.clipboard.write([new ClipboardItem({'text/plain':p.then(t=>new Blob([t],{type:'text/plain'}))})]);return true}catch(q){const t=await p;try{await navigator.clipboard.writeText(t);return true}catch(q){return false}}}
const taste=()=>/Mac/i.test(navigator.platform)&&!navigator.maxTouchPoints?' (Cmd und V)':navigator.maxTouchPoints?'':' (Strg und V)';
/* Merken: an der Stunde, in der Klasse und auf Wunsch der Text */
function briefFertig(m,txt){const s=A.ST().find(q=>q.id===m.id),k=A.K(m.kid);if(s&&s.ge!==A.heute())A.save('stunden',s.id,{...A.pur(s),ge:A.heute()});if(!k.v&&!k.nt)A.save('klassen',k.id,{...A.pur(k),nt:1});
  if($('#mx-m')?.checked){const d={t:leeren(txt,m.x)};A.STAND.set('nachricht',d);A.speicher.sichern([{art:'stand',id:'nachricht',daten:d}]).catch(()=>{})}}
async function briefLos(art){const m=M,knoepfe=[...document.querySelectorAll('#dmx .wa')];if(m.tut)return;const txt=$('#mx-t').value.trim();if(!txt){$('#mx-t').focus();return status('Der Text ist leer.')}
  m.tut=true;knoepfe.forEach(b=>b.disabled=true);const sag=t=>{if(m===M)status(t)};$('#mx-g').hidden=true;$('[data-mx=bnoch]').hidden=true;
  try{if(art==='link'){sag('Der Link wird erstellt …');const voll=(async()=>{const f=await vorPdf(m),c=code();await A.speicher.teilen.neu({code:c,name:ascii(f.name),blob:f,titel:`${m.x.titel}${zusatz(m.x.v,', ')}, ${name(A.K(m.kid))}`,tage:FRIST});return mitLink(txt,m.x,`${location.origin}${location.pathname.replace(/[^/]*$/,'')}b/?${c}`)})(),ok=await kopiereText(voll);m.txt=await voll;briefFertig(m,txt);if(m!==M)return;
      sag(ok?`Kopiert. Füge die Nachricht jetzt in itslearning ein${taste()}.`:'Der Link ist fertig. Tippe noch einmal zum Kopieren.');$('#mx-g').hidden=false;$('[data-mx=bnoch]').hidden=ok;if($('#mx-l')?.open)links()}
    else{const ok=kopiereText(txt);sag('Das PDF wird vorbereitet …');const f=await vorPdf(m);m.txt=txt;
      if(art==='alles'){/* Erst kopieren, dann laden, dann öffnen: Mit dem neuen Tab verliert diese Seite das Recht zu kopieren */
        const k=await ok,u=URL.createObjectURL(f),a=document.createElement('a');a.href=u;a.download=f.name;a.click();setTimeout(()=>URL.revokeObjectURL(u),6e4);const n=open($('#mx-i')?.href||adr(ITS),'_blank');if(n)try{n.opener=null}catch(q){}
        briefFertig(m,txt);if(m!==M)return;sag(`${k?'Der Text ist kopiert':'Tippe zum Kopieren noch einmal'}, das PDF heißt „${f.name}“. In itslearning fügst du den Text ein${taste()} und hängst das PDF mit der Büroklammer an.`);$('#mx-g').hidden=false;$('[data-mx=bnoch]').hidden=k}
      else if(art==='pdf'){const u=URL.createObjectURL(f),a=document.createElement('a');a.href=u;a.download=f.name;a.click();setTimeout(()=>URL.revokeObjectURL(u),6e4);const k=await ok;briefFertig(m,txt);if(m!==M)return;sag(`${k?'Der Text ist kopiert':'Tippe zum Kopieren noch einmal'}, das PDF heißt „${f.name}“.`);$('#mx-g').hidden=false;$('[data-mx=bnoch]').hidden=k}
      else try{await navigator.share({files:[f],text:txt});briefFertig(m,txt);sag('Geteilt. Falls der Text fehlt: Er ist kopiert, füge ihn einfach ein.')}catch(q){sag(q?.name==='AbortError'?'':q?.name==='NotAllowedError'?'Das PDF ist fertig. Tippe noch einmal auf „Teilen“.':'Teilen geht hier nicht. Nimm bitte „Text kopieren und PDF speichern“.')}}}
  catch(q){console.warn(q);sag(q?.message==='gesperrt'?`„${q.blatt}“ ist geschützt. Nimm oben nur ein Blatt oder hänge es selbst an.`:art==='link'?'Der Link konnte nicht erstellt werden. Dafür brauchst du Internet.':'Das Blatt konnte nicht geladen werden. Bitte prüfe das Internet.')}
  finally{m.tut=false;knoepfe.forEach(b=>b.disabled=false)}}
const code=()=>Array.from({length:16},()=>'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'[zufall(62)]).join('');
const ascii=t=>t.replace(/[äöüÄÖÜß]/g,c=>({ä:'ae',ö:'oe',ü:'ue',Ä:'Ae',Ö:'Oe',Ü:'Ue',ß:'ss'})[c]).normalize('NFD').replace(/[^\w.-]+/g,'-').replace(/^-+/,'')||'Arbeitsblatt.pdf';
async function links(){const z=$('#mx-ll');try{const l=await A.speicher.teilen.liste();z.innerHTML=l.map(q=>{const n=Math.max(0,Math.ceil((new Date(q.bis)-Date.now())/864e5));return`<div class="zr"><div><b>${e(q.titel)}</b><small>Gilt noch ${n===1?'1 Tag':n+' Tage'}.</small></div><button type="button" class="btn lite" data-mx="bweg" data-i="${e(q.code)}">Zurückziehen</button></div>`}).join('')||'<p class="mxp">Zurzeit gibt es keine Links.</p>'}catch(q){z.innerHTML='<p class="mxp">Dafür brauchst du Internet.</p>'}}
/* Klausur ankündigen: Termin, Thema, Lernstoff und Hilfsmittel als fertiger Text */
function infoDlg(id){const s=A.ST().find(q=>q.id===id);if(!s?.lek)return;const k=A.K(s.k),st=A.stoff(s);M={...M,id,kid:s.k};
  dlg(`<h2 id="dmxt">${e(s.lek)} ankündigen</h2><p class="mxp">${e(name(k))}, ${A.fmt(s.d,DK)}</p><textarea id="mx-t" class="brief" rows="11" maxlength="3000" aria-label="Text der Nachricht">${e(`Liebe Schülerinnen und Schüler,\n\n${s.lek==='Test'?'unser Test':'unsere '+s.lek} ist am ${A.fmt(s.d,DK)}, ${s.bis?'von '+A.zeitT(s):'um '+A.zeitT(s)}.\n${[s.lt&&'Thema: '+s.lt,st&&'Zum Lernen: '+st,s.m&&'Hilfsmittel: '+s.m].filter(Boolean).map(t=>'\n'+t).join('')}\n\nViele Grüße`)}</textarea>
    <button type="button" class="wa stark" id="mx-ok" data-mx="kinfop"><b>${handy()?'Text kopieren':'Kopieren und itslearning öffnen'}</b></button>
    <p id="mx-s" role="status"></p><div id="mx-g" class="bs" hidden><button type="button" class="btn" data-mx="bnoch" hidden>Text jetzt kopieren</button><a class="btn" id="mx-i" target="_blank" rel="noopener" href="${e(adr(k.itl||ITS))}">itslearning öffnen</a></div>${kn('','','Schließen')}`)}
async function infoLos(){const m=M,txt=$('#mx-t').value.trim();if(!txt){$('#mx-t').focus();return status('Der Text ist leer.')}const ok=await kopiereText(txt);m.txt=txt;A.hakCl(m.id,'l',true);if(A.S.v!=='run')A.view();if(m!==M)return;
  if(!handy()&&ok){const n=open($('#mx-i').href,'_blank');if(n)try{n.opener=null}catch(q){}}status(ok?`Kopiert. Füge die Nachricht jetzt in itslearning ein${taste()}.`:'Tippe noch einmal zum Kopieren.');$('#mx-g').hidden=false;$('[data-mx=bnoch]').hidden=ok}
/* Direkt nach der Stunde, wenn die Klasse schon einmal eine Nachricht bekommen hat */
export function nachStunde(id){const s=A.ST().find(q=>q.id===id),k=s&&A.K(s.k);if(!k?.nt||s.lek||s.ge||s.d!==A.heute()||A.istV(s)||!teile(s).G.length)return;A.say(`Nachricht an die ${name(k)} schicken?`,20000);const b=document.createElement('button');b.dataset.mx='brief';b.dataset.i=id;b.textContent='Ja, öffnen';$('#msg').append(b)}

/* ---------- Notiz ---------- */
const notizDlg=id=>{const s=A.ST().find(q=>q.id===id);M={...M,id};dlg(`<h2 id="dmxt">Notiz für mich</h2><p class="mxp">${e(s.st)}. Die Notiz steht bei der Stunde und kommt mit, wenn du das Thema später kopierst.</p><textarea id="mx-t" rows="3" maxlength="500" aria-label="Notiz" placeholder="z. B. AB04 war zu lang, nächstes Mal nur Aufgabe 1 bis 3">${e(s.nz||'')}</textarea>${kn('notizp','Speichern')}`);$('#mx-t').focus()};
const notiz=()=>{const s=A.ST().find(q=>q.id===M.id),t=$('#mx-t').value.trim(),{nz,...r}=A.pur(s),T=A.satz();T.setz('stunden',s.id,{...r,...(t?{nz:t}:{})});zu();T.fertig(t?'Notiz gespeichert.':nz?'Notiz gelöscht.':'')};

/* ---------- Namen: bleiben auf diesem Gerät ---------- */
const nKey=k=>'namen:'+k,lade=async k=>await A.speicher.lokal.hole(nKey(k)).catch(()=>null)||{l:[],num:0,z:[],tag:'',f:[],last:''};
const alleN=d=>d?.l?.length?d.l:Array.from({length:d?.num||0},(_,i)=>String(i+1));
/* Nur Vornamen. Gibt es einen zweimal, kommt der erste Buchstabe vom Nachnamen dazu. */
export function kurzeNamen(l){const erster=t=>(t.includes(',')?t.split(',')[1]:t.trim().split(/\s+/)[0])||'',v=l.map(q=>({...q,first:(q.first||erster(q.display||'')).trim()})).map(q=>({v:q.first.replace(/\s+/g,' '),n:(q.last||(q.display||'').replace(/,/g,' ').trim().split(/\s+/).filter(w=>w!==q.first).at(-1)||'').trim()})).filter(q=>q.v),z=new Map();for(const q of v)z.set(q.v.toLowerCase(),(z.get(q.v.toLowerCase())||0)+1);
  const da=new Map();return v.map(q=>{let t=z.get(q.v.toLowerCase())>1&&q.n&&q.n!==q.v?`${q.v} ${q.n[0]}.`:q.v;const m=(da.get(t)||0)+1;da.set(t,m);return m>1?`${t} ${m}`:t})}
async function namenDlg(kid){const k=A.K(kid),d=await lade(kid),an=(await A.speicher.lokal.hole('anton:'+kid).catch(()=>null))?.roster?.students||[];M={...M,kid,d,an};const n=d.l.length;
  dlg(`<h2 id="dmxt">Namen für den Zufall</h2><p class="mxp">${e(name(k))}: ${n?`${n===1?'1 Name':n+' Namen'} gespeichert.`:d.num?`Nummern 1 bis ${d.num}.`:'noch keine Namen.'} Übernommen werden nur die Vornamen. Sie bleiben auf diesem Gerät und kommen nicht ins Konto. Abmelden löscht sie.</p>
    <div class="bs"><button class="btn" type="button" data-mx="nwahl">${n?'Andere Datei wählen':'Datei wählen'}</button>${an.length?`<button class="btn lite" type="button" data-mx="nanton">Aus der ANTON-Liste (${an.length})</button>`:''}</div><small>Excel, CSV oder Text, zum Beispiel deine Klassenliste.</small>
    <details class="mxd"><summary>${n?'Namen ansehen oder ändern':'Namen selbst eintippen'}</summary><textarea id="mx-t" rows="8" aria-label="Namen, einer pro Zeile" placeholder="Ein Name pro Zeile">${e(d.l.join('\n'))}</textarea></details>
    <details class="mxd" ${!n&&d.num?'open':''}><summary>Lieber ohne Namen, nur mit Nummern</summary><label for="mx-n">Nummern 1 bis</label><input id="mx-n" type="number" inputmode="numeric" min="0" max="60" value="${d.num||''}" placeholder="26"></details>
    <p id="mx-s" role="status"></p><div class="acts"><button class="btn" type="button" data-mx="nok">Speichern</button><button class="btn lite" type="button" data-close>Abbrechen</button>${n||d.num?'<button class="btn lite del" type="button" data-mx="nweg">Löschen</button>':''}</div>`)}
async function namenSpeichern(l,num){const d=M.d,kid=M.kid,neu={...d,l,num};const a=new Set(alleN(neu));neu.z=d.z.filter(x=>a.has(x));if(!a.has(neu.last))neu.last='';await A.speicher.lokal.lege(nKey(kid),neu);if(Z.k===kid){Z.d=neu;maleZ()}return neu}
/* Liste ohne Überschrift: zwei Spalten sind meist Nachname und Vorname */
const ohneKopf=z=>z.map(r=>r.map(c=>String(c??'').trim()).filter(c=>c&&!/\d/.test(c))).filter(r=>r.length).map(r=>r.length>1?{last:r[0],first:r[1],display:r[1]+' '+r[0]}:{display:r[0]});
async function namenLesen(f){if(!f)return;status('Einen Moment …');try{const m=await A.anton(),x=(f.name.split('.').pop()||'').toLowerCase();let z;
    if(/^(xlsx|xls|xlsm|ods)$/.test(x)){const X=await m.holeX(),w=X.read(await f.arrayBuffer(),{type:'array'});z=X.utils.sheet_to_json(w.Sheets[w.SheetNames[0]],{header:1,defval:'',raw:true,blankrows:false})}
    else if(/^(csv|txt|tsv)$/.test(x)){const b=await f.arrayBuffer();let t=new TextDecoder().decode(b);if(t.includes('\ufffd'))t=new TextDecoder('windows-1252').decode(b);z=m.csv(t)}
    else return status(`„${f.name}“ kann ich nicht lesen. Ich brauche Excel, CSV oder Text. Du kannst die Namen auch unten hineinkopieren.`);
    const r=m.liste(z,f.name),l=kurzeNamen(r.nameInfo||!r.students.length?r.students:ohneKopf(z));if(!l.length)return status('In der Datei habe ich keine Namen gefunden. Am besten heißt die Spalte „Vorname“ oder „Name“.');zeigNamen(l)}
  catch(q){console.error(q);status('Die Datei konnte nicht gelesen werden.')}}
const zeigNamen=l=>{const t=$('#mx-t');t.value=l.join('\n');t.closest('details').open=true;$('#mx-n').value='';status(`${l.length===1?'1 Name':l.length+' Namen'} gefunden. Schau kurz drüber und tippe dann auf „Speichern“.`)};
function nWahl(){let i=$('#mx-datei');if(!i){i=document.createElement('input');i.type='file';i.id='mx-datei';i.hidden=true;document.body.append(i);i.onchange=()=>{const f=i.files[0];i.value='';namenLesen(f)}}i.accept='.xlsx,.xls,.xlsm,.ods,.csv,.txt';i.click()}
async function namenOk(){const da=new Set(),l=$('#mx-t').value.split('\n').map(x=>x.trim().slice(0,40)).filter(Boolean).map(x=>{let t=x,n=2;while(da.has(t))t=x+' '+n++;da.add(t);return t}),n=zahl('#mx-n',0,60);if(!l.length&&!n)return status('Wähle eine Datei, tippe Namen ein oder trage eine Anzahl ein.');await namenSpeichern(l,l.length?0:n);const im=A.S.v==='run';zu();if(!im)A.say(l.length?`${l.length===1?'1 Name ist':l.length+' Namen sind'} gespeichert. Im Unterricht ziehst du mit dem Würfel in der Leiste.`:`Gespeichert, Nummern 1 bis ${n}.`)}

/* ---------- Im Unterricht: Zufallsname und Arbeitsform ---------- */
let Z={k:null,d:null,an:false,roll:0},AF={},SCH='',LID='';
const ERL=['Einstieg','Arbeitsblatt','Sicherung'],FORM=[['Einzelarbeit','p1'],['Partnerarbeit','p2'],['Gruppenarbeit','p3'],['Plenum','p4'],['Selbstkontrolle','p5']];
/* Das erscheint in jeder Stunde von selbst, ändern und ausblenden geht jederzeit. Ohne Lösung gibt es nichts zu kontrollieren. */
const VORAB=loe=>({Einstieg:'Plenum',Arbeitsblatt:'Einzelarbeit',...(loe?{Sicherung:'Selbstkontrolle'}:{})});
export const geht=s=>ERL.includes(s);
/* Ist das Kästchen mit der Arbeitsform ausgeblendet, braucht die Leiste einen Platz für ihren Knopf */
export const formKnopf=s=>geht(s)&&!AF[s];
/* Neue Stunde: nichts ist zu sehen, bis man es einblendet */
export function neu(k,id,loe){if(LID===id&&Z.k===k)return;LID=id;AF=VORAB(loe);clearTimeout(Z.roll);Z={k,d:null,an:false,roll:0};$('#kz').innerHTML='';LAGE.forEach(f=>f());lade(k).then(d=>{if(Z.k===k){Z.d=d;maleZ()}})}
export function imLauf(s){const neuS=s!==SCH;SCH=s;if(neuS){flyZu();Z.hier=''}$('#kz').hidden=!(Z.an&&(geht(s)||Z.hier===s));A.kzStand(!$('#kz').hidden);const a=AF[s],q=$('#af'),fb=$('#side [data-mx=fly]');q.hidden=!a;/* Solange das Kästchen zu sehen ist, ist es selbst der Knopf */if(fb)fb.hidden=!!a;if(a)q.innerHTML=`<button type="button" data-mx="fly" title="Ändern oder ausblenden">${ic(FORM.find(x=>x[0]===a)[1])}<b>${a}</b></button>`}
export function aus(){flyZu();LID='';SCH='';clearTimeout(Z.roll);Z={k:null,d:null,an:false,roll:0};AF={};$('#kz').hidden=$('#af').hidden=true;A.kzStand(false)}
/* Leertaste im Unterricht */
export const kzOffen=()=>!$('#kz').hidden;
export const leertaste=()=>alleN(Z.d).length?wuerfle():Z.d&&namenDlg(Z.k);
export const flyZu=()=>{const f=$('#fly');if(f&&!f.hidden)f.hidden=true};
function fly(b){const f=$('#fly');if(!f.hidden)return flyZu();A.schubladeZu();f.innerHTML=`${FORM.map(([n,i])=>`<button type="button" data-mx="af" data-i="${n}" aria-pressed="${AF[SCH]===n}">${ic(i)}${n}</button>`).join('')}${AF[SCH]?`<button type="button" data-mx="af" data-i="">${ic('x')}Ausblenden</button>`:''}`;f.hidden=false;f.style.cssText='';
  /* Vom Kästchen aus geöffnet: gleich daneben, sonst unten links bei der Leiste */
  const k=b?.closest('#af');if(k){const r=k.getBoundingClientRect(),m=f.offsetParent.getBoundingClientRect(),h=f.offsetHeight,w=f.offsetWidth,y=r.bottom+8+h<=m.bottom?r.bottom+8:Math.max(m.top+8,r.top-8-h);f.style.cssText=`left:${Math.max(8,Math.min(r.right-m.left-w,m.width-w-8))}px;top:${y-m.top}px;bottom:auto`}}
/* Kleine Liste neben der Leiste, zum Beispiel für weitere HTML-Seiten */
export function flyListe(h,b){const f=$('#fly');if(!f.hidden)return flyZu();const y=b.getBoundingClientRect().top;A.schubladeZu();f.innerHTML=h;f.style.cssText='';f.hidden=false;
  f.style.bottom='auto';f.style.top=Math.max(8,Math.min(y,innerHeight-f.offsetHeight-8))+'px'}
/* Der Würfel in der Leiste: Kästchen auf und gleich ziehen */
function wurf(){flyZu();A.schubladeZu();if(!Z.d)return;Z.an=true;Z.hier=SCH;maleZ();imLauf(SCH);if(alleN(Z.d).length)wuerfle()}
export function umschalten(){if(!geht(SCH))return;Z.an=!Z.an;maleZ();imLauf(SCH)}
function maleZ(t,l){const q=$('#kz'),d=Z.d,n=alleN(d).length,x=t??d?.akt??'',weg=`<button type="button" class="kzx" data-mx="kzu" aria-label="Zufallsname schließen" title="Schließen">${ic('x')}</button>`;if(!d)return;
  q.innerHTML=!n?`<button type="button" class="kzn leer" data-mx="nlauf">Namen wählen</button><footer><small>Für diese Klasse fehlen noch die Namen.</small>${weg}</footer>`
    :`<button type="button" class="kzn ${l?'rollt':''} ${x?'':'leer'}" data-mx="roll" aria-label="Nächsten Namen ziehen" title="Antippen oder Leertaste">${x?e(x):ic('wuerfel')}</button><footer><small>${x&&d.z.length?`${d.z.length} von ${n}`:n+(d.l.length?' Namen':' Nummern')}</small>${d.akt&&!l?'<button type="button" data-mx="fehlt">Fehlt heute</button>':''}${weg}</footer>`}
const zufall=n=>{const a=new Uint32Array(1),g=Math.floor(4294967296/n)*n;do crypto.getRandomValues(a);while(a[0]>=g);return a[0]%n};
/* Keiner kommt zweimal dran, bevor alle dran waren. Wer heute fehlt, bleibt für später im Topf. */
export function naechster(d,t,fehlt){const alle=alleN(d),f=d.tag===t?[...d.f]:[];let z=[...d.z];if(fehlt&&d.last){z=z.filter(x=>x!==d.last);if(!f.includes(d.last))f.push(d.last)}
  let c=alle.filter(x=>!z.includes(x)&&!f.includes(x));if(!c.length){z=[];c=alle.filter(x=>!f.includes(x)&&x!==d.last);if(!c.length)c=alle.filter(x=>!f.includes(x))}
  if(!c.length)return{...d,f,tag:t,z,last:''};const n=c[zufall(c.length)];return{...d,f,tag:t,z:[...z,n],last:n}}
function wuerfle(fehlt){if(!Z.d||Z.roll)return;const d=naechster(Z.d,A.heute(),fehlt),k=Z.k;if(!d.last){Z.d={...d,akt:''};return A.say('Alle fehlen heute. Morgen geht es wieder.')}
  const{akt,...fest}=d;A.speicher.lokal.lege(nKey(k),fest).catch(()=>{});const alle=alleN(d),ruhig=matchMedia('(prefers-reduced-motion:reduce)').matches||alle.length<3;let i=ruhig?99:0;
  const schritt=()=>{Z.roll=0;if(i>=13){Z.d={...d,akt:d.last};return maleZ()}maleZ(alle[zufall(alle.length)],1);Z.roll=setTimeout(schritt,40+i*i*1.3);i++};Z.d={...d,akt:''};schritt()}
const LAGE=[];
/* Beide Kästchen lassen sich dorthin ziehen, wo auf dem Blatt nichts steht */
function zieher(){for(const[id,x0,y0]of[['kz',1,1],['af',1,0]]){const q=$('#'+id),setz=(x,y)=>{q.style.left=x*100+'%';q.style.top=y*100+'%';q.style.translate=`${-x*100}% ${-y*100}%`};let g=null,war=false,ort=[x0,y0];setz(x0,y0);LAGE.push(()=>A.speicher.lokal.hole('ort-'+id).then(o=>{if(o&&!g)setz(...(ort=o))}).catch(()=>{}));
    q.addEventListener('pointerdown',v=>{if(v.button)return;const r=q.getBoundingClientRect(),m=q.parentElement.getBoundingClientRect();war=false;g={x:v.clientX,y:v.clientY,l:r.left-m.left,t:r.top-m.top,w:m.width-r.width,h:m.height-r.height,id:v.pointerId};$('#stage').style.pointerEvents='none'});
    document.addEventListener('pointermove',v=>{if(!g||v.pointerId!==g.id)return;if(!v.buttons)return los();const a=v.clientX-g.x,b=v.clientY-g.y;if(!war&&Math.hypot(a,b)<8)return;if(!war){war=true;q.classList.add('zieht')}ort=[[g.l+a,g.w],[g.t+b,g.h]].map(([p,w])=>w>0?Math.min(1,Math.max(0,p/w)):0);setz(...ort)});
    const los=()=>{if(!g)return;g=null;$('#stage').style.pointerEvents='';q.classList.remove('zieht');if(war){A.speicher.lokal.lege('ort-'+id,ort).catch(()=>{});setTimeout(()=>{war=false},60)}};for(const n of['pointerup','pointercancel'])document.addEventListener(n,los);
    q.addEventListener('click',v=>{if(war){v.stopPropagation();v.preventDefault()}},true)}}

/* ---------- Wochenblick im Kalender ---------- */
export const dieseWoche=()=>{const t=A.heute(),w=A.DD(t).getDay();return A.montag(w%6?t:A.plus(t,2))};
export const ansicht=w=>`<div class="seg" role="group" aria-label="Ansicht"><button type="button" data-mx="ans" data-i="m" aria-pressed="${!w}">Monat</button><button type="button" data-mx="ans" data-i="w" aria-pressed="${!!w}">Woche</button></div>`;
export function wochenblick(mo){const nutzt=new Map(),html=k=>{if(!nutzt.has(k))nutzt.set(k,A.WC().some(w=>w.k===k&&A.D_(w.html))||A.ST().some(s=>s.k===k&&A.D_(s.html)));return nutzt.get(k)};let n=0,offen=0;
  const tag=[0,1,2,3,4].map(i=>{const d=A.plus(mo,i),f=A.schulfrei(d),Q=A.ST().filter(s=>s.d===d&&(A.akt(s)||A.istV(s))).map(s=>({z:s.z,s,k:A.K(s.k)}));
    if(!f)for(const k of A.sortK())for(const q of A.zeitenW(k,mo))if(q.d===d&&!Q.some(x=>x.k===k&&x.z===q.z))Q.push({z:q.z,k});
    return`<section class="${d===A.heute()?'heute':''}"><h2>${A.fmt(d,{weekday:'long'})}<small>${A.fmt(d,{day:'numeric',month:'long'})}</small></h2>${f?`<p>${e(f.n)}</p>`:''}${Q.sort((a,b)=>a.z.localeCompare(b.z)).map(({z,s,k})=>{
      if(!s){const vor=d<A.heute(),th=A.themaAm(k.id,d);const neu=!A.ST().some(x=>x.k===k.id);if(!vor&&!neu){n++;offen++}return`<button type="button" class="wk1 tl ${vor||neu?'vor':'fe'}" style="${A.tn(k)}" data-mx="plan" data-i="${e(k.id)}|${e(d)}"><small>${e(A.uhrK(z))} Uhr</small><strong>${e(A.kz(k.n))}${th?': '+e(th):''}</strong><em>${vor?'Nichts eingetragen':'Noch nichts geplant'}</em></button>`}
      const vor=A.vb(s),fehlt=vor||s.lek?[]:[!s.ab.length&&'Arbeitsblatt',html(s.k)&&!A.istV(s)&&!A.htmlVon(s)&&'HTML-Seite'].filter(Boolean);if(!vor){n++;if(fehlt.length)offen++}
      return`<button type="button" class="wk1 tl ${vor?'vor':fehlt.length?'fe':''}" style="${A.tn(k)}" data-sel="${e(s.id)}"><small>${e(A.uhrK(z))} Uhr</small><strong>${e(A.kz(k.n))}: ${e(s.lek?s.lek:s.st)}</strong><em>${s.erl?'Erledigt':vor?'Vorbei':fehlt.length?fehlt.join(' und ')+(fehlt.length>1?' fehlen':' fehlt'):s.lek?e(s.lt||''):'Alles da'}</em></button>`}).join('')||(f?'':'<p>Kein Unterricht</p>')}</section>`}).join('');
  return`<div class="kal"><header><div class="wkt"><h1>${A.spanne(mo,A.plus(mo,4))}</h1><p>${!n?'In dieser Woche ist nichts mehr offen.':n===1?offen?'Die Stunde braucht noch etwas.':'Für die Stunde ist alles da.':offen?`${offen} von ${n} Stunden ${offen===1?'braucht':'brauchen'} noch etwas.`:`Für alle ${n} Stunden ist alles da.`}</p></div>${ansicht(1)}<div class="kn"><button class="ico" data-mon="-1" aria-label="Woche zurück">${ic('left')}</button><button class="btn lite" data-mon="0">Heute</button><button class="ico" data-mon="1" aria-label="Nächste Woche">${ic('right')}</button></div></header><div class="wk">${tag}</div></div>`}

/* ---------- Thema in eine andere Klasse kopieren ---------- */
const gleich=(a,b)=>{const n=t=>t.toLowerCase().replace(/[^a-zäöüß0-9]+/g,' ').trim(),x=n(a),y=n(b);return x===y||x.length>6&&y.length>6&&(x.includes(y)||y.includes(x))};
const planVon=(k,n)=>A.plan(k)?A.eintr(k).find(q=>q.a==='th'&&gleich(q.n,n)):null;
/* Wann fängt das Thema in der neuen Klasse an? Nach dem Jahresplan, sonst nach dem Thema, das gerade läuft */
function beginn(zk,n){const k=A.K(zk),t=A.heute(),da=A.tdoc(zk,n),q=planVon(k,n),v=da?.von||q?.von||'';if(v>=t)return A.schultag(k,v);if((da?.bis||q?.bis||'')>=t)return A.schultag(k,t);const l=A.TH().filter(x=>x.k===zk&&x.von&&x.von<=t&&(x.bis||x.von)>=t).map(x=>x.bis||x.von).sort().at(-1);return A.schultag(k,l?A.plus(l,1):t)}
const themenVon=k=>A.ordner(k).map(o=>o[0]);
function kopieDlg(vk,vt,zk){const ziel=A.sortK().filter(k=>k.id!==vk),quell=A.KL().filter(k=>k.id!==zk&&themenVon(k.id).length).sort((a,b)=>!!a.arch-!!b.arch||a.n.localeCompare(b.n,'de',{numeric:true}));M={...M,vk,vt,zk};
  if(!ziel.length||!quell.length)return dlg(`<h2 id="dmxt">Thema kopieren</h2><p>Dafür brauchst du noch eine zweite Klasse${vt?'':' mit Themen'}.</p>${kn('','','Schließen')}`);
  const a=vk||quell[0].id;
  dlg(`<h2 id="dmxt">${vt?'Thema kopieren':'Thema holen'}</h2>${vt?`<p class="mxp">„${e(vt)}“ aus der ${e(name(A.K(vk)))}</p><label for="mx-z">Wohin</label><select id="mx-z" data-nach="ziel">${ziel.map(k=>`<option value="${e(k.id)}">${e(k.n)}, ${e(k.f)}</option>`).join('')}</select>`
    :`<label for="mx-a">Aus welcher Klasse</label><select id="mx-a" data-nach="quelle">${quell.map(k=>`<option value="${e(k.id)}">${e(k.n)}, ${e(k.f)}${k.arch?' (Archiv)':''}</option>`).join('')}</select><label for="mx-h">Thema</label><select id="mx-h" data-nach="ziel">${themenVon(a).map(n=>`<option value="${e(n)}">${e(n)}</option>`).join('')}</select>`}
    <label for="mx-d">Die erste Stunde ist am</label><input type="date" id="mx-d"><p id="mx-u" class="mxp"></p><p id="mx-s" role="status"></p>${kn('kopiep','Kopieren')}`);NACH.ziel()}
const wahlK=()=>({vk:$('#mx-a')?.value||M.vk,vt:$('#mx-h')?.value||M.vt,zk:$('#mx-z')?.value||M.zk});
/* Alles, was zum Thema gehört */
function inhalt(vk,vt){const L=A.ST().filter(s=>s.k===vk&&s.th===vt&&!s.lek&&!A.leerS(s)).sort(A.by),W=A.WC().filter(w=>w.k===vk&&w.th===vt&&A.D_(w.html)),ids=new Set([...A.DT().filter(d=>d.k===vk&&(d.th===vt||d.ex?.some(z=>z==='t:'+vt||z[0]==='w'&&z.slice(13)===vt||L.some(s=>'s:'+s.id===z)))).map(d=>d.id),...L.flatMap(s=>[...s.ab,...s.loe,s.html]),...W.map(w=>w.html)].filter(i=>A.D_(i)));return{L,W,ids:[...ids]}}
NACH.quelle=()=>{$('#mx-h').innerHTML=themenVon($('#mx-a').value).map(n=>`<option value="${e(n)}">${e(n)}</option>`).join('');NACH.ziel()};
NACH.ziel=()=>{const{vk,vt,zk}=wahlK(),{L,ids}=inhalt(vk,vt);$('#mx-d').value=beginn(zk,vt);$('#mx-u').textContent=`Kopiert werden ${A.anz(L.length)} und ${ids.length===1?'1 Datei':ids.length+' Dateien'}. Die ${name(A.K(vk))} bleibt, wie sie ist. ${A.kaM(A.K(zk))} trägst du in der neuen Klasse selbst ein.`;$('#mx-ok').disabled=!L.length&&!ids.length};
const kopiere=()=>arbeite(async(sag,gib,m)=>{const{vk,vt,zk}=wahlK(),von0=$('#mx-d').value,k2=A.K(zk);if(!von0)return sag('Wähle ein Datum.');const{L,W,ids}=inhalt(vk,vt),alt=A.tdoc(vk,vt)||{},neu=new Map(),gut=[];
  /* Jede Datei bekommt ihre eigene Kopie. Löscht man sie in der einen Klasse, bleibt sie in der anderen. */
  let i=0,nr=0;const arb=async()=>{while(i<ids.length){if(m.stopp)throw new Error('stopp');const a=ids[i++],b=A.nid()+i;gut.push(b);await A.speicher.dateiKopie(a,b);neu.set(a,b);sag(`Datei ${++nr} von ${ids.length} …`)}};
  const r=await Promise.allSettled([1,2,3,4].map(arb));if(m.stopp||r.some(q=>q.status==='rejected')){A.speicher.dateienWeg(gut).catch(()=>A.vormerken(gut));return sag('Nicht alle Dateien konnten kopiert werden, deshalb ist nichts geändert. Bitte prüfe das Internet und versuche es noch einmal.')}
  const da=A.tdoc(zk,vt),voll=A.ST().some(s=>s.k===zk&&s.th===vt&&!A.leerS(s))||A.DT().some(d=>d.k===zk&&d.th===vt);let n=vt;if(voll){n=`${vt} (${A.kz(A.K(vk).n)})`;for(let x=2;themenVon(zk).includes(n);x++)n=`${vt} (${A.kz(A.K(vk).n)}, ${x})`}
  let von=A.schultag(k2,von0);const T=A.satz(),q=voll?null:planVon(k2,vt),zeiten=A.hatZeiten(k2),vmo=A.wochen(vk,vt).map(w=>w.mo),dn=L.length?Math.round((A.DD(A.montag(von))-A.DD(A.montag(L[0].d)))/864e5):0,hs=new Map(L.map(s=>[s.id,neu.get(A.htmlVon(s)?.id)||''])),woche=d=>A.plus(A.montag(von),7*Math.max(0,vmo.indexOf(d)));
  const id=!voll&&da?.id||A.nid()+'t',basis=voll||!da?{k:zk,n,b:alt.b||'',p:q?.id||'',wo:alt.wo||0,lek:alt.lek||'',info:''}:A.pur(da);
  let c={d:von,z:''},N=[];for(const[x,s]of L.entries()){const{erl,nach,hn,wn,cl,ge,auf,...d}=A.pur(s);let p;
    if(zeiten){p=A.slotNach(k2,c.d,c.z);for(let g=0;p&&g<300;g++){const o=A.ST().find(y=>y.k===zk&&y.d===p.d&&y.z===p.z&&!y.erl);if(!o)break;if(A.leerS(o)){T.weg('stunden',o.id);break}p=A.slotNach(k2,p.d,p.z)}if(!p)break;c=p}else{const t=A.plus(s.d,dn);p={d:t,z:s.z,bis:s.bis||''}}
    const sid=A.nid()+'s'+x,y={...d,k:zk,th:n,d:p.d,z:p.z,bis:p.bis||'',ab:s.ab.map(a=>neu.get(a)).filter(Boolean),loe:s.loe.map(a=>neu.get(a)).filter(Boolean),html:hs.get(s.id),m:s.m||k2.m||''};N.push([sid,y])}
  if(N.length)von=N[0][1].d;T.setz('themen',id,{...basis,von,bis:''});
  for(const a of ids){const{fe,ft,ex,...d}=A.pur(A.D_(a));T.setz('dateien',neu.get(a),{...d,k:zk,th:n,mo:d.mo?woche(d.mo):'',...(ex?.length?{ex:['t:'+n]}:{})})}
  for(const[sid,y]of N)T.setz('stunden',sid,y);
  /* Die HTML-Seite gilt für die Woche: was die meisten Stunden haben, kommt an die Woche */
  const we=new Map();for(const x of N)we.set(A.montag(x[1].d),[...(we.get(A.montag(x[1].d))||[]),x]);
  for(const[mo,l]of we){const z=new Map();for(const[,y]of l)if(y.html)z.set(y.html,(z.get(y.html)||0)+1);const h=[...z].sort((a,b)=>b[1]-a[1])[0]?.[0];if(!h)continue;A.setzW(T,zk,n,mo,h);for(const[sid,y]of l)if(y.html===h)T.setz('stunden',sid,{...y,html:''})}
  const benutzt=new Set(hs.values());for(const w of W)if(!benutzt.has(neu.get(w.html))){const mo=woche(w.mo);if(!A.WC().some(x=>x.k===zk&&x.th===n&&x.mo===mo&&x.html))A.setzW(T,zk,n,mo,neu.get(w.html))}
  const le=N.length?N.at(-1)[1].d:alt.von&&alt.bis?A.plus(von,Math.round((A.DD(alt.bis)-A.DD(alt.von))/864e5)):'',bis=[le,q?.bis>=von?q.bis:'',!voll&&da?.bis>=von?da.bis:''].sort().at(-1);T.setz('themen',id,{...basis,von,bis});
  const naeh=A.TH().find(x=>x.k===zk&&x.id!==id&&x.von&&x.von<=bis&&(x.bis||x.von)>=von);zu();A.hin({k:zk,f:n});
  await T.fertig(`„${n}“ ist jetzt in der ${name(k2)}, ab ${A.fmt(von,DK)}.`+(N.length<L.length?` ${A.anz(L.length-N.length)} hatten keinen Platz mehr.`:'')+(naeh?` Es überschneidet sich mit „${naeh.n}“.`:''))});

/* ---------- Klicks ---------- */
export function tipp(b){const{mx,i}=b.dataset;switch(mx){
  case'st':return menue('stunde',i);case'th':return menue('thema',i);case'kl':return menue('klasse');
  case'druck':return druckDlg(i);case'druckp':return drucke();case'teil':return void navigator.share({files:[M.f],title:M.f.name}).catch(()=>{});
  case'zettel':return zettelDlg(i);case'zettelp':return zettel();case'its':return its();
  case'brief':$('#msg').hidden=true;return briefDlg(i);case'blink':return briefLos('link');case'kinfo':return infoDlg(i);case'kinfop':return void infoLos();case'bpdf':return briefLos('pdf');case'balles':return briefLos('alles');case'auf':return aufTipp(i);case'aufmehr':return aufMehr(i);case'bteil':return briefLos('teil');
  case'bnoch':return navigator.clipboard.writeText(M.txt).then(()=>{status(`Kopiert. Füge die Nachricht jetzt in itslearning ein${taste()}.`);b.hidden=true}).catch(()=>{const t=$('#mx-t');if(!t)return;t.value=M.txt;t.focus();t.select();status('Der Text ist markiert. Kopiere ihn bitte selbst.')});
  case'bweg':return A.zweimal(b,'Wirklich?',()=>A.speicher.teilen.weg([i]).then(links,()=>status('Das hat nicht geklappt. Bitte prüfe das Internet.')));
  case'notiz':return notizDlg(i);case'notizp':return notiz();
  case'namen':return namenDlg(A.S.k);case'nlauf':return namenDlg(Z.k);case'nwahl':return nWahl();case'nanton':return zeigNamen(kurzeNamen(M.an));case'nok':return namenOk();
  case'nweg':return A.zweimal(b,'Wirklich löschen?',async()=>{const k=M.kid;await A.speicher.lokal.weg(nKey(k));if(Z.k===k){Z.d=await lade(k);maleZ()}zu()});
  case'kopie':return kopieDlg(A.S.k,i,null);case'holen':return kopieDlg(null,null,A.S.k);case'kopiep':return kopiere();
  case'fly':return fly(b);case'kz':flyZu();return umschalten();case'af':flyZu();AF[SCH]=AF[SCH]===i?'':i;return imLauf(SCH);
  case'roll':return wuerfle();case'wurf':return wurf();case'kzu':Z.an=false;return imLauf(SCH);case'fehlt':return wuerfle(true);
  case'ans':A.S.cal=A.S.calW=i==='w'?'w:'+dieseWoche():'';A.S.cal||=A.heute().slice(0,7);return A.view();
  case'plan':{const[k,d]=i.split('|');return A.hin({k,f:A.themaAm(k,d)||null},1)}}}
