/* Liest einen Stundenplan (Untis) aus einer PDF oder einem Bild. Alles passiert auf dem Gerät, nichts wird verschickt. */
const ZEIT=/(\d{1,2})[:.,](\d{2})\s*[-–—]+\s*(\d{1,2})[:.,](\d{2})/,TAG=/^(mo|di|mi|do|fr|sa)(ntag|enstag|ttwoch|nnerstag|eitag|mstag)?[.,]?$/i,TAGE=['mo','di','mi','do','fr','sa'];
const p2=n=>String(n).padStart(2,'0'),uhr=(h,m)=>p2(+h)+':'+p2(+m);
const leinwand=(b,h)=>{const c=document.createElement('canvas');c.width=Math.round(b);c.height=Math.round(h);return c};

/* PDF: Wörter mit ihrer Lage und dazu die Seite als Bild, damit die Kästchen erkennbar sind */
async function ausPdf(file,holePdf){
  const doc=await(await holePdf()).getDocument({data:await file.arrayBuffer()}).promise,erg=[];
  for(let n=1;n<=Math.min(doc.numPages,3);n++){
    const s=await doc.getPage(n),f=Math.min(3,2400/s.getViewport({scale:1}).width),v=s.getViewport({scale:f}),c=leinwand(v.width,v.height);
    await s.render({canvasContext:c.getContext('2d',{willReadFrequently:true}),canvas:c,viewport:v}).promise;
    const w=(await s.getTextContent()).items.filter(i=>i.str?.trim()).map(i=>{const[x,y]=v.convertToViewportPoint(i.transform[4],i.transform[5]),h=(i.height||Math.abs(i.transform[3]))*f;return{s:i.str.trim(),x0:x,x1:x+i.width*f,y0:y-h*.75,y1:y}});
    erg.push({c,w});
  }
  return erg;
}
/* Bild: erst die ganze Seite für Kopf und Zeiten, danach jedes Kästchen einzeln und vergrößert */
async function ausBild(quelle,sag){
  const q=quelle instanceof HTMLCanvasElement?quelle:await createImageBitmap(quelle),c=leinwand(q.width,q.height);c.getContext('2d',{willReadFrequently:true}).drawImage(q,0,0);
  const T=await import('./lib/ocr/tesseract.js'),mk=T.createWorker||T.default.createWorker,b=new URL('lib/ocr/',location.href.replace(/[^/]*([?#].*)?$/,'')).href;
  sag?.('Der Text wird erkannt. Das kann bis zu einer Minute dauern …');
  const w=await mk('deu',1,{workerPath:b+'worker.js',corePath:b+'kern.js',langPath:b.replace(/\/$/,''),workerBlobURL:false,cacheMethod:'none'});
  /* Ausschnitt vergrößern, dunkle Schrift auf farbigem Grund zu Schwarz auf Weiß machen und lesen */
  const lies=async(x,y,bb,h,f,art,grund=255)=>{const a=leinwand(bb*f+40,h*f+40),g=a.getContext('2d',{willReadFrequently:true});g.fillStyle='#fff';g.fillRect(0,0,a.width,a.height);g.imageSmoothingQuality='high';
    const t=leinwand(bb*f,h*f),tg=t.getContext('2d',{willReadFrequently:true});tg.imageSmoothingQuality='high';tg.drawImage(c,x,y,bb,h,0,0,t.width,t.height);const d=tg.getImageData(0,0,t.width,t.height),z=d.data;
    for(let i=0;i<z.length;i+=4){const v=Math.min(255,Math.max(0,(Math.max(z[i],z[i+1],z[i+2])/grund-.3)/.45*255));z[i]=z[i+1]=z[i+2]=v}
    g.putImageData(d,20,20);await w.setParameters({tessedit_pageseg_mode:art,preserve_interword_spaces:'1',user_defined_dpi:'300'});
    const r=(await w.recognize(a,{},{blocks:true,text:false})).data,l=[];
    for(const bl of r.blocks||[])for(const pa of bl.paragraphs)for(const li of pa.lines)for(const wo of li.words)if(wo.text.trim())l.push({s:wo.text.trim(),x0:x+(wo.bbox.x0-20)/f,x1:x+(wo.bbox.x1-20)/f,y0:y+(wo.bbox.y0-20)/f,y1:y+(wo.bbox.y1-20)/f});
    return l};
  try{let beste=null;
    for(const f of[2600/q.width,3600/q.width,1700/q.width]){if(f>5)continue;const l=await lies(0,0,q.width,q.height,f,'11'),k=kopfZeiten(l);if(k&&(!beste||k.ze.length>beste.ze.length))beste=k;if(beste?.ze.length>5)break}
    if(!beste)return null;
    // Zeiten noch einmal aus der linken Spalte lesen
    const lb=beste.links,l0=Math.max(0,lb-beste.br*1.2),nah=kopfZeiten([...beste.t,...await lies(l0,beste.y,lb-l0-3,c.height-beste.y,Math.min(5,Math.max(1.5,130/beste.H)),'6')]);
    if(nah)for(const z of nah.ze)if(!beste.ze.some(q=>Math.abs(q.y-z.y)<beste.H*.4))beste.ze.push(z);beste.ze.sort((a,b)=>a.y-b.y);
    const zellen=[],kasten=kaestchen(c,beste),g=c.getContext('2d',{willReadFrequently:true});
    for(let t=1;t<=beste.bis;t++)for(const z of beste.ze){const[o,u,grund]=kasten(t,z.y);if(zellen.some(k=>k.t===t&&Math.abs(k.o-o)<6))continue;const s=beste.ze.filter(z=>o<z.y&&z.y<u);if(!s.length||s.length>5)continue;zellen.push({t,o,u,s,grund,l:[]})}
    let n=0;for(const z of zellen){const x=beste.links+(z.t-1)*beste.br+beste.br*.035,y=z.o+beste.H*.13,bb=beste.br*.94,h=z.u-z.o-beste.H*.16,d=g.getImageData(x,y,bb,h).data;let dk=0;for(let i=0;i<d.length;i+=4)if(Math.max(d[i],d[i+1],d[i+2])<z.grund*.5)dk++;
      if(dk<bb*h*.004)continue;sag?.(`Kästchen ${++n} wird gelesen …`);z.l=(await lies(x,y,bb,h,Math.min(6,170/beste.H),'6',z.grund))}
    return kurseAus(zellen.filter(z=>z.l.length),beste.ze)}
  finally{await w.terminate()}
}
/* Wörter in einer Zeile zusammenziehen, z. B. „8:00“ „-“ „8:40“ */
function zeilen(w){const o=[];for(const i of[...w].sort((a,b)=>(a.y0+a.y1)-(b.y0+b.y1))){const m=(i.y0+i.y1)/2,z=o.find(z=>Math.abs(z.m-m)<(i.y1-i.y0)*.5);if(z){z.l.push(i);z.m=z.l.reduce((s,q)=>s+(q.y0+q.y1)/2,0)/z.l.length}else o.push({m,l:[i]})}for(const z of o)z.l.sort((a,b)=>a.x0-b.x0);return o.sort((a,b)=>a.m-b.m)}

/* Wochentage oben, Zeiten links */
function kopfZeiten(w){
  let kopf=null;for(const z of zeilen(w)){const t=z.l.filter(i=>TAG.test(i.s));if(t.length>=3&&(!kopf||t.length>kopf.t.length))kopf={y:z.m,t}}
  if(!kopf)return null;
  const m=kopf.t.map(i=>({t:TAGE.indexOf(i.s.slice(0,2).toLowerCase())+1,x:(i.x0+i.x1)/2})).sort((a,b)=>a.t-b.t),br=(m.at(-1).x-m[0].x)/(m.at(-1).t-m[0].t);
  if(!(br>20))return null;
  const links=m[0].x-(m[0].t-1)*br-br/2,ze=[];
  for(const z of zeilen(w.filter(i=>(i.x0+i.x1)/2<links&&i.y0>kopf.y))){const q=z.l.map(i=>i.s).join('').replace(/[oO]/g,'0').match(ZEIT);if(q&&+q[1]<24&&+q[3]<24&&+q[2]<60&&+q[4]<60&&+q[1]*60+ +q[2]<+q[3]*60+ +q[4])ze.push({y:z.m,a:uhr(q[1],q[2]),b:uhr(q[3],q[4])})}
  if(ze.length<2)return null;
  // H: Höhe einer Unterrichtsstunde im Plan
  return{y:kopf.y,t:kopf.t,br,links,bis:Math.max(5,m.at(-1).t),ze,H:Math.min(...ze.slice(1).map((z,i)=>z.y-ze[i].y))};
}
/* Kästchen: vom Punkt aus nach oben und unten, bis eine Linie oder eine andere Farbe kommt */
function kaestchen(c,k){const g=c.getContext('2d',{willReadFrequently:true}),bild={};
  const streifen=t=>bild[t]??=g.getImageData(Math.max(0,Math.round(k.links+(t-1)*k.br+k.br*.03)),0,1,c.height).data;
  return(t,y)=>{const d=streifen(t),f=q=>[d[q*4],d[q*4+1],d[q*4+2]],r=f(Math.round(y)),gl=q=>{const z=f(q);return Math.abs(z[0]-r[0])+Math.abs(z[1]-r[1])+Math.abs(z[2]-r[2])<90};let o=Math.round(y),u=o;while(o>1&&gl(o-1))o--;while(u<c.height-2&&gl(u+1))u++;return[o,u,Math.max(...r)]}}
function auswerten({c,w}){
  const k=kopfZeiten(w);if(!k)return null;const kasten=kaestchen(c,k),zellen=[];
  for(const i of w){const m=(i.y0+i.y1)/2,t=Math.floor(((i.x0+i.x1)/2-k.links)/k.br)+1;if(t<1||t>k.bis||m<k.y+(i.y1-i.y0))continue;const[o,u]=kasten(t,m),s=k.ze.filter(z=>o<z.y&&z.y<u);
    // kleine Aufsichts-Kästchen liegen auf der oberen Linie
    if(!s.length||s.length>5||m<o+k.H*.14)continue;
    let z=zellen.find(z=>z.t===t&&Math.abs(z.o-o)<6&&Math.abs(z.u-u)<6);if(!z)zellen.push(z={t,o,u,s,l:[]});z.l.push(i)}
  return kurseAus(zellen,k.ze);
}
/* Erste Zeile im Kästchen: Klasse und Fach, zweite Zeile: Raum */
function kurseAus(zellen,ze){
  const kurse=new Map();
  for(const z of zellen){const l=zeilen(z.l),e1=l[0].l.map(i=>i.s).join(' ').replace(/^[^A-Za-z0-9]+/,'').replace(/\s+/g,' ');
    let m=e1.match(/^[QO0]{1,2}\s?([1-4lI])\s*[\/|]\s*[QO0]{1,2}\s?([1-4])\s+(\S.*)$/),kl,fa;if(m){kl=`Q${m[1].replace(/[lI]/,'1')}/Q${m[2]}`;fa=m[3]}else if(m=e1.match(/^(\d{1,2}\s?[a-zA-Z]{0,2}|Q[1-4])\s+(\S.*)$/)){kl=m[1].replace(/\s/g,'').replace(/[A-Z]+$/,x=>x.toLowerCase()).replace(/([a-z])\1$/,'$1').replace(/^q/,'Q');fa=m[2]}else{kl='';fa=e1}
    fa=fa.replace(/\s+\d{1,2}\)$/,'').replace(/[^\wäöüÄÖÜß)]+$/,'').trim();if(!/[A-Za-z]{2}/.test(fa))continue;const k=kl+'|'+fa.toLowerCase();if(!kurse.has(k))kurse.set(k,{kl,fa,raum:l[1]?.l[0]?.s.replace(/^[^\w]+|[.,]$/g,'')||'',t:{}});
    (kurse.get(k).t[z.t]??=[]).push([z.s[0].a,z.s.at(-1).b])}
  for(const k of kurse.values())for(const t in k.t)k.t[t].sort((a,b)=>a[0].localeCompare(b[0]));
  return{kurse:[...kurse.values()],zeiten:ze.length};
}
export async function lesePlan(file,holePdf,sag){
  if(/\.pdf$/i.test(file.name)||file.type==='application/pdf'){const s=await ausPdf(file,holePdf);for(const q of s){const r=q.w.length>10&&auswerten(q);if(r?.kurse.length)return r}
    return ausBild(s[0].c,sag)} // eingescannte PDF ohne Text
  return ausBild(file,sag);
}
