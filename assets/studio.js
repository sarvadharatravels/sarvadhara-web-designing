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
    var el = form.querySelector('input[name="' + name + '"]:checked');
    return el ? el.value : "";
  }
  function paintPicks() {
    form.querySelectorAll(".picks label").forEach(function (label) {
      var input = label.querySelector("input");
      label.classList.toggle("is-on", !!(input && input.checked));
    });
  }
  function services() {
    return [val("s1"), val("s2"), val("s3")];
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
    var themeName = document.getElementById("theme") ? document.getElementById("theme").value : "warm";
    var theme = THEMES[themeName] || THEMES.warm;
    var accent = val("accent") || theme.accent;
    var business = val("business");
    var pages = checked("pages") || "1";
    var motion = checked("motion") || "animated";
    var pack = val("package") || "Not sure";
    screen.style.setProperty("--pv-bg", theme.bg);
    screen.style.setProperty("--pv-ink", theme.ink);
    screen.style.setProperty("--pv-accent", accent);
    screen.style.setProperty("--pv-soft", theme.soft);
    screen.style.setProperty("--pv-muted", theme.muted);
    screen.classList.remove("is-static", "is-animated", "is-motion", "is-3d");
    screen.classList.add("is-" + motion);

    show("pvBrand", business, "Your business");
    show("pvCardName", business, "Your business");
    show("pvHeadline", val("headline"), "A website that feels like you");
    show("pvAbout", val("about"), "A short line about what you do, and who it is for.");
    show("pvStory", val("about"), "Your story sits on its own page when you choose three pages.");
    show("pvArea", val("area"), "Your town");
    show("pvCardLine", val("headline"), "A line people remember");
    var phone = val("phone");
    show("pvPhone", phone, "Your phone");
    show("pvCardPhone", phone, "Your phone");
    paintLogo(document.getElementById("pvLogo"));
    paintLogo(document.getElementById("pvCardLogo"));
    document.getElementById("pvUrl").textContent = "sketch · " + slug(business);

    var offers = services();
    fillList("pvOffers", offers, ["What you do", "Who it helps", "How to start"]);
    fillList("pvOffersAbout", offers, ["What you do", "Who it helps", "How to start"]);
    var tiles = document.getElementById("pvTiles");
    tiles.innerHTML = "";
    offers.forEach(function (item, i) {
      var tile = document.createElement("div");
      tile.className = "tile";
      var b = document.createElement("b");
      var typed = (item || "").trim();
      b.textContent = typed || ["First offer", "Second offer", "Third offer"][i];
      if (!typed) b.className = "is-ghost";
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
    live.textContent = "Sketch · " + pageWord + " · " + motionWord + " · " + themeName;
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
      line("Headline", val("headline")),
      line("About", val("about")),
      "Offerings: " + (services().filter(Boolean).join("; ") || "(still to write)"),
      "",
      "I made this sketch on web.sarvadharasai.in. Please quote before anything goes live. I know the sketch is not the finished site."
    ].join("\n");
  }
  function ready() {
    if (!val("name") || !val("phone")) {
      status.textContent = "Please add your name and phone, so we can reply.";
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
  var stopBang = false;
  var finished = false;
  var filmOn = false;

  function finish() {
    if (finished) return;
    finished = true;
    stopBang = true;
    try { video.pause(); } catch (e) {}
    try { sessionStorage.setItem("ssw-origin", "seen"); } catch (e) {}
    document.documentElement.classList.remove("is-film");
    if (origin) origin.classList.add("is-leaving");
    if (live) live.textContent = "The design studio is ready. Choose on the left. The sketch on the right follows you.";
    var main = document.getElementById("main");
    if (main) main.removeAttribute("aria-hidden");
    setTimeout(function () { if (origin) origin.hidden = true; }, 720);
  }

  function revealFilm() {
    if (filmOn || finished) return;
    filmOn = true;
    video.style.opacity = "1";
    soundBtn.hidden = false;
    if (live) live.textContent = "The film is playing. The studio opens when it ends.";
    var play = video.play();
    if (play && play.catch) play.catch(function () {});
  }

  function runBang() {
    var ctx = canvas.getContext("2d");
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    function size() {
      canvas.width = Math.max(1, window.innerWidth * dpr);
      canvas.height = Math.max(1, window.innerHeight * dpr);
    }
    size();
    window.addEventListener("resize", size);
    var bits = [];
    var started = performance.now();
    var DUR = 5600;
    var revealed = false;
    function frame(now) {
      if (stopBang) return;
      var t = Math.min(1, (now - started) / DUR);
      var w = canvas.width;
      var h = canvas.height;
      var cx = w / 2;
      var cy = h / 2;
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = "#05040a";
      ctx.fillRect(0, 0, w, h);
      var radius = 0;
      var alpha = 0;
      if (t < 0.34) {
        var u = t / 0.34;
        alpha = 0.7 + u * 0.3;
        radius = (2.6 + u * 2.4) * dpr;
      } else if (t < 0.62) {
        var g = (t - 0.34) / 0.28;
        alpha = 1;
        radius = (5.4 + g * g * 70) * dpr;
      } else {
        var e = (t - 0.62) / 0.38;
        var boom = e * e;
        alpha = 1;
        radius = (75 * dpr) + boom * Math.max(w, h) * 0.62;
        if (!bits.length) {
          for (var i = 0; i < 72; i++) {
            bits.push({
              ang: Math.random() * Math.PI * 2,
              dist: (0.2 + Math.random() * 0.8) * Math.max(w, h) * 0.55,
              size: (1 + Math.random() * 2.4) * dpr,
              warm: Math.random() > 0.35
            });
          }
        }
      }
      if (radius > 0 && alpha > 0) {
        var glow = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.max(radius * 3.2, 4));
        glow.addColorStop(0, "rgba(255,248,236," + alpha + ")");
        glow.addColorStop(0.18, "rgba(255,196,120," + (alpha * 0.85) + ")");
        glow.addColorStop(0.45, "rgba(255,120,60," + (alpha * 0.25) + ")");
        glow.addColorStop(1, "rgba(5,4,10,0)");
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(cx, cy, Math.max(radius * 3.2, 4), 0, Math.PI * 2);
        ctx.fill();
        if (t < 0.62) {
          ctx.fillStyle = "rgba(255,252,245," + alpha + ")";
          ctx.beginPath();
          ctx.arc(cx, cy, Math.max(radius * 0.55, 2 * dpr), 0, Math.PI * 2);
          ctx.fill();
        }
      }
      if (bits.length) {
        var life = Math.min(1, (t - 0.62) / 0.3);
        bits.forEach(function (bit) {
          var x = cx + Math.cos(bit.ang) * bit.dist * life;
          var y = cy + Math.sin(bit.ang) * bit.dist * life;
          ctx.fillStyle = bit.warm ? "rgba(255,214,150," + (1 - life) + ")" : "rgba(255,255,255," + (1 - life) + ")";
          ctx.beginPath();
          ctx.arc(x, y, bit.size, 0, Math.PI * 2);
          ctx.fill();
        });
        ctx.strokeStyle = "rgba(255,236,210," + (1 - life) * 0.8 + ")";
        ctx.lineWidth = 2 * dpr;
        ctx.beginPath();
        ctx.arc(cx, cy, radius * 1.05, 0, Math.PI * 2);
        ctx.stroke();
      }
      if (!revealed && t >= 0.84) {
        revealed = true;
        revealFilm();
      }
      if (t < 1) requestAnimationFrame(frame);
      else {
        canvas.style.transition = "opacity .8s ease";
        canvas.style.opacity = "0";
      }
    }
    if (live) live.textContent = "The opening starts in the dark, as a single point of light.";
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
      if (!bar || !video.duration) return;
      bar.style.transform = "scaleX(" + Math.min(1, video.currentTime / video.duration) + ")";
    });
    video.addEventListener("ended", finish);
    video.addEventListener("error", finish);
  }

  if (!document.documentElement.classList.contains("origin-skip")) {
    var main = document.getElementById("main");
    if (main) main.setAttribute("aria-hidden", "true");
    runBang();
  } else if (origin) {
    origin.hidden = true;
  }
})();
