/* Four more ready-made templates for Dhara: Bento Grid, Heritage, Split Showcase, Photo Story */
window.__PLUSBUILD=function(H){
const {esc,img,svcPic,nav,footer,isShop,S}=H;
const fill=s=>s.replace('<img ','<img style="width:100%;height:100%;object-fit:cover" ');
const T=b=>esc(S.tag||b[6]);
const words=['Trusted by local families','Quick replies on WhatsApp','Easy online enquiry'];

/* L13 Bento Grid: modern tiles of different sizes */
function L13(b,name){ const o=b[8], g=b[3], shop=isShop(b);
 return nav(b,name)
 +'<div class="wrap bento-hero">'
 +'<div class="bt big reveal">'+fill(img(g,'kb'))+'<div class="cap"><div class="kick" style="color:#fff;opacity:.85">'+esc(b[1])+'</div><h1>'+T(b)+'</h1><span class="btn">'+esc(b[7])+'</span></div></div>'
 +'<div class="bt rate reveal"><b>4.9</b><span class="stars">★★★★★</span><small>from happy customers</small></div>'
 +'<div class="bt cta reveal"><small>'+esc(name)+'</small><b>'+esc(o[0])+'</b><span>Enquire today &rarr;</span></div>'
 +'<div class="bt ph1 reveal">'+fill(img(svcPic(b,1)))+'<em>'+esc(o[1])+'</em></div>'
 +'<div class="bt ph2 reveal">'+fill(img(svcPic(b,2)))+'<em>'+esc(o[2])+'</em></div>'
 +'</div>'
 +'<section class="sec"><div class="wrap"><div class="kick">'+(shop?'What we sell':'What we do')+'</div><h2 style="margin:8px 0 22px">Everything in one place</h2>'
 +'<div class="bento-grid">'+o.map((x,i)=>'<div class="bg'+i+' reveal">'+fill(img(svcPic(b,i)))+'<div class="lab"><i>'+b[9][i]+'</i>'+esc(x)+'</div></div>').join('')+'</div></div></section>'
 +'<section class="sec" style="padding-top:0"><div class="wrap bento-strip">'+words.map(w=>'<div>✓ '+w+'</div>').join('')+'</div></section>'
 +footer(b,name); }

/* L14 Heritage: Indian motifs, arches and gold rules */
function L14(b,name){ const o=b[8], g=b[3];
 return '<div class="her-band"></div>'+nav(b,name)
 +'<div class="her-hero"><div class="wrap her-grid"><div class="reveal"><div class="her-orn">❖ &nbsp;'+esc(b[1])+'&nbsp; ❖</div><h1>'+T(b)+'</h1>'
 +'<p class="lead">Welcome to '+esc(name)+'. '+esc(o[0])+', '+esc(o[1]).toLowerCase()+' and '+esc(o[2]).toLowerCase()+', with care rooted in tradition.</p>'
 +'<div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:18px"><span class="btn">'+esc(b[7])+'</span><span class="btn o">Our story</span></div></div>'
 +'<div class="her-arch reveal">'+fill(img(g,'kb'))+'</div></div></div>'
 +'<div class="her-rule"><span>❁</span></div>'
 +'<section class="sec"><div class="wrap" style="text-align:center"><div class="kick">Our offerings</div><h2 style="margin:8px 0 26px">Crafted with care</h2>'
 +'<div class="her-cards">'+o.map((x,i)=>'<div class="reveal"><div class="arch">'+fill(img(svcPic(b,i)))+'</div><h3>'+esc(x)+'</h3><p>'+esc(x)+' at '+esc(name)+'.</p></div>').join('')+'</div></div></section>'
 +'<section class="sec her-quote"><div class="wrap"><p class="quote">“The warmth and attention to detail at '+esc(name)+' made all the difference.”</p><span class="stars">★★★★★</span></div></section>'
 +'<div class="her-band"></div>'+footer(b,name); }

/* L15 Split Showcase: bold colour panel beside a full photo, numbered services */
function L15(b,name){ const o=b[8], g=b[3];
 return '<div class="sp-hero"><div class="sp-left"><div class="sp-nav">'+nav(b,name)+'</div><div class="sp-tx reveal"><div class="kick" style="color:#fff;opacity:.8">'+esc(b[1])+'</div><h1>'+T(b)+'</h1><p>'+esc(name)+' · '+esc(o[0])+', '+esc(o[1]).toLowerCase()+' and more.</p><span class="btn w">'+esc(b[7])+' &rarr;</span></div></div>'
 +'<div class="sp-right">'+fill(img(g,'kb'))+'<div class="sp-chip floaty">★ 4.9 · Loved locally</div></div></div>'
 +'<section class="sec"><div class="wrap"><div class="kick">Services</div><h2 style="margin:8px 0 24px">How we can help</h2><div class="sp-list">'
 +o.map((x,i)=>'<div class="reveal"><span class="n">'+String(i+1).padStart(2,'0')+'</span><div class="t"><h3>'+esc(x)+'</h3><p>'+esc(x)+' by '+esc(name)+', done right the first time.</p></div><div class="th">'+fill(img(svcPic(b,i)))+'</div></div>').join('')+'</div></div></section>'
 +'<section class="sp-book"><div class="wrap"><h2>Ready when you are</h2><div class="form"><input placeholder="Your name"><input placeholder="Phone number"><span class="btn w">'+esc(b[7])+'</span></div></div></section>'
 +footer(b,name); }

/* L16 Photo Story: large rounded hero, floating booking card, photo mosaic */
function L16(b,name){ const o=b[8], g=b[3];
 return nav(b,name)
 +'<div class="wrap ps-hero"><div class="ps-img reveal">'+fill(img(g,'kb'))+'<div class="ps-cap"><h1>'+T(b)+'</h1></div></div>'
 +'<div class="ps-card reveal floaty"><b>'+esc(b[7])+'</b><div class="form"><select><option>'+esc(o[0])+'</option></select><input placeholder="Preferred date"><span class="btn">Continue</span></div></div></div>'
 +'<section class="sec"><div class="wrap"><div class="kick">Our world</div><h2 style="margin:8px 0 22px">A closer look at '+esc(name)+'</h2>'
 +'<div class="ps-mosaic">'+o.map((x,i)=>'<figure class="m'+i+' reveal">'+fill(img(svcPic(b,i)))+'<figcaption>'+b[9][i]+' '+esc(x)+'</figcaption></figure>').join('')+'</div></div></section>'
 +'<section class="sec" style="background:var(--card)"><div class="wrap ps-rev">'
 +[['Priya S.','Lovely experience, very professional.'],['Karthik R.','Quick response and great quality.'],['Meena V.','Highly recommended to everyone.']].map(r=>'<div class="reveal"><span class="stars">★★★★★</span><p>“'+r[1]+'”</p><div class="who"><i>'+r[0][0]+'</i>'+r[0]+'</div></div>').join('')+'</div></section>'
 +'<section class="ps-cta"><div class="wrap"><h2>Let’s get started</h2><span class="btn w">'+esc(b[7])+'</span></div></section>'
 +footer(b,name); }

return {L13,L14,L15,L16};
};
