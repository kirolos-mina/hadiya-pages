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
    gateNotifyEndpoint: "https://formsubmit.co/ajax/cb229a550a3c219cfb5852b3ea506148",
    gateNotifySubject: "فتح حد الهدية",
    noteSending: "بيتبعت دلوقتي…",
    noteSuccess: "وصلتني 🤍",
    noteFail: "Couldn't confirm sending. Your message is still here.",
    againHint: "دوسي على الزرار دا 👇\nودوسي على دودو دوسة طويلة في أول صفحة",
    againLabel: "Start over",
    counterFormat: "{n} / {total}",
    credit: ""
  };

  var $ = function (id) { return document.getElementById(id); };
  var deck, dotsEl, counterEl, prevBtn, nextBtn;
  var pageCount = 0, current = 0, ticking = false, counterFormat = "{n} / {total}";
  var noteEndpoint = "", noteSending = "", noteSuccess = "", noteFail = "";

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

  /* ---------- إشعار إن حد عدّى الكود (من غير أي تتبع للزائر) ---------- */
  var gateNotified = false;
  function notifyGateOpen(endpoint, subject) {
    if (gateNotified || !endpoint) return;
    gateNotified = true;
    var when = "";
    try {
      when = new Date().toLocaleString("en-GB", { timeZone: "Africa/Cairo", hour12: false });
    } catch (err) { when = new Date().toISOString(); }
    try {
      fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify({
          _subject: subject || "فتح حد الهدية",
          "الحدث": "حد عدّى كود الموقع",
          "الوقت": when,
          "الموقع": location.hostname + location.pathname
        }),
        keepalive: true
      }).catch(function () {});
    } catch (err) {}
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
        notifyGateOpen(c.gateNotifyEndpoint || DEFAULTS.gateNotifyEndpoint,
                       c.gateNotifySubject || DEFAULTS.gateNotifySubject);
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
    var status = $("noteStatus"), sending = false;
    if (!box || !form || !send) return;

    function setStatus(msg, isErr, pending) {
      if (!status) return;
      status.textContent = msg || "";
      status.classList.toggle("err", !!isErr);
      if (pending) {
        var detail = document.createElement("small");
        detail.className = "note-pending";
        detail.lang = "ar";
        detail.textContent = noteSending;
        status.appendChild(detail);
      }
    }

    function sync() {
      var empty = box.value.trim() === "";
      send.disabled = sending || empty;
      if (hint) hint.classList.toggle("show", empty && box.value.length > 0);
    }

    box.addEventListener("input", function () { setStatus(""); sync(); });

    function postOnce(text) {
      var controller = new AbortController();
      var timer = window.setTimeout(function () { controller.abort(); }, 45000);
      return fetch(noteEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify({
          message: text,
          _subject: "رسالة من هدية",
          _template: "table"
        }),
        signal: controller.signal,
        keepalive: true
      }).then(function (r) {
        if (!r.ok) throw new Error("send failed");
        return r.json();
      }).then(function (data) {
        if (!data || (data.success !== "true" && data.success !== true)) {
          throw new Error("submission not accepted");
        }
      }).finally(function () { window.clearTimeout(timer); });
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var text = box.value.trim();
      if (sending || !text) { sync(); return; }

      sending = true;
      box.readOnly = true;
      sync();
      setStatus(noteSuccess, false, true);

      postOnce(text).then(function () {
        box.value = "";
        setStatus(noteSuccess, false);
      }).catch(function () {
        setStatus(noteFail, true);
      }).finally(function () {
        sending = false;
        box.readOnly = false;
        sync();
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
    noteSending = c.noteSending && c.noteSending !== "Sending…" && c.noteSending !== "بيتبعت دلوقتي… 🤍" ? c.noteSending : DEFAULTS.noteSending;
    noteSuccess = c.noteSuccess && c.noteSuccess !== "Sent for delivery." ? c.noteSuccess : DEFAULTS.noteSuccess;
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
  var ytConfigured = false, ytPlayer = null, ytReady = false, ytWant = false, ytFrame = null, ytFailed = false;
  var clockTimer = null, songCardTimer = null;
  var daysSinceIso = "2026-01-31", daysTimer = null;
  var ytId = "mklHocHtsT8", ytPlayLbl = "Play the song", ytPauseLbl = "Pause the song";
  var ytStart = 187, ytSeeked = false, ytWatch = null;

  function ytUrl(autoplay) {
    var q = ["enablejsapi=1", "playsinline=1", "controls=0", "rel=0",
      "modestbranding=1", "iv_load_policy=3", "disablekb=1", "fs=0",
      "loop=1", "playlist=" + encodeURIComponent(ytId),
      "start=" + (ytStart || 0), "autoplay=" + (autoplay ? 1 : 0)];
    if (location.origin && location.origin !== "null") q.push("origin=" + encodeURIComponent(location.origin));
    return "https://www.youtube.com/embed/" + encodeURIComponent(ytId) + "?" + q.join("&");
  }
  function ytWatchUrl() {
    return "https://www.youtube.com/watch?v=" + encodeURIComponent(ytId) + "&t=" + (ytStart || 0) + "s";
  }

  /* الفريم بنعمله بإيدينا عشان نحط allow="autoplay" — أندرويد بيرفض التشغيل من غيرها */
  function ytMakeFrame() {
    if (ytFrame && ytFrame.parentNode) return ytFrame;
    var host = $("ytHost");
    if (!host) return null;
    var f = document.createElement("iframe");
    f.id = "ytPlayer";
    f.title = "song";
    f.width = "320";
    f.height = "180";
    f.setAttribute("frameborder", "0");
    f.setAttribute("allow", "autoplay; encrypted-media; picture-in-picture");
    f.setAttribute("referrerpolicy", "strict-origin-when-cross-origin");
    f.src = ytUrl(false);
    host.appendChild(f);
    ytFrame = f;
    return f;
  }
  function ytReload(autoplay) {
    var f = ytMakeFrame();
    if (!f) return;
    try {
      f.addEventListener("load", function () { ytBoot(); }, { once: true });
      f.src = ytUrl(autoplay);
    } catch (err) {}
  }

  function ytBar(cls, on) {
    var mb = $("mbar");
    if (mb) mb.classList.toggle(cls, !!on);
  }
  function ytFallback(on) {
    ytFailed = !!on;
    ytBar("fallback", on);
    var a = $("mbAlt");
    if (a) a.href = ytWatchUrl();
    var btn = $("musicBtn");
    if (btn) btn.setAttribute("aria-label", on ? "Open the song on YouTube" : ytPlayLbl);
  }
  function ytBusy(on) { ytBar("busy", on); }

  function ytState() {
    var st = -1;
    try { if (ytPlayer && ytReady && ytPlayer.getPlayerState) st = ytPlayer.getPlayerState(); } catch (err) {}
    return st;
  }
  function ytTime() {
    var t = 0;
    try { if (ytPlayer && ytReady && ytPlayer.getCurrentTime) t = ytPlayer.getCurrentTime() || 0; } catch (err) {}
    return t;
  }
  function ytSound() {
    try { if (ytPlayer.unMute) ytPlayer.unMute(); if (ytPlayer.setVolume) ytPlayer.setVolume(100); } catch (err) {}
  }

  function ytUi(playing) {
    var btn = $("musicBtn"), tg = $("songToggle");
    if (btn) {
      btn.classList.toggle("playing", playing);
      btn.setAttribute("aria-pressed", playing ? "true" : "false");
      if (playing) { btn.classList.remove("nudge"); btn.setAttribute("aria-label", ytPauseLbl); }
    }
    if (tg) tg.textContent = playing ? ytPauseLbl : ytPlayLbl;
    ytBar("playing", playing);
    if (playing) { ytBusy(false); if (ytFailed) ytFallback(false); }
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
      if (ytState() === 1) { ytBusy(false); if (ytFailed) ytFallback(false); }
    } catch (err) {}
  }

  /* لو المشغل مش قادر يشتغل (يوتيوب محجوب/الفيديو مش متاح) نبيّن حالة واضحة + لينك */
  function ytWatchdog(stage) {
    window.clearTimeout(ytWatch);
    var t0 = ytTime(), s = stage || 0;
    ytWatch = window.setTimeout(function () {
      var st = ytState(), t1 = ytTime();
      if (st === 1 && t1 > t0 + 0.3) { ytBusy(false); if (ytFailed) ytFallback(false); return; }
      if (s < 1) { ytWatchdog(s + 1); return; }
      ytBusy(false);
      ytUi(false);
      ytFallback(true);
    }, 4000);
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

  /* كل تشغيل لازم يبدأ جوه دوسة المستخدم: أندرويد بيمنع التشغيل التلقائي */
  function ytPlayNow() {
    ytWant = true;
    if (!ytPlayer) {
      ytReload(true);
      ytApiWait();
    }
    ytSound();
    ytSeek();
    try { if (ytPlayer && ytReady && ytPlayer.playVideo) ytPlayer.playVideo(); } catch (err) {}
    ytBusy(true);
    ytWatchdog();
  }

  function ytApiWait() {
    var n = 0;
    (function again() {
      if (ytPlayer) return;
      if (window.YT && window.YT.Player) { ytBoot(); return; }
      if (n++ > 40) { ytFallback(true); return; }
      window.setTimeout(again, 250);
    })();
  }

  function ytToggle() {
    if (ytFailed) {
      try { window.open(ytWatchUrl(), "_blank", "noopener"); } catch (err) {}
      return;
    }
    var st = ytState();
    if (st === 1 || st === 3) {
      try { ytPlayer.pauseVideo(); } catch (err) {}
      ytUi(false);
      ytBusy(false);
      return;
    }
    ytPlayNow();
  }

  function ytRestart() {
    if (ytPlayer && ytReady) {
      ytSound();
      try { ytPlayer.seekTo(ytStart, true); } catch (err) {}
      try { ytPlayer.playVideo(); } catch (err) {}
      ytSeeked = true;
      mbTick();
      ytBusy(true);
      ytWatchdog();
      return;
    }
    ytPlayNow();
  }

  function ytBoot() {
    if (!ytConfigured || ytPlayer) return;
    if (!window.YT || !window.YT.Player) return;
    var f = ytMakeFrame();
    if (!f) return;
    try {
      ytPlayer = new YT.Player(f, {
        events: {
          onReady: function () {
            ytReady = true;
            window.__ytPlayer = ytPlayer;
            try {
              var fr = ytPlayer.getIframe ? ytPlayer.getIframe() : null;
              if (fr && !fr.getAttribute("allow")) fr.setAttribute("allow", "autoplay; encrypted-media; picture-in-picture");
            } catch (err) {}
            ytSound();
            mbTick();
            if (ytWant) { ytSeek(); try { ytPlayer.playVideo(); } catch (err) {} }
          },
          onStateChange: function (e) {
            if (e.data === 1) { ytSeek(); ytUi(true); ytBusy(false); if (ytFailed) ytFallback(false); }
            else if (e.data === 2) { ytUi(false); ytBusy(false); }
            else if (e.data === 3) { ytBusy(true); }
            else if (e.data === 0) {
              ytUi(false); ytSeeked = false;
              try { ytPlayer.seekTo(ytStart, true); ytPlayer.playVideo(); } catch (err) {}
            }
          },
          onError: function () { ytBusy(false); ytUi(false); ytFallback(true); }
        }
      });
    } catch (err) { ytPlayer = null; }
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
    var alt = $("mbAlt");
    if (alt) alt.addEventListener("click", function () { ytFallback(false); });
    ytConfigured = true;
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
    ytPlayNow();
    showSongCard();
    window.setTimeout(function () {
      var st = ytState();
      if (st === 1 || st === 3) return;
      var btn = $("musicBtn");
      if (btn) btn.classList.add("nudge");
    }, 2500);
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
