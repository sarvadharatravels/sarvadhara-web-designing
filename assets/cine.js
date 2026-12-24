/* Sarvadhara Sai Web Designing - cinematic page (local preview only).
   One swipe / wheel / key / tap = one section, with a soft fade.
   The opening film starts by itself as soon as the page opens.
   Each film plays at natural speed with its own sound. */
(function(){
'use strict';
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const SECTIONS=[
 {key:'opening',   film:'opening', kind:'film'},
 {key:'studio',    film:'opening', kind:'studio'},
 {key:'contact',   film:'opening', kind:'panel'},
 {key:'services',  film:'opening', kind:'panel', menuOnly:true}
];
const FLOW=['opening','studio','contact'];
const stage=$('#stage'), B=document.body;
const vids={opening:$('#v-opening')};
function vid(k){
  if(vids[k]) return vids[k];
  const v=document.createElement('video');
  v.className='film'; v.muted=true; v.defaultMuted=true; v.playsInline=true;
  v.setAttribute('muted',''); v.setAttribute('playsinline',''); v.setAttribute('webkit-playsinline',''); v.setAttribute('disablepictureinpicture','');
  v.preload='auto'; v.dataset.key=k; v.poster='assets/film/'+k+'-first.jpg'; v.src='assets/film/'+k+'.mp4?v=1';
  v.addEventListener('ended',()=>onEnd(v));
  stage.appendChild(v); vids[k]=v; fitFilms(); return v;
}
vids.opening.addEventListener('ended',()=>onEnd(vids.opening));
['timeupdate','seeked','ended','play'].forEach(ev=>vids.opening.addEventListener(ev,()=>{ const o=vids.opening; document.body.classList.toggle('endcard', o.ended || o.currentTime>=23.6); }));
vids.opening.addEventListener('timeupdate',()=>{ const v=vids.opening; if(v.duration && v.currentTime>=v.duration-0.08) hopDash(); });
/* speed: start drawing the studio (its pictures and fonts) about 10 s before the film ends, so it is ready on arrival */
vids.opening.addEventListener('timeupdate',()=>{ const v=vids.opening; if(v.duration && v.currentTime>=Math.max(0,v.duration-10)) B.classList.add('studio-warm'); });
setTimeout(()=>B.classList.add('studio-warm'),25000); /* in case the film is stalled or blocked */

/* phone: moving, blurred copy of the opening film fills the space above and below it */
const obg=document.getElementById('v-opening-bg');
if(obg && obg.tagName==='VIDEO'){ obg.muted=true; obg.defaultMuted=true;
  const syncBg=(force)=>{ const o=vids.opening; if(!document.body.classList.contains('port')){ if(!obg.paused) obg.pause(); return; } if(force||Math.abs(obg.currentTime-o.currentTime)>0.18){ try{ obg.currentTime=o.currentTime; }catch(e){} } if(!o.paused && obg.paused){ restoreVid(obg); obg.play().catch(()=>{}); } if(o.paused && !obg.paused) obg.pause(); };
  ['play','playing','seeked','pause','ended','timeupdate'].forEach(ev=>vids.opening.addEventListener(ev,()=>syncBg(ev!=='timeupdate')));
  obg._sync=syncBg;
}
const otl=document.getElementById('v-opening-tl');
const syncOne=(el,force)=>{ if(!el||!el.classList.contains('on')) return; const o=vids.opening; if(force||Math.abs(el.currentTime-o.currentTime)>0.18){ try{ el.currentTime=o.currentTime; }catch(e){} } if(!o.paused && el.paused) el.play().catch(()=>{}); if(o.paused && !el.paused) el.pause(); };
if(otl){ otl.muted=true; otl.defaultMuted=true; otl._sync=(f)=>syncOne(otl,f);
  ['play','playing','seeked','pause','ended','timeupdate'].forEach(ev=>vids.opening.addEventListener(ev,()=>otl._sync(ev!=='timeupdate'))); }
/* phone opening layout: picture enlarged (sides cropped a little), captions + timeline kept full width below */
function layoutOpenPhone(on){ return; /* removed: phone shows the full film */
  const v=vids.opening, W=innerWidth, H=innerHeight;
  const clear=(el)=>{ if(!el) return; ['left','top','width','height','right','bottom','clipPath','transform'].forEach(k=>el.style[k]=''); };
  if(!on){ clear(v); if(otl){ otl.classList.remove('on'); otl.pause(); clear(otl);} return; }
  const s0=W/1280;                 // full-width scale
  const k=s0*1.55;                 // enlarged picture scale (about 65% of the width stays visible)
  const stripTop=530, stripBot=720; // captions + timeline in source px
  const stripH=(stripBot-stripTop)*s0;
  const stripBottomGap=40;
  const stripY=H-stripBottomGap-stripH;
  const picTop=78, picBot=stripY-6, picH=picBot-picTop;
  const srcTop=50, srcBot=530;
  // picture: place source rows srcTop..srcBot inside picTop..picBot, centred vertically if smaller
  const shownH=(srcBot-srcTop)*k;
  const yOff=picTop+Math.max(0,(picH-shownH)/2);
  v.style.left=(W/2-640*k)+'px'; v.style.top=(yOff-srcTop*k)+'px'; v.style.right='auto'; v.style.bottom='auto';
  v.style.width=(1280*k)+'px'; v.style.height=(720*k)+'px'; v.style.transform='none';
  v.style.clipPath=`inset(${srcTop*k}px ${Math.max(0,640*k-W/2)}px ${(720-srcBot)*k}px ${Math.max(0,640*k-W/2)}px)`;
  if(otl){ otl.classList.add('on');
    otl.style.left='0px'; otl.style.right='auto'; otl.style.width=W+'px'; otl.style.height=(720*s0)+'px';
    otl.style.top=(stripY-stripTop*s0)+'px'; otl.style.bottom='auto'; otl.style.transform='none';
    otl.style.clipPath=`inset(${stripTop*s0}px 0px ${(720-stripBot)*s0}px 0px)`;
    otl._sync(true); }
}
let cur=0, front=vids.opening, soundOn=false, started=false, lockUntil=0, busy=false, contactIntent=null;
const idx=k=>SECTIONS.findIndex(s=>s.key===k);
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- sound ---------- */
const sndBtn=$('#snd'), sndTxt=$('span',sndBtn);
function sndUI(){
  sndBtn.classList.toggle('off',started&&!soundOn);
  sndBtn.classList.toggle('wait',!started);
  sndBtn.setAttribute('aria-pressed',String(soundOn));
  sndTxt.textContent=!started?'Tap for sound':soundOn?'Sound on':'Sound off';
}
function fadeVol(v,to,ms,done){
  const from=v.volume, t0=performance.now(); const id=(v._fid=(v._fid||0)+1);
  (function tick(){ if(v._fid!==id) return; const p=Math.min(1,(performance.now()-t0)/ms); try{v.volume=from+(to-from)*p;}catch(e){}
    if(p<1) requestAnimationFrame(tick); else if(done) done(); })();
}
function applySound(v){
  if(!v) return;
  const want = soundOn && v===front && SECTIONS[cur].kind!=='studio';
  if(want){ if(v.muted){ v.volume=0; v.muted=false; v.removeAttribute('muted'); } fadeVol(v,v.ended?0:1,600); }
  else if(!v.muted){ fadeVol(v,0,350,()=>{ if(!(soundOn && v===front && SECTIONS[cur].kind!=='studio')) v.muted=true; }); }
}
function setSound(on){ soundOn=on; started=true; sndUI(); Object.values(vids).forEach(v=>{ if(v!==front && !v.muted) v.muted=true; }); applySound(front); }
sndBtn.addEventListener('click',e=>{ e.stopPropagation(); setSound(!(started&&soundOn)); });

/* ---------- films ---------- */
function fitFilms(){
  const port=innerWidth/innerHeight<0.85;
  document.body.classList.remove('open-letterbox');
  document.body.classList.toggle('port',port);
  const o=vids.opening;
  if(o) o.classList.add('fitcover');
  Object.values(vids).forEach(v=>v.classList.toggle('portrait',port && v.dataset.key!=='opening'));
  if(obg && obg._sync) obg._sync(true);
}
function restoreVid(v){ if(v && !v.getAttribute('src') && v.dataset.keep){ v.src=v.dataset.keep; const t=+v.dataset.t||0; if(t){ const set=()=>{ try{ v.currentTime=t; }catch(e){} }; if(v.readyState>=1) set(); else v.addEventListener('loadedmetadata',set,{once:true}); } } }
function play(v){ restoreVid(v); if(v.playbackRate!==1) v.playbackRate=1; const p=v.play(); if(p&&p.catch) p.catch(()=>{ if(!v.muted){ v.muted=true; soundOn=false; sndUI(); } v.play().catch(()=>{}); }); }
function filmTo(k,restart){
  const v=vid(k), old=front;
  if(v===old && !restart){ applySound(v); return; }
  if(restart){ try{ v.currentTime=0; }catch(e){} if(v.dataset.key==='opening') hopped=false; }
  if(v!==old){
    v.classList.add('snap'); v.classList.add('show'); void v.offsetWidth; v.classList.remove('snap');
    old.classList.add('snap'); old.classList.remove('show'); void old.offsetWidth; old.classList.remove('snap');
    if(!old.muted) fadeVol(old,0,250,()=>{ old.muted=true; old.pause(); }); else setTimeout(()=>{ if(old!==front) old.pause(); },300);
  }
  front=v;
  if(SECTIONS[cur].kind==='studio'){ setTimeout(()=>{ if(SECTIONS[cur].kind==='studio') v.pause(); },200); }
  else play(v);
  applySound(v);
}
let hopped=false;
function hopDash(){ if(hopped||SECTIONS[cur].key!=='opening') return; hopped=true; show(idx('studio')); }
function onEnd(v){ if(v!==front) return; if(SECTIONS[cur].key==='opening'){ hopDash(); return; } B.classList.add('film-done'); }

/* ---------- transition: plain fade (gold flash lines removed) ---------- */
function sweep(dir,mid){ mid(); busy=false; return Promise.resolve(); }

/* ---------- sections ---------- */
const cap=$('#caption'), hint=$('#hintTxt');
function paint(i,p,n,dir,opt){ fitFilms();
  cur=i;
  $$('.scene').forEach(s=>{ if(s.id!==n.key) s.classList.remove('on','enter'); });
  const el=$('#'+n.key);
  el.classList.add('on');
  if(!opt.instant && !reduce){ el.classList.remove('enter'); void el.offsetWidth; el.classList.add('enter'); setTimeout(()=>el.classList.remove('enter'),1100); }
  if(n.kind==='panel') el.scrollTop=0;
  B.classList.toggle('at-panel',n.kind!=='film');
  B.classList.toggle('at-studio',n.kind==='studio');
  B.classList.toggle('at-services',n.key==='services'); B.classList.toggle('at-options',n.key==='options');
  B.classList.remove('film-done');
  let restart=false;
  if(n.kind==='film') restart=true;                                   // every film section starts from its first frame
  else if(n.key==='options') restart = !p || p.film!=='opening' || (front.ended && !!(p && p.key!=='opening'));
  else restart = false;                                               // services / studio keep the light film where it is (dimmed behind)
  if(opt.restart) restart=true;
  filmTo(n.film,restart);
  if(n.kind==='film' && n.t){ $('#capE').textContent=n.e; $('#capT').textContent=n.t; cap.classList.add('on'); }
  else cap.classList.remove('on');
  hint.textContent = (n.kind!=='film') ? '' : (matchMedia('(pointer:coarse)').matches?'Swipe':'Scroll or swipe');
  $('#prevBtn').disabled = n.key==='opening'; $('#nextBtn').disabled = n.key==='contact';
  const dotKey=(n.key==='services')?'studio':n.key;
  $$('#dots button').forEach(d=>d.classList.toggle('on',d.dataset.key===dotKey));
  $$('#menu a').forEach(a=>a.classList.toggle('on',a.dataset.go===n.key));
  if(n.kind==='studio' && window.STUDIO) setTimeout(()=>{ window.STUDIO.render(false); window.STUDIO.fitThumbs&&window.STUDIO.fitThumbs(); },80);
  if(n.key==='contact'){ applyContact(contactIntent||{mode:'website', arg:null}); contactIntent=null; }
  else if(n.key==='dashboard'||n.key==='studio'){ const f=document.getElementById('contactFrame'); if(f && !f.getAttribute('src')) f.src=f.dataset.src; }  /* load the form early so it is ready before the contact section is shown */
  B.classList.toggle('at-contact',n.key==='contact'); B.classList.toggle('at-dash',n.key==='dashboard');
  [i+1,i-1,i+2].forEach(j=>{ if(SECTIONS[j]) vid(SECTIONS[j].film); });
  if(history.replaceState) history.replaceState(null,'','#'+n.key);
}
/* the film only runs while the film is on screen: away from it (designer, form, menu) or with the tab hidden, every video is paused, so phones keep their memory for the designer */
const filmOn=()=>SECTIONS[cur] && SECTIONS[cur].kind==='film' && !document.hidden;
const allVids=()=>document.querySelectorAll('#stage video');
const SMALL=matchMedia('(max-width:900px)');
/* phones: away from the film the videos are fully unloaded (a paused video still holds its memory on iPhone); they come back when the film is shown again */
const holdVids=()=>{ if(filmOn()) return; allVids().forEach(v=>{ if(!v.paused) v.pause(); if(SMALL.matches && v.getAttribute('src')){ v.dataset.keep=v.getAttribute('src'); v.dataset.t=v.currentTime||0; v.removeAttribute('src'); try{ v.load(); }catch(e){} } }); };
allVids().forEach(v=>v.addEventListener('play',()=>{ if(!filmOn()) setTimeout(holdVids,0); }));
document.addEventListener('visibilitychange',holdVids);
setInterval(holdVids,1500);
/* phones: free the opening film's video memory BEFORE the designer (or any panel) is drawn, so iPhone Safari/Chrome has it free for the designer */
function releaseVids(){
  allVids().forEach(v=>{ if(v.tagName!=='VIDEO') return; if(!v.paused) v.pause(); if(SMALL.matches && v.getAttribute('src')){ v.dataset.keep=v.getAttribute('src'); v.dataset.t=v.currentTime||0; v.removeAttribute('src'); v.querySelectorAll('source').forEach(s=>s.remove()); try{ v.load(); }catch(e){} } });
}
function show(i,opt={}){
  i=Math.max(0,Math.min(SECTIONS.length-1,i));
  if(busy) return;
  if(SECTIONS[i] && SECTIONS[i].kind!=='film' && SMALL.matches) releaseVids();
  if(i===cur && !opt.restart && !opt.instant) return;
  const p=SECTIONS[cur], n=SECTIONS[i], dir=i>=cur?1:-1;
  lockUntil=performance.now()+1150;
  if(opt.instant){ paint(i,p,n,dir,opt); return; }
  sweep(dir,()=>paint(i,p,n,dir,opt));
}
function step(d){ const k=SECTIONS[cur].key; if(k==='services'){ show(idx(d<0?'studio':'contact')); return; } const f=FLOW.indexOf(k); const t=f+d; if(t<0||t>=FLOW.length) return; show(idx(FLOW[t])); }
function go(k){ const i=idx(k); if(i>=0) show(i,{restart:i===cur}); closeMenu(); }
function websiteSrc(raw){
  const u=new URL(raw||'requirement.html?embed=1', location.href);
  u.searchParams.set('v','5');
  if(!u.searchParams.has('embed')) u.searchParams.set('embed','1');
  return 'requirement.html?'+u.searchParams.toString();
}
function applyContact(intent){
  const frame=$('#contactFrame'), prod=$('#productForm'), form=$('#prodForm'), ack=$('#prodAck');
  if(intent.mode==='product'){
    if(frame) frame.hidden=true;
    if(prod) prod.hidden=false;
    if(form) form.hidden=false;
    if(ack) ack.hidden=true;
    fillServices(intent.arg||'');
    ['#prodNeed','#prodPerson','#prodPhone','#prodEmail'].forEach(s=>{ const el=$(s); if(el) el.value=''; });
    const err=$('#prodErr'); if(err){ err.hidden=true; err.textContent=''; }
    const btn=$('#prodSend'); if(btn){ btn.disabled=false; btn.textContent='Send my request'; }
    const sc=$('#contact'); if(sc) sc.scrollTop=0;
    return;
  }
  if(prod) prod.hidden=true;
  if(frame){
    frame.hidden=false;
    const src=intent.arg?websiteSrc(intent.arg):(!frame.getAttribute('src')?(frame.dataset.src||websiteSrc('requirement.html?embed=1')):null);
    if(src && !sameSrc(frame.getAttribute('src'), src)) frame.src=src;
  }
}
function sameSrc(a, b){
  try{
    const ua=new URL(a||'', location.href), ub=new URL(b||'', location.href);
    return ua.pathname.split('/').pop()===ub.pathname.split('/').pop() && ua.searchParams.toString()===ub.searchParams.toString();
  }catch(e){ return a===b; }
}
function openForm(mode, arg){
  contactIntent={mode, arg};
  if(SECTIONS[cur].key==='contact'){ applyContact(contactIntent); contactIntent=null; closeMenu(); return; }
  go('contact');
}
function emailOk(v){ return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v); }

$('#prevBtn').addEventListener('click',e=>{e.stopPropagation();step(-1)});
$('#nextBtn').addEventListener('click',e=>{e.stopPropagation();step(1)});
$$('[data-go]').forEach(a=>a.addEventListener('click',e=>{ e.preventDefault(); go(a.dataset.go); }));
const dots=$('#dots'); FLOW.forEach(k=>{ const b=document.createElement('button'); b.type='button'; b.dataset.key=k; b.setAttribute('aria-label',k); b.addEventListener('click',e=>{e.stopPropagation();show(idx(k))}); dots.appendChild(b); });
const menu=$('#menu'), menuBtn=$('#menuBtn');
function closeMenu(){ menu.classList.remove('open'); $$('.menu-btn,[aria-controls="menu"]').forEach(b=>b.setAttribute('aria-expanded','false')); }
function toggleMenu(e){ e.stopPropagation(); const o=menu.classList.toggle('open'); $$('.menu-btn,[aria-controls="menu"]').forEach(b=>b.setAttribute('aria-expanded',String(o))); }
menuBtn.addEventListener('click',toggleMenu);
const studioMenu=$('#studioMenu'); if(studioMenu) studioMenu.addEventListener('click',toggleMenu);
document.addEventListener('click',e=>{ if(!menu.contains(e.target)) closeMenu(); });
const SVC=window.SSW_SERVICES||[], SVCN=window.SSW_SVC_BY_NAME||{};
function pickService(name){ const it=SVCN[name]; if(it&&it.web){ closeMenu(); openForm('website','requirement.html?embed=1&nodesign=1'); } else { closeMenu(); openForm('product', name); } }
function fillServices(sel){
  const box=$('#prodName'); if(!box) return;
  if(!box.options.length) box.innerHTML='<option value="">Choose a service</option>'+SVC.map(g=>'<optgroup label="'+g.g+'">'+g.items.filter(it=>!it[2]).map(it=>'<option value="'+it[0].replace(/"/g,'&quot;')+'">'+it[0].replace(/&/g,'&amp;')+'</option>').join('')+'</optgroup>').join('');
  box.value=sel&&SVCN[sel]&&!SVCN[sel].web?sel:''; svcHead();
}
function svcHead(){
  const v=$('#prodName')&&$('#prodName').value, it=SVCN[v], g=it&&SVC.find(x=>x.g===it.group);
  const ic=$('#pfIcon'), gr=$('#pfGroup'), t=$('#pfTitle');
  if(ic) ic.textContent=g?g.i:'✦'; if(gr) gr.textContent=it?it.group:'Sarvadhara Sai';
  if(t) t.innerHTML=it?it.name.replace(/&/g,'&amp;'):'Tell us what you <em>need</em>';
}
(function buildServiceMenu(){
  const list=$('#menuList'); if(!list) return;
  list.innerHTML='';
  SVC.forEach(g=>{
    const h=document.createElement('p'); h.className='menu-g'; h.textContent=g.i+'  '+g.g; list.appendChild(h);
    g.items.forEach(it=>{ const b=document.createElement('button'); b.type='button'; b.textContent=it[0]; if(it[2]) b.className='web';
      b.addEventListener('click',()=>pickService(it[0])); list.appendChild(b); });
  });
  $$('.svcgroup li').forEach(li=>{
    const name=li.textContent.replace(/\s+/g,' ').trim(); if(!name) return;
    li.textContent='';
    const pick=document.createElement('button'); pick.type='button'; pick.className='svcpick'; pick.textContent=name;
    pick.addEventListener('click',()=>pickService(name)); li.appendChild(pick);
  });
  const sel=$('#prodName'); if(sel) sel.addEventListener('change',svcHead);
})();
/* deep link from service pages: /?service=<name> opens that service's form */
(function(){ try{ const q=new URLSearchParams(location.search).get('service'); if(q&&SVCN[q]) setTimeout(()=>pickService(q),400); }catch(e){} })();
/* the three ways to start, shown at the top of the design studio */
$$('.s3path').forEach(b=>b.addEventListener('click',e=>{
  const p=b.dataset.path;
  if(p==='form'){ openForm('website','requirement.html?embed=1&nodesign=1'); return; }
  if(p==='svc'){ e.stopPropagation(); toggleMenu({stopPropagation(){}}); return; }
  const g=$('#bizgrid'); if(g) g.scrollIntoView({behavior:'smooth',block:'nearest'});
}));
const skip=$('#skipDash');
if(skip) skip.addEventListener('click',e=>{ e.preventDefault(); e.stopPropagation(); openForm('website','requirement.html?embed=1&nodesign=1'); });
const svcForm=$('#svcForm');
if(svcForm) svcForm.addEventListener('click',()=>openForm('website','requirement.html?embed=1'));
const prodForm=$('#prodForm');
if(prodForm) prodForm.addEventListener('submit',e=>{
  e.preventDefault();
  const name=$('#prodPerson').value.trim(), phone=$('#prodPhone').value.trim(), email=$('#prodEmail').value.trim(), details=$('#prodNeed').value.trim(), product=$('#prodName').value.trim();
  const err=$('#prodErr'), miss=[];
  if(!product) miss.push('the service');
  if(!details) miss.push('a short description');
  if(!name) miss.push('your name');
  if(!phone&&!email) miss.push('your mobile number or email');
  if(email&&!emailOk(email)) miss.push('a valid email address');
  if(phone&&phone.replace(/\D/g,'').length<10) miss.push('a valid mobile number');
  if(!$('#prodAgree').checked) miss.push('your agreement to the Terms & Conditions');
  if(miss.length){ err.hidden=false; err.textContent='Please add '+miss.join(', ')+'.'; return; }
  err.hidden=true;
  const it=SVCN[product]||{code:'SVC',group:''};
  const reference=window.SSWMail?SSWMail.ref(it.code):(it.code+'-'+Date.now().toString(36).toUpperCase());
  const message=['Acknowledgement number: '+reference,'Service: '+product+(it.group?' ('+it.group+')':''),'Service code: '+it.code,'','What they need:',details,'','Name: '+name,'Mobile: '+(phone||'not given'),'Email: '+(email||'not given'),'','Terms & Conditions: agreed (ticked before sending on '+new Date().toISOString()+', web.sarvadharasai.in/terms.html)'].join('\n');
  const subject='['+it.code+'] '+product+' – '+name+' – '+reference;
  const btn=$('#prodSend');
  btn.disabled=true; btn.textContent='Sending...';
  const done=ok=>{
    btn.disabled=false; btn.textContent='Send my request';
    if(ok){ prodForm.reset(); fillServices(product); }
    if(window.SSWMail&&SSWMail.popup) SSWMail.popup({ok, reference, service:product+' request', email:ok?email:'', mailHref:SSWMail.mailto(subject, message)});
  };
  if(!window.SSWMail){ done(false); return; }
  SSWMail.send({subject, email, name, phone, reference, product, message, extra:{service_code:it.code, service_group:it.group}}).then(()=>done(true)).catch(()=>done(false));
});

/* wheel: one gesture = one section */
let wheelAcc=0, wheelT=0;
addEventListener('wheel',e=>{
  if(e.target.closest && e.target.closest('#productForm,#menu')) return;
  if(SECTIONS[cur].kind==='studio') return;
  if(SECTIONS[cur].kind==='panel'){ const p=$('#'+SECTIONS[cur].key); if(p.scrollHeight>p.clientHeight+4){ const down=e.deltaY>0; if((down&&p.scrollTop+p.clientHeight<p.scrollHeight-2)||(!down&&p.scrollTop>2)) return; } }
  e.preventDefault();
  const now=performance.now(); if(now<lockUntil){ wheelAcc=0; return; }
  if(now-wheelT>220) wheelAcc=0; wheelT=now; wheelAcc+=Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.deltaY;
  if(Math.abs(wheelAcc)>40){ const d=wheelAcc>0?1:-1; wheelAcc=0; step(d); }
},{passive:false});

/* touch swipe */
let ts=null;
addEventListener('touchstart',e=>{ if(e.touches.length!==1||SECTIONS[cur].kind==='studio'){ts=null;return;} if(e.target.closest && e.target.closest('#productForm,#menu,.menu')){ts=null;return;} const p=e.touches[0]; const sc=SECTIONS[cur].kind==='panel'?$('#'+SECTIONS[cur].key):null; ts={x:p.clientX,y:p.clientY,sc,top:sc?sc.scrollTop<=2:true,bot:sc?sc.scrollTop+sc.clientHeight>=sc.scrollHeight-2:true}; },{passive:true});
addEventListener('touchend',e=>{ if(!ts) return; const p=e.changedTouches[0], dx=ts.x-p.clientX, dy=ts.y-p.clientY, s=ts; ts=null;
  const ax=Math.abs(dx), ay=Math.abs(dy); if(Math.max(ax,ay)<45) return;
  if(performance.now()<lockUntil) return;
  if(ax>ay){ step(dx>0?1:-1); }
  else { if(dy>0 && !s.bot) return; if(dy<0 && !s.top) return; step(dy>0?1:-1); }
},{passive:true});

addEventListener('keydown',e=>{
  if(/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
  if(e.key==='Escape') closeMenu();
  if(SECTIONS[cur].kind==='studio') return;
  if(['ArrowRight','ArrowDown','PageDown',' '].includes(e.key)){ e.preventDefault(); step(1); }
  if(['ArrowLeft','ArrowUp','PageUp'].includes(e.key)){ e.preventDefault(); step(-1); }
});
addEventListener('hashchange',()=>{ const k=(location.hash||'').replace('#',''); const i=idx(k==='dashboard'?'studio':k); if(i>=0&&i!==cur) show(i); });

/* first tap turns sound on (like the travels site) */
['pointerup','touchend','keydown'].forEach(t=>addEventListener(t,e=>{ if(e.target.closest&&e.target.closest('#snd')) return; if(!started) setSound(true); if(SECTIONS[cur].key==='opening' && front.paused && !front.ended) play(front); hidePlayFallback(); },{passive:true}));

/* if the browser refuses even a silent start (e.g. phone battery saver), show one big play button */
const pf=$('#playFallback');
function showPlayFallback(){ if(pf && SECTIONS[cur].key==='opening' && front.paused) pf.classList.add('show'); }
function hidePlayFallback(){ if(pf) pf.classList.remove('show'); }
if(pf) pf.addEventListener('click',e=>{ e.stopPropagation(); hidePlayFallback(); setSound(true); play(front); });
sndBtn.addEventListener('click',()=>{ if(SECTIONS[cur].key==='opening' && front.paused && !front.ended) play(front); hidePlayFallback(); });

fitFilms(); addEventListener('resize',fitFilms,{passive:true});
sndUI();
const h=(location.hash||'').replace('#','');
const start=h==='dashboard'?'studio':h;
show(idx(start)>=0?idx(start):0,{instant:true});
// start the whole opening film immediately: with sound if the browser allows, otherwise silently, with "Tap for sound"
(function(){
  if(SECTIONS[cur].kind!=='film') return;
  front.muted=false; front.removeAttribute('muted'); front.volume=1;
  const p=front.play();
  const silent=()=>{ front.muted=true; front.setAttribute('muted',''); started=false; soundOn=false; sndUI();
    const q=front.play(); if(q&&q.catch) q.catch(()=>showPlayFallback()); };
  if(p&&p.then) p.then(()=>{ started=true; soundOn=true; sndUI(); }).catch(silent);
  else silent();
})();
window.__cine={cur:()=>SECTIONS[cur].key, idx:()=>cur, busy:()=>busy, video:()=>({key:front.dataset.key,t:front.currentTime,paused:front.paused,muted:front.muted,vol:front.volume,rate:front.playbackRate,ended:front.ended}), show:(k)=>go(k), step, form:openForm, sound:()=>({soundOn,started})};
window.__cine.go=k=>go(k);

})();
