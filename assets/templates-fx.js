/* Extra futuristic / augmented-reality style templates for the Design Studio (local preview only) */
window.__FXBUILD=function(H){
const {esc,img,altPhoto,svcPic,nav,isShop,S}=H;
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

/* ===== Lower sections: every template gets its own mix of section designs (numbers, story, gallery,
   reviews, contact, footer), its own card style and its own section look. The mix for each template is
   in VXR below; CUR is the template being drawn (set by the wrapper at the end of this file). ===== */
let CUR='';
/* [order, stats, story, gallery, reviews, contact, footer, cards, look, tone] */
const VXR={"L5":[6,5,1,4,2,4,2,1,5,1],"L6":[0,4,0,1,0,3,7,3,6,0],"L7":[2,2,2,7,8,8,4,2,0,2],"L8":[3,1,3,5,3,2,1,4,2,1],"L9":[1,0,7,6,1,5,0,7,4,0],"L10":[0,6,6,2,6,6,6,5,0,2],"L11":[4,4,4,0,5,7,1,0,7,1],"L12":[5,3,5,7,4,0,2,5,7,0],"L20":[7,3,1,2,7,2,5,6,4,2],"L21":[7,1,4,4,2,1,3,6,2,1],"L22":[4,1,5,3,0,8,6,7,1,0],"L23":[6,2,7,3,4,1,0,0,6,2],"L24":[1,5,6,1,1,3,4,4,1,1],"L25":[2,0,3,7,3,4,5,3,5,0],"L26":[5,1,6,5,7,5,3,2,3,2],"L27":[3,6,2,6,3,7,4,7,6,1],"L28":[4,6,0,0,1,8,5,4,3,0],"L29":[7,2,7,6,8,6,2,1,1,2],"L30":[3,6,4,4,8,0,7,3,7,1],"L31":[1,0,2,5,5,6,7,1,5,0],"L32":[5,4,0,0,6,5,4,1,0,2],"L33":[2,3,3,1,2,8,6,0,4,1],"L34":[0,5,2,6,0,0,0,2,2,0],"L35":[3,0,5,2,6,4,1,0,3,2],"L36":[1,4,1,5,1,7,5,5,0,1],"L37":[2,5,3,0,5,2,3,6,0,0],"L38":[7,3,6,3,3,6,7,4,3,2],"L39":[6,3,4,6,7,4,3,5,6,1],"L40":[3,2,0,3,2,0,4,6,5,0],"L41":[0,0,7,4,7,2,1,3,1,2],"L42":[0,2,6,7,2,3,5,7,2,1],"L43":[7,6,5,3,8,3,0,6,0,0],"L44":[6,6,1,5,6,8,3,7,2,2],"L45":[4,1,3,2,1,1,2,0,0,1],"L46":[6,2,5,1,5,4,6,3,7,0],"L47":[4,4,5,7,6,1,0,3,4,2],"L48":[2,2,0,4,4,2,7,1,4,1],"L49":[5,5,1,2,4,7,1,2,1,0],"L50":[5,0,7,2,0,0,4,2,7,2],"L51":[1,5,2,4,3,1,6,0,3,1],"L52":[2,1,5,2,8,5,5,4,6,0],"L53":[2,1,0,3,7,6,2,3,7,2],"L54":[6,3,3,0,0,1,5,1,1,1],"L55":[3,2,4,0,7,5,6,4,4,0],"L56":[6,4,3,4,8,6,4,5,2,2],"L57":[0,4,3,7,4,8,3,1,3,1],"L58":[7,3,1,1,4,3,0,7,6,0],"L59":[4,5,2,3,1,6,1,5,4,0],"L60":[7,0,4,1,1,2,6,5,3,2],"L61":[4,6,3,1,7,4,7,6,2,2],"L62":[3,5,4,3,0,7,7,2,5,1],"L63":[2,1,7,5,2,7,0,4,5,0],"L64":[3,0,0,6,0,6,3,4,0,0],"L65":[1,0,6,0,8,5,2,0,1,2],"L66":[2,5,4,5,6,0,2,0,6,0],"L67":[5,1,1,7,5,1,7,6,4,2],"L68":[5,3,2,6,1,8,2,2,5,0],"L69":[1,2,6,0,3,4,1,2,7,2],"L70":[5,3,6,2,5,3,4,6,3,0],"L71":[4,1,7,1,3,5,1,7,5,2],"L72":[0,4,5,2,2,2,6,2,1,2],"L73":[1,6,4,7,5,8,1,5,2,0],"L74":[7,6,7,0,2,3,5,3,7,1],"L75":[3,4,2,5,3,0,0,6,0,2],"L76":[4,3,2,4,4,2,3,4,6,0],"L77":[0,4,5,6,5,0,5,7,6,2],"L78":[1,6,1,3,6,4,4,1,7,0],"L79":[6,2,0,4,0,7,3,0,7,2],"L80":[5,5,6,5,3,1,7,1,2,0],"L81":[7,5,3,7,8,5,2,7,4,1],"L82":[3,1,6,1,6,3,0,3,5,0],"L83":[5,2,1,6,4,3,5,5,3,2],"L84":[2,3,4,2,5,6,3,1,6,0],"L85":[4,0,2,3,7,2,6,2,1,0],"L86":[6,6,5,4,1,4,1,4,7,1],"L87":[1,4,0,5,3,7,4,6,0,1]};
const VXO=[['st','ab','ga','rv','ct'],['ab','rv','ga','ct'],['ga','st','rv','ab','ct'],['rv','ab','st','ct'],['ab','ga','ct','rv'],['st','rv','ga','ab','ct'],['ga','ab','rv','ct'],['ab','st','rv','ga','ct']];
const vr=()=>VXR[CUR]||[0,0,0,0,0,0,0,0,0];
const hsh=s=>{let h=7;for(let i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))>>>0;return h;};
const pick=(arr,salt)=>arr[hsh(CUR+salt)%arr.length];
const VXREV=[['Priya S.','Lovely experience from start to finish. Very professional.'],['Karthik R.','Quick replies on WhatsApp and great quality. Highly recommended.'],['Meena V.','Friendly people and exactly what we wanted. We will be back.'],
 ['Arun K.','Clear prices and no surprises. Booked again the next month.'],['Fathima N.','They listened to what we needed and got it right first time.'],['Rahul D.','On time, polite and careful. Easily the best in the area.'],
 ['Divya M.','My whole family uses them now. Simple, honest and kind.'],['Suresh P.','Fast, neat work and they kept me updated at every step.'],['Ananya G.','Felt looked after from the first call. Five stars from me.']];
const revs=()=>{const s=hsh(CUR+'r')%VXREV.length;return [0,1,2,3].map(i=>VXREV[(s+i*2)%VXREV.length]);};
const ini=n=>n.split(/\s+/).map(w=>w[0]).join('').slice(0,2);
const STATSETS=[[['4.9','★ Google rating'],['1,200+','happy customers'],['7 days','open every week'],['15 min','reply on WhatsApp']],
 [['12+','years of experience'],['3,500+','customers served'],['4.8★','average rating'],['Same day','reply to every enquiry']],
 [['98%','come back again'],['25+','team members'],['500+','five-star reviews'],['1 hr','average response']],
 [['Since 2012','serving the city'],['40k+','visits a year'],['4.9★','on Google'],['6 days','a week, 9 to 8']]];
const stats=()=>STATSETS[hsh(CUR+'s')%STATSETS.length];
const H2={
 st:['In numbers','Why people trust us','The short version','By the numbers'],
 ab:['Why people choose '+'%N','The story behind %N','Made with care at %N','A little about us','Hello, we are %N'],
 ga:['A look inside','Take a look around','Moments at %N','Our space, our work','See it for yourself'],
 rv:['What customers say','Kind words','Loved by locals','Our customers, in their words','Don\'t just take our word for it','Real reviews, real people'],
 ct:['Ready when you are','Let\'s talk','Visit us or message us','Book in under a minute','Questions? Ask us anything','Come and see us']};
const h2=(k,name)=>esc(pick(H2[k],k)).replace('%N',esc(name));
const KICK={st:['At a glance','Numbers','Trusted'],ab:['Our story','About us','Who we are'],ga:['Gallery','Inside','Photos'],rv:['Reviews','Testimonials','Customers'],ct:['Contact','Get in touch','Visit']};
const kick=k=>'<div class="kick">'+pick(KICK[k],'k'+k)+'</div>';
const ph=p=>fill(img(p));

/* --- numbers --- */
function vxStats(v,b,name){ const s=stats();
 const n=x=>'<b>'+x[0]+'</b><small>'+x[1]+'</small>';
 if(v===1) return '<section class="vx-s vx-st1"><div class="wrap vx-st1-in">'+s.map(x=>'<div class="reveal">'+n(x)+'</div>').join('<i></i>')+'</div></section>';
 if(v===2) return '<section class="sec vx-s vx-st2"><div class="wrap vx-st2-in"><div class="vx-badge reveal" data-ly="f"><b>'+s[0][0].replace('★','')+'</b><span>★★★★★</span><small>'+s[0][1]+'</small></div><div class="vx-st2-r">'+kick('st')+'<h2>'+h2('st',name)+'</h2><ul>'+s.slice(1).map(x=>'<li class="reveal"><b>'+x[0]+'</b> '+x[1]+'</li>').join('')+'</ul></div></div></section>';
 if(v===3) return '<section class="sec vx-s vx-st3"><div class="wrap"><div class="vx-st3-l">'+kick('st')+'<h2>'+h2('st',name)+'</h2></div><div class="vx-st3-g">'+s.map(x=>'<div class="reveal">'+n(x)+'</div>').join('')+'</div></div></section>';
 if(v===4) return '<section class="vx-s vx-st4"><div class="vx-st4-bg" data-ly="b">'+ph(altPhoto(b,4))+'</div><div class="wrap vx-st4-in">'+s.map(x=>'<div class="reveal">'+n(x)+'</div>').join('')+'</div></section>';
 if(v===5) return '<section class="vx-s vx-st5"><div class="vx-st5-belt">'+[0,1].map(()=>s.map(x=>'<span><b>'+x[0]+'</b> '+x[1]+'</span>').join('<i>✦</i>')).join('<i>✦</i>')+'</div></section>';
 if(v===6) return '<section class="sec vx-s vx-st6"><div class="wrap vx-st6-in">'+s.map((x,i)=>'<div class="reveal"><em>0'+(i+1)+'</em>'+n(x)+'</div>').join('')+'</div></section>';
 return '<section class="vx-s vx-st0"><div class="wrap vx-st0-in">'+s.map(x=>'<div class="vx-st0-c reveal">'+n(x)+'</div>').join('')+'</div></section>';
}
/* --- story / about --- */
function vxAbout(v,b,name){ const o=b[8];
 const p='<p>'+esc(name)+' brings '+esc(o[0]).toLowerCase()+', '+esc(o[1]).toLowerCase()+' and '+esc(o[2]).toLowerCase()+' together in one place, with honest prices and a team that cares about every detail.</p>';
 const li=['Trusted by local families and businesses','Quick, friendly replies on WhatsApp','Clear prices, no surprises','Clean, safe and well looked after'];
 if(v===1) return '<section class="sec vx-s vx-ab1"><div class="wrap vx-ab1-in"><div class="vx-ab1-txt reveal">'+kick('ab')+'<h2>'+h2('ab',name)+'</h2>'+p+'<span class="btn">'+esc(b[7])+'</span></div><div class="vx-ab1-pics"><div class="a reveal" data-ly="m">'+ph(svcPic(b,3))+'</div><div class="b reveal" data-ly="f">'+ph(altPhoto(b,2))+'</div></div></div></section>';
 if(v===2) return '<section class="sec vx-s vx-ab2"><div class="wrap">'+kick('ab')+'<blockquote class="reveal">“We started '+esc(name)+' to do '+esc(o[0]).toLowerCase()+' the way we would want it done for our own family.”</blockquote><p class="vx-ab2-by">— The team at '+esc(name)+'</p></div></section>';
 if(v===3) return '<section class="vx-s vx-ab3"><div class="vx-ab3-bg" data-ly="b">'+ph(svcPic(b,3))+'</div><div class="wrap"><div class="vx-ab3-card reveal" data-ly="f">'+kick('ab')+'<h2>'+h2('ab',name)+'</h2>'+p+'</div></div></section>';
 if(v===4) return '<section class="sec vx-s vx-ab4"><div class="wrap"><div class="vx-head">'+kick('ab')+'<h2>'+h2('ab',name)+'</h2></div><div class="vx-ab4-g">'+[['♥','Care first','Every customer is treated like family, from the first hello.'],['✓','Honest prices','You know the price before we start. No surprises later.'],['⚡','Quick replies','Message us on WhatsApp and hear back within minutes.']].map((x,i)=>'<div class="reveal"><i>'+x[0]+'</i><em>0'+(i+1)+'</em><h3>'+x[1]+'</h3><p>'+x[2]+'</p></div>').join('')+'</div></div></section>';
 if(v===5) return '<section class="sec vx-s vx-ab5"><div class="wrap vx-ab5-in"><div class="vx-ab5-wrap"><div class="vx-ab5-pic reveal" data-ly="m">'+ph(altPhoto(b,2))+'</div><span class="vx-chip" data-ly="f">'+esc(stats()[1][0])+' <small>'+esc(stats()[1][1])+'</small></span></div><div class="reveal">'+kick('ab')+'<h2>'+h2('ab',name)+'</h2>'+p+'<div class="vx-sign">Team '+esc(name)+'</div></div></div></section>';
 if(v===6) return '<section class="sec vx-s vx-ab6"><div class="wrap"><div class="vx-ab6-top">'+kick('ab')+'<h2>'+h2('ab',name)+'</h2>'+p+'</div><ul class="vx-ab6-l">'+li.map(x=>'<li class="reveal">'+x+'</li>').join('')+'</ul><div class="vx-ab6-strip">'+[1,2,3,4].map(i=>'<div class="reveal">'+ph(altPhoto(b,i))+'</div>').join('')+'</div></div></section>';
 if(v===7) return '<section class="sec vx-s vx-ab7"><div class="wrap"><div class="vx-head">'+kick('ab')+'<h2>'+h2('ab',name)+'</h2></div><ol class="vx-ab7-t">'+[['The start','A small idea and a lot of care.'],['Growing','More customers, the same personal service.'],['Today',esc(o[0])+', '+esc(o[1]).toLowerCase()+' and more.'],['Next','Always improving, always listening.']].map(x=>'<li class="reveal"><b>'+x[0]+'</b><span>'+x[1]+'</span></li>').join('')+'</ol></div></section>';
 return '<section class="sec vx-s vx-ab0"><div class="wrap vx-ab0-in"><div class="vx-ab0-wrap"><div class="vx-ab0-pic reveal" data-ly="m">'+ph(svcPic(b,3))+'</div><span class="vx-chip" data-ly="f">★ 4.9 <small>loved by locals</small></span></div><div class="reveal">'+kick('ab')+'<h2>'+h2('ab',name)+'</h2>'+p+'<ul>'+li.slice(0,3).map(x=>'<li>'+x+'</li>').join('')+'</ul></div></div></section>';
}
/* --- gallery --- */
function vxGal(v,b,name){ const o=b[8];
 const P=[0,1,2,3,4,5].map(i=>svcPic(b,(i+hsh(CUR)%6)%6));
 const cap=i=>esc(o[i%o.length]);
 const head='<div class="wrap vx-head">'+kick('ga')+'<h2>'+h2('ga',name)+'</h2></div>';
 if(v===1) return '<section class="sec vx-s vx-ga1">'+head+'<div class="wrap vx-ga1-g">'+P.map((p,i)=>'<div class="reveal g'+i+'">'+ph(p)+'</div>').join('')+'</div></section>';
 if(v===2) return '<section class="sec vx-s vx-ga2">'+head+'<div class="wrap"><div class="vx-ga2-big reveal"><div class="vx-ga2-img" data-ly="b">'+ph(P[0])+'</div><span data-ly="f">'+cap(0)+'</span></div><div class="vx-ga2-th">'+P.slice(1).map((p,i)=>'<div class="reveal">'+ph(p)+'</div>').join('')+'</div></div></section>';
 if(v===3) return '<section class="sec vx-s vx-ga3">'+head+'<div class="wrap vx-ga3-g">'+P.slice(0,5).map((p,i)=>'<figure class="reveal" data-ly="'+(i%2?'f':'m')+'" style="--r:'+[-5,3,-2,4,-3][i]+'deg">'+ph(p)+'<figcaption>'+cap(i)+'</figcaption></figure>').join('')+'</div></section>';
 if(v===4) return '<section class="sec vx-s vx-ga4">'+head+'<div class="vx-ga4-row">'+P.map((p,i)=>'<figure class="reveal">'+ph(p)+'<figcaption><b>'+String(i+1).padStart(2,'0')+'</b> '+cap(i)+'</figcaption></figure>').join('')+'</div></section>';
 if(v===5) return '<section class="sec vx-s vx-ga5">'+head+'<div class="wrap vx-ga5-g">'+P.map(p=>'<div class="reveal">'+ph(p)+'</div>').join('')+'</div></section>';
 if(v===6) return '<section class="sec vx-s vx-ga6">'+head+'<div class="wrap vx-ga6-g">'+P.slice(0,5).map((p,i)=>'<div class="reveal"><i>'+ph(p)+'</i><span>'+cap(i)+'</span></div>').join('')+'</div></section>';
 if(v===7) return '<section class="sec vx-s vx-ga7">'+head+'<div class="vx-ga7-film"><div class="vx-ga7-belt">'+P.concat(P).map(p=>'<div>'+ph(p)+'</div>').join('')+'</div></div></section>';
 return '<section class="vx-s vx-ga0 sec">'+head+'<div class="vx-ga0-track"><div class="vx-ga0-belt">'+P.concat(P).map((p,i)=>'<div class="vx-ga0-i">'+ph(p)+'<span>'+cap(i)+'</span></div>').join('')+'</div></div></section>';
}
/* --- reviews --- */
function vxRev(v,b,name){ const r=revs();
 const head='<div class="vx-head">'+kick('rv')+'<h2>'+h2('rv',name)+'</h2></div>';
 const st='<span class="vx-stars">★★★★★</span>';
 if(v===1) return '<section class="sec vx-s vx-rv1"><div class="wrap">'+head+'<div class="vx-rv1-q reveal"><i>“</i><p>'+r[0][1]+'</p><b>'+r[0][0]+'</b>'+st+'</div><div class="vx-dots"><i class="on"></i><i></i><i></i></div></div></section>';
 if(v===2) return '<section class="sec vx-s vx-rv2"><div class="wrap">'+head+'<div class="vx-rv2-sum reveal"><b>4.9</b>'+st+'<span>Based on 320 Google reviews</span></div><div class="vx-rv2-l">'+r.slice(0,3).map(x=>'<div class="reveal"><i>'+ini(x[0])+'</i><div><b>'+x[0]+'</b>'+st+'<p>'+x[1]+'</p></div><em>G</em></div>').join('')+'</div></div></section>';
 if(v===3) return '<section class="sec vx-s vx-rv3"><div class="wrap vx-rv3-in"><div>'+head+'<p class="vx-mut">Messages from customers on WhatsApp, shared with their permission.</p></div><div class="vx-rv3-chat">'+r.slice(0,3).map((x,i)=>'<div class="m'+(i%2)+' reveal"><p>'+x[1]+'</p><small>'+x[0]+' · ✓✓</small></div>').join('')+'</div></div></section>';
 if(v===4) return '<section class="sec vx-s vx-rv4"><div class="wrap">'+head+'</div><div class="vx-rv4-belt">'+[0,1].map(()=>r.map(x=>'<div>'+st+'<p>'+x[1]+'</p><b>'+x[0]+'</b></div>').join('')).join('')+'</div></section>';
 if(v===5) return '<section class="sec vx-s vx-rv5"><div class="wrap vx-rv5-in"><div class="vx-rv5-bars reveal"><b>4.9</b>'+st+[['5',88],['4',9],['3',2],['2',1],['1',0]].map(x=>'<div><span>'+x[0]+'★</span><i><em style="width:'+x[1]+'%"></em></i></div>').join('')+'</div><div>'+head+'<blockquote class="reveal">“'+r[0][1]+'”<b>'+r[0][0]+'</b></blockquote></div></div></section>';
 if(v===6) return '<section class="sec vx-s vx-rv6"><div class="wrap">'+head+r.slice(0,2).map((x,i)=>'<div class="vx-rv6-r reveal'+(i?' alt':'')+'"><div class="pic" data-ly="m">'+ph(altPhoto(b,i+1))+'</div><blockquote>“'+x[1]+'”<b>'+x[0]+'</b>'+st+'</blockquote></div>').join('')+'</div></section>';
 if(v===7) return '<section class="sec vx-s vx-rv7"><div class="wrap">'+head+'<div class="vx-rv7-g">'+r.slice(0,3).map((x,i)=>'<div class="reveal" data-ly="'+(i===1?'f':'m')+'" style="--r:'+[-3,2,-1.5][i]+'deg"><p>'+x[1]+'</p><b>— '+x[0]+'</b></div>').join('')+'</div></div></section>';
 if(v===8) return '<section class="sec vx-s vx-rv8"><div class="wrap vx-rv8-in"><div>'+head+'</div><div>'+r.slice(0,3).map(x=>'<div class="reveal"><p>“'+x[1]+'”</p><b>'+x[0]+'</b></div>').join('')+'</div></div></section>';
 return '<section class="sec vx-s vx-rv0"><div class="wrap">'+head+'<div class="vx-rv0-g">'+r.slice(0,3).map(x=>'<div class="reveal">'+st+'<p>“'+x[1]+'”</p><b>'+x[0]+'</b></div>').join('')+'</div></div></section>';
}
/* --- call to action / contact --- */
function vxCta(v,b,name){ const o=b[8];
 const btns='<div class="cta"><span class="btn">'+esc(b[7])+'</span><span class="btn o">Chat on WhatsApp</span></div>';
 if(v===1) return '<section class="vx-s vx-ct1"><div class="vx-ct1-bg" data-ly="b">'+ph(b[3])+'</div><div class="wrap vx-ct1-in reveal">'+kick('ct')+'<h2>'+h2('ct',name)+'</h2><p>'+esc(name)+' · call or WhatsApp us, we reply quickly.</p>'+btns+'</div></section>';
 if(v===2) return '<section class="sec vx-s vx-ct2"><div class="wrap vx-ct2-in"><div class="reveal">'+kick('ct')+'<h2>'+h2('ct',name)+'</h2><p class="vx-mut">Leave your number and we will call you back the same day.</p><div class="vx-form"><input placeholder="Your name"><input placeholder="Phone number"><select><option>'+esc(o[0])+'</option><option>'+esc(o[1])+'</option></select><span class="btn">Request a call back</span></div></div><div class="vx-map reveal"><i></i><b>📍 '+esc(name)+'</b><small>Tap for directions</small></div></div></section>';
 if(v===3) return '<section class="sec vx-s vx-ct3"><div class="wrap"><h2 class="reveal">'+h2('ct',name)+'</h2><div class="vx-ct3-row reveal"><p>'+esc(name)+' · '+esc(o[0])+', '+esc(o[1]).toLowerCase()+' and more.</p>'+btns+'</div></div></section>';
 if(v===4) return '<section class="sec vx-s vx-ct4"><div class="wrap"><div class="vx-ct4-card reveal"><i>💬</i><div><h2>'+h2('ct',name)+'</h2><p>Message '+esc(name)+' on WhatsApp. Most replies within 15 minutes.</p></div><span class="btn">Chat on WhatsApp</span></div></div></section>';
 if(v===5) return '<section class="sec vx-s vx-ct5"><div class="wrap vx-ct5-in"><div>'+kick('ct')+'<h2>'+h2('ct',name)+'</h2>'+btns+'</div><div class="vx-faq">'+[['How do I book?','Tap '+esc(b[7]).toLowerCase()+' or send us a WhatsApp message. We confirm in minutes.'],['What are your hours?','Monday to Saturday, 9 am to 8 pm.'],['Do you offer '+esc(o[1]).toLowerCase()+'?','Yes. Ask us for details and the current price.']].map((x,i)=>'<details'+(i?'':' open')+' class="reveal"><summary>'+x[0]+'</summary><p>'+x[1]+'</p></details>').join('')+'</div></div></section>';
 if(v===6) return '<section class="sec vx-s vx-ct6"><div class="wrap vx-ct6-in"><div class="reveal">'+kick('ct')+'<h2>'+h2('ct',name)+'</h2><p class="vx-mut">Walk in, call or WhatsApp. We are happy to help.</p>'+btns+'</div><table class="vx-hours reveal">'+[['Mon – Fri','9:00 – 20:00'],['Saturday','9:00 – 18:00'],['Sunday','Closed']].map(x=>'<tr><td>'+x[0]+'</td><td>'+x[1]+'</td></tr>').join('')+'</table></div></section>';
 if(v===7) return '<section class="sec vx-s vx-ct7"><div class="wrap"><div class="vx-head">'+kick('ct')+'<h2>'+h2('ct',name)+'</h2></div><div class="vx-ct7-g">'+[['✆','Call us','Talk to a person now'],['💬','WhatsApp','Replies within minutes'],['📍','Visit','Find us on Google Maps']].map(x=>'<div class="reveal"><i>'+x[0]+'</i><b>'+x[1]+'</b><small>'+x[2]+'</small></div>').join('')+'</div></div></section>';
 if(v===8) return '<section class="vx-s vx-ct8"><div class="wrap vx-ct8-in reveal"><h2>'+h2('ct',name)+'</h2>'+btns+'</div></section>';
 return '<section class="vx-s vx-ct0"><div class="wrap vx-ct0-in reveal"><div>'+kick('ct')+'<h2>'+h2('ct',name)+'</h2><p>'+esc(name)+' · call or WhatsApp us, we reply quickly.</p></div>'+btns+'</div></section>';
}
/* --- footer --- */
function footer(b,name){ const v=vr()[6], o=b[8], tag=esc(S.tag||b[6]);
 const cp='<div class="vx-cp"><span>© '+esc(name)+'</span><span>Website by Sarvadhara Sai Web Designing</span></div>';
 const links=o.slice(0,4).map(esc);
 const contact=['Call or WhatsApp us','Chennai, Tamil Nadu','Open Mon – Sat'];
 const soc='<div class="vx-soc"><i>f</i><i>◎</i><i>in</i><i>▶</i></div>';
 if(v===1) return '<footer data-vx="ft" class="vx-f vx-f1"><div class="wrap"><div class="vx-f1-row"><div>'+links.join(' · ')+'</div><div>'+contact.join(' · ')+'</div></div><div class="vx-f1-mark">'+esc(name)+'</div>'+cp+'</div></footer>';
 if(v===2) return '<footer data-vx="ft" class="vx-f vx-f2"><div class="wrap"><b>'+esc(name)+'</b><p>'+tag+'</p>'+soc+'<div class="vx-f2-l">'+links.join('<i>·</i>')+'</div>'+cp+'</div></footer>';
 if(v===3) return '<footer data-vx="ft" class="vx-f vx-f3"><div class="wrap vx-f3-in"><div class="vx-map"><i></i><b>📍 '+esc(name)+'</b><small>Chennai, Tamil Nadu</small></div><div><h4>'+esc(name)+'</h4><p>'+tag+'</p><p>'+contact.join('<br>')+'</p>'+soc+'</div></div><div class="wrap">'+cp+'</div></footer>';
 if(v===4) return '<footer data-vx="ft" class="vx-f vx-f4"><div class="wrap"><div class="vx-f4-g"><div><h4>'+esc(name)+'</h4><p>'+tag+'</p></div><div><h4>'+svcW(b)+'</h4><p>'+links.join('<br>')+'</p></div><div><h4>Contact</h4><p>'+contact.join('<br>')+'</p></div><div><h4>Offers by email</h4><div class="vx-news"><input placeholder="Your email"><span class="btn">Join</span></div></div></div>'+cp+'</div></footer>';
 if(v===5) return '<footer data-vx="ft" class="vx-f vx-f5"><svg class="vx-wave" viewBox="0 0 1200 60" preserveAspectRatio="none"><path d="M0 30 C200 0 400 60 600 30 C800 0 1000 60 1200 30 V60 H0Z"/></svg><div class="wrap vx-f5-in"><div><b>'+esc(name)+'</b><p>'+tag+'</p></div><div><p>'+contact.join('<br>')+'</p></div><div>'+soc+'</div></div><div class="wrap">'+cp+'</div></footer>';
 if(v===6) return '<footer data-vx="ft" class="vx-f vx-f6"><div class="wrap vx-f6-in"><div><h3>Talk to '+esc(name)+'</h3><p class="vx-f6-big">'+esc(b[7])+' →</p></div><div class="vx-f6-l"><div><h4>Explore</h4><p>'+links.join('<br>')+'</p></div><div><h4>Contact</h4><p>'+contact.join('<br>')+'</p></div></div></div><div class="wrap">'+cp+'</div></footer>';
 if(v===7) return '<footer data-vx="ft" class="vx-f vx-f7"><div class="wrap vx-f7-in"><b>'+esc(name)+'</b><span>✆ Call</span><span>💬 WhatsApp</span><span>📍 Directions</span>'+soc+'</div><div class="wrap">'+cp+'</div></footer>';
 return '<footer data-vx="ft" class="vx-f vx-f0"><div class="wrap"><div class="vx-f0-g"><div><h4>'+esc(name)+'</h4><p>'+tag+'</p></div><div><h4>Explore</h4><p>'+links.join('<br>')+'</p></div><div><h4>Contact</h4><p>'+contact.join('<br>')+'</p></div></div>'+cp+'</div></footer>';
}
const svcW=b=>b[2]==='Education'?'Courses':isShop(b)?'Products':'Services';
function more(b,name){ const r=vr();
 const F={st:()=>vxStats(r[1],b,name),ab:()=>vxAbout(r[2],b,name),ga:()=>vxGal(r[3],b,name),rv:()=>vxRev(r[4],b,name),ct:()=>vxCta(r[5],b,name)};
 return VXO[r[0]].map(k=>F[k]().replace('<section ','<section data-vx="'+k+'" ')).join('');
}
/* classes for the template's outer box: card style and section look */
window.__VXSKIN=k=>{const r=VXR[k]; return r?'vx cv'+r[7]+' sk'+r[8]+' tn'+r[9]:'';};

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
function L52(b,name){ const o=b[8], g=b[3], n=o.slice(0,6), id='tw'+Math.floor(Math.random()*1e9), home=['Build & Property','Stay & Travel'].includes(b[2]);
 /* one radio per floor, plus a last one for "all floors in" (the tower view) */
 const ins=n.map((x,i)=>'<input class="tw-in" type="radio" name="'+id+'" id="'+id+'-'+i+'"'+(i===2?' checked':'')+'>').join('')+'<input class="tw-in" type="radio" name="'+id+'" id="'+id+'-x">';
 const face=c=>'<span class="tw-fc '+c+'"></span>';
 /* a cut-away floor plan drawn on the top of each floor: it shows when the floor slides out */
 const R=home?['Bedroom','Living','Kitchen','Balcony']:['Lounge','Studio','Desk','Terrace'];
 const plan='<svg class="tw-plan" viewBox="0 0 170 170" aria-hidden="true"><rect x="3" y="3" width="164" height="164" rx="6" class="pl-fl"/>'
  +'<rect x="3" y="3" width="70" height="78" class="pl-rm"/><rect x="73" y="3" width="94" height="104" class="pl-rm a"/><rect x="3" y="81" width="70" height="56" class="pl-rm"/><rect x="73" y="107" width="94" height="30" class="pl-rm"/><rect x="3" y="137" width="164" height="30" class="pl-bal"/>'
  +'<rect x="12" y="14" width="40" height="30" rx="3" class="pl-bed"/><rect x="14" y="16" width="16" height="9" rx="2" class="pl-pil"/><rect x="33" y="16" width="16" height="9" rx="2" class="pl-pil"/>'
  +'<rect x="86" y="62" width="58" height="14" rx="5" class="pl-sofa"/><rect x="100" y="34" width="30" height="20" rx="4" class="pl-tab"/><circle cx="96" cy="44" r="4" class="pl-ch"/><circle cx="134" cy="44" r="4" class="pl-ch"/><rect x="150" y="12" width="10" height="34" rx="2" class="pl-tv"/>'
  +'<rect x="10" y="88" width="56" height="9" rx="2" class="pl-ktc"/><rect x="10" y="118" width="22" height="12" rx="3" class="pl-tab"/>'
  +'<circle cx="34" cy="152" r="6" class="pl-plant"/><circle cx="136" cy="152" r="6" class="pl-plant"/><rect x="70" y="146" width="30" height="12" rx="3" class="pl-sofa"/>'
  +'<text x="38" y="66">'+R[0]+'</text><text x="120" y="96">'+R[1]+'</text><text x="38" y="112">'+R[2]+'</text><text x="85" y="164">'+R[3]+'</text></svg>';
 const floors=n.map((x,i)=>'<label class="tw-f" for="'+id+'-'+i+'" style="--i:'+i+'" aria-label="'+esc(x)+'">'+face('fr')+face('bk')+face('rt')+face('lf')+'<span class="tw-tp">'+plan+'</span></label>').join('');
 const stars=Array.from({length:26},(_,i)=>'<i style="left:'+((i*53)%100)+'%;top:'+((i*31)%60)+'%;--d:'+(i%7)+'s"></i>').join('');
 const mist=Array.from({length:5},(_,i)=>'<i style="--m:'+i+'"></i>').join('');
 return '<div class="fxnav">'+nav(b,name)+'</div>'
 +'<div class="hero tw">'+ins+'<div class="tw-sky">'+stars+'</div><div class="tw-mist" aria-hidden="true">'+mist+'</div>'
 +'<div class="tw-txt"><div class="kick">'+esc(b[1])+'</div><h1>'+T(b)+'</h1><p>Welcome to '+esc(name)+'. Every floor of our tower is something we do. Tap a floor and it slides out so you can look inside.</p>'
 +'<div class="tw-pk"><small>Explore the floors</small>'+n.map((x,i)=>'<label for="'+id+'-'+i+'"><b>'+String(i+1).padStart(2,'0')+'</b><span>'+esc(x)+'</span><i>&rarr;</i></label>').join('')+'</div>'
 +'<div class="cta"><span class="btn">'+esc(b[7])+'</span><span class="btn o">Chat on WhatsApp</span></div></div>'
 +'<div class="tw-stage"><div class="tw-glow"></div><div class="tw-fit"><div class="tw-tw">'+floors
 +'<div class="tw-crown">'+face('fr')+face('bk')+face('rt')+face('lf')+'<span class="tw-tp"></span><i class="tw-spire"></i></div><div class="tw-base"></div></div></div>'
 +'<div class="tw-info">'+n.map((x,i)=>'<div class="tw-ic"><div class="tw-ph">'+fill(img(svcPic(b,i)))+'</div><div><small>FLOOR '+String(i+1).padStart(2,'0')+'</small><b>'+esc(x)+'</b><p>'+esc(x)+' at '+esc(name)+'.</p><span class="tw-go">'+esc(b[7])+' &rarr;</span><label class="tw-x" for="'+id+'-x">&times; Back to the tower</label></div></div>').join('')+'</div>'
 +'<span class="tw-hint">&#9757; Tap a floor to slide it out</span></div></div>'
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


/* ======================= Templates from the reels shared in Dec 2026 (L63 - L76) ======================= */
const split2=t=>{const w=String(t).split(' '), m=Math.max(1,Math.ceil(w.length/2)); return [w.slice(0,m).join(' '),w.slice(m).join(' ')];};
const first=s=>String(s).split(/[\s&,]+/)[0];
const svcWord=b=>b[2]==='Education'?'Courses':isShop(b)?'Products':'Services';

/* ===== L63 Garden Palette: full-bleed nature photo, one italic word, three glass links on the photo, then three colour panels ===== */
function L63(b,name){ const o=b[8], g=b[3], h=split2(T(b));
 return '<nav class="gp-nav"><b>'+esc(name)+'</b><div class="links gp-links"><span>'+svcWord(b)+'</span><span>About</span><span>Gallery</span><span>Contact</span></div><i class="btn">'+esc(b[7])+'</i><div class="burger">☰</div></nav>'
 +'<div class="hero gp"><div class="gp-bg">'+fill(img(g))+'</div><div class="gp-txt"><div class="kick">'+esc(b[1])+'</div><h1>'+esc(h[0])+' <em>'+esc(h[1])+'</em></h1><p>'+esc(o[0])+', '+esc(o[1]).toLowerCase()+' and '+esc(o[2]).toLowerCase()+', rooted in care.</p><div class="cta"><span class="btn">'+esc(b[7])+'</span><span class="btn o">Our approach →</span></div></div>'
 +'<div class="gp-tabs">'+[0,1,2].map(i=>'<div class="gp-tab"><i>'+b[9][i]+'</i><span>'+esc(o[i])+'</span><em>→</em></div>').join('')+'</div></div>'
 +'<section class="gp-sw"><div class="wrap gp-swrow">'+[['Grounded','gp-c1',0],['Warm','gp-c2',1],['Fresh','gp-c3',2]].map(x=>'<div class="gp-s '+x[1]+' reveal"><small>'+x[0]+'</small><b>'+esc(o[x[2]])+'</b><p>'+esc(o[x[2]])+' planned around you, done properly by '+esc(name)+'.</p></div>').join('')+'</div></section>'
 +'<section class="sec gp-work"><div class="wrap"><div class="kick">'+svcWord(b)+'</div><h2>Everything we do, <em>outside and in</em></h2><div class="gp-grid">'+o.map((x,i)=>'<div class="gp-it reveal"><div class="ph">'+fill(img(svcPic(b,i)))+'</div><b>'+esc(x)+'</b><span>Explore →</span></div>').join('')+'</div></div></section>'
 +more(b,name)+footer(b,name); }

/* ===== L64 Road Coach: giant word behind the vehicle, a booking bar for the trip, and a look-inside strip ===== */
function L64(b,name){ const o=b[8], g=b[3];
 const word=first(b[1]).toUpperCase().slice(0,8);
 return '<div class="fxnav">'+nav(b,name)+'</div>'
 +'<div class="hero rc"><div class="rc-word" aria-hidden="true">'+esc(word)+'</div><div class="rc-road" aria-hidden="true"></div>'
 +'<div class="rc-veh">'+fill(img(g))+'<i class="rc-glint"></i></div>'
 +'<div class="rc-txt"><div class="kick">'+esc(b[1])+' · '+esc(name)+'</div><h1>'+T(b)+'</h1></div>'
 +'<div class="rc-book"><div class="rc-tabs">'+o.slice(0,3).map((x,i)=>'<span'+(i?'':' class="on"')+'>'+esc(x)+'</span>').join('')+'</div>'
 +'<div class="rc-fields"><div><small>From</small><b>Chennai</b></div><i class="rc-swap">⇄</i><div><small>To</small><b>Where to?</b></div><div><small>Date</small><b>Choose a date</b></div><div><small>Travellers</small><b>2 people</b></div><span class="btn">'+esc(b[7])+'</span></div></div></div>'
 +'<section class="sec rc-in"><div class="wrap"><div class="rc-inhd"><div><div class="kick">Look inside</div><h2>Step in before you book</h2></div><p>Clean, comfortable and checked before every trip. Swipe to look around.</p></div></div>'
 +'<div class="rc-pan"><div class="rc-belt">'+[1,2,3,4,5,6].map(i=>'<div class="rc-pv">'+fill(img(svcPic(b,i-1)))+'<span>'+esc(o[i-1])+'</span></div>').join('')+'</div></div></section>'
 +'<section class="sec"><div class="wrap"><div class="kick">'+svcWord(b)+'</div><h2 style="margin:8px 0 24px">Choose your ride</h2><div class="grid3">'+cards(b,g)+'</div></div></section>'
 +more(b,name)+footer(b,name); }

/* ===== L65 Swipe Stack: app-style search pill, category chips and a deck of cards you swipe through ===== */
function L65(b,name){ const o=b[8], g=b[3];
 const deck=[0,1,2,3].map(i=>'<div class="sw-card" style="--n:'+i+'"><div class="ph">'+fill(img(i?svcPic(b,i-1):g))+'</div><span class="sw-fav">♡</span><span class="sw-badge">Customer favourite</span><div class="sw-info"><b>'+esc(i?o[i-1]:name)+'</b><small>Chennai · ★ 4.9</small><i class="sw-go">→</i></div></div>').join('');
 return '<nav class="sw-nav"><b><i>'+b[4]+'</i>'+esc(name)+'</b><div class="links sw-links"><span>'+svcWord(b)+'</span><span>About</span><span>Contact</span></div><span class="sw-av">'+esc(name.trim().slice(0,1).toUpperCase())+'</span><div class="burger">☰</div></nav>'
 +'<div class="hero sw"><div class="sw-left"><div class="kick">'+esc(b[1])+'</div><h1>'+T(b)+'</h1>'
 +'<div class="sw-search"><span>⌕</span><div><b>What are you looking for?</b><small>'+esc(o[0])+' · '+esc(o[1])+' · and more</small></div><i class="btn">→</i></div>'
 +'<div class="sw-cats">'+o.slice(0,5).map((x,i)=>'<span'+(i?'':' class="on"')+'><i>'+b[9][i]+'</i>'+esc(x)+'</span>').join('')+'</div></div>'
 +'<div class="sw-deck" data-sw>'+deck+'<div class="sw-hint">Swipe or tap to see more</div></div></div>'
 +'<section class="sec sw-near"><div class="wrap"><div class="sw-row-hd"><h2>Discover more</h2><span>See all →</span></div><div class="sw-row">'+o.map((x,i)=>'<div class="sw-mini reveal"><div class="ph">'+fill(img(svcPic(b,i)))+'</div><b>'+esc(x)+'</b><small>'+esc(name)+'</small></div>').join('')+'</div></div></section>'
 +more(b,name)+footer(b,name); }

/* ===== L66 Renovate: before / after slider in the first screen and a numbered service list with a photo that follows ===== */
function L66(b,name){ const o=b[8], g=b[3], h=split2(T(b));
 return '<nav class="rf-nav"><b><i>'+b[4]+'</i>'+esc(name)+'</b><div class="links rf-links"><span>Projects</span><span>'+svcWord(b)+'</span><span>Process</span><span>About</span></div><i class="btn">'+esc(b[7])+' ↗</i><div class="burger">☰</div></nav>'
 +'<div class="hero rf"><div class="rf-txt"><div class="kick">'+esc(b[1])+'</div><h1>'+esc(h[0])+'<em>'+esc(h[1])+'</em></h1><p>'+esc(o[0])+', '+esc(o[1]).toLowerCase()+' and '+esc(o[2]).toLowerCase()+', from first idea to final finish.</p><span class="btn">'+esc(b[7])+'</span></div>'
 +'<div class="rf-ba" data-ba style="--ba:50%"><div class="rf-after">'+fill(img(g))+'</div><div class="rf-before">'+fill(img(g))+'</div><i class="rf-handle"><span>⇆</span></i><em class="rf-l">Before</em><em class="rf-r">After</em></div>'
 +'<div class="rf-bar"><span>↓ Scroll or drag to see the change</span><div class="rf-ticks">'+Array.from({length:18},()=>'<i></i>').join('')+'</div><span>Full view ⛶</span></div></div>'
 +'<section class="sec rf-svc"><div class="wrap rf-split"><div><div class="kick">What we do</div><h2>Our <em>'+svcWord(b).toLowerCase()+'.</em></h2><div class="rf-list">'+o.map((x,i)=>'<div class="rf-li'+(i?'':' on')+'" data-i="'+i+'"><em>'+String(i+1).padStart(2,'0')+'</em><b>'+esc(x)+'</b><i>→</i></div>').join('')+'</div></div>'
 +'<div class="rf-pics">'+o.map((x,i)=>'<div class="rf-pic'+(i?'':' on')+'">'+fill(img(svcPic(b,i)))+'</div>').join('')+'</div></div></section>'
 +more(b,name)+footer(b,name); }

/* ===== L67 Quick Order: delivery-app menu, tap + and the dish flies into the order bar ===== */
function L67(b,name){ const o=b[8], g=b[3];
 return '<nav class="qo-nav"><b><i>'+b[4]+'</i>'+esc(name)+'</b><div class="links qo-links"><span>Menu</span><span>Reviews</span><span>Contact</span></div><span class="btn">'+esc(b[7])+'</span><div class="burger">☰</div></nav>'
 +'<div class="hero qo"><div class="qo-top"><div class="qo-ph">'+fill(img(g))+'<span class="qo-ico l">←</span><span class="qo-ico r">♡</span></div>'
 +'<div class="qo-head"><h1>'+esc(name)+' <i>✓</i></h1><p>★ 4.9 (1,200+) · Open today · '+esc(b[1])+'</p><p class="qo-free">● '+esc(T(b))+'</p></div></div>'
 +'<div class="qo-menu" data-qo><div class="qo-tabs"><span class="on">'+(isShop(b)?'Menu':svcWord(b))+'</span><span>Reviews</span><span>Info</span></div>'
 +'<div class="qo-chips"><span class="on">All</span>'+o.slice(0,4).map(x=>'<span>'+esc(first(x))+'</span>').join('')+'</div>'
 +'<div class="qo-list">'+o.map((x,i)=>'<div class="qo-it"><div class="qo-th">'+fill(img(svcPic(b,i)))+'</div><div><b>'+esc(x)+'</b><small>Made fresh at '+esc(name)+'</small></div><i class="qo-add" aria-label="Add">+</i></div>').join('')+'</div>'
 +'<div class="qo-bar"><span>🛍 <b class="qo-n">0</b> added</span><b>Order on WhatsApp →</b></div></div></div>'
 +more(b,name)+footer(b,name); }

/* ===== L68 Move Steps: a big promise, then three steps where the photo changes as you scroll ===== */
function L68(b,name){ const o=b[8], g=b[3], h=split2(T(b));
 const steps=[['Plan',o[0]],['Do',o[1]],['Done',o[2]]];
 return '<nav class="ms-nav"><b>'+esc(name)+'</b><div class="links ms-links"><span>'+svcWord(b)+'</span><span>How it works</span><span>About</span></div><i class="btn">'+esc(b[7])+' →</i><div class="burger">☰</div></nav>'
 +'<div class="hero ms"><div class="ms-ph">'+fill(img(g))+'</div><div class="ms-txt"><div class="kick">'+esc(b[1])+'</div><h1>'+esc(h[0])+'<b>'+esc(h[1])+'</b></h1><p>'+esc(o[0])+', '+esc(o[1]).toLowerCase()+' and '+esc(o[2]).toLowerCase()+'. We take care of it.</p><span class="btn">'+esc(b[7])+' →</span></div>'
 +'<div class="ms-prog"><small>↓ Scroll to see how</small><div>'+steps.map((s,i)=>'<span'+(i?'':' class="on"')+'>'+s[0]+'</span>').join('')+'</div></div></div>'
 +'<section class="ms-how" data-ms><div class="wrap ms-grid"><div class="ms-stick"><div class="ms-pics">'+[0,1,2].map(i=>'<div class="ms-pic'+(i?'':' on')+'">'+fill(img(svcPic(b,i)))+'</div>').join('')+'</div></div>'
 +'<div class="ms-steps">'+steps.map((s,i)=>'<div class="ms-step'+(i?'':' on')+'" data-i="'+i+'"><em>0'+(i+1)+' · '+s[0]+'</em><h2>'+esc(s[1])+'</h2><p>'+esc(s[1])+' by '+esc(name)+', handled carefully with clear updates at every step.</p></div>').join('')+'</div></div></section>'
 +'<section class="sec"><div class="wrap"><div class="kick">'+svcWord(b)+'</div><h2 style="margin:8px 0 24px">Everything, handled</h2><div class="grid3">'+cards(b,g)+'</div></div></section>'
 +more(b,name)+footer(b,name); }

/* ===== L69 Clothesline: products hang on a line and sway; tap one to see it big, pick a colour and size ===== */
function L69(b,name){ const o=b[8], g=b[3];
 return '<nav class="cl-nav"><b>'+esc(name)+'</b><div class="links cl-links"><span>New in</span><span>'+svcWord(b)+'</span><span>About</span></div><span class="cl-bag">Bag · 0</span><div class="burger">☰</div></nav>'
 +'<div class="hero cl" data-cl><div class="kick">'+esc(b[1])+' · new collection</div><div class="cl-line" aria-hidden="true"></div>'
 +'<div class="cl-row">'+[0,1,2,3,4].map(i=>'<div class="cl-it'+(i===2?' on':'')+'" data-i="'+i+'" data-name="'+esc(o[i])+'" style="--d:'+i+'"><i class="cl-hook"></i><div class="ph">'+fill(img(svcPic(b,i)))+'</div><span class="cl-tag">'+esc(first(o[i]))+'</span></div>').join('')+'</div>'
 +'<div class="cl-det"><div><h1>'+esc(o[2])+'</h1><p>'+esc(T(b))+'</p></div><div class="cl-pick"><div class="cl-dots"><i class="on" style="--c:var(--pri)"></i><i style="--c:var(--acc)"></i><i style="--c:var(--pri2)"></i></div><div class="cl-sz"><span>S</span><span class="on">M</span><span>L</span><span>XL</span></div><span class="btn">'+esc(b[7])+'</span></div></div></div>'
 +'<section class="sec cl-grid-s"><div class="wrap"><div class="kick">The collection</div><h2>All '+svcWord(b).toLowerCase()+'</h2><div class="cl-grid">'+o.map((x,i)=>'<div class="cl-g reveal"><div class="ph">'+fill(img(svcPic(b,i)))+'</div><b>'+esc(x)+'</b><small>At '+esc(name)+'</small></div>').join('')+'</div></div></section>'
 +more(b,name)+footer(b,name); }

/* ===== L70 Layer Builder: round layers stack up one by one and open apart as you scroll; pick what you want ===== */
function L70(b,name){ const o=b[8], g=b[3];
 return '<div class="fxnav">'+nav(b,name)+'</div>'
 +'<div class="hero lb" data-lb><div class="lb-txt"><div class="kick">'+esc(b[1])+'</div><h1>'+T(b)+'</h1><p>Build your favourite, layer by layer, at '+esc(name)+'. Scroll to see what goes in.</p><span class="btn">'+esc(b[7])+'</span></div>'
 +'<div class="lb-stack">'+[5,4,3,2,1,0].map(i=>'<div class="lb-l" style="--i:'+i+'"><div class="lb-disc">'+fill(img(i?svcPic(b,i-1):g))+'</div><span>'+esc(i?o[i-1]:name)+'</span></div>').join('')+'</div></div>'
 +'<section class="sec lb-pick"><div class="wrap"><div class="kick">Make it yours</div><h2>Pick your favourites</h2><div class="lb-opts">'+o.map((x,i)=>'<span class="lb-o'+(i<2?' on':'')+'"><i>'+b[9][i]+'</i>'+esc(x)+'</span>').join('')+'</div><div class="lb-send"><span><b class="lb-n">2</b> picked</span><span class="btn">Send on WhatsApp</span></div></div></section>'
 +'<section class="sec"><div class="wrap"><div class="grid3">'+cards(b,g)+'</div></div></section>'
 +more(b,name)+footer(b,name); }

/* ===== L71 Device Duo: your work on a laptop and a phone side by side, with a face-scan unlock on the phone ===== */
function L71(b,name){ const o=b[8], g=b[3];
 const scr=(i,cls)=>'<div class="dd-scr '+cls+'"><div class="dd-bar"><b>'+esc(name)+'</b><i></i><i></i></div><div class="dd-pics">'+[0,1,2,3,4,5].map(k=>'<div class="dd-p'+(k===i?' on':'')+'">'+fill(img(svcPic(b,k)))+'</div>').join('')+'</div><div class="dd-cap">'+esc(o[i])+'</div></div>';
 return '<div class="fxnav">'+nav(b,name)+'</div>'
 +'<div class="hero dd" data-dd data-names="'+o.map(esc).join('|')+'"><div class="dd-head"><span class="dd-count"><b class="dd-k">01</b> / 06 · <span class="dd-name">'+esc(o[0])+'</span></span><h1>'+T(b)+'</h1></div>'
 +'<div class="dd-stage"><div class="dd-lap">'+scr(0,'l')+'<i class="dd-base"></i></div><div class="dd-phone">'+scr(0,'p')+'<div class="dd-face" aria-hidden="true"><i></i><span>Face ID</span></div><i class="dd-notch"></i></div></div>'
 +'<div class="dd-ctl"><span class="dd-prev">←</span><span class="dd-next">→</span><span class="btn">'+esc(b[7])+'</span></div></div>'
 +'<section class="sec dd-work"><div class="wrap"><div class="kick">Selected work</div><h2>'+svcWord(b)+' we are proud of</h2><div class="dd-grid">'+o.map((x,i)=>'<div class="dd-w reveal"><div class="ph">'+fill(img(svcPic(b,i)))+'</div><em>'+String(i+1).padStart(2,'0')+'</em><b>'+esc(x)+'</b></div>').join('')+'</div></div></section>'
 +more(b,name)+footer(b,name); }

/* ===== L72 Ember: dark cinematic first screen, a red light streak and words that blur in and out ===== */
function L72(b,name){ const o=b[8], g=b[3];
 return '<div class="fxnav">'+nav(b,name)+'</div>'
 +'<div class="hero em" data-em><div class="em-bg">'+fill(img(g))+'</div><div class="em-glow"></div><i class="em-streak"></i><i class="em-streak s2"></i>'
 +'<div class="em-words" aria-hidden="true">'+o.slice(0,4).map((x,i)=>'<span style="--i:'+i+'">'+esc(x)+'</span>').join('')+'</div>'
 +'<div class="em-txt"><div class="kick">'+esc(b[1])+' · '+esc(name)+'</div><h1>'+T(b)+'</h1><div class="cta"><span class="btn">'+esc(b[7])+'</span><span class="btn o">See our work</span></div></div>'
 +'<div class="em-side"><span>01 Work</span><span>02 Studio</span><span>03 Contact</span></div></div>'
 +'<section class="sec em-list"><div class="wrap">'+o.map((x,i)=>'<div class="em-row reveal"><em>'+String(i+1).padStart(2,'0')+'</em><b>'+esc(x)+'</b><div class="em-th">'+fill(img(svcPic(b,i)))+'</div><i>↗</i></div>').join('')+'</div></section>'
 +more(b,name)+footer(b,name); }

/* ===== L73 Makeover: a round photo in a soft blob, rising bubbles and a before / after switch ===== */
function L73(b,name){ const o=b[8], g=b[3];
 return '<div class="fxnav">'+nav(b,name)+'</div>'
 +'<div class="hero mk" data-mk><div class="mk-txt"><div class="kick">'+esc(b[1])+'</div><h1>'+T(b)+'</h1><p>'+esc(o[0])+', '+esc(o[1]).toLowerCase()+' and lots of care at '+esc(name)+'.</p><div class="cta"><span class="btn">'+esc(b[7])+'</span><span class="btn o">See prices on WhatsApp</span></div></div>'
 +'<div class="mk-art"><div class="mk-blob"><div class="mk-ph">'+fill(img(g))+'</div></div><div class="mk-bub" aria-hidden="true">'+Array.from({length:12},(_,i)=>'<i style="--i:'+i+'"></i>').join('')+'</div>'
 +'<div class="mk-sw"><span class="on" data-v="after">After</span><span data-v="before">Before</span></div></div></div>'
 +'<div class="mk-trail'+(/^(pets|vet)$/.test(b[0])?'':' dots')+'" aria-hidden="true">'+'<i></i>'.repeat(9)+'</div>'
 +'<section class="sec mk-steps"><div class="wrap"><div class="kick">How it works</div><h2>Your visit, step by step</h2><div class="mk-grid">'+o.map((x,i)=>'<div class="mk-c reveal"><div class="ph">'+fill(img(svcPic(b,i)))+'</div><em>Step '+(i+1)+'</em><b>'+esc(x)+'</b></div>').join('')+'</div></div></section>'
 +more(b,name)+footer(b,name); }

/* ===== L74 Dining Noir: candle-lit first screen, a reservation strip, and courses that fill a line as you scroll ===== */
function L74(b,name){ const o=b[8], g=b[3], h=split2(T(b));
 return '<nav class="dn-nav"><b>'+esc(name)+'</b><div class="links dn-links"><span>'+svcWord(b)+'</span><span>Our story</span><span>Gallery</span><span>Visit</span></div><i class="btn">'+esc(b[7])+'</i><div class="burger">☰</div></nav>'
 +'<div class="hero dn"><div class="dn-bg">'+fill(img(g))+'</div><div class="dn-txt"><div class="kick">'+esc(b[1])+'</div><h1>'+esc(h[0])+' <em>'+esc(h[1])+'</em></h1><p>An evening at '+esc(name)+', from the first course to the last.</p></div>'
 +'<div class="dn-res"><div><small>Date</small><b>Tonight</b></div><div><small>Guests</small><b>2 people</b></div><div><small>Time</small><b>8:00 PM</b></div><span class="btn">'+esc(b[7])+'</span></div></div>'
 +'<section class="dn-courses" data-dn><div class="wrap"><div class="kick">The experience</div><h2>Course by course</h2><div class="dn-line"><i></i></div>'
 +'<div class="dn-list">'+o.slice(0,4).map((x,i)=>'<div class="dn-c reveal"><div class="dn-ph">'+fill(img(svcPic(b,i)))+'</div><em>'+['I','II','III','IV'][i]+'</em><b>'+esc(x)+'</b><p>Prepared with care and served the way it should be.</p></div>').join('')+'</div></div></section>'
 +more(b,name)+footer(b,name); }

/* ===== L75 Snack Burst: one product in a bright circle, pieces burst out, flavour buttons change the colour ===== */
function L75(b,name){ const o=b[8], g=b[3];
 const word=first(o[0]).toUpperCase().slice(0,9);
 return '<div class="fxnav">'+nav(b,name)+'</div>'
 +'<div class="hero sb" data-sb><div class="sb-word" aria-hidden="true">'+esc(word)+'</div>'
 +'<div class="sb-prod"><div class="sb-circ">'+fill(img(g))+'</div><div class="sb-bits" aria-hidden="true">'+Array.from({length:10},(_,i)=>'<i style="--i:'+i+'"></i>').join('')+'</div></div>'
 +'<div class="sb-txt"><div class="kick">'+esc(b[1])+'</div><h1>'+T(b)+'</h1><div class="sb-fl">'+o.slice(0,4).map((x,i)=>'<span'+(i?'':' class="on"')+' style="--h:'+(i*70)+'deg">'+esc(first(x))+'</span>').join('')+'</div><span class="btn">'+esc(b[7])+'</span></div></div>'
 +'<section class="sec sb-why"><div class="wrap sb-row">'+o.slice(0,3).map((x,i)=>'<div class="sb-c reveal"><em>'+b[9][i]+'</em><b>'+esc(x)+'</b><p>Fresh batches every day at '+esc(name)+'.</p></div>').join('')+'</div></section>'
 +'<section class="sec"><div class="wrap"><div class="grid3">'+cards(b,g)+'</div></div></section>'
 +more(b,name)+footer(b,name); }

/* ===== L76 Escape: the first screen starts grey and busy; scroll and a circle opens onto the bright, calm view ===== */
function L76(b,name){ const o=b[8], g=b[3];
 return '<div class="fxnav">'+nav(b,name)+'</div>'
 +'<div class="hero es" data-es style="--p:0"><div class="es-stage"><div class="es-dull">'+fill(img(svcPic(b,1)))+'</div><div class="es-bright">'+fill(img(g))+'</div>'
 +'<div class="es-a"><div class="kick">Monday again?</div><h2>Swap the everyday<br>for somewhere better.</h2><small>↓ Scroll to escape</small></div>'
 +'<div class="es-b"><div class="kick">'+esc(b[1])+' · '+esc(name)+'</div><h1>'+T(b)+'</h1><div class="cta"><span class="btn">'+esc(b[7])+'</span><span class="btn o">See packages</span></div></div></div></div>'
 +'<section class="sec es-pk"><div class="wrap"><div class="kick">Where to next</div><h2 style="margin:8px 0 24px">Pick your escape</h2><div class="grid3">'+cards(b,g)+'</div></div></section>'
 +more(b,name)+footer(b,name); }

/* ======================= Templates from the reels shared on 23 Dec 2026 (L77 - L82) ======================= */
const starField=(n,seed)=>{let s=seed,h='';for(let i=0;i<n;i++){s=(s*9301+49297)%233280;const x=s/233280;s=(s*9301+49297)%233280;const y=s/233280;h+='<i style="left:'+(x*100).toFixed(1)+'%;top:'+(y*62).toFixed(1)+'%;--d:'+(i%5)*0.7+'s;--z:'+(1+i%3)+'px"></i>';}return h;};

/* ===== L77 Starlit: a night sky with twinkling stars and shooting stars over layered hills, a lit window photo and an enquiry pill ===== */
function L77(b,name){ const o=b[8], g=b[3];
 return '<div class="fxnav">'+nav(b,name)+'</div>'
 +'<div class="hero ns"><div class="ns-sky" aria-hidden="true">'+starField(46,7)+'</div><i class="ns-shoot" aria-hidden="true"></i><i class="ns-shoot s2" aria-hidden="true"></i>'
 +'<svg class="ns-hills" viewBox="0 0 1200 320" preserveAspectRatio="none" aria-hidden="true"><path class="h1" d="M0 190 L150 100 L280 160 L430 60 L580 150 L720 80 L880 160 L1020 70 L1200 170 V320 H0Z"/><path class="h2" d="M0 240 L170 160 L340 220 L520 140 L700 230 L860 150 L1040 220 L1200 180 V320 H0Z"/><path class="h3" d="M0 290 C220 250 400 290 620 262 S1000 250 1200 280 V320 H0Z"/></svg>'
 +'<div class="ns-txt"><div class="kick">'+esc(b[1])+'</div><h1>'+T(b)+'</h1><p>'+esc(o[0])+' · '+esc(o[1])+' · '+esc(o[2])+'</p>'
 +'<div class="ns-pill"><span>Your name</span><span>Phone or email</span><b class="btn">'+esc(b[7])+'</b></div></div>'
 +'<div class="ns-win">'+fill(img(g))+'<i class="ns-glow"></i></div></div>'
 +'<section class="sec ns-st"><div class="wrap"><div class="kick">'+svcWord(b)+'</div><h2 style="margin:8px 0 24px">Nights and mornings with '+esc(name)+'</h2><div class="grid3">'+cards(b,g)+'</div></div></section>'
 +more(b,name)+footer(b,name); }

/* ===== L78 Build Story: the photo builds from a blueprint to the finished result, one stage at a time; tap a stage to jump to it ===== */
function L78(b,name){ const o=b[8], g=b[3];
 return '<nav class="bs-nav"><b><i>'+b[4]+'</i>'+esc(name)+'</b><div class="links bs-links"><span>'+svcWord(b)+'</span><span>Process</span><span>Projects</span><span>About</span></div><i class="btn">'+esc(b[7])+'</i><div class="burger">☰</div></nav>'
 +'<div class="hero bs" data-bs style="--s:1"><div class="bs-txt"><div class="kick">'+esc(b[1])+'</div><h1>'+T(b)+'</h1><p>Every project starts as a plan. Watch it come together, stage by stage, the way we build it.</p><span class="btn">'+esc(b[7])+'</span></div>'
 +'<div class="bs-stage"><div class="bs-plan">'+fill(img(g))+'</div><div class="bs-real">'+fill(img(g))+'</div><i class="bs-grid" aria-hidden="true"></i><span class="bs-tag">Stage <b class="bs-n">2</b> of 5</span></div>'
 +'<ol class="bs-steps">'+o.slice(0,5).map((x,i)=>'<li data-i="'+i+'"'+(i===1?' class="on"':'')+'><em>'+String(i+1).padStart(2,'0')+'</em><b>'+esc(x)+'</b></li>').join('')+'</ol></div>'
 +'<section class="bs-nums"><div class="wrap bs-row"><div><b>650+</b><small>projects finished</small></div><div><b>3 weeks</b><small>typical timeline</small></div><div><b>2 years</b><small>workmanship guarantee</small></div></div></section>'
 +'<section class="sec"><div class="wrap"><div class="kick">'+svcWord(b)+'</div><h2 style="margin:8px 0 24px">One team, start to finish</h2><div class="grid3">'+cards(b,g)+'</div></div></section>'
 +more(b,name)+footer(b,name); }

/* ===== L79 Sky Seats: a plane glides over drifting clouds with a trip search bar, then a seat map where visitors pick their seat ===== */
function L79(b,name){ const o=b[8], g=b[3], taken=['1B','2E','3A','3C','5D','6F','7B','8E'];
 let seats=''; for(let r=1;r<=8;r++){ 'ABCDEF'.split('').forEach((c,i)=>{ if(i===3) seats+='<em>'+r+'</em>'; const id=r+c; seats+='<span'+(taken.includes(id)?' class="x"':id==='4A'?' class="on"':'')+'>'+id+'</span>'; }); }
 return '<div class="fxnav">'+nav(b,name)+'</div>'
 +'<div class="hero sk2"><i class="sk2-cl c1" aria-hidden="true"></i><i class="sk2-cl c2" aria-hidden="true"></i>'
 +'<svg class="sk2-plane" viewBox="0 0 600 220" aria-hidden="true"><path class="bd" d="M40 120 C40 104 70 96 120 96 L470 96 C520 96 560 104 580 118 C560 130 520 140 470 140 L120 140 C70 140 40 134 40 120Z"/><path class="ck" d="M470 96 C500 96 540 102 566 112 L540 112 C520 106 496 104 470 104Z"/><path class="wg" d="M250 120 L180 200 L220 200 L330 128Z"/><path class="wg" d="M260 100 L210 50 L240 50 L320 98Z"/><path class="tl" d="M70 98 L40 40 L74 40 L120 98Z"/><path class="ln" d="M120 140 L470 140"/></svg>'
 +'<div class="sk2-txt"><div class="kick">'+esc(b[1])+'</div><h1>'+T(b)+'</h1></div>'
 +'<div class="sk2-bar"><div><small>From</small><b>Chennai</b></div><div><small>To</small><b>Where to?</b></div><div><small>Date</small><b>Choose a date</b></div><div><small>Travellers</small><b>2 adults</b></div><span class="btn">'+esc(b[7])+'</span></div></div>'
 +'<section class="sec sk2-seat"><div class="wrap sk2-split"><div><div class="kick">Your seat</div><h2>Pick the seat you actually want</h2><p>Window for the view, aisle for long legs. Tap a free seat and we hold it with your booking.</p>'
 +'<div class="sk2-card"><b class="sk2-id">Seat 4A</b><span class="sk2-ds">Window · Free to select</span></div>'
 +'<div class="sk2-leg"><span><i></i>Free</span><span><i class="x"></i>Taken</span><span><i class="on"></i>Your seat</span></div></div>'
 +'<div class="sk2-cabin"><div class="sk2-map">'+seats+'</div></div></div></section>'
 +'<section class="sec"><div class="wrap"><div class="kick">'+svcWord(b)+'</div><h2 style="margin:8px 0 24px">Where we can take you</h2><div class="grid3">'+cards(b,g)+'</div></div></section>'
 +more(b,name)+footer(b,name); }

/* ===== L80 Chef's Counter: one item at a time on a round plate with arrows, a feature circle, and numbered seats or slots to pick ===== */
function L80(b,name){ const o=b[8], g=b[3], taken=[1,2,7];
 return '<nav class="cc-nav"><b><i>'+b[4]+'</i>'+esc(name)+'</b><div class="links cc-links"><span>'+svcWord(b)+'</span><span>Experience</span><span>Visit</span></div><i class="btn">'+esc(b[7])+'</i><div class="burger">☰</div></nav>'
 +'<div class="hero cc" data-cc style="--k:0"><div class="cc-track">'+o.slice(0,4).map((x,i)=>'<div class="cc-it'+(i?'':' on')+'"><small>'+esc(b[1])+'</small><h1>'+esc(x)+'</h1><div class="cc-plate">'+fill(img(svcPic(b,i)))+'</div><p>'+esc(x)+' at '+esc(name)+'</p></div>').join('')+'</div>'
 +'<div class="cc-ctl"><i class="cc-prev">←</i><span class="cc-dots">'+[0,1,2,3].map(i=>'<em'+(i?'':' class="on"')+'></em>').join('')+'</span><i class="cc-next">→</i></div></div>'
 +'<section class="cc-feat"><div class="cc-circ"><div class="kick">The experience</div><h2>'+esc(o[0])+'</h2><p>'+T(b)+'</p><span class="btn w">Choose seats</span></div></section>'
 +'<section class="cc-seats"><div class="cc-bg">'+fill(img(g))+'</div><div class="wrap"><h2>Choose your seats</h2><p class="cc-sub">Tap the free seats you want</p>'
 +'<div class="cc-row">'+[1,2,3,4,5,6,7,8].map(n=>'<span'+(taken.includes(n)?' class="x"':'')+'>'+String(n).padStart(2,'0')+'</span>').join('')+'</div>'
 +'<div class="cc-sum"><div><small>Seats</small><b class="cc-picked">None yet</b></div><div><small>When</small><b>Saturday · 8:00 p.m.</b></div><span class="btn">'+esc(b[7])+'</span></div></div></section>'
 +more(b,name)+footer(b,name); }

/* ===== L81 Light Beam: a twisting beam of light behind a giant thin name, on a bold colour field ===== */
function L81(b,name){ const o=b[8], g=b[3];
 const strands=[0,1,2,3,4,5,6,7,8,9].map(i=>'<i style="--i:'+i+'"></i>').join('');
 return '<nav class="lb2-nav"><b><i>'+b[4]+'</i>'+esc(name)+'</b><div class="links lb2-links"><span>'+svcWord(b)+'</span><span>How we work</span><span>FAQ</span></div><i class="btn">Get in touch</i><div class="burger">☰</div></nav>'
 +'<div class="hero lb2"><div class="lb2-beam" aria-hidden="true">'+strands+'<b class="lb2-core"></b></div>'
 +'<div class="lb2-top"><h1>'+T(b)+'</h1><div class="lb2-r"><p>'+esc(o[0])+', '+esc(o[1]).toLowerCase()+' and '+esc(o[2]).toLowerCase()+', built around how you already work.</p><span class="btn">'+esc(b[7])+'</span></div></div>'
 +'<div class="lb2-mark">'+esc((String(name).split(/\s+/).find(w=>!/^(the|and|of|a|an|sri|shri)$/i.test(w))||String(name)).slice(0,10))+'</div></div>'
 +'<section class="sec lb2-sv"><div class="wrap"><div class="kick">'+svcWord(b)+'</div><h2 style="margin:8px 0 24px">What we do for you</h2><div class="grid3">'+cards(b,g)+'</div></div></section>'
 +'<section class="sec lb2-how"><div class="wrap"><div class="kick">How we work</div><h2 style="margin:8px 0 22px">From first call to finished work</h2>'
 +[['First call',18],['Plan',36],['Build',70],['Launch',88],['Support',100]].map(x=>'<div class="lb2-bar"><span>'+x[0]+'</span><div><i style="width:'+x[1]+'%"></i></div></div>').join('')+'</div></section>'
 +more(b,name)+footer(b,name); }

/* ===== L82 Room View: a 3D room built from your photos; drag to turn it, switch day and night, and pick a room ===== */
function L82(b,name){ const o=b[8], g=b[3];
 const room=(k)=>'<div class="rv-room'+(k?'':' on')+'" data-k="'+k+'"><div class="rv-floor"><i class="rv-rug"></i></div><div class="rv-back">'+fill(img(k?svcPic(b,k):g))+'<i class="rv-win"></i></div><div class="rv-left">'+fill(img(svcPic(b,k+2)))+'</div><div class="rv-bed"><i></i></div><div class="rv-desk"></div></div>';
 return '<div class="fxnav">'+nav(b,name)+'</div>'
 +'<div class="hero rv" style="--ry:-28deg"><div class="rv-txt"><div class="kick">'+esc(b[1])+'</div><h1>'+T(b)+'</h1><p>Turn the room, switch the lights and see exactly what you are booking.</p>'
 +'<div class="rv-tabs">'+o.slice(0,3).map((x,i)=>'<span data-k="'+i+'"'+(i?'':' class="on"')+'>'+esc(x)+'</span>').join('')+'</div>'
 +'<div class="rv-dn"><span class="on" data-v="day">Day</span><span data-v="night">Night</span></div><span class="btn">'+esc(b[7])+'</span></div>'
 +'<div class="rv-view"><div class="rv-cube">'+room(0)+room(1)+room(2)+'</div><i class="rv-dark"></i><small class="rv-hint">Drag to look around</small></div></div>'
 +'<section class="sec"><div class="wrap"><div class="kick">'+svcWord(b)+'</div><h2 style="margin:8px 0 24px">Every room includes</h2><div class="grid3">'+cards(b,g)+'</div></div></section>'
 +more(b,name)+footer(b,name); }

/* ===== L83 Cabin Walk: real cabin photos; visitors glide from the wing view down the aisle, through each cabin class, to a window seat as they scroll ===== */
function L83(b,name){ const o=b[8], g=b[3];
 const sc=[['economy','Economy','Window or aisle · meal options · cabin bag'],['premium','Premium economy','Extra legroom · wider seat · priority check-in'],['business','Business','Flat-bed seat · lounge access · priority boarding'],['window','Your window seat','Choose your seat when you book with '+name]];
 return '<div class="fxnav">'+nav(b,name)+'</div>'
 +'<div class="hero cw"><div class="cw-bg">'+fill(img('cabin/sky'))+'</div>'
 +'<div class="cw-txt"><div class="kick">'+esc(b[1])+'</div><h1>'+T(b)+'</h1><p>Step inside before you fly. Walk down the aisle, see every cabin and pick where you will sit.</p><span class="btn">'+esc(b[7])+'</span><small class="cw-down">Scroll to step inside ↓</small></div></div>'
 +'<section class="cw-walk" data-cw style="--z:0"><div class="cw-stage">'
 +sc.map((s,i)=>'<div class="cw-sc'+(i?'':' on')+'" style="--i:'+i+'">'+fill(img('cabin/'+s[0]))+'</div>').join('')
 +'<i class="cw-vig" aria-hidden="true"></i>'
 +'<div class="cw-tabs">'+sc.slice(0,3).map((s,i)=>'<span data-c="'+i+'"'+(i?'':' class="on"')+'>'+s[1]+'</span>').join('')+'</div>'
 +'<div class="cw-card">'+sc.map((s,i)=>'<div class="cw-cd'+(i?'':' on')+'"><b>'+esc(s[1])+'</b><span>'+esc(s[2])+'</span></div>').join('')+'</div>'
 +'<div class="cw-bar"><i></i></div></div></section>'
 +'<section class="sec"><div class="wrap"><div class="kick">'+svcWord(b)+'</div><h2 style="margin:8px 0 24px">Book with '+esc(name)+'</h2><div class="grid3">'+cards(b,g)+'</div></div></section>'
 +more(b,name)+footer(b,name); }

/* ===== L84 Spin Table: a round wooden serving table turns to bring each dish to the front; giant word and colour change per dish ===== */
function L84(b,name){ const o=b[8].slice(0,4), g=b[3], food=b[2]==='Food & Grocery';
 const word=x=>{ const w=(x.split(/[\s&,·-]+/).find(t=>t.length>2&&!/^(the|and|our|with|for)$/i.test(t))||x).toUpperCase(); return w.slice(0,9); };
 const lines=food?['Made fresh, every single day.','Slow-cooked and full of flavour.','A family favourite since day one.','Comfort in every bite.']:['Made with care, every single day.','Quality you can see and feel.','A favourite with our customers.','Comfort in every visit.'];
 const price=['₹249','₹299','₹349','₹399'], cols=['var(--pri)','var(--acc)','color-mix(in srgb,var(--pri2) 70%,#111)','color-mix(in srgb,var(--pri) 45%,#2a1608)'];
 const pos=k=>{ const a=k*Math.PI/2; return '--x:'+(Math.sin(a)*30).toFixed(1)+'%;--y:'+(Math.cos(a)*9).toFixed(1)+'%;--z:'+(Math.cos(a)).toFixed(2); };
 return '<div class="fxnav">'+nav(b,name)+'</div>'
 +'<div class="hero st" data-st data-k="0" style="--c:'+cols[0]+'">'
 +'<div class="st-words" aria-hidden="true">'+o.map((x,i)=>'<b class="'+(i?'':'on')+'" style="--n:'+Math.max(5,word(x).length)+'">'+esc(word(x))+'</b>').join('')+'</div>'
 +'<div class="st-table"><div class="st-wood"></div>'+o.map((x,i)=>'<div class="st-bowl'+(i?'':' on')+'" data-i="'+i+'" style="'+pos(i)+'"><div class="st-ph">'+fill(img(svcPic(b,i)))+'</div></div>').join('')+'</div>'
 +'<div class="st-info">'+o.map((x,i)=>'<div class="st-it'+(i?'':' on')+'"><small>'+esc(b[1])+'</small><h1><em>'+esc(lines[i])+'</em></h1><p>'+esc(x)+' at '+esc(name)+'.</p><span class="btn w">'+(food?'See the dish':'Take a look')+'</span></div>').join('')+'</div>'
 +'<div class="st-side">'+o.map((x,i)=>'<span class="st-pr'+(i?'':' on')+'"><small>From</small>'+price[i]+'</span>').join('')+'<span class="btn">'+esc(b[7])+'</span></div>'
 +'<div class="st-ctl"><i class="st-prev" role="button" aria-label="Previous">&larr;</i>'+o.map((x,i)=>'<em class="'+(i?'':'on')+'" data-i="'+i+'" role="button">'+esc(x)+'</em>').join('')+'<i class="st-next" role="button" aria-label="Next">&rarr;</i></div>'
 +'<i class="st-cols" hidden data-c="'+esc(cols.join('|'))+'"></i></div>'
 +'<section class="st-story"><div class="st-bg">'+fill(img(g))+'</div><div class="wrap"><h2>'+(food?'MORE THAN<br>DINNER.':'MORE THAN<br>A VISIT.')+'</h2><p class="st-it2"><em>'+(food?'A long, happy evening.':'A place you will come back to.')+'</em></p><p class="st-sub">'+esc(name)+' · '+T(b)+'</p><span class="btn">'+esc(b[7])+'</span></div></section>'
 +'<section class="sec"><div class="wrap"><div class="kick">'+(food?'On the menu':'What we offer')+'</div><h2 style="margin:8px 0 24px">'+(food?'Everything on our table':'Everything we do')+'</h2><div class="grid3">'+cards(b,g)+'</div></div></section>'
 +more(b,name)+footer(b,name); }

/* ===== L85 Delivery Run: a dish rises like a planet with a rider on top; a route draws itself Order → Cook → Ride → Doorbell with a countdown; filter menu, box, and a door that opens on order ===== */
function L85(b,name){ const o=b[8], g=b[3], food=b[2]==='Food & Grocery';
 const cat=food?['Classic','Spicy','Veggie']:['Popular','New','Premium'];
 const price=['₹199','₹249','₹149','₹299','₹179','₹349'];
 const bgs=['var(--pri2)','var(--pri)','var(--acc)','color-mix(in srgb,var(--pri2) 55%,#fff)','color-mix(in srgb,var(--pri) 80%,#000)','color-mix(in srgb,#1f8a4c 85%,#000)'];
 const steps=food?[['Order','Pick your favourites'],['Cook','Made fresh, right now'],['Ride','Out on the road to you'],['Ding dong','Hot at your door']]:[['Book','Tell us what you need'],['Prepare','We get it ready'],['On the way','Our team heads to you'],['Done','Sorted at your door']];
 const head=food?['HOT AT','YOUR DOOR']:['WE COME','TO YOU'];
 const stick=food?['25 min or it\'s free','Fresh, never frozen','Made by hand']:['Same-day service','Fair, fixed prices','Trusted team'];
 const rider='<svg class="dr-rider" viewBox="0 0 120 90" aria-hidden="true"><circle cx="28" cy="72" r="13" fill="#23140b"/><circle cx="28" cy="72" r="5" fill="#fff"/><circle cx="92" cy="72" r="13" fill="#23140b"/><circle cx="92" cy="72" r="5" fill="#fff"/><path d="M20 60h46l10-22h14l8 24H60" fill="var(--pri)" stroke="#23140b" stroke-width="3" stroke-linejoin="round"/><rect x="18" y="30" width="34" height="28" rx="4" fill="var(--pri2)" stroke="#23140b" stroke-width="3"/><path d="M56 38l10-14h10" fill="none" stroke="#23140b" stroke-width="4" stroke-linecap="round"/><circle cx="66" cy="12" r="9" fill="var(--pri)" stroke="#23140b" stroke-width="3"/><path d="M60 22l6 16" stroke="#23140b" stroke-width="5" stroke-linecap="round"/></svg>';
 return '<div class="fxnav">'+nav(b,name)+'</div>'
 +'<div class="hero dr" data-dr>'
 +'<svg class="dr-drip" viewBox="0 0 600 200" preserveAspectRatio="none" aria-hidden="true"><path d="M-10 40 C 80 10, 140 120, 230 70 S 380 0, 450 60 S 560 140, 620 50"/><path class="d2" d="M-10 150 C 100 120, 160 200, 260 160 S 420 90, 520 150 S 600 190, 620 170"/></svg>'
 +'<div class="dr-head"><small>'+esc(name)+' · '+T(b)+'</small><h1><span>'+head[0]+'</span><span>'+head[1]+'</span></h1><p class="dr-sub">'+(food?'In 25 minutes, hot and fresh. Order in two taps.':'Quick, careful and right on time. Book in two taps.')+'</p><span class="btn dr-go">'+esc(b[7])+'</span></div>'
 +stick.map((x,i)=>'<span class="dr-st s'+i+'">'+esc(x)+'</span>').join('')
 +'<div class="dr-planet"><div class="dr-ball">'+fill(img(svcPic(b,0)))+'</div>'+rider+'</div>'
 +'</div>'
 +'<div class="dr-ribbon" aria-hidden="true"><div>'+[0,1].map(()=>stick.concat([esc(name)]).map(x=>'<span>'+esc(x)+'</span><i>✦</i>').join('')).join('')+'</div></div>'
 +'<section class="sec dr-menu" data-cat="all"><div class="wrap"><div class="kick">'+(food?'Today\'s menu':'What we offer')+'</div><h2 class="dr-h2">'+(food?'FRESH OUT THE OVEN':'PICK WHAT YOU NEED')+'</h2>'
 +'<div class="dr-chips"><em class="on" data-c="all" role="button">All</em>'+cat.map((c,i)=>'<em data-c="'+i+'" role="button">'+c+'</em>').join('')+'</div>'
 +'<div class="dr-grid">'+o.map((x,i)=>'<div class="dr-tile" data-c="'+(i%3)+'" style="--t:'+bgs[i]+'"><span class="dr-tag">'+cat[i%3]+'</span><div class="dr-ph">'+fill(img(svcPic(b,i)))+'</div><div class="dr-row"><b>'+esc(x)+'</b><span>'+price[i]+'</span><i class="dr-add" role="button" aria-label="Add '+esc(x)+'" data-i="'+i+'">+</i></div></div>').join('')+'</div></div>'
 +'<div class="dr-pill"><span class="dr-box">'+(food?'Your box':'Your list')+'</span> · <b class="dr-n">0</b> items · <b class="dr-sum">₹0</b></div></section>'
 +'<section class="sec dr-how"><div class="wrap"><div class="kick">How it works</div><h2 class="dr-h2">'+(food?'FROM OVEN TO DOOR':'FROM CALL TO DONE')+'</h2>'
 +'<div class="dr-route" data-route><svg viewBox="0 0 1000 300" preserveAspectRatio="none" aria-hidden="true"><path class="dr-path0" d="M40 240 C 200 240, 180 60, 340 70 S 520 250, 660 220 S 820 40, 960 70"/><path class="dr-path" d="M40 240 C 200 240, 180 60, 340 70 S 520 250, 660 220 S 820 40, 960 70"/></svg><span class="dr-dot">'+(food?'🛵':'🚐')+'</span>'
 +steps.map((s,i)=>'<div class="dr-stop p'+i+'"><b>'+(i+1)+'</b><strong>'+esc(s[0])+'</strong><span>'+esc(s[1])+'</span></div>').join('')
 +'<div class="dr-clock"><small>'+(food?'Arrives in':'Ready in')+'</small><b class="dr-time">25:00</b></div></div></div></section>'
 +'<section class="sec dr-order"><div class="wrap dr-ow"><div class="dr-ticket"><div class="kick">'+(food?'Your order':'Your booking')+'</div><h2 class="dr-h2">'+(food?'READY WHEN YOU ARE':'LET\'S GET IT DONE')+'</h2>'
 +'<div class="dr-lines">'+o.slice(0,3).map((x,i)=>'<div class="dr-line" data-i="'+i+'"><span>'+esc(x)+'</span><span class="dr-q"><i data-d="-1" role="button" aria-label="Less">−</i><b>'+(i?0:1)+'</b><i data-d="1" role="button" aria-label="More">+</i></span><em>'+price[i]+'</em></div>').join('')+'</div>'
 +'<label class="dr-f"><span>Address</span><input type="text" placeholder="Door no, street, area"></label><label class="dr-f"><span>Phone</span><input type="tel" placeholder="10-digit mobile"></label>'
 +'<span class="btn dr-place" role="button">'+(food?'Place order':'Confirm booking')+'</span><p class="dr-ok" hidden>✓ '+(food?'Order placed! (demo) Your food is on the way.':'Booked! (demo) We will call you shortly.')+'</p></div>'
 +'<div class="dr-doorway"><div class="dr-inside">'+fill(img(g))+'<span>'+(food?'Enjoy your meal!':'Welcome!')+'</span></div><div class="dr-door"><i></i><b>'+esc(name)+'</b></div></div></div></section>'
 +more(b,name)+footer(b,name); }

/* ===== L86 Story Book: a hardcover on a lamp-lit desk; open it and turn the pages, one service per page ===== */
function L86(b,name){ const o=b[8], g=b[3];
 const line=['Where it all begins.','Done with care, every time.','The detail is the difference.','People come back for this.','Small things, done right.','Our quiet favourite.'];
 const N=o.length;
 const cover='<div class="sb-leaf sb-cv" data-i="0" style="--i:0"><div class="sb-pg sb-front sb-cover"><span class="sb-em">'+b[4]+'</span><h2>'+esc(name)+'</h2><small>'+T(b)+'</small><em class="sb-tap">Tap to open</em></div>'
  +'<div class="sb-pg sb-back sb-toc"><small>Contents</small><h3>Inside this book</h3><ol>'+o.map((x,i)=>'<li data-go="'+(i+2)+'" role="button"><span>'+esc(x)+'</span><i>'+(i*2+3)+'</i></li>').join('')+'</ol></div></div>';
 const leaves=o.map((x,i)=>'<div class="sb-leaf" data-i="'+(i+1)+'" style="--i:'+(i+1)+'"><div class="sb-pg sb-front"><div class="sb-pic">'+fill(img(svcPic(b,i)))+'</div><div class="sb-cap"><small>Chapter '+(i+1)+'</small><h3>'+esc(x)+'</h3></div><span class="sb-no">'+(i*2+3)+'</span></div>'
  +'<div class="sb-pg sb-back"><small>Chapter '+(i+1)+'</small><h3>'+esc(x)+'</h3><p class="sb-it">'+esc(line[i%6])+'</p><p>'+esc(x)+' at '+esc(name)+', done the way we would want it for our own family.</p><span class="sb-no">'+(i*2+4)+'</span></div></div>').join('');
 return '<div class="fxnav">'+nav(b,name)+'</div>'
 +'<div class="hero sb" data-sb data-k="0" data-n="'+(N+1)+'"><div class="sb-lamp" aria-hidden="true"></div>'
 +'<div class="sb-cup" aria-hidden="true"></div><div class="sb-pencil" aria-hidden="true"></div><div class="sb-cards" aria-hidden="true"><b>'+esc(name)+'</b><small>'+T(b)+'</small></div>'
 +'<div class="sb-head"><small>'+esc(b[1])+'</small><h1>Our story,<br><em>page by page.</em></h1><p>Open the book and turn through everything we do.</p><span class="btn sb-openb" role="button">Open the book</span></div>'
 +'<div class="sb-stage"><div class="sb-book">'
 +'<div class="sb-base"><div class="sb-pg sb-end"><small>The end</small><h3>Your chapter is next.</h3><p>'+esc(name)+' · '+T(b)+'</p><span class="btn">'+esc(b[7])+'</span></div></div>'
 +cover+leaves+'</div></div>'
 +'<div class="sb-ctl"><i class="sb-prev" role="button" aria-label="Previous page">&larr;</i><span class="sb-pn">Cover</span><i class="sb-next" role="button" aria-label="Next page">&rarr;</i></div>'
 +'</div>'
 +'<section class="sec"><div class="wrap"><div class="kick">Every chapter</div><h2 style="margin:8px 0 24px">Everything we do</h2><div class="grid3">'+cards(b,g)+'</div></div></section>'
 +more(b,name)+footer(b,name); }

/* ===== L87 Finder: a giant serif name split around a glass showcase; three quick questions pick the right service ===== */
function L87(b,name){ const o=b[8], g=b[3], grp=b[2];
 const w=(name.split(/\s+/)[0]||name).toUpperCase().slice(0,9), w2=(String(b[1]).split(/[\s&,·-]+/)[0]||'').toUpperCase().slice(0,9);
 const Q=grp==='Food & Grocery'?[['Your mood?','Light','Hearty'],['Your taste?','Mild','Spicy'],['Eating with?','Just me','Family']]
  :grp==='Beauty & Fitness'?[['The occasion?','Everyday','Special day'],['The feeling?','Fresh','Glam'],['Your time?','Quick','Relaxed']]
  :grp==='Health & Care'?[['Who is it for?','Me','My family'],['How soon?','This week','Today'],['Visit type?','First visit','Follow-up']]
  :grp==='Stay & Travel'?[['Travelling as?','Solo or couple','Family'],['Your pace?','Relaxed','Packed'],['Budget?','Smart','Premium']]
  :[['When do you need it?','This week','Today'],['Your budget?','Simple','Premium'],['Who is it for?','Me','My family']];
 const notes=['Most loved','Quick','Best value','Premium','New','Family pick'];
 return '<div class="fxnav">'+nav(b,name)+'</div>'
 +'<div class="hero fd" data-fd><div class="fd-w1" aria-hidden="true" style="--n:'+Math.max(4,w.length)+'">'+esc(w)+'</div>'
 +'<div class="fd-glass"><div class="fd-ph">'+fill(img(g))+'</div><i class="fd-sh"></i><span class="fd-plaque">'+esc(name)+'</span></div>'
 +'<div class="fd-w2" aria-hidden="true" style="--n:'+Math.max(4,(w2||'').length)+'">'+esc(w2)+'</div>'
 +'<p class="fd-lead">'+esc(T(b))+'</p><span class="btn fd-try" role="button">Find yours in 3 taps</span></div>'
 +'<section class="sec fd-say"><div class="wrap"><p class="fd-words">'+('Not everyone needs the same thing. Tell us a little about you and we will point you to the one that fits, at '+esc(name)+'.').split(' ').map(x=>'<span>'+x+'</span>').join(' ')+'</p></div></section>'
 +'<section class="sec fd-list"><div class="wrap"><div class="kick">The collection</div><h2 class="fd-h2">Six ways we help</h2><div class="fd-grid">'+o.map((x,i)=>'<div class="fd-it"><div class="fd-ip">'+fill(img(svcPic(b,i)))+'</div><span class="fd-note">'+notes[i]+'</span><h3>'+esc(x)+'</h3><span class="fd-add" role="button">Add</span></div>').join('')+'</div></div></section>'
 +'<section class="sec fd-quiz" data-q="0"><div class="wrap"><div class="kick">The finder</div><h2 class="fd-h2">Find the one that fits you</h2><div class="fd-bar"><i></i></div>'
 +Q.map((q,i)=>'<div class="fd-q'+(i?'':' on')+'" data-n="'+i+'"><small>Question '+(i+1)+' of 3</small><h3>'+esc(q[0])+'</h3><div class="fd-ans"><span role="button" data-v="0">'+esc(q[1])+'</span><span role="button" data-v="1">'+esc(q[2])+'</span></div></div>').join('')
 +'<div class="fd-res">'+o.map((x,i)=>'<div class="fd-r" data-r="'+i+'"><div class="fd-rp">'+fill(img(svcPic(b,i)))+'</div><div><small>Your match</small><h3>'+esc(x)+'</h3><p>'+esc(x)+' at '+esc(name)+' suits what you told us.</p><span class="btn">'+esc(b[7])+'</span> <span class="fd-again" role="button">Start again</span></div></div>').join('')+'</div>'
 +'</div></section>'
 +more(b,name)+footer(b,name); }

const OUT={L5,L6,L7,L8,L9,L10,L11,L12,L20,L21,L22,L23,L24,L25,L26,L27,L28,L29,L30,L31,L32,L33,L34,L35,L36,L37,L38,L39,L40,L41,L42,L43,L44,L45,L46,L47,L48,L49,L50,L51,L52,L53,L54,L55,L56,L57,L58,L59,L60,L61,L62,L63,L64,L65,L66,L67,L68,L69,L70,L71,L72,L73,L74,L75,L76,L77,L78,L79,L80,L81,L82,L83,L84,L85,L86,L87};
Object.keys(OUT).forEach(k=>{const f=OUT[k]; OUT[k]=function(b,name){const p=CUR; CUR=k; try{return f(b,name);}finally{CUR=p;}};});
return OUT;
};
