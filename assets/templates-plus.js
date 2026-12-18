/* Four more ready-made templates for the design studio: Bento Grid, Heritage, Split Showcase, Photo Story */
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

/* L17 Playful Pop: bright, rounded, bouncy stickers */
function L17(b,name){ const o=b[8], g=b[3];
 return nav(b,name)
 +'<div class="wrap pp-hero"><div class="reveal"><span class="pp-badge">'+esc(b[1])+'</span><h1>'+T(b)+'</h1><p class="lead">Say hello to '+esc(name)+'. '+esc(o[0])+', '+esc(o[1]).toLowerCase()+' and lots more.</p>'
 +'<div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:18px"><span class="btn">'+esc(b[7])+'</span><span class="btn o">Say hi on WhatsApp</span></div></div>'
 +'<div class="pp-pic reveal">'+fill(img(g,'kb'))+'<span class="st s1 floaty">'+b[9][0]+'</span><span class="st s2 floaty" style="animation-delay:-1.5s">'+b[9][1]+'</span><span class="st s3 floaty" style="animation-delay:-3s">★ 4.9</span></div></div>'
 +'<div class="pp-marq"><div>'+o.concat(o).map(x=>'<span>'+esc(x)+'</span>').join('<i>✺</i>')+'</div></div>'
 +'<section class="sec"><div class="wrap"><h2 style="margin:0 0 22px">Pick your favourite</h2><div class="pp-cards">'+o.map((x,i)=>'<div class="reveal c'+(i%3)+'"><div class="ph">'+fill(img(svcPic(b,i)))+'</div><h3>'+b[9][i]+' '+esc(x)+'</h3><span class="add">Enquire &rarr;</span></div>').join('')+'</div></div></section>'
 +footer(b,name); }

/* L18 Minimal Mono: quiet, typographic, static and fast */
function L18(b,name){ const o=b[8], g=b[3];
 return nav(b,name)
 +'<div class="wrap mm-hero"><h1>'+T(b)+'</h1><div class="mm-row"><p>'+esc(name)+' · '+esc(b[1])+'</p><span class="btn">'+esc(b[7])+'</span></div><div class="mm-pic">'+fill(img(g))+'</div></div>'
 +'<section class="sec"><div class="wrap mm-list"><div class="kick">Services</div>'+o.map((x,i)=>'<div><b>'+esc(x)+'</b><span>'+esc(x)+' by '+esc(name)+'.</span><em>&rarr;</em></div>').join('')+'</div></section>'
 +'<section class="sec" style="padding-top:0"><div class="wrap mm-two"><div>'+fill(img(svcPic(b,1)))+'</div><div>'+fill(img(svcPic(b,2)))+'</div></div></section>'
 +footer(b,name); }

/* L19 Shop Pro: online shop with categories, products, cart */
function L19(b,name){ const o=b[8], g=b[3];
 const price=i=>'₹'+[499,899,1299,349,749,1999][i];
 return '<div class="sh-top">Free delivery on orders above ₹999 · Cash on delivery available</div>'
 +nav(b,name).replace('<div class="burger">','<span class="sh-cart">🛒 <b>2</b></span><div class="burger">')
 +'<div class="wrap sh-hero"><div class="sh-banner reveal">'+fill(img(g,'kb'))+'<div class="cap"><span class="kick" style="color:#fff">New season</span><h1>'+T(b)+'</h1><span class="btn w">Shop now</span></div></div>'
 +'<div class="sh-side"><div class="reveal">'+fill(img(svcPic(b,1)))+'<b>'+esc(o[1])+'</b></div><div class="reveal">'+fill(img(svcPic(b,2)))+'<b>'+esc(o[2])+'</b></div></div></div>'
 +'<section class="sec" style="padding-top:26px"><div class="wrap"><div class="sh-cats">'+o.map((x,i)=>'<span>'+b[9][i]+' '+esc(x)+'</span>').join('')+'</div>'
 +'<div class="sh-grid">'+o.map((x,i)=>'<div class="reveal"><div class="ph">'+fill(img(svcPic(b,i)))+(i<2?'<span class="tag">'+(i?'Bestseller':'New')+'</span>':'')+'</div><h3>'+esc(x)+'</h3><div class="pr"><b>'+price(i)+'</b><s>'+'₹'+Math.round(parseInt(price(i).slice(1))*1.25)+'</s></div><span class="btn">Add to cart</span></div>').join('')+'</div></div></section>'
 +'<section class="sec sh-trust" style="padding:30px 0"><div class="wrap"><div>🚚 Fast delivery</div><div>🔒 Secure UPI &amp; card payments</div><div>↩️ Easy returns</div><div>💬 WhatsApp support</div></div></section>'
 +footer(b,name); }

return {L13,L14,L15,L16,L17,L18,L19};
};
