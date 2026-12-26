/* Live effects for templates that need a little script (Fluid Light L54, Text Scramble L56, Living Window L62 and the reel templates L63 - L76).
   Templates are drawn as HTML strings many times (thumbnails, laptop, phone), so everything here works
   by watching the page instead of being called by the template code. */
(function(){
 'use strict';
 var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion:reduce)').matches;
 if (reduce) return;
 var rootOf = function(el){ return el && el.closest ? el.closest('.S') : null; };
 var isStatic = function(el){ var r = rootOf(el); return !r || r.classList.contains('mo-static'); };

 /* ---------- L56 Text Scramble ---------- */
 var GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&*+=/<>';
 var escH = function(c){ return c === '&' ? '&amp;' : c === '<' ? '&lt;' : c === '>' ? '&gt;' : c; };
 function scramble(el, delay){
  if (!el.isConnected || isStatic(el)) return;
  var target = el.getAttribute('data-scr-t');
  if (target == null){ target = el.textContent; el.setAttribute('data-scr-t', target); }
  if (el._scrT) clearTimeout(el._scrT);
  var chars = target.split(''), n = chars.length, frame = 0;
  var total = Math.min(34, 14 + n); /* frames, ~38ms each */
  var at = chars.map(function(c, i){ return c === ' ' ? 0 : Math.round(4 + (i / Math.max(n, 1)) * (total - 10) + Math.random() * 6); });
  function step(){
   if (!el.isConnected){ return; }
   var out = '', done = true;
   for (var i = 0; i < n; i++){
    if (frame >= at[i]) out += escH(chars[i]);
    else { done = false; out += '<i class="sx">' + escH(GLYPHS[(Math.random() * GLYPHS.length) | 0]) + '</i>'; }
   }
   el.innerHTML = out; frame++;
   if (done){ el.textContent = target; el._scrT = 0; return; }
   el._scrT = setTimeout(step, 38);
  }
  el._scrT = setTimeout(step, delay || 0);
 }
 function startIn(node){
  if (node.nodeType !== 1) return;
  var list = node.matches && node.matches('[data-scr]') ? [node] : node.querySelectorAll ? node.querySelectorAll('.S.L56 [data-scr]') : [];
  Array.prototype.forEach.call(list, function(el, i){ if (!el._scrSeen){ el._scrSeen = 1; scramble(el, 120 + i * 70); } });
 }
 /* lively: the headline shuffles again every few seconds while it is on screen */
 setInterval(function(){
  if (document.hidden) return;
  document.querySelectorAll('.S.mo-lively.L56 .tx-txt h1 [data-scr]').forEach(function(el, i){
   if (el.closest('.mini')) return;
   var r = el.getBoundingClientRect();
   if (r.bottom > 0 && r.top < innerHeight && r.width > 0) scramble(el, i * 160);
  });
 }, 7000);
 document.addEventListener('pointerover', function(e){
  var el = e.target.closest && e.target.closest('.S.L56 [data-scr]');
  if (el && !el._scrT && !el.closest('.mini')) scramble(el, 0);
  var li = e.target.closest && e.target.closest('.S.L56 .tx-li');
  if (li && li !== e.relatedTarget && !(e.relatedTarget && li.contains(e.relatedTarget))){ var b = li.querySelector('[data-scr]'); if (b && !b._scrT) scramble(b, 0); }
 }, { passive: true });

 /* ---------- L54 Fluid Light: glowing mist that follows the pointer ---------- */
 var lastT = new WeakMap(), lastP = new WeakMap(), lastMove = 0;
 function puff(hero, x, y, dx, dy){
  var tr = hero.querySelector('.fl-trail'); if (!tr) return;
  if (tr.childElementCount > 26) tr.firstChild.remove();
  var d = document.createElement('i');
  d.className = 'fl-dot';
  d.style.left = x + '%'; d.style.top = y + '%';
  d.style.setProperty('--dx', (dx * 2.2).toFixed(1) + 'px');
  d.style.setProperty('--dy', (dy * 2.2 - 30).toFixed(1) + 'px');
  d.addEventListener('animationend', function(){ d.remove(); });
  tr.appendChild(d);
 }
 document.addEventListener('pointermove', function(e){
  var hero = e.target.closest && e.target.closest('.S.L54 .hero.fl');
  if (!hero || isStatic(hero)) return;
  var now = performance.now(); lastMove = now;
  var gap = rootOf(hero).classList.contains('mo-subtle') ? 90 : 40;
  if (now - (lastT.get(hero) || 0) < gap) return;
  lastT.set(hero, now);
  var r = hero.getBoundingClientRect(); if (!r.width) return;
  var x = (e.clientX - r.left) / r.width * 100, y = (e.clientY - r.top) / r.height * 100;
  var p = lastP.get(hero) || [x, y]; lastP.set(hero, [x, y]);
  puff(hero, x, y, (x - p[0]) * r.width / 100, (y - p[1]) * r.height / 100);
 }, { passive: true });
 /* no pointer (phones, or the mouse is elsewhere): the light drifts on its own in the big previews */
 var t0 = performance.now();
 setInterval(function(){
  if (document.hidden || performance.now() - lastMove < 2500) return;
  var heroes = document.querySelectorAll('.S.mo-lively.L54 .hero.fl'), shown = 0;
  for (var i = 0; i < heroes.length && shown < 3; i++){
   var h = heroes[i]; if (h.closest('.mini')) continue;
   var r = h.getBoundingClientRect(); if (!r.width || r.bottom < 0 || r.top > innerHeight) continue;
   shown++;
   var t = (performance.now() - t0) / 1000;
   var x = 50 + 34 * Math.sin(t * 0.7 + i), y = 46 + 22 * Math.sin(t * 1.1 + i * 2);
   puff(h, x, y, 34 * Math.cos(t * 0.7 + i), 22 * Math.cos(t * 1.1 + i * 2));
  }
 }, 140);

 /* ---------- L62 Living Window: layers shift with the mouse, phone tilt, or a slow drift ---------- */
 var lwMove = 0;
 function lwSet(h, x, y){ h.style.setProperty('--mx', Math.max(-1, Math.min(1, x)).toFixed(3)); h.style.setProperty('--my', Math.max(-1, Math.min(1, y)).toFixed(3)); }
 document.addEventListener('pointermove', function(e){
  var h = e.target.closest && e.target.closest('.S.L62 .hero.lw');
  if (!h || isStatic(h) || h.closest('.mini')) return;
  var r = h.getBoundingClientRect(); if (!r.width) return;
  lwMove = performance.now();
  var k = rootOf(h).classList.contains('mo-subtle') ? 0.5 : 1;
  lwSet(h, ((e.clientX - r.left) / r.width * 2 - 1) * k, ((e.clientY - r.top) / r.height * 2 - 1) * k);
 }, { passive: true });
 window.addEventListener('deviceorientation', function(e){
  if (e.gamma == null) return;
  lwMove = performance.now();
  document.querySelectorAll('.S.L62 .hero.lw').forEach(function(h){
   if (isStatic(h) || h.closest('.mini')) return;
   var k = rootOf(h).classList.contains('mo-subtle') ? 0.5 : 1;
   lwSet(h, (e.gamma / 25) * k, ((e.beta - 45) / 25) * k);
  });
 }, { passive: true });
 var lwT0 = performance.now();
 setInterval(function(){
  if (document.hidden || performance.now() - lwMove < 3000) return;
  var t = (performance.now() - lwT0) / 1000, shown = 0;
  document.querySelectorAll('.S.L62 .hero.lw').forEach(function(h, i){
   if (shown > 2 || isStatic(h) || h.closest('.mini')) return;
   var r = h.getBoundingClientRect(); if (!r.width || r.bottom < 0 || r.top > innerHeight) return;
   shown++;
   var k = rootOf(h).classList.contains('mo-subtle') ? 0.45 : 0.8;
   lwSet(h, Math.sin(t * 0.45 + i) * k, Math.sin(t * 0.33 + i * 2) * 0.6 * k);
  });
 }, 120);

 /* watch for templates being drawn */
 function scan(){ document.querySelectorAll('.S.L56 [data-scr]').forEach(function(el, i){ if (!el._scrSeen){ el._scrSeen = 1; scramble(el, 120 + (i % 8) * 70); } }); }
 if (window.MutationObserver){
  new MutationObserver(function(ms){
   for (var i = 0; i < ms.length; i++){
    var a = ms[i].addedNodes;
    for (var j = 0; j < a.length; j++){
     var n = a[j];
     if (n.nodeType === 1 && (n.classList.contains('S') ? n.classList.contains('L56') : n.querySelector && n.querySelector('.S.L56'))) startIn(n);
    }
   }
  }).observe(document.documentElement, { childList: true, subtree: true });
 }
 if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', scan); else scan();
})();

/* Live effects for the reel templates (L63 - L76): swipe deck, before / after, add to order, scroll steps,
   clothesline, layer builder, device slider, ember glow, makeover switch, course line, flavours and escape scroll.
   Like the effects above, everything works by watching the page, so the same code runs in the studio and on built sites.
   Taps and choices always work; automatic movement is skipped for visitors who ask for less motion. */
(function(){
 'use strict';
 var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion:reduce)').matches;
 var rootOf = function(el){ return el && el.closest ? el.closest('.S') : null; };
 var still = function(el){ var r = rootOf(el); return reduce || !r || r.classList.contains('mo-static') || !!el.closest('.mini'); };
 var Q = function(sel, el){ return Array.prototype.slice.call((el || document).querySelectorAll(sel)); };
 var touched = new WeakMap(); var touch = function(el){ touched.set(el, performance.now()); };
 var idle = function(el, ms){ return performance.now() - (touched.get(el) || 0) > (ms || 6000); };
 var near = function(el, sel){ return el.closest ? el.closest(sel) : null; };
 /* the box that scrolls this template: the studio screen or the browser window */
 var boxes = new WeakMap();
 function scroller(el){
  if (boxes.has(el)) return boxes.get(el);
  var p = el.parentElement, box = null;
  while (p && p !== document.body && p !== document.documentElement){
   var o = getComputedStyle(p).overflowY;
   if ((o === 'auto' || o === 'scroll') && p.scrollHeight > p.clientHeight + 2){ box = p; break; }
   p = p.parentElement;
  }
  boxes.set(el, box); return box;
 }
 function view(el){ var b = scroller(el); if (b){ var r = b.getBoundingClientRect(); return { top: r.top, h: r.height }; } return { top: 0, h: innerHeight }; }
 function shown(el){ var r = el.getBoundingClientRect(), v = view(el); return r.width > 0 && r.bottom > v.top && r.top < v.top + v.h; }

 /* ---------- pick one in a row (tabs, chips, sizes, colours, flavours) ---------- */
 var ONE = '.S.L64 .rc-tabs span,.S.L65 .sw-cats span,.S.L67 .qo-tabs span,.S.L67 .qo-chips span,.S.L69 .cl-sz span,.S.L69 .cl-dots i,.S.L75 .sb-fl span,.S.L73 .mk-sw span';
 document.addEventListener('click', function(e){
  var t = e.target;
  var one = near(t, ONE);
  if (one){
   Q(':scope > *', one.parentElement).forEach(function(x){ x.classList.toggle('on', x === one); });
   var hero = near(one, '.hero');
   if (one.matches('.L69 .cl-dots i') && hero){ var k = Q(':scope > i', one.parentElement).indexOf(one); hero.style.setProperty('--tint', ['none', 'grayscale(.7) brightness(.85)', 'hue-rotate(70deg) saturate(1.2)'][k] || 'none'); }
   if (one.matches('.L75 .sb-fl span') && hero) hero.style.setProperty('--h', one.style.getPropertyValue('--h') || '0deg');
   if (one.matches('.L73 .mk-sw span') && hero){ hero.classList.toggle('before', one.getAttribute('data-v') === 'before'); touch(hero); }
  }
  /* L65: tap the deck for the next card */
  var deck = near(t, '.S.L65 .sw-deck');
  if (deck && !deck._drag) nextCard(deck);
  /* L66: service list moves the photo */
  var li = near(t, '.S.L66 .rf-li'); if (li) rfPick(li);
  /* L67: add to order */
  var add = near(t, '.S.L67 .qo-add'); if (add) addToOrder(add);
  /* L69: pick a hanging item */
  var it = near(t, '.S.L69 .cl-it'); if (it) clPick(it);
  /* L70: pick favourites */
  var lo = near(t, '.S.L70 .lb-o');
  if (lo){ lo.classList.toggle('on'); var sec = near(lo, 'section'); var n = sec && sec.querySelector('.lb-n'); if (n) n.textContent = Q('.lb-o.on', sec).length; }
  /* L71: previous / next */
  var dd = near(t, '.S.L71 .dd-prev,.S.L71 .dd-next');
  if (dd){ var h = near(dd, '.hero.dd'); touch(h); ddGo(h, dd.classList.contains('dd-next') ? 1 : -1); }
 });

 /* ---------- L65 Swipe Stack ---------- */
 function nextCard(deck){
  var cards = Q('.sw-card', deck), n = cards.length;
  var top = cards.filter(function(c){ return +c.style.getPropertyValue('--n') === 0; })[0];
  if (!top || top.classList.contains('out')) return;
  touch(deck);
  top.classList.add('out');
  setTimeout(function(){
   cards.forEach(function(c){ var k = +c.style.getPropertyValue('--n'); c.style.setProperty('--n', c === top ? n - 1 : k - 1); });
   top.classList.remove('out');
  }, 380);
 }
 document.addEventListener('pointerdown', function(e){
  var deck = near(e.target, '.S.L65 .sw-deck'); if (!deck) return;
  deck._x = e.clientX; deck._drag = false;
 }, { passive: true });
 document.addEventListener('pointerup', function(e){
  Q('.S.L65 .sw-deck').forEach(function(d){
   if (d._x == null) return;
   if (Math.abs(e.clientX - d._x) > 40){ d._drag = true; nextCard(d); setTimeout(function(){ d._drag = false; }, 50); }
   d._x = null;
  });
  Q('.S.L66 .rf-ba').forEach(function(b){ b._down = false; });
 }, { passive: true });

 /* ---------- L66 Renovate: drag the before / after line ---------- */
 function baSet(b, x){
  var r = b.getBoundingClientRect(); if (!r.width) return;
  b.classList.add('used');
  b.style.setProperty('--ba', Math.max(3, Math.min(97, (x - r.left) / r.width * 100)).toFixed(1) + '%');
 }
 document.addEventListener('pointerdown', function(e){ var b = near(e.target, '.S.L66 .rf-ba'); if (b){ b._down = true; baSet(b, e.clientX); } }, { passive: true });
 document.addEventListener('pointermove', function(e){
  var b = near(e.target, '.S.L66 .rf-ba');
  if (b && (b._down || e.pointerType === 'mouse')) baSet(b, e.clientX);
  var li = near(e.target, '.S.L66 .rf-li'); if (li && !li.classList.contains('on')) rfPick(li);
  var em = near(e.target, '.S.L72 .hero.em');
  if (em && !still(em)){ var r = em.getBoundingClientRect(); if (r.width){ touch(em); em.style.setProperty('--mx', ((e.clientX - r.left) / r.width).toFixed(3)); em.style.setProperty('--my', ((e.clientY - r.top) / r.height).toFixed(3)); } }
 }, { passive: true });
 function rfPick(li){
  var sec = near(li, 'section'); if (!sec) return;
  var i = +li.getAttribute('data-i');
  Q('.rf-li', sec).forEach(function(x){ x.classList.toggle('on', x === li); });
  Q('.rf-pic', sec).forEach(function(p, k){ p.classList.toggle('on', k === i); });
 }

 /* ---------- L67 Quick Order: the dish flies into the order bar ---------- */
 function addToOrder(add){
  var menu = near(add, '.qo-menu'), row = near(add, '.qo-it'); if (!menu || !row) return;
  var th = row.querySelector('.qo-th'), bar = menu.querySelector('.qo-bar'), cnt = menu.querySelector('.qo-n');
  var bump = function(){ if (cnt) cnt.textContent = (+cnt.textContent || 0) + 1; if (bar){ bar.classList.remove('bump'); void bar.offsetWidth; bar.classList.add('bump'); } };
  if (still(add) || !th || !bar){ bump(); return; }
  var off = function(el){ var x = 0, y = 0; while (el && el !== menu){ x += el.offsetLeft; y += el.offsetTop; el = el.offsetParent; } return { x: x, y: y }; };
  var a = off(th), z = off(bar);
  var f = document.createElement('div');
  f.className = 'qo-fly';
  f.style.cssText = 'left:' + a.x + 'px;top:' + a.y + 'px;width:' + th.offsetWidth + 'px;height:' + th.offsetHeight + 'px';
  f.innerHTML = th.innerHTML;
  menu.appendChild(f);
  requestAnimationFrame(function(){ requestAnimationFrame(function(){
   f.style.transform = 'translate(' + (z.x + 24 - a.x) + 'px,' + (z.y + 6 - a.y) + 'px) scale(.35)';
   f.style.opacity = '.2';
  }); });
  setTimeout(function(){ f.remove(); bump(); }, 720);
 }

 /* ---------- L69 Clothesline ---------- */
 function clPick(it){
  var hero = near(it, '.hero.cl'); if (!hero) return;
  Q('.cl-it', hero).forEach(function(x){ x.classList.toggle('on', x === it); });
  var h = hero.querySelector('.cl-det h1'); if (h) h.textContent = it.getAttribute('data-name') || h.textContent;
 }

 /* ---------- L71 Device Duo ---------- */
 function ddGo(h, step){
  if (!h) return;
  var names = (h.getAttribute('data-names') || '').split('|');
  var k = ((+h.getAttribute('data-k') || 0) + step + 6) % 6;
  h.setAttribute('data-k', k);
  Q('.dd-scr', h).forEach(function(s){ Q('.dd-p', s).forEach(function(p, i){ p.classList.toggle('on', i === k); }); var c = s.querySelector('.dd-cap'); if (c) c.textContent = names[k] || ''; });
  var kk = h.querySelector('.dd-k'); if (kk) kk.textContent = '0' + (k + 1);
  var nm = h.querySelector('.dd-name'); if (nm) nm.textContent = names[k] || '';
 }

 /* ---------- scroll-driven: steps (L68), layers (L70), course line (L74), escape (L76) ---------- */
 function prog(el, startAt){ /* 0 when the element's top reaches startAt of the view, 1 when its bottom reaches the view's bottom */
  var r = el.getBoundingClientRect(), v = view(el);
  var top = r.top - v.top, span = r.height - v.h * (1 - startAt);
  return Math.max(0, Math.min(1, (v.h * startAt - top) / Math.max(1, span)));
 }
 function onScroll(){
  Q('.S.L76 .hero.es').forEach(function(h){
   if (still(h)){ h.classList.remove('go'); return; }
   h.classList.add('go');
   var r = h.getBoundingClientRect(), v = view(h), st = h.querySelector('.es-stage');
   var p = Math.max(0, Math.min(1, (v.top - r.top) / Math.max(1, r.height - (st ? st.getBoundingClientRect().height : v.h))));
   h.style.setProperty('--p', p.toFixed(3));
  });
  Q('.S.L68 [data-ms]').forEach(function(sec){
   if (!shown(sec)) return;
   var v = view(sec), mid = v.top + v.h * 0.5, best = 0, bd = 1e9;
   var steps = Q('.ms-step', sec);
   steps.forEach(function(s, i){ var r = s.getBoundingClientRect(), d = Math.abs(r.top + r.height / 2 - mid); if (d < bd){ bd = d; best = i; } });
   steps.forEach(function(s, i){ s.classList.toggle('on', i === best); });
   Q('.ms-pic', sec).forEach(function(p, i){ p.classList.toggle('on', i === best); });
   var root = rootOf(sec); if (root) Q('.ms-prog span', root).forEach(function(p, i){ p.classList.toggle('on', i === best); });
  });
  Q('.S.L70 .hero.lb').forEach(function(h){
   if (still(h)){ h.style.setProperty('--o', 1); return; }
   var r = h.getBoundingClientRect(), v = view(h);
   var o = Math.max(0, Math.min(1, (v.top + v.h * 0.15 - r.top) / (r.height * 0.45) + 0.35));
   h.style.setProperty('--o', o.toFixed(3));
  });
  Q('.S.L74 [data-dn]').forEach(function(sec){
   if (still(sec)){ sec.style.setProperty('--dp', 1); return; }
   sec.style.setProperty('--dp', prog(sec, 0.85).toFixed(3));
  });
 }
 var ticking = false;
 function kick(){ if (ticking) return; ticking = true; requestAnimationFrame(function(){ ticking = false; onScroll(); }); }
 document.addEventListener('scroll', kick, { passive: true, capture: true });
 window.addEventListener('resize', kick, { passive: true });

 /* ---------- gentle automatic movement in big previews and on built sites ---------- */
 setInterval(function(){
  if (document.hidden || reduce) return;
  Q('.S.mo-lively.L65 .sw-deck').forEach(function(d){ if (!still(d) && shown(d) && idle(d)) nextCard(d); });
  Q('.S.mo-lively.L71 .hero.dd').forEach(function(h){ if (!still(h) && shown(h) && idle(h)) ddGo(h, 1); });
  Q('.S.mo-lively.L73 .hero.mk').forEach(function(h){
   if (still(h) || !shown(h) || !idle(h, 8000)) return;
   var b = !h.classList.contains('before'); h.classList.toggle('before', b);
   Q('.mk-sw span', h).forEach(function(s){ s.classList.toggle('on', (s.getAttribute('data-v') === 'before') === b); });
  });
 }, 3600);
 var t0 = performance.now();
 setInterval(function(){
  if (document.hidden || reduce) return;
  var t = (performance.now() - t0) / 1000;
  Q('.S.mo-lively.L66 .rf-ba:not(.used)').forEach(function(b, i){
   if (still(b) || !shown(b)) return;
   b.style.setProperty('--ba', (50 + Math.sin(t * 0.9 + i) * 28).toFixed(1) + '%');
  });
  Q('.S.L72 .hero.em').forEach(function(h, i){
   if (still(h) || !idle(h, 2500) || !shown(h)) return;
   h.style.setProperty('--mx', (0.5 + Math.sin(t * 0.5 + i) * 0.3).toFixed(3));
   h.style.setProperty('--my', (0.42 + Math.sin(t * 0.37 + i) * 0.16).toFixed(3));
  });
 }, 120);

 /* templates are drawn after load in the studio: set the scroll-driven states once they appear */
 if (window.MutationObserver){
  var pend = 0;
  new MutationObserver(function(){ if (pend) return; pend = setTimeout(function(){ pend = 0; kick(); }, 120); })
   .observe(document.documentElement, { childList: true, subtree: true });
 }
 if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', kick); else kick();
})();

/* Live effects for the templates from the reels shared on 23 Dec 2026 (L77 - L82): build stages, seat maps,
   counter carousel and seats, and the 3D room (drag, rooms, day and night). Same rules as above: taps always work,
   automatic movement is skipped in the static style and for visitors who ask for less motion. */
(function(){
 'use strict';
 var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion:reduce)').matches;
 var Q = function(sel, el){ return Array.prototype.slice.call((el || document).querySelectorAll(sel)); };
 var near = function(el, sel){ return el && el.closest ? el.closest(sel) : null; };
 var still = function(el){ var r = near(el, '.S'); return reduce || !r || r.classList.contains('mo-static') || !!el.closest('.mini'); };
 var touched = new WeakMap(), touch = function(el){ touched.set(el, performance.now()); };
 var idle = function(el, ms){ return performance.now() - (touched.get(el) || 0) > (ms || 7000); };
 var shown = function(el){ var r = el.getBoundingClientRect(); return r.width > 0 && r.bottom > 0 && r.top < innerHeight; };
 var one = function(x){ Q(':scope > *', x.parentElement).forEach(function(y){ y.classList.toggle('on', y === x); }); };

 function bsSet(h, i){ h.style.setProperty('--s', i); Q('.bs-steps li', h).forEach(function(l, k){ l.classList.toggle('on', k === i); }); var n = h.querySelector('.bs-n'); if (n) n.textContent = i + 1; }
 function ccGo(h, d){ var its = Q('.cc-it', h), k = its.findIndex(function(x){ return x.classList.contains('on'); }); k = (k + d + its.length) % its.length;
  its.forEach(function(x, j){ x.classList.toggle('on', j === k); }); Q('.cc-dots em', h).forEach(function(x, j){ x.classList.toggle('on', j === k); }); }

 document.addEventListener('click', function(e){
  var t = e.target;
  /* L78: tap a stage */
  var st = near(t, '.S.L78 .bs-steps li'); if (st){ var h = near(st, '.hero.bs'); touch(h); bsSet(h, +st.getAttribute('data-i')); }
  /* L79: pick a free seat */
  var se = near(t, '.S.L79 .sk2-map span:not(.x)');
  if (se){ var sec = near(se, 'section'); Q('.sk2-map span', sec).forEach(function(x){ x.classList.toggle('on', x === se); });
   var id = se.textContent, c = id.slice(-1);
   var a = sec.querySelector('.sk2-id'), b = sec.querySelector('.sk2-ds');
   if (a) a.textContent = 'Seat ' + id; if (b) b.textContent = ('AF'.indexOf(c) > -1 ? 'Window' : 'CD'.indexOf(c) > -1 ? 'Aisle' : 'Middle') + ' · Free to select'; }
  /* L80: carousel arrows and seats */
  var ar = near(t, '.S.L80 .cc-prev,.S.L80 .cc-next'); if (ar){ var hh = near(ar, '.hero.cc'); touch(hh); ccGo(hh, ar.classList.contains('cc-next') ? 1 : -1); }
  var ch = near(t, '.S.L80 .cc-row span:not(.x)');
  if (ch){ ch.classList.toggle('on'); var s2 = near(ch, 'section'), p = Q('.cc-row span.on', s2).map(function(x){ return x.textContent; });
   var o = s2.querySelector('.cc-picked'); if (o) o.textContent = p.length ? p.join(', ') : 'None yet'; }
  /* L82: rooms and day / night */
  var rt = near(t, '.S.L82 .rv-tabs span');
  if (rt){ one(rt); var hv = near(rt, '.hero.rv'), k = rt.getAttribute('data-k'); Q('.rv-room', hv).forEach(function(r){ r.classList.toggle('on', r.getAttribute('data-k') === k); }); }
  var dn = near(t, '.S.L82 .rv-dn span'); if (dn){ one(dn); near(dn, '.hero.rv').classList.toggle('night', dn.getAttribute('data-v') === 'night'); }
 });

 /* L82: drag to turn the room */
 var drag = null;
 document.addEventListener('pointerdown', function(e){ var v = near(e.target, '.S.L82 .rv-view'); if (!v) return; var h = near(v, '.hero.rv'); touch(h);
  drag = { h: h, x: e.clientX, r: parseFloat(h.style.getPropertyValue('--ry')) || -28 }; });
 document.addEventListener('pointermove', function(e){ if (!drag) return; var r = Math.max(-85, Math.min(25, drag.r + (e.clientX - drag.x) * 0.35)); drag.h.style.setProperty('--ry', r.toFixed(1) + 'deg'); touch(drag.h); });
 document.addEventListener('pointerup', function(){ drag = null; });
 document.addEventListener('pointercancel', function(){ drag = null; });

 /* gentle automatic movement */
 setInterval(function(){
  if (document.hidden || reduce) return;
  Q('.S.mo-lively.L78 .hero.bs').forEach(function(h){ if (still(h) || !shown(h) || !idle(h)) return; var s = parseFloat(h.style.getPropertyValue('--s')) || 0; bsSet(h, (s + 1) % 5); });
  Q('.S.mo-lively.L80 .hero.cc').forEach(function(h){ if (still(h) || !shown(h) || !idle(h)) return; ccGo(h, 1); });
 }, 2600);
 var t0 = performance.now();
 setInterval(function(){
  if (document.hidden || reduce) return;
  var tt = (performance.now() - t0) / 1000;
  Q('.S:not(.mo-static).L82 .hero.rv').forEach(function(h, i){ if (still(h) || drag || !shown(h) || !idle(h, 4000)) return; h.style.setProperty('--ry', (-30 + Math.sin(tt * 0.35 + i) * 22).toFixed(1) + 'deg'); });
 }, 100);
})();

/* Cabin Walk (L83): glide through the cabin photos as the page scrolls; the tabs jump to a cabin class */
(function(){
 'use strict';
 var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion:reduce)').matches;
 var Q = function(sel, el){ return Array.prototype.slice.call((el || document).querySelectorAll(sel)); };
 var still = function(el){ var r = el.closest('.S'); return reduce || !r || r.classList.contains('mo-static') || !!el.closest('.mini'); };
 function box(el){ var p = el.parentElement; while (p && p !== document.body){ var o = getComputedStyle(p).overflowY; if ((o === 'auto' || o === 'scroll') && p.scrollHeight > p.clientHeight + 2) return p; p = p.parentElement; } return null; }
 function show(w, k, t){
  var sc = Q('.cw-sc', w), n = sc.length;
  sc.forEach(function(s, i){ s.classList.toggle('on', i === k); if (i === k) s.style.setProperty('--t', (t || 0).toFixed(3)); });
  Q('.cw-cd', w).forEach(function(c, i){ c.classList.toggle('on', i === k); });
  Q('.cw-tabs span', w).forEach(function(s, i){ s.classList.toggle('on', i === Math.min(k, 2)); });
 }
 document.addEventListener('click', function(e){
  var t = e.target.closest ? e.target.closest('.S.L83 .cw-tabs span') : null; if (!t) return;
  var w = t.closest('.cw-walk'), k = +t.getAttribute('data-c');
  if (!w.classList.contains('go')){ show(w, k, 0); return; }
  var bx = box(w), st = w.querySelector('.cw-stage'), n = Q('.cw-sc', w).length;
  var span = w.offsetHeight - st.offsetHeight, root = w.closest('.S'), z = (root && parseFloat(root.style.zoom)) || 1;
  var target = (w.offsetTop + span * (k + 0.15) / n) * z;
  if (bx) bx.scrollTo({ top: target, behavior: 'smooth' }); else window.scrollTo({ top: w.getBoundingClientRect().top + scrollY + span * (k + 0.15) / n, behavior: 'smooth' });
 });
 function tick(){
  Q('.S.L83 [data-cw]').forEach(function(w){
   if (still(w)){ w.classList.remove('go'); return; }
   w.classList.add('go');
   var bx = box(w), vt = bx ? bx.getBoundingClientRect().top : 0, r = w.getBoundingClientRect(), st = w.querySelector('.cw-stage'), n = Q('.cw-sc', w).length;
   var p = Math.max(0, Math.min(0.9999, (vt - r.top) / Math.max(1, r.height - (st ? st.getBoundingClientRect().height : 700))));
   w.style.setProperty('--z', p.toFixed(3));
   var k = Math.floor(p * n); show(w, k, p * n - k);
  });
 }
 var busy = false; function kick(){ if (busy) return; busy = true; requestAnimationFrame(function(){ busy = false; tick(); }); }
 document.addEventListener('scroll', kick, { passive: true, capture: true }); window.addEventListener('resize', kick, { passive: true });
 if (window.MutationObserver) new MutationObserver(kick).observe(document.documentElement, { childList: true, subtree: true });
 kick();

 /* ---------- Layers (all templates with the vx lower sections) ----------
    Lively: back, middle and front layers move at different speeds, sections slide up as they arrive.
    Subtle: sections only fade in. Static: nothing moves. Each section gets --lyp (-1 above centre .. 1 below)
    and --lyq (0 just arriving .. 1 settled); the CSS does the rest. */
 var lyQ = false;
 function lyPaint(){
  lyQ = false;
  document.querySelectorAll('.S.vx.mo-lively, .S.vx.mo-subtle').forEach(function(root){
   if (root.closest('.mini')) return;
   var sc = root.parentElement, vr;
   while (sc && sc !== document.body && !(sc.scrollHeight > sc.clientHeight + 4 && /auto|scroll/.test(getComputedStyle(sc).overflowY))) sc = sc.parentElement;
   if (!sc || sc === document.body) vr = { top: 0, height: innerHeight }; else { var b = sc.getBoundingClientRect(); vr = { top: b.top, height: sc.clientHeight }; }
   root.querySelectorAll('.vx-s').forEach(function(s){
    var r = s.getBoundingClientRect(), top = r.top - vr.top, H = vr.height;
    if (top > H * 1.6 || top + r.height < -H * .6) return;
    var p = ((top + Math.min(r.height, H) / 2) - H / 2) / H; p = Math.max(-1, Math.min(1, p));
    var q = (H - top) / (H * .55); q = Math.max(0, Math.min(1, q));
    s.style.setProperty('--lyp', p.toFixed(3)); s.style.setProperty('--lyq', q.toFixed(3));
   });
  });
 }
 function lyKick(){ if (!lyQ){ lyQ = true; requestAnimationFrame(lyPaint); } }
 document.addEventListener('scroll', lyKick, { capture: true, passive: true });
 addEventListener('resize', lyKick);
 new MutationObserver(lyKick).observe(document.documentElement, { childList: true, subtree: true });
 setTimeout(lyKick, 300);
})();

/* L84 Spin Table: the serving table turns to bring a dish to the front */
(function(){
 function near(t, s){ return t && t.closest ? t.closest(s) : null; }
 function Q(s, r){ return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
 var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
 function stGo(h, k, auto){
  var bowls = Q('.st-bowl', h), n = bowls.length; if (!n) return;
  var cur = +h.getAttribute('data-k') || 0; k = ((k % n) + n) % n;
  var turns = +h.getAttribute('data-r') || 0, d = k - cur; if (d > n / 2) d -= n; if (d < -n / 2) d += n; turns += d;
  h.setAttribute('data-k', k); h.setAttribute('data-r', turns);
  var cols = (h.querySelector('.st-cols') || { getAttribute: function(){ return ''; } }).getAttribute('data-c').split('|');
  if (cols[k]) h.style.setProperty('--c', cols[k]);
  h.style.setProperty('--rot', (-turns * 90) + 'deg');
  var w = h.querySelector('.st-wood'); if (w) w.style.setProperty('--rot', (-turns * 90) + 'deg');
  bowls.forEach(function(b, i){ var a = (i - k) * Math.PI / 2; b.style.setProperty('--x', (Math.sin(a) * 30).toFixed(1) + '%'); b.style.setProperty('--y', (Math.cos(a) * 9).toFixed(1) + '%'); b.style.setProperty('--z', Math.cos(a).toFixed(2)); b.classList.toggle('on', i === k); });
  ['.st-words b', '.st-it', '.st-pr', '.st-ctl em'].forEach(function(s){ Q(s, h).forEach(function(x, i){ x.classList.toggle('on', i === k); }); });
  if (!auto) h.setAttribute('data-t', Date.now());
 }
 document.addEventListener('click', function(e){
  var t = e.target, h = near(t, '.S.L84 .hero.st'); if (!h) return;
  var k = +h.getAttribute('data-k') || 0;
  if (near(t, '.st-next')) stGo(h, k + 1);
  else if (near(t, '.st-prev')) stGo(h, k - 1);
  else { var em = near(t, '.st-ctl em,.st-bowl'); if (em) stGo(h, +em.getAttribute('data-i')); }
 });
 var sx = null;
 document.addEventListener('touchstart', function(e){ var h = near(e.target, '.S.L84 .hero.st'); sx = h ? { h: h, x: e.touches[0].clientX } : null; }, { passive: true });
 document.addEventListener('touchend', function(e){ if (!sx) return; var dx = e.changedTouches[0].clientX - sx.x; if (Math.abs(dx) > 40) stGo(sx.h, (+sx.h.getAttribute('data-k') || 0) + (dx < 0 ? 1 : -1)); sx = null; }, { passive: true });
 setInterval(function(){
  if (document.hidden || reduce) return;
  Q('.S.mo-lively.L84 .hero.st').forEach(function(h){
   var r = h.getBoundingClientRect(); if (!r.width || r.bottom < 0 || r.top > innerHeight) return;
   if (Date.now() - (+h.getAttribute('data-t') || 0) < 7000) return;
   stGo(h, (+h.getAttribute('data-k') || 0) + 1, true);
  });
 }, 4200);
})();

/* L85 Delivery Run · L86 Story Book · L87 Finder */
(function(){
 function near(t, s){ return t && t.closest ? t.closest(s) : null; }
 function Q(s, r){ return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
 var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
 function vis(el){ var r = el.getBoundingClientRect(); return r.width && r.bottom > 0 && r.top < innerHeight ? r : null; }
 function rupee(n){ return '₹' + n.toLocaleString('en-IN'); }

 /* ---- L85 ---- */
 function drSum(sec){
  var n = 0, sum = 0; Q('.dr-add', sec).forEach(function(a){ var c = +a.getAttribute('data-n') || 0; n += c; sum += c * (+(a.parentNode.querySelector('span').textContent.replace(/\D/g, '')) || 0); });
  var p = sec.querySelector('.dr-pill'); if (!p) return; p.querySelector('.dr-n').textContent = n; p.querySelector('.dr-sum').textContent = rupee(sum); p.classList.toggle('on', n > 0);
 }
 /* ---- L86 ---- */
 function sbGo(h, k){
  var n = +h.getAttribute('data-n') || 7; k = Math.max(0, Math.min(n, k)); h.setAttribute('data-k', k);
  Q('.sb-leaf', h).forEach(function(l){ l.classList.toggle('fl', +l.getAttribute('data-i') < k); });
  h.classList.toggle('open', k > 0);
  var pn = h.querySelector('.sb-pn'); if (pn) pn.textContent = k === 0 ? 'Cover' : k === 1 ? 'Contents' : k >= n ? 'The end' : 'Chapter ' + (k - 1);
 }
 /* ---- L87 ---- */
 function fdShow(sec, i){
  Q('.fd-q', sec).forEach(function(q, j){ q.classList.toggle('on', j === i); });
  sec.style.setProperty('--qp', Math.min(i, 3) / 3);
 }

 document.addEventListener('click', function(e){
  var t = e.target, x;
  /* Delivery Run */
  if ((x = near(t, '.S.L85 .dr-chips em'))){
   var m = near(x, '.dr-menu'); m.setAttribute('data-cat', x.getAttribute('data-c'));
   Q('.dr-chips em', m).forEach(function(c){ c.classList.toggle('on', c === x); });
   Q('.dr-tile', m).forEach(function(tl, i){ tl.classList.remove('in'); void tl.offsetWidth; tl.style.animationDelay = (i % 3) * 60 + 'ms'; tl.classList.add('in'); });
   return;
  }
  if ((x = near(t, '.S.L85 .dr-add'))){
   x.setAttribute('data-n', (+x.getAttribute('data-n') || 0) + 1); x.classList.remove('pop'); void x.offsetWidth; x.classList.add('pop');
   drSum(near(x, '.dr-menu')); return;
  }
  if ((x = near(t, '.S.L85 .dr-q i'))){
   var bq = x.parentNode.querySelector('b'); bq.textContent = Math.max(0, (+bq.textContent || 0) + (+x.getAttribute('data-d'))); return;
  }
  if ((x = near(t, '.S.L85 .dr-place'))){
   var ow = near(x, '.dr-ow'), ok = true;
   Q('.dr-f input', ow).forEach(function(inp){ var bad = inp.type === 'tel' ? !/^\d{10}$/.test(inp.value.replace(/\D/g, '')) : inp.value.trim().length < 5; inp.classList.toggle('bad', bad); if (bad) ok = false; });
   var msg = ow.querySelector('.dr-ok');
   if (!msg.getAttribute('data-ok')) msg.setAttribute('data-ok', msg.textContent);
   if (!ok){ msg.hidden = false; msg.style.color = '#d33'; msg.textContent = 'Please add your address and a 10-digit phone number. (Demo)'; return; }
   msg.style.color = ''; msg.textContent = msg.getAttribute('data-ok') || msg.textContent; msg.hidden = false; ow.classList.add('open'); return;
  }
  if ((x = near(t, '.S.L85 .dr-go'))){ var hm = near(x, '.S'); var mn = hm && hm.querySelector('.dr-menu'); if (mn) mn.scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
  /* Story Book */
  var h = near(t, '.S.L86 .hero.sb');
  if (h){
   var k = +h.getAttribute('data-k') || 0, li;
   if (near(t, '.sb-next')) sbGo(h, k + 1);
   else if (near(t, '.sb-prev')) sbGo(h, k - 1);
   else if ((li = near(t, '.sb-toc li'))) sbGo(h, +li.getAttribute('data-go'));
   else if (near(t, '.sb-openb')) sbGo(h, 1);
   else if ((li = near(t, '.sb-leaf'))) sbGo(h, li.classList.contains('fl') ? +li.getAttribute('data-i') : +li.getAttribute('data-i') + 1);
   else if (near(t, '.sb-base') && k > 0) sbGo(h, k - 1);
   h.setAttribute('data-t', Date.now()); return;
  }
  /* Finder */
  if ((x = near(t, '.S.L87 .fd-ans span'))){
   var sec = near(x, '.fd-quiz'), qi = +near(x, '.fd-q').getAttribute('data-n'), code = (sec.getAttribute('data-a') || '').slice(0, qi) + x.getAttribute('data-v');
   sec.setAttribute('data-a', code);
   if (qi < 2) fdShow(sec, qi + 1);
   else { fdShow(sec, 3); var r = parseInt(code, 2) % 6; Q('.fd-r', sec).forEach(function(el, j){ el.classList.toggle('on', j === r); }); }
   return;
  }
  if ((x = near(t, '.S.L87 .fd-again'))){ var s2 = near(x, '.fd-quiz'); s2.setAttribute('data-a', ''); Q('.fd-r', s2).forEach(function(el){ el.classList.remove('on'); }); fdShow(s2, 0); return; }
  if ((x = near(t, '.S.L87 .fd-add'))){ x.classList.toggle('on'); x.textContent = x.classList.contains('on') ? 'Added ✓' : 'Add'; return; }
  if ((x = near(t, '.S.L87 .fd-try'))){ var hs = near(x, '.S'), qz = hs && hs.querySelector('.fd-quiz'); if (qz) qz.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
 });
 document.addEventListener('mouseover', function(e){ var b = near(e.target, '.S.L85 .dr-place'); if (b) near(b, '.dr-ow').classList.add('peek'); });
 document.addEventListener('mouseout', function(e){ var b = near(e.target, '.S.L85 .dr-place'); if (b) near(b, '.dr-ow').classList.remove('peek'); });
 /* book: swipe, keys; finder: tilt */
 var sx = null;
 document.addEventListener('touchstart', function(e){ var h = near(e.target, '.S.L86 .hero.sb'); sx = h ? { h: h, x: e.touches[0].clientX } : null; }, { passive: true });
 document.addEventListener('touchend', function(e){ if (!sx) return; var dx = e.changedTouches[0].clientX - sx.x; if (Math.abs(dx) > 40){ sbGo(sx.h, (+sx.h.getAttribute('data-k') || 0) + (dx < 0 ? 1 : -1)); sx.h.setAttribute('data-sw', Date.now()); } sx = null; }, { passive: true });
 document.addEventListener('click', function(e){ var h = near(e.target, '.S.L86 .hero.sb'); if (h && Date.now() - (+h.getAttribute('data-sw') || 0) < 400){ e.stopImmediatePropagation(); } }, true);
 document.addEventListener('keydown', function(e){ if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return; Q('.S.L86 .hero.sb.open').forEach(function(h){ if (vis(h)) sbGo(h, (+h.getAttribute('data-k') || 0) + (e.key === 'ArrowRight' ? 1 : -1)); }); });
 document.addEventListener('pointermove', function(e){
  if (reduce || e.pointerType === 'touch') return;
  Q('.S.L86 .hero.sb,.S.L87 .hero.fd').forEach(function(h){
   var r = vis(h); if (!r) return; var px = (e.clientX - r.left) / r.width - .5, py = (e.clientY - r.top) / r.height - .5;
   if (px < -.6 || px > .6 || py < -.6 || py > .6) return;
   if (h.classList.contains('sb')){ var st = h.querySelector('.sb-stage'); st.style.setProperty('--ty', (px * 8).toFixed(2) + 'deg'); st.style.setProperty('--tx', (18 - py * 8).toFixed(2) + 'deg'); }
   else { var gl = h.querySelector('.fd-glass'); gl.style.setProperty('--ry', (px * 16).toFixed(2) + 'deg'); gl.style.setProperty('--rx', (-py * 10).toFixed(2) + 'deg'); Q('.fd-w1', h)[0].style.translate = (px * -24) + 'px 0'; Q('.fd-w2', h)[0].style.translate = (px * 24) + 'px 0'; }
  });
 });

 /* scroll-linked bits: route drawing + countdown, word lighting, card reveals, sticker drift */
 var paths = new WeakMap();
 function frame(){
  if (!document.hidden){
   Q('.S.L85 .dr-route').forEach(function(rt){
    var r = vis(rt); if (!r) return; var S = near(rt, '.S');
    var p = S && S.classList.contains('mo-static') || reduce ? 1 : Math.max(0, Math.min(1, (innerHeight * .85 - r.top) / (r.height + innerHeight * .25)));
    var path = rt.querySelector('.dr-path'), svg = rt.querySelector('svg');
    var L = paths.get(path); if (!L){ L = path.getTotalLength(); paths.set(path, L); rt.style.setProperty('--len', L); }
    rt.style.setProperty('--p', p.toFixed(4));
    var pt = path.getPointAtLength(L * p), sb = svg.getBoundingClientRect();
    rt.style.setProperty('--dx', (pt.x / 1000 * sb.width) + 'px'); rt.style.setProperty('--dy', (pt.y / 300 * sb.height) + 'px');
    Q('.dr-stop', rt).forEach(function(s, i){ s.classList.toggle('on', p >= [0, .3, .62, .97][i]); });
    var sec = Math.round(1500 * (1 - p)), tm = rt.querySelector('.dr-time'); if (tm) tm.textContent = String(Math.floor(sec / 60)).padStart(2, '0') + ':' + String(sec % 60).padStart(2, '0');
   });
   Q('.S.L85 .hero.dr').forEach(function(h){ var r = vis(h); if (!r) return; var y = Math.max(0, -r.top); var b = h.querySelector('.dr-ball'); if (b) b.style.setProperty('--spin', (y * .35) + 'deg'); Q('.dr-st', h).forEach(function(s, i){ s.style.translate = '0 ' + (-y * (.15 + i * .08)) + 'px'; }); });
   Q('.S.L87 .fd-words').forEach(function(w){ var r = vis(w); if (!r) return; var S = near(w, '.S'); var sp = Q('span', w), p = S && S.classList.contains('mo-static') || reduce ? 1 : Math.max(0, Math.min(1, (innerHeight * .9 - r.top) / (innerHeight * .6))); var n = Math.round(sp.length * p); sp.forEach(function(s, i){ s.classList.toggle('on', i < n); }); });
   Q('.S.L87 .fd-it:not(.in)').forEach(function(c, i){ var r = c.getBoundingClientRect(); if (r.width && r.top < innerHeight * .92) setTimeout(function(){ c.classList.add('in'); }, (i % 3) * 120); });
  }
  requestAnimationFrame(frame);
 }
 requestAnimationFrame(frame);
})();
