/* Public controls. Lesson links load from default-study-profile.json.
   A study profile JSON import replaces them in this tab only and is not stored. */
(function(){
  "use strict";
  const ACS = "https://www.faa.gov/training_testing/testing/acs/cfi_airplane_acs_25.pdf";
  const KEY = "cfi-presentations-practice-v1";
  const $ = (id) => document.getElementById(id);
  const tasks = TASK_INDEX.tasks.filter(t => t.asel);
  // Tasks that have a side-by-side viewer with Andrew Voice (presentations/side-by-side/?task=KEY).
  const SBS_VOICE = new Set(["I-A","I-B","I-C","I-D","I-E","I-F","II-A","II-B","II-C","II-D","II-E","II-F","II-G","II-H","II-I","II-J","II-K","II-M","II-N","II-O","III-A","III-B","III-C","X-B","X-C","X-I"]);
  const known = new Set(tasks.map(t => t.key));
  const state = {q:"", area:"", material:"", practice:"", focus:false};
  const stopwords = new Set("a an can could do does how i is me my the this to we what when why with would you should for it be of please are and".split(" "));
  const routes = [
    [/\b(?:pressure|density) altitude\b/i,["II-F"]],
    [/\b(?:basicmed|basic med)\b/i,["III-A"]],
    [/\b(?:91\.213|broken radio|inoperative|second radio)\b/i,["III-B","XII-C"]],
    [/\b(?:student solo|solo tonight|previous instructor|endorsement expired|expired endorsement|flight review|reinstatement)\b/i,["II-K"]],
    [/\b(?:aircraft stall|wing stalls|critical angle of attack)\b/i,["II-D","X-B"]],
    [/\b(?:cf[iI] eligibility|become a flight instructor|instructor qualifications)\b/i,["III-A","II-K"]],
    [/\b(?:blaming the airplane|freezes during emergencies)\b/i,["I-A","I-B","I-F"]],
    [/\b(?:dry microburst|smoke|weather products)\b/i,["III-C"]],
    [/\b(?:runway incursion|taxi clearance)\b/i,["II-C","V-D"]],
    [/\b(?:crosswind landing|unstable approach|go-around)\b/i,["VII-B","VII-F","VII-N"]]
  ];
  let profile = Object.create(null);
  let defaultProfile = null;
  let profileSource = "none";
  let profileEpoch = 0;
  let lastTask = "";
  let marks = {};
  try { marks=JSON.parse(localStorage.getItem(KEY)||"{}")||{}; } catch(e){}
  function saveMarks(){try{localStorage.setItem(KEY,JSON.stringify(marks));}catch(e){}}
  function esc(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[c]);}
  function mark(k){return marks[k]==="Ready for practice"?"Ready for practice":"Needs rehearsal";}
  function source(t){return ACS+"#page="+(Number(t.page)+7);}
  function mat(t){return QUICK_CARDS[t.key]?"Quick card":"ACS index only";}
  function profileFor(k){return profile[k]||{links:[],codes:[]};}
  function allowUrl(input) {
    if(typeof input!=="string"||input.length>512)return null;
    try{
      const u=new URL(input);
      if(u.protocol!=="https:"||u.username||u.password||u.port)return null;
      if(u.hostname==="drive.google.com"&&/^\/file\/d\/[\w-]{15,}\/view\/?$/.test(u.pathname))return u.origin+u.pathname;
      if(u.hostname==="generalhype718.github.io"&&/^\/audio\/[\w.\/-]*$/.test(u.pathname)&&!u.pathname.includes("..")&&!u.search)return u.origin+u.pathname;
      if(u.hostname==="docs.google.com"&&/^\/(?:document|presentation)\/d\/[\w-]{15,}\/edit\/?$/.test(u.pathname)){
        return u.origin+u.pathname+(/^#slide=id\.[\w-]+$/.test(u.hash)?u.hash:"");
      }
    }catch(e){}
    return null;
  }
  function readProfile(value){
    if(!value||value.version!==1||!value.tasks||typeof value.tasks!=="object"||Array.isArray(value.tasks))throw Error("Choose a version 1 profile JSON file.");
    const parsed=Object.create(null);
    let removed=0;
    const stale=new Set([]);
    for(const t of tasks){
      const raw=value.tasks[t.key];
      if(!raw||typeof raw!=="object")continue;
      const codes=[];
      const links=[];
      if(Array.isArray(raw.codes))raw.codes.slice(0,80).forEach(c=>{
        if(!c||typeof c.code!=="string")return;
        const code=c.code.trim();
        const pattern=/^(FI|AI)\.(I|II|III|IV|V|VI|VII|VIII|IX|X|XI|XII|XIV)\.([A-P])\.[KRS]\d{1,2}[a-z]?$/;
        const m=code.match(pattern);
        if(!m||m[2]+"-"+m[3]!==t.key||!t.search.split(/\s+/).includes(code))return;
        if(!codes.some(old=>old.code===code))codes.push({code,status:c.status==="verify-report"?"verify against report":""});
      });
      if(Array.isArray(raw.links))raw.links.slice(0,30).forEach(l=>{
        // Archived sensitive regulatory decks remain withheld, including on manual legacy imports.
        if(!l||stale.has(t.key)){removed++;return;}
        const url=allowUrl(l.url);
        if(!url||typeof l.label!=="string"||!l.label.trim()){removed++;return;}
        if(!links.some(old=>old.url===url))links.push({url,label:l.label.trim().slice(0,150)});
      });
      if(links.length||codes.length)parsed[t.key]={links,codes};
    }
    return {parsed,removed};
  }
  function profileStatus(data, source){
    const n=Object.keys(profile).length;
    const removed=data&&data.removed;
    if(source==="import"){
      $("profile-message").textContent=n?"Profile active in this tab only ("+n+" study tasks)."+(removed?" Unsupported or archived links were not loaded.":""):"The file had no matching study tasks.";
      $("forget").disabled=false;
    }else if(source==="default"){
      $("profile-message").textContent=n?"Lesson links loaded ("+n+" study tasks)."+(removed?" Archived links were not loaded.":"")+" Import a study profile JSON to replace them in this tab.":"No lesson links in the published profile.";
      $("forget").disabled=true;
    }else{
      $("profile-message").textContent="No private profile loaded.";
      $("forget").disabled=true;
    }
    $("focus-wrap").hidden=n===0;
  }
  function copyLinks(t){
    const p=profileFor(t.key);
    let h="";
    if(p.codes.length){h+='<div class="badges">'+p.codes.map(c=>'<span class="badge">'+esc(c.code)+(c.status?' · '+esc(c.status):'')+'</span>').join("")+"</div>";}
    if(p.links.length){h+='<details class="teach" data-panel="files" open><summary>Lesson files</summary><p>Check version and sharing before presenting.</p><ul>'+p.links.map(l=>'<li><a href="'+esc(l.url)+'" referrerpolicy="no-referrer" target="_blank" rel="noopener noreferrer">'+esc(l.label)+'</a></li>').join("")+'</ul></details>';}
    return h;
  }
  function makeCard(t){
    const c=QUICK_CARDS[t.key];
    let h='<article class="card" id="t-'+t.key+'"><h3><span class="code">'+t.key+'</span>'+esc(t.name)+'</h3>'+
      '<div class="meta">Area '+t.area+' · <a href="'+source(t)+'" target="_blank" rel="noopener">FAA ACS printed p. '+Number(t.page)+' (PDF page '+(Number(t.page)+7)+')</a></div>'+
      '<div class="status"><span class="pill '+(c?"s-Drafted":"s-Notbuilt")+'">'+mat(t)+'</span>'+
      '<label class="prac">Practice <select data-k="'+t.key+'" aria-label="Practice status for '+esc(t.name)+'">'+
      ["Needs rehearsal","Ready for practice"].map(o=>'<option'+(mark(t.key)===o?' selected':'')+'>'+o+'</option>').join("")+'</select></label></div>'+
      '<div class="audio-bar" data-id="'+t.key+'"><button type="button" class="ab-play" data-act="play">▶ Andrew Voice</button><button type="button" class="ab-all" data-act="all" aria-pressed="false">Play all from here</button></div>';
    if(SBS_VOICE.has(t.key))h+='<a class="sbs-link" href="side-by-side/?task='+encodeURIComponent(t.key)+'">▶ Side-by-side + Andrew Voice<span>Slide + cue card, with Andrew reading the cue side</span></a>';
    if(c){
      h+='<details class="teach quick" data-panel="quick"><summary>Teach and check</summary>'+
      '<p><b>Objective:</b> '+esc(c.objective)+'</p><p><b>Teach:</b> '+esc(c.teach)+'</p><p><b>Scenario:</b> '+esc(c.scenario)+'</p><p><b>Ask:</b> '+esc(c.check)+'</p><p><b>Completion:</b> '+esc(c.criterion)+'</p><ul>';
      for(let i=0;i<c.refs.length;i+=2)h+='<li><a href="'+esc(c.refs[i+1])+'" target="_blank" rel="noopener noreferrer">'+esc(c.refs[i])+'</a></li>';
      h+='</ul></details>';
      (c.additional||[]).forEach((e,i)=>{h+='<details class="teach" data-panel="scenario-'+i+'"><summary>Another scenario: '+esc(e.scenario)+'</summary><p>'+esc(e.teach)+'</p><p><b>Ask:</b> '+esc(e.check)+'</p></details>';});
    }
    h+='<details class="teach" data-panel="alternate"><summary>Teach it without slides</summary><p>'+esc(t.prompt)+'</p></details>'+copyLinks(t);
    return h+"</article>";
  }
  function eligible(t){return (!state.area||t.area===state.area)&&(!state.material||mat(t)===state.material)&&(!state.practice||mark(t.key)===state.practice)&&(!state.focus||profileFor(t.key).codes.length);}
  const normalize = (s) => s.toLowerCase().trim();
  function find(t,q){
    if(!q)return true;
    if(known.has(q.toUpperCase()))return q.toUpperCase()===t.key;
    const card=QUICK_CARDS[t.key];
    const p=profileFor(t.key);
    const hay=normalize([t.search,t.name,card?.keywords,card?.objective,p.codes.map(c=>c.code).join(" "),p.links.map(l=>l.label).join(" ")].filter(Boolean).join(" "));
    const words=q.toLowerCase().match(/[a-z0-9]+(?:[.\-][a-z0-9]+)*/g)||[];
    const parts=words.filter(w=>!stopwords.has(w));
    return parts.length>0&&parts.every(w=>hay.includes(w));
  }
  function render(){
    const previous=$("list");
    const active=document.activeElement;
    const activeCard=active?.closest?.(".card");
    const previousCards=[...previous.querySelectorAll(".card")];
    const anchor=previousCards.find(c=>c.getBoundingClientRect().bottom>0);
    const anchorTop=anchor?.getBoundingClientRect().top;
    const opened=new Map(previousCards.map(c=>[c.id,new Map([...c.querySelectorAll("details[data-panel]")].map(d=>[d.dataset.panel,d.open]))]));
    const controls='a[href],select,summary,button';
    const activeIndex=activeCard?[...activeCard.querySelectorAll(controls)].indexOf(active):-1;
    const q=state.q;
    const fast=routes.filter(([re])=>re.test(q)).flatMap(([,keys])=>keys);
    const list=tasks.filter(t=>eligible(t)&&(find(t,q)||fast.includes(t.key)));
    list.sort((a,b)=>Number(fast.includes(b.key))-Number(fast.includes(a.key)));
    let h="", curr="";
    for(const t of list){
      if(curr!==t.area){curr=t.area;h+='<h2 class="areahead">Area '+esc(t.area)+'. '+esc(t.areaName)+'</h2>';}
      h+=makeCard(t);
    }
    if(!list.length)h='<div class="empty">No match. Try an exact ACS task, fewer keywords, or clear filters. For endorsements and aviation rules, use the <a href="/">Toolkit home</a> or the <a href="'+ACS+'">FAA ACS</a> directly.</div>';
    previous.innerHTML=h;
    for(const card of previous.querySelectorAll(".card")){
      const before=opened.get(card.id);
      if(before)for(const d of card.querySelectorAll("details[data-panel]"))if(before.has(d.dataset.panel))d.open=before.get(d.dataset.panel);
    }
    const anchorNow=anchor&&$(anchor.id);
    if(anchorNow&&typeof anchorTop==="number"){
      const delta=anchorNow.getBoundingClientRect().top-anchorTop;
      if(delta)window.scrollBy(0,delta);
    }
    if(activeIndex>=0){
      const nextCard=$(activeCard.id);
      const next=active.dataset.k?nextCard?.querySelector(".prac select"):nextCard?.querySelectorAll(controls)[activeIndex];
      (next||$("f-prac")).focus({preventScroll:true});
    }
    $("count").textContent="Showing "+list.length+" of "+tasks.length+" tasks";
    $("route-note").textContent=fast.length?"Suggested task routes first. Always verify the official source.":"Try an ACS code or a short topic such as ‘pressure altitude’.";
    updateSummary();
    document.dispatchEvent(new CustomEvent("presentations-rendered"));
  }
  function updateSummary(){
    $("summary").innerHTML='<h2>Rehearsal index</h2><div class="sum"><span>'+tasks.length+' ASEL tasks</span><span>'+
      tasks.filter(t=>QUICK_CARDS[t.key]).length+' quick cards</span><span>'+
      tasks.filter(t=>mark(t.key)==="Ready for practice").length+' marked ready locally</span></div>';
  }
  $( "profile").addEventListener("change",async e=>{
    const f=e.target.files[0];
    const epoch=++profileEpoch;
    if(!f)return;
    try{
      if(f.size>1024*1024)throw Error("Profile must be under 1 MB.");
      const data=readProfile(JSON.parse(await f.text()));
      if(epoch!==profileEpoch)return;
      profile=data.parsed;
      profileSource="import";
      state.focus=false;
      $("f-miss").checked=false;
      profileStatus(data,"import");
      render();
    }catch(err){
      if(epoch===profileEpoch)$("profile-message").textContent="Could not load that profile. Choose a valid version 1 JSON file under 1 MB.";
    }finally{if(epoch===profileEpoch)e.target.value="";}
  });
  $("forget").addEventListener("click",()=>{
    profileEpoch++;
    $("profile").value="";
    $("f-miss").checked=false;
    state.focus=false;
    if(defaultProfile){
      profile=defaultProfile.parsed;
      profileSource="default";
      profileStatus(defaultProfile,"default");
    }else{
      profile=Object.create(null);
      profileSource="none";
      profileStatus(null,"none");
    }
    render();
  });
  $("list").addEventListener("change",e=>{
    const k=e.target.dataset.k;
    if(!known.has(k))return;
    lastTask=k;
    marks[k]=e.target.value;
    saveMarks();
    if(state.practice){render();return;}
    updateSummary();
  });
  $("reset").onclick=()=>{if(confirm("Reset all local practice marks?")){marks={};saveMarks();render();}};
  const seen=new Set();
  tasks.forEach(t=>{if(seen.has(t.area))return;seen.add(t.area);const o=document.createElement("option");o.value=t.area;o.textContent="Area "+t.area+". "+t.areaName;$("f-area").append(o);});
  $("na-list").innerHTML=TASK_INDEX.tasks.filter(t=>!t.asel).map(t=>'<li><b>'+t.key+'</b> '+esc(t.name)+' <em>('+esc(t.why)+')</em></li>').join("");
  $("q").addEventListener("input",e=>{state.q=e.target.value.trim().slice(0,180);render();});
  [["f-area","area"],["f-deck","material"],["f-prac","practice"]].forEach(([id,k])=>$(id).onchange=()=>{state[k]=$(id).value;render();});
  $("f-miss").onchange=()=>{state.focus=$("f-miss").checked;render();};
  const initial=(new URLSearchParams(location.search).get("q")||"").trim().slice(0,180);
  if(initial){$("q").value=initial;state.q=initial;}
  render();
  function rememberTask(e){
    const card=e.target.closest?.(".card");
    if(card&&known.has(card.id.slice(2)))lastTask=card.id.slice(2);
  }
  $("list").addEventListener("click",rememberTask);
  $("list").addEventListener("focusin",rememberTask);
  function navigateHash(){
    if(location.hash==="#private"){
      const panel=$("private");
      const back=$("return-to-task");
      const task=lastTask&&$("t-"+lastTask);
      back.href=task?"#"+task.id:"#summary";
      back.textContent=task?"Back to "+lastTask:"Back to rehearsal index";
      panel.open=true;
      panel.querySelector("summary").focus({preventScroll:true});
      panel.scrollIntoView({block:"start"});
      return;
    }
    const key=location.hash.slice(3);
    if(location.hash.startsWith("#t-")&&known.has(key)){
      const task=$("t-"+key);
      if(task){lastTask=key;task.scrollIntoView({block:"start"});}
    }
  }
  $("return-to-task").addEventListener("click",e=>{
    e.preventDefault();
    const task=lastTask&&$("t-"+lastTask);
    const target=task||$("summary");
    $("private").open=false;
    history.replaceState(null,"","#"+target.id);
    const heading=target.querySelector(task?"h3":"h2");
    if(heading){heading.tabIndex=-1;heading.focus({preventScroll:true});}
    target.scrollIntoView({block:"start"});
  });
  window.addEventListener("hashchange",navigateHash);
  navigateHash();
  const defaultEpoch=profileEpoch;
  fetch(new URL("default-study-profile.json",location.href).href).then(r=>{
    if(!r.ok)throw Error("default profile");
    return r.json();
  }).then(json=>{
    const data=readProfile(json);
    defaultProfile=data;
    if(profileSource==="import"||profileEpoch!==defaultEpoch)return;
    profile=data.parsed;
    profileSource="default";
    profileStatus(data,"default");
    render();
  }).catch(()=>{
    if(profileSource!=="import"&&profileEpoch===defaultEpoch){
      $("profile-message").textContent="Lesson links could not be loaded. Import a study profile JSON to show them in this tab.";
    }
  });
})();
