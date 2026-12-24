/* Andrew Voice practice player. Pre-recorded en-US-AndrewMultilingualNeural clips,
   same voice family as FOI Drive mode. Practice only — stop before presenting. */
(function () {
  "use strict";
  const SPEED_KEY = "presentations_andrew_speed";
  const HIDE_KEY = "presentations_andrew_hide";
  const SPEED_MIN = 0.70, SPEED_MAX = 1.15, SPEED_STEP = 0.05;
  const LAG = 0.1;
  const SILENT = "data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YQAAAAA=";
  const base = new URL("audio/", document.baseURI).href;
  const player = document.getElementById("player");
  const strip = document.getElementById("lstrip");
  const elTitle = document.getElementById("pl-title");
  const elSub = document.getElementById("pl-sub");
  const elToggle = document.getElementById("pl-toggle");
  const elSeek = document.getElementById("pl-seek");
  const elTime = document.getElementById("pl-time");
  const elSpeed = document.getElementById("pl-speed");
  const elSection = document.getElementById("pl-section");
  const elMute = document.getElementById("pl-mute");
  const elWords = document.getElementById("pl-words");
  const elStripSec = document.getElementById("lstrip-sec");
  const elStripTxt = document.getElementById("lstrip-txt");
  const practiceBtn = document.getElementById("practice-audio");
  const startBtn = document.getElementById("start-andrew");
  const audio = window.__presentationAudio = new Audio();
  audio.preload = "auto";
  audio.setAttribute("playsinline", "");
  audio.setAttribute("webkit-playsinline", "");

  let current = null;
  let mode = "one";
  let seeking = false;
  let clip = null;
  let words = [];
  let starts = [];
  let lineOf = [];
  let active = -1;
  let raf = 0;
  let unlocked = false;
  let hidePractice = false;
  try { hidePractice = localStorage.getItem(HIDE_KEY) === "1"; } catch (e) {}

  function speedNorm(v) {
    v = Math.round(v / SPEED_STEP) * SPEED_STEP;
    return Math.min(SPEED_MAX, Math.max(SPEED_MIN, Math.round(v * 100) / 100));
  }
  function speedRaw() {
    let v = 1;
    try {
      const s = localStorage.getItem(SPEED_KEY);
      if (s !== null && s !== "" && !isNaN(+s)) v = +s;
    } catch (e) {}
    return speedNorm(v);
  }
  let speed = speedRaw();
  function speedText(v) { return v.toFixed(2) + "×"; }
  function applySpeed() {
    try { audio.preservesPitch = true; } catch (e) {}
    try { audio.mozPreservesPitch = true; } catch (e) {}
    try { audio.webkitPreservesPitch = true; } catch (e) {}
    try { if (Math.abs(audio.playbackRate - speed) > 0.001) audio.playbackRate = speed; } catch (e) {}
    elSpeed.textContent = speedText(speed);
  }
  function saveSpeed() {
    try { localStorage.setItem(SPEED_KEY, speed.toFixed(2)); } catch (e) {}
    applySpeed();
  }
  ["loadedmetadata", "loadeddata", "canplay", "play", "playing"].forEach(ev => audio.addEventListener(ev, applySpeed));
  audio.addEventListener("ratechange", () => { if (Math.abs(audio.playbackRate - speed) > 0.001) applySpeed(); });

  function cards() { return [...document.querySelectorAll("#list .card")]; }
  function cardOf(id) { return document.getElementById("t-" + id); }
  function nameOf(id) {
    const card = cardOf(id);
    return card ? card.querySelector("h3").textContent.replace(id, "").trim() : id;
  }
  function visibleIds() { return cards().map(c => c.id.slice(2)); }
  function neighbor(id, step) {
    const ids = visibleIds();
    const i = ids.indexOf(id);
    const j = i + step;
    return i >= 0 && j >= 0 && j < ids.length ? ids[j] : null;
  }
  function fmt(s) {
    if (!isFinite(s)) return "0:00";
    s = Math.max(0, Math.floor(s));
    return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
  }
  function unlock() {
    if (unlocked) return;
    unlocked = true;
    try {
      const prev = audio.src;
      audio.src = SILENT;
      const p = audio.play();
      if (p && p.then) p.then(() => { if (!current) { audio.pause(); audio.removeAttribute("src"); } }).catch(() => {});
      if (!current && prev) audio.src = prev;
    } catch (e) {}
  }
  function sizePlayer() {
    const h = player.classList.contains("show") ? player.offsetHeight : 0;
    document.documentElement.style.setProperty("--player-h", h + "px");
  }
  function setHide(on) {
    hidePractice = !!on;
    document.body.classList.toggle("hide-practice", hidePractice);
    practiceBtn.setAttribute("aria-pressed", hidePractice ? "false" : "true");
    practiceBtn.textContent = hidePractice ? "Show Andrew Voice" : "Andrew Voice practice";
    try { localStorage.setItem(HIDE_KEY, hidePractice ? "1" : "0"); } catch (e) {}
    if (hidePractice) stop();
  }
  function refresh() {
    const playing = !!current && !audio.paused && !audio.ended;
    document.querySelectorAll(".ab-play").forEach(b => {
      const mine = b.closest(".audio-bar").dataset.id === current;
      b.dataset.state = mine && playing ? "playing" : "";
      b.textContent = mine ? (playing ? "⏸ Pause" : "▶ Resume") : "▶ Andrew Voice";
    });
    document.querySelectorAll(".ab-all").forEach(b => {
      const mine = b.closest(".audio-bar").dataset.id === current && mode === "all";
      b.setAttribute("aria-pressed", mine ? "true" : "false");
      b.textContent = mine ? "Playing all" : "Play all from here";
    });
    cards().forEach(c => c.classList.toggle("is-current", c.id === "t-" + current));
    elToggle.textContent = playing ? "⏸" : "▶";
    elMute.textContent = audio.muted ? "Unmute" : "Mute";
    elMute.setAttribute("aria-pressed", audio.muted ? "true" : "false");
    if ("mediaSession" in navigator) navigator.mediaSession.playbackState = playing ? "playing" : (current ? "paused" : "none");
    sizePlayer();
  }
  function setMedia(id) {
    if (!("mediaSession" in navigator)) return;
    try {
      navigator.mediaSession.metadata = new MediaMetadata({
        title: id + " · " + nameOf(id),
        artist: "Andrew Voice · Presentations practice",
        album: "CFI Toolkit"
      });
    } catch (e) {}
  }
  function loadClipData(id) {
    return fetch(base + id + ".json").then(r => { if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); });
  }
  function sectionName(line) {
    const text = (line.w || []).map(w => w[0]).join(" ").replace(/\.$/, "");
    return text || "Section";
  }
  function renderWords(data) {
    words = []; starts = []; lineOf = []; active = -1;
    elSection.innerHTML = '<option value="">Jump to section</option>';
    (data.lines || []).forEach((ln, li) => {
      if (ln.k === "title" || ln.k === "head") {
        const opt = document.createElement("option");
        opt.value = String((ln.w && ln.w[0] && ln.w[0][1]) || 0);
        opt.textContent = sectionName(ln);
        elSection.appendChild(opt);
      }
      (ln.w || []).forEach(w => {
        words.push(w[0]);
        starts.push(w[1]);
        lineOf.push(li);
      });
    });
    clip = data;
  }
  function findIdx(t) {
    let lo = 0, hi = starts.length - 1, r = -1;
    while (lo <= hi) {
      const mid = (lo + hi) >> 1;
      if (starts[mid] <= t) { r = mid; lo = mid + 1; }
      else hi = mid - 1;
    }
    return r;
  }
  function paintStrip() {
    if (!clip || !words.length) {
      elStripSec.textContent = "Andrew Voice";
      elStripTxt.textContent = current ? "Loading the words…" : "Play a card to follow along.";
      return;
    }
    const idx = Math.max(active, 0);
    const li = lineOf[idx] || 0;
    const line = clip.lines[li];
    elStripSec.textContent = line && (line.k === "head" || line.k === "title") ? sectionName(line) : (clip.name || "Andrew Voice");
    let html = "";
    let i = 0;
    while (i < words.length && lineOf[i] !== li) i++;
    const first = i;
    while (i < words.length && lineOf[i] === li) {
      const cls = i < active ? "w r" : i === active ? "w cur" : "w";
      html += '<span class="' + cls + '">' + words[i].replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c])) + "</span> ";
      i++;
    }
    elStripTxt.innerHTML = html || " ";
    if (first >= 0 && active >= 0) {
      const cur = elStripTxt.querySelector(".cur");
      if (cur && cur.scrollIntoView) cur.scrollIntoView({ block: "nearest", inline: "nearest" });
    }
  }
  function tick() {
    raf = 0;
    if (!current) return;
    const idx = findIdx(audio.currentTime + LAG);
    if (idx !== active) { active = idx; paintStrip(); }
    if (!audio.paused) raf = requestAnimationFrame(tick);
  }
  function showStrip(on) {
    const wordsOn = elWords.getAttribute("aria-pressed") === "true";
    const show = !!(on && wordsOn && current);
    strip.hidden = !show;
    strip.classList.toggle("show", show);
    document.body.classList.toggle("lyrics-on", show);
    sizePlayer();
  }
  function load(id, auto) {
    current = id;
    mode = mode || "one";
    clip = null; words = []; starts = []; active = -1;
    audio.src = base + id + ".mp3";
    applySpeed();
    elTitle.textContent = id + " · " + nameOf(id);
    const ids = visibleIds();
    const i = ids.indexOf(id);
    elSub.textContent = "Presentation " + (i + 1) + " of " + ids.length + (mode === "all" ? " · Play all is on" : " · This card only") + " · Andrew Voice";
    player.classList.add("show");
    document.body.classList.add("has-player");
    setMedia(id);
    const card = cardOf(id);
    if (card) card.scrollIntoView({ behavior: "auto", block: "start" });
    showStrip(true);
    paintStrip();
    loadClipData(id).then(data => { if (current === id) { renderWords(data); paintStrip(); } }).catch(() => {
      elStripTxt.textContent = "Word timings did not load. The Andrew Voice clip can still play.";
    });
    if (auto) {
      const p = audio.play();
      if (p && p.catch) p.catch(err => { elSub.textContent = "Tap ▶ to start (" + ((err && err.name) || "blocked") + ")"; refresh(); });
    }
    refresh();
    const next = neighbor(id, 1);
    if (next) fetch(base + next + ".mp3", { cache: "force-cache" }).catch(() => {});
  }
  function go(step, auto) {
    const id = neighbor(current, step);
    if (id) load(id, auto !== false);
    else elSub.textContent = step > 0 ? "That was the last presentation." : "This is the first presentation.";
  }
  function stop() {
    audio.pause();
    audio.removeAttribute("src");
    try { audio.load(); } catch (e) {}
    current = null; mode = "one"; clip = null;
    player.classList.remove("show");
    document.body.classList.remove("has-player");
    showStrip(false);
    if ("mediaSession" in navigator) {
      navigator.mediaSession.metadata = null;
      navigator.mediaSession.playbackState = "none";
    }
    refresh();
  }
  function toggle() {
    if (!current) return;
    if (audio.paused || audio.ended) {
      if (audio.ended) audio.currentTime = 0;
      audio.play().catch(() => {});
    } else audio.pause();
  }
  function speakFallback(id) {
    if (!("speechSynthesis" in window)) return;
    const card = cardOf(id);
    if (!card) return;
    const bits = [id + ". " + nameOf(id)];
    card.querySelectorAll("details.teach p").forEach(p => bits.push(p.textContent));
    const u = new SpeechSynthesisUtterance(bits.join(" "));
    u.lang = "en-US";
    u.rate = Math.min(1.15, Math.max(0.7, speed));
    speechSynthesis.cancel();
    speechSynthesis.speak(u);
    elSub.textContent = "Andrew clip unavailable. Using the device voice for this card.";
  }

  document.getElementById("list").addEventListener("click", e => {
    const b = e.target.closest(".audio-bar button");
    if (!b) return;
    unlock();
    const id = b.closest(".audio-bar").dataset.id;
    const act = b.dataset.act;
    if (act === "play") {
      if (current === id) toggle();
      else { mode = "one"; load(id, true); }
    } else if (act === "all") {
      mode = "all";
      if (current === id && !audio.ended) { audio.play().catch(() => {}); refresh(); }
      else load(id, true);
    }
  });
  document.getElementById("pl-prev").addEventListener("click", () => go(-1));
  document.getElementById("pl-next").addEventListener("click", () => go(1));
  document.getElementById("pl-toggle").addEventListener("click", () => { unlock(); toggle(); });
  document.getElementById("pl-stop").addEventListener("click", stop);
  elMute.addEventListener("click", () => { audio.muted = !audio.muted; refresh(); });
  document.getElementById("pl-slower").addEventListener("click", () => { speed = speedNorm(speed - SPEED_STEP); saveSpeed(); });
  document.getElementById("pl-faster").addEventListener("click", () => { speed = speedNorm(speed + SPEED_STEP); saveSpeed(); });
  elWords.addEventListener("click", () => {
    const on = elWords.getAttribute("aria-pressed") !== "true";
    elWords.setAttribute("aria-pressed", on ? "true" : "false");
    showStrip(true);
  });
  elSection.addEventListener("change", () => {
    if (!current || elSection.value === "") return;
    audio.currentTime = Math.max(0, Number(elSection.value) - 0.05);
    if (audio.paused) audio.play().catch(() => {});
  });
  elSeek.addEventListener("input", () => { seeking = true; });
  elSeek.addEventListener("change", () => {
    if (audio.duration) audio.currentTime = audio.duration * elSeek.value / 1000;
    seeking = false;
  });
  practiceBtn.addEventListener("click", () => setHide(!hidePractice));
  startBtn.addEventListener("click", () => {
    unlock();
    setHide(false);
    const ids = visibleIds();
    if (!ids.length) return;
    mode = "all";
    load(ids[0], true);
  });
  document.addEventListener("presentations-rendered", refresh);
  audio.addEventListener("play", () => { refresh(); if (!raf) raf = requestAnimationFrame(tick); });
  audio.addEventListener("pause", refresh);
  audio.addEventListener("error", () => {
    if (!current) return;
    speakFallback(current);
    refresh();
  });
  audio.addEventListener("ended", () => {
    if (mode === "all" && neighbor(current, 1)) go(1, true);
    else { elSub.textContent = mode === "all" ? "Finished the last presentation." : "Done. Tap ⏭ for the next presentation."; refresh(); }
  });
  audio.addEventListener("timeupdate", () => {
    elTime.textContent = fmt(audio.currentTime) + " / " + fmt(audio.duration);
    if (!seeking && audio.duration) elSeek.value = Math.round(1000 * audio.currentTime / audio.duration);
  });
  if ("mediaSession" in navigator) {
    const set = (a, f) => { try { navigator.mediaSession.setActionHandler(a, f); } catch (e) {} };
    set("play", () => { if (current) audio.play().catch(() => {}); });
    set("pause", () => audio.pause());
    set("stop", stop);
    set("previoustrack", () => go(-1));
    set("nexttrack", () => go(1));
    set("seekto", d => { if (d && d.seekTime != null) audio.currentTime = d.seekTime; });
  }
  setHide(hidePractice);
  applySpeed();
  refresh();
})();
