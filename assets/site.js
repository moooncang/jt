/* 찐따 소개 사이트 — 화면 동작. 글과 그림 목록은 data.js 에서 고칩니다. */
(function () {
"use strict";
var D = window.JT, doc = document, body = doc.body, root = doc.documentElement;
var $ = function (s, r) { return (r || doc).querySelector(s); };
var $$ = function (s, r) { return Array.prototype.slice.call((r || doc).querySelectorAll(s)); };
var RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
var FINE = matchMedia("(hover: hover) and (pointer: fine)").matches;
var Q = location.search, NOW = new Date();
var mode = /[?&]then\b/.test(Q) ? "then" : "now";
if (FINE) body.classList.add("fine");

function pic(n, s) { return "assets/img/" + (s || "m") + "/" + n + ".webp"; }
function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
function sleep(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
function split(t) { var i = 0; return Array.from(t).map(function (c) { return c === " " ? " " : '<span class="ch" style="--i:' + (i++) + '">' + esc(c) + "</span>"; }).join(""); }
function restart(el, c) { el.classList.remove(c); void el.getBoundingClientRect(); el.classList.add(c); }
function yearOf(m) { return m === "then" ? D.year - 6 : D.year; }
function fill(s, m, md) { md = md || [NOW.getMonth() + 1, NOW.getDate()]; return s.replace("{y}", yearOf(m)).replace("{m}", md[0]).replace("{d}", md[1]).replace("{school}", D.school); }
function bg(n, s, pos) { return 'style="background-image:url(' + pic(n, s) + ")" + (pos ? ";background-position:" + pos[0] + "% " + pos[1] + "%" : "") + '"'; }

/* ── 소리: 파일 없이 브라우저에서 만든다 ── */
var Snd = (function () {
  var ctx = null, master, sfx, nbuf, amb = null, want = null, on = true;
  try { on = localStorage.getItem("jt-snd") !== "0"; } catch (e) {}
  function init() {
    if (ctx) { if (ctx.state === "suspended") ctx.resume(); return; }
    var AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
    try { ctx = new AC(); } catch (e) { ctx = null; return; }
    master = ctx.createGain(); master.gain.value = on ? .8 : 0; master.connect(ctx.destination);
    sfx = ctx.createGain(); sfx.connect(master);
    nbuf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
    var d = nbuf.getChannelData(0); for (var i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    if (want) ambient(want);
  }
  function env(g, t, a, dur, v) { g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(v, t + a); g.gain.exponentialRampToValueAtTime(.0001, t + a + dur); }
  function tone(f, t, dur, o) {
    o = o || {}; var os = ctx.createOscillator(), g = ctx.createGain(), a = o.a || .008;
    os.type = o.type || "sine"; os.frequency.setValueAtTime(f, t); if (o.to) os.frequency.exponentialRampToValueAtTime(o.to, t + a + dur);
    env(g, t, a, dur, o.v || .2); os.connect(g); g.connect(sfx); os.start(t); os.stop(t + a + dur + .05);
  }
  function noise(t, dur, o) {
    o = o || {}; var s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain(), a = o.a || .008;
    s.buffer = nbuf; s.loop = true; f.type = o.type || "lowpass"; f.frequency.setValueAtTime(o.f || 800, t); if (o.to) f.frequency.exponentialRampToValueAtTime(o.to, t + a + dur); f.Q.value = o.q || .7;
    env(g, t, a, dur, o.v || .2); s.connect(f); f.connect(g); g.connect(sfx); s.start(t, Math.random() * 1.5); s.stop(t + a + dur + .05);
  }
  var lib = {
    bell: function (t) { tone(659.3, t, 1.1, { v: .2 }); tone(1318.5, t, .4, { v: .05 }); tone(523.3, t + .45, 1.5, { v: .2 }); tone(1046.5, t + .45, .5, { v: .04 }); },
    lock: function (t) { tone(1760, t, .07, { type: "square", v: .04 }); tone(2093, t + .12, .1, { type: "square", v: .04 }); noise(t + .34, .1, { type: "bandpass", f: 900, q: 2, v: .3 }); tone(92, t + .34, .16, { to: 48, v: .35 }); },
    creak: function (t) { tone(84, t, 1, { type: "sawtooth", to: 132, v: .03, a: .25 }); noise(t, 1, { type: "bandpass", f: 380, to: 950, q: 7, v: .05, a: .3 }); },
    whoosh: function (t, d) { d = d || 1; noise(t, d * .35, { type: "bandpass", f: 180, to: 3400, q: 1.1, v: .32, a: d * .65 }); tone(55, t, d * .35, { to: 240, v: .14, a: d * .65 }); },
    whooshR: function (t, d) { d = d || 1; noise(t, d * .6, { type: "bandpass", f: 3400, to: 180, q: 1.1, v: .3, a: d * .3 }); tone(240, t, d * .6, { to: 50, v: .12, a: d * .3 }); },
    chime: function (t) { [659.3, 523.3, 587.3, 392].forEach(function (f, i) { tone(f, t + i * .44, 1.3, { type: "triangle", v: .11 }); tone(f * 2, t + i * .44, .5, { v: .025 }); }); },
    static: function (t, d) { d = d || 2; noise(t, .3, { type: "highpass", f: 1400, v: .14, a: d }); tone(50, t, .3, { type: "sawtooth", v: .035, a: d }); },
    off: function (t) { noise(t, .09, { type: "highpass", f: 2800, v: .28 }); tone(950, t, .28, { to: 55, v: .14 }); },
    thud: function (t) { tone(118, t, .55, { to: 36, v: .6, a: .004 }); noise(t, .14, { f: 320, v: .4 }); },
    heart: function (t) { tone(64, t, .2, { to: 40, v: .5 }); tone(58, t + .27, .25, { to: 36, v: .38 }); },
    tick: function (t) { noise(t, .016, { type: "highpass", f: 3600, v: .045, a: .002 }); },
    tap: function (t) { tone(720, t, .05, { v: .035 }); },
    drawer: function (t) { noise(t, .1, { type: "bandpass", f: 320, to: 760, q: 1.4, v: .22, a: .18 }); tone(96, t + .27, .2, { to: 44, v: .45 }); noise(t + .27, .07, { f: 500, v: .3 }); },
    step: function (t) { for (var i = 0; i < 4; i++) { tone(84, t + i * .38, .12, { to: 46, v: .34 - i * .06 }); noise(t + i * .38, .05, { f: 260, v: .16 - i * .03 }); } },
    knock: function (t) { [0, .24].forEach(function (d) { tone(190, t + d, .09, { to: 92, v: .5, a: .003 }); noise(t + d, .04, { type: "bandpass", f: 720, q: 1, v: .25, a: .003 }); }); },
    hum: function (t) { [392, 440, 493.9, 440, 392, 329.6, 392].forEach(function (f, i) { tone(f, t + i * .34, .3, { v: .06, a: .06 }); }); },
    none: function () {},
    metal: function (t) { noise(t, .22, { type: "bandpass", f: 2300, q: 9, v: .3 }); tone(520, t, .7, { type: "triangle", to: 505, v: .07 }); tone(104, t + .03, .3, { to: 50, v: .45 }); },
    shut: function (t) { tone(110, t, .3, { to: 44, v: .55, a: .004 }); noise(t, .1, { type: "bandpass", f: 1500, q: 5, v: .25 }); }
  };
  function play(n, arg) { if (!ctx || !on || !lib[n]) return; if (ctx.state === "suspended") ctx.resume(); try { lib[n](ctx.currentTime + .01, arg); } catch (e) {} }
  /* 깔리는 소리: 오늘 = 낮은 방 소리, 그날 = 옅은 교실 소리 */
  function ambient(m) {
    want = m; if (!ctx) return;
    if (!amb) {
      var s = ctx.createBufferSource(), lp = ctx.createBiquadFilter(), g = ctx.createGain(), pg = ctx.createGain();
      s.buffer = nbuf; s.loop = true; lp.type = "lowpass"; lp.frequency.value = 200; g.gain.value = 0; s.connect(lp); lp.connect(g); g.connect(master); s.start();
      pg.gain.value = 0; pg.connect(master);
      var os = [0, 1, 2].map(function () { var o = ctx.createOscillator(), og = ctx.createGain(); o.type = "sine"; og.gain.value = .33; o.connect(og); og.connect(pg); o.start(); return o; });
      var lfo = ctx.createOscillator(), lg = ctx.createGain(); lfo.frequency.value = .07; lg.gain.value = .01; lfo.connect(lg); lg.connect(pg.gain); lfo.start();
      amb = { lp: lp, g: g, pg: pg, os: os };
    }
    var t = ctx.currentTime, th = m === "then", fr = th ? [196, 246.94, 293.66] : [55, 82.41, 110.6];
    amb.lp.frequency.setTargetAtTime(th ? 1100 : 210, t, .8); amb.g.gain.setTargetAtTime(th ? .01 : .03, t, .8);
    amb.pg.gain.setTargetAtTime(th ? .014 : .05, t, 1);
    amb.os.forEach(function (o, i) { o.frequency.setTargetAtTime(fr[i], t, .4); });
  }
  function toggle() { on = !on; try { localStorage.setItem("jt-snd", on ? "1" : "0"); } catch (e) {} if (ctx) master.gain.setTargetAtTime(on ? .8 : 0, ctx.currentTime, .08); return on; }
  function cut() { if (!ctx) return; var old = sfx; old.gain.setTargetAtTime(0, ctx.currentTime, .06); sfx = ctx.createGain(); sfx.connect(master); }
  return { init: init, play: play, ambient: ambient, toggle: toggle, cut: cut, isOn: function () { return on; } };
})();

/* ── 한 글자씩 적기. 자리는 처음부터 잡아 두어 아래가 밀리지 않는다 ── */
function type(el, text, sp, o) {
  o = o || {}; var tk = el._tk = (el._tk || 0) + 1, arr = Array.from(text);
  el.textContent = ""; var a = doc.createElement("span"), b = doc.createElement("span"); b.style.opacity = "0"; el.appendChild(a); el.appendChild(b);
  return new Promise(function (res) {
    function end() { a.textContent = text; b.textContent = ""; a.classList.toggle("caret", !!o.keep); el._end = null; res(); }
    if (RM || o.instant) return end();
    el._end = function () { if (el._tk === tk) { el._tk++; end(); } };
    a.classList.add("caret"); b.textContent = text; var i = 0;
    (function step() {
      if (el._tk !== tk) return res(); if (i >= arr.length) return end();
      var ch = arr[i++]; a.textContent += ch; b.textContent = arr.slice(i).join("");
      if (o.snd && ch !== " " && i % 2) Snd.play("tick");
      setTimeout(step, sp * (/[.,…?!]/.test(ch) ? (o.pause || 5) : 1));
    })();
  });
}

/* ── 빨려 드는 선: 도입 장면과 오늘 ↔ 그날 전환이 같이 쓴다 ── */
function tunnel(cv, o) {
  o = o || {}; var c = cv.getContext("2d"), dpr = Math.min(window.devicePixelRatio || 1, 1.5);
  var W = cv.width = Math.max(2, Math.round(cv.clientWidth * dpr)), H = cv.height = Math.max(2, Math.round(cv.clientHeight * dpr));
  var cx = (o.cx == null ? .5 : o.cx) * W, cy = (o.cy == null ? .5 : o.cy) * H, R = Math.sqrt(W * W + H * H), dir = o.dir || 1;
  var tint = o.tint || "255,255,255", A = o.alpha || .85, N = o.n || 110, L = [], dead = false, t0 = performance.now(), i;
  for (i = 0; i < N; i++) L.push({ a: Math.random() * 6.2832, p: Math.random(), s: .55 + Math.random() * 1.5, l: .05 + Math.random() * .22, w: .6 + Math.random() * 2.2 });
  function frame(now) {
    if (dead) return; requestAnimationFrame(frame);
    var t = (now - t0) / 1000, k = Math.min(1, t / .3); c.clearRect(0, 0, W, H); c.lineCap = "round";
    for (i = 0; i < N; i++) {
      var l = L[i], p = (l.p + t * l.s * dir) % 1; if (p < 0) p += 1;
      var r1 = R * p * p * .9 + R * .02, r2 = r1 + R * l.l * p, cs = Math.cos(l.a), sn = Math.sin(l.a);
      c.strokeStyle = "rgba(" + tint + "," + (A * k * p).toFixed(3) + ")"; c.lineWidth = l.w * dpr * (.4 + p * 1.6);
      c.beginPath(); c.moveTo(cx + cs * r1, cy + sn * r1); c.lineTo(cx + cs * r2, cy + sn * r2); c.stroke();
    }
    for (i = 0; i < 5; i++) {
      var q = (i / 5 + t * .8 * dir) % 1; if (q < 0) q += 1;
      c.strokeStyle = "rgba(" + tint + "," + (A * k * .35 * (1 - q)).toFixed(3) + ")"; c.lineWidth = dpr * (1 + q * 5);
      c.beginPath(); c.arc(cx, cy, R * .55 * q * q + 2, 0, 6.2832); c.stroke();
    }
  }
  requestAnimationFrame(frame);
  return function () { dead = true; c.clearRect(0, 0, W, H); };
}

var toastT;
function toast(m) { var t = $("#toast"); t.textContent = m; t.classList.add("on"); clearTimeout(toastT); toastT = setTimeout(function () { t.classList.remove("on"); }, 2200); }

/* ── 크게 보기 ── */
var Box = (function () {
  var el = $("#box"), list = [], idx = 0;
  el.innerHTML = '<figure><img alt=""><figcaption><span></span><small></small></figcaption></figure><button type="button" class="bx p" aria-label="' + D.ui.prev + '">‹</button><button type="button" class="bx n" aria-label="' + D.ui.next + '">›</button><button type="button" class="bx x" aria-label="' + D.ui.close + '">×</button>';
  var img = $("img", el), cap = $("figcaption span", el), sm = $("small", el);
  function show() { var x = list[idx]; img.style.animation = "none"; void img.offsetWidth; img.style.animation = ""; img.src = pic(x[0], "l"); img.alt = x[1]; cap.textContent = x[1]; sm.textContent = (idx + 1) + " / " + list.length; }
  function open(l, i) { list = l; idx = i; show(); el.classList.add("on"); Snd.play("tap"); }
  function close() { el.classList.remove("on"); }
  function go(d) { idx = (idx + d + list.length) % list.length; show(); Snd.play("tap"); }
  el.addEventListener("click", function (e) { var b = e.target.closest(".bx"); if (!b) { if (e.target === el) close(); return; } if (b.classList.contains("x")) close(); else go(b.classList.contains("p") ? -1 : 1); });
  doc.addEventListener("keydown", function (e) { if (!el.classList.contains("on")) return; if (e.key === "Escape") close(); else if (e.key === "ArrowLeft") go(-1); else if (e.key === "ArrowRight") go(1); });
  return { open: open, close: close };
})();

/* ── 화면에 들어오면 나타나기 ── */
function countUp(el) {
  var s = $("[data-n]", el); if (!s || RM) return; var n = +s.dataset.n, t0 = performance.now();
  (function f(now) { var k = clamp((now - t0) / 1400, 0, 1); s.textContent = Math.round(n * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(f); })(t0);
}
function seen(el) { el.classList.add("in"); if (el.classList.contains("fact")) countUp(el); if (el._onin) { var f = el._onin; el._onin = null; f(); } }
var io = ("IntersectionObserver" in window) ? new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { io.unobserve(e.target); seen(e.target); } }); }, { threshold: .16, rootMargin: "0px 0px -5% 0px" }) : null;
function observe() { $$("[data-rv],.hd").forEach(function (el) { if (el.classList.contains("in")) return; if (io) io.observe(el); else seen(el); }); }

/* ── 구역 만들기 ── */
var UL = '<svg class="ul" viewBox="0 0 300 20" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M4 12C60 3 112 19 162 10S252 4 296 12"/></svg>';
function hd(t, p, c) { return '<div class="hd' + (c ? " " + c : "") + '"><h2 aria-label="' + esc(t) + '">' + split(t) + UL + "</h2>" + (p ? "<p>" + esc(p) + "</p>" : "") + "</div>"; }
function modeBtn(c) { return '<button class="mode-btn' + (c ? " " + c : "") + '" type="button"><i></i><span>' + esc(mode === "now" ? D.mode.toThen : D.mode.toNow) + "</span></button>"; }
function navLabel(n) { return (mode === "then" && D.navThen[n[0]]) || n[1]; }
var mob = doc.createElement("div"); mob.className = "mob"; body.appendChild(mob);
var hero = $("#hero"), gate = $("#gate");

function buildTop() {
  $("#top").innerHTML = '<a class="brand" href="#hero">' + esc(D.title) + '</a><nav class="nav">' +
    D.nav.map(function (n) { return '<a href="#' + n[0] + '" data-k="' + n[0] + '">' + esc(navLabel(n)) + "</a>"; }).join("") + "</nav>" + modeBtn("top") +
    '<button class="snd' + (Snd.isOn() ? "" : " off") + '" type="button" aria-label="' + D.ui.sound + '"><span><i></i><i></i><i></i><i></i></span></button><button class="burger" type="button" aria-label="' + D.ui.menu + '"><i></i></button>';
  mob.innerHTML = D.nav.map(function (n, i) { return '<a href="#' + n[0] + '" style="--i:' + i + '">' + esc(navLabel(n)) + "</a>"; }).join("");
}

function buildHero() {
  var a = D.hero.now, b = D.hero.then, c = D.hero[mode];
  if (!hero.firstChild) hero.innerHTML = '<div class="h-pic h-now" ' + bg(a.img, "l", a.pos) + '><i></i></div><div class="h-pic h-then" ' + bg(b.img, "l", b.pos) + '><i></i></div><div class="h-shade n"></div><div class="h-shade t"></div><div class="h-lamp"></div><div class="h-cap"></div><div class="h-copy"></div><div class="h-info"><b></b><em></em></div><a class="h-down" href="#about" aria-label="' + D.ui.scroll + '"></a>';
  $(".h-cap", hero).innerHTML = "<b>" + esc(c.cap[0]) + "</b><span>" + esc(c.cap[1]) + "</span>";
  $(".h-copy", hero).innerHTML = '<span class="h-tag">' + esc(D.hero.tag) + '</span><br><h1 class="h-title" data-t="' + esc(D.title) + '" aria-label="' + esc(D.title) + '">' + split(D.title) +
    '<svg class="h-scr" viewBox="0 0 600 100" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M10 60C120 20 220 90 320 50S520 30 590 62"/></svg></h1><p class="h-lead">' +
    c.lead.map(function (s, i) { return '<span style="--i:' + i + '">' + esc(s) + "</span>"; }).join("") + '</p><div class="h-btns"><a class="btn btn-fill" href="' + D.crack + '" data-crack><b>' + esc(D.ui.play) + "</b></a>" + modeBtn() + "</div>";
}
var infoT = null;
function heroInfo() {
  clearInterval(infoT); var h = D.hero[mode], b = $(".h-info b", hero), em = $(".h-info em", hero), i = 0, n = 0;
  function tick() { n++; b.textContent = "⌛" + n + " · " + fill(D.ui.date, mode) + " · " + h.info[0] + " · " + h.info[1]; type(em, h.minds[i++ % h.minds.length], 34, { keep: true }); }
  tick(); infoT = setInterval(function () { if (!doc.hidden && scrollY < innerHeight * .8) tick(); }, 7200);
}

var abIdx = -1;
function buildAbout() {
  var A = D.about, n = A.scenes.length;
  $("#about").innerHTML = '<div class="ab" style="--n:' + n + '"><div class="ab-stick"><div class="ab-pics">' +
    A.scenes.map(function (x) { return '<div class="ab-pic" ' + bg(x[mode], "t") + "></div>"; }).join("") + '<div class="ab-num">' + yearOf(mode) + '</div></div><div class="ab-txt">' + hd(A.h, "", "ab-hd") +
    A.scenes.map(function (x) { return '<div class="ab-item"><span class="ab-k">' + esc(x.k) + '</span><h3 class="ab-t">' + esc(x.t) + '</h3><p class="ab-p">' + esc(x.p) + "</p>" + (x.btn ? modeBtn() : "") + "</div>"; }).join("") +
    '<div class="ab-rail">' + A.scenes.map(function () { return "<i></i>"; }).join("") + "</div></div></div></div>" +
    '<div class="facts">' + A.facts.map(function (f, i) { return '<div class="fact" data-rv style="--o:' + i + '"><b><span data-n="' + f[0] + '">' + f[0] + "</span><small>" + esc(f[1]) + "</small></b><span>" + esc(f[2]) + "</span></div>"; }).join("") + "</div>";
  abIdx = -1;
}
function abUpdate() {
  var ab = $(".ab"); if (!ab) return; var r = ab.getBoundingClientRect(), n = D.about.scenes.length;
  var i = Math.floor(clamp(-r.top / (r.height - innerHeight), 0, .9999) * n); if (i === abIdx) return;
  $$(".ab-pic", ab).forEach(function (el, k) { el.classList.toggle("was", k === abIdx); el.classList.toggle("on", k === i); });
  $$(".ab-item", ab).forEach(function (el, k) { el.classList.toggle("on", k === i); });
  $$(".ab-rail i", ab).forEach(function (el, k) { el.classList.toggle("on", k === i); });
  abIdx = i;
}

function buildYulho() {
  var s = $("#yulho"), Y = D.yulho, c = Y[mode], list = Y.two[mode];
  s.innerHTML = '<div class="ear"></div>' + hd(Y.h) + '<div class="yu"><div class="yu-pic" data-rv="l"><div ' + bg(c.img, "t") + "></div><span>" + esc(Y.h) + '</span></div><div data-rv="r"><p class="yu-desc">' + esc(c.desc) + '</p><dl class="yu-meta">' +
    c.meta.map(function (m) { return "<div><dt>" + esc(m[0]) + "</dt><dd>" + esc(m[1]) + "</dd></div>"; }).join("") + "</dl></div></div>" +
    '<div class="two"><div class="two-hd" data-rv><h3>' + esc(Y.twoH) + "</h3><p>" + esc(Y.twoP) + '</p></div><div class="tabs" data-rv>' +
    list.map(function (x, i) { return '<button type="button" data-i="' + i + '"><span>' + esc(x.k) + "</span></button>"; }).join("") + '</div><div class="two-st" data-rv><div class="two-img">' +
    list.map(function (x) { return "<i " + bg(x.img, "m") + "></i>"; }).join("") + '</div><div class="two-tx"><div class="lab">' + esc(Y.sayLabel) + ' <u></u></div><div class="two-say"></div><div class="lab">' + esc(Y.innerLabel) + ' <u></u></div><p class="two-in"></p><div class="meter"><div><i></i></div><div><i></i></div></div></div></div></div>';
  var max = Math.max.apply(null, list.map(function (x) { return Array.from(x.inner).length; }));
  function sel(i, instant) {
    var x = list[i], sl = Array.from(x.say).length, il = Array.from(x.inner).length, say = $(".two-say", s), us = $$(".lab u", s), ms = $$(".meter i", s);
    $$(".tabs button", s).forEach(function (b, k) { b.classList.toggle("on", k === i); });
    $$(".two-img i", s).forEach(function (b, k) { b.classList.toggle("on", k === i); });
    say.classList.toggle("none", !x.say); say.innerHTML = x.say ? split('"' + x.say + '"') : esc(Y.noSay);
    us[0].textContent = sl + D.ui.chars; us[1].textContent = il + D.ui.chars;
    ms[0].style.width = (sl / max * 100) + "%"; ms[1].style.width = (il / max * 100) + "%";
    type($(".two-in", s), x.inner, 14, { instant: instant, pause: 4 });
  }
  $(".tabs", s).addEventListener("click", function (e) { var b = e.target.closest("button"); if (b) { Snd.play("tap"); sel(+b.dataset.i); } });
  var pc = $(".yu-pic", s), pd = $("div", pc);
  pc.addEventListener("pointermove", function (e) { var r = pc.getBoundingClientRect(); pd.style.setProperty("--tx", ((e.clientX - r.left) / r.width - .5) * 2); pd.style.setProperty("--ty", ((e.clientY - r.top) / r.height - .5) * 2); });
  pc.addEventListener("pointerleave", function () { pd.style.setProperty("--tx", 0); pd.style.setProperty("--ty", 0); });
  sel(0, true); $(".two-st", s)._onin = function () { sel(0); };
}

/* 첫 장면: 답을 고르면 이어지는 대화 */
function buildScene() {
  var s = $("#scene"), S = D.scene, tk = 0, n = 0, date = fill(D.ui.date, "now", S.date);
  s.innerHTML = '<div class="ear"></div>' + hd(S.h, S.p, "hd-c") + '<div class="chat" data-rv="z"><div class="chat-top"><img src="' + pic(D.yulho.now.img, "s") + '" alt=""><b>' + esc(D.yulho.h) + "</b><span>" + esc(date) + '</span></div><div class="chat-body"></div><div class="picks"></div></div>';
  var chat = $(".chat", s), bd = $(".chat-body", s), picks = $(".picks", s);
  function add(cls, tag) { var el = doc.createElement(tag || "p"); el.className = cls; bd.appendChild(el); return el; }
  function follow(el) { var r = el.getBoundingClientRect(); if (r.bottom > innerHeight - 30 && r.top < innerHeight + 500) scrollBy({ top: Math.min(r.bottom - innerHeight + 70, r.top - 90), behavior: "smooth" }); }
  async function play(m, my, reply) {
    var el, p, i; n++;
    if (reply) { el = add("m-you"); el.textContent = m.q; follow(el); await sleep(500); if (my !== tk) return false; }
    el = add("m-img", "div"); el.style.backgroundImage = "url(" + pic(m.img, "m") + ")"; if (reply) follow(el);
    await sleep(650);
    for (i = 0; i < m.n.length; i++) { if (my !== tk) return false; el = add("m-n"); p = type(el, m.n[i], 15, { pause: 6 }); if (reply) follow(el); await p; }
    if (my !== tk) return false;
    if (m.say) { el = add("m-say"); p = type(el, '"' + m.say + '"', 60, { pause: 3 }); if (reply) follow(el); await p; if (my !== tk) return false; }
    el = add("m-info", "div"); el.innerHTML = "<span></span><em></em>"; el.firstChild.textContent = "⌛" + n + " · " + date + " · " + S.time + " · " + S.place;
    p = type(el.lastChild, m.mind, 26, { pause: 5 }); if (reply) follow(el); await p;
    return my === tk;
  }
  function start() {
    var my = ++tk; n = 0; bd.innerHTML = ""; picks.innerHTML = "";
    play(S.first, my, false).then(function (ok) { if (ok) picks.innerHTML = S.picks.map(function (p, i) { return '<button type="button" data-i="' + i + '" style="--i:' + i + '">' + esc(p.q) + "</button>"; }).join(""); });
  }
  picks.addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b) return; Snd.play("tap");
    if (b.classList.contains("again")) { start(); chat.scrollIntoView({ block: "start", behavior: "smooth" }); return; }
    var my = tk; picks.innerHTML = "";
    play(S.picks[+b.dataset.i], my, true).then(function (ok) { if (ok) picks.innerHTML = '<button type="button" class="again">' + esc(D.ui.again) + "</button>"; });
  });
  bd.addEventListener("click", function () { $$("p,em", bd).forEach(function (el) { if (el._end) el._end(); }); });
  chat._onin = start;
}

function buildFaces() {
  var s = $("#faces"), F = D.faces, list = F[mode], half = Math.ceil(list.length / 2);
  function row(arr, off, rev) {
    var h = arr.map(function (x, i) { return '<button type="button" data-i="' + (off + i) + '"><img src="' + pic(x[0], "m") + '" alt="' + esc(x[1]) + '" loading="lazy" decoding="async" draggable="false"><span>' + esc(x[1]) + "</span></button>"; }).join("");
    return '<div class="mq' + (rev ? " rev" : "") + '">' + h + h.replace(/<button /g, '<button tabindex="-1" aria-hidden="true" ') + "</div>";
  }
  s.innerHTML = hd(F.h, F.p[mode], "hd-r") + '<div class="mq-wrap">' + row(list.slice(0, half), 0) + row(list.slice(half), half, true) + "</div>";
  $(".mq-wrap", s).addEventListener("click", function (e) { var b = e.target.closest("button"); if (b) Box.open(list, +b.dataset.i); });
}

/* 오늘 = 벽 너머, 그날 = 사물함 */
function buildWall() {
  var s = $("#wall"); if (mode === "then") return buildLocker(s);
  var Wd = D.wall.now;
  s.innerHTML = '<div class="ear"></div>' + hd(Wd.h, Wd.p) + '<div class="wall" data-rv><div class="w-you"><h3>' + esc(Wd.you) + '</h3><div class="w-btns">' +
    Wd.sounds.map(function (x, i) { return '<button type="button" data-i="' + i + '">' + esc(x.k) + "</button>"; }).join("") + '</div></div><div class="w-mid"></div><div class="w-him"><h3>' + esc(Wd.him) + '</h3><div class="w-img on" ' + bg(Wd.idle, "t") + "></div>" +
    Wd.sounds.map(function () { return '<div class="w-img"></div>'; }).join("") +
    '<svg class="w-cup" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="27"/><circle class="rp" cx="32" cy="32" r="22"/><circle class="rp" cx="32" cy="32" r="15"/><circle class="rp" cx="32" cy="32" r="8"/></svg><p class="w-text"></p></div></div>';
  var mid = $(".w-mid", s), him = $(".w-him", s), imgs = $$(".w-img", s), cup = $(".w-cup", s), tx = $(".w-text", s);
  type(tx, Wd.idleText, 0, { instant: true }); $(".wall", s)._onin = function () { type(tx, Wd.idleText, 24); };
  $(".w-btns", s).addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b) return; var i = +b.dataset.i, x = Wd.sounds[i], im = imgs[i + 1];
    $$(".w-btns button", s).forEach(function (k) { k.classList.toggle("on", k === b); });
    Snd.init(); Snd.play(x.s);
    if (!im.style.backgroundImage) im.style.backgroundImage = "url(" + pic(x.img, "t") + ")";
    imgs.forEach(function (k) { k.classList.toggle("on", k === im); });
    if (x.s !== "none") {
      restart(mid, "hit"); restart(cup, "hit");
      var r = doc.createElement("i"); r.className = "ring"; him.appendChild(r); r.addEventListener("animationend", function () { r.remove(); });
    }
    type(tx, x.t, 24);
  });
}
function buildLocker(s) {
  var L = D.wall.then, sz = innerWidth < 820 ? "t" : "l"; /* 좁은 화면에서는 세로로 선 칸이라 얼굴 쪽을 자른 그림을 쓴다 */
  s.innerHTML = '<div class="ear"></div>' + hd(L.h, L.p) + '<div class="lk" data-rv><div class="lk-img s" ' + bg(L.shut, sz) + '></div><div class="lk-img o" ' + bg(L.open, sz) + '></div><div class="lk-dark"></div><div class="lk-slit"></div><div class="lk-flash"></div><div class="lk-shade"></div><p class="lk-text"></p><button type="button" class="lk-btn btn btn-fill"><b>' + esc(L.btnOpen) + "</b></button></div>";
  var lk = $(".lk", s), tx = $(".lk-text", s), lab = $(".lk-btn b", s), auto = !FINE, t0 = performance.now();
  function at(x, y) { lk.style.setProperty("--mx", x.toFixed(1) + "px"); lk.style.setProperty("--my", y.toFixed(1) + "px"); }
  type(tx, L.shutText, 0, { instant: true }); lk._onin = function () { type(tx, L.shutText, 24); };
  lk.addEventListener("pointermove", function (e) { var r = lk.getBoundingClientRect(); auto = false; at(e.clientX - r.left, e.clientY - r.top); });
  ["pointerup", "pointercancel", "pointerleave"].forEach(function (ev) { lk.addEventListener(ev, function () { if (!FINE) auto = true; }); });
  /* 손가락으로 보는 화면에서는 빛이 스스로 천천히 움직인다 */
  if (!RM) (function loop(now) {
    if (!lk.isConnected) return; requestAnimationFrame(loop); if (!auto || lk.classList.contains("open")) return;
    var r = lk.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return; var t = (now - t0) / 1000;
    at(r.width * (.5 + .3 * Math.sin(t * .7)), r.height * (.36 + .2 * Math.sin(t * 1.1 + 1)));
  })(t0);
  $(".lk-btn", s).addEventListener("click", function () {
    var o = lk.classList.toggle("open"); Snd.init(); Snd.play(o ? "metal" : "shut");
    lab.textContent = o ? L.btnShut : L.btnOpen; type(tx, o ? L.openText : L.shutText, 24);
  });
}

function buildThings() {
  var T = D.things, rot = [-1.4, .9, -.6, 1.2, -1, .7];
  $("#things").innerHTML = '<div class="ear"></div>' + hd(T.h, T.p, "hd-r") + '<div class="th">' + T.list.map(function (x, i) {
    return '<article class="th-c" style="--r:' + rot[i % rot.length] + 'deg"><div data-rv style="--o:' + (i % 3) + '"><div class="th-p"><img src="' + pic(x[mode], "m") + '" alt="" loading="lazy" decoding="async"></div><h3>' + esc(x.k) + "</h3><p>" + esc(x.t) + "</p></div></article>";
  }).join("") + "</div>";
}

function buildPlaces() {
  var s = $("#places"), P = D.places, list = P[mode];
  s.innerHTML = hd(P.h, P.p[mode]) + '<div class="pl" data-rv>' + list.map(function (x, i) {
    return '<button type="button" data-i="' + i + '"><span class="pl-p"><img src="' + pic(x[0], "m") + '" alt="" loading="lazy" decoding="async" draggable="false"></span><b>' + esc(x[1]) + "</b></button>";
  }).join("") + '</div><div class="pl-bar"><i></i></div>';
  var pl = $(".pl", s), bar = $(".pl-bar i", s), down = false, moved = false, sx = 0, sl = 0;
  function upd() { var m = pl.scrollWidth - pl.clientWidth, w = clamp(pl.clientWidth / pl.scrollWidth, .08, 1); bar.style.width = (w * 100) + "%"; bar.style.left = ((m > 0 ? pl.scrollLeft / m : 0) * (1 - w) * 100) + "%"; }
  pl.addEventListener("scroll", upd, { passive: true }); upd(); setTimeout(upd, 600);
  pl.addEventListener("pointerdown", function (e) { if (e.pointerType !== "mouse" || e.button !== 0) return; down = true; moved = false; sx = e.clientX; sl = pl.scrollLeft; });
  pl.addEventListener("pointermove", function (e) {
    if (!down) return; var dx = e.clientX - sx;
    if (!moved && Math.abs(dx) > 5) { moved = true; pl.classList.add("drag"); try { pl.setPointerCapture(e.pointerId); } catch (er) {} }
    if (moved) pl.scrollLeft = sl - dx;
  });
  function up() { down = false; pl.classList.remove("drag"); }
  pl.addEventListener("pointerup", up); pl.addEventListener("pointercancel", up);
  pl.addEventListener("click", function (e) { if (moved) { moved = false; e.preventDefault(); return; } var b = e.target.closest("button"); if (b) Box.open(list, +b.dataset.i); });
}

function buildStart() {
  var S = D.start;
  $("#start").innerHTML = '<div class="ear"></div>' + hd(S.h) + '<div class="st"><div><div class="st-blk" data-rv><h3>' + esc(S.openH) + '</h3><div class="op">' +
    S.opens.map(function (o) { return "<div><b>" + esc(o[0]) + "</b><p>" + esc(o[1]) + "</p></div>"; }).join("") + '</div></div><div class="st-blk" data-rv><h3>' + esc(S.cmdH) + '</h3><div class="cmd">' +
    S.cmds.map(function (c) { return "<div><code>" + esc(c[0]) + "</code><span>" + esc(c[1]) + "</span></div>"; }).join("") + '</div></div><div class="st-blk" data-rv><h3>' + esc(S.noteH) + '</h3><ul class="notes">' +
    S.notes.map(function (n) { return "<li>" + esc(n) + "</li>"; }).join("") + '</ul></div></div><div class="st-cta" data-rv="r"><div class="cta-pic"><img src="' + pic(S.img[mode], "t") + '" alt="" loading="lazy"></div><a class="btn" href="' + D.crack + '" data-crack><b>' + esc(D.ui.play) + "</b></a></div></div>";
}

/* 오늘 ↔ 그날에 따라 달라지는 구역을 다시 그린다 (첫 장면은 그대로 둔다) */
function renderAll() { buildTop(); buildHero(); buildAbout(); buildYulho(); buildFaces(); buildWall(); buildThings(); buildPlaces(); buildStart(); update(); }

/* ── 스크롤 ── */
var SECS = ["hero"].concat(D.nav.map(function (n) { return n[0]; })), ticking = false;
function curSec() { var y = innerHeight * .35, f = hero; SECS.forEach(function (id) { var el = doc.getElementById(id); if (el.getBoundingClientRect().top <= y) f = el; }); return f; }
function update() {
  var y = window.scrollY, max = root.scrollHeight - innerHeight, cur = curSec().id;
  $("#bar").style.transform = "scaleX(" + (max > 0 ? clamp(y / max, 0, 1) : 0) + ")";
  $("#top").classList.toggle("solid", y > 40);
  hero.style.setProperty("--sy", Math.min(y, innerHeight));
  abUpdate();
  $$(".nav a").forEach(function (a) { a.classList.toggle("on", a.dataset.k === cur); });
}
function onScroll() { if (ticking) return; ticking = true; requestAnimationFrame(function () { ticking = false; update(); }); }

/* ── 오늘 ↔ 그날 ── */
var busy = false;
async function setMode(next) {
  if (busy || next === mode) return; busy = true; Snd.init(); mob.classList.remove("on"); $("#toast").classList.remove("on");
  var anchor = curSec(), ar = anchor.getBoundingClientRect(), fr = clamp(-ar.top / ar.height, -1, 1), th = next === "then";
  function apply() {
    mode = next; body.dataset.mode = next; root.style.background = th ? "#efe7d6" : "#07090d";
    var m = $('meta[name="theme-color"]'); if (m) m.content = th ? "#efe7d6" : "#07090d";
    hero.classList.remove("in"); renderAll();
    window.scrollTo({ top: Math.max(0, anchor.offsetTop + fr * anchor.offsetHeight), behavior: "instant" });
    update(); Snd.ambient(next);
  }
  function show() { void hero.offsetWidth; hero.classList.add("in"); observe(); heroInfo(); }
  if (RM) { apply(); show(); busy = false; return; }
  var sh = $("#shift"), p = $(".sh-tx p", sh), b = $(".sh-tx b", sh), cv = $("canvas", sh);
  p.textContent = ""; b.textContent = ""; sh.className = "on to-" + next;
  var stop = tunnel(cv, { dir: th ? 1 : -1 }); Snd.play(th ? "whoosh" : "whooshR", .9);
  await sleep(720);
  stop(); apply(); sh.classList.add("mid");
  stop = tunnel(cv, { tint: th ? "39,35,28" : "255,255,255", dir: th ? 1 : -1, alpha: .22, n: 60 });
  Snd.play(th ? "chime" : "lock");
  b.textContent = fill(th ? D.mode.then2 : D.mode.now2, next);
  await type(p, th ? D.mode.then1 : D.mode.now1, 40, { pause: 3 });
  await sleep(800);
  sh.classList.add("out"); stop(); show();
  await sleep(680);
  sh.className = ""; busy = false;
}

/* ── 떠다니는 먼지, 포인터를 따라오는 빛, 메인 그림의 움직임 ── */
var ptx = innerWidth / 2, pty = innerHeight / 2;
addEventListener("pointermove", function (e) { ptx = e.clientX; pty = e.clientY; }, { passive: true });
function startFx() {
  if (RM) return;
  var cv = $("#fx"), c = cv.getContext("2d"), glow = $("#glow"), W, H, dpr, P = [], n = innerWidth < 820 ? 24 : 54, gx = ptx, gy = pty, hx = 0, hy = 0, i;
  function size() { dpr = Math.min(window.devicePixelRatio || 1, 1.5); W = cv.width = Math.round(innerWidth * dpr); H = cv.height = Math.round(innerHeight * dpr); }
  size(); addEventListener("resize", size);
  for (i = 0; i < n; i++) P.push({ x: Math.random(), y: Math.random(), z: .25 + Math.random() * .75, p: Math.random() * 6.28 });
  (function loop(t) {
    requestAnimationFrame(loop); if (doc.hidden) return;
    var th = mode === "then", col = th ? "120,92,54" : "178,205,255", dir = th ? -1 : 1;
    c.clearRect(0, 0, W, H);
    for (i = 0; i < n; i++) {
      var p = P[i]; p.y += dir * (.0003 + .0007 * p.z); p.x += Math.sin(t / 1900 + p.p) * .00022;
      if (p.y > 1.02) p.y = -.02; else if (p.y < -.02) p.y = 1.02; if (p.x > 1.02) p.x = -.02; else if (p.x < -.02) p.x = 1.02;
      c.fillStyle = "rgba(" + col + "," + ((.1 + .42 * p.z) * (th ? .6 : 1)).toFixed(3) + ")"; c.beginPath(); c.arc(p.x * W, p.y * H, (.5 + 1.7 * p.z) * dpr, 0, 6.2832); c.fill();
    }
    if (!FINE) return;
    gx += (ptx - gx) * .12; gy += (pty - gy) * .12; glow.style.transform = "translate3d(" + gx.toFixed(1) + "px," + gy.toFixed(1) + "px,0)";
    if (window.scrollY < innerHeight) { hx += ((ptx / innerWidth - .5) * 2 - hx) * .08; hy += ((pty / innerHeight - .5) * 2 - hy) * .08; hero.style.setProperty("--px", hx.toFixed(3)); hero.style.setProperty("--py", hy.toFixed(3)); }
  })(0);
}

/* ── 입장: 문 → 그림 두 장을 오가는 장면 → 제목 ── */
var entered = false, started = false, startedAt = 0, skipRej = null;
var skipP = new Promise(function (_, rej) { skipRej = rej; }); skipP.catch(function () {});
function race(p) { return Promise.race([p, skipP]); }
function w(ms) { return race(sleep(ms)); }
/* 화면을 가득 채운 그림에서 한 점(%)이 놓이는 화면 좌표 */
function coverPt(pt, pos) { var vw = innerWidth, vh = innerHeight, s = Math.max(vw / 1856, vh / 1280), iw = 1856 * s, ih = 1280 * s; return [(vw - iw) * pos[0] / 100 + iw * pt[0] / 100, (vh - ih) * pos[1] / 100 + ih * pt[1] / 100]; }
function buildGate() {
  var a = D.hero.now, b = D.hero.then;
  gate.innerHTML = '<div class="g-hall"><div class="g-lamp"></div><div class="g-frame"><div class="g-open"><i style="background-image:url(' + pic(a.img, "l") + ')"></i></div><div class="g-door"><span class="g-num">' + esc(D.door) + '</span><span class="g-peep"></span><span class="g-knob"><i></i></span></div></div><div class="g-spill"></div><button type="button" class="g-bell" aria-label="' + D.ui.enter + '"><i></i></button></div>' +
    '<div class="g-stage"><div class="g-tv"><div class="st-pic st-a" ' + bg(a.img, "l", a.pos) + '></div><div class="st-pic st-b" ' + bg(b.img, "l", b.pos) + '></div><canvas class="st-cv"></canvas><div class="st-flash"></div><div class="st-noise"></div><div class="st-scan"></div></div><div class="st-bar t"></div><div class="st-bar b"></div><div class="st-sub"></div><div class="st-title">' + Array.from(D.title).map(function (c) { return "<span>" + esc(c) + "</span>"; }).join("") + "</div></div>";
}
async function intro() {
  var a = D.hero.now, hall = $(".g-hall", gate), stage = $(".g-stage", gate), A = $(".st-a", gate), B = $(".st-b", gate), cv = $(".st-cv", gate), fl = $(".st-flash", gate), nz = $(".st-noise", gate), sub = $(".st-sub", gate), ttl = $(".st-title", gate);
  gate.classList.add("rung"); Snd.play("bell");
  await w(900);
  gate.classList.add("open"); Snd.play("lock"); setTimeout(function () { if (!entered) Snd.play("creak"); }, 330);
  await w(1650);
  /* 문 안으로 들어간다 */
  var fr = $(".g-frame", gate).getBoundingClientRect(), e = coverPt(a.eye, a.pos);
  hall.style.transformOrigin = (fr.left + fr.width / 2) + "px " + (fr.top + fr.height * .36) + "px";
  hall.style.setProperty("--gs", (Math.max(innerWidth / fr.width, innerHeight / fr.height) * 1.2).toFixed(2));
  hall.classList.add("push"); Snd.play("whoosh", .9);
  A.style.transformOrigin = B.style.transformOrigin = e[0].toFixed(1) + "px " + e[1].toFixed(1) + "px";
  await w(520);
  stage.classList.add("on"); A.style.setProperty("--d", "7s"); A.style.transform = "scale(1.08)";
  await w(950);
  Snd.play("heart");
  await race(type(sub, D.intro[0], 130, { pause: 2, snd: true }));
  Snd.play("heart");
  await w(700);
  /* 눈동자로 빨려 든다 → 그날의 교실 */
  sub.textContent = ""; A.classList.add("pull"); A.style.setProperty("--d", "1.05s"); A.style.transform = "scale(18)";
  var eye = e[0].toFixed(1) + "px " + e[1].toFixed(1) + "px", stop = tunnel(cv, { cx: e[0] / innerWidth, cy: e[1] / innerHeight, n: 240, alpha: 1 }); cv.classList.add("on"); Snd.play("whoosh", 1.1);
  await w(960);
  restart(fl, "go");
  B.style.setProperty("--d", "0s"); B.style.transformOrigin = "50% 40%"; B.style.transform = "scale(1.45)"; B.style.clipPath = "circle(150% at " + eye + ")"; B.style.opacity = "1"; A.style.opacity = "0";
  void B.offsetWidth; B.style.setProperty("--d", "3s"); B.style.transform = "scale(1.02)";
  cv.classList.remove("on"); setTimeout(stop, 300); Snd.play("chime");
  await w(1050);
  await race(type(sub, D.intro[1], 95, { pause: 2, snd: true }));
  await w(1350);
  /* 다시 끌려 나온다 → 오늘의 현관 */
  sub.textContent = ""; stop = tunnel(cv, { cx: e[0] / innerWidth, cy: e[1] / innerHeight, dir: -1, n: 240, alpha: 1 }); cv.classList.add("on"); Snd.play("whooshR", 1);
  A.style.setProperty("--d", "0s"); A.style.transform = "scale(18)"; A.style.opacity = "1";
  B.style.transformOrigin = eye; B.style.clipPath = "circle(26% at " + eye + ")"; B.style.setProperty("--d", ".85s"); B.style.transform = "scale(.01)";
  void A.offsetWidth; A.style.setProperty("--d", "1.1s"); A.style.transform = "scale(1)";
  await w(800);
  A.classList.remove("pull"); B.style.opacity = "0"; cv.classList.remove("on"); setTimeout(stop, 300);
  await w(450);
  setTimeout(function () { if (entered) return; A.classList.add("dread"); nz.classList.add("on"); Snd.play("static", 2.4); Snd.play("heart"); }, 450);
  await race(type(sub, D.intro[2], 105, { pause: 2, snd: true }));
  await w(1050);
  /* 텔레비전이 꺼지듯 닫히고 제목이 찍힌다 */
  sub.textContent = ""; stage.classList.add("off"); Snd.cut(); Snd.play("off");
  await w(480);
  stage.classList.add("off2");
  await w(400);
  ttl.classList.add("on"); Snd.play("thud"); setTimeout(function () { if (!entered) Snd.play("thud"); }, 150);
  await w(1500);
}
function enter(cut) {
  if (entered) return; entered = true; if (cut) Snd.cut();
  body.classList.remove("locked"); gate.classList.add("gone"); hero.classList.add("in");
  Snd.ambient(mode); heroInfo(); observe(); startFx(); update();
  setTimeout(function () { gate.innerHTML = ""; }, 1300);
}
function gateGo() {
  if (entered) return;
  if (!started) { started = true; startedAt = performance.now(); Snd.init(); intro().then(function () { enter(false); }, function () { enter(true); }); }
  else if (performance.now() - startedAt > 700) skipRej(new Error("skip"));
}
gate.addEventListener("click", gateGo);
doc.addEventListener("keydown", function (e) {
  if (e.key === "Escape") mob.classList.remove("on");
  if (entered || e.target.closest(".g-bell")) return;
  if (e.key === "Enter" || e.key === " " || e.key === "Escape") { e.preventDefault(); gateGo(); }
});

/* ── 누르는 것들 ── */
doc.addEventListener("click", function (e) {
  var t = e.target, el; if (!t.closest) return;
  if (t.closest(".mode-btn")) { e.preventDefault(); setMode(mode === "now" ? "then" : "now"); return; }
  if ((el = t.closest(".snd"))) { Snd.init(); var on = Snd.toggle(); el.classList.toggle("off", !on); toast(D.ui.sound + " " + (on ? D.ui.on : D.ui.off)); return; }
  if (t.closest(".burger")) { mob.classList.toggle("on"); return; }
  if (t.closest(".mob a")) { mob.classList.remove("on"); return; }
  if (t.closest("[data-crack]") && D.crack === "#") { e.preventDefault(); toast(D.crackWait); }
});
["pointerdown", "keydown"].forEach(function (ev) { doc.addEventListener(ev, function () { Snd.init(); }, { once: true, passive: true }); });
addEventListener("scroll", onScroll, { passive: true }); addEventListener("resize", onScroll);

/* ── 시작 ── */
$("#shift").innerHTML = '<div class="sh-iris"></div><canvas></canvas><div class="sh-tx"><p></p><b></b></div>';
body.dataset.mode = mode; if (mode === "then") root.style.background = "#efe7d6";
buildScene(); renderAll();
$("#foot").innerHTML = "<b>" + esc(D.title) + "</b>" + D.foot.map(function (f) { return "<span>" + esc(f) + "</span>"; }).join("");
new Image().src = pic(D.hero.then.img, "l");
if (RM || /[?&]skip\b/.test(Q)) enter(false);
else { buildGate(); setTimeout(function () { gate.classList.add("lit"); }, 350); }
})();
