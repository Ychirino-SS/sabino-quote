// Owner tools. Loaded by app.js only for the owner and Editors; customers never receive this file.
document.querySelector('.top .wrap').insertBefore(Object.assign(document.createElement('button'),{className:'hbtn',id:'admBtn',hidden:true,textContent:'Admin'}),document.getElementById('bellBtn'));
document.getElementById('shop').insertAdjacentHTML('afterend','<section id="admin" hidden><div class="wrap" id="admWrap" style="padding-block:24px 80px"></div></section>');
// ---------- admin ----------
const A={on:false,kedit:null,tab:'quotes',quotes:[],qf:'new',edit:null,cedit:null,q:'',clients:[],dirty:false,img:null,conf:null,sub:false,msg:''};
cuse('user').then(async u=>{let ok=false;try{ok=!!u&&await u.canEdit()}catch(e){}
 if(ok){$('admBtn').hidden=false;if(location.hash==='#admin')openAdmin(true)}});
function openAdmin(on){A.on=on;$('shop').hidden=on;$('hero').hidden=on;$('qbar').hidden=on;$('admin').hidden=!on;$('admBtn').textContent=on?'← Shop':'Admin';
 try{history.replaceState(null,'',on?'#admin':location.pathname+location.search)}catch(e){}
 if(on&&db&&!A.sub){A.sub=true;A.users=[];db.collection('users').onSnapshot(sn=>{A.users=sn.docs.map(x=>({...x.data(),id:x.id}));renderAdmin()},e=>console.warn(e));db.collection('quotes').orderBy('ts','desc').limit(300).onSnapshot(sn=>{const first=!A.qInit;A.qInit=true;const before=new Set(A.quotes.map(q=>q.id));A.quotes=sn.docs.map(x=>({...x.data({serverTimestamps:'estimate'}),id:x.id}));const fresh=A.quotes.filter(q=>!before.has(q.id));if(!first&&fresh.length){say('New quote from '+(fresh[0].name||'a customer')+'.');if(document.hidden&&'Notification' in window&&Notification.permission==='granted')try{new Notification('New quote',{body:(fresh[0].name||'')+' · '+usd(fresh[0].total||fresh[0].monthly||0),icon:'icon-192.png'})}catch(e){}}renderAdmin()},e=>{console.warn(e)});db.collection('clients').onSnapshot(sn=>{A.clients=sn.docs.map(x=>({...x.data(),id:x.id})).sort((a,b)=>String(a.name).localeCompare(String(b.name)));renderAdmin()},()=>{})}
 renderAdmin(true);scrollTo(0,0)}
$('admBtn').onclick=()=>openAdmin(!A.on);
const say=m=>{A.msg=m;const e=$('amsg');if(e)e.textContent=m};
const v=id=>($(id)?.value||'').trim();
renderAdmin=function(force){if(!A.on)return;if(A.dirty&&!force)return;
 const w=$('admWrap');
 if(!db){w.innerHTML='<div class="adm"><h1>Admin</h1><p class="lead">The database can’t be reached in this view. Check firebase-config.js and your internet connection.</p></div>';return}
 const nq=A.quotes.filter(q=>q.st!=='done').length,nl=A.quotes.filter(late).length;
 const tabs=[['quotes','Quotes'+(nq?' ('+nq+')':'')+(nl?' · '+nl+' waiting':'')],['products','Catalogue'],['cats','Categories'],['news','Announcement'],['prices','Prices & settings'],['customers','Customers'],['clients','Client records']];
 let h=`<div class="adm"><div class="row" style="justify-content:space-between;align-items:center;margin:0"><h1 style="margin:0">Back office</h1><button class="btn ghost sm" data-qout="1">Sign out</button></div><p class="note">Only admin accounts can open this page or change data. Customers use the app at the main address and never see this page.</p>
 <div class="atabs">${tabs.map(([k,l])=>`<button class="chip" data-at="${k}" aria-pressed="${A.tab===k}">${l}</button>`).join('')}</div><p class="amsg" id="amsg">${esc(A.msg)}</p>`;
 if(A.tab==='quotes')h+=quoteTab();else if(A.tab==='customers')h+=custTab();else if(A.tab==='products')h+=prodTab();else if(A.tab==='cats')h+=catTab();else if(A.tab==='news')h+=newsTab();else if(A.tab==='prices')h+=priceTab();else h+=clientTab();
 w.innerHTML=h+'</div>';if(A.tab==='prices'){rtStatus();smStatus()}}
function prodTab(){let h=`<div class="row" style="margin:0 0 12px"><button class="btn" data-pe="new">+ Add product or service</button></div>`;
 if(dbEmpty)h+=`<div class="ai" style="margin:0 0 12px"><b>Your catalogue is empty</b><p class="note">Customers see the built-in list for now. Copy over the catalogue and prices you had in the old app with one tap.</p><div class="row"><button class="btn" data-seed="1">Copy my catalogue from the old app</button></div></div>`;
 if(A.edit==='new')h+=prodForm({id:'',n:{},d:{},c:(CATS.find(c=>c.id!=='tech')||{}).id,p:'',so:false});
 for(const[mk,mv]of Object.entries(MAINS)){h+=`<h2 style="font-size:20px;margin:22px 0 4px">${esc(mv.en)}</h2>`;
  for(const c of CATS.filter(c=>c.main===mk)){h+=`<h3 style="font-size:15px;margin:12px 0 8px;color:var(--mut)">${esc(cn(c))}</h3>`;
   if(c.id==='tech'){h+=`<p class="note">Basic, Standard and Pro are set under Prices & settings.</p>`;continue}
   const items=P.filter(p=>p.c===c.id);if(!items.length)h+=`<p class="note">Nothing here yet.</p>`;
   for(const p of items){h+=`<div class="arow"><img alt="" src="${esc(pic(p))}"><div><b>${esc(p.n.en||'')}${p.so?'<span class="badge out">Sold out</span>':''}</b><span class="m">${usd(+p.p||0)}${p.o?' · was '+usd(+p.o):''}</span></div><button class="btn ghost sm" data-pe="${esc(p.id)}">Edit</button></div>`;
    if(A.edit===p.id)h+=prodForm(p)}}}
 const lost=P.filter(p=>!catOf(p.c));if(lost.length){h+=`<h3 style="font-size:15px;margin:12px 0 8px;color:var(--red)">Without a category (hidden from customers)</h3>`;for(const p of lost){h+=`<div class="arow"><img alt="" src="${esc(pic(p))}"><div><b>${esc(p.n.en||'')}</b></div><button class="btn ghost sm" data-pe="${esc(p.id)}">Edit</button></div>`;if(A.edit===p.id)h+=prodForm(p)}}
 return h}
function prodForm(p){const f=(id,l,val,type='text',x='')=>`<label>${l}<input id="${id}" type="${type}" value="${esc(val??'')}" ${x}></label>`;
 return`<div class="form" data-form="p"><div class="g2">${f('fNe','Name (English)',p.n.en)}${f('fNn','Name (Nederlands)',p.n.nl)}${f('fNp','Name (Papiamentu)',p.n.pap)}</div>
 <div class="g2"><label>Category<select id="fC">${Object.entries(MAINS).map(([mk,mv])=>`<optgroup label="${esc(mv.en)}">${CATS.filter(c=>c.main===mk&&c.id!=='tech').map(c=>`<option value="${esc(c.id)}"${p.c===c.id?' selected':''}>${esc(cn(c))}</option>`).join('')}</optgroup>`).join('')}</select></label>${f('fP','Price (USD)',p.p,'number','min="0" step="0.01" inputmode="decimal"')}${f('fO','Old price, shown crossed out (optional)',p.o||'','number','min="0" step="0.01" inputmode="decimal"')}</div>
 <div class="g2">${f('fDe','Short description (EN)',p.d.en)}${f('fDn','Short description (NL)',p.d.nl)}${f('fDp','Short description (PAP)',p.d.pap)}</div>
 <div class="g2"><label class="chk"><input type="checkbox" id="fAcc"${isAcc(p)?' checked':''}> Accessory (no installation needed, e.g. memory card)</label></div>
 <div class="sugpick"><p class="note"><b>Suggest with this product</b> (“Often added with …” after a customer adds it)</p>${P.filter(x=>x.id!==p.id&&x.id!=='hrc').map(x=>`<label class="chk"><input type="checkbox" data-sugp value="${esc(x.id)}"${sugOf(p).includes(x.id)?' checked':''}> ${esc(nm(x))}</label>`).join('')}</div>
 <div class="g2"><label class="chk"><input type="checkbox" id="fS"${p.so?' checked':''}> Sold out</label><label>Photo<input type="file" id="fI" accept="image/*"></label><img id="fPrev" alt="" src="${esc(A.img||pic(p))}" style="width:72px;height:72px;border-radius:10px;object-fit:cover;background:#fff"></div>
 <div class="row"><button class="btn" data-ps="${esc(p.id)}">Save</button><button class="btn ghost" data-cancel="1">Cancel</button>${p.id?`<button class="btn red" data-pd="${esc(p.id)}">${A.conf===p.id?'Tap again to delete':'Delete'}</button>`:''}</div></div>`}
function priceTab(){const f=(k,l,x='step="0.01" min="0" inputmode="decimal"')=>`<label>${l}<input id="c_${k}" type="number" value="${esc(CFG[k])}" ${x}></label>`;
 return`<div class="step pform"><h2>Service tiers (1.5 h included)</h2><div class="g2">${f('basic','Basic (USD)')}${f('standard','Standard (USD)')}${f('pro','Pro, from (USD)')}</div>
 <h2 style="margin-top:18px">Extras and discount</h2><div class="g2">${f('extra','Extra time per 30 min (USD)')}${f('diag','Check fee, equipment not bought here (USD)')}${f('disc','Loyalty discount on service (%)','step="0.001" min="0" max="100"')}</div>
 <h2 style="margin-top:18px">Quote settings</h2><div class="g2"><label>WhatsApp number (digits, with 599)<input id="c_wa" type="tel" value="${esc(CFG.wa)}"></label>${f('valid','Quote valid (days)','step="1" min="1"')}</div>
 <h2 style="margin-top:18px">Quantity discount on products</h2><div class="g2">${f('qdMin','From how many products','step="1" min="2"')}${f('qdPct','Discount (%) — 0 = off','step="0.5" min="0" max="50"')}</div>
 <p class="note">A discount of 33.333% shows as “1/3” to customers.</p>${smAdmin()}${rtAdmin()}${coAdmin()}<div class="row"><button class="btn" id="cSave">Save prices & settings</button></div></div>`}
// ---- retainer balance assistant ----
const AIDS=()=>AREAS.map(a=>a[0]);
function subsets(){const ids=AIDS(),o=[];for(let m=1;m<64;m++)o.push(ids.filter((_,i)=>m&(1<<i)));return o}
const effRate=(R,A)=>A.reduce((a,id)=>a+(+R.rates[id]||0),0)*(1-(+R.bundle[A.length]||0)/100);
function weakest(R){let w=null;for(const A of subsets()){if(A.length>5)continue;const base=effRate(R,A);for(const x of AIDS())if(!A.includes(x)){const inc=base>0?effRate(R,[...A,x])/base-1:1;if(!w||inc<w.inc)w={inc,from:A,add:x}}}return w}
function ratioMax(R){const o={};for(const A of subsets()){if(A.length>5)continue;const S=A.reduce((a,id)=>a+(+R.rates[id]||0),0);for(const x of AIDS())if(!A.includes(x)){const r=S/(S+(+R.rates[x]||0));o[A.length]=Math.max(o[A.length]||0,r)}}return o}
function autoFix(R,m){const Q=ratioMax(R),b={1:0};for(let k=2;k<=6;k++){const max=(1-(1-b[k-1]/100)*(1+m/100)*Q[k-1])*100;b[k]=Math.max(0,Math.min(+R.bundle[k]||0,Math.floor(max*2)/2))}return b}
const refFactor=R=>{const h=+R.refH||32;return h*(1-(+R.hours[h]||0)/100)*(1-(+R.term[R.refT||'7-12']||0)/100)};
const fullPrice=R=>round5(effRate(R,AIDS())*refFactor(R));
function readRt(){const rt={rates:{},bundle:{},hours:{},term:{}};
 for(const id of AIDS()){const x=parseFloat(v('rr_'+id));if(!(x>=0))return{err:'Check the rate for '+ANAME[id]+'.'};rt.rates[id]=x}
 for(const k of[1,2,3,4,5,6]){const x=parseFloat(v('rb_'+k));if(!(x>=0&&x<100))return{err:'Check the bundle discount for '+k+' areas.'};rt.bundle[k]=x}
 for(const h of HRS){const x=parseFloat(v('rh_'+h));if(!(x>=0&&x<100))return{err:'Check the intensity discount.'};rt.hours[h]=x}
 for(const k of TERMS){const x=parseFloat(v('rt_'+k.replace('+','p')));if(!(x>=0&&x<100))return{err:'Check the contract length discount.'};rt.term[k]=x}
 rt.adv=parseFloat(v('r_adv'));rt.tax=parseFloat(v('r_tax'));if(!(rt.adv>=0)||!(rt.tax>=0))return{err:'Check the advisory rate and tax.'};
 rt.target=parseFloat(v('r_target'))||0;rt.refH=+v('r_refH')||32;rt.refT=v('r_refT')||'7-12';rt.margin=parseFloat(v('r_margin'));if(!(rt.margin>=0))rt.margin=3;return{rt}}
function writeRt(rt){for(const id of AIDS())$('rr_'+id).value=rt.rates[id];for(const k of[1,2,3,4,5,6])$('rb_'+k).value=rt.bundle[k];A.dirty=true}
function rtStatus(){const el=$('rtStat');if(!el)return;const{rt,err}=readRt();if(err){el.innerHTML=`<p class="note" style="color:var(--red)">${esc(err)}</p>`;return}
 const w=weakest(rt),bad=w.inc<=0,low=!bad&&w.inc*100<rt.margin;const fp=fullPrice(rt);
 const rows=[1,2,3,4,5,6].map(k=>{const ps=subsets().filter(A=>A.length===k).map(A=>round5(effRate(rt,A)*refFactor(rt)));return`<tr><td>${k}</td><td class="num">${usd(Math.min(...ps))}</td><td class="num">${usd(Math.max(...ps))}</td></tr>`}).join('');
 el.innerHTML=`<div class="ai" style="border-color:${bad?'var(--red)':low?'#d99a00':'var(--teal)'}"><b>${bad?'Rule broken':low?'Rule holds, but one step is very small':'Rule holds'}</b><div class="note">Smallest step: adding ${ANAME[w.add]} to ${w.from.map(x=>ANAME[x]).join(' + ')} changes the price by ${(w.inc*100).toFixed(1)}%.</div>
 <div style="margin-top:6px">Full package at reference: <b>${usd(fp)}</b>/month${rt.target?` · target ${usd(rt.target)} (${fp>=rt.target?'+':'−'}${usd(Math.abs(fp-rt.target))})`:''}</div></div>
 <table class="rng"><thead><tr><th>Areas</th><th class="num">Cheapest</th><th class="num">Most expensive</th></tr></thead><tbody>${rows}</tbody></table>`}
function rtAdmin(){const R=CFG.rt;const n=(id,l,val,x='step="0.01" min="0" inputmode="decimal"')=>`<label>${l}<input id="${id}" type="number" value="${esc(val??'')}" ${x}></label>`;
 const sel=(id,l,opts,cur)=>`<label>${l}<select id="${id}">${opts.map(([k,t])=>`<option value="${k}"${String(cur)===String(k)?' selected':''}>${t}</option>`).join('')}</select></label>`;
 return`<h2 style="margin-top:24px">HR retainer — hourly model (individual areas, and full stack above the last band)</h2><p class="note">Monthly fee = sum of area rates × (1 − bundle discount) × hours × (1 − intensity discount) × (1 − term discount), rounded to $5.</p>
 <h3 class="h3">Area rates (USD per hour)</h3><div class="g2">${AREAS.map(([id])=>n('rr_'+id,ANAME[id],R.rates[id])).join('')}</div>
 <h3 class="h3">Bundle discount (%) by number of areas</h3><div class="g2">${[1,2,3,4,5,6].map(k=>n('rb_'+k,k+' area'+(k>1?'s':''),R.bundle[k])).join('')}</div>
 <h3 class="h3">Intensity discount (%)</h3><div class="g2">${[[20,'Low · 20 h'],[32,'Normal · 32 h'],[80,'Intense · 80 h']].map(([h,l])=>n('rh_'+h,l,R.hours[h])).join('')}</div>
 <h3 class="h3">Contract length discount (%)</h3><div class="g2">${TERMS.map(k=>n('rt_'+k.replace('+','p'),k+' months',R.term[k])).join('')}</div>
 <div class="g2" style="margin-top:12px">${n('r_adv','Advisory rate (USD/hour)',R.adv)}${n('r_tax','Tax on retainer (ABB %)',R.tax)}</div>
 <div class="step" style="margin-top:18px;background:var(--bg);border:1.5px solid var(--teal)"><h2>Balance assistant</h2>
 <p class="note">Rule: adding an area must always raise the price. The assistant checks all 63 combinations live while you type.</p>
 <div class="g2">${n('r_target','Target price, full package (USD/month)',R.target??10000,'step="5" min="0" inputmode="decimal"')}${sel('r_refH','…at intensity',[[20,'Low · 20 h'],[32,'Normal · 32 h'],[80,'Intense · 80 h']],R.refH??32)}${sel('r_refT','…and contract length',TERMS.map(k=>[k,k+' months']),R.refT??'7-12')}${n('r_margin','Minimum increase per added area (%)',R.margin??3,'step="0.5" min="0" max="50" inputmode="decimal"')}</div>
 <div id="rtStat"></div>
 <p class="note" style="margin-top:12px"><b>What may change to reach the target?</b> Tried in this order; rates only move for whatever the discounts can’t cover.</p>
 <div class="g2"><label class="chk"><input type="checkbox" id="lv_b" checked> 1. Bundle discounts</label><label class="chk"><input type="checkbox" id="lv_h" checked> 2. Discount for the chosen intensity</label><label class="chk"><input type="checkbox" id="lv_t"> 3. Discount for the chosen contract length</label><label class="chk"><input type="checkbox" id="lv_r" checked> 4. Area rates (last resort)</label></div>
 <div class="g2">${n('lv_cap','Highest intensity or contract discount allowed (%)',30,'step="1" min="0" max="60" inputmode="decimal"')}</div>
 <div class="row"><button class="btn sm" data-bal="smart">Hit target (discounts first)</button><button class="btn ghost sm" data-bal="fix">Only fix the rule</button></div>
 <p class="note" id="balMsg"></p><p class="note">Suggestions only fill in the fields. Nothing changes for customers until you tap Save.</p></div>`}
function scaleCurve(b,b6){const o={1:0};const cur=+b[6]||0;for(let k=2;k<=6;k++)o[k]=Math.max(0,Math.round((cur>0?(+b[k]||0)*b6/cur:b6*(k-1)/5)*2)/2);return o}
function balance(mode){const{rt,err}=readRt();if(err)return say(err);const m=rt.margin;const steps=[];const before=fullPrice(rt);
 rt.bundle=autoFix(rt,m);
 if(mode==='fix'){writeRt(rt);rtStatus();$('balMsg').textContent='Lowered only the bundle discounts that broke the rule. Full package: '+usd(before)+' → '+usd(fullPrice(rt))+'.';return}
 if(!rt.target)return say('Enter a target price first.');
 const H=rt.refH,T=rt.refT,cap=Math.max(0,parseFloat(v('lv_cap'))||0);const sum=AIDS().reduce((a,id)=>a+rt.rates[id],0);if(!sum)return say('Enter the area rates first.');
 const X=()=>rt.target/(sum*H);const Bm=()=>1-rt.bundle[6]/100,Hm=()=>1-rt.hours[H]/100,Tm=()=>1-rt.term[T]/100;const r2=x=>Math.round(x*2)/2;
 if($('lv_b').checked){const want=(1-X()/(Hm()*Tm()))*100;const old=rt.bundle[6];
  let b6=Math.max(0,want);rt.bundle=autoFix({...rt,bundle:scaleCurve(rt.bundle,b6)},m);
  if(rt.bundle[6]!==old)steps.push('bundle discounts '+[2,3,4,5,6].map(k=>rt.bundle[k]+'%').join(' / ')+' (for 2–6 areas)')}
 if($('lv_h').checked){const want=(1-X()/(Bm()*Tm()))*100;const nv=Math.min(cap,Math.max(0,r2(want)));if(nv!==rt.hours[H]){steps.push('Intensity discount for '+H+' h: '+rt.hours[H]+'% → '+nv+'%');rt.hours[H]=nv}}
 if($('lv_t').checked){const want=(1-X()/(Bm()*Hm()))*100;const nv=Math.min(cap,Math.max(0,r2(want)));if(nv!==rt.term[T]){steps.push('Contract discount for '+T+' months: '+rt.term[T]+'% → '+nv+'%');rt.term[T]=nv}}
 const gap=rt.target/Math.max(1,fullPrice(rt));
 if($('lv_r').checked&&Math.abs(gap-1)>0.01){const f=X()/(Bm()*Hm()*Tm());for(const id of AIDS())rt.rates[id]=Math.max(1,Math.round(rt.rates[id]*f));rt.bundle=autoFix(rt,m);steps.push('area rates '+(f>1?'+':'')+((f-1)*100).toFixed(1)+'% (same proportions, whole dollars)')}
 const fp=fullPrice(rt);writeRt(rt);for(const h of HRS)$('rh_'+h).value=rt.hours[h];for(const k of TERMS)$('rt_'+k.replace('+','p')).value=rt.term[k];rtStatus();
 $('balMsg').textContent=(steps.length?'Changed: '+steps.join('; ')+'. ':'No changes needed. ')+'Full package: '+usd(before)+' → '+usd(fp)+(Math.abs(fp-rt.target)/rt.target>0.01?' (the allowed changes can’t get closer to '+usd(rt.target)+'; allow another option above).':'.')}
const nextRev=c=>{if(!c.snap)return null;const d=new Date(c.snap+'T00:00:00');d.setMonth(d.getMonth()+(+CFG.sm.rev||6));return d.toISOString().slice(0,10)};
const daysTo=x=>Math.round((new Date(x+'T00:00:00')-new Date(new Date().toISOString().slice(0,10)+'T00:00:00'))/864e5);
function clientTab(){const q=A.q.toLowerCase();const list=A.clients.filter(c=>!q||[c.name,c.phone,c.notes].join(' ').toLowerCase().includes(q));
 const due=A.clients.filter(c=>{const r=nextRev(c);return r&&daysTo(r)<=30}).sort((a,b)=>nextRev(a).localeCompare(nextRev(b)));
 let h=`<div class="row" style="margin:0 0 12px"><input type="text" id="cq" placeholder="Search name, number or notes" value="${esc(A.q)}" style="flex:1;min-width:200px"><button class="btn" data-ce="new">+ Add client</button></div>`;
 if(due.length)h+=`<div class="ai" style="border-color:#d99a00;margin-bottom:12px"><b>Headcount reviews due</b>${due.map(c=>{const d=daysTo(nextRev(c));return`<div class="note">${esc(c.name)} · ${c.emp||'?'} employees · ${d<0?'overdue by '+(-d)+' days':'in '+d+' days'} (${esc(nextRev(c))})</div>`}).join('')}<div class="note">Ask for the current headcount, update the client and set a new snapshot date.</div></div>`;
 h+=`<p class="note">${A.clients.length} clients · ${A.clients.filter(c=>c.loyal).length} with loyalty discount. Loyalty clients get the discount automatically when they enter their WhatsApp number.</p>`;
 if(A.cedit==='new')h+=clientForm({});
 if(!list.length&&A.cedit!=='new')h+=`<p class="empty">${A.clients.length?'No client matches that search.':'No clients yet. Add your first one.'}</p>`;
 for(const c of list){h+=`<div class="arow" style="grid-template-columns:minmax(0,1fr) auto"><div><b>${esc(c.name||'—')}${c.loyal?'<span class="badge">Loyalty</span>':''}</b><span class="m">${esc(c.phone||'')}${c.emp?' · '+esc(c.emp)+' employees':''}${nextRev(c)?' · review '+esc(nextRev(c)):''}${c.quote?' · '+esc(c.quote):''}${c.notes?' · '+esc(String(c.notes).slice(0,70)):''}</span></div><button class="btn ghost sm" data-ce="${esc(c.id)}">Edit</button></div>`;
  if(A.cedit===c.id)h+=clientForm(c)}
 return h}
function clientForm(c){return`<div class="form"><div class="g2"><label>Name<input id="kN" type="text" value="${esc(c.name||'')}"></label><label>WhatsApp number<input id="kP" type="tel" value="${esc(c.phone||'')}" placeholder="+599 7XX XXXX"></label><label>Latest quote number<input id="kQ" type="text" value="${esc(c.quote||'')}" placeholder="SQ-…"></label></div>
 <div class="g2"><label>Employees at signing / last review<input id="kE" type="number" min="1" step="1" inputmode="numeric" value="${esc(c.emp||'')}"></label><label>Snapshot date<input id="kD" type="date" value="${esc(c.snap||'')}"></label><label>Next review<input type="text" disabled value="${esc(nextRev(c)||'set a snapshot date')}"></label></div>
 <label>Notes (jobs done, equipment, address)<textarea id="kT">${esc(c.notes||'')}</textarea></label>
 <label class="chk"><input type="checkbox" id="kL"${c.loyal?' checked':''}> Loyalty / friends & family discount</label>
 <div class="row"><button class="btn" data-cs="${esc(c.id||'')}">Save</button><button class="btn ghost" data-cancel="1">Cancel</button>${c.id?`<button class="btn red" data-cd="${esc(c.id)}">${A.conf===c.id?'Tap again to delete':'Delete'}</button>`:''}</div></div>`}
const slug=s=>(s.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,40)||'item')+'-'+Math.random().toString(36).slice(2,6);
async function saveProduct(id){const ne=v('fNe');if(!ne)return say('Give it an English name first.');const price=parseFloat(v('fP'));if(!(price>=0))return say('Enter a price.');
 const old=byId(id);const nid=id||slug(ne);
 const doc={n:{en:ne,nl:v('fNn'),pap:v('fNp')},d:{en:v('fDe'),nl:v('fDn'),pap:v('fDp')},c:v('fC'),p:price,o:parseFloat(v('fO'))||null,so:$('fS').checked,acc:$('fAcc').checked,sug:[...document.querySelectorAll('[data-sugp]:checked')].map(x=>x.value),img:old?.img||null,imgData:A.img||old?.imgData||null,ord:old?.ord??Date.now()};
 if(dbEmpty&&!id){/* first edit on an empty catalogue: keep the built-ins */}
 try{say('Saving…');await db.doc('products/'+nid).set(doc);A.edit=null;A.img=null;A.dirty=false;say('Saved “'+ne+'”.');renderAdmin(true)}catch(e){say('Could not save: '+(e.code||'error'))}}
async function saveCfg(){const n={};for(const k of['basic','standard','pro','extra','diag','disc','valid','qdMin','qdPct']){const x=parseFloat(v('c_'+k));if(!(x>=0))return say('Check the value for '+k+'.');n[k]=x}
 const rr=readRt();if(rr.err)return say(rr.err);const w=weakest(rr.rt);if(w.inc<=0){$('balMsg').textContent='Not saved: adding '+ANAME[w.add]+' would not raise the price. Tap “Auto-fix discounts”, then save.';return say('Not saved — the retainer rule is broken. See the balance assistant.')}n.rt=rr.rt;const ss=readSm();if(ss.err)return say(ss.err);const sc=smChecks(ss.sm,rr.rt);if(sc.P.length){$('smMsg').textContent='Not saved: '+sc.P[0];return say('Not saved — the small business model breaks a rule. See its check.')}n.sm=ss.sm;
 n.co={consultant:v('co_consultant'),kvk:v('co_kvk'),email:v('co_email'),bank:v('co_bank'),notice:parseInt(v('co_notice'),10)||14,payDay:Math.min(31,Math.max(1,parseInt(v('co_payDay'),10)||20)),advDays:parseInt(v('co_advDays'),10)||10};
 n.wa=v('c_wa').replace(/\D/g,'');if(n.wa.length<10)return say('Enter the WhatsApp number with 599.');
 try{say('Saving…');await db.doc('config/main').set(n);A.dirty=false;say('Prices and settings saved. Customers see them right away.')}catch(e){say('Could not save: '+(e.code||'error'))}}
async function saveClient(id){const name=v('kN');if(!name)return say('Give the client a name.');const phone=v('kP');const loyal=$('kL').checked;
 let hash=null;if(phone){try{hash=await hashPhone(phone)}catch(e){}if(!hash)return say('That WhatsApp number looks incomplete.')}
 if(loyal&&!hash)return say('Loyalty needs a WhatsApp number.');
 const old=A.clients.find(c=>c.id===id);const cid=id||slug(name);
 try{say('Saving…');
  if(old?.hash&&old.loyal&&(old.hash!==hash||!loyal))await db.doc('loyal/'+old.hash).delete();
  if(loyal&&hash)await db.doc('loyal/'+hash).set({on:true});
  await db.doc('clients/'+cid).set({emp:parseInt(v('kE'),10)||null,snap:v('kD')||null,name,phone,quote:v('kQ'),notes:v('kT'),loyal,hash,added:old?.added||new Date().toISOString().slice(0,10)});
  A.cedit=null;A.dirty=false;say('Saved '+name+'.');renderAdmin(true)}catch(e){say('Could not save: '+(e.code||'error'))}}
async function delClient(id){const c=A.clients.find(x=>x.id===id);try{if(c?.hash&&c.loyal)await db.doc('loyal/'+c.hash).delete();await db.doc('clients/'+id).delete();A.cedit=null;A.conf=null;A.dirty=false;say('Client deleted.');renderAdmin(true)}catch(e){say('Could not delete: '+(e.code||'error'))}}
async function delProduct(id){try{await db.doc('products/'+id).delete();A.edit=null;A.conf=null;A.dirty=false;say('Deleted.');renderAdmin(true)}catch(e){say('Could not delete: '+(e.code||'error'))}}
$('admin').addEventListener('input',e=>{if(/^(rr_|rb_|rh_|rt_|r_|sm_)/.test(e.target.id)){A.dirty=true;rtStatus();return smStatus()}if(e.target.id==='cq'){A.q=e.target.value;const pos=e.target.selectionStart;renderAdmin(true);const n=$('cq');n.focus();try{n.setSelectionRange(pos,pos)}catch(x){}return}A.dirty=true});
$('admin').addEventListener('change',async e=>{if(/^(r_ref|sm_tH)/.test(e.target.id)){A.dirty=true;rtStatus();return smStatus()}if(e.target.id!=='fI'||!e.target.files[0])return;A.dirty=true;
 try{const bmp=await createImageBitmap(e.target.files[0]);const s=Math.min(bmp.width,bmp.height);const c=document.createElement('canvas');c.width=c.height=240;
  c.getContext('2d').drawImage(bmp,(bmp.width-s)/2,(bmp.height-s)/2,s,s,0,0,240,240);A.img=c.toDataURL('image/jpeg',.78);$('fPrev').src=A.img}catch(x){say('That photo could not be read.')}});
$('admin').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.at){A.tab=d.at;A.edit=A.cedit=A.kedit=null;A.dirty=false;A.msg='';return renderAdmin(true)}
 if(d.pe!==undefined){A.edit=d.pe;A.img=null;A.conf=null;A.dirty=false;return renderAdmin(true)}
 if(d.ce!==undefined){A.cedit=d.ce;A.conf=null;A.dirty=false;return renderAdmin(true)}
 if(d.cancel){A.edit=A.cedit=A.kedit=null;A.img=null;A.dirty=false;return renderAdmin(true)}
 if(d.ps!==undefined)return saveProduct(d.ps);
 if(d.cs!==undefined)return saveClient(d.cs);
 if(d.pd){if(A.conf!==d.pd){A.conf=d.pd;b.textContent='Tap again to delete';return}return delProduct(d.pd)}
 if(d.cd){if(A.conf!==d.cd){A.conf=d.cd;b.textContent='Tap again to delete';return}return delClient(d.cd)}
 if(b.id==='cSave')return saveCfg();
 if(d.bal)return balance(d.bal);
 if(d.sm)return smBalance(d.sm)});

// categories
function catTab(){let h=`<p class="note">Every item sits in a subcategory under 1. Products or 2. Services. Customers pick the main category first, then the subcategory.</p><div class="row" style="margin:0 0 12px"><button class="btn" data-ke="new">+ Add subcategory</button></div>`;
 if(A.kedit==='new')h+=catForm({id:'',main:'products',n:{},inst:false});
 for(const[mk,mv]of Object.entries(MAINS)){const list=CATS.filter(c=>c.main===mk);h+=`<h2 style="font-size:20px;margin:20px 0 8px">${esc(mv.en)}</h2>`;
  list.forEach((c,i)=>{const n=P.filter(p=>p.c===c.id).length;
   h+=`<div class="arow" style="grid-template-columns:minmax(0,1fr) auto"><div><b>${esc(cn(c))}${c.inst?'<span class="badge">Installation offered</span>':''}</b><span class="m">${c.id==='tech'?'Service tiers':n+' item'+(n===1?'':'s')} · ${esc(c.n.nl||'')} · ${esc(c.n.pap||'')}</span></div><div class="row" style="margin:0;gap:6px"><button class="btn ghost sm" data-kmove="${esc(c.id)}" data-dir="-1" aria-label="Move up"${i?'':' disabled'}>↑</button><button class="btn ghost sm" data-kmove="${esc(c.id)}" data-dir="1" aria-label="Move down"${i<list.length-1?'':' disabled'}>↓</button><button class="btn ghost sm" data-ke="${esc(c.id)}">Edit</button></div></div>`;
   if(A.kedit===c.id)h+=catForm(c)})}
 return h}
function catForm(c){const f=(id,l,val)=>`<label>${l}<input id="${id}" type="text" value="${esc(val??'')}"></label>`;const n=P.filter(p=>p.c===c.id).length;
 return`<div class="form"><div class="g2">${f('gNe','Name (English)',c.n.en)}${f('gNn','Name (Nederlands)',c.n.nl)}${f('gNp','Name (Papiamentu)',c.n.pap)}</div>
 <div class="g2"><label>Main category<select id="gM"${c.id==='tech'?' disabled':''}>${Object.entries(MAINS).map(([k,v])=>`<option value="${k}"${c.main===k?' selected':''}>${esc(v.en)}</option>`).join('')}</select></label><label class="chk"><input type="checkbox" id="gI"${c.inst?' checked':''}> Offer installation for items here</label></div>
 <div class="row"><button class="btn" data-ks="${esc(c.id)}">Save</button><button class="btn ghost" data-cancel="1">Cancel</button>${c.id&&c.id!=='tech'?(n?`<span class="note">Move its ${n} item${n===1?'':'s'} before deleting.</span>`:`<button class="btn red" data-kd="${esc(c.id)}">${A.conf===c.id?'Tap again to delete':'Delete'}</button>`):''}</div></div>`}
async function saveCats(list,okMsg){try{say('Saving…');await db.doc('config/cats').set({list:list.map(c=>({id:c.id,main:c.main,inst:!!c.inst,n:c.n}))});CATS=list;A.kedit=null;A.conf=null;A.dirty=false;say(okMsg);renderAdmin(true);render()}catch(e){say('Could not save: '+(e.code||'error'))}}
$('admin').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.ke!==undefined){A.kedit=d.ke;A.conf=null;A.dirty=false;return renderAdmin(true)}
 if(d.ks!==undefined){const ne=v('gNe');if(!ne)return say('Give the subcategory an English name.');
  const list=CATS.map(c=>({...c}));const old=list.find(c=>c.id===d.ks);
  const item={id:old?old.id:slug(ne),main:old?.id==='tech'?'services':v('gM'),inst:$('gI').checked,n:{en:ne,nl:v('gNn'),pap:v('gNp')}};
  if(old)Object.assign(old,item);else list.push(item);return saveCats(list,'Saved “'+ne+'”.')}
 if(d.kd){if(A.conf!==d.kd){A.conf=d.kd;b.textContent='Tap again to delete';return}return saveCats(CATS.filter(c=>c.id!==d.kd),'Subcategory deleted.')}
 if(d.kmove){const list=CATS.map(c=>({...c}));const c=list.find(x=>x.id===d.kmove);const same=list.filter(x=>x.main===c.main);const j=same.indexOf(c)+(+d.dir);if(j<0||j>=same.length)return;
  const other=same[j];const ia=list.indexOf(c),ib=list.indexOf(other);[list[ia],list[ib]]=[list[ib],list[ia]];return saveCats(list,'Order saved.')}});

// ---- small-business (headcount band) model ----
const intensityName=h=>({20:'Low',32:'Normal',80:'Intense'})[h];
function smAdmin(){const M=CFG.sm;const n=(id,l,val,x='step="0.01" min="0" inputmode="decimal"')=>`<label>${l}<input id="${id}" type="number" value="${esc(val??'')}" ${x}></label>`;
 return`<h2 style="margin-top:24px">HR retainer — full stack for small businesses (by headcount)</h2>
 <p class="note">Full stack only (all six areas). Monthly fee = (base fee for the chosen intensity + band price) × (1 − contract discount), rounded to $5. Band price = band ceiling × rate per employee, so a client is billed as if at the top of their band. Above the last band, and for clients who choose individual areas, the hourly model further down applies.</p>
 <h3 class="h3">Base fee by intensity (USD/month)</h3><div class="g2">${[[20,'Low'],[32,'Normal'],[80,'Intense']].map(([h,l])=>n('sm_base_'+h,l,M.base[h])).join('')}</div><div class="g2">${n('sm_rev','Headcount review every (months)',M.rev,'step="1" min="1"')}</div>
 <h3 class="h3">Bands</h3>${M.bands.map((b,i)=>`<div class="g2">${n('sm_bmax_'+i,'Band '+(i+1)+': up to (employees)',b.max,'step="1" min="1"')}${n('sm_brate_'+i,'Rate per employee (USD/month)',b.rate)}</div>`).join('')}
 <p class="note">Contract length discounts are shared with the hourly model below.</p>
 <div class="step" style="margin-top:14px;background:var(--bg);border:1.5px solid var(--teal)"><h2>Small business check</h2><div id="smStat"></div>
 <p class="note" style="margin-top:10px"><b>Target:</b> full stack for a number of employees and intensity, at the contract length chosen in the balance assistant below.</p>
 <div class="g2">${n('sm_tEmp','Employees',15,'step="1" min="1"')}<label>Intensity<select id="sm_tH"><option value="20">Low</option><option value="32" selected>Normal</option><option value="80">Intense</option></select></label>${n('sm_tPrice','Target price (USD/month)',3000,'step="5" min="0"')}</div>
 <div class="row"><button class="btn sm" data-sm="rate">Hit target: adjust that band’s rate</button><button class="btn ghost sm" data-sm="base">Hit target: adjust that intensity’s base fee</button><button class="btn ghost sm" data-sm="step">Fix the step above the last band</button></div><p class="note" id="smMsg"></p></div>`}
function readSm(){const M={bands:[],base:{}};for(const h of HRS){const x=parseFloat(v('sm_base_'+h));if(!(x>=0))return{err:'Check the base fees.'};M.base[h]=x}M.rev=parseInt(v('sm_rev'),10);if(!(M.rev>=1))return{err:'Check the review period.'};
 for(let i=0;i<CFG.sm.bands.length;i++){const mx=parseInt(v('sm_bmax_'+i),10),r=parseFloat(v('sm_brate_'+i));if(!(mx>=1)||!(r>=0))return{err:'Check band '+(i+1)+'.'};M.bands.push({max:mx,rate:r})}
 return{sm:M}}
function hourlyRaw(R,A,h){const sum=A.reduce((x,id)=>x+(+R.rates[id]||0),0);return round5(sum*(1-(+R.bundle[A.length]||0)/100)*h*(1-(+R.hours[h]||0)/100))}
function smChecks(M,R){const P=[],W=[];const bt=M.bands.map(b=>b.max*b.rate);
 for(let i=1;i<M.bands.length;i++){if(M.bands[i].max<=M.bands[i-1].max)P.push('Band '+(i+1)+' must cover more employees than band '+i+'.');if(bt[i]<=bt[i-1])P.push('Band '+(i+1)+' ('+usd(bt[i])+') must cost more than band '+i+' ('+usd(bt[i-1])+').')}
 if(!(M.base[20]<M.base[32]&&M.base[32]<M.base[80]))P.push('Base fees must go up: Low < Normal < Intense.');
 const C={...CFG,sm:M,rt:R};const top=M.bands[M.bands.length-1].max;let worst=null;
 const all=AIDS();for(const A of[all])for(const h of HRS){const a=smPrice(h,'0-6',top,C),b=hourlyRaw(R,A,h);const r=a>0?b/a:9;if(!worst||r<worst.r)worst={r,A,h,a,b}}
 if(worst.r<=1)P.push('Above '+top+' employees the full stack gets cheaper: at '+intensityName(worst.h)+' it costs '+usd(worst.a)+' at '+top+' employees but '+usd(worst.b)+' above it. Tap “Fix the step”.');

 return{P,W,bt,worst}}
function smStatus(){const el=$('smStat');if(!el)return;const a=readSm(),b=readRt();if(a.err||b.err){el.innerHTML=`<p class="note" style="color:var(--red)">${esc(a.err||b.err)}</p>`;return}
 const M=a.sm,R=b.rt,{P,W,bt}=smChecks(M,R);const C={...CFG,sm:M,rt:R};const T=R.refT||'7-12';const all=AIDS();const td=1-(+R.term[T]||0)/100;
 const rows=M.bands.map((bd,i)=>{const lo=i?M.bands[i-1].max+1:1;return`<tr><td>${lo}–${bd.max}</td><td class="num">${usd(bt[i])}</td>${HRS.map(h=>`<td class="num">${usd(smPrice(h,T,bd.max,C))}</td>`).join('')}</tr>`}).join('');
 const top=M.bands[M.bands.length-1].max;const hourlyFull=round5(hourlyRaw(R,all,32)*td);const lastFull=smPrice(32,T,top,C);const jump=hourlyFull/lastFull-1;
 el.innerHTML=`<div class="ai" style="border-color:${P.length?'var(--red)':W.length?'#d99a00':'var(--teal)'}"><b>${P.length?'Rule broken':W.length?'Works, with a note':'Rule holds'}</b>${[...P,...W].map(x=>`<div class="note">${esc(x)}</div>`).join('')}${P.length||W.length?'':'<div class="note">Bands rise, intensity rises, and the full stack above the last band never costs less than at the last band.</div>'}</div>
 <div class="scroll"><table class="rng"><thead><tr><th>Employees</th><th class="num">Band price</th><th class="num">Low</th><th class="num">Normal</th><th class="num">Intense</th></tr></thead><tbody>${rows}<tr><td>${top+1}+ (hourly)</td><td class="num">—</td>${HRS.map(h=>`<td class="num">${usd(round5(hourlyRaw(R,all,h)*td))}</td>`).join('')}</tr></tbody></table></div><p class="note">For comparison, one area on the hourly model (Governance, Normal): ${usd(round5(hourlyRaw(R,['governance'],32)*td))}/month.</p>
 <p class="note">Full stack per month, ${esc(T)} months, base fee included. Step from ${top} to ${top+1} employees (Normal): ${usd(lastFull)} → ${usd(hourlyFull)} (${jump>=0?'+':''}${(jump*100).toFixed(0)}%).${jump>0.5?' That’s a big jump: consider raising the last band or lowering the hourly model.':''}</p>`}
function smBalance(mode){const a=readSm(),b=readRt();if(a.err||b.err)return say(a.err||b.err);const M=a.sm,R=b.rt;const T=R.refT||'7-12';const msg=$('smMsg');
 if(mode==='step'){if(smChecks(M,R).worst.r>1){msg.textContent='Already fine: above the last band the hourly model is never cheaper.';return}
  const ok=()=>smChecks(M,R).worst.r>1.03;const steps=new Set();
  for(let i=0;i<10&&!ok();i++){for(let k=2;k<=6;k++)R.bundle[k]=Math.max(0,Math.round(R.bundle[k]*0.9*2)/2);steps.add('bundle discounts lowered')}
  for(let i=0;i<10&&!ok();i++){for(const h of HRS)R.hours[h]=Math.max(0,Math.round(R.hours[h]*0.9*2)/2);steps.add('intensity discounts lowered')}
  let f=1;while(!ok()&&f<5){f*=1.02;for(const id of AIDS())R.rates[id]=Math.round(R.rates[id]*1.02*100)/100}if(f>1){for(const id of AIDS())R.rates[id]=Math.ceil(R.rates[id]);steps.add('hourly area rates +'+((f-1)*100).toFixed(0)+'%')}
  writeRt(R);for(const h of HRS)$('rh_'+h).value=R.hours[h];rtStatus();smStatus();msg.textContent=steps.size?'Changed in the hourly model: '+[...steps].join(', ')+'. Check the tables, then Save.':'Nothing to change.';return}
 const emp=parseInt(v('sm_tEmp'),10),tp=parseFloat(v('sm_tPrice'));const bi=M.bands.findIndex(x=>emp<=x.max);if(!(emp>0)||!(tp>0)){msg.textContent='Enter employees and a target price.';return}
 if(bi<0){msg.textContent='That headcount is above the last band, so the hourly model applies. Use the balance assistant below.';return}
 const bd=M.bands[bi];const ws=1;const H=+v('sm_tH')||32;const inner=tp/(1-(+R.term[T]||0)/100);
 if(mode==='rate'){const r=Math.round(((inner-M.base[H])/(bd.max*ws))*100)/100;if(!(r>0)){msg.textContent='The base fee alone already exceeds that target. Lower the base fee instead.';return}
  $('sm_brate_'+bi).value=r;const lo=bi?M.bands[bi-1].max*M.bands[bi-1].rate:0,hi=bi<M.bands.length-1?M.bands[bi+1].max*M.bands[bi+1].rate:Infinity;
  msg.textContent='Band '+(bi+1)+' rate set to '+usd(r)+' per employee (band price '+usd(bd.max*r)+').'+(bd.max*r<=lo||bd.max*r>=hi?' This breaks the band order: adjust the neighbouring band too.':'')}
 if(mode==='base'){const bs=Math.round(inner-bd.max*bd.rate*ws);if(bs<0){msg.textContent='Even with no base fee the price is above the target. Lower the band rate instead.';return}$('sm_base_'+H).value=bs;msg.textContent=intensityName(H)+' base fee set to '+usd(bs)+'. This changes the '+intensityName(H)+' price for every client size.'}
 A.dirty=true;smStatus()}

function coAdmin(){const C=CFG.co;const tx=(id,l,val)=>`<label>${l}<input id="${id}" type="text" value="${esc(val??'')}"></label>`;const nm=(id,l,val)=>`<label>${l}<input id="${id}" type="number" step="1" min="0" value="${esc(val??'')}"></label>`;
 return`<h2 style="margin-top:24px">Agreement terms (printed with retainer quotes)</h2><p class="note">When a quote includes a retainer, the PDF gets extra pages with the concept agreement: purpose, RODVA(O) scope with outcomes, duration, fee, reporting, termination and terms. These details fill it in.</p>
 <div class="g2">${tx('co_consultant','Consultant name',C.consultant)}${tx('co_kvk','KvK number',C.kvk)}${tx('co_email','Email',C.email)}${tx('co_bank','Bank details (footer; use | for a new line)',C.bank)}</div>
 <div class="g2">${nm('co_notice','Notice period (days)',C.notice)}${nm('co_payDay','Retainer paid by day of month',C.payDay)}${nm('co_advDays','Advisory invoices paid within (business days)',C.advDays)}</div>
 <p class="note">The advisory rate in the agreement is the “Advisory rate” in the hourly model above (now ${usd(+CFG.rt.adv)}).</p>`}


// ---- announcement shown in customers' Updates ----
function newsTab(){const N=NEWS||{};const f=(id,l,val)=>`<label>${l}<textarea id="${id}" rows="3">${esc(val||'')}</textarea></label>`;
 return`<div class="form"><p class="note" style="margin:0">Customers see this under Updates (the bell) the next time they open the app, once per new message. Product changes (new, back in stock, price drops) are announced automatically.</p>
 ${f('nwEn','Message (English)',N.en)}${f('nwNl','Message (Nederlands)',N.nl)}${f('nwPap','Message (Papiamentu)',N.pap)}
 <div class="row"><button class="btn" id="nwSave">Publish to customers</button>${N.on?'<button class="btn ghost" id="nwOff">Take it down</button>':''}</div>
 <p class="note">${N.on?'Live since '+esc(new Date(N.id).toLocaleString()):'No announcement is live.'}</p></div>`}
$('admin').addEventListener('click',async e=>{const b=e.target.closest('button');if(!b)return;
 if(b.id==='nwSave'){const en=v('nwEn');if(!en)return say('Write the English message first.');
  try{say('Saving…');await db.doc('config/news').set({id:Date.now(),on:true,en,nl:v('nwNl'),pap:v('nwPap')});say('Announcement is live.');renderAdmin(true)}catch(x){say('Could not save: '+(x.code||'error'))}}
 if(b.id==='nwOff'){try{await db.doc('config/news').set({...(NEWS||{}),on:false});say('Announcement taken down.');renderAdmin(true)}catch(x){say('Could not save: '+(x.code||'error'))}}});
// the admin script loads after the first snapshots, so show the button now
$('admBtn').hidden=false;if(location.hash==='#admin')openAdmin(true);

/* ---------- quotes inbox ---------- */
function quoteTab(){const L=A.quotes.filter(q=>A.qf==='all'||(A.qf==='new'?q.st!=='done':q.st==='done'));
 let h=`<div class="row" style="margin:0 0 12px">${[['new','To handle'],['done','Handled'],['all','All']].map(([k,l])=>`<button class="chip" data-qf="${k}" aria-pressed="${A.qf===k}">${l}</button>`).join('')}
  ${'Notification' in window&&Notification.permission==='default'?'<button class="btn ghost sm" data-qnot="1">Alert me about new quotes</button>':''}</div>
  <p class="note">Every quote a customer downloads or sends on WhatsApp lands here, from guests and from account holders.</p>`;
 if(!L.length)return h+`<p class="empty">${A.quotes.length?'Nothing in this list.':'No quotes yet. They appear here as soon as a customer downloads or sends one.'}</p>`;
 return h+L.map(q=>{const dt=q.ts&&q.ts.toDate?q.ts.toDate():null;const ph=String(q.phone||'').replace(/\D/g,'');
  const lt=late(q);return`<div class="card qcard${q.st==='done'?' done':''}${lt?' late':''}">${lt?`<div class="lateb">Waiting ${lt} days, follow up</div>`:''}<div class="qh"><div><b>${esc(q.name||'—')}</b>${q.org?` · ${esc(q.org)}${q.pos?' ('+esc(q.pos)+')':''}`:''}
   <div class="note">${esc(q.qno||'')} · ${dt?esc(dt.toLocaleString()):''} · ${q.via==='pdf'?'downloaded PDF':'sent on WhatsApp'} · ${q.uid?'account'+(q.email?' '+esc(q.email):''):'guest'} · ${esc(String(q.lang||'en').toUpperCase())}</div></div>
   <div class="qt">${q.total?esc(usd(q.total)):''}${q.total&&q.monthly?'<br>':''}${q.monthly?esc(usd(q.monthly))+'<small> /month</small>':''}</div></div>
   <ul class="ql">${(q.lines||[]).map(l=>`<li><span>${esc(l.t)}</span><span>${esc(usd(l.v))}${l.m?' /mo':''}</span></li>`).join('')}</ul>
   ${q.prob?`<p class="note" style="font-style:italic">“${esc(q.prob)}”</p>`:''}
   <div class="row" style="margin:8px 0 0">${ph?`<a class="btn sm" href="https://wa.me/${ph}${lt?'?text='+encodeURIComponent(followMsg(q)):''}" target="_blank" rel="noopener">${lt?'Send follow-up':'WhatsApp '+esc(q.phone)}</a>`:''}
    <button class="btn ghost sm" data-qpdf="${esc(q.id)}">View PDF</button><button class="btn ghost sm" data-qst="${esc(q.id)}">${q.st==='done'?'Mark as to handle':'Mark as handled'}</button>
    <button class="btn ghost sm" data-qdel="${esc(q.id)}">${A.qdel===q.id?'Tap again to delete':'Delete'}</button></div></div>`}).join('')}
$('admin').addEventListener('click',async e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.qf){A.qf=d.qf;return renderAdmin(true)}
 if(d.qpdf){const q=A.quotes.find(x=>x.id===d.qpdf);if(q)openPreview(asQ(q),{});return}
 if(d.qnot){Notification.requestPermission().then(()=>renderAdmin(true));return}
 if(d.qout){await window.SS_AUTH.signOut();location.href='./';return}
 if(d.qst){const q=A.quotes.find(x=>x.id===d.qst);if(!q)return;try{await db.doc('quotes/'+q.id).update({st:q.st==='done'?'new':'done'})}catch(x){say('Could not update: '+(x.code||'error'))}return}
 if(d.qdel){if(A.qdel!==d.qdel){A.qdel=d.qdel;return renderAdmin(true)}A.qdel=null;try{await db.doc('quotes/'+d.qdel).delete();say('Quote deleted.')}catch(x){say('Could not delete: '+(x.code||'error'))}}});

$('admin').addEventListener('click',async e=>{const b=e.target.closest('[data-seed]');if(!b)return;b.disabled=true;say('Copying…');
 try{const r=await fetch('seed.json',{cache:'no-store'});const j=await r.json();const batch=db.batch();
  for(const[id,d]of Object.entries(j.products||{}))batch.set(db.doc('products/'+id),d);
  const cur=await db.doc('config/main').get();if(!cur.exists&&j.config&&j.config.main)batch.set(db.doc('config/main'),j.config.main);
  await batch.commit();say('Copied '+Object.keys(j.products||{}).length+' products'+(!cur.exists?' and your prices':'')+'.')}
 catch(x){b.disabled=false;say('Could not copy: '+(x.code||x.message||'error'))}});

/* ---------- customers: accounts + guests who sent quotes ---------- */
function custTab(){const M=new Map();const ms=q=>q.ts&&q.ts.toDate?q.ts.toDate().getTime():0;
 for(const u of A.users||[]){const p=u.prof||{};M.set('u:'+u.id,{name:p.name||'',phone:p.phone||'',email:u.email||'',org:p.kind===1?p.org||'':'',emp:p.kind===1?p.emp||'':'',acc:true,n:0,last:0,lastQ:null})}
 for(const q of A.quotes){const k=q.uid?'u:'+q.uid:'g:'+String(q.phone||'').replace(/\D/g,'');let c=M.get(k);
  if(!c){c={name:q.name||'',phone:q.phone||'',email:q.email||'',org:q.org||'',emp:'',acc:!!q.uid,n:0,last:0,lastQ:null};M.set(k,c)}
  c.n++;if(ms(q)>=c.last){c.last=ms(q);c.lastQ=q;if(!c.name)c.name=q.name||'';if(!c.phone)c.phone=q.phone||''}}
 const L=[...M.values()].sort((x,y)=>y.last-x.last);const nAcc=L.filter(c=>c.acc).length;
 let h=`<p class="note">${nAcc} with an account · ${L.length-nAcc} guests who sent a quote. Guests appear here once they download or send a quote.</p>`;
 if(!L.length)return h+'<p class="empty">No customers yet.</p>';
 return h+L.map(c=>{const ph=String(c.phone||'').replace(/\D/g,'');return`<div class="qcard"><div class="qh"><div><b>${esc(c.name||'(no name yet)')}</b>${c.org?' · '+esc(c.org)+(c.emp?' ('+esc(c.emp)+' employees)':''):''}
  <div class="note">${c.acc?'Account'+(c.email?' · '+esc(c.email):''):'Guest'}${c.phone?' · '+esc(c.phone):''}</div>
  <div class="note">${c.n?c.n+' quote'+(c.n>1?'s':'')+' · last '+esc(new Date(c.last).toLocaleDateString()):'No quotes yet'}</div></div>
  <div class="qt">${c.lastQ?esc(usd(c.lastQ.total||c.lastQ.monthly||0)):''}</div></div>
  <div class="row" style="margin:8px 0 0">${ph?`<a class="btn sm" href="https://wa.me/${ph}" target="_blank" rel="noopener">WhatsApp</a>`:''}${c.lastQ?`<button class="btn ghost sm" data-qpdf="${esc(c.lastQ.id)}">View last quote</button>`:''}</div></div>`}).join('')}

/* ---------- follow-up reminders ---------- */
function late(q){if(q.st==='done')return 0;const t=q.ts&&q.ts.toDate?q.ts.toDate().getTime():0;if(!t)return 0;const d=Math.floor((Date.now()-t)/864e5);return d>=2?d:0}
function followMsg(q){const first=String(q.name||'').trim().split(/\s+/)[0]||'';const amt=q.total?usd(q.total):q.monthly?usd(q.monthly)+' / month':'';
 return{nl:`Hoi ${first}, met Sabino Solutions. We sturen even een berichtje over je offerte ${q.qno}${amt?' ('+amt+')':''}. Heb je nog vragen, of zullen we een afspraak plannen?`,
  pap:`Halo ${first}, aki ta Sabino Solutions. Nos ta manda un mensahe tokante bo oferta ${q.qno}${amt?' ('+amt+')':''}. Bo tin pregunta, òf nos ta plania un sita?`}[q.lang]||
  `Hi ${first}, this is Sabino Solutions about your quote ${q.qno}${amt?' ('+amt+')':''}. Do you have any questions, or shall we plan the work?`}
