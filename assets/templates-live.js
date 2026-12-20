/* Live effects for templates that need a little script (Fluid Light L54, Text Scramble L56 and Living Window L62).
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
