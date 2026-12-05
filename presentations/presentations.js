/* Public controls. Import is explicit and transient; never store/import profile server-side. */
(function(){
  "use strict";
  const ACS = "https://www.faa.gov/training_testing/testing/acs/cfi_airplane_acs_25.pdf";
  const KEY = "cfi-presentations-practice-v1";
  const $ = (id) => document.getElementById(id);
  const tasks = TASK_INDEX.tasks.filter(t => t.asel);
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
  let profileEpoch = 0;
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
    const stale=new Set(["II-K","III-A","III-B"]);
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
  function copyLinks(t){
    const p=profileFor(t.key);
    let h="";
    if(p.codes.length){h+='<div class="badges">'+p.codes.map(c=>'<span class="badge">'+esc(c.code)+(c.status?' · '+esc(c.status):'')+'</span>').join("")+"</div>";}
    if(p.links.length){h+='<details class="teach"><summary>My private files</summary><p>Check version and sharing before presenting.</p><ul>'+p.links.map(l=>'<li><a href="'+esc(l.url)+'" referrerpolicy="no-referrer" target="_blank" rel="noopener noreferrer">'+esc(l.label)+'</a></li>').join("")+'</ul></details>';}
    return h;
  }
  function makeCard(t){
    const c=QUICK_CARDS[t.key];
    let h='<article class="card" id="t-'+t.key+'"><h3><span class="code">'+t.key+'</span>'+esc(t.name)+'</h3>'+
      '<div class="meta">Area '+t.area+' · <a href="'+source(t)+'" target="_blank" rel="noopener">FAA ACS printed p. '+Number(t.page)+' (PDF page '+(Number(t.page)+7)+')</a></div>'+
      '<div class="status"><span class="pill '+(c?"s-Drafted":"s-Notbuilt")+'">'+mat(t)+'</span>'+
      '<label class="prac">Practice <select data-k="'+t.key+'" aria-label="Practice status for '+esc(t.name)+'">'+
      ["Needs rehearsal","Ready for practice"].map(o=>'<option'+(mark(t.key)===o?' selected':'')+'>'+o+'</option>').join("")+'</select></label></div>';
    if(c){
      h+='<details class="teach quick"><summary>Teach and check</summary>'+
      '<p><b>Objective:</b> '+esc(c.objective)+'</p><p><b>Teach:</b> '+esc(c.teach)+'</p><p><b>Scenario:</b> '+esc(c.scenario)+'</p><p><b>Ask:</b> '+esc(c.check)+'</p><p><b>Completion:</b> '+esc(c.criterion)+'</p><ul>';
      for(let i=0;i<c.refs.length;i+=2)h+='<li><a href="'+esc(c.refs[i+1])+'" target="_blank" rel="noopener noreferrer">'+esc(c.refs[i])+'</a></li>';
      h+='</ul></details>';
      for(const e of c.additional||[])h+='<details class="teach"><summary>Another scenario: '+esc(e.scenario)+'</summary><p>'+esc(e.teach)+'</p><p><b>Ask:</b> '+esc(e.check)+'</p></details>';
    }
    h+='<details class="teach"><summary>Teach it without slides</summary><p>'+esc(t.prompt)+'</p></details>'+copyLinks(t);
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
    $("list").innerHTML=h;
    $("count").textContent="Showing "+list.length+" of "+tasks.length+" tasks";
    $("route-note").textContent=fast.length?"Suggested task routes first. Always verify the official source.":"Try an ACS code or a short topic such as ‘pressure altitude’.";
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
      const n=Object.keys(profile).length;
      $("profile-message").textContent=n?"Profile active in this tab only ("+n+" study tasks)."+(data.removed?" Unsupported or archived links were not loaded.":""):"The file had no matching study tasks.";
      $("focus-wrap").hidden=n===0;
      $("forget").disabled=n===0;
      state.focus=false;
      $("f-miss").checked=false;
      render();
    }catch(err){
      if(epoch===profileEpoch)$("profile-message").textContent="Could not load that profile. Choose a valid version 1 JSON file under 1 MB.";
    }finally{if(epoch===profileEpoch)e.target.value="";}
  });
  $("forget").addEventListener("click",()=>{
    profileEpoch++;
    profile=Object.create(null);
    $("profile").value="";
    $("profile-message").textContent="No private profile loaded.";
    $("focus-wrap").hidden=true;
    $("forget").disabled=true;
    $("f-miss").checked=false;
    state.focus=false;render();
  });
  $("list").addEventListener("change",e=>{
    const k=e.target.dataset.k;
    if(!known.has(k))return;
    marks[k]=e.target.value;
    saveMarks();render();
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
  if(/^#t-(?:I|II|III|IV|V|VI|VII|VIII|IX|X|XI|XII|XIV)-[A-P]$/.test(location.hash)){
    const target=$(location.hash.slice(1));if(target)target.scrollIntoView();
  }
})();
