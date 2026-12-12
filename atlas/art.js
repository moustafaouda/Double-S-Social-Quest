/* ---------- Atlas: maps, AI pictures, tap spots, sort and match pictures ---------- */
/* scenes that are not 640x360 use the map size */
const AMAP=[EGM.W,EGM.H];
const HOTWH={govGroupsA:AMAP,capMap:AMAP,nbAswan:AMAP,roseMap:AMAP,nbAssiut:AMAP,nbBorder:AMAP,nbCairo:[160,120],reliefPlaces:AMAP,landMapA:AMAP,cityMapA:AMAP,blankHow:AMAP,blankKeys:AMAP};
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

/* ===== tap spots: [x, y, spoken line] ===== */
const HOT={
 govGroupsA:[[...aC('C'),'الْقَاهِرَةُ: عَاصِمَةُ مِصْرَ، مِنَ الْوَجْهِ الْبَحْرِيِّ.'],[...aC('AST'),'أَسْيُوطُ: مِنْ مُحَافَظَاتِ الْوَجْهِ الْقِبْلِيِّ.'],[...aC('WAD'),'الْوَادِي الْجَدِيدُ: مِنْ مُحَافَظَاتِ الْحُدُودِ الصَّحْرَاوِيَّةِ.'],[...aC('JS'),'جَنُوبُ سَيْنَاءَ: مِنْ مُحَافَظَاتِ الْحُدُودِ الصَّحْرَاوِيَّةِ.']],
 deltaA:[[188,275,'فَلَّاحٌ يَحْرُثُ الْأَرْضَ الْخِصْبَةَ.'],[563,250,'جَمْعُ الْقُطْنِ.'],[319,140,'فَرْعٌ مِنْ فُرُوعِ النِّيلِ فِي الدِّلْتَا.'],[313,28,'الْبَحْرُ الْمُتَوَسِّطُ شَمَالَ الدِّلْتَا.']],
 upperA:[[563,110,'مَعْبَدٌ مِصْرِيٌّ قَدِيمٌ.'],[425,231,'نَهْرُ النِّيلِ يَجْرِي فِي وَادٍ ضَيِّقٍ.'],[94,281,'حُقُولُ قَصَبِ السُّكَّرِ.'],[150,48,'هِضَابٌ عَلَى جَانِبَيِ الْوَادِي.']],
 frontierA:[[88,210,'جُنْدِيٌّ يَحْمِي الْحُدُودَ.'],[281,160,'وَاحَةٌ فِي الصَّحْرَاءِ.'],[531,88,'جِبَالٌ وَصَحْرَاءُ وَاسِعَةٌ.'],[438,290,'طَرِيقٌ طَوِيلٌ فِي الصَّحْرَاءِ.']],
 capMap:[[...aC('C'),'الْقَاهِرَةُ: عَاصِمَةُ مِصْرَ.'],[...aC('WAD'),'الْوَادِي الْجَدِيدُ: أَكْبَرُ مُحَافَظَاتِ مِصْرَ مِسَاحَةً.'],[344,36,'دِمْيَاطُ: أَصْغَرُ مُحَافَظَاتِ مِصْرَ مِسَاحَةً.']],
 nbAswan:[[...aC('ASN'),'أَسْوَانُ.'],[...aC('LX'),'الْأَقْصُرُ: شَمَالَ أَسْوَانَ.'],[450,420,'مُحَافَظَةُ الْبَحْرِ الْأَحْمَرِ: شَرْقَ أَسْوَانَ.'],[...aC('WAD'),'الْوَادِي الْجَدِيدُ: غَرْبَ أَسْوَانَ.'],[330,525,'السُّودَانُ: جَنُوبَ أَسْوَانَ.']],
 nbAssiut:[[...aC('AST'),'أَسْيُوطُ.'],[...aC('MN'),'الْمِنْيَا: شَمَالَ أَسْيُوطَ.'],[...aC('SHG'),'سُوهَاجُ: جَنُوبَ أَسْيُوطَ.'],[...aC('BA'),'مُحَافَظَةُ الْبَحْرِ الْأَحْمَرِ: شَرْقَ أَسْيُوطَ.'],[...aC('WAD'),'الْوَادِي الْجَدِيدُ: غَرْبَ أَسْيُوطَ.']],
 nbBorder:[[...aC('MT'),'مَطْرُوحُ تُجَاوِرُ لِيبْيَا.'],[...aC('WAD'),'الْوَادِي الْجَدِيدُ تُجَاوِرُ لِيبْيَا وَالسُّودَانَ.'],[...aC('SIN'),'شَمَالُ سَيْنَاءَ تُجَاوِرُ فِلَسْطِينَ.'],[480,480,'مُحَافَظَةُ الْبَحْرِ الْأَحْمَرِ تُجَاوِرُ السُّودَانَ.'],[...aC('ASN'),'أَسْوَانُ تُجَاوِرُ السُّودَانَ.']],
 reliefPlaces:[aP(33.97,28.56,'جَبَلُ سَانْتْ كَاتْرِينَ: أَعْلَى قِمَّةٍ فِي مِصْرَ.'),aP(33.3,27.0,'جِبَالُ الْبَحْرِ الْأَحْمَرِ: فِي الصَّحْرَاءِ الشَّرْقِيَّةِ.'),aP(36.35,22.2,'جَبَلُ عَلْبَةَ: فِي أَقْصَى جَنُوبِ شَرْقِ مِصْرَ.'),aP(25.8,23.4,'هَضَبَةُ الْجِلْفِ الْكَبِيرِ: فِي جَنُوبِ غَرْبِ مِصْرَ.'),aP(30.7,29.35,'مُنْخَفَضُ الْفَيُّومِ: أَرْضٌ مُنْخَفِضَةٌ عَمَّا حَوْلَهَا.')],
 fayoumA:[[375,138,'بُحَيْرَةٌ فِي قَاعِ الْمُنْخَفَضِ.'],[281,75,'هِضَابٌ مُرْتَفِعَةٌ تُحِيطُ بِالْمُنْخَفَضِ.'],[219,230,'حُقُولٌ خَضْرَاءُ وَقُرًى فِي أَرْضِ الْمُنْخَفَضِ.']],
 gilfA:[[333,62,'سَطْحُ الْهَضَبَةِ مُسْتَوٍ أَوْ شِبْهُ مُسْتَوٍ.'],[375,270,'كُثْبَانٌ رَمْلِيَّةٌ فِي الصَّحْرَاءِ الْغَرْبِيَّةِ.'],[125,262,'رِحْلَةٌ إِلَى جَنُوبِ غَرْبِ مِصْرَ.']],
 elbaA:[[250,70,'جَبَلُ عَلْبَةَ: قِمَمٌ تُغَطِّيهَا النَّبَاتَاتُ.'],[567,190,'سَاحِلُ الْبَحْرِ الْأَحْمَرِ قَرِيبٌ مِنَ الْجَبَلِ.'],[92,175,'الْوَعْلُ: مِنْ حَيَوَانَاتِ الْجَبَلِ.'],[517,292,'غِزْلَانٌ بَرِّيَّةٌ.']],
 redMtsA:[[170,60,'قِمَمٌ عَالِيَةٌ وَجَوَانِبُ شَدِيدَةُ الِانْحِدَارِ.'],[563,190,'الْبَحْرُ الْأَحْمَرُ.'],[440,250,'سَهْلٌ سَاحِلِيٌّ ضَيِّقٌ بَيْنَ الْجِبَالِ وَالْبَحْرِ.']],
 catherineA:[[443,48,'الْقِمَّةُ: أَعْلَى نُقْطَةٍ فِي مِصْرَ.'],[525,250,'طَرِيقٌ يَصْعَدُ فِيهِ الزُّوَّارُ.'],[125,190,'جِبَالٌ كَثِيرَةٌ فِي جَنُوبِ سَيْنَاءَ.']],
 landMapA:[[...aXY(31.22,29.87),'هَرَمُ زُوسَرَ: فِي الْجِيزَةِ.'],[...aXY(32.66,25.72),'مَعَابِدُ الْكَرْنَكِ: فِي الْأَقْصُرِ.'],[...aXY(33.97,28.56),'دَيْرُ سَانْتْ كَاتْرِينَ: فِي جَنُوبِ سَيْنَاءَ.'],[...aXY(29.9,31.19),'الْمَسْرَحُ الرُّومَانِيُّ: فِي الْإِسْكَنْدَرِيَّةِ.'],[...aXY(31.26,30.05),'الْجَامِعُ الْأَزْهَرُ وَبُرْجُ الْقَاهِرَةِ: فِي الْقَاهِرَةِ.']],
 romanA:[[340,180,'مُدَرَّجَاتٌ عَلَى شَكْلِ نِصْفِ دَائِرَةٍ.'],[285,250,'أَعْمِدَةٌ مِنَ الْعَصْرِ الرُّومَانِيِّ.'],[144,170,'تَلَامِيذُ فِي رِحْلَةٍ مَدْرَسِيَّةٍ.']],
 cityMapA:[[...ACITY.cairo,'الْقَاهِرَةُ: مَدِينَةٌ عَلَى ضِفَافِ النِّيلِ.'],[...ACITY.alex,'الْإِسْكَنْدَرِيَّةُ: مَدِينَةٌ سَاحِلِيَّةٌ عَلَى الْبَحْرِ الْمُتَوَسِّطِ.'],[...ACITY.hurg,'الْغَرْدَقَةُ: مَدِينَةٌ سَاحِلِيَّةٌ عَلَى الْبَحْرِ الْأَحْمَرِ.'],[...ACITY.kharga,'الْخَارِجَةُ: مَدِينَةٌ صَحْرَاوِيَّةٌ.']],
 nileCityA:[[350,140,'جِسْرٌ يَعْبُرُ نَهْرَ النِّيلِ.'],[494,231,'مَرَاكِبُ شِرَاعِيَّةٌ فِي النِّيلِ.'],[238,300,'كُورْنِيشُ النِّيلِ.']],
 coastCityA:[[456,98,'قَلْعَةُ قَايِتْبَايَ عَلَى الْبَحْرِ الْمُتَوَسِّطِ.'],[300,300,'مَرَاكِبُ الصَّيْدِ فِي الْمِينَاءِ.'],[300,175,'شَاطِئٌ يَجْذِبُ الْمُصْطَافِينَ.'],[594,115,'سَفِينَةٌ تَحْمِلُ الْبَضَائِعَ.']],
 desertCityA:[[325,305,'بِئْرٌ لِلْمِيَاهِ الْجَوْفِيَّةِ.'],[500,250,'نَخِيلُ الْوَاحَةِ.'],[188,90,'كُثْبَانٌ رَمْلِيَّةٌ حَوْلَ الْمَدِينَةِ.'],[563,140,'طَرِيقٌ يَرْبِطُ الْمَدِينَةَ بِغَيْرِهَا.']],
 blankHow:[[190,28,'رَقْمُ وَاحِدٍ: الْبَحْرُ الْمُتَوَسِّطُ.'],[520,330,'رَقْمُ اثْنَيْنِ: الْبَحْرُ الْأَحْمَرُ.'],[395,232,'رَقْمُ ثَلَاثَةٍ: نَهْرُ النِّيلِ.'],[204,371,'رَقْمُ أَرْبَعَةٍ: الْوَادِي الْجَدِيدُ.']]};
function art(k,o={}){const f=ART[k];if(!f)return '';const h=o.nohot?null:HOT[k];const [W,H]=HOTWH[k]||[640,360];return `<div class="artbox" data-k="${k}">${f()}${h?h.map((p,i)=>`<button class="hot" data-i="${i}" style="left:${p[0]/W*100}%;top:${p[1]/H*100}%" aria-label="${noTash(p[2])}"><span>✨</span></button>`).join(''):''}</div>`}
/* tapping a spot: its line is shown and spoken */
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('.hot');if(!b)return;const box=b.closest('.artbox'),k=box.dataset.k,p=HOT[k][+b.dataset.i];box.querySelectorAll('.hotlbl').forEach(x=>x.remove());const l=document.createElement('div');l.className='hotlbl pop';l.style.left=b.style.left;l.style.top=b.style.top;l.textContent=p[2];box.appendChild(l);b.classList.add('seen');SFX.click();speak(p[2]);const n=box.querySelectorAll('.hot').length,s=box.querySelectorAll('.hot.seen').length;const c=document.getElementById('hotc');if(c)c.textContent=`🔍 ${ad(s)} / ${ad(n)}`});
var imgScene=(f,extra='')=>kSvg(`<image href="img/${f}" x="0" y="0" width="640" height="360" preserveAspectRatio="xMidYMid slice"/>${extra}`);

/* ===== lesson pictures ===== */
const GLEG=[[GROUP_C.b,'الْوَجْهُ الْبَحْرِيُّ'],[GROUP_C.q,'الْوَجْهُ الْقِبْلِيُّ'],[GROUP_C.h,'الْحُدُودُ الصَّحْرَاوِيَّةُ']];
Object.assign(ART,{
 govGroupsA:()=>egyMap({groups:true,labels:'big',extra:aLegend(14,440,GLEG)}),
 deltaA:()=>imgScene('delta.webp',`${lbl(90,345,'الدِّلْتَا',undefined,undefined,13)}`),
 upperA:()=>imgScene('upper.webp',`${lbl(90,345,'وَادِي النِّيلِ',undefined,undefined,13)}`),
 frontierA:()=>imgScene('frontier.webp',``),
 capMap:()=>egyMap({fill:k=>k==='C'?'#f43f5e':k==='WAD'?'#fbbf24':k==='DT'?'#22c55e':'#f4e7c8',labels:['WAD'],extra:`${aDot(...EGM.city['القاهرة'],'#b91c1c',8)}${aTxt(395,100,'الْقَاهِرَةُ',16)}${aTxt(375,22,'دِمْيَاطُ',16)}<path d="M352 26 L344 38" stroke="#111" stroke-width="2"/>`}),
 nbAswan:()=>egyMap({fill:k=>k==='ASN'?'#a855f7':['LX','BA','WAD'].includes(k)?'#e9d5ff':'#f4e7c8',labels:['ASN','LX','BA','WAD']}),
 roseMap:()=>egyMap({groups:true,extra:`${aRose(522,462,1)}${aTxt(300,48,'⬆ الشَّمَالُ',17,'#b91c1c')}${aTxt(300,505,'الْجَنُوبُ ⬇',17,'#334155')}`}),
 nbAssiut:()=>egyMap({fill:k=>k==='AST'?'#a855f7':['MN','SHG','BA','WAD'].includes(k)?'#e9d5ff':'#f4e7c8',labels:['AST','MN','SHG','BA','WAD']}),
 nbBorder:()=>egyMap({fill:k=>['MT','WAD','ASN','BA','SIN'].includes(k)?'#fde68a':'#f4e7c8',labels:['MT','WAD','ASN','BA','SIN']}),
 nbCairo:()=>egyMap({vb:'250 45 160 120',fill:k=>k==='C'?'#f43f5e':['GZ','KB'].includes(k)?'#fecdd3':'#f4e7c8',labels:[],extra:`${aTxt(352,116,'الْقَاهِرَةُ',8)}${aTxt(300,128,'الْجِيزَةُ',8)}${aTxt(323,92,'الْقَلْيُوبِيَّةُ',7)}`}),
 reliefPlaces:()=>reliefSvg({legend:true,extra:HOT.reliefPlaces.map(([x,y])=>aDot(x,y,'#7c3aed',8)).join('')}),
 fayoumA:()=>imgScene('fayoum.webp',`${lbl(110,345,'مُنْخَفَضُ الْفَيُّومِ',undefined,undefined,13)}`),
 gilfA:()=>imgScene('gilf.webp',`${lbl(530,345,'هَضَبَةُ الْجِلْفِ الْكَبِيرِ',undefined,undefined,13)}`),
 elbaA:()=>imgScene('elba.webp',`${lbl(530,345,'جَبَلُ عَلْبَةَ',undefined,undefined,13)}`),
 redMtsA:()=>imgScene('redMts.webp',`${lbl(110,345,'جِبَالُ الْبَحْرِ الْأَحْمَرِ',undefined,undefined,13)}`),
 catherineA:()=>imgScene('catherine.webp',`${lbl(110,345,'جَبَلُ سَانْتْ كَاتْرِينَ',undefined,undefined,13)}`),
 landMapA:()=>egyMap({fill:k=>['GZ','LX','JS','ALX','C'].includes(k)?'#ddd6fe':'#f4e7c8',labels:['LX','JS'],extra:LANDS.map(L=>{const [x,y]=aXY(L[1],L[2]);return `<line x1="${x}" y1="${y}" x2="${L[4]}" y2="${L[5]}" stroke="#7c3aed" stroke-width="2.5"/>${aDot(x,y,'#7c3aed',6)}<g transform="translate(${L[4]},${L[5]})"><circle r="34" fill="#fff" stroke="#7c3aed" stroke-width="3"/><g transform="translate(0,-2)">${L[3]()}</g></g>`}).join('')}),
 romanA:()=>imgScene('roman.webp',`${lbl(530,345,'الْمَسْرَحُ الرُّومَانِيُّ',undefined,undefined,13)}`),
 cityMapA:()=>egyMap({fill:()=>'#f4e7c8',extra:CITYT.map(([k,t,n])=>{const [x,y]=ACITY[k];return `${aDot(x,y,CTC[t],8)}${aTxt(x+(CTX[k]||0),y-12,n,14)}`}).join('')+aLegend(14,430,CTN.map((n,i)=>[CTC[i],n]))}),
 nileCityA:()=>imgScene('nileCity.webp',``),
 coastCityA:()=>imgScene('coastCity.webp',``),
 desertCityA:()=>imgScene('desertCity.webp',``),
 blankHow:()=>egyMap({seas:false,extra:exDefs+exMark('١',190,28)+exMark('٢',520,330)+exMark('٣',395,232,325,247)+exMark('٤',204,371)}),
 blankKeys:()=>egyMap({groups:true,extra:`${kPill(455,26,'خَرِيطَةُ مُحَافَظَاتِ مِصْرَ','#fff','#0f766e',18)}${aLegend(14,440,GLEG)}${aRose(550,480,.8)}`})});
/* landmarks: [key, lon, lat, drawing, callout x, callout y] (first item on the right) */
const LANDS=[['zoser',31.22,29.87,()=>stepPyr(0,22,.2),200,175],['karnak',32.66,25.72,()=>karnak(0,18,.15),470,290],['cath',33.97,28.56,()=>monastery(0,20,.19),520,190],['roman',29.9,31.19,()=>theater(0,12,.15),190,90],['azhar',31.26,30.05,()=>azhar(0,18,.15),470,70]];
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
 atRelief:()=>reliefSvg({legend:false,extra:exDefs+exMark('١',505,95,aXY(33.97,28.56)[0]+5,aXY(33.97,28.56)[1]-4)+exMark('٢',120,440,aXY(25.8,23.4)[0]-6,aXY(25.8,23.4)[1])+exMark('٣',250,180,aXY(30.7,29.35)[0]-5,aXY(30.7,29.35)[1]+3)+exMark('٤',560,450,aXY(36.35,22.2)[0]+2,aXY(36.35,22.2)[1]-6)+exMark('٥',470,250,aXY(33.3,27.0)[0]+6,aXY(33.3,27.0)[1])}),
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
