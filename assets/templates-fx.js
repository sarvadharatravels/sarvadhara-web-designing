/* Extra futuristic / augmented-reality style templates for the Design Studio (local preview only) */
window.__FXBUILD=function(H){
const {esc,img,altPhoto,nav,footer,isShop,S}=H;
const fill=s=>s.replace('<img ','<img style="width:100%;height:100%;object-fit:cover" ');
const tag=()=>esc(S.tag||'');
const T=(b)=>tag()||esc(b[6]);

function cards(b,g,cls){ const o=b[8];
 return o.map((x,i)=>'<div class="fxcard reveal"><div class="ph">'+fill(img(i%2?altPhoto(b,i):g))+'<span class="ic">'+b[9][i]+'</span></div><div class="bd"><h3>'+esc(x)+'</h3><p>'+esc(x)+' at '+esc(S.name||b[5])+'.</p></div></div>').join(''); }

/* L5 Hologram AR: camera-viewfinder hero with AR markers */
function L5(b,name){ const o=b[8], g=b[3];
 return '<div class="fxnav">'+nav(b,name)+'</div>'
 +'<div class="hero ar"><div class="view reveal"><div class="feed">'+fill(img(g,'kb'))+'</div><div class="grid"></div>'
 +'<i class="k k1"></i><i class="k k2"></i><i class="k k3"></i><i class="k k4"></i><div class="scan"></div>'
 +'<div class="rec">● AR LIVE</div>'
 +'<div class="pin p1 floaty"><i></i><b>'+b[9][0]+' '+esc(o[0])+'</b></div>'
 +'<div class="pin p2 floaty" style="animation-delay:-2s"><i></i><b>'+b[9][1]+' '+esc(o[1])+'</b></div>'
 +'<div class="pin p3 floaty" style="animation-delay:-3.5s"><i></i><b>'+b[9][2]+' '+esc(o[2])+'</b></div>'
 +'<div class="cap"><div class="kick">Augmented reality experience · '+esc(b[1])+'</div><h1>'+T(b)+'</h1><p>'+esc(name)+' · '+esc(o[0])+', '+esc(o[1]).toLowerCase()+' and '+esc(o[2]).toLowerCase()+'.</p><div class="cta"><span class="btn">'+esc(b[7])+'</span><span class="btn o">View in AR</span></div></div>'
 +'</div></div>'
 +'<section class="sec"><div class="wrap"><div class="kick">Explore</div><h2 style="margin:8px 0 24px">Point, look and choose</h2><div class="grid3">'+cards(b,g)+'</div></div></section>'
 +footer(b,name); }

/* L6 Neon Grid: cyber grid floor, glowing outlines */
function L6(b,name){ const o=b[8], g=b[3];
 return '<div class="fxnav">'+nav(b,name)+'</div>'
 +'<div class="hero neon"><div class="floor"></div><div class="sun"></div>'
 +'<div class="tx reveal"><div class="kick">// '+esc(b[1])+'</div><h1>'+T(b)+'</h1><p>'+esc(name)+' brings '+esc(o[0]).toLowerCase()+', '+esc(o[1]).toLowerCase()+' and '+esc(o[2]).toLowerCase()+'.</p><div class="cta"><span class="btn">'+esc(b[7])+'</span><span class="btn o">WhatsApp us</span></div></div>'
 +'<div class="pic reveal"><div class="frame">'+fill(img(g,'kb'))+'</div></div></div>'
 +'<div class="neonstrip">'+o.concat(o).map(x=>'<span>'+esc(x)+'</span>').join('<i>◆</i>')+'</div>'
 +'<section class="sec"><div class="wrap"><div class="kick">Services</div><h2 style="margin:8px 0 24px">What we offer</h2><div class="grid3">'+cards(b,g)+'</div></div></section>'
 +footer(b,name); }

/* L7 Orbit Portal: circular portal photo with orbiting rings and satellites */
function L7(b,name){ const o=b[8], g=b[3];
 return '<div class="fxnav">'+nav(b,name)+'</div>'
 +'<div class="hero orbit"><div class="tx reveal"><div class="kick">'+esc(b[1])+' · A new dimension</div><h1>'+T(b)+'</h1><p>Welcome to '+esc(name)+'. '+esc(o[0])+', '+esc(o[1]).toLowerCase()+' and '+esc(o[2]).toLowerCase()+'.</p><div class="cta"><span class="btn">'+esc(b[7])+' →</span></div></div>'
 +'<div class="portal reveal"><div class="ring r1"></div><div class="ring r2"></div><div class="ring r3"></div><div class="core">'+fill(img(g,'kb'))+'</div>'
 +'<div class="sat s1 floaty"><i>'+b[9][0]+'</i>'+esc(o[0])+'</div><div class="sat s2 floaty" style="animation-delay:-1.6s"><i>'+b[9][1]+'</i>'+esc(o[1])+'</div><div class="sat s3 floaty" style="animation-delay:-3s"><i>'+b[9][2]+'</i>'+esc(o[2])+'</div></div></div>'
 +'<section class="sec"><div class="wrap"><div class="kick">Around you</div><h2 style="margin:8px 0 24px">Everything in one orbit</h2><div class="grid3">'+cards(b,g)+'</div></div></section>'
 +footer(b,name); }

/* L8 Holo Panels: stacked floating glass panels in 3D perspective */
function L8(b,name){ const o=b[8], g=b[3];
 return '<div class="fxnav">'+nav(b,name)+'</div>'
 +'<div class="hero holo"><div class="tx reveal"><div class="kick">Holographic · '+esc(b[1])+'</div><h1>'+T(b)+'</h1><p>'+esc(name)+' · '+esc(o[0])+', '+esc(o[1]).toLowerCase()+' and '+esc(o[2]).toLowerCase()+'.</p><div class="cta"><span class="btn">'+esc(b[7])+'</span><span class="btn o">See more</span></div></div>'
 +'<div class="deck reveal"><div class="pnl a">'+fill(img(g,'kb'))+'<span>'+esc(o[0])+'</span></div><div class="pnl bb">'+fill(img(altPhoto(b,1)))+'<span>'+esc(o[1])+'</span></div><div class="pnl c">'+fill(img(altPhoto(b,2)))+'<span>'+esc(o[2])+'</span></div><div class="glow"></div></div></div>'
 +'<section class="sec"><div class="wrap"><div class="kick">Services</div><h2 style="margin:8px 0 24px">Choose what you need</h2><div class="grid3">'+cards(b,g)+'</div></div></section>'
 +footer(b,name); }

/* L9 Command HUD: dashboard-style hero with gauges and data panels */
function L9(b,name){ const o=b[8], g=b[3];
 return '<div class="fxnav">'+nav(b,name)+'</div>'
 +'<div class="hero hud"><div class="top reveal"><div><div class="kick">▸ '+esc(b[1])+' · Online</div><h1>'+T(b)+'</h1></div><div class="cta"><span class="btn">'+esc(b[7])+'</span></div></div>'
 +'<div class="panels reveal"><div class="main">'+fill(img(g,'kb'))+'<div class="cross"></div><div class="lbl">'+esc(name)+'</div></div>'
 +'<div class="side">'+o.slice(0,4).map((x,i)=>'<div class="row"><i>'+b[9][i]+'</i><div><b>'+esc(x)+'</b><div class="bar"><u style="width:'+(92-i*13)+'%"></u></div></div></div>').join('')+'</div>'
 +'<div class="gauge"><div class="dial"><b>★ 4.9</b><span>Rating</span></div><div class="dial d2"><b>24/7</b><span>Enquiries</span></div></div></div></div>'
 +'<section class="sec"><div class="wrap"><div class="kick">Modules</div><h2 style="margin:8px 0 24px">All services</h2><div class="grid3">'+cards(b,g)+'</div></div></section>'
 +footer(b,name); }

/* L10 Liquid Chrome: glossy metallic curves, iridescent light */
function L10(b,name){ const o=b[8], g=b[3];
 return '<div class="fxnav">'+nav(b,name)+'</div>'
 +'<div class="hero chrome"><div class="blob b1"></div><div class="blob b2"></div>'
 +'<div class="tx reveal"><div class="kick">'+esc(b[1])+'</div><h1>'+T(b)+'</h1><p>'+esc(name)+' · '+esc(o[0])+', '+esc(o[1]).toLowerCase()+' and '+esc(o[2]).toLowerCase()+'.</p><div class="cta"><span class="btn">'+esc(b[7])+'</span><span class="btn o">Contact</span></div></div>'
 +'<div class="lens reveal"><div class="l l1">'+fill(img(g,'kb'))+'</div><div class="l l2 floaty">'+fill(img(altPhoto(b,1)))+'</div></div></div>'
 +'<section class="sec"><div class="wrap"><div class="kick">Highlights</div><h2 style="margin:8px 0 24px">Made to shine</h2><div class="grid3">'+cards(b,g)+'</div></div></section>'
 +footer(b,name); }

/* L11 Spatial Depth: full photo with layered depth cards and parallax */
function L11(b,name){ const o=b[8], g=b[3];
 return '<div class="hero spatial"><div class="bg">'+fill(img(g,'kb'))+'</div><div class="shade"></div>'
 +'<div class="fxnav">'+nav(b,name)+'</div>'
 +'<div class="tx reveal"><div class="kick">Spatial · '+esc(b[1])+'</div><h1>'+T(b)+'</h1><p>'+esc(name)+'</p><span class="btn">'+esc(b[7])+'</span></div>'
 +'<div class="layers reveal">'+o.slice(0,3).map((x,i)=>'<div class="lay l'+(i+1)+' floaty" style="animation-delay:-'+(i*1.4)+'s"><div class="im">'+fill(img(i?altPhoto(b,i):g))+'</div><b>'+b[9][i]+' '+esc(x)+'</b></div>').join('')+'</div></div>'
 +'<section class="sec"><div class="wrap"><div class="kick">Services</div><h2 style="margin:8px 0 24px">Explore '+esc(name)+'</h2><div class="grid3">'+cards(b,g)+'</div></div></section>'
 +footer(b,name); }

/* L12 Data Stream: vertical light streams, split type, mosaic tiles */
function L12(b,name){ const o=b[8], g=b[3];
 const t=T(b), w=t.split(' '); const half=Math.ceil(w.length/2);
 return '<div class="fxnav">'+nav(b,name)+'</div>'
 +'<div class="hero stream"><div class="lines">'+Array.from({length:14},(_,i)=>'<i style="left:'+(i*7+2)+'%;animation-delay:-'+(i*0.37).toFixed(2)+'s"></i>').join('')+'</div>'
 +'<div class="tx reveal"><div class="kick">'+esc(b[1])+' // digital</div><h1><span>'+w.slice(0,half).join(' ')+'</span><span class="o">'+w.slice(half).join(' ')+'</span></h1><p>'+esc(name)+' · '+esc(o[0])+', '+esc(o[1]).toLowerCase()+' and '+esc(o[2]).toLowerCase()+'.</p><div class="cta"><span class="btn">'+esc(b[7])+'</span></div></div>'
 +'<div class="mosaic reveal"><div class="m m1">'+fill(img(g,'kb'))+'</div><div class="m m2">'+fill(img(altPhoto(b,1)))+'</div><div class="m m3">'+fill(img(altPhoto(b,3)))+'</div><div class="m m4"><b>'+b[9][0]+'</b>'+esc(o[0])+'</div></div></div>'
 +'<section class="sec"><div class="wrap"><div class="kick">Services</div><h2 style="margin:8px 0 24px">What we do</h2><div class="grid3">'+cards(b,g)+'</div></div></section>'
 +footer(b,name); }

return {L5,L6,L7,L8,L9,L10,L11,L12};
};
