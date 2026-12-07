/* Fork Radio easter eggs: the secret frequency and tap the mic. Nothing plays until someone acts. */
(function () {
  "use strict";
  var AC = window.AudioContext || window.webkitAudioContext;
  var ctx = null;
  function audio() {
    if (!AC) return null;
    if (!ctx) { try { ctx = new AC(); } catch (e) { return null; } }
    if (ctx.state === "suspended") ctx.resume();
    return ctx;
  }
  function noise(a, start, dur, vol, freq) {
    var len = Math.max(1, Math.floor(a.sampleRate * dur));
    var buf = a.createBuffer(1, len, a.sampleRate), d = buf.getChannelData(0);
    for (var i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
    var src = a.createBufferSource(); src.buffer = buf;
    var f = a.createBiquadFilter(); f.type = "bandpass"; f.frequency.value = freq || 1800; f.Q.value = 0.8;
    var g = a.createGain(); g.gain.value = vol;
    src.connect(f); f.connect(g); g.connect(a.destination);
    src.start(start); src.stop(start + dur);
    return f;
  }
  function thump(a, t) {
    var o = a.createOscillator(), g = a.createGain();
    o.type = "sine"; o.frequency.setValueAtTime(140, t); o.frequency.exponentialRampToValueAtTime(45, t + 0.12);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.5, t + 0.005); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.16);
    o.connect(g); g.connect(a.destination); o.start(t); o.stop(t + 0.18);
    noise(a, t, 0.05, 0.12, 900);
  }
  function tuneIn() {
    var a = audio(); if (!a) return; var t = a.currentTime + 0.02;
    var f = noise(a, t, 0.9, 0.18, 600);
    f.frequency.setValueAtTime(400, t); f.frequency.exponentialRampToValueAtTime(3200, t + 0.7);
    var o = a.createOscillator(), g = a.createGain();
    o.type = "sine"; o.frequency.setValueAtTime(660, t + 0.75); o.frequency.setValueAtTime(880, t + 0.87);
    g.gain.setValueAtTime(0.0001, t + 0.74); g.gain.exponentialRampToValueAtTime(0.12, t + 0.76); g.gain.exponentialRampToValueAtTime(0.0001, t + 1.05);
    o.connect(g); g.connect(a.destination); o.start(t + 0.74); o.stop(t + 1.1);
  }

  var css = document.createElement("style");
  css.textContent =
    ".fr-air{position:fixed;left:50%;bottom:1.2rem;transform:translateX(-50%);z-index:50;width:min(92vw,440px);background:#0d0a18;border:1px solid rgba(255,255,255,.18);border-radius:20px;padding:1.1rem 1.2rem 1.2rem;box-shadow:0 30px 80px -20px rgba(138,79,232,.7);color:#f4f2fa;font:inherit}" +
    ".fr-air .top{display:flex;align-items:center;justify-content:space-between;gap:1rem;margin-bottom:.6rem}" +
    ".fr-air .on{display:inline-flex;align-items:center;gap:.45rem;font-weight:800;letter-spacing:.14em;font-size:.78rem;color:#ff5a6e;border:1px solid rgba(255,90,110,.5);border-radius:999px;padding:.3rem .7rem}" +
    ".fr-air .on i{width:9px;height:9px;border-radius:50%;background:#ff3b55;box-shadow:0 0 12px #ff3b55;animation:frblink 1s steps(2) infinite}" +
    ".fr-air .x{background:none;border:0;color:#b9b3cf;font-size:1.4rem;line-height:1;cursor:pointer;padding:.2rem .4rem;border-radius:8px}" +
    ".fr-air .x:focus-visible{outline:3px solid #4fd65a}" +
    ".fr-air h3{font-size:1.15rem;font-weight:800;margin:.3rem 0 .35rem}" +
    ".fr-air p{color:#b9b3cf;font-size:.95rem;margin:0}" +
    ".fr-air b{color:#f4f2fa}" +
    ".fr-air .wave{display:flex;align-items:center;gap:5px;height:34px;margin:.2rem 0 .5rem}" +
    ".fr-air .wave i{display:block;width:5px;height:100%;border-radius:9px;background:linear-gradient(180deg,#4fd65a,#2d6fd8 60%,#8a4fe8);animation:freq 1s ease-in-out infinite}" +
    "@keyframes frblink{50%{opacity:.25}}@keyframes freq{0%,100%{transform:scaleY(.3)}50%{transform:scaleY(1)}}" +
    ".fr-bubble{position:absolute;z-index:40;background:#f4f2fa;color:#07040f;font-weight:800;font-size:.9rem;padding:.45rem .8rem;border-radius:12px;white-space:nowrap;pointer-events:none;transition:opacity .4s}" +
    "@media (prefers-reduced-motion:reduce){.fr-air .wave i,.fr-air .on i{animation:none}}";
  document.head.appendChild(css);

  /* 1. Secret frequency: the Konami code or typing "fork" */
  var shown = false;
  function showAir() {
    if (shown) return; shown = true; tuneIn();
    var box = document.createElement("div");
    box.className = "fr-air"; box.setAttribute("role", "status"); box.setAttribute("aria-live", "polite");
    var bars = ""; for (var i = 0; i < 24; i++) bars += '<i style="animation-delay:' + (i * 0.07).toFixed(2) + 's"></i>';
    box.innerHTML =
      '<div class="top"><span class="on"><i></i>ON AIR</span><button class="x" type="button" aria-label="Close">&times;</button></div>' +
      '<div class="wave" aria-hidden="true">' + bars + '</div>' +
      '<h3>You found the secret frequency.</h3>' +
      '<p>When you join the waitlist, type <b>secret frequency</b> in &ldquo;How did you find out about us?&rdquo; so we know you tuned in.</p>';
    document.body.appendChild(box);
    function close() { box.remove(); shown = false; document.removeEventListener("keydown", esc); }
    function esc(e) { if (e.key === "Escape") close(); }
    box.querySelector(".x").addEventListener("click", close);
    document.addEventListener("keydown", esc);
    box.querySelector(".x").focus();
  }
  var konami = ["arrowup","arrowup","arrowdown","arrowdown","arrowleft","arrowright","arrowleft","arrowright","b","a"];
  var kpos = 0, typed = "";
  document.addEventListener("keydown", function (e) {
    var t = e.target; if (t && (t.isContentEditable || /^(input|textarea|select)$/i.test(t.tagName))) return;
    var k = (e.key || "").toLowerCase();
    kpos = (k === konami[kpos]) ? kpos + 1 : (k === konami[0] ? 1 : 0);
    if (kpos === konami.length) { kpos = 0; showAir(); }
    if (k.length === 1) { typed = (typed + k).slice(-4); if (typed === "fork") { typed = ""; showAir(); } }
  });

  /* 2. Tap the mic: click the logo five times */
  var logo = document.querySelector(".logo");
  if (logo) {
    var taps = [], busy = false;
    logo.addEventListener("click", function () {
      var now = Date.now(); taps = taps.filter(function (x) { return now - x < 2500; }); taps.push(now);
      if (taps.length < 5 || busy) return;
      taps = []; busy = true;
      var a = audio();
      if (a) { var t = a.currentTime + 0.02; thump(a, t); thump(a, t + 0.28); noise(a, t + 0.6, 0.35, 0.08, 2600); }
      var r = logo.getBoundingClientRect(), b = document.createElement("div");
      b.className = "fr-bubble"; b.textContent = "Tap, tap… is this thing on?";
      b.style.left = (r.right + window.scrollX - 10) + "px"; b.style.top = (r.top + window.scrollY + r.height * 0.3) + "px";
      document.body.appendChild(b);
      if (r.right + b.offsetWidth > window.innerWidth - 8) { b.style.left = (r.left + window.scrollX) + "px"; b.style.top = (r.bottom + window.scrollY + 6) + "px"; }
      setTimeout(function () { b.style.opacity = "0"; }, 1800);
      setTimeout(function () { b.remove(); busy = false; }, 2300);
    });
  }
})();
