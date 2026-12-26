/* All SarvadharaSai services, grouped. Each has a short code used as the reference prefix on enquiries.
   web:true means it opens the website requirement form instead of the service form. */
window.SSW_SERVICES=[
 {g:'What we build',i:'🌐',items:[
  ['Business websites','WEB',1],['Website redesigns','REDO',1],['Catalogues & ordering','CAT'],['Online store / e-commerce','SHOP'],
  ['Enquiry & booking forms','BOOK'],['Offer landing pages','LAND'],['Web apps & dashboards','APP'],['WhatsApp Business setup','WAB']]},
 {g:'Personal & Events',i:'💌',items:[
  ['Digital e-cards','ECARD'],['NFC smart visiting cards','NFC'],['Wedding websites','WED'],['Event microsites','EVT'],
  ['Memorial pages','MEM'],['Link-in-bio pages','BIO'],['Portfolio & resume sites','PORT']]},
 {g:'Brand & Design',i:'✦',items:[
  ['Logo design','LOGO'],['Social media creatives','SOC'],['Posters & banners','POST'],['Brochures & flyers','BRO'],
  ['Menu cards','MENU'],['Letterheads & quotations','LET'],['Presentations & pitch decks','DECK'],['Invoice templates','INV'],['Photo cleanup','PHOTO']]},
 {g:'Video & Motion',i:'🎬',items:[
  ['Promo reels','REEL'],['Logo animation intros','INTRO'],['Explainer videos','EXPL'],['Background music & jingles','MUSIC']]},
 {g:'Grow Online',i:'📈',items:[
  ['Google Business Profile','GBP'],['Reviews QR','REV'],['Local SEO','SEO'],['Website speed & SEO audit','AUDIT'],
  ['Blog & content writing','BLOG'],['English & Tamil copywriting','COPY'],['Email newsletters','NEWS'],['Business email setup','BMAIL']]},
 {g:'Smart Business Tools',i:'▦',items:[
  ['QR digital menus','QRM'],['Online forms','FORM'],['Loyalty & coupons','LOYAL'],['Feedback QR','FDBK'],['Property pages','PROP'],
  ['Tamil–English websites','TAM'],['Website chatbot / FAQ assistant','BOT'],['WhatsApp auto-replies','WAR'],['Spreadsheets & dashboards','DASH']]},
 {g:'Care & Support',i:'🛠',items:[
  ['Website maintenance','CARE'],['Domain & hosting renewals','DOM'],['DNS & email hosting','DNS'],['Security & backups','SECU'],
  ['Monthly reviews report','RPT'],['Small website updates','UPD']]}
];
(function(){
 var esc=function(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});};
 window.SSW_SVC_BY_NAME={};
 SSW_SERVICES.forEach(function(g){ g.items.forEach(function(it){ SSW_SVC_BY_NAME[it[0]]={name:it[0],code:it[1],web:!!it[2],group:g.g}; }); });
 /* fill the Services section grid */
 var grid=document.querySelector('.svcgrid');
 if(grid) grid.innerHTML=SSW_SERVICES.map(function(g,i){
  return '<div class="svcgroup ferro-svc-card" style="--i:'+i+'"><div class="ferro-svc-visual" aria-hidden="true"><div class="ferro-svc-fallback"></div><canvas width="144" height="144" data-ferro="'+i+'"></canvas></div><h3>'+esc(g.g)+'</h3><ul>'+g.items.map(function(it){return '<li>'+esc(it[0])+'</li>';}).join('')+'</ul></div>';
 }).join('');
})();

/* Ferro Cards: adapted from the licensed UberDesigner template for the service catalog.
   The existing DOM and service lookup remain the source of truth. One WebGL context,
   canvas snapshots for inactive cards, reduced-motion and CSS-only fallback. */
(function(){
  'use strict';
  var grid=document.querySelector('.svcgrid'); if(!grid)return;
  var style=document.createElement('style');
  style.textContent=`
.svcgrid .ferro-svc-card{padding:15px 15px 18px;border:1px solid rgba(217,179,106,.27);border-radius:20px;background:linear-gradient(145deg,#211a12,#120f0d 63%,#0b0908);box-shadow:0 14px 36px #0006;transition:border-color .2s,box-shadow .2s}
.svcgrid .ferro-svc-card:hover,.svcgrid .ferro-svc-card:focus-within{border-color:#d9b36a;box-shadow:0 16px 40px #0009,0 0 24px #d9b36a18}
.ferro-svc-visual{height:128px;position:relative;display:grid;place-items:center;overflow:hidden;margin:0 0 15px;border-radius:13px;background:radial-gradient(ellipse at 50% 75%,#a578392d 0%,#17120d 45%,#0b0908 80%);isolation:isolate}
.ferro-svc-visual canvas{height:128px;width:128px;display:block;position:relative;z-index:1;border:0;opacity:0;transition:opacity .2s}
.ferro-svc-visual canvas.ready{opacity:1}
.ferro-svc-fallback{position:absolute;width:78px;height:78px;left:50%;top:50%;transform:translate(-50%,-55%);border-radius:46% 54% 58% 42%;background:radial-gradient(ellipse at 30% 16%,#f8edc9 0%,#b98b4c 12%,#332111 30%,#0b0908 46%,#c5924b 62%,#f3dfa8 73%,#2a1a0c 83%);box-shadow:0 10px 28px #d9b36a29}
.ferro-svc-visual:has(canvas.ready) .ferro-svc-fallback{visibility:hidden}
.svcgrid .ferro-svc-card h3{font:500 1.35rem Playfair,serif;letter-spacing:.01em;color:#f3dfa8;margin:0 0 13px}
.svcgrid .ferro-svc-card ul{gap:8px}
.svcgrid .ferro-svc-card li{border-radius:8px;border-color:#d9b36a35;background:#d9b36a09}
.svcgrid .ferro-svc-card .svcpick{border-radius:8px;padding:8px 10px;white-space:normal;text-align:left}
.svcgrid .ferro-svc-card .svcpick:focus-visible{outline:2px solid #f3dfa8;outline-offset:2px}
@media(max-width:600px){.ferro-svc-visual{height:100px}.ferro-svc-visual canvas{height:100px;width:100px}.svcgrid .ferro-svc-card .svcpick{min-height:44px}}
@media(prefers-reduced-motion:reduce){.svcgrid .ferro-svc-card,.ferro-svc-visual canvas{transition:none}}
`;
  document.head.appendChild(style);
  var cards=Array.from(grid.querySelectorAll('canvas[data-ferro]')); if(!cards.length)return;
  var source=document.createElement('canvas');source.width=source.height=144;
  var gl;
  try{gl=source.getContext('webgl',{alpha:false,antialias:false,preserveDrawingBuffer:true,powerPreference:'low-power'});}catch(e){return;}
  if(!gl)return;
  var VERT="attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}";
  var FRAG="precision highp float;\nuniform vec2 uO,uSz;uniform float uK,uT,uTime,uA,uB,uC,uH;uniform vec3 uTint;uniform vec4 uV;\nfloat smin(float a,float b,float k){float h=clamp(.5+.5*(b-a)/k,0.,1.);return mix(b,a,h)-k*h*(1.-h);}\nvec3 rY(vec3 p,float a){float c=cos(a),s=sin(a);return vec3(c*p.x+s*p.z,p.y,-s*p.x+c*p.z);}\nfloat spikes(vec3 dn,float sc){vec3 g=dn*sc;vec3 f=fract(g)-.5;float b=max(0.,.5-length(f))*2.;b=max(b-.32,0.)/.68;return pow(b,1.4);}\nfloat map(vec3 p){\n if(uK<.5){vec3 m=vec3(uV.xy,.55);vec3 c=vec3(uV.xy*.16*uA,0.);vec3 q=p-c;float r=length(q);vec3 dn=q/max(r,1e-4);\n  vec3 md=normalize(m-c);float face=pow(max(dot(dn,md),0.),2.4);\n  float sp=spikes(dn,7.)*(.66*uA*face)+(sin(dn.y*3.+uT*2.)*sin(dn.x*2.-uT)*.05+sin(dn.z*4.+uT*3.)*.02)*(1.-uA*.7)+.1*uA*face;\n  return (r-.62-sp-.06*uA*face)*.45;}\n if(uK<1.5){float k=uA;float d=length(p)-mix(.66,.34,k);\n  for(int i=0;i<5;i++){float a=float(i)*1.2566+uB;vec3 c=vec3(cos(a)*.76,sin(a)*.76+sin(a*3.+uB*2.)*.08,sin(a*2.+uB)*.45)*k;d=smin(d,length(p-c)-mix(.22,.27,k),.3);}\n  return d+sin(p.x*7.+uT*3.)*sin(p.y*6.-uT*2.)*.012;}\n vec3 gp=vec3(uV.xy,.2);float d=length(p)-(.6+uC*.05*sin(p.x*5.+uTime*9.)*sin(p.y*4.-uTime*7.));d=smin(d,length(p-gp)-.3*uA,.7*uA+.001);\n return d+sin(p.x*6.+uT*2.)*sin(p.y*5.+uT*3.)*.01;}\nvec3 nrm(vec3 p){vec2 e=vec2(.0015,-.0015);return normalize(e.xyy*map(p+e.xyy)+e.yyx*map(p+e.yyx)+e.yxy*map(p+e.yxy)+e.xxx*map(p+e.xxx));}\nvec3 env(vec3 r){r=rY(r,uT);vec3 c=vec3(.006,.006,.009);c+=uTint*smoothstep(.85,.95,r.x*cos(uT*2.)+r.z*sin(uT*2.))*smoothstep(.5,.0,abs(r.y-.25))*.55;\n c+=vec3(1.)*smoothstep(.55,.62,r.y)*(1.-smoothstep(.4,.9,abs(r.x+.2)))*1.1;\n c+=vec3(.9)*smoothstep(.75,.85,r.x)*(1.-smoothstep(.1,.5,abs(r.y-.1)))*.7;\n c+=vec3(.6)*smoothstep(.8,.9,-r.x)*(1.-smoothstep(0.,.4,abs(r.y+.05)))*.35;\n c+=uTint*pow(max(-r.y,0.),2.)*.75;c+=uTint*smoothstep(.2,.9,r.z)*.04;return c;}\nfloat march(vec3 ro,vec3 rd,int n,out float t){t=0.;for(int i=0;i<110;i++){if(i>=n)break;float d=map(ro+rd*t);if(d<.0008)return 1.;t+=d;if(t>6.)break;}return 0.;}\nvec3 obj(vec3 p,vec3 rd){vec3 n=nrm(p);vec3 r=reflect(rd,n);float fr=pow(1.-max(dot(n,-rd),0.),4.);return env(r)*(.55+.45*fr)+vec3(.015)+uTint*fr*.18;}\nvoid main(){vec2 q=(gl_FragCoord.xy-uO);vec2 uv=q/uSz*2.-1.;\n vec3 ro=vec3(0.,.12,3.3),rd=normalize(vec3(uv*.72,-1.8));float t;float h=march(ro,rd,110,t);\n vec3 col=vec3(.026,.026,.032)+uTint*.05*exp(-dot(uv-vec2(0.,.1),uv-vec2(0.,.1))*2.5)*(1.+uH);\n float fy=-1.;float tp=rd.y<0.?(fy-ro.y)/rd.y:1e9;\n if(h>.5&&t<tp){col=obj(ro+rd*t,rd);}\n else if(tp<1e8){vec3 fp=ro+rd*tp;float fd=length(fp.xz);vec3 fc=vec3(.018,.018,.022)+uTint*.22*exp(-fd*fd*2.6)*(.7+.3*uH);\n  vec3 rr=reflect(rd,vec3(0.,1.,0.));float t2;float h2=march(fp+rr*.02,rr,70,t2);if(h2>.5){fc=mix(fc,obj(fp+rr*(t2+.02),rr)*.42,exp(-t2*.6)*.9);}\n  float fog=(1.-smoothstep(2.2,4.6,tp));col=mix(col,fc,fog);}\n float v=dot(uv,uv);col*=1.-.22*v;col=col/(1.+col*.35);gl_FragColor=vec4(pow(col,vec3(.92)),1.);}";
  function compile(type,code){var sh=gl.createShader(type);gl.shaderSource(sh,code);gl.compileShader(sh);if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS)){gl.deleteShader(sh);throw Error('Ferro shader unavailable');}return sh;}
  var program;
  try{program=gl.createProgram();gl.attachShader(program,compile(gl.VERTEX_SHADER,VERT));gl.attachShader(program,compile(gl.FRAGMENT_SHADER,FRAG));gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))return;gl.useProgram(program);}catch(e){return;}
  var buffer=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buffer);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);var attr=gl.getAttribLocation(program,'a');gl.enableVertexAttribArray(attr);gl.vertexAttribPointer(attr,2,gl.FLOAT,false,0,0);
  var U={};['uO','uSz','uK','uT','uTime','uA','uB','uC','uH','uTint','uV'].forEach(function(k){U[k]=gl.getUniformLocation(program,k);});
  var reduce=window.matchMedia('(prefers-reduced-motion: reduce)'),active=-1,frame=0,last=0,mx=0,my=0,stopped=false,view=new Set(),initial=new Set();
  var tints=[[.85,.70,.42],[.95,.87,.65],[.71,.49,.24],[.85,.70,.42],[.95,.87,.65],[.71,.49,.24],[.85,.70,.42]];
  function draw(i,t,hover){
    if(stopped||gl.isContextLost())return;
    var c=cards[i],ctx=c.getContext('2d');if(!ctx)return;
    gl.viewport(0,0,144,144);gl.uniform2f(U.uO,0,0);gl.uniform2f(U.uSz,144,144);
    var k=i%3;gl.uniform1f(U.uK,k);gl.uniform1f(U.uT,t*.75+i*.65);gl.uniform1f(U.uTime,t);
    gl.uniform1f(U.uA,hover?(k===1?.58+.25*Math.sin(t*2):.7):.13+(i%3)*.09);
    gl.uniform1f(U.uB,t*.8+i*.6);gl.uniform1f(U.uC,hover?.5:0);gl.uniform1f(U.uH,hover?1:0);gl.uniform3fv(U.uTint,tints[i%tints.length]);gl.uniform4f(U.uV,hover?mx:0,hover?my:0,0,0);
    gl.drawArrays(gl.TRIANGLE_STRIP,0,4);ctx.drawImage(source,0,0);c.classList.add('ready');
  }
  function tick(now){frame=0;if(stopped||active<0||reduce.matches||document.hidden||!view.has(active))return;if(now-last>42){draw(active,now/1000,true);last=now;}frame=requestAnimationFrame(tick);}
  function start(){if(!frame&&!reduce.matches&&!document.hidden&&active>=0)frame=requestAnimationFrame(tick);}
  function stop(){if(frame)cancelAnimationFrame(frame);frame=0;if(active>=0&&view.has(active))draw(active,0,false);active=-1;}
  source.addEventListener('webglcontextlost',function(e){e.preventDefault();stopped=true;stop();cards.forEach(function(c){c.classList.remove('ready');});});
  cards.forEach(function(c,i){var host=c.closest('.ferro-svc-card');host.addEventListener('pointerenter',function(e){if(e.pointerType==='touch')return;stop();active=i;mx=my=0;start();});host.addEventListener('pointermove',function(e){var box=c.getBoundingClientRect();mx=Math.max(-.8,Math.min(.8,(e.clientX-box.left)/box.width*2-1));my=Math.max(-.8,Math.min(.8,1-(e.clientY-box.top)/box.height*2));});host.addEventListener('pointerleave',stop);host.addEventListener('focusin',function(){stop();active=i;start();});host.addEventListener('focusout',function(e){if(!host.contains(e.relatedTarget))stop();});});
  if('IntersectionObserver' in window){var observer=new IntersectionObserver(function(entries){entries.forEach(function(entry){var i=cards.indexOf(entry.target);if(entry.isIntersecting){view.add(i);if(!initial.has(i)){initial.add(i);draw(i,0,false);}}else{view.delete(i);if(active===i)stop();}});},{threshold:.1});cards.forEach(function(c){observer.observe(c);});}
  else{cards.forEach(function(c,i){view.add(i);draw(i,0,false);});}
  document.addEventListener('visibilitychange',function(){if(document.hidden)stop();});if(reduce.addEventListener)reduce.addEventListener('change',stop);
})();
