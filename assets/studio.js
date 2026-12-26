/* Sarvadhara Sai Web Designing - Studio logic (local preview only) */
(function(){
const {B,GROUPS,DESIGNS,PAL,BIZPAL}=window.__DATA;
const bizPal=b=>((BIZPAL&&BIZPAL[b[0]])||[0])[0];
const P='assets/photos/';
const S={biz:B[0],dz:0,pal:0,name:'',tag:'',dev:'desk'};
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
/* every business has its own matched photos: biz/<id>-0 is the main photo, -1 to -6 match its six services */
B.forEach(b=>{ b[3]='biz/'+b[0]+'-0'; });
const svcPic=(b,i)=>'biz/'+b[0]+'-'+(((i%6)+6)%6+1);
function altPhoto(b,i){ return svcPic(b,(i||0)-1+0); }
const picUrl=p=>(window.__picUrl&&window.__picUrl(p))||(P+p+(p.indexOf('biz/')===0?'.webp':'.jpg'));
const slug=s=>s.toLowerCase().replace(/[^a-z0-9]+/g,'').slice(0,18)||'yourbusiness';
const isShop=b=>b[2]==='Shops & Products'||b[2]==='Food & Grocery';
const thumbUrl=b=>picUrl('biz/t/'+b[0]);
const img=(p,cls)=>'<img '+(cls?'class="'+cls+'" ':'')+'src="'+picUrl(p)+'" alt="" loading="lazy" decoding="async">';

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
 +'<div class="grid3">'+o.map((x,i)=>'<div class="card reveal"><div class="ph">'+img(svcPic(b,i))+'<span class="tag">'+b[9][i]+'</span></div><div class="bd"><h3>'+esc(x)+'</h3><p>Thoughtfully planned '+esc(x).toLowerCase()+' with quality and care at '+esc(name)+'.</p></div></div>').join('')+'</div></div></section>'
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
 +'<div class="grid3">'+o.map((x,i)=>'<div class="card reveal"><div class="ph">'+img(svcPic(b,i))+'</div><div class="bd"><div style="font-size:22px">'+b[9][i]+'</div><h3>'+esc(x)+'</h3><p>'+esc(x)+' at '+esc(name)+', delivered with care and modern convenience.</p></div></div>').join('')+'</div></div></section>'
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
 +'<div class="grid4">'+o.slice(0,4).map((x,i)=>'<div class="card reveal"><div class="ph">'+img(svcPic(b,i))+(i===0?'<span class="tag">Popular</span>':'')+'</div><div class="bd"><h3 style="font-size:17px">'+esc(x)+'</h3><p>'+esc(x)+' from '+esc(name)+'.</p><div class="pr" style="margin-top:6px">Enquire for details</div><span class="add">'+(shop?'+ Add enquiry':'Book now')+'</span></div></div>').join('')+'</div></div></section>'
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
 +'<div class="svc">'+o.map((x,i)=>'<div class="reveal"><div class="n">0'+(i+1)+'</div><h3>'+esc(x)+'</h3><p>'+esc(x)+' with the personal attention '+esc(name)+' is known for.</p></div>').join('')+'</div></div></section>'
 +'<section class="sec"><div class="wrap"><div class="kick">Gallery</div><h2 style="margin:8px 0 24px">A glimpse of '+esc(name)+'</h2><div class="strip">'+[g,altPhoto(b,2),altPhoto(b,3),altPhoto(b,5)].map(x=>'<div>'+fill(img(x))+'</div>').join('')+'</div></div></section>'
 +'<section class="sec" style="background:var(--acc);color:#fff;text-align:center"><div class="wrap"><h2 style="font-style:italic">“'+t+'”</h2><p style="opacity:.8;margin:14px 0 22px">We would love to hear from you.</p><span class="btn">'+esc(b[7])+'</span></div></section>'
 +footer(b,name);
}
const FX=window.__FXBUILD?window.__FXBUILD({esc,img,altPhoto,svcPic,nav,footer,isShop,S}):{};
const PLUS=window.__PLUSBUILD?window.__PLUSBUILD({esc,img,svcPic,nav,footer,isShop,S}):{};
const LAYOUT=Object.assign({L1,L2,L3,L4},PLUS,FX);
/* professional look: the business initials replace the emoji logo, and numbered markers replace emoji icons */
function proBiz(b,name){ const c=b.slice(); const w=String(name||b[5]).replace(/[^A-Za-z0-9\u0B80-\u0BFF ]/g,' ').trim().split(/\s+/).filter(x=>x&&!/^(the|and|of|a|an)$/i.test(x));
  c[4]='<b class="mono">'+esc((w.length>1?w[0][0]+w[1][0]:(w[0]||'S').slice(0,2)).toUpperCase())+'</b>';
  c[9]=(b[9]||[]).map((_,i)=>'<em class="ix">'+String(i+1).padStart(2,'0')+'</em>'); return c; }
Object.keys(LAYOUT).forEach(k=>{ const f=LAYOUT[k]; LAYOUT[k]=(b,name)=>f(proBiz(b,name),name); });

/* ---------- curated templates: each one has its own colours, a signature effect, who it suits and why ---------- */
const G_STAY='Stay & Travel',G_FOOD='Food & Grocery',G_SHOP='Shops & Products',G_BUILD='Build & Property',G_EDU='Education',G_HEALTH='Health & Care',G_BEAUTY='Beauty & Fitness',G_SVC='Services';
const META={
 L18:{pal:10,sig:'Quiet, typographic',best:[G_SVC,G_HEALTH],for:'Lawyers, CAs, consultants, clinics',why:'Calm type and lots of space say "trusted and professional", and it loads instantly.'},
 L4:{pal:1,sig:'Magazine layout',best:[G_BUILD,G_SVC],for:'Builders, architects, interior designers',why:'Reads like a premium magazine, made for businesses with a story and good photos.'},
 L14:{pal:14,sig:'Indian motifs, arched photos',best:[G_STAY,G_FOOD],for:'Heritage hotels, sweets, silk, temples',why:'A traditional Indian feel that builds warmth and trust with families.'},
 L19:{pal:2,sig:'Online shop with cart',best:[G_SHOP,G_FOOD],for:'Shops, grocery, electronics, fashion',why:'Built to sell: categories, prices and add-to-cart right up front.'},
 L15:{pal:3,sig:'Colour panel, numbered services',best:[G_EDU,G_SVC],for:'Schools, coaching, service companies',why:'A bold colour block and clear numbered services that are easy to scan.'},
 L1:{pal:0,sig:'Full-screen photo, slow zoom',best:[G_STAY,G_BEAUTY],for:'Hotels, resorts, spas, salons',why:'One great photo sells the experience, like a luxury brand.'},
 L13:{pal:13,sig:'Modern tile grid',best:[G_SVC,G_EDU,G_SHOP],for:'Agencies, co-working, coaching, stores',why:'Shows many things at once in tidy tiles, modern and friendly.'},
 L17:{pal:5,sig:'Bright, bouncy stickers',best:[G_EDU,G_FOOD],for:'Preschools, cake shops, ice cream, cafés',why:'Fun and cheerful, made for kids, cafés and sweet shops.'},
 L2:{pal:4,sig:'Glass cards, glowing aurora',best:[G_SVC,G_BEAUTY],for:'Software, digital marketing, startups',why:'Feels tech-forward and premium, right for startups and agencies.'},
 L7:{pal:15,sig:'Photo inside a glowing portal',best:[G_BEAUTY,G_SVC],for:'Gyms, studios, events, tattoo',why:'Pulls the eye to one hero photo with motion around it.'},
 L20:{pal:26,sig:'Floating glass side menu',best:[G_SVC,G_SHOP],for:'Apps, agencies, modern stores',why:'App-like navigation that feels modern on every screen.'},
 L21:{pal:2,sig:'Layers spread apart in 3D',best:[G_SHOP,G_BUILD],for:'Electronics, solar, architects',why:'Shows how your product or project is put together, layer by layer.'},
 L23:{pal:16,sig:'Ring of photos turning in 3D',best:[G_BEAUTY,G_STAY,G_SHOP],for:'Salons, boutiques, resorts',why:'Shows off many photos in one eye-catching spin.'},
 L24:{pal:0,sig:'Fly through a tunnel of your photos',best:[G_STAY,G_BUILD],for:'Hotels, banquet halls, showrooms',why:'Pulls visitors into your space before they visit.'},
 L25:{pal:21,sig:'Glossy lava blobs',best:[G_FOOD],for:'Juice, desserts, soft drinks, snacks',why:'Juicy, playful energy that makes food and drink brands pop.'},
 L26:{pal:11,sig:'Before / after sweep',best:[G_STAY,G_FOOD,G_BUILD],for:'Restaurants, resorts, renovation',why:'Shows two sides of your business: day and night, or before and after.'},
 L29:{pal:6,sig:'Airport-board headline',best:[G_STAY,G_SVC],for:'Travel agencies, logistics, couriers',why:'Instantly says travel and movement; services read like departures.'},
 L30:{pal:24,sig:'Torch beam reveals the photo',best:[G_SHOP,G_BEAUTY],for:'Jewellery, watches, perfume',why:'Builds mystery and luxury around premium products.'},
 L32:{pal:24,sig:'Photo assembles from glass shards',best:[G_SHOP,G_BEAUTY],for:'Jewellery, opticals, bridal',why:'A dramatic, premium entrance for high-value products.'},
 L33:{pal:12,sig:'Trail of photos on a light page',best:[G_SVC,G_BEAUTY],for:'Photographers, wedding planners, artists',why:'Lets the work do the talking, like a gallery.'},
 L36:{pal:9,sig:'Headline fills up like a glass',best:[G_FOOD],for:'Juice, tea, dairy, organic',why:'A playful pour effect made for drinks, dairy and tea.'},
 L38:{pal:20,sig:'Giant poster type',best:[G_BEAUTY,G_SHOP],for:'Gyms, sports, fashion, events',why:'Loud, confident and unforgettable.'},
 L39:{pal:22,sig:'Lamp beam lights the headline',best:[G_SVC,G_EDU],for:'Software, startups, study abroad',why:'A calm, premium tech feel that puts your message centre stage.'},
 L40:{pal:5,sig:'Big serif name, journey timeline',best:[G_SVC,G_HEALTH],for:'Doctors, lawyers, consultants, freelancers',why:'Puts the person front and centre with their story.'},
 L41:{pal:10,sig:'Product stage with a ring of choices',best:[G_SHOP],for:'Bikes, cars, electronics, furniture',why:'Customers flip through options like in a showroom.'},
 L43:{pal:24,sig:'Letterbox film, slow camera moves',best:[G_SHOP,G_STAY,G_BUILD],for:'Watches, car showrooms, luxury stays',why:'Makes your business feel like a film trailer.'},
 L44:{pal:13,sig:'Photo rises floor by floor',best:[G_BUILD],for:'Builders, construction, contractors',why:'Shows construction progress and builds buyer trust.'},
 L45:{pal:12,sig:'Numbered steps, a slow pour',best:[G_FOOD,G_SVC],for:'Cafés, bakeries, any step-by-step service',why:'Walks customers through your process, step by step.'},
 L46:{pal:25,sig:'Sunset clouds, a plane flies by',best:[G_STAY],for:'Travel agencies, tour operators, airlines',why:'Instantly sparks the wish to travel.'},
 L47:{pal:20,sig:'Product rises out of giant red type',best:[G_FOOD,G_SHOP],for:'Spices, snacks, packaged products',why:'A bold, poster-like look that makes one product the hero.'},
 L48:{pal:0,sig:'Pick a floor, see what is available',best:[G_BUILD,G_STAY],for:'Apartments, villas, plots, hostels',why:'Buyers explore floors and units, with a 360° tour button.'},
 L49:{pal:12,sig:'Open menu page, falling sprinkles',best:[G_FOOD],for:'Restaurants, ice cream, bakeries, caterers',why:'Your menu presented like a beautiful printed menu card.'},
 L22:{pal:11,sig:'Huge type, glass navbar, scroll reveals',best:[G_SVC],for:'Agencies, studios, consultancies',why:'Big confident type that says "creative studio".'},
 L27:{pal:27,sig:'Apple-style launch, big spec numbers',best:[G_SHOP],for:'Electronics, mobiles, new product launches',why:'Launches a product like a tech keynote.'},
 L28:{pal:28,sig:'Cinematic stage, stat dial, icon rail',best:[G_SVC,G_SHOP],for:'Tech, automobiles, robotics, gaming',why:'A futuristic control-screen look for tech-forward brands.'},
 L31:{pal:23,sig:'Flowing line waves, aurora glow',best:[G_SVC,G_EDU],for:'Software, fintech, online courses',why:'Smooth flowing motion that feels calm and modern.'},
 L34:{pal:14,sig:'Hero photo waves like a flag',best:[G_EDU,G_SVC],for:'Schools, NGOs, sports clubs, institutions',why:'Proud and ceremonial, like flying your colours.'},
 L35:{pal:16,sig:'Swirling smoke, editorial headline',best:[G_BEAUTY,G_SVC],for:'Salons, perfume, creative studios',why:'Moody, artistic motion for brands with style.'},
 L37:{pal:25,sig:'Sky turns from day to sunset',best:[G_STAY],for:'Beach resorts, homestays, farm stays',why:'Captures the golden-hour feeling guests travel for.'},
 L42:{pal:21,sig:'Giant word behind a spinning showcase',best:[G_SHOP,G_FOOD],for:'Sports, cakes, cosmetics, one star product',why:'Spins your star product into the spotlight.'},
 L50:{pal:25,sig:'Big italic name over a sunset photo',best:[G_BUILD,G_STAY],for:'Luxury apartments, villas, resorts',why:'A luxury property-brochure feel built around one big name.'},
 L51:{pal:26,sig:'Choose-your-view glass panel',best:[G_BUILD,G_STAY],for:'Towers, resorts, farm stays',why:'Visitors switch between views of your place in one tap.'},
 L52:{pal:4,sig:'Interactive 3D tower, tap a floor',best:[G_BUILD,G_SVC,G_STAY],for:'Builders, apartments, hotels, malls, IT parks',why:'Visitors turn your services into floors of a 3D tower and tap one to step inside.'},
 L53:{pal:9,sig:'Full-screen scenes change as you scroll',best:[G_FOOD,G_SHOP,G_STAY],for:'Juice shops, restaurants, product brands, resorts',why:'Tells your story scene by scene as visitors scroll, like a brand film.'},
 L54:{pal:23,sig:'Glowing mist follows the cursor',best:[G_STAY,G_BEAUTY],for:'Resorts, hill stays, spas, camping',why:'A calm, magical first look that reacts to every move of the visitor.'},
 L55:{pal:0,sig:'Photo wall turns as you scroll',best:[G_BUILD,G_SHOP,G_STAY],for:'Architects, interior designers, showrooms, photographers',why:'Shows a whole portfolio in one smooth, scroll-driven spin.'},
 L56:{pal:28,sig:'Letters shuffle, then settle',best:[G_SVC,G_EDU],for:'Agencies, software, gaming, coaching',why:'A sharp digital entrance that makes your words feel alive.'},
 L57:{pal:10,sig:'Photos open up as you scroll',best:[G_BUILD,G_SVC],for:'Builders, architects, interior designers, real estate',why:'Each photo is revealed like a curtain lifting, clean and premium.'},
 L58:{pal:30,sig:'Round photo plate, printed-menu list',best:[G_FOOD,G_SHOP],for:'Restaurants, mess, sweets, caterers, tiffin centres',why:'Warm and homely, it serves your food on a plate and lists the menu like a real menu card.'},
 L59:{pal:7,sig:'Booking card right in the first screen',best:[G_HEALTH,G_SVC],for:'Clinics, dentists, labs, physiotherapy, consultants',why:'Calm and trustworthy, and visitors can ask for an appointment without scrolling.'},
 L60:{pal:17,sig:'Giant serif headline, arch photos',best:[G_BEAUTY,G_SHOP],for:'Boutiques, sarees, bridal, jewellery, salons',why:'Reads like a fashion magazine, so your collection looks premium.'},
 L61:{pal:29,sig:'Graph paper, bold capitals, highlighter',best:[G_EDU,G_SVC],for:'Coaching centres, tuition, driving schools, training',why:'Loud, clear and energetic, it tells students exactly where to start.'},
 L62:{pal:24,sig:'Look into the room: layers move as you move',best:[G_STAY,G_BUILD,G_BEAUTY],for:'Hotels, resorts, banquet halls, real estate, spas',why:'The photo feels three-dimensional, as if visitors are already standing inside.'},
 L63:{pal:31,sig:'Nature photo, one italic word, three colour panels',best:[G_BUILD,G_STAY],for:'Landscaping, gardens, nurseries, farm stays, eco resorts',why:'Calm and natural, it makes outdoor work and green places feel premium.'},
 L64:{pal:32,sig:'Giant word behind the vehicle, trip booking bar',best:[G_STAY,G_SVC],for:'Bus operators, travels, car rentals, tempo travellers, logistics',why:'Puts your vehicle front and centre, with a booking bar visitors can use straight away.'},
 L65:{pal:33,sig:'App-style search and a deck of cards you swipe',best:[G_STAY,G_FOOD,G_SHOP],for:'Homestays, hotels, travel agencies, restaurants',why:'Feels like the booking apps people already use, so browsing is natural on phones.'},
 L66:{pal:30,sig:'Before / after slider in the first screen',best:[G_BUILD,G_BEAUTY,G_SVC],for:'Interior designers, builders, renovation, painting, salons',why:'Proves your work at a glance: visitors drag to see the change.'},
 L67:{pal:34,sig:'Food-app menu: tap + and it flies to the order bar',best:[G_FOOD],for:'Fast food, cloud kitchens, restaurants, bakeries, juice shops',why:'Ordering feels as easy as a food app, with every order coming to your WhatsApp.'},
 L68:{pal:35,sig:'Big promise, then three steps where the photo changes',best:[G_SVC,G_BUILD],for:'Packers & movers, cleaning, logistics, home services',why:'Explains your process simply, so worried customers feel it is handled.'},
 L69:{pal:19,sig:'Products hang on a line and sway; tap to pick colour and size',best:[G_SHOP,G_BEAUTY],for:'Clothing, boutiques, tailors, sarees, kids wear',why:'A playful shop window that makes browsing your collection fun.'},
 L70:{pal:8,sig:'Layers stack up and open as you scroll; pick favourites',best:[G_FOOD],for:'Cake shops, ice cream, bakeries, desserts, juice',why:'Lets customers build what they want, then sends it to you on WhatsApp.'},
 L71:{pal:27,sig:'Your work on a laptop and a phone, with a face-scan unlock',best:[G_SVC],for:'Web designers, agencies, photographers, software, app makers',why:'Shows your work exactly as clients will see it, on both screens.'},
 L72:{pal:36,sig:'Dark cinematic screen, red light streak, words blur in',best:[G_SVC,G_BEAUTY],for:'Creative studios, events, photographers, tattoo, music',why:'A bold, film-like first impression for brands that want to stand out.'},
 L73:{pal:37,sig:'Round photo in a soft blob, bubbles, before / after switch',best:[G_BEAUTY,G_SHOP,G_HEALTH],for:'Pet grooming, salons, spas, vets, cleaning',why:'Friendly and fun, it shows the result your customers come for.'},
 L74:{pal:38,sig:'Candle-lit first screen, reservation bar, courses line',best:[G_FOOD,G_SVC],for:'Fine dining, restaurants, banquet halls, caterers',why:'Sets the mood of an evening out before guests even arrive.'},
 L75:{pal:39,sig:'Product in a bright circle, pieces burst out, flavour buttons',best:[G_FOOD,G_SHOP],for:'Snacks, sweets, chips, juices, packaged products',why:'Loud and tasty, it makes one product impossible to miss.'},
 L76:{pal:40,sig:'Grey everyday scene opens into a bright getaway as you scroll',best:[G_STAY],for:'Travel agencies, tour operators, resorts, holiday packages',why:'Sells the feeling of escaping, which is what travellers really buy.'},
 L77:{pal:41,sig:'Night sky with twinkling and shooting stars over the hills',best:[G_STAY],for:'Homestays, hill resorts, camping, tour packages, stargazing stays',why:'Sells the quiet, magical night your guests are really coming for.'},
 L78:{pal:42,sig:'Photo builds from blueprint to finished, stage by stage',best:[G_BUILD,G_SVC],for:'Builders, renovation, interior designers, tiling, painting',why:'Shows how you work from plan to finish, so customers trust the process.'},
 L79:{pal:43,sig:'Plane over drifting clouds, trip search and a seat map',best:[G_STAY,G_SVC],for:'Travel agencies, air ticketing, bus operators, tour operators',why:'Visitors search a trip and pick their own seat, like a real booking site.'},
 L80:{pal:44,sig:'One dish on a plate at a time, then pick your seats',best:[G_FOOD,G_SVC,G_BEAUTY],for:'Restaurants, chef tables, cafés, events, salons with time slots',why:'Shows your best items one by one, then lets guests choose seats or slots.'},
 L81:{pal:45,sig:'Twisting beam of light behind a giant thin name',best:[G_SVC,G_EDU],for:'IT services, AI and digital agencies, startups, consultancies',why:'A bold, modern first look that makes a small company feel big.'},
 L82:{pal:46,sig:'3D room you drag to turn, with day and night lighting',best:[G_STAY,G_BUILD],for:'Hotels, hostels, PGs, homestays, interior designers, real estate',why:'Guests see the room from every side before they book.'},
 L83:{pal:47,sig:'Real cabin photos: glide down the aisle through each class to a window seat',best:[G_STAY,G_SVC],for:'Air ticketing, travel agencies, tour operators, bus and train operators',why:'Customers step inside before they fly and pick the cabin that suits them.'},
 L84:{pal:48,sig:'A serving table turns to bring each dish to the front',best:[G_FOOD],for:'Restaurants, biryani shops, cafés, sweets, bakeries, cloud kitchens',why:'Every dish gets its own colour, giant name and price, and the table turns like a real lazy Susan, so the menu feels like a feast.'},
 L85:{pal:49,sig:'A dish rises like a planet with a delivery rider riding on top',best:[G_FOOD],for:'Pizza, biryani, cloud kitchens, bakeries, grocery delivery, home services',why:'It sells speed: a route draws itself from order to doorbell with a countdown, the menu filters with one tap, and a door swings open when the order is placed.'},
 L86:{pal:50,sig:'A hardcover book on a lamp-lit desk that opens and turns, one chapter per service',best:[G_SVC,G_EDU,G_BUILD],for:'Studios, consultants, architects, schools, photographers, family businesses with a story',why:'Customers turn real pages: a contents page, a picture and a story for every service, so the business feels crafted and personal.'},
 L87:{pal:51,sig:'A giant serif name split around a glass showcase, with a 3-question finder',best:[G_BEAUTY,G_SHOP],for:'Salons, perfume and gift shops, boutiques, clinics, spas',why:'Three quick taps tell each visitor which service is right for them, so they stop browsing and start booking.'}
};
const ALL_TPLS=DESIGNS.concat([
 {k:'L13',name:'Bento Grid',desc:'Modern tiles · bold type',pal:0,fx:0},
 {k:'L14',name:'Heritage',desc:'Indian motifs · arched photos',pal:14,fx:0},
 {k:'L15',name:'Split Showcase',desc:'Colour panel · numbered services',pal:2,fx:0},
 {k:'L16',name:'Photo Story',desc:'Big photos · booking card',pal:8,fx:0},
 {k:'L17',name:'Playful Pop',desc:'Bright, rounded · bouncy stickers',pal:5,fx:0},
 {k:'L18',name:'Minimal Mono',desc:'Quiet, typographic · very fast',pal:10,fx:0},
 {k:'L19',name:'Shop Pro',desc:'Online shop · prices and cart',pal:2,fx:0},
 {k:'L5',name:'Hologram AR',desc:'AR viewfinder · live markers',pal:2,fx:1},
 {k:'L6',name:'Neon Grid',desc:'Cyber grid · glowing neon',pal:4,fx:1},
 {k:'L7',name:'Orbit Portal',desc:'Glowing portal · orbit rings',pal:5,fx:1},
 {k:'L8',name:'Holo Panels',desc:'Floating 3D glass panels',pal:2,fx:1},
 {k:'L9',name:'Command HUD',desc:'Futuristic control dashboard',pal:1,fx:1},
 {k:'L10',name:'Liquid Chrome',desc:'Glossy chrome · liquid light',pal:3,fx:1},
 {k:'L11',name:'Spatial Depth',desc:'Layered depth · spatial cards',pal:0,fx:1},
 {k:'L12',name:'Data Stream',desc:'Light streams · digital type',pal:4,fx:1},
 {k:'L20',name:'Glass Dock',desc:'Frosted glass · floating sidebar',pal:4,fx:1},
 {k:'L21',name:'Exploded Layers',desc:'3D layers spread as you scroll',pal:2,fx:1},
 {k:'L22',name:'Agency Studio',desc:'Huge type · glass navbar · scroll reveals',pal:0,fx:1},
 {k:'L23',name:'3D Carousel',desc:'A ring of photos turning in 3D',pal:5,fx:1},
 {k:'L24',name:'Photo Tunnel',desc:'Your photos form a 3D tunnel',pal:0,fx:1},
 {k:'L25',name:'Lava Blobs',desc:'Glossy lava blobs · bold headline',pal:5,fx:1},
 {k:'L26',name:'Day & Night',desc:'Before / after hero · day to night',pal:4,fx:1},
 {k:'L27',name:'Product Launch',desc:'Apple-style launch · big spec numbers',pal:10,fx:1},
 {k:'L28',name:'Sci-fi HUD',desc:'Cinematic stage · dial · icon rail',pal:2,fx:1},
 {k:'L29',name:'Split-flap Board',desc:'Headline flips like an airport board',pal:0,fx:1},
 {k:'L30',name:'Spotlight',desc:'A torch beam reveals the photo',pal:0,fx:1},
 {k:'L31',name:'Aurora Lines',desc:'Flowing line waves · aurora glow',pal:4,fx:1},
 {k:'L32',name:'Glass Shatter',desc:'Photo assembles from glass shards',pal:0,fx:1},
 {k:'L33',name:'Photo Trail',desc:'A trail of photos sweeps across',pal:0,fx:1},
 {k:'L34',name:'Cloth Flag',desc:'Hero photo waves like a flag',pal:0,fx:1},
 {k:'L35',name:'Fluid Smoke',desc:'Swirling smoke · editorial headline',pal:4,fx:1},
 {k:'L36',name:'Fill-up',desc:'Headline fills up like a glass',pal:0,fx:1},
 {k:'L37',name:'Sunset Scroll',desc:'Sky turns from day to sunset',pal:0,fx:1},
 {k:'L38',name:'Bold Poster',desc:'Giant condensed type · poster red',pal:0,fx:1},
 {k:'L39',name:'Lamp Glow',desc:'A lamp beam lights the headline',pal:4,fx:1},
 {k:'L40',name:'Portfolio',desc:'Big serif name · journey timeline',pal:0,fx:1},
 {k:'L41',name:'Product Dial',desc:'Product stage · ring of choices',pal:0,fx:1},
 {k:'L42',name:'Product Spin',desc:'Giant word · spinning showcase',pal:0,fx:1},
 {k:'L43',name:'Cinematic Film',desc:'Letterbox film · slow camera moves',pal:0,fx:1},
 {k:'L44',name:'Build-up',desc:'Photo rises floor by floor',pal:0,fx:1},
 {k:'L45',name:'Step Story',desc:'Numbered steps · a slow pour',pal:0,fx:1},
 {k:'L46',name:'Sky Flight',desc:'Sunset clouds · a plane flies by',pal:0,fx:1},
 {k:'L47',name:'Product Over Type',desc:'Photo rises out of giant red type',pal:0,fx:1},
 {k:'L48',name:'Property Explorer',desc:'Level picker · 360° tour buttons',pal:0,fx:1},
 {k:'L49',name:'Menu Book',desc:'Open menu page · falling sprinkles',pal:0,fx:1},
 {k:'L50',name:'Golden Hour',desc:'Italic serif name · sunset photo',pal:0,fx:1},
 {k:'L51',name:'View Picker',desc:'Glass panel switches the view',pal:0,fx:1},
 {k:'L52',name:'Sky Tower',desc:'Interactive 3D tower · tap a floor',pal:0,fx:1},
 {k:'L53',name:'Scroll Story',desc:'Full-screen scenes change as you scroll',pal:0,fx:1},
 {k:'L54',name:'Fluid Light',desc:'Glowing mist follows the cursor',pal:0,fx:1},
 {k:'L55',name:'Scroll Carousel',desc:'A curved photo wall turns as you scroll',pal:0,fx:1},
 {k:'L56',name:'Text Scramble',desc:'Headline letters shuffle, then settle',pal:0,fx:1},
 {k:'L57',name:'Mask Reveal',desc:'Photos open up as you scroll',pal:0,fx:1},
 {k:'L58',name:'Spice Plate',desc:'Round photo plate · menu-card list',pal:0,fx:1},
 {k:'L59',name:'Care Desk',desc:'Booking card in the first screen',pal:0,fx:1},
 {k:'L60',name:'Arch Studio',desc:'Giant serif headline · arch photos',pal:0,fx:1},
 {k:'L61',name:'Notebook Bold',desc:'Graph paper · bold capitals · highlighter',pal:0,fx:1},
 {k:'L62',name:'Living Window',desc:'Layers move with you · window into the room',pal:0,fx:1},
 {k:'L63',name:'Garden Palette',desc:'Nature photo · italic word · colour panels',pal:0,fx:1},
 {k:'L64',name:'Road Coach',desc:'Vehicle hero · trip booking bar · look inside',pal:0,fx:1},
 {k:'L65',name:'Swipe Stack',desc:'App-style search · swipeable card deck',pal:0,fx:1},
 {k:'L66',name:'Renovate',desc:'Before / after slider · numbered services',pal:0,fx:1},
 {k:'L67',name:'Quick Order',desc:'Food-app menu · add-to-order animation',pal:0,fx:1},
 {k:'L68',name:'Move Steps',desc:'Big promise · steps change as you scroll',pal:0,fx:1},
 {k:'L69',name:'Clothesline',desc:'Products on a line · colour and size picker',pal:0,fx:1},
 {k:'L70',name:'Layer Builder',desc:'Layers stack up · pick your favourites',pal:0,fx:1},
 {k:'L71',name:'Device Duo',desc:'Laptop + phone showcase · face-scan unlock',pal:0,fx:1},
 {k:'L72',name:'Ember',desc:'Dark cinematic · light streak · blurred words',pal:0,fx:1},
 {k:'L73',name:'Makeover',desc:'Soft blob photo · bubbles · before / after',pal:0,fx:1},
 {k:'L74',name:'Dining Noir',desc:'Candle-lit hero · reservation bar · courses',pal:0,fx:1},
 {k:'L75',name:'Snack Burst',desc:'Product burst · giant word · flavour buttons',pal:0,fx:1},
 {k:'L76',name:'Escape',desc:'Everyday to getaway · opens as you scroll',pal:0,fx:1},
 {k:'L77',name:'Starlit',desc:'Night sky · shooting stars · enquiry pill',pal:0,fx:1},
 {k:'L78',name:'Build Story',desc:'Blueprint to finished · tap the stages',pal:0,fx:1},
 {k:'L79',name:'Sky Seats',desc:'Plane over clouds · trip search · seat map',pal:0,fx:1},
 {k:'L80',name:"Chef's Counter",desc:'One dish at a time · pick your seats',pal:0,fx:1},
 {k:'L81',name:'Light Beam',desc:'Twisting light beam · giant thin name',pal:0,fx:1},
 {k:'L82',name:'Room View',desc:'3D room · drag to turn · day and night',pal:0,fx:1},
 {k:'L83',name:'Cabin Walk',desc:'Real cabin photos · walk the aisle · cabin classes',pal:0,fx:1},
 {k:'L84',name:'Spin Table',desc:'Turning serving table · giant dish name · price',pal:0,fx:1},
 {k:'L85',name:'Delivery Run',desc:'Dish planet with rider · route that draws itself · door opens on order',pal:0,fx:1},
 {k:'L86',name:'Story Book',desc:'Hardcover on a lamp-lit desk · turn the pages',pal:0,fx:1},
 {k:'L87',name:'Finder',desc:'Split serif name · glass showcase · 3-question finder',pal:0,fx:1}
]);
DESIGNS.forEach(d=>{d.fx=d.k==='L2'?1:0;});
const LIGHT={L1:1,L3:1,L4:1,L13:1,L14:1,L15:1,L16:1,L17:1,L18:1,L19:1,L59:1,L60:1,L63:1,L65:1,L66:1,L67:1,L68:1,L69:1,L70:1,L71:1,L73:1,L75:1,L78:1,L79:1,L80:1,L85:1};
/* style tags: what each template is good for */
const FXT=['futuristic','animated'];
/* every template belongs to exactly one style group */
const TAGS={L1:['animated'],L2:['animated'],L5:['animated'],L6:['animated'],L7:['animated'],L8:['animated'],L9:['animated'],L10:['animated'],L11:['animated'],L12:['animated'],L13:['animated'],L16:['animated'],L17:['animated'],
 L20:['premium'],L21:['premium'],L22:['premium'],L23:['premium'],L24:['premium'],L25:['premium'],L26:['premium'],L27:['premium'],L28:['premium'],L29:['futuristic'],L30:['premium'],L31:['premium'],L32:['premium'],L33:['premium'],L34:['premium'],L35:['premium'],L36:['premium'],L37:['premium'],L38:['futuristic'],L39:['premium'],L40:['futuristic'],L41:['premium'],L42:['premium'],L43:['premium'],L44:['premium'],L45:['futuristic'],L46:['premium'],L47:['premium'],L48:['premium'],L49:['futuristic'],L50:['premium'],L51:['premium'],L52:['premium'],L53:['premium'],L54:['premium'],L55:['premium'],L56:['premium'],L57:['premium'],L58:['futuristic'],L59:['futuristic'],L60:['premium'],L61:['futuristic'],
 L62:['premium'],L63:['premium'],L64:['premium'],L65:['premium'],L66:['premium'],L67:['premium'],L68:['premium'],L69:['premium'],L70:['premium'],L71:['premium'],L72:['premium'],L73:['premium'],L74:['premium'],L75:['premium'],L76:['premium'],L77:['premium'],L78:['premium'],L79:['premium'],L80:['premium'],L81:['premium'],L82:['premium'],L83:['premium'],L84:['premium'],L85:['premium'],L86:['premium'],L87:['premium'],
 L3:['static'],L4:['static'],L14:['static'],L15:['static'],L18:['static'],L19:['static']};
const ORDER_KEYS=Object.keys(META).sort((x,y)=>{const g=k=>({static:0,animated:1,futuristic:2,premium:3})[(TAGS[k]||['futuristic'])[0]]; return g(x)-g(y)||(+x.slice(1))-(+y.slice(1));});
const TPLS=ORDER_KEYS.map(k=>ALL_TPLS.find(d=>d.k===k)).filter(Boolean).map(d=>Object.assign(d,{pal:META[d.k].pal,sig:META[d.k].sig,best:META[d.k].best,for:META[d.k].for,why:META[d.k].why}));

const CATS=[['all','All'],['premium','Premium'],['animated','Animated'],['futuristic','Interactive & Futuristic'],['static','Static & fast']];
const CATN=Object.fromEntries(CATS);
const BCATS=[['all','All businesses'],[G_STAY,'Stay & travel'],[G_FOOD,'Food & grocery'],[G_SHOP,'Shops & products'],[G_BUILD,'Build & property'],[G_EDU,'Education'],[G_HEALTH,'Health & care'],[G_BEAUTY,'Beauty & fitness'],[G_SVC,'Services']];
let bizFilter='all';
/* look-alikes hidden from the studio list (their design codes still work for orders and links) */
const HIDE={L26:1,L42:1,L44:1,L46:1,L49:1,L55:1};
const shown=i=>!HIDE[TPLS[i].k]||i===S.dz;
const NSHOW=TPLS.filter(d=>!HIDE[d.k]).length;
const MOTION={static:'Static',subtle:'Subtle',lively:'Lively'};
const motionOf=k=>S.motion||((TAGS[k]||[])[0]==='static'?'static':'lively');
const isDark=k=>!LIGHT[k];
const vxSkin=k=>(window.__VXSKIN&&window.__VXSKIN(k))||'';
function tplStyle(p,k){return '--pri:'+p.pri+';--pri2:'+p.pri2+';--acc:'+p.acc+';'+(isDark(k)?'':'--card:'+p.card+';--bg:'+p.bg+';');}
let tplFilter='all';

let flashT, tourOn=false, tourRAF=0, viewMode='web';
function chosenNow(){
 const b=S.biz, d=TPLS[S.dz], p=PAL[S.pal];
 return {bid:b[0],tk:d.k,pal:S.pal,mo:motionOf(d.k),biz:b[1],design:d.name,style:(TAGS[d.k]||[]).map(t=>CATN[t]).join(', '),motion:MOTION[motionOf(d.k)],mood:p.n,name:S.name||'',tag:S.tag||'',photo:picUrl(b[3]),pri:p.pri,acc:p.acc,tpl:S.dz,at:Date.now()};
}
function wantHref(){
 const chosen=chosenNow();
 try{localStorage.setItem('sswd-chosen-design',JSON.stringify(chosen));}catch(e){}
 const qp=new URLSearchParams({biz:chosen.biz,design:chosen.design,mood:chosen.mood,style:chosen.style,motion:chosen.motion,bid:chosen.bid,tk:chosen.tk,dz:String(chosen.tpl),pal:String(chosen.pal),mo:chosen.mo,pri:chosen.pri,acc:chosen.acc}); if(chosen.name) qp.set('name',chosen.name); if(chosen.tag) qp.set('tag',chosen.tag);
 const h='requirement.html?'+qp.toString();
 ['#want','#want2'].forEach(q=>{const a=$(q); if(a){a.href=h; a.removeAttribute('target');}});
}
/* paint one screen: the template at its natural width, zoomed to fit the device screen */
const PHONE=matchMedia('(max-width:900px)');
function paint(scr, mob, natural){
 if(PHONE.matches && $('#studioShell') && $('#studioShell').dataset.m!=='preview'){ scr.dataset.dirty='1'; return; }
 scr.dataset.dirty='';
 const b=S.biz, d=TPLS[S.dz], p=PAL[S.pal], name=S.name||b[5], fx=d.k in FX;
 const keep=scr.scrollTop/(scr.scrollHeight-scr.clientHeight||1);
 scr.innerHTML='<div class="S '+d.k+(fx?' FX':'')+(mob?' m':'')+' mo-'+motionOf(d.k)+' '+vxSkin(d.k)+'" style="'+tplStyle(p,d.k)+'">'+LAYOUT[d.k](b,name)+'</div>';
 const root=scr.firstChild, W=scr.clientWidth||natural;
 const z=W/natural; root.style.width=natural+'px'; root.style.zoom=z;
 if(mob) scr.querySelectorAll('.stack2,.about').forEach(e=>e.style.gridTemplateColumns='1fr');
 return keep;
}
function render(animate){
 const b=S.biz, d=TPLS[S.dz], p=PAL[S.pal];
 const name=S.name||b[5];
 const scr=$('#screen'), ps=$('#pscreen');
 /* phones draw only the view on screen; computers draw all */
 if(!PHONE.matches || viewMode==='show') paint(scr,false,1280);
 if(!PHONE.matches || viewMode!=='web') paint(ps,true,390);
 const bs=$('#bscreen'); if(bs && viewMode==='web'){ const w=bs.clientWidth||1200; paint(bs,w<700,w<700?w:Math.max(w,1000)); }
 if(animate){ scr.scrollTop=0; ps.scrollTop=0; }
 $('#url').textContent='www.'+slug(name)+'.in'; if($('#burl')) $('#burl').textContent='www.'+slug(name)+'.in';
 $('#now').innerHTML='<img src="'+thumbUrl(b)+'" alt=""><div><b>'+esc(name)+'</b><span>'+esc(b[1])+' · '+esc(d.name)+' · '+esc(p.n)+'</span></div>';
 const st=$('#s3stage'); st.style.setProperty('--glow',p.pri); st.style.setProperty('--glow2',p.pri2);
 wantHref();
 if(animate){
  const f=$('#flash');f.classList.add('show');clearTimeout(flashT);flashT=setTimeout(()=>f.classList.remove('show'),900);
  ['#lap','#phone'].forEach((q,i)=>{const el=$(q); el.classList.remove('swap'); void el.offsetWidth; setTimeout(()=>el.classList.add('swap'),i*140);});
  nudge();
 }
}
function fitThumbs(){
 document.querySelectorAll('.tplgrid .mini').forEach(m=>{ const w=m.parentElement.clientWidth; if(w>0){ m.style.transform='scale('+(w/1100)+')'; m.style.height=(m.parentElement.clientHeight*1100/w)+'px'; } });
}
let group='All', query='';
function drawBiz(){
 const list=B.filter(b=>(group==='All'||b[2]===group)&&(!query||(b[1]+' '+b[5]).toLowerCase().includes(query)));
 $('#bizgrid').innerHTML=list.map(b=>'<button type="button" class="biz'+(b===S.biz?' on':'')+'" data-id="'+b[0]+'" title="'+esc(b[1])+'" aria-pressed="'+(b===S.biz)+'"><img loading="lazy" decoding="async" src="'+thumbUrl(b)+'" alt=""><span>'+esc(b[1])+'</span></button>').join('')||'<div class="none">No match. Try another word.</div>';
 $('#bizcount').textContent=B.length+' types';
}
function drawChips(){ $('#chips').innerHTML=['All',...GROUPS].map(g=>'<button type="button" class="chip'+(g===group?' on':'')+'" data-g="'+esc(g)+'">'+esc(g)+'</button>').join(''); }
let tplFilter2='all';
/* template cards: each mini website is built only while its card is on screen, and cleared when far away, so phones (iPhone Safari) stay within memory */
let miniIO=null;
function fillMini(m){
 if(m.firstChild) return;
 const sh=document.getElementById('studioShell');
 if(PHONE.matches && sh && sh.dataset.m!=='tpl') return; /* phones: build template previews only on the Template step */
 const d=TPLS[+m.dataset.i], b=S.biz, p=PAL[S.palUser?S.pal:d.pal], fx=d.k in FX;
 let html=LAYOUT[d.k](b,S.name||b[5]).split(picUrl(b[3])).join(thumbUrl(b));
 if(PHONE.matches){ for(let n=0;n<=6;n++) html=html.split(picUrl('biz/'+b[0]+'-'+n)).join(thumbUrl(b)); }
 m.innerHTML='<div class="S '+d.k+(fx?' FX':'')+' '+vxSkin(d.k)+'" style="'+tplStyle(p,d.k)+'">'+html+'</div>';
 if(PHONE.matches) m.querySelectorAll('.S > section, .S > footer, .S > .ft, .S > .bp-tick, .S > .pf-tl, .S > .st-steps, .S > .cp-scenes, .S > .pl-feat').forEach(e=>e.remove());
 m.querySelectorAll('img').forEach(im=>{im.decoding='async';});
}
function watchMinis(){
 if(miniIO) miniIO.disconnect();
 const minis=document.querySelectorAll('#designs .mini');
 if(!window.IntersectionObserver){ minis.forEach(fillMini); return; }
 const root=document.querySelector('.s3pane[data-pane="tpl"]');
 miniIO=new IntersectionObserver(es=>es.forEach(e=>{ if(e.isIntersecting) fillMini(e.target); else if(PHONE.matches) e.target.innerHTML=''; }),{root:root,rootMargin:(PHONE.matches?'200px 0px':'500px 0px')});
 minis.forEach(m=>miniIO.observe(m));
}
/* the three templates that suit each kind of business best are shown first, with a badge */
/* best picks for a business: templates whose "Best for" names this kind of business come first, then the business group */
function recFor(b){
  const words=String(b[1]).toLowerCase().replace(/&/g,' ').split(/[^a-z]+/).filter(w=>w.length>2&&!/^(and|the|shops?|stores?|services?|centres?|companies|studios?|agencies|schools?)$/.test(w)||/^schools?$/.test(w)&&!/^(music|driving|dance)/.test(String(b[1]).toLowerCase())).map(w=>w.slice(0,Math.min(w.length,5)));
  const score=d=>{ const f=String(d.for||'').toLowerCase(); let sc=0; if(words.some(w=>f.includes(w))) sc+=10; if((d.best||[])[0]===b[2]) sc+=3; else if((d.best||[]).includes(b[2])) sc+=1; return sc; };
  const all=TPLS.map((d,i)=>({k:d.k,s:score(d),i})).sort((x,y)=>y.s-x.s||x.i-y.i);
  const named=all.filter(x=>x.s>=10);
  return (named.length?named:all.filter(x=>x.s>=3).slice(0,2)).slice(0,3).map(x=>x.k);
}
const REC=new Proxy({},{get:(_,g)=>TPLS.filter(d=>(d.best||[])[0]===g).slice(0,3).map(d=>d.k)});
function drawDesigns(){
 const b=S.biz, name=S.name||b[5], p=PAL[S.pal];
 const rec=recFor(b);
 const order=TPLS.map((d,i)=>i).sort((x,y)=>{ const a=rec.indexOf(TPLS[x].k), c=rec.indexOf(TPLS[y].k); return (a<0?99:a)-(c<0?99:c) || x-y; });
 $('#designs').innerHTML=order.map(i=>{ const d=TPLS[i];
  if(!shown(i)) return '';
  if(tplFilter2!=='all'&&!(TAGS[d.k]||[]).includes(tplFilter2)) return '';
  if(bizFilter!=='all'&&!(d.best||[]).includes(bizFilter)) return '';
  const best=rec.includes(d.k)?'<span class="best">★ Best for '+esc(b[1])+'</span>':'';
  const fx=d.k in FX;
  return '<button type="button" class="dz tpl'+(i===S.dz?' on':'')+'" data-d="'+i+'" aria-pressed="'+(i===S.dz)+'"><div class="th">'+'<div class="mini" data-i="'+i+'"></div>'+'<span class="no">T'+String(i+1).padStart(2,'0')+'</span>'+(({premium:'<span class="fxb prem">&#9733; PREMIUM</span>',futuristic:'<span class="fxb">INTERACTIVE</span>',animated:'<span class="fxb anim">ANIMATED</span>',static:'<span class="fxb stat">STATIC &amp; FAST</span>'})[(TAGS[d.k]||[])[0]]||'')+(i===S.dz?'<span class="pick">✓ Selected</span>':best)+'</div><div class="meta"><b>'+esc(d.name)+'</b><small class="sig">&#10022; '+esc(d.sig||d.desc)+'</small>'+(d.why?'<p class="why">'+esc(d.why)+'</p>':'')+(d.for?'<small class="for">Best for: '+esc(d.for)+'</small>':'')+'</div></button>';
 }).join('');
 watchMinis();
 const shownN=$('#designs').children.length;
 if(!shownN) $('#designs').innerHTML='<p class="tnone">No templates match both filters. Try another style or business.</p>';
 const tc=$('#tplcount'); if(tc) tc.textContent=shownN+' of '+NSHOW+' templates';
 fitThumbs();
}
function drawPal(){ const mn=$('#moodname'); if(mn) mn.textContent=PAL[S.pal].n; $('#pal').innerHTML=PAL.map((p,i)=>'<button type="button" class="'+(i===S.pal?'on':'')+'" data-p="'+i+'" title="'+esc(p.n)+'" aria-label="'+esc(p.n)+'"><i style="background:linear-gradient(135deg,'+p.pri+' 0 55%,'+p.pri2+' 55% 80%,'+p.acc+' 80%)"></i></button>').join(''); }
function selectBiz(b){
 S.biz=b; if(!S.palUser) S.pal=TPLS[S.dz].pal;
 S.name='';S.tag='';$('#bname').value='';$('#btag').value='';$('#bname').placeholder=b[5];$('#btag').placeholder=b[6];
 drawBiz();drawDesigns();drawPal();render(true);
}
$('#bizgrid').addEventListener('click',e=>{const el=e.target.closest('.biz');if(!el)return;selectBiz(B.find(x=>x[0]===el.dataset.id));});
$('#chips').addEventListener('click',e=>{const el=e.target.closest('.chip');if(!el)return;group=el.dataset.g;drawChips();drawBiz();});
$('#q').addEventListener('input',e=>{query=e.target.value.trim().toLowerCase();drawBiz();});
$('#designs').addEventListener('click',e=>{const el=e.target.closest('.dz');if(!el)return;S.dz=+el.dataset.d;if(!S.palUser)S.pal=TPLS[S.dz].pal;drawDesigns();drawMotion();drawPal();render(true);});
$('#tfilter').innerHTML=CATS.map(c=>'<button type="button" class="chip'+(c[0]==='all'?' on':'')+'" data-f="'+c[0]+'">'+esc(c[1])+'</button>').join('');
function drawMotion(){ const k=TPLS[S.dz].k, m=motionOf(k); document.querySelectorAll('#motion button').forEach(x=>{x.classList.toggle('on',x.dataset.mo===m);x.setAttribute('aria-pressed',String(x.dataset.mo===m));}); const a=$('#motionAuto'); if(a) a.hidden=!S.motion; }
$('#motion').addEventListener('click',e=>{const el=e.target.closest('[data-mo]');if(!el)return;S.motion=el.dataset.mo;drawMotion();render(true);motionDemo(S.motion);});
/* after choosing an animation, glide the preview down to the first layered section so the difference shows straight away */
let motionT=0;
function motionDemo(m){
 const tip={static:'Static: nothing moves, the page loads fastest.',subtle:'Subtle: sections gently fade in as you scroll.',lively:'Lively: layers move at different speeds as you scroll.'}[m];
 let t=$('#motionTip'); const st=$('#s3stage'); if(!st) return;
 if(!t){ t=document.createElement('div'); t.id='motionTip'; t.setAttribute('role','status'); st.appendChild(t); }
 t.textContent=tip; t.classList.add('on'); clearTimeout(motionT); motionT=setTimeout(()=>t.classList.remove('on'),3200);
 const sc=['bscreen','screen','pscreen'].map(id=>document.getElementById(id)).find(x=>x&&x.offsetParent!==null&&x.clientWidth>200);
 if(!sc) return; const sec=sc.querySelector('.vx-s'); if(!sec) return;
 setTimeout(()=>{ const y=sec.getBoundingClientRect().top-sc.getBoundingClientRect().top+sc.scrollTop-sc.clientHeight*.35; sc.scrollTo({top:Math.max(0,y),behavior:'smooth'}); },250);
}
$('#motionAuto').addEventListener('click',()=>{S.motion=null;drawMotion();render(true);});
$('#tfilter').addEventListener('click',e=>{const el=e.target.closest('[data-f]');if(!el)return;tplFilter2=el.dataset.f;$('#tfilter').querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===el));drawDesigns();});
$('#bfilter').innerHTML=BCATS.map(c=>'<button type="button" class="chip'+(c[0]==='all'?' on':'')+'" data-b="'+esc(c[0])+'" aria-pressed="'+(c[0]==='all')+'">'+esc(c[1])+'</button>').join('');
$('#bfilter').addEventListener('click',e=>{const el=e.target.closest('[data-b]');if(!el)return;bizFilter=el.dataset.b;$('#bfilter').querySelectorAll('button').forEach(x=>{x.classList.toggle('on',x===el);x.setAttribute('aria-pressed',String(x===el));});drawDesigns();});
$('#pal').addEventListener('click',e=>{const el=e.target.closest('[data-p]');if(!el)return;S.pal=+el.dataset.p;S.palUser=true;drawPal();drawDesigns();render(true);});
let thumbT;
$('#bname').addEventListener('input',e=>{S.name=e.target.value.trim();render(false);clearTimeout(thumbT);thumbT=setTimeout(drawDesigns,350);});
$('#btag').addEventListener('input',e=>{S.tag=e.target.value;render(false);clearTimeout(thumbT);thumbT=setTimeout(drawDesigns,350);});

/* ---------- steps (tabs) ---------- */
const ORDER=['biz','tpl','style'];
const NEXT=matchMedia('(max-width:760px)').matches?{biz:'Next: template →',tpl:'Next: style →',style:'Preview →'}:{biz:'Next: pick a template →',tpl:'Next: make it yours →',style:'Preview →'};
function setTab(m){
 const shell=$('#studioShell');
 shell.dataset.m=m;
 const at=m==='preview'?3:ORDER.indexOf(m);
 document.querySelectorAll('.s3tabs button').forEach(x=>{ const k=ORDER.indexOf(x.dataset.m); x.classList.toggle('done',k>=0&&k<at); });
 document.querySelectorAll('.s3tabs button').forEach(x=>{x.classList.toggle('on',x.dataset.m===m);x.setAttribute('aria-selected',String(x.dataset.m===m));});
 const nx=$('#s3next'); if(ORDER.includes(m)) nx.textContent=NEXT[m];
 if(m==='tpl'){ requestAnimationFrame(()=>{fitThumbs(); if(PHONE.matches) watchMinis();const on=$('#designs .dz.on');if(on)on.scrollIntoView({block:'nearest'});}); }
 if(m==='preview'){ requestAnimationFrame(()=>{fitStage();render(false);}); }
 const pane=document.querySelector('.s3pane[data-pane="'+m+'"]'); if(pane) pane.scrollTop=0;
}
document.querySelectorAll('.s3tabs button, .s3pvfoot [data-m]').forEach(btn=>btn.addEventListener('click',()=>setTab(btn.dataset.m)));
/* Back: previous step; from the first step, back to the film */
$('#s3back').addEventListener('click',()=>{
 const m=$('#studioShell').dataset.m;
 if(m==='preview'){ setTab('style'); return; }
 const i=ORDER.indexOf(m);
 if(i>0) setTab(ORDER[i-1]);
 else if(window.__cine && window.__cine.go) window.__cine.go('opening');
});
$('#s3next').addEventListener('click',()=>{
 const m=$('#studioShell').dataset.m, i=ORDER.indexOf(m);
 if(i<ORDER.length-1) setTab(ORDER[i+1]);
 else if(matchMedia('(max-width:900px)').matches) setTab('preview');
 else { setView('web'); startTour(); }
});

/* ---------- 3D stage ---------- */
const stage=$('#s3stage'), scene=$('#s3scene'), fit=$('#s3fit'), rig=$('#s3rig');
const VIEWS={web:{rx:0,ry:0},show:{rx:14,ry:-24},desk:{rx:0,ry:0},phone:{rx:0,ry:0}};
let rx=VIEWS.show.rx, ry=VIEWS.show.ry, trx=rx, try_=ry, anim=0;
function applyRig(){ rig.style.transform='rotateX('+rx.toFixed(2)+'deg) rotateY('+ry.toFixed(2)+'deg)'; }
function ease(){
 cancelAnimationFrame(anim);
 const step=()=>{ rx+=(trx-rx)*0.09; ry+=(try_-ry)*0.09; applyRig();
  if(Math.abs(trx-rx)>0.02||Math.abs(try_-ry)>0.02) anim=requestAnimationFrame(step); };
 anim=requestAnimationFrame(step);
}
function fitStage(){
 if(viewMode==='web') return;
 const w=scene.clientWidth, h=scene.clientHeight; if(!w||!h) return;
 const narrow=w<700;
 const bw=viewMode==='phone'?310:viewMode==='desk'?1150:(narrow?1100:1700), bh=viewMode==='phone'?570:viewMode==='desk'?740:(narrow?800:1000);
 const s=Math.min(w/bw, h/bh);
 fit.style.transform='scale('+s.toFixed(4)+')';
 stage.classList.toggle('narrow',narrow);
}
function setView(v){
 viewMode=v; stage.dataset.view=v;
 document.querySelectorAll('.s3views button').forEach(x=>{x.classList.toggle('on',x.dataset.view===v);x.setAttribute('aria-pressed',String(x.dataset.view===v));});
 trx=VIEWS[v].rx; try_=VIEWS[v].ry; if(v!=='show'){ cancelAnimationFrame(anim); rx=trx; ry=try_; applyRig(); } else ease(); fitStage(); render(false);
}
document.querySelectorAll('.s3views button').forEach(b=>b.addEventListener('click',()=>{stopTour();setView(b.dataset.view);}));
function nudge(){ /* a small turn when the design changes, then settle back */
 if(dragging||viewMode!=='show') return; const base=try_; try_=base+(viewMode==='show'?8:4); ease(); setTimeout(()=>{try_=base;ease();},420);
}
/* drag to turn (outside the screens; on the screens a drag scrolls the website) */
let dragging=false, sx=0, sy=0, srx=0, sry=0, moved=false;
scene.addEventListener('pointerdown',e=>{
 if(viewMode!=='show'||e.target.closest('.s3screen,.s3pscreen')) return;
 if(e.pointerType==='mouse'&&e.button!==0) return;
 dragging=true; moved=false; sx=e.clientX; sy=e.clientY; srx=trx; sry=try_; scene.setPointerCapture(e.pointerId); scene.classList.add('grab'); stopTour();
});
scene.addEventListener('pointermove',e=>{
 if(!dragging) return; const dx=e.clientX-sx, dy=e.clientY-sy; if(Math.abs(dx)+Math.abs(dy)>3) moved=true;
 try_=Math.max(-55,Math.min(55,sry+dx*0.25)); trx=Math.max(-8,Math.min(28,srx-dy*0.18)); ease();
 $('#s3hint').classList.add('gone');
});
const endDrag=()=>{ if(!dragging) return; dragging=false; scene.classList.remove('grab'); idlePause=performance.now()+6000; };
scene.addEventListener('pointerup',endDrag); scene.addEventListener('pointercancel',endDrag);
/* gentle parallax when the mouse moves over the stage */
scene.addEventListener('mousemove',e=>{
 if(dragging) return; const r=scene.getBoundingClientRect();
 const px=(e.clientX-r.left)/r.width-0.5, py=(e.clientY-r.top)/r.height-0.5;
 scene.style.setProperty('--px',px.toFixed(3)); scene.style.setProperty('--py',py.toFixed(3));
});
['#screen','#pscreen'].forEach(q=>$(q).addEventListener('wheel',()=>stopTour(),{passive:true}));
['#screen','#pscreen'].forEach(q=>$(q).addEventListener('touchstart',()=>stopTour(),{passive:true}));

/* tour: scroll both screens slowly from top to bottom and back, the camera drifting with it */
function startTour(){
 if(tourOn) return; tourOn=true; const btn=$('#s3tour'); btn.classList.add('on'); btn.setAttribute('aria-pressed','true'); btn.innerHTML='&#10073;&#10073; Pause tour';
 const scr=$('#screen'), ps=$('#pscreen'); let t0=performance.now();
 const base={rx:trx,ry:try_};
 const step=now=>{
  if(!tourOn) return;
  const t=(now-t0)/1000, T=16, k=(t%T)/T, w=k<0.5?k*2:2-k*2, e=w<0.5?2*w*w:1-Math.pow(-2*w+2,2)/2;
  scr.scrollTop=e*(scr.scrollHeight-scr.clientHeight); ps.scrollTop=e*(ps.scrollHeight-ps.clientHeight);
  const bs=$('#bscreen'); if(bs&&viewMode==='web') bs.scrollTop=e*(bs.scrollHeight-bs.clientHeight);
  if(viewMode==='show'){ try_=base.ry+Math.sin(t*0.35)*9; trx=base.rx+Math.sin(t*0.27)*3; rx=trx; ry=try_; applyRig(); }
  tourRAF=requestAnimationFrame(step);
 };
 tourRAF=requestAnimationFrame(step);
}
function stopTour(){ if(!tourOn) return; tourOn=false; cancelAnimationFrame(tourRAF); const btn=$('#s3tour'); btn.classList.remove('on'); btn.setAttribute('aria-pressed','false'); btn.innerHTML='&#9654; Tour the site'; }
$('#s3tour').addEventListener('click',()=>tourOn?stopTour():startTour());


/* gentle turntable while idle in the 3D showcase, and a fly-in the first time it appears */
let idleT0=performance.now(), idleRAF=0, idlePause=0;
function idle(now){
 idleRAF=requestAnimationFrame(idle);
 if(viewMode!=='show'||dragging||tourOn||shuffling||now<idlePause||document.hidden||!scene.clientWidth) return;
 const t=(now-idleT0)/1000;
 try_=VIEWS.show.ry+Math.sin(t*0.22)*14; trx=VIEWS.show.rx+Math.sin(t*0.17)*3.5;
 rx+=(trx-rx)*0.04; ry+=(try_-ry)*0.04; applyRig();
}
if(!matchMedia('(prefers-reduced-motion:reduce)').matches) idleRAF=requestAnimationFrame(idle);
['pointerdown','wheel','touchstart'].forEach(ev=>scene.addEventListener(ev,()=>{idlePause=performance.now()+6000;},{passive:true}));
let flown=false;
function flyIn(){ if(flown||viewMode!=='show'||!scene.clientWidth) return; flown=true; rx=38; ry=-70; applyRig(); idlePause=performance.now()+1600; trx=VIEWS.show.rx; try_=VIEWS.show.ry; ease(); }
if(window.IntersectionObserver) new IntersectionObserver(es=>{ if(es.some(e=>e.isIntersecting)) flyIn(); }).observe(scene); else flyIn();

/* ---------- surprise me: shuffle through designs while the devices spin, then reveal ---------- */
let shuffling=false;
const rnd=n=>Math.floor(Math.random()*n);
function burst(){
 const el=$('#s3burst'); el.innerHTML='';
 const p=PAL[S.pal], cols=[p.pri,p.pri2,'#fff','#f3dfa8'];
 for(let i=0;i<46;i++){
  const s=document.createElement('i'), a=Math.random()*Math.PI*2, d=160+Math.random()*320;
  s.style.setProperty('--x',(Math.cos(a)*d).toFixed(0)+'px'); s.style.setProperty('--y',(Math.sin(a)*d*0.7-60).toFixed(0)+'px');
  s.style.setProperty('--r',rnd(720)+'deg'); s.style.background=cols[i%cols.length]; s.style.animationDelay=(Math.random()*0.12).toFixed(2)+'s';
  if(i%3===0) s.className='st';
  el.appendChild(s);
 }
 el.classList.remove('go'); void el.offsetWidth; el.classList.add('go');
}
/* "Try a random look": keeps the customer's business and name, and tries a different template, colours and animation for it.
   A short shuffle, then a card: Keep this look / Try another / Undo. */
let undoLook=null;
function surprise(){
 if(shuffling) return; shuffling=true; stopTour();
 $('#s3reveal').hidden=true;
 if(!undoLook) undoLook={dz:S.dz,pal:S.pal,motion:S.motion};
 if(matchMedia('(max-width:900px)').matches) setTab('preview');
 const sh=$('#s3shuffle'); sh.classList.add('on'); stage.classList.add('shuffling');
 const b=S.biz, rec=recFor(b);
 let finDz=S.dz; for(let k=0;k<12&&(finDz===S.dz||HIDE[(TPLS[finDz]||{}).k]);k++) finDz=(Math.random()<0.5&&rec.length)?TPLS.findIndex(t=>t.k===rec[rnd(rec.length)]):rnd(TPLS.length);
 if(finDz<0) finDz=rnd(TPLS.length);
 const fits=(BIZPAL&&BIZPAL[b[0]])||[];
 let finPal=S.pal; for(let k=0;k<12&&finPal===S.pal;k++) finPal=Math.random()<0.7&&fits.length?fits[rnd(fits.length)]:rnd(PAL.length);
 const finMo=['static','subtle','lively'][rnd(3)];
 const t0=performance.now(), T=1800, base=try_;
 cancelAnimationFrame(anim);
 let next=0, gap=110;
 const spin=now=>{
  const k=Math.min(1,(now-t0)/T), e=k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2;
  ry=base+360*e; try_=ry; rx=VIEWS.show.rx+Math.sin(k*Math.PI)*8; trx=rx; applyRig();
  if(now-t0>next && k<0.86){
   do{S.dz=rnd(TPLS.length);}while(HIDE[TPLS[S.dz].k]); S.pal=rnd(PAL.length);
   $('#s3shufTxt').textContent='Trying '+TPLS[S.dz].name+' · '+PAL[S.pal].n;
   render(false); next+=gap; gap*=1.18;
  }
  if(k<1){ anim=requestAnimationFrame(spin); return; }
  ry=base; try_=base; applyRig();
  S.dz=finDz; S.pal=finPal; S.motion=finMo;
  drawDesigns(); drawPal(); drawMotion();
  render(true); burst();
  sh.classList.remove('on'); stage.classList.remove('shuffling');
  $('#s3revName').textContent=S.name||b[5];
  $('#s3revMeta').textContent=TPLS[finDz].name+' template · '+PAL[finPal].n+' colours · '+MOTION[finMo]+' animation';
  stage.classList.add('revealing'); const rv=$('#s3reveal'); rv.hidden=false; rv.classList.remove('in'); void rv.offsetWidth; rv.classList.add('in');
  shuffling=false;
 };
 anim=requestAnimationFrame(spin);
}
$('#rand').addEventListener('click',surprise);
$('#s3surp').addEventListener('click',surprise);
$('#s3again').addEventListener('click',surprise);
$('#s3keep').addEventListener('click',()=>{ undoLook=null; $('#s3reveal').hidden=true; stage.classList.remove('revealing'); });
$('#s3undo').addEventListener('click',()=>{ if(undoLook){ S.dz=undoLook.dz; S.pal=undoLook.pal; S.motion=undoLook.motion; undoLook=null; drawDesigns(); drawPal(); drawMotion(); render(true); } $('#s3reveal').hidden=true; stage.classList.remove('revealing'); });
/* skip: straight to the requirement form, without a chosen design */
$('#s3skip').addEventListener('click',e=>{ e.preventDefault(); const src='requirement.html?embed=1&nodesign=1';
 if(window.__cine && window.__cine.form) window.__cine.form('website',src); else location.href='requirement.html?nodesign=1'; });

let studioRz;
window.addEventListener('resize',()=>{
  if(!window.__studioReady||!document.body.classList.contains('at-studio')) return;
  clearTimeout(studioRz);
  studioRz=setTimeout(()=>{ fitStage(); fitThumbs(); render(false); },160);
});
if(window.ResizeObserver) new ResizeObserver(()=>{ if(window.__studioReady) fitStage(); }).observe(scene);
if($('#nbiz')) $('#nbiz').textContent=B.length; if($('#ndz')) $('#ndz').textContent=B.length*NSHOW;

const qp=new URLSearchParams(location.search);
if(qp.get('biz')){ const b=B.find(x=>x[0]===qp.get('biz')); if(b){S.biz=b;} }
if(qp.get('mo')&&MOTION[qp.get('mo')]) S.motion=qp.get('mo');
if(qp.get('tk')&&TPLS.some(d=>d.k===qp.get('tk'))){ S.dz=TPLS.findIndex(d=>d.k===qp.get('tk')); if(qp.get('pal')){ S.pal=(+qp.get('pal'))%PAL.length; S.palUser=true; } }
else if(qp.get('design')){ S.dz=(+qp.get('design'))%TPLS.length; if(qp.get('pal')){ S.pal=(+qp.get('pal'))%PAL.length; S.palUser=true; } }
if(!S.palUser) S.pal=TPLS[S.dz].pal;
$('#bname').placeholder=S.biz[5];$('#btag').placeholder=S.biz[6];
if(qp.get('name')){ S.name=qp.get('name').slice(0,60); $('#bname').value=S.name; }
if(qp.get('tag')){ S.tag=qp.get('tag').slice(0,90); $('#btag').value=S.tag; }
function bootStudio(){
 if(window.__studioReady) return;
 window.__studioReady=true;
 drawChips();drawBiz();drawDesigns();drawPal();drawMotion();
 setView(qp.get('view')&&VIEWS[qp.get('view')]?qp.get('view'):'web');
 render(false); applyRig();
 if(qp.get('m')) setTab(qp.get('m'));
}
function armStudio(){
 if(document.body.classList.contains('studio-warm')||document.body.classList.contains('at-studio')){ bootStudio(); return; }
 const mo=new MutationObserver(()=>{
  if(document.body.classList.contains('studio-warm')||document.body.classList.contains('at-studio')){ mo.disconnect(); bootStudio(); }
 });
 mo.observe(document.body,{attributes:true,attributeFilter:['class']});
}
armStudio();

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
window.STUDIO={S,B,TPLS,render:(a)=>{fitStage();render(a);},redraw:()=>{drawBiz();drawDesigns();render(false);},fitThumbs,setView,startTour,stopTour,setTab};
window.STUDIO.LAYOUT=LAYOUT; window.STUDIO.vxSkin=vxSkin; window.STUDIO.tplStyle=tplStyle; window.STUDIO.FX=FX; window.STUDIO.PAL=PAL; window.STUDIO.BIZPAL=BIZPAL;
})();
