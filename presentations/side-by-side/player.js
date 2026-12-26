/* Side-by-side presentation player with Andrew Voice (en-US-AndrewMultilingualNeural).
   One shared viewer for every deck: ?task=II-A loads data/II-A.json, slides/II-A/, audio/II-A/.
   Practice only. */
(function () {
  "use strict";
  const $ = (id) => document.getElementById(id);
  const SPEEDS = [0.75, 0.9, 1.0, 1.15];
  const SPEED_KEY = "sbs_andrew_speed";
  const AUTO_KEY = "sbs_andrew_auto";
  const PRESENT_KEY = "sbs_presenting";
  const GUIDE_KEY = "sbs_slide_guide";
  const LAG = 0.08;
  const audio = $("audio");

  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : v; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  };
  const esc = (s) => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const fmt = (s) => { if (!isFinite(s)) return "0:00"; s = Math.max(0, Math.floor(s)); return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0"); };

  let index = null;
  let task = null;
  let deck = null;
  let names = {};
  let pos = 0;
  let speed = 1;
  let auto = store.get(AUTO_KEY, "1") !== "0";
  let presenting = store.get(PRESENT_KEY, "0") === "1";
  let words = [];      // [{el, t, line}]
  let labels = [];     // [{el, t, line}]
  let active = -1;
  let raf = 0;
  let seeking = false;
  let wantPlay = false;
  // Slide Guide (optional per deck: data/<task>-regions.json, flagged by "regions" in data/index.json)
  let regions = null;
  let guideOn = store.get(GUIDE_KEY, "1") !== "0";
  let guideSig = "";
  let guideLi = -1;
  let boxPool = [];

  function savedSpeed() {
    const v = parseFloat(store.get(SPEED_KEY, "1"));
    return SPEEDS.includes(v) ? v : 1;
  }
  function applySpeed() {
    try { audio.preservesPitch = true; } catch (e) {}
    try { audio.webkitPreservesPitch = true; } catch (e) {}
    try { if (Math.abs(audio.playbackRate - speed) > 0.001) audio.playbackRate = speed; } catch (e) {}
    $("speedBtn").firstChild.nodeValue = speed.toFixed(speed === 1 || speed === 0.9 ? 1 : 2) + "×";
  }
  ["loadedmetadata", "loadeddata", "canplay", "play", "playing"].forEach(ev => audio.addEventListener(ev, applySpeed));

  function taskFromUrl() {
    const q = new URLSearchParams(location.search).get("task");
    const h = location.hash.replace(/^#/, "");
    let t = (q || h || "").toUpperCase();
    // II-O Pressurization shares the combined High Altitude Operations (Task N & O) deck, published as II-N.
    if (t === "II-O") t = "II-N";
    return /^[IVX]+-[A-Z]$/.test(t) ? t : null;
  }

  async function getJSON(url) {
    const r = await fetch(url, { cache: "no-cache" });
    if (!r.ok) throw new Error("Could not load " + url);
    return r.json();
  }

  function deckName(t) { return names[t] || t; }

  async function loadNames() {
    try {
      if (window.TASK_INDEX && Array.isArray(TASK_INDEX.tasks)) TASK_INDEX.tasks.forEach(t => { names[t.key] = t.name; });
      names['II-N'] = 'High Altitude Operations (Task N & O)';
    } catch (e) {}
  }

  function fillDeckSelect() {
    const sel = $("deckSelect");
    sel.innerHTML = Object.keys(index.tasks).map(t => '<option value="' + t + '"' + (t === task ? " selected" : "") + '>' + esc(t + (names[t] ? " · " + names[t] : "")) + "</option>").join("");
  }

  function showPicker() {
    $("picker").hidden = false;
    $("viewer").hidden = true;
    $("ctl").hidden = true;
    $("deckList").innerHTML = Object.entries(index.tasks).map(([t, v]) =>
      '<li><a href="?task=' + encodeURIComponent(t) + '"><b>' + esc(t) + "</b> " + esc(names[t] || "") +
      "<small>" + v.pages + " pages · " + v.slides + " slides · about " + Math.round(v.dur / 60) + " min of Andrew Voice</small></a></li>").join("");
  }

  async function openDeck(t) {
    if (!index.tasks[t]) { showPicker(); $("err").hidden = false; $("err").textContent = "No side-by-side deck for " + t + ". Choose one below."; return; }
    task = t;
    deck = await getJSON("data/" + encodeURIComponent(t) + ".json");
    regions = null;
    if (index.tasks[t].regions) {
      try { regions = await getJSON("data/" + encodeURIComponent(t) + "-regions.json"); } catch (e) { regions = null; }
    }
    applyGuideUi();
    document.title = t + (names[t] ? " " + names[t] : "") + " · Side-by-side + Andrew Voice | CFI Toolkit";
    $("deckTitle").textContent = t + (names[t] ? " · " + names[t] : "") + " · Side-by-side";
    $("picker").hidden = true;
    $("viewer").hidden = false;
    fillDeckSelect();
    let start = 0;
    const m = location.hash.match(/p=(\d+)/);
    if (m) start = Math.min(deck.pages.length - 1, Math.max(0, parseInt(m[1], 10) - 1));
    showPage(start, false);
    buildPageList();
    applyPresenting();
  }

  function slideUrl(p) { return "slides/" + task + "/" + p.slide; }
  function audioUrl(p) { return "audio/" + task + "/p" + String(p.n).padStart(2, "0") + ".mp3"; }

  function renderCue(p) {
    const cue = $("cue");
    words = []; labels = []; active = -1;
    let h = "";
    p.lines.forEach((ln, li) => {
      h += '<div class="ln k-' + esc(ln.k) + '" data-li="' + li + '"' + (ln.k === "head" ? " hidden" : "") + '>';
      h += '<span class="lab">' + esc(ln.label || "") + "</span><span class=\"tx\">";
      ln.w.forEach((w, wi) => { h += '<span class="w" data-li="' + li + '">' + esc(w[0]) + "</span> "; });
      h += "</span></div>";
    });
    cue.innerHTML = h;
    const lineEls = [...cue.querySelectorAll(".ln")];
    p.lines.forEach((ln, li) => {
      const spans = [...lineEls[li].querySelectorAll(".w")];
      ln.w.forEach((w, wi) => words.push({ el: spans[wi], t: w[1], line: lineEls[li], li: li, wi: wi }));
      if (ln.label) labels.push({ el: lineEls[li].querySelector(".lab"), t: ln.labelStart != null ? ln.labelStart : (ln.w[0] ? ln.w[0][1] : 0), line: lineEls[li], li: li });
    });
  }

  function showPage(i, play) {
    pos = Math.max(0, Math.min(deck.pages.length - 1, i));
    const p = deck.pages[pos];
    audio.pause();
    const img = $("slideImg");
    img.src = slideUrl(p);
    img.alt = "Slide for " + p.title;
    $("slideCap").textContent = "Page " + p.n + " of " + deck.pages.length + " · tap the slide to zoom";
    $("cueTitle").textContent = p.title;
    $("cueTime").textContent = p.time || "";
    $("pos").textContent = "Page " + p.n + " / " + deck.pages.length;
    renderCue(p);
    $("cue").parentElement.scrollTop = 0;
    audio.src = audioUrl(p);
    audio.load();
    applySpeed();
    $("seek").value = 0;
    $("tNow").textContent = "0:00";
    $("tDur").textContent = fmt(p.dur);
    $("prevBtn").disabled = pos === 0;
    $("nextBtn").disabled = pos === deck.pages.length - 1;
    try { history.replaceState(null, "", "?task=" + encodeURIComponent(task) + "#p=" + p.n); } catch (e) {}
    guideSig = "";
    $("sgHover").classList.remove("on");
    highlight(0);
    updateList();
    // preload next slide + audio
    const nx = deck.pages[pos + 1];
    if (nx) { const im = new Image(); im.src = slideUrl(nx); }
    if (play) playAudio();
    if (window.innerWidth < 900) window.scrollTo({ top: 0 });
  }

  function playAudio() {
    wantPlay = true;
    const pr = audio.play();
    if (pr && pr.catch) pr.catch(() => { wantPlay = false; refreshPlay(); });
  }

  function highlight(time) {
    // current word = last word whose start <= time
    let lo = 0, hi = words.length - 1, cur = -1;
    while (lo <= hi) { const mid = (lo + hi) >> 1; if (words[mid].t <= time + LAG) { cur = mid; lo = mid + 1; } else hi = mid - 1; }
    if (cur !== active) {
      if (active >= 0 && words[active]) words[active].el.classList.remove("cur");
      active = cur;
      if (cur >= 0) {
        words[cur].el.classList.add("cur");
        followScroll(words[cur].el);
      }
    }
    // labels + speaking line
    let curLine = cur >= 0 ? words[cur].line : null;
    labels.forEach(l => {
      const on = time + LAG >= l.t && (!l.line.contains(words[Math.max(cur, 0)] && words[Math.max(cur, 0)].el) ? l.line === curLine : true) && l.line === curLine;
      l.el.classList.toggle("on", on && cur >= 0);
    });
    document.querySelectorAll("#cue .ln.speaking").forEach(e => { if (e !== curLine) e.classList.remove("speaking"); });
    if (curLine && cur >= 0) curLine.classList.add("speaking");
    // Slide Guide: the block being read is the later of (line of the current word, last label Andrew started)
    let gli = cur >= 0 ? words[cur].li : -1, gwi = cur >= 0 ? words[cur].wi : -1;
    labels.forEach(l => { if (time + LAG >= l.t && l.li > gli) { gli = l.li; gwi = -1; } });
    updateGuide(gli, gwi);
  }

  /* ---------- Slide Guide ---------- */
  function pageRegions() { return regions && deck && regions.pages ? (regions.pages[String(deck.pages[pos].n)] || null) : null; }
  function activeBoxes(blk, wi) {
    const steps = blk.b.filter(b => b.at != null);
    let curAt = null;
    if (steps.length) { curAt = steps[0].at; steps.forEach(b => { if (wi >= b.at) curAt = b.at; }); }
    return blk.b.filter(b => b.at == null || b.at === curAt);
  }
  const pct = (v) => (v * 100).toFixed(3) + "%";
  function updateGuide(li, wi) {
    const pr = pageRegions();
    const blk = guideOn && pr && li >= 0 ? pr[String(li)] : null;
    const act = blk ? activeBoxes(blk, wi) : [];
    const sig = blk ? pos + ":" + li + ":" + act.map(b => b.x + "," + b.y + "," + b.w).join("|") : "none";
    if (sig === guideSig) return;
    guideSig = sig;
    guideLi = blk ? li : -1;
    const layer = $("sgLayer");
    document.querySelectorAll("#cue .ln.sg-link").forEach(e => e.classList.remove("sg-link", "sg-check"));
    if (!blk || !act.length) { layer.classList.remove("on"); boxPool.forEach(d => d.classList.remove("on")); return; }
    layer.dataset.s = blk.s;
    let x0 = 1, y0 = 1, x1 = 0, y1 = 0;
    act.forEach(b => { x0 = Math.min(x0, b.x); y0 = Math.min(y0, b.y); x1 = Math.max(x1, b.x + b.w); y1 = Math.max(y1, b.y + b.h); });
    const spot = $("sgSpot");
    spot.style.left = pct(x0); spot.style.top = pct(y0); spot.style.width = pct(x1 - x0); spot.style.height = pct(y1 - y0);
    while (boxPool.length < act.length) { const d = document.createElement("div"); d.className = "sg-box"; layer.insertBefore(d, $("sgHover")); boxPool.push(d); }
    boxPool.forEach((d, i) => {
      const b = act[i];
      if (!b) { d.classList.remove("on"); return; }
      d.style.left = pct(b.x); d.style.top = pct(b.y); d.style.width = pct(b.w); d.style.height = pct(b.h);
      d.classList.add("on");
    });
    const pill = $("sgPill");
    const icon = { do: "\u25B6 ", say: "\u25CF ", check: "\u2713 ", cue: "\u25CE " }[blk.s] || "";
    pill.textContent = icon + (blk.pill || "");
    // Put the pill in open space beside the spotlight (right, then left); fall back to above / below it.
    const cv = $("slideCanvas").getBoundingClientRect();
    const v = regions && regions.view ? regions.view : { y0: 0, y1: 1 };
    const pw = (pill.offsetWidth + 10) / (cv.width || 1);
    if (1 - x1 >= pw) { pill.style.left = pct(x1); pill.style.top = pct(y0); pill.style.setProperty("--tx", "6px"); pill.style.setProperty("--ty", "0px"); }
    else if (x0 >= pw) { pill.style.left = pct(x0); pill.style.top = pct(y0); pill.style.setProperty("--tx", "calc(-100% - 6px)"); pill.style.setProperty("--ty", "0px"); }
    else {
      const below = y0 - v.y0 < 0.04;
      pill.style.left = pct(Math.max(0, Math.min(x0, 1 - pw))); pill.style.top = pct(below ? y1 : y0);
      pill.style.setProperty("--tx", "0px"); pill.style.setProperty("--ty", below ? "5px" : "calc(-100% - 5px)");
    }
    layer.classList.add("on");
    const lineEl = $("cue").querySelector('.ln[data-li="' + li + '"]');
    if (lineEl) lineEl.classList.add("sg-link", ...(blk.s === "check" ? ["sg-check"] : []));
  }
  function applyGuideUi() {
    const has = !!regions;
    $("guideBtn").hidden = !has;
    $("guideBtn").setAttribute("aria-pressed", String(guideOn));
    $("guideBtn").setAttribute("aria-label", "Slide Guide " + (guideOn ? "on" : "off"));
    document.body.classList.toggle("sg-off", !has || !guideOn);
    document.body.classList.toggle("has-guide", has);
    applyView();
    guideSig = "";
    if (!has || !guideOn) { $("sgLayer").classList.remove("on"); $("sgHover").classList.remove("on"); $("slideWrap").classList.remove("sg-clickable"); }
  }
  // Decks with region data show only the slide band of the tall image (regions.view), so the spotlight is never off-screen.
  // The image and the overlay share one canvas, so normalized boxes stay locked to the picture at any size.
  function applyView() {
    const im = $("slideImg"), cv = $("slideCanvas"), wrap = $("slideWrap");
    const nw = im.naturalWidth || 923, nh = im.naturalHeight || 1210;
    const v = regions && regions.view ? regions.view : null;
    const span = v ? Math.max(0.05, v.y1 - v.y0) : 1;
    cv.style.top = v ? (-v.y0 / span * 100).toFixed(4) + "%" : "0%";
    cv.style.height = (100 / span).toFixed(4) + "%";
    wrap.style.setProperty("--ar", String(nw / (nh * span)));
    wrap.style.setProperty("--ar-css", nw + " / " + (nh * span).toFixed(2));
  }
  function hitAt(clientX, clientY) {
    const pr = pageRegions();
    if (!pr || !guideOn) return null;
    const r = $("slideCanvas").getBoundingClientRect();
    const nx = (clientX - r.left) / r.width, ny = (clientY - r.top) / r.height;
    let cands = [];
    Object.keys(pr).forEach(k => pr[k].b.forEach(b => {
      if (nx >= b.x && nx <= b.x + b.w && ny >= b.y && ny <= b.y + b.h) cands.push({ li: +k, b: b, a: b.w * b.h + (pr[k].s === "cue" ? 10 : 0) });
    }));
    if (!cands.length) return null;
    const min = Math.min(...cands.map(c => c.a));
    cands = cands.filter(c => c.a - min < 1e-6).sort((p, q) => p.li - q.li);
    const i = cands.findIndex(c => c.li === guideLi);
    return i >= 0 ? cands[(i + 1) % cands.length] : cands[0];
  }
  function jumpToBlock(li, wi) {
    const ln = deck.pages[pos].lines[li];
    if (!ln) return;
    const lineEl = $("cue").querySelector('.ln[data-li="' + li + '"]');
    if (presenting) { guideSig = ""; updateGuide(li, wi == null ? -1 : wi); if (lineEl) followScroll(lineEl); return; }
    let t = ln.labelStart != null ? ln.labelStart : (ln.w[0] ? ln.w[0][1] : 0);
    if (wi != null && ln.w[wi]) t = ln.w[wi][1] - 0.05;
    try { audio.currentTime = Math.max(0, t); } catch (e) {}
    highlight(Math.max(0, t));
    if (lineEl) followScroll(lineEl);
    playAudio();
  }

  function followScroll(el) {
    const pane = $("cue").parentElement;
    const r = el.getBoundingClientRect();
    const desktop = pane.scrollHeight > pane.clientHeight + 4 && getComputedStyle(pane).overflowY === "auto";
    if (desktop) {
      const pr = pane.getBoundingClientRect();
      if (r.top < pr.top + 40 || r.bottom > pr.bottom - 40) pane.scrollTo({ top: pane.scrollTop + (r.top - pr.top) - pane.clientHeight * 0.4, behavior: "smooth" });
    } else {
      const ctlH = presenting ? 0 : $("ctl").offsetHeight;
      const sp = document.querySelector(".slidepane").getBoundingClientRect();
      const topLimit = (getComputedStyle(document.querySelector(".slidepane")).position === "sticky" ? sp.bottom : 0) + 12;
      if (r.top < topLimit || r.bottom > window.innerHeight - ctlH - 30) {
        const target = topLimit + (window.innerHeight - ctlH - topLimit) * 0.35;
        window.scrollTo({ top: window.scrollY + r.top - target, behavior: "smooth" });
      }
    }
  }

  function tick() {
    raf = 0;
    highlight(audio.currentTime);
    if (!audio.paused && !audio.ended) raf = requestAnimationFrame(tick);
  }
  function refreshPlay() {
    const playing = !audio.paused && !audio.ended;
    $("playBtn").firstChild.nodeValue = playing ? "❚❚" : "▶";
    $("playBtn").lastChild.textContent = playing ? "Pause" : "Play";
    $("playBtn").setAttribute("aria-label", playing ? "Pause" : "Play");
  }

  audio.addEventListener("play", () => { refreshPlay(); if (!raf) raf = requestAnimationFrame(tick); });
  audio.addEventListener("pause", refreshPlay);
  audio.addEventListener("timeupdate", () => {
    $("tNow").textContent = fmt(audio.currentTime);
    const d = audio.duration || deck.pages[pos].dur;
    if (!seeking && d) $("seek").value = Math.round(1000 * audio.currentTime / d);
    highlight(audio.currentTime);
  });
  audio.addEventListener("loadedmetadata", () => { $("tDur").textContent = fmt(audio.duration); applySpeed(); });
  audio.addEventListener("ended", () => {
    refreshPlay();
    highlight(audio.duration || 1e9);
    if (auto && pos < deck.pages.length - 1) showPage(pos + 1, true);
  });
  audio.addEventListener("error", () => { refreshPlay(); });

  $("playBtn").addEventListener("click", () => { if (audio.paused || audio.ended) { if (audio.ended) audio.currentTime = 0; playAudio(); } else audio.pause(); });
  $("prevBtn").addEventListener("click", () => { if (pos > 0) showPage(pos - 1, !audio.paused); });
  $("nextBtn").addEventListener("click", () => { if (pos < deck.pages.length - 1) showPage(pos + 1, !audio.paused); });
  $("repeatBtn").addEventListener("click", () => { audio.currentTime = 0; playAudio(); });
  $("autoBtn").addEventListener("click", () => { auto = !auto; store.set(AUTO_KEY, auto ? "1" : "0"); $("autoBtn").setAttribute("aria-pressed", String(auto)); });
  $("speedBtn").addEventListener("click", () => {
    speed = SPEEDS[(SPEEDS.indexOf(speed) + 1) % SPEEDS.length];
    store.set(SPEED_KEY, String(speed));
    applySpeed();
  });
  $("seek").addEventListener("input", () => { seeking = true; });
  $("seek").addEventListener("change", () => {
    const d = audio.duration || deck.pages[pos].dur;
    if (d) audio.currentTime = d * $("seek").value / 1000;
    seeking = false;
    highlight(audio.currentTime);
  });

  // tap a word to jump there (tap the label / block edge to jump to the block start)
  $("cue").addEventListener("click", (e) => {
    const w = e.target.closest(".w");
    if (!w) {
      const ln = e.target.closest(".ln");
      if (ln && !ln.classList.contains("k-head")) jumpToBlock(+ln.dataset.li, null);
      return;
    }
    if (presenting) { jumpToBlock(+w.dataset.li, null); return; }
    const li = +w.dataset.li;
    const spans = [...w.parentElement.querySelectorAll(".w")];
    const wi = spans.indexOf(w);
    const t = deck.pages[pos].lines[li].w[wi][1];
    audio.currentTime = Math.max(0, t - 0.05);
    playAudio();
  });

  // page list
  function buildPageList() {
    $("pagesTitle").textContent = task + " · pages";
    $("pageList").innerHTML = deck.pages.map((p, i) => '<li><button type="button" data-i="' + i + '"><span><b>' + p.n + ".</b> " + esc(p.title.replace(/^Page\s+/, "")) + '</span><span class="len">' + fmt(p.dur) + "</span></button></li>").join("");
  }
  function updateList() {
    [...$("pageList").querySelectorAll("button")].forEach(b => b.setAttribute("aria-current", String(+b.dataset.i === pos)));
  }
  $("listBtn").addEventListener("click", () => { $("pages").hidden = false; const cur = $("pageList").querySelector('[aria-current="true"]'); if (cur) cur.scrollIntoView({ block: "center" }); });
  $("pagesClose").addEventListener("click", () => { $("pages").hidden = true; });
  $("pages").addEventListener("click", (e) => { if (e.target === $("pages")) $("pages").hidden = true; });
  $("pageList").addEventListener("click", (e) => {
    const b = e.target.closest("button[data-i]");
    if (!b) return;
    $("pages").hidden = true;
    showPage(+b.dataset.i, false);
  });

  // deck select
  $("deckSelect").addEventListener("change", () => {
    const t = $("deckSelect").value;
    location.href = "?task=" + encodeURIComponent(t);
  });

  // presenting mode
  function applyPresenting() {
    document.body.classList.toggle("presenting", presenting);
    $("presentBtn").setAttribute("aria-pressed", String(presenting));
    $("presentBtn").textContent = presenting ? "Practice mode (show voice)" : "Presenting mode (hide voice)";
    $("ctl").hidden = presenting || !deck;
    if (presenting) audio.pause();
  }
  $("presentBtn").addEventListener("click", () => { presenting = !presenting; store.set(PRESENT_KEY, presenting ? "1" : "0"); applyPresenting(); });

  // zoom
  function openZoom() { $("zoomImg").src = $("slideImg").src; $("zoom").hidden = false; }
  function closeZoom() { $("zoom").hidden = true; }
  $("slideBtn").addEventListener("click", (e) => {
    const h = hitAt(e.clientX, e.clientY);
    if (h) { jumpToBlock(h.li, h.b.at != null ? h.b.at : null); return; }
    openZoom();
  });
  $("slideWrap").addEventListener("mousemove", (e) => {
    const h = hitAt(e.clientX, e.clientY);
    const hv = $("sgHover");
    $("slideWrap").classList.toggle("sg-clickable", !!h);
    if (!h) { hv.classList.remove("on"); return; }
    hv.style.left = pct(h.b.x); hv.style.top = pct(h.b.y); hv.style.width = pct(h.b.w); hv.style.height = pct(h.b.h);
    hv.classList.add("on");
  });
  $("slideWrap").addEventListener("mouseleave", () => { $("sgHover").classList.remove("on"); $("slideWrap").classList.remove("sg-clickable"); });
  $("slideImg").addEventListener("load", applyView);
  $("guideBtn").addEventListener("click", () => {
    guideOn = !guideOn;
    store.set(GUIDE_KEY, guideOn ? "1" : "0");
    applyGuideUi();
    if (guideOn) highlight(audio.currentTime || 0);
  });
  $("zoom").addEventListener("click", closeZoom);

  document.addEventListener("keydown", (e) => {
    if (!deck || /input|select|textarea/i.test(e.target.tagName)) return;
    if (e.key === "Escape") { closeZoom(); $("pages").hidden = true; }
    if (presenting) {
      if (e.key === "ArrowRight") showPage(pos + 1, false);
      if (e.key === "ArrowLeft") showPage(pos - 1, false);
      return;
    }
    if (e.key === " ") { e.preventDefault(); $("playBtn").click(); }
    if (e.key === "ArrowRight") $("nextBtn").click();
    if (e.key === "ArrowLeft") $("prevBtn").click();
  });

  if ("mediaSession" in navigator) {
    const set = (a, f) => { try { navigator.mediaSession.setActionHandler(a, f); } catch (e) {} };
    set("play", playAudio);
    set("pause", () => audio.pause());
    set("previoustrack", () => $("prevBtn").click());
    set("nexttrack", () => $("nextBtn").click());
  }

  (async function init() {
    speed = savedSpeed();
    applySpeed();
    $("autoBtn").setAttribute("aria-pressed", String(auto));
    try {
      await loadNames();
      index = await getJSON("data/index.json");
      task = taskFromUrl();
      if (task) await openDeck(task); else { showPicker(); applyPresenting(); $("ctl").hidden = true; }
    } catch (e) {
      $("err").hidden = false;
      $("err").textContent = "Could not load the side-by-side presentation. " + e.message;
    }
  })();
})();
