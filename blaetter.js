/* Oberstufe: Das Blatt steht im Mittelpunkt, nicht die Woche. Ein Blatt kann über mehrere Stunden gehen,
   die Tage wählt man im Kalender, die Uhrzeit kommt aus dem Stundenplan. */
let A,$,e,ic,C=null;
export function start(a){A=a;({$,e,ic}=a)}
export const ober=k=>{const n=k&&!k.v?A.stufeK(k):0;return n>=11&&n<=13};
export const an=k=>ober(k)&&k.an!=='w';
/* Hängen die HTML-Seiten an den Blättern? In der Blätterliste immer, in der Wochen-Ansicht, solange keine Seite fest an einer Woche liegt. */
export const paart=(k,th)=>an(k)||ober(k)&&!A.WC().some(w=>w.k===k.id&&w.th===th&&A.D_(w.html));
const tag=d=>A.DD(d).getDate();
/* „6. und 13. Januar, 3. Februar“ */
export function tageT(l){const m=new Map();for(const d of[...new Set(l)].sort())m.set(d.slice(0,7),[...(m.get(d.slice(0,7))||[]),tag(d)+'.']);
  return[...m].map(([k,t])=>(t.length>1?t.slice(0,-1).join(', ')+' und '+t.at(-1):t[0])+' '+A.fmt(k+'-01',{month:'long'})).join(', ')}
/* Alle Dateien mit derselben Nummer sind ein Blatt. Eine HTML-Seite ohne Nummer steht für sich. */
const key=d=>{const q=A.lesDoc(d);return q.t==='html'&&!q.ab?'h:'+d.id:q.key};
const glatt=t=>t.toLowerCase().normalize('NFC').replace(/^\s*(woche|stunde|einstieg)[\s_.-]*\d*/,'').replace(/[^a-z0-9äöüß]/g,'');
/* Die wichtigen Wörter eines Titels. „Wahrscheinlichkeiten“ und „Wahrscheinlichkeit“ zählen als dasselbe Wort. */
const FUELL=/^(und|oder|der|die|das|des|dem|den|eine?[rsnm]?|mit|von|vom|zum|zur|für|bei|auf|aus|als|nach|teil|übung(en)?|aufgaben?|einstieg|woche|stunde|thema)$/;
const worte=t=>[...new Set(t.toLowerCase().normalize('NFC').split(/[^a-z0-9äöüß]+/).filter(w=>w.length>3&&!FUELL.test(w)))];
const gleichW=(a,b)=>{const[k,l]=a.length<b.length?[a,b]:[b,a];return a===b||k.length>4&&l.length-k.length<3&&l.startsWith(k)};
/* Seiten mit Wochennummer und Blätter stehen beide in einer Reihenfolge. Gesucht ist die Zuordnung, die diese Reihenfolge einhält und am besten
   zu den Wörtern in den Titeln passt: Jede Seite bekommt ein paar aufeinanderfolgende Blätter, die nächste Seite fängt frühestens beim letzten davon an.
   P: Seiten nach Woche, B: Blätter nach Nummer, jeweils {t: Titel, nr}. Antwort: je Seite die Stellen ihrer Blätter. */
export function reihe(P,B){const m=P.length,n=B.length,pw=P.map(p=>worte(p.t)),bw=B.map(b=>worte(b.t)),wie=(l,w)=>l.filter(x=>x.some(v=>gleichW(v,w))).length,
    /* seltene Wörter zählen mehr */wb=bw.map(l=>l.map(w=>1/wie(bw,w))),wp=pw.map(l=>l.map(w=>1/wie(pw,w))),
    trifft=pw.map(p=>bw.map(b=>b.map(w=>p.some(v=>gleichW(v,w))))),zurueck=pw.map(p=>bw.map(b=>p.map(w=>b.some(v=>gleichW(v,w))))),
    gl=P.map(p=>{const t=glatt(p.t);return t?B.findIndex(b=>glatt(b.t)===t):-1}),anker=P.map((_,p)=>gl[p]>=0||trifft[p].some(l=>l.some(Boolean))),
    fest=gl.filter(i=>i>=0),nummer=fest.length&&P.every((p,i)=>gl[i]<0||B[gl[i]].nr===p.nr),darf=anker.filter(Boolean).length*2>=m;
  /* Passen gleiche Titel nicht zur Reihenfolge, ist auf sie kein Verlass */
  if(fest.some((x,i)=>i&&x<fest[i-1]))return null;
  const G=P.map(()=>[]),Z=P.map(()=>[]);
  for(let p=0;p<m;p++)for(let a=0;a<n;a++)for(let b=a;b<n&&b<a+6;b++){if(gl[p]>=0&&(a!==gl[p]||b!==a))continue;if(!anker[p]&&(!darf||a!==b))continue;
    let w=gl[p]>=0?3:0;for(let s=a;s<=b;s++){let h=0;trifft[p][s].forEach((x,i)=>{if(x)h+=wb[s][i]});w+=h||(-.15)}pw[p].forEach((_,i)=>{for(let s=a;s<=b;s++)if(zurueck[p][s][i]){w+=wp[p][i];break}});
    if(nummer&&a===b&&B[a].nr===P[p].nr)w+=.2;G[p].push([a,b,w])}
  /* Teilen sich zwei Seiten ein Blatt, zählen nur die Wörter, die neu dazukommen */
  const doppelt=(q,p,s)=>{let alt=0,neu=0;trifft[p][s].forEach((x,i)=>{if(x)trifft[q][s][i]?alt+=wb[s][i]:neu+=wb[s][i]});return alt+(neu?0:.3)};
  let best={w:-.8*m,p:-1,z:null};
  for(let p=0;p<m;p++)for(const[a,b,w]of G[p]){let top=w-.8*p,von=null;for(let q=0;q<p;q++)for(const z of Z[q])if(z.b<=a){const x=z.w+w-.8*(p-q-1)-(z.b===a?doppelt(q,p,a):0);if(x>top+1e-9){top=x;von=z}}
    const z={p,a,b,w:top,von};Z[p].push(z);const e1=top-.8*(m-1-p);if(e1>best.w+1e-9)best={w:e1,z}}
  const R=P.map(()=>[]);for(let z=best.z;z;z=z.von)for(let s=z.a;s<=z.b;s++)R[z.p].push(s);return R}
/* Wie viel vom Titel der Seite steckt im Titel des Blatts? */
const anteil=(p,b)=>{const w=worte(p),v=worte(b);return w.length?w.filter(x=>v.some(y=>gleichW(x,y))).length/w.length:0};
const memR=new Map();
/* Welche HTML-Seite gehört zu welchem Blatt? Eine Seite kann zu mehreren Blättern gehören („Gesuchte Größen und Abiturtraining“ zu AB11 und AB12)
   und ein Blatt mehrere Seiten haben. Zuerst gilt, was von Hand gewählt ist (bl), dann Reihenfolge und Titel. */
function seitenZu(g){const B=[...g].filter(([i])=>!i.startsWith('h:')).map(b=>({x:b[1],key:b[0],t:A.titelAus([...b[1].q.ab,...b[1].q.loe][0]?.n||b[1].q.html?.n||''),S:b[1].q.html?[b[1].q.html]:[]})).sort((a,b)=>(a.x.nr||999)-(b.x.nr||999)||a.t.localeCompare(b.t,'de',{numeric:true})),
    H=[...g].filter(([i])=>i.startsWith('h:')).map(h=>({key:h[0],q:h[1].q.html,bl:A.D_(h[0].slice(2)).bl,t:A.titelAus(h[1].q.html.n).replace(/^\s*woche\s*\d*\s*/i,''),zu:[]}));
  if(!B.length||!H.length)return;const dran=(h,b)=>{h.zu.push(b);b.S.push(h.q)};
  for(const h of H)if(h.bl){const b=B.find(b=>b.key===h.bl);if(b)dran(h,b)}
  const P=H.filter(h=>!h.bl&&h.q.wo).sort((a,b)=>a.q.wo-b.q.wo||a.t.localeCompare(b.t,'de',{numeric:true}));
  if(P.length){const i=JSON.stringify([P.map(h=>[h.q.wo,h.t]),B.map(b=>[b.x.nr,b.t])]);if(!memR.has(i)){if(memR.size>60)memR.clear();memR.set(i,reihe(P.map(h=>({t:h.t,nr:h.q.wo})),B.map(b=>({t:b.t,nr:b.x.nr}))))}memR.get(i)?.forEach((l,p)=>l.sort((a,b)=>a-b).forEach(s=>dran(P[p],B[s])))}
  /* Seiten ohne Wochennummer: gleicher Titel, sonst gemeinsame Wörter */
  const bw=B.map(b=>worte(b.t)),wie=w=>bw.filter(l=>l.some(v=>gleichW(v,w))).length;
  for(const h of H.filter(h=>!h.zu.length&&!h.bl)){const t=glatt(h.t),b=t&&B.find(b=>glatt(b.t)===t);if(b){dran(h,b);continue}if(h.q.wo&&memR.get(JSON.stringify([P.map(h=>[h.q.wo,h.t]),B.map(b=>[b.x.nr,b.t])])))continue;
    const W=worte(h.t).map(w=>[w,wie(w)]).filter(w=>w[1]),l=B.map((b,i)=>{const t=W.filter(w=>bw[i].some(v=>gleichW(v,w[0])));return{b,n:t.reduce((a,w)=>a+1/w[1],0),eins:t.some(w=>w[1]===1)}}).filter(z=>z.n),m=Math.max(0,...l.map(z=>z.n));for(const z of l)if(z.eins||z.n>=m/2)dran(h,z.b)}
  for(const h of H)if(h.zu.length)g.delete(h.key);
  for(const b of B){b.S.sort((a,c)=>(a.wo||99)-(c.wo||99)||a.n.localeCompare(c.n,'de',{numeric:true}));b.x.q.seiten=b.S;b.x.q.html=b.S[0]||null;b.x.q.t=b.t}}
export function gruppen(k,th){const g=new Map();
  for(const d of A.DT().filter(d=>d.k===k&&d.th===th&&!A.ganzTh(d)&&!(d.ex?.length&&!A.ST().some(s=>s.html===d.id)))){const q=A.lesDoc(d),i=key(d),x=g.get(i)||g.set(i,{key:i,nr:parseFloat((q.ab||'').replace(',','.'))||0,q:{ab:[],loe:[],html:null}}).get(i);q.t==='html'?x.q.html=q:x.q[q.loe?'loe':'ab'].push(q)}
  seitenZu(g);
  const S=A.ST().filter(s=>s.k===k&&s.th===th&&!s.lek).sort(A.by),t=A.heute();
  return[...g.values()].map(x=>{const id=f=>A.vorn(x.q[f].map(q=>q.doc.id)),allein=!x.q.ab.length&&!x.q.loe.length,ids=new Set((allein?[x.q.html]:[...x.q.ab,...x.q.loe]).map(q=>q.doc.id)),seiten=(x.q.seiten||[x.q.html]).filter(Boolean).map(q=>q.doc.id),st=S.filter(s=>[...s.ab,...s.loe,...(allein?[s.html]:[])].some(i=>ids.has(i))),n=x.q.ab[0]?.ab||x.q.loe[0]?.ab||x.q.html?.ab||'',tx=A.titelG(x.q).replace(/^Arbeitsblatt .*/,'')||(x.q.html?A.titelAus(x.q.html.n):'');
    const fe=[...ids].some(i=>A.D_(i).fe);return{...x,fe,ab:id('ab'),loe:id('loe'),html:seiten[0]||'',seiten,ids,st,num:n?'AB'+String(n).padStart(2,'0').replace('.',','):'',titel:tx||(n?'Arbeitsblatt '+n:[...ids].map(i=>A.D_(i).n)[0]),
      lage:fe?'fertig':!st.length?'ohne':A.vb(st.at(-1))&&st.at(-1).d<=t?'fertig':A.vb(st[0])||st[0].d<=t?'jetzt':'kommt'}}).sort((a,b)=>(a.nr||999)-(b.nr||999)||a.titel.localeCompare(b.titel,'de',{numeric:true}))}
/* Auswahl zum Löschen: M ist gesetzt, solange ausgewählt wird */
let M=null;
const wahl=(k,th)=>M&&M.k===k&&M.th===th?M.s:null;
const nurSeite=g=>!g.ab.length&&!g.loe.length;
const blattG=(k,th)=>gruppen(k,th).filter(g=>!nurSeite(g));
const name=g=>[g.num,g.titel].filter(Boolean).join(' ');
/* Themenseite: je Blatt eine Zeile */
const chip=(i,t)=>{const d=A.D_(i);return`<button class="mi1 ${t==='Lösung'?'lo':''}" data-dd="${e(i)}" data-in="" data-feld="" data-mo="" title="${e(A.dn(d))}: ansehen, ersetzen, löschen">${ic(d.t==='html'?'web':'blatt')}${e([t,A.nv(d)].filter(Boolean).join(' '))}</button>`};
function zeile(g,next){const w=wahl(A.S.k,A.S.f);if(w)return`<div class="bz wa1"><button class="bzk" data-bx="mark" data-i="${e(g.key)}" aria-pressed="${w.has(g.key)}"><u>${ic('ok')}</u>${g.num?`<i>${e(g.num)}</i>`:`<i>${ic(nurSeite(g)?'web':'blatt')}</i>`}<span><strong>${e(g.titel)}</strong><small>${[g.fe&&'Erledigt',g.st.length&&e(tageT(g.st.map(s=>s.d)))].filter(Boolean).join(', ')||'Noch kein Tag'}</small></span></button></div>`;
  const c=[...g.ab.map(i=>chip(i,'Blatt')),...g.loe.map(i=>chip(i,'Lösung')),...g.seiten.map(i=>{const q=A.lesDoc(A.D_(i));return chip(i,g.seiten.length>1?q.wo?'Woche '+q.wo:A.titelAus(q.n):'HTML-Seite')})].join('');
  return`<div class="bz ${g.lage==='jetzt'||next?'nun':''}"><button class="bzk" data-bx="tage" data-i="${e(g.key)}">${g.num?`<i>${e(g.num)}</i>`:`<i>${ic(g.html&&!g.ab.length?'web':'blatt')}</i>`}<span><strong>${e(g.titel)}</strong><small class="${g.st.length||g.fe?'':'kt0'}">${[g.fe&&'Erledigt',g.st.length&&e(tageT(g.st.map(s=>s.d)))].filter(Boolean).join(', ')||'Noch kein Tag'}</small></span></button>${g.lage==='jetzt'?'<b class="bdg">Jetzt dran</b>':next?'<b class="bdg">Als Nächstes</b>':''}<div class="bzc">${c}</div>${g.fe?'':`<button class="btn lite" data-bx="tage" data-i="${e(g.key)}">${ic('cal')}${g.st.length?'Tage ändern':'Tage wählen'}</button>`}${g.fe||g.lage!=='fertig'?`<button class="btn lite" data-bx="erl" data-i="${e(g.key)}">${ic(g.fe?'undo':'ok')}${g.fe?'Doch nicht erledigt':'Erledigt'}</button>`:''}</div>`}
export function liste(k,th){const GG=gruppen(k,th),B=GG.filter(g=>!nurSeite(g)),G=B.length?B:GG,H=B.length?GG.filter(nurSeite):[],alt=G.filter(g=>g.lage==='fertig'),neu=G.filter(g=>g.lage!=='fertig'),next=neu.some(g=>g.lage==='jetzt')?null:neu.filter(g=>g.lage==='kommt').sort((a,b)=>A.by(a.st[0],b.st[0]))[0],drin=new Set(GG.flatMap(g=>g.st.map(s=>s.id)));
  const rest=A.ST().filter(s=>s.k===k&&s.th===th&&(s.lek||!A.leerS(s)&&!drin.has(s.id))).sort(A.by);
  const w=wahl(k,th);if(w)for(const i of w)if(!GG.some(g=>g.key===i))w.delete(i);
  return`<div class="bxh"><h2>${w?'Blätter auswählen':'Arbeitsblätter'}</h2><div class="bs" ${w?'hidden':''}>${B.length?`<button class="btn" data-bx="plan">${ic('cal')}Tage verteilen</button>`:''}${GG.length?'<button class="btn lite" data-bx="wahl">Auswählen</button>':''}<button class="btn lite" data-bx="ansicht">Wochen zeigen</button></div></div>`
    +(alt.length?`<details class="alt1" ${A.S.alt?'open':''}><summary>${alt.length===1?'1 fertiges Blatt':alt.length+' fertige Blätter'}</summary><div class="bzl">${alt.map(g=>zeile(g)).join('')}</div></details>`:'')
    +(neu.length?`<div class="bzl">${neu.map(g=>zeile(g,g===next)).join('')}</div>`:alt.length?'':'<p class="empty">Lade oben deine Arbeitsblätter hoch. Danach tippst du auf ein Blatt und wählst im Kalender die Tage.</p>')
    +(H.length?`<h2 style="margin-top:36px">HTML-Seiten ohne Arbeitsblatt</h2><p class="hi" style="margin:0 0 12px">Tippe auf „HTML-Seite“ und wähle, zu welchem Blatt sie gehört.</p><div class="bzl">${H.map(g=>zeile(g)).join('')}</div>`:'')
    +(rest.length?`<h2 style="margin-top:36px">Weitere Stunden</h2>${rest.map(A.stZeile).join('')}`:'')+(w?`<div class="bxm" role="toolbar" aria-label="Auswahl">${wahlL(GG)}</div>`:'')}
const wahlL=GG=>{const n=M.s.size,alle=n===GG.length;return`<p role="status"><b>${n===1?'1 ausgewählt':n+' ausgewählt'}</b><small>Lösung und HTML-Seite werden mit gelöscht.</small></p><div><button class="btn lite" data-bx="malle">${alle?'Keins':'Alle'}</button><button class="btn lite del" data-bx="mweg" ${n?'':'disabled'}>Löschen</button><button class="btn" data-bx="wahl">Fertig</button></div>`};
function markiere(i){const GG=gruppen(M.k,M.th);if(i)M.s.has(i)?M.s.delete(i):M.s.add(i);else M.s=new Set(M.s.size===GG.length?[]:GG.map(g=>g.key));document.querySelectorAll('[data-bx=mark]').forEach(b=>b.setAttribute('aria-pressed',M.s.has(b.dataset.i)));$('.bxm').innerHTML=wahlL(GG)}
function loesche(b){const n=M.s.size;A.zweimal(b,n===1?'Wirklich löschen?':`Wirklich alle ${n} löschen?`,()=>{const G=gruppen(M.k,M.th),weg=G.filter(g=>M.s.has(g.key)),/* Eine Seite, die noch zu einem anderen Blatt gehört, bleibt */bleibt=new Set(G.filter(g=>!M.s.has(g.key)).flatMap(g=>g.seiten)),l=[...new Set(weg.flatMap(g=>[...g.ids,...g.seiten.filter(i=>!bleibt.has(i))]))];M=null;A.dateienLoeschen(l,n===1?'Das Blatt ist im Papierkorb.':n+' Blätter sind im Papierkorb.')})}
/* Was in der Klausur drankommt: die Blätter dieses Themas seit der letzten Klausur, „Kurvendiskussion (AB09 und AB10)“ */
export function stoff(s){const vor=A.ST().filter(x=>x.k===s.k&&x.lek&&x.lek!=='Test'&&x.id!==s.id&&x.d<s.d).map(x=>x.d).sort().at(-1)||'',m=new Map();
  for(const g of gruppen(s.k,s.th))if(g.ab.length&&(g.st.length?g.st.some(x=>x.d<=s.d&&x.d>vor):g.fe&&!vor))m.set(g.titel,[...(m.get(g.titel)||[]),g.num].filter(Boolean));
  return[...m].map(([t,n])=>t+(n.length?` (${n.length>1?n.slice(0,-1).join(', ')+' und '+n.at(-1):n[0]})`:'')).join(', ')}
export const zahl=(k,th)=>{const n=blattG(k,th).length||gruppen(k,th).length;return n?n===1?'1 Blatt':n+' Blätter':''};
/* Leiste links: aufeinanderfolgende Stunden mit demselben Blatt sind ein Eintrag */
export function leiste(k,th){const L=[];for(const s of A.ST().filter(s=>s.k===k&&s.th===th&&!A.leerS(s)).sort(A.by)){const v=L.at(-1),w=JSON.stringify([s.st,[...s.ab].sort()]);v&&v.w===w&&!s.lek?v.l.push(s):L.push({w,l:[s]})}
  return L.map(({l})=>{const z=l.find(s=>!A.vb(s))||l.at(-1),da=l.some(s=>s.id===A.S.sel);return`<button data-sel="${e(da?A.S.sel:z.id)}" ${da?'aria-current="true"':''}><small>${l.every(A.vb)?ic('ok'):''}${l.length>1?e(tageT(l.map(s=>s.d))):`${A.kurz(z.d)}, ${e(z.z)}`}</small>${e(z.st)}</button>`}).join('')}

/* ---------- Hochladen: nur ablegen, nichts verteilen ---------- */
export async function ablegen(files,{k,th}){const l=files[0]?.key?files:await A.sammle(files),gut=l.filter(q=>q.t&&q.g<=50*1048576),pd=new Set(gut.map(q=>q.key+q.s)),nein=l.filter(q=>!gut.includes(q)&&!(/\.docx?$/i.test(q.n)&&pd.has(q.key+q.s))).map(q=>q.n);
  if(!gut.length)return A.say(l.arb?.length?A.ARB:nein.length?`Das geht hier nicht: ${nein.slice(0,3).join(', ')}. Speichere Word-Dateien bitte als PDF.`:'Hier waren keine Dateien dabei.');
  const da=A.DT().filter(d=>d.k===k&&d.th===th);const weg=new Set();for(const q of gut){q.alt=da.find(d=>!weg.has(d.id)&&A.gleichN(d,q.n)&&A.gleichS(d,q.s))?.id;if(q.alt)weg.add(q.alt)}
  const fehl=await A.ladeHoch(gut),T=A.satz(),neu=gut.filter(q=>q.id);
  for(const q of neu){const a=q.alt&&A.D_(q.alt);T.setz('dateien',q.id,{...A.ausDoc({n:q.n,t:q.t,g:q.g,k,th,mo:'',s:q.s&&q.s!==A.stufe(q.n)?q.s:'',x:q.so}),...(a?.fe?{fe:a.fe,...(a.ft?{ft:a.ft}:{})}:{}),...(a?.bl?{bl:a.bl}:{})})}
  for(const q of neu)if(q.alt)A.tausche(T,q.alt,q.id);
  /* Kommt die Lösung später, gehört sie gleich zu den Tagen, an denen das Blatt schon dran ist */
  for(const q of neu.filter(q=>!q.alt&&!q.so)){const i=key(A.D_(q.id)),f=q.t==='html'?'html':q.loe?'loe':'ab';if(i.startsWith('h:'))continue;
    for(const s of A.ST().filter(s=>s.k===k&&s.th===th&&!s.lek&&[...s.ab,...s.loe].some(x=>x!==q.id&&A.D_(x)&&key(A.D_(x))===i)))T.setz('stunden',s.id,{...A.pur(s),[f]:f==='html'?s.html||q.id:[...s[f],q.id]})}
  /* Hat eine neue HTML-Seite kein Blatt und keine Wochennummer, gilt sie zusätzlich für das ganze Thema. */
  const G=gruppen(k,th),nr=A.DT().some(d=>d.k===k&&d.th===th&&d.t==='html'&&A.lesDoc(d).wo);
  for(const q of neu.filter(q=>q.t==='html')){const g=G.find(g=>g.html===q.id),x=A.D_(q.id);if(g&&nurSeite(g)&&!x.ex?.length&&nr&&!A.lesDoc(x).wo&&!g.st.length&&!x.bl)T.setz('dateien',q.id,{...A.pur(x),ex:['t:'+th]})}
  const n=neu.length,o=blattG(k,th).filter(g=>!g.st.length).length;
  await A.satzD(T,(n===1?'1 Datei ist gespeichert.':n+' Dateien sind gespeichert.')+(o>1?' Mit „Tage verteilen“ planst du alle Blätter auf einmal.':o?' Tippe auf das Blatt und wähle die Tage.':'')+(fehl.length?` ${fehl.length===1?'1 Datei hat':fehl.length+' Dateien haben'} nicht geklappt: ${fehl.slice(0,3).join(', ')}. Lade sie bitte noch einmal hoch.`:'')+(nein.length?` Nicht dabei: ${nein.slice(0,3).join(', ')}.`:'')+(l.arb?.length?' Klausuren und Tests sind draußen geblieben.':''))}

/* ---------- HTML-Seite von Hand einem Blatt zuordnen ---------- */
export const blattWahl=(k,th)=>blattG(k,th).map(g=>[g.key,name(g)]);
export const blattVon=d=>{const l=gruppen(d.k,d.th).filter(g=>!nurSeite(g)&&g.seiten.includes(d.id));return!l.length?null:l.length===1?[l[0].key,name(l[0])]:['*',l.slice(0,-1).map(g=>g.num||g.titel).join(', ')+' und '+(l.at(-1).num||l.at(-1).titel)]};
export function zuBlatt(T,id,i){const d=A.D_(id),{ex,bl,...r}=A.pur(d),st=new Set(blattG(d.k,d.th).find(g=>g.key===i)?.st.map(s=>s.id));
  for(const s of A.ST().filter(s=>s.k===d.k&&(s.html===id||st.has(s.id)))){const{hh,...q}=A.pur(s);T.setz('stunden',s.id,{...q,html:q.html===id?'':q.html})}
  T.setz('dateien',id,{...r,bl:i})}
/* Jede Stunde bekommt die Seite ihres Blatts als Einstieg. Mehrere Seiten verteilen sich der Reihe nach auf die Tage.
   Was an einer Stunde von Hand gewählt wurde (hh), bleibt. Läuft nach jeder Änderung und ändert nur, was nicht stimmt. */
/* Stand die Seite bisher für sich, steckt ihr Name noch im Titel der Stunde: „Ableitungen und Woche 8 Sachaufgaben“ */
const ohneSeite=(n,alt,B)=>{const d=n.at&&alt&&A.D_(alt);if(!d||!n.st.includes(' und '+A.titelAus(d.n)))return n;const t=B.filter(g=>[...n.ab,...n.loe].some(i=>g.ids.has(i))).map(g=>g.titel);return t.length?{...n,st:t.slice(0,2).join(' und ').slice(0,90)}:n};
export function nachziehen(T,k,th){const B=blattG(k,th),alle=new Set(B.flatMap(g=>g.seiten)),soll=new Map(),hand=i=>!!A.D_(i).bl;if(!B.length)return;
  for(const g of B){const P=g.seiten,n=g.st.length,/* weniger Tage als Seiten: von Hand gewählte zuerst, dann die, deren Titel am besten passt */wt=i=>anteil(A.titelAus(A.D_(i).n),g.titel),Q=[...P].sort((a,b)=>hand(b)-hand(a)||wt(b)-wt(a)).slice(0,n).sort((a,b)=>P.indexOf(a)-P.indexOf(b));if(P.length)g.st.forEach((s,i)=>{if(!soll.has(s.id))soll.set(s.id,n<P.length?Q[i]:P[Math.floor(i*P.length/n)])})}
  for(const s of A.ST().filter(s=>s.k===k&&s.th===th&&!s.lek&&!s.hh&&(s.ab.length||s.loe.length))){const w=soll.get(s.id)||'',h=s.html||'';if(h!==w&&(!h||alle.has(h)||!A.D_(h)))T.setz('stunden',s.id,ohneSeite({...A.pur(s),html:w},h,B))}}
/* Seiten, die an keinem Tag der Einstieg sind, weil ihr Blatt weniger Tage als Seiten hat: Sie sind im Unterricht über den Knopf für weitere Seiten da. */
let mv=-1;const mem=new Map();
export function ohneTag(s){if(mv!==A.ver()){mem.clear();mv=A.ver()}const i=s.k+'|'+s.th;if(!mem.has(i)){const m=new Map(),da=new Set(A.ST().filter(x=>x.k===s.k&&x.th===s.th).map(x=>x.html));for(const g of blattG(s.k,s.th)){const l=g.seiten.filter(i=>!da.has(i));if(l.length)for(const f of g.ids)m.set(f,l)}mem.set(i,m)}
  return[...new Set([...s.ab,...s.loe].flatMap(f=>mem.get(i).get(f)||[]))]}
/* Gehört diese Seite zu einem Blatt, das schon Tage hat? */
export const dabei=(k,th,id)=>A.ST().some(s=>s.k===k&&s.th===th&&ohneTag(s).includes(id));

/* ---------- Alle Blätter auf einmal verteilen ---------- */
let V=null;
const jetztD=x=>x.d+x.z>A.jetztZ(),schl=x=>sl(x.d,x.z);
/* V.von liegt in der Vergangenheit: Dann werden auch vergangene Wochen verteilt. Erledigte Blätter bekommen nur Tage bis heute,
   schon geplante bleiben in der Zukunft. Sonst beginnt alles ab jetzt, und was war, bleibt. */
function planDlg(){const k=A.K(A.S.k),th=A.S.f;if(!A.hatZeiten(k)){A.dlg('k',k.id);return A.say('Trage zuerst ein, wann du die Klasse hast. Dann kennt der Kalender die Tage.')}
  const t=A.heute(),tv=A.tdoc(k.id,th)?.von||'',ab=blattG(k.id,th).flatMap(g=>g.st).filter(jetztD).map(s=>s.d).sort()[0],von=ab||(tv>t?tv:t);let w=0;for(let n=0,m=A.montag(von);n<5;n++)w+=A.slots(k,A.plus(m,n)).length;
  V={k:k.id,th,w:w||1,von,wunsch:new Map(),jede:0,tv:''};if(tv&&tv<t){C={k:V.k,th};for(let d=tv;d<t&&!V.tv;d=A.plus(d,1))if(amTag(d).some(x=>!x.zu))V.tv=tv}
  planListe();if(!ab){const e1=V.l.flatMap(x=>x.neu)[0];if(e1)V.von=e1.d}V.ab=V.von;planMale();$('#dbx').showModal()}
function planListe(){const t=A.heute(),alt=V.alt=V.von<t,GG=blattG(V.k,V.th),
    /* Das zuletzt benutzte Blatt ist dabei, falls es doch länger dauert */letzt=GG.filter(g=>g.lage==='fertig'&&!g.fe&&g.st.length&&g.st.at(-1).d>=A.plus(t,-21)).sort((a,b)=>A.by(a.st.at(-1),b.st.at(-1))).at(-1),
    G=GG.filter(g=>alt?!g.st.length||g.st.some(s=>s.d>=V.von):g.lage!=='fertig'||g===letzt),offen=x=>alt?x.d>=V.von:jetztD(x);
  V.l=G.map((g,i)=>{const a=g.st.map(s=>({d:s.d,z:s.z,bis:s.bis||''})),da=a.filter(offen),fest=a.filter(x=>!offen(x)),war=alt&&(!!g.fe||da.some(x=>!jetztD(x))),q=da[0],f=fest[0];
    return{g,i,alt:a,fest,da:da.length,fe:alt&&!!g.fe,nach:alt&&!war&&!!q&&!f,ord:f?'0'+schl(f):war?'1':q?'2'+schl(q):'3',q:q?schl(q):''}});
  /* Was war, kommt zuerst: nach den Tagen, wenn alle welche haben, sonst nach der Nummer. Geplante behalten ihre Reihenfolge, der Rest folgt nach der Nummer. */
  const tage=V.l.filter(x=>x.ord==='1').every(x=>x.q);V.l.sort((a,b)=>a.ord!==b.ord?a.ord<b.ord?-1:1:a.ord==='1'&&tage&&a.q!==b.q?a.q<b.q?-1:1:a.i-b.i);
  C={k:V.k,th:V.th};const eig=new Set(V.l.flatMap(x=>[...x.g.ids])),y=+V.von.slice(0,4)-(V.von.slice(5)<'08-01');V.L=[];
  for(let d=V.von;d<=y+1+'-07-31';d=A.plus(d,1))for(const x of amTag(d)){const c=x.s?[...x.s.ab,...x.s.loe]:[];if(!x.zu&&(alt||jetztD(x))&&(!x.s||A.leerS(x.s)||c.length&&c.every(i=>eig.has(i))))V.L.push({d:x.d,z:x.z,bis:x.bis})}
  for(const x of V.l)x.n=V.wunsch.get(x.g.key)??(x.da||(x.fest.length?0:V.w*(V.jede||1)));
  /* Erledigte Blätter ohne Tage teilen sich die Zeit, die bis heute da ist */
  const u=V.jede?[]:V.l.filter(x=>x.fe&&!x.da&&!x.fest.length&&!V.wunsch.has(x.g.key)),platz=V.L.filter(x=>!jetztD(x)).length-V.l.filter(x=>x.ord<'2'&&!u.includes(x)).reduce((a,x)=>a+x.n,0);
  if(u.length&&u.length*V.w>platz)u.forEach((x,i)=>{x.n=Math.max(1,Math.floor(platz/u.length)+(i<platz%u.length?1:0))});
  verteile()}
function verteile(){let p=0;for(const x of V.l){if(x.nach)while(p<V.L.length&&!jetztD(V.L[p]))p++;x.neu=[];while(x.neu.length<x.n&&p<V.L.length&&!(x.fe&&jetztD(V.L[p])))x.neu.push(V.L[p++])}}
function planMale(f){const box=$('#dbx'),hoch=box.scrollTop,alle=V.l.flatMap(x=>x.neu).map(x=>x.d).sort(),lang=d=>A.fmt(d,{day:'numeric',month:'long'}),wo=V.l.filter(x=>!x.fest.length).map(x=>x.n/V.w),eins=wo.length&&wo.every(n=>n===wo[0])&&Number.isInteger(wo[0])&&wo[0]>0&&wo[0]<5?wo[0]:0,d0=x=>x.fest.length+x.n,fehlt=V.l.filter(x=>x.neu.length<x.n),kz=x=>x.g.num||x.g.titel,reicht=(t,l)=>l.length?` <span class="rot">${t} reicht es nicht für ${e(kz(l[0]))}${l.length>1?(l.length>2?' bis ':' und ')+e(kz(l.at(-1))):''}.</span>`:'',bis=A.tdoc(V.k,V.th)?.bis||'';
  box.innerHTML=`<h2 id="dbxt">Tage verteilen</h2><p>Stelle ein, wie lange ihr an einem Blatt arbeitet. Die Blätter danach rücken von selbst weiter.</p>
    <div class="two"><div><label for="pv-d">Beginn</label><input type="date" id="pv-d" value="${V.von}"></div><div><label for="pv-w">Jedes Blatt dauert</label><select id="pv-w">${eins?'':'<option value="" selected>verschieden lang</option>'}${[1,2,3,4].map(n=>`<option value="${n}" ${n===eins?'selected':''}>${n===1?'1 Woche':n+' Wochen'}</option>`).join('')}</select></div></div>${V.alt?'<button type="button" class="btn lite pvv" data-bx="pvor">Erst ab heute verteilen</button>':V.tv?`<button type="button" class="btn lite pvv" data-bx="pvor">${ic('undo')}Auch die Wochen seit dem ${e(lang(V.tv))} verteilen</button>`:''}
    <div class="pvl">${V.l.map((x,i)=>{const d=[...x.fest,...x.neu].map(q=>q.d);return`<div class="pvz"><span><strong>${x.g.num?`<i>${e(x.g.num)}</i>`:''}${e(x.g.titel)}</strong><small>${d.length?e(tageT(d)):x.n?'Kein Tag mehr frei':'Kein Tag'}${x.g.fe?', erledigt':''}${x.fest.length&&!V.alt?x.n?', läuft schon':', zuletzt dran':''}</small></span><div class="pvk"><button type="button" data-bx="pw" data-i="${i}|-1" aria-label="${e(name(x.g))}: ein Termin weniger" ${x.n?'':'disabled'}>−</button><b aria-live="polite">${d0(x)}<small>${d0(x)===1?'Termin':'Termine'}</small></b><button type="button" data-bx="pw" data-i="${i}|1" aria-label="${e(name(x.g))}: ein Termin mehr" ${x.n<20?'':'disabled'}>+</button></div></div>`}).join('')||`<p class="pvn">Alle Blätter sind fertig.${V.tv&&!V.alt?' Mit dem Knopf darüber verteilst du auch die vergangenen Wochen.':''}</p>`}</div>
    <div class="pvf"><p role="status">${alle.length?`<b>${e(lang(alle[0]))} bis ${e(lang(alle.at(-1)))}</b>${bis&&alle.at(-1)>bis?`, das Thema geht dann länger als bisher (${e(lang(bis))})`:''}.`:'Noch kein Tag gewählt.'}${reicht('Bis heute',fehlt.filter(x=>x.fe))}${reicht('Bis zu den Sommerferien',fehlt.filter(x=>!x.fe))}</p><div class="acts"><button class="btn" type="button" data-bx="pok">Speichern</button><button class="btn lite" type="button" data-close>Abbrechen</button></div></div>`;
  $('#pv-d').onchange=v=>{if(!v.target.value)return;V.von=v.target.value;planListe();planMale()};$('#pv-w').onchange=v=>{const n=+v.target.value;if(!n)return;V.jede=n;for(const x of V.l)if(!x.fest.length){x.n=n*V.w;V.wunsch.set(x.g.key,x.n)}verteile();planMale()};
  box.scrollTop=hoch;if(f)($(`#dbx [data-i="${f}"]:not(:disabled)`)||$(`#dbx [data-i^="${f.split('|')[0]}|"]:not(:disabled)`))?.focus({preventScroll:true})}
async function planSichern(){const v=V,T=A.satz();let n=0;
  for(const x of v.l){const m=l=>new Map(l.map(q=>[schl(q),q]));legeTage(T,{k:v.k,th:v.th,g:x.g,alt:m(x.alt),an:m([...x.fest,...x.neu])});if(x.neu.length)n++}
  /* Wer vergangene Wochen verteilt, will sie danach auch sehen */
  if(v.alt)A.S.alt=true;
  $('#dbx').close();await T.fertig(n?`${n===1?'1 Blatt ist':n+' Blätter sind'} verteilt.`:'Die Blätter haben jetzt keine Tage mehr.')}

/* ---------- Kalender am Blatt ---------- */
const sl=(d,z)=>d+'|'+z;
/* Alle Stunden der Klasse an einem Tag und was dort schon liegt */
function amTag(d){const k=A.K(C.k);if(A.frei(k,d))return[];return A.slots(k,d).map(([z,bis])=>{const L=A.ST().filter(s=>s.k===C.k&&s.d===d&&s.z===z),s=L.find(s=>s.lek)||L.find(s=>!A.leerS(s))||L[0]||null;return{d,z,bis:bis||'',s,zu:!!s&&(!!s.lek||!!s.th&&s.th!==C.th&&!A.leerS(s))}})}
const monat=(m,n)=>{const[y,x]=m.split('-').map(Number);return A.iso(new Date(y,x-1+n,1)).slice(0,7)};
function tageDlg(i){const k=A.K(A.S.k),th=A.S.f,g=gruppen(k.id,th).find(g=>g.key===i);if(!g)return;if(!A.hatZeiten(k)){A.dlg('k',k.id);return A.say('Trage zuerst ein, wann du die Klasse hast. Dann kennt der Kalender die Tage.')}
  C={k:k.id,th,g,an:new Map(g.st.map(s=>[sl(s.d,s.z),{d:s.d,z:s.z,bis:s.bis||''}]))};C.alt=new Map(C.an);
  const t=A.heute(),von=A.tdoc(k.id,th)?.von||'';let m=g.st.find(s=>s.d>=t)?.d||g.st.at(-1)?.d;
  /* Noch kein Tag: dort beginnen, wo die nächste Stunde ohne Blatt ist */
  if(!m){let d=von>t?von:t;for(let n=0;n<300;n++,d=A.plus(d,1))if(amTag(d).some(x=>!x.zu&&(!x.s||A.leerS(x.s)))){m=d;break}}
  C.m=(m||t).slice(0,7);male();$('#dbx').showModal()}
function male(f){const k=A.K(C.k),t=A.heute(),a=A.montag(C.m+'-01'),z=[];
  for(let n=0;n<42;n++){const d=A.plus(a,n),w=A.DD(d).getDay();if(n%7===0&&n>27&&d.slice(0,7)!==C.m)break;if(w%6===0)continue;if(d.slice(0,7)!==C.m){z.push('<span></span>');continue}
    const fr=A.freiG(k,d),L=amTag(d),offen=L.filter(x=>!x.zu),an=offen.some(x=>C.an.has(sl(x.d,x.z))),vor=[...C.alt.values()].some(x=>x.d===d);
    if(!offen.length&&!vor){z.push(`<span class="${d===t?'ht':''}"><b>${tag(d)}</b>${fr?`<small>${e(fr)}</small>`:L.length?`<small>${e(L[0].s.lek||L[0].s.th)}</small>`:''}</span>`);continue}
    const wer=[...new Set(offen.filter(x=>x.s).flatMap(x=>[...x.s.ab,...x.s.loe]).filter(i=>!C.g.ids.has(i)).map(i=>{const q=A.lesDoc(A.D_(i));return q.ab?'AB'+String(q.ab).padStart(2,'0'):A.titelAus(q.n)}))],da=an||!offen.length&&[...C.an.values()].some(x=>x.d===d);
    z.push(`<button type="button" data-bx="tag" data-i="${d}" aria-pressed="${da}" class="${d===t?'ht':''}" aria-label="${A.fmt(d,A.long)}${wer.length?', dort liegt schon '+e(wer.join(', ')):''}"><b>${tag(d)}</b>${wer.length?`<small>${e(wer.slice(0,2).join(', '))}</small>`:''}</button>`)}
  const l=[...C.an.values()].sort((a,b)=>(a.d+a.z).localeCompare(b.d+b.z)),zt=[...new Map(l.map(x=>[A.DD(x.d).getDay()+x.z,`${A.fmt(x.d,{weekday:'long'})} ${x.z}${x.bis?' bis '+x.bis:''}`])).values()];
  $('#dbx').innerHTML=`<h2 id="dbxt">${e(name(C.g))}</h2><p>Tippe auf alle Tage, an denen ihr an diesem Blatt arbeitet.</p>
    <div class="bkn"><button type="button" class="ico" data-bx="mon" data-i="-1" aria-label="Monat zurück">${ic('left')}</button><b>${A.fmt(C.m+'-01',{month:'long',year:'numeric'})}</b><button type="button" class="ico" data-bx="mon" data-i="1" aria-label="Nächster Monat">${ic('right')}</button></div>
    <div class="bkg"><i>Mo</i><i>Di</i><i>Mi</i><i>Do</i><i>Fr</i>${z.join('')}</div>
    <p class="bks" role="status">${l.length?`<b>${e(tageT(l.map(x=>x.d)))}</b><br>${e(zt.slice(0,4).join(', '))} Uhr, aus dem Stundenplan.`:'Noch kein Tag gewählt.'}</p>
    <div class="acts"><button class="btn" type="button" data-bx="ok">Speichern</button><button class="btn lite" type="button" data-close>Abbrechen</button></div>`;
  if(f)$(`#dbx [data-bx="${f[0]}"][data-i="${f[1]}"]`)?.focus()}
function tippTag(d){const o=amTag(d).filter(x=>!x.zu),da=[...C.an].filter(([,x])=>x.d===d);if(da.length)for(const[i]of da)C.an.delete(i);else for(const x of o)C.an.set(sl(x.d,x.z),{d:x.d,z:x.z,bis:x.bis});male(['tag',d])}
/* Der Titel der Stunde kommt von ihren Blättern, solange man ihn nicht selbst geändert hat */
function titel(n){if(!n.at&&!/^Stunde \d+$/.test(n.st))return n;const da=new Set([...n.ab,...n.loe,n.html]),t=[...new Set(gruppen(C.k,C.th).filter(g=>[...g.ids].some(i=>da.has(i))).map(g=>g.titel))];const{at,...r}=n;return t.length?{...r,st:t.slice(0,2).join(' und ').slice(0,90),at:1}:{...r,st:'Stunde 1'}}
/* Bringt die Stunden auf die gewählten Tage. c.an: gewählt, c.alt: bisher */
function legeTage(T,c){C=c;const g=c.g,k=A.K(c.k),eins=l=>[...new Set(l)];let n=0;
  for(const[i,x]of c.an){const L=A.ST().filter(s=>s.k===c.k&&s.d===x.d&&s.z===x.z&&!s.lek&&(s.th===c.th||!s.th||A.leerS(s))),s=c.alt.has(i)?L.find(s=>[...s.ab,...s.loe,...(nurSeite(g)?[s.html]:[])].some(i=>g.ids.has(i))):L.find(s=>!A.leerS(s))||L[0];
    for(const q of L)if(q!==s&&A.leerS(q))T.weg('stunden',q.id);
    const b=s?A.pur(s):{k:c.k,th:c.th,d:x.d,z:x.z,bis:x.bis,st:'Stunde 1',m:k.m||'',ha:'',html:'',ab:[],loe:[],min:'15'},neu=titel({...b,th:c.th,ab:eins([...b.ab,...g.ab]),loe:eins([...b.loe,...g.loe]),...(nurSeite(g)?{html:g.html,hh:1}:{})});
    if(!s||JSON.stringify(neu)!==JSON.stringify(b))T.setz('stunden',s?.id||A.nid()+n++,neu)}
  for(const[i,x]of c.alt)if(!c.an.has(i))for(const s of A.ST().filter(s=>s.k===c.k&&s.th===c.th&&s.d===x.d&&s.z===x.z&&!s.lek)){const{hh,...b}=A.pur(s),ab=b.ab.filter(i=>!g.ids.has(i)),loe=b.loe.filter(i=>!g.ids.has(i)),/* Ohne Blatt geht auch seine Seite, außer sie ist von Hand gewählt */fort=g.ids.has(b.html)||!hh&&!ab.length&&!loe.length&&g.seiten.includes(b.html),neu=titel({...b,ab,loe,html:fort?'':b.html,...(hh&&!fort?{hh}:{})});
    /* Nichts mehr drin und nichts dazu notiert: Die Stunde verschwindet wieder */
    A.leerS(neu)&&!neu.nz&&!neu.erl?T.weg('stunden',s.id):T.setz('stunden',s.id,neu)}
  const d=[...c.an.values()].map(x=>x.d).sort(),t=A.tdoc(c.k,c.th);if(t?.von&&d.length&&(d[0]<t.von||t.bis&&d.at(-1)>t.bis))T.setz('themen',t.id,{...A.pur(t),von:d[0]<t.von?d[0]:t.von,bis:t.bis&&d.at(-1)>t.bis?d.at(-1):t.bis});return d}
async function sichern(){const c=C,g=c.g,T=A.satz(),d=legeTage(T,c);
  /* Bekommt ein erledigtes Blatt wieder einen kommenden Tag, ist es wieder offen */
  if(g.fe&&d.at(-1)>=A.heute())merk(T,g,null);
  $('#dbx').close();await T.fertig(d.length?`${name(g)}: ${tageT(d)}.`:`${name(g)} hat jetzt keinen Tag mehr.`)}

/* ---------- Erledigt ---------- */
const merk=(T,g,ft)=>{for(const i of g.ids){const{fe,ft:_,...r}=A.pur(A.D_(i));T.setz('dateien',i,ft?{...r,fe:A.heute(),...(ft.length?{ft}:{})}:r)}};
/* Was schon war, bleibt stehen. Kommende Tage werden frei, mit „Doch nicht erledigt“ sind sie wieder da. */
async function erledigt(i){const k=A.S.k,th=A.S.f,g=gruppen(k,th).find(g=>g.key===i);if(!g)return;const T=A.satz(),alt=new Map(g.st.map(s=>[sl(s.d,s.z),{d:s.d,z:s.z,bis:s.bis||''}])),c={k,th,g,alt,an:new Map(alt)};
  if(!g.fe){const w=[...alt].filter(([,x])=>x.d+x.z>A.jetztZ());for(const[q]of w)c.an.delete(q);if(w.length)legeTage(T,c);merk(T,g,w.map(q=>q[1]));
    return T.fertig(`${name(g)} ist erledigt.${w.length?` ${w.length===1?'Frei ist wieder der':'Frei sind wieder:'} ${tageT(w.map(q=>q[1].d))}.`:''}`)}
  C=c;const ft=[...g.ids].map(i=>A.D_(i).ft).find(Boolean)||[];for(const x of ft)if(amTag(x.d).some(y=>y.z===x.z&&!y.zu))c.an.set(sl(x.d,x.z),x);const mehr=c.an.size>alt.size;if(mehr)legeTage(T,c);merk(T,g,null);
  return T.fertig(`${name(g)} ist wieder offen.${mehr?` Die Tage sind wieder eingetragen: ${tageT([...c.an.values()].map(x=>x.d))}.`:''}`)}

export function tipp(b){const{bx,i}=b.dataset;switch(bx){
  case'wahl':M=M?null:{k:A.S.k,th:A.S.f,s:new Set()};return A.view();case'mark':return markiere(i);case'malle':return markiere();case'mweg':return loesche(b);
  case'tage':return tageDlg(i);case'plan':return planDlg();case'pok':return void planSichern();case'pw':{const[j,d]=i.split('|').map(Number);const x=V.l[j];x.n=Math.max(0,x.n+d);V.wunsch.set(x.g.key,x.n);verteile();return planMale(i)}case'pvor':V.von=V.alt?V.ab:V.tv;planListe();return planMale();case'tag':return tippTag(i);case'mon':C.m=monat(C.m,+i);return male(['mon',i]);case'ok':return sichern();case'erl':return void erledigt(i);
  case'ansicht':{const k=A.K(A.S.k),{an:alt,...r}=A.pur(k);A.save('klassen',k.id,alt==='w'?r:{...r,an:'w'});return A.view()}}}
