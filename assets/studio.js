(function () {
  var WA = "919940299543";
  var EMAIL = "info@sarvadharasai.in";
  var MUSIC_SRC = "assets/audio/bg-music.mp3";
  var MUSIC_VOL = 0.35;

  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());

  var THEMES = {
    warm: { bg: "#f7f1e6", ink: "#2a211c", accent: "#8c3a3a", soft: "#fffaf3", muted: "#6d6258" },
    clinic: { bg: "#f3f7f5", ink: "#1c2b28", accent: "#2f6f62", soft: "#ffffff", muted: "#5c6b66" },
    harbour: { bg: "#f3f6f8", ink: "#1a2430", accent: "#1f4e79", soft: "#ffffff", muted: "#5c6a78" },
    royal: { bg: "#fbf6ef", ink: "#2b1814", accent: "#7a1f2b", soft: "#fffdf8", muted: "#6e584c" },
    night: { bg: "#17151d", ink: "#f6f0e6", accent: "#e2b657", soft: "#241f2c", muted: "#cbbfae" }
  };

  var form = document.getElementById("studioForm");
  var screen = document.getElementById("pvScreen");
  var site = document.getElementById("pvSite");
  var ecard = document.getElementById("pvEcard");
  var status = document.getElementById("studioStatus");
  var logoUrl = "";
  var currentPanel = "home";
  var lastPages = "";

  function val(name) {
    var el = form.elements.namedItem(name);
    return el && el.value ? String(el.value).trim() : "";
  }
  function show(id, value, fallback) {
    var el = document.getElementById(id);
    if (!el) return;
    var typed = (value || "").trim();
    el.textContent = typed || fallback;
    el.classList.toggle("is-ghost", !typed);
  }
  function initials(name) {
    var parts = (name || "").trim().split(/\s+/).filter(Boolean);
    if (!parts.length) return "S";
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }
  function slug(name) {
    var s = (name || "").toLowerCase().replace(/[^a-z0-9]+/g, "");
    return (s || "yourbusiness").slice(0, 22) + ".in";
  }
  function checked(name) {
    var el = form.elements.namedItem(name);
    return el && el.value ? String(el.value) : "";
  }
  function paintPicks() {
    document.querySelectorAll(".picks label").forEach(function (label) {
      var input = label.querySelector("input");
      label.classList.toggle("is-on", !!(input && input.checked));
    });
  }
  function services() {
    return [val("s1"), val("s2"), val("s3")];
  }
  function autoTheme(name) {
    var order = ["warm", "clinic", "harbour", "royal", "night"];
    var n = 0;
    var s = name || "studio";
    for (var i = 0; i < s.length; i++) n = (n + s.charCodeAt(i)) % order.length;
    return order[n];
  }
  function systemCopy() {
    var business = val("business") || "Your business";
    var area = val("area") || "your town";
    var pack = val("package") || "";
    var offers = ["What we do", "Who it is for", "How to begin"];
    if (/catalogue/i.test(pack)) offers = ["The range", "Order on WhatsApp", "Ask for a quote"];
    else if (/e-card/i.test(pack)) offers = ["Call", "Save the card", "Share"];
    else if (/booking|enquir/i.test(pack)) offers = ["Ask", "Book a time", "WhatsApp"];
    else if (/wedding/i.test(pack)) offers = ["The day", "The details", "Say hello"];
    else if (/redesign/i.test(pack)) offers = ["A clearer look", "The same business", "Go live"];
    else if (/google|whatsapp/i.test(pack)) offers = ["Be found", "Message us", "Call"];
    else if (/maintenance/i.test(pack)) offers = ["Keep it live", "Small edits", "Renewal"];
    return { headline: business, about: business + " — " + area + ".", offers: offers };
  }
  function lineOr(typed, suggested) {
    return (typed || "").trim() || suggested;
  }
  function fillList(id, items, fallbacks) {
    var list = document.getElementById(id);
    if (!list) return;
    list.innerHTML = "";
    items.forEach(function (item, i) {
      var li = document.createElement("li");
      var typed = (item || "").trim();
      li.textContent = typed || fallbacks[i];
      if (!typed) li.className = "is-ghost";
      list.appendChild(li);
    });
  }
  function paintLogo(node) {
    if (!node) return;
    node.innerHTML = "";
    if (checked("logoMode") === "upload" && logoUrl) {
      var img = document.createElement("img");
      img.src = logoUrl;
      img.alt = "";
      node.appendChild(img);
      return;
    }
    node.textContent = initials(val("business"));
  }

  function render() {
    paintPicks();
    var themePick = document.getElementById("theme") ? document.getElementById("theme").value : "warm";
    var business = val("business");
    var themeName = themePick === "auto" ? autoTheme(business) : themePick;
    var theme = THEMES[themeName] || THEMES.warm;
    var accent = themePick === "auto" ? theme.accent : (val("accent") || theme.accent);
    if (themePick === "auto") {
      var accentEl = document.getElementById("accent");
      if (accentEl) accentEl.value = theme.accent;
    }
    var pages = checked("pages") || "1";
    var motion = checked("motion") || "animated";
    var pack = val("package") || "Not sure";
    var suggested = checked("wordsMode") === "auto" ? systemCopy() : null;
    screen.style.setProperty("--pv-bg", theme.bg);
    screen.style.setProperty("--pv-ink", theme.ink);
    screen.style.setProperty("--pv-accent", accent);
    screen.style.setProperty("--pv-soft", theme.soft);
    screen.style.setProperty("--pv-muted", theme.muted);
    screen.dataset.look = themeName;
    screen.classList.remove("is-static", "is-animated", "is-motion", "is-3d");
    screen.classList.add("is-" + motion);
    if (screen.getAttribute("data-motion") !== motion) {
      screen.setAttribute("data-motion", motion);
      screen.classList.remove("is-play");
      void screen.offsetWidth;
      screen.classList.add("is-play");
    }

    var headline = lineOr(val("headline"), suggested ? suggested.headline : "");
    var about = lineOr(val("about"), suggested ? suggested.about : "");
    show("pvBrand", business, "Your business");
    show("pvCardName", business, "Your business");
    show("pvHeadline", headline, "A website that feels like you");
    show("pvAbout", about, "A short line about what you do, and who it is for.");
    show("pvStory", about, "Your story sits on its own page when you choose three pages.");
    show("pvArea", val("area"), "Your town");
    show("pvCardLine", headline, "A line people remember");
    var phone = val("phone");
    show("pvPhone", phone, "Your phone");
    show("pvCardPhone", phone, "Your phone");
    paintLogo(document.getElementById("pvLogo"));
    paintLogo(document.getElementById("pvCardLogo"));
    document.getElementById("pvUrl").textContent = slug(business);

    var ownOffers = services();
    var offers = ownOffers.map(function (item, i) {
      var typed = (item || "").trim();
      if (typed) return typed;
      return suggested ? suggested.offers[i] : "";
    });
    var offerFallbacks = suggested ? suggested.offers : ["What you do", "Who it helps", "How to start"];
    fillList("pvOffers", offers, offerFallbacks);
    fillList("pvOffersAbout", offers, offerFallbacks);
    var tiles = document.getElementById("pvTiles");
    tiles.innerHTML = "";
    offers.forEach(function (item, i) {
      var tile = document.createElement("div");
      tile.className = "tile";
      var b = document.createElement("b");
      var typed = (ownOffers[i] || "").trim();
      b.textContent = (item || "").trim() || ["First offer", "Second offer", "Third offer"][i];
      if (!typed && !suggested) b.className = "is-ghost";
      tile.appendChild(b);
      tiles.appendChild(tile);
    });
    var catalogue = /catalogue/i.test(pack);
    document.getElementById("pvOffers").hidden = catalogue;
    tiles.hidden = !catalogue;

    var card = /e-card/i.test(pack);
    site.hidden = card;
    ecard.hidden = !card;

    var nav = document.getElementById("pvNav");
    nav.innerHTML = "";
    if (pages !== lastPages) {
      currentPanel = "home";
      lastPages = pages;
    }
    if (pages === "1") {
      document.getElementById("panel-home").hidden = false;
      document.getElementById("panel-about").hidden = true;
      document.getElementById("panel-contact").hidden = false;
    } else {
      var names = pages === "2" ? ["home", "contact"] : ["home", "about", "contact"];
      if (names.indexOf(currentPanel) === -1) currentPanel = "home";
      names.forEach(function (name) {
        var btn = document.createElement("button");
        btn.type = "button";
        btn.textContent = name === "home" ? "Home" : name === "about" ? "About" : "Contact";
        btn.setAttribute("data-panel", name);
        if (name === currentPanel) btn.className = "is-on";
        nav.appendChild(btn);
      });
      showPanel(currentPanel);
    }
    var live = document.getElementById("pvLive");
    var pageWord = pages === "1" ? "one page" : pages === "2" ? "two pages" : "three pages";
    var motionWord = { static: "still", animated: "gently animated", motion: "in motion", "3d": "with a 3D tilt" }[motion] || motion;
    live.textContent = "Your design · " + pageWord + " · " + motionWord + " · " + themeName;
    document.getElementById("logoFileLabel").hidden = checked("logoMode") !== "upload";
  }

  function showPanel(name) {
    currentPanel = name || "home";
    ["home", "about", "contact"].forEach(function (id) {
      var panel = document.getElementById("panel-" + id);
      if (!panel) return;
      var pages = checked("pages") || "1";
      if (pages === "1") panel.hidden = false;
      else if (pages === "2" && id === "about") panel.hidden = true;
      else panel.hidden = id !== name;
    });
    document.querySelectorAll("#pvNav button").forEach(function (btn) {
      btn.classList.toggle("is-on", btn.getAttribute("data-panel") === name);
    });
  }

  document.getElementById("pvNav").addEventListener("click", function (e) {
    var btn = e.target.closest("button");
    if (!btn) return;
    showPanel(btn.getAttribute("data-panel"));
  });

  document.querySelectorAll(".swatch").forEach(function (btn) {
    btn.addEventListener("click", function () {
      document.querySelectorAll(".swatch").forEach(function (b) { b.classList.remove("is-on"); });
      btn.classList.add("is-on");
      var theme = THEMES[btn.getAttribute("data-theme")];
      document.getElementById("theme").value = btn.getAttribute("data-theme");
      if (theme) document.getElementById("accent").value = theme.accent;
      render();
    });
  });

  form.addEventListener("input", render);
  form.addEventListener("change", render);
  var chooser = document.getElementById("svc");
  if (chooser) {
    chooser.addEventListener("input", render);
    chooser.addEventListener("change", render);
  }

  document.getElementById("logoFile").addEventListener("change", function (e) {
    var file = e.target.files && e.target.files[0];
    if (!file) return;
    if (logoUrl) URL.revokeObjectURL(logoUrl);
    logoUrl = URL.createObjectURL(file);
    render();
  });

  document.querySelectorAll(".device button").forEach(function (btn) {
    btn.addEventListener("click", function () {
      document.querySelectorAll(".device button").forEach(function (b) { b.classList.remove("is-on"); });
      btn.classList.add("is-on");
      document.getElementById("stage").classList.toggle("is-phone", btn.getAttribute("data-device") === "phone");
    });
  });

  function line(label, value) {
    var typed = (value || "").trim();
    return label + ": " + (typed || "(still to write)");
  }
  function brief() {
    var logo = checked("logoMode") === "upload"
      ? "I will send my logo on this chat."
      : "Please design a logo from the business name.";
    return [
      "Hello Sarvadhara Sai Web Designing, I would like a quote for this design.",
      "",
      line("Name", val("name")),
      line("Business", val("business")),
      line("Phone", val("phone")),
      line("Email", val("email")),
      line("Area", val("area")),
      "Package: " + (val("package") || "Not sure"),
      "Pages in the sketch: " + (checked("pages") === "1" ? "One" : checked("pages") === "2" ? "Two" : "Three"),
      "Motion: " + (checked("motion") || "animated"),
      "Theme: " + (document.getElementById("theme").value || "warm"),
      "Accent: " + (val("accent") || ""),
      "Logo: " + logo,
      line("Headline", val("headline") || (checked("wordsMode") === "auto" ? systemCopy().headline + " (suggested)" : "")),
      line("About", val("about") || (checked("wordsMode") === "auto" ? systemCopy().about + " (suggested)" : "")),
      "Offerings: " + (services().filter(Boolean).join("; ") || (checked("wordsMode") === "auto" ? systemCopy().offers.join("; ") + " (suggested)" : "(still to write)")),
      "",
      "I made this sketch on web.sarvadharasai.in. Please quote before anything goes live. I know the sketch is not the finished site."
    ].join("\n");
  }
  function ready() {
    if (!val("name") || !val("phone")) {
      status.textContent = "Please add your name and phone, so we can reply.";
      var svc = document.getElementById("svc");
      var tab = document.getElementById("svcTab");
      if (svc && svc.hidden && tab) tab.click();
      var missing = form.elements.namedItem(!val("name") ? "name" : "phone");
      if (missing && missing.focus) setTimeout(function () { missing.focus(); }, 40);
      return false;
    }
    status.textContent = "";
    return true;
  }
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (!ready()) return;
    window.open("https://wa.me/" + WA + "?text=" + encodeURIComponent(brief()), "_blank", "noopener");
    status.textContent = "WhatsApp is opening with your sketch. Attach the logo there if you have one.";
    if (window.SVConfirm) window.SVConfirm.enquiry({});
  });
  document.getElementById("studioEmail").addEventListener("click", function () {
    if (!ready()) return;
    var subject = "Website sketch — " + (val("business") || val("name"));
    window.location.href = "mailto:" + EMAIL + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(brief());
    status.textContent = "Your email app is opening with the same brief.";
    if (window.SVConfirm) window.SVConfirm.enquiry({});
  });

  render();

  var menu = document.getElementById("navToggle");
  var drawer = document.getElementById("navDrawer");
  var backdrop = document.getElementById("navBackdrop");
  function closeNav() {
    if (!drawer) return;
    drawer.hidden = true;
    backdrop.hidden = true;
    menu.setAttribute("aria-expanded", "false");
  }
  if (menu) {
    menu.addEventListener("click", function () {
      var open = drawer.hidden;
      drawer.hidden = !open;
      backdrop.hidden = !open;
      menu.setAttribute("aria-expanded", open ? "true" : "false");
    });
    drawer.querySelectorAll("a, button").forEach(function (el) {
      el.addEventListener("click", closeNav);
    });
    backdrop.addEventListener("click", closeNav);
  }

  var musicBtn = document.getElementById("musicToggle");
  var musicHint = document.getElementById("musicHint");
  var audio = null;
  var musicOn = false;
  try { musicOn = localStorage.getItem("ssw-music") === "on"; } catch (e) {}
  function ensureAudio() {
    if (audio) return audio;
    audio = new Audio(MUSIC_SRC);
    audio.loop = true;
    audio.preload = "none";
    audio.volume = 0;
    return audio;
  }
  function fadeTo(target, ms) {
    var a = ensureAudio();
    var start = a.volume;
    var t0 = performance.now();
    function step(now) {
      var t = Math.min(1, (now - t0) / ms);
      a.volume = start + (target - start) * t;
      if (t < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  function setMusicUI() {
    if (!musicBtn) return;
    musicBtn.classList.toggle("is-on", musicOn);
    musicBtn.setAttribute("aria-pressed", musicOn ? "true" : "false");
    var tip = musicBtn.querySelector(".wd-music-tip");
    if (tip) tip.textContent = musicOn ? "Music on — click to stop" : "Play music";
    musicBtn.setAttribute("aria-label", musicOn ? "Stop background music" : "Play background music");
  }
  function startMusic() {
    musicOn = true;
    try { localStorage.setItem("ssw-music", "on"); } catch (e) {}
    setMusicUI();
    if (musicHint) musicHint.classList.add("is-hidden");
    ensureAudio().play().then(function () { fadeTo(MUSIC_VOL, 900); }).catch(function () {
      musicOn = false;
      try { localStorage.setItem("ssw-music", "off"); } catch (e) {}
      setMusicUI();
    });
  }
  function stopMusic() {
    musicOn = false;
    try { localStorage.setItem("ssw-music", "off"); } catch (e) {}
    setMusicUI();
    if (!audio) return;
    fadeTo(0, 400);
    setTimeout(function () { if (!musicOn && audio) audio.pause(); }, 420);
  }
  if (musicBtn) {
    setMusicUI();
    musicBtn.addEventListener("click", function () {
      if (musicHint) musicHint.classList.add("is-hidden");
      try { localStorage.setItem("ssw-music-hint", "hidden"); } catch (e) {}
      if (musicOn) stopMusic();
      else startMusic();
    });
  }
  try {
    if (musicHint && localStorage.getItem("ssw-music-hint") === "hidden") musicHint.classList.add("is-hidden");
  } catch (e) {}

  var replay = document.getElementById("replay");
  if (replay) {
    replay.addEventListener("click", function () {
      try { sessionStorage.removeItem("ssw-origin"); } catch (e) {}
      location.href = location.pathname + "?film=1";
    });
  }

  var origin = document.getElementById("origin");
  var canvas = document.getElementById("bang");
  var video = document.getElementById("originVid");
  var skipBtn = document.getElementById("originSkip");
  var soundBtn = document.getElementById("originSound");
  var bar = document.getElementById("originBar");
  var live = document.getElementById("originLive");
  var lineEl = document.getElementById("originLine");
  var stopBang = false;
  var finished = false;
  var filmOn = false;
  var lastLine = "";

  function say(text) {
    if (!text || text === lastLine) return;
    lastLine = text;
    if (lineEl) {
      lineEl.textContent = text;
      lineEl.classList.remove("is-quiet");
    }
    if (live) live.textContent = text;
  }

  function finish() {
    if (finished) return;
    finished = true;
    stopBang = true;
    try { video.pause(); } catch (e) {}
    try { sessionStorage.setItem("ssw-origin", "seen"); } catch (e) {}
    document.documentElement.classList.remove("is-film");
    if (origin) origin.classList.add("is-leaving");
    if (live) live.textContent = "The studio is ready. Requirements on the left. Your design on the right.";
    var main = document.getElementById("main");
    if (main) main.removeAttribute("aria-hidden");
    setTimeout(function () { if (origin) origin.hidden = true; }, 720);
  }

  function revealFilm() {
    if (filmOn || finished) return;
    filmOn = true;
    video.style.opacity = "1";
    soundBtn.hidden = false;
    say("People learn to make, on the way to daylight.");
    var play = video.play();
    if (play && play.catch) play.catch(function () {});
  }

  function runBang() {
    var ctx = canvas.getContext("2d");
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var lastT = null;
    function size() {
      var nextW = Math.max(1, Math.round(window.innerWidth * dpr));
      var nextH = Math.max(1, Math.round(window.innerHeight * dpr));
      if (canvas.width === nextW && canvas.height === nextH) return;
      canvas.width = nextW;
      canvas.height = nextH;
      if (lastT != null) paint(lastT);
    }
    size();
    window.addEventListener("resize", size);
    function rnd(seed) {
      return function () {
        seed = (seed + 0x6D2B79F5) | 0;
        var x = Math.imul(seed ^ (seed >>> 15), 1 | seed);
        x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x;
        return ((x ^ (x >>> 14)) >>> 0) / 4294967296;
      };
    }
    var rand = rnd(11);
    var stars = [];
    for (var i = 0; i < 96; i++) {
      stars.push({ x: rand(), y: rand() * 0.82, r: 0.5 + rand() * 1.7, a: 0.3 + rand() * 0.7 });
    }
    var bits = [];
    var started = performance.now();
    var DUR = 16000;
    var revealed = false;

    function ease(n) {
      n = Math.max(0, Math.min(1, n));
      return n * n * (3 - 2 * n);
    }
    function drawWorld(x, y, r, fade) {
      var sea = ctx.createRadialGradient(x - r * 0.28, y - r * 0.32, r * 0.08, x, y, r);
      sea.addColorStop(0, "rgba(186,224,232," + fade + ")");
      sea.addColorStop(0.42, "rgba(46,116,168," + fade + ")");
      sea.addColorStop(1, "rgba(10,28,58," + fade + ")");
      ctx.fillStyle = sea;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "rgba(86,150,92," + (fade * 0.92) + ")";
      ctx.beginPath();
      ctx.ellipse(x - r * 0.12, y - r * 0.02, r * 0.36, r * 0.2, -0.45, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(x + r * 0.28, y + r * 0.18, r * 0.16, r * 0.1, 0.4, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "rgba(198,228,255," + (fade * 0.4) + ")";
      ctx.lineWidth = Math.max(2, r * 0.07);
      ctx.beginPath();
      ctx.arc(x, y, r * 1.08, 0, Math.PI * 2);
      ctx.stroke();
    }
    function drawSprout(x, y, g, r) {
      var hgt = r * 0.5 * g;
      ctx.strokeStyle = "rgba(126,176,98," + Math.min(1, g + 0.15) + ")";
      ctx.lineWidth = Math.max(2, r * 0.025);
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.quadraticCurveTo(x + r * 0.04, y - hgt * 0.45, x, y - hgt);
      ctx.stroke();
      ctx.fillStyle = "rgba(154,196,112," + Math.min(1, g) + ")";
      if (g > 0.3) {
        ctx.beginPath();
        ctx.ellipse(x - r * 0.1, y - hgt * 0.62, r * 0.11, r * 0.05, -0.7, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.ellipse(x + r * 0.1, y - hgt * 0.82, r * 0.1, r * 0.045, 0.55, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    function drawPerson(x, y, s, fade) {
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(s, s);
      ctx.globalAlpha = fade;
      ctx.fillStyle = "#f6f1e8";
      ctx.fillRect(-13, -48, 10, 48);
      ctx.fillRect(3, -48, 10, 48);
      ctx.beginPath();
      ctx.moveTo(-18, -100);
      ctx.lineTo(18, -100);
      ctx.lineTo(15, -46);
      ctx.lineTo(-15, -46);
      ctx.closePath();
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(-18, -96);
      ctx.lineTo(-36, -58);
      ctx.lineTo(-28, -54);
      ctx.lineTo(-12, -88);
      ctx.closePath();
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(18, -96);
      ctx.lineTo(36, -58);
      ctx.lineTo(28, -54);
      ctx.lineTo(12, -88);
      ctx.closePath();
      ctx.fill();
      ctx.beginPath();
      ctx.arc(0, -118, 16, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    function frame(now) {
      if (stopBang) return;
      var t = Math.min(1, (now - started) / DUR);
      lastT = t;
      paint(t);
      if (t < 1) requestAnimationFrame(frame);
      else {
        canvas.style.transition = "opacity .9s ease";
        canvas.style.opacity = "0";
      }
    }
    function paint(t) {
      var w = canvas.width;
      var h = canvas.height;
      var cx = w / 2;
      var cy = h / 2;
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = "#05040a";
      ctx.fillRect(0, 0, w, h);
      var radius = 0;
      var alpha = 0;
      var bang = 0;
      if (t < 0.16) {
        var u = t / 0.16;
        alpha = 0.75 + u * 0.25;
        radius = (2.4 + u * 2.2) * dpr;
        say("In the dark, one point of light.");
      } else if (t < 0.32) {
        var swell = (t - 0.16) / 0.16;
        alpha = 1;
        radius = (5 + swell * swell * 64) * dpr;
        say("It gathers.");
      } else if (t < 0.48) {
        bang = ease((t - 0.32) / 0.16);
        alpha = 1;
        radius = (70 * dpr) + bang * bang * Math.max(w, h) * 0.58;
        say("The Big Bang.");
        if (!bits.length) {
          for (var n = 0; n < 70; n++) {
            bits.push({
              ang: rand() * Math.PI * 2,
              dist: (0.18 + rand() * 0.82) * Math.max(w, h) * 0.5,
              size: (1 + rand() * 2.2) * dpr,
              warm: rand() > 0.4
            });
          }
        }
      } else {
        say(t < 0.62 ? "Stars." : t < 0.74 ? "A world." : t < 0.86 ? "Life." : "A person.");
      }
      if (radius > 0 && alpha > 0 && t < 0.56) {
        var glow = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.max(radius * 2.8, 8));
        var fadeGlow = t < 0.48 ? alpha : alpha * (1 - (t - 0.48) / 0.08);
        glow.addColorStop(0, "rgba(255,248,236," + fadeGlow + ")");
        glow.addColorStop(0.2, "rgba(255,196,120," + (fadeGlow * 0.8) + ")");
        glow.addColorStop(0.5, "rgba(255,110,50," + (fadeGlow * 0.22) + ")");
        glow.addColorStop(1, "rgba(5,4,10,0)");
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(cx, cy, Math.max(radius * 2.8, 8), 0, Math.PI * 2);
        ctx.fill();
        if (t < 0.32) {
          ctx.fillStyle = "rgba(255,252,245," + alpha + ")";
          ctx.beginPath();
          ctx.arc(cx, cy, Math.max(radius * 0.5, 2 * dpr), 0, Math.PI * 2);
          ctx.fill();
        }
      }
      if (bits.length && t < 0.62) {
        var life = Math.min(1, (t - 0.32) / 0.18);
        var left = t < 0.48 ? 1 : 1 - (t - 0.48) / 0.14;
        bits.forEach(function (bit) {
          var x = cx + Math.cos(bit.ang) * bit.dist * life;
          var y = cy + Math.sin(bit.ang) * bit.dist * life;
          ctx.fillStyle = bit.warm ? "rgba(255,214,150," + left + ")" : "rgba(255,255,255," + left + ")";
          ctx.beginPath();
          ctx.arc(x, y, bit.size, 0, Math.PI * 2);
          ctx.fill();
        });
      }
      var starIn = ease((t - 0.46) / 0.12);
      if (starIn > 0) {
        stars.forEach(function (star) {
          ctx.fillStyle = "rgba(255,248,236," + (star.a * starIn) + ")";
          ctx.beginPath();
          ctx.arc(star.x * w, star.y * h, star.r * dpr, 0, Math.PI * 2);
          ctx.fill();
        });
      }
      var worldIn = ease((t - 0.58) / 0.12);
      if (worldIn > 0) {
        var shrink = ease((t - 0.84) / 0.12);
        var wr = Math.min(w, h) * (0.1 + worldIn * 0.2) * (1 - shrink * 0.7);
        var wy = h * (0.44 - shrink * 0.32);
        drawWorld(cx, wy, wr, 0.4 + worldIn * 0.6);
        var grow = ease((t - 0.72) / 0.1);
        if (grow > 0 && shrink < 0.7) {
          drawSprout(cx, wy + wr * 0.2, grow * (1 - shrink), wr);
        }
      }
      var person = ease((t - 0.84) / 0.12);
      if (person > 0) {
        var ground = h * 0.76;
        ctx.strokeStyle = "rgba(246,241,232," + (person * 0.35) + ")";
        ctx.lineWidth = 1.5 * dpr;
        ctx.beginPath();
        ctx.moveTo(w * 0.28, ground);
        ctx.lineTo(w * 0.72, ground);
        ctx.stroke();
        drawPerson(cx, ground, Math.min(w, h) * 0.0035, person);
      }
      if (!revealed && t >= 0.98) {
        revealed = true;
        revealFilm();
      }
    }
    requestAnimationFrame(frame);
  }

  if (skipBtn) skipBtn.addEventListener("click", finish);
  if (soundBtn) {
    soundBtn.addEventListener("click", function () {
      video.muted = !video.muted;
      soundBtn.textContent = video.muted ? "Sound" : "Sound on";
      soundBtn.setAttribute("aria-pressed", video.muted ? "false" : "true");
      if (!video.muted) {
        var p = video.play();
        if (p && p.catch) p.catch(function () { video.muted = true; soundBtn.textContent = "Sound"; });
      }
    });
  }
  if (video) {
    video.addEventListener("timeupdate", function () {
      if (!video.duration) return;
      if (bar) bar.style.transform = "scaleX(" + Math.min(1, video.currentTime / video.duration) + ")";
      if (!filmOn || !lineEl) return;
      if (video.currentTime > video.duration - 4.5) {
        say("Daylight.");
        lineEl.classList.add("is-day");
        if (origin) origin.classList.add("is-day");
      } else if (video.currentTime > 6.5) {
        lineEl.classList.add("is-quiet");
      }
    });
    video.addEventListener("ended", finish);
    video.addEventListener("error", finish);
  }

  if (!document.documentElement.classList.contains("origin-skip")) {
    var main = document.getElementById("main");
    if (main) main.setAttribute("aria-hidden", "true");
    if (canvas) canvas.hidden = true;
    revealFilm();
  } else if (origin) {
    origin.hidden = true;
  }
})();
