(function(root){
'use strict';
const stop=new Set('a an am and are as at be but by can could did do does for from get had has have how i if in is it me my of on or our should so some student that the their them then they this to was were what when where which who why will with would you your'.split(' '));
function norm(text){return String(text??'').normalize('NFKD').toLowerCase().replace(/[’‘']/g,'').replace(/[^a-z0-9.]+/g,' ').replace(/\.(?!\d)/g,' ').trim().replace(/ +/g,' ');}
function stem(token){if(/^(blame|blames|blaming|blamed)$/.test(token))return 'blam';if(/^(freeze|freezes|freezing|froze|frozen)$/.test(token))return 'freez';return token.length>5?token.replace(/(ing|ed|es|s)$/,''):token;}
function terms(value){return norm(value).split(' ').filter(s=>s&&!stop.has(s)).map(stem);}
function index(items){
  return items.map(x=>({...x,_a:x.aliases.map(a=>[norm(a),terms(a)]),_title:new Set(terms(x.title))}));
}
function search(data,raw){
  const q=norm(raw);const t=new Set(terms(raw));if(!q||!t.size)return [];
  const padded=' '+q+' ';
  return data.map(item=>{
    let best=0, why='';
    for(const [phrase,words] of item._a){
      if(!words.length)continue;
      const hit=words.filter(w=>t.has(w)).length;
      const exact=padded.includes(' '+phrase+' ');
      let points=exact?(words.length>=2?9+Math.min(4,words.length):6):
        (words.length>=2 && hit===words.length?7+Math.min(3,hit):words.length===1&&hit===1?5.3:0);
      if(points>best){best=points;why=phrase;}
    }
    const title=t.size>1?[...t].filter(x=>item._title.has(x)).length:0;
    return {score:best+Math.min(1,title*.2),why,item};
  }).filter(r=>r.score>=5.25).sort((a,b)=>b.score-a.score||a.item.id.localeCompare(b.item.id))
  .filter((r,i,all)=>r.score>=Math.max(5.25,all[0].score-5)).slice(0,4);
}
function assess(found,raw){
 const q=norm(raw);
 if(!q)return 'Type a question, topic, or rule number.';
 if(!found.length)return 'No confident match. Add the certificate or aircraft, what happened, and which decision you need. You can also start with the FAA references below.';
 if(found.length>1) return 'More than one topic may apply. Which decision are you making first? Open the matching resource, then verify the other branch separately.';
 return 'This is a study lead, not an eligibility or dispatch decision. Verify applicability and missing facts in the official source.';
}
const api={index,search,assess};
if(typeof module!=='undefined'&&module.exports){module.exports=api;return;}
const doc=root.document;
const form=doc.getElementById('resource-search');
if(!form||!root.CFI_RESOURCES)return;
const data=index(root.CFI_RESOURCES);
const field=doc.getElementById('resource-query'), result=doc.getElementById('resource-results'), status=doc.getElementById('resource-status');
const mk=(tag,value)=>{const el=doc.createElement(tag);if(value)el.textContent=value;return el;};
const offline=root.location.protocol==='file:';
const base='https://generalhype718.github.io';
function addLink(parent,label,url,local=false){
 const a=mk('a',label);a.href=offline&&!local&&url.startsWith('/')?base+url:url;
 if(!local&&/^https?:/.test(a.href))a.rel='noopener noreferrer';
 parent.append(a);return a;
}
function update(raw){
 const rows=search(data,raw);status.textContent=assess(rows,raw);result.replaceChildren();
 for(const {item} of rows){
  const card=mk('article');card.className='result-card';
  card.append(mk('h3',item.title));
  const dl=mk('dl');
  for(const [key,value] of [['Locate',item.locate],['Interpret',item.interpret],['Teach',item.teach],['Evaluate',item.evaluate]]){dl.append(mk('dt',key),mk('dd',value));}
  card.append(dl);
  const sources=mk('ul');sources.className='source-list';
  for(const s of item.sources){const li=mk('li');addLink(li,s.label,s.url);if(offline&&s.local){const local=addLink(li,' • Local PDF',s.local,true);local.className='local';}sources.append(li);}
  card.append(sources);
  if(item.route){const a=addLink(card,item.route==='#references'?'Open FAA reference shelf':(offline?'Open Toolkit tool online':'Open Toolkit tool'),item.route,item.route.startsWith('#'));a.className='secondary';}
  result.append(card);
 }
}
form.addEventListener('submit',e=>{e.preventDefault();update(field.value);});
doc.querySelectorAll('[data-query]').forEach(b=>b.addEventListener('click',()=>{field.value=b.dataset.query;update(field.value);}));
})(typeof globalThis!=='undefined'?globalThis:this);
