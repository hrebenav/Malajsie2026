(()=>{
const $=s=>document.querySelector(s),WD=['ne','po','út','st','čt','pá','so'];
const load=(k,d)=>{try{return JSON.parse(localStorage.getItem('my26-'+k))||d}catch(e){return d}};
const save=(k,v)=>{try{localStorage.setItem('my26-'+k,JSON.stringify(v))}catch(e){}};
let added=load('added',{}),done=load('done',{});
const links=a=>(a||[]).map(([t,u],i)=>`<a class="btn ${i?'':'pri'}" href="${u}" target="_blank" rel="noopener">${t}</a>`).join('');
const dt=s=>new Date(s+'T12:00:00Z'),nice=s=>{const d=dt(s);return `${WD[d.getUTCDay()]} ${d.getUTCDate()}. ${d.getUTCMonth()+1}.`};

// Dnešek podle Prahy do odletu, potom podle Malajsie. ?den=2026-12-30 slouží k vyzkoušení.
const inTz=z=>new Intl.DateTimeFormat('en-CA',{timeZone:z,year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
const test=new URLSearchParams(location.search).get('den'),prg=inTz('Europe/Prague');
const today=/^\d{4}-\d\d-\d\d$/.test(test||'')?test:prg<='2026-12-25'?prg:inTz('Asia/Kuala_Lumpur');
const cur=DAYS.find(x=>x.d===today);

function now(){
  const left=Math.round((dt(DAYS[0].d)-dt(today))/864e5);let h;
  if(cur){h=`<small>Dnes, ${nice(cur.d)}</small><p class="big">${cur.t}</p><p>${cur.s}</p>${cur.n?`<p class="muted">Spíte: ${cur.n}</p>`:''}${cur.w?`<p class="warn">${cur.w}</p>`:''}<div class="acts"><a class="btn pri" href="#${cur.d}">Celý den</a></div>`}
  else if(left>0){const w=left===1?'Zítra letíte':left<5?`Za ${left} dny letíte`:`Za ${left} dní letíte`;
    h=`<p class="big">${w}</p><p>Pátek 25. 12., 10:30 z Prahy</p>${done.mdac?'':'<p class="warn"><b>Od 23. 12. vyplňte kartu MDAC.</b> Bez ní vás do Malajsie nemusí pustit. <a href="#rada-mdac">Jak na to</a></p>'}`}
  else h='<p class="big">Už jste doma</p><p>Program zůstává níže na památku.</p>';
  $('#now').innerHTML=`<div class="now">${h}</div>`;
}
function days(){
  const open=new Set([...document.querySelectorAll('.day[open]')].map(e=>e.id));if(cur&&!open.size)open.add(cur.d);
  let h='',b='';
  for(const x of DAYS){const B=BLOCKS[x.b];
    if(x.b!==b){b=x.b;h+=`<div class="block" id="b-${b}" style="--c:${B.c}"><h2>${B.t}</h2>${B.w?`<span>${B.w}</span>`:''}</div>`}
    const d=dt(x.d),mine=TIPS.filter(t=>added[t.id]===x.d);
    h+=`<details class="day${x===cur?' today':''}" id="${x.d}" style="--c:${B.c}"${open.has(x.d)?' open':''}><summary><span class="date"><b>${d.getUTCDate()}</b>${WD[d.getUTCDay()]}</span><span><h3>${x.t}</h3><small>${x.s}${mine.length?`, tipy: ${mine.length}`:''}</small></span></summary>
    <div class="in"><ul>${x.li.map(l=>`<li>${l}</li>`).join('')}</ul>${x.w?`<p class="warn">${x.w}</p>`:''}
    ${mine.map(t=>`<div class="added"><a href="${gm(t.q)}" target="_blank" rel="noopener">${t.t}</a><button data-rm="${t.id}" aria-label="Odebrat ${t.t}">✕</button></div>`).join('')}
    ${x.n?`<p class="muted" style="margin-top:8px">Noc: ${x.n}</p>`:''}<div class="acts">${links(x.a)}${x.tips?`<a class="btn" href="#tipy" data-place="${x.tips}">Tipy na tento den</a>`:''}</div></div></details>`}
  $('#days').innerHTML=h;
}
let place='kl';
function tips(){
  $('#places').innerHTML=Object.entries(PL).map(([k,v])=>`<button data-place="${k}" aria-pressed="${k===place}">${v[0]}</button>`).join('');
  const fit={kl:['kl'],lgk:['lgk'],pen:['pen','lgk'],road:['open'],sin:['sin']}[place];
  const opts=DAYS.filter(x=>fit.includes(x.b)&&(place!=='pen'||x.d>='2027-01-02'));
  $('#tips').innerHTML=TIPS.filter(t=>t.b===place).map(t=>`<article class="card" style="--c:${PL[t.b][1]}">${t.img?`<img src="${t.img}" alt="${t.alt}" loading="lazy" width="960" height="540">`:''}<h3>${t.t}</h3><p>${t.p}</p><div class="acts"><a class="btn" href="${gm(t.q)}" target="_blank" rel="noopener">Mapa</a><select data-tip="${t.id}" aria-label="Přidat ${t.t} ke dni"><option value="">Přidat ke dni</option>${opts.map(x=>`<option value="${x.d}"${added[t.id]===x.d?' selected':''}>${nice(x.d)}</option>`).join('')}</select></div></article>`).join('');
}
function badge(){const n=TODO[0].i.filter(x=>!done[x.id]).length;$('#left').textContent=n||'';}
function todo(){
  const row=(id,t,p,a,s)=>`<label class="task${s?' s':''}"><input type="checkbox" data-id="${id}"${done[id]?' checked':''}><span><b>${t}</b>${p?`<span>${p}</span>`:''}${a?` <a href="${a[1]}"${a[1][0]==='#'?'':' target="_blank" rel="noopener"'}>${a[0]}</a>`:''}</span></label>`;
  $('#todo').innerHTML=TODO.map(g=>`<h3 class="sub">${g.t}</h3><div class="card">${g.i.map(x=>row(x.id,x.t,x.p,x.a)).join('')}</div>`).join('')+`<h3 class="sub">Balení</h3><div class="card">${PACK.map(x=>row('p:'+x,x,'',null,1)).join('')}</div>`;
}
$('#flights').innerHTML=FLIGHTS.map(f=>`<div class="card"><h4>${f.d}</h4><div class="fl"><div><b>${f.f[0]}</b><small>${f.f[1]}</small></div><i></i><div><b>${f.to[0]}</b><small>${f.to[1]}</small></div></div><p class="dur">Čistá doba letu: <b>${f.t}</b></p><p class="muted">${f.n}</p></div>`).join('');
$('#stays').innerHTML=STAYS.map(s=>`<div class="card"><span class="state${s.ask?' ask':''}">${s.ask||s.ok}</span><h4>${s.n}</h4><p><b>${s.w}</b></p><p>${s.p}</p>${s.pr?`<p class="muted">${s.pr}</p>`:''}<div class="acts">${links(s.a)}</div></div>`).join('');
$('#costs').innerHTML=`<table class="cost">${COSTS.map(c=>`<tr><td>${c[0]}</td><td>${c[1]}</td></tr>`).join('')}</table><p class="muted" style="margin-top:8px">Ceny na osobu podle chatu.</p>`;
$('#guide').innerHTML=GUIDE.map(g=>`<details class="day rada" id="rada-${g.id}"><summary><span><span class="state ask">${g.w}</span><h3>${g.t}</h3><small>${g.s}</small></span></summary><div class="in"><ul>${g.l.map(l=>`<li>${l}</li>`).join('')}</ul>${g.copy?`<blockquote>${g.copy}</blockquote>`:''}<div class="acts">${g.copy?`<button class="btn pri" data-copy="${g.id}">Zkopírovat zprávu</button>`:''}${links(g.a)}</div></div></details>`).join('');
$('#facts').innerHTML=FACTS.map(f=>`<div class="card"><h3>${f.t}</h3><ul>${f.l.map(l=>`<li>${l}</li>`).join('')}</ul></div>`).join('');

// Mapa je obrázek mapa.png (zdroj/mapa.html), aby ji prohlížeč v tmavém režimu nepřebarvil. Tady jsou jen klikací místa: název, cíl, střed x, y, šířka, výška v bodech mapy 360 × 414.
$('#map').insertAdjacentHTML('beforeend',[['Langkawi','b-lgk',54,28,90,62],['Penang','b-pen',118,90,96,44],['Ipoh','2027-01-04',116,154,64,34],['Cameron Highlands','b-open',217,164,136,44],['Kuala Lumpur','b-kl',214,242,120,44],['Melaka','2026-12-27',182,306,84,44],['Singapur','b-sin',272,357,96,44]]
 .map(([n,g,x,y,w,h])=>`<a href="#${g}" aria-label="${n}" style="left:${(x-w/2)/3.6}%;top:${(y-h/2)/4.14}%;width:${w/3.6}%;height:${h/4.14}%"></a>`).join(''));

function route(){
  const h=location.hash.slice(1),views=['plan','spani','tipy','zaridit','info'],t=views.includes(h)||!h?null:document.getElementById(h),v=views.includes(h)?h:t?.closest('.view')?.id||'plan';
  views.forEach(x=>{$('#'+x).hidden=x!==v});
  document.querySelectorAll('.tabs a').forEach(a=>a.hash==='#'+v?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
  if(t){if(t.open===false)t.open=true;t.scrollIntoView({block:'start'})}else scrollTo({top:0,behavior:'instant'});
}
document.addEventListener('click',e=>{
  const p=e.target.closest('[data-place]'),r=e.target.closest('[data-rm]'),a=e.target.closest('a[href^="#"]'),c=e.target.closest('[data-copy]');
  if(c){const q=c.closest('.in').querySelector('blockquote');navigator.clipboard?.writeText(q.textContent).then(()=>{c.textContent='Zkopírováno'},()=>getSelection().selectAllChildren(q))}
  if(p){place=p.dataset.place;tips()}
  if(r){delete added[r.dataset.rm];save('added',added);days();tips()}
  if(a&&(a.getAttribute('href')===location.hash))route(); // klepnutí na stejný odkaz podruhé
});
document.addEventListener('change',e=>{
  const {id,tip}=e.target.dataset;
  if(id){e.target.checked?done[id]=1:delete done[id];save('done',done);badge();now()}
  if(tip){e.target.value?added[tip]=e.target.value:delete added[tip];save('added',added);days()}
});
const conv=()=>{const n=parseFloat($('#myr').value.replace(/\s/g,'').replace(',','.'));$('#czk').textContent=isFinite(n)?Math.round(n*RATE).toLocaleString('cs')+' Kč':'–'};
$('#myr').addEventListener('input',conv);
now();days();tips();todo();badge();conv();route();addEventListener('hashchange',route);
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
})();
