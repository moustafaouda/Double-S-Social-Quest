/* ---------- Atlas: maps, AI pictures, tap spots, sort and match pictures ---------- */
/* scenes that are not 640x360 use the map size */
const AMAP=[EGM.W,EGM.H];
const HOTWH={govGroupsA:AMAP,capMap:AMAP,nbAswan:AMAP,roseMap:AMAP,nbAssiut:AMAP,nbBorder:AMAP,nbCairo:[160,120],reliefPlaces:[796,545,-190,0],landMapA:AMAP,cityMapA:AMAP,blankHow:AMAP,blankKeys:AMAP};
const aXY=(lo,la)=>XY(lo,la);
const aP=(lo,la,t)=>{const [x,y]=XY(lo,la);return [x,y,t]};
const aC=k=>EGM.gov[k].c;
const AF="font-family:'Baloo Bhaijaan 2',sans-serif";
/* small helpers */
const aDot=(x,y,c='#7c3aed',r=7)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="#fff" stroke-width="2.5"/>`;
const aTxt=(x,y,t,fs=15,c='#1e293b')=>`<text x="${x}" y="${y}" font-size="${fs}" font-weight="800" text-anchor="middle" fill="${c}" stroke="#fff" stroke-width="3.5" paint-order="stroke" style="${AF}" pointer-events="none">${t}</text>`;
const aRose=(x,y,s=1)=>`<g transform="translate(${x},${y}) scale(${s})" pointer-events="none"><circle r="44" fill="#ffffffdd" stroke="#64748b" stroke-width="2"/><path d="M0 -40 L9 0 L0 40 L-9 0Z" fill="#ef4444"/><path d="M0 40 L9 0 L-9 0Z" fill="#94a3b8"/><path d="M-40 0 L0 9 L40 0 L0 -9Z" fill="#475569" opacity=".55"/><text y="-48" font-size="17" font-weight="800" text-anchor="middle" style="${AF}">ش</text><text y="62" font-size="17" font-weight="800" text-anchor="middle" style="${AF}">ج</text><text x="56" y="6" font-size="17" font-weight="800" text-anchor="middle" style="${AF}">ق</text><text x="-56" y="6" font-size="17" font-weight="800" text-anchor="middle" style="${AF}">غ</text></g>`;
const aLegend=(x,y,rows)=>`<g transform="translate(${x},${y})" pointer-events="none"><rect x="-8" y="-8" width="${Math.max(...rows.map(r=>noTash(r[1]).length))*8.2+50}" height="${rows.length*24+10}" rx="10" fill="#ffffffe6" stroke="#94a3b8"/>${rows.map(([c,t],i)=>`<rect y="${i*24}" width="22" height="18" rx="4" fill="${c}" stroke="#0004"/><text x="30" y="${i*24+14}" font-size="13" font-weight="800" style="${AF}">${t}</text>`).join('')}</g>`;
/* the same Egypt map, drawn small (for sort and match cards) */
const miniEgy=(fill,extra='',vb=`0 0 ${EGM.W} ${EGM.H}`)=>`<svg x="0" y="0" width="200" height="150" viewBox="${vb}" preserveAspectRatio="xMidYMid meet"><rect x="-60" y="-60" width="${EGM.W+120}" height="${EGM.H+120}" fill="#a9d8f5"/>${Object.values(EGM.nb).map(n=>`<path d="${n.d}" fill="#efe6d6" stroke="#c8b8a0" stroke-width="1.5"/>`).join('')}${Object.keys(EGM.gov).map(k=>`<path d="${EGM.gov[k].d}" fill="${fill(k)}" stroke="#8a7a66" stroke-width="1.2"/>`).join('')}<path d="${EGM.nile}" fill="none" stroke="#1d72c9" stroke-width="3"/>${extra}</svg>`;
const miniGov=k=>{const [x,y]=aC(k);return sv(miniEgy(g=>g===k?'#7c3aed':'#f4e7c8',`<circle cx="${x}" cy="${y}" r="30" fill="none" stroke="#f43f5e" stroke-width="7"><animate attributeName="r" values="26;40;26" dur="1.6s" repeatCount="indefinite"/></circle>`))};
const miniPt=(x,y)=>miniEgy(()=>'#f4e7c8',`<circle cx="${x}" cy="${y}" r="13" fill="#ef4444" stroke="#fff" stroke-width="4"/><circle cx="${x}" cy="${y}" r="30" fill="none" stroke="#ef4444" stroke-width="6"><animate attributeName="r" values="24;40;24" dur="1.6s" repeatCount="indefinite"/></circle>`);
const ACITY={cairo:[...EGM.city['القاهرة']],alex:[...EGM.city['الإسكندرية']],aswan:[...EGM.city['أسوان']],luxor:[...EGM.city['الأقصر']],psaid:[...EGM.city['بورسعيد']],hurg:[...EGM.city['الغردقة']],sharm:[...EGM.city['شرم الشيخ']],kharga:[...EGM.city['الخارجة']],suez:[...EGM.city['السويس']],damt:[...EGM.city['دمياط']],siwa:XY(25.52,29.2),matr:XY(27.24,31.35),dakh:XY(28.98,25.49),assiut:XY(31.18,27.18),minya:XY(30.75,28.1)};

/* ===== locator insets: a small Egypt map inside a picture, so location bullets zoom on the map ===== */
const LOCW=176,LOCH=Math.round(LOCW*EGM.H/EGM.W);
/* callout pill in map units: pill at (px,py), line to the place (mx,my) */
const lCall=(px,py,t,mx,my,c='#b91c1c')=>`<line x1="${px}" y1="${py}" x2="${mx}" y2="${my}" stroke="${c}" stroke-width="4"/>${kPill(px,py,t,'#fff',c,30)}`;
const lDot=(x,y,c='#b91c1c',r=12)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="#fff" stroke-width="4"/>`;
const lSea=(x,y,t,rot=0)=>`<text x="${x}" y="${y}" font-size="30" font-weight="800" fill="#1d4ed8" text-anchor="middle" stroke="#fff" stroke-width="5" paint-order="stroke" ${rot?`transform="rotate(${rot} ${x} ${y})"`:''} style="${AF}">${t}</text>`;
const locMap=(x,y,o)=>{const m=egyMap({fill:o.fill||(()=>'#f4e7c8'),seas:false,extra:o.extra||''}).replace(/^<svg [^>]*>/,`<svg x="${x+5}" y="${y+5}" width="${LOCW-10}" height="${LOCH-10}" viewBox="-6 -6 ${EGM.W+12} ${EGM.H+12}" preserveAspectRatio="xMidYMid meet">`);
 return `<g pointer-events="none"><rect x="${x+3}" y="${y+4}" width="${LOCW}" height="${LOCH}" rx="12" fill="#0004"/><rect x="${x}" y="${y}" width="${LOCW}" height="${LOCH}" rx="12" fill="#a9d8f5" stroke="#fff" stroke-width="4"/>${m}</g>`};
/* the zoom spot of an inset placed at (x,y) */
const locHL=(x,y)=>[x+LOCW/2,y+LOCH/2,LOCW/2+2];
const LOCAT={deltaA:[6,196],upperA:[6,6],nileCityA:[6,196],coastCityA:[458,6],redCityA:[458,6],desertCityA:[458,6],elbaA:[458,6],gilfA:[458,196],fayoumA:[458,196],redMtsA:[6,196]};
const C_=k=>ACITY[k];
const LOC={
 deltaA:()=>locMap(...LOCAT.deltaA,{fill:k=>EGM.gov[k].g==='b'?'#4ade80':'#f4e7c8',extra:lSea(330,24,'الْبَحْرُ الْمُتَوَسِّطُ')+lCall(110,100,'الْإِسْكَنْدَرِيَّةُ',...aC('ALX'))+lCall(110,180,'الْبُحَيْرَةُ',...aC('BH'))+lCall(170,260,'الْمُنُوفِيَّةُ',...aC('MNF'))+lCall(510,150,'الشَّرْقِيَّةُ',...aC('SHR'))+lCall(470,240,'الْقَاهِرَةُ',...aC('C'))}),
 upperA:()=>locMap(...LOCAT.upperA,{fill:k=>EGM.gov[k].g==='q'?'#fbbf24':'#f4e7c8',extra:lCall(100,130,'الْجِيزَةُ',...aC('GZ'))+lCall(120,215,'الْفَيُّومُ',...aC('FYM'))+lCall(130,300,'الْمِنْيَا',...aC('MN'))+lCall(520,250,'قِنَا',...aC('KN'))+lCall(520,470,'أَسْوَانُ',...aC('ASN'))}),
 nileCityA:()=>locMap(...LOCAT.nileCityA,{extra:[['cairo','الْقَاهِرَةُ',480,60],['minya','الْمِنْيَا',120,200],['assiut','أَسْيُوطُ',120,290],['luxor','الْأَقْصُرُ',520,300],['aswan','أَسْوَانُ',520,450]].map(([k,t,px,py])=>lCall(px,py,t,...C_(k),'#1d4ed8')+lDot(...C_(k),'#1d4ed8')).join('')}),
 coastCityA:()=>locMap(...LOCAT.coastCityA,{extra:lSea(170,24,'الْبَحْرُ الْمُتَوَسِّطُ')+lCall(150,110,'الْإِسْكَنْدَرِيَّةُ',...C_('alex'),'#0d9488')+lDot(...C_('alex'),'#0d9488')+lCall(480,160,'بُورْسَعِيدُ',...C_('psaid'),'#0d9488')+lDot(...C_('psaid'),'#0d9488')}),
 redCityA:()=>locMap(...LOCAT.redCityA,{extra:lSea(560,400,'الْبَحْرُ الْأَحْمَرُ',58)+lCall(250,250,'الْغَرْدَقَةُ',...C_('hurg'),'#e11d48')+lDot(...C_('hurg'),'#e11d48')+lCall(470,60,'شَرْمُ الشَّيْخِ',...C_('sharm'),'#e11d48')+lDot(...C_('sharm'),'#e11d48')}),
 desertCityA:()=>locMap(...LOCAT.desertCityA,{fill:k=>k==='WAD'?'#fde68a':'#f4e7c8',extra:[['kharga','الْخَارِجَةُ',470,330],['dakh','الدَّاخِلَةُ',140,440],['siwa','سِيوَةُ',150,90]].map(([k,t,px,py])=>lCall(px,py,t,...C_(k),'#b45309')+lDot(...C_(k),'#b45309')).join('')}),
 elbaA:()=>locMap(...LOCAT.elbaA,{fill:k=>k==='BA'?'#fecaca':'#f4e7c8',extra:lCall(330,470,'جَبَلُ عَلْبَةَ',550,500,'#b91c1c')+`<path d="M535 512 l15 -26 l15 26z" fill="#7c2d12" stroke="#fff" stroke-width="3"/>`+lCall(470,230,'الْبَحْرُ الْأَحْمَرُ',...aC('BA'),'#be123c')}),
 gilfA:()=>locMap(...LOCAT.gilfA,{fill:k=>k==='WAD'?'#fde68a':'#f4e7c8',extra:`<path d="M62 455 l18 -30 l18 30z" fill="#92400e" stroke="#fff" stroke-width="3"/>`+lCall(170,515,'الْجِلْفُ الْكَبِيرُ',80,440,'#92400e')+lCall(230,300,'الْوَادِي الْجَدِيدُ',...aC('WAD'),'#b45309')}),
 fayoumA:()=>locMap(...LOCAT.fayoumA,{fill:k=>k==='FYM'?'#4ade80':'#f4e7c8',extra:lCall(120,200,'الْفَيُّومُ',...aC('FYM'),'#15803d')+lCall(500,200,'نَهْرُ النِّيلِ',318,170,'#1d4ed8')}),
 redMtsA:()=>locMap(...LOCAT.redMtsA,{extra:`<path d="M372 190 L400 250 L425 310 L455 380 L495 440 L535 495" fill="none" stroke="#9a3412" stroke-width="22" stroke-linecap="round" stroke-dasharray="2 26" opacity=".95"/>`+lCall(170,300,'الصَّحْرَاءُ الشَّرْقِيَّةُ',405,280,'#9a3412')+lCall(480,120,'جِبَالُ الْبَحْرِ الْأَحْمَرِ',395,240,'#9a3412')})};
const FRX=232,FRY=4,FRW=404,FRH=352,FRVB=[-30,-10,666,575];
const frXY=(mx,my)=>{const k=Math.min(FRW/FRVB[2],FRH/FRVB[3]);const ox=FRX+(FRW-FRVB[2]*k)/2,oy=FRY+(FRH-FRVB[3]*k)/2;return [ox+(mx-FRVB[0])*k,oy+(my-FRVB[1])*k]};
const FRG=['MT','WAD','BA','SIN','JS'];
/* ===== crisp layered relief map (atlas only); legend sits outside the map on the left ===== */
const RLC=[['#d9480f','٢٠٠٠ مِتْرٍ فَأَكْثَرُ'],['#f08c3a','١٠٠٠ مِتْرٍ'],['#ecd38a','٢٠٠ مِتْرٍ'],['#9fd27f','مُسْتَوَى سَطْحِ الْبَحْرِ'],['#2f8a3c','تَحْتَ مُسْتَوَى الْبَحْرِ']];
const rSmooth=pts=>{const P=pts.map(([lo,la])=>XY(lo,la)),n=P.length;let d=`M${P[0][0]} ${P[0][1]}`;for(let i=0;i<n;i++){const p0=P[(i-1+n)%n],p1=P[i],p2=P[(i+1)%n],p3=P[(i+2)%n];const c1=[p1[0]+(p2[0]-p0[0])/6,p1[1]+(p2[1]-p0[1])/6],c2=[p2[0]-(p3[0]-p1[0])/6,p2[1]-(p3[1]-p1[1])/6];d+=` C${c1[0].toFixed(1)} ${c1[1].toFixed(1)} ${c2[0].toFixed(1)} ${c2[1].toFixed(1)} ${p2[0]} ${p2[1]}`}return d+'Z'};
const RLAY={
 l1000:[
  [[32.35,29.3],[32.75,29.0],[33.6,27.9],[34.05,27.0],[34.65,25.9],[35.25,24.7],[35.8,23.6],[36.3,22.6],[36.6,22.05],[36.2,21.95],[35.6,22.4],[35.0,23.6],[34.35,24.9],[33.75,26.0],[33.2,27.1],[32.7,28.2],[32.15,28.9]],
  [[33.1,29.0],[33.6,29.35],[34.3,29.2],[34.6,28.6],[34.3,28.0],[33.9,27.75],[33.45,28.1],[33.15,28.5]],
  [[25.35,23.9],[25.95,24.1],[26.5,23.75],[26.6,23.1],[26.15,22.75],[25.6,22.85],[25.3,23.3]],
  [[24.85,22.35],[25.25,22.3],[25.35,22.05],[24.9,21.98]],
  [[35.85,22.5],[36.25,22.55],[36.6,22.2],[36.3,21.98],[35.9,22.05]]],
 l2000:[
  [[33.7,28.75],[34.05,28.8],[34.25,28.5],[34.0,28.3],[33.75,28.4]],
  [[33.6,27.1],[33.85,27.05],[33.9,26.85],[33.65,26.8]],
  [[25.0,22.25],[25.2,22.2],[25.15,22.02],[24.95,22.05]]],
 l0:[
  [[29.6,31.2],[30.3,31.55],[31.1,31.65],[31.9,31.55],[32.4,31.3],[32.45,30.6],[32.4,29.95],[31.6,30.0],[31.25,29.95],[30.8,30.35],[30.1,30.7]],
  [[24.9,31.75],[26.5,31.62],[28.0,31.15],[29.5,31.05],[29.6,30.85],[28.0,30.95],[26.5,31.35],[25.0,31.45]],
  [[32.45,31.2],[33.4,31.25],[34.2,31.35],[34.25,31.1],[33.3,31.0],[32.5,30.9]],
  [[30.4,29.6],[31.05,29.65],[31.1,29.15],[30.75,28.9],[30.35,29.2]]],
 low:[
  [[26.4,29.75],[27.2,30.15],[28.3,30.05],[29.0,29.75],[28.7,29.4],[27.6,29.3],[26.7,29.4]],
  [[30.45,29.55],[30.85,29.55],[30.95,29.35],[30.65,29.2],[30.4,29.3]],
  [[25.3,29.3],[25.8,29.35],[25.95,29.15],[25.4,29.1]],
  [[30.15,30.48],[30.45,30.5],[30.5,30.32],[30.2,30.3]]]};
const RHAT=[[33.95,28.56],[33.25,28.1],[33.85,27.2],[34.4,26.1],[35.0,24.9],[35.6,23.8],[36.2,22.7],[36.55,22.25],[34.25,28.95],[26.0,23.45],[25.1,22.15]];
function atlasRelief(o={}){const lay=(k,c,s)=>RLAY[k].map(p=>`<path d="${rSmooth(p)}" fill="${c}" stroke="${s}" stroke-width="1.6" stroke-linejoin="round"/>`).join('');
 const hat=RHAT.map(([lo,la])=>{const [x,y]=XY(lo,la);return `<path d="M${x-7} ${y+4} L${x} ${y-7} L${x+7} ${y+4}" fill="none" stroke="#7c2d12" stroke-width="2" stroke-linejoin="round" opacity=".75"/>`}).join('');
 const nb=Object.entries(EGM.nb).map(([k,n])=>`<path d="${n.d}" fill="${k==='SAU'||k==='JOR'||k==='PAL'?'#efe6d2':'#f3ead8'}" stroke="#c8b78f" stroke-width="1.2"/>`).join('');
 const sea=`<rect x="-200" y="-20" width="${EGM.W+220}" height="${EGM.H+40}" fill="#a5d8f3"/><path d="M-160 20 q20 -6 40 0 t40 0 t40 0 M380 330 q14 -5 28 0 t28 0 M480 420 q14 -5 28 0 t28 0" fill="none" stroke="#7cc3ea" stroke-width="2" opacity=".7"/>`;
 const water=`<path d="${EGM.nile}" fill="none" stroke="#9fd27f" stroke-width="15" stroke-linecap="round" stroke-linejoin="round" clip-path="url(#rEgc)"/><path d="${EGM.nile}" fill="none" stroke="#1d72c9" stroke-width="2.6"/><path d="${EGM.canal}" fill="none" stroke="#1d72c9" stroke-width="1.8"/><path d="${EGM.nasser}" fill="#4fa3e3"/><path d="${EGM.bitter}" fill="#4fa3e3"/>${Object.values(EGM.small).map(([x,y,rx,ry,r])=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" transform="rotate(${r} ${x} ${y})" fill="#4fa3e3"/>`).join('')}`;
 const seasT=o.seaNames===false?'':`${aTxt(210,24,'الْبَحْرُ الْمُتَوَسِّطُ',17,'#1e40af')}<text x="0" y="0" transform="translate(545,330) rotate(62)" font-size="16" font-weight="800" text-anchor="middle" fill="#1e40af" stroke="#fff" stroke-width="3.5" paint-order="stroke" style="${AF}" pointer-events="none">الْبَحْرُ الْأَحْمَرُ</text>`;
 const map=`<defs><clipPath id="rEgc"><path d="${EGM.out}"/></clipPath><linearGradient id="rShade" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".18"/><stop offset="1" stop-color="#000" stop-opacity=".08"/></linearGradient></defs>${sea}${nb}
  <g clip-path="url(#rEgc)"><rect width="${EGM.W}" height="${EGM.H}" fill="${RLC[2][0]}"/>${o.layers!=null?o.layers:lay('l0',RLC[3][0],'#7cbf5c')+lay('low',RLC[4][0],'#1f6b2b')+lay('l1000',RLC[1][0],'#c2611c')+lay('l2000',RLC[0][0],'#9a3412')}${water}${hat}<rect width="${EGM.W}" height="${EGM.H}" fill="url(#rShade)"/></g>
  <path d="${EGM.out}" fill="none" stroke="#c2185b" stroke-width="1.8" stroke-dasharray="6 3"/>${seasT}`;
 const leg=o.legend===false?'':`<g transform="translate(-186,150)" pointer-events="none"><rect width="180" height="${RLC.length*44+46}" rx="14" fill="#fff" stroke="#94a3b8" stroke-width="2"/>${aTxt(90,28,'دَلِيلُ الْخَرِيطَةِ',16,'#0f172a')}${RLC.map(([c,t],i)=>`<rect x="140" y="${44+i*44}" width="30" height="30" rx="6" fill="${c}" stroke="#0004"/><text x="133" y="${64+i*44}" font-size="13" font-weight="800" text-anchor="end" fill="#1e293b" style="${AF}">${t}</text>`).join('')}</g>`;
 const vb=o.vb||(o.legend===false?`0 0 ${EGM.W} ${EGM.H}`:`-190 0 ${EGM.W+190} ${EGM.H}`);
 return `<svg viewBox="${vb}" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:auto;display:block;border-radius:16px;direction:ltr;background:#a5d8f3">${map}${leg}${o.extra||''}</svg>`}
/* ===== tap spots: [x, y, spoken line] ===== */
const HOT={
 govGroupsA:[[...aC('C'),'الْقَاهِرَةُ: عَاصِمَةُ مِصْرَ، مِنَ الْوَجْهِ الْبَحْرِيِّ.'],[...aC('AST'),'أَسْيُوطُ: مِنْ مُحَافَظَاتِ الْوَجْهِ الْقِبْلِيِّ.'],[...aC('WAD'),'الْوَادِي الْجَدِيدُ: مِنْ مُحَافَظَاتِ الْحُدُودِ الصَّحْرَاوِيَّةِ.'],[...aC('JS'),'جَنُوبُ سَيْنَاءَ: مِنْ مُحَافَظَاتِ الْحُدُودِ الصَّحْرَاوِيَّةِ.']],
 deltaA:[[480,296,'فَلَّاحُونَ يَعْمَلُونَ فِي الْأَرْضِ الْخِصْبَةِ.'],[590,190,'حُقُولُ الْقُطْنِ.'],[425,125,'فَرْعٌ مِنْ فُرُوعِ النِّيلِ فِي الدِّلْتَا.'],[313,28,'الْبَحْرُ الْمُتَوَسِّطُ شَمَالَ الدِّلْتَا.']],
 upperA:[[563,110,'مَعْبَدٌ مِصْرِيٌّ قَدِيمٌ.'],[425,231,'نَهْرُ النِّيلِ يَجْرِي فِي وَادٍ ضَيِّقٍ.'],[94,281,'حُقُولُ قَصَبِ السُّكَّرِ.'],[330,40,'هِضَابٌ عَلَى جَانِبَيِ الْوَادِي.']],
 frontierA:[[110,250,'جِبَالٌ وَصَحْرَاءُ وَاسِعَةٌ.'],[...frXY(...aC('MT')),'مَطْرُوحُ تُجَاوِرُ لِيبْيَا.'],[...frXY(...aC('WAD')),'الْوَادِي الْجَدِيدُ: مِنْ مُحَافَظَاتِ الْحُدُودِ الصَّحْرَاوِيَّةِ.'],[...frXY(...aC('JS')),'جَنُوبُ سَيْنَاءَ: مِنْ مُحَافَظَاتِ الْحُدُودِ الصَّحْرَاوِيَّةِ.']],
 capMap:[[...aC('C'),'الْقَاهِرَةُ: عَاصِمَةُ مِصْرَ.'],[...aC('WAD'),'الْوَادِي الْجَدِيدُ: أَكْبَرُ مُحَافَظَاتِ مِصْرَ مِسَاحَةً.'],[344,36,'دِمْيَاطُ: أَصْغَرُ مُحَافَظَاتِ مِصْرَ مِسَاحَةً.']],
 nbAswan:[[...aC('ASN'),'أَسْوَانُ.'],[...aC('LX'),'الْأَقْصُرُ: شَمَالَ أَسْوَانَ.'],[450,420,'مُحَافَظَةُ الْبَحْرِ الْأَحْمَرِ: شَرْقَ أَسْوَانَ.'],[...aC('WAD'),'الْوَادِي الْجَدِيدُ: غَرْبَ أَسْوَانَ.'],[330,525,'السُّودَانُ: جَنُوبَ أَسْوَانَ.']],
 nbAssiut:[[...aC('AST'),'أَسْيُوطُ.'],[...aC('MN'),'الْمِنْيَا: شَمَالَ أَسْيُوطَ.'],[...aC('SHG'),'سُوهَاجُ: جَنُوبَ أَسْيُوطَ.'],[...aC('BA'),'مُحَافَظَةُ الْبَحْرِ الْأَحْمَرِ: شَرْقَ أَسْيُوطَ.'],[...aC('WAD'),'الْوَادِي الْجَدِيدُ: غَرْبَ أَسْيُوطَ.']],
 nbBorder:[[...aC('MT'),'مَطْرُوحُ تُجَاوِرُ لِيبْيَا.'],[...aC('WAD'),'الْوَادِي الْجَدِيدُ تُجَاوِرُ لِيبْيَا وَالسُّودَانَ.'],[...aC('SIN'),'شَمَالُ سَيْنَاءَ تُجَاوِرُ فِلَسْطِينَ.'],[480,480,'مُحَافَظَةُ الْبَحْرِ الْأَحْمَرِ تُجَاوِرُ السُّودَانَ.'],[...aC('ASN'),'أَسْوَانُ تُجَاوِرُ السُّودَانَ.']],
 reliefPlaces:[aP(33.97,28.56,'جَبَلُ سَانْتْ كَاتْرِينَ: أَعْلَى قِمَّةٍ فِي مِصْرَ.'),aP(33.6,26.9,'جِبَالُ الْبَحْرِ الْأَحْمَرِ: فِي الصَّحْرَاءِ الشَّرْقِيَّةِ.'),aP(36.35,22.2,'جَبَلُ عَلْبَةَ: فِي أَقْصَى جَنُوبِ شَرْقِ مِصْرَ.'),aP(25.8,23.4,'هَضَبَةُ الْجِلْفِ الْكَبِيرِ: فِي جَنُوبِ غَرْبِ مِصْرَ.'),aP(30.7,29.35,'مُنْخَفَضُ الْفَيُّومِ: أَرْضٌ مُنْخَفِضَةٌ عَمَّا حَوْلَهَا.')],
 fayoumA:[[375,138,'بُحَيْرَةٌ فِي قَاعِ الْمُنْخَفَضِ.'],[281,75,'هِضَابٌ مُرْتَفِعَةٌ تُحِيطُ بِالْمُنْخَفَضِ.'],[219,230,'حُقُولٌ خَضْرَاءُ وَقُرًى فِي أَرْضِ الْمُنْخَفَضِ.']],
 gilfA:[[333,62,'سَطْحُ الْهَضَبَةِ مُسْتَوٍ أَوْ شِبْهُ مُسْتَوٍ.'],[375,270,'كُثْبَانٌ رَمْلِيَّةٌ فِي الصَّحْرَاءِ الْغَرْبِيَّةِ.'],[125,262,'رِحْلَةٌ إِلَى جَنُوبِ غَرْبِ مِصْرَ.']],
 elbaA:[[250,70,'جَبَلُ عَلْبَةَ: قِمَمٌ تُغَطِّيهَا النَّبَاتَاتُ.'],[567,190,'سَاحِلُ الْبَحْرِ الْأَحْمَرِ قَرِيبٌ مِنَ الْجَبَلِ.'],[92,175,'الْوَعْلُ: مِنْ حَيَوَانَاتِ الْجَبَلِ.'],[517,292,'غِزْلَانٌ بَرِّيَّةٌ.']],
 redMtsA:[[170,60,'قِمَمٌ عَالِيَةٌ وَجَوَانِبُ شَدِيدَةُ الِانْحِدَارِ.'],[563,190,'الْبَحْرُ الْأَحْمَرُ.'],[440,250,'سَهْلٌ سَاحِلِيٌّ ضَيِّقٌ بَيْنَ الْجِبَالِ وَالْبَحْرِ.']],
 catherineA:[[443,48,'الْقِمَّةُ: أَعْلَى نُقْطَةٍ فِي مِصْرَ.'],[525,250,'طَرِيقٌ يَصْعَدُ فِيهِ الزُّوَّارُ.'],[125,190,'جِبَالٌ كَثِيرَةٌ فِي جَنُوبِ سَيْنَاءَ.']],
 landMapA:[[...aXY(31.22,29.87),'هَرَمُ زُوسَرَ: فِي الْجِيزَةِ.'],[...aXY(32.66,25.72),'مَعَابِدُ الْكَرْنَكِ: فِي الْأَقْصُرِ.'],[...aXY(33.97,28.56),'دَيْرُ سَانْتْ كَاتْرِينَ: فِي جَنُوبِ سَيْنَاءَ.'],[...aXY(29.9,31.19),'الْمَسْرَحُ الرُّومَانِيُّ: فِي الْإِسْكَنْدَرِيَّةِ.'],[...aXY(31.26,30.05),'الْجَامِعُ الْأَزْهَرُ وَبُرْجُ الْقَاهِرَةِ: فِي الْقَاهِرَةِ.']],
 romanA:[[340,180,'مُدَرَّجَاتٌ عَلَى شَكْلِ نِصْفِ دَائِرَةٍ.'],[285,250,'أَعْمِدَةٌ مِنَ الْعَصْرِ الرُّومَانِيِّ.'],[144,170,'تَلَامِيذُ فِي رِحْلَةٍ مَدْرَسِيَّةٍ.']],
 cityMapA:[[...ACITY.cairo,'الْقَاهِرَةُ: مَدِينَةٌ عَلَى ضِفَافِ النِّيلِ.'],[...ACITY.alex,'الْإِسْكَنْدَرِيَّةُ: مَدِينَةٌ سَاحِلِيَّةٌ عَلَى الْبَحْرِ الْمُتَوَسِّطِ.'],[...ACITY.hurg,'الْغَرْدَقَةُ: مَدِينَةٌ سَاحِلِيَّةٌ عَلَى الْبَحْرِ الْأَحْمَرِ.'],[...ACITY.kharga,'الْخَارِجَةُ: مَدِينَةٌ صَحْرَاوِيَّةٌ.']],
 nileCityA:[[350,140,'جِسْرٌ يَعْبُرُ نَهْرَ النِّيلِ.'],[494,231,'مَرَاكِبُ شِرَاعِيَّةٌ فِي النِّيلِ.'],[238,300,'كُورْنِيشُ النِّيلِ.']],
 coastCityA:[[440,98,'قَلْعَةُ قَايِتْبَايَ عَلَى الْبَحْرِ الْمُتَوَسِّطِ.'],[300,300,'مَرَاكِبُ الصَّيْدِ فِي الْمِينَاءِ.'],[300,175,'شَاطِئٌ يَجْذِبُ الْمُصْطَافِينَ.']],
 redCityA:[[150,60,'جِبَالُ الْبَحْرِ الْأَحْمَرِ قَرِيبَةٌ مِنَ السَّاحِلِ.'],[215,240,'شَاطِئٌ يَجْذِبُ الْمُصْطَافِينَ.'],[395,170,'مَرَاكِبُ سِيَاحِيَّةٌ فِي الْمِينَاءِ.']],
 desertCityA:[[325,305,'بِئْرٌ لِلْمِيَاهِ الْجَوْفِيَّةِ.'],[500,250,'نَخِيلُ الْوَاحَةِ.'],[188,90,'كُثْبَانٌ رَمْلِيَّةٌ حَوْلَ الْمَدِينَةِ.'],[545,185,'طَرِيقٌ يَرْبِطُ الْمَدِينَةَ بِغَيْرِهَا.']],
 blankHow:[[190,28,'رَقْمُ وَاحِدٍ: الْبَحْرُ الْمُتَوَسِّطُ.'],[520,330,'رَقْمُ اثْنَيْنِ: الْبَحْرُ الْأَحْمَرُ.'],[395,232,'رَقْمُ ثَلَاثَةٍ: نَهْرُ النِّيلِ.'],[204,371,'رَقْمُ أَرْبَعَةٍ: الْوَادِي الْجَدِيدُ.']]};
function art(k,o={}){const f=ART[k];if(!f)return '';const h=o.nohot?null:HOT[k];const [W,H,X0=0,Y0=0]=HOTWH[k]||[640,360];return `<div class="artbox" data-k="${k}">${f()}${h?h.map((p,i)=>`<button class="hot" data-i="${i}" style="left:${(p[0]-X0)/W*100}%;top:${(p[1]-Y0)/H*100}%" aria-label="${noTash(p[2])}"><span>✨</span></button>`).join(''):''}</div>`}
/* tapping a spot: its line is shown and spoken */
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('.hot');if(!b)return;const box=b.closest('.artbox'),k=box.dataset.k,p=HOT[k][+b.dataset.i];box.querySelectorAll('.hotlbl').forEach(x=>x.remove());const l=document.createElement('div');l.className='hotlbl pop';l.style.left=b.style.left;l.style.top=b.style.top;l.textContent=p[2];box.appendChild(l);b.classList.add('seen');SFX.click();speak(p[2]);const n=box.querySelectorAll('.hot').length,s=box.querySelectorAll('.hot.seen').length;const c=document.getElementById('hotc');if(c)c.textContent=`🔍 ${ad(s)} / ${ad(n)}`});
/* border governorates: a drawn desert (left) and the map (right) */
function frontierCard(){
 const sand=`<defs><linearGradient id="frSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5fb0e8"/><stop offset=".7" stop-color="#cfe9f7"/><stop offset="1" stop-color="#fde7b8"/></linearGradient><linearGradient id="frD1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f8cf7c"/><stop offset="1" stop-color="#e3a148"/></linearGradient><linearGradient id="frD2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#eeb45e"/><stop offset="1" stop-color="#c98330"/></linearGradient><linearGradient id="frM" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b98762"/><stop offset="1" stop-color="#d9b48a"/></linearGradient><radialGradient id="frSun"><stop offset="0" stop-color="#fffbe0"/><stop offset=".45" stop-color="#ffe680"/><stop offset="1" stop-color="#ffe68000"/></radialGradient></defs>
 <rect width="640" height="360" fill="#a9d8f5"/><rect width="236" height="360" fill="url(#frSky)"/>
 <circle cx="58" cy="56" r="46" fill="url(#frSun)"><animate attributeName="r" values="42;50;42" dur="5s" repeatCount="indefinite"/></circle><circle cx="58" cy="56" r="20" fill="#fff6c0"/>
 <g fill="#fff" opacity=".85"><ellipse cx="160" cy="44" rx="30" ry="9"><animateTransform attributeName="transform" type="translate" values="0 0;-30 0;0 0" dur="24s" repeatCount="indefinite"/></ellipse></g>
 <path d="M0 178 L28 150 L52 166 L88 126 L118 150 L150 118 L186 146 L212 132 L236 152 L236 205 L0 205Z" fill="url(#frM)"/>
 <path d="M88 126 L100 140 L92 150 M150 118 L160 134 L152 146" stroke="#8a5f3f" stroke-width="3" fill="none" opacity=".6"/>
 <path d="M0 205 Q60 172 120 202 T236 196 L236 360 L0 360Z" fill="url(#frD1)"/>
 <path d="M40 200 Q80 186 120 202" stroke="#fff6" stroke-width="3" fill="none"/>
 <path d="M0 262 Q70 222 140 260 T236 248 L236 360 L0 360Z" fill="url(#frD2)"/>
 <path d="M90 236 Q120 230 150 250" stroke="#fff5" stroke-width="3" fill="none"/>
 <path d="M0 318 Q90 288 170 320 T236 314 L236 360 L0 360Z" fill="#b8742a"/>
 <g opacity=".55" fill="#f6d79a"><ellipse cx="60" cy="300" rx="22" ry="2.5"><animate attributeName="cx" values="-30;260" dur="7s" repeatCount="indefinite"/></ellipse><ellipse cx="140" cy="276" rx="16" ry="2"><animate attributeName="cx" values="-40;260" dur="9s" begin="2s" repeatCount="indefinite"/></ellipse></g>
 <g><animateTransform attributeName="transform" type="translate" values="0 0;150 -36;0 0" dur="40s" repeatCount="indefinite"/>
  <g transform="translate(20,236)"><path d="M-2 0 q4 -18 16 -18 q6 -10 14 0 q8 -2 12 -12 l4 2 q-2 12 -10 16 l0 14 l-3 0 l-1 -12 l-14 0 l-1 12 l-3 0 l-2 -14 q-6 4 -8 0z" fill="#6b4423"/></g>
  <g transform="translate(54,232)"><path d="M-2 0 q4 -18 16 -18 q6 -10 14 0 q8 -2 12 -12 l4 2 q-2 12 -10 16 l0 14 l-3 0 l-1 -12 l-14 0 l-1 12 l-3 0 l-2 -14 q-6 4 -8 0z" fill="#7a4e29"/></g></g>
 <g transform="translate(170,305)"><ellipse cx="0" cy="22" rx="32" ry="5" fill="#0002"/><path d="M-26 20 l7 -26 l10 -8 l12 5 l7 -12 l14 9 l6 32z" fill="#8b5a2b"/><path d="M-9 -6 l12 5 l-4 10z" fill="#a0703f"/></g>
 <g transform="translate(26,330)"><path d="M0 0 l8 -14 l8 14z" fill="#7c5a3a"/></g>`;
 const lab=FRG.map(k=>{const [x,y]=GOV_LBL[k]||EGM.gov[k].c;return `<text x="${x}" y="${y+8}" font-size="26" font-weight="800" text-anchor="middle" fill="#7c2d12" stroke="#fff" stroke-width="6" paint-order="stroke" style="${AF}">${noTash(EGM.gov[k].n)}</text>`}).join('');
 const nb=[['لِيبْيَا',10,300,0],['السُّودَانُ',300,552,0],['فِلَسْطِينُ',600,95,-70]].map(([t,x,y,r])=>`<text x="${x}" y="${y}" font-size="30" font-weight="800" text-anchor="middle" fill="#57534e" stroke="#fff" stroke-width="6" paint-order="stroke" ${r?`transform="rotate(${r} ${x} ${y})"`:''} style="${AF}">${t}</text>`).join('');
 const m=egyMap({fill:k=>FRG.includes(k)?'#fb923c':'#f4e7c8',seas:false,sw:1.2,extra:lab+nb}).replace(/^<svg [^>]*>/,`<svg x="${FRX}" y="${FRY}" width="${FRW}" height="${FRH}" viewBox="${FRVB.join(' ')}" preserveAspectRatio="xMidYMid meet">`);
 return kSvg(sand+`<rect x="${FRX-2}" y="0" width="${640-FRX+2}" height="360" fill="#a9d8f5"/>`+m+`<line x1="236" y1="0" x2="236" y2="360" stroke="#fff" stroke-width="4"/>`)}
var imgScene=(f,extra='')=>kSvg(`<image href="img/${f}" x="0" y="0" width="640" height="360" preserveAspectRatio="xMidYMid slice"/>${extra}`);

/* ===== lesson pictures ===== */
const GLEG=[[GROUP_C.b,'الْوَجْهُ الْبَحْرِيُّ'],[GROUP_C.q,'الْوَجْهُ الْقِبْلِيُّ'],[GROUP_C.h,'الْحُدُودُ الصَّحْرَاوِيَّةُ']];
Object.assign(ART,{
 govGroupsA:()=>egyMap({groups:true,labels:'big',lpos:{C:[352,101],SUZ:[410,125],GZ:[230,170],FYM:[215,135,1],BNS:[355,165,1],MN:[262,208],SIN:[455,88],JS:[470,165],KN:[420,300,1],LX:[335,338,1],BA:[480,250],AST:[285,250,1],SHG:[300,290,1]},extra:aLegend(14,440,GLEG)}),
 deltaA:()=>imgScene('delta.webp',`${lbl(560,345,'الدِّلْتَا',undefined,undefined,13)}${LOC.deltaA()}`),
 upperA:()=>imgScene('upper.webp',`${lbl(90,345,'وَادِي النِّيلِ',undefined,undefined,13)}${LOC.upperA()}`),
 frontierA:()=>frontierCard(),
 capMap:()=>egyMap({fill:k=>k==='C'?'#f43f5e':k==='WAD'?'#fbbf24':k==='DT'?'#22c55e':'#f4e7c8',labels:['WAD'],extra:`${aDot(...EGM.city['القاهرة'],'#b91c1c',8)}${aTxt(395,100,'الْقَاهِرَةُ',16)}${aTxt(375,22,'دِمْيَاطُ',16)}<path d="M352 26 L344 38" stroke="#111" stroke-width="2"/>`}),
 nbAswan:()=>egyMap({fill:k=>k==='ASN'?'#a855f7':['LX','BA','WAD'].includes(k)?'#e9d5ff':'#f4e7c8',labels:['ASN','LX','BA','WAD'],lpos:{LX:[340,325,1],BA:[480,395],ASN:[440,470,1]}}),
 roseMap:()=>egyMap({groups:true,extra:`${aRose(522,462,1)}${aTxt(300,48,'⬆ الشَّمَالُ',17,'#b91c1c')}${aTxt(300,505,'الْجَنُوبُ ⬇',17,'#334155')}`}),
 nbAssiut:()=>egyMap({fill:k=>k==='AST'?'#a855f7':['MN','SHG','BA','WAD'].includes(k)?'#e9d5ff':'#f4e7c8',labels:['AST','MN','SHG','BA','WAD'],lpos:{AST:[262,252,1],SHG:[400,262,1],BA:[480,330],MN:[262,205]}}),
 nbBorder:()=>egyMap({fill:k=>['MT','WAD','ASN','BA','SIN'].includes(k)?'#fde68a':'#f4e7c8',labels:['MT','WAD','ASN','BA','SIN']}),
 nbCairo:()=>egyMap({vb:'250 45 160 120',fill:k=>k==='C'?'#f43f5e':['GZ','KB'].includes(k)?'#fecdd3':'#f4e7c8',labels:[],extra:`${aTxt(342,114,'الْقَاهِرَةُ',8)}${aTxt(298,128,'الْجِيزَةُ',8)}${aTxt(320,96,'الْقَلْيُوبِيَّةُ',6.5)}`}),
 reliefPlaces:()=>atlasRelief({extra:RPILL.map(([lo,la,t,px,py])=>{const [x,y]=XY(lo,la);return `<line x1="${x}" y1="${y}" x2="${px}" y2="${py}" stroke="#4c1d95" stroke-width="2"/>${aDot(x,y,'#7c3aed',8)}${kPill(px,py,t,'#4c1d95','#ffffffee',14)}`}).join('')}),
 fayoumA:()=>imgScene('fayoum.webp',`${lbl(110,345,'مُنْخَفَضُ الْفَيُّومِ',undefined,undefined,13)}${LOC.fayoumA()}`),
 gilfA:()=>imgScene('gilf.webp',`${lbl(120,345,'هَضَبَةُ الْجِلْفِ الْكَبِيرِ',undefined,undefined,13)}${LOC.gilfA()}`),
 elbaA:()=>imgScene('elba.webp',`${lbl(530,345,'جَبَلُ عَلْبَةَ',undefined,undefined,13)}${LOC.elbaA()}`),
 redMtsA:()=>imgScene('redMts.webp',`${lbl(520,345,'جِبَالُ الْبَحْرِ الْأَحْمَرِ',undefined,undefined,13)}${LOC.redMtsA()}`),
 catherineA:()=>imgScene('catherine.webp',`${lbl(110,345,'جَبَلُ سَانْتْ كَاتْرِينَ',undefined,undefined,13)}`),
 landMapA:()=>egyMap({fill:k=>['GZ','LX','JS','ALX','C'].includes(k)?'#ddd6fe':'#f4e7c8',labels:[],extra:LANDS.map(L=>{const [x,y]=aXY(L[1],L[2]);return `<line x1="${x}" y1="${y}" x2="${L[4]}" y2="${L[5]}" stroke="#7c3aed" stroke-width="3"/>${aDot(x,y,'#7c3aed',7)}<g transform="translate(${L[4]},${L[5]})"><rect x="-60" y="-52" width="120" height="96" rx="16" fill="#fff" stroke="#7c3aed" stroke-width="3"/><rect x="-54" y="-46" width="108" height="66" rx="10" fill="#ede9fe"/><g transform="translate(0,-2)">${L[3]()}</g>${kPill(0,34,L[6],'#4c1d95','#fff',L[6].length>30?10:12)}</g>`}).join('')}),
 romanA:()=>imgScene('roman.webp',`${lbl(530,345,'الْمَسْرَحُ الرُّومَانِيُّ',undefined,undefined,13)}`),
 cityMapA:()=>egyMap({fill:()=>'#f4e7c8',extra:CITYT.map(([k,t,n])=>{const [x,y]=ACITY[k];return `${aDot(x,y,CTC[t],8)}${aTxt(x+(CTX[k]||0),y-12,n,14)}`}).join('')+aLegend(14,430,CTN.map((n,i)=>[CTC[i],n]))}),
 nileCityA:()=>imgScene('nileCity.webp',`${LOC.nileCityA()}`),
 coastCityA:()=>imgScene('coastCity.webp',`${LOC.coastCityA()}`),
 redCityA:()=>imgScene('redCity.webp',`${LOC.redCityA()}`),
 desertCityA:()=>imgScene('desertCity.webp',`${LOC.desertCityA()}`),
 blankHow:()=>egyMap({seas:false,extra:exDefs+exMark('١',190,28)+exMark('٢',520,330)+exMark('٣',395,232,325,247)+exMark('٤',204,371)}),
 blankKeys:()=>egyMap({groups:true,extra:`${kPill(455,26,'خَرِيطَةُ مُحَافَظَاتِ مِصْرَ','#fff','#0f766e',18)}${aLegend(14,440,GLEG)}${aRose(550,480,.8)}`})});
/* landmarks: [key, lon, lat, drawing, callout x, callout y] (first item on the right) */
/* relief places: [lon, lat, name, pill x, pill y] */
const RPILL=[[33.97,28.56,'سَانْتْ كَاتْرِينَ',530,150],[33.3,27.0,'جِبَالُ الْبَحْرِ الْأَحْمَرِ',520,262],[36.35,22.2,'جَبَلُ عَلْبَةَ',470,530],[25.8,23.4,'هَضَبَةُ الْجِلْفِ الْكَبِيرِ',150,385],[30.7,29.35,'مُنْخَفَضُ الْفَيُّومِ',205,195]];
const LANDS=[['zoser',31.22,29.87,()=>stepPyr(0,24,.36),175,215,'هَرَمُ زُوسَرَ'],['karnak',32.66,25.72,()=>karnak(0,22,.27),245,350,'مَعَابِدُ الْكَرْنَكِ'],['cath',33.97,28.56,()=>monastery(0,22,.33),540,215,'دَيْرُ سَانْتْ كَاتْرِينَ'],['roman',29.9,31.19,()=>theater(0,14,.27),150,90,'الْمَسْرَحُ الرُّومَانِيُّ'],['azhar',31.26,30.05,()=>azhar(0,20,.22)+cTower(48,22,.2),520,62,'الْأَزْهَرُ وَبُرْجُ الْقَاهِرَةِ']];
/* city types: 0 Nile, 1 Mediterranean coast, 2 Red Sea coast, 3 desert */
const CTC=['#2563eb','#0d9488','#e11d48','#d97706'];
const CTN=['عَلَى ضِفَافِ النِّيلِ','عَلَى الْبَحْرِ الْمُتَوَسِّطِ','عَلَى الْبَحْرِ الْأَحْمَرِ','صَحْرَاوِيَّةٌ'];
const CITYT=[['cairo',0,'الْقَاهِرَةُ'],['aswan',0,'أَسْوَانُ'],['luxor',0,'الْأَقْصُرُ'],['alex',1,'الْإِسْكَنْدَرِيَّةُ'],['psaid',1,'بُورْسَعِيدُ'],['hurg',2,'الْغَرْدَقَةُ'],['sharm',2,'شَرْمُ الشَّيْخِ'],['kharga',3,'الْخَارِجَةُ'],['siwa',3,'سِيوَةُ']];
const CTX={psaid:22,alex:-20,cairo:-26,sharm:10};

/* ===== exam maps (redrawn, numbered markers like the exam papers) ===== */
const exMark=(n,x,y,tx,ty)=>`${tx!=null?`<line x1="${x}" y1="${y}" x2="${tx}" y2="${ty}" stroke="#111" stroke-width="2.4" marker-end="url(#exArr)"/>`:''}<g><circle cx="${x}" cy="${y}" r="14" fill="#fff" stroke="#111" stroke-width="2.6"/><text x="${x}" y="${y+6}" font-size="18" font-weight="800" text-anchor="middle" fill="#111" style="font-family:'Baloo Bhaijaan 2',sans-serif">${n}</text></g>`;
const exDefs=`<defs><marker id="exArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0,0 L10,5 L0,10Z" fill="#111"/></marker></defs>`;
const exRange3=`<path d="M386,222 L408,270 L430,318 L452,366 L470,410" fill="none" stroke="#5b3a1a" stroke-width="7" stroke-linecap="round" stroke-dasharray="2 9"/>`;
const cDot=(x,y)=>`<circle cx="${x}" cy="${y}" r="5" fill="#b91c1c" stroke="#fff" stroke-width="1.5"/>`;
Object.assign(ART,{
 exMapSeas:()=>egyMap({seas:false,extra:exDefs+exMark('١',520,330)+exMark('٢',190,28)+exMark('٣',395,232,325,247)}),
 exMapGov:()=>egyMap({seas:false,groups:true,extra:exDefs+exMark('١',204,371)+exMark('٢',395,128,337,109)+exMark('٣',430,362)+exMark('٤',440,165)}),
 exMapCity:()=>egyMap({seas:false,groups:true,extra:exDefs+`<circle cx="291.8" cy="337.5" r="5" fill="#b91c1c" stroke="#fff" stroke-width="1.5"/>`+exMark('١',250,330,286,336)+exMark('٢',245,168)+exMark('٣',395,128,337,109)}),
 exMapBord:()=>egyMap({seas:false,extra:exDefs+exMark('١',200,22)+exMark('٢',30,250)+exMark('٣',360,185,394,158)+exMark('٤',505,195,480,168)+exMark('٥',525,345)}),
 exMapBord2:()=>egyMap({seas:false,extra:exDefs+exMark('١',300,260,323,250)+exMark('٢',200,22)+exMark('٣',525,345)+exMark('٤',30,250)+exMark('٥',250,500,250,542)+exMark('٦',500,40,470,45)}),
 exMapRelief:()=>egyMap({seas:false,extra:exDefs+exRange3+exMark('١',330,485,380,446)+exMark('٢',200,22)+exMark('٣',490,215,440,178)+exMark('٤',300,260,323,250)+exMark('٥',500,330,456,330)}),
 exMapRelief2:()=>egyMap({seas:false,extra:exDefs+exRange3+exMark('١',390,20,356,44)+exMark('٢',480,250,447,237)+exMark('٣',500,330,456,330)+exMark('٤',85,440)+exMark('٥',428,125)+exMark('٦',290,120,322,111)}),
 /* atlas blank maps for lesson 6 */
 atGov:()=>egyMap({seas:false,extra:exDefs+exMark('١',132,125)+exMark('٢',381,448)+exMark('٣',437,175)+exMark('٤',215,40,255,66)+exMark('٥',423,352)+exMark('٦',317,248)}),
 atCity:()=>egyMap({seas:false,extra:exDefs+[ACITY.alex,ACITY.aswan,ACITY.hurg,ACITY.kharga,ACITY.psaid,ACITY.siwa].map(p=>cDot(...p)).join('')+exMark('١',215,40,ACITY.alex[0]-4,ACITY.alex[1]-3)+exMark('٢',330,470,ACITY.aswan[0]-5,ACITY.aswan[1]+2)+exMark('٣',505,250,ACITY.hurg[0]+5,ACITY.hurg[1])+exMark('٤',230,300,ACITY.kharga[0]-5,ACITY.kharga[1]-2)+exMark('٥',420,30,ACITY.psaid[0]+4,ACITY.psaid[1]-3)+exMark('٦',60,180,ACITY.siwa[0]-5,ACITY.siwa[1])}),
 atRelief:()=>atlasRelief({legend:false,extra:exDefs+exMark('١',505,95,aXY(33.97,28.56)[0]+5,aXY(33.97,28.56)[1]-4)+exMark('٢',120,440,aXY(25.8,23.4)[0]-6,aXY(25.8,23.4)[1])+exMark('٣',250,180,aXY(30.7,29.35)[0]-5,aXY(30.7,29.35)[1]+3)+exMark('٤',560,450,aXY(36.35,22.2)[0]+2,aXY(36.35,22.2)[1]-6)+exMark('٥',490,300,aXY(33.6,26.9)[0]+6,aXY(33.6,26.9)[1]+4)}),
 atLand:()=>egyMap({seas:false,extra:exDefs+exMark('١',470,300,aXY(32.66,25.72)[0]+5,aXY(32.66,25.72)[1])+exMark('٢',215,40,aXY(29.9,31.19)[0]-4,aXY(29.9,31.19)[1]-3)+exMark('٣',520,200,aXY(33.97,28.56)[0]+5,aXY(33.97,28.56)[1]+2)+exMark('٤',230,140,aXY(31.22,29.87)[0]-5,aXY(31.22,29.87)[1]+2)}),
 atNb:()=>egyMap({seas:false,fill:k=>k==='AST'?'#a855f7':'#f4e7c8',extra:exDefs+exMark('١',270,203)+exMark('٢',346,284)+exMark('٣',423,352)+exMark('٤',204,371)})});

/* ===== sort pictures (200x150) ===== */
const cityCard=(k)=>sv(miniPt(...ACITY[k]));
const SICON={
 ...Object.fromEntries(Object.keys(EGM.gov).map(k=>[k,()=>miniGov(k)])),
 cCairo:()=>cityCard('cairo'),cAswan:()=>cityCard('aswan'),cLuxor:()=>cityCard('luxor'),cAssiut:()=>cityCard('assiut'),cMinya:()=>cityCard('minya'),
 cAlex:()=>cityCard('alex'),cPsaid:()=>cityCard('psaid'),cDamt:()=>cityCard('damt'),cMatr:()=>cityCard('matr'),cHurg:()=>cityCard('hurg'),cSharm:()=>cityCard('sharm'),cSuez:()=>cityCard('suez'),
 cKharga:()=>cityCard('kharga'),cSiwa:()=>cityCard('siwa'),cDakh:()=>cityCard('dakh')};
const imgCard=(f,W=200,H=150)=>`<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:auto;display:block;border-radius:12px"><image href="img/${f}" width="${W}" height="${H}" preserveAspectRatio="xMidYMid slice"/></svg>`;
const BINART={
 s1:['b','q','h'].map(g=>()=>sv(miniEgy(k=>EGM.gov[k].g===g?GROUP_C[g]:'#f4e7c8'))),
 s5:[()=>imgCard('nileCity.webp'),()=>imgCard('coastCity.webp'),()=>imgCard('desertCity.webp')]};

/* ===== match pictures (120x110) ===== */
const miniGovM=k=>{const [x,y]=aC(k);return `<svg viewBox="0 0 120 110" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:auto;display:block">${miniEgy(g=>g===k?'#7c3aed':'#f4e7c8',`<circle cx="${x}" cy="${y}" r="34" fill="none" stroke="#f43f5e" stroke-width="8"/>`).replace('width="200" height="150"','width="120" height="110"')}</svg>`};
const MPIC={
 pCath:()=>imgCard('catherine.webp',120,110),pGilf:()=>imgCard('gilf.webp',120,110),pFay:()=>imgCard('fayoum.webp',120,110),pElba:()=>imgCard('elba.webp',120,110),
 pMuq:()=>dv(`<rect width="120" height="110" fill="url(#kSky)"/><rect y="80" width="120" height="30" fill="#d6c7a8"/>${hill(60,92,70,34,'#c08a4a')}<rect x="8" y="70" width="10" height="16" fill="#94a3b8"/><rect x="20" y="62" width="9" height="24" fill="#cbd5e1"/><rect x="96" y="66" width="12" height="20" fill="#94a3b8"/>`),
 lkZoser:()=>dv(`<rect width="120" height="110" fill="url(#kSkyEve)"/><rect y="80" width="120" height="30" fill="url(#kSand)"/>${stepPyr(60,84,.3)}`),
 lkKarnak:()=>dv(`<rect width="120" height="110" fill="url(#kSky)"/><rect y="84" width="120" height="26" fill="url(#kSand)"/>${karnak(60,88,.24)}`),
 lkCath:()=>dv(`<rect width="120" height="110" fill="url(#kSky)"/><rect y="84" width="120" height="26" fill="#c9a36b"/>${monastery(60,86,.3)}`),
 lkRoman:()=>dv(`<rect width="120" height="110" fill="url(#kSky)"/><rect y="84" width="120" height="26" fill="#e7d8b8"/>${theater(60,80,.24)}`),
 lkAzhar:()=>dv(`<rect width="120" height="110" fill="url(#kSky)"/><rect y="86" width="120" height="24" fill="#e7d8b8"/>${azhar(60,88,.24)}`),
 ...Object.fromEntries(['JS','WAD','FYM','BA','C','GZ','LX','ALX'].map(k=>['g'+k,()=>miniGovM(k)]))};

/* ===== pictures shared with Unit 3 (same tap spots and voices) ===== */
ART.zoserKarnak=()=>imgScene('zoserKarnak.webp',`${lbl(160,22,'هَرَمُ زُوسَرَ',undefined,undefined,13)}${lbl(470,22,'الْكَرْنَكُ',undefined,undefined,13)}`);
HOT.zoserKarnak=[[162,137,'هَرَمُ زُوسَرَ الْمُدَرَّجُ فِي سَقَّارَةَ.'],[200,94,'مَصَاطِبُ مُتَدَرِّجَةٌ: أَوَّلُ بِنَاءٍ حَجَرِيٍّ ضَخْمٍ.'],[150,269,'تَلَامِيذُ فِي رِحْلَةٍ إِلَى سَقَّارَةَ.'],[531,175,'أَعْمِدَةُ بَهْوِ الْأَعْمِدَةِ فِي مَعَابِدِ الْكَرْنَكِ.'],[350,162,'نُقُوشٌ مُلَوَّنَةٌ عَلَى الْأَعْمِدَةِ.'],[487,312,'الْكَرْنَكُ فِي الْأُقْصُرِ، طِيبَةَ قَدِيمًا.']];
ART.cathRoman=()=>imgScene('cathRoman.webp',`${lbl(130,345,'دَيْرُ سَانْتْ كَاتْرِينَ',undefined,undefined,12)}${lbl(520,345,'الْمَسْرَحُ الرُّومَانِيُّ',undefined,undefined,12)}`);
HOT.cathRoman=[[125,231,'دَيْرُ سَانْتْ كَاتْرِينَ: أَسْوَارٌ قَوِيَّةٌ.'],[156,50,'جِبَالُ جَنُوبِ سَيْنَاءَ.'],[212,181,'الْكَنِيسَةُ دَاخِلَ الدَّيْرِ.'],[437,206,'الْمَسْرَحُ الرُّومَانِيُّ فِي الْإِسْكَنْدَرِيَّةِ.'],[466,275,'أَعْمِدَةٌ مِنَ الْجَرَانِيتِ.'],[544,219,'تَلَامِيذُ يَتَعَرَّفُونَ عَلَى الْفَنِّ وَالثَّقَافَةِ قَدِيمًا.'],[375,87,'مَدِينَةُ الْإِسْكَنْدَرِيَّةِ الْحَدِيثَةُ حَوْلَ الْمَسْرَحِ.']];
ART.azharCard=()=>imgScene('azharCard.webp',``);
HOT.azharCard=[[144,219,'الْبَوَّابَةُ الرَّئِيسِيَّةُ لِلْجَامِعِ الْأَزْهَرِ.'],[312,125,'مِئْذَنَةُ أَقْبُغَا.'],[366,106,'مِئْذَنَةُ قَايِتْبَايْ.'],[428,106,'مِئْذَنَةُ الْغُورِيِّ بِرَأْسَيْنِ.'],[125,262,'الصَّحْنُ وَالْأَرْوِقَةُ.'],[544,312,'طُلَّابُ الْعِلْمِ يَأْتُونَ مِنْ كُلِّ الْعَالَمِ الْإِسْلَامِيِّ.'],[269,156,'الْقُبَّةُ.']];
ART.cairoTower=()=>imgScene('cairoTower.webp',``);
HOT.cairoTower=[[353,37,'قِمَّةُ الْبُرْجِ عَلَى شَكْلِ زَهْرَةِ اللُّوتَسِ.'],[353,112,'شَكْلٌ أُسْطُوَانِيٌّ مُشَبَّكٌ مِثْلَ سَاقِ اللُّوتَسِ.'],[262,200,'جَزِيرَةُ الزَّمَالِكِ فِي النِّيلِ.'],[587,156,'كُوبْرِي قَصْرِ النِّيلِ وَأُسُودُهُ.'],[437,219,'فَلُوكَةٌ فِي النِّيلِ.'],[237,262,'أُسْرَةٌ تَزُورُ بُرْجَ الْقَاهِرَةِ.']];
