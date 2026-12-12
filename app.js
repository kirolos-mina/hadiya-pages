/* ============ هدية — صفحات بتتقلب (app) ============ */
(function () {
  "use strict";

  /* ---------- القيم الافتراضية لو content.json ناقص أو مش موجود ---------- */
  var DEFAULTS = {
    pageTitle: "A little gift",
    codeWord: "31/1/2026",
    gateHint: "الجواب دا سر.....",
    gatePlaceholder: "Enter password",
    gateError: "إيه، إنتي مش فاكرة أول يوم كلمتك؟ 🤨",
    envelopeScript: "A little gift",
    envelopeButton: "Open it",
    nameTitle: "Dodo",
    nameSongNow: "الأغنية شغالة دلوقتي 😍",
    secretLine: "مش عارف أقولك قد إيه بحبك، فعملتلك موقع 😄",
    lockDate: "",
    counterSince: "2026-01-31",
    letterTop: "Happy message",
    letterTitle: "my fav person",
    letterBody: "دي أول سطر في الرسالة.\nغيّر الكلام من ملف content.json.",
    filmTitle: "Moments",
    filmNote: "Swipe to see the rest",
    filmCaption: "حطيت الصور دي عشان ملناش صور مع بعض 😂",
    filmButton: "Listen to our song",
    photos: [],
    songVideoId: "mklHocHtsT8",
    songPlay: "Play the song",
    songPause: "Pause the song",
    music: "music-christmas.mp3",
    mapLine: "مش معاكي خريطة؟ لأني كل شوية بتوه في عينيكي.",
    noteTitle: "Write back",
    noteSub: "Tell me what you think",
    notePlaceholder: "Write anything…",
    noteButton: "Send",
    noteEmptyHint: "Write something first",
    noteEndpoint: "https://formsubmit.co/ajax/cb229a550a3c219cfb5852b3ea506148",
    noteSuccess: "وصلتني 🤍",
    noteFail: "Couldn't send that. Try again?",
    againHint: "دوسي على الزرار دا 👇\nودوسي على دودو دوسة طويلة في أول صفحة",
    againLabel: "Start over",
    counterFormat: "{n} / {total}",
    credit: ""
  };

  var $ = function (id) { return document.getElementById(id); };
  var deck, dotsEl, counterEl, prevBtn, nextBtn, audio, musicBtn, disc;
  var pageCount = 0, current = 0, ticking = false, counterFormat = "{n} / {total}";
  var noteEndpoint = "", noteSuccess = "", noteFail = "";

  function setText(id, value) {
    var el = $(id);
    if (el && value != null) el.textContent = value;
  }

  /* ---------- قراءة المحتوى ---------- */
  function merge(base, extra) {
    var out = {}, k;
    for (k in base) if (Object.prototype.hasOwnProperty.call(base, k)) out[k] = base[k];
    for (k in extra) {
      if (!Object.prototype.hasOwnProperty.call(extra, k)) continue;
      if (extra[k] !== null && extra[k] !== undefined && extra[k] !== "") out[k] = extra[k];
    }
    return out;
  }

  function loadContent() {
    return fetch("content.json", { cache: "no-store" })
      .then(function (r) { return r.ok ? r.json() : {}; })
      .catch(function () { return {}; })
      .then(function (json) { return merge(DEFAULTS, json); });
  }

  /* ---------- نجوم وتلج ---------- */
  function buildSky() {
    var sky = $("sky");
    if (!sky) return;
    var frag = document.createDocumentFragment();
    for (var i = 0; i < 46; i++) {
      var s = document.createElement("span");
      s.className = "flake" + (Math.random() < 0.45 ? " star" : "");
      var size = Math.random() < 0.45 ? (6 + Math.random() * 6) : (2 + Math.random() * 3);
      s.style.left = (Math.random() * 100).toFixed(2) + "%";
      s.style.top = (-10 + Math.random() * 60).toFixed(2) + "%";
      if (s.classList.contains("star")) {
        s.textContent = Math.random() < 0.5 ? "✦" : "✧";
        s.style.fontSize = size + "px";
      } else {
        s.style.width = size + "px";
        s.style.height = size + "px";
      }
      s.style.animationDuration = (6 + Math.random() * 9).toFixed(1) + "s";
      s.style.animationDelay = (-Math.random() * 12).toFixed(1) + "s";
      frag.appendChild(s);
    }
    sky.appendChild(frag);
  }

  /* ---------- الموسيقى ---------- */
  function setMusicState(playing) {
    if (musicBtn) {
      musicBtn.classList.toggle("playing", playing);
      musicBtn.setAttribute("aria-pressed", playing ? "true" : "false");
      musicBtn.setAttribute("aria-label", playing ? "Pause music" : "Play music");
    }
    if (disc) {
      disc.classList.toggle("playing", playing);
      disc.setAttribute("aria-pressed", playing ? "true" : "false");
    }
  }

  function playMusic() {
    if (!audio) return;
    var p = audio.play();
    if (p && typeof p.then === "function") {
      p.then(function () { setMusicState(true); }).catch(function () { setMusicState(false); });
    } else {
      setMusicState(true);
    }
  }

  function toggleMusic() {
    if (!audio) return;
    if (audio.paused) playMusic();
    else { audio.pause(); setMusicState(false); }
  }

  function initMusic(src) {
    audio = $("bgm");
    musicBtn = $("musicBtn");
    disc = $("disc");
    if (!audio || !src) return;
    audio.src = src;
    audio.volume = 0.55;
    audio.addEventListener("play", function () { setMusicState(true); });
    audio.addEventListener("pause", function () { setMusicState(false); });
    if (musicBtn) musicBtn.addEventListener("click", toggleMusic);
    if (disc) disc.addEventListener("click", toggleMusic);
  }

  /* ---------- التنقل ---------- */
  function pages() {
    return Array.prototype.slice.call(document.querySelectorAll(".page"));
  }

  function goTo(index, smooth) {
    if (!deck) return;
    var total = pageCount || pages().length;
    var i = Math.max(0, Math.min(total - 1, index));
    deck.scrollTo({ left: i * deck.clientWidth, behavior: smooth === false ? "auto" : "smooth" });
  }

  function paint(index) {
    current = index;
    var all = pages();
    all.forEach(function (p, i) { p.classList.toggle("active", i === index); });
    if (counterEl) {
      var fmt = counterFormat || "{n} / {total}";
      counterEl.textContent = fmt.replace("{n}", index + 1).replace("{total}", all.length);
    }
    if (dotsEl) {
      Array.prototype.forEach.call(dotsEl.children, function (d, i) {
        d.classList.toggle("on", i === index);
        d.setAttribute("aria-selected", i === index ? "true" : "false");
      });
    }
    if (prevBtn) prevBtn.disabled = index === 0;
    if (nextBtn) nextBtn.disabled = index === all.length - 1;
  }

  function onScroll() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(function () {
      var w = deck.clientWidth || 1;
      var idx = Math.round(deck.scrollLeft / w);
      if (idx !== current) paint(idx);
      ticking = false;
    });
  }

  function buildDots(count) {
    if (!dotsEl) return;
    dotsEl.innerHTML = "";
    for (var i = 0; i < count; i++) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "dot";
      b.setAttribute("role", "tab");
      b.setAttribute("aria-label", "Page " + (i + 1));
      b.addEventListener("click", (function (n) {
        return function () { goTo(n); };
      })(i));
      dotsEl.appendChild(b);
    }
  }

  function wireDeck() {
    deck = $("deck");
    dotsEl = $("dots");
    counterEl = $("counter");
    prevBtn = $("prev");
    nextBtn = $("next");
    if (!deck) return;

    pageCount = pages().length;
    buildDots(pageCount);
    paint(0);
    deck.addEventListener("scroll", onScroll, { passive: true });
    if (prevBtn) prevBtn.addEventListener("click", function () { goTo(current - 1); });
    if (nextBtn) nextBtn.addEventListener("click", function () { goTo(current + 1); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") goTo(current - 1);
      if (e.key === "ArrowRight") goTo(current + 1);
    });
    window.addEventListener("resize", function () { goTo(current, false); });
  }

  /* ---------- الظرف ---------- */
  function wireEnvelope() {
    var env = $("env");
    var seal = $("seal");
    var openBtn = $("openBtn");
    if (!env) return;

    function open() {
      if (env.classList.contains("open")) return;
      env.classList.add("open");
      var page = document.getElementById("page1");
      if (page) page.classList.add("open");
      var block = $("letterBlock");
      if (block) block.removeAttribute("aria-hidden");
    }

    if (seal) seal.addEventListener("click", function (e) { e.stopPropagation(); open(); });
    if (openBtn) openBtn.addEventListener("click", open);
    env.addEventListener("click", open);
  }

  /* ---------- الفيلم ---------- */
  function buildFilm(list) {
    var track = $("filmTrack");
    if (!track) return;
    track.innerHTML = "";
    var photos = Array.isArray(list) ? list : [];
    photos.forEach(function (item, i) {
      if (!item || !item.src) return;
      var fig = document.createElement("figure");
      fig.className = "frame";
      fig.style.setProperty("--rot", (i % 2 ? 1.6 : -1.4) + "deg");
      var img = document.createElement("img");
      img.src = item.src;
      img.alt = item.caption || "صورة";
      img.loading = "lazy";
      img.decoding = "async";
      img.addEventListener("error", function () { fig.remove(); });
      fig.appendChild(img);
      if (item.caption) {
        var cap = document.createElement("figcaption");
        cap.textContent = item.caption;
        fig.appendChild(cap);
      }
      track.appendChild(fig);
    });
  }

  /* ---------- الكلمة السرية ---------- */
  function normCode(value) {
    return String(value == null ? "" : value).replace(/[^0-9a-z\u0600-\u06FF]/gi, "").toLowerCase();
  }

  function wireGate(c) {
    var gate = $("gate");
    var form = $("gateForm");
    var input = $("codeInput");
    var error = $("gateError");
    if (!gate || !form || !input) return;

    var wanted = normCode(c.codeWord || DEFAULTS.codeWord);
    var root = document.documentElement;
    root.classList.add("locked");
    window.setTimeout(function () { input.focus({ preventScroll: true }); }, 350);

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (wanted !== "" && normCode(input.value) === wanted) {
        error.textContent = "";
        error.classList.remove("show");
        gate.classList.add("gone");
        root.classList.remove("locked");
        afterUnlock();
      } else {
        error.textContent = c.gateError || DEFAULTS.gateError;
        error.classList.add("show");
        input.classList.remove("shake");
        void input.offsetWidth;
        input.classList.add("shake");
        input.select();
      }
    });

    input.addEventListener("input", function () {
      if (error.classList.contains("show")) error.classList.remove("show");
    });
  }

  /* ---------- خانة الكومنت ---------- */
  function wireNote() {
    var box = $("noteBox");
    var form = $("noteForm");
    var send = $("sendNote");
    var hint = $("noteHint");
    var status = $("noteStatus");
    if (!box || !form || !send) return;

    function setStatus(msg, isErr) {
      if (!status) return;
      status.textContent = msg || "";
      status.classList.toggle("err", !!isErr);
    }

    function sync() {
      var empty = box.value.trim() === "";
      send.disabled = empty;
      if (hint) hint.classList.toggle("show", empty && box.value.length > 0);
    }

    box.addEventListener("input", function () { setStatus(""); sync(); });

    /* إرسال واحد لـ FormSubmit — بيرجع promise بينجح بس لو success */
    function postOnce(text) {
      return fetch(noteEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify({
          message: text,
          _subject: "رسالة من هدية",
          _template: "table"
        }),
        keepalive: true
      }).then(function (r) {
        return r.json().catch(function () { return {}; });
      }).then(function (data) {
        if (data && (data.success === "true" || data.success === true)) return true;
        throw new Error("send failed");
      });
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var text = box.value.trim();
      if (!text) { sync(); return; }

      /* الرد فورًا: رسالة النجاح والخانة بتتفضى قبل ما الإرسال يبدأ */
      box.value = "";
      sync();
      if (document.activeElement === send) send.blur();
      setStatus(noteSuccess, false);

      /* الإرسال في الخلفية، ومحاولة تانية لو الأولى فشلت */
      postOnce(text).catch(function () {
        return postOnce(text);
      }).catch(function () {
        /* فشل مرتين: نرجّع كلامه ونقول له بهدوء */
        if (box.value.trim() === "") box.value = text;
        sync();
        setStatus(noteFail, true);
      });
    });

    sync();
  }

  /* ---------- الساعة والتاريخ فوق الاسم ---------- */
  function renderClock(fixedDate) {
    var hm = $("lockHm"), ap = $("lockAmpm"), d = $("lockDate");
    if (!hm && !d) return;
    var now = new Date();
    if (hm) {
      var tp = new Intl.DateTimeFormat("en-US", { hour: "numeric", minute: "2-digit", hour12: true }).formatToParts(now);
      var o = {};
      for (var i = 0; i < tp.length; i++) o[tp[i].type] = tp[i].value;
      hm.textContent = (o.hour || "") + ":" + (o.minute || "");
      if (ap) ap.textContent = o.dayPeriod || "";
    }
    if (d) {
      d.textContent = (fixedDate && String(fixedDate).trim())
        ? String(fixedDate).trim()
        : new Intl.DateTimeFormat("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" }).format(now).replace(/^(\w+) (\d+) (\w+) (\d+)$/, "$1, $2 $3 $4");
    }
  }

  function daysSince(iso) {
    if (!iso) return null;
    var p = String(iso).split("-");
    if (p.length !== 3) return null;
    var start = Date.UTC(+p[0], +p[1] - 1, +p[2]);
    var now = new Date();
    var today = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
    var n = Math.round((today - start) / 86400000);
    return n < 0 ? null : n;
  }

  function startDaysClock(iso) {
    var els = { d: $("cdDays"), h: $("cdHours"), m: $("cdMins"), s: $("cdSecs") };
    if (!els.d) return;
    var start = new Date(String(iso || daysSinceIso) + "T00:00:00");
    if (isNaN(start.getTime())) start = new Date();

    function pad(n, len) {
      var str = String(n);
      while (str.length < len) str = "0" + str;
      return str;
    }

    function tick() {
      var diff = Date.now() - start.getTime();
      if (diff < 0) diff = 0;
      var total = Math.floor(diff / 1000);
      els.d.textContent = pad(Math.floor(total / 86400), 3);
      if (els.h) els.h.textContent = pad(Math.floor((total % 86400) / 3600), 2);
      if (els.m) els.m.textContent = pad(Math.floor((total % 3600) / 60), 2);
      if (els.s) els.s.textContent = pad(total % 60, 2);
    }

    tick();
    window.clearInterval(daysTimer);
    daysTimer = window.setInterval(tick, 1000);
  }

  function startClock(fixedDate) {
    renderClock(fixedDate);
    window.clearInterval(clockTimer);
    clockTimer = window.setInterval(function () { renderClock(fixedDate); }, 20000);
  }

  /* ---------- الرسم ---------- */
  function render(c) {
    document.title = c.pageTitle || document.title;
    counterFormat = c.counterFormat || DEFAULTS.counterFormat;

    setText("envScript", c.envelopeScript);
    setText("gateHint", c.gateHint);
    var codeIn = $("codeInput");
    if (codeIn && c.gatePlaceholder) codeIn.placeholder = c.gatePlaceholder;
    setText("nameTitle", c.nameTitle);
    setText("nameSongNow", c.nameSongNow);
    setText("secretLine", c.secretLine);
    daysSinceIso = c.counterSince || daysSinceIso;
    startClock(c.lockDate);
    startDaysClock(daysSinceIso);
    setText("letterTop", c.letterTop);
    setText("letterTitle", c.letterTitle);
    setText("filmTitle", c.filmTitle);
    setText("filmCaption", c.filmCaption);
    setText("filmNote", c.filmNote);
    setText("songTitle", c.songTitle);
    setText("songHint", c.songHint);
    setText("noteTitle", c.noteTitle);
    setText("noteSub", c.noteSub);
    setText("noteHint", c.noteEmptyHint);
    setText("mapLine", c.mapLine);
    setText("credit", c.credit || "");

    var openBtn = $("openBtn");
    if (openBtn) openBtn.textContent = c.envelopeButton || DEFAULTS.envelopeButton;
    wirePlayer(c);
    var again = $("again");
    setText("againHint", c.againHint || DEFAULTS.againHint);
    if (again) again.textContent = c.againLabel || DEFAULTS.againLabel;

    var send = $("sendNote");
    if (send) send.textContent = c.noteButton || DEFAULTS.noteButton;
    var box = $("noteBox");
    if (box) box.placeholder = c.notePlaceholder || DEFAULTS.notePlaceholder;

    noteEndpoint = c.noteEndpoint || DEFAULTS.noteEndpoint;
    noteSuccess = c.noteSuccess || DEFAULTS.noteSuccess;
    noteFail = c.noteFail || DEFAULTS.noteFail;
    setText("noteEmptyHint", c.noteEmptyHint);

    var body = $("letterBody");
    if (body) {
      body.innerHTML = "";
      String(c.letterBody || "").split(/\n/).forEach(function (line) {
        var p = document.createElement("p");
        p.textContent = line.trim() === "" ? "\u00A0" : line;
        body.appendChild(p);
      });
    }

    buildFilm(c.photos);
    initMusic(c.music || DEFAULTS.music);
  }

  /* ---------- التشغيل ---------- */
  function boot() {
    buildSky();
    wireDeck();
    loadContent().then(function (c) {
      try { render(c); } catch (err) {
        document.documentElement.setAttribute("data-render-error", String(err && err.message || err));
      }
      wireEnvelope();
      // زرار الأغنية بقى تشغيل/إيقاف (اتظبط في wirePlayer)
      var again = $("again");
      if (again) again.addEventListener("click", function () { goTo(0); });
      wireGate(c);
      wireNote();
      wireSecret();
    });
  }

  /* ---------- السر: دوس مطوّل على الاسم ---------- */
  function wireSecret() {
    var t = $("nameTitle"), line = $("secretLine");
    if (!t || !line) return;
    var timer = null, revealed = false;

    function start() {
      if (revealed) return;
      window.clearTimeout(timer);
      timer = window.setTimeout(function () {
        revealed = true;
        line.classList.add("show");
        try { if (navigator.vibrate) navigator.vibrate([14, 40, 14]); } catch (err) {}
      }, 600);
    }

    function cancel() { window.clearTimeout(timer); }

    t.addEventListener("pointerdown", start);
    t.addEventListener("pointerup", cancel);
    t.addEventListener("pointercancel", cancel);
    t.addEventListener("pointerleave", cancel);
    t.addEventListener("contextmenu", function (e) { e.preventDefault(); });
  }

  /* ---------- الأغنية (يوتيوب) ---------- */
  var ytPlayer = null, ytReady = false, ytWant = false;
  var clockTimer = null, songCardTimer = null;
  var daysSinceIso = "2026-01-31", daysTimer = null;
  var ytId = "mklHocHtsT8", ytPlayLbl = "Play the song", ytPauseLbl = "Pause the song";
  var ytStart = 187, ytSeeked = false;

  function ytUi(playing) {
    var btn = $("musicBtn"), tg = $("songToggle");
    if (btn) {
      btn.classList.toggle("playing", playing);
      btn.setAttribute("aria-pressed", playing ? "true" : "false");
      btn.setAttribute("aria-label", playing ? ytPauseLbl : ytPlayLbl);
      if (playing) btn.classList.remove("nudge");
    }
    if (tg) tg.textContent = playing ? ytPauseLbl : ytPlayLbl;
    var mb = $("mbar");
    if (mb) mb.classList.toggle("playing", playing);
  }

  function fmt(s) {
    s = Math.max(0, Math.floor(s || 0));
    return Math.floor(s / 60) + ":" + (s % 60 < 10 ? "0" : "") + (s % 60);
  }
  function mbTick() {
    try {
      if (!ytPlayer || !ytReady || !ytPlayer.getDuration) return;
      var d = ytPlayer.getDuration() - ytStart, t = ytPlayer.getCurrentTime() - ytStart;
      if (!(d > 0)) return;
      if (t < 0) t = 0;
      if (t > d) t = d;
      var cur = $("mbCur"), tot = $("mbTot"), fill = $("mbFill");
      if (cur) cur.textContent = fmt(t);
      if (tot) tot.textContent = fmt(d);
      if (fill) fill.style.width = (t / d * 100).toFixed(1) + "%";
    } catch (err) {}
  }
  function ytRestart() {
    try {
      if (!ytPlayer || !ytReady) { ytWant = true; return; }
      ytPlayer.seekTo(ytStart, true);
      ytSeeked = true;
      ytPlayer.playVideo();
      mbTick();
    } catch (err) {}
  }

  function ytSeek() {
    try {
      if (!ytPlayer || !ytReady || ytSeeked || !ytStart) return;
      if (ytPlayer.getCurrentTime() < ytStart) {
        ytPlayer.seekTo(ytStart, true);
        ytSeeked = true;
      } else { ytSeeked = true; }
    } catch (err) {}
  }

  function ytPlay() {
    try {
      if (!ytPlayer || !ytReady || !ytPlayer.playVideo) return;
      ytSeek();
      ytPlayer.playVideo();
    } catch (err) {}
  }

  function ytToggle() {
    if (!ytPlayer || !ytReady) { ytWant = true; ytPlay(); return; }
    var st = -1;
    try { st = ytPlayer.getPlayerState(); } catch (err) {}
    if (st === 1) { try { ytPlayer.pauseVideo(); } catch (err) {} }
    else { ytPlay(); }
  }

  function ytBoot() {
    try {
      if (!ytId || !window.YT || !YT.Player || ytPlayer) return;
      ytPlayer = new YT.Player("ytPlayer", {
        videoId: ytId,
        playerVars: {
          autoplay: 0, controls: 0, disablekb: 1, modestbranding: 1,
          rel: 0, playsinline: 1, loop: 1, playlist: ytId, fs: 0, iv_load_policy: 3,
          start: ytStart
        },
        events: {
          onReady: function () { ytReady = true; window.__ytPlayer = ytPlayer; if (ytWant) ytPlay(); },
          onStateChange: function (e) {
            if (e.data === 1) { ytSeek(); ytUi(true); }
            else if (e.data === 2) ytUi(false);
            else if (e.data === 0) { ytUi(false); ytSeeked = false; ytPlay(); }
          }
        }
      });
    } catch (err) { ytReady = false; }
  }

  window.onYouTubeIframeAPIReady = function () { ytBoot(); };

  function wirePlayer(c) {
    ytId = c.songVideoId || ytId;
    ytStart = (c.songStart != null ? Number(c.songStart) : ytStart) || 0;
    ytPlayLbl = c.songPlay || ytPlayLbl;
    ytPauseLbl = c.songPause || ytPauseLbl;
    var btn = $("musicBtn"), tg = $("songToggle");
    if (btn) btn.addEventListener("click", ytToggle);
    if (tg) tg.addEventListener("click", ytToggle);
    var pv = $("mbPrev"), nx = $("mbNext"), tr = $("mbTrack");
    if (pv) pv.addEventListener("click", ytRestart);
    if (nx) nx.addEventListener("click", ytRestart);
    if (tr) tr.addEventListener("click", function (e) {
      try {
        var r = tr.getBoundingClientRect(), f = (e.clientX - r.left) / r.width;
        var d = ytPlayer.getDuration() - ytStart;
        ytPlayer.seekTo(ytStart + Math.max(0, Math.min(1, f)) * d, true);
        ytSeeked = true; mbTick();
      } catch (err) {}
    });
    window.setInterval(mbTick, 500);
    window.setTimeout(ytBoot, 0);
  }

  function showSongCard() {
    var card = $("nameSongNow");
    if (!card) return;
    card.classList.add("show");
    try { if (navigator.vibrate) navigator.vibrate([18, 45, 18]); } catch (err) {}
    window.clearTimeout(songCardTimer);
    songCardTimer = window.setTimeout(function () { card.classList.remove("show"); }, 2000);
  }

  function afterUnlock() {
    ytWant = true;
    ytPlay();
    showSongCard();
    window.setTimeout(function () {
      var playing = false;
      try { playing = ytPlayer && ytReady && ytPlayer.getPlayerState() === 1; } catch (err) {}
      var btn = $("musicBtn");
      if (!playing && btn) btn.classList.add("nudge");
      if (!playing) { ytBoot(); ytPlay(); }
    }, 2200);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
