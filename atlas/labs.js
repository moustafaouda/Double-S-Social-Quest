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
function find1(id){findGov(id,[...govIn('q'),...govIn('h')],8,false,'إِلَى أَيِّ مَجْمُوعَةٍ تَنْتَمِي مُحَافَظَةُ الْوَادِي الْجَدِيدِ؟',['الْحُدُودُ الصَّحْرَاوِيَّةُ','الْوَجْهُ الْقِبْلِيُّ','الْوَجْهُ الْبَحْرِيُّ'],'وَجَدْتَ الْمُحَافَظَاتِ عَلَى الْخَرِيطَةِ! 🗺️')}
function find2(id){findGov(id,govIn('b'),7,true,'أَيْنَ تَقَعُ مُحَافَظَاتُ الْوَجْهِ الْبَحْرِيِّ؟',['فِي شَمَالِ مِصْرَ، حَوْلَ الدِّلْتَا','فِي جَنُوبِ مِصْرَ، عِنْدَ أَسْوَانَ','عَلَى أَطْرَافِ مِصْرَ، فِي الصَّحْرَاءِ'],'وَجَدْتَ مُحَافَظَاتِ الْوَجْهِ الْبَحْرِيِّ عَلَى الْخَرِيطَةِ! 🔍')}

/* ===== 2. neighbours: tap every governorate that touches the purple one ===== */
const NBT={ASN:['LX','BA','WAD'],AST:['MN','SHG','BA','WAD'],MT:['ALX','BH','GZ','WAD'],JS:['SIN','SUZ'],KN:['LX','SHG','BA','WAD'],SHG:['AST','KN','BA','WAD'],LX:['ASN','KN','BA','WAD']};
function nbtap(id){const bases=['ASN',...shuffle(Object.keys(NBT).filter(k=>k!=='ASN')).slice(0,3)];let r=0,mist=0;
 const draw=()=>{if(r>=bases.length)return askBtns('fb','مَا الدَّوْلَةُ الَّتِي تَقَعُ جَنُوبَ مُحَافَظَةِ أَسْوَانَ؟',['السُّودَانُ','لِيبْيَا','فِلَسْطِينُ'],f=>finish(id,mist<=2&&f?3:mist<=6?2:1,'عَرَفْتَ جِيرَانَ الْمُحَافَظَاتِ عَلَى الْخَرِيطَةِ! 🏘️'));
  const b=bases[r],T=NBT[b],got={};let miss=0;
  $('act').innerHTML=head(id)+`<div class="card pop"><div id="msn"></div><div class="row" style="justify-content:flex-start"><span id="left" style="font-weight:800;font-size:22px"></span></div><div class="lab" id="lab" style="max-width:740px;margin:auto">${egyMap({fill:k=>k===b?'#a855f7':'#f4e7c8',labels:[b]})}</div><div id="fb"></div></div>`;
  const left=()=>T.filter(k=>!got[k]).length;const show=()=>$('left').textContent=`🏘️ بَقِيَ ${ad(left())}`;show();
  mission(r,bases.length,`اضْغَطْ عَلَى كُلِّ مُحَافَظَةٍ تُجَاوِرُ مُحَافَظَةَ ${GEN[b]}.`);
  $('lab').querySelectorAll('.gv').forEach(p=>{p.style.cursor='pointer';p.onclick=()=>{const g=p.dataset.g;if(g===b||got[g])return;
   if(T.includes(g)){got[g]=1;p.setAttribute('fill','#86efac');p.classList.remove('glow');SFX.good();miss=0;show();
    if(!left()){$('lab').querySelectorAll('.gv').forEach(x=>x.onclick=null);hush();factLine('fb',`أَحْسَنْتَ! وَجَدْتَ كُلَّ جِيرَانِ مُحَافَظَةِ ${GEN[b]}.`).then(()=>{r++;later(draw,400)})}else speak(govName(g))}
   else{miss++;mist++;SFX.bad();missOf(govName(b));oops('fb',tryAgainGov(g));if(miss>=2)T.filter(k=>!got[k]).forEach(glowGov)}}})};
 draw()}

/* ===== 3. directions: which governorate is north / south / east / west of the purple one ===== */
const DIRW={n:'شَمَالَ',s:'جَنُوبَ',e:'شَرْقَ',w:'غَرْبَ'};
const NBD=[['s','MN','AST'],['n','AST','MN'],['s','AST','SHG'],['s','LX','ASN'],['n','LX','KN'],['w','AST','WAD'],['e','AST','BA'],['s','SIN','JS'],['w','ALX','MT'],['s','BNS','MN'],['s','KFS','GH',1],['n','GH','KFS',1]];
function nbdir(id){const list=shuffle(NBD.slice()).slice(0,6);let i=0,mist=0;
 const draw=()=>{if(i>=list.length)return askBtns('fb','فِي أَيِّ اتِّجَاهٍ تَقَعُ مُحَافَظَةُ أَسْوَانَ مِنْ مِصْرَ؟',['فِي أَقْصَى الْجَنُوبِ','فِي أَقْصَى الشَّمَالِ','فِي أَقْصَى الْغَرْبِ'],f=>finish(id,mist<=1&&f?3:mist<=4?2:1,'عَرَفْتَ الِاتِّجَاهَاتِ بَيْنَ الْمُحَافَظَاتِ! 🧭'));
  const [d,b,a,zoom]=list[i];let miss=0;
  $('act').innerHTML=head(id)+`<div class="card pop"><div id="msn"></div>${zoom?'<div style="font-weight:700;color:#7c3aed">🔍 الْخَرِيطَةُ مُكَبَّرَةٌ عَلَى شَمَالِ مِصْرَ</div>':''}<div class="lab" id="lab" style="max-width:740px;margin:auto">${egyMap({fill:k=>k===b?'#a855f7':'#f4e7c8',labels:[b],vb:zoom?ZOOMN:null,extra:zoom?aRose(392,128,.3):aRose(540,468,.8)})}</div><div id="fb"></div></div>`;
  mission(i,list.length,`اضْغَطْ عَلَى الْمُحَافَظَةِ الَّتِي تَقَعُ ${DIRW[d]} مُحَافَظَةِ ${GEN[b]}.`);
  $('lab').querySelectorAll('.gv').forEach(p=>{p.style.cursor='pointer';p.onclick=()=>{const g=p.dataset.g;if(g===b)return;
   if(g===a){$('lab').querySelectorAll('.gv').forEach(x=>x.onclick=null);p.setAttribute('fill','#86efac');SFX.good();factLine('fb',`أَحْسَنْتَ! ${govName(a)} تَقَعُ ${DIRW[d]} ${GEN[b]}.`).then(()=>{i++;later(draw,400)})}
   else{miss++;mist++;SFX.bad();missOf(govName(a));oops('fb',tryAgainGov(g));if(miss>=2)glowGov(a)}}})};
 draw()}

/* ===== 4. relief map: drag each landform to its place ===== */
const RELP=[[34,28.55,'جَبَلُ سَانْتْ كَاتْرِينَ','جَبَلُ سَانْتْ كَاتْرِينَ فِي جَنُوبِ سَيْنَاءَ، أَعْلَى قِمَّةٍ فِي مِصْرَ.'],[33.5,26.8,'جِبَالُ الْبَحْرِ الْأَحْمَرِ','جِبَالُ الْبَحْرِ الْأَحْمَرِ فِي الصَّحْرَاءِ الشَّرْقِيَّةِ.'],[36.35,22.2,'جَبَلُ عَلْبَةَ','جَبَلُ عَلْبَةَ فِي أَقْصَى جَنُوبِ شَرْقِ مِصْرَ.'],[25.8,23.4,'هَضَبَةُ الْجِلْفِ الْكَبِيرِ','هَضَبَةُ الْجِلْفِ الْكَبِيرِ فِي جَنُوبِ غَرْبِ مِصْرَ.'],[30.7,29.35,'مُنْخَفَضُ الْفَيُّومِ','الْمُنْخَفَضُ: أَرْضٌ مُنْخَفِضَةٌ عَمَّا حَوْلَهَا، مِثْلُ الْفَيُّومِ.'],[31.32,30.02,'تِلَالُ الْمُقَطَّمِ','التَّلُّ: قِمَّتُهُ أَقَلُّ مِنْ أَلْفِ مِتْرٍ، مِثْلُ تِلَالِ الْمُقَطَّمِ.']];
function relmap(id){const RP=RELP;
 const list=[RP[0],...shuffle(RP.slice(1))];let i=0,mist=0;
 $('act').innerHTML=head(id)+`<div class="card pop"><div id="msn"></div><div class="lab" id="lab" style="max-width:760px;margin:auto">${atlasRelief({legend:false,extra:'<g id="ok"></g><g id="gl"></g><g id="tray"></g>'})}</div><div id="fb"></div></div>`;const svg=$('lab').querySelector('svg');
 const one=()=>{if(i>=list.length)return askBtns('fb','فِي أَيِّ مُحَافَظَةٍ يَقَعُ جَبَلُ سَانْتْ كَاتْرِينَ؟',['جَنُوبُ سَيْنَاءَ','شَمَالُ سَيْنَاءَ','الْبَحْرُ الْأَحْمَرُ'],f=>finish(id,mist<=1&&f?3:mist<=4?2:1,'وَضَعْتَ كُلَّ مَعْلَمٍ فِي مَكَانِهِ عَلَى خَرِيطَةِ التَّضَارِيسِ! 🗺️'));
  const [lo,la,n,fact]=list[i];const [tx,ty]=XY(lo,la);let m=0;mission(i,list.length,`اسْحَبْ «${n}» إِلَى مَكَانِهِ عَلَى الْخَرِيطَةِ.`);$('tray').innerHTML=`<g data-drag="p" data-x="110" data-y="500">${kPill(0,0,n,'#fff','#7c3aed',16)}<circle r="6" fill="#facc15" stroke="#fff" stroke-width="2"/></g>`;$('gl').innerHTML='';
  dragKit(svg,{onDrop:(d,x,y,g)=>{if(!near(x,y,tx,ty,40)){SFX.bad();mist++;m++;missOf(n);oops('fb',m>=2?'انْظُرْ إِلَى الْمَكَانِ الْمُضِيءِ.':'لَيْسَ هُنَا. حَاوِلْ مَرَّةً أُخْرَى!');if(m>=2)$('gl').innerHTML=glowRing(tx,ty,30,'#f43f5e');return false}
   g.remove();$('gl').innerHTML='';$('ok').insertAdjacentHTML('beforeend',`<g class="pop"><circle cx="${tx}" cy="${ty}" r="7" fill="#7c3aed" stroke="#fff" stroke-width="2"/>${kPill(tx,ty-16,n,'#fff','#7c3aed',12)}</g>`);SFX.good();factLine('fb',fact).then(()=>{i++;later(one,300)});return true}})};
 one()}

/* ===== 5. landmarks map: drag each landmark onto its governorate ===== */
const LANDM=[['zoser','هَرَمُ زُوسَرَ الْمُدَرَّجُ','GZ',stepPyr(0,26,.28),'هَرَمُ زُوسَرَ الْمُدَرَّجُ فِي سَقَّارَةَ بِمُحَافَظَةِ الْجِيزَةِ: أَوَّلُ بِنَاءٍ حَجَرِيٍّ ضَخْمٍ فِي التَّارِيخِ.'],['karnak','مَعَابِدُ الْكَرْنَكِ','LX',karnak(0,24,.2),'مَعَابِدُ الْكَرْنَكِ فِي الْأُقْصُرِ: مِنْ أَعْظَمِ مَعَالِمِ الْحَضَارَةِ الْمِصْرِيَّةِ الْقَدِيمَةِ.'],['cath','دَيْرُ سَانْتْ كَاتْرِينَ','JS',monastery(0,26,.26),'دَيْرُ سَانْتْ كَاتْرِينَ فِي جَنُوبِ سَيْنَاءَ: مِنْ أَقْدَمِ الْأَدْيِرَةِ فِي الْعَالَمِ.'],['roman','الْمَسْرَحُ الرُّومَانِيُّ','ALX',theater(0,16,.2),'الْمَسْرَحُ الرُّومَانِيُّ فِي الْإِسْكَنْدَرِيَّةِ: يَعْكِسُ ازْدِهَارَ الْحَيَاةِ الثَّقَافِيَّةِ وَالْفَنِّيَّةِ قَدِيمًا.'],['azhar','الْجَامِعُ الْأَزْهَرُ','C',azhar(0,24,.2),'الْجَامِعُ الْأَزْهَرُ الشَّرِيفُ فِي الْقَاهِرَةِ: مِنْ أَهَمِّ الْمَسَاجِدِ فِي الْعَالَمِ الْإِسْلَامِيِّ.'],['tower','بُرْجُ الْقَاهِرَةِ','C',cTower(0,30,.2),'بُرْجُ الْقَاهِرَةِ عَلَى شَكْلِ زَهْرَةِ اللُّوتَسِ، بُنِيَ فِي عَهْدِ الرَّئِيسِ جَمَال عَبْدِ النَّاصِرِ.']];
function landmap(id){const M=LANDM;
 const list=shuffle(M.slice());let i=0,mist=0;const done={};
 const draw=()=>{if(i>=list.length)return askBtns('fb','لِمَاذَا تُعَدُّ الْمَعَالِمُ التَّارِيخِيَّةُ ثَرْوَةً قَوْمِيَّةً؟',['تُعَلِّمُنَا تَارِيخَ أَجْدَادِنَا، وَتُوَفِّرُ وَظَائِفَ مِنَ السِّيَاحَةِ','لِأَنَّهَا مَبَانٍ حَدِيثَةٌ','لِأَنَّنَا نَأْخُذُ مِنْهَا قِطَعًا'],f=>finish(id,mist<=1&&f?3:mist<=3?2:1,'وَضَعْتَ كُلَّ مَعْلَمٍ فِي مُحَافَظَتِهِ! 📍'));
  const L=list[i];let m=0;
  $('act').innerHTML=head(id)+`<div class="card pop"><div id="msn"></div><div class="lab" id="lab" style="max-width:760px;margin:auto">${egyMap({fill:k=>Object.values(done).includes(k)?'#c4b5fd':'#f4e7c8',labels:Object.values(done),extra:`${Object.entries(done).map(([kk,g])=>{const [x,y]=EGM.gov[g].c;return `<g transform="translate(${x},${y})" pointer-events="none">${M.find(q=>q[0]===kk)[3]}</g>`}).join('')}<g id="gl"></g><g id="tray"></g>`})}</div><div id="fb"></div></div>`;const svg=$('lab').querySelector('svg');
  mission(i,list.length,`اسْحَبْ «${L[1]}» إِلَى الْمُحَافَظَةِ الَّتِي يُوجَدُ فِيهَا.`);
  $('tray').innerHTML=`<g data-drag="${L[0]}" data-x="90" data-y="470"><rect x="-62" y="-52" width="124" height="104" rx="14" fill="#fff" stroke="#7c3aed" stroke-width="3"/><g transform="translate(0,-4)">${L[3]}</g>${kPill(0,40,L[1],'#fff','#7c3aed',11)}</g>`;
  dragKit(svg,{onDrop:(d,x,y,g)=>{const gk=govAt(svg,x,y);if(gk!==L[2]){SFX.bad();mist++;m++;missOf(L[1]);oops('fb',gk?tryAgainGov(gk):'ضَعِ الْمَعْلَمَ عَلَى إِحْدَى مُحَافَظَاتِ مِصْرَ.');if(m>=2)glowGov(L[2]);return false}
   g.remove();done[L[0]]=L[2];SFX.good();play('star',.4);factLine('fb',L[4]).then(()=>{i++;later(draw,400)});return true}})};
 draw()}

/* ===== 6. cities: put the pin on the city, then name its type ===== */
const CTYPES=['مَدِينَةٌ عَلَى ضِفَافِ نَهْرِ النِّيلِ','مَدِينَةٌ سَاحِلِيَّةٌ عَلَى الْبَحْرِ الْمُتَوَسِّطِ','مَدِينَةٌ سَاحِلِيَّةٌ عَلَى الْبَحْرِ الْأَحْمَرِ','مَدِينَةٌ صَحْرَاوِيَّةٌ'];
const CLAB=[['cairo','cCairo','الْقَاهِرَةُ','الْقَاهِرَةِ',0],['aswan','cAswan','أَسْوَانُ','أَسْوَانَ',0],['luxor','cLuxor','الْأَقْصُرُ','الْأَقْصُرِ',0],['assiut','cAssiut','أَسْيُوطُ','أَسْيُوطَ',0],['alex','cAlex','الْإِسْكَنْدَرِيَّةُ','الْإِسْكَنْدَرِيَّةِ',1],['psaid','cPsaid','بُورْسَعِيدُ','بُورْسَعِيدَ',1],['matr','cMatr','مَرْسَى مَطْرُوحَ','مَرْسَى مَطْرُوحَ',1],['hurg','cHurg','الْغَرْدَقَةُ','الْغَرْدَقَةِ',2],['sharm','cSharm','شَرْمُ الشَّيْخِ','شَرْمِ الشَّيْخِ',2],['kharga','cKharga','الْخَارِجَةُ','الْخَارِجَةِ',3],['siwa','cSiwa','سِيوَةُ','سِيوَةَ',3],['dakh','cDakh','الدَّاخِلَةُ','الدَّاخِلَةِ',3]];
function citymap(id){const by=t=>shuffle(CLAB.filter(c=>c[4]===t));const list=shuffle([by(0)[0],by(1)[0],by(2)[0],by(3)[0],...shuffle(CLAB).filter(c=>c)].filter((c,k,a)=>a.indexOf(c)===k).slice(0,6));let m=0,mist=0;const done=[];
 const why=c=>SORTS.s5.items.find(it=>it[0]===c[1])[3];
 const draw=()=>{if(m>=list.length)return finish(id,mist<=1?3:mist<=4?2:1,'وَضَعْتَ الْمُدُنَ عَلَى الْخَرِيطَةِ، وَعَرَفْتَ أَنْوَاعَهَا! 🗺️');
  const c=list[m],[tx,ty]=ACITY[c[0]];let miss=0;
  const pins=done.map(d=>{const [x,y]=ACITY[d[0]];return `<circle cx="${x}" cy="${y}" r="7" fill="${CTC[d[4]]}" stroke="#fff" stroke-width="2"/>${kPill(x,y-16,d[2],'#fff','#334155',11)}`}).join('');
  const extra=`${pins}<g id="gl"></g><rect x="12" y="450" width="190" height="84" rx="16" fill="#fff" stroke="#f59e0b" stroke-width="3"/><text x="107" y="470" text-anchor="middle" font-size="14" font-weight="800" fill="#92400e" style="font-family:'Baloo Bhaijaan 2'">اسْحَبِ الدَّبُّوسَ</text><g data-drag="pin" data-x="107" data-y="505"><path d="M0 0 C-14 -16 -16 -30 0 -34 C16 -30 14 -16 0 0Z" fill="#ef4444" stroke="#7f1d1d" stroke-width="2" transform="translate(0,12)"/><circle cx="0" cy="-10" r="6" fill="#fff"/><text x="0" y="24" text-anchor="middle" font-size="14" font-weight="800" style="font-family:'Baloo Bhaijaan 2'">${c[2]}</text></g>`;
  $('act').innerHTML=head(id)+`<div class="card pop"><div id="msn"></div><div class="lab" id="lab" style="max-width:720px;margin:auto">${egyMap({fill:()=> '#f4e7c8',extra})}</div><div id="fb"></div></div>`;
  const svg=$('lab').querySelector('svg');
  const kit=dragKit(svg,{onDrop:(d,x,y,g)=>{if(near(x,y+12,tx,ty,30)){kit.place(g,tx,ty-12);$('gl').innerHTML='';SFX.good();done.push(c);const opts=[CTYPES[c[4]],...CTYPES.filter((_,k)=>k!==c[4])];askBtns('fb',`أَحْسَنْتَ! وَمَا نَوْعُ مَدِينَةِ ${c[3]}؟`,opts,f=>{if(!f)mist++;factLine('fb',why(c)).then(()=>{m++;later(draw,400)})});return true}
   miss++;mist++;SFX.bad();missOf(c[2]);if(miss>=2){$('gl').innerHTML=glowRing(tx,ty,22);oops('fb','ضَعِ الدَّبُّوسَ دَاخِلَ الدَّائِرَةِ الْمُضِيئَةِ.')}else oops('fb','لَيْسَ هُنَا. حَاوِلْ مَرَّةً أُخْرَى!');return false}});
  mission(m,list.length,`ضَعْ مَدِينَةَ ${c[3]} عَلَى الْخَرِيطَةِ.`)};
 draw()}

/* ===== 7. blank map: tap the number that points to the place ===== */
const BLANKB={
 gov:{map:()=>egyMap({seas:false,extra:exDefs+exMark('١',132,125)+exMark('٢',381,448)+exMark('٣',437,175)+exMark('٤',215,40,255,66)+exMark('٥',423,352)+exMark('٦',317,248)+'<g id="hits"></g><g id="gl"></g>'}),
  pts:[[132,125],[381,448],[437,175],[215,40],[423,352],[317,248]],
  names:['مُحَافَظَةِ مَطْرُوحَ','مُحَافَظَةِ أَسْوَانَ','مُحَافَظَةِ جَنُوبِ سَيْنَاءَ','مُحَافَظَةِ الْإِسْكَنْدَرِيَّةِ','مُحَافَظَةِ الْبَحْرِ الْأَحْمَرِ','مُحَافَظَةِ أَسْيُوطَ']},
 city:{map:()=>egyMap({seas:false,extra:exDefs+[ACITY.alex,ACITY.aswan,ACITY.hurg,ACITY.kharga,ACITY.psaid,ACITY.siwa].map(p=>cDot(...p)).join('')+exMark('١',215,40,ACITY.alex[0]-4,ACITY.alex[1]-3)+exMark('٢',330,470,ACITY.aswan[0]-5,ACITY.aswan[1]+2)+exMark('٣',505,250,ACITY.hurg[0]+5,ACITY.hurg[1])+exMark('٤',230,300,ACITY.kharga[0]-5,ACITY.kharga[1]-2)+exMark('٥',420,30,ACITY.psaid[0]+4,ACITY.psaid[1]-3)+exMark('٦',60,180,ACITY.siwa[0]-5,ACITY.siwa[1])+'<g id="hits"></g><g id="gl"></g>'}),
  pts:[[215,40],[330,470],[505,250],[230,300],[420,30],[60,180]],
  names:['مَدِينَةِ الْإِسْكَنْدَرِيَّةِ','مَدِينَةِ أَسْوَانَ','مَدِينَةِ الْغَرْدَقَةِ','مَدِينَةِ الْخَارِجَةِ','مَدِينَةِ بُورْسَعِيدَ','مَدِينَةِ سِيوَةَ']}};
function blank(id){const pick=b=>shuffle([0,1,2,3,4,5]).slice(0,3).map(n=>[b,n]);const list=[...pick('gov'),...pick('city')];let i=0,mist=0;
 const draw=()=>{if(i>=list.length)return askBtns('fb','مَا الْخَرِيطَةُ الصَّمَّاءُ؟',['خَرِيطَةٌ بِلَا أَسْمَاءٍ، عَلَيْهَا أَرْقَامٌ','خَرِيطَةٌ عَلَيْهَا أَسْمَاءُ كُلِّ الْأَمَاكِنِ','خَرِيطَةٌ تُبَيِّنُ ارْتِفَاعَ الْأَرْضِ فَقَطْ'],f=>finish(id,mist<=1&&f?3:mist<=4?2:1,'قَرَأْتَ الْخَرِيطَةَ الصَّمَّاءَ بِنَجَاحٍ! 🔢'));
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

Object.assign(ACTS,{find1,find2,nbtap,nbdir,relmap,landmap,citymap,blank});
