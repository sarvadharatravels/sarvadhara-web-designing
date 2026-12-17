/* Emails a customer enquiry to the studio inbox and makes a reference number. */
(function(){
  'use strict';
  var INBOX = 'info@sarvadharasai.in';

  function ref(){
    var d = new Date();
    function p(n){ return (n < 10 ? '0' : '') + n; }
    var n = '';
    for(var i = 0; i < 4; i++) n += Math.floor(Math.random() * 36).toString(36);
    return 'SSW-' + d.getFullYear() + p(d.getMonth() + 1) + p(d.getDate()) + '-' + n.toUpperCase();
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

  function send(fields){
    fields = fields || {};
    var payload = {
      _subject: fields.subject || ('Enquiry ' + (fields.reference || '')),
      _captcha: 'false',
      _template: 'box',
      _replyto: fields.email || ''
    };
    ['reference', 'name', 'phone', 'email', 'product', 'message'].forEach(function(k){
      if(fields[k]) payload[k] = String(fields[k]);
    });
    var extra = fields.extra || {};
    Object.keys(extra).forEach(function(k){
      if(extra[k]) payload[k] = String(extra[k]);
    });
    return fetch('https://formsubmit.co/ajax/' + INBOX, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify(payload)
    }).then(function(r){
      return r.text().then(function(t){
        var j = {};
        try { j = JSON.parse(t); } catch(e) {}
        var message = (j && (j.message || j.error)) || '';
        var success = j && (j.success === true || j.success === 'true');
        var activation = /activat/i.test(String(message));
        if(!r.ok || !success || activation){
          var err = new Error(message || 'send failed');
          err.activation = activation;
          throw err;
        }
        return j;
      });
    });
  }

  window.SSWMail = { inbox: INBOX, ref: ref, send: send, mailto: mailto };
})();
