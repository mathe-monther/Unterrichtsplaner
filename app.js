/* Unterrichtsplaner */
import{speicher}from'./speicher.js?v=9522df5b';
const $=q=>document.querySelector(q),e=s=>String(s??'').replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);
const P={menu:'M4 6h16M4 12h16M4 18h16',up:'M6 15l6-6 6 6',down:'M6 9l6 6 6-6',left:'M15 6l-6 6 6 6',play:'M8 5l11 7-11 7z',swap:'M7 4L3 8l4 4M3 8h14M17 12l4 4-4 4M21 16H7',full:'M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5',x:'M6 6l12 12M18 6L6 18',house:'M4 11l8-7 8 7v9h-6v-6h-4v6H4z',pen:'M4 20h4L19 9l-4-4L4 16z',board:'M3 5h18v12H3zM8 21l4-4 4 4',ok:'M4 12l5 5L20 6',undo:'M8 5L4 9l4 4M4 9h10a5 5 0 0 1 0 10h-4',bin:'M5 7h14M9 7V4h6v3M7 7l1 13h8l1-13',cal:'M4 6h16v14H4zM4 11h16M8 3v5M16 3v5',fold:'M3 6h6l2 3h10v11H3z',copy:'M9 9h11v11H9zM5 15H4V4h11v1',web:'M4 5h16v14H4zM4 9h16M7 7h.01M10 7h.01',blatt:'M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h6',hoch:'M12 16V4M7 9l5-5 5 5M4 20h16',rad:'M12 9a3 3 0 1 0 0 6a3 3 0 0 0 0-6zM12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.2 2.2M16.2 16.2l2.2 2.2M18.4 5.6l-2.2 2.2M7.8 16.2l-2.2 2.2',klein:'M9 4v5H4M20 9h-5V4M15 20v-5h5M4 15h5v5',auge:'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 9a3 3 0 1 0 0 6a3 3 0 0 0 0-6z',zu:'M4 4l16 16M10 5.2A10 10 0 0 1 12 5c6 0 10 7 10 7a18 18 0 0 1-3.2 3.9M6.6 6.7A17 17 0 0 0 2 12s4 7 10 7a10 10 0 0 0 5-1.4M9.9 9.9a3 3 0 0 0 4.2 4.2',plus:'M12 5v14M5 12h14',right:'M9 6l6 6-6 6',edit:'M4 20h4L19 9l-4-4L4 16z'};
const ic=n=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="${P[n]}"/></svg>`;



let S={v:'home',k:null,f:null,sel:null,p:false,id:null,step:0,last:null,open:true},KL=[],ST=[],TH=[],PL=[],WC=[],DT=[],ready=false,x0=null,dr=false,taf=false,verb='ok';
const STAND=new Map();
const mob=matchMedia('(max-width:760px)'),offen=()=>mob.matches?dr:S.open;
const iso=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const DD=d=>{const[y,m,t]=d.split('-');return new Date(y,m-1,t)},fmt=(d,o)=>DD(d).toLocaleDateString('de-DE',o),long={weekday:'long',day:'numeric',month:'long'};
const by=(a,b)=>(a.d+a.z).localeCompare(b.d+b.z),K=id=>KL.find(k=>k.id===id);
const TN=['#d5e8e4','#fadfd1','#dde4f3','#f7eab8','#ecdcea','#deeacb'],FN=['Mint','Pfirsich','Hellblau','Gelb','Flieder','Hellgrün'];
const tn=k=>`--t:${TN[k?.c>=0?k.c%6:Math.max(0,KL.indexOf(k))%6]}`,dt=(s,k)=>`<div class="dt tl" style="${tn(k)}">${fmt(s.d,{weekday:'short'}).replace('.','')}<b>${DD(s.d).getDate()}.</b>${fmt(s.d,{month:'short'}).replace('.','')}</div>`;
const say=t=>{const m=$('#msg');m.textContent=t;m.hidden=false;clearTimeout(say.t);say.t=setTimeout(()=>m.hidden=true,6000)};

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
const stufeK=k=>+(k.n.match(/\d+/)?.[0]??99),sortK=()=>[...KL].sort((a,b)=>stufeK(a)-stufeK(b)||/^\d/.test(kz(b.n))-/^\d/.test(kz(a.n))||kz(a.n).localeCompare(kz(b.n),'de',{numeric:true}));
/* Ordner einer Klasse: aus den Stunden und aus leeren, selbst angelegten Themen */
const spanne=(a,b)=>{const f=d=>{const x=DD(d);return`${x.getDate()}.${x.getMonth()+1}.`};return a===b?f(a):f(a)+' bis '+f(b)};
/* Jahresplan: gehört zur Klasse, wenn das Fach Mathematik ist und der Name mit dem Jahrgang beginnt */
const planId=k=>{const j=/mathe/i.test(k.f)&&kz(k.n).match(/^(\d+)\s*[a-zäöü]?$/i);return j?j[1]:'k:'+k.id};
const plan=k=>{if(!k)return;const j=/mathe/i.test(k.f)&&!/q\s*[1-4]/i.test(k.n)&&kz(k.n).match(/^\d+/)?.[0];return PL.find(p=>p.id==='k:'+k.id)||j&&PL.find(p=>p.id===j)};
const eintr=k=>{const p=plan(k),v=k?.niv??1;return p?p.e.filter(q=>q.niv==null||v===2||q.niv===v).map(q=>{const t=q.a==='th'&&TH.find(x=>x.k===k.id&&x.p===q.id);return t?{...q,n:t.n,von:t.von||q.von,bis:t.bis||t.von||q.bis,lek:t.lek??q.lek}:q}).sort((a,b)=>a.von.localeCompare(b.von)):[]};
const amTag=(k,d)=>eintr(k).filter(q=>q.von<=d&&d<=q.bis);
const nameVon=(k,q)=>TH.find(t=>t.k===k&&t.p===q.id)?.n??ordner(k).map(o=>o[0]).find(n=>!tdoc(k,n)?.p&&(n.toLowerCase()===q.n.toLowerCase()||q.s&&n.toLowerCase().includes(q.s)));
const eigene=k=>k?TH.filter(x=>x.k===k.id&&x.von).sort((a,b)=>a.von.localeCompare(b.von)).map(x=>({id:'t:'+x.id,n:x.n,von:x.von,bis:x.bis||x.von,lek:x.lek||''})):[];
const passt=(t,q)=>!!t&&(q.id===t.p||q.id==='t:'+t.id);
const dran=k=>{const t=heute(),l=plan(k)?eintr(k).filter(q=>q.a==='th'):eigene(k);const a=l.filter(q=>q.von<=t&&t<=q.bis);if(a.length)return{jetzt:true,q:a};const n=l.find(q=>q.von>t);return n&&{jetzt:false,q:l.filter(q=>q.von===n.von)}};
const schultag=(k,d)=>{for(let i=0;i<60;i++){const w=DD(d).getDay();if(w%6&&!ferien(d)&&!amTag(k,d).some(q=>q.a==='f'))break;const x=DD(d);x.setDate(x.getDate()+1);d=iso(x)}return d};
const lekT=q=>q.lek?`, LEK: ${e(q.lek)}`:'',ueb=t=>`<h1 ${t.split(/[\s-]/).some(w=>w.length>13)?'class="lw"':''}>${e(t)}</h1>`;
const frueher=(k,[n,l])=>{const b=tdoc(k,n)?.bis;return!!b&&b<heute()&&!naechste(l)};
const ordner=k=>{const l=ST.filter(s=>s.k===k).sort(by),m=new Map();for(const s of l)if(s.th)m.set(s.th,[...(m.get(s.th)||[]),s]);for(const q of TH)if(q.k===k&&!m.has(q.n))m.set(q.n,[]);const z=([n,l])=>tdoc(k,n)?.von||l[0]?.d||'9';return[...m].sort((a,b)=>z(a).localeCompare(z(b)))};
const naechste=l=>l.find(s=>!vb(s)),vb=s=>{const[h,m]=(s.z||'23:59').split(':');const j=Date.now(),b=DD(s.d).setHours(+h,+m);return DD(s.d).setHours(0,ende({...s,z:s.z||'23:59'})+10)<j||b<=j&&ST.some(q=>q.d===s.d&&q.z>s.z&&K(q.k)&&DD(q.d).setHours(...q.z.split(':').map(Number))<=j)},kz=n=>n.replace(/^klasse\s+/i,''),kl=n=>/klasse|kurs/i.test(n)?n:'Klasse '+n,woch=n=>n===1?'1 Woche':n+' Wochen',anz=n=>n===1?'1 Stunde':n+' Stunden',kurz=d=>fmt(d,{weekday:'short',day:'numeric',month:'short'});
const wahl=()=>S.sel?ST.find(s=>s.id===S.sel):S.k?null:naechste(ST.filter(s=>K(s.k)).sort(by));


/* Länge einer Stunde, wenn kein Ende eingetragen ist */
const inMin=z=>{const[h,m]=z.split(':');return+h*60+ +m};
function takt(){let m=99;for(const k of KL)for(const p of zpVon(k))for(const l of Object.values(p.t))for(const[a,b]of l)if(b){const d=inMin(b)-inMin(a);if(d>=35&&d<m)m=d}return m>90?45:m}
/* Ende einer Stunde in Minuten */
const ende=s=>inMin(s.bis||slots(K(s.k),s.d).find(q=>q[0]===s.z)?.[1]||'')||inMin(s.z)+takt();
/* Klassen, die gerade laufen oder heute als Nächstes kommen; null heißt: heute kommt nichts mehr */
function jetztS(){const t=heute(),x=new Date(),j=x.getHours()*60+x.getMinutes(),c=[];
  for(const s of ST)if(s.d===t&&s.z&&K(s.k)&&ende(s)+10>j)c.push([inMin(s.z),s.k,s]);
  for(const k of KL)if(!frei(k.id,t))for(const[z,b]of slots(k,t))if((inMin(b)||inMin(z)+takt())+10>j)c.push([inMin(z),k.id]);
  if(!c.length)return null;const da=c.filter(q=>q[0]<=j),z=da.length?Math.max(...da.map(q=>q[0])):Math.min(...c.map(q=>q[0])),l=c.filter(q=>q[0]===z);return{z,k:new Set(l.map(q=>q[1])),st:l.find(q=>q[2])?.[2]}}
const jetztK=()=>jetztS()?.k||null;
const zeigK=()=>{const j=S.alle?null:jetztK();return j?sortK().filter(k=>j.has(k.id)||k.id===S.k):sortK()};
const nurK=()=>{const j=jetztK();return j&&KL.length>j.size?sortK().filter(k=>j.has(k.id)):null};
const alleT=()=>S.alle?'Nur '+nurK().map(k=>kz(k.n)).join(' und ')+' zeigen':'Andere Klassen zeigen';
const alleB=()=>nurK()?`<button class="btn lite" data-alle aria-pressed="${!!S.alle}">${ic(S.alle?'zu':'auge')}${e(alleT())}</button>`:'';

/* ---------- Speichern ---------- */
const LISTE={klassen:()=>KL,themen:()=>TH,stunden:()=>ST,plan:()=>PL,wochen:()=>WC,dateien:()=>DT};
const setze=(art,id,daten)=>{const a=LISTE[art](),o=a.find(i=>i.id===id);if(o){for(const k in o)if(k!=='id')delete o[k];Object.assign(o,daten)}else a.push({id,...daten})};
const pur=({id,...d})=>d;
async function save(art,id,daten){setze(art,id,daten);try{await speicher.sichern([{art,id,daten}])}catch(q){say('Das konnte nicht gespeichert werden. Ist der Speicher auf dem Gerät voll?')}}
async function del(art,id){const a=LISTE[art](),i=a.findIndex(q=>q.id===id);if(i>=0)a.splice(i,1);try{await speicher.loeschen(art,id)}catch(q){say('Das konnte nicht gelöscht werden. Bitte versuche es noch einmal.')}}
const nid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,8);
function uebernimm(z){
  KL=[];ST=[];TH=[];PL=[];WC=[];DT=[];
  for(const{art,id,daten}of z){if(art==='stand')STAND.set(id,daten);else if(LISTE[art])LISTE[art]().push({id,...daten})}
  for(const s of ST){s.ab=[].concat(s.ab||[]).filter(i=>D_(i));s.loe=[].concat(s.loe||[]).filter(i=>D_(i));if(!D_(s.html))s.html=''}
  for(const w of WC)if(!D_(w.html))w.html='';
}
const D_=id=>id&&DT.find(d=>d.id===id);

/* ---------- Wochen: ein Ordner hat Wochen, eine Woche hat ihre HTML-Datei und die Stunden ---------- */
const plus=(d,n)=>{const x=DD(d);x.setDate(x.getDate()+n);return iso(x)},montag=d=>plus(d,-((DD(d).getDay()+6)%7));
const wdoc=(k,th,mo)=>WC.find(w=>w.k===k&&w.th===th&&w.mo===mo);
/* Ferien gelten für alle Klassen, auch wenn eine noch keinen Jahresplan hat */
const ferien=d=>PL.some(p=>p.e?.some(q=>q.a==='f'&&q.von<=d&&d<=q.bis));
const frei=(k,d)=>ferien(d)||amTag(K(k),d).some(q=>q.a==='f');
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
const benutzt=id=>ST.some(s=>s.html===id||s.ab.includes(id)||s.loe.includes(id))||WC.some(w=>w.html===id);
/* Stundenplan einer Klasse: zp = [{ab:'2026-08-24',t:{1:[['08:00','08:40']]}}]. Es gilt der jüngste Eintrag, der schon begonnen hat. */
const altZt=zt=>Object.fromEntries(Object.entries(zt).map(([w,q])=>{const l=q.filter(Boolean);return[w,l.length===2&&inMin(l[1])-inMin(l[0])<=60?[l]:l.map(z=>[z,''])]}));
const zpVon=k=>k?.zp?.length?k.zp:k?.zt?[{ab:'',t:altZt(k.zt)}]:[];
const zpAm=(k,d)=>[...zpVon(k)].sort((a,b)=>a.ab.localeCompare(b.ab)).filter(p=>p.ab<=d).at(-1);
/* aus: ausgefallene Termine [Tag, Zeit, 1 = Rest ist gerückt], ex: zusätzliche Termine [Tag, von, bis] */
const slots=(k,d)=>{const l=(zpAm(k,d)?.t[DD(d).getDay()]||[]).filter(q=>!k.aus?.some(a=>a[0]===d&&a[1]===q[0])),x=(k?.ex||[]).filter(q=>q[0]===d&&!l.some(y=>y[0]===q[1])).map(q=>[q[1],q[2]||'']);return x.length?[...l,...x].sort((a,b)=>a[0].localeCompare(b[0])):l};
const hatZeiten=k=>zpVon(k).some(p=>Object.values(p.t).some(l=>l.length));
const zeitenW=(k,mo)=>k?[0,1,2,3,4,5].flatMap(i=>{const d=plus(mo,i);return frei(k.id,d)?[]:slots(k,d).map(([z,bis])=>({d,z,bis}))}):[];
const offeneZeiten=(k,mo)=>zeitenW(K(k),mo).filter(q=>!ST.some(s=>s.k===k&&s.d===q.d&&s.z===q.z));
async function stundenAnlegen(k,th,mo){
  const da=ST.filter(s=>s.k===k&&s.th===th&&montag(s.d)===mo).length,neu=offeneZeiten(k,mo).map((q,i)=>({art:'stunden',id:nid()+i,daten:{k,th,...q,st:'Stunde '+(da+i+1),m:K(k).m||'',ha:'',html:'',ab:[],loe:[],min:'15'}}));
  for(const n of neu)setze(n.art,n.id,n.daten);if(neu.length)await speicher.sichern(neu);return neu.length;
}

/* ---------- Dateien hochladen und verteilen ---------- */
const MB=b=>b>1e6?(b/1048576).toLocaleString('de-DE',{maximumFractionDigits:1})+' MB':Math.max(1,Math.round(b/1024))+' KB';
const typ=n=>/\.html?$/i.test(n)?'html':/\.pdf$/i.test(n)?'pdf':/\.(png|jpe?g|webp|gif)$/i.test(n)?'bild':'';
const istLoe=n=>/l(ö|oe|o)s(ung|g)|\blsg\b|_lsg|musterl/i.test(n),istSonst=n=>/checkliste|klassenarbeit|probearbeit|test\b/i.test(n);
/* GR-ER steht immer vorn und ist beim Öffnen gewählt */
const vorn=l=>{const w=i=>{const s=stufe(D_(i)?.n||'');return s==='GR-ER'?0:s?2:1};return l.map((i,n)=>[w(i),n,i]).sort((a,b)=>a[0]-b[0]||a[1]-b[1]).map(q=>q[2])};
const stufe=n=>/flum/i.test(n)?'FLuM':/gr[\s_-]*er/i.test(n)?'GR-ER':/(^|[^a-z])fl([^a-z]|$)/i.test(n)?'FL':'';
/* „AB01“, „AB 1“, „AB_01“: die Nummer allein entscheidet, was zusammengehört */
const abNr=n=>n.replace(/\.[a-z]+$/i,'').match(/(?:^|[^a-zäöüß])ab[\s_-]*0*(\d+(?:[.,]\d+)?)/i)?.[1]||'';
const kern=n=>abNr(n)?'ab'+abNr(n):n.toLowerCase().replace(/\.[a-z]+$/,'').replace(/muster|l(ö|oe|o)s(ungen|ung|g)|lsg|flum|gr[\s_-]*er|(^|[^a-z])fl(?=[^a-z]|$)|arbeitsblatt|(^|[^a-z])ab(?=[^a-z]|$)/g,' ').replace(/[^a-z0-9äöüß]+/g,'');
const titelAus=n=>n.replace(/\.[a-z]+$/i,'').replace(/_/g,' ').replace(/(?<![a-zäöüß])(flum|gr[\s-]*er|fl|ma[\s-]*\d+|arbeitsblatt|ab[\s-]*\d*(?:[.,]\d+)?|(?:muster)?l(?:ö|oe)sung(?:en)?)(?![a-zäöüß])/gi,' ').replace(/^[\s\d.,-]+/,'').replace(/\s+/g,' ').replace(/[\s-]+$/,'').trim();
const nummer=n=>n.match(/\d+/)?.[0]?.replace(/^0+/,'')||'';
const kurzName=d=>stufe(d.n)||d.n.replace(/\.[a-z]+$/i,'').replace(/_/g,' ');
async function hochladen(files,ziel){
  const gut=[],raus=[];
  for(const f of files){const n=f.name.normalize('NFC');if(!typ(n))raus.push(n);else if(f.size>50*1048576)raus.push(n+' (über 50 MB)');else gut.push([n,f])}
  if(!gut.length){say(raus.length?'Das geht hier nicht: '+raus.slice(0,3).join(', ')+'. Speichere Word-Dateien bitte als PDF.':'Keine Datei gewählt.');return[]}
  const neu=[];let i=0;
  for(const[n,f]of gut){
    say(`Datei ${++i} von ${gut.length} wird gespeichert …`,60000);
    const id=nid(),t=typ(n),b=new Blob([f],{type:t==='html'?'text/html':t==='pdf'?'application/pdf':f.type||'image/png'});
    try{await speicher.dateiHoch(id,b)}catch(q){say(`„${n}“ konnte nicht gespeichert werden. Bitte prüfe das Internet und versuche es noch einmal.`);break}
    await save('dateien',id,{n,t,g:f.size,k:ziel.k,th:ziel.th||'',mo:ziel.mo||''});neu.push(D_(id));
  }
  neu.sort((a,b)=>a.n.localeCompare(b.n,'de',{numeric:true}));
  neu.raus=raus;return neu;
}
/* Eine ganze Woche auf einmal: HTML für die Woche, Arbeitsblätter der Reihe nach, Lösungen zum passenden Blatt */
async function wocheFuellen(files,{k,th,mo}){
  if(ST.filter(s=>s.k===k&&s.th===th&&montag(s.d)===mo).length===0&&[...files].some(f=>typ(f.name)!=='html'))await stundenAnlegen(k,th,mo);
  const neu=await hochladen(files,{k,th,mo});if(!neu.length)return view();
  const st=ST.filter(s=>s.k===k&&s.th===th&&montag(s.d)===mo).sort(by),geaendert=new Set();let verteilt=0;
  const html=neu.filter(d=>d.t==='html');
  if(html.length===1){await wocheSetzen(k,th,mo,{html:html[0].id});verteilt++}
  else html.forEach((d,i)=>{if(st[i]){st[i].html=d.id;geaendert.add(st[i]);verteilt++}});
  const rest=neu.filter(d=>d.t!=='html'&&!istSonst(d.n)),gr=new Map();
  for(const d of rest.filter(d=>!istLoe(d.n))){const q=kern(d.n)||d.n;gr.set(q,[...(gr.get(q)||[]),d])}
  const hat=(s,q)=>s.ab.some(i=>kern(D_(i)?.n||'')===q);
  for(const[q,l]of gr){const s=st.find(s=>q&&hat(s,q))||st.find(s=>!s.ab.length);if(!s)continue;s.ab=[...s.ab,...l.map(d=>d.id)];geaendert.add(s);verteilt+=l.length}
  for(const d of rest.filter(d=>istLoe(d.n))){const q=kern(d.n),nr=nummer(d.n),s=st.find(s=>q&&hat(s,q))||st.find(s=>nr&&s.ab.some(i=>nummer(D_(i)?.n||'')===nr))||(abNr(d.n)?null:st.find(s=>s.ab.length&&!s.loe.length));if(!s)continue;s.loe=[...s.loe,d.id];geaendert.add(s);verteilt++}
  for(const s of geaendert)if(/^Stunde \d+$/.test(s.st)&&s.ab.length){const q=D_(s.ab.find(i=>!stufe(D_(i).n))||s.ab[0]).n,n=titelAus(q);if(n.length>3)s.st=n;else if(abNr(q))s.st='Arbeitsblatt '+abNr(q)}
  if(geaendert.size)await speicher.sichern([...geaendert].map(s=>({art:'stunden',id:s.id,daten:pur(s)})));
  view();say(`${neu.length===1?'1 Datei':neu.length+' Dateien'} gespeichert`+(verteilt<neu.length?`, ${neu.length-verteilt} davon unter „Weitere Dateien“.`:' und verteilt.')+(neu.raus.length?` Nicht möglich: ${neu.raus.slice(0,2).join(', ')}. Word bitte als PDF speichern.`:''));
}
async function fachFuellen(files,s,feld){
  const neu=await hochladen(files,{k:s.k,th:s.th,mo:montag(s.d)});if(!neu.length)return;
  if(feld==='html')s.html=neu[0].id;else for(const d of neu){const f=feld==='ab'&&istLoe(d.n)?'loe':feld;s[f]=[...s[f],d.id]}
  await save('stunden',s.id,pur(s));view();say('Gespeichert.');
}
let wahlZiel=null;
const waehle=z=>{wahlZiel=z;const i=$('#datei');i.multiple=z.feld!=='html'&&z.feld!=='whtml';i.accept=/html/.test(z.feld||'')?'.html,.htm':z.feld?'.pdf,image/*,.html,.htm':'.html,.htm,.pdf,image/*';i.value='';i.click()};
$('#datei').onchange=v=>{const f=[...v.target.files],z=wahlZiel;if(f.length&&z)ab_(f,z)};
function ab_(f,z){if(z.import)return einlesen(f[0]);if(z.logo)return logoNeu(f[0]);if(z.plan)return planLesen(f[0]);if(z.feld==='whtml'||!z.feld)return wocheFuellen(f,z);const s=ST.find(q=>q.id===z.s);if(s)return fachFuellen(f,s,z.feld)}
const zielVon=el=>{const w=el.closest('[data-woche]');if(w)return{k:S.k,th:S.f,mo:w.dataset.woche};const s=el.closest('[data-fach]');return s&&{s:s.dataset.st,feld:s.dataset.fach}};
let gezogen=null;const markiere=el=>{if(gezogen!==el){gezogen?.classList.remove('zieh');gezogen=el;el?.classList.add('zieh')}};
addEventListener('dragover',v=>{if(!v.dataTransfer?.types?.includes('Files'))return;v.preventDefault();markiere(v.target.closest?.('[data-woche],[data-fach]')||null)});
addEventListener('dragleave',v=>{if(!v.relatedTarget)markiere(null)});
addEventListener('drop',v=>{if(!v.dataTransfer?.files?.length)return;v.preventDefault();markiere(null);const z=v.target.closest&&zielVon(v.target);if(z)ab_([...v.dataTransfer.files],z);else say('Zieh die Dateien direkt auf eine Woche oder auf eine Stunde.')});
async function dateiLoeschen(id){try{await speicher.dateiWeg(id)}catch(q){return say('Die Datei konnte nicht gelöscht werden. Bitte versuche es noch einmal.')}
  for(const s of ST)if(s.html===id||s.ab.includes(id)||s.loe.includes(id)){if(s.html===id)s.html='';s.ab=s.ab.filter(i=>i!==id);s.loe=s.loe.filter(i=>i!==id);await save('stunden',s.id,pur(s))}
  for(const w of WC)if(w.html===id)await save('wochen',w.id,{...pur(w),html:''});
  STAND.delete(id);await speicher.loeschen('stand',id);await del('dateien',id);view()}

/* ---------- Dateien anzeigen ---------- */
let pdfjs=null;const holePdf=async()=>{if(!pdfjs){pdfjs=await import('./lib/pdf.js');pdfjs.GlobalWorkerOptions.workerSrc=new URL('lib/pdf.worker.js',location.href.replace(/[^/]*([?#].*)?$/,'')).href}return pdfjs};
class Blatt{
  constructor(el,id){this.el=el;this.id=id;this.z=1;el.classList.add('blatt');el.innerHTML='<p class="lade">Wird geladen …</p>';this.lade().catch(q=>{el.innerHTML=`<div class="fill leer"><h2>Datei nicht erreichbar</h2><p>${e(D_(id)?.n||'')}<br>Prüfe das Internet und öffne den Schritt noch einmal.</p></div>`})}
  async lade(){
    const d=D_(this.id),b=await speicher.datei(this.id);
    if(d.t==='html'){this.el.innerHTML='';this.el.append(await rahmen(this.id,b));return}
    if(d.t==='bild'){const i=new Image;i.src=URL.createObjectURL(b);i.alt=d.n;await i.decode();this.s=[{v:i.naturalHeight/i.naturalWidth,el:i}]}
    else{const p=await(await holePdf()).getDocument({data:await b.arrayBuffer()}).promise;this.s=[];for(let n=1;n<=p.numPages;n++){const q=await p.getPage(n),v=q.getViewport({scale:1}),c=document.createElement('div');c.className='seite';this.s.push({q,b:v.width,v:v.height/v.width,el:c})}}
    this.el.innerHTML='';const w=document.createElement('div');w.className='seiten';this.s.forEach(x=>w.append(x.el));this.el.append(w);
    this.io=new IntersectionObserver(l=>l.forEach(x=>{const y=this.s.find(q=>q.el===x.target);y.da=x.isIntersecting;if(y.da)this.male(y)}),{root:this.el,rootMargin:'60%'});
    this.ro=new ResizeObserver(()=>{clearTimeout(this.t);this.t=setTimeout(()=>this.mass(),120)});this.ro.observe(this.el);this.mass();this.s.forEach(x=>this.io.observe(x.el));if(S.v==='run')side();
  }
  mass(){if(!this.s||!this.el.clientWidth)return;const o=this.el.scrollTop/(this.el.scrollHeight||1);for(const x of this.s){const b=Math.max(120,(this.el.clientWidth-24)*this.z);x.el.style.width=b+'px';x.el.style.height=b*x.v+'px';if(x.da)this.male(x)}this.el.scrollTop=o*this.el.scrollHeight}
  async male(x){if(!x.q)return;const b=parseFloat(x.el.style.width);if(x.g===b)return;x.g=b;const r=Math.min(devicePixelRatio||1,2.5),sk=Math.min(b*r/x.b,5000/x.b),v=x.q.getViewport({scale:sk}),c=document.createElement('canvas');c.width=v.width;c.height=v.height;x.auf?.cancel();x.auf=x.q.render({canvasContext:c.getContext('2d'),viewport:v});try{await x.auf.promise;x.el.replaceChildren(c)}catch(q){}}
  zoom(n){if(n===0)this.z=1;else if(n==='s')this.z=Math.min(1,(this.el.clientHeight-24)/((this.el.clientWidth-24)*(this.s?.[0]?.v||1.414)));else this.z=Math.min(4,Math.max(.3,+(this.z+n*.15).toFixed(2)));this.mass()}
  ende(){this.io?.disconnect();this.ro?.disconnect()}
}
/* HTML-Seiten laufen abgeschirmt. Der kleine Vorspann merkt sich, was die Seite speichert und wie weit gescrollt wurde. */
const VOR=P=>`<script>(()=>{const P=${JSON.stringify(P).replace(/</g,'\\u003c')};let t=0;const raus=()=>{clearTimeout(t);t=setTimeout(()=>parent.postMessage({mappe:1,s:Object.fromEntries(m),y:scrollY},'*'),250)};
const m=new Map(Object.entries(P.s||{}));const bau=(m,f)=>new Proxy({getItem:a=>m.has(a+'')?m.get(a+''):null,setItem:(a,b)=>{m.set(a+'',b+'');f()},removeItem:a=>{m.delete(a+'');f()},clear:()=>{m.clear();f()},key:i=>[...m.keys()][i]??null},{get:(o,k)=>k==='length'?m.size:k in o?o[k]:m.get(k),set:(o,k,v)=>{m.set(k,v+'');f();return true},deleteProperty:(o,k)=>{m.delete(k);f();return true},ownKeys:()=>[...m.keys()],getOwnPropertyDescriptor:(o,k)=>m.has(k)?{value:m.get(k),enumerable:true,configurable:true}:undefined,has:(o,k)=>m.has(k)||k in o});
for(const[n,q,f]of[['localStorage',m,raus],['sessionStorage',new Map,()=>{}]])try{Object.defineProperty(window,n,{value:bau(q,f),configurable:true})}catch(_){}
addEventListener('scroll',raus,{passive:true});addEventListener('load',()=>{if(P.y)scrollTo(0,P.y)});
addEventListener('keydown',e=>{const h=document.documentElement;if(e.key==='PageDown'&&scrollY+innerHeight>=h.scrollHeight-4||e.key==='PageUp'&&scrollY<4){e.preventDefault();parent.postMessage({mappe:1,taste:e.key},'*')}})})()<\/script>`;
async function rahmen(id,b){const t=await b.text(),f=document.createElement('iframe'),v=VOR(STAND.get(id)||{});f.sandbox='allow-scripts allow-modals allow-forms allow-popups allow-downloads allow-pointer-lock';f.allow='fullscreen';f.title=D_(id)?.n||'Einstieg';f.dataset.datei=id;
  f.srcdoc=/<head[^>]*>/i.test(t)?t.replace(/<head[^>]*>/i,x=>x+v):/<!doctype[^>]*>/i.test(t)?t.replace(/<!doctype[^>]*>/i,x=>x+v):v+t;return f}
const NEUSTAND=new Set();
addEventListener('message',v=>{if(!v.data?.mappe)return;const f=[...document.querySelectorAll('iframe[data-datei]')].find(q=>q.contentWindow===v.source);if(!f)return;
  if(v.data.taste)return S.v==='run'&&go(S.step+(v.data.taste==='PageDown'?1:-1));
  if(JSON.stringify(v.data.s).length<200000){STAND.set(f.dataset.datei,{s:v.data.s,y:v.data.y});NEUSTAND.add(f.dataset.datei)}});
const standSichern=()=>{const l=[...NEUSTAND].filter(D_).map(id=>({art:'stand',id,daten:STAND.get(id)}));NEUSTAND.clear();if(l.length)speicher.sichern(l).catch(()=>{})};
addEventListener('visibilitychange',()=>{if(document.hidden)standSichern()});

/* ---------- Rechts: Übersicht, Klasse, Jahresplan, Thema oder Stunde ---------- */
const TM={day:'numeric',month:'long'};
/* Oben auf der Startseite: der Schriftzug, darunter die nächste Stunde oder der heutige Tag */
const kopfStart=h=>`<div id="hero" class="start"><h1 aria-label="Mathematik">${$('#wort').innerHTML}</h1><div class="jz">${h}</div></div>`;
const heuteText=o=>{if(o){const k=K([...o.k][0]);return`<div><p>Heute, ${String(o.z/60|0).padStart(2,'0')}:${String(o.z%60).padStart(2,'0')} Uhr</p><h2>${e(kl(k.n))}</h2><p>Für diese Stunde ist noch nichts eingetragen.</p></div><div class="bs"><button class="btn go" data-pk="${e(k.id)}">Klasse öffnen</button><button class="btn lite" data-ausk="${e(k.id)}|${heute()}|${String(o.z/60|0).padStart(2,'0')}:${String(o.z%60).padStart(2,'0')}">Fällt aus</button></div>`}
  const t=heute(),f=PL.flatMap(p=>p.e||[]).find(q=>q.a==='f'&&q.von<=t&&t<=q.bis);
  return f?`<div><p>${fmt(t,long)}</p><h2>${e(f.n)}</h2><p>Noch bis ${fmt(f.bis,long)}. Für die Zeit danach ist noch keine Stunde eingetragen.</p></div>`:`<div><p>${fmt(t,long)}</p><h2>Was steht an?</h2><p>Es ist ${ST.length?'keine weitere':'noch keine'} Stunde eingetragen. Wähle unten eine Klasse und lege die Wochen an.</p></div>`};
/* Bild für eine Klasse, die noch kein Thema hat */
const leerBild=k=>/info/i.test(k.f)?'info':/q4/i.test(k.n)?'baum':/q3/i.test(k.n)?'vektor':/q2/i.test(k.n)?'integral':/q1/i.test(k.n)?'abl':/11/.test(k.n)?'funk':rate(k.f);
const klassenKarten=()=>`<section class="ganz"><header class="mk"><h2>Meine Klassen</h2>${alleB()}</header><div class="ofs">${zeigK().map(k=>{const w=dran(k),n=naechste(ST.filter(s=>s.k===k.id).sort(by)),th=w?w.q.map(q=>q.n).join(' oder '):n?n.th||n.st:'Noch kein Thema';
  return`<button class="of kk" style="${tn(k)}" data-pk="${e(k.id)}"><b class="rt">${e(kz(k.n))}</b><span>${w?svg(rate(w.q[0].n)):n?bild(k.id,n.th,n.st):svg(leerBild(k))}</span><strong>${e(th)}</strong><small>${w?(w.jetzt?'Bis '+fmt(w.q[0].bis,TM):'Ab '+fmt(w.q[0].von,TM))+lekT(w.q[0]).replace('LEK: ','LEK:\u00a0'):n?kurz(n.d)+', '+e(n.z)+' Uhr':e(k.f)}</small></button>`}).join('')}</div></section>`;
const zeile=(s,mitK)=>`<button class="ln ${vb(s)?'vor':''}" data-sel="${e(s.id)}">${dt(s,K(s.k))}<div><strong>${mitK?e(kz(K(s.k).n))+': ':''}${e(s.st)}</strong><span>${e(s.z)} Uhr${vb(s)?', vorbei':''}</span></div>${ic('right')}</button>`;
const logo=()=>STAND.get('logo')?.b,logoB=()=>logo()?`<img class="logo" src="${e(logo())}" alt="Logo der Schule">`:'';
async function logoNeu(f){try{const q=await createImageBitmap(f),z=Math.min(1,480/Math.max(q.width,q.height)),c=document.createElement('canvas');c.width=Math.round(q.width*z);c.height=Math.round(q.height*z);c.getContext('2d').drawImage(q,0,0,c.width,c.height);
  const daten={b:c.toDataURL('image/png')};STAND.set('logo',daten);await speicher.sichern([{art:'stand',id:'logo',daten}]);$('#de').close();view();say('Das Logo ist gespeichert.')}catch(q){say('Dieses Bild konnte ich nicht lesen. Nimm bitte ein PNG oder JPG.')}}
const dchip=(id,o={})=>{const d=D_(id);return d?`<span class="dc ${d.t}"><button data-schau="${e(id)}" title="Ansehen">${ic(d.t==='html'?'web':'blatt')}<span>${e(d.n)}</span></button>${o.weg?`<button class="weg" data-weg="${e(o.weg)}" data-id="${e(id)}" aria-label="${e(d.n)} ${o.loeschen?'löschen':'hier herausnehmen'}">${ic(o.loeschen?'bin':'x')}</button>`:''}</span>`:''};
function wocheHtml(w,akt){
  const k=S.k,th=S.f,t=heute(),so=plus(w.mo,6),nun=w.mo<=t&&t<=so,h=w.doc?.html,off=offeneZeiten(k,w.mo).length,rest=DT.filter(d=>d.k===k&&d.th===th&&d.mo===w.mo&&!benutzt(d.id));
  return`<section class="wo ${nun?'nun':''}" data-woche="${w.mo}"><header><h3>Woche ${w.n}</h3><span>${spanne(w.mo,plus(w.mo,4))}</span>${nun?'<b class="bdg">Diese Woche</b>':''}<button class="btn lite" data-wup="${w.mo}">${ic('hoch')}Dateien</button></header>
  <div class="wh">${h?dchip(h,{weg:'whtml'}):`<button class="leerf" data-whtml="${w.mo}">${ic('web')}HTML-Seite für die ganze Woche hinzufügen</button>`}</div>
  ${[...w.st.map(s=>[s.d+s.z,`<button class="ln ${vb(s)?'vor':''}" data-sel="${e(s.id)}">${dt(s,K(s.k))}<div><strong>${e(s.st)}</strong><span>${e(s.z)} Uhr${s.ab.length?', '+(s.ab.length===1?'Arbeitsblatt':s.ab.length+' Arbeitsblätter'):''}${s.loe.length?', Lösung':''}</span></div>${ic('right')}</button>`]),...(K(k).aus||[]).filter(a=>montag(a[0])===w.mo).map(a=>[a[0]+a[1],`<div class="ln aus">${dt({d:a[0]},K(k))}<div><strong>Fällt aus</strong><span>${e(a[1])} Uhr</span></div><button class="txt" data-doch="${a[0]}|${e(a[1])}">Findet doch statt</button></div>`])].sort((a,b)=>a[0].localeCompare(b[0])).map(q=>q[1]).join('')}
  <div class="wf">${off&&w.st.length<zeitenW(K(k),w.mo).length?`<button class="txt" data-wst="${w.mo}">${ic('plus')}${off===1?'1 Stunde':off+' Stunden'} anlegen</button>`:''}<button class="txt" data-ns="${w.mo}">${ic('plus')}${off?'Einzelne Stunde':'Neue Stunde'}</button></div>
  ${rest.length?`<div class="wr"><span>Weitere Dateien</span>${rest.map(d=>dchip(d.id,{weg:'datei',loeschen:1})).join('')}</div>`:''}</section>`}
function fach(s,feld,leerT){const l=feld==='html'?(D_(s.html)?[s.html]:[]):vorn(s[feld]);
  return`<div class="fa" data-fach="${feld}" data-st="${e(s.id)}">${l.map(i=>dchip(i,{weg:feld})).join('')}${feld==='html'&&!l.length&&htmlVon(s)?dchip(htmlVon(s).id)+'<span class="hi">gilt für die ganze Woche</span>':''}<button class="plus" data-dw="${feld}" data-st="${e(s.id)}">${ic('plus')}${l.length||feld==='html'&&htmlVon(s)?(feld==='html'?'Andere nur für diese Stunde':'Weitere'):leerT}</button></div>`}
function pre(){
  if(!ready){$('#pre').innerHTML='<div id="hero"><div><h1>Einen Moment</h1><p>Deine Stunden werden geladen.</p></div></div>';return}
  if(S.k&&!K(S.k))S.k=S.f=S.sel=null;if(!plan(K(S.k)))S.p=false;
  if(S.sel&&!ST.some(s=>s.id===S.sel))S.sel=null;
  if(S.f!=null&&!ordner(S.k).some(o=>o[0]===S.f))S.f=null;
  const jz=!S.k&&!S.sel?jetztS():null,offenS=jz&&!jz.st?jz:null,n=offenS?null:wahl(),kk=K(S.k);let h,u='',b=svg('werk'),one='',start=false;
  if(n){const k=K(n.k);b=bild(n.k,n.th,n.st);start=!S.k&&!S.sel;
    h=`<p>${tag(n.d)}, ${e(n.z)} Uhr${vb(n)?', vorbei':''}</p>${ueb(n.st)}<p>${e(kl(k.n))}${n.th?', '+e(n.th):''}</p><div class="bs"><button class="btn go" data-run="${e(n.id)}">${ic('play')}Unterricht starten</button><button class="btn lite" data-es="${e(n.id)}">Ändern</button><button class="btn lite" data-co="${e(n.id)}">Kopieren</button><button class="btn lite" data-aus="${e(n.id)}">Ausfall oder verlegen</button></div>`;
    const sch=steps(n).map(q=>q[0]),zl=(name,innen,i=sch.indexOf(name))=>`<div class="ab2"><i class="tl" style="${tn(k)}">${i<0?'':i+1}</i><div><strong>${name}</strong>${innen}</div>${i<0?'':`<button class="ico" data-run="${e(n.id)}" data-at="${i}" aria-label="Ab ${name} starten" title="Ab hier starten">${ic('play')}</button>`}</div>`;
    u=`<section><h2>Ablauf</h2>${zl('Begrüßung','<span>Datum, Klasse und Thema</span>')}${zl(sch[1],`<span>${e([n.m,n.ha&&'Hausaufgabe: '+n.ha].filter(Boolean).join('. ')||'Nichts eingetragen')}</span>`)}${zl('Einstieg',fach(n,'html','HTML-Seite wählen'))}${zl('Arbeitsblatt',(n.ab.length?`<span>${e(n.min||15)} Minuten</span>`:'')+fach(n,'ab','Arbeitsblatt wählen'))}${zl('Sicherung',(n.loe.length?'':'<span>Tafel oder Lösung</span>')+fach(n,'loe','Lösung wählen'))}</section>`;
    if(!S.k){const zk=zeigK(),l=ST.filter(s=>!vb(s)&&zk.some(k=>k.id===s.k)&&s!==n).sort(by).slice(0,6);u+=`<section><h2>Danach</h2>${l.map(s=>zeile(s,1)).join('')||'<p class="empty">Weitere Stunden stehen hier, sobald du sie einträgst.</p>'}</section>`}else one=' one'}
  else if(kk&&S.p){const p=plan(kk),l=eintr(kk),t=heute(),w=dran(kk),fehlt=l.filter(q=>q.a==='th'&&!TH.some(x=>x.k===S.k&&x.p===q.id));b=w?svg(rate(w.q[0].n)):b;one=' one';
    h=`<p>Jahresplan ${e(p.jahr)}, ${e(kl(kk.n))}</p>${ueb(w?w.q.map(q=>q.n).join(' oder '):l.some(q=>q.a==='th')?'Alle Themen geschafft':'Noch keine Themen')}<p>${w?`${w.jetzt?'Jetzt dran, bis '+fmt(w.q[0].bis,{day:'numeric',month:'long'}):'Als Nächstes, ab '+fmt(w.q[0].von,{day:'numeric',month:'long'})}${lekT(w.q[0])}`:''}</p><div class="bs">${fehlt.length?`<button class="btn go" data-pall>${ic('fold')}${fehlt.length===1?'Fehlenden Ordner':'Alle '+fehlt.length+' Ordner'} anlegen</button>`:''}<button class="btn ${fehlt.length?'lite':'go'}" data-pneu>${fehlt.length?'':ic('plus')}Eintrag hinzufügen</button></div>`;
    const nx=w&&!w.jetzt?w.q[0].von:'',pB=q=>`<button class="ico" data-pe="${e(q.id)}" aria-label="${e(q.n)} ändern" title="Ändern">${ic('pen')}</button>`;
    u=`<section>${p.niv.length?`<div class="nvw"><span>Niveau:</span>${[...p.niv,'Beide'].map((x,i)=>`<button data-nv="${i}" aria-pressed="${(kk.niv??1)===i}">${e(x)}</button>`).join('')}</div>`:''}${l.map(q=>{const nun=q.von<=t&&t<=q.bis,z=`<div>${spanne(q.von,q.bis)}</div>`;
      if(q.a!=='th')return`<div class="pl kl ${q.a} ${nun?'nun':''}" style="${tn(kk)}">${z}<div>${q.a==='p'?`<strong>${e(q.n)}</strong>`:e(q.n)}${nun?' <b class="bdg">Heute</b>':''}</div><div class="re">${pB(q)}</div></div>`;
      const f=TH.find(x=>x.k===S.k&&x.p===q.id)?.n;return`<div class="pl ${nun?'nun':q.bis<t?'alt':''}" style="${tn(kk)}">${z}<div><strong>${e(q.n)}</strong>${nun?' <b class="bdg">Jetzt dran</b>':q.bis<t?' <b class="bdg d">Vorbei</b>':q.von===nx?' <b class="bdg">Als Nächstes</b>':''}<span class="i">${[woch(q.wo),q.lek&&'LEK: '+q.lek,q.info,q.niv!=null&&p.niv[q.niv]].filter(Boolean).map(e).join(', ')}</span></div><div class="re">${f!=null?`<button class="btn lite" data-of="${e(f)}">Öffnen</button>`:`<button class="btn lite" data-pa="${e(q.id)}" aria-label="Ordner ${e(q.n)} anlegen">Anlegen</button>`}${pB(q)}</div></div>`}).join('')}<p class="empty" style="margin-top:18px">Jahresplan, Stand ${e(p.stand)}</p></section>`}
  else if(kk&&S.f!=null){const l=ordner(S.k).find(o=>o[0]===S.f)[1],w=naechste(l),td=tdoc(S.k,S.f)||{},wo=wochen(S.k,S.f);b=bild(S.k,S.f);one=' one';
    h=`<p>${e(kl(kk.n))}</p>${ueb(S.f)}<p>${[td.von&&spanne(td.von,td.bis||td.von),wo.length&&woch(wo.length),l.length&&anz(l.length)].filter(Boolean).join(', ')}${lekT(td)}${td.info?'<br>'+e(td.info):''}</p><div class="bs">${w?`<button class="btn go" data-run="${e(w.id)}">${ic('play')}Nächste Stunde starten</button>`:`<button class="btn go" data-ns>${ic('plus')}Neue Stunde</button>`}<button class="btn lite" data-et="${e(S.f)}">Thema ändern</button></div>`;
    u=`<section>${hatZeiten(kk)?'':`<div class="tipp"><span>Trage einmal ein, wann du die ${e(kl(kk.n))} hast. Dann legt der Planer alle Stunden einer Woche auf einmal an.</span><div class="bs"><button class="btn" data-sp>Stundenplan einlesen</button><button class="btn lite" data-ek>Zeiten eintragen</button></div></div>`}<h2>Wochen</h2>${wo.length?`<p class="empty">Zieh alle Dateien einer Woche auf einmal auf die Woche oder tippe auf „Dateien“. HTML-Seite, Arbeitsblätter und Lösungen werden automatisch verteilt.</p><div class="wos">${wo.map(wocheHtml).join('')}</div>`:'<p class="empty">Gib dem Thema mit „Thema ändern“ einen Zeitraum oder lege eine Stunde an. Dann erscheinen hier die Wochen.</p>'}</section>`}
  else if(kk){const o=ordner(S.k),fr=ST.filter(s=>s.k===S.k&&!s.th).sort(by),w=naechste(ST.filter(s=>s.k===S.k).sort(by)),wd=dran(kk);b=w?bild(S.k,w.th,w.st):wd?svg(rate(wd.q[0].n)):o.length?bild(S.k,o.at(-1)[0]):svg(rate(kk.f));
    h=`<p>${e(kk.f)}</p><h1>${e(kl(kk.n))}</h1><p>${w?`Nächste Stunde: ${kurz(w.d)}, ${e(w.st)}`:wd?`${wd.jetzt?'Jetzt dran':'Ab '+fmt(wd.q[0].von,{day:'numeric',month:'long'})}: ${wd.q.map(q=>e(q.n)).join(' oder ')}`:o.length?'Keine kommende Stunde geplant':'Lege zuerst ein Thema an. Darin planst du dann die Stunden.'}</p><div class="bs">${w?`<button class="btn go" data-run="${e(w.id)}">${ic('play')}Nächste Stunde starten</button>`:o.length?`<button class="btn go" data-ns>${ic('plus')}Neue Stunde</button>`:plan(kk)?`<button class="btn go" data-pn>${ic('cal')}Jahresplan öffnen</button>`:`<button class="btn go" data-nt>${ic('plus')}Neues Thema</button>`}${!plan(kk)?'<button class="btn lite" data-planneu>Jahresplan anlegen</button>':w||o.length?'<button class="btn lite" data-pn>Jahresplan</button>':''}<button class="btn lite" data-ek>Klasse ändern</button></div>`;
    one=' one';const wq=n=>!!wd?.q.some(q=>passt(tdoc(S.k,n),q));
    u=`<section><h2>Themen</h2><div class="ofs">${o.map(([f,l])=>{const x=naechste(l);return`<button class="of" data-of="${e(f)}"><span>${bild(S.k,f)}${wq(f)?`<b class="bdg">${wd.jetzt?'Jetzt dran':'Als Nächstes'}</b>`:frueher(S.k,[f,l])?'<b class="bdg d">Vorbei</b>':''}</span><strong>${e(f)}</strong><small>${tdoc(S.k,f)?.von?spanne(tdoc(S.k,f).von,tdoc(S.k,f).bis||tdoc(S.k,f).von)+'<br>':''}${l.length?anz(l.length)+(x?', '+kurz(x.d):', vorbei'):'Noch leer'}</small></button>`}).join('')}<button class="of ne" data-nt><span>${ic('plus')}</span><strong>Neues Thema</strong></button></div>${fr.length?`<h2 style="margin-top:36px">Ohne Thema</h2>${fr.map(s=>zeile(s)).join('')}`:''}</section>`}
  else if(KL.length){h=heuteText(offenS);start=true}
  else{start=true;h='<div><h2>Fang mit einer Klasse an</h2><p>In der Klasse legst du Themen an und darin deine Stunden.</p><div class="bs"><button class="btn go" data-nk>Klasse anlegen</button></div></div>'}
  const P0=$('#pre'),y0=P0.scrollTop;
  if(start&&n)h=h.replace(/<(\/?)h1/g,"<$1h2").replace('<div class="bs">','</div><div class="bs">').replace(/^/,"<div>");if(start&&KL.length)u=klassenKarten()+u;
  P0.innerHTML=`${start?kopfStart(h):`<div id="hero"><div>${h}</div>${b}</div>`}${u?`<div class="unt${one}">${u}</div>`:''}${start&&logo()?`<footer class="schule">${logoB()}</footer>`:''}`;
  P0.scrollTop=y0;
}

/* ---------- Links: die Leiste ---------- */
function side(){
  const auf=offen(),b=$('#side'),y=b.scrollTop,y1=$('#side .ro')?.scrollTop||0;b.className=auf?'':S.v==='run'?'slim lauf':'slim';$('#scrim').hidden=!(mob.matches&&dr);$('#main').inert=mob.matches&&dr;
  b.innerHTML=S.v==='run'?(auf?runVoll():runSlim()):(auf?planVoll():planSlim());b.scrollTop=y;if($('#side .ro'))$('#side .ro').scrollTop=y1;clk();
}
const bM=`<button data-rail aria-label="Leiste aufklappen" title="Leiste aufklappen (M)">${ic('menu')}</button>`,bZ=`<button data-rail aria-label="Leiste einklappen" title="Leiste einklappen (M)" style="padding:0 11px">${ic('left')}</button>`;
function planSlim(){return bM+`<button data-home aria-label="Übersicht" ${S.k?'':'aria-current="page"'}>${ic('house')}</button><hr>`+zeigK().map(k=>`<button class="chip tl" style="${tn(k)}" data-kl="${e(k.id)}" aria-label="${e(kl(k.n))}" ${S.k===k.id?'aria-current="true"':''}>${e(kz(k.n))}</button>`).join('')+(nurK()?`<button data-alle aria-label="${e(alleT())}" title="${e(alleT())}">${ic(S.alle?'zu':'auge')}</button>`:'')+(nurK()&&!S.alle?'':`<button data-nk aria-label="Klasse anlegen">${ic('plus')}</button>`)+`<button class="end1" data-einst aria-label="Einstellungen">${ic('rad')}</button>`}
function planVoll(){
  const z=s=>`<button data-sel="${e(s.id)}" ${S.sel===s.id?'aria-current="true"':''}><small>${vb(s)?ic('ok'):''}${kurz(s.d)}, ${e(s.z)}</small>${e(s.st)}</button>`;
  return`${logoB()}<header><b>Unterrichtsplaner</b>${bZ}</header><button class="nv" data-home ${S.k?'':'aria-current="page"'}>${ic('house')}Übersicht</button><h2>Klassen</h2>`+zeigK().map(k=>{const o=S.k===k.id;let q=`<button class="nv kb" data-kl="${e(k.id)}" aria-expanded="${o}" ${o&&S.f==null&&!S.sel&&!S.p?'aria-current="true"':''}><i class="chip tl" style="${tn(k)}">${e(kz(k.n))}</i>${e(k.f)}${k.bsp?' (Beispiel)':''}${ic('right')}</button>`;
    if(o)q+=`<div class="sub">${plan(k)?`<button class="a" data-pn ${S.p?'aria-current="page" style="color:#fff"':''}>${ic('cal')}Jahresplan</button>`:''}${((o,w)=>o.map(([f,l])=>{const a=S.f===f&&!S.p;return`<div class="fo"><button data-of="${e(f)}" aria-expanded="${a}" ${a&&!S.sel?'aria-current="true"':''}>${ic(frueher(k.id,[f,l])?'ok':'fold')}<span>${e(f)}${w?.q.some(q=>passt(tdoc(k.id,f),q))?'<b class="pt" title="'+(w.jetzt?'Jetzt dran':'Als Nächstes')+'"></b>':''}</span></button><button class="pe" data-et="${e(f)}" aria-label="Thema ${e(f)} ändern">${ic('pen')}</button></div>${a?`<div class="in">${wochen(k.id,f).filter(w=>w.st.length).map(w=>`<p>Woche ${w.n}</p>`+w.st.map(z).join('')).join('')}<button class="a" data-ns>${ic('plus')}Neue Stunde</button></div>`:''}`}).join(''))(ordner(k.id),dran(k))}${ST.filter(s=>s.k===k.id&&!s.th).sort(by).map(z).join('')}<button class="a" data-nt>${ic('plus')}Neues Thema</button></div>`;
    return q}).join('')+(nurK()?`<button class="nv" data-alle style="color:var(--acc)">${ic(S.alle?'zu':'auge')}${e(alleT())}</button>`:'')+(nurK()&&!S.alle?'':`<button class="nv" data-nk style="color:var(--acc)">${ic('plus')}Klasse anlegen</button>`)+`<footer><button class="nv" data-einst>${ic('rad')}${speicher.cloud?(verb==='ok'?'Einstellungen':'Kein Internet'):'Testbetrieb'}</button></footer>`;
}
const PEN=[['#1d2025','Schwarz'],['#0070c0','Blau'],['#d11','Rot']],pens=()=>PEN.map(p=>`<button data-pen="${p[0]}" aria-pressed="${pen===p[0]}" aria-label="${p[1]}"><span class="dot" style="background:${p[0]}"></span></button>`).join('');
const go2=(n,m)=>`<button data-go="-1" ${n?'':'disabled'} aria-label="Schritt zurück">${ic('up')}</button><button data-go="1" ${n<m-1?'':'disabled'} aria-label="Nächster Schritt">${ic('down')}</button>`;
const zoomB=()=>aktiv()?.s?'<div class="tb"><button data-z="-1" aria-label="Kleiner">−</button><button data-z="1" aria-label="Größer">+</button><button data-z="0">Breite</button><button data-z="s">Seite</button></div>':'';
const wahlB=(art,l)=>l.length>1?`<div class="tb wb">${l.map(i=>`<button data-blatt="${e(i)}" data-art="${art}" aria-pressed="${offenBl(art)?.dataset.id===i}">${e(kurzName(D_(i)))}</button>`).join('')}</div>`:'';
function werk(name){
  if(name==='Einstieg')return'<div class="tools"><div class="tb"><button data-vorn>Seite von vorne</button></div></div>'+(tick?'<div class="tools"><div class="clock" data-clk></div></div>':'');
  if(name==='Arbeitsblatt')return`<div class="tools"><div class="clock" data-clk role="timer"></div><div class="tb"><button data-t="go" data-tgo></button><button data-t="re">Neu</button></div><div class="tb mi">${minB([-5,-1,1,5])}</div>${wahlB('ab',x0.ab)}${zoomB()}</div>`;
  if(name==='Sicherung')return`<div class="tools"><div class="tb"><button data-si="0" aria-pressed="${!taf}">Lösung</button><button data-si="1" aria-pressed="${taf}">Tafel</button></div>${taf?`<div class="tb">${pens()}</div><div class="tb"><button data-undo>Rückgängig</button><button data-wipe>Leeren</button></div>`:$('#deck')?'':wahlB('loe',x0.loe)+zoomB()}</div>`;
  return tick?'<div class="tools"><div class="clock" data-clk></div></div>':'';
}
function runVoll(){const x=x0,s=steps(x),n=S.step,L=S.last;
  return`<header><button class="txt" data-end style="padding:0 10px 0 4px">${ic('left')}Beenden</button>${bZ}</header><div class="les"><b>${e(kl(x.kn))}</b>${e(x.st)}</div>${s.map((a,i)=>`<button class="st" data-step="${i}" ${i===n?'aria-current="step"':''}><i>${i+1}</i>${a[0]}</button>${i===n?werk(a[0]):''}`).join('')}<footer><button class="nv" data-last ${L==null?'disabled':''}>${ic('swap')}${L==null?'Zuletzt gezeigt':'Zu: '+s[L][0]}</button>${vollGeht()?`<button class="nv" data-full>${ic(document.fullscreenElement?'klein':'full')}${document.fullscreenElement?'Vollbild beenden':'Vollbild'}</button>`:''}<div class="tb">${go2(n,s.length)}</div></footer>`}
function runSlim(){const s=steps(x0),n=S.step,a=s[n][0],zS=aktiv()?'<button data-z="1" aria-label="Größer"><b>+</b></button><button data-z="-1" aria-label="Kleiner"><b>−</b></button>':'';
  const lv=(art,l)=>l.length>1?l.map((i,m)=>`<button class="lv" data-blatt="${e(i)}" data-art="${art}" aria-pressed="${offenBl(art)?.dataset.id===i}" title="${e(D_(i).n)}">${e(stufe(D_(i).n)||'Bl. '+(m+1))}</button>`).join(''):'';
  return'<div class="ro">'+bM+`<button data-end aria-label="Stunde beenden" title="Stunde beenden">${ic('x')}</button>${vollB()}<hr>`+s.map((q,i)=>`<button class="s" data-step="${i}" aria-label="${q[0]}" title="${q[0]}" ${i===n?'aria-current="step"':''}>${i+1}</button>`).join('')+'<hr>'+(a==='Arbeitsblatt'?`<button class="clock" data-t="go" data-clk aria-label="Timer starten oder anhalten"></button>${minB([1,-1])}<hr>${lv('ab',x0.ab)}${zS}`:a==='Sicherung'?`<button data-si="${taf?0:1}" aria-label="${taf?'Lösung zeigen':'Tafel zeigen'}" title="${taf?'Lösung':'Tafel'}">${ic(taf?'ok':'board')}</button>${taf?pens()+`<button data-undo aria-label="Rückgängig">${ic('undo')}</button><button data-wipe aria-label="Tafel leeren">${ic('bin')}</button>`:($('#deck')?'':lv('loe',x0.loe))+zS}`:tick?'<div class="clock" data-clk style="display:grid;place-items:center"></div>':'')+`</div><div class="ru"><button data-last ${S.last==null?'disabled':''} aria-label="Zum zuletzt gezeigten Schritt" title="Zuletzt gezeigt">${ic('swap')}</button>${go2(n,s.length)}</div>`}


/* Vollbild: das iPhone kann es im Browser nicht, dort fehlt der Knopf */
const vollGeht=()=>!!document.documentElement.requestFullscreen,vollB=()=>vollGeht()?`<button data-full aria-label="${document.fullscreenElement?'Vollbild beenden':'Vollbild'}" title="${document.fullscreenElement?'Vollbild beenden':'Vollbild'}">${ic(document.fullscreenElement?'klein':'full')}</button>`:'';
document.addEventListener('fullscreenchange',()=>{if(S.v==='run')side()});

/* ---------- Dialoge ---------- */
const FK={n:'k-n',f:'k-f',m:'k-m'},FS={min:'s-min',st:'s-st',d:'s-d',z:'s-z',m:'s-m',ha:'s-ha'};
let D=null;const col=()=>+($('#k-c input:checked')?.value??0);
const put=(F,o)=>{for(const i in F)$('#'+F[i]).value=o[i]??''},take=F=>Object.fromEntries(Object.entries(F).map(([a,b])=>[a,$('#'+b).value.trim()]));
const arm=(b,t)=>{b.textContent='Löschen';b.dataset.t=t;delete b.dataset.sure};
function dlg(typ,id,vals){
  const mo=vals?.nurMo;if(mo)vals=null;D={typ,id,kopie:vals?.kopie&&vals};
  if(typ==='k'){const k=K(id);$('#dkt').textContent=k?'Klasse ändern':'Klasse anlegen';put(FK,vals||k||{f:'Mathematik',m:'Heft und Hefter, Stifte, Taschenrechner'});
    const w=vals?.c??(k?TN.findIndex(q=>tn(k).endsWith(q)):[0,1,2,3,4,5].find(i=>!KL.some(q=>tn(q).endsWith(TN[i])))??KL.length%6);zeitFelder(vals||k);$('#k-c').innerHTML=TN.map((q,i)=>`<label><input type="radio" name="farbe" id="k-c${i}" value="${i}" aria-label="${FN[i]}" ${i===w?'checked':''}><span style="--t:${q}"></span></label>`).join('');
    const n=ST.filter(s=>s.k===id).length;$('#k-del').hidden=!k;arm($('#k-del'),n||DT.some(d=>d.k===id)?`Mit ${anz(n)} und allen Dateien löschen`:'Ja, löschen');$('#dk').showModal()}
  else if(typ==='m'){const t=id!=null,b=vals?.b??tdoc(S.k,id)?.b??'',n=ST.filter(s=>s.k===S.k&&s.th===id).length;$('#dmt').textContent=t?'Thema ändern':'Neues Thema in der '+kl(K(S.k).n);$('#m-n').value=vals?.n??id??'';{const q=vals||tdoc(S.k,id)||{};$('#m-v').value=q.von||'';$('#m-e').value=q.bis||'';$('#m-l').value=q.lek||''}
    $('#m-b').innerHTML=[['','Passend zum Namen']].concat(Object.entries(BI).map(([a,q])=>[a,q[0]])).map(([a,q],i)=>`<label><input type="radio" name="bild" id="m-b${i}" value="${a}" ${a===b?'checked':''}><span>${a?svg(a):'<b>Auto</b>'}</span>${q}</label>`).join('');
    $('#m-del').hidden=!t;arm($('#m-del'),n||DT.some(d=>d.k===S.k&&d.th===id)?`Mit ${anz(n)} und allen Dateien löschen`:'Ja, löschen');$('#dm').showModal()}
  else{const s=ST.find(q=>q.id===id),k=vals?.k||s?.k||S.k,l=ST.filter(q=>q.k===k).sort(by),p=l.at(-1);$('#dst').textContent=s?'Stunde ändern':vals?.kopie?'Stunde kopieren':'Neue Stunde';
    $('#s-k').innerHTML=sortK().map(q=>`<option value="${e(q.id)}" ${q.id===k?'selected':''}>${e(q.n)}</option>`).join('');
    const td=tdoc(k,S.f),lf=l.filter(q=>q.th===S.f).at(-1),d0=mo?schultag(K(k),mo):schultag(K(k),td?.von&&td.bis&&td.bis<heute()?lf?.d||td.von:td?.von>heute()?td.von:heute());thFrei=!vals&&!s&&S.f==null;fuell(k,vals?vals.th:s?s.th:S.f??themaAm(k,d0));if(vals?.tn){$('#s-th').value='+';$('#s-tn').value=vals.tn;$('#s-nb').hidden=false}
    put(FS,vals||s||{d:d0,z:slots(K(k),d0).find(x=>!ST.some(q=>q.k===k&&q.d===d0&&q.z===x[0]))?.[0]||p?.z||'08:00',m:K(k).m});hinweis();if(!$('#s-min').value)$('#s-min').value=15;$('#s-del').hidden=!s;arm($('#s-del'),'Ja, löschen');$('#ds').showModal()}
}
let thFrei=false;
const themaAm=(k,d)=>TH.find(t=>t.k===k&&t.von&&t.von<=d&&d<=(t.bis||t.von))?.n??'';
function hinweis(){const d=$('#s-d').value,k=K($('#s-k').value),h=$('#s-hi');if(!d||!k){h.hidden=true;return}const l=amTag(k,d).filter(q=>q.a!=='th').map(q=>q.n),w=DD(d).getDay();if(w%6===0)l.unshift(w?'Samstag':'Sonntag');h.hidden=!l.length;h.textContent='An diesem Tag: '+l.join(', ')}
$('#s-d').onchange=()=>{if(thFrei)fuell($('#s-k').value,themaAm($('#s-k').value,$('#s-d').value));hinweis()};
function fuell(k,th){const o=ordner(k).map(q=>q[0]);if(th&&!o.includes(th))o.push(th);$('#s-th').innerHTML=o.map(q=>`<option value="=${e(q)}" ${q===th?'selected':''}>${e(q)}</option>`).join('')+`<option value="" ${th?'':'selected'}>Ohne Thema</option><option value="+">Neues Thema …</option>`;$('#s-tn').value='';$('#s-nb').hidden=true}
$('#s-k').onchange=()=>{const k=$('#s-k').value;fuell(k,themaAm(k,$('#s-d').value));thFrei=true;hinweis()};
$('#s-th').onchange=()=>{thFrei=false;const n=$('#s-th').value==='+';$('#s-nb').hidden=!n;if(n)$('#s-tn').focus()};
const nimmS=()=>{const w=$('#s-th').value;return{k:$('#s-k').value,th:w==='+'?$('#s-tn').value.trim():w.slice(1),...take(FS)}},nimm=()=>D.typ==='k'?{...take(FK),c:col(),zp:zpNeu(K(D.id),ztAus())}:D.typ==='m'?{n:$('#m-n').value.trim(),b:$('#m-b input:checked')?.value??'',von:$('#m-v').value,bis:$('#m-e').value,lek:$('#m-l').value.trim()}:{...nimmS(),tn:$('#s-th').value==='+'?$('#s-tn').value:''};
$('#fm').onsubmit=async()=>{const alt=D.id,doc=alt!=null&&tdoc(S.k,alt),v={p:doc?.p||'',wo:doc?.wo||0,info:doc?.info||'',k:S.k,...nimm()};D=null;if(!v.n)return;
  const id=doc?.id||tdoc(v.k,v.n)?.id||nid(),l=[{art:'themen',id,daten:v}];
  if(alt!=null&&alt!==v.n)for(const[a,L]of[['stunden',ST],['wochen',WC],['dateien',DT]])for(const s of L)if(s.k===v.k&&s.th===alt)l.push({art:a,id:s.id,daten:{...pur(s),th:v.n}});
  for(const q of l)setze(q.art,q.id,q.daten);S.p=false;S.f=v.n;S.sel=null;view();speicher.sichern(l).catch(()=>say('Das konnte nicht gespeichert werden.'))};
const raeumen=async(k,th)=>{if(th==null&&PL.some(p=>p.id==='k:'+k))await del('plan','k:'+k);const l=x=>x.k===k&&(th==null||x.th===th);for(const d of DT.filter(l)){try{await speicher.dateiWeg(d.id)}catch(q){}await del('dateien',d.id)}for(const w of WC.filter(l))await del('wochen',w.id);for(const s of ST.filter(l))await del('stunden',s.id)};
async function anlegen(ids){const k=S.k;for(const i of ids){const q=plan(K(k)).e.find(z=>z.id===i),n=nameVon(k,q)??q.n,o=tdoc(k,n),id=o?.id||nid(),v={k,n,b:o?.b||'',p:q.id,von:q.von,bis:q.bis,wo:q.wo,lek:q.lek,info:q.info||''};
  await save('themen',id,v)}view()}
$('#m-del').onclick=v=>sure(v.currentTarget,async()=>{const n=D.id,k=S.k,t=tdoc(k,n);$('#dm').close();S.f=S.sel=null;await raeumen(k,n);if(t)await del('themen',t.id);view()});
$('#fk').onsubmit=()=>{const id=D.id||nid(),v={...(({zt,...q})=>q)(K(D.id)?pur(K(D.id)):{}),...take(FK),c:col(),zp:zpNeu(K(D.id),ztAus())},da=D.id&&hatZeiten(K(D.id));if(!D.id){S.k=id;S.p=false;S.f=S.sel=null}D=null;save('klassen',id,v);view();if(da)legUm(K(id),heute()).then(n=>{if(n){view();say(n===1?'1 geplante Stunde wurde angepasst.':n+' geplante Stunden wurden angepasst.')}})};
$('#fs').onsubmit=()=>{const id=D.id||nid(),o=ST.find(s=>s.id===id),q=D.kopie,v={html:'',ab:[],loe:[],...(o?pur(o):q?{html:q.html||htmlVon(q)?.id||'',ab:[...q.ab],loe:[...q.loe]}:{}),...nimmS()};D=null;S.p=false;S.k=v.k;S.f=v.th||null;S.sel=id;v.bis=slots(K(v.k),v.d).find(x=>x[0]===v.z)?.[1]||'';save('stunden',id,v);view();$('#pre').scrollTop=0};
for(const q of['#dk','#ds','#dm'])$(q).addEventListener('close',()=>{D=null});
const sure=(b,f)=>{if(!b.dataset.sure){b.dataset.sure=1;b.textContent=b.dataset.t;return}f()};
$('#k-del').onclick=v=>sure(v.currentTarget,async()=>{const id=D.id;$('#dk').close();S.k=S.f=S.sel=null;await raeumen(id);for(const s of TH.filter(q=>q.k===id))await del('themen',s.id);await del('klassen',id);view()});
$('#s-del').onclick=v=>sure(v.currentTarget,()=>{const id=D.id;$('#ds').close();S.sel=null;del('stunden',id);view()});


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
  for(const s of ST.filter(s=>s.k===k.id&&s.d>=von).sort(by)){const m=montag(s.d);wo.set(m,[...(wo.get(m)||[]),s])}
  let mo=[...wo.keys()].sort()[0],rest=[];const setz=(s,q)=>{if(s.d!==q.d||s.z!==q.z||(s.bis||'')!==(q.bis||''))l.push({art:'stunden',id:s.id,daten:{...pur(s),...q,html:htmlMit(s,q.d)},ort:s.d!==q.d||s.z!==q.z})};
  for(let i=0;mo&&i<60;i++,mo=plus(mo,7)){
    let L=[...rest,...(wo.get(mo)||[])];const Z=zeitenW(k,mo).filter(q=>q.d>=von);wo.delete(mo);if(!L.length){if(!wo.size)break;continue}
    if(!Z.length){if(!rest.length)rest=[];continue}
    if(!rest.length&&L.every(s=>Z.some(q=>q.d===s.d&&q.z===s.z))){for(const s of L)setz(s,Z.find(q=>q.d===s.d&&q.z===s.z));continue}
    for(let n=L.length-1;n>=0&&L.length>Z.length;n--)if(leerS(L[n]))weg.push(L.splice(n,1)[0].id);
    L.slice(0,Z.length).forEach((s,n)=>setz(s,Z[n]));rest=L.slice(Z.length);if(!rest.length&&!wo.size)break}
  return{l,weg}}
const legUm=async(k,ab)=>{const{l,weg}=umlegen(k,ab);for(const q of l)setze(q.art,q.id,q.daten);if(l.length)await speicher.sichern(l.map(({ort,...q})=>q));for(const i of weg)await del('stunden',i);return l.filter(q=>q.ort).length+weg.length};

/* ---------- Ausfall und Verlegung ---------- */
const leerS=s=>/^Stunde \d+$/.test(s.st)&&!s.ab.length&&!s.loe.length&&!s.html&&!s.ha;
const slotNach=(k,d,z)=>{for(let i=0;i<200;i++){const t=plus(d,i);if(frei(k.id,t))continue;const q=slots(k,t).find(q=>i||q[0]>z);if(q)return{d:t,z:q[0],bis:q[1]||''}}};
/* Rückt eine Stunde in eine andere Woche, behält sie ihre HTML-Seite */
const htmlMit=(s,d)=>{const h=htmlVon(s)?.id||'',w=WC.find(x=>x.k===s.k&&x.th===s.th&&x.mo===montag(d))?.html||'';return h===w?'':montag(d)===montag(s.d)?s.html:h};
const rueck=(s,q)=>({art:'stunden',id:s.id,daten:{...pur(s),d:q.d,z:q.z,bis:q.bis||'',html:htmlMit(s,q.d)}});
const ausSichern=async(l,weg,t)=>{for(const q of l)setze(q.art,q.id,q.daten);S.sel=null;$('#da').close();view();
  try{await speicher.sichern(l);for(const i of weg)await del('stunden',i);view();say(t)}catch(q){say('Das konnte nicht gespeichert werden.')}};
const ohneT=(l,d,z)=>(l||[]).filter(q=>!(q[0]===d&&q[1]===z));
let AS=null;
function ausDlg(id){const s=ST.find(q=>q.id===id);if(!s)return;AS=id;$('#a-t').textContent=`${s.st}, ${kl(kz(K(s.k).n))}, ${fmt(s.d,long)}, ${s.z} Uhr`;$('#a-w').hidden=false;$('#fa').hidden=true;$('#a-h').hidden=true;$('#da').showModal()}
function ausWahl(w){const s=ST.find(q=>q.id===AS),k=K(s.k),fehl=t=>{$('#a-h').hidden=false;$('#a-h').textContent=t};
  if(w==='v'){$('#a-w').hidden=true;$('#fa').hidden=false;$('#a-d').value=s.d;$('#a-z').value=s.z;$('#a-b').value=s.bis||'';$('#a-o').checked=true;return $('#a-d').focus()}
  const neu={...pur(k),aus:[...ohneT(k.aus,s.d,s.z),[s.d,s.z,w==='r'?1:0]],ex:ohneT(k.ex,s.d,s.z)},k2={id:k.id,...neu},l=[{art:'klassen',id:k.id,daten:neu}],weg=[];
  if(w==='w')return ausSichern(l,[s.id],'Die Stunde fällt aus. Die anderen bleiben, wie sie sind.');
  let c=s,p=s,n=0;while(c&&n<200){const q=slotNach(k2,p.d,p.z);if(!q){if(!n)return fehl('Für diese Klasse kenne ich keine nächste Stunde. Trage zuerst die Zeiten der Klasse ein.');break}
    const da=ST.find(x=>x.k===k.id&&x.d===q.d&&x.z===q.z&&x!==c);l.push(rueck(c,q));n++;if(da&&leerS(da)){weg.push(da.id);break}c=da;p=q}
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
  if(a[2])for(let i=0;i<200;i++){const q=slotNach(k2,p.d,p.z),s=q&&ST.find(x=>x.k===id&&x.d===q.d&&x.z===q.z);if(!s||leerS(s))break;l.push(rueck(s,p));p=q;n++}
  ausSichern(l,[],n?`Die Stunde findet statt. ${n===1?'1 Stunde ist':n+' Stunden sind'} zurückgerückt.`:'Die Stunde findet statt.')}

/* Aus der Datei: welche Klasse ist gemeint? */
const istMa=f=>/(^|[^a-zäöü])ma([^a-zäöü]|$)/i.test(f)||/^mathe/i.test(f),istInf=f=>/^(itg|inf|info|informatik)\b/i.test(f),istBand=f=>/^maba/i.test(f);
const nor=n=>kz(n).toLowerCase().replace(/[^a-z0-9äöü]/g,''),findeK=z=>KL.find(k=>nor(k.n)===nor(z.n)&&(!z.ma||/mathe/i.test(k.f)));
function kursZiele(q){const z=q.kl.match(/\d+/)?.[0]||'',ma=istMa(q.fa)||istBand(q.fa),Q=q.kl.match(/^(Q[1-4])(?:\/(Q[1-4]))?$/);
  if(Q){const j=/[12]/.test(Q[1])?12:13;return Q[2]?[{n:`${j} ${Q[1]}`,hj:1,ma},{n:`${j} ${Q[2]}`,hj:2,ma}]:[{n:`${j} ${Q[1]}`,ma}]}
  if(/wpk/i.test(q.fa)&&istMa(q.fa))return[{n:'WPK-'+z,ma}];
  return[{n:ma?q.kl:(q.kl+' '+q.fa).trim(),ma}]}
let SP=null;
async function planLesen(f){
  const d=$('#dt'),box=$('#t-b');SP=null;$('#t-ok').hidden=true;box.innerHTML='<p role="status" id="t-s">Der Stundenplan wird gelesen …</p>';d.showModal();
  let r=null;try{const m=await import('./stundenplan.js?v=9522df5b');r=await m.lesePlan(f,holePdf,t=>{const p=$('#t-s');if(p)p.textContent=t})}catch(q){console.error(q)}
  if(!d.open)return;
  if(!r?.kurse.length){box.innerHTML='<p>In dieser Datei habe ich keinen Stundenplan gefunden.</p><p>Am besten geht die PDF aus Untis. Bei einem Bild müssen die Wochentage oben und die Uhrzeiten links gut zu lesen sein. Ein Bildschirmfoto klappt besser als ein Foto vom Papier.</p><button type="button" class="btn go" data-sp>Andere Datei wählen</button>';return}
  const l=r.kurse.map(q=>({...q,ma:istMa(q.fa),z:kursZiele(q)})).sort((a,b)=>b.ma-a.ma||a.kl.localeCompare(b.kl,'de',{numeric:true}));
  for(const q of l)if(q.ma)for(const z of q.z)if(l.some(p=>p!==q&&p.ma&&p.z.some(y=>y.n===z.n)))z.n+=' '+q.fa;
  const wf=PL.flatMap(p=>p.e||[]).find(q=>q.a==='f'&&/winter/i.test(q.n))?.bis,Qh=l.some(q=>q.z.length>1),neu=!KL.some(hatZeiten);SP=l;
  const zeit=q=>Object.entries(q.t).flatMap(([w,s])=>s.map(([a,b])=>`${TG[w-1]} ${uhrK(a)} bis ${uhrK(b)}`)).join(', ');
  const reihe=(q,i)=>{const a=q.z.filter(findeK),n=q.z.filter(z=>!findeK(z));return`<label class="sp"><input type="checkbox" data-ki="${i}" ${q.ma?'checked':''}><span><b>${e((q.kl+' '+q.fa).trim())}</b><small>${zeit(q)}</small></span><em>${[a.length&&'für '+a.map(z=>e(kl(kz(z.n)))).join(' und '),n.length&&'neu: '+n.map(z=>e(z.n)).join(' und ')].filter(Boolean).join(', ')}</em></label>`};
  const x=l.findIndex(q=>!q.ma);box.innerHTML=`<p>Angehakt ist dein Mathematikunterricht. Schau bitte kurz, ob die Zeiten stimmen.</p>${l.slice(0,x<0?undefined:x).map(reihe).join('')}${x<0?'':`<details><summary>${l.length-x} weitere Einträge</summary>${l.slice(x).map((q,i)=>reihe(q,i+x)).join('')}</details>`}
    <div class="two"><div><label for="t-ab">Der Plan gilt ab</label><input type="date" id="t-ab" value="${neu?schuljahrAb():plus(montag(heute()),7)}" required></div><div ${Qh?'':'hidden'}><label for="t-hj">Q2 und Q4 beginnen am</label><input type="date" id="t-hj" value="${wf?plus(montag(wf),7):plus(schuljahrAb().slice(0,4)*1+1+'-02-01',0)}"></div></div>`;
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
  for(const k of KL)if(hatZeiten(k)&&!alle.has(k.id)&&Object.values(zpAm(k,ab)?.t||{}).some(q=>q.length)){const{zt,...b}=pur(k);l.push({art:'klassen',id:k.id,daten:{...b,zp:[...zpVon(k).filter(p=>p.ab<ab).map(p=>({ab:p.ab||schuljahrAb(),t:p.t})),{ab,t:{}}]}})}
  for(const q of l)setze(q.art,q.id,q.daten);$('#dt').close();view();
  try{await speicher.sichern(l);let n=0;for(const q of l)n+=await legUm(K(q.id),ab);view();say(`Stundenplan übernommen: ${neu.size===1?'1 Klasse':neu.size+' Klassen'}.${n?` ${n===1?'1 geplante Stunde wurde':n+' geplante Stunden wurden'} angepasst.`:''}`)}catch(q){say('Der Stundenplan konnte nicht gespeichert werden.')}}
$('#t-ok').onclick=planUebernehmen;
/* ---------- Jahresplan ändern ---------- */
const mitPlan=p=>KL.filter(k=>plan(k)?.id===p.id),heuteP=()=>fmt(heute(),{day:'2-digit',month:'2-digit',year:'numeric'});
/* Schulwochen in einem Zeitraum, ohne die Ferien */
const schulwochen=(p,von,bis)=>{const w=new Set(),f=p.e.filter(q=>q.a==='f');for(let d=von,i=0;d<=bis&&i<400;i++){if(DD(d).getDay()%6&&!f.some(q=>q.von<=d&&d<=q.bis))w.add(montag(d));d=plus(d,1)}return w.size};
let PE=null;
const planArt=()=>{const th=$('#p-a').value==='th';$('#p-th').hidden=!th;$('#p-nv').hidden=!th||!plan(K(S.k)).niv.length};
$('#p-a').onchange=planArt;
function planDlg(id){const k=K(S.k),p=plan(k),q=id&&eintr({...k,niv:2}).find(x=>x.id===id),n=mitPlan(p).length;PE={id:q?.id,p:p.id};
  $('#dpt').textContent=q?'Eintrag ändern':'Neuer Eintrag im Jahresplan';$('#p-a').value=q?.a||'th';$('#p-n').value=q?.n||'';$('#p-v').value=q?.von||'';$('#p-b').value=q?.bis||'';$('#p-l').value=q?.lek||'';$('#p-i').value=q?.info||'';
  $('#p-w').innerHTML=['Alle',...p.niv].map((x,i)=>`<option value="${i-1}">${e(x)}</option>`).join('');$('#p-w').value=String(q?.niv??-1);
  $('#p-hi').className='';$('#p-hi').textContent=p.id.startsWith('k:')?'':`Gilt für alle Klassen im Jahrgang ${p.id}${n>1?': '+mitPlan(p).map(x=>kz(x.n)).join(', '):''}.`;
  $('#p-del').hidden=!q;arm($('#p-del'),'Ja, aus dem Plan löschen');planArt();$('#dp').showModal()}
/* Ein Thema umbenennen heißt: Stunden, Wochen und Dateien ziehen mit */
const zieheUm=(k,alt,neu)=>[['stunden',ST],['wochen',WC],['dateien',DT]].flatMap(([a,L])=>L.filter(x=>x.k===k&&x.th===alt).map(x=>({art:a,id:x.id,daten:{...pur(x),th:neu}})));
const planSichern=l=>{for(const q of l)setze(q.art,q.id,q.daten);const y=$('#pre').scrollTop;view();$('#pre').scrollTop=y;speicher.sichern(l).catch(()=>say('Das konnte nicht gespeichert werden.'))};
$('#fp').onsubmit=v=>{
  const p=PL.find(x=>x.id===PE.p),alt=p.e.find(x=>x.id===PE.id),a=$('#p-a').value,n=$('#p-n').value.trim();let von=$('#p-v').value,bis=$('#p-b').value||von;if(!n||!von)return;if(bis<von)[von,bis]=[bis,von];
  const id=alt?.id||'n'+nid(),kl0=S.k,da=tdoc(kl0,n);
  if(a==='th'&&da&&da.p!==id&&(alt?TH.some(t=>t.k===kl0&&t.p===id):da.p)){v.preventDefault();const h=$('#p-hi');h.className='rot';h.textContent='Ein Thema mit diesem Namen gibt es in der Klasse schon.';return $('#p-n').focus()}
  const neu={id,a,von,bis,n};if(alt?.s)neu.s=alt.s;
  if(a==='th'){Object.assign(neu,{wo:alt&&alt.von===von&&alt.bis===bis&&alt.wo?alt.wo:schulwochen(p,von,bis),lek:$('#p-l').value.trim(),info:$('#p-i').value.trim()});const w=+$('#p-w').value;if(p.niv.length&&w>=0)neu.niv=w}
  const e1=[...p.e.filter(x=>x.id!==id),neu].sort((x,y)=>x.von.localeCompare(y.von)),l=[{art:'plan',id:p.id,daten:{...pur(p),stand:heuteP(),e:e1}}];
  /* Ordner, die zu diesem Eintrag gehören: hier immer, in anderen Klassen nur, was dort nicht eigens geändert wurde */
  if(alt)for(const k of mitPlan(p))for(const t of TH.filter(t=>t.k===k.id&&t.p===id)){const d={...pur(t)},hier=k.id===kl0;
    if(a!=='th')d.p='';else for(const f of['von','bis','lek','info','wo','n'])if(hier||(d[f]??'')===(alt[f]??''))if(f!=='n'||hier||!tdoc(k.id,n))d[f]=neu[f];
    l.push({art:'themen',id:t.id,daten:d});if(d.n!==t.n)l.push(...zieheUm(k.id,t.n,d.n))}
  planSichern(l);say(alt?'Der Jahresplan ist geändert.':'Der Eintrag steht im Jahresplan.')};
$('#p-del').onclick=v=>sure(v.currentTarget,()=>{const p=PL.find(x=>x.id===PE.p),id=PE.id;$('#dp').close();
  planSichern([{art:'plan',id:p.id,daten:{...pur(p),stand:heuteP(),e:p.e.filter(x=>x.id!==id)}},...mitPlan(p).flatMap(k=>TH.filter(t=>t.k===k.id&&t.p===id).map(t=>({art:'themen',id:t.id,daten:{...pur(t),p:''}})))]);say('Aus dem Jahresplan gelöscht.')});
/* Neuer Jahresplan für eine Klasse: die Ferien stehen schon drin, eigene Themen kommen dazu */
function planNeu(){const k=K(S.k),id=planId(k),v=PL.find(p=>p.e?.some(q=>q.a==='f')),j=new Date(),y=j.getFullYear()-(j.getMonth()<7),th=eigene(k);
  const e1=[...(v?v.e.filter(q=>q.a==='f').map((q,i)=>({...q,id:'f'+i+nid()})):[]),...th.map(q=>{const t=TH.find(t=>'t:'+t.id===q.id);return{id:'n'+t.id,a:'th',von:q.von,bis:q.bis,n:q.n,wo:t.wo||0,lek:q.lek,info:t.info||''}})].sort((a,b)=>a.von.localeCompare(b.von));
  const d={j:+(kz(k.n).match(/\d+/)?.[0]||0),jahr:v?.jahr||y+'/'+String(y+1).slice(2),stand:heuteP(),niv:[],e:e1};for(const q of e1)if(q.a==='th'&&!q.wo)q.wo=schulwochen(d,q.von,q.bis);
  S.p=true;S.f=S.sel=null;dr=false;planSichern([{art:'plan',id,daten:d},...th.map(q=>{const t=TH.find(t=>'t:'+t.id===q.id);return{art:'themen',id:t.id,daten:{...pur(t),p:'n'+t.id}}})]);$('#pre').scrollTop=0}
let wahlS=null;
function dateiWahl(sid,feld){const s=ST.find(q=>q.id===sid),da=feld==='html'?[s.html]:s[feld],l=DT.filter(d=>d.k===s.k&&!da.includes(d.id)&&(feld==='html'?d.t==='html':true)).sort((a,b)=>(b.th===s.th)-(a.th===s.th)||a.n.localeCompare(b.n,'de',{numeric:true}));wahlS={s:sid,feld};
  if(!l.length)return waehle(wahlS);
  $('#dwt').textContent={html:'HTML-Seite für diese Stunde',ab:'Arbeitsblatt wählen',loe:'Lösung wählen'}[feld];
  $('#dwl').innerHTML=l.map(d=>`<button type="button" class="dz" data-nimm="${e(d.id)}">${ic(d.t==='html'?'web':'blatt')}<span><b>${e(d.n)}</b><small>${e(d.th||'Ohne Thema')}, ${MB(d.g)}</small></span></button>`).join('');$('#dw').showModal()}
const einstell=()=>{const g=DT.reduce((a,d)=>a+(d.g||0),0);return`<p>${speicher.cloud?(verb==='ok'?'Alles ist gespeichert.':speicher.wartet()+' Änderungen warten auf das Internet.'):'Testbetrieb: Alles liegt nur auf diesem Gerät. Trage in config.js die Angaben aus Supabase ein, dann hast du es überall.'}</p><p>${DT.length===1?'1 Datei':DT.length+' Dateien'}, ${MB(g)}${speicher.cloud?' von 1 GB':''}</p>${speicher.cloud?`<div class="balken"><i style="width:${Math.min(100,g/1073741824*100)}%"></i></div>`:''}`};

/* ---------- Unterricht ---------- */
const steps=x=>[['Begrüßung',gr],[x.ha?'Materialien und HA':'Materialien',mat],htmlVon(x)&&['Einstieg',ein],x.ab.length&&['Arbeitsblatt',ab],['Sicherung',sich]].filter(Boolean);
const leer=(f,t)=>`<div class="fill leer"><h2>${e(f)}</h2><p>${t}</p></div>`;
function gr(x){const h=+x.z.slice(0,2);return`<div class="fill gr">${bild(x.k,x.th,x.st).replace('<svg','<svg preserveAspectRatio="xMaxYMid meet"')}<p class="sw"><i>1</i>Begrüßung</p><p class="wh">${fmt(x.d,long)}</p><h1>Guten ${h<12?'Morgen':'Tag'}, ${e(x.kn)}!</h1><p class="th">Heute: <b>${e(x.st)}</b></p></div>`}
function mat(x){return`<div class="fill oben"><p class="sw"><i>2</i>${x.ha?'Materialien und Hausaufgabe':'Materialien'}</p><div class="mt"><div><h2>Das liegt auf dem Tisch</h2><ul>${(x.m||'').split(',').map(s=>s.trim()).filter(Boolean).map(s=>`<li><button aria-pressed="false" data-chk>${e(s)}</button></li>`).join('')||'<li>Heft und Stifte</li>'}</ul></div>${x.ha?`<div class="ha tl" style="${x.t}"><h2>Hausaufgabe</h2><p>${e(x.ha)}</p></div>`:''}</div></div>`}

let BL={};
const blaetter=(art,l)=>`<div class="mehr" data-art="${art}">${l.map((i,n)=>`<div class="bl" data-id="${e(i)}" ${n?'hidden':''}></div>`).join('')}</div>`;
function ein(x){return`<div class="bl voll" data-id="${e(htmlVon(x).id)}"></div>`}
function ab(x){return blaetter('ab',x.ab)}
function sich(x){return`<div class="bd"><div id="s0">${x.loe.length?blaetter('loe',x.loe)+`<div id="deck" class="fill leer"><h2>Lösung</h2><p>Sie ist noch verdeckt.</p><button class="btn go" data-deck>Lösung aufdecken</button></div>`:`<div class="fill leer"><h2>Keine Lösung hinterlegt</h2><p>Du kannst links zur Tafel wechseln und die Ergebnisse gemeinsam sammeln.</p></div>`}</div><canvas id="cv" aria-label="Tafel zum Schreiben"></canvas></div>`}
const offenBl=art=>$(`.mehr[data-art="${art}"] .bl:not([hidden])`);
/* Dateien erst laden, wenn der Schritt an der Reihe ist. Danach bleiben sie offen, damit nichts neu startet. */
const fuelle=i=>{const p=document.querySelectorAll('.pan')[i];p?.querySelectorAll('.bl:not([hidden])').forEach(q=>{if(!q.dataset.da){q.dataset.da=1;BL[(q.closest('.mehr')?.dataset.art||'html')+q.dataset.id]=new Blatt(q,q.dataset.id)}})};
const aktiv=()=>{const a=steps(x0)[S.step]?.[0],q=a==='Arbeitsblatt'?offenBl('ab'):a==='Sicherung'&&!taf&&!$('#deck')?offenBl('loe'):null;return q&&BL[q.closest('.mehr').dataset.art+q.dataset.id]};
const tafel=t=>{taf=t;$('#s0').hidden=t;$('#cv').hidden=!t;draw()};
const pans=()=>{document.querySelectorAll('.pan').forEach((p,i)=>{p.className='pan'+(i===S.step?' on':i<S.step?' up':'');p.inert=i!==S.step});fuelle(S.step)};
const go=i=>{const m=steps(x0).length;if(i<0||i>=m||i===S.step)return;S.last=S.step;S.step=i;pans();side();setTimeout(()=>fuelle(i+1),900)};
let left=900,soll=900,tick=null,pen='#1d2025',ink=[];
const clk=()=>{document.querySelectorAll('[data-clk]').forEach(c=>{c.textContent=`${Math.floor(left/60)}:${String(left%60).padStart(2,'0')}`;c.classList.toggle('end',!left)});document.querySelectorAll('[data-tgo]').forEach(b=>b.textContent=tick?'Pause':'Start')};
const stop=()=>{clearInterval(tick);tick=null;clk()};
let end=0;const startT=()=>{if(!left)return;end=Date.now()+left*1000;tick=setInterval(()=>{left=Math.max(0,Math.round((end-Date.now())/1000));left?clk():stop()},250);clk()};

let minT=0;
function zeit(n){const d=n*60;
  if(!tick&&left===soll){soll=left=Math.min(180*60,Math.max(60,soll+d));const id=S.id,m=String(Math.round(soll/60));x0.min=m;clearTimeout(minT);minT=setTimeout(()=>{const s=ST.find(q=>q.id===id);if(s&&s.min!==m)save('stunden',id,{...pur(s),min:m})},700)}
  else{left=Math.min(180*60,Math.max(0,left+d));end+=d*1000;if(tick&&!left)return stop()}clk()}
const minB=l=>l.map(n=>`<button data-t="${n}" aria-label="${n>0?'Plus':'Minus'} ${Math.abs(n)} Minuten">${n>0?'+':'−'}${Math.abs(n)}<small> min</small></button>`).join('');

function draw(){const c=$('#cv');if(!c||!c.clientWidth)return;const r=devicePixelRatio||1,w=c.clientWidth;c.width=w*r;c.height=c.clientHeight*r;const g=c.getContext('2d');g.scale(r*w,r*w);g.lineWidth=Math.max(.003,3/w);g.lineCap=g.lineJoin='round';ink.forEach(s=>{g.strokeStyle=s.c;g.beginPath();s.p.forEach((q,i)=>i?g.lineTo(...q):g.moveTo(...q));if(s.p.length<2)g.lineTo(s.p[0][0]+.0001,s.p[0][1]);g.stroke()})}
function run(){
  $('#msg').hidden=true;const s=ST.find(q=>q.id===S.id);if(!s||!K(s.k)){S.v='home';return view()}
  const x=x0={...s,ab:vorn(s.ab),loe:vorn(s.loe),kn:K(s.k).n,t:tn(K(s.k))};
  Object.values(BL).forEach(b=>b.ende());BL={};
  stop();left=soll=(+x.min||15)*60;ink=[];pen='#1d2025';
  $('#stage').innerHTML=steps(x).map(q=>`<section class="pan" aria-label="${q[0]}">${q[1](x)}</section>`).join('');
  S.step=Math.min(S.step,steps(x).length-1);tafel(!x.loe.length);
  const c=$('#cv'),pt=v=>{const r=c.getBoundingClientRect();return[(v.clientX-r.left)/r.width,(v.clientY-r.top)/r.width]};let dn=false;
  c.onpointerdown=v=>{dn=true;c.setPointerCapture(v.pointerId);ink.push({c:pen,p:[pt(v)]});draw()};
  c.onpointermove=v=>{if(dn){ink.at(-1).p.push(pt(v));draw()}};c.onpointerup=c.onpointercancel=()=>{dn=false};
  ro.disconnect();ro.observe(c);pans();
}
const ro=new ResizeObserver(()=>draw());
function view(){const r=S.v==='run';if(r)run();const q=S.v==='run';$('#app').className=q?'run':'';$('#pre').hidden=q;$('#stage').hidden=!q;if(!q)pre();side()}
document.addEventListener('click',v=>{
  if(v.target.id==='scrim'){dr=false;return side()}
  const b=v.target.closest('button');if(!b)return;const d=b.dataset;
  if('nk' in d){if(ready)dlg('k')}
  else if('close' in d)b.closest('dialog').close();
  else if(d.kl){const w=offen(),hier=S.k===d.kl&&S.f==null&&!S.sel&&!S.p;S.k=w&&hier?null:d.kl;S.p=false;S.f=S.sel=null;if(!w)mob.matches?dr=true:S.open=true;view();$('#pre').scrollTop=0}
  else if('pn' in d){S.p=true;S.f=S.sel=null;dr=false;view();$('#pre').scrollTop=0}
  else if(d.pk){const w=dran(K(d.pk)),t=w&&TH.find(x=>x.k===d.pk&&w.q.some(q=>passt(x,q)));Object.assign(S,{k:d.pk,p:!!w&&!t,f:t?t.n:null,sel:null});view();$('#pre').scrollTop=0}
  else if(d.pa)anlegen([d.pa]);
  else if('pall' in d){b.disabled=true;anlegen(eintr(K(S.k)).filter(q=>q.a==='th'&&!TH.some(x=>x.k===S.k&&x.p===q.id)).map(q=>q.id))}
  else if(d.nv){const{id,...k}=K(S.k);k.niv=+d.nv;save('klassen',id,k);view()}
  else if('of' in d){S.p=false;const zu=b.closest('#side')&&S.f===d.of&&!S.sel;S.f=zu?null:d.of;S.sel=null;view();$('#pre').scrollTop=0}
  else if('home' in d){S.p=false;S.k=S.f=S.sel=null;dr=false;view();$('#pre').scrollTop=0}
  else if(d.sel){const s=ST.find(q=>q.id===d.sel);S.p=false;S.sel=d.sel;S.k=s.k;S.f=s.th||null;dr=false;view();$('#pre').scrollTop=0}
  else if('nt' in d)dlg('m',null);
  else if('et' in d)dlg('m',d.et);
  else if(d.co){const{id,...s}=ST.find(q=>q.id===d.co);dlg('s',null,{...s,kopie:1})}
  else if(d.aus)ausDlg(d.aus);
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
  else if(d.nimm){const s=ST.find(q=>q.id===wahlS.s),f=wahlS.feld;$('#dw').close();if(f==='html')s.html=d.nimm;else if(!s[f].includes(d.nimm))s[f]=[...s[f],d.nimm];save('stunden',s.id,pur(s));view()}
  else if('neudatei' in d){$('#dw').close();waehle(wahlS)}
  else if(d.weg){const i=d.id;if(d.weg==='datei'){if(!b.dataset.sure){b.dataset.sure=1;b.classList.add('rot');b.innerHTML='Löschen?';return}dateiLoeschen(i)}
    else if(d.weg==='whtml'){wocheSetzen(S.k,S.f,b.closest('[data-woche]').dataset.woche,{html:''}).then(view)}
    else{const s=ST.find(q=>q.id===b.closest('[data-st]').dataset.st);if(d.weg==='html')s.html='';else s[d.weg]=s[d.weg].filter(q=>q!==i);save('stunden',s.id,pur(s));view()}}
  else if('einst' in d){$('#e-s').innerHTML=einstell();$('#de').showModal()}
  else if('sich' in d)sicherung();
  else if('imp' in d){wahlZiel={import:1};const i=$('#datei');i.multiple=false;i.accept='.json,application/json';i.value='';i.click()}
  else if('ab' in d&&b.closest('#de')){b.disabled=true;speicher.abmelden(!!b.dataset.sure).then(ok=>{if(ok)return location.reload();b.disabled=false;b.dataset.sure=1;b.textContent='Trotzdem abmelden';$('#e-s').innerHTML='<p>Einige Änderungen sind noch nicht hochgeladen, weil das Internet fehlt. Wenn du dich jetzt abmeldest, gehen sie verloren.</p>'}).catch(()=>location.reload())}
  else if('deck' in d){$('#deck').remove();side();const q=$('.mehr[data-art="loe"]');if(q)fuelle(S.step)}
  else if(d.blatt){const m=$(`.mehr[data-art="${d.art}"]`);m.querySelectorAll('.bl').forEach(q=>q.hidden=q.dataset.id!==d.blatt);fuelle(S.step);side()}
  else if('vorn' in d){const id=htmlVon(x0)?.id,q=document.querySelector('.bl.voll');STAND.delete(id);NEUSTAND.delete(id);speicher.loeschen('stand',id);BL['html'+id]=new Blatt(q,id)}
  else if('ek' in d)dlg('k',S.k);
  else if('ns' in d)dlg('s',null,d.ns?{nurMo:d.ns}:undefined);
  else if(d.es)dlg('s',d.es);
  else if(d.run){S.vor=S.open;S.open=false;Object.assign(S,{id:d.run,step:+(d.at||0),last:null,v:'run'});dr=false;view()}
  else if(d.step){dr=false;go(+d.step);side()}
  else if(d.go)go(S.step+ +d.go);
  else if('last' in d){if(S.last!=null)go(S.last)}
  else if('rail' in d){mob.matches?dr=!dr:S.open=!S.open;side()}
  else if('full' in d){(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.())?.catch?.(()=>{})}
  else if('end' in d){if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});stop();standSichern();dr=false;S.v='home';S.open=S.vor??true;Object.values(BL).forEach(b=>b.ende());BL={};$('#stage').innerHTML='';view()}
  else if('chk' in d)b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true');
  else if(d.z)aktiv()?.zoom(d.z==='s'?'s':+d.z);
  else if(b.closest('#side')&&d.t){if(d.t==='go')tick?stop():startT();else if(+d.t)zeit(+d.t);else{stop();left=soll;clk()}}
  else if(d.si){tafel(d.si==='1');side()}
  else if(d.pen){pen=d.pen;side()}
  else if('undo' in d){ink.pop();draw()}
  else if('wipe' in d){ink=[];draw()}
});
mob.addEventListener('change',()=>{dr=false;side()});
document.addEventListener('keydown',v=>{if(document.querySelector('dialog[open]'))return;if(v.key==='Escape'&&dr){dr=false;return side()}
  if(S.v!=='run'||v.target.matches('input'))return;
  if(['PageDown','ArrowRight'].includes(v.key)){v.preventDefault();go(S.step+1)}
  else if(['PageUp','ArrowLeft'].includes(v.key)){v.preventDefault();go(S.step-1)}
  else if(v.key==='m'&&!mob.matches){S.open=!S.open;side()}});


/* ---------- Ansehen einer einzelnen Datei ---------- */
let sch=null;function schau(id){const d=D_(id);if(!d)return;$('#dvt').textContent=d.n;$('#dvb').innerHTML='<div class="bl voll"></div>';$('#dv').showModal();sch=new Blatt($('#dvb .bl'),id)}
$('#dv').addEventListener('close',()=>{sch?.ende();sch=null;$('#dvb').innerHTML='';standSichern()});

/* ---------- Sicherung und Übernahme ---------- */
function sicherung(){const o={programm:'Unterrichtsplaner',vom:new Date().toISOString()};for(const a in LISTE)o[a]=Object.fromEntries(LISTE[a]().map(x=>[x.id,pur(x)]));
  const l=document.createElement('a');l.href=URL.createObjectURL(new Blob([JSON.stringify(o)],{type:'application/json'}));l.download='Unterrichtsplaner_Sicherung_'+heute()+'.json';l.click();setTimeout(()=>URL.revokeObjectURL(l.href),5000)}
async function einlesen(f){let o;try{o=JSON.parse(await f.text())}catch(q){return say('Das ist keine passende Datei.')}
  const l=[];for(const a in LISTE)for(const[id,daten]of Object.entries(o[a]||{}))if(daten&&typeof daten==='object')l.push({art:a,id,daten});
  if(!l.length)return say('In dieser Datei steht nichts, was ich übernehmen kann.');
  await speicher.sichern(l);uebernimm(speicher.gemerkt());$('#de').close();S.v='home';view();say(`Übernommen: ${KL.length===1?'1 Klasse':KL.length+' Klassen'}, ${TH.length===1?'1 Thema':TH.length+' Themen'}, ${anz(ST.length)}.`)}

/* ---------- Start ---------- */
speicher.beiMeldung((w)=>{const vor=verb;verb=w;if(vor!==w&&ready)side();if(w==='offline'&&vor!=='offline'&&ready)say('Gerade kein Internet. Deine Änderungen sind auf dem Gerät gemerkt und werden später hochgeladen.')});
async function hole(){try{const z=await speicher.laden();if(S.v==='run'||document.querySelector('dialog[open]')){for(const{art,id,daten}of z)if(art==='stand'&&!NEUSTAND.has(id))STAND.set(id,daten);return}uebernimm(z);ready=true;view()}catch(q){verb='offline';if(!ready){ready=true;view()}else side()}}
let zuletzt=0;
async function start(){
  $('#login').hidden=true;$('#app').hidden=false;
  uebernimm(speicher.gemerkt());ready=KL.length>0;view();await hole();ready=true;zuletzt=Date.now();
}
/* Die Startseite geht mit der Uhr: neue Stunde, neuer Tag */
let zeitS=null;
setInterval(()=>{if(!ready||S.v==='run'||document.hidden||document.querySelector('dialog[open]'))return;
  const z=heute()+[...jetztK()||[]].join()+(naechste(ST.filter(s=>K(s.k)).sort(by))?.id||'');if(zeitS!==null&&z!==zeitS){S.alle=false;view()}zeitS=z},15000);
addEventListener('visibilitychange',()=>{if(!document.hidden&&ready&&speicher.cloud&&S.v!=='run'&&Date.now()-zuletzt>30000){zuletzt=Date.now();speicher.schicke().then(hole)}});
$('#lf').onsubmit=async v=>{v.preventDefault();const b=$('#l-b'),h=$('#l-h');b.disabled=true;h.hidden=true;
  try{await speicher.anmelden($('#l-m').value.trim(),$('#l-p').value,$('#l-f').checked);$('#l-p').value='';await speicher.start();start()}
  catch(q){h.hidden=false;h.textContent=/invalid|credentials/i.test(q.message||'')?'E-Mail oder Passwort stimmt nicht.':/fetch|network|load failed/i.test(q.message||'')?'Keine Verbindung zu Supabase. Prüfe das Internet. Nach langer Pause musst du das Projekt in Supabase vielleicht erst wieder starten.':'Anmelden ging nicht: '+(q.message||'unbekannter Fehler')}b.disabled=false};
try{if(await speicher.start())start();else $('#login').hidden=false}catch(q){$('#login').hidden=false}
if('serviceWorker'in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});
