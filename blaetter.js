/* Oberstufe: Das Blatt steht im Mittelpunkt, nicht die Woche. Ein Blatt kann über mehrere Stunden gehen,
   die Tage wählt man im Kalender, die Uhrzeit kommt aus dem Stundenplan. */
let A,$,e,ic,C=null;
export function start(a){A=a;({$,e,ic}=a)}
export const ober=k=>{const n=k&&!k.v?A.stufeK(k):0;return n>=11&&n<=13};
export const an=k=>ober(k)&&k.an!=='w';
const tag=d=>A.DD(d).getDate();
/* „6. und 13. Januar, 3. Februar“ */
export function tageT(l){const m=new Map();for(const d of[...new Set(l)].sort())m.set(d.slice(0,7),[...(m.get(d.slice(0,7))||[]),tag(d)+'.']);
  return[...m].map(([k,t])=>(t.length>1?t.slice(0,-1).join(', ')+' und '+t.at(-1):t[0])+' '+A.fmt(k+'-01',{month:'long'})).join(', ')}
/* Alle Dateien mit derselben Nummer sind ein Blatt. Eine HTML-Seite ohne Nummer steht für sich. */
const key=d=>{const q=A.lesDoc(d);return q.t==='html'&&!q.ab?'h:'+d.id:q.key};
export function gruppen(k,th){const g=new Map();
  for(const d of A.DT().filter(d=>d.k===k&&d.th===th&&!A.ganzTh(d)&&!(d.ex?.length&&!A.ST().some(s=>s.html===d.id)))){const q=A.lesDoc(d),i=key(d),x=g.get(i)||g.set(i,{key:i,nr:parseFloat((q.ab||'').replace(',','.'))||0,q:{ab:[],loe:[],html:null}}).get(i);q.t==='html'?x.q.html=q:x.q[q.loe?'loe':'ab'].push(q)}
  const S=A.ST().filter(s=>s.k===k&&s.th===th&&!s.lek).sort(A.by),t=A.heute();
  return[...g.values()].map(x=>{const id=f=>A.vorn(x.q[f].map(q=>q.doc.id)),ids=new Set([...x.q.ab,...x.q.loe,x.q.html].filter(Boolean).map(q=>q.doc.id)),st=S.filter(s=>[...s.ab,...s.loe,s.html].some(i=>ids.has(i))),n=x.q.ab[0]?.ab||x.q.loe[0]?.ab||x.q.html?.ab||'',tx=A.titelG(x.q).replace(/^Arbeitsblatt .*/,'')||(x.q.html?A.titelAus(x.q.html.n):'');
    const fe=[...ids].some(i=>A.D_(i).fe);return{...x,fe,ab:id('ab'),loe:id('loe'),html:x.q.html?.doc.id||'',ids,st,num:n?'AB'+String(n).padStart(2,'0').replace('.',','):'',titel:tx||(n?'Arbeitsblatt '+n:[...ids].map(i=>A.D_(i).n)[0]),
      lage:fe?'fertig':!st.length?'ohne':A.vb(st.at(-1))&&st.at(-1).d<=t?'fertig':A.vb(st[0])||st[0].d<=t?'jetzt':'kommt'}}).sort((a,b)=>(a.nr||999)-(b.nr||999)||a.titel.localeCompare(b.titel,'de',{numeric:true}))}
const name=g=>[g.num,g.titel].filter(Boolean).join(' ');
/* Themenseite: je Blatt eine Zeile */
const chip=(i,t)=>{const d=A.D_(i);return`<button class="mi1 ${t==='Lösung'?'lo':''}" data-dd="${e(i)}" data-in="" data-feld="" data-mo="" title="${e(d.n)}: ansehen, ersetzen, löschen">${ic(d.t==='html'?'web':'blatt')}${e([t,A.nv(d)].filter(Boolean).join(' '))}</button>`};
function zeile(g,next){const c=[...g.ab.map(i=>chip(i,'Blatt')),...g.loe.map(i=>chip(i,'Lösung')),g.html?chip(g.html,'HTML-Seite'):''].join('');
  return`<div class="bz ${g.lage==='jetzt'||next?'nun':''}"><button class="bzk" data-bx="tage" data-i="${e(g.key)}">${g.num?`<i>${e(g.num)}</i>`:`<i>${ic(g.html&&!g.ab.length?'web':'blatt')}</i>`}<span><strong>${e(g.titel)}</strong><small class="${g.st.length||g.fe?'':'kt0'}">${[g.fe&&'Erledigt',g.st.length&&e(tageT(g.st.map(s=>s.d)))].filter(Boolean).join(', ')||'Noch kein Tag'}</small></span></button>${g.lage==='jetzt'?'<b class="bdg">Jetzt dran</b>':next?'<b class="bdg">Als Nächstes</b>':''}<div class="bzc">${c}</div>${g.fe?'':`<button class="btn lite" data-bx="tage" data-i="${e(g.key)}">${ic('cal')}${g.st.length?'Tage ändern':'Tage wählen'}</button>`}${g.fe||g.lage!=='fertig'?`<button class="btn lite" data-bx="erl" data-i="${e(g.key)}">${ic(g.fe?'undo':'ok')}${g.fe?'Doch nicht erledigt':'Erledigt'}</button>`:''}</div>`}
export function liste(k,th){const G=gruppen(k,th),alt=G.filter(g=>g.lage==='fertig'),neu=G.filter(g=>g.lage!=='fertig'),next=neu.some(g=>g.lage==='jetzt')?null:neu.filter(g=>g.lage==='kommt').sort((a,b)=>A.by(a.st[0],b.st[0]))[0],drin=new Set(G.flatMap(g=>g.st.map(s=>s.id)));
  const rest=A.ST().filter(s=>s.k===k&&s.th===th&&(s.lek||!A.leerS(s)&&!drin.has(s.id))).sort(A.by);
  return`<div class="bxh"><h2>Arbeitsblätter</h2><button class="btn lite" data-bx="ansicht">Wochen zeigen</button></div>`
    +(alt.length?`<details class="alt1" ${A.S.alt?'open':''}><summary>${alt.length===1?'1 fertiges Blatt':alt.length+' fertige Blätter'}</summary><div class="bzl">${alt.map(g=>zeile(g)).join('')}</div></details>`:'')
    +(neu.length?`<div class="bzl">${neu.map(g=>zeile(g,g===next)).join('')}</div>`:alt.length?'':'<p class="empty">Lade oben deine Arbeitsblätter hoch. Danach tippst du auf ein Blatt und wählst im Kalender die Tage.</p>')
    +(rest.length?`<h2 style="margin-top:36px">Weitere Stunden</h2>${rest.map(A.stZeile).join('')}`:'')}
/* Was in der Klausur drankommt: die Blätter dieses Themas seit der letzten Klausur, „Kurvendiskussion (AB09 und AB10)“ */
export function stoff(s){const vor=A.ST().filter(x=>x.k===s.k&&x.lek&&x.lek!=='Test'&&x.id!==s.id&&x.d<s.d).map(x=>x.d).sort().at(-1)||'',m=new Map();
  for(const g of gruppen(s.k,s.th))if(g.ab.length&&(g.st.length?g.st.some(x=>x.d<=s.d&&x.d>vor):g.fe&&!vor))m.set(g.titel,[...(m.get(g.titel)||[]),g.num].filter(Boolean));
  return[...m].map(([t,n])=>t+(n.length?` (${n.length>1?n.slice(0,-1).join(', ')+' und '+n.at(-1):n[0]})`:'')).join(', ')}
export const zahl=(k,th)=>{const n=gruppen(k,th).length;return n?n===1?'1 Blatt':n+' Blätter':''};
/* Leiste links: aufeinanderfolgende Stunden mit demselben Blatt sind ein Eintrag */
export function leiste(k,th){const L=[];for(const s of A.ST().filter(s=>s.k===k&&s.th===th&&!A.leerS(s)).sort(A.by)){const v=L.at(-1),w=JSON.stringify([s.st,[...s.ab].sort()]);v&&v.w===w&&!s.lek?v.l.push(s):L.push({w,l:[s]})}
  return L.map(({l})=>{const z=l.find(s=>!A.vb(s))||l.at(-1),da=l.some(s=>s.id===A.S.sel);return`<button data-sel="${e(da?A.S.sel:z.id)}" ${da?'aria-current="true"':''}><small>${l.every(A.vb)?ic('ok'):''}${l.length>1?e(tageT(l.map(s=>s.d))):`${A.kurz(z.d)}, ${e(z.z)}`}</small>${e(z.st)}</button>`}).join('')}

/* ---------- Hochladen: nur ablegen, nichts verteilen ---------- */
export async function ablegen(files,{k,th}){const l=files[0]?.key?files:await A.sammle(files),gut=l.filter(q=>q.t&&q.g<=50*1048576),pd=new Set(gut.map(q=>q.key+q.s)),nein=l.filter(q=>!gut.includes(q)&&!(/\.docx?$/i.test(q.n)&&pd.has(q.key+q.s))).map(q=>q.n);
  if(!gut.length)return A.say(l.arb?.length?A.ARB:nein.length?`Das geht hier nicht: ${nein.slice(0,3).join(', ')}. Speichere Word-Dateien bitte als PDF.`:'Hier waren keine Dateien dabei.');
  const da=A.DT().filter(d=>d.k===k&&d.th===th);for(const q of gut)q.alt=da.find(d=>d.n.normalize('NFC').toLowerCase()===q.n.toLowerCase()&&A.nv(d)===q.s)?.id;
  const fehl=await A.ladeHoch(gut),T=A.satz(),neu=gut.filter(q=>q.id);
  for(const q of neu){const a=q.alt&&A.D_(q.alt);T.setz('dateien',q.id,{...A.ausDoc({n:q.n,t:q.t,g:q.g,k,th,mo:'',s:q.s&&q.s!==A.stufe(q.n)?q.s:'',x:q.so}),...(a?.fe?{fe:a.fe,...(a.ft?{ft:a.ft}:{})}:{})})}
  for(const q of neu)if(q.alt)A.tausche(T,q.alt,q.id);
  /* Kommt die Lösung später, gehört sie gleich zu den Tagen, an denen das Blatt schon dran ist */
  for(const q of neu.filter(q=>!q.alt&&!q.so)){const i=key(A.D_(q.id)),f=q.t==='html'?'html':q.loe?'loe':'ab';if(i.startsWith('h:'))continue;
    for(const s of A.ST().filter(s=>s.k===k&&s.th===th&&!s.lek&&[...s.ab,...s.loe].some(x=>x!==q.id&&A.D_(x)&&key(A.D_(x))===i)))T.setz('stunden',s.id,{...A.pur(s),[f]:f==='html'?s.html||q.id:[...s[f],q.id]})}
  const n=neu.length,o=gruppen(k,th).filter(g=>!g.st.length).length;
  await A.satzD(T,(n===1?'1 Datei ist gespeichert.':n+' Dateien sind gespeichert.')+(o?' Tippe auf ein Blatt und wähle die Tage.':'')+(fehl.length?` ${fehl.length===1?'1 Datei hat':fehl.length+' Dateien haben'} nicht geklappt: ${fehl.slice(0,3).join(', ')}. Lade sie bitte noch einmal hoch.`:'')+(nein.length?` Nicht dabei: ${nein.slice(0,3).join(', ')}.`:'')+(l.arb?.length?' Klausuren und Tests sind draußen geblieben.':''))}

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
  for(const[i,x]of c.an){const L=A.ST().filter(s=>s.k===c.k&&s.d===x.d&&s.z===x.z&&!s.lek&&(s.th===c.th||!s.th||A.leerS(s))),s=c.alt.has(i)?L.find(s=>[...s.ab,...s.loe,s.html].some(i=>g.ids.has(i))):L.find(s=>!A.leerS(s))||L[0];
    for(const q of L)if(q!==s&&A.leerS(q))T.weg('stunden',q.id);
    const b=s?A.pur(s):{k:c.k,th:c.th,d:x.d,z:x.z,bis:x.bis,st:'Stunde 1',m:k.m||'',ha:'',html:'',ab:[],loe:[],min:'15'},neu=titel({...b,th:c.th,ab:eins([...b.ab,...g.ab]),loe:eins([...b.loe,...g.loe]),html:g.html||b.html});
    if(!s||JSON.stringify(neu)!==JSON.stringify(b))T.setz('stunden',s?.id||A.nid()+n++,neu)}
  for(const[i,x]of c.alt)if(!c.an.has(i))for(const s of A.ST().filter(s=>s.k===c.k&&s.th===c.th&&s.d===x.d&&s.z===x.z&&!s.lek)){const b=A.pur(s),neu=titel({...b,ab:b.ab.filter(i=>!g.ids.has(i)),loe:b.loe.filter(i=>!g.ids.has(i)),html:g.ids.has(b.html)?'':b.html});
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
  case'tage':return tageDlg(i);case'tag':return tippTag(i);case'mon':C.m=monat(C.m,+i);return male(['mon',i]);case'ok':return sichern();case'erl':return void erledigt(i);
  case'ansicht':{const k=A.K(A.S.k),{an:alt,...r}=A.pur(k);A.save('klassen',k.id,alt==='w'?r:{...r,an:'w'});return A.view()}}}
