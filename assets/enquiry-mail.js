/* Emails a customer enquiry to the studio inbox, sends the customer a confirmation copy,
   makes an acknowledgement number and shows the acknowledgement pop-up. */
(function(){
  'use strict';
  var INBOX = 'info@sarvadharasai.in';

  /* prefix: a short code for the service, e.g. LOGO, WEBT (website + template), WEBF (website form only) */
  function ref(prefix){
    var d = new Date();
    function p(n){ return (n < 10 ? '0' : '') + n; }
    var n = '';
    for(var i = 0; i < 4; i++) n += Math.floor(Math.random() * 36).toString(36);
    return (prefix || 'SSW') + '-' + d.getFullYear() + p(d.getMonth() + 1) + p(d.getDate()) + '-' + n.toUpperCase();
  }

  function mailto(subject, body){
    var sub = subject || 'Enquiry';
    var text = body || '';
    var head = 'mailto:' + INBOX + '?subject=' + encodeURIComponent(sub) + '&body=';
    var encoded = encodeURIComponent(text);
    if((head + encoded).length <= 1800) return head + encoded;
    var short = 'Reference: ' + sub + '\n\nThe full message is on the form. Please quote this reference.\n\n' + text.slice(0, 700);
    return head + encodeURIComponent(short);
  }

  /* the confirmation email the customer receives (only when they gave an email address) */
  function customerCopy(fields){
    return 'Dear ' + (fields.name || 'customer') + ',\n\n'
      + 'Thank you for contacting Sarvadhara Sai. We have received your ' + (fields.product || 'enquiry') + ' request.\n\n'
      + 'Your acknowledgement number: ' + (fields.reference || '') + '\n\n'
      + 'One of our team at Sarvadhara Sai will be in touch with you soon. For anything in future, write to '
      + INBOX + ' and quote your acknowledgement number.\n\n'
      + 'Warm regards,\nSarvadhara Sai Web Designing\nhttps://web.sarvadharasai.in';
  }

  var W3KEY = 'a07e5e28-f1b8-428a-83e3-fac807c51c32';
  function send(fields){
    fields = fields || {};
    var payload = {
      _subject: fields.subject || ('Enquiry ' + (fields.reference || '')),
      _captcha: 'false',
      _template: 'box',
      _replyto: fields.email || ''
    };
    /* FormSubmit does not allow _autoresponse on forms sent from a page script, so the customer
       is copied in (_cc) instead; the email opens with a thank-you note and their number. */
    if(fields.email && fields.email.toLowerCase() !== INBOX) payload._cc = fields.email;
    ['reference', 'name', 'phone', 'email', 'product', 'message'].forEach(function(k){
      if(fields[k]) payload[k] = String(fields[k]);
    });
    var plainMessage = payload.message;
    /* the customer letter goes first only in the FormSubmit copy, because only FormSubmit also mails the customer (_cc) */
    if(fields.email && payload.message) payload.message = customerCopy(fields) + '\n\n----------------------------------------\nYOUR REQUEST\n\n' + payload.message;
    var extra = fields.extra || {};
    Object.keys(extra).forEach(function(k){
      if(extra[k]) payload[k] = String(extra[k]);
    });
    /* 1st choice: Web3Forms (free, 250 a month). If it refuses (monthly limit reached, error)
       or does not answer in 12 seconds, the same request goes to FormSubmit (free, no monthly cap). */
    var W3 = window.SSW_W3_KEY || W3KEY;
    var fs = {}; Object.keys(payload).forEach(function(k){ fs[k] = payload[k]; });
    if(!W3) return post('https://formsubmit.co/ajax/' + INBOX, fs, 'FormSubmit');
    var w3 = {}; Object.keys(payload).forEach(function(k){ if(k.charAt(0) !== '_') w3[k] = payload[k]; });
    if(plainMessage) w3.message = plainMessage;
    w3.access_key = W3; w3.subject = payload._subject; w3.from_name = 'Sarvadhara Sai website';
    if(fields.email) w3.replyto = fields.email;
    return post('https://api.web3forms.com/submit', w3, 'Web3Forms').catch(function(e){
      try{ console.warn('Web3Forms failed, trying FormSubmit:', e && e.message); }catch(x){}
      return post('https://formsubmit.co/ajax/' + INBOX, fs, 'FormSubmit');
    });
  }

  function post(url, body, via){
    var ctl = window.AbortController ? new AbortController() : null;
    var timer = ctl ? setTimeout(function(){ ctl.abort(); }, 12000) : 0;
    return fetch(url, {
      method: 'POST',
      signal: ctl ? ctl.signal : undefined,
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify(body)
    }).then(function(r){
      return r.text().then(function(t){
        clearTimeout(timer);
        var j = {};
        try { j = JSON.parse(t); } catch(e) {}
        var message = (j && (j.message || j.error)) || '';
        var success = j && (j.success === true || j.success === 'true');
        var activation = /activat/i.test(String(message));
        if(!r.ok || !success || activation){
          try{ console.warn('Enquiry not sent via ' + via + ':', r.status, message); }catch(e){}
          var err = new Error(via + ': ' + (message || ('HTTP ' + r.status)));
          err.activation = activation;
          throw err;
        }
        j.via = via;
        return j;
      });
    }, function(e){ clearTimeout(timer); throw new Error(via + ': ' + (e && e.name === 'AbortError' ? 'no answer' : 'network')); });
  }

  /* acknowledgement pop-up: opts {ok, reference, service, email, mailHref} */
  var CSS = '#sswAck{position:fixed;inset:0;z-index:9999;display:grid;place-items:center;padding:18px;background:rgba(6,4,3,.72);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);animation:sswFade .3s ease}'
   + '#sswAck .bx{position:relative;width:min(460px,100%);padding:30px 26px 24px;border-radius:24px;text-align:center;color:#f4ecdf;font-family:Poppins,system-ui,sans-serif;'
   + 'background:radial-gradient(ellipse at 50% 0%,rgba(217,179,106,.22),transparent 60%),linear-gradient(160deg,#211910,#0e0a07);border:1px solid rgba(217,179,106,.55);box-shadow:0 30px 80px rgba(0,0,0,.7),0 0 60px rgba(217,179,106,.18);animation:sswPop .55s cubic-bezier(.2,1.4,.4,1)}'
   + '#sswAck .tick{width:76px;height:76px;margin:0 auto 14px;border-radius:50%;display:grid;place-items:center;background:linear-gradient(135deg,#f3dfa8,#d9b36a);box-shadow:0 0 0 8px rgba(217,179,106,.15),0 0 40px rgba(217,179,106,.45)}'
   + '#sswAck .tick svg{width:38px;height:38px}#sswAck .tick path{stroke:#1a130b;stroke-width:3.2;fill:none;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:40;stroke-dashoffset:40;animation:sswDraw .6s .25s ease forwards}'
   + '#sswAck.fail .tick{background:linear-gradient(135deg,#f3c9a8,#c9784a)}#sswAck.fail .tick path{stroke-dasharray:none;stroke-dashoffset:0;animation:none}'
   + '#sswAck h2{margin:0 0 6px;font:500 1.6rem/1.2 Playfair,Georgia,serif;color:#fff}'
   + '#sswAck p{margin:0 0 12px;font-size:.92rem;line-height:1.55;color:#d9cdb8}'
   + '#sswAck .ref{margin:14px 0;padding:12px;border-radius:14px;background:rgba(0,0,0,.35);border:1px dashed rgba(217,179,106,.6)}'
   + '#sswAck .ref small{display:block;font-size:.68rem;letter-spacing:.2em;text-transform:uppercase;color:#d9b36a}'
   + '#sswAck .ref b{display:block;margin-top:4px;font-size:1.25rem;letter-spacing:.06em;color:#f3dfa8}'
   + '#sswAck a.em{color:#f3dfa8;font-weight:600}'
   + '#sswAck .row{display:flex;gap:8px;margin-top:16px}#sswAck .row>*{flex:1;padding:12px;border-radius:12px;font:600 .88rem Poppins,sans-serif;cursor:pointer;text-decoration:none;text-align:center}'
   + '#sswAck .cp{border:1px solid rgba(217,179,106,.5);background:none;color:#f3dfa8}#sswAck .ok{border:0;background:linear-gradient(135deg,#f3dfa8,#d9b36a);color:#1a130b}'
   + '#sswAck .spark{position:absolute;width:6px;height:6px;border-radius:50%;background:#f3dfa8;opacity:0;animation:sswSpark 1.4s ease-out forwards}'
   + '@keyframes sswFade{from{opacity:0}}@keyframes sswPop{from{opacity:0;transform:translateY(24px) scale(.92)}}@keyframes sswDraw{to{stroke-dashoffset:0}}'
   + '@keyframes sswSpark{0%{opacity:1;transform:translate(0,0)}100%{opacity:0;transform:translate(var(--x),var(--y))}}'
   + '@media (prefers-reduced-motion:reduce){#sswAck,#sswAck *{animation:none!important}#sswAck .tick path{stroke-dashoffset:0}}';

  function popup(o){
    o = o || {};
    if(!document.getElementById('sswAckCss')){ var st = document.createElement('style'); st.id = 'sswAckCss'; st.textContent = CSS; document.head.appendChild(st); }
    var old = document.getElementById('sswAck'); if(old) old.remove();
    var w = document.createElement('div'); w.id = 'sswAck'; w.setAttribute('role', 'dialog'); w.setAttribute('aria-modal', 'true'); w.setAttribute('aria-labelledby', 'sswAckT');
    if(!o.ok) w.className = 'fail';
    function esc(s){ return String(s || '').replace(/[&<>"]/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }
    var lead = o.ok
      ? 'Thank you! Your ' + esc(o.service || 'request') + ' has been submitted successfully. One of our team at Sarvadhara Sai will be in touch with you soon.'
        + (o.email ? ' We will reply to <b>' + esc(o.email) + '</b>.' : '')
      : 'We could not send your request from this page. Please email it to us and quote this number, and we will take it from there.';
    w.innerHTML = '<div class="bx"><div class="tick"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + (o.ok ? 'M5 12.5l4.2 4.2L19 7' : 'M12 6v7M12 17.5v.5') + '"/></svg></div>'
      + '<h2 id="sswAckT">' + (o.ok ? 'Request received' : 'Almost there') + '</h2>'
      + '<p>' + lead + '</p>'
      + '<div class="ref"><small>Your acknowledgement number</small><b>' + esc(o.reference) + '</b></div>'
      + '<p>For anything in future, write to <a class="em" href="mailto:' + INBOX + '">' + INBOX + '</a> and quote this number.</p>'
      + '<div class="row"><button type="button" class="cp">Copy number</button>'
      + (o.ok ? '<button type="button" class="ok">Done</button>' : '<a class="ok" href="' + esc(o.mailHref || ('mailto:' + INBOX)) + '">Email us</a>') + '</div>'
      + '</div>';
    document.body.appendChild(w);
    var bx = w.querySelector('.bx');
    if(o.ok) for(var i = 0; i < 18; i++){ var s = document.createElement('i'); s.className = 'spark'; var a = Math.random() * 6.28, d = 60 + Math.random() * 70;
      s.style.left = '50%'; s.style.top = '64px'; s.style.setProperty('--x', Math.cos(a) * d + 'px'); s.style.setProperty('--y', Math.sin(a) * d + 'px'); s.style.animationDelay = (.2 + Math.random() * .3) + 's'; bx.appendChild(s); }
    function close(){ w.remove(); if(o.onClose) o.onClose(); }
    w.querySelector('.cp').addEventListener('click', function(){ var b = this; try{ navigator.clipboard.writeText(o.reference).then(function(){ b.textContent = 'Copied ✓'; }, function(){ b.textContent = o.reference; }); }catch(e){ b.textContent = o.reference; } });
    var ok = w.querySelector('button.ok'); if(ok){ ok.addEventListener('click', close); ok.focus(); }
    w.addEventListener('click', function(e){ if(e.target === w) close(); });
    document.addEventListener('keydown', function k(e){ if(e.key === 'Escape'){ close(); document.removeEventListener('keydown', k); } });
  }

  window.SSWMail = { inbox: INBOX, ref: ref, send: send, mailto: mailto, popup: popup };
})();
