/* 한동귀래 寒冬歸來 소개 사이트 — 화면 동작. 글과 그림 목록은 data.js 에서 고칩니다. */
(function () {
"use strict";
var D = window.JT, doc = document, body = doc.body, root = doc.documentElement;
var $ = function (s, r) { return (r || doc).querySelector(s); };
var $$ = function (s, r) { return Array.prototype.slice.call((r || doc).querySelectorAll(s)); };
var RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
var FINE = matchMedia("(hover: hover) and (pointer: fine)").matches;
var SMALL = matchMedia("(max-width:720px)").matches; /* 좁은 화면: 작은 그림을 쓰고 효과를 줄인다 */
var Q = location.search, NOW = new Date();
var mode = /[?&]then\b/.test(Q) ? "then" : "now";
var BG = { now: "#050608", then: "#f2efe8" };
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

/* ── 제목 글씨: PV 엔딩과 같은 글씨와 금 간 선 ── */
var TP = "M192 62 Q212 72 240 75 L273 77 L257 95 Q253 99 245 96 Q218 88 192 62 Z M68 124 C143 122 211 118 284 112 L300 104 L328 117 L315 122 Q199 125 163 133 Z M234 141 C279 138 301 157 301 183 C301 212 273 231 234 232 C195 233 172 216 172 190 C172 164 198 143 234 141 Z M238 148 C214 149 202 167 202 190 C202 214 214 227 235 225 C257 224 271 210 271 184 C271 161 259 147 238 148 Z M307 47 L364 64 Q372 66 368 75 L365 87 L364 201 Q363 246 348 276 L343 281 Q335 241 335 192 L335 88 Q335 68 307 47 Z M359 165 L392 163 L406 153 L429 167 L415 172 L357 173 Z M189 253 Q216 256 245 266 L242 277 L242 312 Q242 326 257 325 C302 323 345 320 368 318 L391 306 L418 322 C371 325 312 328 253 336 Q211 340 211 315 L211 279 Q211 266 189 253 Z M454 74 L502 81 L588 78 L608 68 L637 83 L622 87 L500 90 L498 144 Q498 151 510 151 L597 148 L614 139 L638 152 L624 156 L497 161 Q467 162 467 147 L467 100 Q467 90 454 74 Z M526 157 L558 154 L554 200 L527 200 Z M401 199 Q462 201 614 193 L631 185 L656 198 L646 202 C573 201 495 204 436 211 Z M541 225 C584 223 610 246 610 279 C610 311 583 339 538 341 C492 343 468 320 468 289 C468 253 497 227 541 225 Z M544 232 C516 231 500 254 500 285 C500 314 514 334 538 334 C563 334 578 312 578 281 C578 251 565 233 544 232 Z M694 96 Q722 99 805 93 L823 81 L852 95 L846 106 Q838 144 814 190 L808 191 Q813 154 814 102 Q760 104 718 111 Z M674 200 C713 199 799 192 883 179 L882 185 C835 197 739 209 695 215 Z M750 202 L781 200 L779 269 C777 310 771 329 761 347 Q752 318 752 280 Z M842 57 L892 71 Q900 73 896 82 L893 97 L892 255 Q891 325 874 385 Q865 305 865 230 L865 89 Q865 75 842 57 Z M929 102 Q953 103 1011 99 L1026 89 L1043 103 L1039 113 L1027 163 L1036 168 L1031 174 L962 179 L962 243 Q962 252 972 251 Q1030 247 1077 231 L1077 237 Q1027 258 962 266 Q933 270 933 251 L933 188 Q933 179 920 171 Q951 172 1008 167 L1011 108 L950 115 Z M1036 69 L1083 86 L1079 104 L1079 241 Q1078 298 1063 321 L1059 324 Q1052 290 1052 248 L1052 100 Q1052 86 1032 71 Z M1073 169 L1129 166 L1240 167 L1129 174 L1073 178 Z M1082 48 L1148 65 L1144 88 L1143 216 C1143 302 1141 341 1124 370 Q1115 317 1114 255 L1114 86 Q1114 71 1085 48 Z";
var CR = ["313 685L408 594L429 580L452 551L457 550L503 511L510 499L581 446L608 435L672 391", "412 697L432 609L429 580L395 560L377 525L350 507", "429 580L474 583L491 591L525 598L579 631", "503 511L536 535L547 538L569 561L640 601", "510 499L506 467L500 460L487 401", "613 379L699 464L703 476L774 544L805 560L851 609L949 668", "774 544L799 503L799 496L831 461", "774 544L729 614L724 629L691 688L684 715", "692 665L712 653L779 652", "905 710L988 607L1003 578L1044 541L1054 538L1112 480L1122 475L1236 351", "1003 578L954 573L944 565L914 552L876 550", "1044 541L1013 509L1001 500L977 465", "1112 480L1152 493L1198 498L1223 512L1286 516", "1044 541L1068 592L1074 610L1107 644L1131 682", "1158 696L1198 637L1211 598L1299 550L1311 536L1401 491L1477 437", "1299 550L1345 608L1364 622L1401 669", "1311 536L1290 475L1250 414", "1211 598L1199 568L1137 544"];
var TT = 'transform="translate(211 352) scale(1.015)"';
function cracks() { return CR.map(function (d, i) { return '<path pathLength="1" style="--i:' + i + '" d="M' + d + '"/>'; }).join(""); }
function emblem(id) {
  return '<svg class="em" viewBox="250 262 1232 498" aria-hidden="true"><defs>' +
    '<linearGradient id="' + id + 'g" x1="0" y1="0" x2="0" y2="1"><stop class="s1" offset="0"/><stop class="s2" offset=".58"/><stop class="s3" offset="1"/></linearGradient>' +
    '<linearGradient id="' + id + 'a" gradientUnits="userSpaceOnUse" x1="429" y1="305" x2="612" y2="305"><stop class="s0" offset="0" stop-opacity="0"/><stop class="s0" offset="1"/></linearGradient>' +
    '<linearGradient id="' + id + 'b" gradientUnits="userSpaceOnUse" x1="1303" y1="305" x2="1120" y2="305"><stop class="s0" offset="0" stop-opacity="0"/><stop class="s0" offset="1"/></linearGradient>' +
    '<clipPath id="' + id + 'c"><path ' + TT + ' d="' + TP + '"/></clipPath></defs>' +
    '<g class="em-o"><path stroke="url(#' + id + 'a)" d="M429 305H612"/><path stroke="url(#' + id + 'b)" d="M1120 305H1303"/><path class="dm" d="M628 298l7 7-7 7-7-7z"/><path class="dm" d="M1104 298l7 7-7 7-7-7z"/><text x="899" y="321" text-anchor="middle">' + esc(D.hanja) + "</text></g>" +
    '<g class="em-c">' + cracks() + "</g>" +
    '<path class="em-t" fill="url(#' + id + 'g)" ' + TT + ' d="' + TP + '"/>' +
    '<g class="em-k" clip-path="url(#' + id + 'c)">' + cracks() + "</g></svg>";
}
function wordmark() { return '<svg viewBox="60 40 1190 352" aria-hidden="true"><path d="' + TP + '"/></svg>'; }
/* ── 성에: 모서리에서 뻗어 나오는 얼음 결정 선 (입장 화면과 메인 화면 모서리) ── */
function rnd(s) { return function () { s = s + 0x6D2B79F5 | 0; var t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function frostSvg(seed, cls) {
  var r = rnd(seed), d = [], k = 0, i;
  function br(x, y, a, len, depth) {
    var segs = 3 + (r() * 3 | 0), s = "M" + x.toFixed(1) + " " + y.toFixed(1), j, l;
    for (j = 0; j < segs; j++) {
      a += (r() - .5) * .5; l = len / segs * (.7 + r() * .6); x += Math.cos(a) * l; y += Math.sin(a) * l; s += "L" + x.toFixed(1) + " " + y.toFixed(1);
      if (depth < 2 && r() < .75) br(x, y, a + (r() < .5 ? 1 : -1) * (.5 + r() * .5), len * (.34 + r() * .2), depth + 1);
    }
    d.push('<path pathLength="1" style="--i:' + (k++) + ";--w:" + (1.5 - depth * .45).toFixed(2) + '" d="' + s + '"/>');
  }
  for (i = 0; i < 5; i++) br(0, 0, .1 + i * .34 + r() * .1, 44 + r() * 42, 0);
  return '<svg class="frost ' + cls + '" viewBox="0 0 100 100" aria-hidden="true">' + d.join("") + "</svg>";
}
function no(i) { return (i < 9 ? "0" : "") + (i + 1); }

/* ── 소리: 파일 없이 브라우저에서 만든다 (입장 영상의 소리는 영상 파일의 것) ── */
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
    wind: function (t) { noise(t, 1.1, { type: "bandpass", f: 260, to: 900, q: .9, v: .16, a: .7 }); },
    windR: function (t) { noise(t, 1.2, { type: "bandpass", f: 900, to: 200, q: .9, v: .16, a: .5 }); },
    chime: function (t) { [659.3, 523.3, 587.3, 392].forEach(function (f, i) { tone(f, t + i * .44, 1.3, { type: "triangle", v: .09 }); tone(f * 2, t + i * .44, .5, { v: .02 }); }); },
    ice: function (t) { noise(t, .05, { type: "highpass", f: 4200, v: .08, a: .002 }); tone(2100, t, .5, { to: 1700, v: .03 }); tone(3150, t + .04, .35, { v: .015 }); },
    heart: function (t) { tone(64, t, .2, { to: 40, v: .4 }); tone(58, t + .27, .25, { to: 36, v: .3 }); },
    tick: function (t) { noise(t, .016, { type: "highpass", f: 3600, v: .04, a: .002 }); },
    tap: function (t) { tone(720, t, .05, { v: .03 }); },
    drawer: function (t) { noise(t, .1, { type: "bandpass", f: 320, to: 760, q: 1.4, v: .22, a: .18 }); tone(96, t + .27, .2, { to: 44, v: .45 }); noise(t + .27, .07, { f: 500, v: .3 }); },
    step: function (t) { for (var i = 0; i < 4; i++) { tone(84, t + i * .38, .12, { to: 46, v: .34 - i * .06 }); noise(t + i * .38, .05, { f: 260, v: .16 - i * .03 }); } },
    knock: function (t) { [0, .24].forEach(function (d) { tone(190, t + d, .09, { to: 92, v: .5, a: .003 }); noise(t + d, .04, { type: "bandpass", f: 720, q: 1, v: .25, a: .003 }); }); },
    hum: function (t) { [392, 440, 493.9, 440, 392, 329.6, 392].forEach(function (f, i) { tone(f, t + i * .34, .3, { v: .06, a: .06 }); }); },
    none: function () {},
    metal: function (t) { noise(t, .22, { type: "bandpass", f: 2300, q: 9, v: .3 }); tone(520, t, .7, { type: "triangle", to: 505, v: .07 }); tone(104, t + .03, .3, { to: 50, v: .45 }); },
    shut: function (t) { tone(110, t, .3, { to: 44, v: .55, a: .004 }); noise(t, .1, { type: "bandpass", f: 1500, q: 5, v: .25 }); },
    /* 금이 가는 소리 · 성에가 끼는 소리 · 유리가 깨져 쏟아지는 소리 */
    crack: function (t) { var i, d = 0; tone(120, t, .25, { to: 50, v: .36, a: .004 }); noise(t, .06, { type: "bandpass", f: 1800, q: 2, v: .24, a: .002 }); for (i = 0; i < 8; i++) { d += .03 + Math.random() * .09; noise(t + d, .03, { type: "highpass", f: 2600 + Math.random() * 3000, v: .1, a: .002 }); tone(1500 + Math.random() * 1600, t + d, .08, { to: 700, v: .025, a: .002 }); } },
    frost: function (t) { noise(t, 1.1, { type: "highpass", f: 5200, to: 7600, v: .03, a: .5 }); [2794, 3520, 4186].forEach(function (f, i) { tone(f, t + .15 + i * .22, .7, { v: .011 }); }); },
    shatter: function (t) {
      var i; noise(t, .5, { type: "highpass", f: 2600, to: 6000, v: .17, a: .004 }); noise(t + .22, .95, { type: "highpass", f: 6400, v: .05, a: .05 }); tone(84, t, .45, { to: 36, v: .45 });
      [1568, 2093, 2637, 3136, 1760, 2349].forEach(function (f, i) { tone(f, t + .03 + i * .045, .5, { type: "triangle", v: .035 }); });
      for (i = 0; i < 14; i++) tone(1800 + Math.random() * 3600, t + .1 + Math.random() * 1.15, .22 + Math.random() * .4, { type: "triangle", v: .014 + Math.random() * .02 });
    }
  };
  function play(n, arg) { if (!ctx || !on || !lib[n]) return; if (ctx.state === "suspended") ctx.resume(); try { lib[n](ctx.currentTime + .01, arg); } catch (e) {} }
  /* 깔리는 소리: 오늘 = 낮은 바람 소리, 그날 = 옅은 교실 소리 */
  function ambient(m) {
    want = m; if (!ctx) return;
    if (!amb) {
      var s = ctx.createBufferSource(), lp = ctx.createBiquadFilter(), g = ctx.createGain(), pg = ctx.createGain();
      s.buffer = nbuf; s.loop = true; lp.type = "lowpass"; lp.frequency.value = 200; g.gain.value = 0; s.connect(lp); lp.connect(g); g.connect(master); s.start();
      pg.gain.value = 0; pg.connect(master);
      var os = [0, 1, 2].map(function () { var o = ctx.createOscillator(), og = ctx.createGain(); o.type = "sine"; og.gain.value = .33; o.connect(og); og.connect(pg); o.start(); return o; });
      var lfo = ctx.createOscillator(), lg = ctx.createGain(); lfo.frequency.value = .07; lg.gain.value = .01; lfo.connect(lg); lg.connect(pg.gain); lfo.start();
      var wl = ctx.createOscillator(), wg = ctx.createGain(); wl.frequency.value = .11; wg.gain.value = 90; wl.connect(wg); wg.connect(lp.frequency); wl.start();
      amb = { lp: lp, g: g, pg: pg, os: os };
    }
    var t = ctx.currentTime, th = m === "then", fr = th ? [196, 246.94, 293.66] : [55, 82.41, 110.6];
    amb.lp.frequency.setTargetAtTime(th ? 1100 : 300, t, .8); amb.g.gain.setTargetAtTime(th ? .01 : .045, t, .8);
    amb.pg.gain.setTargetAtTime(th ? .012 : .035, t, 1);
    amb.os.forEach(function (o, i) { o.frequency.setTargetAtTime(fr[i], t, .4); });
  }
  function toggle() { on = !on; try { localStorage.setItem("jt-snd", on ? "1" : "0"); } catch (e) {} if (ctx) master.gain.setTargetAtTime(on ? .8 : 0, ctx.currentTime, .08); return on; }
  return { init: init, play: play, ambient: ambient, toggle: toggle, isOn: function () { return on; } };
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
      setTimeout(step, sp * (/[.,…?!]/.test(ch) ? (o.pause || 5) : 1));
    })();
  });
}

var toastT;
function toast(m) { var t = $("#toast"); t.textContent = m; t.classList.add("on"); clearTimeout(toastT); toastT = setTimeout(function () { t.classList.remove("on"); }, 2200); }

/* ── 크게 보기 ── */
var Box = (function () {
  var el = $("#box"), list = [], idx = 0;
  el.innerHTML = '<figure><div class="bx-s"><img alt=""></div><figcaption><span></span><small></small></figcaption><p class="bx-h">' + esc(D.ui.pan) + '</p></figure><button type="button" class="bx p" aria-label="' + D.ui.prev + '">‹</button><button type="button" class="bx n" aria-label="' + D.ui.next + '">›</button><button type="button" class="bx x" aria-label="' + D.ui.close + '">×</button>';
  var img = $("img", el), cap = $("figcaption span", el), sm = $("small", el), sc = $(".bx-s", el);
  /* 좁은 화면에서는 그림을 키워 옆으로 밀어 본다. 처음에는 얼굴 쪽을 가운데에 둔다 */
  img.addEventListener("load", function () { var f = D.focus[list[idx][0]]; sc.scrollLeft = clamp((f == null ? 50 : f) / 100 * sc.scrollWidth - sc.clientWidth / 2, 0, sc.scrollWidth); });
  function show() { var x = list[idx]; img.style.animation = "none"; void img.offsetWidth; img.style.animation = ""; img.src = pic(x[0], "l"); img.alt = x[1]; cap.textContent = x[1]; sm.textContent = (idx + 1) + " / " + list.length; }
  function open(l, i) { list = l; idx = i; show(); el.classList.add("on"); Snd.play("tap"); }
  function close() { el.classList.remove("on"); }
  function go(d) { idx = (idx + d + list.length) % list.length; show(); Snd.play("tap"); }
  el.addEventListener("click", function (e) { var b = e.target.closest(".bx"); if (!b) { if (e.target === el) close(); return; } if (b.classList.contains("x")) close(); else go(b.classList.contains("p") ? -1 : 1); });
  doc.addEventListener("keydown", function (e) { if (!el.classList.contains("on")) return; if (e.key === "Escape") close(); else if (e.key === "ArrowLeft") go(-1); else if (e.key === "ArrowRight") go(1); });
  return { open: open, close: close };
})();

/* ── 화면에 들어오면 나타나기 ── */
function seen(el) { el.classList.add("in"); if (el._onin) { var f = el._onin; el._onin = null; f(); } }
var io = ("IntersectionObserver" in window) ? new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { io.unobserve(e.target); seen(e.target); } }); }, { threshold: .14, rootMargin: "0px 0px -6% 0px" }) : null;
function observe() { $$("[data-rv],.hd").forEach(function (el) { if (el.classList.contains("in")) return; if (io) io.observe(el); else seen(el); }); }

/* ── 구역 만들기 ── */
var ORN = '<i class="orn" aria-hidden="true"><b></b></i>';
var NAVK = D.nav.map(function (n) { return n[0]; });
function hd(t, p, k) {
  var i = NAVK.indexOf(k);
  return '<div class="hd">' + (i < 0 ? "" : '<span class="hd-n"><b>' + no(i) + "</b><i></i>" + no(NAVK.length - 1) + "</span>") + ORN + '<h2 aria-label="' + esc(t) + '">' + split(t) + "</h2>" + (p ? "<p>" + esc(p) + "</p>" : "") + "</div>";
}
function other() { return mode === "now" ? "then" : "now"; }
/* 다른 시점의 그림을 작게 붙인다. 누르면 그 시점으로 넘어간다 */
function oth(n, cls) { var o = other(); return '<button type="button" class="oth' + (cls ? " " + cls : "") + '" data-to="' + o + '"><span class="oth-p"><img src="' + pic(n, "s") + '" alt="" loading="lazy" decoding="async"></span><span class="oth-t"><b>' + esc(D.ui[o]) + "</b><em>" + yearOf(o) + "</em></span></button>"; }
function modeBtn(c) { return '<button class="mode-btn' + (c ? " " + c : "") + '" type="button"><i></i><span>' + esc(mode === "now" ? D.mode.toThen : D.mode.toNow) + "</span></button>"; }
function navLabel(n) { return (mode === "then" && D.navThen[n[0]]) || n[1]; }
/* 가로로 긴 장면 그림. 좁은 화면에서는 얼굴 쪽을 자른 그림(t)이 있으면 그것을 쓴다 */
function still(n, size, rv) {
  var t = D.focus[n] != null;
  return '<figure class="still' + (t ? " has-t" : "") + '"' + (rv === false ? "" : ' data-rv="film"') + "><picture>" + (t ? '<source media="(max-width:720px)" srcset="' + pic(n, "t") + '">' : "") + '<img src="' + pic(n, size || "l") + '" alt="" loading="lazy" decoding="async"></picture></figure>';
}
var mob = doc.createElement("div"); mob.className = "mob"; body.appendChild(mob);
var hero = $("#hero"), gate = $("#gate");

function buildTop() {
  $("#top").innerHTML = '<a class="brand" href="#hero" aria-label="' + esc(D.title) + '">' + wordmark() + '</a><nav class="nav">' +
    D.nav.map(function (n) { return '<a href="#' + n[0] + '" data-k="' + n[0] + '">' + esc(navLabel(n)) + "</a>"; }).join("") + "</nav>" + modeBtn("top") +
    '<button class="snd' + (Snd.isOn() ? "" : " off") + '" type="button" aria-label="' + D.ui.sound + '"><span><i></i><i></i><i></i><i></i></span></button><button class="burger" type="button" aria-label="' + D.ui.menu + '"><i></i></button>';
  mob.innerHTML = D.nav.map(function (n, i) { return '<a href="#' + n[0] + '" style="--i:' + i + '">' + esc(navLabel(n)) + "</a>"; }).join("");
}
function buildRail() { $("#rail").innerHTML = D.nav.map(function (n, i) { return '<a href="#' + n[0] + '" data-k="' + n[0] + '" tabindex="-1"><i></i><span>' + no(i) + " · " + esc(navLabel(n)) + "</span></a>"; }).join(""); }

function buildHero() {
  var a = D.hero.now, b = D.hero.then, c = D.hero[mode];
  if (!hero.firstChild) hero.innerHTML = '<div class="h-pic h-now" ' + bg(a.img, "l", a.pos) + '></div><div class="h-pic h-then" ' + bg(b.img, "l", b.pos) + '></div><div class="h-veil"></div>' + frostSvg(5, "tl") + frostSvg(23, "tr") +
    '<div class="h-hj" aria-hidden="true">' + Array.from(D.hanja).map(function (ch) { return "<span>" + ch + "</span>"; }).join("") + '</div><p class="h-cap"></p><div class="h-in"></div><div class="h-info"><b></b><em></em></div><a class="h-down" href="#about" aria-label="' + D.ui.scroll + '"><i></i></a>';
  $(".h-cap", hero).innerHTML = "<b>" + esc(c.cap[0]) + "</b><span>" + esc(c.cap[1]) + "</span>";
  $(".h-in", hero).innerHTML = '<p class="h-tag">' + esc(D.hero.tag) + '</p><h1 class="h-em" aria-label="' + esc(D.title + " " + D.hanja) + '">' + emblem("hm") + '</h1><p class="h-lead">' +
    c.lead.map(function (s, i) { return '<span style="--i:' + i + '">' + esc(s) + "</span>"; }).join("") + '</p><div class="h-btns"><a class="btn btn-fill" href="' + D.crack + '" data-crack><b>' + esc(D.ui.play) + "</b></a>" + modeBtn() + "</div>";
}
var infoT = null;
function heroInfo() {
  clearInterval(infoT); var h = D.hero[mode], b = $(".h-info b", hero), em = $(".h-info em", hero), i = 0, n = 0;
  function tick() { n++; b.textContent = "⌛" + n + " · " + fill(D.ui.date, mode) + " · " + h.info[0] + " · " + h.info[1]; type(em, h.minds[i++ % h.minds.length], 38, { keep: true }); }
  tick(); infoT = setInterval(function () { if (!doc.hidden && scrollY < innerHeight * .8) tick(); }, 7600);
}

/* 숫자 띠: 수록 분량을 세어 올리고, 오른쪽 칸에서 오늘 ↔ 그날을 오간다 */
function count(el) { var n = +el.dataset.n, t0 = performance.now(); if (RM) return; (function f(now) { var p = clamp((now - t0) / 1500, 0, 1); el.textContent = Math.round(n * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(f); })(t0); }
function buildNums() {
  var s = $("#nums"), o = other();
  s.innerHTML = '<div class="nm" data-rv>' + D.about.facts.map(function (f) { var m = /^(.*?)\s*(\d+)(.*)$/.exec(f) || [0, f, "", ""]; return '<div class="nm-c"><span>' + esc(m[1]) + '</span><p><b data-n="' + m[2] + '">' + m[2] + "</b><i>" + esc(m[3]) + "</i></p></div>"; }).join("") +
    '<div class="nm-c nm-m"><span>' + esc(D.ui[mode]) + " " + yearOf(mode) + '</span><p><b>' + yearOf(o) + "</b><i>" + esc(D.ui[o]) + "</i></p>" + modeBtn("sm") + "</div></div>";
  $(".nm", s)._onin = function () { $$("b[data-n]", s).forEach(count); };
}
function buildAbout() {
  var A = D.about, o = other();
  $("#about").innerHTML = hd(A.h, null, "about") + '<div class="ab">' + A.scenes.map(function (x, i) {
    var head = '<span class="ab-n">' + no(i) + '</span><span class="lab">' + esc(x.k) + "</span><h3>" + esc(x.t) + "</h3>";
    if (x.btn) return '<article class="ab-dual" data-rv>' + ["now", "then"].map(function (m) {
      var off = m !== mode;
      return (off ? '<button type="button" data-to="' + m + '" class="du-p off">' : '<div class="du-p">') + '<img src="' + pic(x[m], "t") + '" alt="" loading="lazy" decoding="async"><span><b>' + esc(D.ui[m]) + "</b>" + yearOf(m) + "</span>" + (off ? "</button>" : "</div>");
    }).join("") + '<i class="du-x"></i><div class="du-tx"><div>' + head + "</div><div><p>" + esc(x.p) + "</p>" + modeBtn() + "</div></div></article>";
    return '<article class="ab-s' + (i % 2 ? " alt" : "") + '"><figure class="ab-pic" data-rv="film"><img src="' + pic(x[mode], "t") + '" alt="" loading="lazy" decoding="async"></figure><div class="ab-tx" data-rv>' + head + "<p>" + esc(x.p) + "</p>" + oth(x[o]) + "</div></article>";
  }).join("") + "</div>";
}
/* 흐르는 글 띠: 율호가 입으로 한 말 / 제목과 명령 문구 */
function tick(id, arr, lab) {
  var a = [], h; while (a.length < 10) a = a.concat(arr);
  h = a.map(function (x, i) { return "<span" + (i % 2 ? ' class="f"' : "") + ">" + esc(x) + "</span><i></i>"; }).join("");
  $(id).innerHTML = (lab ? '<b class="tk-l">' + esc(lab) + "</b>" : "") + '<div class="tk-w"><div class="tk-in' + (lab ? "" : " rev") + '">' + h + h + "</div></div>";
}
function buildTicks() {
  var says = D.yulho.two[mode].map(function (x) { return x.say; });
  if (mode === "now") D.scene.starts.forEach(function (o) { o.steps.forEach(function (st) { if (st.say) says.push(st.say); }); });
  says = says.filter(function (x, i, a) { return x && a.indexOf(x) === i; });
  tick("#tk1", says.map(function (x) { return "“" + x + "”"; }), D.ui.said);
  tick("#tk2", [D.hanja, D.title, D.mode.toThen, D.hanja, D.title, D.mode.toNow]);
}

function buildYulho() {
  var s = $("#yulho"), Y = D.yulho, c = Y[mode], list = Y.two[mode];
  s.innerHTML = hd(Y.h, null, "yulho") + '<div class="yu"><figure class="yu-pic" data-rv="film"><img src="' + pic(c.img, "t") + '" alt="" loading="lazy" decoding="async"><figcaption><b>' + esc(Y.h) + "</b>" + esc(D.hero[mode].cap[1]) + '</figcaption></figure><div class="yu-tx" data-rv><p class="yu-desc">' + esc(c.desc) + '</p><dl class="yu-meta">' +
    c.meta.map(function (m) { return "<div><dt>" + esc(m[0]) + "</dt><dd>" + esc(m[1]) + "</dd></div>"; }).join("") + "</dl>" + oth(Y[other()].img) + "</div></div>" +
    '<div class="two"><div class="two-hd" data-rv><h3>' + esc(Y.twoH) + "</h3><p>" + esc(Y.twoP) + '</p></div><div class="two-g" data-rv><div class="tabs">' +
    list.map(function (x, i) { return '<button type="button" data-i="' + i + '"><span class="tb-p" ' + bg(x.img, "s") + '></span><span class="tb-t"><b>' + no(i) + "</b><em>" + esc(x.k) + "</em><small>" + esc(x.say ? "“" + x.say + "”" : Y.noSay) + "</small></span></button>"; }).join("") +
    '</div><div class="two-st"><figure class="still two-img">' + list.map(function () { return "<i></i>"; }).join("") + '<figcaption class="two-say"></figcaption></figure><div class="two-ct"><span></span><i class="mt"></i><span></span></div><p class="two-in"></p></div></div></div>';
  var imgs = $$(".two-img i", s), say = $(".two-say", s), ct = $$(".two-ct span", s), mt = $(".mt", s);
  function sel(i, instant) {
    var x = list[i], sl = Array.from(x.say).length, il = Array.from(x.inner).length;
    if (!imgs[i].style.backgroundImage) imgs[i].style.backgroundImage = "url(" + pic(x.img, "l") + ")";
    $$(".tabs button", s).forEach(function (b, k) { b.classList.toggle("on", k === i); });
    imgs.forEach(function (b, k) { b.classList.toggle("on", k === i); });
    say.classList.toggle("none", !x.say); say.textContent = x.say ? "“" + x.say + "”" : Y.noSay; restart(say, "go");
    ct[0].textContent = Y.sayLabel + " " + sl + D.ui.chars; ct[1].textContent = Y.innerLabel + " " + il + D.ui.chars;
    mt.style.setProperty("--w", Math.max(1.2, sl / (sl + il) * 100).toFixed(1) + "%");
    type($(".two-in", s), x.inner, 16, { instant: instant, pause: 4 });
  }
  $(".tabs", s).addEventListener("click", function (e) { var b = e.target.closest("button"); if (b) { Snd.play("tap"); sel(+b.dataset.i); } });
  sel(0, true); $(".two-g", s)._onin = function () { sel(0); };
}

/* 첫 장면: 시작 상황 셋의 프롤로그를 눌러서 넘겨 본다. 그림 위에 글이 한 대목씩 적히고, 끝에 정보창이 뜬다 */
function buildScene() {
  var s = $("#scene"), S = D.scene, L = S.starts, cur = 0, k = -1, phase = "open", bi = 0, tk = 0, curImg = "", curPos = 50;
  function stampOf(o) { return o.stamp || [fill(D.ui.date, "now", o.date), o.time, o.place].join(" · "); }
  s.innerHTML = hd(S.h, S.p, "scene") + '<div class="vn" data-rv>' +
    '<div class="vn-tabs" role="tablist">' + L.map(function (o, i) { return '<button type="button" role="tab" data-i="' + i + '"><em>' + no(i) + "</em><b>" + esc(o.k) + "</b><span>" + esc(o.sub) + "</span></button>"; }).join("") + "</div>" +
    '<div class="vn-screen" tabindex="0" role="button" aria-label="' + esc(S.next) + '">' +
    '<div class="vn-bg"><img alt="" decoding="async"><img alt="" decoding="async"></div><div class="vn-shade"></div><i class="vn-flash"></i>' +
    '<div class="vn-hud"><span class="vn-stamp"></span><span class="vn-no"></span></div>' +
    '<div class="vn-ui"><b class="vn-name">' + esc(D.yulho.h) + '</b><p class="vn-text"></p></div>' +
    '<div class="vn-info"><span></span><em></em></div><i class="vn-next"></i>' +
    '<div class="vn-open"><span class="lab"></span><h3></h3><p></p><em><i></i>' + esc(S.next) + "</em></div>" +
    '<div class="vn-end"></div></div>' +
    '<div class="vn-foot"><div class="vn-dots"></div><span>' + esc(S.next) + "</span></div>" +
    '<dl class="vn-lg">' + S.legend.map(function (l, i) { return '<div class="l' + i + '"><dt>' + esc(l[0]) + "</dt><dd>" + esc(l[1]) + "</dd></div>"; }).join("") + "</dl></div>";
  var scr = $(".vn-screen", s), bgs = $$(".vn-bg img", s), tabs = $$(".vn-tabs button", s), text = $(".vn-text", s), nameEl = $(".vn-name", s), info = $(".vn-info", s), mind = $(".vn-info em", s),
    openEl = $(".vn-open", s), endEl = $(".vn-end", s), dotsEl = $(".vn-dots", s), stamp = $(".vn-stamp", s), noEl = $(".vn-no", s), flash = $(".vn-flash", s), dots = [];
  /* 그림 두 장을 번갈아 겹쳐 바꾼다. z = [확대, 가로 %, 세로 %] 가 있으면 같은 그림을 그 자리로 당겨 본다 */
  function bg(n, pos, z, soft) {
    var im = bgs[bi ^= 1]; bgs[bi ^ 1].classList.remove("on"); curImg = n; curPos = pos;
    im.className = ""; im.src = pic(n, SMALL ? "m" : "l"); im.style.objectPosition = pos + "% 30%";
    im.style.setProperty("--z", z ? z[0] : 1); im.style.transformOrigin = z ? z[1] + "% " + z[2] + "%" : pos + "% 34%";
    void im.offsetWidth; im.className = "on" + (soft ? " soft" : "");
  }
  /* 넘기기 시작할 때 화면이 다 보이지 않으면 가운데로 옮긴다 */
  function fit() { var r = scr.getBoundingClientRect(), top = 64, room = innerHeight - top; if (r.top >= top && r.bottom <= innerHeight) return; scrollBy({ top: r.top - top - Math.max(8, (room - r.height) / 2), behavior: RM ? "auto" : "smooth" }); }
  function load(i) {
    var o = L[cur = i]; k = -1; phase = "open"; tk++;
    tabs.forEach(function (b, j) { b.classList.toggle("on", j === i); b.setAttribute("aria-selected", j === i ? "true" : "false"); });
    scr.className = "vn-screen"; endEl.innerHTML = ""; type(text, "", 0, { instant: true }); type(mind, "", 0, { instant: true }); nameEl.classList.remove("on"); text.classList.remove("say");
    stamp.textContent = stampOf(o); noEl.textContent = ""; info.firstChild.textContent = stampOf(o) + " [⌛1]";
    $(".lab", openEl).textContent = S.openH + " " + no(i); $("h3", openEl).textContent = o.k; $("p", openEl).textContent = stampOf(o);
    dotsEl.innerHTML = o.steps.map(function () { return "<i></i>"; }).join(""); dots = $$("i", dotsEl);
    bg(o.cover, o.steps[0].pos || 50, null, true);
  }
  function next() {
    if (phase === "end") return;
    if (text._end) { text._end(); return; }
    if (mind._end) { mind._end(); return; }
    var o = L[cur], st, my, p;
    if (phase === "open") { phase = "steps"; scr.classList.add("playing"); fit(); }
    if (++k >= o.steps.length) { end(); return; }
    st = o.steps[k]; my = ++tk; dots[k].classList.add("on"); noEl.textContent = no(k) + " / " + no(o.steps.length - 1);
    scr.classList.remove("wait"); scr.classList.remove("beat"); scr.classList.remove("still"); Snd.play("tick");
    if (st.img) bg(st.img, st.pos, st.z); else if (st.z) bg(curImg, curPos, st.z);
    if (st.fx === "flash") { restart(flash, "go"); Snd.play("ice"); }
    else if (st.fx === "beat") { restart(scr, "beat"); Snd.play("heart"); }
    else if (st.fx === "still") scr.classList.add("still");
    if (st.mind) { scr.classList.add("at-info"); nameEl.classList.remove("on"); type(text, "", 0, { instant: true }); p = type(mind, "“ " + st.mind + " ”", 30, { pause: 5 }); }
    else { nameEl.classList.toggle("on", !!st.say); text.classList.toggle("say", !!st.say); p = type(text, st.say ? "“" + st.say + "”" : st.t, st.say ? 70 : 20, { pause: st.say ? 3 : 5 }); }
    p.then(function () { if (my === tk) scr.classList.add("wait"); });
  }
  function end() {
    phase = "end"; tk++; scr.classList.remove("wait"); scr.classList.add("end"); Snd.play("chime");
    endEl.innerHTML = '<div class="vn-fin"><span class="lab">' + esc(L[cur].k) + "</span><h4>" + esc(S.endH) + "</h4><p>" + esc(S.endP) + '</p><div class="vn-fin-b"><a class="btn btn-fill" href="' + D.crack + '" data-crack><b>' + esc(D.ui.play) + '</b></a><button type="button" class="btn again">' + esc(D.ui.again) + "</button></div>" +
      '<div class="vn-fin-o"><span>' + esc(S.otherH) + "</span>" + L.map(function (o, i) { return i === cur ? "" : '<button type="button" data-i="' + i + '"><b>' + esc(o.k) + "</b><em>" + esc(o.sub) + "</em></button>"; }).join("") + "</div></div>";
  }
  tabs.forEach(function (b) { b.addEventListener("click", function () { Snd.play("tap"); load(+b.dataset.i); }); });
  scr.addEventListener("click", function (e) {
    var b;
    if (e.target.closest("[data-crack]")) return;
    if ((b = e.target.closest(".vn-end button"))) { Snd.play("tap"); if (b.classList.contains("again")) { load(cur); next(); } else load(+b.dataset.i); return; }
    if (e.target.closest(".vn-fin")) return;
    next();
  });
  scr.addEventListener("keydown", function (e) { if (e.target === scr && (e.key === "Enter" || e.key === " " || e.key === "ArrowRight")) { e.preventDefault(); next(); } });
  load(0);
}

function buildFaces() {
  var s = $("#faces"), F = D.faces, list = F[mode], half = Math.ceil(list.length / 2);
  function row(arr, off, rev) {
    var h = arr.map(function (x, i) { return '<button type="button" data-i="' + (off + i) + '"><img src="' + pic(x[0], SMALL ? "s" : "m") + '" alt="' + esc(x[1]) + '" loading="lazy" decoding="async" draggable="false"><span>' + esc(x[1]) + "</span><i>" + no(off + i) + "</i></button>"; }).join("");
    return '<div class="mq' + (rev ? " rev" : "") + '">' + h + h.replace(/<button /g, '<button tabindex="-1" aria-hidden="true" ') + "</div>";
  }
  s.innerHTML = hd(F.h, F.p[mode], "faces") + '<div class="mq-wrap" data-rv>' + row(list.slice(0, half), 0) + row(list.slice(half), half, true) + "</div>";
  $(".mq-wrap", s).addEventListener("click", function (e) { var b = e.target.closest("button"); if (b) Box.open(list, +b.dataset.i); });
}

/* 오늘 = 벽 너머, 그날 = 사물함 */
function buildWall() {
  var s = $("#wall"); if (mode === "then") return buildLocker(s);
  var Wd = D.wall.now;
  s.innerHTML = hd(Wd.h, Wd.p, "wall") + '<div class="wall" data-rv><div class="w-you"><h3>' + esc(Wd.you) + '</h3><div class="w-btns">' +
    Wd.sounds.map(function (x, i) { return '<button type="button" data-i="' + i + '"><span>' + esc(x.k) + "</span></button>"; }).join("") + '</div></div><div class="w-mid"></div><div class="w-him"><h3>' + esc(Wd.him) + '</h3><div class="w-img on" ' + bg(Wd.idle, "t") + "></div>" +
    Wd.sounds.map(function () { return '<div class="w-img"></div>'; }).join("") + '<p class="w-text"></p></div></div>';
  var mid = $(".w-mid", s), him = $(".w-him", s), imgs = $$(".w-img", s), tx = $(".w-text", s);
  type(tx, Wd.idleText, 0, { instant: true }); $(".wall", s)._onin = function () { type(tx, Wd.idleText, 24); };
  $(".w-btns", s).addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b) return; var i = +b.dataset.i, x = Wd.sounds[i], im = imgs[i + 1];
    $$(".w-btns button", s).forEach(function (k) { k.classList.toggle("on", k === b); });
    Snd.init(); Snd.play(x.s);
    if (!im.style.backgroundImage) im.style.backgroundImage = "url(" + pic(x.img, "t") + ")";
    imgs.forEach(function (k) { k.classList.toggle("on", k === im); });
    if (x.s !== "none") {
      restart(mid, "hit");
      var r = doc.createElement("i"); r.className = "ring"; him.appendChild(r); r.addEventListener("animationend", function () { r.remove(); });
    }
    type(tx, x.t, 24);
  });
}
function buildLocker(s) {
  var L = D.wall.then, sz = innerWidth < 820 ? "t" : "l"; /* 좁은 화면에서는 세로로 선 칸이라 얼굴 쪽을 자른 그림을 쓴다 */
  s.innerHTML = hd(L.h, L.p, "wall") + '<div class="lk" data-rv><div class="lk-img s" ' + bg(L.shut, sz) + '></div><div class="lk-img o" ' + bg(L.open, sz) + '></div><div class="lk-dark"></div><div class="lk-slit"></div><div class="lk-flash"></div><div class="lk-shade"></div><p class="lk-text"></p><button type="button" class="lk-btn btn"><b>' + esc(L.btnOpen) + "</b></button></div>";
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
  var T = D.things, o = other();
  $("#things").innerHTML = hd(T.h, T.p, "things") + '<div class="th">' + T.list.map(function (x, i) {
    return '<article class="th-c" data-rv><figure class="th-p"><img src="' + pic(x[mode], "m") + '" alt="" loading="lazy" decoding="async"><span class="th-n">' + no(i) + '</span><button type="button" class="th-o" data-to="' + o + '"><img src="' + pic(x[o], "s") + '" alt="" loading="lazy" decoding="async"><b>' + esc(D.ui[o]) + "</b></button></figure><h3>" + esc(x.k) + "</h3><p>" + esc(x.t) + "</p></article>";
  }).join("") + "</div>";
}

function buildPlaces() {
  var s = $("#places"), P = D.places, list = P[mode];
  s.innerHTML = hd(P.h, P.p[mode], "places") + '<div class="pl" data-rv>' + list.map(function (x, i) {
    return '<button type="button" data-i="' + i + '"><span class="pl-p"><img src="' + pic(x[0], SMALL ? "s" : "m") + '" alt="" loading="lazy" decoding="async" draggable="false"></span><b><i>' + no(i) + "</i>" + esc(x[1]) + "</b></button>";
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
  $("#start").innerHTML = hd(S.h, null, "start") + '<div class="st"><div><div class="st-blk" data-rv><h3>' + esc(S.openH) + '</h3><div class="op">' +
    S.opens.map(function (o) { return "<div><b>" + esc(o[0]) + "</b><p>" + esc(o[1]) + "</p></div>"; }).join("") + '</div></div><div class="st-blk" data-rv><h3>' + esc(S.cmdH) + '</h3><div class="cmd">' +
    S.cmds.map(function (c) { return "<div><code>" + esc(c[0]) + "</code><span>" + esc(c[1]) + "</span></div>"; }).join("") + '</div></div><div class="st-blk" data-rv><h3>' + esc(S.noteH) + '</h3><ul class="notes">' +
    S.notes.map(function (n) { return "<li>" + esc(n) + "</li>"; }).join("") + '</ul></div></div><div class="st-cta" data-rv><figure class="cta-pic"><img src="' + pic(S.img[mode], "t") + '" alt="" loading="lazy"></figure><a class="btn btn-fill" href="' + D.crack + '" data-crack><b>' + esc(D.ui.play) + "</b></a></div></div>";
}
function buildFoot() {
  var f = $("#foot"); f.dataset.gh = D.hanja;
  f.innerHTML = '<div class="f-em">' + emblem("fm") + '</div><nav class="f-nav">' + D.nav.map(function (n) { return '<a href="#' + n[0] + '">' + esc(navLabel(n)) + "</a>"; }).join("") + '</nav><div class="f-btns"><a class="btn btn-fill" href="' + D.crack + '" data-crack><b>' + esc(D.ui.play) + "</b></a>" + modeBtn() + "</div><p>" + D.foot.map(function (x) { return "<span>" + esc(x) + "</span>"; }).join("") + "</p>";
}

/* 오늘 ↔ 그날에 따라 달라지는 구역을 다시 그린다 (첫 장면은 그대로 둔다) */
function renderAll() { buildTop(); buildRail(); buildHero(); buildNums(); buildAbout(); buildTicks(); buildYulho(); buildFaces(); buildWall(); buildThings(); buildPlaces(); buildStart(); buildFoot(); update(); }

/* ── 스크롤 ── */
var SECS = ["hero"].concat(D.nav.map(function (n) { return n[0]; })), ticking = false;
function curSec() { var y = innerHeight * .35, f = hero; SECS.forEach(function (id) { var el = doc.getElementById(id); if (el.getBoundingClientRect().top <= y) f = el; }); return f; }
var SECEL = $$(".sec");
function update() {
  var y = window.scrollY, H = innerHeight, max = root.scrollHeight - H, cur = curSec().id;
  $("#bar").style.transform = "scaleX(" + (max > 0 ? clamp(y / max, 0, 1) : 0) + ")";
  $("#top").classList.toggle("solid", y > 40); $("#rail").classList.toggle("show", y > H * .6);
  if (FINE) hero.style.setProperty("--sy", Math.min(y, H));
  $$(".nav a,#rail a").forEach(function (a) { a.classList.toggle("on", a.dataset.k === cur); });
  /* 구역 뒤의 큰 한자는 스크롤보다 조금 느리게 움직인다 */
  if (FINE) SECEL.forEach(function (el) { var r = el.getBoundingClientRect(); if (r.bottom > -300 && r.top < H + 300) el.style.setProperty("--gy", (r.top * -.07).toFixed(1)); });
}
function onScroll() { if (ticking) return; ticking = true; requestAnimationFrame(function () { ticking = false; update(); }); }

/* ── 오늘 ↔ 그날: 화면이 하얗게(또는 까맣게) 덮였다가 걷힌다 ── */
var busy = false;
async function setMode(next) {
  if (busy || next === mode) return; busy = true; Snd.init(); mob.classList.remove("on"); $("#toast").classList.remove("on");
  var anchor = curSec(), ar = anchor.getBoundingClientRect(), fr = clamp(-ar.top / ar.height, -1, 1), th = next === "then";
  function apply() {
    mode = next; body.dataset.mode = next; root.style.background = BG[next];
    var m = $('meta[name="theme-color"]'); if (m) m.content = BG[next];
    hero.classList.remove("in"); renderAll();
    window.scrollTo({ top: Math.max(0, anchor.offsetTop + fr * anchor.offsetHeight), behavior: "instant" });
    update(); Snd.ambient(next);
  }
  function show() { void hero.offsetWidth; hero.classList.add("in"); observe(); heroInfo(); }
  if (RM) { apply(); show(); busy = false; return; }
  var sh = $("#shift"), p = $(".sh-tx p", sh), b = $(".sh-tx > b", sh);
  p.textContent = ""; b.textContent = ""; sh.className = "on to-" + next; Snd.play(th ? "wind" : "windR");
  await sleep(820);
  apply(); sh.classList.add("mid"); Snd.play(th ? "chime" : "ice");
  b.textContent = fill(th ? D.mode.then2 : D.mode.now2, next);
  await type(p, th ? D.mode.then1 : D.mode.now1, 42, { pause: 3 });
  await sleep(900);
  sh.classList.add("out"); show();
  await sleep(1000);
  sh.className = ""; busy = false;
}

/* ── 내리는 눈(오늘) · 떠오르는 먼지(그날), 메인 그림의 느린 움직임 ── */
var ptx = innerWidth / 2, pty = innerHeight / 2;
addEventListener("pointermove", function (e) { ptx = e.clientX; pty = e.clientY; }, { passive: true });
function startFx() {
  if (RM) return;
  var cv = $("#fx"), c = cv.getContext("2d"), W, H, dpr, P = [], n = innerWidth < 820 ? 54 : 120, hx = 0, hy = 0, i, last = 0;
  function size() { dpr = SMALL ? 1 : Math.min(window.devicePixelRatio || 1, 1.5); W = cv.width = Math.round(innerWidth * dpr); H = cv.height = Math.round(innerHeight * dpr); }
  size(); addEventListener("resize", size);
  for (i = 0; i < n; i++) P.push({ x: Math.random(), y: Math.random(), z: Math.random(), p: Math.random() * 6.28 });
  (function loop(t) {
    requestAnimationFrame(loop); if (doc.hidden) return;
    var dt = Math.min(50, t - last) / 16.7; last = t;
    c.clearRect(0, 0, W, H);
    var th = (fxMode || mode) === "then", dim = body.classList.contains("playing") ? .55 : 1, col = th ? "150,118,74" : "222,236,250";
    for (i = 0; i < n; i++) {
      var p = P[i], z = p.z;
      if (th) { p.y -= (.00012 + .00034 * z) * dt; p.x += Math.sin(t / 2600 + p.p) * .00024 * dt; }
      else { p.y += (.0005 + .0017 * z * z) * dt; p.x += (Math.sin(t / 2100 + p.p) * .00034 + .00016 + .0003 * z) * dt; }
      if (p.y > 1.03) { p.y = -.03; p.x = Math.random(); } else if (p.y < -.03) { p.y = 1.03; p.x = Math.random(); }
      if (p.x > 1.03) p.x = -.03; else if (p.x < -.03) p.x = 1.03;
      var big = z > .9, r = (big ? 2.6 + (z - .9) * 34 : .5 + 1.5 * z) * dpr, al = th ? (.08 + .3 * z) * (big ? .35 : 1) : (big ? .1 : .16 + .5 * z);
      c.fillStyle = "rgba(" + col + "," + (al * dim).toFixed(3) + ")"; c.beginPath(); c.arc(p.x * W, p.y * H, r, 0, 6.2832); c.fill();
    }
    if (!FINE || window.scrollY > innerHeight) return;
    hx += ((ptx / innerWidth - .5) * 2 - hx) * .05; hy += ((pty / innerHeight - .5) * 2 - hy) * .05; hero.style.setProperty("--px", hx.toFixed(3)); hero.style.setProperty("--py", hy.toFixed(3));
  })(0);
}

/* ── 성에: 입장 화면의 유리에 끼는 얼음. 가장자리에서 고사리 무늬로 자라 들어오고, 마우스가 지나간 자리는 녹았다가 다시 언다.
      영상이 열릴 때는 누른 자리부터 녹고, 시점이 바뀔 때와 영상이 끝날 때 다시 낀다 ── */
var Frost = (function () {
  var cv = null, c, ice, ic, wipe, wc, W = 0, H = 0, dpr = 1, segs = [], si = 0, glints = [], t0 = 0, vis = 0, want = 1, melt = null, px = -1, py = -1, lx = -1, ly = -1, alive = false, haze, bloomT = 0, SP = .17, R = 100;
  var COL = ["rgba(226,240,251,.82)", "rgba(220,237,250,.66)", "rgba(214,233,248,.5)", "rgba(208,229,246,.36)", "rgba(214,233,248,.3)"], WD = [1.8, 1.1, .9, .6, .5];
  function build() {
    var r = rnd(5), n = Math.round(clamp((W + H) / 75, 14, 36)), reach = SMALL ? Math.min(W, H) * .33 : Math.max(Math.min(W, H) * .37, 170), i, u, e, f, x, y, nd;
    segs = []; si = 0; glints = [];
    function stem(x, y, a, len, w, t, depth) {
      var m = Math.max(4, len / 13 | 0), l = len / m, j, x2, y2, kk, bl;
      for (j = 0; j < m; j++) {
        a += (r() - .5) * .18; x2 = x + Math.cos(a) * l; y2 = y + Math.sin(a) * l; kk = 1 - j / m;
        segs.push([t + j * l, x, y, x2, y2, depth === 0 ? (kk > .45 ? 0 : 1) : depth + 1]);
        if (depth < 2 && j > 0 && j < m - 1) {
          bl = len * (depth ? .36 : .46) * kk * (.5 + r() * .7);
          if (bl > 7) {
            if (r() < .88) stem(x2, y2, a + 1.047 + (r() - .5) * .22, bl, w * .62, t + (j + 1) * l, depth + 1);
            if (r() < .88) stem(x2, y2, a - 1.047 + (r() - .5) * .22, bl, w * .62, t + (j + 1) * l, depth + 1);
          }
        } else if (depth > 0 && j === m - 1 && r() < .12) glints.push({ x: x2, y: y2, t: t + len, ph: r() * 6.28, sp: 1.2 + r() * 2.4, s: 3 + r() * 5 });
        x = x2; y = y2;
      }
    }
    for (i = 0; i < n; i++) {
      u = (i + r()) / n * 4; e = Math.floor(u) % 4; f = u - Math.floor(u);
      x = e === 0 ? f * W : e === 1 ? W : e === 2 ? W - f * W : 0; y = e === 0 ? 0 : e === 1 ? f * H : e === 2 ? H : H - f * H;
      stem(x, y, Math.atan2(H / 2 - y, W / 2 - x) + (r() - .5) * 1.1, reach * (.4 + r() * .7), 1.5, r() * 240, 0);
    }
    [[0, 0], [W, 0], [W, H], [0, H]].forEach(function (q) { for (var j = 0; j < 3; j++) stem(q[0], q[1], Math.atan2(H / 2 - q[1], W / 2 - q[0]) + (j - 1) * .5 + (r() - .5) * .2, reach * (SMALL ? .8 : .95) * (1 + r() * .45), 1.7, r() * 100, 0); });
    /* 가장자리에 깔리는 잔 얼음 결 */
    nd = Math.round(W * H / (SMALL ? 380 : 270));
    for (i = 0; i < nd; i++) {
      x = r() * W; y = r() * H; e = Math.min(x, y, W - x, H - y); if (e > reach * (.25 + r() * r() * 1.1)) continue;
      f = r() * 3.14; u = 2 + r() * 6; segs.push([e * 1.3 + r() * 200, x, y, x + Math.cos(f) * u, y + Math.sin(f) * u, 4]);
    }
    segs.sort(function (p, q) { return p[0] - q[0]; });
    haze = c.createRadialGradient(W / 2, H / 2, Math.min(W, H) * .2, W / 2, H / 2, Math.hypot(W, H) * .56);
    haze.addColorStop(0, "rgba(190,216,236,0)"); haze.addColorStop(.6, "rgba(190,216,236,.12)"); haze.addColorStop(1, "rgba(208,228,244,.46)");
  }
  function size() {
    if (!cv) return; dpr = SMALL ? 1 : Math.min(window.devicePixelRatio || 1, 1.5); W = innerWidth; H = innerHeight; R = clamp(Math.min(W, H) * .14, 70, 150);
    [cv, ice].forEach(function (k) { k.width = Math.round(W * dpr); k.height = Math.round(H * dpr); });
    wipe.width = Math.ceil(W / 2); wipe.height = Math.ceil(H / 2);
    c.setTransform(dpr, 0, 0, dpr, 0, 0); ic.setTransform(dpr, 0, 0, dpr, 0, 0); wc.setTransform(.5, 0, 0, .5, 0, 0); ic.lineCap = "round"; build();
  }
  /* cubic-bezier(.5,0,.2,1): 영상이 열리는 원과 같은 빠르기 */
  function ez(x) { var u = x, i, a; for (i = 0; i < 6; i++) { a = 3 * (1 - u) * (1 - u) * u * .5 + 3 * (1 - u) * u * u * .2 + u * u * u - x; u -= a / (3 * (1 - u) * (1 - u) * .5 + 6 * (1 - u) * u * (.2 - .5) + 3 * u * u * (1 - .2) || 1e-6); u = clamp(u, 0, 1); } return 3 * (1 - u) * u * u + u * u * u; }
  function blob(x, y, rad, a) { var g = wc.createRadialGradient(x, y, 0, x, y, rad); g.addColorStop(0, "rgba(0,0,0," + a + ")"); g.addColorStop(.55, "rgba(0,0,0," + (a * .7) + ")"); g.addColorStop(1, "rgba(0,0,0,0)"); wc.fillStyle = g; wc.beginPath(); wc.arc(x, y, rad, 0, 6.2832); wc.fill(); }
  function frame(now) {
    if (!alive) return; requestAnimationFrame(frame); if (doc.hidden) return;
    var el = (now - t0) * SP, bk = [[], [], [], [], []], i, s, b, d, n, p, g;
    while (si < segs.length && segs[si][0] <= el) { s = segs[si++]; bk[s[5]].push(s); }
    for (i = 0; i < 5; i++) { b = bk[i]; if (!b.length) continue; ic.beginPath(); for (n = 0; n < b.length; n++) { ic.moveTo(b[n][1], b[n][2]); ic.lineTo(b[n][3], b[n][4]); } ic.strokeStyle = COL[i]; ic.lineWidth = WD[i]; ic.stroke(); }
    /* 다시 얼기: 닦인 자리가 조금씩 메워진다 */
    wc.globalCompositeOperation = "destination-out"; wc.fillStyle = "rgba(0,0,0,.024)"; wc.fillRect(0, 0, W, H); wc.globalCompositeOperation = "source-over";
    if (melt) {
      p = clamp((now - melt.t) / 1700, 0, 1); d = ez(p) * Math.max(W, H) * 1.5 + 70;
      g = wc.createRadialGradient(melt.x, melt.y, Math.max(0, d - 110), melt.x, melt.y, d + 1); g.addColorStop(0, "#000"); g.addColorStop(1, "rgba(0,0,0,0)"); wc.fillStyle = g; wc.fillRect(0, 0, W, H);
      if (p >= 1) { melt = null; want = 0; vis = 0; wc.clearRect(0, 0, W, H); }
    } else if (px >= 0 && vis > .2) {
      if (lx < 0) { lx = px; ly = py; } d = Math.hypot(px - lx, py - ly); n = Math.max(1, Math.min(12, Math.ceil(d / (R * .35))));
      for (i = 1; i <= n; i++) blob(lx + (px - lx) * i / n, ly + (py - ly) * i / n, R, d > 1 ? .5 : .16);
      lx = px; ly = py;
    }
    if (bloomT && now > bloomT) { bloomT = 0; want = 0; }
    vis += (want - vis) * (want > vis ? .05 : .08);
    c.clearRect(0, 0, W, H); if (vis < .004) return;
    c.globalAlpha = vis * clamp(el / 620, 0, 1); c.fillStyle = haze; c.fillRect(0, 0, W, H);
    c.globalAlpha = vis; c.drawImage(ice, 0, 0, W, H);
    c.strokeStyle = "#fff"; c.lineWidth = .9;
    for (i = 0; i < glints.length; i++) {
      g = glints[i]; if (g.t > el) continue; p = Math.pow(Math.max(0, Math.sin(now / 1000 * g.sp + g.ph)), 10); if (p < .03) continue;
      c.globalAlpha = vis * p; c.beginPath(); c.moveTo(g.x - g.s, g.y); c.lineTo(g.x + g.s, g.y); c.moveTo(g.x, g.y - g.s); c.lineTo(g.x, g.y + g.s); c.stroke();
    }
    c.globalAlpha = 1; c.globalCompositeOperation = "destination-out"; c.drawImage(wipe, 0, 0, W, H); c.globalCompositeOperation = "source-over";
  }
  return {
    start: function (el) {
      cv = el; c = cv.getContext("2d"); ice = doc.createElement("canvas"); ic = ice.getContext("2d"); wipe = doc.createElement("canvas"); wc = wipe.getContext("2d");
      size(); addEventListener("resize", function () { if (alive) { size(); t0 = performance.now() - 6000; } });
      alive = true; t0 = performance.now(); vis = 0; want = 1; requestAnimationFrame(frame);
    },
    point: function (x, y) { px = x; py = y; },
    melt: function (x, y) { if (alive) melt = { x: x, y: y, t: performance.now() }; },
    /* 잠깐 끼었다가 걷힌다(시점이 바뀔 때) */
    bloom: function (ms) { if (!alive || melt) return; wc.clearRect(0, 0, W, H); px = -1; want = .92; bloomT = performance.now() + ms; },
    /* 끼어서 그대로 남는다(영상이 끝날 때) */
    freeze: function () { if (!alive) return; melt = null; wc.clearRect(0, 0, W, H); px = -1; bloomT = 0; want = 1; },
    stop: function () { alive = false; }
  };
})();

/* ── 입장: 성에 낀 첫 화면을 누르면 누른 자리부터 성에가 녹으며 PV 영상이 열린다.
      영상 위에는 날짜 표시 · 명령 문구 · 율호의 속마음 자막을 시간에 맞춰 얹는다(data.js 의 intro).
      영상이 끝나거나 건너뛰면 성에 낀 화면에 금이 가고, 유리처럼 깨져 떨어지면서 본문이 드러난다 ── */
var entered = false, started = false, breaking = false, fxMode = null, posterImg = null;
function mmss(t) { t = Math.max(0, Math.floor(t)); return (t < 600 ? "0" : "") + Math.floor(t / 60) + ":" + (t % 60 < 10 ? "0" : "") + t % 60; }
function buildGate() {
  var V = D.video, I = D.intro, dur = I.length;
  posterImg = new Image(); posterImg.src = V.poster;
  gate.innerHTML = '<div class="g-poster" style="background-image:url(' + V.poster + ')"></div><div class="g-clear" style="background-image:url(' + V.poster + ')"></div>' +
    '<div class="g-stage"><video class="g-video" playsinline poster="' + V.poster + '" preload="' + (FINE ? "auto" : "metadata") + '"><source src="' + V.src + '" type="video/mp4"></video></div><div class="g-shade"></div><i class="g-ring"></i>' +
    '<canvas class="g-frost"></canvas>' +
    '<div class="g-hud"><span class="g-hj">' + esc(D.hanja) + '</span><span class="g-tc"><b>00:00</b> / ' + mmss(dur) + '</span><span class="g-stamp"></span></div>' +
    '<p class="g-cmd"></p><div class="g-cap"><p class="g-line"></p></div>' +
    '<div class="g-front"><p class="g-top">' + esc(D.hero.tag) + '</p><div class="g-em">' + emblem("gm") + '</div><p class="g-date"></p><button type="button" class="g-enter" aria-label="' + D.ui.enter + '"><span>' + esc(D.ui.enter) + '</span></button><p class="g-hint">' + esc(I.hint) + "</p></div>" +
    '<div class="g-prog"><i></i>' + I.cues.filter(function (c) { return c.cmd; }).map(function (c) { return '<b style="left:' + (c.t / dur * 100).toFixed(2) + '%"></b>'; }).join("") + "</div>" +
    '<button type="button" class="snd g-snd' + (Snd.isOn() ? "" : " off") + '" aria-label="' + D.ui.sound + '"><span><i></i><i></i><i></i><i></i></span></button>' +
    '<button type="button" class="g-skip"><span>' + esc(D.ui.skip) + '</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l6 6-6 6M13 6l6 6-6 6"/></svg></button><canvas class="g-break"></canvas>';
  Frost.start($(".g-frost", gate));
  /* 성에가 걷히는 자리: 마우스를 따라가고, 손가락으로 보는 화면에서는 스스로 천천히 움직인다 */
  var auto = true, t0 = performance.now();
  function at(x, y) { gate.style.setProperty("--mx", x.toFixed(1) + "px"); gate.style.setProperty("--my", y.toFixed(1) + "px"); Frost.point(x, y); }
  gate.addEventListener("pointermove", function (e) { if (e.pointerType !== "mouse") return; auto = false; at(e.clientX, e.clientY); });
  (function drift(now) {
    if (started || entered || breaking) return; requestAnimationFrame(drift); if (!auto) return; var t = (now - t0) / 1000;
    at(innerWidth * (.5 + .2 * Math.sin(t * .5)), innerHeight * (.3 + .09 * Math.sin(t * .8 + 1)));
  })(t0);
}
function reveal() {
  if (entered) return; entered = true; fxMode = null;
  body.classList.remove("locked"); body.classList.remove("playing"); hero.classList.add("in");
  Snd.ambient(mode); heroInfo(); observe(); update();
}
function gateGo(e) {
  if (entered || started || breaking) return; started = true; Snd.init();
  var v = $(".g-video", gate), gx = innerWidth / 2, gy = innerHeight / 2;
  if (e && (e.clientX || e.clientY)) { gx = e.clientX; gy = e.clientY; gate.style.setProperty("--gx", gx + "px"); gate.style.setProperty("--gy", gy + "px"); }
  v.muted = !Snd.isOn(); gate.classList.add("playing"); body.classList.add("playing"); Snd.play("ice"); Frost.melt(gx, gy);
  v.addEventListener("ended", function () { breakOut(false); });
  v.addEventListener("error", function () { breakOut(true); }); $("source", v).addEventListener("error", function () { breakOut(true); });
  var pr = v.play(); if (pr && pr.catch) pr.catch(function () { breakOut(true); });
  setTimeout(function () { if (!entered && !breaking && v.currentTime < .05) breakOut(true); }, 9000); /* 영상을 받지 못하면 그냥 들어간다 */
  /* 영상의 시간에 맞춰 글을 얹는다 */
  var I = D.intro, cues = I.cues, ci = 0, last = -1, bar = $(".g-prog i", gate), tc = $(".g-tc b", gate), stamp = $(".g-stamp", gate), cmd = $(".g-cmd", gate), line = $(".g-line", gate);
  (function loop() {
    if (entered || breaking || !v.isConnected) return; requestAnimationFrame(loop);
    var t = v.currentTime, sec = Math.floor(t), c;
    bar.style.transform = "scaleX(" + clamp(t / (v.duration || I.length), 0, 1) + ")"; if (sec !== last) { last = sec; tc.textContent = mmss(t); }
    while (ci < cues.length && t >= cues[ci].t) {
      c = cues[ci++];
      if (c.mode) { fxMode = c.mode; gate.dataset.at = c.mode; stamp.textContent = fill(D.ui.date, c.mode) + " · " + D.hero[c.mode].info.join(" · "); restart(stamp, "go"); }
      if (c.cmd) { type(line, "", 0, { instant: true }); cmd.textContent = D.mode[c.cmd]; restart(cmd, "go"); Frost.bloom(1500); Snd.play("frost"); }
      if (c.text || c.say) { line.classList.toggle("say", !!c.say); type(line, c.say ? "“" + c.say + "”" : c.text, c.say ? 80 : 46, { pause: 3 }); }
      if (c.end) { type(line, "", 0, { instant: true }); gate.classList.add("tail"); fxMode = "now"; Frost.freeze(); Snd.play("frost"); }
    }
  })();
}
/* 지금 보이는 화면(영상의 한 장면 또는 첫 화면)과 성에를 한 장으로 옮겨 담는다. 깨지는 조각에 이 그림을 입힌다 */
function shot(v, W, H, dpr) {
  var s = doc.createElement("canvas"), x = s.getContext("2d"), vw, vh, k, w, h, em, g, sx, fr = $(".g-frost", gate);
  s.width = Math.round(W * dpr); s.height = Math.round(H * dpr); x.scale(dpr, dpr); x.fillStyle = "#000"; x.fillRect(0, 0, W, H);
  try {
    if (started && v.readyState >= 2 && v.videoWidth) {
      vw = v.videoWidth; vh = v.videoHeight; k = Math.min((H > W ? W * 1.28 : W) / vw, H / vh); w = vw * k; h = vh * k; x.drawImage(v, (W - w) / 2, (H - h) / 2, w, h);
      g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "rgba(0,0,0,.6)"); g.addColorStop(.2, "rgba(0,0,0,0)"); g.addColorStop(.62, "rgba(0,0,0,0)"); g.addColorStop(1, "rgba(0,0,0,.8)"); x.fillStyle = g; x.fillRect(0, 0, W, H);
    } else if (posterImg && posterImg.naturalWidth) {
      vw = posterImg.naturalWidth; vh = posterImg.naturalHeight; k = Math.max(W / vw, H / vh) * 1.08; w = vw * k; h = vh * k;
      if ("filter" in x) x.filter = "blur(7px) brightness(.5) saturate(.5)";
      x.drawImage(posterImg, (W - w) / 2, (H - h) * .3, w, h);
      if ("filter" in x) x.filter = "none"; else { x.fillStyle = "rgba(3,4,6,.5)"; x.fillRect(0, 0, W, H); }
      g = x.createRadialGradient(W / 2, H * .46, 0, W / 2, H * .46, Math.hypot(W, H) * .6); g.addColorStop(0, "rgba(0,0,0,.25)"); g.addColorStop(.55, "rgba(0,0,0,.45)"); g.addColorStop(1, "rgba(0,0,0,.92)"); x.fillStyle = g; x.fillRect(0, 0, W, H);
      em = $(".g-em svg", gate);
      if (em && !started) {
        em = em.getBoundingClientRect(); sx = em.width / 1232; x.save(); x.translate(em.left - 250 * sx, em.top - 262 * sx); x.scale(sx, sx); x.translate(211, 352); x.scale(1.015, 1.015);
        g = x.createLinearGradient(0, 40, 0, 392); g.addColorStop(0, "#fff"); g.addColorStop(.58, "#dde8f1"); g.addColorStop(1, "#9ab8ce"); x.fillStyle = g; x.shadowColor = "rgba(130,194,255,.5)"; x.shadowBlur = 18; x.fill(new Path2D(TP)); x.restore();
      }
    }
    if (fr && fr.width) x.drawImage(fr, 0, 0, W, H);
  } catch (er) {}
  return s;
}
/* 깨지는 장면: 한 점에서 금이 거미줄처럼 퍼지고(T1), 잠깐 멈췄다가, 화면이 유리 조각으로 갈라져 뒤집히며 떨어진다(T2).
   조각에는 깨지기 직전의 화면이 그대로 입혀져 있고, 그 뒤로 본문이 드러난다 */
function breakOut(fast) {
  if (entered || breaking) return; breaking = true; Snd.init();
  var v = $(".g-video", gate), cv = $(".g-break", gate), c = cv.getContext("2d"), dpr = SMALL ? 1 : Math.min(window.devicePixelRatio || 1, 1.5), W = innerWidth, H = innerHeight;
  cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); c.scale(dpr, dpr);
  var snap = shot(v, W, H, dpr); try { v.pause(); } catch (er) {}
  Frost.stop(); gate.classList.add("breaking");
  var r = rnd(11), k = clamp(Math.max(W, H) / 1300, .7, 1.4), cx = W * (.5 + (r() - .5) * .1), cy = H * (.5 + (r() - .5) * .08), N = SMALL ? 8 : 13, RG = SMALL ? [.17, .47] : [.11, .27, .56], LR = RG.length - 1,
    us = [0, 1, 2, 3], shards = [], cr = [], dust = [], i, j, q, DG = Math.hypot(W, H);
  for (i = 0; i < N; i++) us.push((i + .15 + r() * .7) * 4 / N);
  us.sort(function (a, b) { return a - b; });
  var E = us.map(function (u) { var e = Math.floor(u) % 4, f = u - Math.floor(u); return e === 0 ? [f * W, 0] : e === 1 ? [W, f * H] : e === 2 ? [W - f * W, H] : [0, H - f * H]; }), n = E.length;
  var V = E.map(function (p) { var dx = p[0] - cx, dy = p[1] - cy, l = Math.hypot(dx, dy) || 1; return RG.map(function (f) { var m = f * (.78 + r() * .44), jt = Math.min(W, H) * .022 * (r() - .5) * 2; return [cx + dx * m - dy / l * jt, cy + dy * m + dx / l * jt]; }); });
  function mk(p) {
    var mx = 0, my = 0; p.forEach(function (t) { mx += t[0]; my += t[1]; }); mx /= p.length; my /= p.length;
    var dx = mx - cx, dy = my - cy, d = Math.hypot(dx, dy) || 1, dn = clamp(d / (DG * .5), 0, 1);
    shards.push({ p: p, mx: mx, my: my, ux: dx / d, uy: dy / d, dn: dn, v: (150 + 430 * r()) * k * (1.25 - .55 * dn), up: (60 + 200 * r()) * k, rz: (r() - .5) * 4.6, fl: (1.4 + r() * 4.4) * (r() < .5 ? -1 : 1), ax: r() * 3.14 });
  }
  function seg(a, b, s, d, thin) { cr.push({ a: a, b: b, s: s, d: d, w: thin ? .7 : 1.15 }); }
  function quad(a, b, c2, d2) {
    if (r() < .55) { if (r() < .5) { mk([a, b, c2]); mk([a, c2, d2]); seg(a, c2, .8 + r() * .08, .1, true); } else { mk([a, b, d2]); mk([b, c2, d2]); seg(b, d2, .8 + r() * .08, .1, true); } }
    else mk([a, b, c2, d2]);
  }
  /* 금: 가운데에서 가장자리로 뻗는 줄기, 줄기 사이를 잇는 고리, 잔금 */
  var tv = E.map(function (p, i) {
    var pts = [[cx, cy]].concat(V[i]).concat([p]), tot = 0, ls = [], acc = 0, d0 = r() * .16, out = [];
    for (j = 1; j < pts.length; j++) { ls.push(Math.hypot(pts[j][0] - pts[j - 1][0], pts[j][1] - pts[j - 1][1])); tot += ls[j - 1]; }
    for (j = 1; j < pts.length; j++) { seg(pts[j - 1], pts[j], d0 + acc / tot * .6, ls[j - 1] / tot * .6); acc += ls[j - 1]; out.push(d0 + acc / tot * .6); }
    return out;
  });
  for (i = 0; i < n; i++) {
    j = (i + 1) % n; mk([[cx, cy], V[i][0], V[j][0]]);
    for (q = 0; q <= LR; q++) seg(V[i][q], V[j][q], Math.max(tv[i][q], tv[j][q]) + .02, .12);
    for (q = 0; q < LR; q++) quad(V[i][q], V[i][q + 1], V[j][q + 1], V[j][q]);
    quad(V[i][LR], E[i], E[j], V[j][LR]);
    for (q = 0; q <= LR; q++) if (r() < .7) { var a0 = Math.atan2(V[i][q][1] - cy, V[i][q][0] - cx) + (r() < .5 ? 1 : -1) * (.5 + r() * .8), ln = (16 + r() * 60) * k; seg(V[i][q], [V[i][q][0] + Math.cos(a0) * ln, V[i][q][1] + Math.sin(a0) * ln], tv[i][q] + .04, .12, true); }
  }
  for (i = 0; i < (SMALL ? 60 : 150); i++) { var e2 = E[r() * n | 0], f2 = r() * r(), an = r() * 6.28, sp = (60 + r() * 520) * k; dust.push({ x: cx + (e2[0] - cx) * f2, y: cy + (e2[1] - cy) * f2, vx: Math.cos(an) * sp, vy: Math.sin(an) * sp - 120 * k, s: .8 + r() * 2.2, l: .7 + r() * 1.1, ph: r() * 6.28 }); }
  var t0 = performance.now(), T1 = fast ? 520 : 900, HOLD = fast ? 70 : 150, T2 = 2000, G = 1700 * k, open = false;
  Snd.play("crack");
  if (gate.animate) gate.animate([{ transform: "translate(0,0)" }, { transform: "translate(-4px,3px)" }, { transform: "translate(3px,-2px)" }, { transform: "translate(-2px,1px)" }, { transform: "none" }], { duration: 240 });
  function drawCracks(pr, al) {
    var w, s2, m;
    c.lineJoin = "round"; c.lineCap = "round"; c.shadowColor = "rgba(130,194,255,.95)"; c.shadowBlur = 10;
    [1.15, .7].forEach(function (lw) {
      c.beginPath();
      for (w = 0; w < cr.length; w++) { s2 = cr[w]; if (s2.w !== lw) continue; m = clamp((pr - s2.s) / s2.d, 0, 1); if (m <= 0) continue; c.moveTo(s2.a[0], s2.a[1]); c.lineTo(s2.a[0] + (s2.b[0] - s2.a[0]) * m, s2.a[1] + (s2.b[1] - s2.a[1]) * m); }
      c.lineWidth = lw; c.strokeStyle = "rgba(232,244,252," + (al * (lw > 1 ? .96 : .7)).toFixed(3) + ")"; c.stroke();
    });
    c.shadowBlur = 0;
  }
  (function loop(now) {
    var e = now - t0, pr, t, g, a; c.clearRect(0, 0, W, H);
    if (e < T1 + HOLD) {
      pr = Math.min(1, e / T1);
      c.globalAlpha = Math.min(1, e / 180); c.drawImage(snap, 0, 0, W, H); c.globalAlpha = 1;
      /* 맞은 자리: 하얗게 으깨진 얼음과 처음의 번쩍임 */
      g = c.createRadialGradient(cx, cy, 0, cx, cy, 70 * k); a = Math.min(1, pr * 5); g.addColorStop(0, "rgba(236,246,253," + (.75 * a).toFixed(3) + ")"); g.addColorStop(.35, "rgba(190,220,242," + (.22 * a).toFixed(3) + ")"); g.addColorStop(1, "rgba(190,220,242,0)"); c.fillStyle = g; c.fillRect(cx - 80 * k, cy - 80 * k, 160 * k, 160 * k);
      if (e < 160) { c.globalAlpha = (1 - e / 160) * .3; c.fillStyle = "#d6eafb"; c.fillRect(0, 0, W, H); c.globalAlpha = 1; }
      drawCracks(pr, 1);
    } else {
      if (!open) { open = true; gate.classList.add("open"); reveal(); Snd.play("shatter"); if (gate.animate) gate.animate([{ transform: "translate(0,0)" }, { transform: "translate(6px,-4px)" }, { transform: "translate(-5px,4px)" }, { transform: "translate(3px,-2px)" }, { transform: "none" }], { duration: 300 }); }
      t = e - T1 - HOLD; if (t >= T2) { gate.classList.add("gone"); gate.innerHTML = ""; return; }
      shards.forEach(function (s) {
        var tt = (t - s.dn * 260) / 1000, life, sc, gl, n2;
        c.save();
        if (tt > 0) {
          life = clamp(1 - (tt - 1) / .62, 0, 1); if (life <= 0) { c.restore(); return; }
          sc = Math.cos(s.fl * tt);
          c.translate(s.mx + s.ux * s.v * tt, s.my + (s.uy * s.v - s.up) * tt + .5 * G * tt * tt); c.rotate(s.rz * tt + s.ax); c.scale(1 - .16 * Math.min(1, tt), (1 - .16 * Math.min(1, tt)) * Math.max(.05, Math.abs(sc))); c.rotate(-s.ax); c.translate(-s.mx, -s.my);
        } else { life = 1; sc = 1; }
        c.beginPath(); for (n2 = 0; n2 < s.p.length; n2++) { if (n2) c.lineTo(s.p[n2][0], s.p[n2][1]); else c.moveTo(s.p[n2][0], s.p[n2][1]); } c.closePath();
        c.globalAlpha = life; c.save(); c.clip(); c.drawImage(snap, 0, 0, W, H);
        if (sc < 0) { c.fillStyle = "rgba(6,10,15,.7)"; c.fill(); }
        gl = Math.pow(1 - Math.abs(sc), 3); if (gl > .02) { c.fillStyle = "rgba(214,236,252," + (gl * .75).toFixed(3) + ")"; c.fill(); }
        c.restore();
        c.strokeStyle = "rgba(206,230,247," + (tt > 0 ? .85 : .95) + ")"; c.lineWidth = tt > 0 ? 1 : 1.15; c.stroke(); c.restore();
      });
      /* 얼음 가루 */
      dust.forEach(function (d) {
        var tt = t / 1000, a2 = clamp(1 - tt / d.l, 0, 1); if (a2 <= 0) return;
        c.globalAlpha = a2 * (.45 + .55 * Math.abs(Math.sin(tt * 9 + d.ph))); c.fillStyle = "#e4f1fb"; c.fillRect(d.x + d.vx * tt, d.y + d.vy * tt + .5 * G * .55 * tt * tt, d.s, d.s);
      });
      c.globalAlpha = 1;
      if (t < 620) { a = 1 - t / 620; c.strokeStyle = "rgba(200,228,248," + (.55 * a).toFixed(3) + ")"; c.lineWidth = 2 + 10 * a; c.beginPath(); c.arc(cx, cy, 30 + t * 1.9 * k, 0, 6.2832); c.stroke(); }
      if (t < 380) { c.globalAlpha = (1 - t / 380) * .36; c.fillStyle = "#d6eafb"; c.fillRect(0, 0, W, H); c.globalAlpha = 1; }
    }
    requestAnimationFrame(loop);
  })(t0);
}
gate.addEventListener("click", function (e) { if (e.target.closest(".g-skip")) breakOut(true); else if (!e.target.closest(".snd")) gateGo(e); });
doc.addEventListener("keydown", function (e) {
  if (e.key === "Escape") mob.classList.remove("on");
  if (entered || breaking) return;
  if (e.key === "Escape") { e.preventDefault(); breakOut(true); }
  else if ((e.key === "Enter" || e.key === " ") && !e.target.closest("button")) { e.preventDefault(); gateGo(); }
});

/* ── 누르는 것들 ── */
doc.addEventListener("click", function (e) {
  var t = e.target, el; if (!t.closest) return;
  if (t.closest(".mode-btn")) { e.preventDefault(); setMode(mode === "now" ? "then" : "now"); return; }
  if ((el = t.closest("[data-to]"))) { e.preventDefault(); setMode(el.dataset.to); return; }
  if ((el = t.closest(".snd"))) { Snd.init(); var on = Snd.toggle(); $$(".snd").forEach(function (b) { b.classList.toggle("off", !on); }); var v = $(".g-video"); if (v) v.muted = !on; toast(D.ui.sound + " " + (on ? D.ui.on : D.ui.off)); return; }
  if (t.closest(".burger")) { mob.classList.toggle("on"); return; }
  if (t.closest(".mob a")) { mob.classList.remove("on"); return; }
  if (t.closest("[data-crack]") && D.crack === "#") { e.preventDefault(); toast(D.crackWait); }
});
["pointerdown", "keydown"].forEach(function (ev) { doc.addEventListener(ev, function () { Snd.init(); }, { once: true, passive: true }); });
addEventListener("scroll", onScroll, { passive: true }); addEventListener("resize", onScroll);

/* ── 시작 ── */
$("#shift").innerHTML = '<div class="sh-tx">' + ORN + "<p></p><b></b></div>";
body.dataset.mode = mode; root.style.background = BG[mode];
NAVK.forEach(function (k, i) { doc.getElementById(k).dataset.gh = Array.from(D.hanja)[i % 4]; });
buildScene(); renderAll(); startFx();
new Image().src = pic(D.hero.now.img, "l");
if (RM || /[?&]skip\b/.test(Q)) reveal();
else {
  fxMode = "now"; buildGate();
  setTimeout(function () { gate.classList.add("lit"); }, 200);
  setTimeout(function () { var el = $(".g-date", gate); if (el && !started) type(el, fill(D.ui.date, "now") + " · " + D.hero.now.info.join(" · "), 46); }, 2300);
}
})();
