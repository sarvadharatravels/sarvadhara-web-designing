/* All Sarvadhara Sai services, grouped. Each has a short code used as the reference prefix on enquiries.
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
  return '<div class="svcgroup" style="--i:'+i+'"><h3><span>'+g.i+'</span>'+esc(g.g)+'</h3><ul>'+g.items.map(function(it){return '<li>'+esc(it[0])+'</li>';}).join('')+'</ul></div>';
 }).join('');
})();
