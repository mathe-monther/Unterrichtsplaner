/* Speicher des Unterrichtsplaners: Supabase (überall) oder nur dieses Gerät (Testbetrieb).
   Jede Änderung wird zuerst auf dem Gerät gemerkt und dann hochgeladen. So geht bei schlechtem WLAN nichts verloren. */
const M=window.MAPPE||{},cloud=!!(M.url&&M.schluessel);
/* Fremder Computer: Anmeldung gilt nur für diesen Tab, Dateien liegen nur im Arbeitsspeicher */
const fremd=()=>sessionStorage.getItem('mappe-fremd')==='1',ort=()=>fremd()?sessionStorage:localStorage;
const sb=cloud?window.supabase.createClient(M.url.trim().replace(/\/+$/,''),M.schluessel.trim(),{auth:{storage:{getItem:k=>ort().getItem(k),setItem:(k,v)=>ort().setItem(k,v),removeItem:k=>{localStorage.removeItem(k);sessionStorage.removeItem(k)}}}}):null;
const RAM={kv:new Map,dateien:new Map};
let uid='lokal',dbp=null;

const idb=()=>dbp??=new Promise((ok,no)=>{const r=indexedDB.open('unterrichtsplaner-'+uid,1);r.onupgradeneeded=()=>{r.result.createObjectStore('kv');r.result.createObjectStore('dateien')};r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)});
const tu=async(st,art,f)=>{const d=await idb();return new Promise((ok,no)=>{const t=d.transaction(st,art),q=f(t.objectStore(st));t.oncomplete=()=>ok(q?.result);t.onerror=t.onabort=()=>no(t.error)})};
const hole=async(st,k)=>fremd()?RAM[st].get(k):tu(st,'readonly',s=>s.get(k)),lege=async(st,k,v)=>fremd()?void RAM[st].set(k,v):tu(st,'readwrite',s=>s.put(v,k)),weg=async(st,k)=>fremd()?void RAM[st].delete(k):tu(st,'readwrite',s=>s.delete(k));
/* entfernt alles, was der Planer auf diesem Gerät abgelegt hat */
async function leeren(){RAM.kv.clear();RAM.dateien.clear();alles={};offen={};if(fremd()){sessionStorage.removeItem('mappe-fremd');return}
  const n='unterrichtsplaner-'+uid;try{(await idb()).close()}catch(q){}dbp=null;await new Promise(ok=>{const q=indexedDB.deleteDatabase(n);q.onsuccess=q.onerror=q.onblocked=()=>ok()})}

let alles={},offen={},laeuft=null,melde=()=>{},nr=0;
/* Wer war hier zuletzt angemeldet? Steht auch ohne Internet auf dem Gerät. */
const SK=cloud?'sb-'+new URL(M.url.trim()).hostname.split('.')[0]+'-auth-token':'';
const gemerkteId=()=>{try{return JSON.parse(ort().getItem(SK))?.user?.id||null}catch(q){return null}};
/* Vor jeder Anfrage: Ist die Anmeldung gültig? Ohne sie sähe der Server uns als Fremden und gäbe leere Listen zurück. */
async function sitzung(){const r=await Promise.race([sb.auth.getSession(),new Promise(ok=>setTimeout(()=>ok(null),12000))]);if(r?.data?.session)return;throw new Error(r&&SK&&!ort().getItem(SK)?'abgemeldet':'offline')}
const key=(a,i)=>a+'/'+i;
const merke=()=>Promise.all([lege('kv','alles',alles),lege('kv','offen',offen)]);
const zeilen=()=>Object.entries(alles).map(([k,daten])=>{const i=k.indexOf('/');return{art:k.slice(0,i),id:k.slice(i+1),daten}});

/* schickt alles Gemerkte ab, eins nach dem anderen */
function schicke(){
  if(!cloud)return Promise.resolve();
  return laeuft??=(async()=>{
    await 0; /* sonst wäre laeuft bei leerer Liste für immer belegt */
    try{
      if(Object.keys(offen).length)await sitzung();
      while(Object.keys(offen).length){
        const st=Object.entries(offen).slice(0,100),da=st.filter(x=>x[1]!==null),lo=st.filter(x=>x[1]===null),teil=k=>{const i=k.indexOf('/');return[k.slice(0,i),k.slice(i+1)]};
        if(da.length){const{error}=await sb.from('mappe').upsert(da.map(([k,v])=>({user_id:uid,art:teil(k)[0],id:teil(k)[1],daten:v,geaendert:new Date().toISOString()})),{onConflict:'user_id,art,id'});if(error)throw error}
        for(const[k]of lo){const{error}=await sb.from('mappe').delete().eq('art',teil(k)[0]).eq('id',teil(k)[1]);if(error)throw error}
        for(const[k,v]of st)if(offen[k]===v)delete offen[k];
        await lege('kv','offen',offen);
      }
      melde('ok');
    }catch(q){melde('offline',q)}finally{laeuft=null}
  })();
}

export const speicher={
  cloud,
  beiMeldung(f){melde=f},
  /* true: angemeldet oder Testbetrieb */
  async start(){
    if(cloud){let u=gemerkteId();if(!u){const{data}=await sb.auth.getSession();u=data.session?.user.id}if(!u)return false;uid=u;dbp=null}
    if(!fremd())navigator.storage?.persist?.().catch(()=>{});
    alles=await hole('kv','alles')||{};offen=await hole('kv','offen')||{};return true;
  },
  async anmelden(email,password,istFremd){istFremd?sessionStorage.setItem('mappe-fremd','1'):sessionStorage.removeItem('mappe-fremd');const{error}=await sb.auth.signInWithPassword({email,password});if(error)throw error},
  /* false: es gibt noch Änderungen, die nicht hochgeladen sind */
  async abmelden(trotzdem){await schicke();if(Object.keys(offen).length&&!trotzdem)return false;await sb.auth.signOut({scope:'local'});await leeren();return true},
  gemerkt:()=>zeilen(),
  /* holt den Stand aus dem Internet und legt eigene, noch nicht gesendete Änderungen darüber */
  async laden(){
    if(!cloud)return zeilen();
    await sitzung();const neu={},n0=nr;
    for(let v=0;;v+=1000){const{data,error}=await sb.from('mappe').select('art,id,daten').order('art').order('id').range(v,v+999);if(error)throw error;for(const z of data)neu[key(z.art,z.id)]=z.daten;if(data.length<1000)break}
    /* In der Zwischenzeit geändert: noch einmal holen. Plötzlich alles leer: lieber den Stand auf dem Gerät behalten. */
    if(n0!==nr)return this.laden();
    if(!Object.keys(neu).length&&Object.keys(alles).some(k=>k.startsWith('klassen/')))throw new Error('leer');
    for(const[k,v]of Object.entries(offen))v===null?delete neu[k]:neu[k]=v;
    alles=neu;await lege('kv','alles',alles);schicke();return zeilen();
  },
  async sichern(liste){nr++;for(const{art,id,daten}of liste){alles[key(art,id)]=daten;if(cloud)offen[key(art,id)]=daten}await merke();schicke()},
  /* viele Änderungen in einem Zug */
  async aendern(liste,fort){nr++;for(const{art,id,daten}of liste){alles[key(art,id)]=daten;if(cloud)offen[key(art,id)]=daten}for(const{art,id}of fort){delete alles[key(art,id)];if(cloud)offen[key(art,id)]=null}await merke();schicke()},
  /* bleibt nur auf diesem Gerät und verschwindet beim Abmelden */
  fremd:()=>fremd(),
  lokal:{hole:k=>hole('kv','l:'+k),lege:(k,v)=>lege('kv','l:'+k,v),weg:k=>weg('kv','l:'+k)},
  async loeschen(art,id){nr++;delete alles[key(art,id)];if(cloud)offen[key(art,id)]=null;await merke();schicke()},
  schicke,
  wartet:()=>Object.keys(offen).length,

  async dateiHoch(id,blob){
    if(cloud){await sitzung();const{error}=await sb.storage.from('material').upload(uid+'/'+id,blob,{contentType:blob.type||'application/octet-stream',upsert:true});if(error)throw error}
    await lege('dateien',id,blob);
  },
  /* Kopie im Speicher, ohne die Datei erst herunterzuladen. Klappt das nicht, geht es über das Gerät. */
  async dateiKopie(a,b){
    if(cloud){await sitzung();const{error}=await sb.storage.from('material').copy(uid+'/'+a,uid+'/'+b);if(!error){const d=await hole('dateien',a);if(d)await lege('dateien',b,d);return}}
    await this.dateiHoch(b,await this.datei(a));
  },
  async datei(id){
    const da=await hole('dateien',id);if(da)return da;
    if(!cloud)throw new Error('fehlt');
    await sitzung();
    const{data,error}=await sb.storage.from('material').download(uid+'/'+id,{},{cache:'no-store'});if(error)throw error;
    lege('dateien',id,data).catch(()=>{});return data;
  },
  /* Hat sich auf dem Server etwas geändert? Kleine Anfrage statt alles zu holen */
  async marke(){await sitzung();const{data,count,error}=await sb.from('mappe').select('geaendert',{count:'exact'}).order('geaendert',{ascending:false}).limit(1);if(error)throw error;return count+'|'+(data[0]?.geaendert||'')},
  /* Sicherungen der Planung liegen als Dateien im eigenen Ordner */
  sicher:{
    async lege(n,o){await sitzung();const{error}=await sb.storage.from('material').upload(uid+'/sicher/'+n,new Blob([JSON.stringify(o)],{type:'application/json'}),{contentType:'application/json',upsert:true});if(error)throw error},
    async liste(){await sitzung();const{data,error}=await sb.storage.from('material').list(uid+'/sicher',{limit:100});if(error)throw error;return data.filter(q=>/\.json$/.test(q.name)).map(q=>q.name).sort().reverse()},
    async hole(n){await sitzung();const{data,error}=await sb.storage.from('material').download(uid+'/sicher/'+n,{},{cache:'no-store'});if(error)throw error;return data},
    async weg(l){await sitzung();const{error}=await sb.storage.from('material').remove(l.map(n=>uid+'/sicher/'+n));if(error)throw error}},
  /* Blätter für die Klasse: eine eigene Kopie mit kurzem Link, der nach einigen Tagen endet */
  teilen:{
    async neu({code,name,blob,titel,tage}){await sitzung();const st=sb.storage.from('material'),pfad=uid+'/teilen/'+code+'/'+name;
      const h=await st.upload(pfad,blob,{contentType:'application/pdf',upsert:true});if(h.error)throw h.error;
      const u=await st.createSignedUrl(pfad,tage*86400);if(u.error){st.remove([pfad]).catch(()=>{});throw u.error}
      const{error}=await sb.from('blatt').insert({code,url:u.data.signedUrl,pfad,titel:titel.slice(0,300),bis:new Date(Date.now()+tage*864e5).toISOString()});if(error){st.remove([pfad]).catch(()=>{});throw error}
      await lege('kv','l:geteilt',Date.now()+864e5)},
    async liste(){await sitzung();const{data,error}=await sb.from('blatt').select('code,titel,bis,pfad').order('erstellt',{ascending:false}).limit(200);if(error)throw error;return data},
    async weg(codes){const l=(await this.liste()).filter(q=>codes.includes(q.code));if(!l.length)return;const a=await sb.storage.from('material').remove(l.map(q=>q.pfad));if(a.error)throw a.error;const{error}=await sb.from('blatt').delete().in('code',l.map(q=>q.code));if(error)throw error},
    /* Abgelaufenes einmal am Tag wegräumen */
    async alte(){if(!cloud)return;const n=await hole('kv','l:geteilt');if(!n||n>Date.now())return;const l=await this.liste();if(!Array.isArray(l))return;const a=l.filter(q=>new Date(q.bis)<Date.now()).map(q=>q.code);if(a.length)await this.weg(a);l.length>a.length?await lege('kv','l:geteilt',Date.now()+864e5):await weg('kv','l:geteilt')}},
  async dateiListe(){await sitzung();const s=new Set();for(let o=0;;o+=1000){const{data,error}=await sb.storage.from('material').list(uid,{limit:1000,offset:o});if(error)throw error;for(const q of data)s.add(q.name);if(data.length<1000)return s}},
  async dateienWeg(ids){if(!ids.length)return;if(cloud)await sitzung();if(cloud)for(let i=0;i<ids.length;i+=100){const{error}=await sb.storage.from('material').remove(ids.slice(i,i+100).map(q=>uid+'/'+q));if(error)throw error}for(const i of ids)await weg('dateien',i)},
  async dateiWeg(id){if(cloud){await sitzung();const{error}=await sb.storage.from('material').remove([uid+'/'+id]);if(error)throw error}await weg('dateien',id)}
};
addEventListener('online',()=>schicke());
addEventListener('beforeunload',e=>{if(cloud&&fremd()&&Object.keys(offen).length){e.preventDefault();e.returnValue=''}});
