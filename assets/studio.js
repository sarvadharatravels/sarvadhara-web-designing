/* Sarvadhara Sai Web Designing - Studio logic (local preview only) */
(function(){
const {B,GROUPS,DESIGNS,PAL}=window.__DATA;
const P='assets/photos/';
const S={biz:B[0],dz:0,pal:0,name:'',tag:'',dev:'desk'};
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const ALT=['interior','office','event','flowers','coffee','beach','mountain','city','pool','hotelroom'];
function altPhoto(b,i){let k=(B.indexOf(b)*3+i)%ALT.length;let a=ALT[k];if(a===b[3])a=ALT[(k+1)%ALT.length];return a;}
const slug=s=>s.toLowerCase().replace(/[^a-z0-9]+/g,'').slice(0,18)||'yourbusiness';
const isShop=b=>b[2]==='Shops & Products'||b[2]==='Food & Grocery';
const img=(p,cls)=>'<img '+(cls?'class="'+cls+'" ':'')+'src="'+P+p+'.jpg" alt="">';

function footer(b,name){
 return '<footer class="ft"><div class="wrap"><div class="cols">'
 +'<div><h4>'+esc(name)+'</h4><p>'+esc(S.tag||b[6])+'</p></div>'
 +'<div><h4>Explore</h4><div>'+b[8].slice(0,4).map(esc).join('<br>')+'</div></div>'
 +'<div><h4>Contact</h4><div>Call or WhatsApp us<br>Chennai, Tamil Nadu<br>Open Mon – Sat</div></div>'
 +'</div><div class="cp"><span>© '+esc(name)+'</span><span>Website by Sarvadhara Sai Web Designing</span></div></div></footer>';
}
function nav(b,name){
 return '<nav class="nav"><div class="logo"><i><span>'+b[4]+'</span></i>'+esc(name)+'</div>'
 +'<div class="links"><span>Home</span><span>About</span><span>'+(isShop(b)?'Products':'Services')+'</span><span>Gallery</span><span>Contact</span></div>'
 +'<span class="btn" style="margin-left:18px">'+esc(b[7])+'</span><div class="burger">☰</div></nav>';
}
const reviews=['Wonderful experience from start to finish. Highly recommended!','Very professional and friendly team. We will come back again.','Great quality and quick response on WhatsApp.'];

function L1(b,name){
 const o=b[8], g=b[3];
 return '<div class="hero"><div class="bg">'+img(g,'kb')+'</div>'+nav(b,name)
 +'<div class="hc reveal"><div class="kick">'+esc(b[1])+'</div><h1>'+esc(S.tag||b[6])+'</h1><p>Welcome to '+esc(name)+'. '+esc(o[0])+', '+esc(o[1]).toLowerCase()+' and '+esc(o[2]).toLowerCase()+', with friendly service you can trust.</p>'
 +'<div class="cta"><span class="btn">'+esc(b[7])+'</span><span class="btn o">Explore more</span></div></div></div>'
 +'<div class="book reveal"><div class="f"><label>I am looking for</label><select><option>'+esc(o[0])+'</option><option>'+esc(o[1])+'</option></select></div><div class="f"><label>Preferred date</label><input type="text" value="Choose a date"></div><div class="f"><label>Your name</label><input type="text" placeholder="Your name"></div><span class="btn">'+esc(b[7])+'</span></div>'
 +'<section class="sec"><div class="wrap"><div style="text-align:center;margin-bottom:30px"><div class="kick">What we offer</div><h2>Our '+(isShop(b)?'specialities':'services')+'</h2></div>'
 +'<div class="grid3">'+o.map((x,i)=>'<div class="card reveal"><div class="ph">'+img(i%2?altPhoto(b,i):g)+'<span class="tag">'+b[9][i]+'</span></div><div class="bd"><h3>'+esc(x)+'</h3><p>Thoughtfully planned '+esc(x).toLowerCase()+' with quality and care at '+esc(name)+'.</p></div></div>').join('')+'</div></div></section>'
 +'<section class="sec" style="background:var(--card)"><div class="wrap about"><div class="im">'+img(altPhoto(b,2))+'</div><div><div class="kick">About us</div><h2 style="margin:8px 0 14px">A name built on trust</h2><p class="lead">'+esc(name)+' brings experience, honest service and attention to detail to every customer. We believe every visit should feel personal.</p>'
 +'<div class="stats" style="margin-top:22px"><div><b>100%</b><span>Customer focus</span></div><div><b>★ 4.9</b><span>Happy reviews</span></div><div><b>7 days</b><span>Here for you</span></div></div></div></div></section>'
 +'<section class="sec"><div class="wrap"><div style="margin-bottom:22px"><div class="kick">Gallery</div><h2>Take a look inside</h2></div>'
 +'<div class="gal"><div>'+img(g)+'</div><div>'+img(altPhoto(b,1))+'</div><div>'+img(altPhoto(b,3))+'</div><div>'+img(altPhoto(b,4))+'</div><div>'+img(altPhoto(b,5))+'</div></div></div></section>'
 +'<section class="sec tst"><div class="wrap" style="text-align:center"><div class="kick">Testimonials</div><h2 style="margin-bottom:22px">What customers say</h2><div class="grid3">'+reviews.map(q=>'<div class="card" style="background:#fff;padding:22px;text-align:left"><div class="stars">★★★★★</div><p class="quote">“'+q+'”</p><p style="margin:0;color:var(--mut);font-size:13px">— Happy customer</p></div>').join('')+'</div></div></section>'
 +footer(b,name);
}
function L2(b,name){
 const o=b[8], g=b[3];
 const words=o.concat(o).map(x=>'<span>✦ '+esc(x)+'</span>').join('');
 const t=esc(S.tag||b[6]).replace(/^(\S+\s+\S+)/,'<em>$1</em>');
 return nav(b,name)
 +'<div class="hero"><div class="reveal"><div class="kick">✦ '+esc(b[1])+' · Next-gen experience</div><h1>'+t+'</h1><p>Welcome to '+esc(name)+'. Explore '+esc(o[0]).toLowerCase()+', '+esc(o[1]).toLowerCase()+' and more, with a smooth experience on every phone.</p>'
 +'<div style="display:flex;gap:12px;flex-wrap:wrap;margin-top:24px"><span class="btn">'+esc(b[7])+' →</span><span class="btn o">WhatsApp us</span></div>'
 +'<div class="stats" style="margin-top:34px"><div><b>24/7</b><span>Online enquiries</span></div><div><b>★ 4.9</b><span>Customer rating</span></div><div><b>Fast</b><span>Quick replies</span></div></div></div>'
 +'<div class="orb reveal"><div class="main">'+img(g,'kb')+'</div><div class="scan"></div>'
 +'<div class="chip glass c1 floaty"><i>'+b[9][0]+'</i><div><b>'+esc(o[0])+'</b><br><span style="color:var(--mut)">Available now</span></div></div>'
 +'<div class="chip glass c2 floaty" style="animation-delay:-2s"><i>💬</i><div><b>Live chat</b><br><span style="color:var(--mut)">We reply fast</span></div></div></div></div>'
 +'<div class="mq"><div>'+words+'</div></div>'
 +'<section class="sec"><div class="wrap"><div class="kick">What we offer</div><h2 style="margin:8px 0 26px">Designed around you</h2>'
 +'<div class="grid3">'+o.map((x,i)=>'<div class="card reveal"><div class="ph">'+img(i%2?altPhoto(b,i):g)+'</div><div class="bd"><div style="font-size:22px">'+b[9][i]+'</div><h3>'+esc(x)+'</h3><p>'+esc(x)+' at '+esc(name)+', delivered with care and modern convenience.</p></div></div>').join('')+'</div></div></section>'
 +'<section class="sec" style="padding-top:10px"><div class="wrap"><div class="glass stack2" style="display:grid;grid-template-columns:1fr 1fr;gap:0;overflow:hidden"><div style="min-height:300px">'+img(altPhoto(b,2)).replace('<img ','<img style="width:100%;height:100%;object-fit:cover" ')+'</div>'
 +'<div style="padding:40px"><div class="kick">Why '+esc(name)+'</div><h2 style="margin:8px 0 14px">Smart, simple and personal</h2><p style="color:var(--mut)">'+esc(name)+' combines trusted service with a modern online experience, so customers can find, enquire and book in a few taps.</p>'
 +'<div style="display:grid;gap:10px;margin-top:18px">'+['Easy online enquiry','Mobile friendly design','Quick WhatsApp replies'].map(x=>'<div class="glass" style="padding:10px 14px;border-radius:12px">✦ '+x+'</div>').join('')+'</div></div></div></div></section>'
 +'<section class="sec" style="padding-top:10px"><div class="wrap"><div class="kick">Gallery</div><h2 style="margin:8px 0 22px">Moments &amp; highlights</h2><div class="grid4">'+[g,altPhoto(b,1),altPhoto(b,3),altPhoto(b,4)].map(x=>'<div style="height:190px;border-radius:18px;overflow:hidden;border:1px solid rgba(255,255,255,.12)">'+img(x).replace('<img ','<img style="width:100%;height:100%;object-fit:cover" ')+'</div>').join('')+'</div></div></section>'
 +footer(b,name);
}
function L3(b,name){
 const o=b[8], g=b[3], shop=isShop(b);
 const t=esc(S.tag||b[6]).replace(/(\S+)$/,'<span>$1</span>');
 const fill=s=>s.replace('<img ','<img style="width:100%;height:100%;object-fit:cover" ');
 return '<div class="top-strip">✨ Welcome to '+esc(name)+' · Call or WhatsApp us for quick help</div>'
 +nav(b,name).replace('<div class="links">','<div class="srch">🔍 Search '+(shop?'products':'services')+'…</div><div class="links">')
 +'<div class="hero"><div class="box reveal"><div class="tx"><div class="kick">'+esc(b[1])+'</div><h1>'+t+'</h1><p>'+esc(name)+' brings you '+esc(o[0]).toLowerCase()+', '+esc(o[1]).toLowerCase()+' and '+esc(o[2]).toLowerCase()+' with friendly service.</p>'
 +'<div style="display:flex;gap:10px;flex-wrap:wrap"><span class="btn">'+esc(b[7])+'</span><span class="btn o">View all</span></div></div>'
 +'<div class="im">'+img(g,'kb')+'<div class="badge floaty"><b>★ 4.9 / 5</b>Loved by customers</div></div></div></div>'
 +'<section class="sec" style="padding-bottom:20px"><div class="wrap"><div class="cats">'+o.map((x,i)=>'<div><i>'+b[9][i]+'</i>'+esc(x)+'</div>').join('')+'</div></div></section>'
 +'<section class="sec" style="padding-top:24px"><div class="wrap"><div style="display:flex;justify-content:space-between;align-items:end;margin-bottom:20px"><div><div class="kick">'+(shop?'Popular picks':'Popular services')+'</div><h2>'+(shop?'Bestsellers this week':'Most booked this week')+'</h2></div><span class="btn o" style="color:var(--pri)">See all</span></div>'
 +'<div class="grid4">'+o.slice(0,4).map((x,i)=>'<div class="card reveal"><div class="ph">'+img(i%2?altPhoto(b,i):g)+(i===0?'<span class="tag">Popular</span>':'')+'</div><div class="bd"><h3 style="font-size:17px">'+esc(x)+'</h3><p>'+esc(x)+' from '+esc(name)+'.</p><div class="pr" style="margin-top:6px">Enquire for details</div><span class="add">'+(shop?'+ Add enquiry':'Book now')+'</span></div></div>').join('')+'</div></div></section>'
 +'<section class="sec" style="background:var(--card)"><div class="wrap stack2" style="display:grid;grid-template-columns:1fr 1fr;gap:30px;align-items:center"><div><div class="kick">About '+esc(name)+'</div><h2 style="margin:8px 0 12px">Friendly service, every time</h2><p class="lead">From the first enquiry to the final step, '+esc(name)+' keeps things simple, quick and reliable.</p>'
 +'<div class="stats" style="margin-top:18px"><div><b>Fast</b><span>Quick replies</span></div><div><b>Trusted</b><span>Local business</span></div><div><b>Easy</b><span>Online enquiry</span></div></div></div>'
 +'<div style="display:grid;grid-template-columns:1fr 1fr;gap:12px">'+[altPhoto(b,1),altPhoto(b,2),altPhoto(b,3),g].map(x=>'<div style="height:150px;border-radius:16px;overflow:hidden">'+fill(img(x))+'</div>').join('')+'</div></div></section>'
 +footer(b,name);
}
function L4(b,name){
 const o=b[8], g=b[3];
 const t=esc(S.tag||b[6]); const words=t.split(' '); const last=words.pop();
 const fill=s=>s.replace('<img ','<img style="width:100%;height:100%;object-fit:cover" ');
 return nav(b,name)
 +'<div class="hero"><div class="reveal"><div class="kick">'+esc(b[1])+'</div><h1>'+words.join(' ')+' <em>'+last+'</em></h1><p>'+esc(name)+' offers '+esc(o[0]).toLowerCase()+', '+esc(o[1]).toLowerCase()+' and '+esc(o[2]).toLowerCase()+', crafted with care for every customer.</p>'
 +'<div style="display:flex;gap:12px;flex-wrap:wrap"><span class="btn">'+esc(b[7])+'</span><span class="btn o">Our story</span></div>'
 +'<div class="stats" style="margin-top:32px"><div><b>01</b><span>Personal service</span></div><div><b>02</b><span>Quality first</span></div><div><b>03</b><span>Always on time</span></div></div></div>'
 +'<div class="stack reveal"><div class="a">'+img(g,'kb')+'</div><div class="b floaty">'+img(altPhoto(b,1))+'</div><div class="c"><b>★ 4.9</b>Customer rating</div></div></div>'
 +'<section class="sec band"><div class="wrap"><div style="margin-bottom:20px"><div class="kick">What we do</div><h2>Services &amp; offerings</h2></div>'
 +'<div class="svc">'+o.map((x,i)=>'<div class="reveal"><div class="n">0'+(i+1)+'</div><h3>'+b[9][i]+' '+esc(x)+'</h3><p>'+esc(x)+' with the personal attention '+esc(name)+' is known for.</p></div>').join('')+'</div></div></section>'
 +'<section class="sec"><div class="wrap"><div class="kick">Gallery</div><h2 style="margin:8px 0 24px">A glimpse of '+esc(name)+'</h2><div class="strip">'+[g,altPhoto(b,2),altPhoto(b,3),altPhoto(b,5)].map(x=>'<div>'+fill(img(x))+'</div>').join('')+'</div></div></section>'
 +'<section class="sec" style="background:var(--acc);color:#fff;text-align:center"><div class="wrap"><h2 style="font-style:italic">“'+t+'”</h2><p style="opacity:.8;margin:14px 0 22px">We would love to hear from you.</p><span class="btn">'+esc(b[7])+'</span></div></section>'
 +footer(b,name);
}
const FX=window.__FXBUILD?window.__FXBUILD({esc,img,altPhoto,nav,footer,isShop,S}):{};
const LAYOUT=Object.assign({L1,L2,L3,L4},FX);
const TPLS=DESIGNS.concat([
 {k:'L5',name:'Hologram AR',desc:'AR viewfinder · live markers',pal:2,fx:1},
 {k:'L6',name:'Neon Grid',desc:'Cyber grid · glowing neon',pal:4,fx:1},
 {k:'L7',name:'Orbit Portal',desc:'Glowing portal · orbit rings',pal:5,fx:1},
 {k:'L8',name:'Holo Panels',desc:'Floating 3D glass panels',pal:2,fx:1},
 {k:'L9',name:'Command HUD',desc:'Futuristic control dashboard',pal:1,fx:1},
 {k:'L10',name:'Liquid Chrome',desc:'Glossy chrome · liquid light',pal:3,fx:1},
 {k:'L11',name:'Spatial Depth',desc:'Layered depth · spatial cards',pal:0,fx:1},
 {k:'L12',name:'Data Stream',desc:'Light streams · digital type',pal:4,fx:1}
]);
DESIGNS.forEach(d=>{d.fx=d.k==='L2'?1:0;});
const isDark=k=>k!=='L1'&&k!=='L3'&&k!=='L4';
function tplStyle(p,k){return '--pri:'+p.pri+';--pri2:'+p.pri2+';--acc:'+p.acc+';'+(isDark(k)?'':'--card:'+p.card+';--bg:'+p.bg+';');}
let tplFilter='all';

let flashT, fxT;
function chosenNow(){
 const b=S.biz, d=TPLS[S.dz], p=PAL[S.pal];
 return {biz:b[1],design:d.name,mood:p.n,name:S.name||'',tag:S.tag||'',photo:P+b[3]+'.jpg',pri:p.pri,acc:p.acc,tpl:S.dz,at:Date.now()};
}
function wantHref(){
 const chosen=chosenNow();
 try{localStorage.setItem('sswd-chosen-design',JSON.stringify(chosen));}catch(e){}
 const qp=new URLSearchParams({biz:chosen.biz,design:chosen.design,mood:chosen.mood}); if(chosen.name) qp.set('name',chosen.name); if(chosen.tag) qp.set('tag',chosen.tag);
 const h='requirement.html?'+qp.toString();
 ['#want','#want2'].forEach(q=>{const a=$(q); if(a){a.href=h; a.removeAttribute('target');}});
}
function render(animate){
 const b=S.biz, d=TPLS[S.dz], p=PAL[S.pal];
 const name=S.name||b[5];
 const scr=$('#screen');
 const mob=S.dev==='phone';
 const fx=d.k in FX;
 scr.innerHTML='<div class="S '+d.k+(fx?' FX':'')+(mob?' m':'')+'" style="'+tplStyle(p,d.k)+'">'+LAYOUT[d.k](b,name)+'</div>';
 const W=scr.clientWidth, root=scr.firstChild;
 if(W>=700 && !mob){ const z=Math.min(W/1280,1.15); root.style.width=(W/z)+'px'; root.style.zoom=z; }
 else if(W>0 && W<700){ root.classList.add('m'); scr.querySelectorAll('.stack2,.about').forEach(e=>e.style.gridTemplateColumns='1fr'); }
 scr.scrollTop=0;
 $('#url').textContent='www.'+slug(name)+'.in';
 $('#now').innerHTML='<b>'+esc(name)+'</b> · '+esc(b[1])+' · '+esc(d.name)+' · '+esc(p.n);
 wantHref();
 if(animate){
  const f=$('#flash');f.classList.add('show');clearTimeout(flashT);flashT=setTimeout(()=>f.classList.remove('show'),900);
  const x=$('#pvfx'), dev=$('#device');
  if(x){ x.classList.remove('go'); void x.offsetWidth; x.classList.add('go'); clearTimeout(fxT); fxT=setTimeout(()=>x.classList.remove('go'),1100); }
  if(dev){ dev.classList.remove('swap'); void dev.offsetWidth; dev.classList.add('swap'); }
 }
}
function fitThumbs(){
 document.querySelectorAll('.tplgrid .mini').forEach(m=>{ const w=m.parentElement.clientWidth; if(w>0){ m.style.transform='scale('+(w/1100)+')'; m.style.height=(m.parentElement.clientHeight*1100/w)+'px'; } });
}
let group='All', query='';
function drawBiz(){
 const list=B.filter(b=>(group==='All'||b[2]===group)&&(!query||(b[1]+' '+b[5]).toLowerCase().includes(query)));
 $('#bizgrid').innerHTML=list.map(b=>'<button type="button" class="biz'+(b===S.biz?' on':'')+'" data-id="'+b[0]+'" title="'+esc(b[1])+'"><img loading="lazy" src="'+P+b[3]+'.jpg" alt=""><span>'+b[4]+' '+esc(b[1])+'</span></button>').join('')||'<div class="none">No match. Try another word.</div>';
 $('#bizcount').textContent=B.length+' types';
}
function drawChips(){ $('#chips').innerHTML=['All',...GROUPS].map(g=>'<button type="button" class="chip'+(g===group?' on':'')+'" data-g="'+esc(g)+'">'+esc(g)+'</button>').join(''); }
function drawDesigns(){
 const b=S.biz, name=S.name||b[5], p=PAL[S.pal];
 const idx=B.indexOf(b);
 $('#designs').innerHTML=TPLS.map((d,i)=>{
  if(tplFilter==='fx'&&!d.fx) return '';
  if(tplFilter==='classic'&&d.fx) return '';
  const fx=d.k in FX;
  return '<button type="button" class="dz tpl'+(i===S.dz?' on':'')+'" data-d="'+i+'" aria-pressed="'+(i===S.dz)+'"><div class="th"><div class="mini"><div class="S '+d.k+(fx?' FX':'')+'" style="'+tplStyle(p,d.k)+'">'+LAYOUT[d.k](b,name)+'</div></div><span class="no">T'+String(i+1).padStart(2,'0')+'</span>'+(d.fx?'<span class="fxb">FUTURISTIC</span>':'')+(i===S.dz?'<span class="pick">✓ Selected</span>':'')+'</div><div class="meta"><b>'+esc(d.name)+'</b><span>'+esc(d.desc)+'</span></div></button>';
 }).join('');
 $('#designs').querySelectorAll('.mini img').forEach(im=>{im.loading='lazy';});
 const tc=$('#tplcount'); if(tc) tc.textContent=TPLS.length+' templates · '+(B.length*TPLS.length)+' designs';
 fitThumbs();
}
function drawPal(){ const mn=$('#moodname'); if(mn) mn.textContent=PAL[S.pal].n; $('#pal').innerHTML=PAL.map((p,i)=>'<button type="button" class="'+(i===S.pal?'on':'')+'" data-p="'+i+'" title="'+esc(p.n)+'"><i style="background:linear-gradient(135deg,'+p.pri+' 0 55%,'+p.pri2+' 55% 80%,'+p.acc+' 80%)"></i></button>').join(''); }
function selectBiz(b){
 S.biz=b; S.pal=TPLS[S.dz].pal;
 S.name='';S.tag='';$('#bname').value='';$('#btag').value='';$('#bname').placeholder=b[5];$('#btag').placeholder=b[6];
 drawBiz();drawDesigns();drawPal();render(true);
}
$('#bizgrid').addEventListener('click',e=>{const el=e.target.closest('.biz');if(!el)return;selectBiz(B.find(x=>x[0]===el.dataset.id));});
$('#chips').addEventListener('click',e=>{const el=e.target.closest('.chip');if(!el)return;group=el.dataset.g;drawChips();drawBiz();});
$('#q').addEventListener('input',e=>{query=e.target.value.trim().toLowerCase();drawBiz();});
$('#designs').addEventListener('click',e=>{const el=e.target.closest('.dz');if(!el)return;S.dz=+el.dataset.d;S.pal=TPLS[S.dz].pal;drawDesigns();drawPal();render(true);});
const tf=$('#tfilter'); if(tf) tf.addEventListener('click',e=>{const el=e.target.closest('[data-f]');if(!el)return;tplFilter=el.dataset.f;tf.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===el));drawDesigns();});
$('#pal').addEventListener('click',e=>{const el=e.target.closest('[data-p]');if(!el)return;S.pal=+el.dataset.p;drawPal();drawDesigns();render(true);});
$('#bname').addEventListener('input',e=>{S.name=e.target.value.trim();render(false);clearTimeout(thumbT);thumbT=setTimeout(drawDesigns,350);});
$('#btag').addEventListener('input',e=>{S.tag=e.target.value;render(false);clearTimeout(thumbT);thumbT=setTimeout(drawDesigns,350);});
let thumbT;
$('#rand').addEventListener('click',()=>{const b=B[Math.floor(Math.random()*B.length)];S.dz=Math.floor(Math.random()*TPLS.length);selectBiz(b);S.pal=Math.floor(Math.random()*PAL.length);drawPal();drawDesigns();render(true);const on=$('.biz.on');if(on)on.scrollIntoView({block:'nearest',behavior:'smooth'});});
document.querySelectorAll('.seg button').forEach(btn=>btn.addEventListener('click',()=>{S.dev=btn.dataset.dev;document.querySelectorAll('.seg button').forEach(x=>x.classList.toggle('on',x===btn));$('#device').className='device '+S.dev;render(false);}));
function setTab(m){document.querySelectorAll('.mtabs button').forEach(x=>x.classList.toggle('on',x.dataset.m===m));$('#studioShell').dataset.m=m;if(m==='preview')render(false);if(m==='tpl'){fitThumbs();const on=$('#designs .dz.on');if(on)on.scrollIntoView({block:'nearest'});}const c=m==='biz'?$('#ctrl'):m==='tpl'?$('#tplcol'):null;if(c)c.scrollTop=0;}
document.querySelectorAll('.mtabs button, .nextm, .pvfoot [data-m]').forEach(btn=>btn.addEventListener('click',()=>setTab(btn.dataset.m)));
window.addEventListener('resize',fitThumbs);
window.addEventListener('resize',()=>render(false));
$('#nbiz').textContent=B.length; $('#ndz').textContent=B.length*TPLS.length;
$('#bname').placeholder=S.biz[5];$('#btag').placeholder=S.biz[6];

const qp=new URLSearchParams(location.search);
if(qp.get('biz')){ const b=B.find(x=>x[0]===qp.get('biz')); if(b){S.biz=b;S.pal=DESIGNS[0].pal;} }
if(qp.get('design')){ S.dz=(+qp.get('design'))%TPLS.length; S.pal=TPLS[S.dz].pal; if(qp.get('pal')) S.pal=(+qp.get('pal'))%PAL.length; }
if(qp.get('dev')==='phone'){ S.dev='phone'; $('#device').className='device phone'; document.querySelectorAll('.seg button').forEach(x=>x.classList.toggle('on',x.dataset.dev==='phone')); }
if(qp.get('m')==='preview'){ $('#studioShell').dataset.m='preview'; document.querySelectorAll('.mtabs button').forEach(x=>x.classList.toggle('on',x.dataset.m==='preview')); }
$('#bname').placeholder=S.biz[5];$('#btag').placeholder=S.biz[6];
drawChips();drawBiz();drawDesigns();drawPal();render(false);

render(false);
function openBuy(e){
 e.preventDefault();
 wantHref();
 const a=e.currentTarget;
 const h=a.getAttribute('href')||'requirement.html';
 const src=h+(h.indexOf('?')>=0?'&':'?')+'embed=1';
 if(window.__cine && window.__cine.form) window.__cine.form('website', src);
 else location.href=h;
}
['#want','#want2'].forEach(q=>{ const a=$(q); if(a) a.addEventListener('click', openBuy); });
window.STUDIO={S,B,TPLS,render,fitThumbs};
})();
