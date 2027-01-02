/* Unterrichtsplaner */
import{speicher}from'./speicher.js?v=1f761ce9';
import*as MX from'./mehr.js?v=1f761ce9';
import*as BX from'./blaetter.js?v=1f761ce9';
const $=q=>document.querySelector(q),e=s=>String(s??'').replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);
const P={brief:'M4 6h16v12H4zM4 7.500l8 6 8-6',p5:'M9 3.500a3 3 0 1 0 0 6a3 3 0 0 0 0-6zM3 20c0-4 2.300-6 6-6 1.500 0 2.800.3 3.800 1M13.500 18.500l2.800 2.800 5-6',p4:'M12 2.500a2.300 2.300 0 1 0 0 4.600a2.300 2.300 0 0 0 0-4.600zM7.500 12.800c0-2.700 1.500-4.200 4.500-4.200s4.500 1.500 4.500 4.200M4.500 14.800a1.600 1.600 0 1 0 0 3.200a1.600 1.600 0 0 0 0-3.200zM12 14.800a1.600 1.600 0 1 0 0 3.200a1.600 1.600 0 0 0 0-3.200zM19.500 14.800a1.600 1.600 0 1 0 0 3.200a1.600 1.600 0 0 0 0-3.200zM1.800 22c.2-1.500 1.100-2.200 2.700-2.200s2.500.7 2.700 2.200M9.300 22c.2-1.500 1.100-2.200 2.700-2.200s2.500.7 2.700 2.200M16.800 22c.2-1.500 1.100-2.200 2.700-2.200s2.500.7 2.700 2.200',jahr:'M3.500 6h9M8 12h9M12.500 18h8',wuerfel:'M5 5h14v14H5zM9 9h.01M15 9h.01M12 12h.01M9 15h.01M15 15h.01',p1:'M12 4.5a3.3 3.3 0 1 0 0 6.6a3.3 3.3 0 0 0 0-6.6zM5.5 20c0-4 2.8-6 6.5-6s6.500 2 6.500 6',p2:'M8 6a2.800 2.800 0 1 0 0 5.600a2.800 2.800 0 0 0 0-5.600zM16 6a2.800 2.800 0 1 0 0 5.600a2.800 2.800 0 0 0 0-5.600zM2.500 19.500c0-3.600 2.300-5.300 5.500-5.300 1.700 0 3.100.5 4 1.400.9-.9 2.300-1.400 4-1.400 3.200 0 5.500 1.700 5.500 5.300',p3:'M12 3.500a2.700 2.700 0 1 0 0 5.400a2.700 2.700 0 0 0 0-5.400zM5.500 8.500a2.300 2.300 0 1 0 0 4.600a2.300 2.300 0 0 0 0-4.600zM18.500 8.500a2.300 2.300 0 1 0 0 4.600a2.300 2.300 0 0 0 0-4.600zM7 20c0-5 1.800-7.500 5-7.500s5 2.500 5 7.500M1.800 20c0-3 1.300-4.600 3.700-4.600M22.200 20c0-3-1.300-4.600-3.700-4.600',stern:'M12 3l2.7 5.8 6.3.8-4.6 4.4 1.2 6.3L12 17.2l-5.6 3.1 1.2-6.3L3 9.6l6.3-.8z',menu:'M4 6h16M4 12h16M4 18h16',up:'M6 15l6-6 6 6',down:'M6 9l6 6 6-6',left:'M15 6l-6 6 6 6',play:'M8 5l11 7-11 7z',swap:'M7 4L3 8l4 4M3 8h14M17 12l4 4-4 4M21 16H7',full:'M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5',x:'M6 6l12 12M18 6L6 18',house:'M4 11l8-7 8 7v9h-6v-6h-4v6H4z',pen:'M4 20h4L19 9l-4-4L4 16z',board:'M3 5h18v12H3zM8 21l4-4 4 4',ok:'M4 12l5 5L20 6',undo:'M8 5L4 9l4 4M4 9h10a5 5 0 0 1 0 10h-4',bin:'M5 7h14M9 7V4h6v3M7 7l1 13h8l1-13',cal:'M4 6h16v14H4zM4 11h16M8 3v5M16 3v5',fold:'M3 6h6l2 3h10v11H3z',copy:'M9 9h11v11H9zM5 15H4V4h11v1',tuer:'M5 4h9v16H5zM14 12h7M18 9l3 3-3 3',notiz:'M6 3h12v18H6zM9 8h6M9 12h6M9 16h3',schloss:'M6 11h12v9H6zM9 11V8a3 3 0 0 1 6 0v3',mehr:'M5 12h.01M12 12h.01M19 12h.01',web:'M4 5h16v14H4zM4 9h16M7 7h.01M10 7h.01',blatt:'M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h6',hoch:'M12 16V4M7 9l5-5 5 5M4 20h16',rad:'M12 9a3 3 0 1 0 0 6a3 3 0 0 0 0-6zM12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.2 2.2M16.2 16.2l2.2 2.2M18.4 5.6l-2.2 2.2M7.8 16.2l-2.2 2.2',klein:'M9 4v5H4M20 9h-5V4M15 20v-5h5M4 15h5v5',auge:'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 9a3 3 0 1 0 0 6a3 3 0 0 0 0-6z',zu:'M4 4l16 16M10 5.2A10 10 0 0 1 12 5c6 0 10 7 10 7a18 18 0 0 1-3.2 3.9M6.6 6.7A17 17 0 0 0 2 12s4 7 10 7a10 10 0 0 0 5-1.4M9.9 9.9a3 3 0 0 0 4.2 4.2',plus:'M12 5v14M5 12h14',right:'M9 6l6 6-6 6',edit:'M4 20h4L19 9l-4-4L4 16z'};
const ic=n=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="${P[n]}"/></svg>`;



let S={v:'home',k:null,f:null,sel:null,p:false,id:null,step:0,last:null,open:true},KL=[],ST=[],TH=[],PL=[],WC=[],DT=[],ready=false,x0=null,dr=false,verb='ok';
const STAND=new Map();
const mob=matchMedia('(max-width:760px)'),offen=()=>mob.matches?dr:S.open;
const iso=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const DD=d=>{const[y,m,t]=d.split('-');return new Date(y,m-1,t)},fmt=(d,o)=>DD(d).toLocaleDateString('de-DE',o),long={weekday:'long',day:'numeric',month:'long'};
const sk=s=>s.d+s.z,by=(a,b)=>(sk(a)+(a.erl?1:0)).localeCompare(sk(b)+(b.erl?1:0));
/* „v:7a“ ist eine Klasse nur für eine Vertretungsstunde, sie wird nirgends angelegt */
const K=id=>KL.find(k=>k.id===id)||(id?.startsWith?.('v:')?{id,n:id.slice(2),f:'Vertretung',v:1,c:5,m:''}:undefined),istV=s=>!!s?.k?.startsWith('v:');
const akt=s=>{const k=K(s.k);return!!k&&!k.arch};
const TN=['#d5e8e4','#fadfd1','#dde4f3','#f7eab8','#ecdcea','#deeacb'],FN=['Mint','Pfirsich','Hellblau','Gelb','Flieder','Hellgrün'];
const tn=k=>`--t:${TN[k?.c>=0?k.c%6:Math.max(0,KL.indexOf(k))%6]}`,dt=(s,k)=>`<div class="dt tl" style="${tn(k)}">${fmt(s.d,{weekday:'short'}).replace('.','')}<b>${DD(s.d).getDate()}.</b>${fmt(s.d,{month:'short'}).replace('.','')}</div>`;
const say=(t,ms,kid)=>{const m=$('#msg');m.textContent=t;if(kid){const b=document.createElement('button');b.dataset.korbz=kid;b.textContent='Rückgängig';m.append(b)}m.hidden=!t;clearTimeout(say.t);say.t=setTimeout(()=>m.hidden=true,ms||7000)};

/* Zeichnungen: alle selbst gezeichnet, passend zum Thema */
const BI=(()=>{const R='#f4a582',F='#2f6970',n=x=>+x.toFixed(1),
 pf=(a,b,c,d)=>{const w=Math.atan2(d-b,c-a),h=12,q=o=>`${n(c-h*Math.cos(w+o))} ${n(d-h*Math.sin(w+o))}`;return`M${a} ${b}L${c} ${d}M${q(-.45)}L${c} ${d}L${q(.45)}`},
 t=(x,y,s,z=19,c='#cfe0e0')=>`<text x="${x}" y="${y}" style="font-size:${z}px;fill:${c}" text-anchor="middle">${s}</text>`,
 p=(d,x='')=>`<path d="${d}" ${x}/>`,box=(x,y,w,h,z='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" ${z}/>`,
 fr=q=>q.map(([x,y])=>[225+30*x,260-30*y].join()).join(' '),pg=(q,z='')=>`<polygon points="${fr(q)}" ${z}/>`,co=`stroke="${R}"`;
return{
kreis:['Satz des Thales','<circle cx="260" cy="200" r="140" stroke-opacity=".55" stroke-dasharray="2 8"/><path d="M120 200L200.8 73.1 400 200z" fill="#2f6970"/><path d="M182.5 101.8A34 34 0 0 0 229.5 91.4" stroke="#f4a582"/><circle cx="205" cy="92.6" r="3" fill="#f4a582" stroke="none"/><circle cx="260" cy="200" r="4" fill="#fff" stroke="none"/><circle cx="200.8" cy="73.1" r="7" fill="#f4a582" stroke="none"/><text x="96" y="207">A</text><text x="410" y="207">B</text><text x="182" y="62">C</text><text x="254" y="226">M</text>'],
pyth:['Pythagoras',pg([[0,0],[3,0],[3,-3],[0,-3]])+pg([[0,0],[0,4],[-4,4],[-4,0]])+pg([[3,0],[0,4],[4,7],[7,3]],co)+pg([[0,0],[3,0],[0,4]],`fill="${F}"`)+t(270,311,'a²')+t(165,206,'b²')+t(330,161,'c²',24,R)],
trig:['Sinus',p(pf(110,200,450,200)+pf(270,350,270,55),'stroke-opacity=".6"')+'<circle cx="270" cy="200" r="120"/>'+p('M270 200H361.9V122.9z',`fill="${F}"`)+p('M361.9 200V122.9',co+' stroke-width="4"')+p('M306 200A36 36 0 0 0 297.6 176.9',co)+t(322,192,'α')+t(420,168,'sin α',19,R)],
funk:['Lineare Funktion',p(pf(80,280,460,280)+pf(150,350,150,55),'stroke-opacity=".6"')+p('M90 250L450 70')+p('M210 190H330V130',co)+t(270,214,'2',19,R)+t(346,167,'1',19,R)+t(452,304,'x')+t(132,68,'y')],
prop:['Proportional',p(pf(80,280,460,280)+pf(150,350,150,55),'stroke-opacity=".6"')+p('M150 280L450 130')+[[210,250],[270,220],[330,190],[390,160]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="7" fill="${R}" stroke="none"/>`).join('')+t(452,304,'x')+t(132,68,'y')],
anti:['Antiproportional',p(pf(70,340,465,340)+pf(90,355,90,55),'stroke-opacity=".6"')+p('M90 220H210V340','stroke-dasharray="3 9"')+p('M'+[...Array(28)].map((_,i)=>{const x=.88+i*.2;return`${n(90+60*x)} ${n(340-240/x)}`}).join('L'))+[[150,100],[210,220],[330,280]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="7" fill="${R}" stroke="none"/>`).join('')+t(455,328,'x')+t(110,68,'y')],
exp:['Wachstum',p(pf(80,310,460,310)+pf(240,345,240,55),'stroke-opacity=".6"')+p('M'+[...Array(27)].map((_,i)=>{const x=-2.2+i*.2;return`${n(240+60*x)} ${n(310-30*2**x)}`}).join('L'))+[[240,280],[300,250],[360,190],[420,70]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="7" fill="${R}" stroke="none"/>`).join('')+t(452,334,'x')+t(222,68,'y')],
viereck:['Vierecke',p('M120 280H360L430 120H190z',`fill="${F}"`)+p('M190 120V280',co+' stroke-dasharray="3 9"')+p('M190 262H208V280',co)+t(208,206,'h',21,R)+t(275,308,'g')],
bruch:['Brüche',p('M240 200V70A130 130 0 0 1 331.9 291.9z',`fill="${R}" fill-opacity=".85"`)+'<circle cx="240" cy="200" r="130"/>'+p('M240 70V330M110 200H370M148.1 108.1L331.9 291.9M331.9 108.1L148.1 291.9')+t(425,188,'3',42,'#fff')+p('M405 203H445')+t(425,244,'8',42,'#fff')],
prozent:['Prozent',box(90,70,260,78,`fill="${R}" fill-opacity=".85" stroke="none"`)+box(90,148,130,26,`fill="${R}" fill-opacity=".85" stroke="none"`)+p([...Array(9)].map((_,i)=>`M${116+26*i} 70V330M90 ${96+26*i}H350`).join(''),'stroke-opacity=".45" stroke-width="1.5"')+box(90,70,260,260)+t(414,132,'35 %',34,'#fff')],
zahl:['Zahlen',p(pf(80,220,468,220))+p([...Array(9)].map((_,i)=>`M${110+40*i} 211V229`).join(''))+[...Array(9)].map((_,i)=>t(110+40*i,256,String(i-4).replace('-','−'))).join('')+p('M190 205C230 90 340 90 386 194',co)+p('M388.5 180L387 200L372 187',co)+t(288,104,'+5',24,R)],
gleich:['Gleichungen',p('M270 330V130M222 330H318')+p('M150 130H390')+'<circle cx="270" cy="130" r="7" fill="#fff"/>'+p('M150 130L92 240H208zM390 130L332 240H448z','stroke-opacity=".6"')+p('M92 240H208A58 36 0 0 1 92 240zM332 240H448A58 36 0 0 1 332 240z',`fill="${F}"`)+box(104,196,44,44,`fill="${R}" stroke="none"`)+t(126,225,'x',24,'#1d2b2d')+[[156,218],[182,218],[347,218],[373,218],[399,218],[360,192],[386,192]].map(([x,y])=>box(x,y,21,21,'fill="#1e4a50"')).join('')],
koerper:['Zylinder',p('M180 100V290A90 28 0 0 0 360 290V100',`fill="${F}"`)+p('M180 290A90 28 0 0 1 360 290','stroke-dasharray="3 9"')+`<ellipse cx="270" cy="100" rx="90" ry="28" fill="#1e4a50"/>`+p('M270 100H360',co)+t(314,93,'r',19,R)+p('M392 100V290M384 100H400M384 290H400','stroke-opacity=".6"')+t(414,201,'h')],
vektor:['Vektoren',p(pf(230,230,455,230)+pf(230,230,230,55)+pf(230,230,112,348),'stroke-opacity=".7"')+p('M180 280H330V130','stroke-dasharray="3 9"')+p(pf(230,230,330,130),co+' stroke-width="4"')+t(350,126,'P',19,R)+t(136,352,'x₁')+t(450,255,'x₂')+t(206,68,'x₃')],
daten:['Statistik',p('M110 60V320H455')+[90,150,220,130,70].map((h,i)=>box(135+62*i,320-h,44,h,i===2?`fill="${R}" stroke="none"`:`fill="${F}"`)).join('')],
baum:['Zufall',p('M110 200L250 280M250 120L400 80M250 280L400 240M250 280L400 320')+p('M110 200L250 120L400 160',co+' stroke-width="4"')+'<circle cx="110" cy="200" r="7" fill="#fff"/>'+[[250,120,'K'],[250,280,'Z'],[400,80,'K'],[400,160,'Z'],[400,240,'K'],[400,320,'Z']].map(([x,y,a])=>`<circle cx="${x}" cy="${y}" r="20" fill="${F}"/>`+t(x,y+7,a,19,'#fff')).join('')],
...(()=>{const D='#1e4a50',W='#fff',da='stroke-dasharray="3 9" stroke-opacity=".75"',fF=`fill="${F}"`,pu=(x,y,r=7,c=R)=>`<circle cx="${n(x)}" cy="${n(y)}" r="${r}" fill="${c}" stroke="none"/>`,
 ax=(x,y,a='x',b='y')=>p(pf(80,y,460,y)+pf(x,350,x,55),'stroke-opacity=".6"')+t(452,y+24,a)+t(x-18,68,b),
 kv=(f,x0,y0,sx,sy,a,b)=>'M'+[...Array(61)].map((_,i)=>{const x=a+(b-a)*i/60;return`${n(x0+sx*x)} ${n(y0-sy*f(x))}`}).join('L'),
 g=(x,y,s,i)=>`<g transform="translate(${x} ${y}) scale(${s})" stroke-width="${n(2.4/s)}">${i}</g>`,
 prism=(x,y,w,h)=>{const X=x+.62*w,Y=y+.32*w;return p(`M${x} ${y}L${X} ${Y}V${Y+h}L${x} ${y+h}zM${X} ${Y}L${x+w} ${y}V${y+h}L${X} ${Y+h}z`,fF)+p(`M${x} ${y}H${x+w}L${X} ${Y}z`,`fill="${D}"`)+p(`M${x} ${y+h}H${x+w}`,da)},
 zyl=(cx,y,r,h,q)=>p(`M${cx-r} ${y}V${y+h}A${r} ${q} 0 0 0 ${cx+r} ${y+h}V${y}`,fF)+p(`M${cx-r} ${y+h}A${r} ${q} 0 0 1 ${cx+r} ${y+h}`,da)+`<ellipse cx="${cx}" cy="${y}" rx="${r}" ry="${q}" fill="${D}"/>`,
 pyr=p('M-100 100L0 -110L60 100zM60 100L0 -110L112 48z',fF)+p('M-100 100L-48 48H112M-48 48L0 -110',da)+p('M0 -110L6 74',co+' stroke-dasharray="3 9"'),
 keg=p('M-85 80L0 -110L85 80A85 26 0 0 1 -85 80',fF)+p('M-85 80A85 26 0 0 1 85 80',da)+p('M0 -110V80H85',co+' stroke-dasharray="3 9"'),
 kug=`<circle r="100" ${fF}/>`+p('M-100 0A100 30 0 0 0 100 0')+p('M-100 0A100 30 0 0 1 100 0',da)+p('M0 0H100',co)+pu(0,0,4,W),
 a3=p(pf(230,230,455,230)+pf(230,230,230,55)+pf(230,230,112,348),'stroke-opacity=".6"')+t(136,352,'x₁')+t(450,255,'x₂')+t(206,68,'x₃'),
 tick=(x,y)=>p(`M${x} ${y}l9 10 18 -22`,co+' stroke-width="5"');
return{
quader:['Quader',box(110,150,200,150,fF)+p('M110 150L200 90H400L310 150zM400 90V240L310 300V150z',fF)+p('M200 90V240H400M200 240L110 300',da)+t(210,326,'a',21,R)+t(372,292,'b',21,R)+t(90,232,'c',21,R)],
wuerfel:['Würfel',box(130,150,160,160,fF)+p('M130 150L210 90H370L290 150zM370 90V250L290 310V150z',fF)+p('M210 90V250H370M210 250L130 310',da)+t(210,336,'a',21,R)+t(348,300,'a',21,R)+t(110,237,'a',21,R)],
prisma:['Prisma',prism(180,95,180,185)],
pz:['Prisma und Zylinder',prism(95,115,135,160)+zyl(365,125,66,170,21)],
pyramide:['Pyramide',g(265,205,1.15,pyr)+t(290,225,'h',21,R)],
kegel:['Kegel',g(270,215,1.2,keg)+t(256,230,'h',21,R)+t(322,303,'r',21,R)],
kugel:['Kugel',g(270,200,1.25,kug)+t(335,190,'r',21,R)],
pkk:['Pyramide, Kegel, Kugel',g(140,215,.62,pyr)+g(277,220,.66,keg)+g(405,225,.56,kug)],
formen:['Dreieck, Quadrat, Rechteck',p('M95 180L150 65L235 180z',fF)+box(300,70,110,110,`fill="${R}" fill-opacity=".85"`)+box(125,225,275,100,fF)],
vk:['Vierecke und Kreis',p('M85 275L125 145H225L275 275z',fF)+`<circle cx="380" cy="210" r="72" ${fF}/>`+p('M380 210H452',co)+pu(380,210,4,W)+t(416,200,'r',19,R)],
dreieck:['Dreieck',p('M100 285H440L300 85z',fF)+p('M300 85V285',co+' stroke-dasharray="3 9"')+p('M300 267H318V285',co)+t(318,200,'h',21,R)+t(270,313,'g')],
kreisr:['Kreis',`<circle cx="270" cy="200" r="130" ${fF}/>`+p('M270 200H400',co+' stroke-width="4"')+pu(270,200,5,W)+t(336,190,'r',22,R)+t(254,222,'M')],
winkel:['Winkel',p('M120 290L380 85M120 290H440')+p('M230 290A110 110 0 0 0 206.4 221.9L120 290z',`fill="${R}" fill-opacity=".85" stroke="none"`)+t(190,272,'α',24,'#1d2b2d')],
symm:['Symmetrie',p('M270 95L195 85L130 185L190 225L150 305L270 285z',fF)+p('M270 95L345 85L410 185L350 225L390 305L270 285z',fF)+p('M270 55V345',co+' stroke-dasharray="12 9"')],
strahl:['Strahlensatz',p('M100 230L240 178V270z',fF)+p('M455 98L100 230L455 331.4')+p('M240 178V270M400 118.4V315.7',co+' stroke-width="4"')+pu(100,230,5,W)+t(82,236,'S')],
koord:['Koordinatensystem',p(pf(80,200,460,200)+pf(270,350,270,55),'stroke-opacity=".7"')+p([-4,-3,-2,-1,1,2,3,4].map(i=>`M${270+40*i} 194V206`).join('')+[-3,-2,-1,1,2,3].map(i=>`M264 ${200-40*i}H276`).join(''),'stroke-opacity=".7"')+p('M350 200V80H270M150 200V280H270',co+' stroke-dasharray="3 9"')+pu(350,80)+pu(150,280)+t(398,78,'P(2|3)',19,R)+t(140,310,'Q(−3|−2)',19,R)+t(452,224,'x')+t(252,68,'y')],
lgs:['Gleichungssystem',ax(130,310)+p('M90 95L450 275')+p('M90 296L450 84',co)+pu(277.6,186.2,8)+t(280,166,'S',22,W)],
rad:['Glücksrad',[...Array(6)].map((_,i)=>{const w=a=>[260+122*Math.sin(a),215-122*Math.cos(a)],a=i*Math.PI/3,[x,y]=w(a),[u,v]=w(a+Math.PI/3),m=a+Math.PI/6;return p(`M260 215L${n(x)} ${n(y)}A122 122 0 0 1 ${n(u)} ${n(v)}z`,i%3?fF:`fill="${R}" fill-opacity=".85"`)+t(n(260+80*Math.sin(m)),n(222-80*Math.cos(m)),i+1,21,i%3?W:'#1d2b2d')}).join('')+p('M260 108L247 78H273z',`fill="${W}"`)+pu(260,215,8,W)],
vierfeld:['Vierfeldertafel',box(190,140,160,120,fF)+p('M110 80H430V320H110zM190 80V320M270 80V320M350 80V320M110 140H430M110 200H430M110 260H430')+[['A',230,117],['A',310,117],['B',150,177],['B',150,237]].map(q=>t(q[1],q[2],q[0],22,R)).join('')+p('M302 95H318M142 215H158',co)+[['12',230,177],['8',310,177],['20',390,177],['18',230,237],['12',310,237],['30',390,237],['30',230,297],['20',310,297],['50',390,297]].map(q=>t(q[1],q[2],q[0],20,W)).join('')],
zins:['Zinsen',[2,3,5].map((m,j)=>[...Array(m)].map((_,i)=>box(105+105*j,290-26*i,80,24,`rx="10" ${i===m-1?`fill="${R}" stroke="none"`:fF}`)).join('')).join('')+p('M90 316H420','stroke-opacity=".6"')+p(pf(140,215,330,120),co)+t(405,110,'+ 3 %',28,W)],
pruef:['Prüfung',box(160,75,210,270,`rx="14" ${fF}`)+box(222,58,86,34,`rx="9" fill="${D}"`)+[135,185,235,285].map((y,i)=>box(186,y-14,28,28,'rx="5"')+p(`M236 ${y}H${i%2?320:342}`,'stroke-opacity=".7"')+(i<3?tick(189,y-2):'')).join('')],
werk:['Geodreieck',p('M85 295H375L230 150z',fF)+p('M175 295A55 55 0 0 1 285 295')+p([...Array(13)].map((_,i)=>`M${122+18*i} 295V${i%2?287:281}`).join(''),'stroke-width="2"')+p('M230 295V240','stroke-opacity=".6"')+p('M388 262L432 88L458 95L414 268L392 290z',`fill="${R}" stroke="none"`)+p('M388 262L414 268','stroke="#1e4a50"')],
beruf:['Alltag und Beruf',box(110,75,140,250,`rx="14" ${fF}`)+box(128,95,104,44,`rx="6" fill="${D}"`)+t(200,125,'24,50',20,W)+[0,1,2,3].flatMap(j=>[0,1,2].map(i=>box(130+36*i,158+38*j,26,26,i===2&&j===3?`rx="5" fill="${R}" stroke="none"`:'rx="5"'))).join('')+p('M295 310L340 95L385 310L430 95',co+' stroke-width="15"')+p('M295 310L340 95L385 310L430 95','stroke="#1e4a50" stroke-width="9" stroke-dasharray="2 13" stroke-linecap="butt"')],
para:['Parabel',ax(270,280)+p('M156 63.4Q270 496.6 384 63.4')+p('M210 220H330',co+' stroke-dasharray="3 9"')+pu(210,220)+pu(330,220)+pu(270,280)+t(292,304,'S',19,R)],
nullst:['Quadratische Gleichung',ax(270,230)+p(kv(x=>x*x-4,270,230,50,25,-3.2,3.2))+pu(170,230)+pu(370,230)+t(150,256,'x₁',21,R)+t(394,256,'x₂',21,R)],
abl:['Ableitung',ax(270,280)+p('M156 63.4Q270 496.6 384 63.4')+p('M282 316L402 76',co)+pu(330,220,6)],
kurve:['Kurvendiskussion',ax(270,200)+p(kv(x=>x*x*x-3*x,270,200,72,45,-2.12,2.12))+p('M160 110H236M304 290H380',co)+pu(198,110)+pu(342,290)+pu(270,200)+t(198,94,'H',20,R)+t(342,318,'T',20,R)+t(290,192,'W',20,R)],
integral:['Integral',p(kv(x=>2.1+1.1*Math.sin(x),120,300,50,55,1.2,4.8)+'L360 300H180z',`fill="${R}" fill-opacity=".85" stroke="none"`)+ax(120,300)+p(kv(x=>2.1+1.1*Math.sin(x),120,300,50,55,-.4,6.4))+t(180,324,'a')+t(360,324,'b')],
efunk:['e-Funktion',ax(240,310)+p('M130 335L380 210','stroke-opacity=".6" stroke-dasharray="3 9"')+p(kv(Math.exp,240,310,60,30,-2.5,2.08))+pu(240,280)+t(396,104,'e',28,R)+t(411,90,'x',19,R)],
schar:['Funktionsschar',ax(270,290)+[.4,.8,3].map(a=>p(kv(x=>a*x*x,270,290,50,26,-Math.min(3.4,Math.sqrt(8.4/a)),Math.min(3.4,Math.sqrt(8.4/a))),'stroke-opacity=".7"')).join('')+p(kv(x=>1.5*x*x,270,290,50,26,-2.36,2.36),co+' stroke-width="4"')+t(448,96,'f',28,R)+t(461,104,'a',18,R)],
weg:['Zeit-Weg-Diagramm',ax(130,300,'t','s')+p('M130 300L215 215H305L420 90',co+' stroke-width="4"')+p('M215 215V300M305 215V300','stroke-dasharray="3 9" stroke-opacity=".7"')+[[215,215],[305,215],[420,90]].map(q=>pu(...q,6,W)).join('')],
beide:['Zuordnungen',ax(110,320)+p('M110 320L440 120')+p(kv(x=>1/x,110,320,60,235,1,5.4),co)+t(420,108,'y = m · x',19,W)+t(425,258,'x · y = k',19,R)],
wurzel:['Potenzen und Wurzeln',box(95,95,200,200,fF)+p('M145 95V295M195 95V295M245 95V295M95 145H295M95 195H295M95 245H295','stroke-opacity=".6"')+t(388,170,'4² = 16',30,W)+t(388,245,'√16 = 4',30,R)],
binomf:['Binomische Formeln',box(140,75,155,155,fF)+box(295,230,90,90,`fill="${R}" fill-opacity=".85"`)+box(295,75,90,155)+box(140,230,155,90)+t(218,162,'a²',26,W)+t(340,284,'b²',26,'#1d2b2d')+t(340,162,'ab',24,W)+t(218,284,'ab',24,W)+t(218,64,'a',19,R)+t(340,64,'b',19,R)],
dezimal:['Dezimalzahlen',p(pf(80,220,468,220))+p([...Array(11)].map((_,i)=>`M${100+34*i} ${i%5?212:206}V${i%5?228:234}`).join(''))+t(100,262,'0',21)+t(270,262,'0,5',21)+t(440,262,'1',21)+p('M338 200V140',co)+p('M329 188L338 202L347 188',co)+t(338,122,'0,7',30,R)],
einheit:['Einheiten',box(80,170,380,80,`rx="6" ${fF}`)+p([...Array(31)].map((_,i)=>`M${100+11.3*i} 170V${i%10?i%5?186:196:208}`).join(''),'stroke-width="2"')+[0,1,2,3].map(i=>t(n(100+113*i),236,i,20,W)).join('')+t(270,130,'1 cm = 10 mm',28,R)],
gerade3:['Geraden im Raum',a3+p('M120 95L440 295')+p(pf(200,145,328,225),co+' stroke-width="4"')+pu(200,145,6,W)+t(204,128,'A',19,W)+t(300,192,'v',21,R)],
ebene:['Ebenen im Raum',a3+p('M130 250L285 120L430 175L275 305z',`fill="${F}" fill-opacity=".85"`)+p(pf(282,212,325,95),co+' stroke-width="4"')+pu(282,212,5,W)+t(346,104,'n',21,R)+t(170,262,'E',20,W)],
skalar:['Skalarprodukt',p(pf(130,290,440,255)+pf(130,290,300,85),'stroke-width="3.4"')+p('M209.5 281A80 80 0 0 0 181 228.4',co+' stroke-width="4"')+t(225,248,'φ',22,R)+t(400,240,'a',24,W)+t(258,98,'b',24,W)],
matrix:['Matrizen',p('M150 85H125V315H150M390 85H415V315H390','stroke-width="5"')+[[2,0,1],[1,3,0],[0,1,4]].map((z,j)=>z.map((x,i)=>t(190+80*i,140+72*j,x,34,i===j?R:W)).join('')).join('')],
binom:['Binomialverteilung',p('M80 320H460')+[1,8,28,56,70,56,28,8,1].map((h,i)=>box(93+40*i,n(320-h*3.3),34,n(h*3.3),i===4?`fill="${R}" stroke="none"`:fF)).join('')]
}})(),
info:['Informatik',box(205,56,130,42,`rx="21" fill="${F}"`)+t(270,84,'Start',19,'#fff')+p(pf(270,98,270,124)+pf(270,216,270,256)+pf(345,170,385,170))+p('M270 126L345 170L270 214L195 170z',co)+t(270,177,'x > 0 ?',19,R)+box(205,258,130,46,`fill="${F}"`)+box(387,147,78,46,`fill="${F}"`)+t(292,242,'ja',17)+t(364,160,'nein',15)+p(pf(270,304,270,346))]
}})();
/* Welches Bild passt? Die erste Zeile, die auf den Namen passt, gilt. Genaue Begriffe stehen vor allgemeinen. */
const WO=[['binom',/hypothes|binomialv|normalvert|signifikanz|bernoulli/],['pruef',/prüfung|klassenarbeit|probearbeit|übungsarbeit|klausur|\btest\b/],
['pyth',/pythagoras|hypotenuse|kathete/],['kreis',/thales/],['strahl',/strahlens|ähnlich|maßstab|vergrößer|verkleiner/],['trig',/trigono|sinus|tangens|einheitskreis|winkelfunktion/],
['skalar',/skalar/],['matrix',/matri[xz]|gauß/],['ebene',/\bebene/],['gerade3',/geraden? im raum|lagebezieh|geradengleichung/],['vektor',/vektor|analytische geo|lineare algebra|im raum/],
['info',/informatik|programm|scratch|python|algorithm|netzwerk|datenbank|binär|html|tabellenkalk/],
['vierfeld',/felder|bedingte/],['baum',/baumdiagramm|mehrstufig|pfadregel/],['rad',/wahrschein|zufall|laplace|kombinatorik|glücksrad|würfeln\b/],
['weg',/zeit.{0,3}weg|weg.{0,3}zeit|geschwindigkeit/],['daten',/statistik|umfrage|daten|diagramm|mittelwert|median|boxplot|häufigkeit/],
['zins',/zins|kapital/],['prozent',/prozent|grundwert|rabatt/],['dezimal',/dezimal|kommazahl/],['bruch',/bruch|brüche|anteile/],
['efunk',/e-funktion/],['schar',/funktionenschar|funktionsschar|\bscharen?\b/],['exp',/exponent|wachstum|logarithm|zerfall/],['integral',/integral|stammfunktion/],['abl',/ableit|differen[zt]ial|tangente|änderungsrate/],['kurve',/kurve|extrem|wendepunkt|polynom|ganzrational|hochpunkt|analysis/],
['nullst',/quadratische gleich|nullstell|p-?q-?formel/],['para',/parabel|quadratische|scheitel|potenzfunktion/],['lgs',/gleichungssystem/],
['anti',/antiproport|hyperbel|produktgleich/],['prop',/proportional|dreisatz|quotientengleich/],['beide',/zuordnung/],['koord',/koordinaten/],['funk',/funktion|steigung|\bgeraden?\b/],
['binomf',/binomische/],['gleich',/gleichung|\bterme?\b|klammer|variable/],
['pkk',/(pyramide|kegel|kugel).*(pyramide|kegel|kugel)/],['pz',/prism.*zylinder|zylinder.*prism/],['quader',/quader/],['pyramide',/pyramide/],['kegel',/kegel/],['kugel',/kugel/],['koerper',/zylinder/],['prisma',/prism/],['wuerfel',/würfel/],['quader',/körper|volumen|oberfläche/],
['vk',/viereck.*kreis|kreis.*viereck/],['viereck',/viereck|parallelogramm|trapez|raute/],['dreieck',/^(?!.*(quadrat|rechteck)).*dreieck/],['kreisr',/kreis/],['formen',/dreieck|rechteck|quadrat\b|fläche|umfang/],['winkel',/winkel/],['symm',/symmetr|spiegel|kongruen|drehung/],
['wurzel',/potenz|wurzel|quadratzahl/],['einheit',/einheit|umrechn|größen|längen/],['zahl',/zahl|vorzeichen|negativ|rechnen|runden|teiler/],['beruf',/beruf|alltag|wohnung|haushalt|einkauf/],['pruef',/wiederhol|training|übung|check/]];
const rate=(...q)=>{for(const x of q){const l=(x||'').toLowerCase(),m=l&&WO.find(w=>w[1].test(l));if(m)return m[0]}return'werk'};
const svg=b=>`<svg class="geo" viewBox="60 40 420 320" aria-hidden="true"><path d="M60 100H480M60 160H480M60 220H480M60 280H480M60 340H480M90 40V360M150 40V360M210 40V360M270 40V360M330 40V360M390 40V360M450 40V360" stroke-opacity=".09" stroke-width="1.5"/>${(BI[b]||BI.kreis)[1]}</svg>`;
const tdoc=(k,n)=>TH.find(q=>q.k===k&&q.n===n);
const bild=(k,th,st)=>{const s=st?rate(st):'werk';return svg(s!=='werk'?s:tdoc(k,th)?.b||rate(th,K(k)?.f))};
const heute=()=>iso(new Date()),tag=d=>{const m=new Date();m.setDate(m.getDate()+1);return d===heute()?'Heute':d===iso(m)?'Morgen':fmt(d,long)};
const stufeK=k=>+(k.n.match(/\d+/)?.[0]??99),sortK=()=>KL.filter(k=>!k.arch).sort((a,b)=>stufeK(a)-stufeK(b)||/^\d/.test(kz(b.n))-/^\d/.test(kz(a.n))||kz(a.n).localeCompare(kz(b.n),'de',{numeric:true}));
/* Ordner einer Klasse: aus den Stunden und aus leeren, selbst angelegten Themen */
const spanne=(a,b)=>{const f=d=>{const x=DD(d);return`${x.getDate()}.${x.getMonth()+1}.`};return a===b?f(a):f(a)+' bis '+f(b)};
/* ---------- Berliner Schulferien (Ferienordnung bis 2029/30) und Feiertage ---------- */
const BF=`2026-07-09 2026-08-22 Sommerferien
2026-10-19 2026-10-31 Herbstferien
2026-12-23 2027-01-02 Weihnachtsferien
2027-02-01 2027-02-06 Winterferien
2027-03-22 2027-04-02 Osterferien
2027-05-07 2027-05-07 Unterrichtsfreier Tag
2027-05-18 2027-05-19 Pfingstferien
2027-07-01 2027-08-14 Sommerferien
2027-10-11 2027-10-23 Herbstferien
2027-12-22 2027-12-31 Weihnachtsferien
2028-01-31 2028-02-05 Winterferien
2028-04-10 2028-04-22 Osterferien
2028-05-26 2028-05-26 Unterrichtsfreier Tag
2028-06-01 2028-06-02 Pfingstferien
2028-07-01 2028-08-12 Sommerferien
2028-10-02 2028-10-14 Herbstferien
2028-12-22 2029-01-02 Weihnachtsferien
2029-01-29 2029-02-03 Winterferien
2029-03-09 2029-03-09 Unterrichtsfreier Tag
2029-03-26 2029-04-06 Osterferien
2029-04-30 2029-04-30 Unterrichtsfreier Tag
2029-05-11 2029-05-11 Unterrichtsfreier Tag
2029-05-22 2029-05-25 Pfingstferien
2029-07-01 2029-08-11 Sommerferien
2029-10-01 2029-10-12 Herbstferien
2029-12-21 2030-01-04 Weihnachtsferien
2030-02-04 2030-02-09 Winterferien
2030-04-15 2030-04-26 Osterferien
2030-05-31 2030-05-31 Unterrichtsfreier Tag
2030-06-07 2030-06-07 Pfingstferien
2030-07-04 2030-08-17 Sommerferien`.split('\n').map(z=>({a:'f',von:z.slice(0,10),bis:z.slice(11,21),n:z.slice(22),id:'b:'+z.slice(0,10),fest:1}));
const FT={},feiertage=y=>FT[y]??=(()=>{const a=y%19,b=y/100|0,c=y%100,h=(19*a+b-(b>>2)-((b-((b+8)/25|0)+1)/3|0)+15)%30,l=(32+2*(b%4)+2*(c>>2)-h-c%4)%7,m=(a+11*h+22*l)/451|0,q=h+l-7*m+114,o=`${y}-0${q/31|0}-${String(q%31+1).padStart(2,'0')}`;
  return[[y+'-01-01','Neujahr'],[y+'-03-08','Frauentag'],[plus(o,-2),'Karfreitag'],[plus(o,1),'Ostermontag'],[y+'-05-01','Tag der Arbeit'],[plus(o,39),'Christi Himmelfahrt'],[plus(o,50),'Pfingstmontag'],...(y===2028?[['2028-06-17','Jahrestag des 17. Juni']]:[]),[y+'-10-03','Tag der Deutschen Einheit'],[y+'-12-25','Weihnachten'],[y+'-12-26','Weihnachten']].map(([d,n])=>({a:'f',von:d,bis:d,n,id:'b:'+d,fest:1}))})();
const schulfrei=d=>BF.find(q=>q.von<=d&&d<=q.bis)||feiertage(+d.slice(0,4)).find(q=>q.von===d);
/* Schuljahr, zu dem ein Tag gehört, und alles Freie darin */
const sjVon=d=>+d.slice(0,4)-(d.slice(5)<'08-01'),FJ={},freiImJahr=y=>FJ[y]??=[...BF,...[y,y+1].flatMap(feiertage).filter(q=>DD(q.von).getDay()%6&&!BF.some(f=>f.von<=q.von&&q.von<=f.bis))].filter(q=>q.bis>=y+'-08-24'&&q.von<=y+1+'-07-31'&&!(q.von<y+'-08-01'));
/* Termine im Jahresplan, an denen kein Fachunterricht ist */
const ohneU=q=>q.a==='t'&&(q.u??/projekt.*woche|praktikum|klassenfahrt|studientag|wandertag/i.test(q.n));
/* Jahresplan: gehört zur Klasse, wenn das Fach Mathematik ist und der Name mit dem Jahrgang beginnt */
const planId=k=>{const j=/mathe/i.test(k.f)&&kz(k.n).match(/^(\d+)\s*[a-zäöü]?$/i);return j&&!(k.pj&&PL.some(p=>p.id===j[1]))?j[1]:'k:'+k.id};
const plan=k=>{if(!k)return;const j=/mathe/i.test(k.f)&&!/q\s*[1-4]/i.test(k.n)&&kz(k.n).match(/^\d+/)?.[0];return PL.find(p=>p.id==='k:'+k.id)||j&&PL.find(p=>p.id===j&&(!k.pj||(p.jahr||'').startsWith(k.pj)))};
const eintr=k=>{const p=plan(k),v=k?.niv??1;if(!p)return[];const y=+(p.jahr||'').slice(0,4)||sjVon(heute()),F=freiImJahr(y);
  /* Eigene Themen ersetzen Einträge im Plan, die sie zum größten Teil abdecken: „Proportional / antiproportional“ ist dann ein Thema */
  const O=TH.filter(t=>t.k===k.id&&t.von&&!p.e.some(q=>q.id===t.p)),tg=(a,b)=>(DD(b)-DD(a))/864e5+1,weg=q=>q.a==='t'?O.some(t=>t.n.toLowerCase()===q.n.toLowerCase()&&t.von<=q.bis&&q.von<=(t.bis||t.von)):q.a==='th'&&!TH.some(t=>t.k===k.id&&t.p===q.id)&&O.some(t=>{const a=t.von>q.von?t.von:q.von,b=(t.bis||t.von)<q.bis?t.bis||t.von:q.bis;return a<=b&&tg(a,b)*2>=tg(q.von,q.bis)});
  return[...O.map(t=>({id:'t:'+t.id,a:'th',n:t.n,von:t.von,bis:t.bis||t.von,lek:t.lek||'',info:t.info||'',wo:schulwochen(p,t.von,t.bis||t.von),eigen:1})),...p.e.filter(q=>(q.niv==null||v===2||q.niv===v)&&!weg(q)&&!(q.a==='f'&&/ferien/i.test(q.n)&&F.some(f=>f.von<=q.bis&&q.von<=f.bis))).map(q=>{const t=q.a==='th'&&TH.find(x=>x.k===k.id&&x.p===q.id);return t?{...q,n:t.n,von:t.von||q.von,bis:t.bis||t.von||q.bis,lek:t.lek??q.lek}:q}),...F].sort((a,b)=>a.von.localeCompare(b.von))};
const amTag=(k,d)=>eintr(k).filter(q=>q.von<=d&&d<=q.bis);
const nameVon=(k,q)=>TH.find(t=>t.k===k&&t.p===q.id)?.n??ordner(k).map(o=>o[0]).find(n=>!tdoc(k,n)?.p&&(n.toLowerCase()===q.n.toLowerCase()||q.s&&n.toLowerCase().includes(q.s)));
const eigene=k=>k?TH.filter(x=>x.k===k.id&&x.von).sort((a,b)=>a.von.localeCompare(b.von)).map(x=>({id:'t:'+x.id,n:x.n,von:x.von,bis:x.bis||x.von,lek:x.lek||''})):[];
const passt=(t,q)=>!!t&&(q.id===t.p||q.id==='t:'+t.id);
const dran=k=>{const t=heute(),l=plan(k)?eintr(k).filter(q=>q.a==='th'):eigene(k);const a=l.filter(q=>q.von<=t&&t<=q.bis);if(a.length)return{jetzt:true,q:a};const n=l.find(q=>q.von>t);return n&&{jetzt:false,q:l.filter(q=>q.von===n.von)}};
const schultag=(k,d)=>{for(let i=0;i<60;i++){const w=DD(d).getDay();if(w%6&&!frei(k,d))break;const x=DD(d);x.setDate(x.getDate()+1);d=iso(x)}return d};
const lekT=q=>q.lek?`, LEK: ${e(q.lek)}`:'',ueb=t=>`<h1 ${t.split(/[\s-]/).some(w=>w.length>13)?'class="lw"':''}>${e(t)}</h1>`;
/* Titel mit kleinen Zeichen daneben, zum Beispiel Stift und Häkchen */
const titelZ=(h,...z)=>`<div class="tze">${h}${z.some(Boolean)?`<span class="tzg">${z.filter(Boolean).join('')}</span>`:''}</div>`,stift=(at,t)=>`<button class="tzk" ${at} aria-label="${e(t)}" title="${e(t)}">${ic('pen')}</button>`;
const frueher=(k,[n,l])=>{const b=tdoc(k,n)?.bis;return!!b&&b<heute()&&!naechste(l)};
const ordner=k=>{const l=ST.filter(s=>s.k===k).sort(by),m=new Map();for(const s of l)if(s.th)m.set(s.th,[...(m.get(s.th)||[]),s]);for(const q of TH)if(q.k===k&&!m.has(q.n))m.set(q.n,[]);const z=([n,l])=>tdoc(k,n)?.von||l[0]?.d||'9';return[...m].sort((a,b)=>z(a).localeCompare(z(b)))};
const naechste=l=>l.find(s=>!vb(s)),vb=s=>{if(s.erl)return true;const[h,m]=(s.z||'23:59').split(':');const j=Date.now(),b=DD(s.d).setHours(+h,+m);return DD(s.d).setHours(0,ende({...s,z:s.z||'23:59'})+10)<j||b<=j&&ST.some(q=>q.d===s.d&&q.z>s.z&&K(q.k)&&DD(q.d).setHours(...q.z.split(':').map(Number))<=j)},kz=n=>n.replace(/^klasse\s+/i,''),kl=n=>/klasse|kurs/i.test(n)?n:'Klasse '+n,woch=n=>n===1?'1 Woche':n+' Wochen',anz=n=>n===1?'1 Stunde':n+' Stunden',kurz=d=>fmt(d,{weekday:'short',day:'numeric',month:'short'});
const wahl=()=>S.sel?ST.find(s=>s.id===S.sel):S.k?null:naechste(ST.filter(akt).sort(by));


/* Länge einer Stunde, wenn kein Ende eingetragen ist */
const inMin=z=>{const[h,m]=z.split(':');return+h*60+ +m};
function takt(){let m=99;for(const k of KL)if(!k.arch)for(const p of zpVon(k))for(const l of Object.values(p.t))for(const[a,b]of l)if(b){const d=inMin(b)-inMin(a);if(d>=35&&d<m)m=d}return m>90?45:m}
/* Ende einer Stunde in Minuten */
const ende=s=>inMin(s.bis||slots(K(s.k),s.d).find(q=>q[0]===s.z)?.[1]||'')||inMin(s.z)+takt();
/* Klassen, die gerade laufen oder heute als Nächstes kommen; null heißt: heute kommt nichts mehr */
function jetztS(){const t=heute(),x=new Date(),j=x.getHours()*60+x.getMinutes(),c=[];
  for(const s of ST)if(s.d===t&&s.z&&akt(s)&&!s.erl&&ende(s)+10>j)c.push([inMin(s.z),s.k,s]);
  for(const k of KL)if(!k.arch&&!frei(k,t))for(const[z,b]of slots(k,t))if((inMin(b)||inMin(z)+takt())+10>j)c.push([inMin(z),k.id]);
  if(!c.length)return null;const da=c.filter(q=>q[0]<=j),z=da.length?Math.max(...da.map(q=>q[0])):Math.min(...c.map(q=>q[0])),l=c.filter(q=>q[0]===z);return{z,k:new Set(l.map(q=>q[1])),st:l.find(q=>q[2])?.[2]}}
const jetztK=()=>{const l=[...jetztS()?.k||[]].filter(i=>!i.startsWith('v:'));return l.length?new Set(l):null};
const zeigK=()=>{const j=S.alle?null:jetztK();return j?sortK().filter(k=>j.has(k.id)||k.id===S.k&&S.p!==true):sortK()};
const nurK=()=>{const j=jetztK();return j&&sortK().length>j.size?sortK().filter(k=>j.has(k.id)):null};
const alleT=()=>S.alle?'Nur '+nurK().map(k=>kz(k.n)).join(' und ')+' zeigen':'Andere Klassen zeigen';
const alleB=()=>nurK()?`<button class="btn lite" data-alle aria-pressed="${!!S.alle}">${ic(S.alle?'zu':'auge')}${e(alleT())}</button>`:'';

/* ---------- Speichern ---------- */
let KB=[];
const LISTE={klassen:()=>KL,themen:()=>TH,stunden:()=>ST,plan:()=>PL,wochen:()=>WC,dateien:()=>DT,korb:()=>KB};
let VER=0;
const setze=(art,id,daten)=>{VER++;const a=LISTE[art](),o=a.find(i=>i.id===id);if(o){for(const k in o)if(k!=='id')delete o[k];Object.assign(o,daten)}else a.push({id,...daten})};
const pur=({id,...d})=>d;
async function save(art,id,daten){setze(art,id,daten);try{await speicher.sichern([{art,id,daten}])}catch(q){say('Das konnte nicht gespeichert werden. Ist der Speicher auf dem Gerät voll?')}}
async function del(art,id){VER++;const a=LISTE[art](),i=a.findIndex(q=>q.id===id);if(i>=0)a.splice(i,1);try{await speicher.loeschen(art,id)}catch(q){say('Das konnte nicht gelöscht werden. Bitte versuche es noch einmal.')}}
/* Mehrere Änderungen auf einmal: sofort auf dem Bildschirm, dann in einem Zug gespeichert */
function satz(){const l=new Map(),w=new Map(),alt=new Map(),be=new Map(),merk=d=>{if(d?.k&&d.th!=null)be.set(d.k+'|'+d.th,[d.k,d.th])};return{
  leer:()=>!l.size&&!w.size,
  setz(art,id,daten){if(art==='stunden'){const a=ST.find(s=>s.id===id);if(a?.th&&a.th===daten.th&&a.k===daten.k&&montag(a.d)!==montag(daten.d))for(const d of exSeit(a.k,exW(montag(a.d),a.th)))if(!d.ex.includes('s:'+id))this.setz('dateien',d.id,{...pur(d),ex:[...d.ex,'s:'+id]})}
    if(art==='stunden'||art==='dateien'){merk(LISTE[art]().find(q=>q.id===id));merk(daten)}
    setze(art,id,daten);l.set(art+'/'+id,{art,id,daten});w.delete(art+'/'+id)},
  weg(art,id){VER++;const a=LISTE[art]?.()||[],i=a.findIndex(q=>q.id===id);if(i>=0){if(art==='stunden'||art==='dateien')merk(a[i]);alt.set(art+'/'+id,{art,id,daten:pur(a[i])});a.splice(i,1)}l.delete(art+'/'+id);w.set(art+'/'+id,{art,id})},
  /* Was in diesem Zug gelöscht wurde, liegt danach 30 Tage im Papierkorb. r: wo die Dateien benutzt waren */
  korb(t,r=[]){const x=[...alt].filter(([i,q])=>w.has(i)&&q.art!=='korb').map(q=>q[1]);if(!x.length)return;const id=nid();this.setz('korb',id,{am:heute(),t,l:x,r});return id},
  async fertig(t,kid){for(const[k,th]of[...be.values()])if(K(k)&&BX.paart(K(k),th))BX.nachziehen(this,k,th);if(S.v!=='run')view();try{await speicher.aendern([...l.values()],[...w.values()]);if(t)say(t,kid?12000:0,kid);return true}catch(q){say('Das konnte nicht gespeichert werden. Ist der Speicher auf dem Gerät voll?');return false}}}}
const nid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,8);
function uebernimm(z){VER++;
  KL=[];ST=[];TH=[];PL=[];WC=[];DT=[];KB=[];
  for(const{art,id,daten}of z){if(art==='stand')STAND.set(id,daten);else if(LISTE[art])LISTE[art]().push({id,...daten})}
  for(const s of ST){s.ab=[].concat(s.ab||[]).filter(i=>D_(i));s.loe=[].concat(s.loe||[]).filter(i=>D_(i));if(!D_(s.html))s.html=''}
  for(const w of WC)if(!D_(w.html))w.html='';
}
const D_=id=>id&&DT.find(d=>d.id===id);

/* ---------- Wochen: ein Ordner hat Wochen, eine Woche hat ihre HTML-Datei und die Stunden ---------- */
const plus=(d,n)=>{const x=DD(d);x.setDate(x.getDate()+n);return iso(x)},montag=d=>plus(d,-((DD(d).getDay()+6)%7));
const wdoc=(k,th,mo)=>WC.find(w=>w.k===k&&w.th===th&&w.mo===mo);
/* Warum an diesem Tag kein Unterricht ist: Ferien und Feiertage, selbst rausgeplante Tage, Projektwoche im Jahresplan */
const freiG=(k,d)=>{const kk=typeof k==='string'?K(k):k,s=schulfrei(d);if(s)return s.n;const n=kk?.nix?.find(q=>q[0]<=d&&d<=q[1]);if(n)return n[2]||'Kein Unterricht';return amTag(kk,d).find(q=>q.a==='f'||ohneU(q))?.n||''};
const frei=(k,d)=>!!freiG(k,d);
function wochen(k,th){
  const t=tdoc(k,th),m=new Set();
  if(t?.von)for(let d=montag(t.von),i=0;d<=(t.bis||t.von)&&i<45;d=plus(d,7),i++)if([0,1,2,3,4].some(n=>{const x=plus(d,n);return x>=t.von&&x<=(t.bis||t.von)&&!frei(k,x)}))m.add(d);
  for(const s of ST)if(s.k===k&&s.th===th)m.add(montag(s.d));
  for(const w of WC)if(w.k===k&&w.th===th)m.add(w.mo);
  return[...m].sort().map((mo,i)=>({mo,n:i+1,doc:wdoc(k,th,mo),st:ST.filter(s=>s.k===k&&s.th===th&&montag(s.d)===mo).sort(by)}));
}
const wocheVon=s=>s.th&&wdoc(s.k,s.th,montag(s.d));
const htmlVon=s=>D_(s.html)||D_(wocheVon(s)?.html);
async function wocheSetzen(k,th,mo,neu){const w=wdoc(k,th,mo);await save('wochen',w?.id||nid(),{k,th,mo,html:'',...(w?pur(w):{}),...neu})}
/* Weitere HTML-Seiten, zum Beispiel ein Koordinatensystem. An der Datei steht, wo sie dabei ist (ex): s:Stunde, w:Montag|Thema oder t:Thema */
const exOrt=z=>z[0]==='w'?z.slice(13):z.slice(2),exW=(mo,th)=>`w:${mo}|${th}`;
const exLebt=(d,z)=>z[0]==='s'?ST.some(s=>'s:'+s.id===z):z[0]==='t'?TH.some(t=>t.k===d.k&&t.n===exOrt(z))||ST.some(s=>s.k===d.k&&s.th===exOrt(z)):wochen(d.k,exOrt(z)).some(w=>w.mo===z.slice(2,12));
const exSeit=(k,z)=>DT.filter(d=>d.k===k&&d.ex?.includes(z)).sort((a,b)=>a.n.localeCompare(b.n,'de',{numeric:true}));
const exVon=s=>{if(s.lek)return[];if(istV(s))return(s.hx||[]).map(D_).filter(Boolean);const o=['s:'+s.id,...(s.th?[exW(montag(s.d),s.th),'t:'+s.th]:[])],h=htmlVon(s)?.id;const bx=K(s.k)&&BX.paart(K(s.k),s.th)?BX.ohneTag(s):[];return DT.filter(d=>d.k===s.k&&d.id!==h&&(d.ex?.some(z=>o.includes(z))||bx.includes(d.id))).sort((a,b)=>a.n.localeCompare(b.n,'de',{numeric:true}))};
const exName=d=>{const t=titelAus(d.n);return t.length>2?t:d.n.replace(/\.html?$/i,'')};
const exUm=(d,alt,neu)=>d.ex?{...d,ex:d.ex.map(z=>z[0]!=='s'&&exOrt(z)===alt?z.slice(0,z.length-alt.length)+neu:z)}:d;
const benutzt=id=>ST.some(s=>s.html===id||s.ab.includes(id)||s.loe.includes(id))||WC.some(w=>w.html===id)||!!(D_(id)?.ex?.some(z=>exLebt(D_(id),z)));
/* Stundenplan einer Klasse: zp = [{ab:'2026-08-24',t:{1:[['08:00','08:40']]}}]. Es gilt der jüngste Eintrag, der schon begonnen hat. */
const altZt=zt=>Object.fromEntries(Object.entries(zt).map(([w,q])=>{const l=q.filter(Boolean);return[w,l.length===2&&inMin(l[1])-inMin(l[0])<=60?[l]:l.map(z=>[z,''])]}));
const zpVon=k=>k?.zp?.length?k.zp:k?.zt?[{ab:'',t:altZt(k.zt)}]:[];
const zpAm=(k,d)=>[...zpVon(k)].sort((a,b)=>a.ab.localeCompare(b.ab)).filter(p=>p.ab<=d).at(-1);
/* aus: ausgefallene Termine [Tag, Zeit, 1 = Rest ist gerückt], ex: zusätzliche Termine [Tag, von, bis] */
const slots=(k,d)=>{const l=(zpAm(k,d)?.t[DD(d).getDay()]||[]).filter(q=>!k.aus?.some(a=>a[0]===d&&a[1]===q[0])),x=(k?.ex||[]).filter(q=>q[0]===d&&!l.some(y=>y[0]===q[1])).map(q=>[q[1],q[2]||'']);return x.length?[...l,...x].sort((a,b)=>a[0].localeCompare(b[0])):l};
const hatZeiten=k=>zpVon(k).some(p=>Object.values(p.t).some(l=>l.length));
const zeitenW=(k,mo)=>k?[0,1,2,3,4,5].flatMap(i=>{const d=plus(mo,i);return frei(k,d)?[]:slots(k,d).map(([z,bis])=>({d,z,bis}))}):[];
const imThema=(t,d)=>!t?.von||t.von<=d&&d<=(t.bis||'9');
const offeneZeiten=(k,mo,th)=>zeitenW(K(k),mo).filter(q=>imThema(tdoc(k,th),q.d)&&!ST.some(s=>s.k===k&&s.d===q.d&&s.z===q.z));
async function stundenAnlegen(k,th,mo){
  const da=ST.filter(s=>s.k===k&&s.th===th&&montag(s.d)===mo).length,neu=offeneZeiten(k,mo,th).map((q,i)=>({art:'stunden',id:nid()+i,daten:{k,th,...q,st:'Stunde '+(da+i+1),m:K(k).m||'',ha:'',html:'',ab:[],loe:[],min:'15'}}));
  for(const n of neu)setze(n.art,n.id,n.daten);if(neu.length)await speicher.sichern(neu);return neu.length;
}

/* ---------- Dateien hochladen und verteilen ---------- */
const MB=b=>b>1e6?(b/1048576).toLocaleString('de-DE',{maximumFractionDigits:1})+' MB':Math.max(1,Math.round(b/1024))+' KB';
const typ=n=>/\.html?$/i.test(n)?'html':/\.pdf$/i.test(n)?'pdf':/\.(png|jpe?g|webp|gif)$/i.test(n)?'bild':'';
const istLoe=n=>/l(ö|oe|o)s(ung|g)|\blsg\b|_lsg|musterl/i.test(n),istSonst=n=>!abNr(n)&&/checkliste|stoffverteilung|klassenarbeit|probearbeit|(?:^|[^a-zäöü])test(?![a-zäöü])/i.test(n);
/* GR-ER steht immer vorn und ist beim Öffnen gewählt */
/* In der Oberstufe gibt es kein GR-ER: Steht es noch im Dateinamen, zeigt der Planer es nicht an */
const nv=d=>{const s=d?.s||stufe(d?.n||'');return s==='GR-ER'&&d?.k&&istOber(K(d.k))?'':s};
const dn=d=>d?.k&&istOber(K(d.k))?d.n.replace(/[\s_-]*(?<![a-zäöüß])gr[\s_-]*er(?![a-zäöüß])/i,''):d.n;
const gleichS=(d,s)=>nv(d)===s||istOber(K(d.k))&&!nv(d)&&(!s||s==='GR-ER');
/* „AB01_Titel.pdf“ ersetzt dort auch „AB01_Titel_GR-ER.pdf“ */
const gleichN=(d,n)=>dn(d).normalize('NFC').toLowerCase()===dn({n,k:d.k}).normalize('NFC').toLowerCase();
const vorn=l=>{const w=i=>{const s=nv(D_(i));return s==='GR-ER'?0:s?2:1};return l.map((i,n)=>[w(i),n,i]).sort((a,b)=>a[0]-b[0]||a[1]-b[1]).map(q=>q[2])};
const stufe=n=>/flum/i.test(n)?'FLuM':/gr[\s_-]*er/i.test(n)?'GR-ER':/(^|[^a-z])fl([^a-z]|$)/i.test(n)?'FL':'';
/* „AB01“, „AB 1“, „AB_01“: die Nummer allein entscheidet, was zusammengehört */
const abNr=n=>n.replace(/\.[a-z]+$/i,'').match(/(?:^|[^a-zäöüß])ab[\s_-]*0*(\d+(?:[.,]\d+)?)/i)?.[1]||'';
const kern=n=>abNr(n)?'ab'+abNr(n):n.toLowerCase().replace(/\.[a-z]+$/,'').replace(/muster|l(ö|oe|o)s(ungen|ung|g)|lsg|flum|gr[\s_-]*er|(^|[^a-z])fl(?=[^a-z]|$)|arbeitsblatt|(^|[^a-z])ab(?=[^a-z]|$)/g,' ').replace(/[^a-z0-9äöüß]+/g,'');
const titelAus=n=>n.replace(/\.[a-z]+$/i,'').replace(/_/g,' ').replace(/(?<![a-zäöüß])(flum|gr[\s-]*er|fl|ma[\s-]*\d+|wpk|q[1-4]|arbeitsblatt|ab[\s-]*\d*(?:[.,]\d+)?|(?:muster)?l(?:ö|oe)sung(?:en)?)(?![a-zäöüß])/gi,' ').replace(/^[\s\d.,-]+/,'').replace(/\s+/g,' ').replace(/[\s-]+$/,'').trim();
const nummer=n=>n.match(/\d+/)?.[0]?.replace(/^0+/,'')||'';
const kurzName=d=>nv(d)||d.n.replace(/\.[a-z]+$/i,'').replace(/_/g,' ');
/* „Woche 1“, „Woche_01“, „W1“ oder „1. Woche“ */
const woNr=n=>+(n.match(/(?:^|[^a-zäöüß])(?:woche|wo|w)[\s_.-]*0*(\d{1,2})(?!\d)/i)?.[1]||n.match(/(?:^|\D)0*(\d{1,2})\.?[\s_-]*woche/i)?.[1]||0);
let hoch=0;
/* ZIP-Dateien liest der Browser selbst */
async function zipLesen(f){
  const b=await f.arrayBuffer(),v=new DataView(b);let i=b.byteLength-22;while(i>=0&&v.getUint32(i,true)!==0x06054b50)i--;if(i<0)throw new Error('zip');
  const l=[],dos={132:'ä',148:'ö',129:'ü',142:'Ä',153:'Ö',154:'Ü',225:'ß'};let n=v.getUint16(i+10,true),o=v.getUint32(i+16,true);
  for(;n--&&v.getUint32(o,true)===0x02014b50;){const art=v.getUint16(o+10,true),cs=v.getUint32(o+20,true),us=v.getUint32(o+24,true),nl=v.getUint16(o+28,true),lo=v.getUint32(o+42,true),roh=new Uint8Array(b,o+46,nl);
    let name;try{name=new TextDecoder('utf-8',{fatal:true}).decode(roh)}catch(q){name=[...roh].map(c=>dos[c]||String.fromCharCode(c)).join('')}
    o+=46+nl+v.getUint16(o+30,true)+v.getUint16(o+32,true);if(name.endsWith('/')||/(^|\/)(__MACOSX|\.)/.test(name)||!us)continue;
    const s=lo+30+v.getUint16(lo+26,true)+v.getUint16(lo+28,true);
    l.push({pfad:name,g:us,hole:async()=>{const t=b.slice(s,s+cs);return art===0?new Blob([t]):new Response(new Blob([t]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).blob()}})}
  return l}
/* Dateien, Ordner und ZIP-Dateien zu einer Liste */
async function sammle(files){const l=[];
  for(const f of files){const pfad=f.pfad||f.webkitRelativePath||f.name;
    if(/\.zip$/i.test(f.name)){try{l.push(...await zipLesen(f))}catch(q){say('Die ZIP-Datei lässt sich nicht öffnen.')}}
    else if(!/(^|\/)\./.test(pfad))l.push({pfad,g:f.size,hole:async()=>f})}
  /* Klassenarbeiten und Tests bleiben draußen, auch ihre Lösungen. Checkliste und Übungsarbeit kommen mit. */
  const a=l.map(lies),gut=a.filter(q=>!istArbeit(q));gut.arb=a.filter(istArbeit).map(q=>q.n);return gut}
const ARB='Klassenarbeiten, Klausuren, Tests und ihre Lösungen werden nicht hochgeladen.';
/* In 11, 12 und 13 heißt es Klausur */
/* Ab der 12 gibt es keine Klasse mehr, sondern einen Kurs: „Mathekurs Q2“. Ein Wahlpflichtkurs heißt „WPK Mathe 11“, eine normale 11a bleibt „Klasse 11a“ */
const kursN=(k,n)=>{const r=kz(n),s=k?stufeK(k):99,q=r.match(/Q\s*([1-4])/i),f=k?.f||'',m=/^mathe/i.test(f)?'Mathe':/informatik|^itg?$/i.test(f)?'Informatik':'';
  if(/wpk|wahlpflicht/i.test(r))return m?['WPK',m,s<99&&s].filter(Boolean).join('\u00a0'):r;
  if(!(s===12||s===13||s===11&&/kurs|\b[gl]k\b/i.test(r)))return kl(n);
  return(m?m+'kurs':'Kurs')+'\u00a0'+(q?'Q'+q[1]:s)};
const istOber=k=>{const n=k?stufeK(k):0;return n>=11&&n<=13},kaN=k=>istOber(k)?'Klausur':'Klassenarbeit',kaM=k=>istOber(k)?'Klausuren':'Klassenarbeiten';
const istArbeit=q=>q.t!=='html'&&!q.ab&&(geheim(q)||/(^|\/)(klassenarbeit|klausur|test)(en|s)?\/[^/]*$/i.test(q.pfad||'')&&!/checkliste|probe|übung/i.test(q.n));
/* Alles, was Name und Ordner über eine Datei verraten */
function lies(q){const w=q.pfad.normalize('NFC').split('/'),n=w.pop(),p=w.join('/'),t=typ(n),a=abNr(n),los=istLoe(n)||/(^|\/)l(ö|oe)sung/i.test(p),so=!a&&!(t==='html'&&woNr(n))&&(istSonst(n)||/klassenarbeit|checkliste/i.test(p));
  return{...q,n,t,ab:a,loe:los,s:stufe(n)||[...w].reverse().map(stufe).find(Boolean)||'',wo:woNr(n)||[...w].reverse().map(woNr).find(Boolean)||0,so,key:kern(n)||n.toLowerCase()}}
const lesDoc=d=>({...lies({pfad:d.n}),g:d.g||0,doc:d,s:nv(d),wo:d.w||woNr(d.n),so:!!d.x||d.t!=='html'&&istSonst(d.n)});
const ausDoc=d=>({n:d.n,t:d.t,g:d.g||0,k:d.k,th:d.th||'',mo:d.mo||'',...(d.s?{s:d.s}:{}),...(d.x?{x:1}:{}),...(d.w?{w:d.w}:{}),...(d.fe?{fe:d.fe}:{}),...(d.ft?{ft:d.ft}:{}),...(d.ex?.length?{ex:d.ex}:{}),...(d.bl?{bl:d.bl}:{})});
/* Lädt mehrere Dateien gleichzeitig hoch. Was nicht klappt, wird einmal wiederholt. */
async function ladeHoch(l){
  const art={html:'text/html',pdf:'application/pdf'},fehl=[],warte=[...l];let fertig=0;hoch++;say(`${l.length===1?'1 Datei wird':l.length+' Dateien werden'} gespeichert …`,600000);
  const eine=async()=>{for(let q;q=warte.shift();){const id=nid();
    try{const f=await q.hole(),b=new Blob([f],{type:art[q.t]||f.type||(/\.png$/i.test(q.n)?'image/png':'image/jpeg')});try{await speicher.dateiHoch(id,b)}catch(_){await new Promise(r=>setTimeout(r,1500));await speicher.dateiHoch(id,b)}q.id=id;q.g=b.size}
    catch(_){fehl.push(q.n)}
    say(`Datei ${++fertig} von ${l.length} ist gespeichert …`,600000)}};
  try{await Promise.all([1,2,3,4].map(eine))}finally{hoch--}return fehl}
/* Dateien, die gerade nicht gelöscht werden konnten: vorgemerkt und beim nächsten Start mit Internet entfernt */
const vormerken=ids=>{const daten={ids:[...new Set([...(STAND.get('muell')?.ids||[]),...ids])]};STAND.set('muell',daten);speicher.sichern([{art:'stand',id:'muell',daten}]).catch(()=>{})};
async function muellWeg(){if(!STAND.has('muell'))return;const l=(STAND.get('muell').ids||[]).filter(i=>!D_(i)&&!benutzt(i));try{await speicher.dateienWeg(l);STAND.delete('muell');await speicher.loeschen('stand','muell')}catch(q){}}
/* Eine neue Datei tritt an die Stelle der alten, überall wo sie benutzt wird */
function tausche(T,alt,neu){const a=D_(alt),b=D_(neu);if(a?.ex&&b)T.setz('dateien',neu,{...pur(b),ex:[...new Set([...(b.ex||[]),...a.ex])]});for(const s of ST)if(s.html===alt||s.ab.includes(alt)||s.loe.includes(alt)){const w=l=>l.map(i=>i===alt?neu:i);T.setz('stunden',s.id,{...pur(s),html:s.html===alt?neu:s.html,ab:w(s.ab),loe:w(s.loe)})}
  for(const w of WC)if(w.html===alt)T.setz('wochen',w.id,{...pur(w),html:neu});T.weg('dateien',alt);STAND.delete(alt);T.weg0=[...(T.weg0||[]),alt]}
const satzD=async(T,t)=>{if(T.weg0?.length)speicher.dateienWeg(T.weg0).catch(()=>vormerken(T.weg0));return T.fertig(t)};
const setzW=(T,k,th,mo,html)=>{const w=wdoc(k,th,mo);if((w?.html||'')!==html)T.setz('wochen',w?.id||nid(),{...(w?pur(w):{}),k,th,mo,html})};
const titelG=g=>{const q=g.ab.find(i=>!i.s)||g.ab[0]||g.loe[0]||g.html;const n=q?titelAus(q.n):'';return n.length>3?n:q?.ab?'Arbeitsblatt '+q.ab:''};
const vglG=(a,b)=>(a.wo&&b.wo?a.wo-b.wo:0)||(a.nr&&b.nr?a.nr-b.nr:0)||a.key.localeCompare(b.key,'de',{numeric:true});
/* Plant, welche Datei in welche Stunde kommt. Gespeichert wird hier noch nichts. */
function planeDateien(l,{k,th,mo,ab}){
  const kk=K(k),t=tdoc(k,th),gut=l.filter(q=>q.t&&q.g<=50*1048576),pd=new Set(gut.map(q=>q.key+q.s)),nein=l.filter(q=>!q.t&&!(/\.docx?$/i.test(q.n)&&pd.has(q.key+q.s))||q.t&&q.g>50*1048576).map(q=>q.n);
  const alteD=DT.filter(d=>d.k===k&&d.th===th),neu=[],ers=[];
  for(const q of gut){const a=!q.doc&&alteD.find(d=>gleichN(d,q.n)&&gleichS(d,q.s)&&(benutzt(d.id)||!mo||d.mo===mo||!d.mo));if(a&&benutzt(a.id))ers.push([q,a]);else{if(a)q.alt=a.id;neu.push(q)}}
  const so=neu.filter(q=>q.so),H0=neu.filter(q=>q.t==='html'&&!q.ab&&!q.so),hat=mo?!!wdoc(k,th,mo)?.html:alteD.some(d=>d.t==='html'&&woNr(d.n))||H0.some(q=>q.wo),EX=hat?H0.filter(q=>!q.wo&&!q.doc):[],H=H0.filter(q=>!EX.includes(q)).sort((a,b)=>a.wo-b.wo||a.n.localeCompare(b.n,'de',{numeric:true})),G=new Map();
  for(const q of neu.filter(q=>!q.so&&!H0.includes(q))){const g=G.get(q.key)||G.set(q.key,{key:q.key,nr:parseFloat((q.ab||'').replace(',','.'))||0,wo:0,ab:[],loe:[]}).get(q.key);g.wo||=q.wo;q.t==='html'?g.html=q:g[q.loe?'loe':'ab'].push(q)}
  /* Lösungen, deren Name nur in der Nummer passt */
  for(const g of[...G.values()])if(!g.ab.length&&g.loe.length&&!g.nr){const z=[...G.values()].find(x=>x!==g&&x.ab.length&&nummer(x.ab[0].n)&&nummer(x.ab[0].n)===nummer(g.loe[0].n));if(z){z.loe.push(...g.loe);G.delete(g.key)}}
  const von=mo?(t?.von>mo&&t.von<=plus(mo,6)?t.von:mo):ab||t?.von||heute(),bis=mo?plus(mo,6):t?.bis||'';
  const S0=ST.filter(s=>s.k===k&&s.th===th&&!s.lek&&(!mo||montag(s.d)===mo)).sort(by),da=[],offen=[];
  for(const g of[...G.values()].sort(vglG)){const s=S0.find(s=>[...s.ab,...s.loe].some(i=>D_(i)&&kern(D_(i).n)===g.key));s?da.push({g,s}):offen.push(g)}
  /* Freie Termine der Reihe nach */
  const Z=[],zeiten=hatZeiten(kk);
  if(zeiten)for(let i=0,d=von;i<420;i++,d=plus(d,1)){if(bis?d>bis:Z.length>=offen.length+3)break;if(frei(kk,d))continue;for(const[z,b]of slots(kk,d)){const x=ST.find(s=>s.k===k&&s.d===d&&s.z===z&&!s.erl);if(!x||x.th===th&&!x.lek&&!x.ab.length)Z.push({d,z,bis:b||'',s:x||null})}}
  for(const s of S0)if(!s.ab.length&&!s.erl&&s.d>=von&&!Z.some(q=>q.s===s))Z.push({...termin(s),s});
  Z.sort(by);
  const wl=wochen(k,th).map(w=>w.mo),wi=d=>{const i=wl.indexOf(montag(d));return i<0?99:i+1},mitW=!mo&&offen.length&&offen.every(g=>g.wo),vor=mitW&&ab&&ab!==t?.von?wi(ab)-Math.min(...offen.map(g=>g.wo)):0,zu=[],rest=[];
  let c=0;for(const g of offen){if(mitW)while(c<Z.length&&wi(Z[c].d)<g.wo+vor)c++;c<Z.length?zu.push({g,q:Z[c++]}):rest.push(g)}
  const belegt=new Set(zu.map(x=>x.q)),leer=bis?Z.filter(q=>!belegt.has(q)):[];
  return{k,th,mo,von,bis,zu,da,rest,leer,H,so,EX,ers,nein,neu,zeiten,wl,n:offen.length+da.length}}
/* Zu welcher Inhaltswoche gehört eine Stunde? Aus dem Namen, sonst nach der Reihenfolge. */
const jeWoche=k=>{const p=zpAm(k,heute())||zpVon(k).at(-1);return Math.max(1,Object.values(p?.t||{}).reduce((a,l)=>a+l.length,0)||4)};
function htmlPlan(P){const kk=K(P.k),w=[],ort=new Map();
  if(P.mo){if(P.H.length===1)w.push([P.mo,P.H[0]]);else{const l=[...P.da.map(x=>x.s),...P.zu.map(x=>x.q)].sort(by);P.H.forEach((h,i)=>{l[i]?ort.set(sk(l[i]),h):P.rest.push({key:h.n,ab:[],loe:[],html:h})})}return{w,ort}}
  const alle=[...ST.filter(s=>s.k===P.k&&s.th===P.th&&!s.lek&&(s.ab.length||s.loe.length)&&!P.da.some(x=>x.s===s)).map(s=>({d:s.d,z:s.z,wo:s.wo||0})),...P.da.map(x=>({d:x.s.d,z:x.s.z,wo:x.g.wo||x.s.wo||0})),...P.zu.map(x=>({d:x.q.d,z:x.q.z,wo:x.g.wo}))].sort(by),n=jeWoche(kk);
  const start=Math.min(...alle.map(x=>x.wo||99)),basis=start<99?start:1;alle.forEach((x,i)=>x.wo||=(i/n|0)+basis);
  const nr=new Map();let i=basis;for(const h of P.H){const x=h.wo||i;nr.set(x,h);i=x+1}
  /* Um wie viele Wochen ist der Inhalt gegenüber dem Kalender verschoben? */
  const z0=alle[0],plusW=z0?Math.max(0,P.wl.indexOf(montag(z0.d))+1-z0.wo):0;
  for(const[x,h]of nr){const s=alle.filter(q=>q.wo===x),m=P.wl[x-1+plusW];if(s.length)s.forEach(q=>ort.set(sk(q),h));else if(m&&!w.some(q=>q[0]===m)&&!alle.some(q=>montag(q.d)===m))w.push([m,h]);else P.rest.push({key:h.n,ab:[],loe:[],html:h})}
  return{w,ort}}
let HP=null,WARTE=null;
async function dateienDlg(files,ziel){
  if(!files.length)return;if(!ziel.mo&&BX.an(K(ziel.k)))return BX.ablegen(files,ziel);const l=files[0]?.key?files:await sammle(files);if(!l.length)return say(l.arb?.length?ARB:'Hier waren keine Dateien dabei.');
  const kk=K(ziel.k);if(!hatZeiten(kk)&&!ST.some(s=>s.k===ziel.k&&s.th===ziel.th&&!s.lek)){dlg('k',ziel.k);WARTE={l,ziel};return say('Trage zuerst ein, wann du die Klasse hast. Danach geht es mit deinen Dateien weiter.')}
  const t=tdoc(ziel.k,ziel.th),nrs=l.map(q=>parseFloat(q.ab)||0).filter(Boolean),erste=nrs.length?Math.min(...nrs):1;
  /* Läuft das Thema schon und fehlen vorne Blätter, geht es ab heute los */
  if(!ziel.mo)ziel.ab=t?.von&&(t.von>=heute()||erste<=1||l.some(q=>q.wo))?t.von:schultag(kk,heute());
  HP={l,ziel};dateienZeigen()}
function dateienZeigen(){
  const{l,ziel}=HP,P=HP.P=planeDateien(l,ziel);P.hp=htmlPlan(P);
  /* Eine einzelne Woche ohne offene Fragen braucht keine Rückfrage */
  if(ziel.mo&&!P.rest.length&&!P.nein.length&&!$('#dh').open)return dateienSichern();
  const gn=g=>e([g.nr?'AB'+String(g.nr).padStart(2,'0').replace('.',','):'',titelG(g).replace(/^Arbeitsblatt .*/,'')].filter(Boolean).join(' ')||g.ab[0]?.n||g.loe[0]?.n||g.html?.n||g.key),was=g=>[...new Set([...g.ab].sort((a,b)=>(b.s==='GR-ER')-(a.s==='GR-ER')).map(q=>(istOber(K(S.k))&&q.s==='GR-ER'?'':q.s)||'Arbeitsblatt'))].join(', ')+(g.loe.length?(g.ab.length?', ':'')+(g.loe.length===1?'Lösung':g.loe.length+' Lösungen'):''),
    R=[...P.da.map(x=>({d:x.s.d,z:x.s.z,g:x.g,da:1})),...P.zu.map(x=>({d:x.q.d,z:x.q.z,g:x.g})),...(P.zu.length?P.leer:[]).map(q=>({d:q.d,z:q.z}))].sort(by),wo=new Map();for(const r of R)wo.set(montag(r.d),[...(wo.get(montag(r.d))||[]),r]);for(const[m]of P.hp.w)if(!wo.has(m))wo.set(m,[]);
  const hN=(m,rs)=>[...new Set([P.hp.w.find(x=>x[0]===m)?.[1],...rs.map(r=>P.hp.ort.get(r.d+r.z))].filter(Boolean).map(h=>h.n))],nur=x=>x.map(e).join(', ');
  $('#h-b').innerHTML=(ziel.mo?'':`<div class="hz"><label for="h-ab">Die erste neue Stunde ist am</label><input type="date" id="h-ab" value="${P.von}"></div>`)
    +(R.length||P.hp.w.length?[...wo].sort((a,b)=>a[0].localeCompare(b[0])).map(([m,rs])=>`<section><h3>${spanne(m,plus(m,4))}${hN(m,rs).map(n=>`<span class="hw">${ic('web')}${e(n)}</span>`).join('')}</h3>${rs.map(r=>`<div class="hr ${r.g?'':'nix'}"><b>${fmt(r.d,{weekday:'short'}).replace('.','')} ${DD(r.d).getDate()}.${DD(r.d).getMonth()+1}.</b><span>${r.g?gn(r.g)+`<small>${e(was(r.g))}${r.da?', kommt dazu':''}</small>`:'ohne Material'}</span></div>`).join('')}</section>`).join(''):'')
    +(P.ers.length?`<p class="hh"><b>${P.ers.length===1?'1 Datei gibt es':P.ers.length+' Dateien gibt es'} schon.</b> Sie ${P.ers.length===1?'wird':'werden'} durch die neue Fassung ersetzt.</p>`:'')
    +(P.so.length?`<p class="hh"><b>Für das ganze Thema:</b> ${nur(P.so.map(q=>q.n))}</p>`:'')
    +(P.EX.length?`<p class="hh"><b>${ziel.mo?'Zusätzlich in dieser Woche':'Zusätzlich in jeder Stunde des Themas'}:</b> ${nur(P.EX.map(q=>q.n))}</p>`:'')
    +(l.arb?.length?`<p class="hh"><b>Wird nicht hochgeladen:</b> ${nur(l.arb)}</p>`:'')
    +(P.rest.length?`<p class="hh rot2"><b>${P.rest.length===1?'1 Blatt passt':P.rest.length+' Blätter passen'} nicht mehr in ${ziel.mo?'diese Woche':'den Zeitraum'}:</b> ${P.rest.map(gn).join(', ')}. ${ziel.mo?'Du findest sie unter „Weitere Dateien“.':'Sie stehen danach unten beim Thema. Dort kannst du Stunden anhängen oder sie löschen.'}</p>`:'')
    +(P.nein.length?`<p class="hh rot2"><b>Geht nicht:</b> ${nur(P.nein.slice(0,6))}${P.nein.length>6?' und '+(P.nein.length-6)+' weitere':''}. Word-Dateien bitte als PDF speichern.</p>`:'');
  $('#h-ok').disabled=!P.neu.length&&!P.ers.length;const a=$('#h-ab');if(a)a.onchange=()=>{if(a.value){ziel.ab=a.value;dateienZeigen()}};
  if(!$('#dh').open)$('#dh').showModal()}
async function dateienSichern(){
  const{P,ziel}=HP,arb=HP.l.arb?.length;HP=null;if($('#dh').open)$('#dh').close();const{k,th,mo}=P,alle=[...P.neu,...P.ers.map(x=>x[0])].filter(q=>!q.doc);
  const fehl=alle.length?await ladeHoch(alle):[],T=satz(),I=q=>q.doc?.id||q.id,ok=q=>!!I(q);
  for(const q of alle)if(q.id)T.setz('dateien',q.id,ausDoc({n:q.n,t:q.t,g:q.g,k,th,mo:mo||'',s:q.s&&q.s!==stufe(q.n)?q.s:'',x:q.so,w:q.wo&&q.wo!==woNr(q.n)?q.wo:0,...(P.EX.includes(q)?{mo:'',ex:[mo?exW(mo,th):'t:'+th]}:{})}));
  for(const[q,a]of P.ers)if(q.id)tausche(T,a.id,q.id);
  for(const q of alle)if(q.id&&q.alt)tausche(T,q.alt,q.id);
  /* Wochen, deren HTML-Seite wechselt: fertige Stunden behalten ihre alte */
  const neueH=new Map([...P.hp.ort].filter(x=>ok(x[1])).map(([a,h])=>[a,I(h)])),lauf=[];
  const rein=(s,g)=>{const ids=l=>l.filter(ok).map(I),st=titelG(g),leerT=/^Stunde \d+$/.test(s.st)||s.at&&!s.ab.length,d={...s,ab:[...s.ab,...ids(g.ab)],loe:[...s.loe,...ids(g.loe)],...(leerT&&st?{st,at:1}:{}),...(g.wo?{wo:g.wo}:{})};if(g.html&&ok(g.html))d.html=I(g.html);return d};
  P.da.forEach(({g,s})=>T.setz('stunden',s.id,rein(pur(s),g)));
  P.zu.forEach(({g,q},i)=>{if(![...g.ab,...g.loe,g.html].some(x=>x&&ok(x)))return;const s=q.s;T.setz('stunden',s?.id||nid()+i,rein(s?pur(s):{k,th,d:q.d,z:q.z,bis:q.bis,st:'Stunde '+(i+1),m:K(k).m||'',ha:'',html:'',ab:[],loe:[],min:'15'},g))});
  for(const s of ST.filter(s=>s.k===k&&s.th===th&&!s.lek))lauf.push([s,neueH.get(sk(s))||htmlVon(s)?.id||'',neueH.has(sk(s))]);
  for(const m of new Set(lauf.map(x=>montag(x[0].d)))){const L=lauf.filter(x=>montag(x[0].d)===m).sort((a,b)=>by(a[0],b[0]));if(!L.some(x=>x[2]))continue;
    const n=new Map();for(const x of L)if(x[1])n.set(x[1],(n.get(x[1])||0)+1);const h=[...n].sort((a,b)=>b[1]-a[1])[0]?.[0]||'';setzW(T,k,th,m,h);
    for(const[s,x]of L)if((s.html||'')!==(x===h?'':x))T.setz('stunden',s.id,{...pur(s),html:x===h?'':x})}
  for(const[m,h]of P.hp.w)if(ok(h))setzW(T,k,th,m,I(h));
  /* Ab jetzt ist die Datei verteilt; Übriges bleibt beim Thema oder bei der Woche */
  const n=[...P.neu,...P.ers.map(x=>x[0])].filter(ok).length,u=P.rest.length;
  await satzD(T,(n===1?'1 Datei ist':n+' Dateien sind')+` ${alle.length?'gespeichert und ':''}verteilt.`+(u?` ${u===1?'1 Blatt steht':u+' Blätter stehen'} noch ${mo?'unter „Weitere Dateien“':'unten beim Thema'}.`:'')+(fehl.length?` ${fehl.length===1?'1 Datei hat':fehl.length+' Dateien haben'} nicht geklappt: ${fehl.slice(0,3).join(', ')}. Lade sie bitte noch einmal hoch.`:'')+(arb?` ${kaM(K(k))} und Tests sind draußen geblieben.`:''));
  if(u&&!mo)$('#uebrig')?.scrollIntoView({block:'center',behavior:'smooth'})}
/* Was beim Thema übrig ist: noch nicht verteilt und nicht für das ganze Thema */
const ganzTh=d=>!!d.x||d.t!=='html'&&istSonst(d.n);
const uebrig=(k,th)=>DT.filter(d=>d.k===k&&d.th===th&&!d.mo&&!d.fe&&!ganzTh(d)&&!benutzt(d.id)&&!(d.t==='html'&&K(k)&&BX.paart(K(k),th)&&BX.dabei(k,th,d.id)));
const blattZahl=l=>new Set(l.map(d=>kern(d.n)||d.n)).size;
/* Für die übrigen Blätter kommen genau so viele Stunden dazu, direkt nach der letzten Stunde des Themas. Was dort schon liegt, rückt weiter. */
function anhang(k,th){const kk=K(k),t=tdoc(k,th),l=uebrig(k,th),n=blattZahl(l.filter(d=>d.t!=='html'));if(!t||!n||!hatZeiten(kk))return null;
  const e1=ST.filter(s=>s.k===k&&s.th===th&&!s.erl).sort(by).at(-1),Q=[];let q=e1?termin(e1):{d:plus(t.von||heute(),-1),z:'99:99'};
  while(Q.length<n){q=slotNach(kk,q.d,q.z);if(!q)return null;Q.push(q)}
  const im=x=>Q.some(q=>q.d===x.d&&q.z===x.z),stoert=ST.filter(s=>s.k===k&&!fest(s)&&!leerS(s)&&im(s)),naeh=[...new Set([...stoert.map(s=>s.th),...TH.filter(x=>x.k===k&&x.id!==t.id&&x.von>(t.bis||t.von||'')&&x.von<=Q.at(-1).d).map(x=>x.n)])].filter(x=>x&&x!==th);
  /* Was schon vorbei ist, wird nicht mehr verschoben */
  if(stoert.length&&Q[0].d<heute())return null;
  /* Alles muss vor den Sommerferien Platz haben, auch das, was weiterrückt */
  const so=BF.find(f=>f.n==='Sommerferien'&&f.von>Q[0].d)?.von;if(so){let c=0;for(let q=Q[0];q&&q.d<so;q=slotNach(kk,q.d,q.z))c++;
    const nachher=stoert.length?ST.filter(s=>s.k===k&&!fest(s)&&!leerS(s)&&sk(s)>=sk(Q[0])&&s.d<so).length:0;if(c<n+nachher)return{voll:1}}
  return{n,Q,l,naeh}}
async function stundenAnhaengen(){const k=S.k,th=S.f,kk=K(k),t=tdoc(k,th),p=anhang(k,th);if(!p?.n)return;const T=satz(),vor=new Map(ST.filter(s=>s.k===k).map(s=>[s.id,sk(s)])),ende0=p.Q.at(-1);
  const seiten=new Map(WC.filter(w=>w.k===k&&w.html).map(w=>[w.id,ST.some(s=>s.k===k&&s.th===w.th&&montag(s.d)===w.mo)]));
  p.Q.forEach((q,i)=>schiebe(T,kk,{id:nid()+i,k,th,...q,st:'Stunde '+(i+1),m:kk.m||'',ha:'',html:'',ab:[],loe:[],min:'15'},q));
  T.setz('themen',t.id,{...pur(t),bis:[t.bis||'',ende0.d].sort().at(-1)});
  /* Die Zeiträume der anderen Themen gehen mit */
  for(const x of TH.filter(x=>x.k===k&&x.id!==t.id&&x.von)){const L=ST.filter(s=>s.k===k&&s.th===x.n&&!s.erl).sort(by),neu={...pur(x)};
    if(L.some(s=>vor.get(s.id)!==sk(s))){if(vor.get(L[0].id)!==sk(L[0])&&L[0].d>x.von)neu.von=L[0].d;if(x.bis&&L.at(-1).d>x.bis)neu.bis=L.at(-1).d}
    else if(!L.length&&x.von>=p.Q[0].d&&x.von<=ende0.d){neu.von=slotNach(kk,ende0.d,ende0.z)?.d||x.von;if(x.bis&&x.bis<neu.von)neu.bis=neu.von}
    if(neu.von!==x.von||neu.bis!==x.bis)T.setz('themen',x.id,neu)}
  /* Wochen, aus denen alle Stunden weggerückt sind, bleiben nicht leer stehen. Ihre Seite ist mit den Stunden mitgegangen. */
  for(const w of WC.filter(w=>w.k===k&&seiten.get(w.id)))if(!ST.some(s=>s.k===k&&s.th===w.th&&montag(s.d)===w.mo))T.weg('wochen',w.id);
  if(!await T.fertig(''))return;
  HP={l:p.l.map(lesDoc).map(q=>({...q,wo:0})),ziel:{k,th,ab:p.Q[0].d}};HP.P=planeDateien(HP.l,HP.ziel);HP.P.hp=htmlPlan(HP.P);await dateienSichern();
  /* Steht im Namen die Woche, bekommt die neue Stunde auch die Seite dieser Woche */
  const T2=satz();let m=0;for(const q of p.Q){const s=ST.find(s=>s.k===k&&s.th===th&&s.d===q.d&&s.z===q.z),d=s&&[...s.ab,...s.loe].map(D_).find(d=>d&&(d.w||woNr(d.n))),wo=d&&(d.w||woNr(d.n)),h=wo&&DT.find(d=>d.k===k&&d.th===th&&d.t==='html'&&woNr(d.n)===wo);if(h&&htmlVon(s)?.id!==h.id){T2.setz('stunden',s.id,{...pur(s),html:h.id,wo});m++}}if(m)await T2.fertig('');
  const x=p.naeh.map(n=>TH.find(x=>x.k===k&&x.n===n)).filter(Boolean)[0];say(`${p.n===1?'1 Stunde ist':p.n+' Stunden sind'} angehängt, das Thema geht jetzt bis ${fmt(ende0.d,TM)}.${x?` „${x.n}“ beginnt am ${fmt(x.von,TM)}.`:''}`,12000)}
/* Freie Stunden am Ende: das Thema hört mit dem letzten Material auf */
const leereTermine=(k,th)=>{const t=tdoc(k,th);if(!t?.von||!t.bis)return[];const l=[];for(const mo of wochen(k,th).map(w=>w.mo))l.push(...offeneZeiten(k,mo,th));for(const s of ST)if(s.k===k&&s.th===th&&leerS(s))l.push({...termin(s),s});return l.sort(by)};
const letzteVoll=(k,th)=>ST.filter(s=>s.k===k&&s.th===th&&!leerS(s)).sort(by).at(-1);
async function themaKuerzen(){const k=S.k,th=S.f,t=tdoc(k,th),z=letzteVoll(k,th);if(!z)return;const T=satz();for(const s of ST.filter(s=>s.k===k&&s.th===th&&leerS(s)&&sk(s)>sk(z)))T.weg('stunden',s.id);for(const w of WC.filter(w=>w.k===k&&w.th===th&&w.mo>z.d&&!w.html))T.weg('wochen',w.id);T.setz('themen',t.id,{...pur(t),bis:z.d});T.fertig(`Das Thema endet jetzt am ${fmt(z.d,long)}.`)}

/* ---------- Dateien löschen, tauschen und verschieben ---------- */
async function dateienLoeschen(ids,t){
  const d1=ids.map(D_).filter(Boolean);if(!d1.length)return;const T=satz(),X=new Set(ids),r=[],tit=new Set(d1.flatMap(d=>[titelAus(d.n),'Arbeitsblatt '+abNr(d.n)]));
  for(const s of[...ST])if(X.has(s.html)||s.ab.some(i=>X.has(i))||s.loe.some(i=>X.has(i))){const ab=s.ab.filter(i=>!X.has(i)),{at,wo,hh,...d}=pur(s),leer=!ab.length&&s.ab.length&&(at||tit.has(s.st));
    if(X.has(s.html))r.push(['stunden',s.id,'html',s.html]);for(const f of['ab','loe'])for(const i of s[f])if(X.has(i))r.push(['stunden',s.id,f,i]);if(leer)r.push(['stunden',s.id,'st',s.st,at||0,wo||'']);
    T.setz('stunden',s.id,{...d,...(hh&&!X.has(s.html)?{hh}:{}),...(leer?{st:'Stunde '+(ST.filter(x=>x.k===s.k&&x.th===s.th&&montag(x.d)===montag(s.d)).sort(by).indexOf(s)+1)}:{...(at?{at}:{}),...(wo?{wo}:{})}),html:X.has(s.html)?'':s.html,ab,loe:s.loe.filter(i=>!X.has(i))})}
  for(const w of WC)if(X.has(w.html)){r.push(['wochen',w.id,'html',w.html]);T.setz('wochen',w.id,{...pur(w),html:''})}
  for(const i of ids)T.weg('dateien',i);
  const o=[d1[0].k&&K(d1[0].k)&&kz(K(d1[0].k).n),d1[0].th].filter(Boolean).join(', '),kid=T.korb((d1.length===1?d1[0].n:d1.length+' Dateien')+(o?` (${o})`:''),r);
  T.fertig(t||(d1.length===1?'Die Datei ist im Papierkorb.':d1.length+' Dateien sind im Papierkorb.'),kid)}
const restW=(k,th,mo)=>DT.filter(d=>d.k===k&&d.th===th&&d.mo===mo&&!benutzt(d.id));
const alleW=w=>[...new Set([w.doc?.html,...DT.filter(d=>d.k===S.k&&d.ex?.length&&d.ex.every(z=>z===exW(w.mo,S.f)||w.st.some(s=>'s:'+s.id===z))).map(d=>d.id),...w.st.flatMap(s=>[s.html,...s.ab,...s.loe]),...restW(S.k,S.f,w.mo).map(d=>d.id)].filter(D_))];
/* Erst fragen, dann löschen: der zweite Tipp gilt */
const zweimal=(b,t,f)=>{if(b.dataset.sure)return f();b.dataset.sure=1;b.dataset.alt=b.innerHTML;b.classList.add('rotk');b.textContent=t;setTimeout(()=>{if(b.isConnected&&b.dataset.sure){delete b.dataset.sure;b.classList.remove('rotk');b.innerHTML=b.dataset.alt}},5000)};
let DD0=null;
function dateiDlg(id,s,feld,mo){const d=D_(id);if(!d)return;DD0={id,s,feld,mo};const st=s&&ST.find(q=>q.id===s),exd=feld==='ex',th=st?.th??(exd?S.f:null)??d.th,k=d.k;
  const L=ST.filter(q=>q.k===k&&q.th===th&&!q.lek).sort(by),W=wochen(k,th),html=d.t==='html',ob=html&&BX.an(K(k))&&feld!=='ex',zb=ob&&BX.blattVon(d),bw=ob?BX.blattWahl(k,th):[];
  $('#ddt').textContent=dn(d);$('#d-o').textContent=[MB(d.g||0),exd&&'zusätzliche Seite',st?`${st.st}, ${kurz(st.d)}`:mo==='t'?'gilt für das ganze Thema':mo?'gilt für die ganze Woche':zb?'gehört zu '+zb[1]:ob?'gehört noch zu keinem Blatt':'noch keiner Stunde zugeordnet'].filter(Boolean).join(', ');
  $('#d-w').innerHTML=(!st&&zb?.[0]==='*'?`<option value="b:*" selected>${e(zb[1])}</option>`:'')+(html&&th?`<option value="t" ${mo==='t'?'selected':''}>Das ganze Thema</option>`:'')+(html&&feld!=='html'?W.map(w=>`<option value="w:${w.mo}" ${mo===w.mo?'selected':''}>Woche ${w.n}, ganze Woche</option>`).join(''):'')+bw.map(([i,n])=>`<option value="b:${e(i)}" ${!st&&zb?.[0]===i?'selected':''}>${e(n)}</option>`).join('')+(ob&&zb?'<option value="b:-">Kein Blatt</option>':'')+(st||mo||zb?'':'<option value="" selected>Bitte wählen</option>')+L.map(q=>`<option value="${e(q.id)}" ${q.id===s?'selected':''}>${kurz(q.d)}: ${e(q.st)}</option>`).join('');
  $('#d-f').innerHTML=html?'<option value="html">Seite für den Einstieg</option><option value="ex">Zusätzliche Seite</option>':'<option value="ab">Arbeitsblatt</option><option value="loe">Lösung</option>';$('#d-f').value=html?exd?'ex':'html':feld==='loe'||!feld&&istLoe(d.n)?'loe':'ab';
  /* Im ganzen Thema kann eine HTML-Seite nur zusätzlich dabei sein */
  const nurEx=()=>{const t=$('#d-w').value==='t';if(t)$('#d-f').value='ex';$('#d-f').disabled=t;$('#d-fb').hidden=$('#d-w').value.startsWith('b:')};$('#d-w').onchange=nurEx;nurEx();$('#d-v').hidden=!L.length&&!(html&&W.length)&&!bw.length;$('#d-r').hidden=!st&&!mo;arm($('#d-del'),'Ja, löschen');$('#dd').showModal()}
/* aus der alten Stelle heraus und an die neue */
function dateiLegen(){const{id,s,feld,mo}=DD0,z=$('#d-w').value,d=D_(id),T=satz(),th=ST.find(q=>q.id===s)?.th??(feld==='ex'?S.f:null)??d.th;if(!z)return;if(z==='b:*')return $('#dd').close();if(z.startsWith('b:')){BX.zuBlatt(T,id,z.slice(2));$('#dd').close();return T.fertig(z==='b:-'?'Die Seite gehört zu keinem Blatt mehr.':'Die Seite gehört jetzt zu diesem Blatt.')}
  if(z==='t'&&!s&&BX.an(K(d.k)))BX.zuBlatt(T,id,'-');dateiRaus(T);
  if(z==='t'||d.t==='html'&&$('#d-f').value==='ex'){const g=z==='t'?'t:'+th:z.startsWith('w:')?exW(z.slice(2),th):'s:'+z,x=D_(id);T.setz('dateien',id,{...pur(x),ex:[...new Set([...(x.ex||[]),g])]});$('#dd').close();return T.fertig('Verschoben.')}
  if(z.startsWith('w:'))setzW(T,d.k,d.th,z.slice(2),id);
  else{const q=ST.find(x=>x.id===z),f=d.t==='html'?'html':$('#d-f').value;T.setz('stunden',z,{...pur(q),...(f==='html'?{hh:1}:{}),[f]:f==='html'?id:[...q[f].filter(i=>i!==id),id]})}
  $('#dd').close();T.fertig('Verschoben.')}
function dateiRaus(T){const{id,s,feld,mo}=DD0,st=s&&ST.find(q=>q.id===s);
  if(feld==='ex'){const x=D_(id),g=st?'s:'+s:mo==='t'?'t:'+S.f:exW(mo,S.f);if(st?.hx)T.setz('stunden',s,{...pur(st),hx:st.hx.filter(i=>i!==id)});return T.setz('dateien',id,{...pur(x),ex:(x.ex||[]).filter(z=>z!==g&&!(mo==='t'&&z==='t:'+(ST.find(q=>q.id===S.sel)?.th??S.f)))})}if(st)T.setz('stunden',s,{...pur(st),...(st.html===id?{hh:1}:{}),html:st.html===id?'':st.html,ab:st.ab.filter(i=>i!==id),loe:st.loe.filter(i=>i!==id)});
  if(mo){const w=wdoc(S.k,S.f,mo);if(w?.html===id)T.setz('wochen',w.id,{...pur(w),html:''})}
  const d=D_(id),m=st?montag(st.d):mo;if(m&&d.mo!==m)T.setz('dateien',id,{...pur(d),mo:m})}
async function dateiTausch(f,alt){const d=D_(alt),l0=await sammle(f),q=l0[0];if(!q?.t)return say(l0.arb.length?ARB:'Nimm bitte eine PDF-, Bild- oder HTML-Datei.');if((q.t==='html')!==(d.t==='html'))return say('Eine HTML-Seite kann nur durch eine HTML-Seite ersetzt werden.');
  const l=await ladeHoch([q]);if(l.length)return say('Die Datei konnte nicht gespeichert werden. Bitte prüfe das Internet.');
  const T=satz();T.setz('dateien',q.id,ausDoc({...d,n:q.n,t:q.t,g:q.g,s:q.s&&q.s!==stufe(q.n)?q.s:''}));tausche(T,alt,q.id);satzD(T,'Die Datei ist ersetzt.')}
/* Dateien, die einzeln in eine Stunde gelegt werden */
async function hochladen(files,ziel){
  const l=(await sammle(files)),gut=l.filter(q=>q.t&&q.g<=50*1048576),raus=l.filter(q=>!gut.includes(q)).map(q=>q.n);
  if(!gut.length){say(l.arb.length?ARB:raus.length?'Das geht hier nicht: '+raus.slice(0,3).join(', ')+'. Speichere Word-Dateien bitte als PDF.':'Keine Datei gewählt.');return[]}
  const fehl=await ladeHoch(gut),T=satz();for(const q of gut)if(q.id)T.setz('dateien',q.id,ausDoc({n:q.n,t:q.t,g:q.g,k:ziel.k,th:ziel.th||'',mo:ziel.mo||'',ex:ziel.ex,s:q.s&&q.s!==stufe(q.n)?q.s:''}));
  await T.fertig(fehl.length?'Nicht gespeichert: '+fehl.join(', '):'');return gut.filter(q=>q.id).map(q=>D_(q.id)).sort((a,b)=>a.n.localeCompare(b.n,'de',{numeric:true}))}
/* Weitere HTML-Seiten hochladen. Gibt es eine mit demselben Namen schon, tritt die neue an ihre Stelle. */
async function exHoch(f,z){const h=[...f].filter(x=>/\.html?$/i.test(x.name));if(!h.length)return say('Nimm bitte eine HTML-Datei.');const neu=await hochladen(h,{k:z.k,th:z.th,ex:[z.g]});if(!neu.length)return;
  const T=satz();for(const q of neu){const a=DT.find(d=>d.k===z.k&&d.id!==q.id&&d.ex?.length&&d.n===q.n);if(a)tausche(T,a.id,q.id)}satzD(T,neu.length===1?'Die Seite ist dabei.':neu.length+' Seiten sind dabei.')}
function exWahl({s,mo}){const q=s&&ST.find(x=>x.id===s),k=q?q.k:S.k,th=q?q.th:S.f,m=q?montag(q.d):mo,w=th&&!BX.an(K(k))?wochen(k,th).find(x=>x.mo===m):null,O=[...(q?[['s:'+s,'Nur diese Stunde']]:[]),...(w?[[exW(m,th),`Woche ${w.n}, ganze Woche`]]:[]),...(th?[['t:'+th,'Das ganze Thema']]:[])];
  wahlS={feld:'exhtml',k,th:th||'',g:O[0][0]};$('#dw-gb').hidden=false;$('#dw-g').innerHTML=O.map(o=>`<option value="${e(o[0])}">${e(o[1])}</option>`).join('');$('#dwt').textContent='Weitere HTML-Seite';
  const L=DT.filter(d=>d.k===k&&d.t==='html'&&!(q?htmlVon(q)?.id===d.id:wdoc(k,th,m)?.html===d.id)).sort((a,b)=>!!b.ex?.length-!!a.ex?.length||!!woNr(a.n)-!!woNr(b.n)||(b.th===th)-(a.th===th)||a.n.localeCompare(b.n,'de',{numeric:true}));
  const mal=()=>{const g=wahlS.g=$('#dw-g').value;$('#dwl').innerHTML=L.filter(d=>!d.ex?.includes(g)).map(d=>`<button type="button" class="dz" data-nimm="${e(d.id)}">${ic('web')}<span><b>${e(dn(d))}</b><small>${e(d.th||'Ohne Thema')}, ${MB(d.g)}</small></span></button>`).join('')};$('#dw-g').onchange=mal;mal();$('#dw').showModal()}
async function fachFuellen(files,s,feld){
  const neu=await hochladen(files,{k:s.k,th:s.th,mo:montag(s.d)});if(!neu.length)return;
  if(feld==='html'){s.html=neu[0].id;s.hh=1}else for(const d of neu){const f=feld==='ab'&&istLoe(d.n)?'loe':feld;s[f]=[...s[f],d.id]}
  await save('stunden',s.id,pur(s));view();say('Gespeichert.');
}
let wahlZiel=null;
const waehle=z=>{wahlZiel=z;const i=$('#datei');i.multiple=z.feld!=='html'&&z.feld!=='whtml';i.accept=/html/.test(z.feld||'')?'.html,.htm':z.feld||z.ers?'.pdf,image/*,.html,.htm':'';if(z.ers)i.multiple=false;i.toggleAttribute('webkitdirectory',!!z.ordner);i.value='';i.click()};
$('#datei').onchange=v=>{const f=[...v.target.files],z=wahlZiel;v.target.removeAttribute('webkitdirectory');if(f.length&&z)ab_(f,z)};
function ab_(f,z){if(z.import)return einlesen(f[0]);if(z.logo)return logoNeu(f[0]);if(z.plan)return planLesen(f[0]);if(z.bolle)return bolleNeu(f[0]);if(z.ers)return dateiTausch(f,z.ers);
  if(z.feld==='exhtml')return exHoch(f,z);if(z.feld==='whtml'||!z.feld)return dateienDlg(f,{k:z.k,th:z.th,...(z.mo?{mo:z.mo}:{})});const s=ST.find(q=>q.id===z.s);if(s)return fachFuellen(f,s,z.feld)}
const zielVon=el=>{const w=el.closest('[data-woche]');if(w)return{k:S.k,th:S.f,mo:w.dataset.woche};const s=el.closest('[data-fach]');if(s)return{s:s.dataset.st,feld:s.dataset.fach};return S.v==='home'&&S.k&&S.f!=null&&!S.sel&&!S.p&&el.closest('#pre')?{k:S.k,th:S.f}:null};
/* Gezogene Ordner werden mit allen Unterordnern gelesen */
async function ausDrop(dt){const E=[...dt.items||[]].map(i=>i.webkitGetAsEntry?.()).filter(Boolean),F=[...dt.files];if(!E.some(x=>x.isDirectory))return F;const l=[];
  const geh=async(x,p)=>{if(x.isFile){const f=await new Promise((ok,no)=>x.file(ok,no));f.pfad=p+x.name;l.push(f)}else{const r=x.createReader();for(;;){const t=await new Promise((ok,no)=>r.readEntries(ok,no));if(!t.length)break;for(const y of t)await geh(y,p+x.name+'/')}}};
  for(const x of E)await geh(x,'');return l}
let gezogen=null;const markiere=el=>{if(gezogen!==el){gezogen?.classList.remove('zieh');gezogen=el;el?.classList.add('zieh')}};
addEventListener('dragover',v=>{if(!v.dataTransfer?.types?.includes('Files'))return;v.preventDefault();markiere(v.target.closest?.('[data-woche],[data-fach]')||(zielVon(v.target)?$('#gross'):null))});
addEventListener('dragleave',v=>{if(!v.relatedTarget)markiere(null)});
addEventListener('drop',v=>{if(!v.dataTransfer?.files?.length)return;v.preventDefault();markiere(null);if(S.p==='anton'&&S.v!=='run')return AN?.drop([...v.dataTransfer.files]);const z=v.target.closest&&zielVon(v.target);if(z)ausDrop(v.dataTransfer).then(f=>ab_(f,z));else say('Öffne zuerst das Thema und zieh die Dateien dann hinein.')});
/* ---------- Dateien anzeigen ---------- */
let pdfjs=null;const holePdf=async()=>{if(!pdfjs){pdfjs=await import('./lib/pdf.js');pdfjs.GlobalWorkerOptions.workerSrc=new URL('lib/pdf.worker.js',location.href.replace(/[^/]*([?#].*)?$/,'')).href}return pdfjs};
class Blatt{
  constructor(el,id){this.el=el;this.id=id;this.zz=[1,1];this.mm=[.5,.5];this.cw=this.ch=0;this.vor=null;el.addEventListener('scroll',()=>this.ort(),{passive:true});el.classList.add('blatt');el.innerHTML='<p class="lade">Wird geladen …</p>';this.lade().catch(q=>{el.innerHTML=`<div class="fill leer"><h2>Datei nicht erreichbar</h2><p>${e(D_(id)?.n||'')}<br>Prüfe das Internet und öffne den Schritt noch einmal.</p></div>`})}
  get h(){return this.el.closest('.halb')?1:0}
  get z(){return this.zz[this.h]}
  set z(v){this.zz[this.h]=v}
  /* Welche Stelle steht seitlich in der Mitte? Gilt nur, solange die Breite zu der passt, für die gezeichnet wurde. Sonst hat sich gerade das Fenster geändert und nicht das Blatt. */
  ort(){const E=this.el;if(!this.s||!E.clientWidth||E.clientWidth!==this.cw||this.h!==this.ch)return;const m=E.scrollWidth>E.clientWidth+1?(E.scrollLeft+E.clientWidth/2)/E.scrollWidth:.5;this.mm[this.h]=Math.abs(m-.5)<.01?.5:m}
  /* Tafel auf oder zu: Wurde dazwischen nicht gescrollt, kommt auch die Höhe genau zurück */
  wechsel(tu){const E=this.el,lage=()=>E.scrollTop/(E.scrollHeight||1);if(!this.s||!E.clientWidth)return tu();this.ort();const h=this.h,o=lage(),v=this.vor;tu();if(this.h===h)return;this.mass();if(v&&v.h===this.h&&Math.abs(v.nach-o)<.003)E.scrollTop=v.o*E.scrollHeight;this.vor={h,o,nach:lage()}}
  async lade(){
    const d=D_(this.id),b=await speicher.datei(this.id);
    if(d.t==='html'){this.el.innerHTML='';this.el.append(await rahmen(this.id,b));return}
    if(d.t==='bild'){const i=new Image;i.src=URL.createObjectURL(b);i.alt=d.n;await i.decode();this.s=[{v:i.naturalHeight/i.naturalWidth,el:i}]}
    else{const p=await(await holePdf()).getDocument({data:await b.arrayBuffer()}).promise;this.s=[];for(let n=1;n<=p.numPages;n++){const q=await p.getPage(n),v=q.getViewport({scale:1}),c=document.createElement('div');c.className='seite';this.s.push({q,b:v.width,v:v.height/v.width,el:c})}}
    this.el.innerHTML='';const w=document.createElement('div');w.className='seiten';this.s.forEach(x=>w.append(x.el));this.el.append(w);
    this.io=new IntersectionObserver(l=>l.forEach(x=>{const y=this.s.find(q=>q.el===x.target);y.da=x.isIntersecting;if(y.da)this.male(y)}),{root:this.el,rootMargin:'60%'});
    this.ro=new ResizeObserver(()=>{clearTimeout(this.t);this.t=setTimeout(()=>this.mass(),120)});this.ro.observe(this.el);this.mass();this.s.forEach(x=>this.io.observe(x.el));if(S.v==='run')side();
  }
  mass(nur){if(!this.s||!this.el.clientWidth)return;const E=this.el,o=E.scrollTop/(E.scrollHeight||1),m=(this.ort(),this.mm[this.h]);this.cw=E.clientWidth;this.ch=this.h;for(const x of this.s){const b=Math.max(120,(this.el.clientWidth-24)*this.z);x.el.style.width=b+'px';x.el.style.height=b*x.v+'px';if(x.da&&!nur)this.male(x)}E.scrollTop=o*E.scrollHeight;E.scrollLeft=m*E.scrollWidth-E.clientWidth/2}
  async male(x){if(!x.q)return;const b=parseFloat(x.el.style.width);if(x.g===b)return;x.g=b;const r=Math.min(devicePixelRatio||1,2.5),sk=Math.min(b*r/x.b,5000/x.b),v=x.q.getViewport({scale:sk}),c=document.createElement('canvas');c.width=v.width;c.height=v.height;x.auf?.cancel();x.auf=x.q.render({canvasContext:c.getContext('2d'),viewport:v});try{await x.auf.promise;x.el.replaceChildren(c)}catch(q){}}
  zoom(n){if(n===0)this.z=1;else if(n==='s')this.z=Math.min(1,(this.el.clientHeight-24)/((this.el.clientWidth-24)*(this.s?.[0]?.v||1.414)));else this.z=Math.min(4,Math.max(.3,+(this.z+n*.15).toFixed(2)));this.mass()}
  fein(n){this.z=Math.min(4,Math.max(.3,+(this.z+n*.05).toFixed(2)));this.mass()}
  ende(){this.io?.disconnect();this.ro?.disconnect()}
}
/* HTML-Seiten laufen abgeschirmt. Der kleine Vorspann merkt sich, was die Seite speichert und wie weit gescrollt wurde. */
const VOR=P=>`<script>(()=>{const P=${JSON.stringify(P).replace(/</g,'\\u003c')};let t=0;const raus=()=>{clearTimeout(t);t=setTimeout(()=>parent.postMessage({mappe:1,s:Object.fromEntries(m),y:scrollY},'*'),250)};
const m=new Map(Object.entries(P.s||{}));const bau=(m,f)=>new Proxy({getItem:a=>m.has(a+'')?m.get(a+''):null,setItem:(a,b)=>{m.set(a+'',b+'');f()},removeItem:a=>{m.delete(a+'');f()},clear:()=>{m.clear();f()},key:i=>[...m.keys()][i]??null},{get:(o,k)=>k==='length'?m.size:k in o?o[k]:m.get(k),set:(o,k,v)=>{m.set(k,v+'');f();return true},deleteProperty:(o,k)=>{m.delete(k);f();return true},ownKeys:()=>[...m.keys()],getOwnPropertyDescriptor:(o,k)=>m.has(k)?{value:m.get(k),enumerable:true,configurable:true}:undefined,has:(o,k)=>m.has(k)||k in o});
for(const[n,q,f]of[['localStorage',m,raus],['sessionStorage',new Map,()=>{}]])try{Object.defineProperty(window,n,{value:bau(q,f),configurable:true})}catch(_){}
addEventListener('scroll',raus,{passive:true});addEventListener('load',()=>{if(P.y)scrollTo(0,P.y)});
let tb=false;const TX='input:not([type=checkbox],[type=radio],[type=button],[type=range]),textarea,select,[contenteditable]',en=e=>e.key==='Enter'&&!e.repeat&&!e.altKey&&!e.ctrlKey&&!e.metaKey&&!e.target.closest?.(TX),wt=e=>{e.preventDefault();e.stopImmediatePropagation();parent.postMessage({mappe:1,taste:e.shiftKey?'PageUp':'PageDown',en:1},'*')};
addEventListener('pointerdown',()=>{tb=false},true);addEventListener('keydown',e=>{if(e.key==='Tab')tb=true;else if(en(e)&&!tb&&e.target!==document.body&&e.target!==document.documentElement)wt(e)},true);
addEventListener('keydown',e=>{if(e.defaultPrevented)return;if(en(e)&&!tb)return wt(e);const h=document.documentElement;if(e.key==='PageDown'&&scrollY+innerHeight>=h.scrollHeight-4||e.key==='PageUp'&&scrollY<4){e.preventDefault();parent.postMessage({mappe:1,taste:e.key},'*')}});
let w=false;addEventListener('message',e=>{if(e.source===parent&&e.data?.mappe&&'wuerfel'in e.data)w=!!e.data.wuerfel});for(const n of['keydown','keyup'])addEventListener(n,e=>{if(e.key!==' '||!w||e.target.closest?.('input,textarea,select,[contenteditable]'))return;e.preventDefault();e.stopImmediatePropagation();if(n==='keydown'&&!e.repeat)parent.postMessage({mappe:1,leer:1},'*')},true);parent.postMessage({mappe:1,da:1},'*')})()<\/script>`;
async function rahmen(id,b){const t=await b.text(),f=document.createElement('iframe'),v=VOR(STAND.get(id)||{});f.sandbox='allow-scripts allow-modals allow-forms allow-popups allow-downloads allow-pointer-lock';f.allow='fullscreen';f.title=D_(id)?.n||'Einstieg';f.dataset.datei=id;
  f.srcdoc=/<head[^>]*>/i.test(t)?t.replace(/<head[^>]*>/i,x=>x+v):/<!doctype[^>]*>/i.test(t)?t.replace(/<!doctype[^>]*>/i,x=>x+v):v+t;return f}
const NEUSTAND=new Set();
const kzStand=an=>document.querySelectorAll('iframe[data-datei]').forEach(f=>f.contentWindow?.postMessage({mappe:1,wuerfel:an},'*'));
addEventListener('message',v=>{if(!v.data?.mappe)return;const f=[...document.querySelectorAll('iframe[data-datei]')].find(q=>q.contentWindow===v.source);if(!f)return;
  if(v.data.da)return f.contentWindow.postMessage({mappe:1,wuerfel:MX.kzOffen()},'*');if(v.data.leer)return S.v==='run'&&!document.querySelector('dialog[open]')&&MX.kzOffen()&&MX.leertaste();
  if(v.data.taste)return S.v==='run'&&blaettern(v.data.taste==='PageDown'?1:-1);
  if(JSON.stringify(v.data.s).length<200000){STAND.set(f.dataset.datei,{s:v.data.s,y:v.data.y});NEUSTAND.add(f.dataset.datei)}});
const standSichern=()=>{const l=[...NEUSTAND].filter(D_).map(id=>({art:'stand',id,daten:STAND.get(id)}));NEUSTAND.clear();if(l.length)speicher.sichern(l).catch(()=>{})};
addEventListener('visibilitychange',()=>{if(document.hidden)standSichern()});

/* ---------- Rechts: Übersicht, Klasse, Jahresplan, Thema oder Stunde ---------- */
const TM={day:'numeric',month:'long'};
/* Oben auf der Startseite: der Schriftzug, darunter die nächste Stunde oder der heutige Tag */
/* Jahresplan für alle Klassen: oben die Auswahl, darunter was dran ist und was danach kommt */
const jahrW=()=>`<div class="jpw" role="group" aria-label="Klasse wählen"><button data-jk="" aria-pressed="${S.p==='alle'}">Alle</button>${sortK().map(k=>`<button class="tl" style="${tn(k)}" data-jk="${e(k.id)}" aria-pressed="${S.k===k.id}">${e(kz(k.n))}</button>`).join('')}</div>`;
const jahrKopf=()=>`<p>Schuljahr ${jahrT(sjVon(heute()))}</p><h1>Jahresplan</h1><p>${sortK().length?'Tippe auf eine Klasse, um ihren ganzen Plan zu sehen.':'Lege zuerst eine Klasse an.'}</p>${mitJ().length?`<div class="bs"><button class="btn go" data-pneu>${ic('plus')}Eintrag hinzufügen</button></div>`:''}`;
const mitJ=()=>sortK().filter(plan),themenK=k=>plan(k)?eintr(k).filter(q=>q.a==='th'):eigene(k);
function jahrAlle(){const t=heute(),lang=d=>fmt(d,{day:'numeric',month:'long'}),M=new Map();
  const teil=(wann,q)=>`<span><small>${wann}</small><strong>${q.map(x=>e(x.n)).join(' oder ')}</strong></span>`;
  const zeilen=sortK().map(k=>{const w=dran(k),q=w?.q[0],d=w?themenK(k).filter(x=>x.von>t&&x.von>q.von):[],n=d.filter(x=>x.von===d[0].von);
    return`<button class="jr" style="${tn(k)}" data-jk="${e(k.id)}"><i class="chip tl">${e(kz(k.n))}</i>${w?teil((w.jetzt?'Jetzt, bis '+lang(q.bis):'Ab '+lang(q.von))+lekT(q),w.q):`<span><small>${themenK(k).length?'Alle Themen geschafft':plan(k)?'Noch keine Themen im Plan':'Noch kein Jahresplan'}</small></span>`}${n.length?teil('Danach, ab '+lang(n[0].von)+lekT(n[0]),n):'<span></span>'}${ic('right')}</button>`}).join('');
  for(const k of mitJ())for(const q of eintr(k))if(q.a!=='th'&&q.bis>=t){const s=[q.n,q.von,q.bis].join('|');if(!M.has(s))M.set(s,{q,l:[]});M.get(s).l.push(k)}
  const T=[...M.values()].sort((a,b)=>a.q.von.localeCompare(b.q.von)).slice(0,10);
  return zeilen&&`<section class="jrs"><h2>Was dran ist</h2>${zeilen}</section>${T.length?`<section><h2>Nächste Termine und Ferien</h2>${T.map(({q,l})=>`<div class="pl kl ${q.a}"><div>${spanne(q.von,q.bis)}</div><div>${q.a==='p'?`<strong>${e(q.n)}</strong>`:e(q.n)}${q.von<=t?' <b class="bdg">Heute</b>':''}</div><div class="re">${q.fest?'':l.map(k=>`<i class="chip tl" style="${tn(k)}">${e(kz(k.n))}</i>`).join('')}</div></div>`).join('')}</section>`:''}`}
const kopfStart=h=>`<div id="hero" class="start"><h1 aria-label="Mathematik">${$('#wort').innerHTML}</h1><div class="jz">${h}</div></div>`;
const heuteText=o=>{if(o){const k=K([...o.k][0]);return`<div><p>Heute, ${String(o.z/60|0).padStart(2,'0')}:${String(o.z%60).padStart(2,'0')} Uhr</p><h2>${e(kl(k.n))}</h2><p>Für diese Stunde ist noch nichts eingetragen.</p></div><div class="bs"><button class="btn go" data-pk="${e(k.id)}">Klasse öffnen</button><button class="btn lite" data-ausk="${e(k.id)}|${heute()}|${String(o.z/60|0).padStart(2,'0')}:${String(o.z%60).padStart(2,'0')}">Fällt aus</button></div>`}
  const t=heute(),f=schulfrei(t);
  return f?`<div><p>${fmt(t,long)}</p><h2>${e(f.n)}</h2><p>${f.bis>t?'Noch bis '+fmt(f.bis,long)+'. ':''}Unterricht ist wieder ab ${fmt(schultag(null,plus(f.bis,1)),long)}.</p></div>`:`<div><p>${fmt(t,long)}</p><h2>Was steht an?</h2><p>Es ist ${ST.length?'keine weitere':'noch keine'} Stunde eingetragen. Wähle unten eine Klasse und lege die Wochen an.</p></div>`};
/* Bild für eine Klasse, die noch kein Thema hat */
const leerBild=k=>/info/i.test(k.f)?'info':/q4/i.test(k.n)?'baum':/q3/i.test(k.n)?'vektor':/q2/i.test(k.n)?'integral':/q1/i.test(k.n)?'abl':/11/.test(k.n)?'funk':rate(k.f);
const klassenKarten=()=>`<section class="ganz"><header class="mk"><h2>Meine Klassen</h2>${alleB()}</header><div class="ofs">${zeigK().map(k=>{const w=dran(k),n=naechste(ST.filter(s=>s.k===k.id).sort(by)),th=w?w.q.map(q=>q.n).join(' oder '):n?n.th||n.st:'Noch kein Thema';
  return`<button class="of kk" style="${tn(k)}" data-pk="${e(k.id)}"><b class="rt">${e(kz(k.n))}</b><span>${w?svg(rate(w.q[0].n)):n?bild(k.id,n.th,n.st):svg(leerBild(k))}</span><strong>${e(th)}</strong><small>${w?(w.jetzt?'Bis '+fmt(w.q[0].bis,TM):'Ab '+fmt(w.q[0].von,TM))+lekT(w.q[0]).replace('LEK: ','LEK:\u00a0'):n?kurz(n.d)+', '+e(n.z)+' Uhr':e(k.f)}</small></button>`}).join('')}</div>${KL.some(k=>k.arch)?`<button class="txt arcb" data-archiv>${ic('fold')}Archiv: ${KL.filter(k=>k.arch).map(k=>e(kz(k.n))).join(', ')}</button>`:''}</section>`;
const zeile=(s,mitK)=>`<button class="ln ${vb(s)?'vor':''}" data-sel="${e(s.id)}">${dt(s,K(s.k))}<div><strong>${mitK?e(kz(K(s.k).n))+': ':''}${e(s.lek?[s.lek,s.lt].filter(Boolean).join(', '):s.st)}</strong><span>${e(s.z)} Uhr${vb(s)?', vorbei':''}</span></div>${ic('right')}</button>`;
const logo=()=>STAND.get('logo')?.b,logoB=()=>logo()?`<img class="logo" src="${e(logo())}" alt="Logo der Schule">`:'';
async function logoNeu(f){try{const q=await createImageBitmap(f),z=Math.min(1,480/Math.max(q.width,q.height)),c=document.createElement('canvas');c.width=Math.round(q.width*z);c.height=Math.round(q.height*z);c.getContext('2d').drawImage(q,0,0,c.width,c.height);
  const daten={b:c.toDataURL('image/png')};STAND.set('logo',daten);await speicher.sichern([{art:'stand',id:'logo',daten}]);$('#de').close();view();say('Das Logo ist gespeichert.')}catch(q){say('Dieses Bild konnte ich nicht lesen. Nimm bitte ein PNG oder JPG.')}}
/* Klassenarbeiten und Tests sind verdeckt, falls der Bildschirm gerade auf dem Beamer ist. Ein Tipp zeigt sie eine Minute lang. */
const geheim=d=>!!d&&!abNr(d.n)&&!(/\.html?$/i.test(d.n)&&woNr(d.n))&&/klassenarbeit|klausur|nachschreib|(?:^|[^a-zäöü])(?:test|lek)(?![a-zäöü])/i.test(d.n)&&!/checkliste|probe|übung/i.test(d.n);
let zeigBis=0;const zuGeheim=d=>geheim(d)&&Date.now()>zeigBis;
const deckB=`<button class="mi1 ge" data-kaz title="Tippen zum Zeigen">${ic('schloss')}Verdeckt</button>`;
/* Kurzer Name in der Woche: AB09 GR-ER, Lösung FL */
const kurzD=(d,loe)=>[abNr(d.n)?'AB'+abNr(d.n).padStart(2,'0'):'',loe||istLoe(d.n)?'Lösung':'',nv(d)].filter(Boolean).join(' ')||d.n.replace(/\.[a-z]+$/i,'').replace(/_/g,' ');
const dchip=(id,o={})=>{const d=D_(id);return zuGeheim(d)?deckB:d?`<span class="dc ${d.t}"><button data-schau="${e(id)}" title="Ansehen">${ic(d.t==='html'?'web':'blatt')}<span>${e(dn(d))}</span></button><button class="weg" data-dd="${e(id)}" data-in="${e(o.s||'')}" data-feld="${e(o.feld||'')}" data-mo="${e(o.mo||'')}" aria-label="${e(dn(d))}: ersetzen, verschieben oder löschen" title="Ersetzen, verschieben, löschen">${ic('mehr')}</button></span>`:''};
const mini=(id,o)=>{const d=D_(id);return zuGeheim(d)?deckB:d?`<button class="mi1 ${o.feld==='loe'?'lo':''}" data-dd="${e(id)}" data-in="${e(o.s||'')}" data-feld="${e(o.s?o.feld:'')}" data-mo="${e(o.mo||'')}" title="${e(dn(d))}">${ic(d.t==='html'?'web':'blatt')}${e(kurzD(d,o.feld==='loe'))}</button>`:''};
/* Eine Stunde in der Woche mit ihren Dateien */
function stZeile(s,o){const k=K(s.k),n=vorn(s.ab).map(i=>mini(i,{s:s.id,feld:'ab'})).join('')+vorn(s.loe).map(i=>mini(i,{s:s.id,feld:'loe'})).join('')+(D_(s.html)&&o!=='oben'?mini(s.html,{s:s.id,feld:'html'}):'')+exSeit(s.k,'s:'+s.id).map(d=>mini(d.id,{s:s.id,feld:'ex'})).join('');
  if(s.lek)return`<div class="sz lek"><button class="ln" data-lek="${e(s.id)}">${dt(s,k)}<div><strong>${e(s.lek)}</strong><span>${e([s.lt,s.z+' Uhr'].filter(Boolean).join(', '))}</span></div></button><button class="ico" data-log="${e(s.id)}" aria-label="${infoN(s)} groß zeigen" title="${infoN(s)} groß zeigen">${ic('full')}</button></div>`;
  return`<div class="sz ${s.erl?'erl':''}"><button class="ln ${vb(s)?'vor':''}" data-sel="${e(s.id)}">${dt(s,k)}<div><strong>${e(s.st)}</strong><span>${s.erl===2?'Schon erledigt':e(s.z)+' Uhr'}</span>${s.nz?`<em class="nzz">Notiz: ${e(s.nz)}</em>`:''}</div></button><button class="ico hak" data-erl="${e(s.id)}" aria-pressed="${!!s.erl}" aria-label="${s.erl?'Doch nicht erledigt':'Erledigt'}" title="${s.erl?'Doch nicht erledigt':'Erledigt, die folgenden Stunden rücken vor'}">${ic('ok')}</button>${n?`<div class="mis">${n}</div>`:''}</div>`}
function wocheHtml(w){
  const k=S.k,th=S.f,t=heute(),so=plus(w.mo,6),nun=w.mo<=t&&t<=so,h=w.doc?.html,off=offeneZeiten(k,w.mo,th),rest=restW(k,th,w.mo),alle=alleW(w).length,kk=K(k),td=tdoc(k,th);
  /* In der Oberstufe hängt die HTML-Seite am Blatt und damit an jeder Stunde */
  const mit=w.st.filter(s=>!s.lek&&!leerS(s)),eig=!h&&mit.length&&mit.every(s=>D_(s.html)),eine=eig&&mit.every(s=>s.html===mit[0].html);
  const zu=[0,1,2,3,4].map(i=>plus(w.mo,i)).filter(d=>imThema(td,d)&&slots(kk,d).length&&frei(kk,d)).map(d=>[d,freiG(kk,d)]);
  return`<section class="wo ${nun?'nun':''}" data-woche="${w.mo}"><header><h3>Woche ${w.n}</h3><span>${spanne(w.mo,plus(w.mo,4))}</span>${nun?'<b class="bdg">Diese Woche</b>':''}<button class="btn lite" data-wup="${w.mo}">${ic('hoch')}Dateien</button></header>
  <div class="wh">${h?dchip(h,{mo:w.mo}):eine?dchip(mit[0].html,{s:mit[0].id,feld:'html'}):eig?'':`<button class="leerf" data-whtml="${w.mo}">${ic('web')}HTML-Seite für die ganze Woche hinzufügen</button>`}${exSeit(k,exW(w.mo,th)).map(d=>dchip(d.id,{mo:w.mo,feld:'ex'})).join('')}${h||eig||exSeit(k,exW(w.mo,th)).length?`<button class="plus" data-exn="${w.mo}">${ic('plus')}Weitere HTML-Seite</button>`:''}</div>
  ${[...w.st.map(s=>[sk(s)+(s.erl?1:0),stZeile(s,eine?'oben':'')]),...(kk.aus||[]).filter(a=>montag(a[0])===w.mo).map(a=>[a[0]+a[1],`<div class="ln aus">${dt({d:a[0]},kk)}<div><strong>Fällt aus</strong><span>${e(a[1])} Uhr</span></div><button class="txt" data-doch="${a[0]}|${e(a[1])}">Findet doch statt</button></div>`]),...zu.map(([d,n])=>[d+'00',`<div class="ln aus fr">${dt({d},kk)}<div><strong>${e(n)}</strong><span>Kein Unterricht</span></div></div>`]),...off.map(q=>[q.d+q.z,`<div class="ln aus of1">${dt({d:q.d},kk)}<div><strong>Noch frei</strong><span>${e(q.z)} Uhr</span></div></div>`])].sort((a,b)=>a[0].localeCompare(b[0])).map(q=>q[1]).join('')}
  <div class="wf">${off.length?`<button class="txt" data-wst="${w.mo}">${ic('plus')}${off.length===1?'Freie Stunde':off.length+' freie Stunden'} anlegen</button>`:''}<button class="txt" data-ns="${w.mo}">${ic('plus')}Neue Stunde</button>${alle?`<button class="txt" data-wleer="${w.mo}">${ic('bin')}${alle===1?'Datei':'Alle '+alle+' Dateien'} löschen</button>`:''}</div>
  ${rest.length?`<div class="wr"><div class="wrk"><span>Weitere Dateien</span><button class="txt" data-rleer="${w.mo}">${ic('bin')}Alle löschen</button></div>${rest.map(d=>dchip(d.id)).join('')}</div>`:''}</section>`}
/* Zwischen zwei Wochen steht, warum eine Pause ist */
function wochenListe(wo){const kk=K(S.k),o=[],jetzt=wo.findIndex(w=>plus(w.mo,6)>=heute());let alt='';wo.forEach((w,i)=>{if(i&&i===jetzt){alt=o.join('');o.length=0}if(i){const g=new Map();for(let m=plus(wo[i-1].mo,7);m<w.mo;m=plus(m,7))for(let j=0;j<5;j++){const n=freiG(kk,plus(m,j));if(n){const x=g.get(n)||[plus(m,j)];x[1]=plus(m,j);g.set(n,x)}}
    if(g.size)o.push(`<p class="pause">${[...g].map(([n,[a,b]])=>`<b>${e(n)}</b> ${spanne(a,b)}`).join(', ')}</p>`)}o.push(wocheHtml(w))});return(alt?`<details class="alt1" ${S.alt?'open':''}><summary>${jetzt===1?'1 frühere Woche':jetzt+' frühere Wochen'}</summary><div class="wos">${alt}</div></details>`:'')+o.join('')}
/* Übrige Blätter: je Blatt eine Zeile */
const uebrigL=u=>{const g=new Map();for(const d of u){const q=kern(d.n)||d.n;g.set(q,[...(g.get(q)||[]),d])}
  return`<div class="ul">${[...g.values()].sort((a,b)=>a[0].n.localeCompare(b[0].n,'de',{numeric:true})).map(l=>{const n=titelAus(l[0].n),a=abNr(l[0].n);return`<div><b>${e([a&&'AB'+a.padStart(2,'0'),n].filter(Boolean).join(' ')||l[0].n)}</b><span>${vorn(l.filter(d=>!istLoe(d.n)).map(d=>d.id)).map(i=>mini(i,{})).join('')}${vorn(l.filter(d=>istLoe(d.n)).map(d=>d.id)).map(i=>mini(i,{feld:'loe'})).join('')}</span></div>`}).join('')}</div>`};
/* Unter den Wochen: Material für das ganze Thema, Übriges und freie Stunden */
function themaUnten(){const k=S.k,th=S.f,x=DT.filter(d=>d.k===k&&d.th===th&&(d.x||!d.mo&&ganzTh(d))&&!benutzt(d.id)),xt=exSeit(k,'t:'+th),u=uebrig(k,th),ob=BX.ober(K(k)),nurB=BX.an(K(k)),wp=u.length&&!ob?anhang(k,th):null,l=leereTermine(k,th).filter(q=>q.d>=heute()),z=letzteVoll(k,th),ende1=z&&l.length&&l.every(q=>sk(q)>sk(z));
  return(x.length||xt.length?`<section class="un"><h2>Für das ganze Thema</h2><div class="uc">${x.map(d=>dchip(d.id)).join('')}${xt.map(d=>dchip(d.id,{mo:'t',feld:'ex'})).join('')}</div></section>`:'')
  +(u.length&&!nurB?`<section class="un auf1" id="uebrig"><h2>Noch nicht verteilt</h2><p>${ob?(blattZahl(u)===1?'1 Blatt hat':blattZahl(u)+' Blätter haben')+' noch keinen Tag.':`${blattZahl(u)===1?'1 Blatt passt':blattZahl(u)+' Blätter passen'} nicht mehr in den Zeitraum.`}${wp?.voll?' In diesem Schuljahr ist danach kein Platz mehr für sie.':wp?` ${wp.n===1?'Dafür kommt eine Stunde':`Dafür kommen ${wp.n} Stunden`} dazu: ${wp.Q.slice(0,6).map(q=>fmt(q.d,{weekday:'short',day:'numeric',month:'long'}).replace('.,','')).join(', ')+(wp.n>6?'':'.')}${wp.n>6?' und '+(wp.n-6)+' weitere.':''}${wp.naeh.length?` ${wp.naeh.length===1?`„${e(wp.naeh[0])}“ rückt`:'Die nächsten Themen rücken'} dann nach hinten.`:''}`:''}</p>${uebrigL(u)}<div class="bs">${wp?.n?`<button class="btn go" data-wplus>${ic('plus')}${wp.n===1?'Eine Stunde':wp.n+' Stunden'} anhängen</button>`:''}<button class="btn lite" data-uleer>Alle löschen</button></div></section>`:'')
  +(z&&l.length&&!nurB?`<section class="un"><h2>Stunden ohne Material</h2><p>${l.slice(0,8).map(q=>kurz(q.d)).join(', ')}${l.length>8?' und '+(l.length-8)+' weitere':''}</p>${ende1?`<div class="bs"><button class="btn lite" data-kurz>Weglassen, Thema endet am ${fmt(z.d,TM)}</button></div>`:''}</section>`:'')}
function fach(s,feld,leerT){const l=feld==='html'?(D_(s.html)?[s.html]:[]):vorn(s[feld]);
  return`<div class="fa" data-fach="${feld}" data-st="${e(s.id)}">${l.map(i=>dchip(i,{s:s.id,feld})).join('')}${feld==='html'&&!l.length&&htmlVon(s)?dchip(htmlVon(s).id,{mo:montag(s.d)})+'<span class="hi">gilt für die ganze Woche</span>':''}<button class="plus" data-dw="${feld}" data-st="${e(s.id)}">${ic('plus')}${l.length||feld==='html'&&htmlVon(s)?(feld==='html'?'Andere nur für diese Stunde':'Weitere'):leerT}</button>${feld==='html'&&!istV(s)&&htmlVon(s)&&!exVon(s).length?`<button class="plus" data-exn data-st="${e(s.id)}">${ic('plus')}Weitere HTML-Seite</button>`:''}</div>`}
const exFach=s=>{const w=exW(montag(s.d),s.th),v=istV(s);return`<div class="fa">${exVon(s).map(d=>{const g=d.ex||[];if(!v&&!g.some(z=>['s:'+s.id,w,'t:'+s.th].includes(z)))return`<div class="exz">${dchip(d.id)}<span class="hi">gehört zum Blatt</span></div>`;const o=v||g.includes('s:'+s.id)?{s:s.id}:{mo:g.includes(w)?montag(s.d):'t'};return'<div class="exz">'+dchip(d.id,{...o,feld:'ex'})+(o.s?'':`<span class="hi">gilt für ${o.mo==='t'?'das ganze Thema':'die ganze Woche'}</span>`)+'</div>'}).join('')}${v?'':`<button class="plus" data-exn data-st="${e(s.id)}">${ic('plus')}Weitere HTML-Seite</button>`}</div>`};
function pre(){
  if(!ready){$('#pre').innerHTML='<div id="hero"><div><h1>Einen Moment</h1><p>Deine Stunden werden geladen.</p></div></div>';return}
  if(S.k&&!K(S.k))S.k=S.f=S.sel=null;if(S.p==='alle')S.k=S.f=S.sel=null;else if(S.p&&!K(S.k))S.p=false;
  if(S.sel&&!ST.some(s=>s.id===S.sel))S.sel=null;
  if(S.f!=null&&!ordner(S.k).some(o=>o[0]===S.f))S.f=null;
  if(S.cal)return kalender();
  if(S.p==='anton'&&K(S.k))return antonSeite();
  const jz=!S.k&&!S.sel&&!S.p?jetztS():null,offenS=jz&&!jz.st?jz:null,n=offenS||S.p?null:wahl(),kk=K(S.k);let h,u='',b=svg('werk'),one='',start=false,oben='';
  if(n){const k=K(n.k);b=bild(n.k,n.th,n.st);start=!S.k&&!S.sel;
    h=`<p>${tag(n.d)}, ${e(n.z)} Uhr${vb(n)?', vorbei':''}</p>${titelZ(ueb(n.lek?n.lek+(n.lt?': '+n.lt:''):n.st),istV(n)?'':n.lek?stift(`data-lek="${e(n.id)}"`,n.lek+' ändern'):stift(`data-es="${e(n.id)}"`,'Stunde ändern'),istV(n)||n.lek?'':`<button class="tzk" data-erl="${e(n.id)}" aria-pressed="${!!n.erl}" aria-label="Erledigt" title="${n.erl?'Doch nicht erledigt':'Erledigt'}">${ic('ok')}</button>`)}<p>${e(kl(k.n))}${k.v?' (Vertretung)':n.th?', '+e(n.th):''}${n.erl?', erledigt':''}</p>${weiterVon(n)?`<p class="wei">Hier geht es weiter: ${e(weiterVon(n))}</p>`:''}${n.nz&&!start?`<p class="nz">${ic('pen')}<span>${e(n.nz)}</span></p>`:''}<div class="bs"><button class="btn go" data-run="${e(n.id)}">${ic('play')}Unterricht starten</button>${istV(n)?`<button class="btn lite" data-vweg="${e(n.id)}">Vertretung löschen</button>`:n.lek?`<button class="btn lite" data-log="${e(n.id)}">${infoN(n)} zeigen</button>${istOber(k)?`<button class="btn lite" data-mx="kinfo" data-i="${e(n.id)}">Nachricht für itslearning</button>`:''}<button class="btn lite" data-fehl="${e(n.id)}">Ich fehle</button>`:`<button class="btn lite" data-mx="st" data-i="${e(n.id)}">${ic('mehr')}Mehr</button>`}</div>`;
    const sch=steps(n).map(q=>q[0]),zl=(name,innen,i=sch.indexOf(name))=>`<div class="ab2"><i class="tl" style="${tn(k)}">${i<0?name==='Zusätzlich'?ic('web'):'':i+1}</i><div><strong>${name}</strong>${innen}</div>${i<0?'':`<button class="ico" data-run="${e(n.id)}" data-at="${i}" aria-label="Ab ${name} starten" title="Ab hier starten">${ic('play')}</button>`}</div>`;
    u=`<section><h2>Ablauf</h2>${zl('Begrüßung',`<span>Klasse, Thema und Materialien${n.m?': '+e(n.m):''}${haVon(n)?'. Hausaufgabe: '+e(haVon(n)):''}</span>`)}${n.lek?zl(n.lek,`<span>${n.lt?e(n.lt)+', ':''}${e(n.min||45)} Minuten</span>`)+'</section>':zl('Einstieg',fach(n,'html','HTML-Seite wählen'))+(exVon(n).length?zl('Zusätzlich',exFach(n)):'')+zl('Arbeitsblatt',(n.ab.length?`<span>${e(n.min||15)} Minuten</span>`:'')+fach(n,'ab','Arbeitsblatt wählen'))+zl('Sicherung',(n.loe.length?'':'<span>Tafel oder Lösung</span>')+fach(n,'loe','Lösung wählen'))+zl('Stundenende',`<span>${[n.auf?.g&&'Gemacht: '+e(MX.gemacht(n)),n.hn&&'Hausaufgabe: '+e(n.hn),n.wn&&'Weiter mit: '+e(n.wn)].filter(Boolean).join('. ')||'Hausaufgabe und wo es weitergeht'}</span><button class="plus" data-se="${e(n.id)}">${ic('pen')}${n.hn||n.wn||n.auf?'Ändern':'Eintragen'}</button>`)+'</section>'}`;
    if(!S.k){const zk=zeigK(),l=ST.filter(s=>!vb(s)&&(istV(s)||zk.some(k=>k.id===s.k))&&s!==n).sort(by).slice(0,6);u+=`<section><h2>Danach</h2>${l.map(s=>zeile(s,1)).join('')||'<p class="empty">Weitere Stunden stehen hier, sobald du sie einträgst.</p>'}</section>`}else one=' one'}
  else if(S.p==='alle'){oben=jahrW();one=' one';h=jahrKopf();u=jahrAlle()}
  else if(kk&&S.p&&!plan(kk)){oben=jahrW();h=`<p>Jahresplan</p><h1>${e(kl(kk.n))}</h1><p>Hier gibt es noch keinen Jahresplan. Beim Anlegen stehen die Ferien schon drin${eigene(kk).length?', deine Themen auch':''}.</p><div class="bs"><button class="btn go" data-planneu>${ic('plus')}Jahresplan anlegen</button></div>`}
  else if(kk&&S.p){oben=jahrW();const p=plan(kk),l=eintr(kk),t=heute(),w=dran(kk),fehlt=l.filter(q=>q.a==='th'&&!TH.some(x=>x.k===S.k&&passt(x,q)));b=w?svg(rate(w.q[0].n)):b;one=' one';
    h=`<p>Jahresplan ${e(p.jahr)}, ${e(kl(kk.n))}</p>${ueb(w?w.q.map(q=>q.n).join(' oder '):l.some(q=>q.a==='th')?'Alle Themen geschafft':'Noch keine Themen')}<p>${w?`${w.jetzt?'Jetzt dran, bis '+fmt(w.q[0].bis,{day:'numeric',month:'long'}):'Als Nächstes, ab '+fmt(w.q[0].von,{day:'numeric',month:'long'})}${lekT(w.q[0])}`:''}</p><div class="bs">${fehlt.length?`<button class="btn go" data-pall>${ic('fold')}${fehlt.length===1?'Fehlenden Ordner':'Alle '+fehlt.length+' Ordner'} anlegen</button>`:''}<button class="btn ${fehlt.length?'lite':'go'}" data-pneu>${fehlt.length?'':ic('plus')}Eintrag hinzufügen</button></div>`;
    const nx=w&&!w.jetzt?w.q[0].von:'',pB=q=>q.fest?'':q.eigen?`<button class="ico" data-et="${e(q.n)}" aria-label="${e(q.n)} ändern" title="Ändern">${ic('pen')}</button>`:`<button class="ico" data-pe="${e(q.id)}" aria-label="${e(q.n)} ändern" title="Ändern">${ic('pen')}</button>`;
    u=`<section>${p.niv.length?`<div class="nvw"><span>Niveau:</span>${[...p.niv,'Beide'].map((x,i)=>`<button data-nv="${i}" aria-pressed="${(kk.niv??1)===i}">${e(x)}</button>`).join('')}</div>`:''}${l.map(q=>{const nun=q.von<=t&&t<=q.bis,z=`<div>${spanne(q.von,q.bis)}</div>`;
      if(q.a!=='th')return`<div class="pl kl ${q.a} ${nun?'nun':''}" style="${tn(kk)}">${z}<div>${q.a==='p'?`<strong>${e(q.n)}</strong>`:e(q.n)}${nun?' <b class="bdg">Heute</b>':''}</div><div class="re">${pB(q)}</div></div>`;
      const f=TH.find(x=>x.k===S.k&&passt(x,q))?.n;return`<div class="pl ${nun?'nun':q.bis<t?'alt':''}" style="${tn(kk)}">${z}<div><strong>${e(q.n)}</strong>${nun?' <b class="bdg">Jetzt dran</b>':q.bis<t?' <b class="bdg d">Vorbei</b>':q.von===nx?' <b class="bdg">Als Nächstes</b>':''}<span class="i">${[woch(q.wo),q.lek&&'LEK: '+q.lek,q.info,q.niv!=null&&p.niv[q.niv]].filter(Boolean).map(e).join(', ')}</span></div><div class="re">${f!=null?`<button class="btn lite" data-of="${e(f)}">Öffnen</button>`:`<button class="btn lite" data-pa="${e(q.id)}" aria-label="Ordner ${e(q.n)} anlegen">Anlegen</button>`}${pB(q)}</div></div>`}).join('')}<p class="empty" style="margin-top:18px">Jahresplan, Stand ${e(p.stand)}</p></section>`}
  else if(kk&&S.f!=null){const l=ordner(S.k).find(o=>o[0]===S.f)[1],w=naechste(l),td=tdoc(S.k,S.f)||{},wo=wochen(S.k,S.f);b=bild(S.k,S.f);one=' one';
    h=`<p>${e(kl(kk.n))}</p>${titelZ(ueb(S.f),stift(`data-et="${e(S.f)}"`,'Thema ändern'))}<p>${[td.von&&spanne(td.von,td.bis||td.von),BX.an(kk)?BX.zahl(S.k,S.f):wo.length&&woch(wo.length),l.length&&anz(l.length)].filter(Boolean).join(', ')}${lekT(td)}${td.info?'<br>'+e(td.info):''}</p><div class="bs">${w?`<button class="btn go" data-run="${e(w.id)}">${ic('play')}Nächste Stunde starten</button>`:`<button class="btn go" data-ns>${ic('plus')}Neue Stunde</button>`}<button class="btn lite" data-neulek>${kaN(kk)} oder Test</button><button class="btn lite" data-mx="th" data-i="${e(S.f)}">${ic('mehr')}Mehr</button></div>`;
    u=`<section>${hatZeiten(kk)?'':`<div class="tipp"><span>Trage einmal ein, wann du die ${e(kl(kk.n))} hast. Dann legt der Planer alle Stunden einer Woche auf einmal an.</span><div class="bs"><button class="btn" data-sp>Stundenplan einlesen</button><button class="btn lite" data-ek>Zeiten eintragen</button></div></div>`}<div id="gross"><div>${BX.an(kk)?'<h2>Dateien hochladen</h2><p>Arbeitsblätter, Lösungen und HTML-Seiten, als Dateien, Ordner oder ZIP. Danach verteilst du die Tage.</p>':'<h2>Alle Dateien auf einmal</h2><p>PDF und HTML zusammen, als Dateien, Ordner oder ZIP. Du siehst zuerst, was in welche Stunde kommt.</p>'}</div><div class="bs"><button class="btn go" data-tup>${ic('hoch')}Dateien wählen</button><button class="btn lite" data-tord>${ic('fold')}Ordner</button></div></div>${BX.an(kk)?BX.liste(S.k,S.f):`<div class="bxh"><h2>Wochen</h2>${BX.ober(kk)?'<button class="btn lite" data-bx="ansicht">Blätter zeigen</button>':''}</div>${wo.length?`<div class="wos">${wochenListe(wo)}</div>`:'<p class="empty">Gib dem Thema mit dem Stift neben dem Titel einen Zeitraum oder lege eine Stunde an. Dann erscheinen hier die Wochen.</p>'}`}</section>${themaUnten()}`}
  else if(kk){const o=ordner(S.k),fr=ST.filter(s=>s.k===S.k&&!s.th).sort(by),w=naechste(ST.filter(s=>s.k===S.k).sort(by)),wd=dran(kk);b=w?bild(S.k,w.th,w.st):wd?svg(rate(wd.q[0].n)):o.length?bild(S.k,o.at(-1)[0]):svg(rate(kk.f));
    h=`<p>${e(kk.f)}</p>${titelZ(`<h1>${e(kl(kk.n))}</h1>`,stift('data-ek','Klasse ändern'))}<p>${w?`Nächste Stunde: ${kurz(w.d)}, ${e(w.st)}`:wd?`${wd.jetzt?'Jetzt dran':'Ab '+fmt(wd.q[0].von,{day:'numeric',month:'long'})}: ${wd.q.map(q=>e(q.n)).join(' oder ')}`:o.length?'Keine kommende Stunde geplant':'Lege zuerst ein Thema an. Darin planst du dann die Stunden.'}</p><div class="bs">${w?`<button class="btn go" data-run="${e(w.id)}">${ic('play')}Nächste Stunde starten</button>`:o.length?`<button class="btn go" data-ns>${ic('plus')}Neue Stunde</button>`:plan(kk)?`<button class="btn go" data-pn>${ic('cal')}Jahresplan öffnen</button>`:`<button class="btn go" data-nt>${ic('plus')}Neues Thema</button>`}<button class="btn lite" data-anton>ANTON</button><button class="btn lite" data-neulek>${kaN(kk)} oder Test</button><button class="btn lite" data-mx="kl">${ic('mehr')}Mehr</button></div>`;
    one=' one';const wq=n=>!!wd?.q.some(q=>passt(tdoc(S.k,n),q));
    u=`<section><h2>Themen</h2><div class="ofs">${o.map(([f,l])=>{const x=naechste(l);return`<button class="of" data-of="${e(f)}"><span>${bild(S.k,f)}${wq(f)?`<b class="bdg">${wd.jetzt?'Jetzt dran':'Als Nächstes'}</b>`:frueher(S.k,[f,l])?'<b class="bdg d">Vorbei</b>':''}</span><strong>${e(f)}</strong><small>${tdoc(S.k,f)?.von?spanne(tdoc(S.k,f).von,tdoc(S.k,f).bis||tdoc(S.k,f).von)+'<br>':''}${l.length?anz(l.length)+(x?', '+kurz(x.d):', vorbei'):'Noch leer'}</small></button>`}).join('')}<button class="of ne" data-nt><span>${ic('plus')}</span><strong>Neues Thema</strong></button></div>${fr.length?`<h2 style="margin-top:36px">Ohne Thema</h2>${fr.map(s=>zeile(s)).join('')}`:''}</section>`}
  else if(KL.length){h=heuteText(offenS);start=true}
  else{start=true;h='<div><h2>Fang mit einer Klasse an</h2><p>In der Klasse legst du Themen an und darin deine Stunden.</p><div class="bs"><button class="btn go" data-nk>Klasse anlegen</button></div></div>'}
  const P0=$('#pre'),y0=P0.scrollTop;
  if(start&&n)h=h.replace(/<(\/?)h1/g,"<$1h2").replace('<div class="bs">','</div><div class="bs">').replace(/^/,"<div>");if(start&&KL.length)u=erinnerung()+klassenKarten()+u;
  P0.innerHTML=`${start?kopfStart(h):`<div id="hero">${oben}<div>${h}</div>${b}</div>`}${u?`<div class="unt${one}">${u}</div>`:''}${start&&logo()?`<footer class="schule">${logoB()}</footer>`:''}`;
  P0.scrollTop=y0;
}

/* ---------- ANTON: eigenes Modul, wird erst geladen, wenn man es öffnet ---------- */
let AN=null;
const antonHole=async()=>{if(!AN){const m=await import('./anton.js?v=1f761ce9');m.start({e,ic,K,kl,kz,fmt,plus,montag,heute,spanne,schulfrei,say,zweimal,lokal:speicher.lokal,fremd:speicher.fremd,klassen:()=>sortK(),stunden:k=>ST.filter(s=>s.k===k&&!s.lek).sort(by).map(s=>({d:s.d,th:s.th||'',t:/^stunde \d+$/i.test(s.st)&&s.ab?.length?s.ab.map(D_).filter(Boolean).map(d=>d.n.replace(/\.[a-z]+$/i,'')).join(' '):s.st})),thema:(k,mo)=>[0,1,2,3,4].map(i=>themaAm(k.id,plus(mo,i))).find(Boolean)||(plan(k)?eintr(k):[]).find(q=>q.a==='th'&&q.von<=plus(mo,4)&&mo<=q.bis)?.n||'',merke:(k,av)=>{const r=save('klassen',k.id,{...pur(k),av});view();return r},noten:(k,y)=>eintr(k).filter(q=>/noteneintrag|notenschluss/i.test(q.n)&&q.von>=y+1+'-01-01'&&q.von<y+1+'-03-01').map(q=>q.bis||q.von).sort().at(-1),winter:y=>BF.find(q=>q.n==='Winterferien'&&q.von.startsWith(y+1+'-'))?.von});AN=m}return AN};
function antonSeite(){const P0=$('#pre'),y=P0.scrollTop;if(!$('#anton'))P0.innerHTML='<div id="anton"></div>';if(AN){AN.zeig($('#anton'),K(S.k));P0.scrollTop=y}
  else antonHole().then(()=>{if(S.p==='anton'&&S.v!=='run')view()}).catch(()=>{const q=$('#anton');if(q)q.innerHTML='<div class="an"><h1>ANTON</h1><p class="ut">Dafür braucht der Planer einmal Internet.</p></div>'})}

/* ---------- Links: die Leiste ---------- */
function side(){
  const auf=offen(),b=$('#side'),y=b.scrollTop,y1=$('#side .ro')?.scrollTop||0;b.className=auf?'':S.v==='run'?'slim lauf':'slim';$('#scrim').hidden=!(mob.matches&&dr);$('#main').inert=mob.matches&&dr;
  b.innerHTML=S.v==='run'?(auf?runVoll():runSlim()):(auf?planVoll():planSlim());b.scrollTop=y;if($('#side .ro'))$('#side .ro').scrollTop=y1;if(S.v==='run')$('#side [aria-current]')?.scrollIntoView({block:'nearest'});clk();
  S.v==='run'&&x0?MX.imLauf(steps(x0)[S.step][0]):MX.aus();
}
const bM=`<button data-rail aria-label="Leiste aufklappen" title="Leiste aufklappen (M)">${ic('menu')}</button>`,bZ=`<button data-rail aria-label="Leiste einklappen" title="Leiste einklappen (M)" style="padding:0 11px">${ic('left')}</button>`;
/* Der Würfel: ein Tipp zieht sofort einen Namen. Nur während einer Klassenarbeit fehlt er. */
const wurfB=(n,k)=>n===x0.lek?'':`<button ${k} data-mx="wurf" aria-label="Zufallsname ziehen" title="Zufallsname">${ic('wuerfel')}</button>`;
const exS='<button class="exk" data-dsb aria-label="DSB öffnen" title="DSB">DSB</button><button class="exk" data-its aria-label="itslearning öffnen" title="itslearning">its</button><button class="exk" data-bolle aria-label="Bolle öffnen" title="Bolle">Bolle</button>';
function planSlim(){return bM+`<button data-home aria-label="Übersicht" ${S.k||S.cal||S.p==='alle'?'':'aria-current="page"'}>${ic('house')}</button><button data-kal aria-label="Kalender" title="Kalender" ${S.cal?'aria-current="page"':''}>${ic('cal')}</button><button data-jp aria-label="Jahresplan" title="Jahresplan" ${S.p===true||S.p==='alle'?'aria-current="page"':''}>${ic('jahr')}</button><hr>`+zeigK().map(k=>`<button class="chip tl" style="${tn(k)}" data-kl="${e(k.id)}" aria-label="${e(kl(k.n))}" ${S.k===k.id&&S.p!==true?'aria-current="true"':''}>${e(kz(k.n))}</button>`).join('')+(nurK()?`<button data-alle aria-label="${e(alleT())}" title="${e(alleT())}">${ic(S.alle?'zu':'auge')}</button>`:'')+(nurK()&&!S.alle?'':`<button data-nk aria-label="Klasse anlegen">${ic('plus')}</button>`)+`<div class="end1 fest">${exS}<button data-einst aria-label="Einstellungen" title="Einstellungen">${ic('rad')}</button></div>`}
function planVoll(){
  const z=s=>`<button data-sel="${e(s.id)}" ${S.sel===s.id?'aria-current="true"':''}><small>${vb(s)?ic('ok'):''}${kurz(s.d)}, ${e(s.z)}</small>${e(s.st)}</button>`;
  return`${logoB()}<header><b>Unterrichtsplaner</b>${bZ}</header><button class="nv" data-home ${S.k||S.cal||S.p==='alle'?'':'aria-current="page"'}>${ic('house')}Übersicht</button><button class="nv" data-kal ${S.cal?'aria-current="page"':''}>${ic('cal')}Kalender</button><button class="nv" data-jp ${S.p===true||S.p==='alle'?'aria-current="page"':''}>${ic('jahr')}Jahresplan</button><h2>Klassen</h2>`+zeigK().map(k=>{const o=S.k===k.id&&S.p!==true;let q=`<button class="nv kb" data-kl="${e(k.id)}" aria-expanded="${o}" ${o&&S.f==null&&!S.sel&&(!S.p||S.p==='anton')?'aria-current="true"':''}><i class="chip tl" style="${tn(k)}">${e(kz(k.n))}</i>${e(k.f)}${k.bsp?' (Beispiel)':''}${ic('right')}</button>`;
    if(o)q+=`<div class="sub">${((o,w)=>o.map(([f,l])=>{const a=S.f===f&&!S.p;return`<div class="fo"><button data-of="${e(f)}" aria-expanded="${a}" ${a&&!S.sel?'aria-current="true"':''}>${ic(frueher(k.id,[f,l])?'ok':'fold')}<span>${e(f)}${w?.q.some(q=>passt(tdoc(k.id,f),q))?'<b class="pt" title="'+(w.jetzt?'Jetzt dran':'Als Nächstes')+'"></b>':''}</span></button><button class="pe" data-et="${e(f)}" aria-label="Thema ${e(f)} ändern">${ic('pen')}</button></div>${a?`<div class="in">${BX.an(k)?BX.leiste(k.id,f):wochen(k.id,f).filter(w=>w.st.length).map(w=>`<p>Woche ${w.n}</p>`+w.st.map(z).join('')).join('')}<button class="a" data-ns>${ic('plus')}Neue Stunde</button></div>`:''}`}).join(''))(ordner(k.id),dran(k))}${ST.filter(s=>s.k===k.id&&!s.th).sort(by).map(z).join('')}<button class="a" data-nt>${ic('plus')}Neues Thema</button></div>`;
    return q}).join('')+(nurK()?`<button class="nv" data-alle style="color:var(--acc)">${ic(S.alle?'zu':'auge')}${e(alleT())}</button>`:'')+(nurK()&&!S.alle?'':`<button class="nv" data-nk style="color:var(--acc)">${ic('plus')}Klasse anlegen</button>`)+`<footer class="fest"><button class="nv" data-dsb>${ic('board')}DSB</button><button class="nv" data-its>${ic('brief')}itslearning</button><button class="nv" data-bolle>${ic('tuer')}Bolle</button><button class="nv" data-einst>${ic('rad')}${speicher.cloud?(verb==='ok'?'Einstellungen':'Kein Internet'):'Testbetrieb'}</button></footer>`;
}
const PEN=[['#1d2025','Schwarz'],['#0070c0','Blau'],['#d11','Rot']],pens=()=>PEN.map(p=>`<button data-pen="${p[0]}" aria-pressed="${pen===p[0]}" aria-label="${p[1]}"><span class="dot" style="background:${p[0]}"></span></button>`).join('');
const go2=(n,m)=>`<button data-go="-1" ${n?'':'disabled'} aria-label="Schritt zurück">${ic('up')}</button><button data-go="1" ${n<m-1?'':'disabled'} aria-label="Nächster Schritt">${ic('down')}</button>`;
const zoomB=()=>aktiv()?.s?'<div class="tb"><button data-z="-1" aria-label="Kleiner">−</button><button data-z="1" aria-label="Größer">+</button><button data-z="0">Breite</button><button data-z="s">Seite</button></div>':'';
const wahlB=(art,l)=>l.length>1?`<div class="tb wb">${l.map(i=>`<button data-blatt="${e(i)}" data-art="${art}" aria-pressed="${offenBl(art)?.dataset.id===i}">${e(kurzName(D_(i)))}</button>`).join('')}</div>`:'';
function werk(name){
  if(name==='Einstieg')return'<div class="tools"><div class="tb"><button data-vorn>Seite von vorne</button></div></div>'+(tick?'<div class="tools"><div class="clock" data-clk></div></div>':'');
  if(name===x0.lek)return`<div class="tools"><div class="clock" data-clk role="timer"></div><div class="tb"><button data-t="go" data-tgo></button><button data-t="re">Neu</button></div><div class="tb mi">${minB([-5,-1,1,5])}</div></div>`;
  if(name==='Arbeitsblatt')return`<div class="tools"><div class="clock" data-clk role="timer"></div><div class="tb"><button data-t="go" data-tgo></button><button data-t="re">Neu</button></div><div class="tb mi">${minB([-5,-1,1,5])}</div>${tfB()}${tfM()==='t'?'':wahlB('ab',x0.ab)+zoomB()}</div>`;
  if(name==='Sicherung')return`<div class="tools">${tfB()}${tfM()==='t'||$('#deck')?'':wahlB('loe',x0.loe)+zoomB()}</div>`;
  return tick?'<div class="tools"><div class="clock" data-clk></div></div>':'';
}
function runVoll(){const x=x0,s=steps(x),n=S.step,L=S.last;
  return`<header><button class="txt" data-end style="padding:0 10px 0 4px">${ic('left')}Beenden</button>${bZ}</header><div class="les"><b>${e(kursN(K(x.k),x.kn))}</b>${e(x.st)}</div>${s.map((a,i)=>`<button class="st" data-step="${i}" ${i===n?'aria-current="step"':''}><i>${i+1}</i>${a[0]}</button>${i===n?werk(a[0]):''}`).join('')}${exV()}<footer>${logNah()?`<button class="nv" data-log="${e(logNah().id)}">${ic('notiz')}${infoN(logNah())}</button>`:''}${MX.geht(s[n][0])?`<button class="nv" data-mx="fly">${ic('p3')}Arbeitsform</button>`:''}<button class="nv" data-last ${L==null?'disabled':''}>${ic('swap')}${L==null?'Zuletzt gezeigt':'Zu: '+s[L][0]}</button>${vollGeht()?`<button class="nv" data-full>${ic(imVoll()?'klein':'full')}${imVoll()?'Vollbild beenden':'Vollbild'}</button>`:''}</footer><div class="fest"><div class="tb">${wurfB(s[n][0],'class="wf"')}<button data-dsb>DSB</button></div><div class="tb"><button data-its>itslearning</button><button data-bolle>Bolle</button></div><div class="tb">${go2(n,s.length)}</div></div>`}
function runSlim(){const s=steps(x0),n=S.step,a=s[n][0],tK=`<button class="tk" data-tfm aria-pressed="${!!tfM()}" aria-label="Tafel${tfM()?' schließen':''}" title="Tafel${tfM()?' schließen':''} (Steuerung und T oder großes T)">${ic('board')}</button>`,zS=aktiv()?'<button data-z="1" aria-label="Größer"><b>+</b></button><button data-z="-1" aria-label="Kleiner"><b>−</b></button>':'';
  const lv=(art,l)=>l.length>1?l.map((i,m)=>`<button class="lv" data-blatt="${e(i)}" data-art="${art}" aria-pressed="${offenBl(art)?.dataset.id===i}" title="${e(dn(D_(i)))}">${e(nv(D_(i))||'Bl. '+(m+1))}</button>`).join(''):'';
  const L='<div class="ro">'+bM+`<button data-end aria-label="Stunde beenden" title="Stunde beenden">${ic('x')}</button>${vollB()}${logNah()?`<button data-log="${e(logNah().id)}" aria-label="${infoN(logNah())} zeigen" title="${infoN(logNah())} zeigen">${ic('notiz')}</button>`:''}<hr>`+s.map((q,i)=>`<button class="s" data-step="${i}" aria-label="${q[0]}" title="${q[0]}" ${i===n?'aria-current="step"':''}>${i+1}</button>`).join('')+'<hr>'+(a===x0.lek?`<button class="clock" data-t="go" data-clk aria-label="Timer starten oder anhalten"></button>${minB([5,-5])}`:a==='Arbeitsblatt'?`<button class="clock" data-t="go" data-clk aria-label="Timer starten oder anhalten"></button>${minB([1,-1])}<hr>${tK}${tfM()==='t'?'':lv('ab',x0.ab)+zS}`:a==='Sicherung'?tK+(tfM()==='t'?'':($('#deck')?'':lv('loe',x0.loe))+zS):tick?'<div class="clock" data-clk style="display:grid;place-items:center"></div>':'')+`</div><div class="ru">${MX.geht(a)?`<button data-mx="fly" aria-label="Arbeitsform" title="Arbeitsform">${ic('p3')}</button>`:''}${exB()}${wurfB(a,'class="wf"')}${exS}<button data-last ${S.last==null?'disabled':''} aria-label="Zum zuletzt gezeigten Schritt" title="Zuletzt gezeigt">${ic('swap')}</button>${go2(n,s.length)}</div>`;const z=t=>t.split('<button').length-1,h=L.indexOf('<hr>',L.indexOf('<hr>')+4),hier=z(L.slice(h,L.indexOf('<div class="ru">')));/* in jedem Schritt gleich hoch, damit die Zahlen beim Blättern nicht wandern */$('#side').style.setProperty('--n',z(L)-MX.geht(a)+MX.formKnopf(a)-hier+Math.max(hier,x0.ab.length?6+(x0.ab.length>1?x0.ab.length:0):0));return L}


/* Vollbild: das iPhone kann es im Browser nicht, dort fehlt der Knopf */
const imVoll=()=>document.fullscreenElement||document.webkitFullscreenElement||null,vollGeht=()=>!!(document.documentElement.requestFullscreen||document.documentElement.webkitRequestFullscreen),vollAus=()=>{const r=(document.exitFullscreen||document.webkitExitFullscreen)?.call(document);r?.catch?.(()=>{})},vollAn=()=>{const h=document.documentElement,r=(h.requestFullscreen||h.webkitRequestFullscreen)?.call(h);r?.catch?.(()=>{})},vollB=()=>vollGeht()?`<button data-full aria-label="${imVoll()?'Vollbild beenden':'Vollbild'}" title="${imVoll()?'Vollbild beenden':'Vollbild'}">${ic(imVoll()?'klein':'full')}</button>`:'';
['fullscreenchange','webkitfullscreenchange'].forEach(n=>document.addEventListener(n,()=>{if(S.v==='run')side()}));

/* ---------- Dialoge ---------- */
const FK={n:'k-n',f:'k-f',m:'k-m'},FS={min:'s-min',st:'s-st',d:'s-d',z:'s-z',m:'s-m',ha:'s-ha'};
let D=null;const col=()=>+($('#k-c input:checked')?.value??0);
const put=(F,o)=>{for(const i in F)$('#'+F[i]).value=o[i]??''},take=F=>Object.fromEntries(Object.entries(F).map(([a,b])=>[a,$('#'+b).value.trim()]));
const arm=(b,t)=>{b.textContent='Löschen';b.dataset.t=t;delete b.dataset.sure};
function dlg(typ,id,vals){
  const mo=vals?.nurMo;if(mo)vals=null;D={typ,id,kopie:vals?.kopie&&vals};
  if(typ==='k'){const k=K(id);$('#dkt').textContent=k?'Klasse ändern':'Klasse anlegen';put(FK,vals||k||{f:'Mathematik',m:'Heft und Hefter, Stifte, Taschenrechner'});
    const w=vals?.c??(k?TN.findIndex(q=>tn(k).endsWith(q)):[0,1,2,3,4,5].find(i=>!KL.some(q=>tn(q).endsWith(TN[i])))??KL.length%6);zeitFelder(vals||k);$('#k-c').innerHTML=TN.map((q,i)=>`<label><input type="radio" name="farbe" id="k-c${i}" value="${i}" aria-label="${FN[i]}" ${i===w?'checked':''}><span style="--t:${q}"></span></label>`).join('');
    const n=ST.filter(s=>s.k===id).length;$('#k-arch').hidden=!k;$('#k-del').hidden=!k;arm($('#k-del'),n||DT.some(d=>d.k===id)?`Mit ${anz(n)} und allen Dateien löschen`:'Ja, löschen');$('#dk').showModal()}
  else if(typ==='m'){const t=id!=null,b=vals?.b??tdoc(S.k,id)?.b??'',n=ST.filter(s=>s.k===S.k&&s.th===id).length;$('#dmt').textContent=t?'Thema ändern':'Neues Thema in der '+kl(K(S.k).n);$('#m-n').value=vals?.n??id??'';{const q=vals||tdoc(S.k,id)||{};$('#m-v').value=q.von||'';$('#m-e').value=q.bis||'';$('#m-l').value=q.lek||'';nixFelder(K(S.k),q)}
    $('#m-b').innerHTML=[['','Passend zum Namen']].concat(Object.entries(BI).map(([a,q])=>[a,q[0]])).map(([a,q],i)=>`<label><input type="radio" name="bild" id="m-b${i}" value="${a}" ${a===b?'checked':''}><span>${a?svg(a):'<b>Auto</b>'}</span>${q}</label>`).join('');
    $('#m-del').hidden=!t;arm($('#m-del'),n||DT.some(d=>d.k===S.k&&d.th===id)?`Mit ${anz(n)} und allen Dateien löschen`:'Ja, löschen');$('#dm').showModal()}
  else{const s=ST.find(q=>q.id===id),k=vals?.k||s?.k||S.k,l=ST.filter(q=>q.k===k).sort(by),p=l.at(-1);$('#dst').textContent=s?'Stunde ändern':vals?.kopie?'Stunde kopieren':'Neue Stunde';
    $('#s-k').innerHTML=sortK().map(q=>`<option value="${e(q.id)}" ${q.id===k?'selected':''}>${e(q.n)}</option>`).join('');
    const td=tdoc(k,S.f),lf=l.filter(q=>q.th===S.f).at(-1),d0=mo?schultag(K(k),mo):schultag(K(k),td?.von&&td.bis&&td.bis<heute()?lf?.d||td.von:td?.von>heute()?td.von:heute());thFrei=!vals&&!s&&S.f==null;fuell(k,vals?vals.th:s?s.th:S.f??themaAm(k,d0));if(vals?.tn){$('#s-th').value='+';$('#s-tn').value=vals.tn;$('#s-nb').hidden=false}
    put(FS,vals||s||{d:d0,z:slots(K(k),d0).find(x=>!ST.some(q=>q.k===k&&q.d===d0&&q.z===x[0]))?.[0]||p?.z||'08:00',m:K(k).m});hinweis();if(!$('#s-min').value)$('#s-min').value=15;$('#s-del').hidden=!s;arm($('#s-del'),'Ja, löschen');$('#ds').showModal()}
}
let thFrei=false;
const themaAm=(k,d)=>TH.find(t=>t.k===k&&t.von&&t.von<=d&&d<=(t.bis||t.von))?.n??'';
function hinweis(){const d=$('#s-d').value,k=K($('#s-k').value),h=$('#s-hi');if(!d||!k){h.hidden=true;return}const l=[...new Set([freiG(k,d),...amTag(k,d).filter(q=>q.a!=='th').map(q=>q.n)])].filter(Boolean),w=DD(d).getDay();if(w%6===0)l.unshift(w?'Samstag':'Sonntag');h.hidden=!l.length;h.textContent='An diesem Tag: '+l.join(', ')}
$('#s-d').onchange=()=>{if(thFrei)fuell($('#s-k').value,themaAm($('#s-k').value,$('#s-d').value));hinweis()};
function fuell(k,th){const o=ordner(k).map(q=>q[0]);if(th&&!o.includes(th))o.push(th);$('#s-th').innerHTML=o.map(q=>`<option value="=${e(q)}" ${q===th?'selected':''}>${e(q)}</option>`).join('')+`<option value="" ${th?'':'selected'}>Ohne Thema</option><option value="+">Neues Thema …</option>`;$('#s-tn').value='';$('#s-nb').hidden=true}
$('#s-k').onchange=()=>{const k=$('#s-k').value;fuell(k,themaAm(k,$('#s-d').value));thFrei=true;hinweis()};
$('#s-th').onchange=()=>{thFrei=false;const n=$('#s-th').value==='+';$('#s-nb').hidden=!n;if(n)$('#s-tn').focus()};
const nimmS=()=>{const w=$('#s-th').value;return{k:$('#s-k').value,th:w==='+'?$('#s-tn').value.trim():w.slice(1),...take(FS)}},nimm=()=>D.typ==='k'?{...take(FK),c:col(),zp:zpNeu(K(D.id),ztAus())}:D.typ==='m'?{n:$('#m-n').value.trim(),b:$('#m-b input:checked')?.value??'',von:$('#m-v').value,bis:$('#m-e').value,lek:$('#m-l').value.trim()}:{...nimmS(),tn:$('#s-th').value==='+'?$('#s-tn').value:''};
$('#fm').onsubmit=async()=>{const alt=D.id,doc=alt!=null&&tdoc(S.k,alt),v={p:doc?.p||'',wo:doc?.wo||0,info:doc?.info||'',k:S.k,...nimm()};D=null;if(!v.n)return;
  const id=doc?.id||tdoc(v.k,v.n)?.id||nid(),l=[{art:'themen',id,daten:v}];
  if(alt!=null&&alt!==v.n)for(const[a,L]of[['stunden',ST],['wochen',WC],['dateien',DT]])for(const s of L)if(s.k===v.k&&s.th===alt)l.push({art:a,id:s.id,daten:{...exUm(pur(s),alt,v.n),th:v.n}});
  if(alt!=null&&alt!==v.n)for(const d of DT)if(d.k===v.k&&d.th!==alt&&d.ex?.some(z=>z[0]!=='s'&&exOrt(z)===alt))l.push({art:'dateien',id:d.id,daten:exUm(pur(d),alt,v.n)});
  const T=satz(),nix=[...nixRest,...nixAus()];for(const q of l)T.setz(q.art,q.id,q.daten);const n=rausplanen(T,K(v.k),nix);S.p=false;S.f=v.n;S.sel=null;T.fertig(n?`Gespeichert. ${n===1?'1 Stunde ist':n+' Stunden sind'} weitergerückt.${laenger(v.k,v.n)}`:'')};
/* Alles, was zu einem Thema oder zu einer Klasse gehört, in einem Zug heraus */
const raeumen=(k,th)=>{const T=satz(),l=x=>x.k===k&&(th==null||x.th===th);if(th==null){T.weg('klassen',k);if(PL.some(p=>p.id==='k:'+k))T.weg('plan','k:'+k)}
  for(const[a,L]of[['themen',TH.filter(t=>t.k===k&&(th==null||t.n===th))],['dateien',DT.filter(l)],['wochen',WC.filter(l)],['stunden',ST.filter(l)]])for(const x of[...L]){
      if(a==='dateien'){const zo=th==null?[]:(x.ex||[]).filter(z=>z[0]==='s'?ST.some(s=>'s:'+s.id===z&&!l(s)):exOrt(z)!==th&&exLebt(x,z));if(zo.length){T.setz('dateien',x.id,{...pur(x),ex:zo,mo:'',th:zo[0][0]==='s'?ST.find(s=>'s:'+s.id===zo[0]).th||'':exOrt(zo[0])});continue}
        const q=[...ST,...WC].find(s=>!l(s)&&(s.html===x.id||s.ab?.includes(x.id)||s.loe?.includes(x.id)));
        if(q&&q.k===k){T.setz('dateien',x.id,{...pur(x),th:q.th||'',mo:''});continue}
        if(q)for(const s of ST.filter(s=>!l(s)&&(s.html===x.id||s.ab.includes(x.id)||s.loe.includes(x.id))))T.setz('stunden',s.id,{...pur(s),html:s.html===x.id?'':s.html,ab:s.ab.filter(i=>i!==x.id),loe:s.loe.filter(i=>i!==x.id)})}
      T.weg(a,x.id)}return T};
function klasseWeg(id){const n=kl(kz(K(id).n)),T=raeumen(id);S.k=S.f=S.sel=null;S.p=false;T.fertig(`Die ${n} ist im Papierkorb.`,T.korb(n))}
async function anlegen(ids){const k=S.k;for(const i of ids){const q=plan(K(k)).e.find(z=>z.id===i),n=nameVon(k,q)??q.n,o=tdoc(k,n),id=o?.id||nid(),v={k,n,b:o?.b||'',p:q.id,von:q.von,bis:q.bis,wo:q.wo,lek:q.lek,info:q.info||''};
  await save('themen',id,v)}view()}
$('#m-del').onclick=v=>sure(v.currentTarget,()=>{const n=D.id,k=S.k;$('#dm').close();S.f=S.sel=null;const T=raeumen(k,n);T.fertig('Das Thema ist im Papierkorb.',T.korb(`Thema „${n}“ (${kz(K(k).n)})`))});
$('#dk').addEventListener('close',()=>{WARTE=null});
$('#fk').onsubmit=()=>{const w=WARTE;WARTE=null;if(w)setTimeout(()=>{if(hatZeiten(K(w.ziel.k)))dateienDlg(w.l,w.ziel)},60);const id=D.id||nid(),v={...(({zt,...q})=>q)(K(D.id)?pur(K(D.id)):{}),...take(FK),c:col(),zp:zpNeu(K(D.id),ztAus())},da=D.id&&hatZeiten(K(D.id));if(!D.id){S.k=id;S.p=false;S.f=S.sel=null}D=null;save('klassen',id,v);view();if(da)legUm(K(id),heute()).then(n=>{if(n){view();say(n===1?'1 geplante Stunde wurde angepasst.':n+' geplante Stunden wurden angepasst.')}})};
$('#fs').onsubmit=()=>{const id=D.id||nid(),o=ST.find(s=>s.id===id),q=D.kopie,v={html:'',ab:[],loe:[],...(o?pur(o):q?{html:q.html||htmlVon(q)?.id||'',ab:[...q.ab],loe:[...q.loe]}:{}),...nimmS()};if(o&&v.st!==o.st)delete v.at;D=null;S.p=false;S.k=v.k;S.f=v.th||null;S.sel=id;v.bis=slots(K(v.k),v.d).find(x=>x[0]===v.z)?.[1]||'';save('stunden',id,v);view();$('#pre').scrollTop=0};
for(const q of['#dk','#ds','#dm'])$(q).addEventListener('close',()=>{if(!['#dk','#ds','#dm'].some(x=>$(x).open))D=null});
const sure=(b,f)=>{if(!b.dataset.sure){b.dataset.sure=1;b.textContent=b.dataset.t;return}f()};
$('#d-del').onclick=v=>sure(v.currentTarget,()=>{$('#dd').close();dateienLoeschen([DD0.id])});
$('#k-del').onclick=v=>sure(v.currentTarget,()=>{const id=D.id;$('#dk').close();klasseWeg(id)});
$('#s-del').onclick=v=>sure(v.currentTarget,()=>{const id=D.id;$('#ds').close();S.sel=null;const s=ST.find(q=>q.id===id),T=satz();T.weg('stunden',id);T.fertig('Die Stunde ist im Papierkorb.',T.korb(`Stunde „${s.st}“ (${kz(K(s.k).n)}, ${kurz(s.d)})`))});


/* ---------- Stundenplan ---------- */
const TG=['Mo','Di','Mi','Do','Fr','Sa'],uhrK=z=>z.replace(/^0/,'');
const zeitF=(w,n,[a,b])=>`<i><input type="time" class="zv" id="k-z${w}${2*n}" value="${e(a||'')}" aria-label="${TG[w-1]}, von"><small>bis</small><input type="time" class="zb" id="k-z${w}${2*n+1}" value="${e(b||'')}" aria-label="${TG[w-1]}, bis"></i>`;
const zeitFelder=k=>{const t=(zpAm(k,heute())||zpVon(k)[0])?.t||{};$('#k-z').innerHTML=TG.slice(0,5).map((n,i)=>`<div data-tag="${i+1}"><b>${n}</b><span>${(t[i+1]?.length?t[i+1]:[['','']]).map((q,m)=>zeitF(i+1,m,q)).join('')}</span><button type="button" class="ico" data-zplus aria-label="Weitere Stunde am ${n}" title="Weitere Stunde">${ic('plus')}</button></div>`).join('')};
const ztAus=()=>{const o={};document.querySelectorAll('#k-z [data-tag]').forEach(q=>{const l=[...q.querySelectorAll('i')].map(i=>[i.querySelector('.zv').value,i.querySelector('.zb').value]).filter(z=>z[0]).sort((a,b)=>a[0].localeCompare(b[0]));if(l.length)o[q.dataset.tag]=l});return o};
const schuljahrAb=()=>{const j=new Date(),y=j.getFullYear()-(j.getMonth()<7),l=PL.flatMap(p=>p.e||[]).map(q=>q.von).filter(d=>d>=y+'-08-01'&&d<=heute()).sort();return l[0]||y+'-08-01'};
/* Zeiten aus dem Klassenfenster: sie gelten für den Plan, der heute läuft */
const zpNeu=(k,t)=>{const l=zpVon(k),a=k&&(zpAm(k,heute())||l[0]);if(a)return l.map(p=>({ab:p.ab||schuljahrAb(),t:p===a?t:p.t}));return Object.keys(t).length?[{ab:schuljahrAb(),t}]:[]};
/* Geplante Stunden auf die neuen Zeiten legen. Die Reihenfolge bleibt; was nicht mehr in die Woche passt, rückt in die nächste. */
function umlegen(k,ab){
  const von=ab>heute()?ab:heute(),l=[],weg=[],wo=new Map();
  for(const s of ST.filter(s=>s.k===k.id&&!s.erl&&s.d>=von).sort(by)){const m=montag(s.d);wo.set(m,[...(wo.get(m)||[]),s])}
  let mo=[...wo.keys()].sort()[0],rest=[];const setz=(s,q)=>{if(s.d!==q.d||s.z!==q.z||(s.bis||'')!==(q.bis||''))l.push({art:'stunden',id:s.id,daten:{...pur(s),...q,html:htmlMit(s,q.d)},ort:s.d!==q.d||s.z!==q.z})};
  for(let i=0;mo&&i<60;i++,mo=plus(mo,7)){
    let L=[...rest,...(wo.get(mo)||[])];const Z=zeitenW(k,mo).filter(q=>q.d>=von);wo.delete(mo);if(!L.length){if(!wo.size)break;continue}
    if(!Z.length){if(!rest.length)rest=[];continue}
    if(!rest.length&&L.every(s=>Z.some(q=>q.d===s.d&&q.z===s.z))){for(const s of L)setz(s,Z.find(q=>q.d===s.d&&q.z===s.z));continue}
    for(let n=L.length-1;n>=0&&L.length>Z.length;n--)if(leerS(L[n]))weg.push(L.splice(n,1)[0].id);
    L.slice(0,Z.length).forEach((s,n)=>setz(s,Z[n]));rest=L.slice(Z.length);if(!rest.length&&!wo.size)break}
  return{l,weg}}
const legUm=async(k,ab)=>{const{l,weg}=umlegen(k,ab);const T=satz();for(const q of l)T.setz(q.art,q.id,q.daten);for(const i of weg)T.weg('stunden',i);if(l.length||weg.length)await T.fertig('');return l.filter(q=>q.ort).length+weg.length};

/* ---------- Ausfall und Verlegung ---------- */
const fest=s=>!!(s.lek||s.erl),lekAm=(k,d,z)=>ST.some(s=>s.k===k&&s.lek&&s.d===d&&s.z===z);
const leerS=s=>!s.hn&&!s.wn&&!s.auf&&/^Stunde \d+$/.test(s.st)&&!s.ab.length&&!s.loe.length&&!s.html&&!s.ha;
const slotNach=(k,d,z)=>{for(let i=0;i<200;i++){const t=plus(d,i);if(frei(k,t))continue;const q=slots(k,t).find(q=>(i||q[0]>z)&&!lekAm(k.id,t,q[0]));if(q)return{d:t,z:q[0],bis:q[1]||''}}};
/* Rückt eine Stunde in eine andere Woche, behält sie ihre HTML-Seite */
const htmlMit=(s,d)=>{const h=htmlVon(s)?.id||'',w=WC.find(x=>x.k===s.k&&x.th===s.th&&x.mo===montag(d))?.html||'';return h===w?'':montag(d)===montag(s.d)?s.html:h};
const rueck=(s,q)=>({art:'stunden',id:s.id,daten:{...pur(s),d:q.d,z:q.z,bis:q.bis||'',html:htmlMit(s,q.d)}});
const leg=(T,s,q)=>T.setz('stunden',s.id,rueck(s,q).daten),termin=s=>({d:s.d,z:s.z,bis:s.bis||''});
/* s kommt auf den Termin q; was dort liegt, rückt mit allem Folgenden um eine Stunde weiter */
function schiebe(T,k,s,q){const war=new Set([s.id]);let c=s;
  for(let i=0;i<300;i++){const da=ST.find(x=>!war.has(x.id)&&x.k===k.id&&!fest(x)&&x.d===q.d&&x.z===q.z);leg(T,c,q);if(!da)return i+1;
    if(leerS(da)){T.weg('stunden',da.id);return i+1}war.add(da.id);c=da;const n=slotNach(k,q.d,q.z);if(!n)return i+1;q=n}return 300}
/* Der Termin p ist frei geworden: die folgenden Stunden des Themas rücken je einen Termin vor */
function ziehe(T,k,p,th){const L=ST.filter(x=>x.k===k.id&&x.th===th&&!fest(x)&&sk(x)>p.d+p.z).sort(by);let f=p;for(const x of L){const q=termin(x);leg(T,x,f);f=q}return L.length}
/* Tage sind weggefallen: Stunden, deren Termin nicht mehr geht, rücken weiter. Alle anderen bleiben, solange Platz ist. */
function nachruecken(T,k,alt,ab){let c={d:'',z:''},n=0;
  for(const s of ST.filter(s=>s.k===k.id&&!fest(s)&&s.d>=ab).sort(by)){
    const ok=!frei(k,s.d)&&!lekAm(k.id,s.d,s.z)&&(slots(k,s.d).some(q=>q[0]===s.z)||!slots(alt,s.d).some(q=>q[0]===s.z));
    if(ok&&sk(s)>c.d+c.z){c=s;continue}
    if(leerS(s)){T.weg('stunden',s.id);continue}
    const v=c.d+c.z>sk(s)?c:s,q=slotNach(k,v.d,v.z);if(!q){c=s;continue}leg(T,s,q);c=q;n++}
  return n}
/* Hinweis, wenn ein Thema durch das Verschieben länger geworden ist */
const laenger=(k,th)=>{const t=tdoc(k,th),z=t?.bis&&ST.filter(s=>s.k===k&&s.th===th&&!s.erl).sort(by).at(-1);return z&&z.d>t.bis?` Die letzte Stunde von „${th}“ ist jetzt am ${fmt(z.d,{day:'numeric',month:'long'})}.`:''};
/* Welche Stunden kommen inhaltlich nach dieser? Auch die, die schon vorgezogen sind, an ihrer Stelle. */
function folge(s){const g=ST.filter(x=>x.k===s.k&&x.th===s.th&&!x.lek),l=g.filter(x=>!x.erl).sort(by).map(x=>x.id);
  for(const x of g.filter(x=>x.erl===2).sort((a,b)=>[].concat(a.nach||[]).length-[].concat(b.nach||[]).length)){const i=[].concat(x.nach||[]).map(q=>l.indexOf(q)).find(i=>i>=0);l.splice(i??l.length,0,x.id)}
  return l.slice(l.indexOf(s.id)+1)}
/* Geschafft: eine kommende Stunde ist schon erledigt, alles rückt vor. Noch einmal tippen macht es rückgängig. */
const jetztZ=()=>{const j=new Date();return iso(j)+String(j.getHours()).padStart(2,'0')+':'+String(j.getMinutes()).padStart(2,'0')};
function erledigt(id){const s=ST.find(q=>q.id===id);if(!s)return;const k=K(s.k),T=satz(),{erl,nach,...r}=pur(s);
  if(erl){T.setz('stunden',id,r);if(erl!==2)return T.fertig('Die Stunde ist wieder offen.');
    const L=ST.filter(x=>x.k===s.k&&x.th===s.th&&x.id!==id&&!fest(x)&&sk(x)>jetztZ()).sort(by),n=[].concat(nach||[]).map(i=>L.find(x=>x.id===i)).find(Boolean)||null,e1=L.at(-1),q=n?termin(n):e1?slotNach(k,e1.d,e1.z):slotNach(k,heute(),jetztZ().slice(10));if(q)schiebe(T,k,s,q);return T.fertig('Die Stunde ist wieder eingeplant, die folgenden sind zurückgerückt.')}
  if(sk(s)<=jetztZ()){T.setz('stunden',id,{...r,erl:1});return T.fertig('Als erledigt markiert.')}
  const p=termin(s),v=ST.filter(x=>x.k===s.k&&x.th===s.th&&x.id!==id&&!x.erl&&sk(x)<=jetztZ()).sort(by).at(-1),q=v?termin(v):p;
  T.setz('stunden',id,{...r,erl:2,nach:folge(s),...q,html:htmlMit(s,q.d)});const n=ziehe(T,k,p,s.th);if(S.sel===id)S.sel=null;
  T.fertig(n?`Erledigt. ${n===1?'1 Stunde ist':n+' Stunden sind'} vorgerückt.`:'Als erledigt markiert.')}
const ausSichern=(l,weg,t)=>{const T=satz();for(const q of l)T.setz(q.art,q.id,q.daten);for(const i of weg)T.weg('stunden',i);S.sel=null;$('#da').close();return T.fertig(t)};
const ohneT=(l,d,z)=>(l||[]).filter(q=>!(q[0]===d&&q[1]===z));
let AS=null;
function ausDlg(id){const s=ST.find(q=>q.id===id);if(!s)return;AS=id;$('#a-t').textContent=`${s.st}, ${kl(kz(K(s.k).n))}, ${fmt(s.d,long)}, ${s.z} Uhr`;$('#a-w').hidden=false;$('#fa').hidden=true;$('#a-h').hidden=true;$('#da').showModal()}
function ausWahl(w){const s=ST.find(q=>q.id===AS),k=K(s.k),fehl=t=>{$('#a-h').hidden=false;$('#a-h').textContent=t};
  if(w==='v'){$('#a-w').hidden=true;$('#fa').hidden=false;$('#a-d').value=s.d;$('#a-z').value=s.z;$('#a-b').value=s.bis||'';$('#a-o').checked=true;return $('#a-d').focus()}
  const neu={...pur(k),aus:[...ohneT(k.aus,s.d,s.z),[s.d,s.z,w==='r'?1:0]],ex:ohneT(k.ex,s.d,s.z)},k2={id:k.id,...neu},l=[{art:'klassen',id:k.id,daten:neu}],weg=[];
  if(w==='w')return ausSichern(l,[s.id],'Die Stunde fällt aus. Die anderen bleiben, wie sie sind.');
  let c=s,p=s,n=0;while(c&&n<200){const q=slotNach(k2,p.d,p.z);if(!q){if(!n)return fehl('Für diese Klasse kenne ich keine nächste Stunde. Trage zuerst die Zeiten der Klasse ein.');break}
    const da=ST.find(x=>x.k===k.id&&!fest(x)&&x.d===q.d&&x.z===q.z&&x!==c);l.push(rueck(c,q));n++;if(da&&leerS(da)){weg.push(da.id);break}c=da;p=q}
  ausSichern(l,weg,n===1?'Die Stunde fällt aus. Der Inhalt ist in die nächste Stunde gerückt.':`Die Stunde fällt aus. ${n} Stunden sind weitergerückt.`)}
$('#fa').onsubmit=v=>{v.preventDefault();const s=ST.find(q=>q.id===AS),k=K(s.k),d=$('#a-d').value,z=$('#a-z').value;let b=$('#a-b').value;const h=t=>{$('#a-h').hidden=false;$('#a-h').textContent=t};
  if(d===s.d&&z===s.z)return h('Das ist der alte Termin. Wähle einen anderen Tag oder eine andere Zeit.');
  if(ST.some(x=>x.k===k.id&&x.d===d&&x.z===z))return h('Zu dieser Zeit hat die Klasse schon eine Stunde.');
  if(!b||b<=z){const m=inMin(z)+(ende(s)-inMin(s.z));b=String(m/60|0).padStart(2,'0')+':'+String(m%60).padStart(2,'0')}
  const im=zpAm(k,d)?.t[DD(d).getDay()]?.some(q=>q[0]===z),neu={...pur(k),aus:[...ohneT(ohneT(k.aus,d,z),s.d,s.z),[s.d,s.z,0]],ex:[...ohneT(k.ex,s.d,s.z),...(im?[]:[[d,z,b]])]},l=[{art:'klassen',id:k.id,daten:neu}],q={d,z,bis:b};let n=1;
  if(!$('#a-o').checked)l.push(rueck(s,q));
  else{const a=s.d+s.z<d+z?s.d+s.z:d+z,e1=s.d+s.z<d+z?d+z:s.d+s.z,L=ST.filter(x=>x.k===k.id&&x.d+x.z>=a&&x.d+x.z<=e1).sort(by),P=[...L.filter(x=>x!==s).map(x=>({d:x.d,z:x.z,bis:x.bis||''})),q].sort(by);n=0;L.forEach((x,i)=>{if(x.d!==P[i].d||x.z!==P[i].z){l.push(rueck(x,P[i]));n++}})}
  ausSichern(l,[],n>1?`Verlegt. Bei ${n} Stunden hat sich der Termin geändert, die Reihenfolge ist gleich geblieben.`:'Die Stunde ist verlegt.')};
$('#fa').oninput=()=>{$('#a-h').hidden=true};
/* Stundenplan-Termin, zu dem noch nichts eingetragen war */
function terminWeg(id,d,z){const k=K(id),neu={...pur(k),aus:[...ohneT(k.aus,d,z),[d,z,0]]};save('klassen',id,neu);view();say('Eingetragen: Die Stunde fällt aus.')}
/* Doch kein Ausfall: der Termin ist wieder da, und gerückte Stunden kommen zurück */
function dochStatt(id,d,z){const k=K(id),a=k.aus.find(q=>q[0]===d&&q[1]===z),neu={...pur(k),aus:ohneT(k.aus,d,z)},k2={id,...neu},l=[{art:'klassen',id,daten:neu}];let p={d,z,bis:(zpAm(k,d)?.t[DD(d).getDay()]||[]).find(q=>q[0]===z)?.[1]||''},n=0;
  if(a[2])for(let i=0;i<200;i++){const q=slotNach(k2,p.d,p.z),s=q&&ST.find(x=>x.k===id&&!fest(x)&&x.d===q.d&&x.z===q.z);if(!s||leerS(s))break;l.push(rueck(s,p));p=q;n++}
  ausSichern(l,[],n?`Die Stunde findet statt. ${n===1?'1 Stunde ist':n+' Stunden sind'} zurückgerückt.`:'Die Stunde findet statt.')}

/* Aus der Datei: welche Klasse ist gemeint? */
const istMa=f=>/(^|[^a-zäöü])ma([^a-zäöü]|$)/i.test(f)||/^mathe/i.test(f),istInf=f=>/^(itg|inf|info|informatik)\b/i.test(f),istBand=f=>/^maba/i.test(f);
const nor=n=>kz(n).toLowerCase().replace(/[^a-z0-9äöü]/g,''),findeK=z=>KL.find(k=>!k.arch&&nor(k.n)===nor(z.n)&&(!z.ma||/mathe/i.test(k.f)));
function kursZiele(q){const z=q.kl.match(/\d+/)?.[0]||'',ma=istMa(q.fa)||istBand(q.fa),Q=q.kl.match(/^(Q[1-4])(?:\/(Q[1-4]))?$/);
  if(Q){const j=/[12]/.test(Q[1])?12:13;return Q[2]?[{n:`${j} ${Q[1]}`,hj:1,ma},{n:`${j} ${Q[2]}`,hj:2,ma}]:[{n:`${j} ${Q[1]}`,ma}]}
  if(/wpk/i.test(q.fa)&&istMa(q.fa))return[{n:'WPK-'+z,ma}];
  return[{n:ma?q.kl:(q.kl+' '+q.fa).trim(),ma}]}
let SP=null;
async function planLesen(f){
  const d=$('#dt'),box=$('#t-b');SP=null;$('#t-ok').hidden=true;box.innerHTML='<p role="status" id="t-s">Der Stundenplan wird gelesen …</p>';d.showModal();
  let r=null;try{const m=await import('./stundenplan.js?v=1f761ce9');r=await m.lesePlan(f,holePdf,t=>{const p=$('#t-s');if(p)p.textContent=t})}catch(q){console.error(q)}
  if(!d.open)return;
  if(!r?.kurse.length){box.innerHTML='<p>In dieser Datei habe ich keinen Stundenplan gefunden.</p><p>Am besten geht die PDF aus Untis. Bei einem Bild müssen die Wochentage oben und die Uhrzeiten links gut zu lesen sein. Ein Bildschirmfoto klappt besser als ein Foto vom Papier.</p><button type="button" class="btn go" data-sp>Andere Datei wählen</button>';return}
  const l=r.kurse.map(q=>({...q,ma:istMa(q.fa),z:kursZiele(q)})).sort((a,b)=>b.ma-a.ma||a.kl.localeCompare(b.kl,'de',{numeric:true}));
  for(const q of l)if(q.ma)for(const z of q.z)if(l.some(p=>p!==q&&p.ma&&p.z.some(y=>y.n===z.n)))z.n+=' '+q.fa;
  /* Q1 und Q3 enden mit den Weihnachtsferien. Der Kurs ist dieselbe Klasse und wird nur umbenannt; getrennt wird nur, wenn es beide Klassen gibt. */
  const neu=!KL.some(hatZeiten),ab0=neu?schuljahrAb():plus(montag(heute()),7),wn=BF.find(q=>q.n==='Weihnachtsferien'&&q.von>=schuljahrAb())?.bis,q2=wn?schultag(null,plus(wn,1)):+schuljahrAb().slice(0,4)+1+'-01-07';
  for(const q of l)if(q.z.length>1){const da=q.z.filter(findeK);if(da.length<2){const{hj,...z}=da[0]||q.z[(ab0>heute()?ab0:heute())>=q2?1:0];q.z=[z]}}
  const Qh=l.some(q=>q.z.length>1);SP=l;
  const zeit=q=>Object.entries(q.t).flatMap(([w,s])=>s.map(([a,b])=>`${TG[w-1]} ${uhrK(a)} bis ${uhrK(b)}`)).join(', ');
  const reihe=(q,i)=>{const a=q.z.filter(findeK),n=q.z.filter(z=>!findeK(z));return`<label class="sp"><input type="checkbox" data-ki="${i}" ${q.ma?'checked':''}><span><b>${e((q.kl+' '+q.fa).trim())}</b><small>${zeit(q)}</small></span><em>${[a.length&&'für '+a.map(z=>e(kl(kz(z.n)))).join(' und '),n.length&&'neu: '+n.map(z=>e(z.n)).join(' und ')].filter(Boolean).join(', ')}</em></label>`};
  const x=l.findIndex(q=>!q.ma);box.innerHTML=`<p>Angehakt ist dein Mathematikunterricht. Schau bitte kurz, ob die Zeiten stimmen.</p>${l.slice(0,x<0?undefined:x).map(reihe).join('')}${x<0?'':`<details><summary>${l.length-x} weitere Einträge</summary>${l.slice(x).map((q,i)=>reihe(q,i+x)).join('')}</details>`}
    <div class="two"><div><label for="t-ab">Der Plan gilt ab</label><input type="date" id="t-ab" value="${ab0}" required></div><div ${Qh?'':'hidden'}><label for="t-hj">Q2 und Q4 beginnen am</label><input type="date" id="t-hj" value="${q2}"></div></div>`;
  $('#t-ok').hidden=false}
async function planUebernehmen(){
  const ab=$('#t-ab').value||heute(),hj=$('#t-hj').value||ab,an=[...document.querySelectorAll('#t-b [data-ki]:checked')].map(i=>SP[i.dataset.ki]),neu=new Map();if(!an.length)return $('#dt').close();
  const dazu=(z,a,t)=>{const id=findeK(z)?.id||'+'+z.n;if(!neu.has(id))neu.set(id,{z,e:new Map()});const m=neu.get(id).e,o=m.get(a)||{};for(const w in t)o[w]=[...(o[w]||[]),...t[w]].sort((x,y)=>x[0].localeCompare(y[0]));m.set(a,o)};
  for(const q of an)for(const z of q.z){z.f=q.ma||istBand(q.fa)?'Mathematik':istInf(q.fa)?'Informatik':q.fa;
    if(!z.hj)dazu(z,ab,q.t);else if(ab>=hj)dazu(z,ab,z.hj===2?q.t:{});else{dazu(z,ab,z.hj===1?q.t:{});dazu(z,hj,z.hj===2?q.t:{})}}
  const l=[],alle=new Set(SP.flatMap(q=>q.z.map(z=>findeK(z)?.id)));let farbe=KL.length;
  for(const[id,{z,e:m}]of neu){const alt=K(id),zp=[...zpVon(alt).filter(p=>p.ab<ab).map(p=>({ab:p.ab||schuljahrAb(),t:p.t})),...[...m].map(([a,t])=>({ab:a,t}))].filter((p,i,q)=>q.findIndex(x=>x.ab===p.ab)===i||p.ab>=ab);
    const{zt,...basis}=alt?pur(alt):{n:/^\d/.test(z.n)?'Klasse '+z.n:z.n,f:z.f,m:z.f==='Mathematik'?'Heft und Hefter, Stifte, Taschenrechner':'Heft und Hefter, Stifte',c:farbe++%6};l.push({art:'klassen',id:alt?id:nid()+l.length,daten:{...basis,zp}})}
  // Klassen, die im neuen Plan nicht mehr stehen, haben ab dann keine Zeiten
  for(const k of KL)if(!k.arch&&hatZeiten(k)&&!alle.has(k.id)&&Object.values(zpAm(k,ab)?.t||{}).some(q=>q.length)){const{zt,...b}=pur(k);l.push({art:'klassen',id:k.id,daten:{...b,zp:[...zpVon(k).filter(p=>p.ab<ab).map(p=>({ab:p.ab||schuljahrAb(),t:p.t})),{ab,t:{}}]}})}
  for(const q of l)setze(q.art,q.id,q.daten);$('#dt').close();view();
  try{await speicher.sichern(l);let n=0;for(const q of l)n+=await legUm(K(q.id),ab);view();say(`Stundenplan übernommen: ${neu.size===1?'1 Klasse':neu.size+' Klassen'}.${n?` ${n===1?'1 geplante Stunde wurde':n+' geplante Stunden wurden'} angepasst.`:''}`)}catch(q){say('Der Stundenplan konnte nicht gespeichert werden.')}}
$('#t-ok').onclick=planUebernehmen;
/* ---------- Jahresplan ändern ---------- */
const mitPlan=p=>KL.filter(k=>!k.arch&&plan(k)?.id===p.id),heuteP=()=>fmt(heute(),{day:'2-digit',month:'2-digit',year:'numeric'});
/* Schulwochen in einem Zeitraum, ohne die Ferien */
const schulwochen=(p,von,bis)=>{const w=new Set(),f=p.e.filter(q=>q.a==='f'||ohneU(q));for(let d=von,i=0;d<=bis&&i<400;i++){if(DD(d).getDay()%6&&!schulfrei(d)&&!f.some(q=>q.von<=d&&d<=q.bis))w.add(montag(d));d=plus(d,1)}return w.size};
let PE=null;
const planArt=()=>{const th=$('#p-a').value==='th';$('#p-ub').hidden=$('#p-a').value!=='t';$('#p-th').hidden=!th;$('#p-nv').hidden=!th||!PE.niv};
$('#p-a').onchange=planArt;$('#p-n').addEventListener('input',()=>{if(PE&&!PE.u&&!PE.id)$('#p-u').checked=ohneU({a:'t',n:$('#p-n').value})});
/* Für welche Klasse der Eintrag gilt. „Alle Klassen“ ist für Termine, Prüfungen und freie Tage da. */
function planFuer(k,niv=-1){const al=k==='alle',p=al?null:plan(K(k)),n=p?mitPlan(p).length:0,A=$('#p-a');PE.k=k;PE.niv=!!p?.niv.length;A.options[0].disabled=al;if(al&&A.value==='th')A.value='t';
  $('#p-w').innerHTML=['Alle',...(p?.niv||[])].map((x,i)=>`<option value="${i-1}">${e(x)}</option>`).join('');$('#p-w').value=String(niv);
  $('#p-hi').className='';$('#p-hi').textContent=al?'Gilt für '+mitJ().map(x=>kz(x.n)).join(', ')+'.':!p||p.id.startsWith('k:')?'':`Gilt für alle Klassen im Jahrgang ${p.id}${n>1?': '+mitPlan(p).map(x=>kz(x.n)).join(', '):''}.`;planArt()}
$('#p-k').onchange=v=>planFuer(v.target.value);
function planDlg(id){const k=K(S.k),q=id&&eintr({...k,niv:2}).find(x=>x.id===id),J=mitJ();PE={id:q?.id};
  $('#p-kb').hidden=!!q||k&&J.length<2;$('#p-k').innerHTML=(k?'':'<option value="" disabled>Bitte wählen</option>')+J.map(x=>`<option value="${e(x.id)}">${e(kl(x.n))}</option>`).join('')+(J.length>1?'<option value="alle">Alle Klassen</option>':'');$('#p-k').value=k?k.id:J.length>1?'':J[0].id;
  $('#dpt').textContent=q?'Eintrag ändern':'Neuer Eintrag im Jahresplan';$('#p-a').value=q?.a||'th';$('#p-n').value=q?.n||'';$('#p-v').value=q?.von||'';$('#p-b').value=q?.bis||'';$('#p-l').value=q?.lek||'';$('#p-i').value=q?.info||'';$('#p-u').checked=!!q&&ohneU(q);PE.u=!!q&&q.u!=null;
  $('#p-del').hidden=!q;arm($('#p-del'),'Ja, aus dem Plan löschen');planFuer($('#p-k').value,q?.niv??-1);$('#dp').showModal()}
/* Ein Thema umbenennen heißt: Stunden, Wochen und Dateien ziehen mit */
const zieheUm=(k,alt,neu)=>[['stunden',ST],['wochen',WC],['dateien',DT]].flatMap(([a,L])=>L.filter(x=>x.k===k&&x.th===alt).map(x=>({art:a,id:x.id,daten:{...exUm(pur(x),alt,neu),th:neu}}))).concat(DT.filter(d=>d.k===k&&d.th!==alt&&d.ex?.some(z=>z[0]!=='s'&&exOrt(z)===alt)).map(d=>({art:'dateien',id:d.id,daten:exUm(pur(d),alt,neu)})));
const planSichern=l=>{for(const q of l)setze(q.art,q.id,q.daten);const y=$('#pre').scrollTop;view();$('#pre').scrollTop=y;speicher.sichern(l).catch(()=>say('Das konnte nicht gespeichert werden.'))};
$('#fp').onsubmit=v=>{
  const L=[],fuer=PE.k==='alle'?[...new Map(mitJ().map(k=>[plan(k).id,k.id])).values()]:[PE.k];if(!fuer[0])return;
  for(const kl0 of fuer){const p=plan(K(kl0)),alt=p.e.find(x=>x.id===PE.id),a=$('#p-a').value,n=$('#p-n').value.trim();let von=$('#p-v').value,bis=$('#p-b').value||von;if(!n||!von)return;if(bis<von)[von,bis]=[bis,von];
  const id=alt?.id||'n'+nid()+L.length,da=tdoc(kl0,n);
  if(a==='th'&&da&&da.p!==id&&(alt?TH.some(t=>t.k===kl0&&t.p===id):da.p)){v.preventDefault();const h=$('#p-hi');h.className='rot';h.textContent='Ein Thema mit diesem Namen gibt es in der Klasse schon.';return $('#p-n').focus()}
  const neu={id,a,von,bis,n};if(a==='t'&&$('#p-u').checked!==ohneU({a,n}))neu.u=$('#p-u').checked;if(alt?.s)neu.s=alt.s;
  if(a==='th'){Object.assign(neu,{wo:alt&&alt.von===von&&alt.bis===bis&&alt.wo?alt.wo:schulwochen(p,von,bis),lek:$('#p-l').value.trim(),info:$('#p-i').value.trim()});const w=+$('#p-w').value;if(p.niv.length&&w>=0)neu.niv=w}
  const e1=[...p.e.filter(x=>x.id!==id),neu].sort((x,y)=>x.von.localeCompare(y.von)),l=[{art:'plan',id:p.id,daten:{...pur(p),stand:heuteP(),e:e1}}];
  /* Ordner, die zu diesem Eintrag gehören: hier immer, in anderen Klassen nur, was dort nicht eigens geändert wurde */
  if(alt)for(const k of mitPlan(p))for(const t of TH.filter(t=>t.k===k.id&&t.p===id)){const d={...pur(t)},hier=k.id===kl0;
    if(a!=='th')d.p='';else for(const f of['von','bis','lek','info','wo','n'])if(hier||(d[f]??'')===(alt[f]??''))if(f!=='n'||hier||!tdoc(k.id,n))d[f]=neu[f];
    l.push({art:'themen',id:t.id,daten:d});if(d.n!==t.n)l.push(...zieheUm(k.id,t.n,d.n))}
  L.push(...l)}
  if(!PE.id&&PE.k!=='alle'&&S.k!==PE.k){S.k=PE.k;S.p=true;S.f=S.sel=null}
  planSichern(L);say(PE.id?'Der Jahresplan ist geändert.':PE.k==='alle'?'Der Eintrag steht in allen Jahresplänen.':'Der Eintrag steht im Jahresplan.')};
$('#p-del').onclick=v=>sure(v.currentTarget,()=>{const p=plan(K(PE.k)),id=PE.id;$('#dp').close();
  planSichern([{art:'plan',id:p.id,daten:{...pur(p),stand:heuteP(),e:p.e.filter(x=>x.id!==id)}},...mitPlan(p).flatMap(k=>TH.filter(t=>t.k===k.id&&t.p===id).map(t=>({art:'themen',id:t.id,daten:{...pur(t),p:''}})))]);say('Aus dem Jahresplan gelöscht.')});
/* Neuer Jahresplan für eine Klasse: die Ferien stehen schon drin, eigene Themen kommen dazu */
function planNeu(){const k=K(S.k),id=planId(k),y=k.pj||sjVon(heute()),th=eigene(k);
  const e1=[...th.map(q=>{const t=TH.find(t=>'t:'+t.id===q.id);return{id:'n'+t.id,a:'th',von:q.von,bis:q.bis,n:q.n,wo:t.wo||0,lek:q.lek,info:t.info||''}})].sort((a,b)=>a.von.localeCompare(b.von));
  const d={j:+(kz(k.n).match(/\d+/)?.[0]||0),jahr:y+'/'+String(y+1).slice(2),stand:heuteP(),niv:[],e:e1};for(const q of e1)if(q.a==='th'&&!q.wo)q.wo=schulwochen(d,q.von,q.bis);
  S.p=true;S.f=S.sel=null;dr=false;planSichern([{art:'plan',id,daten:d},...th.map(q=>{const t=TH.find(t=>'t:'+t.id===q.id);return{art:'themen',id:t.id,daten:{...pur(t),p:'n'+t.id}}})]);$('#pre').scrollTop=0}
let wahlS=null;
function dateiWahl(sid,feld){const s=ST.find(q=>q.id===sid),da=feld==='html'?[s.html]:s[feld],l=DT.filter(d=>d.k===s.k&&!da.includes(d.id)&&(feld==='html'?d.t==='html':true)).sort((a,b)=>(b.th===s.th)-(a.th===s.th)||a.n.localeCompare(b.n,'de',{numeric:true}));wahlS={s:sid,feld};
  if(!l.length)return waehle(wahlS);$('#dw-gb').hidden=true;
  $('#dwt').textContent={html:'HTML-Seite für diese Stunde',ab:'Arbeitsblatt wählen',loe:'Lösung wählen'}[feld];
  $('#dwl').innerHTML=l.map(d=>`<button type="button" class="dz" data-nimm="${e(d.id)}">${ic(d.t==='html'?'web':'blatt')}<span><b>${e(dn(d))}</b><small>${e(d.th||'Ohne Thema')}, ${MB(d.g)}</small></span></button>`).join('');$('#dw').showModal()}
$('#e-ton').onchange=v=>{tonAn=v.target.checked;speicher.lokal.lege('ton',tonAn).catch(()=>{});if(tonAn){tonBereit();gong()}};
const einstell=()=>{$('#e-ton').checked=tonAn;$('#e-bo').innerHTML=BOL?'<button class="btn lite" type="button" data-bollewahl>Andere Bolle-Datei</button><button class="btn lite" type="button" data-bolleweg>Bolle entfernen</button>':'<button class="btn lite" type="button" data-bollewahl>Bolle einrichten</button>';const gk=KB.reduce((a,q)=>a+q.l.reduce((b,x)=>b+(x.art==='dateien'?x.daten.g||0:0),0),0),g=DT.reduce((a,d)=>a+(d.g||0),0)+gk;$('#e-ko').textContent=KB.length?`Papierkorb (${KB.length}) und Sicherungen`:'Papierkorb und Sicherungen';return`<p>${speicher.cloud?(verb==='ok'?'Alles ist gespeichert.':speicher.wartet()+' Änderungen warten auf das Internet.'):'Testbetrieb: Alles liegt nur auf diesem Gerät. Trage in config.js die Angaben aus Supabase ein, dann hast du es überall.'}</p><p>${DT.length===1?'1 Datei':DT.length+' Dateien'}, ${MB(g)}${speicher.cloud?' von 1 GB':''}${gk?`, davon ${MB(gk)} im Papierkorb`:''}</p>${speicher.cloud?`<div class="balken"><i style="width:${Math.min(100,g/1073741824*100)}%"></i></div>`:''}`};

/* ---------- Kalender, Klassenarbeiten und Logbuch ---------- */
const MON=m=>fmt(m+'-01',{month:'long',year:'numeric'}),monat=(m,n)=>{const[y,x]=m.split('-').map(Number);return iso(new Date(y,x-1+n,1)).slice(0,7)};
const leks=()=>ST.filter(s=>s.lek&&akt(s)).sort(by);
function kalender(){
  if(S.cal.startsWith('w:')){$('#pre').innerHTML=MX.wochenblick(S.cal.slice(2));return}
  const m=S.cal,a=montag(m+'-01'),t=heute(),L=leks(),nix=sortK().flatMap(k=>(k.nix||[]).map(q=>({k,von:q[0],bis:q[1],n:q[2]||'Kein Unterricht'}))),zell=[];
  for(let i=0;i<42;i++){const d=plus(a,i);if(i%7===0&&i>27&&d.slice(0,7)!==m)break;const f=schulfrei(d),w=DD(d).getDay();if(w%6===0)continue;
    const g=new Map();if(!f){for(const q of nix)if(q.von<=d&&d<=q.bis)g.set(q.n,[...(g.get(q.n)||[]),q.k]);for(const k of sortK())for(const q of amTag(k,d))if(ohneU(q))g.set(q.n,[...new Set([...(g.get(q.n)||[]),k])])}
    zell.push(`<div class="kt ${d.slice(0,7)!==m?'aus':''} ${f?'frei':''} ${d===t?'heute':''}"><button class="kd" data-tag="${d}" aria-label="${fmt(d,long)}: Klassenarbeit, Klausur oder Test eintragen">${DD(d).getDate()}</button>${f?`<small>${e(f.n)}</small>`:''}${[...g].map(([n,k])=>`<small>${e(n)}: ${k.map(x=>e(kz(x.n))).join(', ')}</small>`).join('')}${L.filter(s=>s.d===d).map(s=>`<button class="kl1 tl" style="${tn(K(s.k))}" data-lek="${e(s.id)}"><b>${e(kz(K(s.k).n))}</b> ${e(s.lek)}</button>`).join('')}</div>`)}
  const nx=L.filter(s=>s.d>=t),al=L.filter(s=>s.d<t).reverse(),z=s=>`<div class="sz lek"><button class="ln" data-lek="${e(s.id)}">${dt(s,K(s.k))}<div><strong>${e(kl(K(s.k).n))}: ${e(s.lek)}</strong><span>${e([s.lt,s.z+' Uhr'].filter(Boolean).join(', '))}</span></div></button><button class="ico" data-log="${e(s.id)}" aria-label="${infoN(s)} groß zeigen" title="${infoN(s)} groß zeigen">${ic('full')}</button></div>`;
  $('#pre').innerHTML=`<div class="kal"><header><h1>${MON(m)}</h1>${MX.ansicht(0)}<div class="kn"><button class="ico" data-mon="-1" aria-label="Monat zurück">${ic('left')}</button><button class="btn lite" data-mon="0">Heute</button><button class="ico" data-mon="1" aria-label="Nächster Monat">${ic('right')}</button></div><button class="btn go" data-tag="">${ic('plus')}Eintragen</button></header>
    <div class="kg"><i>Mo</i><i>Di</i><i>Mi</i><i>Do</i><i>Fr</i>${zell.join('')}</div>
    <section><h2>Klassenarbeiten, Klausuren und Tests</h2>${nx.map(z).join('')||'<p class="empty">Tippe im Kalender auf einen Tag, um eine Klassenarbeit, eine Klausur oder einen Test einzutragen.</p>'}${al.length?`<details><summary>${al.length===1?'1 vergangener Termin':al.length+' vergangene Termine'}</summary>${al.map(z).join('')}</details>`:''}</section></div>`}
let LE=null;
/* Fenster zum Eintragen: Klassenarbeit, Test oder kein Unterricht */
function lekDlg(o={}){const s=o.id&&ST.find(q=>q.id===o.id);LE={id:s?.id};const kid=s?.k||o.k||[...jetztK()||[]][0]||sortK().find(k=>o.d&&!frei(k,o.d)&&slots(k,o.d).length)?.id||sortK()[0]?.id;if(!kid)return say('Lege zuerst eine Klasse an.');
  $('#lt1').textContent=s?s.lek+' ändern':'Eintragen';$('#l-a').querySelectorAll('input').forEach(i=>i.checked=s?.lek==='Test'?i.value==='Test':i.id==='l-ka');$('#l-a').querySelector('[value=frei]').closest('label').hidden=!!s;
  $('#l-k').innerHTML='<option value="">Alle Klassen</option>'+sortK().map(k=>`<option value="${e(k.id)}">${e(kl(k.n))}</option>`).join('');$('#l-k').value=kid;$('#l-k').disabled=!!s;
  let d=s?.d||o.d||'';if(!d){const n=slotNach(K(kid),heute(),'');d=n?.d||heute()}$('#l-d').value=d;$('#l-e').value=d;$('#l-t').value=s?.lt||'';$('#l-g').value='';LE.t=!s?.lt;$('#l-hm').value=s?s.m||'':'Stifte, Geodreieck, Taschenrechner';$('#l-min').value=s?.min||'';
  $('#l-del').hidden=!s;arm($('#l-del'),'Ja, löschen');lekFelder(s?.z);$('#dl').showModal()}
const lekArt=()=>$('#l-a input:checked')?.value||'Klassenarbeit';
function lekFelder(z0){const fr=lekArt()==='frei',k=K($('#l-k').value),d=$('#l-d').value;$('#l-ka').value=$('#l-ka').nextElementSibling.textContent=kaN(k);$('#l-ob').hidden=!istOber(k);document.querySelectorAll('#dl [data-nur]').forEach(q=>q.hidden=(q.dataset.nur==='frei')!==fr);$('#l-k').options[0].hidden=!fr;
  if(!fr&&!k){$('#l-k').value=sortK()[0].id;return lekFelder(z0)}const h=$('#l-h1');h.textContent='';$('#l-e').required=fr;$('#l-min').disabled=fr;$('#l-z').required=!fr&&!$('#l-z').hidden;if(fr||!d)return;
  const g=freiG(k,d),l=g?[]:slots(k,d),z=z0||$('#l-zs').value;$('#l-zs').innerHTML=l.map(([a,b])=>`<option value="${a}">${a}${b?' bis '+b:''} Uhr</option>`).join('');$('#l-zs').hidden=!l.length;$('#l-z').hidden=!!l.length;$('#l-z').required=!l.length;if(l.some(q=>q[0]===z))$('#l-zs').value=z;else if(!l.length&&z0)$('#l-z').value=z0;
  if(DD(d).getDay()%6===0)h.textContent='Das ist ein Wochenende.';else if(g)h.textContent='An diesem Tag: '+g+'.';else if(!l.length&&hatZeiten(k))h.textContent=`Die ${kl(k.n)} hat an diesem Tag keinen Unterricht bei dir.`;
  const zt=l.length?$('#l-zs').value:$('#l-z').value,x=zt&&ST.find(s=>s.k===k.id&&s.d===d&&s.z===zt&&!fest(s)&&!leerS(s));if(x)h.textContent=`„${x.st}“ rückt in die nächste Stunde.`;
  if(LE.t){const th=themaAm(k.id,d)||dran(k)?.q[0]?.n||'';$('#l-t').value=th}}
function lekSichern(){
  const a=lekArt(),kid=$('#l-k').value,d=$('#l-d').value;if(!d)return;
  if(a==='frei'){let bis=$('#l-e').value||d,von=d;if(bis<von)[von,bis]=[bis,von];const T=satz();let n=0;for(const k of kid?[K(kid)]:sortK())n+=rausplanen(T,k,[...(k.nix||[]),[von,bis,$('#l-g').value.trim()]]);return T.fertig(`Eingetragen: kein Unterricht${kid?' in der '+kl(kz(K(kid).n)):''}.${n?` ${n===1?'1 Stunde ist':n+' Stunden sind'} weitergerückt.`:''}`)}
  const k=K(kid),s=LE.id&&ST.find(q=>q.id===LE.id),z=$('#l-zs').hidden?$('#l-z').value:$('#l-zs').value;if(!z)return;const bis=slots(k,d).find(q=>q[0]===z)?.[1]||'',lt=$('#l-t').value.trim(),T=satz();let n=0;
  const neuT=!s||s.d!==d||s.z!==z;if(neuT&&lekAm(kid,d,z)){say('Zu dieser Zeit steht schon ein Termin.');return}
  const id=s?.id||nid(),th=themaAm(kid,d)||(s?.th??dran(k)?.q[0]?.n??''),p=s&&termin(s),altT=s?.th;
  const lang=bis?Math.max(20,inMin(bis)-inMin(z)-5):40,daten={k:kid,th:tdoc(kid,th)?th:'',d,z,bis,st:a,lek:a,lt,m:istOber(k)?$('#l-hm').value.trim():s?.m||'Stifte, Geodreieck, Taschenrechner',ha:'',html:'',ab:[],loe:[],min:$('#l-min').value||String(lang),...(s?.cl?{cl:s.cl}:{})};
  T.setz('stunden',id,daten);if(neuT&&p)ziehe(T,k,p,altT);
  if(neuT){const x=ST.find(q=>q.id!==id&&q.k===kid&&q.d===d&&q.z===z&&!fest(q));if(x){if(leerS(x))T.weg('stunden',x.id);else{const q=slotNach(k,d,z);if(q)n=schiebe(T,k,x,q)}}}
  T.fertig(`${a} ${s?'geändert':'eingetragen'}: ${fmt(d,long)}.${n?` ${n===1?'1 Stunde ist':n+' Stunden sind'} weitergerückt.`+laenger(kid,daten.th):''}`)}
$('#fl').onsubmit=()=>lekSichern();
for(const i of['l-k','l-d','l-a'])$('#'+i).addEventListener('change',()=>lekFelder());$('#l-zs').onchange=()=>lekFelder();$('#l-t').oninput=()=>{LE.t=false};
$('#l-del').onclick=v=>sure(v.currentTarget,()=>{const s=ST.find(q=>q.id===LE.id),T=satz(),p=termin(s),k=K(s.k),th=s.th;$('#dl').close();if(S.sel===s.id)S.sel=null;T.weg('stunden',s.id);const kid=T.korb(`${s.lek} (${kz(k.n)}, ${kurz(s.d)})`),n=ziehe(T,k,p,th);T.fertig(`${s.lek} gelöscht.${n?' Die folgenden Stunden sind wieder vorgerückt.':''}`,kid)});
/* Bis Klasse 10 schreiben die Schüler den Termin ins Logbuch. Ab Klasse 11 gibt es keins, dort steht alles zur Klausur auf einer Seite. */
const infoN=s=>istOber(K(s.k))?s.lek+'-Info':'Logbuch-Eintrag',zeitT=s=>s.z+(s.bis?' bis '+s.bis:'')+' Uhr';
/* Der nächste Termin der Klasse, die gerade da ist */
const logNah=()=>x0&&S.v==='run'?leks().find(s=>s.k===x0.k&&s.id!==x0.id&&s.d>=heute()&&s.d<=plus(heute(),28)):null;
let logVoll=false;
function infoS(s,k){const st=BX.stoff(s);return`<h1>${e(s.lek)}</h1><p class="lk">${e(kursN(k,k.n))}</p><p class="ld">${fmt(s.d,{weekday:'long',day:'numeric',month:'long',year:'numeric'})}, ${e(zeitT(s))}</p>${s.lt?`<p class="lt la"><span>Thema:</span> ${e(s.lt)}</p>`:''}${st?`<p class="lt li"><span>Zum Lernen:</span> ${e(st)}</p>`:''}${s.m?`<p class="lt li"><span>Hilfsmittel:</span> ${e(s.m)}</p>`:''}<button class="btn lite lb" data-mx="kinfo" data-i="${e(s.id)}">${ic('brief')}Nachricht für itslearning</button>`}
function logZeigen(id){const s=ST.find(q=>q.id===id);if(!s)return;if(S.v==='run'&&s.d<=plus(heute(),7)&&!istOber(K(s.k)))hakCl(id,'l',true);const k=K(s.k),b=$('#log');logVoll=!imVoll();if(logVoll)vollAn();
  b.innerHTML=`<button class="logx" data-logzu aria-label="Schließen" title="Schließen">${ic('x')}</button><div>${istOber(k)?infoS(s,k):`<h1>Logbuch-Eintrag</h1><p class="lk">${e(kl(k.n))}</p><p class="ld">${fmt(s.d,{weekday:'long',day:'numeric',month:'long',year:'numeric'})}</p><p class="la">${e(s.lek)}</p>${s.lt?`<p class="lt"><span>Thema:</span> ${e(s.lt)}</p>`:''}`}</div>`;b.style=tn(k);b.hidden=false;b.querySelector('button').focus()}
function logZu(){$('#log').hidden=true;if(logVoll&&imVoll())vollAus();logVoll=false}

/* ---------- Erinnerung vor Klassenarbeiten ---------- */
const clL=s=>['l',istOber(K(s.k))?'In itslearning ankündigen':'Logbuch-Eintrag zeigen'],CL=s=>s.lek==='Test'?[clL(s),['k','Test kopieren']]:[['c','Checkliste austeilen'],clL(s),['k',s.lek+' kopieren']];
function erinnerung(){const t=heute(),l=leks().filter(s=>!vb(s)&&s.d>=t&&s.d<=plus(t,7));if(!l.length)return'';
  return`<section class="er">${l.map(s=>{const k=K(s.k),n=Math.round((DD(s.d)-DD(t))/864e5),q=DT.find(d=>d.k===s.k&&d.th===s.th&&/checkliste/i.test(d.n));
    return`<div class="ek tl" style="${tn(k)}"><div><b>${n===0?'Heute':n===1?'Morgen':'In '+n+' Tagen'}: ${e(s.lek)}, ${e(kl(kz(k.n)))}</b><span>${fmt(s.d,long)}, ${e(s.z)} Uhr${s.lt?', '+e(s.lt):''}</span></div><div class="ec">${CL(s).map(([i,x])=>`<button data-cl="${e(s.id)}|${i}" aria-pressed="${!!s.cl?.[i]}">${x}</button>`).join('')}</div><div class="eb"><button class="txt" data-log="${e(s.id)}">${ic('full')}${infoN(s)}</button>${istOber(k)?`<button class="txt" data-mx="kinfo" data-i="${e(s.id)}">${ic('brief')}Nachricht für itslearning</button>`:''}${q?`<button class="txt" data-schau="${e(q.id)}">${ic('blatt')}Checkliste ansehen</button>`:''}</div></div>`}).join('')}</section>`}
const hakCl=(id,i,an)=>{const s=ST.find(q=>q.id===id);if(s)save('stunden',id,{...pur(s),cl:{...s.cl,[i]:an?1:0}})};

/* ---------- Tage rausplanen ---------- */
/* Neue Liste freier Zeiten für eine Klasse. Stunden in dieser Zeit rücken weiter. */
function rausplanen(T,k,nix){const alt={...k,aus:k.aus,ex:k.ex},war=JSON.stringify(k.nix||[]),l=nix.filter(q=>q[0]).map(([a,b,n])=>b&&b<a?[b,a,n||'']:[a,b||a,n||'']).sort((a,b)=>a[0].localeCompare(b[0]));
  if(JSON.stringify(l)===war)return 0;const da=new Set((k.nix||[]).map(q=>q.join())),neu=l.filter(q=>!da.has(q.join()));T.setz('klassen',k.id,{...pur(k),nix:l});
  return neu.length?nachruecken(T,K(k.id),alt,neu.map(q=>q[0]).sort()[0]):0}
const nixR=(q=['','',''])=>`<div class="nr"><input type="date" value="${q[0]}" aria-label="Von"><span>bis</span><input type="date" value="${q[1]}" aria-label="Bis"><button type="button" class="ico" data-nixweg aria-label="Diese Zeile entfernen">${ic('x')}</button><input class="ng" value="${e(q[2])}" maxlength="40" placeholder="Grund, z. B. Projektwoche" aria-label="Grund"></div>`;
const nixAus=()=>[...document.querySelectorAll('#m-x .nr')].map(r=>[...r.querySelectorAll('input')].map(i=>i.value.trim())).filter(q=>q[0]||q[1]).map(q=>q[0]?q:[q[1],q[1],q[2]]);
let nixRest=[];
function nixFelder(k,t){const in1=q=>!t?.von||q[0]<=(t.bis||t.von)&&t.von<=q[1];nixRest=(k.nix||[]).filter(q=>!in1(q));$('#m-x').innerHTML=(k.nix||[]).filter(in1).map(nixR).join('');nixInfo()}
/* Was im Zeitraum schon von allein frei ist */
function nixInfo(){const k=K(S.k),a=$('#m-v').value,b=$('#m-e').value||a,h=$('#m-xi');if(!a||b<a){h.textContent='Berliner Ferien und Feiertage sind schon abgezogen.';return}const g=new Map();for(let d=a,i=0;d<=b&&i<370;i++,d=plus(d,1)){if(DD(d).getDay()%6===0)continue;const s=schulfrei(d),n=s?.n||amTag(k,d).find(q=>q.a==='f'||ohneU(q))?.n;if(n){const x=g.get(n)||[d];x[1]=d;g.set(n,x)}}
  h.textContent=g.size?'Schon abgezogen: '+[...g].map(([n,[x,y]])=>`${n} ${spanne(x,y)}`).join(', '):'In diesem Zeitraum liegen keine Ferien und Feiertage.'}
$('#m-v').addEventListener('change',nixInfo);$('#m-e').addEventListener('change',nixInfo);

/* ---------- Papierkorb und Sicherungen ---------- */
const dateiIds=q=>q.l.filter(x=>x.art==='dateien').map(x=>x.id);
/* Eine zurückgeholte Stunde kann auf Dateien zeigen, die inzwischen selbst gelöscht sind. Liegen sie im Papierkorb, merkt er sich die Stelle. */
function ohneFehlende(T){const mk=(art,i,f,w)=>{const q=KB.find(q=>dateiIds(q).includes(w));if(q&&!q.r.some(x=>x[0]===art&&x[1]===i&&x[2]===f&&x[3]===w))T.setz('korb',q.id,{...pur(q),r:[...q.r,[art,i,f,w]]})};
  for(const s of[...ST]){const l=['ab','loe'].flatMap(f=>s[f].filter(i=>!D_(i)).map(i=>[f,i]));if(s.html&&!D_(s.html))l.push(['html',s.html]);if(!l.length)continue;for(const[f,i]of l)mk('stunden',s.id,f,i);T.setz('stunden',s.id,{...pur(s),ab:s.ab.filter(D_),loe:s.loe.filter(D_),html:s.html&&D_(s.html)?s.html:''})}
  for(const w of[...WC])if(w.html&&!D_(w.html)){mk('wochen',w.id,'html',w.html);T.setz('wochen',w.id,{...pur(w),html:''})}}
function zurueckholen(id){const q=KB.find(x=>x.id===id);if(!q)return;const da=new Set(q.l.filter(x=>x.art==='klassen').map(x=>x.id)),fehlt=q.l.find(x=>x.daten.k&&!istV(x.daten)&&!K(x.daten.k)&&!da.has(x.daten.k));
  if(fehlt)return say('Hole zuerst die Klasse aus dem Papierkorb zurück.');const T=satz(),neu=[];
  for(const x of q.l){const L=LISTE[x.art]();if(L.some(y=>y.id===x.id)||x.art==='themen'&&tdoc(x.daten.k,x.daten.n)||x.art==='wochen'&&wdoc(x.daten.k,x.daten.th,x.daten.mo))continue;T.setz(x.art,x.id,x.daten);if(x.art==='stunden')neu.push(x.id)}
  for(const x of q.l)if(x.daten.th&&x.art!=='themen'&&!istV(x.daten)&&!tdoc(x.daten.k,x.daten.th))T.setz('themen',nid(),{k:x.daten.k,n:x.daten.th,b:'',p:'',von:'',bis:'',lek:'',wo:0,info:''});
  for(const[art,i,f,w,at,wo]of q.r||[]){const o=LISTE[art]().find(y=>y.id===i);if(!o)continue;if(f==='html'){if(!o.html)T.setz(art,i,{...pur(o),html:w})}else if(f==='st'){if(/^Stunde \d+$/.test(o.st))T.setz(art,i,{...pur(o),st:w,...(at?{at}:{}),...(wo?{wo}:{})})}else if(!o[f].includes(w))T.setz(art,i,{...pur(o),[f]:[...o[f],w]})}
  /* Ist der Termin inzwischen belegt, kommt die Stunde auf den nächsten freien. Eine Klassenarbeit bleibt, dort rückt der Unterricht. */
  for(const s of neu.map(i=>ST.find(x=>x.id===i)).sort(by)){const k=K(s.k);if(!k||s.erl)continue;const wer=(d,z)=>ST.find(x=>x.id!==s.id&&x.k===s.k&&!x.erl&&x.d===d&&x.z===z),o=wer(s.d,s.z);
    if(s.lek&&o&&!o.lek){if(leerS(o))T.weg('stunden',o.id);else{const n=slotNach(k,s.d,s.z);if(n)schiebe(T,k,o,n)}continue}
    if(!o)continue;let n=slotNach(k,s.d,s.z);for(let i=0;n&&wer(n.d,n.z)&&i<300;i++)n=slotNach(k,n.d,n.z);if(n)leg(T,s,n)}
  T.weg('korb',id);ohneFehlende(T);if($('#dz').open)$('#dz').close();T.fertig('Zurückgeholt.')}
/* Endgültig: erst die Dateien aus dem Speicher, dann die Einträge. Was noch woanders gebraucht wird, bleibt. */
async function endgueltig(kids,still){const X=new Set(kids),bleibt=new Set([...DT.map(d=>d.id),...KB.filter(q=>!X.has(q.id)).flatMap(dateiIds)]),f=[...new Set(KB.filter(q=>X.has(q.id)).flatMap(dateiIds))].filter(i=>!bleibt.has(i));
  try{await speicher.dateienWeg(f)}catch(q){if(!still)say('Endgültig löschen geht nur mit Internet.');return}
  for(const q of KB.filter(q=>X.has(q.id)))for(const x of q.l)if(x.art==='klassen'&&!K(x.id)){antonHole().then(m=>m.weg(x.id)).catch(()=>{});speicher.lokal.weg('namen:'+x.id).catch(()=>{})}
  const T=satz();for(const i of f){STAND.delete(i);T.weg('stand',i)}for(const i of kids)T.weg('korb',i);await T.fertig(still?'':'Endgültig gelöscht.');if($('#dz').open)korbDlg()}
const TAGE=30,resT=q=>Math.max(0,TAGE-Math.round((DD(heute())-DD(q.am))/864e5));
const korbAlt=()=>{const l=KB.filter(q=>q.am<plus(heute(),-TAGE)).map(q=>q.id);if(l.length&&navigator.onLine!==false)return endgueltig(l,true)};
async function korbDlg(){const l=[...KB].sort((a,b)=>b.am.localeCompare(a.am)||b.id.localeCompare(a.id));
  $('#z-b').innerHTML=l.length?l.map(q=>`<div class="zr"><div><b>${e(q.t)}</b><small>Gelöscht am ${fmt(q.am,TM)}, noch ${resT(q)===1?'1 Tag':resT(q)+' Tage'} hier</small></div><div class="bs"><button class="btn lite" type="button" data-korbz="${e(q.id)}">Zurückholen</button><button class="btn lite" type="button" data-korbw="${e(q.id)}">Endgültig löschen</button></div></div>`).join('')+(l.length>1?'<button class="txt" type="button" data-korball>Papierkorb leeren</button>':''):'<p>Der Papierkorb ist leer. Gelöschte Dateien, Stunden, Themen und Klassen liegen hier 30 Tage.</p>';
  const b=$('#z-s');b.innerHTML='';if(!$('#dz').open)$('#dz').showModal();$('#z-s').previousElementSibling.hidden=!speicher.cloud;if(!speicher.cloud)return;
  b.innerHTML='<p>Die Sicherungen werden geholt …</p>';try{const s=await speicher.sicher.liste();b.innerHTML=s.length?s.map(n=>`<div class="zr"><div><b>${fmt(n.slice(0,10),{weekday:'long',day:'numeric',month:'long',year:'numeric'})}</b><small>${/vorher/.test(n)?'Stand vor dem letzten Zurückholen':'Klassen, Themen, Stunden und Jahresplan'}</small></div><div class="bs"><button class="btn lite" type="button" data-standz="${e(n)}">Diesen Stand holen</button></div></div>`).join(''):'<p>Die erste Sicherung kommt von selbst.</p>'}catch(q){b.innerHTML='<p>Die Sicherungen sind nur mit Internet zu sehen.</p>'}}
const planung=()=>{const o={programm:'Unterrichtsplaner',vom:new Date().toISOString()};for(const a in LISTE)if(a!=='korb')o[a]=Object.fromEntries(LISTE[a]().map(x=>[x.id,pur(x)]));return o};
/* Einmal in der Woche wird die Planung gesichert, zehn Stände bleiben */
async function autoSicher(){if(!speicher.cloud||!KL.length||(STAND.get('sicher')?.am||'')>plus(heute(),-7))return;
  try{await speicher.sicher.lege(heute()+'.json',planung());const daten={am:heute()};STAND.set('sicher',daten);await speicher.sichern([{art:'stand',id:'sicher',daten}]);const l=await speicher.sicher.liste();if(l.length>10)await speicher.sicher.weg(l.slice(10))}catch(q){}}
async function standHolen(n){try{const o=JSON.parse(await(await speicher.sicher.hole(n)).text()),da=await speicher.dateiListe();await speicher.sicher.lege(heute()+'_vorher.json',planung());const T=satz();
  for(const a of['klassen','themen','plan','wochen','stunden'])for(const x of[...LISTE[a]()])if(!o[a]?.[x.id])T.weg(a,x.id);
  for(const a of['klassen','themen','plan','wochen','stunden'])for(const[i,v]of Object.entries(o[a]||{}))T.setz(a,i,v);
  for(const[i,v]of Object.entries(o.dateien||{}))if(!D_(i)&&da.has(i))T.setz('dateien',i,v);
  ohneFehlende(T);Object.assign(S,{k:null,f:null,sel:null,p:false,cal:null});$('#dz').close();if(await T.fertig('')){uebernimm(speicher.gemerkt());view();say(`Der Stand vom ${fmt(n.slice(0,10),long)} ist wieder da.`)}}catch(q){say('Das hat nicht geklappt. Bitte prüfe das Internet.')}}

/* ---------- Archiv ---------- */
const jahrT=y=>y+'/'+String(y+1).slice(2),klasseJahr=id=>{const l=[...TH.filter(t=>t.k===id&&t.von).map(t=>t.von),...ST.filter(s=>s.k===id).map(s=>s.d)].sort();return l.length?sjVon(l.at(-1)):null};
function archivieren(id){const k=K(id),T=satz();T.setz('klassen',id,{...pur(k),arch:heute()});S.k=S.f=S.sel=null;S.p=false;T.fertig(`Die ${kl(kz(k.n))} ist im Archiv. Themen, Stunden und Dateien bleiben erhalten.`)}
function archivDlg(){const l=KL.filter(k=>k.arch);$('#r-b').innerHTML=l.map(k=>{const y=klasseJahr(k.id),n=DT.filter(d=>d.k===k.id).length,z=sjVon(heute())+(heute().slice(5)>='06-01'&&heute().slice(5)<'08-01'?1:0);
  return`<form class="ar" data-ark="${e(k.id)}"><h3>${e(kl(k.n))}</h3><p>${[y!=null&&'Schuljahr '+jahrT(y),TH.filter(t=>t.k===k.id).length+' Themen',n===1?'1 Datei':n+' Dateien'].filter(Boolean).join(', ')}</p><label>Neuer Name<input name="n" value="${e(k.n)}" required maxlength="30"></label>${y!=null?`<label>Themen und Stunden legen ins<select name="y">${[...new Set([y,z,z+1])].sort().map(j=>`<option value="${j}" ${j===Math.max(z,y)?'selected':''}>Schuljahr ${jahrT(j)}${j===y?' (wie bisher)':''}</option>`).join('')}</select></label>`:''}<div class="bs"><button class="btn">Wieder aktivieren</button><button type="button" class="btn lite" data-arweg="${e(k.id)}">Löschen</button></div></form>`}).join('')||'<p>Das Archiv ist leer. Eine Klasse kommt über den Stift neben ihrem Namen hierher.</p>';$('#dr').showModal()}
$('#r-b').addEventListener('submit',v=>{v.preventDefault();const f=v.target,id=f.dataset.ark;$('#dr').close();aktivieren(id,f.n.value.trim(),f.y?+f.y.value:null)});
/* Klasse zurückholen. In einem neuen Schuljahr wandern Themen und Stunden der Reihe nach auf die neuen Termine. */
function aktivieren(id,name,y){const k=K(id),T=satz(),alt=klasseJahr(id),{arch,av,...r}=pur(k);S.k=id;S.p=false;S.f=S.sel=null;
  if(y==null||y===alt){T.setz('klassen',id,{...r,n:name});return T.fertig(`Die ${kl(kz(name))} ist wieder da.`)}
  const start=j=>plus((BF.find(q=>q.n==='Sommerferien'&&q.bis.startsWith(j+'-'))?.bis||j+'-08-20'),1),dn=Math.round((DD(montag(plus(start(y),1)))-DD(montag(plus(start(alt),1))))/864e5),zt=zpVon(k).at(-1)?.t||{};
  const{aus,ex,nix,...r2}=r;T.setz('klassen',id,{...r2,n:name,pj:y,zp:Object.keys(zt).length?[{ab:start(y),t:zt}]:[]});const k2=K(id);
  const hs=new Map(ST.filter(s=>s.k===id).map(s=>[s.id,htmlVon(s)?.id||'']));for(const w of WC.filter(w=>w.k===id))T.weg('wochen',w.id);for(const s of ST.filter(s=>s.k===id&&s.lek))T.weg('stunden',s.id);
  let c={d:'',z:''};const themen=TH.filter(t=>t.k===id).sort((a,b)=>(a.von||'9').localeCompare(b.von||'9'));
  for(const t of[...themen,null]){const L=ST.filter(s=>s.k===id&&(t?s.th===t.n:!themen.some(x=>x.n===s.th))).sort(by);let von=t?.von?plus(t.von,dn):null;
    if(t){let bis=t.von?plus(t.bis||t.von,dn):'';if(von){von=schultag(k2,von);if(bis<von)bis=von}T.setz('themen',t.id,{...pur(t),von:von||'',bis,p:''})}
    for(const s of L){const{erl,nach,hn,wn,cl,ge,auf,...d}=pur(s),ab=von&&von>c.d?{d:von,z:''}:c.d?c:{d:plus(s.d,dn),z:''},q=hatZeiten(k2)?slotNach(k2,ab.d,ab.z):{d:plus(s.d,dn),z:s.z,bis:s.bis||''};if(!q)continue;T.setz('stunden',s.id,{...d,...q,html:hs.get(s.id)||''});c=q}
    if(t){const w=new Map();for(const s of L)if(s.html){const m=montag(s.d);w.set(m,[...(w.get(m)||[]),s])}for(const[m,l]of w){const n=new Map();for(const s of l)n.set(s.html,(n.get(s.html)||0)+1);const h=[...n].sort((a,b)=>b[1]-a[1])[0][0];setzW(T,id,t.n,m,h);for(const s of l)if(s.html===h)T.setz('stunden',s.id,{...pur(s),html:''})}
      for(const d of DT.filter(d=>d.k===id&&d.th===t.n&&d.fe)){const{fe,ft,...r}=pur(d);T.setz('dateien',d.id,r)}
      for(const d of DT.filter(d=>d.k===id&&d.th===t.n&&d.mo))T.setz('dateien',d.id,{...pur(d),mo:montag(plus(d.mo,dn))})}}
  T.fertig(`Die ${kl(kz(name))} ist wieder da, alle Stunden liegen im Schuljahr ${jahrT(y)}.`)}

/* ---------- Stundenende nachtragen ---------- */
$('#n-h').addEventListener('input',()=>MX.aufGetippt());
let SE=null;function seDlg(id){const s=ST.find(q=>q.id===id);if(!s)return;SE=id;const n=naechsterT(s);$('#n-t').textContent=n?`Erscheint in der nächsten Stunde am ${fmt(n.d,long)}.`:'Erscheint in der nächsten Stunde.';$('#n-h').value=s.hn||'';$('#n-w').value=s.wn||'';const q=MX.aufStart(s,'#n-h');for(const r of document.querySelectorAll('#dn [data-ar]'))r.innerHTML=q[r.dataset.ar];$('#dn').showModal()}
$('#fn').onsubmit=()=>{const s=ST.find(q=>q.id===SE);if(!s)return;const hn=$('#n-h').value.trim(),wn=$('#n-w').value.trim(),{hn:_,wn:__,auf:al,...r}=pur(s),au=MX.aufWert(s.id),auf=au===undefined?al:au,T=satz();T.setz('stunden',s.id,{...r,...(hn?{hn}:{}),...(wn?{wn}:{}),...(auf?{auf}:{})});T.fertig('Gespeichert.')};

/* ---------- Vertretung ---------- */
let VT=null;
function vertrDlg(id){const s=ST.find(q=>q.id===id);if(!s)return;VT=id;$('#x-t').textContent=`Kopiert wird: ${themaT(s)}, ${kl(kz(K(s.k).n))}. Deine eigene Stunde bleibt, wie sie ist.`;$('#x-k').value='';$('#x-d').value=heute();$('#x-z').value=jetztZ().slice(10);$('#dx').showModal();$('#x-k').focus()}
$('#fx').onsubmit=v=>{const s=ST.find(q=>q.id===VT),n=$('#x-k').value.trim().replace(/^klasse\s+/i,''),los=v.submitter?.value==='los';if(!s||!n)return;const T=satz(),id=nid(),z=los?jetztZ().slice(10):$('#x-z').value,m=inMin(z)+takt();
  T.setz('stunden',id,{...pur(s),k:'v:'+n,st:themaT(s),d:los?heute():$('#x-d').value,z,bis:String(Math.min(23,m/60|0)).padStart(2,'0')+':'+String(m%60).padStart(2,'0'),ha:'',hn:'',wn:'',auf:null,html:htmlVon(s)?.id||'',...(exVon(s).length?{hx:exVon(s).map(d=>d.id)}:{}),erl:0,lek:''});
  if(los)starte(id);T.fertig(los?'':`Vertretung in der ${kl(n)} ist eingetragen.`)};
/* Alte Vertretungsstunden verschwinden von selbst, die Dateien gehören zur eigenen Klasse */
const raeumV=()=>{const l=ST.filter(s=>istV(s)&&s.d<plus(heute(),-3));if(l.length){const T=satz();l.forEach(s=>T.weg('stunden',s.id));T.fertig('')}};

/* ---------- Ich fehle: ein PDF für die Vertretung ---------- */
let VP=null;
const tagS=s=>ST.filter(x=>x.d===s.d&&akt(x)&&!istV(x)&&!x.erl).sort(by);
function fehlDlg(id){const s=ST.find(q=>q.id===id);if(!s)return;VP={id};const l=tagS(s);$('#y-t').textContent=`${fmt(s.d,long)}, ${s.z} Uhr, ${kl(kz(K(s.k).n))}: ${themaT(s)}`;$('#y-u').innerHTML=`<option value="1">Nur diese Stunde</option>${l.length>1?`<option value="t">Alle meine Stunden an diesem Tag (${l.length})</option>`:''}`;$('#y-kn').textContent=`Aufgaben ${istOber(K(s.k))?'der Klausur':'der Klassenarbeit'} beilegen`;$('#y-u').hidden=$('#y-u').previousElementSibling.hidden=l.length<2;$('#y-h').value='';$('#y-l').checked=true;$('#y-k').checked=false;$('#y-kb').hidden=!l.some(x=>x.lek);fehlStand('');$('#dy').showModal()}
const fehlStand=(t,f)=>{$('#y-s').textContent=t;$('#y-f').hidden=!f;$('#y-ok').hidden=!!f;if(VP?.u)URL.revokeObjectURL(VP.u);if(VP)VP.u=null;if(f){VP.f=f;VP.u=URL.createObjectURL(f);const a=$('#y-a');a.href=VP.u;a.download=f.name;$('#y-m').hidden=!navigator.canShare?.({files:[f]})}};
/* Zeichen, die die Schrift im PDF nicht kennt, werden ersetzt */
const lat=t=>String(t).normalize('NFC').replace(/−/g,'-').replace(/→/g,'->').replace(/≤/g,'<=').replace(/≥/g,'>=').replace(/π/g,'Pi').replace(/√/g,'Wurzel ').replace(/[\u2009\u202f]/g,' ').replace(/[^\n\x20-\x7e\xa0-\xff€„“”‚‘’–—…•]/g,'?');
async function vertretungsPdf(L,{hinweis,loesungen,arbeit}){
  const{PDFDocument:P,StandardFonts:F,rgb}=await import('./lib/pdf-lib.js'),doc=await P.create(),n=await doc.embedFont(F.Helvetica),f=await doc.embedFont(F.HelveticaBold),pet=rgb(.12,.29,.31),gr1=rgb(.35,.41,.42),fehlt=[],defekt=[];
  doc.setTitle('Vertretung '+fmt(L[0].d,{day:'numeric',month:'long',year:'numeric'}));
  for(const s of L){const k=K(s.k),an=[];
    const dazu=[...vorn(s.ab),...(loesungen?vorn(s.loe):[]),...(s.lek&&arbeit?DT.filter(d=>d.k===s.k&&d.th===s.th&&geheim(d)).map(d=>d.id):[])];
    for(const i of new Set(dazu)){const d=D_(i);if(!d||d.t==='html')continue;try{an.push({d,b:new Uint8Array(await(await speicher.datei(i)).arrayBuffer())})}catch(q){fehlt.push(d.n)}}
    let p=doc.addPage([595.28,841.89]),y=780;const X=57,B=481;
    const zeile=(t,{g=11.5,fo=n,c=rgb(0,0,0),x=X,ab=5}={})=>{for(const abs of lat(t).split('\n')){let z='';const raus=()=>{if(y<60){p=doc.addPage([595.28,841.89]);y=780}p.drawText(z,{x,y,size:g,font:fo,color:c});y-=g*1.38;z=''};
      for(let w of abs.split(' ')){while(fo.widthOfTextAtSize(w,g)>B-(x-X)){let m=w.length;while(fo.widthOfTextAtSize(w.slice(0,m),g)>B-(x-X))m--;if(z)raus();z=w.slice(0,m);raus();w=w.slice(m)}if(z&&fo.widthOfTextAtSize(z+' '+w,g)>B-(x-X))raus();z=z?z+' '+w:w}raus()}y-=ab};
    const kopf=t=>{y-=8;zeile(t,{g:13,fo:f,c:pet,ab:2})};
    zeile('Vertretung: '+kl(k.n)+', '+k.f,{g:23,fo:f,c:pet,ab:4});zeile(fmt(s.d,{weekday:'long',day:'numeric',month:'long',year:'numeric'})+', '+s.z+(s.bis?' bis '+s.bis:'')+' Uhr',{g:13,c:gr1,ab:10});
    if(hinweis){kopf('Hinweis');zeile(hinweis)}
    kopf(s.lek||'Thema');zeile(s.lek?s.lt||s.th:themaT(s)+(s.th&&s.th!==themaT(s)?' ('+s.th+')':''));
    if(weiterVon(s)){kopf('Hier geht es weiter');zeile(weiterVon(s))}
    kopf('Ablauf');let nr=1;const punkt=t=>zeile(nr+++'.  '+t,{ab:3});
    punkt('Begrüßung. Die Klasse braucht: '+(s.m||'Heft, Stifte')+'.');if(haVon(s))punkt('Hausaufgabe vergleichen: '+haVon(s));
    if(s.lek)punkt(s.lek+' schreiben, '+(s.min||45)+' Minuten.'+(arbeit?'':' Die Aufgaben liegen nicht bei.'));
    else{const nf=[...new Set(s.ab.map(i=>nv(D_(i))).filter(Boolean))];punkt(s.ab.length?`Arbeitsblatt bearbeiten, etwa ${s.min||15} Minuten.`+(nf.length>1?` Es gibt zwei Niveaus: ${nf.sort((a,b)=>(b==='GR-ER')-(a==='GR-ER')).join(' und ')}.`:''):'Es liegt kein Arbeitsblatt bei.');punkt(s.loe.length&&loesungen?'Ergebnisse mit den beiliegenden Lösungen vergleichen.':'Ergebnisse gemeinsam vergleichen.')}
    if(an.length){kopf('Es liegt bei');for(const a of an){const t=dn(a.d).replace(/\.[a-z]+$/i,'').replace(/_/g,' '),s2=nv(a.d);zeile('•  '+t+(s2&&!t.includes(s2)?' '+s2:''),{ab:1})}}
    for(const a of an)try{if(a.d.t==='pdf'){const q=await P.load(a.b,{ignoreEncryption:true});if(q.isEncrypted)throw new Error('gesperrt');for(const s1 of await doc.copyPages(q,q.getPageIndices()))doc.addPage(s1)}
      else{const png=a.b[0]===0x89,b=png?await doc.embedPng(a.b):await doc.embedJpg(a.b),v=Math.min(515/b.width,760/b.height,1),s1=doc.addPage([595.28,841.89]);s1.drawImage(b,{x:(595.28-b.width*v)/2,y:841.89-40-b.height*v,width:b.width*v,height:b.height*v})}}catch(q){defekt.push(a.d.n)}}
  return{b:await doc.save(),fehlt,defekt,seiten:doc.getPageCount()}}
$('#fy').onsubmit=async v=>{v.preventDefault();const s=ST.find(q=>q.id===VP?.id);if(!s)return;const b=$('#y-ok'),L=$('#y-u').value==='t'?tagS(s):[s];b.disabled=true;fehlStand('Das PDF wird erstellt …');
  try{const r=await vertretungsPdf(L,{hinweis:$('#y-h').value.trim(),loesungen:$('#y-l').checked,arbeit:$('#y-k').checked}),n='Vertretung_'+(L.length>1?'':kz(K(s.k).n).replace(/[^\wäöüÄÖÜß-]+/g,'-')+'_')+s.d+'.pdf';fehlStand(`Fertig: ${r.seiten===1?'1 Seite':r.seiten+' Seiten'}.`+(r.fehlt.length?` Es fehlt: ${r.fehlt.join(', ')}. Dafür brauchst du Internet.`:'')+(r.defekt.length?` Diese Datei bitte einzeln mitschicken: ${r.defekt.join(', ')}.`:''),new File([r.b],n,{type:'application/pdf'}))}
  catch(q){console.error(q);fehlStand('Das PDF konnte nicht erstellt werden. Bitte prüfe das Internet und versuche es noch einmal.')}b.disabled=false};
for(const i of['y-u','y-h','y-l','y-k'])$('#'+i).addEventListener('input',()=>{if(!$('#y-f').hidden)fehlStand('')});

/* ---------- Bolle ---------- */
/* Die Schlüsseldatei bleibt auf diesem Gerät. Gelesen werden nur Adresse und Formularfelder, ihr Skript läuft nicht. */
let BOL=null;
/* Feste Adresse. Die Anmeldung beim Schulportal erzeugt jedes Mal neue Codes, ein Link dorthin gilt nur einmal. */
/* Ohne Anmeldung leitet DSB von selbst auf die Anmeldeseite */
const DSB='https://www.dsbmobile.de/#/menu=0&item=0',ITS='https://berlin.itslearning.com/#planer';let extT={};
async function bolleNeu(f){let o=null;try{const d=new DOMParser().parseFromString(await f.text(),'text/html'),q=d.querySelector('form'),u=new URL(q.getAttribute('action')),l=[...q.querySelectorAll('input[name]')].map(i=>[i.name,i.getAttribute('value')||'']);if(u.protocol==='https:'&&/(^|\.)bolle\.schule$/.test(u.hostname)&&l.some(x=>x[1]))o={u:u.href,l}}catch(q){}
  if(!o)return say('Das ist keine Bolle-Datei. Nimm die HTML-Datei, mit der du dich sonst bei Bolle anmeldest.');
  BOL=o;await speicher.lokal.lege('bolle',o);$('#de').close();view();say('Der Bolle-Knopf ist da. Die Datei liegt nur auf diesem Gerät.')}
function bolleAuf(){if(!BOL)return;const f=document.createElement('form');f.method='post';f.action=BOL.u;f.target='_blank';f.setAttribute('rel','noopener noreferrer');f.acceptCharset='UTF-8';for(const[n,w]of BOL.l){const i=document.createElement('input');i.type='hidden';i.name=n;i.value=w;f.append(i)}f.hidden=true;document.body.append(f);f.submit();f.remove()}

/* In der Stunde geht der Bildschirm nicht aus */
let wach=null;
async function wachBleiben(){if(S.v!=='run'||document.hidden||wach||!navigator.wakeLock)return;try{const w=await navigator.wakeLock.request('screen');if(S.v!=='run')return w.release();wach=w;w.addEventListener('release',()=>{if(wach===w)wach=null})}catch(q){}}
const schlafDarf=()=>{wach?.release().catch(()=>{});wach=null};
addEventListener('visibilitychange',()=>{if(!document.hidden)wachBleiben()});
/* Dateien der nächsten Tage vorab auf das Gerät holen, damit die Stunde auch ohne WLAN läuft */
let holtVor=false;
let teileDa=false;
async function teile(){if(teileDa||!navigator.serviceWorker?.controller||navigator.connection?.saveData)return;for(const u of['lib/pdf.js','lib/pdf.worker.js','lib/pdf-lib.js','anton.js?v=1f761ce9','reihen.js?v=1f761ce9','lib/xlsx.js','lib/jspdf.js','lib/jspdf-tabelle.js','lib/nunito-400.ttf','lib/nunito-800.ttf']){if(S.v==='run')return;if(!await caches.match(u))await(await fetch(u)).arrayBuffer()}teileDa=true}
async function vorab(){if(!speicher.cloud||holtVor||hoch||navigator.onLine===false)return;holtVor=true;try{const t=heute(),b=plus(t,DD(t).getDay()>=4?5:3);
  for(const s of ST.filter(s=>akt(s)&&!s.erl&&s.d>=t&&s.d<=b).sort(by))for(const i of new Set([htmlVon(s)?.id,...exVon(s).map(d=>d.id),...s.ab,...s.loe]))if(i&&D_(i)&&S.v!=='run')await speicher.datei(i);await teile()}catch(q){}finally{holtVor=false}}
/* Stunde starten: schmale Leiste und Vollbild */
function starte(id,at){S.vor=S.open;S.open=false;S.cal=null;Object.assign(S,{id,step:+(at||0),last:null,v:'run'});dr=false;if(!imVoll())vollAn();view();wachBleiben()}

/* ---------- Unterricht ---------- */
const steps=x=>x.lek?[['Begrüßung',gr],[x.lek,lekS]]:[['Begrüßung',gr],htmlVon(x)&&['Einstieg',ein],x.ab.length&&['Arbeitsblatt',ab],['Sicherung',sich],['Stundenende',schluss]].filter(Boolean);
const leer=(f,t)=>`<div class="fill leer"><h2>${e(f)}</h2><p>${t}</p></div>`;
/* Das Thema der Stunde. „Stunde 3“ oder „Arbeitsblatt 9“ sagt den Schülern nichts, dann gilt der Name des Themas. */
const themaT=x=>x.lek?x.lt||x.th:/^(stunde|arbeitsblatt)\s*\d+$/i.test(x.st)&&x.th?x.th:x.st;
/* Was am Ende der letzten Stunde eingetragen wurde, gilt für die nächste, egal welche es dann ist */
const vorige=x=>ST.filter(s=>s.k===x.k&&s.id!==x.id&&s.erl!==2&&sk(s)<x.d+x.z).sort(by).at(-1);
const haVon=x=>[x.ha,vorige(x)?.hn].filter(Boolean).join('; '),weiterVon=x=>vorige(x)?.wn||'';
const naechsterT=x=>{const s=ST.filter(s=>s.k===x.k&&!s.erl&&sk(s)>x.d+x.z).sort(by)[0],k=K(x.k),q=k&&!k.v?slotNach(k,x.d,x.z):null;return s&&q?(sk(s)<=q.d+q.z?s:q):s||q||null};
function schluss(x){const n=naechsterT(x),q=MX.aufStart(x,'#h-n');return`<div class="fill se"><p class="sk">Heute gemacht</p><div class="arn" data-ar="g">${q.g}</div><label for="h-n">Hausaufgabe${n?` bis ${fmt(n.d,long)}`:''}</label><div class="arn" data-ar="h">${q.h}</div><textarea id="h-n" maxlength="300" rows="1" placeholder="Oben antippen oder hier schreiben">${e(x.hn||'')}</textarea><label for="w-n" class="kl2">Hier geht es beim nächsten Mal weiter</label><input id="w-n" maxlength="120" value="${e(x.wn||'')}" placeholder="z. B. Aufgabe 4" autocomplete="off">${q.post?`<button class="post" data-mx="brief" data-i="${e(x.id)}">${ic('brief')}Nachricht für itslearning</button>`:''}</div>`}
/* Speichert ohne die Stunde neu aufzubauen, damit der Timer weiterläuft */
let endeT=0;function endeMerken(){clearTimeout(endeT);endeT=0;if(!x0)return;const hn=$('#h-n')?.value.trim(),wn=$('#w-n')?.value.trim(),s=ST.find(q=>q.id===x0.id);const au=MX.aufWert(x0.id);if(hn==null||!s||(s.hn||'')===hn&&(s.wn||'')===wn&&(au===undefined||JSON.stringify(s.auf||null)===JSON.stringify(au)))return;const{hn:_,wn:__,auf:al,...r}=pur(s),auf=au===undefined?al:au;x0.hn=hn;x0.wn=wn;x0.auf=auf;save('stunden',s.id,{...r,...(hn?{hn}:{}),...(wn?{wn}:{}),...(auf?{auf}:{})})}
$('#stage').addEventListener('input',v=>{if(v.target.matches('#h-n,#w-n')){if(v.target.id==='h-n')MX.aufGetippt();clearTimeout(endeT);endeT=setTimeout(endeMerken,600)}});
addEventListener('visibilitychange',()=>{if(document.hidden&&endeT)endeMerken()});
/* Weggenommene Häkchen bei den Materialien, gemerkt solange die Seite offen ist */
const MAW=new Set();
function gr(x){const h=+x.z.slice(0,2),m=(x.m||'').split(',').map(s=>s.trim()).filter(Boolean);
  return`<div class="fill bg"><div class="bl1">${bild(x.k,x.th,x.st).replace('<svg','<svg preserveAspectRatio="xMidYMax meet"')}<p class="wh">${fmt(x.d,long)}</p><h1>Guten ${h<12?'Morgen':'Tag'}, ${e(kursN(K(x.k),x.kn))}!</h1>${istOber(K(x.k))?'':'<p class="auf">Bitte zur Begrüßung aufstehen.</p>'}<p class="tt"><span>${x.lek?e(x.lek):'Thema'}:</span> ${e(themaT(x)||'')}</p>${weiterVon(x)?`<p class="wm">Wir machen weiter: ${e(weiterVon(x))}</p>`:''}</div>
  <div class="bl2"><h2>Materialien</h2><ul>${(m.length?m:['Heft','Stifte']).map(s=>`<li><button aria-pressed="${!MAW.has(x.id+'|'+s)}" data-chk="${e(s)}">${e(s)}</button></li>`).join('')}</ul>${haVon(x)?`<div class="ha tl" style="${x.t}"><h2>Hausaufgabe</h2><p>${e(haVon(x))}</p></div>`:''}</div></div>`}
/* Während einer Klassenarbeit: großer Name, große Uhr */
function lekS(x){return`<div class="fill leer ka"><h2>${e(x.lek)}</h2><p>${e(x.lt||x.th||'')}</p><div class="kuhr" data-clk></div><p>Viel Erfolg!</p></div>`}

let BL={};
const blaetter=(art,l)=>`<div class="mehr" data-art="${art}">${l.map((i,n)=>`<div class="bl" data-id="${e(i)}" ${n?'hidden':''}></div>`).join('')}</div>`;
/* Weitere Seiten liegen über dem laufenden Schritt. Der Timer läuft weiter, und was auf der Seite gezeichnet wurde, bleibt da. */
let EXA='';
const exB=()=>{const l=exVon(x0);return!l.length?'':l.length===1||EXA?`<button class="xsb" data-xs="${e(EXA||l[0].id)}" aria-pressed="${!!EXA}" aria-label="${e(exName(D_(EXA)||l[0]))}${EXA?' schließen':' öffnen'}" title="${e(exName(D_(EXA)||l[0]))}${EXA?' schließen':''}">${ic('web')}</button>`:`<button class="xsb" data-xs="" aria-label="Weitere Seiten" title="Weitere Seiten">${ic('web')}</button>`};
const exV=()=>exVon(x0).map(d=>`<button class="st xsv" data-xs="${e(d.id)}" aria-pressed="${EXA===d.id}"><i>${ic('web')}</i>${e(exName(d))}</button>`).join('');
function extra(id){los();stillR();EXA=EXA===id?'':id;const b=$('#xs');if(!b)return;b.hidden=!EXA;$('#main').classList.toggle('xan',!!EXA);
  if(EXA&&![...b.children].some(q=>q.dataset.id===EXA)){const q=document.createElement('div');q.className='bl voll';q.dataset.id=EXA;b.append(q);BL['ex'+EXA]=new Blatt(q,EXA)}
  for(const q of b.children)q.hidden=q.dataset.id!==EXA;document.querySelectorAll('.pan').forEach((p,i)=>{p.inert=i!==S.step||!!EXA});if(mob.matches)dr=false;side()}
function ein(x){return`<div class="bl voll" data-id="${e(htmlVon(x).id)}"></div>`}
function ab(x){return blaetter('ab',x.ab)}
function sich(x){return`<div class="bd"><div id="s0">${x.loe.length?blaetter('loe',x.loe)+`<div id="deck" class="fill leer"><h2>Lösung</h2><p>Sie ist noch verdeckt.</p><button class="btn go" data-deck title="Steuerung und L oder großes L">Lösung aufdecken</button></div>`:`<div class="fill leer"><h2>Keine Lösung hinterlegt</h2><p>Du kannst links zur Tafel wechseln und die Ergebnisse gemeinsam sammeln.</p></div>`}</div></div>`}
const offenBl=art=>$(`.mehr[data-art="${art}"] .bl:not([hidden])`);
/* Dateien erst laden, wenn der Schritt an der Reihe ist. Danach bleiben sie offen, damit nichts neu startet. */
const fuelle=i=>{const p=document.querySelectorAll('.pan')[i];p?.querySelectorAll('.bl:not([hidden])').forEach(q=>{if(!q.dataset.da){q.dataset.da=1;BL[(q.closest('.mehr')?.dataset.art||'html')+q.dataset.id]=new Blatt(q,q.dataset.id)}})};
const aktiv=()=>{const a=steps(x0)[S.step]?.[0],q=tfM()==='t'?null:a==='Arbeitsblatt'?offenBl('ab'):a==='Sicherung'&&!$('#deck')?offenBl('loe'):null;return q&&BL[q.closest('.mehr').dataset.art+q.dataset.id]};
/* TF: je Schritt '' (zu), 't' (nur Tafel) oder 'h' (Blatt links, Tafel rechts). Das Geschriebene ist in beiden Schritten dasselbe. */
let TF={};
const tfM=()=>x0&&TF[steps(x0)[S.step]?.[0]]||'',tfAB=()=>steps(x0)[S.step]?.[0]==='Arbeitsblatt',tfGeht=()=>tfAB()||x0.loe.length>0,tfH=()=>tfAB()?['AB','AB+T','Arbeitsblatt']:['L','L+T','Lösung'];
const tfB=()=>{const m=tfM(),h=tfH(),b=(w,t,l)=>`<button data-tf="${w}" aria-pressed="${m===w}" aria-label="${l}" title="${l}">${t}</button>`;return`<div class="tb">${tfGeht()?b('',h[0],'Nur '+h[2])+b('h',h[1],h[2]+' und Tafel')+b('t','T','Nur Tafel'):b(m?'':'t','Tafel',m?'Tafel schließen':'Tafel')}</div>`};
const tfL=()=>{const m=tfM(),h=tfH(),b=(w,t,l)=>`<button data-tf="${w}" aria-pressed="${m===w}" aria-label="${l}" title="${l}">${t}</button>`;return`<div>${pens()}</div><div><button data-undo aria-label="Rückgängig" title="Rückgängig">${ic('undo')}</button><button data-wipe aria-label="Tafel leeren" title="Tafel leeren">${ic('bin')}</button></div><div>${tfGeht()?b('h',h[1],h[2]+' und Tafel')+b('t','T','Nur Tafel'):''}<button data-tf="" aria-label="Tafel schließen" title="Tafel schließen">${ic('x')}</button></div>`};
function tfSetz(){const t=$('#tf');if(!t)return;const s=steps(x0),P=document.querySelectorAll('.pan'),m=tfM(),q=offenBl(tfAB()?'ab':'loe'),b=q&&BL[q.closest('.mehr').dataset.art+q.dataset.id],um=()=>P.forEach((p,i)=>p.classList.toggle('halb',TF[s[i][0]]==='h'));b?b.wechsel(um):um();t.hidden=!m;if(m){if(t.parentNode!==P[S.step])P[S.step].append(t);$('#tfl').innerHTML=tfL()}aktiv()?.mass();skala();draw()}
/* Die Linie zwischen Blatt und Tafel: ziehen, Doppelklick stellt sie wieder in die Mitte. Gemerkt auf dem Gerät. */
let TEIL=.5;const quer=()=>!matchMedia('(max-aspect-ratio:1/1)').matches;
function tfTeil(v,fertig){TEIL=Math.min(.8,Math.max(.2,v));if(fertig&&Math.abs(TEIL-.5)<.02)TEIL=.5;const s=$('#stage');s.style.setProperty('--tl',TEIL*100+'%');const g=$('#tfg');if(g){g.setAttribute('aria-valuenow',Math.round(TEIL*100));g.setAttribute('aria-orientation',quer()?'vertical':'horizontal')}aktiv()?.mass(!fertig);if(fertig)speicher.lokal.lege('teilung',TEIL).catch(()=>{})}
function griff(){const g=$('#tfg');let z=null,war=false;const ort=v=>{const r=$('#stage').getBoundingClientRect();return quer()?(v.clientX-r.left)/r.width:(v.clientY-r.top)/r.height};
  /* sonst markiert ein Doppelklick Text, und der nächste Griff zieht die Markierung */g.onmousedown=v=>v.preventDefault();
  g.onpointerdown=v=>{if(v.button)return;stillR();war=false;z=ort(v)-TEIL;g.setPointerCapture(v.pointerId)};
  g.onpointermove=v=>{if(z!==null){war=true;tfTeil(ort(v)-z)}};g.onpointerup=g.onpointercancel=()=>{if(z!==null&&war)tfTeil(TEIL,true);z=null};/* zweimal kurz hintereinander ziehen ist kein Doppelklick */g.ondblclick=()=>{if(!war)tfTeil(.5,true)};tfTeil(TEIL);speicher.lokal.hole('teilung').then(v=>{if(v>=.2&&v<=.8&&z===null&&g.isConnected)tfTeil(v)}).catch(()=>{})}
function tafel(m){stillR();TF[steps(x0)[S.step][0]]=m;tfSetz()}
const pans=()=>{document.querySelectorAll('.pan').forEach((p,i)=>{p.className='pan'+(i===S.step?' on':i<S.step?' up':'');p.inert=i!==S.step});fuelle(S.step);tfSetz()};
/* Zurück führt von einer weiteren Seite erst zum laufenden Schritt */
const blaettern=n=>EXA&&n<0?extra(''):go(S.step+n);
const los=()=>{const a=document.activeElement;if(a?.tagName==='IFRAME'){a.blur();window.focus()}};
const go=i=>{los();stillR();if(EXA)extra('');const m=steps(x0).length;if(i<0||i>=m||i===S.step)return;S.last=S.step;S.step=i;pans();side();setTimeout(()=>fuelle(i+1),900)};
let left=900,soll=900,tick=null,pen='#1d2025',ink=[],inkW=null,SK=1;
const clk=()=>{document.querySelectorAll('[data-clk]').forEach(c=>{c.textContent=`${Math.floor(left/60)}:${String(left%60).padStart(2,'0')}`;c.classList.toggle('end',!left)});document.querySelectorAll('[data-tgo]').forEach(b=>b.textContent=tick?'Pause':'Start')};
const stop=()=>{clearInterval(tick);tick=null;clk()};
/* Ton am Ende der Zeit. Der Browser erlaubt ihn, weil vorher auf „Start“ getippt wurde. */
let AC=null,tonAn=true;
const tonBereit=()=>{if(!tonAn)return;try{AC??=new(window.AudioContext||window.webkitAudioContext)();if(AC.state!=='running')AC.resume().catch(()=>{})}catch(q){}};
function gong(){if(!tonAn||!AC)return;const t=AC.currentTime+.05;[[0,880],[.5,698],[1,587]].forEach(([v,f])=>{for(const[m,l]of[[1,.32],[2,.08]]){const o=AC.createOscillator(),g=AC.createGain();o.frequency.value=f*m;g.gain.setValueAtTime(.0001,t+v);g.gain.exponentialRampToValueAtTime(l,t+v+.02);g.gain.exponentialRampToValueAtTime(.0001,t+v+1.5);o.connect(g).connect(AC.destination);o.start(t+v);o.stop(t+v+1.6)}})}
const abgelaufen=()=>{stop();gong();say('Die Zeit ist um.')};
let end=0;const startT=()=>{if(!left)return;tonBereit();end=Date.now()+left*1000;tick=setInterval(()=>{left=Math.max(0,Math.round((end-Date.now())/1000));left?clk():abgelaufen()},250);clk()};

let minT=0;
function zeit(n){const d=n*60;
  if(!tick&&left===soll){soll=left=Math.min(180*60,Math.max(60,soll+d));const id=S.id,m=String(Math.round(soll/60));x0.min=m;clearTimeout(minT);minT=setTimeout(()=>{const s=ST.find(q=>q.id===id);if(s&&s.min!==m)save('stunden',id,{...pur(s),min:m})},700)}
  else{left=Math.min(180*60,Math.max(0,left+d));end+=d*1000;if(tick&&!left)return stop()}clk()}
const minB=l=>l.map(n=>`<button data-t="${n}" aria-label="${n>0?'Plus':'Minus'} ${Math.abs(n)} Minuten">${n>0?'+':'−'}${Math.abs(n)}<small> min</small></button>`).join('');

function skala(){const c=$('#cv'),w=c?.clientWidth;if(!w)return;let X=0,Y=0;for(const s of ink)for(const[x,y]of s.p){if(x>X)X=x;if(y>Y)Y=y}SK=Math.min($('#stage').clientWidth,X?w/X:1e9,Y?c.clientHeight/Y:1e9)}
function draw(){const c=$('#cv');if(!c||!c.clientWidth)return;const r=devicePixelRatio||1,w=c.clientWidth;c.width=w*r;c.height=c.clientHeight*r;const g=c.getContext('2d');g.scale(r*SK,r*SK);g.lineWidth=Math.max(.003,3/SK);g.lineCap=g.lineJoin='round';ink.forEach(s=>{g.strokeStyle=s.c;g.beginPath();s.p.forEach((q,i)=>i?g.lineTo(...q):g.moveTo(...q));if(s.p.length<2)g.lineTo(s.p[0][0]+.0001,s.p[0][1]);g.stroke()})}
function run(){
  $('#msg').hidden=true;const s=ST.find(q=>q.id===S.id);if(!s||!K(s.k)){S.v='home';return view()}
  const x=x0={...s,ab:vorn(s.ab),loe:vorn(s.loe),kn:K(s.k).n,t:tn(K(s.k))};
  Object.values(BL).forEach(b=>b.ende());BL={};MX.neu(x.k,x.id,x.loe.length>0);
  stop();left=soll=(+x.min||15)*60;ink=[];inkW=null;pen='#1d2025';TF={Sicherung:x.loe.length?'':'t'};
  EXA='';$('#main').classList.remove('xan');$('#stage').innerHTML=steps(x).map(q=>`<section class="pan" aria-label="${q[0]}">${q[1](x)}</section>`).join('')+'<div id="tf" hidden><div id="tfg" role="separator" tabindex="0" aria-label="Linie zwischen Blatt und Tafel verschieben" aria-valuemin="20" aria-valuemax="80" title="Ziehen zum Verschieben, Doppelklick für die Mitte"></div><canvas id="cv" aria-label="Tafel zum Schreiben"></canvas><div id="tfl" role="toolbar" aria-label="Tafel"></div></div><div id="xs" hidden></div>';
  S.step=Math.min(S.step,steps(x).length-1);
  const c=$('#cv');  const pt=v=>{const r=c.getBoundingClientRect();return[(v.clientX-r.left)/SK,(v.clientY-r.top)/SK]};let dn=false;
  c.onpointerdown=v=>{dn=true;c.setPointerCapture(v.pointerId);ink.push({c:pen,p:[pt(v)]});draw()};
  c.onpointermove=v=>{if(dn){ink.at(-1).p.push(pt(v));draw()}};c.onpointerup=c.onpointercancel=()=>{dn=false};
  griff();ro.disconnect();ro.observe(c);pans();
}
const ro=new ResizeObserver(()=>{skala();draw()});
function view(){const r=S.v==='run';if(r)run();const q=S.v==='run';$('#app').className=q?'run':'';$('#pre').hidden=q;$('#stage').hidden=!q;if(!q)pre();side()}
addEventListener('keydown',v=>{if(v.key==='Escape'&&!$('#log').hidden){v.stopImmediatePropagation();logZu()}},true);
document.addEventListener('toggle',v=>{if(v.target.classList?.contains('alt1'))S.alt=v.target.open},true);
document.addEventListener('click',v=>{
  if(v.target.id==='scrim'){dr=false;return side()}
  const b=v.target.closest('button');if(!b)return;const d=b.dataset;
  /* Wer am Schritt etwas bedient, will ihn sehen */
  if(EXA&&S.v==='run'&&['blatt','tf','tfm','z','vorn','last'].some(n=>n in d))extra('');
  if('nk' in d){if(ready)dlg('k')}
  else if('close' in d)b.closest('dialog').close();
  else if(d.kl){S.cal=null;const w=offen(),hier=S.k===d.kl&&S.f==null&&!S.sel&&!S.p;S.k=w&&hier?null:d.kl;S.p=false;S.f=S.sel=null;if(!w)mob.matches?dr=true:S.open=true;view();$('#pre').scrollTop=0}
  else if('anton' in d){S.cal=null;S.p='anton';S.f=S.sel=null;dr=false;view();$('#pre').scrollTop=0}
  else if('an' in d)AN?.tipp(b);
  else if('jp' in d){S.cal=null;if(S.k&&S.p!==true)S.p=true;else{S.p='alle';S.k=null}S.f=S.sel=null;dr=false;view();$('#pre').scrollTop=0}
  else if('jk' in d){S.cal=null;S.p=d.jk?true:'alle';S.k=d.jk||null;S.f=S.sel=null;view();$('#pre').scrollTop=0}
  else if('pn' in d){S.cal=null;S.p=true;S.f=S.sel=null;dr=false;view();$('#pre').scrollTop=0}
  else if(d.pk){S.cal=null;const w=dran(K(d.pk)),t=w&&TH.find(x=>x.k===d.pk&&w.q.some(q=>passt(x,q)));Object.assign(S,{k:d.pk,p:false,f:t?t.n:null,sel:null});view();$('#pre').scrollTop=0}
  else if(d.pa)anlegen([d.pa]);
  else if('pall' in d){b.disabled=true;anlegen(eintr(K(S.k)).filter(q=>q.a==='th'&&!TH.some(x=>x.k===S.k&&passt(x,q))).map(q=>q.id))}
  else if(d.nv){const{id,...k}=K(S.k);k.niv=+d.nv;save('klassen',id,k);view()}
  else if('of' in d){S.cal=null;S.p=false;const zu=b.closest('#side')&&S.f===d.of&&!S.sel;S.f=zu?null:d.of;S.sel=null;view();$('#pre').scrollTop=0}
  else if('kal' in d){S.cal=S.calW||heute().slice(0,7);S.p=false;S.k=S.f=S.sel=null;dr=false;view();$('#pre').scrollTop=0}
  else if('mx' in d)MX.tipp(b);
  else if('bx' in d)BX.tipp(b);
  else if(d.mon){if(S.cal.startsWith('w:'))S.cal=S.calW='w:'+(d.mon==='0'?MX.dieseWoche():plus(S.cal.slice(2),7*d.mon));else S.cal=d.mon==='0'?heute().slice(0,7):monat(S.cal,+d.mon);view()}
  else if('tag' in d)lekDlg({d:d.tag});
  else if('neulek' in d)lekDlg({k:S.k});
  else if(d.lek)lekDlg({id:d.lek});
  else if(d.log)logZeigen(d.log);
  else if('logzu' in d)logZu();
  else if('nixplus' in d){$('#m-x').insertAdjacentHTML('beforeend',nixR());$('#m-x .nr:last-child input').focus()}
  else if('nixweg' in d)b.closest('.nr').remove();
  else if('karch' in d){const id=D.id;$('#dk').close();archivieren(id)}
  else if('archiv' in d)archivDlg();
  else if(d.korbz)zurueckholen(d.korbz);
  else if(d.korbw)zweimal(b,'Wirklich endgültig?',()=>endgueltig([d.korbw]));
  else if('korball' in d)zweimal(b,'Wirklich alles endgültig löschen?',()=>endgueltig(KB.map(q=>q.id)));
  else if(d.standz)zweimal(b,'Jetzigen Stand ersetzen?',()=>standHolen(d.standz));
  else if('korb' in d){$('#de').close();korbDlg()}
  else if(d.arweg)zweimal(b,'Mit allen Dateien löschen?',()=>{$('#dr').close();klasseWeg(d.arweg)});
  else if(d.vtr){$('#dmx').close();VT=d.vtr;$('#dq').showModal()}
  else if(d.vw){$('#dq').close();d.vw==='f'?fehlDlg(VT):vertrDlg(VT)}
  else if(d.fehl)fehlDlg(d.fehl);
  else if('teilen' in d)navigator.share({files:[VP.f],title:VP.f.name}).catch(()=>{});
  else if(d.se)seDlg(d.se);
  else if('kaz' in d){zeigBis=Date.now()+60000;view();setTimeout(()=>{if(S.v!=='run'&&!document.querySelector('dialog[open]'))view()},60500)}
  else if(d.cl){const[i,x]=d.cl.split('|'),an=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',an);hakCl(i,x,an)}
  else if(d.vweg){const T=satz();T.weg('stunden',d.vweg);S.sel=null;T.fertig('Die Vertretung ist gelöscht.')}
  else if('xs' in d){if(d.xs){MX.flyZu();extra(d.xs)}else MX.flyListe(exVon(x0).map(q=>`<button type="button" data-xs="${e(q.id)}">${ic('web')}${e(exName(q))}</button>`).join(''),b)}
  else if('dsb' in d||'its' in d||'bolle' in d){const n='dsb' in d?'DSB':'its' in d?'itslearning':'Bolle';
    if(n==='Bolle'&&!BOL){extT={};if(S.v==='run')return say('Bolle ist auf diesem Gerät noch nicht eingerichtet. Das geht nach der Stunde in den Einstellungen.');
      $('#e-s').innerHTML=einstell();$('#e-s').insertAdjacentHTML('afterbegin','<p><b>Bolle ist auf diesem Gerät noch nicht eingerichtet.</b> Tippe auf „Bolle einrichten“ und wähle die HTML-Datei, mit der du dich sonst anmeldest. Das machst du auf jedem Gerät nur einmal.</p>');return $('#de').showModal()}
    /* In der Stunde erst nachfragen: es wäre auf dem Beamer zu sehen */
    if(S.v==='run'&&!(extT.n===n&&Date.now()-extT.t<8000)){extT={n,t:Date.now()};return say(`${n} ist dann auch auf dem Beamer zu sehen. Tippe noch einmal, um es zu öffnen.`)}
    extT={};n==='Bolle'?bolleAuf():open(n==='DSB'?DSB:ITS,'_blank','noopener')}
  else if('bollewahl' in d){wahlZiel={bolle:1};const i=$('#datei');i.multiple=false;i.accept='.html,.htm';i.value='';i.click()}
  else if('bolleweg' in d){BOL=null;speicher.lokal.weg('bolle');$('#de').close();view();say('Die Bolle-Datei ist von diesem Gerät gelöscht.')}
  else if('home' in d){S.cal=null;S.p=false;S.k=S.f=S.sel=null;dr=false;view();$('#pre').scrollTop=0}
  else if(d.sel){const s=ST.find(q=>q.id===d.sel);S.p=S.cal=false;S.sel=d.sel;S.k=istV(s)?null:s.k;S.f=istV(s)?null:s.th||null;dr=false;view();$('#pre').scrollTop=0}
  else if('nt' in d)dlg('m',null);
  else if('et' in d)dlg('m',d.et);
  else if(d.co){$('#dmx').close();const{id,...s}=ST.find(q=>q.id===d.co);dlg('s',null,{...s,kopie:1})}
  else if(d.aus){$('#dmx').close();ausDlg(d.aus)}
  else if(d.ausk){const[k,t,z]=d.ausk.split('|');terminWeg(k,t,z)}
  else if(d.aw)ausWahl(d.aw);
  else if(d.doch){const[t,z]=d.doch.split('|');dochStatt(S.k,t,z)}
  else if('sp' in d){document.querySelectorAll('dialog[open]').forEach(q=>q.close());wahlZiel={plan:1};const i=$('#datei');i.multiple=false;i.accept='.pdf,application/pdf,image/*';i.value='';i.click()}
  else if('zplus' in d){const q=b.closest('[data-tag]');q.querySelector('span').insertAdjacentHTML('beforeend',zeitF(q.dataset.tag,q.querySelectorAll('i').length,['','']));q.querySelector('i:last-child input').focus()}
  else if('alle' in d){S.alle=!S.alle;view()}
  else if(d.pe)planDlg(d.pe);
  else if('pneu' in d)planDlg();
  else if('planneu' in d)planNeu();
  else if('logo' in d){wahlZiel={logo:1};const i=$('#datei');i.multiple=false;i.accept='image/*';i.value='';i.click()}
  else if('logoweg' in d){STAND.delete('logo');speicher.loeschen('stand','logo').catch(()=>{});$('#de').close();view()}
  else if(d.wup)waehle({k:S.k,th:S.f,mo:d.wup});
  else if(d.whtml)waehle({k:S.k,th:S.f,mo:d.whtml,feld:'whtml'});
  else if(d.wst)stundenAnlegen(S.k,S.f,d.wst).then(n=>{view();say(n===1?'1 Stunde angelegt.':n+' Stunden angelegt.')});
  else if(d.schau)schau(d.schau);
  else if(d.dw)dateiWahl(d.st,d.dw);
  else if(d.nimm&&wahlS.feld==='exhtml'){const x=D_(d.nimm),T=satz();$('#dw').close();T.setz('dateien',x.id,{...pur(x),ex:[...new Set([...(x.ex||[]),wahlS.g])]});T.fertig('Die Seite ist dabei.')}
  else if('exn' in d)exWahl(d.st?{s:d.st}:{mo:d.exn});
  else if(d.nimm){const s=ST.find(q=>q.id===wahlS.s),f=wahlS.feld;$('#dw').close();if(f==='html'){s.html=d.nimm;s.hh=1}else if(!s[f].includes(d.nimm))s[f]=[...s[f],d.nimm];save('stunden',s.id,pur(s));view()}
  else if('neudatei' in d){$('#dw').close();waehle(wahlS)}
  else if(d.dd)dateiDlg(d.dd,d.in,d.feld,d.mo);
  else if('dansehen' in d){$('#dd').close();schau(DD0.id)}
  else if('dersetzen' in d){$('#dd').close();waehle({ers:DD0.id})}
  else if('dlegen' in d)dateiLegen();
  else if('draus' in d){const T=satz();dateiRaus(T);$('#dd').close();T.fertig('Herausgenommen. Die Datei steht jetzt unter „Weitere Dateien“.')}
  else if('tup' in d)waehle({k:S.k,th:S.f});
  else if('tord' in d)waehle({k:S.k,th:S.f,ordner:1});
  else if('hok' in d){b.disabled=true;dateienSichern().finally(()=>b.disabled=false)}
  else if(d.wleer){const l=alleW(wochen(S.k,S.f).find(w=>w.mo===d.wleer));zweimal(b,l.length===1?'Wirklich löschen?':`Wirklich alle ${l.length} löschen?`,()=>dateienLoeschen(l))}
  else if(d.rleer){const l=restW(S.k,S.f,d.rleer).map(q=>q.id);zweimal(b,l.length===1?'Wirklich löschen?':`Wirklich alle ${l.length} löschen?`,()=>dateienLoeschen(l))}
  else if('uleer' in d){const l=uebrig(S.k,S.f).map(q=>q.id);zweimal(b,`Wirklich alle ${l.length} löschen?`,()=>dateienLoeschen(l))}
  else if('wplus' in d){b.disabled=true;stundenAnhaengen()}
  else if('kurz' in d)themaKuerzen();
  else if(d.erl)erledigt(d.erl);
  else if('einst' in d){const ab=$('#de [data-ab]');ab.textContent='Abmelden';delete ab.dataset.anw;delete ab.dataset.sure;$('#e-s').innerHTML=einstell();$('#de').showModal()}
  else if('sich' in d)sicherung();
  else if('imp' in d){wahlZiel={import:1};const i=$('#datei');i.multiple=false;i.accept='.json,application/json';i.value='';i.click()}
  else if('ansi' in d)antonHole().then(m=>m.sicherung()).then(()=>{$('#e-s').innerHTML='<p>Die ANTON-Sicherung ist gespeichert. Jetzt kannst du dich abmelden.</p>'}).catch(()=>say('Das hat nicht geklappt. Bitte prüfe das Internet.'));
  else if('ab' in d&&b.closest('#de')){if(!b.dataset.anw){b.dataset.anw=1;speicher.lokal.hole('anton-info').catch(()=>null).then(i=>{const l=Object.keys(i?.k||{});if(!l.length)return b.click();b.textContent='Trotzdem abmelden';$('#e-s').innerHTML=`<p><b>Abmelden löscht die ANTON-Ergebnisse auf diesem Gerät</b> (${l.map(x=>e(kz(K(x)?.n||'Klasse'))).join(', ')}). Sie liegen nicht im Konto. Speichere vorher eine Sicherung.</p><div class="bs"><button class="btn" type="button" data-ansi>ANTON-Sicherung speichern</button></div>`});return}
    b.disabled=true;speicher.abmelden(!!b.dataset.sure).then(ok=>{if(ok)return location.reload();b.disabled=false;b.dataset.sure=1;b.textContent='Trotzdem abmelden';$('#e-s').innerHTML='<p>Einige Änderungen sind noch nicht hochgeladen, weil das Internet fehlt. Wenn du dich jetzt abmeldest, gehen sie verloren.</p>'}).catch(()=>location.reload())}
  else if('deck' in d){$('#deck').remove();side();const q=$('.mehr[data-art="loe"]');if(q)fuelle(S.step)}
  else if(d.blatt){const m=$(`.mehr[data-art="${d.art}"]`);m.querySelectorAll('.bl').forEach(q=>q.hidden=q.dataset.id!==d.blatt);fuelle(S.step);side()}
  else if('vorn' in d){const id=htmlVon(x0)?.id,q=document.querySelector('.bl.voll');STAND.delete(id);NEUSTAND.delete(id);speicher.loeschen('stand',id);BL['html'+id]=new Blatt(q,id)}
  else if('ek' in d)dlg('k',S.k);
  else if('ns' in d)dlg('s',null,d.ns?{nurMo:d.ns}:undefined);
  else if(d.es)dlg('s',d.es);
  else if(d.run)starte(d.run,d.at);
  else if(d.step){dr=false;go(+d.step);side()}
  else if(d.go)blaettern(+d.go);
  else if('last' in d){if(S.last!=null)go(S.last)}
  else if('rail' in d){mob.matches?dr=!dr:S.open=!S.open;side()}
  else if('full' in d){imVoll()?vollAus():vollAn()}
  else if('end' in d){if(endeT)endeMerken();schlafDarf();if(imVoll())vollAus();stop();standSichern();dr=false;S.v='home';S.open=S.vor??true;Object.values(BL).forEach(b=>b.ende());BL={};$('#stage').innerHTML='';view();MX.nachStunde(S.id)}
  else if('chk' in d){const an=b.getAttribute('aria-pressed')!=='true',q=x0.id+'|'+d.chk;if(an)MAW.delete(q);else MAW.add(q);b.setAttribute('aria-pressed',an)}
  else if(d.z)aktiv()?.zoom(d.z==='s'?'s':+d.z);
  else if(b.closest('#side')&&d.t){if(d.t==='go')tick?stop():startT();else if(+d.t)zeit(+d.t);else{stop();left=soll;clk()}}
  else if('tfm' in d){if(tfM()){MX.flyZu();tafel('');side()}else if(!tfGeht()){tafel('t');side()}else{const h=tfH();MX.flyListe(`<button type="button" data-tf="t"><b class="tkz">T</b>Nur Tafel</button><button type="button" data-tf="h"><b class="tkz">${h[1]}</b>${h[2]} und Tafel</button>`,b)}}
  else if('tf' in d){MX.flyZu();tafel(d.tf);side()}
  else if(d.pen){pen=d.pen;$('#tfl').innerHTML=tfL()}
  else if('undo' in d){if(!ink.length&&inkW){ink=inkW;inkW=null;skala()}else ink.pop();draw()}
  else if('wipe' in d){if(ink.length)inkW=ink;ink=[];skala();draw()}
});
mob.addEventListener('change',()=>{dr=false;side()});
/* Ein halb ausgefülltes Feld, das gerade nicht zu sehen ist, darf „Speichern“ nicht blockieren */
document.addEventListener('click',v=>{const b=v.target.closest?.('form button');if(!b||b.type!=='submit')return;const l=[...b.form.elements].filter(q=>q.matches('input,select,textarea')&&!q.disabled&&!q.validity.valid&&!q.getClientRects().length);if(!l.length)return;for(const q of l)q.disabled=true;setTimeout(()=>{for(const q of l)q.disabled=false},0)},true);
/* Manche Browser drücken den zuletzt benutzten Knopf erst beim Loslassen der Leertaste */
document.addEventListener('keyup',v=>{if(v.key===' '&&S.v==='run'&&MX.kzOffen()&&!document.querySelector('dialog[open]')&&!v.target.matches('input,textarea'))v.preventDefault()});
const R={d:0,an:false,rest:0,y:0,t:0,f:0,el:null};
function stillR(){cancelAnimationFrame(R.f);R.f=0;R.an=false;R.el=null}
function rolle(el,d){if(R.an&&R.d===d&&R.el===el)return;cancelAnimationFrame(R.f);Object.assign(R,{d,an:true,rest:60,el,y:el.scrollTop,t:performance.now()});
  const lauf=t=>{if(!R.el?.isConnected)return stillR();const w=Math.min(50,Math.max(0,t-R.t))/1000*el.clientHeight*.5;R.t=t;R.y=Math.min(el.scrollHeight-el.clientHeight,Math.max(0,R.y+R.d*w));R.rest-=w;el.scrollTop=R.y;if(R.an||R.rest>0)R.f=requestAnimationFrame(lauf);else stillR()};R.f=requestAnimationFrame(lauf)}
document.addEventListener('keyup',v=>{if(v.key==='ArrowUp'||v.key==='ArrowDown')R.an=false});addEventListener('blur',()=>{R.an=false});
/* Enter auf einem Knopf, der mit der Tabulatortaste gewählt wurde, drückt ihn wie gewohnt */
let perTab=false;document.addEventListener('pointerdown',()=>{perTab=false},true);document.addEventListener('keydown',v=>{if(v.key==='Tab')perTab=true},true);
document.addEventListener('keydown',v=>{if(document.querySelector('dialog[open]'))return;if(v.key==='Escape'&&dr){dr=false;return side()}
  if(S.v!=='run'||v.target.matches('input:not([type=checkbox],[type=radio]),textarea,select'))return;
  if(v.key==='Escape'&&EXA)return extra('');
  if(v.key===' '&&MX.kzOffen()){v.preventDefault();if(!v.repeat)MX.leertaste();return}
  if(v.key.toLowerCase()==='t'&&!v.metaKey&&!v.altKey&&(v.ctrlKey||v.key==='T')&&['Arbeitsblatt','Sicherung'].includes(steps(x0)[S.step]?.[0])){v.preventDefault();if(v.repeat)return;if(EXA)extra('');MX.flyZu();const w=tfGeht()?'h':'t';tafel(tfM()===w?'':w);return side()}
  if(v.key.toLowerCase()==='l'&&!v.metaKey&&!v.altKey&&(v.ctrlKey||v.key==='L')&&steps(x0)[S.step]?.[0]==='Sicherung'){v.preventDefault();if(v.repeat||!$('#deck'))return;if(EXA)extra('');if(tfM()==='t')tafel('');return $('[data-deck]').click()}
  if(v.metaKey||v.ctrlKey||v.altKey)return;
  if(perTab&&v.target.id==='tfg'&&/^Arrow/.test(v.key)){v.preventDefault();return tfTeil(TEIL+(v.key==='ArrowLeft'||v.key==='ArrowUp'?-.05:.05),true)}
  if(v.key==='Enter'){if(perTab&&v.target.closest('button,a,summary,input'))return;v.preventDefault();if(!v.repeat)blaettern(v.shiftKey?-1:1);return}
  /* Auf Arbeitsblatt und Lösung gehören die Pfeile dem Blatt */
  if(/^Arrow/.test(v.key)&&['Arbeitsblatt','Sicherung'].includes(steps(x0)[S.step]?.[0])){const b=EXA?null:aktiv();v.preventDefault();if(!b?.s)return;
    if(v.key==='ArrowLeft'||v.key==='ArrowRight')b.fein(v.key==='ArrowRight'?1:-1);else rolle(b.el,v.key==='ArrowDown'?1:-1);return}
  if(['PageDown','ArrowRight'].includes(v.key)){v.preventDefault();blaettern(1)}
  else if(['PageUp','ArrowLeft'].includes(v.key)){v.preventDefault();blaettern(-1)}
  else if(v.key==='m'&&!mob.matches){S.open=!S.open;side()}
  else if(v.key==='z'&&!v.metaKey&&!v.ctrlKey&&!v.altKey)MX.umschalten()});


/* ---------- Ansehen einer einzelnen Datei ---------- */
let sch=null;function schau(id){const d=D_(id);if(!d)return;$('#dvt').textContent=d.n;$('#dvb').innerHTML='<div class="bl voll"></div>';$('#dv').showModal();sch=new Blatt($('#dvb .bl'),id)}
$('#dv').addEventListener('close',()=>{sch?.ende();sch=null;$('#dvb').innerHTML='';standSichern()});

/* ---------- Sicherung und Übernahme ---------- */
function sicherung(){const o=planung();
  const l=document.createElement('a');l.href=URL.createObjectURL(new Blob([JSON.stringify(o)],{type:'application/json'}));l.download='Unterrichtsplaner_Sicherung_'+heute()+'.json';l.click();setTimeout(()=>URL.revokeObjectURL(l.href),5000)}
async function einlesen(f){let o;try{o=JSON.parse(await f.text())}catch(q){return say('Das ist keine passende Datei.')}
  const l=[];for(const a in LISTE)for(const[id,daten]of Object.entries(o[a]||{}))if(daten&&typeof daten==='object')l.push({art:a,id,daten});
  if(!l.length)return say('In dieser Datei steht nichts, was ich übernehmen kann.');
  await speicher.sichern(l);uebernimm(speicher.gemerkt());$('#de').close();S.v='home';view();say(`Übernommen: ${KL.length===1?'1 Klasse':KL.length+' Klassen'}, ${TH.length===1?'1 Thema':TH.length+' Themen'}, ${anz(ST.length)}.`)}

/* ---------- Start ---------- */
speicher.beiMeldung((w)=>{const vor=verb;verb=w;if(vor!==w&&ready)side();if(w==='offline'&&vor!=='offline'&&ready&&!($('#msg button')&&!$('#msg').hidden))say('Gerade kein Internet. Deine Änderungen sind auf dem Gerät gemerkt und werden später hochgeladen.')});
let stand0='',marke0='';
async function seitenHin(){if(S.v==='run')return;const T=satz();for(const k of KL.filter(k=>!k.arch&&BX.ober(k)))for(const th of new Set(DT.filter(d=>d.k===k.id&&d.t==='html').map(d=>d.th)))if(BX.paart(k,th))BX.nachziehen(T,k.id,th);if(!T.leer())await T.fertig()}
async function hole(){try{const z=await speicher.laden();zuletzt=Date.now();vorab1();if(S.v==='run'||document.querySelector('dialog[open]')){for(const{art,id,daten}of z)if(art==='stand'&&!NEUSTAND.has(id))STAND.set(id,daten);return}const j=JSON.stringify(z);if(ready&&j===stand0&&verb!=='offline')return;stand0=j;uebernimm(z);ready=true;view()}catch(q){if(q?.message==='abgemeldet')return neuAnmelden();verb='offline';if(!ready){ready=true;view()}else side()}}
let zuletzt=0;const vorab1=()=>setTimeout(vorab,1500);
/* Die Anmeldung ist ganz abgelaufen: Änderungen bleiben auf dem Gerät und gehen nach dem Anmelden raus */
function neuAnmelden(){if(S.v==='run'){verb='offline';return}$('#app').hidden=true;$('#login').hidden=false;$('#l-h').hidden=false;$('#l-h').textContent='Bitte melde dich neu an. Deine Änderungen sind noch auf diesem Gerät.'}
async function start(){
  $('#login').hidden=true;$('#app').hidden=false;
  uebernimm(speicher.gemerkt());ready=KL.length>0;try{BOL=await speicher.lokal.hole('bolle')||null;tonAn=await speicher.lokal.hole('ton')!==false}catch(q){}view();await hole();ready=true;zuletzt=Date.now();raeumV();seitenHin();await muellWeg();await korbAlt();autoSicher();speicher.teilen.alte().catch(()=>{});
}
/* Die Startseite geht mit der Uhr: neue Stunde, neuer Tag */
let zeitS=null;
setInterval(()=>{if(!ready||S.v==='run'||document.hidden||document.querySelector('dialog[open]'))return;
  const z=heute()+[...jetztK()||[]].join()+(naechste(ST.filter(akt).sort(by))?.id||'');if(zeitS!==null&&z!==zeitS){S.alle=false;view()}zeitS=z;
  if(speicher.cloud&&!hoch&&!speicher.wartet()&&Date.now()-zuletzt>300000){zuletzt=Date.now();speicher.marke().then(m=>{if(m!==marke0){marke0=m;hole()}},hole)}},15000);
addEventListener('visibilitychange',()=>{if(!document.hidden&&ready&&speicher.cloud&&S.v!=='run'&&Date.now()-zuletzt>30000){zuletzt=Date.now();speicher.schicke().then(hole)}});
/* Neue Fassung der Seite: von selbst nachladen, aber nie in einer Stunde oder bei offenem Fenster */
const fassung=t=>/app\.js\?v=(\w+)/.exec(t)?.[1]||'',meineF=fassung(document.querySelector('script[src*="app.js"]')?.src||'');let neueF='';
function frisch(){if(!neueF||S.v!=='home'||S.k||S.sel||S.cal||hoch||speicher.wartet()||document.querySelector('dialog[open]')||$('#l-p').value||$('#l-m').value)return;
  try{if(sessionStorage.getItem('fassung')===neueF)return;sessionStorage.setItem('fassung',neueF)}catch(q){return}location.reload()}
async function schauNeu(){if(!meineF||navigator.onLine===false)return;
  try{const a=await fetch(location.pathname,{cache:'reload'});if(!a.ok)return;const v=fassung(await a.text());neueF=v&&v!==meineF?v:'';frisch()}catch(q){}}
schauNeu();setInterval(schauNeu,300000);setInterval(()=>{if(!document.hidden)frisch()},15000);
addEventListener('visibilitychange',()=>{if(!document.hidden)schauNeu()});
$('#lf').onsubmit=async v=>{v.preventDefault();const b=$('#l-b'),h=$('#l-h');b.disabled=true;h.hidden=true;
  try{await speicher.anmelden($('#l-m').value.trim(),$('#l-p').value,$('#l-f').checked);$('#l-p').value='';await speicher.start();start()}
  catch(q){h.hidden=false;h.textContent=/invalid|credentials/i.test(q.message||'')?'E-Mail oder Passwort stimmt nicht.':/fetch|network|load failed/i.test(q.message||'')?'Keine Verbindung zu Supabase. Prüfe das Internet. Nach langer Pause musst du das Projekt in Supabase vielleicht erst wieder starten.':'Anmelden ging nicht: '+(q.message||'unbekannter Fehler')}b.disabled=false};
const hin=(o,zeig)=>{S.cal=null;Object.assign(S,{p:false,sel:null,...o});if(zeig){view();$('#pre').scrollTop=0}};
BX.start({$,e,ic,S,K,D_,jetztZ,DD,fmt,long,iso,plus,montag,heute,kurz,nid,pur,satz,save,by,vb,view,say,stufeK,slots,frei,freiG,hatZeiten,tdoc,leerS,lesDoc,sammle,ladeHoch,ausDoc,tausche,satzD,stufe,nv,vorn,titelG,titelAus,ganzTh,mini,stZeile,dlg,ARB,zweimal,dateienLoeschen,ver:()=>VER,WC:()=>WC,dn,gleichS,gleichN,ST:()=>ST,DT:()=>DT});
MX.start({kaM,zeitT,hakCl,stoff:BX.stoff,$,e,ic,S,STAND,K,D_,holePdf,endeMerken,kzStand,kl,kz,tn,anz,fmt,long,DD,plus,montag,heute,spanne,uhrK,nid,pur,satz,save,by,sk,vb,akt,istV,sortK,say,zweimal,view,hin,speicher,vormerken,schulfrei,slotNach,hatZeiten,zeitenW,schultag,htmlVon,tdoc,ordner,wochen,setzW,leerS,eintr,plan,themaAm,themaT,naechsterT,geheim,istLoe,nv,kern,abNr,titelAus,vorn,lat,
  anton:antonHole,schubladeZu:()=>{if(mob.matches&&dr){dr=false;side()}},KL:()=>KL,ST:()=>ST,TH:()=>TH,WC:()=>WC,DT:()=>DT});
try{if(await speicher.start())start();else $('#login').hidden=false}catch(q){$('#login').hidden=false}
if('serviceWorker'in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});
