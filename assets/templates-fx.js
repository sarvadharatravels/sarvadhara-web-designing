/* Extra futuristic / augmented-reality style templates for the Design Studio (local preview only) */
window.__FXBUILD=function(H){
const {esc,img,altPhoto,svcPic,nav,footer,isShop,S}=H;
const fill=s=>s.replace('<img ','<img style="width:100%;height:100%;object-fit:cover" ');
const tag=()=>esc(S.tag||'');
const T=(b)=>tag()||esc(b[6]);

function cards(b,g,cls){ const o=b[8];
 return o.map((x,i)=>'<div class="fxcard reveal"><div class="ph">'+fill(img(svcPic(b,i)))+'<span class="ic">'+b[9][i]+'</span></div><div class="bd"><h3>'+esc(x)+'</h3><p>'+esc(x)+' at '+esc(S.name||b[5])+'.</p></div></div>').join(''); }



/* glassy floating icon bar (stays in view while the page scrolls) */
function dock(b){
 const it=[['⌂','Home'],[b[9][0],'Services'],['▦','Gallery'],['★','Reviews'],['✆','Contact']];
 return '<div class="fxm-dockwrap"><nav class="fxm-dock">'+it.map((x,i)=>'<span class="fxm-di'+(i===0?' on':'')+'"><i>'+x[0]+'</i><em>'+x[1]+'</em></span>').join('')+'<span class="fxm-av">'+esc((S.name||b[5]).trim().slice(0,1).toUpperCase())+'</span></nav></div>';
}

/* shared closing sections for every futuristic template: numbers, story, moving gallery, reviews, call to action */
function more(b,name){ const o=b[8];
 const stat=(n,suf,lbl)=>'<div class="fxm-stat reveal"><b><span class="fxm-n" style="--to:'+n+'">'+n+'</span>'+suf+'</b><small>'+lbl+'</small></div>';
 const pics=[0,1,2,3,4,5].map(i=>'<div class="fxm-g">'+fill(img(svcPic(b,i)))+'<span>'+esc(o[i])+'</span></div>').join('');
 const rv=[['Priya S.','Lovely experience from start to finish. Very professional.'],['Karthik R.','Quick replies on WhatsApp and great quality. Highly recommended.'],['Meena V.','Friendly people and exactly what we wanted. We will be back.']];
 return '<section class="fxm-stats"><div class="wrap fxm-row">'+stat(49,'','★ customer rating').replace('>49<','>4.9<')+stat(1200,'+','happy customers')+stat(7,' days','open every week')+stat(15,' min','reply on WhatsApp')+'</div></section>'
 +'<section class="sec fxm-story"><div class="wrap fxm-split"><div class="fxm-pic reveal">'+fill(img(svcPic(b,3)))+'<i class="fxm-ring"></i></div>'
 +'<div class="fxm-txt reveal"><div class="kick">Our story</div><h2>Why people choose '+esc(name)+'</h2><p>'+esc(name)+' brings '+esc(o[0]).toLowerCase()+', '+esc(o[1]).toLowerCase()+' and '+esc(o[2]).toLowerCase()+' together in one place, with honest prices and a team that cares about every detail.</p>'
 +'<ul><li>Trusted by local families and businesses</li><li>Quick, friendly replies on WhatsApp</li><li>Clear prices, no surprises</li></ul></div></div></section>'
 +'<section class="fxm-gal"><div class="wrap"><div class="kick">Gallery</div><h2>A look inside</h2></div><div class="fxm-track"><div class="fxm-belt">'+pics+pics+'</div></div></section>'
 +'<section class="sec fxm-rev"><div class="wrap"><div class="kick">Reviews</div><h2>What customers say</h2><div class="fxm-cards">'+rv.map(r=>'<div class="fxm-q reveal"><div class="st">★★★★★</div><p>“'+r[1]+'”</p><b>'+r[0]+'</b></div>').join('')+'</div></div></section>'
 +'<section class="fxm-cta"><div class="wrap fxm-ctain reveal"><div><div class="kick">'+esc(b[1])+'</div><h2>Ready when you are</h2><p>'+esc(name)+' · call or WhatsApp us, we reply quickly.</p></div><div class="cta"><span class="btn">'+esc(b[7])+'</span><span class="btn o">Chat on WhatsApp</span></div></div></section>';
}

/* L5 Hologram AR: camera-viewfinder hero with AR markers */
function L5(b,name){ const o=b[8], g=b[3];
 return dock(b)+'<div class="fxnav">'+nav(b,name)+'</div>'
 +'<div class="hero ar"><div class="view reveal"><div class="feed">'+fill(img(g,'kb'))+'</div><div class="grid"></div>'
 +'<i class="k k1"></i><i class="k k2"></i><i class="k k3"></i><i class="k k4"></i><div class="scan"></div>'
 +'<div class="rec">● AR LIVE</div>'
 +'<div class="pin p1 floaty"><i></i><b>'+b[9][0]+' '+esc(o[0])+'</b></div>'
 +'<div class="pin p2 floaty" style="animation-delay:-2s"><i></i><b>'+b[9][1]+' '+esc(o[1])+'</b></div>'
 +'<div class="pin p3 floaty" style="animation-delay:-3.5s"><i></i><b>'+b[9][2]+' '+esc(o[2])+'</b></div>'
 +'<div class="cap"><div class="kick">Augmented reality experience · '+esc(b[1])+'</div><h1>'+T(b)+'</h1><p>'+esc(name)+' · '+esc(o[0])+', '+esc(o[1]).toLowerCase()+' and '+esc(o[2]).toLowerCase()+'.</p><div class="cta"><span class="btn">'+esc(b[7])+'</span><span class="btn o">View in AR</span></div></div>'
 +'</div></div>'
 +'<section class="sec"><div class="wrap"><div class="kick">Explore</div><h2 style="margin:8px 0 24px">Point, look and choose</h2><div class="grid3">'+cards(b,g)+'</div></div></section>'
 +more(b,name)+footer(b,name); }

/* L6 Neon Grid: cyber grid floor, glowing outlines */
function L6(b,name){ const o=b[8], g=b[3];
 return dock(b)+'<div class="fxnav">'+nav(b,name)+'</div>'
 +'<div class="hero neon"><div class="floor"></div><div class="sun"></div>'
 +'<div class="tx reveal"><div class="kick">// '+esc(b[1])+'</div><h1>'+T(b)+'</h1><p>'+esc(name)+' brings '+esc(o[0]).toLowerCase()+', '+esc(o[1]).toLowerCase()+' and '+esc(o[2]).toLowerCase()+'.</p><div class="cta"><span class="btn">'+esc(b[7])+'</span><span class="btn o">WhatsApp us</span></div></div>'
 +'<div class="pic reveal"><div class="frame">'+fill(img(g,'kb'))+'</div></div></div>'
 +'<div class="neonstrip">'+o.concat(o).map(x=>'<span>'+esc(x)+'</span>').join('<i>◆</i>')+'</div>'
 +'<section class="sec"><div class="wrap"><div class="kick">Services</div><h2 style="margin:8px 0 24px">What we offer</h2><div class="grid3">'+cards(b,g)+'</div></div></section>'
 +more(b,name)+footer(b,name); }

/* L7 Orbit Portal: circular portal photo with orbiting rings and satellites */
function L7(b,name){ const o=b[8], g=b[3];
 return dock(b)+'<div class="fxnav">'+nav(b,name)+'</div>'
 +'<div class="hero orbit"><div class="tx reveal"><div class="kick">'+esc(b[1])+' · A new dimension</div><h1>'+T(b)+'</h1><p>Welcome to '+esc(name)+'. '+esc(o[0])+', '+esc(o[1]).toLowerCase()+' and '+esc(o[2]).toLowerCase()+'.</p><div class="cta"><span class="btn">'+esc(b[7])+' →</span></div></div>'
 +'<div class="portal reveal"><div class="ring r1"></div><div class="ring r2"></div><div class="ring r3"></div><div class="core">'+fill(img(g,'kb'))+'</div>'
 +'<div class="sat s1 floaty"><i>'+b[9][0]+'</i>'+esc(o[0])+'</div><div class="sat s2 floaty" style="animation-delay:-1.6s"><i>'+b[9][1]+'</i>'+esc(o[1])+'</div><div class="sat s3 floaty" style="animation-delay:-3s"><i>'+b[9][2]+'</i>'+esc(o[2])+'</div></div></div>'
 +'<section class="sec"><div class="wrap"><div class="kick">Around you</div><h2 style="margin:8px 0 24px">Everything in one orbit</h2><div class="grid3">'+cards(b,g)+'</div></div></section>'
 +more(b,name)+footer(b,name); }

/* L8 Holo Panels: stacked floating glass panels in 3D perspective */
function L8(b,name){ const o=b[8], g=b[3];
 return dock(b)+'<div class="fxnav">'+nav(b,name)+'</div>'
 +'<div class="hero holo"><div class="tx reveal"><div class="kick">Holographic · '+esc(b[1])+'</div><h1>'+T(b)+'</h1><p>'+esc(name)+' · '+esc(o[0])+', '+esc(o[1]).toLowerCase()+' and '+esc(o[2]).toLowerCase()+'.</p><div class="cta"><span class="btn">'+esc(b[7])+'</span><span class="btn o">See more</span></div></div>'
 +'<div class="deck reveal"><div class="pnl a">'+fill(img(g,'kb'))+'<span>'+esc(o[0])+'</span></div><div class="pnl bb">'+fill(img(altPhoto(b,1)))+'<span>'+esc(o[1])+'</span></div><div class="pnl c">'+fill(img(altPhoto(b,2)))+'<span>'+esc(o[2])+'</span></div><div class="glow"></div></div></div>'
 +'<section class="sec"><div class="wrap"><div class="kick">Services</div><h2 style="margin:8px 0 24px">Choose what you need</h2><div class="grid3">'+cards(b,g)+'</div></div></section>'
 +more(b,name)+footer(b,name); }

/* L9 Command HUD: dashboard-style hero with gauges and data panels */
function L9(b,name){ const o=b[8], g=b[3];
 return dock(b)+'<div class="fxnav">'+nav(b,name)+'</div>'
 +'<div class="hero hud"><div class="top reveal"><div><div class="kick">▸ '+esc(b[1])+' · Online</div><h1>'+T(b)+'</h1></div><div class="cta"><span class="btn">'+esc(b[7])+'</span></div></div>'
 +'<div class="panels reveal"><div class="main">'+fill(img(g,'kb'))+'<div class="cross"></div><div class="lbl">'+esc(name)+'</div></div>'
 +'<div class="side">'+o.slice(0,4).map((x,i)=>'<div class="row"><i>'+b[9][i]+'</i><div><b>'+esc(x)+'</b><div class="bar"><u style="width:'+(92-i*13)+'%"></u></div></div></div>').join('')+'</div>'
 +'<div class="gauge"><div class="dial"><b>★ 4.9</b><span>Rating</span></div><div class="dial d2"><b>24/7</b><span>Enquiries</span></div></div></div></div>'
 +'<section class="sec"><div class="wrap"><div class="kick">Modules</div><h2 style="margin:8px 0 24px">All services</h2><div class="grid3">'+cards(b,g)+'</div></div></section>'
 +more(b,name)+footer(b,name); }

/* L10 Liquid Chrome: glossy metallic curves, iridescent light */
function L10(b,name){ const o=b[8], g=b[3];
 return dock(b)+'<div class="fxnav">'+nav(b,name)+'</div>'
 +'<div class="hero chrome"><div class="blob b1"></div><div class="blob b2"></div>'
 +'<div class="tx reveal"><div class="kick">'+esc(b[1])+'</div><h1>'+T(b)+'</h1><p>'+esc(name)+' · '+esc(o[0])+', '+esc(o[1]).toLowerCase()+' and '+esc(o[2]).toLowerCase()+'.</p><div class="cta"><span class="btn">'+esc(b[7])+'</span><span class="btn o">Contact</span></div></div>'
 +'<div class="lens reveal"><div class="l l1">'+fill(img(g,'kb'))+'</div><div class="l l2 floaty">'+fill(img(altPhoto(b,1)))+'</div></div></div>'
 +'<section class="sec"><div class="wrap"><div class="kick">Highlights</div><h2 style="margin:8px 0 24px">Made to shine</h2><div class="grid3">'+cards(b,g)+'</div></div></section>'
 +more(b,name)+footer(b,name); }

/* L11 Spatial Depth: full photo with layered depth cards and parallax */
function L11(b,name){ const o=b[8], g=b[3];
 return '<div class="hero spatial"><div class="bg">'+fill(img(g,'kb'))+'</div><div class="shade"></div>'
 +'<div class="fxnav">'+nav(b,name)+'</div>'
 +'<div class="tx reveal"><div class="kick">Spatial · '+esc(b[1])+'</div><h1>'+T(b)+'</h1><p>'+esc(name)+'</p><span class="btn">'+esc(b[7])+'</span></div>'
 +'<div class="layers reveal">'+o.slice(0,3).map((x,i)=>'<div class="lay l'+(i+1)+' floaty" style="animation-delay:-'+(i*1.4)+'s"><div class="im">'+fill(img(i?altPhoto(b,i):g))+'</div><b>'+b[9][i]+' '+esc(x)+'</b></div>').join('')+'</div></div>'
 +'<section class="sec"><div class="wrap"><div class="kick">Services</div><h2 style="margin:8px 0 24px">Explore '+esc(name)+'</h2><div class="grid3">'+cards(b,g)+'</div></div></section>'
 +more(b,name)+footer(b,name); }

/* L12 Data Stream: vertical light streams, split type, mosaic tiles */
function L12(b,name){ const o=b[8], g=b[3];
 const t=T(b), w=t.split(' '); const half=Math.ceil(w.length/2);
 return dock(b)+'<div class="fxnav">'+nav(b,name)+'</div>'
 +'<div class="hero stream"><div class="lines">'+Array.from({length:14},(_,i)=>'<i style="left:'+(i*7+2)+'%;animation-delay:-'+(i*0.37).toFixed(2)+'s"></i>').join('')+'</div>'
 +'<div class="tx reveal"><div class="kick">'+esc(b[1])+' // digital</div><h1><span>'+w.slice(0,half).join(' ')+'</span><span class="o">'+w.slice(half).join(' ')+'</span></h1><p>'+esc(name)+' · '+esc(o[0])+', '+esc(o[1]).toLowerCase()+' and '+esc(o[2]).toLowerCase()+'.</p><div class="cta"><span class="btn">'+esc(b[7])+'</span></div></div>'
 +'<div class="mosaic reveal"><div class="m m1">'+fill(img(g,'kb'))+'</div><div class="m m2">'+fill(img(altPhoto(b,1)))+'</div><div class="m m3">'+fill(img(altPhoto(b,3)))+'</div><div class="m m4"><b>'+b[9][0]+'</b>'+esc(o[0])+'</div></div></div>'
 +'<section class="sec"><div class="wrap"><div class="kick">Services</div><h2 style="margin:8px 0 24px">What we do</h2><div class="grid3">'+cards(b,g)+'</div></div></section>'
 +more(b,name)+footer(b,name); }

/* ===== L20 Glass Dock: frosted-glass app-style site with a floating glass sidebar ===== */
function L20(b,name){ const o=b[8], g=b[3];
 const items=[['⌂','Home'],[b[9][0],'Services'],['▦','Gallery'],['★','Reviews'],['✆','Contact']];
 return '<div class="gd-bg">'+fill(img(g))+'</div>'
 +'<div class="gd"><aside class="gd-side"><div class="gd-logo">'+esc(name.trim().slice(0,1).toUpperCase())+'</div>'
 +items.map((x,i)=>'<span class="gd-it'+(i===0?' on':'')+'"><i>'+x[0]+'</i><em>'+x[1]+'</em></span>').join('')
 +'<span class="gd-book">'+esc(b[7])+'</span></aside>'
 +'<div class="gd-main"><header class="gd-top"><b>'+esc(name)+'</b><span class="gd-pill">● Open today</span></header>'
 +'<div class="gd-hero glass reveal"><div class="kick">'+esc(b[1])+'</div><h1>'+T(b)+'</h1><p>'+esc(name)+' · '+esc(o[0])+', '+esc(o[1]).toLowerCase()+' and '+esc(o[2]).toLowerCase()+'.</p><div class="cta"><span class="btn">'+esc(b[7])+'</span><span class="btn o">WhatsApp us</span></div>'
 +'<div class="gd-chips"><span class="glass">★ 4.9 rating</span><span class="glass">⚡ Replies in 15 min</span><span class="glass">✓ Trusted locally</span></div></div>'
 +'<div class="gd-tiles">'+o.map((x,i)=>'<div class="gd-tile reveal">'+fill(img(svcPic(b,i)))+'<div class="glass"><i>'+b[9][i]+'</i><b>'+esc(x)+'</b><small>Enquire →</small></div></div>').join('')+'</div>'
 +'</div></div>'
 +more(b,name)+footer(b,name); }

/* ===== L21 Exploded Layers: photo layers in 3D that spread apart as you scroll ===== */
function L21(b,name){ const o=b[8], g=b[3];
 const ls=[g,svcPic(b,0),svcPic(b,1),svcPic(b,2)];
 return '<div class="fxnav">'+nav(b,name)+'</div>'
 +'<div class="hero ex"><div class="ex-txt reveal"><div class="kick">'+esc(b[1])+' · built in layers</div><h1>'+T(b)+'</h1><p>Every part of '+esc(name)+', one layer at a time: '+esc(o[0]).toLowerCase()+', '+esc(o[1]).toLowerCase()+' and '+esc(o[2]).toLowerCase()+'.</p><div class="cta"><span class="btn">'+esc(b[7])+'</span><span class="btn o">Explore</span></div></div>'
 +'<div class="ex-stage"><div class="ex-stack">'+ls.map((p,i)=>'<div class="ex-l ex-l'+i+'">'+fill(img(p))+'<span>0'+(i+1)+' · '+esc(i?o[i-1]:name)+'</span></div>').join('')+'</div><div class="ex-shadow"></div><div class="ex-cap">Exploded view</div></div></div>'
 +'<section class="sec ex-list"><div class="wrap"><div class="kick">Layer by layer</div><h2>Everything you get</h2><div class="ex-rows">'
 +o.map((x,i)=>'<div class="ex-row reveal"><b>0'+(i+1)+'</b><div><h3>'+esc(x)+'</h3><p>'+esc(x)+' at '+esc(name)+', planned with care and delivered on time.</p></div><div class="ex-th">'+fill(img(svcPic(b,i)))+'</div></div>').join('')
 +'</div></div></section>'
 +more(b,name)+footer(b,name); }

/* ===== L22 Agency Studio: huge type, a glassy pill navbar, scrolling headline and scroll-revealed work ===== */
function L22(b,name){ const o=b[8], g=b[3];
 const w=name.trim().split(/\s+/); const last=w.pop(); const first=w.join(' ')||last;
 return '<div class="ag-navwrap"><nav class="ag-nav"><b>'+esc(name)+'</b><span>Home</span><span>Services</span><span>Work</span><span>Contact</span><i class="btn">'+esc(b[7])+'</i></nav></div>'
 +'<div class="hero ag"><div class="kick">'+esc(b[1])+' — since day one</div>'
 +'<h1 class="ag-big"><span>'+esc(first)+'</span><span class="ag-pic">'+fill(img(g))+'</span><br><span class="ag-out">'+esc(w.length?last:'& co.')+'</span> <span>✦</span></h1>'
 +'<div class="ag-sub"><p>'+T(b)+'. '+esc(o[0])+', '+esc(o[1]).toLowerCase()+' and more, done beautifully.</p><span class="ag-scroll">Scroll ↓</span></div></div>'
 +'<div class="ag-marq"><div>'+[0,1].map(()=>o.map(x=>'<span>'+esc(x)+'</span><i>✦</i>').join('')).join('')+'</div></div>'
 +'<section class="sec ag-work"><div class="wrap"><div class="kick">Selected work</div><h2>What we are known for</h2>'
 +o.slice(0,4).map((x,i)=>'<div class="ag-item'+(i%2?' r':'')+'"><div class="ag-ph">'+fill(img(svcPic(b,i)))+'</div><div class="ag-t reveal"><small>0'+(i+1)+' / 04</small><h3>'+esc(x)+'</h3><p>'+esc(x)+' at '+esc(name)+': thoughtful, quick and made for you.</p><span class="btn o">Enquire →</span></div></div>').join('')
 +'</div></section>'
 +'<section class="sec ag-list"><div class="wrap"><div class="kick">Services</div>'+o.map((x,i)=>'<div class="ag-li"><span>0'+(i+1)+'</span><b>'+esc(x)+'</b><i>→</i></div>').join('')+'</div></section>'
 +more(b,name)+footer(b,name); }

/* ===== L23 3D Carousel: a ring of photos turning in 3D ===== */
function L23(b,name){ const o=b[8], g=b[3];
 const ph=[g].concat([0,1,2,3,4,5].map(i=>svcPic(b,i))).concat([svcPic(b,0)]);
 return '<div class="fxnav">'+nav(b,name)+'</div>'
 +'<div class="hero cr"><div class="cr-txt reveal"><div class="kick">'+esc(b[1])+' · in 3D</div><h1>'+T(b)+'</h1><p>'+esc(name)+' · '+esc(o[0])+', '+esc(o[1]).toLowerCase()+' and '+esc(o[2]).toLowerCase()+'.</p><div class="cta"><span class="btn">'+esc(b[7])+'</span><span class="btn o">See all</span></div></div>'
 +'<div class="cr-stage"><div class="cr-ring">'+ph.map((p,i)=>'<div class="cr-it" style="--i:'+i+'">'+fill(img(p))+'<span>'+esc(i===0?name:o[(i-1)%6])+'</span></div>').join('')+'</div><div class="cr-floor"></div></div></div>'
 +'<section class="sec"><div class="wrap"><div class="kick">Services</div><h2 style="margin:8px 0 24px">Spin through what we offer</h2><div class="grid3">'+cards(b,g)+'</div></div></section>'
 +more(b,name)+footer(b,name); }

/* ===== L24 Photo Tunnel: the business photos form a 3D tunnel, headline in the middle ===== */
function L24(b,name){ const o=b[8], g=b[3];
 const ph=[g].concat([0,1,2,3,4,5].map(i=>svcPic(b,i)));
 const ring=(d,n)=>'<div class="tn-ring" style="--d:'+d+'">'+Array.from({length:8},(_,i)=>'<div class="tn-p" style="--a:'+(i*45)+'deg">'+fill(img(ph[(i+n)%ph.length]))+'</div>').join('')+'</div>';
 return '<div class="fxnav">'+nav(b,name)+'</div>'
 +'<div class="hero tn"><div class="tn-stage">'+ring(0,0)+ring(1,3)+ring(2,5)+'</div><div class="tn-vig"></div>'
 +'<div class="tn-txt"><div class="kick">'+esc(b[1])+' · step inside</div><h1>'+T(b)+'</h1><p>'+esc(name)+' · '+esc(o[0])+', '+esc(o[1]).toLowerCase()+' and more.</p><div class="cta"><span class="btn">'+esc(b[7])+'</span><span class="btn o">Take the tour</span></div></div></div>'
 +'<section class="sec"><div class="wrap"><div class="kick">Inside</div><h2 style="margin:8px 0 24px">A closer look at what we do</h2><div class="grid3">'+cards(b,g)+'</div></div></section>'
 +more(b,name)+footer(b,name); }

/* ===== L25 Lava Blobs: glossy blobs flowing behind a bold headline ===== */
function L25(b,name){ const o=b[8];
 return '<div class="lv-nav"><b>'+esc(name)+'</b><span>Menu</span><span>Story</span><span>Visit</span><i class="btn">'+esc(b[7])+'</i></div>'
 +'<div class="hero lv"><div class="lv-goo"><i class="b1"></i><i class="b2"></i><i class="b3"></i><i class="b4"></i><i class="b5"></i></div>'
 +'<div class="lv-txt"><div class="kick">● '+esc(b[1])+'</div><h1>'+T(b)+'</h1><p>'+esc(name)+' · '+esc(o[0])+', '+esc(o[1]).toLowerCase()+' and more.</p><div class="cta"><span class="btn">'+esc(b[7])+'</span><span class="btn o">Find us</span></div></div>'
 +'<div class="lv-chips">'+o.slice(0,4).map((x,i)=>'<span><i style="--h:'+(i*70)+'deg"></i>'+esc(x)+'</span>').join('')+'</div></div>'
 +'<section class="sec"><div class="wrap"><div class="kick">Favourites</div><h2 style="margin:8px 0 24px">Our most loved</h2><div class="grid3">'+cards(b)+'</div></div></section>'
 +more(b,name)+footer(b,name); }

/* ===== L26 Day & Night: a before/after hero that sweeps between a day look and a night look ===== */
function L26(b,name){ const o=b[8], g=b[3];
 const half=(cls,lab,h)=>'<div class="dn-side '+cls+'"><div class="dn-in"><div class="kick">'+lab+'</div><h1>'+h+'</h1><p>'+esc(name)+' · '+esc(o[0])+' and '+esc(o[1]).toLowerCase()+'.</p><span class="btn">'+esc(b[7])+'</span></div></div>';
 return '<div class="fxnav">'+nav(b,name)+'</div>'
 +'<div class="hero dn"><div class="dn-photo">'+fill(img(g))+'</div>'+half('day','Day','Open early.')+half('night','Night','Here till late.')
 +'<div class="dn-handle"><i>‹ ›</i></div><span class="dn-tag t1">DAY</span><span class="dn-tag t2">NIGHT</span></div>'
 +'<section class="sec"><div class="wrap"><div class="kick">Around the clock</div><h2 style="margin:8px 0 24px">From morning to evening</h2><div class="grid3">'+cards(b,g)+'</div></div></section>'
 +more(b,name)+footer(b,name); }

/* ===== L27 Product Launch: Apple-style black launch page, one big photo, big spec numbers ===== */
function L27(b,name){ const o=b[8], g=b[3];
 const w=T(b).split(' '); const h1=w.slice(0,Math.ceil(w.length/2)).join(' ')+'<br><span>'+w.slice(Math.ceil(w.length/2)).join(' ')+'</span>';
 return '<div class="pl-nav"><b>'+esc(name)+'</b><span>Overview</span><span>Features</span><span>Specs</span><i class="btn">'+esc(b[7])+'</i></div>'
 +'<div class="hero pl"><div class="pl-txt"><small>'+esc(b[1]).toUpperCase()+' — NEW</small><h1>'+h1+'</h1><p>'+esc(o[0])+', '+esc(o[1]).toLowerCase()+' and '+esc(o[2]).toLowerCase()+'. Designed around you.</p></div>'
 +'<div class="pl-obj">'+fill(img(g))+'<i class="pl-glow"></i></div>'
 +'<div class="pl-specs"><div><b>4.9</b><small>RATING</small></div><div><b>24/7</b><small>WHATSAPP</small></div><div><b>15m</b><small>REPLY TIME</small></div><div><b>100%</b><small>CARE</small></div></div></div>'
 +'<section class="pl-feat"><div class="wrap">'+o.slice(0,3).map((x,i)=>'<div class="pl-row'+(i%2?' r':'')+'"><div class="pl-ph">'+fill(img(svcPic(b,i)))+'</div><div class="reveal"><small>0'+(i+1)+'</small><h2>'+esc(x)+'.</h2><p>'+esc(x)+' at '+esc(name)+' — crafted with precision, delivered with care.</p></div></div>').join('')+'</div></section>'
 +more(b,name)+footer(b,name); }

/* ===== L28 Sci-fi HUD: cinematic dark stage, angled frame corners, stat dial, side icon rail ===== */
function L28(b,name){ const o=b[8], g=b[3];
 return '<div class="hud-frame"><i class="c tl"></i><i class="c tr"></i><i class="c bl"></i><i class="c br"></i>'
 +'<div class="hud-top"><span>◎ ⌕</span><b>'+esc(name).toUpperCase()+'</b><span>♫ ✕</span></div>'
 +'<div class="hero hud"><div class="hud-obj">'+fill(img(g))+'</div>'
 +'<div class="hud-txt"><h1>'+T(b)+'</h1><p>'+esc(name)+' introduces '+esc(o[0]).toLowerCase()+', '+esc(o[1]).toLowerCase()+' and more.</p><span class="btn o">'+esc(b[7])+'</span></div>'
 +'<div class="hud-dial"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="42"/><circle class="v" cx="50" cy="50" r="42"/></svg><b>98%</b><small>Happy customers</small></div>'
 +'<div class="hud-rail">'+b[9].slice(0,5).map((x,i)=>'<i'+(i===0?' class="on"':'')+'>'+x+'</i>').join('')+'</div>'
 +'<div class="hud-card"><small>READ MORE</small><div>'+fill(img(svcPic(b,1)))+'</div><span>'+esc(o[1])+'</span></div></div></div>'
 +'<section class="sec"><div class="wrap"><div class="kick">Systems</div><h2 style="margin:8px 0 24px">What we offer</h2><div class="grid3">'+cards(b,g)+'</div></div></section>'
 +more(b,name)+footer(b,name); }

/* ===== L29 Split-flap Board: the headline flips letter by letter like an airport board ===== */
function L29(b,name){ const o=b[8];
 const word=(name.trim().split(/\s+/).sort((a,c)=>c.length-a.length)[0]||'WELCOME').toUpperCase().slice(0,10);
 return '<div class="fxnav">'+nav(b,name)+'</div>'
 +'<div class="hero sf"><p class="sf-pre">We are</p><div class="sf-board">'+word.split('').map((c,i)=>'<span style="--i:'+i+'"><b>'+esc(c)+'</b></span>').join('')+'</div>'
 +'<div class="kick sf-k">'+esc(b[1])+' · open today</div>'
 +'<div class="sf-dep"><div class="sf-h"><span>SERVICE</span><span>STATUS</span><span>GATE</span></div>'+o.slice(0,4).map((x,i)=>'<div class="sf-r"><span>'+esc(x)+'</span><span class="ok">● AVAILABLE</span><span>0'+(i+1)+'</span></div>').join('')+'</div>'
 +'<div class="cta" style="justify-content:center"><span class="btn">'+esc(b[7])+'</span><span class="btn o">WhatsApp us</span></div></div>'
 +'<section class="sec"><div class="wrap"><div class="kick">Services</div><h2 style="margin:8px 0 24px">What we offer</h2><div class="grid3">'+cards(b)+'</div></div></section>'
 +more(b,name)+footer(b,name); }

/* ===== L30 Spotlight: a dark page where a moving torch beam reveals the photo ===== */
function L30(b,name){ const o=b[8], g=b[3];
 return '<div class="fxnav">'+nav(b,name)+'</div>'
 +'<div class="hero sp"><div class="sp-photo">'+fill(img(g))+'</div><div class="sp-dark"></div>'
 +'<div class="sp-txt"><div class="kick">'+esc(b[1])+'</div><h1>'+T(b)+'</h1><p>Look closer. '+esc(name)+' · '+esc(o[0]).toLowerCase()+', '+esc(o[1]).toLowerCase()+' and more.</p><div class="cta"><span class="btn">'+esc(b[7])+'</span><span class="btn o">Discover</span></div></div></div>'
 +'<section class="sec sp-cards"><div class="wrap"><div class="kick">Revealed</div><h2 style="margin:8px 0 24px">Hover to light them up</h2><div class="grid3">'+cards(b,g)+'</div></div></section>'
 +more(b,name)+footer(b,name); }

/* ===== L31 Aurora Lines: flowing line waves over a soft aurora glow ===== */
function L31(b,name){ const o=b[8];
 const lines=Array.from({length:16},(_,i)=>'<path d="M-50 '+(180+i*9)+' C 250 '+(40+i*14)+', 550 '+(420-i*12)+', 1350 '+(120+i*10)+'" style="--i:'+i+'"/>').join('');
 return '<div class="fxnav">'+nav(b,name)+'</div>'
 +'<div class="hero au"><div class="au-glow"></div><svg class="au-lines" viewBox="0 0 1280 560" preserveAspectRatio="none">'+lines+'</svg>'
 +'<div class="au-txt"><span class="au-pill">New · '+esc(b[1])+'</span><h1>'+T(b)+'</h1><p>'+esc(name)+' · '+esc(o[0])+', '+esc(o[1]).toLowerCase()+' and '+esc(o[2]).toLowerCase()+'.</p><div class="cta" style="justify-content:center"><span class="btn">'+esc(b[7])+'</span><span class="btn o">See more</span></div></div></div>'
 +'<section class="sec"><div class="wrap"><div class="kick">Services</div><h2 style="margin:8px 0 24px">Everything, beautifully simple</h2><div class="grid3">'+cards(b)+'</div></div></section>'
 +more(b,name)+footer(b,name); }

/* ===== L32 Glass Shatter: the hero photo assembles from glass shards ===== */
function L32(b,name){ const o=b[8], g=b[3];
 const sh=['0 0,42% 0,30% 38%,0 30%','42% 0,100% 0,100% 22%,58% 34%,30% 38%','0 30%,30% 38%,24% 72%,0 64%','30% 38%,58% 34%,66% 70%,24% 72%','58% 34%,100% 22%,100% 60%,66% 70%','0 64%,24% 72%,36% 100%,0 100%','24% 72%,66% 70%,72% 100%,36% 100%','66% 70%,100% 60%,100% 100%,72% 100%'];
 return '<div class="fxnav">'+nav(b,name)+'</div>'
 +'<div class="hero gs"><div class="gs-txt"><div class="kick">'+esc(b[1])+'</div><h1>'+T(b)+'</h1><p>'+esc(name)+' · '+esc(o[0])+', '+esc(o[1]).toLowerCase()+' and more.</p><div class="cta"><span class="btn">'+esc(b[7])+'</span><span class="btn o">Explore</span></div></div>'
 +'<div class="gs-art">'+sh.map((c,i)=>'<div class="gs-s" style="--i:'+i+';clip-path:polygon('+c+')">'+fill(img(g))+'</div>').join('')+'<i class="gs-shine"></i></div></div>'
 +'<section class="sec"><div class="wrap"><div class="kick">Collection</div><h2 style="margin:8px 0 24px">Made to be kept</h2><div class="grid3">'+cards(b,g)+'</div></div></section>'
 +more(b,name)+footer(b,name); }

/* ===== L33 Photo Trail: a trail of photos sweeps across a quiet page ===== */
function L33(b,name){ const o=b[8];
 const ph=[b[3]].concat([0,1,2,3,4,5].map(i=>svcPic(b,i)));
 return '<div class="pt-nav"><b>'+esc(name)+'</b><span>Work</span><span>About</span><span>Contact</span></div>'
 +'<div class="hero pt"><div class="pt-trail">'+ph.map((p,i)=>'<div class="pt-i" style="--i:'+i+'">'+fill(img(p))+'</div>').join('')+'</div>'
 +'<div class="pt-txt"><small>'+esc(b[1])+' — since day one</small><h1>'+T(b)+'</h1><div class="cta"><span class="btn">'+esc(b[7])+'</span><span class="btn o">Explore more</span></div></div></div>'
 +'<section class="sec"><div class="wrap"><div class="kick">Highlights</div><h2 style="margin:8px 0 24px">'+esc(o[0])+', '+esc(o[1]).toLowerCase()+' and more</h2><div class="grid3">'+cards(b)+'</div></div></section>'
 +more(b,name)+footer(b,name); }

/* ===== L34 Cloth Flag: the hero photo waves like a flag in the wind ===== */
function L34(b,name){ const o=b[8], g=b[3];
 return '<div class="fxnav">'+nav(b,name)+'</div>'
 +'<div class="hero cf"><div class="cf-txt"><div class="kick">'+esc(b[1])+'</div><h1>'+T(b)+'</h1><p>'+esc(name)+' · '+esc(o[0])+', '+esc(o[1]).toLowerCase()+' and more.</p><div class="cta"><span class="btn">'+esc(b[7])+'</span><span class="btn o">Our story</span></div></div>'
 +'<div class="cf-flag"><i class="cf-pole"></i>'+Array.from({length:14},(_,i)=>'<div class="cf-s" style="--i:'+i+'"><div style="left:'+(-i*100)+'%">'+fill(img(g))+'</div></div>').join('')+'</div></div>'
 +'<section class="sec"><div class="wrap"><div class="kick">What we offer</div><h2 style="margin:8px 0 24px">Flying our colours</h2><div class="grid3">'+cards(b,g)+'</div></div></section>'
 +more(b,name)+footer(b,name); }

/* ===== L35 Fluid Smoke: purple smoke swirling behind an editorial headline ===== */
function L35(b,name){ const o=b[8];
 const w=T(b).split(' '); const last=w.pop();
 return '<div class="fxnav">'+nav(b,name)+'</div>'
 +'<div class="hero fs"><div class="fs-smoke"><i></i><i></i><i></i><i></i></div>'
 +'<div class="fs-txt"><small>'+esc(b[1]).toUpperCase()+' · '+esc(name).toUpperCase()+'</small><h1>'+esc(w.join(' '))+' <em>'+esc(last)+'</em></h1><p>'+esc(o[0])+', '+esc(o[1]).toLowerCase()+' and '+esc(o[2]).toLowerCase()+' — for people who want it done properly.</p><div class="cta"><span class="btn">'+esc(b[7])+'</span><span class="btn o">Explore more</span></div></div>'
 +'<div class="fs-row">'+o.slice(0,3).map((x,i)=>'<div><small>0'+(i+1)+'</small><b>'+esc(x)+'</b></div>').join('')+'</div></div>'
 +'<section class="sec"><div class="wrap"><div class="kick">Services</div><h2 style="margin:8px 0 24px">What we do best</h2><div class="grid3">'+cards(b)+'</div></div></section>'
 +more(b,name)+footer(b,name); }

/* ===== L36 Fill-up: the headline fills with colour like a glass ===== */
function L36(b,name){ const o=b[8];
 return '<div class="fu-nav"><b>'+esc(name)+'</b><span>Shop</span><span>About</span><span>Find us</span><i class="btn">'+esc(b[7])+'</i></div>'
 +'<div class="hero fu"><small>'+esc(b[1])+'</small><h1 data-t="'+esc(T(b))+'">'+T(b)+'</h1><p>'+esc(name)+' · '+esc(o[0])+', '+esc(o[1]).toLowerCase()+' and more.</p><div class="cta" style="justify-content:center"><span class="btn">'+esc(b[7])+'</span><span class="btn o">Learn more</span></div>'
 +'<div class="fu-glass"><i></i></div></div>'
 +'<section class="sec"><div class="wrap"><div class="kick">Favourites</div><h2 style="margin:8px 0 24px">Filled with care</h2><div class="grid3">'+cards(b)+'</div></div></section>'
 +more(b,name)+footer(b,name); }

/* ===== L37 Sunset Scroll: the sky turns from day to sunset, the sun goes down ===== */
function L37(b,name){ const o=b[8], g=b[3];
 return '<div class="fxnav">'+nav(b,name)+'</div>'
 +'<div class="hero ss"><div class="ss-sky"></div><div class="ss-sun"></div><div class="ss-land">'+fill(img(g))+'</div>'
 +'<div class="ss-txt"><div class="kick">'+esc(b[1])+'</div><h1>'+T(b)+'</h1><p>'+esc(name)+' · '+esc(o[0])+', '+esc(o[1]).toLowerCase()+' and more.</p><div class="cta" style="justify-content:center"><span class="btn">'+esc(b[7])+'</span><span class="btn o">Explore</span></div></div></div>'
 +'<section class="sec"><div class="wrap"><div class="kick">Golden hour</div><h2 style="margin:8px 0 24px">Everything we offer</h2><div class="grid3">'+cards(b,g)+'</div></div></section>'
 +more(b,name)+footer(b,name); }

/* ===== L38 Bold Poster: red poster page, giant condensed name, photo in front ===== */
function L38(b,name){ const o=b[8], g=b[3];
 const word=(name.trim().split(/\s+/).sort((a,c)=>c.length-a.length)[0]||'BRAND').toUpperCase().slice(0,9);
 return '<div class="bp-nav"><b>'+esc(name).toUpperCase()+'</b><span>ABOUT</span><span>SERVICES</span><span>CONTACT</span><i class="btn">'+esc(b[7]).toUpperCase()+'</i></div>'
 +'<div class="hero bp"><div class="bp-word" style="--n:'+word.length+'">'+esc(word)+'</div><div class="bp-ph">'+fill(img(g))+'</div>'
 +'<div class="bp-foot"><p>'+esc(T(b)).toUpperCase()+'</p><span>'+o.slice(0,3).map(esc).join(' / ').toUpperCase()+'</span></div></div>'
 +'<div class="bp-tick"><div>'+Array.from({length:3},()=>o.map(x=>'<span>'+esc(x).toUpperCase()+' ✦</span>').join('')).join('')+'</div></div>'
 +'<section class="sec"><div class="wrap"><div class="kick">Services</div><h2 style="margin:8px 0 24px">Make room for bolder ideas</h2><div class="grid3">'+cards(b,g)+'</div></div></section>'
 +more(b,name)+footer(b,name); }

/* ===== L39 Lamp Glow: a glowing lamp beam lights the headline from above ===== */
function L39(b,name){ const o=b[8], g=b[3];
 return '<div class="fxnav">'+nav(b,name)+'</div>'
 +'<div class="hero lg"><div class="lg-lamp"><i class="lg-l"></i><i class="lg-r"></i><i class="lg-bar"></i><i class="lg-halo"></i></div>'
 +'<div class="lg-txt"><h1>'+T(b)+'</h1><p>'+esc(name)+' · '+esc(o[0])+', '+esc(o[1]).toLowerCase()+' and more.</p><div class="cta" style="justify-content:center"><span class="btn">'+esc(b[7])+'</span><span class="btn o">Learn more</span></div></div>'
 +'<div class="lg-ph">'+fill(img(g))+'</div></div>'
 +'<section class="sec"><div class="wrap"><div class="kick">Services</div><h2 style="margin:8px 0 24px">In the best light</h2><div class="grid3">'+cards(b,g)+'</div></div></section>'
 +more(b,name)+footer(b,name); }

/* ===== L40 Portfolio: terracotta page, big serif name, figure by the desk, journey timeline ===== */
function L40(b,name){ const o=b[8], g=b[3];
 return '<div class="pf-nav"><b>● '+esc(name)+'</b><span>About</span><span>Work</span><span>Journey</span><span>Contact</span></div>'
 +'<div class="hero pf"><div class="pf-txt"><small>// '+esc(b[1])+'</small><h1>'+esc(name)+'</h1><h2>'+T(b)+'</h2><p>'+esc(o[0])+', '+esc(o[1]).toLowerCase()+' and '+esc(o[2]).toLowerCase()+' — done with care, every single time.</p>'
 +'<div class="pf-meta"><span>CHENNAI, INDIA</span><span>● OPEN FOR BOOKINGS</span></div></div>'
 +'<div class="pf-fig"><div class="pf-ph">'+fill(img(g))+'</div><i class="pf-desk"></i></div></div>'
 +'<section class="pf-tl"><div class="wrap"><small>01 — JOURNEY</small><h2>Where we have grown</h2>'+o.slice(0,3).map((x,i)=>'<div class="pf-row"><span>'+(['Today','Then','Where it began'][i])+'</span><div><h3>'+esc(x)+'</h3><p>'+esc(x)+' at '+esc(name)+', built step by step with our customers.</p></div></div>').join('')+'</div></section>'
 +more(b,name)+footer(b,name); }

/* ===== L41 Product Dial: dark product stage with a ring of choices and a Buy button ===== */
function L41(b,name){ const o=b[8], g=b[3];
 return '<div class="pd-nav"><b>'+esc(name).toUpperCase()+'</b><span>HOME</span><span>FEATURES</span><span>'+(isShop(b)?'PRODUCTS':'SERVICES')+'</span><span>FAQ</span></div>'
 +'<div class="hero pd"><div class="pd-side"><span>'+o.slice(0,3).map(esc).join('</span><span>')+'</span></div>'
 +'<div class="pd-stage">'+fill(img(g))+'<span class="pd-tip">'+b[9][0]+' '+esc(o[0])+' ›</span></div>'
 +'<div class="pd-ring"><svg viewBox="0 0 200 400"><path d="M20 10 A190 190 0 0 1 20 390"/></svg>'+o.slice(0,4).map((x,i)=>'<i class="d'+i+(i===1?' on':'')+'" title="'+esc(x)+'">'+b[9][i]+'</i>').join('')+'</div>'
 +'<div class="pd-txt"><small>Introducing</small><h1>'+T(b)+'</h1><p>'+esc(name)+' · '+esc(o[0])+', '+esc(o[1]).toLowerCase()+' and more.</p></div>'
 +'<span class="pd-buy">'+esc(b[7]).toUpperCase()+'</span></div>'
 +'<section class="sec"><div class="wrap"><div class="kick">Choose yours</div><h2 style="margin:8px 0 24px">Every option, one place</h2><div class="grid3">'+cards(b,g)+'</div></div></section>'
 +more(b,name)+footer(b,name); }

/* ===== L42 Product Spin: giant word behind a spinning round showcase, price-style tag and arrows ===== */
function L42(b,name){ const o=b[8], g=b[3];
 const word=(o[0]||name).toUpperCase().slice(0,12);
 return '<div class="fxnav">'+nav(b,name)+'</div>'
 +'<div class="hero ps"><div class="ps-word" style="--n:'+Math.max(6,word.length)+'">'+esc(word)+'</div><div class="ps-ball">'+fill(img(g))+'<i></i></div>'
 +'<div class="ps-tag"><b>'+esc(o[0])+'</b><small>'+esc(b[1])+' · '+esc(name)+'</small><span class="btn">'+esc(b[7])+'</span></div>'
 +'<div class="ps-arrows"><i>‹</i><i>›</i></div><div class="ps-count">01 / 0'+Math.min(6,o.length)+'</div>'
 +'<div class="ps-cap"><h1>'+T(b)+'</h1></div></div>'
 +'<section class="sec"><div class="wrap"><div class="kick">The range</div><h2 style="margin:8px 0 24px">Spin through everything we offer</h2><div class="grid3">'+cards(b,g)+'</div></div></section>'
 +more(b,name)+footer(b,name); }

/* ===== L43 Cinematic Product: letterboxed film frame, slow macro camera moves, scene labels ===== */
function L43(b,name){ const o=b[8], g=b[3];
 return '<div class="fxnav">'+nav(b,name)+'</div>'
 +'<div class="hero cp"><div class="cp-film">'+fill(img(g))+'<i class="cp-bar t"></i><i class="cp-bar b"></i>'
 +'<span class="cp-lab l1">SCENE 01 · CAM 04 · 100 MM</span><span class="cp-lab l2">● REC</span><span class="cp-lab l3">'+esc(name).toUpperCase()+'</span></div>'
 +'<div class="cp-txt"><div class="kick">'+esc(b[1])+'</div><h1>'+T(b)+'</h1><p>'+esc(name)+' · '+esc(o[0])+', '+esc(o[1]).toLowerCase()+' and more.</p><div class="cta"><span class="btn">'+esc(b[7])+'</span><span class="btn o">Watch the film</span></div></div></div>'
 +'<section class="cp-scenes"><div class="wrap">'+o.slice(0,3).map((x,i)=>'<div class="cp-sc"><div>'+fill(img(svcPic(b,i)))+'</div><small>SCENE 0'+(i+2)+'</small><h3>'+esc(x)+'</h3></div>').join('')+'</div></section>'
 +more(b,name)+footer(b,name); }

/* ===== L44 Build-up: the hero photo rises floor by floor out of a construction grid ===== */
function L44(b,name){ const o=b[8], g=b[3];
 return '<div class="fxnav">'+nav(b,name)+'</div>'
 +'<div class="hero bu"><div class="bu-txt"><div class="kick">'+esc(b[1])+'</div><h1>'+T(b)+'</h1><p>'+esc(name)+' · '+esc(o[0])+', '+esc(o[1]).toLowerCase()+' and more. Built step by step, finished to last.</p><div class="cta"><span class="btn">'+esc(b[7])+'</span><span class="btn o">See progress</span></div>'
 +'<div class="bu-prog"><span>Foundation</span><span>Structure</span><span>Finishing</span><span>Handover</span></div></div>'
 +'<div class="bu-site"><div class="bu-grid"></div>'+Array.from({length:8},(_,i)=>'<div class="bu-f" style="--i:'+i+'"><div style="top:'+(-(7-i)*100)+'%">'+fill(img(g))+'</div></div>').join('')+'<i class="bu-crane"></i></div></div>'
 +'<section class="sec"><div class="wrap"><div class="kick">What we build</div><h2 style="margin:8px 0 24px">Floor by floor, detail by detail</h2><div class="grid3">'+cards(b,g)+'</div></div></section>'
 +more(b,name)+footer(b,name); }

/* ===== L45 Step Story: cream editorial slides, numbered steps, a pour falling into the photo ===== */
function L45(b,name){ const o=b[8], g=b[3];
 return '<div class="st-nav"><b>'+esc(name)+'</b><span>'+esc(o[0])+'</span><span>'+esc(o[1])+'</span><span>Visit</span><i class="btn">'+esc(b[7])+'</i></div>'
 +'<div class="hero st"><div class="st-dots"><i class="on"></i><i></i><i></i><i></i></div>'
 +'<div class="st-txt"><b>1.</b><h1>'+T(b)+'</h1><p>'+esc(name)+' · '+esc(o[0])+', '+esc(o[1]).toLowerCase()+' and more, made slowly and properly.</p><span class="btn">Learn more →</span></div>'
 +'<div class="st-art"><i class="st-pour"></i><div class="st-ph">'+fill(img(g))+'</div></div><span class="st-next">›</span></div>'
 +'<section class="st-steps"><div class="wrap">'+o.slice(0,3).map((x,i)=>'<div><b>'+(i+2)+'.</b><h3>'+esc(x)+'</h3><p>'+esc(x)+' at '+esc(name)+', step by step.</p></div>').join('')+'</div></section>'
 +more(b,name)+footer(b,name); }

/* ===== L46 Sky Flight: flying through sunset clouds, a plane crossing the sky ===== */
function L46(b,name){ const o=b[8], g=b[3];
 return '<div class="fxnav">'+nav(b,name)+'</div>'
 +'<div class="hero sk"><div class="sk-sky"></div><div class="sk-c c1"></div><div class="sk-c c2"></div><div class="sk-c c3"></div>'
 +'<svg class="sk-plane" viewBox="0 0 120 40"><path d="M4 22 L46 20 L70 4 L78 4 L64 20 L100 19 L110 10 L116 10 L110 22 L116 34 L110 34 L100 25 L64 24 L78 38 L70 38 L46 24 L4 22Z"/></svg>'
 +'<div class="sk-txt"><div class="kick">'+esc(b[1])+'</div><h1>'+T(b)+'</h1><p>'+esc(name)+' · '+esc(o[0])+', '+esc(o[1]).toLowerCase()+' and more.</p><div class="cta" style="justify-content:center"><span class="btn">'+esc(b[7])+'</span><span class="btn o">Explore</span></div></div>'
 +'<div class="sk-card">'+fill(img(g))+'</div></div>'
 +'<section class="sec"><div class="wrap"><div class="kick">Take off</div><h2 style="margin:8px 0 24px">Where we can take you</h2><div class="grid3">'+cards(b,g)+'</div></div></section>'
 +more(b,name)+footer(b,name); }

/* ===== L47 Product Over Type: white page, giant red headline, the photo rising out of the type ===== */
function L47(b,name){ const o=b[8], g=b[3];
 const w=T(b).split(' '); const big=(w.length>3?w.slice(-3):w).join(' ').toUpperCase().replace(/[.,!]/g,'');
 return '<div class="pt2-nav"><b>'+esc(name)+'</b><span>Our '+(isShop(b)?'products':'services')+'</span><span>About</span><span>Contact</span></div>'
 +'<div class="hero ot"><div class="ot-ph">'+fill(img(g))+'</div><div class="ot-word" style="--n:'+Math.max(8,big.length)+'">'+esc(big)+'</div>'
 +'<div class="ot-l"><b>'+esc(o[0]).toUpperCase()+'.</b><br>'+esc(o[1]).toUpperCase()+'.</div><div class="ot-r"><b>'+esc(b[1]).toUpperCase()+'.</b><br><span>'+esc(name).toUpperCase()+'.</span></div>'
 +'<div class="ot-cta"><span class="btn">'+esc(b[7])+'</span></div></div>'
 +'<section class="sec"><div class="wrap"><div class="kick">Our range</div><h2 style="margin:8px 0 24px">'+esc(T(b))+'</h2><div class="grid3">'+cards(b,g)+'</div></div></section>'
 +more(b,name)+footer(b,name); }

/* ===== L48 Property Explorer: building view with a level picker, units, status and tour buttons ===== */
function L48(b,name){ const o=b[8], g=b[3];
 return '<div class="pe-nav"><b>'+esc(name).toUpperCase()+'</b><span>'+esc(b[1])+' · Explore</span><i class="btn">'+esc(b[7])+'</i></div>'
 +'<div class="hero pe"><div class="pe-view">'+fill(img(g))+'<div class="pe-hl"></div><span class="pe-pin">● You are here</span></div>'
 +'<div class="pe-panel"><div class="pe-list"><small>LEVEL 1 · '+esc(b[1]).toUpperCase()+'</small>'+o.slice(0,4).map((x,i)=>'<div class="pe-u'+(i===0?' on':'')+'"><div><b>'+b[9][i]+' '+esc(x)+'</b><small>'+esc(name)+'</small></div><span class="'+(i===2?'few':'ok')+'">'+(i===2?'FEW LEFT':'AVAILABLE')+'</span></div>').join('')+'</div>'
 +'<div class="pe-det"><small>Selected</small><h1>'+T(b)+'</h1><p>'+esc(o[0])+' at '+esc(name)+'.</p><span class="pe-b gold">◈ Step inside (360° tour)</span><div class="pe-two"><span class="pe-b">✈ Drone view</span><span class="pe-b">☀ Sunset view</span></div><span class="pe-b wa">● Enquire on WhatsApp</span></div></div></div>'
 +'<section class="sec"><div class="wrap"><div class="kick">Explore</div><h2 style="margin:8px 0 24px">Everything, one tap away</h2><div class="grid3">'+cards(b,g)+'</div></div></section>'
 +more(b,name)+footer(b,name); }

/* ===== L49 Menu Book: an open menu page with gold corners, sprinkles falling around the photo ===== */
function L49(b,name){ const o=b[8], g=b[3];
 const dots=Array.from({length:22},(_,i)=>'<i style="--i:'+i+';left:'+((i*37)%100)+'%;--h:'+(i*47%360)+'deg"></i>').join('');
 return '<div class="fxnav">'+nav(b,name)+'</div>'
 +'<div class="hero mb"><div class="mb-book"><div class="mb-page"><span class="mb-c tl"></span><span class="mb-c tr"></span><span class="mb-c bl"></span><span class="mb-c br"></span>'
 +'<div class="mb-brand">'+esc(name)+'</div><div class="mb-sub">'+esc(b[1])+' · '+esc(T(b))+'</div>'
 +'<div class="mb-art"><div class="mb-fall">'+dots+'</div><div class="mb-ph">'+fill(img(g))+'</div></div>'
 +'<div class="mb-item">'+esc(o[0])+'</div><div class="mb-desc">'+esc(o[1])+' · '+esc(o[2])+' · and more</div><span class="btn">'+esc(b[7])+'</span></div></div></div>'
 +'<section class="sec"><div class="wrap"><div class="kick">On the menu</div><h2 style="margin:8px 0 24px">Turn the page</h2><div class="grid3">'+cards(b,g)+'</div></div></section>'
 +more(b,name)+footer(b,name); }

/* ===== L50 Golden Hour: big italic serif name over a sunset photo, side menu of highlights ===== */
function L50(b,name){ const o=b[8], g=b[3];
 return '<div class="gh-nav"><b>'+esc(name).toUpperCase()+'</b><span>'+esc(b[1])+'</span><i class="btn">'+esc(b[7])+'</i></div>'
 +'<div class="hero gh"><div class="gh-ph">'+fill(img(g))+'</div><div class="gh-sun"></div><div class="gh-shade"></div>'
 +'<div class="gh-side">'+o.slice(0,5).map((x,i)=>'<span'+(i===0?' class="on"':'')+'>'+esc(x)+'</span>').join('')+'</div>'
 +'<div class="gh-txt"><h1>'+esc(name)+'</h1><p>'+T(b)+'</p></div><span class="gh-tour">● Take the tour</span><span class="gh-foot">'+esc(o[0]).toUpperCase()+' · '+esc(o[1]).toUpperCase()+'</span></div>'
 +'<section class="sec"><div class="wrap"><div class="kick">The details</div><h2 style="margin:8px 0 24px">Made for the golden hour</h2><div class="grid3">'+cards(b,g)+'</div></div></section>'
 +more(b,name)+footer(b,name); }

/* ===== L51 View Picker: full-bleed photo with a glass "Choose your view" panel that cycles the view ===== */
function L51(b,name){ const o=b[8], g=b[3];
 const ph=[g].concat([0,1,2,3].map(i=>svcPic(b,i)));
 return '<div class="vp-nav"><b>'+esc(name).toUpperCase()+'</b><span>'+o.slice(0,3).map(esc).join('</span><span>')+'</span><i class="btn">'+esc(b[7])+'</i></div>'
 +'<div class="hero vp"><div class="vp-stack">'+ph.map((p,i)=>'<div class="vp-ph" style="--i:'+i+'">'+fill(img(p))+'</div>').join('')+'</div><div class="vp-shade"></div>'
 +'<div class="vp-txt"><small>'+esc(b[1]).toUpperCase()+' · CHENNAI</small><h1>'+T(b)+'</h1></div>'
 +'<div class="vp-panel"><b>Choose your view</b>'+ph.map((p,i)=>'<div class="vp-o" style="--i:'+i+'"><span>'+fill(img(p))+'</span>'+esc(i?o[i-1]:'Overview')+'</div>').join('')+'</div></div>'
 +'<section class="sec"><div class="wrap"><div class="kick">Every angle</div><h2 style="margin:8px 0 24px">See it your way</h2><div class="grid3">'+cards(b,g)+'</div></div></section>'
 +more(b,name)+footer(b,name); }

/* ===== L52 Sky Tower: an interactive 3D tower that turns slowly; every floor is a service. Tap a floor (on the tower or in the list) to lift it out and see it ===== */
function L52(b,name){ const o=b[8], g=b[3], n=o.slice(0,6), id='tw'+Math.floor(Math.random()*1e9);
 const ins=n.map((x,i)=>'<input class="tw-in" type="radio" name="'+id+'" id="'+id+'-'+i+'"'+(i===0?' checked':'')+'>').join('');
 const face=c=>'<span class="tw-fc '+c+'"></span>';
 const floors=n.map((x,i)=>'<label class="tw-f" for="'+id+'-'+i+'" style="--i:'+i+'" aria-label="'+esc(x)+'">'+face('fr')+face('bk')+face('rt')+face('lf')+'<span class="tw-tp"></span></label>').join('');
 const stars=Array.from({length:26},(_,i)=>'<i style="left:'+((i*53)%100)+'%;top:'+((i*31)%60)+'%;--d:'+(i%7)+'s"></i>').join('');
 return '<div class="fxnav">'+nav(b,name)+'</div>'
 +'<div class="hero tw">'+ins+'<div class="tw-sky">'+stars+'</div>'
 +'<div class="tw-txt"><div class="kick">'+esc(b[1])+'</div><h1>'+T(b)+'</h1><p>Welcome to '+esc(name)+'. Every floor of our tower is something we do. Tap a floor to step inside.</p>'
 +'<div class="tw-pk"><small>Explore the floors</small>'+n.map((x,i)=>'<label for="'+id+'-'+i+'"><b>'+String(i+1).padStart(2,'0')+'</b><span>'+esc(x)+'</span><i>&rarr;</i></label>').join('')+'</div>'
 +'<div class="cta"><span class="btn">'+esc(b[7])+'</span><span class="btn o">Chat on WhatsApp</span></div></div>'
 +'<div class="tw-stage"><div class="tw-glow"></div><div class="tw-fit"><div class="tw-tw">'+floors
 +'<div class="tw-crown">'+face('fr')+face('bk')+face('rt')+face('lf')+'<span class="tw-tp"></span><i class="tw-spire"></i></div><div class="tw-base"></div></div></div>'
 +'<div class="tw-info">'+n.map((x,i)=>'<div class="tw-ic"><div class="tw-ph">'+fill(img(svcPic(b,i)))+'</div><div><small>FLOOR '+String(i+1).padStart(2,'0')+'</small><b>'+esc(x)+'</b><p>'+esc(x)+' at '+esc(name)+'.</p></div></div>').join('')+'</div>'
 +'<span class="tw-hint">&#9757; Tap a floor</span></div></div>'
 +'<section class="sec"><div class="wrap"><div class="kick">Floor by floor</div><h2 style="margin:8px 0 24px">Everything under one roof</h2><div class="grid3">'+cards(b,g)+'</div></div></section>'
 +more(b,name)+footer(b,name); }

/* ===== L53 Scroll Story: full-screen scenes that change as you scroll (scroll-driven CSS; plays on its own where the browser has no scroll timelines) ===== */
function L53(b,name){ const o=b[8], g=b[3];
 const lines=['Made with care, from start to finish.','Done right, every single time.','Honest prices, no surprises.','Close to home, open every week.'];
 const sc=[{p:g,k:esc(b[1]),h:T(b),t:'Welcome to '+esc(name)+'. Scroll to see our story.',top:1}].concat([0,1,2,3].map(i=>({p:svcPic(b,i),k:String(i+1).padStart(2,'0')+' · '+esc(name),h:esc(o[i])+'.',t:lines[i]})));
 return '<div class="fxnav">'+nav(b,name)+'</div>'
 +'<div class="ss"><div class="ss-stage">'
 +sc.map((x,i)=>'<div class="ss-sc" style="--i:'+i+'">'+fill(img(x.p))+'</div>').join('')+'<div class="ss-shade"></div>'
 +sc.map((x,i)=>'<div class="ss-tx" style="--i:'+i+'"><small>'+x.k+'</small>'+(x.top?'<h1>'+x.h+'</h1>':'<h2>'+x.h+'</h2>')+'<p>'+x.t+'</p>'+(i===4?'<span class="btn">'+esc(b[7])+'</span>':'')+'</div>').join('')
 +'<span class="ss-pill">'+esc(b[7])+'</span><span class="ss-hint">Scroll &darr;</span>'
 +'<div class="ss-dots">'+sc.map((x,i)=>'<i style="--i:'+i+'"></i>').join('')+'</div><div class="ss-bar"><i></i></div>'
 +'</div></div>'
 +'<section class="sec"><div class="wrap"><div class="kick">The full story</div><h2 style="margin:8px 0 24px">Everything we do</h2><div class="grid3">'+cards(b,g)+'</div></div></section>'
 +more(b,name)+footer(b,name); }

/* ===== L54 Fluid Light: night photo, glowing mist that follows the cursor (a finger on phones), centred serif headline ===== */
function L54(b,name){ const o=b[8], g=b[3];
 return '<div class="fl-nav"><span>Home</span><span>'+esc(o[0])+'</span><b>'+esc(name).toUpperCase()+'</b><span>Gallery</span><span>Contact</span></div>'
 +'<div class="hero fl"><div class="fl-bg">'+fill(img(g,'kb'))+'</div><div class="fl-shade"></div><div class="fl-mist"><i></i><i></i><i></i></div><div class="fl-trail"></div><i class="fl-lines"></i>'
 +'<div class="fl-txt"><small>'+esc(b[1])+' · '+esc(name)+'</small><h1>'+T(b)+'</h1><div class="fl-form"><span>Your name</span><span>Phone number</span><i class="btn">'+esc(b[7])+' →</i></div></div>'
 +'<div class="fl-bar"><div><b>4.9★</b><small>Customer rating</small></div><div class="mid"><b>'+esc(o[0])+', '+esc(o[1]).toLowerCase()+' and more</b><small>Every visit at '+esc(name)+' is looked after in person, so all you have to do is enjoy it.</small></div><div class="r"><b>1200+</b><small>Happy customers</small></div></div></div>'
 +'<section class="sec"><div class="wrap"><div class="kick">Services</div><h2 style="margin:8px 0 24px">Worth the trip</h2><div class="grid3">'+cards(b,g)+'</div></div></section>'
 +more(b,name)+footer(b,name); }

/* ===== L55 Scroll Carousel: a curved wall of photos that turns as you scroll, then zooms out into a gallery ===== */
function L55(b,name){ const o=b[8], g=b[3];
 const ph=[g].concat([0,1,2,3,4,5].map(i=>svcPic(b,i))).concat([g,svcPic(b,0),svcPic(b,1)]);
 return '<div class="sc-nav"><b>'+esc(name)+'</b><span>Work</span><span>'+esc(o[0])+'</span><span>About</span><i class="btn">'+esc(b[7])+'</i></div>'
 +'<div class="hero sc"><div class="sc-txt"><div class="kick">'+esc(b[1])+' · our portfolio</div><h1>'+T(b)+'</h1><p>Scroll to turn the wall. '+esc(o[0])+', '+esc(o[1]).toLowerCase()+' and '+esc(o[2]).toLowerCase()+', one photo at a time.</p></div>'
 +'<div class="sc-stage"><div class="sc-ring">'+ph.map((p,i)=>'<div class="sc-it" style="--i:'+i+'">'+fill(img(p))+'<span><em>'+String(i+1).padStart(2,'0')+'</em>'+esc(i===0?name:o[(i-1)%6])+'</span></div>').join('')+'</div></div></div>'
 +'<section class="sc-zoom"><div class="wrap"><div class="kick">Explore</div><h2>Three ways to start</h2></div><div class="sc-zin">'+[0,1,2].map(i=>'<div class="sc-z" style="--i:'+i+'">'+fill(img(i===1?g:svcPic(b,i)))+'<span>'+esc(o[i]).toUpperCase()+'</span></div>').join('')+'</div></section>'
 +'<section class="sec"><div class="wrap"><div class="kick">Services</div><h2 style="margin:8px 0 24px">What we offer</h2><div class="grid3">'+cards(b,g)+'</div></div></section>'
 +more(b,name)+footer(b,name); }

/* ===== L56 Text Scramble: digital headline whose letters shuffle, then settle into the real words ===== */
function L56(b,name){ const o=b[8];
 const w=(S.tag||b[6]).split(' '), h=Math.ceil(w.length/2);
 const l1=esc(w.slice(0,h).join(' ')), l2=esc(w.slice(h).join(' '));
 return '<div class="tx-nav"><b data-scr>'+esc(name).toUpperCase()+'</b><span data-scr>WORK</span><span data-scr>SERVICES</span><span data-scr>CONTACT</span><i class="btn" data-scr>'+esc(b[7]).toUpperCase()+'</i></div>'
 +'<div class="hero tx"><i class="tx-glow"></i><i class="tx-glow g2"></i><div class="tx-txt"><h1><span class="o" data-scr>'+l1+'</span><span data-scr>'+l2+'</span></h1>'
 +'<div class="tx-side"><p>'+esc(name)+' — '+esc(o[0]).toLowerCase()+', '+esc(o[1]).toLowerCase()+' and '+esc(o[2]).toLowerCase()+', done with care and delivered on time.</p><span class="btn">'+esc(b[7])+'</span></div></div>'
 +'<div class="tx-tags"><span>'+esc(b[1]).toUpperCase()+'</span><span>CHENNAI · INDIA</span><span>OPEN 7 DAYS</span></div>'
 +'<div class="tx-row">'+[0,1].map(i=>'<div class="tx-card">'+fill(img(svcPic(b,i)))+'<span><em data-scr>'+esc(o[i]).toUpperCase()+'</em><small>0'+(i+1)+' / 06</small></span></div>').join('')+'</div></div>'
 +'<section class="sec tx-list"><div class="wrap"><div class="kick">Services</div>'+o.map((x,i)=>'<div class="tx-li"><small>0'+(i+1)+'</small><b data-scr>'+esc(x).toUpperCase()+'</b><span>→</span></div>').join('')+'</div></section>'
 +more(b,name)+footer(b,name); }

/* ===== L57 Mask Reveal: photos open up through a shape as they scroll into view ===== */
function L57(b,name){ const o=b[8], g=b[3];
 const w=T(b).split(' '); const last=w.pop();
 return '<div class="mr-nav"><b>'+esc(name)+'</b><span>About</span><span>Services</span><span>Projects</span><span>Contact</span><i class="btn">'+esc(b[7])+'</i></div>'
 +'<div class="hero mr"><div class="mr-txt"><small>'+esc(b[1])+'</small><h1><span class="mr-l"><span>'+w.join(' ')+'</span></span> <span class="mr-l"><em>'+last+'</em></span></h1></div>'
 +'<div class="mr-pic"><div class="mr-mask">'+fill(img(g))+'</div></div>'
 +'<div class="mr-sub"><p>'+esc(name)+' brings '+esc(o[0]).toLowerCase()+', '+esc(o[1]).toLowerCase()+' and '+esc(o[2]).toLowerCase()+' together, with honest prices and careful work.</p><div class="cta"><span class="btn">'+esc(b[7])+'</span><span class="btn o">Our projects</span></div></div></div>'
 +'<section class="sec mr-rows"><div class="wrap">'+[0,1,2].map(i=>'<div class="mr-row'+(i%2?' rev':'')+'"><div class="mr-ph">'+fill(img(svcPic(b,i)))+'</div><div class="mr-rt"><small>0'+(i+1)+'</small><h3>'+esc(o[i])+'</h3><p>'+esc(o[i])+' at '+esc(name)+', planned with you and finished with care.</p></div></div>').join('')+'</div></section>'
 +'<section class="sec"><div class="wrap"><div class="kick">More services</div><h2 style="margin:8px 0 24px">Everything in one place</h2><div class="grid3">'+cards(b,g)+'</div></div></section>'
 +more(b,name)+footer(b,name); }


/* ===== L58 Spice Plate: deep warm page, round main photo with small round "bowls" around it, a printed-menu style list ===== */
function L58(b,name){ const o=b[8], g=b[3], food=/food|restaurant|cafe|bakery|sweet|catering|biryani|cake|tiffin|mess|juice|kitchen|icecream/i.test(b[0]);
 const w=T(b).split(' '), cut=Math.max(1,Math.ceil(w.length*0.55));
 return '<div class="sp-nav"><b>'+esc(name)+'</b><span>'+(food?'Menu':isShop(b)?'Products':'Services')+'</span><span>About</span><span>Visit</span><i class="btn">'+esc(b[7])+'</i></div>'
 +'<div class="hero sp"><div class="sp-txt"><div class="kick">'+esc(b[1])+'</div><h1>'+w.slice(0,cut).join(' ')+' <em>'+w.slice(cut).join(' ')+'</em></h1>'
 +'<p>'+esc(o[0])+', '+esc(o[1])+' and '+esc(o[2])+(food?', made fresh every day at ':', with friendly service at ')+esc(name)+'.</p><div class="cta"><span class="btn">'+esc(b[7])+'</span><span class="btn o">See '+(food?'the menu':isShop(b)?'products':'services')+'</span></div></div>'
 +'<div class="sp-plate"><div class="sp-main">'+fill(img(g))+'</div>'+[0,1,2].map(i=>'<div class="sp-bowl b'+i+'">'+fill(img(svcPic(b,i)))+'</div>').join('')+'</div></div>'
 +'<section class="sp-menu"><div class="wrap"><div class="kick">'+(food?'Today at ':'At ')+esc(name)+'</div><h2>'+(food?'On the menu':isShop(b)?'What we sell':'What we do')+'</h2>'
 +'<div class="sp-list">'+o.map((x,i)=>'<div class="sp-li"><span class="sp-th">'+fill(img(svcPic(b,i)))+'</span><b>'+esc(x)+'</b><i></i><small>Ask us</small></div>').join('')+'</div></div></section>'
 +'<section class="sp-visit"><div class="wrap sp-vrow"><div><small>Find us</small><b>Chennai, Tamil Nadu</b></div><div><small>Open</small><b>Mon – Sat</b></div><div><small>'+(food?'Order':'Talk to us')+'</small><b>Call or WhatsApp</b></div></div></section>'
 +more(b,name)+footer(b,name); }

/* ===== L59 Care Desk: clean and calm, an info bar on top and an appointment card right in the hero ===== */
function L59(b,name){ const o=b[8], g=b[3];
 return '<div class="cd-top"><span>Open Mon – Sat</span><span>Call or WhatsApp us</span></div>'
 +'<div class="cd-nav"><b><i class="cd-plus"></i>'+esc(name)+'</b><span>'+(isShop(b)?'Products':'Services')+'</span><span>About</span><span>Contact</span><i class="btn">'+esc(b[7])+'</i></div>'
 +'<div class="hero cd"><div class="cd-txt"><div class="kick">'+esc(b[1])+'</div><h1>'+T(b)+'</h1><p>'+esc(o[0])+', '+esc(o[1])+' and '+esc(o[2])+', with quick replies and no long waits.</p>'
 +'<div class="cd-pic">'+fill(img(g))+'</div></div>'
 +'<div class="cd-book"><h3>'+esc(b[7])+'</h3><label>Your name</label><span class="in">Full name</span><label>Phone</label><span class="in">+91</span><label>I need</label><span class="in sel">'+esc(o[0])+'</span><span class="btn">Request a time</span><small>We confirm on WhatsApp</small></div></div>'
 +'<section class="sec cd-svc"><div class="wrap"><div class="kick">How we help</div><h2>Our services</h2><div class="cd-grid">'+o.map((x,i)=>'<div class="cd-c"><div class="ph">'+fill(img(svcPic(b,i)))+'</div><b>'+esc(x)+'</b><p>'+esc(x)+' at '+esc(name)+', explained clearly and done with care.</p></div>').join('')+'</div></div></section>'
 +'<section class="cd-hrs"><div class="wrap cd-hrow"><div><small>Weekdays</small><b>Mon – Fri</b></div><div><small>Saturday</small><b>Open</b></div><div><small>Where</small><b>Chennai, Tamil Nadu</b></div></div></section>'
 +more(b,name)+footer(b,name); }

/* ===== L60 Arch Studio: fashion-magazine feel, centred name, giant serif headline and two arch-shaped photos ===== */
function L60(b,name){ const o=b[8], g=b[3], col=isShop(b)||b[2]==='Beauty & Fitness';
 const w=T(b).split(' '), mid=Math.max(1,Math.floor(w.length/2));
 return '<div class="ar-nav"><div><span>'+(col?'New in':'About')+'</span><span>'+esc(o[0])+'</span></div><b>'+esc(name)+'</b><div><span>Visit</span><i class="btn">'+esc(b[7])+'</i></div></div>'
 +'<div class="hero ar2"><div class="ar-txt"><div class="kick">'+esc(b[1])+'</div><h1>'+w.slice(0,mid).join(' ')+' <em>'+w.slice(mid).join(' ')+'</em></h1><p>'+esc(o[0])+', '+esc(o[1])+' and '+esc(o[2])+', chosen with care at '+esc(name)+'.</p><span class="ar-link">'+(col?'View the collection':'See our work')+' →</span></div>'
 +'<div class="ar-arches"><div class="ar-a">'+fill(img(g))+'</div><div class="ar-a s">'+fill(img(svcPic(b,0)))+'</div></div></div>'
 +'<section class="ar-coll"><div class="wrap"><div class="kick">'+(col?'Collections':'Highlights')+'</div><h2>'+(col?'Our collections':'Our work')+'</h2><div class="ar-grid">'+[1,2,3,4].map(i=>'<div class="ar-it"><div class="ph">'+fill(img(svcPic(b,i)))+'</div><b>'+esc(o[i])+'</b><small>At '+esc(name)+'</small></div>').join('')+'</div></div></section>'
 +'<section class="ar-visit"><div class="wrap"><h2>Come see it in person</h2><p>'+esc(name)+' · Chennai, Tamil Nadu · Open Mon – Sat</p><span class="btn">'+esc(b[7])+'</span></div></section>'
 +more(b,name)+footer(b,name); }

/* ===== L61 Notebook Bold: graph-paper page, heavy capitals, highlighter marks and hard-shadow cards ===== */
function L61(b,name){ const o=b[8], g=b[3];
 const w=T(b).split(' '), hi=Math.min(w.length-1,1);
 const h=w.map((x,i)=>i===hi?'<mark>'+x+'</mark>':x).join(' ');
 return '<div class="nb-nav"><b>'+esc(name)+'</b><span>'+(b[2]==='Education'?'Courses':isShop(b)?'Products':'Services')+'</span><span>About</span><span>Contact</span><i class="btn">'+esc(b[7])+'</i></div>'
 +'<div class="hero nb"><div class="nb-txt"><div class="kick">'+esc(b[1])+'</div><h1>'+h+'</h1><p>'+esc(o[0])+', '+esc(o[1])+' and '+esc(o[2])+' at '+esc(name)+', with clear steps and quick replies.</p><span class="btn">'+esc(b[7])+'</span></div>'
 +'<div class="nb-side"><div class="nb-pic">'+fill(img(g))+'</div><div class="nb-card"><h3>Start here</h3><ul>'+[0,1,2].map(i=>'<li>'+esc(o[i])+'</li>').join('')+'</ul></div></div></div>'
 +'<section class="nb-dark"><div class="wrap"><h2>'+(isShop(b)?'Products':'What we offer')+'</h2><div class="nb-grid">'+o.map((x,i)=>'<div class="nb-c"><em>'+String(i+1).padStart(2,'0')+'</em><b>'+esc(x)+'</b><p>'+esc(x)+' at '+esc(name)+', explained simply.</p></div>').join('')+'</div></div></section>'
 +'<section class="nb-cta"><div class="wrap"><h2>Talk to us today</h2><p>'+esc(name)+' · Chennai, Tamil Nadu · Call or WhatsApp</p><span class="btn">'+esc(b[7])+'</span></div></section>'
 +more(b,name)+footer(b,name); }

/* ===== L62 Living Window: the photo, a giant word and a window frame sit at different depths and shift with the mouse or phone tilt, like looking into a real room ===== */
function L62(b,name){ const o=b[8], g=b[3];
 const word=String(b[1]).split(/[\s&,]+/)[0].toUpperCase().slice(0,10);
 return '<div class="fxnav">'+nav(b,name)+'</div>'
 +'<div class="hero lw" data-lw><div class="lw-back">'+fill(img(g))+'</div><div class="lw-word" aria-hidden="true">'+esc(word)+'</div><div class="lw-shade"></div>'
 +'<div class="lw-dust" aria-hidden="true">'+Array.from({length:14},(_,i)=>'<i style="--i:'+i+'"></i>').join('')+'</div><div class="lw-frame" aria-hidden="true"><i></i></div>'
 +'<div class="lw-txt"><div class="kick">'+esc(b[1])+' · '+esc(name)+'</div><h1>'+T(b)+'</h1><p>'+esc(o[0])+', '+esc(o[1]).toLowerCase()+' and more. Move around and step inside.</p><div class="cta"><span class="btn">'+esc(b[7])+'</span><span class="btn o">Take the tour</span></div></div>'
 +'<div class="lw-hint" aria-hidden="true">Move to look around</div></div>'
 +'<section class="sec"><div class="wrap"><div class="kick">Inside</div><h2 style="margin:8px 0 24px">Every corner, up close</h2><div class="grid3">'+cards(b,g)+'</div></div></section>'
 +more(b,name)+footer(b,name); }

return {L5,L6,L7,L8,L9,L10,L11,L12,L20,L21,L22,L23,L24,L25,L26,L27,L28,L29,L30,L31,L32,L33,L34,L35,L36,L37,L38,L39,L40,L41,L42,L43,L44,L45,L46,L47,L48,L49,L50,L51,L52,L53,L54,L55,L56,L57,L58,L59,L60,L61,L62};
};
