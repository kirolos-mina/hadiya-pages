/* ============ هدية — صفحات بتتقلب (app) ============ */
(function () {
  "use strict";

  /* ---------- القيم الافتراضية لو content.json ناقص أو مش موجود ---------- */
  var DEFAULTS = {
    pageTitle: "هدية",
    envelopeScript: "هدية صغيرة",
    envelopeButton: "افتحها",
    letterTitle: "my fav person",
    letterBody: "دي أول سطر في الرسالة.\nغيّر الكلام من ملف content.json.",
    filmTitle: "لحظات",
    filmNote: "اسحب على جنب تشوف الباقي",
    filmButton: "اسمع أغنيتنا",
    photos: [],
    songTitle: "أغنيتنا",
    songName: "Silent Night",
    songArtist: "Kevin MacLeod",
    songHint: "اضغط على الأسطوانة",
    music: "music-christmas.mp3",
    mapLine: "مش معاكي خريطة؟ لأني كل شوية بتوه في عينيكي.",
    againLabel: "من الأول",
    credit: ""
  };

  var $ = function (id) { return document.getElementById(id); };
  var deck, dotsEl, counterEl, prevBtn, nextBtn, audio, musicBtn, disc;
  var pageCount = 0, current = 0, ticking = false;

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
      musicBtn.setAttribute("aria-label", playing ? "إيقاف الموسيقى" : "تشغيل الموسيقى");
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
    if (counterEl) counterEl.textContent = (index + 1) + " / " + all.length;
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
      b.setAttribute("aria-label", "صفحة " + (i + 1));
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
      playMusic();
      window.setTimeout(function () { goTo(1); }, 780);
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

  /* ---------- الرسم ---------- */
  function render(c) {
    document.title = c.pageTitle || document.title;

    setText("envScript", c.envelopeScript);
    setText("letterTitle", c.letterTitle);
    setText("filmTitle", c.filmTitle);
    setText("filmNote", c.filmNote);
    setText("songTitle", c.songTitle);
    setText("songName", c.songName);
    setText("songArtist", c.songArtist);
    setText("songHint", c.songHint);
    setText("mapLine", c.mapLine);
    setText("credit", c.credit || "");

    var openBtn = $("openBtn");
    if (openBtn) openBtn.textContent = c.envelopeButton || DEFAULTS.envelopeButton;
    var songBtn = $("songBtn");
    if (songBtn) songBtn.textContent = c.filmButton || DEFAULTS.filmButton;
    var again = $("again");
    if (again) again.textContent = c.againLabel || DEFAULTS.againLabel;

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
      render(c);
      wireEnvelope();
      var songBtn = $("songBtn");
      if (songBtn) songBtn.addEventListener("click", function () { goTo(3); });
      var again = $("again");
      if (again) again.addEventListener("click", function () { goTo(0); });
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
