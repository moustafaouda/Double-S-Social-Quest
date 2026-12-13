/* ---------- Atlas hands-on map labs ---------- */
const labCard=(id,inner)=>{$('act').innerHTML=head(id)+`<div class="card pop"><div id="msn"></div><div class="lab" id="lab">${inner}</div><div id="fb"></div></div>`;return $('lab').querySelector('svg')};
function mission(i,n,t){$('msn').innerHTML=msnBox(i,n,t);$('fb').innerHTML='';return sayMission(i,t)}
const missOf=t=>{try{actMissed.push(noTash(t).slice(0,40))}catch(e){}};
const ZOOMN='232 18 180 132';
const NUMW=['وَاحِدٌ','اثْنَانِ','ثَلَاثَةٌ','أَرْبَعَةٌ','خَمْسَةٌ','سِتَّةٌ'];
const tryAgainGov=g=>`هَذِهِ مُحَافَظَةُ ${govName(g)}. حَاوِلْ مَرَّةً أُخْرَى!`;
/* which governorate is under a map point (real fill test, centroid fallback) */
function govAt(svg,x,y){const ps=[...svg.querySelectorAll('.gv')];let hit=null,ok=true;
 for(const p of ps){try{if(p.isPointInFill(new DOMPoint(x,y))){hit=p.dataset.g;break}}catch(e){ok=false;break}}
 if(hit||ok)return hit;let best=null,bd=1e9;for(const k in EGM.gov){const [cx,cy]=EGM.gov[k].c;const d=Math.hypot(cx-x,cy-y);if(d<bd){bd=d;best=k}}return bd<45?best:null}
const glowGov=k=>{const t=$('lab')&&$('lab').querySelector(`.gv[data-g="${k}"]`);t&&t.classList.add('glow')};

/* ===== 1. find the governorate: Upper Egypt and frontier groups ===== */
function findGov(id,pool,n,zoom,endQ,endO,fin){const list=shuffle(pool.slice()).slice(0,n);let i=0,mist=0;const found={};
 const draw=()=>{if(i>=list.length)return askBtns('fb',endQ,endO,f=>finish(id,mist<=1&&f?3:mist<=4?2:1,fin));
  const k=list[i];let miss=0;
  $('act').innerHTML=head(id)+`<div class="card pop"><div id="msn"></div>${zoom?'<div style="font-weight:700;color:#7c3aed">🔍 الْخَرِيطَةُ مُكَبَّرَةٌ عَلَى شَمَالِ مِصْرَ</div>':''}<div class="lab" id="lab" style="max-width:740px;margin:auto">${egyMap({fill:x=>found[x]?GROUP_C[EGM.gov[x].g]:'#f4e7c8',labels:Object.keys(found),vb:zoom?ZOOMN:null})}</div><div id="fb"></div></div>`;
  mission(i,list.length,`اضْغَطْ عَلَى مُحَافَظَةِ ${GEN[k]}.`);
  $('lab').querySelectorAll('.gv').forEach(p=>{p.style.cursor='pointer';p.onclick=()=>{const g=p.dataset.g;if(found[g])return;
   if(g===k){$('lab').querySelectorAll('.gv').forEach(x=>x.onclick=null);found[k]=1;p.setAttribute('fill',GROUP_C[EGM.gov[k].g]);SFX.good();factLine('fb',`أَحْسَنْتَ! هَذِهِ مُحَافَظَةُ ${govName(k)}، مِنْ مُحَافَظَاتِ ${GROUP_GEN[EGM.gov[k].g]}.`).then(()=>{i++;later(draw,400)})}
   else{miss++;mist++;SFX.bad();missOf(govName(k));oops('fb',tryAgainGov(g));if(miss>=2)glowGov(k)}}})};
 draw()}
function find1(id){findGov(id,[...govIn('q'),...govIn('h')],8,false,'أَيُّ مُحَافَظَةٍ مِنْ مُحَافَظَاتِ الْوَجْهِ الْقِبْلِيِّ؟',['أَسْيُوطُ','الْإِسْكَنْدَرِيَّةُ','مَطْرُوحُ','الدَّقَهْلِيَّةُ'],'وَجَدْتَ الْمُحَافَظَاتِ عَلَى الْخَرِيطَةِ! 🗺️')}

/* ===== 2. neighbours: tap every governorate that touches the purple one ===== */
/* ===== 3. directions: which governorate is north / south / east / west of the purple one ===== */
const DIRW={n:'شَمَالَ',s:'جَنُوبَ',e:'شَرْقَ',w:'غَرْبَ'};
const NBD=[['s','MN','AST'],['n','AST','MN'],['s','AST','SHG'],['s','LX','ASN'],['n','LX','KN'],['w','AST','WAD'],['e','AST','BA'],['s','SIN','JS'],['w','ALX','MT'],['s','BNS','MN'],['s','KFS','GH',1],['n','GH','KFS',1]];
/* ===== 4. relief map: drag each landform to its place ===== */
const LANDM=[['zoser','هَرَمُ زُوسَرَ الْمُدَرَّجُ','GZ',stepPyr(0,26,.28),'هَرَمُ زُوسَرَ الْمُدَرَّجُ فِي سَقَّارَةَ بِمُحَافَظَةِ الْجِيزَةِ: أَوَّلُ بِنَاءٍ حَجَرِيٍّ ضَخْمٍ فِي التَّارِيخِ.'],['karnak','مَعَابِدُ الْكَرْنَكِ','LX',karnak(0,24,.2),'مَعَابِدُ الْكَرْنَكِ فِي الْأُقْصُرِ: مِنْ أَعْظَمِ مَعَالِمِ الْحَضَارَةِ الْمِصْرِيَّةِ الْقَدِيمَةِ.'],['cath','دَيْرُ سَانْتْ كَاتْرِينَ','JS',monastery(0,26,.26),'دَيْرُ سَانْتْ كَاتْرِينَ فِي جَنُوبِ سَيْنَاءَ: مِنْ أَقْدَمِ الْأَدْيِرَةِ فِي الْعَالَمِ.'],['roman','الْمَسْرَحُ الرُّومَانِيُّ','ALX',theater(0,16,.2),'الْمَسْرَحُ الرُّومَانِيُّ فِي الْإِسْكَنْدَرِيَّةِ: يَعْكِسُ ازْدِهَارَ الْحَيَاةِ الثَّقَافِيَّةِ وَالْفَنِّيَّةِ قَدِيمًا.'],['azhar','الْجَامِعُ الْأَزْهَرُ','C',azhar(0,24,.2),'الْجَامِعُ الْأَزْهَرُ الشَّرِيفُ فِي الْقَاهِرَةِ: مِنْ أَهَمِّ الْمَسَاجِدِ فِي الْعَالَمِ الْإِسْلَامِيِّ.'],['tower','بُرْجُ الْقَاهِرَةِ','C',cTower(0,30,.2),'بُرْجُ الْقَاهِرَةِ عَلَى شَكْلِ زَهْرَةِ اللُّوتَسِ، بُنِيَ فِي عَهْدِ الرَّئِيسِ جَمَال عَبْدِ النَّاصِرِ.']];
/* ===== 6. cities: put the pin on the city, then name its type ===== */
const CTYPES=['مَدِينَةٌ عَلَى ضِفَافِ نَهْرِ النِّيلِ','مَدِينَةٌ سَاحِلِيَّةٌ عَلَى الْبَحْرِ الْمُتَوَسِّطِ','مَدِينَةٌ سَاحِلِيَّةٌ عَلَى الْبَحْرِ الْأَحْمَرِ','مَدِينَةٌ صَحْرَاوِيَّةٌ'];
const CLAB=[['cairo','cCairo','الْقَاهِرَةُ','الْقَاهِرَةِ',0],['aswan','cAswan','أَسْوَانُ','أَسْوَانَ',0],['luxor','cLuxor','الْأَقْصُرُ','الْأَقْصُرِ',0],['assiut','cAssiut','أَسْيُوطُ','أَسْيُوطَ',0],['alex','cAlex','الْإِسْكَنْدَرِيَّةُ','الْإِسْكَنْدَرِيَّةِ',1],['psaid','cPsaid','بُورْسَعِيدُ','بُورْسَعِيدَ',1],['matr','cMatr','مَرْسَى مَطْرُوحَ','مَرْسَى مَطْرُوحَ',1],['hurg','cHurg','الْغَرْدَقَةُ','الْغَرْدَقَةِ',2],['sharm','cSharm','شَرْمُ الشَّيْخِ','شَرْمِ الشَّيْخِ',2],['kharga','cKharga','الْخَارِجَةُ','الْخَارِجَةِ',3],['siwa','cSiwa','سِيوَةُ','سِيوَةَ',3],['dakh','cDakh','الدَّاخِلَةُ','الدَّاخِلَةِ',3]];
/* ===== 7. blank map: tap the number that points to the place ===== */
const BLANKB={
 gov:{map:()=>egyMap({seas:false,extra:exDefs+exMark('١',132,125)+exMark('٢',381,448)+exMark('٣',437,175)+exMark('٤',215,40,255,66)+exMark('٥',423,352)+exMark('٦',317,248)+'<g id="hits"></g><g id="gl"></g>'}),
  pts:[[132,125],[381,448],[437,175],[215,40],[423,352],[317,248]],
  names:['مُحَافَظَةِ مَطْرُوحَ','مُحَافَظَةِ أَسْوَانَ','مُحَافَظَةِ جَنُوبِ سَيْنَاءَ','مُحَافَظَةِ الْإِسْكَنْدَرِيَّةِ','مُحَافَظَةِ الْبَحْرِ الْأَحْمَرِ','مُحَافَظَةِ أَسْيُوطَ']},
 city:{map:()=>egyMap({seas:false,extra:exDefs+[ACITY.alex,ACITY.aswan,ACITY.hurg,ACITY.kharga,ACITY.psaid,ACITY.siwa].map(p=>cDot(...p)).join('')+exMark('١',215,40,ACITY.alex[0]-4,ACITY.alex[1]-3)+exMark('٢',330,470,ACITY.aswan[0]-5,ACITY.aswan[1]+2)+exMark('٣',505,250,ACITY.hurg[0]+5,ACITY.hurg[1])+exMark('٤',230,300,ACITY.kharga[0]-5,ACITY.kharga[1]-2)+exMark('٥',420,30,ACITY.psaid[0]+4,ACITY.psaid[1]-3)+exMark('٦',60,180,ACITY.siwa[0]-5,ACITY.siwa[1])+'<g id="hits"></g><g id="gl"></g>'}),
  pts:[[215,40],[330,470],[505,250],[230,300],[420,30],[60,180]],
  names:['مَدِينَةِ الْإِسْكَنْدَرِيَّةِ','مَدِينَةِ أَسْوَانَ','مَدِينَةِ الْغَرْدَقَةِ','مَدِينَةِ الْخَارِجَةِ','مَدِينَةِ بُورْسَعِيدَ','مَدِينَةِ سِيوَةَ']}};
function blank(id){const pick=b=>shuffle([0,1,2,3,4,5]).slice(0,3).map(n=>[b,n]);const list=[...pick('gov'),...pick('city')];let i=0,mist=0;
 const draw=()=>{if(i>=list.length)return askBtns('fb','مَا الْخَرِيطَةُ الصَّمَّاءُ؟',['خَرِيطَةٌ بِلَا أَسْمَاءٍ، عَلَيْهَا أَرْقَامٌ','خَرِيطَةٌ عَلَيْهَا أَسْمَاءُ كُلِّ الْأَمَاكِنِ','خَرِيطَةٌ تُبَيِّنُ ارْتِفَاعَ الْأَرْضِ فَقَطْ','خَرِيطَةٌ مَرْسُومَةٌ بِلَا حُدُودٍ لِلْمُحَافَظَاتِ'],f=>finish(id,mist<=1&&f?3:mist<=4?2:1,'قَرَأْتَ الْخَرِيطَةَ الصَّمَّاءَ بِنَجَاحٍ! 🔢'));
  const [bk,n]=list[i],B=BLANKB[bk];let miss=0;
  $('act').innerHTML=head(id)+`<div class="card pop"><div id="msn"></div><div class="lab" id="lab" style="max-width:740px;margin:auto">${B.map()}</div><div id="fb"></div></div>`;
  const svg=$('lab').querySelector('svg');
  $('hits').innerHTML=B.pts.map(([x,y],k)=>`<circle class="bhit" data-n="${k}" cx="${x}" cy="${y}" r="24" fill="#fff" fill-opacity="0" style="cursor:pointer"/>`).join('');
  mission(i,list.length,`اضْغَطْ عَلَى الرَّقْمِ الَّذِي يُشِيرُ إِلَى ${B.names[n]}.`);
  svg.querySelectorAll('.bhit').forEach(h=>h.onclick=()=>{const k=+h.dataset.n;
   if(k===n){svg.querySelectorAll('.bhit').forEach(x=>x.onclick=null);$('gl').innerHTML='';h.setAttribute('fill','#22c55e');h.setAttribute('fill-opacity','.45');SFX.good();factLine('fb',`أَحْسَنْتَ! الرَّقْمُ ${NUMW[n]} يُشِيرُ إِلَى ${B.names[n]}.`).then(()=>{i++;later(draw,400)})}
   else{miss++;mist++;SFX.bad();missOf(B.names[n]);oops('fb',`هَذَا الرَّقْمُ ${NUMW[k]}. حَاوِلْ مَرَّةً أُخْرَى!`);if(miss>=2)$('gl').innerHTML=glowRing(B.pts[n][0],B.pts[n][1],24)}});
 };
 draw()}

/* ===== shared bits for the new labs ===== */
const labWrap=(id,svg,w=760)=>{$('act').innerHTML=head(id)+`<div class="card pop"><div id="msn"></div><div class="lab" id="lab" style="max-width:${w}px;margin:auto">${svg}</div><div id="fb"></div></div>`;return $('lab').querySelector('svg')};
const endAsk=(id,q,o,mist,lim,fin)=>askBtns('fb',q,o,f=>finish(id,mist<=lim[0]&&f?3:mist<=lim[1]?2:1,fin));
const LPOSA={C:[352,101],SUZ:[410,125],GZ:[230,170],FYM:[215,135,1],BNS:[355,165,1],MN:[262,208],SIN:[455,88],JS:[470,165],KN:[420,300,1],LX:[335,338,1],BA:[480,250],AST:[285,250,1],SHG:[300,290,1]};
const gPolys={},polysOf=k=>gPolys[k]||(gPolys[k]=EGM.gov[k].d.split('M').filter(Boolean).map(t=>t.trim().replace(/Z/g,'').split(/[ L]+/).filter(Boolean).map(p=>p.split(',').map(Number))));
const inGov=(k,x,y)=>{let c=false;for(const P of polysOf(k))for(let i=0,j=P.length-1;i<P.length;j=i++){const [xi,yi]=P[i],[xj,yj]=P[j];if((yi>y)!=(yj>y)&&x<(xj-xi)*(y-yi)/(yj-yi)+xi)c=!c}return c};
const LAB_FAR=['MT','WAD','BA','SIN','JS','ALX','GZ','C','FYM','BNS','MN','AST','SHG','KN','LX','ASN','SUZ'];
const LOOK='انْظُرْ إِلَى الْمَكَانِ الْمُضِيءِ.',NOTHERE='لَيْسَ هُنَا. حَاوِلْ مَرَّةً أُخْرَى!';

/* ===== 1b. map puzzle: drag each governorate piece into its hole ===== */
const PZL=['MT','WAD','BA','JS','ASN','MN','BH'];
const PZFIX=k=>`أَحْسَنْتَ! هَذِهِ مُحَافَظَةُ ${govName(k)}، مِنْ مُحَافَظَاتِ ${GROUP_GEN[EGM.gov[k].g]}.`;
const PZSAY=k=>`اسْحَبْ قِطْعَةَ مُحَافَظَةِ ${GEN[k]} إِلَى مَكَانِهَا فِي الْخَرِيطَةِ.`;
const pzBox=k=>{const n=EGM.gov[k].d.match(/-?\d+\.?\d*/g).map(Number);let a=1e9,b=1e9,c=-1e9,e=-1e9;for(let j=0;j<n.length;j+=2){a=Math.min(a,n[j]);c=Math.max(c,n[j]);b=Math.min(b,n[j+1]);e=Math.max(e,n[j+1])}return [(a+c)/2,(b+e)/2,Math.min(1.6,120/Math.max(c-a,e-b))]};
function puzzle(id){const list=shuffle(PZL.slice());let i=0,mist=0;const done={};
 const draw=()=>{if(i>=list.length)return endAsk(id,'أَيُّ هَذِهِ الْمُحَافَظَاتِ مِنْ مُحَافَظَاتِ الْحُدُودِ الصَّحْرَاوِيَّةِ؟',['مَطْرُوحُ','الْمِنْيَا','الشَّرْقِيَّةُ','سُوهَاجُ'],mist,[1,4],'أَكْمَلْتَ لُغْزَ خَرِيطَةِ مِصْرَ! 🧩');
  const k=list[i],G=EGM.gov[k],[cx,cy,ps]=pzBox(k);let miss=0;
  const tray=`<rect x="-176" y="150" width="166" height="250" rx="18" fill="#fff" stroke="#f59e0b" stroke-width="4"/>${kPill(-93,180,'الْقِطْعَةُ','#92400e','#fef3c7',15)}`;
  const piece=`<g data-drag="pc" data-x="-93" data-y="290"><g class="pcs" transform="scale(${ps})"><path d="${G.d}" transform="translate(${-cx},${-cy})" fill="${GROUP_C[G.g]}" stroke="#334155" stroke-width="${2/ps}" stroke-linejoin="round"/></g></g>`;
  const svg=labWrap(id,egyMap({fill:x=>PZL.includes(x)&&!done[x]?'#ffffff':GROUP_C[EGM.gov[x].g],labels:Object.keys(done),lpos:LPOSA,seas:true,extra:`${tray}<g id="gl"></g>${piece}`}).replace(/viewBox="[^"]*"/,'viewBox="-180 0 786 545"'));
  svg.querySelectorAll('.gv').forEach(p=>{if(PZL.includes(p.dataset.g)&&!done[p.dataset.g]){p.setAttribute('stroke','#64748b');p.setAttribute('stroke-dasharray','5 4');p.setAttribute('stroke-width','1.6')}});
  svg.dataset.solto=`${cx},${cy}`;
  const sc=(g,v)=>{const q=g.querySelector('.pcs');q.setAttribute('transform',`scale(${v})`);q.firstChild.setAttribute('stroke-width',2/v)};
  const kit=dragKit(svg,{onStart:(d,g)=>{sc(g,1);g.style.opacity=.85},onDrop:(d,x,y,g)=>{g.style.opacity=1;
   if(near(x,y,cx,cy,40)){kit.place(g,cx,cy);done[k]=1;svg.querySelectorAll('.glow').forEach(e=>e.classList.remove('glow'));SFX.good();play('star',.4);factLine('fb',PZFIX(k)).then(()=>{i++;later(draw,400)});return true}
   sc(g,ps);miss++;mist++;SFX.bad();missOf(govName(k));if(miss>=2){glowGov(k);g.dataset.hint=1;oops('fb',LOOK)}else oops('fb',NOTHERE);return false}});
  mission(i,list.length,PZSAY(k))};
 draw()}

/* ===== 2b. Nile boat trip: sail south and stop at each Upper Egypt governorate in order ===== */
const BTRIP=[['BNS','GZ'],['MN','BNS'],['AST','MN'],['SHG','AST'],['KN','SHG'],['LX','KN'],['ASN','LX']];
const BTSAY=k=>`أَبْحِرْ جَنُوبًا فِي النِّيلِ، وَتَوَقَّفْ فِي مُحَافَظَةِ ${GEN[k]}.`;
const BTFIX=(k,p)=>`أَحْسَنْتَ! وَصَلْنَا إِلَى ${GEN[k]}، وَهِيَ جَنُوبَ ${GEN[p]}.`;
const BTEARLY='لَمْ نَصِلْ بَعْدُ! وَاصِلِ الْإِبْحَارَ جَنُوبًا.',BTPAST='تَجَاوَزْنَا الْمُحَافَظَةَ! ارْجِعْ قَلِيلًا إِلَى الشَّمَالِ.';
let NILER=null;const nileR=()=>{if(NILER)return NILER;const s=EGM.nile.split('M').filter(Boolean).map(t=>t.trim().split(/[ L]+/).filter(Boolean).map(p=>p.split(',').map(Number)));const m=s.find(a=>a.length>90)||s[0];NILER=m[0][1]>m[m.length-1][1]?m.slice().reverse():m.slice();return NILER};
const boatG=()=>`<g class="bt"><path d="M-14 -4 L14 -4 L10 5 L-10 5Z" fill="#92400e" stroke="#451a03" stroke-width="1.2"/><path d="M-2 -4 V-28" stroke="#451a03" stroke-width="2"/><path d="M-1 -27 Q14 -16 -1 -6Z" fill="#fff" stroke="#94a3b8"><animate attributeName="d" values="M-1 -27 Q14 -16 -1 -6Z;M-1 -27 Q18 -16 -1 -6Z;M-1 -27 Q14 -16 -1 -6Z" dur="1.6s" repeatCount="indefinite"/></path></g>`;
function boat(id){let i=0,mist=0,at=0;const done=[];const R=nileR();
 const run=k=>{let a=-1,b=-1;R.forEach((p,j)=>{if(inGov(k,...p)){if(a<0)a=j;b=j}});return [a,b]};
 const nearIdx=(x,y)=>{let b=at,bd=1e9;for(let j=at;j<R.length;j++){const d=Math.hypot(R[j][0]-x,R[j][1]-y);if(d<bd){bd=d;b=j}}return b};
 const ang=j=>{const a=R[Math.max(0,j-3)],c=R[Math.min(R.length-1,j+3)];return Math.atan2(c[1]-a[1],c[0]-a[0])*180/Math.PI-90};
 const draw=()=>{if(i>=BTRIP.length)return endAsk(id,'أَيُّ مُحَافَظَةٍ تَقَعُ جَنُوبَ مُحَافَظَةِ سُوهَاجَ مُبَاشَرَةً؟',['قِنَا','أَسْيُوطُ','الْمِنْيَا','بَنِي سُوَيْفَ'],mist,[1,4],'أَبْحَرْتَ فِي النِّيلِ مِنَ الشَّمَالِ إِلَى الْجَنُوبِ! ⛵');
  const [k,p]=BTRIP[i],[ra,rb]=run(k),dk=R[(ra+rb)>>1];let miss=0;
  const fill=x=>done.includes(x)?GROUP_C.q:x==='C'||x==='GZ'?'#fde68a':'#f4e7c8';
  const wake=done.length?`<path d="M${R.slice(0,at+1).map(q=>q.join(',')).join(' L')}" fill="none" stroke="#f59e0b" stroke-width="2.4" stroke-dasharray="4 3" pointer-events="none"/>`:'';
  const svg=labWrap(id,egyMap({fill,labels:['C','GZ',...done],lpos:Object.assign({C:[352,100],GZ:[245,128]},...done.map(q=>{const [a,b]=run(q),seg=R.slice(a,b+1);return {[q]:[Math.min(...seg.map(t=>t[0]))-32,(seg[0][1]+seg[seg.length-1][1])/2+4]}})),vb:'200 88 270 370',extra:`${wake}${done.filter(q=>!['BNS','MN'].includes(q)).map(q=>{const [a,b]=run(q),seg=R.slice(a,b+1),lx=Math.min(...seg.map(t=>t[0]))-32,ly=(seg[0][1]+seg[seg.length-1][1])/2,c=EGM.gov[q].c,w=noTash(EGM.gov[q].n).length*3.4+3;return `<line x1="${lx+w}" y1="${ly}" x2="${c[0]}" y2="${c[1]}" stroke="#475569" stroke-width="1" pointer-events="none"/><circle cx="${c[0]}" cy="${c[1]}" r="1.6" fill="#475569"/>`}).join('')}<g id="gl"></g><g data-drag="boat" data-x="${R[at][0]}" data-y="${R[at][1]}">${boatG()}</g>`}),560);
  svg.dataset.solto=dk.join(',');
  const bt=svg.querySelector('[data-drag]'),rot=j=>bt.querySelector('.bt').setAttribute('transform','scale(.7)');rot(at);
  const kit=dragKit(svg,{onMove:(d,x,y,g)=>{const j=nearIdx(x,y);kit.pos(g,...R[j]);rot(j)},
   onDrop:(d,x,y,g)=>{const j=nearIdx(x,y);kit.pos(g,...R[j]);rot(j);
    if(j>=ra&&j<=rb){at=j;g.dataset.x=R[j][0];g.dataset.y=R[j][1];g.dataset.lock=1;done.push(k);svg.querySelectorAll('.glow').forEach(e=>e.classList.remove('glow'));const pg=svg.querySelector(`.gv[data-g="${k}"]`);pg&&pg.setAttribute('fill',GROUP_C.q);SFX.good();factLine('fb',BTFIX(k,p)).then(()=>{i++;later(draw,300)});return true}
    miss++;mist++;SFX.bad();missOf(govName(k));oops('fb',miss>=2?LOOK:j<ra?BTEARLY:BTPAST);if(miss>=2){glowGov(k);$('gl').innerHTML=glowRing(dk[0],dk[1],12)}return true}});
  mission(i,BTRIP.length,BTSAY(k))};
 draw()}

/* ===== 3b. compass explorer: put the compass on a governorate, then pick the arrow to its neighbour ===== */
const CDIR={n:[0,-1,'الشَّمَالِ'],s:[0,1,'الْجَنُوبِ'],e:[1,0,'الشَّرْقِ'],w:[-1,0,'الْغَرْبِ']};
const CMPSAY=b=>`ضَعِ الْبُوصْلَةَ عَلَى مُحَافَظَةِ ${GEN[b]}.`;
const CARSAY=a=>`اضْغَطْ عَلَى السَّهْمِ الَّذِي يُشِيرُ إِلَى مُحَافَظَةِ ${GEN[a]}.`;
const CWRONG=d=>`هَذَا السَّهْمُ يُشِيرُ إِلَى ${CDIR[d][2]}. حَاوِلْ مَرَّةً أُخْرَى!`;
const CMPR=NBD.filter(r=>!r[3]);
const compassG=()=>`<g class="cmp"><circle r="22" fill="#fff" stroke="#7c3aed" stroke-width="4"/><path d="M0 -18 L6 0 L0 18 L-6 0Z" fill="#ef4444"/><path d="M0 18 L6 0 L-6 0Z" fill="#94a3b8"/><circle r="3" fill="#1e293b"/><text y="-26" font-size="11" font-weight="800" text-anchor="middle" fill="#7c3aed">N</text></g>`;
function compass(id){const by=d=>shuffle(CMPR.filter(r=>r[0]===d))[0];const list=shuffle([by('n'),by('s'),by('e'),by('w'),...shuffle(CMPR)].filter((r,k,a)=>a.indexOf(r)===k).slice(0,5));let i=0,mist=0;
 const draw=()=>{if(i>=list.length)return endAsk(id,'فِي أَيِّ اتِّجَاهٍ تَقَعُ مُحَافَظَةُ مَطْرُوحَ مِنْ مُحَافَظَةِ الْإِسْكَنْدَرِيَّةِ؟',['الْغَرْبِ','الشَّرْقِ','الشَّمَالِ','الْجَنُوبِ'],mist,[1,4],'عَرَفْتَ الِاتِّجَاهَاتِ بَيْنَ الْمُحَافَظَاتِ! 🧭');
  const [d,b,a]=list[i];let miss=0;const [bx,by_]=EGM.gov[b].c;
  const tray=`<rect x="-132" y="200" width="120" height="120" rx="16" fill="#fff" stroke="#7c3aed" stroke-width="3"/>${kPill(-72,226,'الْبُوصْلَةُ','#4c1d95','#ede9fe',13)}`;
  const svg=labWrap(id,egyMap({fill:()=>'#f4e7c8',labels:LAB_FAR,lpos:LPOSA,fs:12,extra:`${aRose(548,478,.7)}${tray}<g id="arr"></g><g id="walk"></g><g id="gl"></g><g data-drag="cmp" data-x="-72" data-y="276">${compassG()}</g>`}).replace(/viewBox="[^"]*"/,'viewBox="-140 0 746 545"'));
  svg.dataset.solto=`${bx},${by_}`;
  const arrows=()=>{const A=Object.entries(CDIR).map(([dd,[ux,uy]])=>{const L=60,x=Math.max(22,Math.min(584,bx+ux*L)),y=Math.max(22,Math.min(523,by_+uy*L));return {dd,x,y,ux,uy}});
   $('arr').innerHTML=A.map(o=>`<g pointer-events="none"><line x1="${bx+o.ux*22}" y1="${by_+o.uy*22}" x2="${o.x-o.ux*16}" y2="${o.y-o.uy*16}" stroke="#7c3aed" stroke-width="6" stroke-linecap="round"/><circle cx="${o.x}" cy="${o.y}" r="17" fill="#fff" stroke="#7c3aed" stroke-width="3"/><path d="M${o.x+o.ux*10} ${o.y+o.uy*10} L${o.x-o.uy*7-o.ux*5} ${o.y+o.ux*7-o.uy*5} L${o.x+o.uy*7-o.ux*5} ${o.y-o.ux*7-o.uy*5}Z" fill="#7c3aed"/></g><circle class="bhit" data-d="${o.dd}" cx="${o.x}" cy="${o.y}" r="22" fill="#fff" fill-opacity="0" style="cursor:pointer"/>`).join('');
   let m2=0;mission(i,list.length,CARSAY(a));
   svg.querySelectorAll('.bhit').forEach(h=>h.onclick=()=>{const dd=h.dataset.d;
    if(dd===d){svg.querySelectorAll('.bhit').forEach(x=>x.onclick=null);$('gl').innerHTML='';SFX.good();const [ax,ay]=EGM.gov[a].c;
     $('walk').innerHTML=`<g id="wk" pointer-events="none"><circle r="10" fill="#f59e0b" stroke="#fff" stroke-width="2.5"/><circle cy="-3" r="3.5" fill="#fff"/><path d="M-4 5 L0 -1 L4 5" stroke="#fff" stroke-width="2" fill="none"/></g>`;tween($('wk'),bx,by_,ax,ay,1300);
     later(()=>{const pg=svg.querySelector(`.gv[data-g="${a}"]`);pg&&pg.setAttribute('fill','#86efac');factLine('fb',`أَحْسَنْتَ! ${govName(a)} تَقَعُ ${DIRW[d]} ${GEN[b]}.`).then(()=>{i++;later(draw,400)})},1350)}
    else{m2++;mist++;SFX.bad();missOf(govName(a));oops('fb',CWRONG(dd));if(m2>=2){const t=svg.querySelector(`.bhit[data-d="${d}"]`);$('gl').innerHTML=glowRing(+t.getAttribute('cx'),+t.getAttribute('cy'),22)}}})};
  const kit=dragKit(svg,{onDrop:(dd,x,y,g)=>{const ok=inGov(b,x,y)||near(x,y,bx,by_,14);
   if(ok){kit.place(g,bx,by_);g.style.display='none';svg.querySelectorAll('.glow').forEach(e=>e.classList.remove('glow'));const pg=svg.querySelector(`.gv[data-g="${b}"]`);pg&&pg.setAttribute('fill','#c4b5fd');$('walk').innerHTML=`<g transform="translate(${bx},${by_})" pointer-events="none">${compassG()}</g>`;SFX.good();arrows();return true}
   const gk=Object.keys(EGM.gov).find(q=>inGov(q,x,y));miss++;mist++;SFX.bad();missOf(govName(b));oops('fb',gk?tryAgainGov(gk):NOTHERE);if(miss>=2)glowGov(b);return false}});
  mission(i,list.length,CMPSAY(b))};
 draw()}

/* ===== 4b. relief builder: colour each landform by its height, and watch it rise in the side view ===== */
const RBL=[['cath',33.97,28.56,0,'جَبَلُ سَانْتْ كَاتْرِينَ: أَعْلَى قِمَّةٍ فِي مِصْرَ. اسْحَبْ إِلَيْهِ لَوْنَ ارْتِفَاعِهِ.','أَحْسَنْتَ! جَبَلُ سَانْتْ كَاتْرِينَ أَعْلَى مِنْ أَلْفَيْ مِتْرٍ، فَلَوْنُهُ الْأَغْمَقُ.',475,40,2600],
 ['red',33.6,26.9,1,'جِبَالُ الْبَحْرِ الْأَحْمَرِ: جِبَالٌ عَالِيَةٌ فِي الصَّحْرَاءِ الشَّرْقِيَّةِ. اسْحَبْ إِلَيْهَا لَوْنَ ارْتِفَاعِهَا.','أَحْسَنْتَ! جِبَالُ الْبَحْرِ الْأَحْمَرِ أَعْلَى مِنْ أَلْفِ مِتْرٍ.',395,70,1600],
 ['elba',36.35,22.2,1,'جَبَلُ عَلْبَةَ فِي أَقْصَى جَنُوبِ شَرْقِ مِصْرَ. اسْحَبْ إِلَيْهِ لَوْنَ ارْتِفَاعِهِ.','أَحْسَنْتَ! جَبَلُ عَلْبَةَ أَعْلَى مِنْ أَلْفِ مِتْرٍ.',560,34,1400],
 ['gilf',25.8,23.4,1,'هَضَبَةُ الْجِلْفِ الْكَبِيرِ: أَرْضٌ مُرْتَفِعَةٌ سَطْحُهَا مُسْتَوٍ. اسْحَبْ إِلَيْهَا لَوْنَ ارْتِفَاعِهَا.','أَحْسَنْتَ! هَضَبَةُ الْجِلْفِ الْكَبِيرِ تَرْتَفِعُ نَحْوَ أَلْفِ مِتْرٍ، وَسَطْحُهَا مُسْتَوٍ.',90,96,1000],
 ['fay',30.7,29.35,4,'مُنْخَفَضُ الْفَيُّومِ: أَرْضٌ مُنْخَفِضَةٌ عَمَّا حَوْلَهَا. اسْحَبْ إِلَيْهِ لَوْنَ ارْتِفَاعِهِ.','أَحْسَنْتَ! قَاعُ مُنْخَفَضِ الْفَيُّومِ تَحْتَ مُسْتَوَى سَطْحِ الْبَحْرِ.',250,46,-45]];
const RBCW=['أَرْضٍ تَرْتَفِعُ أَلْفَيْ مِتْرٍ فَأَكْثَرَ','أَرْضٍ تَرْتَفِعُ نَحْوَ أَلْفِ مِتْرٍ','أَرْضٍ تَرْتَفِعُ نَحْوَ مِائَتَيْ مِتْرٍ','أَرْضٍ فِي مُسْتَوَى سَطْحِ الْبَحْرِ','أَرْضٍ تَحْتَ مُسْتَوَى سَطْحِ الْبَحْرِ'];
const RBWRONG=c=>`هَذَا لَوْنُ ${RBCW[c]}. فَكِّرْ فِي ارْتِفَاعِ الْمَكَانِ.`,RBPUT='ضَعِ اللَّوْنَ عَلَى عَلَامَةِ السُّؤَالِ.';
const RBNAME={cath:'سَانْتْ كَاتْرِينَ',red:'جِبَالُ الْبَحْرِ الْأَحْمَرِ',elba:'عَلْبَةُ',gilf:'الْجِلْفُ الْكَبِيرُ',fay:'الْفَيُّومُ'};
const RBOWN={'l2000.0':'cath','l1000.0':'red','l2000.1':'red','l1000.4':'elba','l1000.2':'gilf','low.1':'fay'};
const RBST={l0:[RLC[3][0],'#7cbf5c'],low:[RLC[4][0],'#1f6b2b'],l1000:[RLC[1][0],'#c2611c'],l2000:[RLC[0][0],'#9a3412']};
const relLayers=(done,nw)=>['l0','low','l1000','l2000'].map(L=>RLAY[L].map((p,n)=>{const o=RBOWN[L+'.'+n];if(o&&!done[o])return '';return `<path d="${rSmooth(p)}" fill="${RBST[L][0]}" stroke="${RBST[L][1]}" stroke-width="1.6" stroke-linejoin="round"${o&&o===nw?' class="pop"':''}/>`}).join('')).join('');
const CSB=718,csY=h=>h>=0?CSB-(h<=200?h*.08:h<=1000?16+(h-200)*.05:56+(h-1000)*.04):CSB-h*.4;
function csShape(R){const [k,,,,,,cx,w,h]=R,top=csY(h);
 if(k==='gilf')return `M${cx-w/2} ${CSB} L${cx-w/2+14} ${top} L${cx+w/2-14} ${top} L${cx+w/2} ${CSB}Z`;
 if(k==='fay')return `M${cx-w/2-14} ${CSB} Q${cx-w/2} ${CSB} ${cx-w/4} ${top} L${cx+w/4} ${top} Q${cx+w/2} ${CSB} ${cx+w/2+14} ${CSB}Z`;
 if(k==='red')return `M${cx-w/2} ${CSB} L${cx-w/4} ${top+16} L${cx-w/8} ${top+6} L${cx} ${top} L${cx+w/8} ${top+10} L${cx+w/4} ${top+4} L${cx+w/2} ${CSB}Z`;
 return `M${cx-w/2} ${CSB} L${cx-6} ${top+6} L${cx} ${top} L${cx+6} ${top+6} L${cx+w/2} ${CSB}Z`}
const csOne=R=>`<path d="${csShape(R)}" fill="${RLC[R[3]][0]}" stroke="#7c2d12" stroke-width="1.5"/>`;
const csName=R=>kPill(R[6],R[0]==='fay'?CSB-22:CSB+24,RBNAME[R[0]],'#1e293b','#fff',11);
function relbuild(id){const list=shuffle(RBL.slice());let i=0,mist=0;const done={};
 const axis=[[2000,'٢٠٠٠'],[1000,'١٠٠٠'],[200,'٢٠٠'],[0,'٠']].map(([h,t])=>`<line x1="-110" x2="600" y1="${csY(h)}" y2="${csY(h)}" stroke="#cbd5e1" stroke-dasharray="4 5"/><text x="-116" y="${csY(h)+5}" font-size="13" font-weight="800" text-anchor="end" fill="#334155" style="${AF}">${t}</text>`).join('');
 const draw=()=>{if(i>=list.length)return endAsk(id,'تَدُلُّ الْأَلْوَانُ عَلَى خَرِيطَةِ التَّضَارِيسِ عَلَى ...',['ارْتِفَاعِ الْأَرْضِ','عَدَدِ السُّكَّانِ','أَسْمَاءِ الْمُحَافَظَاتِ','أَنْوَاعِ الْمُدُنِ'],mist,[1,4],'بَنَيْتَ خَرِيطَةَ التَّضَارِيسِ! ⛰️');
  const L=list[i],[k,lo,la,ci,say,fact]=L,[sx,sy]=XY(lo,la);let miss=0;
  const built=RBL.filter(r=>done[r[0]]);
  const cs=`<g pointer-events="none"><rect x="-188" y="556" width="792" height="200" rx="14" fill="#fff" stroke="#cbd5e1" stroke-width="2"/>${kPill(208,578,'مَنْظَرٌ جَانِبِيٌّ: كَمْ تَرْتَفِعُ الْأَرْضُ؟','#0f172a','#f1f5f9',14)}${axis}<text x="-150" y="${CSB+16}" font-size="12" font-weight="800" text-anchor="middle" fill="#334155" style="${AF}">مِتْرٌ</text><rect x="-110" y="${CSB}" width="710" height="20" fill="#e7d3a8"/><path d="M-110 ${CSB} H600" stroke="#1d72c9" stroke-width="2.5"/><g id="csb">${built.map(csOne).join('')}${built.map(csName).join('')}</g></g>`;
  const marks=RBL.filter(r=>!done[r[0]]).map(r=>{const [x,y]=XY(r[1],r[2]),cur=r[0]===k;return `<g pointer-events="none"><circle cx="${x}" cy="${y}" r="${cur?16:9}" fill="#fff" stroke="${cur?'#7c3aed':'#94a3b8'}" stroke-width="3"/>${cur?`<text x="${x}" y="${y+6}" font-size="18" font-weight="800" text-anchor="middle" fill="#7c3aed">?</text>`:''}</g>`}).join('');
  const tiles=RLC.map(([c],n)=>`<g data-drag="t${n}" data-x="-31" data-y="${209+n*44}"><rect x="-17" y="-17" width="34" height="34" rx="7" fill="${c}" stroke="#0f172a" stroke-width="2"/></g>`).join('');
  const svg=labWrap(id,atlasRelief({vb:'-190 0 796 760',layers:`<g id="bl">${relLayers(done)}</g>`,extra:`${cs}${marks}<g id="gl"></g>${tiles}`}),900);
  svg.dataset.solto=`${sx},${sy}`;
  const rise=()=>{const g=document.createElementNS('http://www.w3.org/2000/svg','g');g.innerHTML=csOne(L);$('csb').appendChild(g);
   const t0=performance.now(),f=t=>{const q=Math.min(1,(t-t0)/1400),e=1-Math.pow(1-q,3);g.setAttribute('transform',`translate(0,${(CSB*(1-e)).toFixed(1)}) scale(1,${e.toFixed(3)})`);if(q<1&&g.isConnected)requestAnimationFrame(f)};g.setAttribute('transform',`translate(0,${CSB}) scale(1,0)`);requestAnimationFrame(f);
   $('csb').insertAdjacentHTML('beforeend',csName(L))};
  dragKit(svg,{onDrop:(d,x,y,g)=>{const c=+d.slice(1),onSpot=near(x,y,sx,sy,40);
   if(onSpot&&c===ci){done[k]=1;$('gl').innerHTML='';$('bl').innerHTML=relLayers(done,k);rise();SFX.good();svg.querySelectorAll('[data-drag]').forEach(t=>{t.dataset.lock=1;delete t.dataset.hint});factLine('fb',fact).then(()=>{i++;later(draw,500)});return false}
   miss++;mist++;SFX.bad();missOf(RBNAME[k]);oops('fb',miss>=2?LOOK:onSpot?RBWRONG(c):RBPUT);
   if(miss>=2){const t=svg.querySelector(`[data-drag="t${ci}"]`);t.dataset.hint=1;$('gl').innerHTML=glowRing(-31,209+ci*44,24)+glowRing(sx,sy,22,'#7c3aed')}return false}});
  mission(i,list.length,say)};
 draw()}

/* ===== 5b. landmark trip: fly the plane to each landmark's governorate, then the camera flies in ===== */
const LTSAY=L=>`سَافِرْ بِالطَّائِرَةِ إِلَى الْمُحَافَظَةِ الَّتِي فِيهَا ${L[1]}.`;
const LTLAND='اهْبِطْ بِالطَّائِرَةِ عَلَى إِحْدَى مُحَافَظَاتِ مِصْرَ.';
const LTPT={zoser:[31.22,29.87],karnak:[32.66,25.72],cath:[33.97,28.56],roman:[29.9,31.19],azhar:[31.26,30.05],tower:[31.22,30.05]};
const planeG=()=>`<g class="pl"><path d="M0 -20 Q4 -16 4 -6 L22 4 V9 L4 4 V14 L10 19 V23 L0 20 L-10 23 V19 L-4 14 V4 L-22 9 V4 L-4 -6 Q-4 -16 0 -20Z" fill="#fff" stroke="#1e3a8a" stroke-width="2.5"/></g>`;
const LTVB=[-140,0,746,545];
function landtrip(id){const list=shuffle(LANDM.slice());let i=0,mist=0;const seen=[];let px=-70,py=300;
 const icons=()=>seen.map(L=>{const [x,y]=XY(...LTPT[L[0]]),dx=L[0]==='tower'?14:L[0]==='azhar'?-14:0;return `<g transform="translate(${x+dx},${y})" pointer-events="none"><circle r="13" fill="#fff" stroke="#7c3aed" stroke-width="2.5"/><g transform="translate(0,-6) scale(.4)">${L[3]}</g></g>`}).join('');
 const draw=()=>{if(i>=list.length)return endAsk(id,'لِمَاذَا تُعَدُّ الْمَعَالِمُ التَّارِيخِيَّةُ ثَرْوَةً قَوْمِيَّةً؟',['تُعَلِّمُنَا تَارِيخَ أَجْدَادِنَا، وَتُوَفِّرُ وَظَائِفَ مِنَ السِّيَاحَةِ','لِأَنَّهَا مَبَانٍ حَدِيثَةٌ','لِأَنَّنَا نَأْخُذُ مِنْهَا قِطَعًا','لِأَنَّهَا تُوجَدُ فِي الْقَاهِرَةِ فَقَطْ'],mist,[1,3],'زُرْتَ كُلَّ الْمَعَالِمِ عَلَى الْخَرِيطَةِ! 📍');
  const L=list[i];let miss=0;
  const port=`<rect x="-132" y="250" width="120" height="100" rx="16" fill="#fff" stroke="#1e3a8a" stroke-width="3"/>${kPill(-72,272,'الْمَطَارُ','#1e3a8a','#dbeafe',13)}`;
  const svg=labWrap(id,egyMap({fill:k=>seen.some(s=>s[2]===k)?'#ddd6fe':'#f4e7c8',labels:LAB_FAR,lpos:LPOSA,fs:12,extra:`${port}${icons()}<g id="cam"></g><g id="gl"></g><g data-drag="pl" data-x="${px}" data-y="${py}">${planeG()}</g>`}).replace(/viewBox="[^"]*"/,`viewBox="${LTVB.join(' ')}"`));
  let [lx,ly]=XY(...LTPT[L[0]]);if(!inGov(L[2],lx,ly))[lx,ly]=EGM.gov[L[2]].c;svg.dataset.solto=`${lx},${ly}`;
  const kit=dragKit(svg,{onMove:(d,x,y,g)=>{const a=Math.atan2(y-py,x-px)*180/Math.PI+90;g.querySelector('.pl').setAttribute('transform',`rotate(${a.toFixed(0)})`)},onDrop:(d,x,y,g)=>{const gk=Object.keys(EGM.gov).find(q=>inGov(q,x,y));
   if(gk===L[2]){kit.place(g,lx,ly);svg.querySelectorAll('.glow').forEach(e=>e.classList.remove('glow'));SFX.good();px=lx;py=ly;seen.push(L);
    const pg=svg.querySelector(`.gv[data-g="${L[2]}"]`);pg&&pg.setAttribute('fill','#ddd6fe');
    const v1=[lx-75,ly-58,150,116],zoom=(a,b,cb)=>{const t1=performance.now(),f=t=>{const q=Math.min(1,(t-t1)/900),e=q<.5?2*q*q:1-Math.pow(-2*q+2,2)/2;svg.setAttribute('viewBox',a.map((v,n)=>(v+(b[n]-v)*e).toFixed(1)).join(' '));if(q<1&&svg.isConnected)requestAnimationFrame(f);else if(svg.isConnected)cb()};requestAnimationFrame(f)};
    later(()=>{g.style.display='none';zoom(LTVB,v1,()=>{$('cam').innerHTML=`<g class="pop" pointer-events="none"><rect x="${lx-54}" y="${ly-46}" width="108" height="86" rx="10" fill="#fff" stroke="#7c3aed" stroke-width="2"/><g transform="translate(${lx},${ly+2}) scale(.75)">${L[3]}</g>${kPill(lx,ly+30,L[1],'#4c1d95','#ede9fe',7)}</g>`;
     factLine('fb',L[4]).then(()=>{$('cam').innerHTML='';zoom(v1,LTVB,()=>{i++;later(draw,300)})})})},500);
    return true}
   miss++;mist++;SFX.bad();missOf(L[1]);oops('fb',gk?tryAgainGov(gk):LTLAND);if(miss>=2)glowGov(L[2]);return false}});
  mission(i,list.length,LTSAY(L))};
 draw()}

/* ===== 6b. city scenes: drag each city into the scene of its type ===== */
const CSSAY=c=>`أَيْنَ تُوجَدُ مَدِينَةُ ${c[3]}؟ اسْحَبْهَا إِلَى الْمَشْهَدِ الْمُنَاسِبِ.`;
const CSWRONG='انْظُرْ إِلَى مَكَانِ الْمَدِينَةِ عَلَى الْخَرِيطَةِ، ثُمَّ حَاوِلْ مَرَّةً أُخْرَى!',CSPUT='ضَعِ الْمَدِينَةَ دَاخِلَ أَحَدِ الْمَشَاهِدِ.';
const CSEND=c=>`مَا نَوْعُ مَدِينَةِ ${c[3]}؟`;
const CSX=[482,324,166,8],CSY=262,CSW=150,CSH=196;
function sceneP(t,x,y){const W=CSW,H=CSH,id='sc'+t;let s='';
 const sky=`<defs><linearGradient id="${id}s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7dd3fc"/><stop offset="1" stop-color="#e0f2fe"/></linearGradient></defs><rect width="${W}" height="${H}" fill="url(#${id}s)"/><circle cx="${t===2?34:118}" cy="30" r="13" fill="#fde047"><animate attributeName="r" values="12;14;12" dur="3s" repeatCount="indefinite"/></circle>`;
 const palm=(px,py,k=1)=>`<g transform="translate(${px},${py}) scale(${k})"><path d="M0 0 Q-3 -22 2 -42" stroke="#7c4a1e" stroke-width="4" fill="none"/>${[-60,-20,20,60,100].map(a=>`<path d="M2 -42 q${18*Math.cos(a*Math.PI/180)} ${-10+18*Math.sin(a*Math.PI/180)*.4} ${30*Math.cos(a*Math.PI/180)} ${8}" stroke="#15803d" stroke-width="4" fill="none" stroke-linecap="round"/>`).join('')}</g>`;
 if(t===0)s=`${sky}<rect y="70" width="${W}" height="40" fill="#65a30d"/><rect y="104" width="${W}" height="40" fill="#2563eb"/><path d="M0 116 q10 -4 20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0" stroke="#93c5fd" stroke-width="2" fill="none"><animateTransform attributeName="transform" type="translate" values="0 0;-20 0;0 0" dur="3s" repeatCount="indefinite"/></path><g><animateTransform attributeName="transform" type="translate" values="-30 0;${W+10} 0" dur="9s" repeatCount="indefinite"/><path d="M-12 122 H12 L8 128 H-8Z" fill="#92400e"/><path d="M0 122 V96 L14 120Z" fill="#fff"/></g><rect y="144" width="${W}" height="${H-144}" fill="#4d7c0f"/>${palm(26,100)}${palm(124,98,.9)}${[30,60,90].map(hx=>`<rect x="${hx}" y="160" width="22" height="20" fill="#fde7c5" stroke="#a16207"/>`).join('')}`;
 if(t===1)s=`${sky}<rect y="70" width="${W}" height="70" fill="#0ea5e9"/>${[86,104,122].map((wy,n)=>`<path d="M0 ${wy} q10 -5 20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0" stroke="#e0f2fe" stroke-width="2" fill="none"><animateTransform attributeName="transform" type="translate" values="0 0;${n%2?-20:20} 0;0 0" dur="${2.5+n*.4}s" repeatCount="indefinite"/></path>`).join('')}<path d="M0 140 Q40 132 80 140 T${W} 138 V${H} H0Z" fill="#fde68a"/><g transform="translate(108,138)"><rect x="-18" y="-30" width="36" height="30" fill="#e7d3a8" stroke="#a16207"/><rect x="-7" y="-44" width="14" height="14" fill="#e7d3a8" stroke="#a16207"/>${[-14,-4,6].map(bx=>`<rect x="${bx}" y="-36" width="6" height="6" fill="#e7d3a8" stroke="#a16207"/>`).join('')}</g><g><animateTransform attributeName="transform" type="translate" values="0 0;-70 0;0 0" dur="10s" repeatCount="indefinite"/><path d="M70 100 H92 L88 106 H74Z" fill="#fff"/><path d="M80 100 V82 L92 98Z" fill="#f87171"/></g>${[20,44].map(ux=>`<g transform="translate(${ux},165)"><path d="M0 0 V-16" stroke="#57534e" stroke-width="2"/><path d="M-12 -14 Q0 -26 12 -14Z" fill="#f43f5e"/></g>`).join('')}`;
 if(t===2)s=`${sky}<path d="M0 110 L20 62 L42 90 L62 50 L84 100 L96 110Z" fill="#b45309" stroke="#78350f"/><rect y="110" width="${W}" height="${H-110}" fill="#14b8a6"/><rect y="104" width="${W}" height="10" fill="#fde68a"/>${[134,154].map((wy,n)=>`<path d="M0 ${wy} q10 -5 20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0" stroke="#ccfbf1" stroke-width="2" fill="none"><animateTransform attributeName="transform" type="translate" values="0 0;${n?20:-20} 0;0 0" dur="${3+n}s" repeatCount="indefinite"/></path>`).join('')}${[[30,186,'#f472b6'],[60,190,'#fb923c'],[100,186,'#a78bfa']].map(([cx,cy,c])=>`<path d="M${cx} ${cy} q-6 -14 0 -20 q6 6 0 20 q8 -10 14 -8" stroke="${c}" stroke-width="4" fill="none"/>`).join('')}<g><animateTransform attributeName="transform" type="translate" values="0 0;10 -2;0 0" dur="2.6s" repeatCount="indefinite"/><circle cx="118" cy="172" r="5" fill="#fbbf24"/><path d="M113 172 L104 167 V177Z" fill="#fbbf24"/></g><g transform="translate(110,118)"><path d="M-16 0 H16 L12 7 H-12Z" fill="#fff" stroke="#334155"/><rect x="-6" y="-8" width="12" height="8" fill="#e2e8f0" stroke="#334155"/></g>`;
 if(t===3)s=`${sky}<path d="M0 96 Q40 80 80 96 T${W} 92 V${H} H0Z" fill="#fcd34d"/><path d="M0 130 Q50 110 100 132 T${W} 126 V${H} H0Z" fill="#f59e0b"/><path d="M0 168 Q50 150 100 170 T${W} 160 V${H} H0Z" fill="#d97706"/><ellipse cx="44" cy="136" rx="22" ry="6" fill="#38bdf8"/>${palm(30,132,.8)}${palm(58,134,.7)}<g><animateTransform attributeName="transform" type="translate" values="${W} 0;-40 0" dur="12s" repeatCount="indefinite"/><g transform="translate(0,118)"><path d="M0 0 q4 -14 14 -12 q4 -10 12 -4 q6 -8 10 2 l4 -2 l2 6 l-6 2 v14 h-3 v-12 h-14 v12 h-3 v-12 h-10 v12 h-3Z" fill="#a16207"/></g></g>`;
 return `<g transform="translate(${x},${y})" pointer-events="none"><clipPath id="${id}c"><rect width="${W}" height="${H}" rx="14"/></clipPath><g clip-path="url(#${id}c)">${s}</g><rect width="${W}" height="${H}" rx="14" fill="none" stroke="${CTC[t]}" stroke-width="5"/>${kPill(W/2,H+20,CTN[t],'#fff',CTC[t],12)}</g>`}
function citysort(id){const by=t=>shuffle(CLAB.filter(c=>c[4]===t));const list=shuffle([by(0)[0],by(1)[0],by(2)[0],by(3)[0],...shuffle(CLAB)].filter((c,k,a)=>a.indexOf(c)===k).slice(0,6));const rest=CLAB.filter(c=>!list.includes(c));const fin=shuffle(rest.length?rest:CLAB)[0];
 let m=0,mist=0;const placed=[[],[],[],[]];const why=c=>SORTS.s5.items.find(it=>it[0]===c[1])[3];
 const draw=()=>{if(m>=list.length)return endAsk(id,CSEND(fin),[CTYPES[fin[4]],...CTYPES.filter((_,k)=>k!==fin[4])],mist,[1,4],'صَنَّفْتَ الْمُدُنَ حَسَبَ أَنْوَاعِهَا! 🏙️');
  const c=list[m],t=c[4];let miss=0;const [cx,cy]=ACITY[c[0]];
  const mini=egyMap({fill:()=>'#f4e7c8',seas:false,extra:`<circle cx="${cx}" cy="${cy}" r="26" fill="#ef4444" opacity=".25"><animate attributeName="r" values="16;34;16" dur="1.6s" repeatCount="indefinite"/></circle><circle cx="${cx}" cy="${cy}" r="11" fill="#ef4444" stroke="#fff" stroke-width="4"/>`}).replace(/^<svg [^>]*>/,`<svg x="182" y="6" width="276" height="244" viewBox="-6 -6 ${EGM.W+12} ${EGM.H+12}" preserveAspectRatio="xMidYMid meet">`);
  const sc=[0,1,2,3].map(k=>sceneP(k,CSX[k],CSY)).join('')+[0,1,2,3].map(k=>placed[k].map((p,n)=>kPill(CSX[k]+CSW/2,CSY+CSH-18-n*24,p,'#1e293b','#ffffffee',11)).join('')).join('');
  const svg=labWrap(id,`<svg viewBox="0 0 640 486" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:auto;display:block;direction:ltr"><rect x="180" y="4" width="280" height="248" rx="14" fill="#a9d8f5" stroke="#fff" stroke-width="4"/>${mini}${sc}<g id="gl"></g><g data-drag="city" data-x="552" data-y="128"><rect x="-84" y="-26" width="168" height="52" rx="26" fill="#fff" stroke="#ef4444" stroke-width="4"/><circle cx="-66" cy="0" r="8" fill="#ef4444"/><text x="10" y="8" text-anchor="middle" font-size="18" font-weight="800" fill="#1e293b" style="${AF}">${c[2]}</text></g></svg>`,760);
  svg.dataset.solto=`${CSX[t]+CSW/2},${CSY+CSH/2}`;
  const inP=(x,y)=>[0,1,2,3].find(k=>x>=CSX[k]-6&&x<=CSX[k]+CSW+6&&y>=CSY-10&&y<=CSY+CSH+28);
  dragKit(svg,{onDrop:(d,x,y,g)=>{const k=inP(x,y);
   if(k===t){placed[t].push(c[2]);$('gl').innerHTML='';SFX.good();g.dataset.lock=1;g.style.display='none';$('gl').insertAdjacentHTML('beforeend',kPill(CSX[t]+CSW/2,CSY+CSH-18-(placed[t].length-1)*24,c[2],'#1e293b','#ffffffee',11));factLine('fb',why(c)).then(()=>{m++;later(draw,400)});return true}
   miss++;mist++;SFX.bad();missOf(c[2]);oops('fb',k==null?CSPUT:miss>=2?LOOK:CSWRONG);if(miss>=2)$('gl').innerHTML=glowRing(CSX[t]+CSW/2,CSY+CSH/2,44);return false}});
  mission(m,list.length,CSSAY(c))};
 draw()}

/* every new spoken lab line, for the recording list */
const LABSAY=()=>[...PZL.flatMap(k=>[PZSAY(k),PZFIX(k)]),'أَيُّ هَذِهِ الْمُحَافَظَاتِ مِنْ مُحَافَظَاتِ الْحُدُودِ الصَّحْرَاوِيَّةِ؟',
 ...BTRIP.flatMap(([k,p])=>[BTSAY(k),BTFIX(k,p)]),BTEARLY,BTPAST,'أَيُّ مُحَافَظَةٍ تَقَعُ جَنُوبَ مُحَافَظَةِ سُوهَاجَ مُبَاشَرَةً؟',
 ...CMPR.flatMap(([d,b,a])=>[CMPSAY(b),CARSAY(a),`أَحْسَنْتَ! ${govName(a)} تَقَعُ ${DIRW[d]} ${GEN[b]}.`]),...Object.keys(CDIR).map(CWRONG),'فِي أَيِّ اتِّجَاهٍ تَقَعُ مُحَافَظَةُ مَطْرُوحَ مِنْ مُحَافَظَةِ الْإِسْكَنْدَرِيَّةِ؟',...Object.keys(EGM.gov).map(tryAgainGov),
 ...RBL.flatMap(r=>[r[4],r[5]]),...RLC.map((_,c)=>RBWRONG(c)),RBPUT,'تَدُلُّ الْأَلْوَانُ عَلَى خَرِيطَةِ التَّضَارِيسِ عَلَى ...',
 ...LANDM.flatMap(L=>[LTSAY(L),L[4]]),LTLAND,'لِمَاذَا تُعَدُّ الْمَعَالِمُ التَّارِيخِيَّةُ ثَرْوَةً قَوْمِيَّةً؟',
 ...CLAB.flatMap(c=>[CSSAY(c),CSEND(c)]),CSWRONG,CSPUT,LOOK,NOTHERE];

Object.assign(ACTS,{find1,find2:puzzle,nbtap:boat,nbdir:compass,relmap:relbuild,landmap:landtrip,citymap:citysort,blank});
