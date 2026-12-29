/* Competition Clinic – herní engine */
(function(){
'use strict';
/* deterministické míchání možností, aby správná odpověď nebyla vždy na stejném místě */
function seeded(str){ let h=2166136261; for(const c of str){ h^=c.charCodeAt(0); h=Math.imul(h,16777619); } return ()=>{ h^=h<<13; h^=h>>>17; h^=h<<5; return ((h>>>0)%100000)/100000; }; }
function perm(n, rnd){ const a=[...Array(n).keys()]; for(let i=n-1;i>0;i--){ const j=Math.floor(rnd()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; }
window.MISSIONS.forEach(m=>{
  m.tasks.forEach(t=>{ if((t.type==='mc'||t.type==='multi') && !t._mixed){ const p=perm(t.options.length, seeded(m.id+t.id)); t.options=p.map(i=>t.options[i]);
    if(t.type==='mc') t.correct=p.indexOf(t.correct); else t.correct=t.correct.map(c=>p.indexOf(c)); t._mixed=true; } });
  m.tasks.forEach(t=>{ if(t.type==='cls' && !t._mixed && !t.keepOrder){ const p=perm(t.items.length, seeded(m.id+t.id+'i')); t.items=p.map(i=>t.items[i]); t._mixed=true; } });
  [m.attack,m.commission].forEach((c,k)=>{ if(c && !c._mixed){ const p=perm(c.options.length, seeded(m.id+'c'+k)); c.options=p.map(i=>c.options[i]); c._mixed=true; } });
});
const M = window.MISSIONS.slice().sort((a,b)=>a.order-b.order);
const byId = Object.fromEntries(M.map(m=>[m.id,m]));
const TOPICS = {'Relevantní trh':['t02','t05','t13','t10'], 'Fúze':['t03','t11','t13'], 'Dohody a RPM':['t01','t06','t09','t12'], 'Dominance':['t01','t04','t05','t08'], 'Trh práce':['t10'], 'Metodika a ex post':['t01','t02','t07','t08']};
const LIB = window.LIBRARY || [];
const KEY = 'klinika-soutez-v1';
const app = document.getElementById('app');

/* ---------- state ---------- */
let mem = null;
function load(){ try{ const s = localStorage.getItem(KEY); if(s) return JSON.parse(s);}catch(e){} return mem; }
function save(){ mem = S; try{ localStorage.setItem(KEY, JSON.stringify(S)); }catch(e){} }
let S = load() || fresh();
function fresh(){ return {name:'', team:'', role:'klinika', cred:50, missions:{}, started:false}; }
const ROLES = {
  urad:{name:'Úřad (ÚOHS / PMÚ)', bonus:'+2 kredibility navíc za každou správnou kartu komise', view:'Díváš se na spis očima úřadu: rozhodnutí musí obstát u soudu i u veřejnosti.'},
  advokat:{name:'Advokátní kancelář', bonus:'+2 kredibility navíc za každou správnou odpověď protistraně', view:'Díváš se na spis očima obhajoby: hledáš slabá místa v důkazech a metodě.'},
  poradce:{name:'Ekonomická poradenská firma', bonus:'+1 bod rozpočtu expertiz v každé misi', view:'Díváš se na spis očima poradce: data a metoda jsou tvoje řemeslo.'},
  klinika:{name:'Competition Clinic (nezávislý revizor)', bonus:'nápověda ubírá jen šestinu bodů místo třetiny', view:'Díváš se na spis jako nezávislý revizor: hledáš, co rozhodnutí skutečně způsobilo.'}
};
function role(){ return ROLES[S.role] ? S.role : 'klinika'; }
function ms(id){ if(!S.missions[id]) S.missions[id] = {phase:0, bought:[], ans:{}, att:null, com:null, done:false, score:0, max:0, eventSeen:false}; return S.missions[id]; }

/* ---------- utils ---------- */
const esc = s => String(s).replace(/[&<>"]/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const fmt = (x,d=2) => (Math.round(x*Math.pow(10,d))/Math.pow(10,d)).toLocaleString('cs-CZ',{maximumFractionDigits:d});
const num = v => { if(v==null) return NaN; v = String(v).trim().replace(/\s/g,'').replace('%','').replace(',', '.'); return v===''?NaN:Number(v); };
function toast(t){ const el=document.getElementById('toast'); el.textContent=t; el.classList.add('on'); clearTimeout(toast._t); toast._t=setTimeout(()=>el.classList.remove('on'),2600); }
function modal(html){ const m=document.getElementById('modal'); document.getElementById('modal-body').innerHTML = html + '<div class="row" style="margin-top:16px;justify-content:flex-end"><button class="btn" data-close>Zavřít</button></div>'; m.hidden=false; m.querySelector('[data-close]').focus(); }
document.getElementById('modal').addEventListener('click', e=>{ if(e.target.id==='modal' || e.target.hasAttribute('data-close')) document.getElementById('modal').hidden=true; });
function closeDrawer(){ const d=document.getElementById('drawer'); if(d){ d.classList.remove('on'); d.hidden=true; } }
document.addEventListener('keydown', e=>{ if(e.key==='Escape'){ document.getElementById('modal').hidden=true; closeDrawer(); } });
document.addEventListener('click', e=>{ const d=document.getElementById('drawer'); if(d && !d.hidden && !d.contains(e.target) && !e.target.closest('#calcbtn')) closeDrawer(); });

function taskMax(t){ return t.points || 10; }
function missionMax(m){ return m.tasks.reduce((a,t)=>a+taskMax(t),0) + (m.attack?10:0) + (m.commission?10:0) + 3; }
function totals(){
  let sc=0,mx=0,done=0;
  M.forEach(m=>{ const s=S.missions[m.id]; if(s && s.done){ sc+=s.score; mx+=s.max-(s.lockedPts||0); done++; } });
  return {sc,mx,done,pct: mx? sc/mx*100 : 0};
}
function grade(p){ return p>=90?'A':p>=80?'B':p>=70?'C':p>=60?'D':p>=50?'E':'F'; }
function stars(p){ return p>=85?'★★★':p>=65?'★★☆':p>=40?'★☆☆':'☆☆☆'; }

function hud(){
  const t = totals();
  document.getElementById('hud').innerHTML = S.started ? `
    <span class="pill">${ROLES[role()].name.split(' (')[0]}</span><span class="pill" title="Kredibilita před soudem a komisí">Kredibilita <b>${S.cred}</b></span>
    <span class="pill">Spisy <b>${t.done}/${M.length}</b></span>
    <span class="pill">Průběžně <b>${t.mx? grade(t.pct)+' · '+fmt(t.pct,0)+' %':'–'}</b></span>` : '';
}
function cred(d, s){ const before=S.cred; S.cred = Math.max(0, Math.min(100, S.cred + d)); if(s) s.credD = (s.credD||0) + (S.cred - before); }

/* ---------- router ---------- */
let view = {name: S.started ? 'map' : 'title'};
function go(name, arg){ closeDrawer(); stopTimer(); view = {name, arg}; render(); window.scrollTo(0,0); app.focus({preventScroll:true}); }
document.addEventListener('click', e=>{ const b=e.target.closest('[data-go]'); if(b){ const n=b.dataset.go; if(!S.started && n!=='help' && n!=='library' && n!=='tools'){ go('title'); } else go(n, b.dataset.arg); } });

function render(){
  document.querySelectorAll('.topnav button').forEach(b=>b.classList.toggle('on', b.dataset.go===view.name));
  hud();
  ({title:vTitle, map:vMap, mission:vMission, tools:vTools, library:vLibrary, help:vHelp, cert:vCert}[view.name]||vMap)(view.arg);
}

/* ---------- title ---------- */
function vTitle(){
  app.innerHTML = `
  <section class="hero">
    <div>
      <div class="kicker">ESF:MPE_SOE2 · Competition Clinic · ECON MUNI</div>
      <h1>Competition Clinic: Případ znovu otevřen</h1>
      <p>Nastupuješ do revizního týmu Competition Clinic. Úřad, soudy a poradci už rozhodli. Tvým úkolem je spisy znovu otevřít a zjistit, jestli rozhodnutí obstojí: vymezit trh, spočítat, co jde spočítat, odhalit metody, které tiše selhaly, a obhájit závěr před komisí na půdě ÚOHS.</p>
      <p class="muted">13 týdenních misí podle osnovy podzimu 2025, data z přednášek hostů (Cornerstone Research, Schönherr, ÚOHS, PMÚ SR, Havel &amp; Partners, Skils, BWB) a finále před komisí. Pozor: rozpočet expertiz nikdy nestačí na všechno.</p>
      <form id="start" class="card" style="margin-top:18px">
        <div class="grid g2">
          <label class="field">Jméno revizora / revizorky<input name="name" required maxlength="40" value="${esc(S.name)}" placeholder="např. Eliška M."></label>
          <label class="field">Název týmu<input name="team" maxlength="40" value="${esc(S.team)}" placeholder="např. Tým Kritická ztráta"></label>
        </div>
        <fieldset class="roles"><legend>Výchozí role v kampani</legend>
          ${Object.entries(ROLES).map(([k,r])=>`<label class="opt ${role()===k?'sel':''}"><input type="radio" name="role" value="${k}" ${role()===k?'checked':''}><span><b>${r.name}</b><br><span class="small muted">${r.bonus}</span></span></label>`).join('')}
        </fieldset>
        <div class="row" style="margin-top:14px">
          <button class="btn red" type="submit">${S.started?'Pokračovat v kampani':'Otevřít první spis'}</button>
          <button class="btn ghost" type="button" data-go="help">Jak se hraje</button>
        </div>
      </form>
    </div>
    <div class="folder" aria-hidden="true">
      <div class="sheet">
        <div><b>ÚŘAD PRO OCHRANU HOSPODÁŘSKÉ SOUTĚŽE</b></div>
        <div>Tř. Kpt. Jaroše 7, Brno</div><br>
        <div>Spis: KLINIKA/2025/13</div>
        <div>Věc: ex post revize uzavřených případů</div>
        <div>Účastníci: ČD, RegioJet, Leo Express, BABY DIREKT, ČESko a.s., …</div>
        <div>Lhůta: do zkoušky 15. 1. 2026</div><br>
        <div>Pokyn náměstka: „Hlavně ať to obstojí u soudu. A u komise. A ideálně i u mě.“</div>
      </div>
      <div style="margin-top:16px;text-align:right"><span class="stamp">Znovu otevřeno</span></div>
    </div>
  </section>`;
  document.querySelectorAll('.roles input').forEach(r=>r.addEventListener('change',()=>document.querySelectorAll('.roles .opt').forEach(o=>o.classList.toggle('sel',o.querySelector('input').checked))));
  document.getElementById('start').addEventListener('submit', e=>{
    e.preventDefault(); const f=new FormData(e.target);
    S.name = f.get('name').trim() || 'Revizor'; S.team = f.get('team').trim(); S.role = f.get('role') || 'klinika'; S.started = true; const first = S.guide===undefined; if(first) S.guide = true; save(); go('map'); if(first) intro();
  });
}

/* ---------- průvodce ---------- */
function intro(){
  modal(`<h2>Jak se hraje (1 minuta čtení)</h2>
  <ol class="howto">
   <li><b>Vyber si spis.</b> Každá karta na mapě je jeden skutečný případ z předmětu. Začni <b>Týdnem 1</b>, je to krátký tutoriál.</li>
   <li><b>Přečti si zadání.</b> Dozvíš se, co se v případu stalo a co máš zjistit.</li>
   <li><b>Objednej expertizy.</b> Máš omezený rozpočet bodů. Každá expertiza ti dá podklady (tabulky, data) a odemkne úlohy, které z nich vycházejí. Na všechno nebude.</li>
   <li><b>Řeš úlohy.</b> Vlevo jsou podklady, vpravo otázky. Vyber odpověď nebo spočítej číslo a klikni na <b>Ověřit</b>. Máš dva pokusy.</li>
   <li><b>Odpověz protistraně a komisi.</b> Vybereš nejlepší argument. Pak uvidíš, co se ve skutečnosti stalo, a dostaneš body.</li>
  </ol>
  <p class="small muted">Po šesti uzavřených spisech se otevře finále před komisí. Pokyn „Co teď udělat“ tě provede každým krokem; vypnout ho můžeš na mapě.</p>`);
}
function guide(text){
  if(S.guide===false) return '';
  return `<div class="guide" role="note"><b>Co teď udělat:</b> ${text}</div>`;
}

/* ---------- map ---------- */
function vMap(){
  const t = totals();
  const fin = byId['finale']; const finOpen = t.done >= 6;
  app.innerHTML = `
  <div class="mhead">
    <div><div class="kicker mono small" style="color:var(--stamp)">Kampaň · podzim 2025</div>
      <h1 style="margin:0">Spisy na stole${S.team?` týmu ${esc(S.team)}`:''}</h1>
      <p class="muted" style="margin:.4em 0 0">Doporučené pořadí odpovídá týdnům osnovy, ale spisy můžeš otevírat v libovolném pořadí. Finále před komisí se otevře po uzavření alespoň 6 spisů.</p></div>
    <div style="min-width:240px"><div class="small muted">Uzavřeno ${t.done} z ${M.length}</div><div class="progressbar"><span style="width:${t.done/M.length*100}%"></span></div></div>
  </div>
  <div class="filter" role="group" aria-label="Filtr podle tématu">${['Vše',...Object.keys(TOPICS)].map(k=>`<button class="btn ${(S.filter||'Vše')===k?'':'ghost'}" data-filter="${k}">${k}</button>`).join('')}</div>
  ${S.guide!==false ? `<div class="guide" role="note"><b>Co teď udělat:</b> ${t.done===0 ? 'klikni na kartu <b>Týden 1 – Kartotéka Competition Clinic</b> (označená „Začni zde“). Je to krátký tutoriál, který tě naučí ovládání.' : 'otevři další spis. Doporučené pořadí jde po týdnech, ale můžeš si vybrat podle tématu filtrem níže. Finále se otevře po 6 spisech.'} <button class="linkbtn" id="howto">Jak se hraje?</button> <button class="linkbtn" id="noguide">Skrýt průvodce</button></div>` : `<p class="small"><button class="linkbtn" id="yesguide">Zobrazit průvodce</button> · <button class="linkbtn" id="howto">Jak se hraje?</button></p>`}
  <div class="timeline">
  ${M.filter(m=>!S.filter||S.filter==='Vše'||m.id==='finale'||TOPICS[S.filter].includes(m.id)).map(m=>{ const s=S.missions[m.id]; const locked = m.id==='finale' && !finOpen; const pct = s&&s.done? s.score/Math.max(1,s.max-(s.lockedPts||0))*100 : 0;
    return `<button class="mcard ${s&&s.done?'done':''} ${locked?'locked':''}" data-open="${m.id}" ${locked?'aria-disabled="true"':''}>
      ${s&&s.done?`<span class="done-stamp stamp ok" style="font-size:.7rem">Uzavřeno</span>`:''}
      <span class="wk">${esc(m.week)}${m.id==='t01'&&t.done===0?' <span class="tag red">Začni zde</span>':''}</span>
      <h3>${esc(m.title)}</h3>
      <span class="guest">${esc(m.guest)}</span>
      <span class="row" style="gap:4px">${m.tags.map(x=>`<span class="tag">${esc(x)}</span>`).join('')}</span>
      <span class="foot"><span class="small muted">${locked?'Otevře se po 6 spisech':(s&&s.done?`${s.score}/${s.max} b.`:(s&&s.phase>0?'Rozpracováno':'Neotevřeno'))}</span><span class="stars">${s&&s.done?stars(pct):''}</span></span>
    </button>`; }).join('')}
  </div>
  <div class="row" style="margin-top:24px">
    ${S.missions.finale && S.missions.finale.done ? `<button class="btn red" data-go="cert">Zobrazit certifikát</button>`:''}
    <button class="btn ghost" id="chrole">Změnit roli</button><label class="row small" style="gap:6px"><input type="checkbox" id="rapid" ${S.rapid?'checked':''}> Režim Rychlý soud (60 min na analýzu)</label><button class="btn ghost" id="expjson">Uložit postup (JSON)</button><button class="btn ghost" id="impjson">Načíst postup</button><input type="file" id="impfile" accept=".json,application/json" hidden><button class="btn ghost" id="reset">Začít kampaň znovu</button>
  </div>`;
  app.querySelectorAll('[data-open]').forEach(b=>b.addEventListener('click',()=>{
    const id=b.dataset.open; if(id==='finale' && !finOpen){ toast('Komise čeká, až uzavřeš alespoň 6 spisů.'); return; } go('mission', id);
  }));
  const hb=document.getElementById('howto'); if(hb) hb.addEventListener('click',intro);
  const ng=document.getElementById('noguide'); if(ng) ng.addEventListener('click',()=>{ S.guide=false; save(); render(); });
  const yg=document.getElementById('yesguide'); if(yg) yg.addEventListener('click',()=>{ S.guide=true; save(); render(); });
  app.querySelectorAll('[data-filter]').forEach(b=>b.addEventListener('click',()=>{ S.filter=b.dataset.filter; save(); render(); }));
  document.getElementById('rapid').addEventListener('change',e=>{ S.rapid=e.target.checked; Object.values(S.missions).forEach(x=>{ delete x.deadline; delete x.pausedLeft; }); save(); toast(S.rapid?'Rychlý soud zapnut: 60 minut na analýzu spisu.':'Rychlý soud vypnut.'); });
  document.getElementById('chrole').addEventListener('click',()=>{
    modal(`<h2>Změnit roli</h2><p class="small muted">Bonus platí pro další akce. Body z uzavřených spisů se nemění.</p><div class="opts">${Object.entries(ROLES).map(([k,r])=>`<button class="opt ${role()===k?'sel':''}" data-role="${k}"><span><b>${r.name}</b><br><span class="small muted">${r.bonus}</span></span></button>`).join('')}</div>`);
    document.querySelectorAll('[data-role]').forEach(b=>b.addEventListener('click',()=>{ S.role=b.dataset.role; save(); document.getElementById('modal').hidden=true; toast('Role: '+ROLES[S.role].name); render(); }));
  });
  document.getElementById('expjson').addEventListener('click',()=>download('klinika-postup.json', JSON.stringify(S,null,1), 'application/json'));
  document.getElementById('impjson').addEventListener('click',()=>document.getElementById('impfile').click());
  document.getElementById('impfile').addEventListener('change',e=>{ const f=e.target.files[0]; if(!f) return; const r=new FileReader();
    r.onload=()=>{ try{ const d=JSON.parse(r.result); if(!d || typeof d!=='object' || !d.missions) throw 0; S=Object.assign(fresh(),d); S.started=true; save(); toast('Postup načten.'); go('map'); }catch(err){ toast('Soubor není platný postup Competition Clinic.'); } };
    r.readAsText(f); e.target.value=''; });
  document.getElementById('reset').addEventListener('click',()=>{
    modal(`<h2>Začít znovu?</h2><p>Smaže se veškerý postup kampaně v tomto prohlížeči.</p><div class="row"><button class="btn red" id="doreset">Smazat a začít znovu</button></div>`);
    document.getElementById('doreset').addEventListener('click',()=>{ S=fresh(); save(); document.getElementById('modal').hidden=true; go('title'); });
  });
}

/* ---------- mission ---------- */
const PHASES = ['Briefing','Expertizy','Analýza','Protistrana','Ex post a komise','Verdikt'];
function vMission(id){
  const m = byId[id]; if(!m){ go('map'); return; }
  const s = ms(id);
  const phase = s.done ? 5 : s.phase;
  const steps = PHASES.map((p,i)=> (m.noShop && i===1) ? '' : `<li class="${i===phase?'on':i<phase?'past':''}">${i+1}. ${p}</li>`).join('');
  app.innerHTML = `
    <div class="mhead"><div>
      <div class="kicker mono small" style="color:var(--stamp)">${esc(m.week)} · ${esc(m.guest)}</div>
      <h1 style="margin:0">${esc(m.title)}</h1></div>
      <button class="btn ghost" data-go="map">← Zpět na spisy</button></div>
    <ol class="steps">${steps}</ol>
    <div id="phase"></div>`;
  const P = document.getElementById('phase');
  const G = [
    'přečti si rámeček Případ v kostce, ten ti řekne, o co jde. Podrobnosti pod ním můžeš jen přelétnout. Pak klikni dole na červené tlačítko.',
    'objednej expertizy tlačítkem <b>Objednat</b>, dokud ti nedojde rozpočet (vpravo nahoře). Každá expertiza odemkne úlohy a přidá podklady. Až budeš mít vybráno, klikni dole na červené tlačítko.',
    'vlevo máš podklady (tabulky a texty z expertiz), vpravo úlohy. U každé úlohy vyber odpověď nebo napiš číslo (desetinná čárka je v pořádku) a klikni na <b>Ověřit</b>. Šedé úlohy jsou zamčené, protože jsi nekoupil(a) potřebnou expertizu. Počítat můžeš v panelu <b>Kalkulačky</b>. Až budeš hotov(a), klikni dole na červené tlačítko.',
    'protistrana napadá tvůj závěr. Vyber argument, který podle tebe nejlépe obstojí, a pak pokračuj.',
    'přečti si, co se v případu skutečně stalo potom, a odpověz na otázku komise. Pak uzavři spis.',
    'hotovo. Podívej se na body a hlavní poučení a vrať se na mapu ke spisu dalšímu.'
  ];
  if(S.guide!==false) document.getElementById('phase').insertAdjacentHTML('beforebegin', guide(G[phase]));
  [phBrief, phShop, phAnalysis, phAttack, phExpost, phResult][phase](m, s, P);
}
function next(m,s){ s.phase++; if(s.phase===1 && m.noShop) s.phase=2; if(s.phase===3 && !m.attack) s.phase=4; save(); go('mission', m.id); }

function budgetOf(m,s){ const ev = m.event && m.event.effect || {}; return (m.budget||12) + (ev.budget||0) + (role()==='poradce'?1:0); }
function spent(m,s){ return s.bought.reduce((a,id)=>a+(m.expertises.find(e=>e.id===id)||{cost:0}).cost,0); }
function disabledExp(m){ return (m.event && m.event.effect && m.event.effect.disable) || []; }

function phBrief(m,s,P){
  const K = (window.CONTEXT&&window.CONTEXT.brief||{})[m.id];
  P.innerHTML = `
  ${K?`<div class="card kostka"><h2>Případ v kostce</h2><dl>
    <dt>Co se stalo</dt><dd>${K.co}</dd><dt>Kdo jsi</dt><dd>${K.ty}</dd>
    <dt>Na co máš odpovědět</dt><dd><b>${K.otazka}</b></dd><dt>Co na konci budeš mít</dt><dd>${K.vysledek}</dd></dl>
    <p class="small muted" style="margin:8px 0 0">Níže jsou podrobnosti. Nemusíš jim hned rozumět, potřebné údaje dostaneš v dalších krocích.</p></div>`:''}
  <div class="grid g2" style="margin-top:16px">
    <div class="card briefing">
      <h3>Podrobnosti ke spisu</h3>
      ${m.briefing}
      ${m.role?`<p><span class="tag blue">Role ve spisu</span> ${m.role}</p>`:''}<p class="small muted"><span class="tag">${ROLES[role()].name}</span> ${ROLES[role()].view} Bonus: ${ROLES[role()].bonus}.</p>
    </div>
    <div class="grid" style="align-content:start">
      ${m.memo?`<div class="card"><h3>Pokyn od náměstka</h3><div class="memo">${m.memo}</div></div>`:''}
      <div class="card"><h3>Co se naučíš</h3><ul style="margin:0;padding-left:18px">${m.goals.map(g=>`<li>${g}</li>`).join('')}</ul>
      ${m.source?`<p class="small muted" style="margin-top:10px">Podklad: ${m.source}</p>`:''}</div>
    </div>
  </div>
  <div class="row" style="margin-top:18px"><button class="btn red" id="nx">${m.noShop?'Pustit se do analýzy':'Přejít k rozpočtu expertiz'} →</button></div>`;
  P.querySelector('#nx').addEventListener('click',()=>next(m,s));
}

function phShop(m,s,P){
  const B = budgetOf(m,s), used = spent(m,s), dis = disabledExp(m);
  const event = m.event ? `<div class="event" style="margin-bottom:16px"><b>Karta praxe: ${esc(m.event.title)}</b><br>${m.event.text}</div>` : '';
  P.innerHTML = `
  ${event}
  <div class="row" style="justify-content:space-between;margin-bottom:12px">
    <div><h2 style="margin:0">Rozpočet expertiz</h2><p class="muted" style="margin:.2em 0 0">Expertizy nejsou soubory ke stažení: po objednání se jejich obsah (tabulky, data, texty) objeví v datové místnosti v dalším kroku. Na všechno nebude. Každá nekoupená expertiza zamkne část analýzy. Nevyčerpané body (max. 3) se počítají jako bonus za proporcionalitu.</p></div>
    <div class="card" style="padding:10px 16px;text-align:center"><div class="small muted">Zbývá</div><div class="budget">${B-used} / ${B}</div></div>
  </div>
  <div class="shop">
  ${m.expertises.map(e=>{ const b=s.bought.includes(e.id), na=dis.includes(e.id), can=!b && !na && used+e.cost<=B;
    return `<div class="exp ${b?'bought':''} ${na?'na':''}">
      <div class="row" style="justify-content:space-between"><b>${esc(e.name)}</b><span class="cost">${e.cost} b.</span></div>
      <div class="small">${e.desc}</div>
      <div class="small muted">Odemyká: ${m.tasks.filter(t=>t.needs===e.id).length} úloh${m.tasks.filter(t=>t.needs===e.id).length===1?'u':'y'}</div>
      <div style="margin-top:auto">${na?'<span class="tag warn">Nedostupné (karta praxe)</span>': b?`<button class="btn ghost" data-sell="${e.id}">Vrátit</button>`:`<button class="btn" data-buy="${e.id}" ${can?'':'disabled'}>Objednat</button>`}</div>
    </div>`; }).join('')}
  </div>
  <div class="row" style="margin-top:18px"><button class="btn red" id="nx">Uzavřít objednávky a otevřít datovou místnost →</button></div>`;
  P.querySelectorAll('[data-buy]').forEach(b=>b.addEventListener('click',()=>{ s.bought.push(b.dataset.buy); save(); phShop(m,s,P); }));
  P.querySelectorAll('[data-sell]').forEach(b=>b.addEventListener('click',()=>{ s.bought=s.bought.filter(x=>x!==b.dataset.sell); save(); phShop(m,s,P); }));
  P.querySelector('#nx').addEventListener('click',()=>{
    if(!s.bought.length){ modal(`<h2>Bez jediné expertizy?</h2><p>Komise ráda vidí úsporu, ale analýzu bez dat neobhájíš. Opravdu pokračovat?</p><div class="row"><button class="btn red" id="ok">Pokračovat bez expertiz</button></div>`); document.getElementById('ok').addEventListener('click',()=>{document.getElementById('modal').hidden=true; next(m,s);}); return; }
    next(m,s);
  });
}

function phAnalysis(m,s,P){
  const docs = (m.common||[]).map(d=>docHtml(d,true)).concat(m.expertises.filter(e=>s.bought.includes(e.id)).map(e=>docHtml(e,false))).join('');
  P.innerHTML = `
  <div class="grid" style="grid-template-columns:minmax(0,1fr) minmax(0,1.15fr);gap:20px" id="an">
    <div><div class="row" style="justify-content:space-between"><h2 style="margin:0 0 .5em">Datová místnost</h2><button class="btn ghost" id="calcbtn">Kalkulačky</button></div><div class="room">${docs || '<p class="muted">Žádné podklady. Pracuješ jen se zadáním.</p>'}</div></div>
    <div><h2>Úlohy</h2><div id="tasks"></div>
      <div class="row" style="margin-top:8px"><button class="btn red" id="nx">${m.attack?'Pustit protistranu ke slovu':'Otevřít ex post obálku'} →</button></div></div>
  </div>`;
  if(window.innerWidth < 900) P.querySelector('#an').style.gridTemplateColumns='1fr';
  P.querySelector('#calcbtn').addEventListener('click', e=>{ e.stopPropagation(); openCalcDrawer(m.calc); });
  startTimer(m,s,P);
  P.querySelectorAll('[data-widget]').forEach(w=>{ const fn = (window.WIDGETS||{})[w.dataset.widget]; if(fn) fn(w); });
  const T = P.querySelector('#tasks');
  m.tasks.forEach(t=>T.appendChild(taskEl(m,s,t)));
  P.querySelector('#nx').addEventListener('click',()=>{
    const open = m.tasks.filter(t=>(!t.needs||s.bought.includes(t.needs)) && !(s.ans[t.id]&&s.ans[t.id].done)).length;
    if(open){ modal(`<h2>Nedokončené úlohy</h2><p>Zbývá ${open} odemčených úloh. Když pokračuješ, budou hodnoceny nulou.</p><div class="row"><button class="btn red" id="ok">Pokračovat</button></div>`); document.getElementById('ok').addEventListener('click',()=>{document.getElementById('modal').hidden=true; next(m,s);}); return; }
    next(m,s);
  });
}
let timerId=null;
function stopTimer(){ if(timerId){ clearInterval(timerId); timerId=null; } }
function startTimer(m,s,P){
  stopTimer(); if(!S.rapid) return;
  if(!s.deadline && s.pausedLeft==null){ s.deadline = Date.now() + 60*60*1000; save(); }
  const box=document.createElement('div'); box.className='timer'; box.setAttribute('role','timer'); document.getElementById('phase').prepend(box);
  const fmtT = left => { const mm=Math.floor(left/60000), ss=Math.floor(left/1000)%60; return `${mm}:${String(ss).padStart(2,'0')}`; };
  box.innerHTML = `Rychlý soud: <b class="mono" data-tt></b> <span data-ts></span> <button class="tbtn" data-tp></button><button class="tbtn" data-tr>Reset</button>`;
  const tt=box.querySelector('[data-tt]'), ts=box.querySelector('[data-ts]'), tp=box.querySelector('[data-tp]');
  const paint = (left, paused) => { tt.textContent = fmtT(left); ts.textContent = paused?'(pauza)':'do jednání'; tp.textContent = paused?'Pokračovat':'Pauza'; box.classList.toggle('late', left<5*60000 && !paused); };
  tp.addEventListener('click', ()=>{ if(s.pausedLeft!=null){ s.deadline = Date.now()+s.pausedLeft; delete s.pausedLeft; save(); run(); } else { s.pausedLeft = Math.max(0, s.deadline-Date.now()); delete s.deadline; save(); stopTimer(); paint(s.pausedLeft, true); } });
  box.querySelector('[data-tr]').addEventListener('click', ()=>{ delete s.pausedLeft; s.deadline = Date.now()+60*60*1000; save(); toast('Časovač nastaven znovu na 60 minut.'); run(); });
  const tick=()=>{ const left=s.deadline-Date.now(); if(left<=0){ stopTimer(); box.textContent='Čas vypršel'; delete s.deadline; modal('<h2>Čas vypršel</h2><p>Soud nečeká. Nedokončené úlohy se hodnotí nulou a spis jde k protistraně.</p>'); next(m,s); return; }
    if(Math.floor(left/1000)!==tick.last){ tick.last=Math.floor(left/1000); paint(left,false); } };
  const run = ()=>{ stopTimer(); tick.last=null; tick(); timerId=setInterval(tick,1000); };
  if(s.pausedLeft!=null) paint(s.pausedLeft, true); else run();
}
function docHtml(d, common){
  return `<div class="doc"><h4>${common?'<span class="tag">Spis</span>':'<span class="tag ok">Expertiza</span>'} ${esc(d.title||d.name)}</h4>${d.reveal}</div>`;
}

function readVal(el,t){
  if(t.type==='mc'){ const c=el.querySelector('input:checked'); return c? +c.value : null; }
  if(t.type==='multi') return [...el.querySelectorAll('input:checked')].map(x=>+x.value);
  if(t.type==='num') return el.querySelector('.numrow input').value;
  if(t.type==='cls') return [...el.querySelectorAll('select')].map(x=>x.value);
}
function taskEl(m,s,t){
  const el = document.createElement('div');
  const a = s.ans[t.id] || (s.ans[t.id] = {tries:0, done:false, pts:0, hint:false, val:null});
  const locked = t.needs && !s.bought.includes(t.needs);
  const max = taskMax(t);
  el.className = 'task ' + (locked?'locked':a.done?(a.pts>0?'solved':'failed'):'');
  if(locked){ const e = m.expertises.find(x=>x.id===t.needs); el.innerHTML = `<div class="row" style="justify-content:space-between"><span class="tag">Zamčeno</span><span class="small muted">${max} b.</span></div><p class="q" style="margin-top:8px">${t.q}</p><p class="small muted">Vyžaduje expertizu „${esc(e?e.name:t.needs)}“. Bez ní tuto část analýzy neobhájíš.</p>`; return el; }
  const label = t.kind==='trap'?'Past metody': t.stamp?'Výrok k soudu':({mc:'Volba',multi:'Více odpovědí',num:'Výpočet',cls:'Třídění'})[t.type];
  const head = `<div class="row" style="justify-content:space-between"><span class="tag ${t.kind==='trap'||t.stamp?'red':'blue'}">${label}</span><span class="small muted">${a.done? a.pts+' / ':''}${max} b.</span></div><p class="q" style="margin-top:8px">${t.q}</p>`;
  let body = '';
  if(t.type==='mc' || t.type==='multi'){
    body = `<div class="opts">${t.options.map((o,i)=>`<label class="opt" data-i="${i}"><input type="${t.type==='mc'?'radio':'checkbox'}" name="${m.id}-${t.id}" value="${i}" ${a.done?'disabled':''}><span>${o}</span></label>`).join('')}</div>`;
  } else if(t.type==='num'){
    body = `<div class="numrow"><input inputmode="decimal" aria-label="Odpověď" ${a.done?'disabled':''}> <span>${t.unit||''}</span></div>`;
  } else if(t.type==='cls'){
    body = t.items.map((it,i)=>`<div class="cls-row"><span>${it.t}</span><select class="cls" data-i="${i}" ${a.done?'disabled':''} aria-label="Zařazení"><option value="">– zařadit –</option>${t.cats.map((c,j)=>`<option value="${j}">${c}</option>`).join('')}</select></div>`).join('');
  }
  const ctrls = a.done ? '' : `<div class="row ctrls" style="margin-top:12px"><button class="btn ${t.stamp?'red':''}" data-check>${t.stamp?'Podat výrok k soudu':'Ověřit'}</button>${t.hint&&!a.hint?`<button class="btn ghost" data-hint>Nápověda (−${role()==='klinika'?'⅙':'⅓'} bodů)</button>`:''}<span class="small muted">${a.tries? 'Druhý pokus = poloviční body.':''}</span></div>`;
  const lastFb = (!a.done && a.lastFb) ? `<div class="feedback bad">${a.lastFb}</div>` : '';
  const hint = (a.hint && !a.done) ? `<div class="feedback info">${t.hint}</div>` : '';
  el.innerHTML = head + body + lastFb + hint + ctrls + (a.done? fbHtml(t,a):'');
  if(a.done){ markSolution(el,t,a); if(t.stamp && a.fresh){ a.fresh=false; save(); } }
  else if(a.draft!=null) restore(el,t,a.draft);
  const saveDraft = ()=>{ a.draft = readVal(el,t); save(); };
  el.querySelectorAll('.opt input').forEach(inp=>inp.addEventListener('change',()=>{ el.querySelectorAll('.opt').forEach(o=>o.classList.toggle('sel', o.querySelector('input').checked)); saveDraft(); }));
  el.querySelectorAll('.numrow input').forEach(inp=>inp.addEventListener('input', saveDraft));
  el.querySelectorAll('select').forEach(x=>x.addEventListener('change', saveDraft));
  const hb = el.querySelector('[data-hint]'); if(hb) hb.addEventListener('click',()=>{ a.draft = readVal(el,t); a.hint=true; save(); el.replaceWith(taskEl(m,s,t)); });
  const cb = el.querySelector('[data-check]'); if(cb) cb.addEventListener('click',()=>{
    let ok=false; const val = readVal(el,t); let special='';
    if(t.type==='mc'){ if(val==null){toast('Vyber odpověď.');return;} ok = val===t.correct; }
    else if(t.type==='multi'){ if(!val.length){toast('Vyber alespoň jednu možnost.');return;} ok = val.length===t.correct.length && t.correct.every(x=>val.includes(x)); }
    else if(t.type==='num'){ const v=num(val); if(isNaN(v)){toast('Zadej číslo (desetinná čárka je v pořádku).');return;} ok = Math.abs(v-t.answer) <= (t.tol!=null?t.tol:Math.abs(t.answer)*0.01+1e-9);
      if(!ok && t.mistakes){ const mm=t.mistakes.find(x=>Math.abs(v-x.v)<=x.tol); if(mm) special=mm.msg; } }
    else if(t.type==='cls'){ if(val.some(v=>v==='')){toast('Zařaď všechny položky.');return;} const right = val.filter((v,i)=>+v===t.items[i].c).length; ok = right===t.items.length; a.partial = right/t.items.length; }
    a.tries++; a.val = val; a.draft = val;
    const mult = a.hint ? (role()==='klinika'?5/6:2/3) : 1;
    const twoTries = !(t.type==='mc' && t.options.length<=2);
    if(ok){ a.done=true; a.pts = Math.round(max * mult * (a.tries===1?1:0.5)); a.ok=true; }
    else if(a.tries>=2 || !twoTries){ a.done=true; a.ok=false; a.pts = t.type==='cls' ? Math.round(max*mult*0.5*(a.partial||0)) : 0; a.special = special; }
    else { a.lastFb = (t.type==='cls'?`Správně zařazeno ${Math.round((a.partial||0)*t.items.length)} z ${t.items.length}. `:'') + (special ? special+' ' : 'Zatím ne. ') + (special?'':(t.retry||'Zkontroluj podklady v datové místnosti a zkus to znovu.')); save(); el.replaceWith(taskEl(m,s,t)); return; }
    a.lastFb = null; a.fresh = !!t.stamp; save(); const n = taskEl(m,s,t); el.replaceWith(n); hud();
    if(t.stamp) stampFx(a.ok ? 'Obstálo' : 'Zrušeno', a.ok);
  });
  return el;
}
function stampFx(txt, ok){
  const d=document.createElement('div'); d.className='stamp-fx'; d.innerHTML=`<span class="stamp ${ok?'ok':''}">${txt}</span>`;
  document.body.appendChild(d); setTimeout(()=>d.remove(), 1600);
}
function restore(el,t,val){
  if(val==null) return;
  if(t.type==='num') el.querySelector('.numrow input').value = val;
  if(t.type==='cls') el.querySelectorAll('select').forEach((x,i)=>x.value=val[i]||'');
  if(t.type==='mc'||t.type==='multi'){ const sel=Array.isArray(val)?val:[val]; el.querySelectorAll('.opt').forEach((o,i)=>{ if(sel.includes(i)){ o.querySelector('input').checked=true; o.classList.add('sel'); } }); }
}
function fbHtml(t,a){
  let sol = '';
  if(t.type==='num') sol = `Správně: <b class="mono">${fmt(t.answer, t.dec!=null?t.dec:2)} ${t.unit||''}</b>. `;
  const label = t.stamp ? (a.ok?'Výrok obstál. ':'Zrušeno pro nepřezkoumatelnost. ') : (a.ok?'Obstojí. ':'Neobstojí. ');
  return `<div class="feedback ${a.ok?'ok':'bad'}">${label}${!a.ok&&a.special?a.special+' ':''}${sol}${t.explain}</div>`;
}
function markSolution(el,t,a){
  if(t.type==='num'){ const i=el.querySelector('.numrow input'); if(i) i.value = a.val!=null ? a.val : ''; }
  if(t.type==='mc'||t.type==='multi'){ const corr = t.type==='mc'?[t.correct]:t.correct; const sel = Array.isArray(a.val)?a.val:[a.val];
    el.querySelectorAll('.opt').forEach((o,i)=>{ if(corr.includes(i)) o.classList.add('right'); else if(sel.includes(i)) o.classList.add('wrong'); if(sel.includes(i)) o.querySelector('input').checked=true; }); }
  if(t.type==='cls'){ el.querySelectorAll('select').forEach((x,i)=>{ x.value = a.val? a.val[i] : ''; const r = +x.value===t.items[i].c; x.style.borderColor = r?'var(--ok)':'var(--stamp)'; if(!r){ const sp=document.createElement('div'); sp.className='small'; sp.style.color='var(--ok)'; sp.textContent='→ '+t.cats[t.items[i].c]; x.after(sp);} }); }
}

function choiceBlock(cfg, saved, onPick){
  return `<div class="opts">${cfg.options.map((o,i)=>{ let c=''; if(saved!=null){ if(o.ok) c='right'; else if(i===saved) c='wrong'; }
    return `<button class="opt ${c}" data-pick="${i}" ${saved!=null?'disabled':''}><span>${o.t}</span></button>`; }).join('')}</div>
    ${saved!=null?`<div class="feedback ${cfg.options[saved].ok?'ok':'bad'}">${cfg.options[saved].fb}</div>`:''}`;
}
function ctxHtml(id, key, who){
  const C = window.CONTEXT || {}; const c = C[id] && C[id][key]; const W = (C._who||{});
  const wk = who ? Object.keys(W).find(k=>who.indexOf(k)===0) : null;
  if(!c && !wk) return '';
  return `<div class="ctx">${wk?`<p class="small"><b>Kdo to je:</b> ${W[wk]}.</p>`:''}${c?`<p class="small"><b>O co jde:</b> ${c}</p>`:''}</div>`;
}
function phAttack(m,s,P){
  const A = m.attack;
  P.innerHTML = `<div class="card attack"><span class="tag warn">Protistrana</span><h2 style="margin-top:8px">${esc(A.who)}</h2><p class="small muted">Protistrana je druhá strana sporu: napadne tvůj závěr. Vyber odpověď, která podle tebe nejlépe obstojí.</p>${ctxHtml(m.id,'att',A.who)}<div class="memo">${A.text}</div><h3>Jak odpovíš?</h3><div id="ch">${choiceBlock(A, s.att)}</div>
    ${s.att!=null?`<div class="row" style="margin-top:14px"><button class="btn red" id="nx">Otevřít obálku „Co se stalo potom“ →</button></div>`:''}</div>`;
  P.querySelectorAll('[data-pick]').forEach(b=>b.addEventListener('click',()=>{ const i=+b.dataset.pick; s.att=i; cred(A.options[i].ok?(role()==='advokat'?7:5):-5, s); save(); phAttack(m,s,P); hud(); }));
  const nx=P.querySelector('#nx'); if(nx) nx.addEventListener('click',()=>next(m,s));
}
function phExpost(m,s,P){
  const C = m.commission;
  P.innerHTML = `<div class="envelope"><span class="seal stamp">Ex post</span><h2>Co se stalo potom</h2>${m.expost}</div>
  ${C?`<div class="card" style="margin-top:18px"><span class="tag red">Karta komise</span><h2 style="margin-top:8px">${esc(C.who)}</h2><p class="small muted">Karta komise napodobuje otázky skutečné hodnoticí komise, před kterou studenti obhajují projekty. Vychází z výtek k projektům roku 2025.</p>${ctxHtml(m.id,'com',C.who)}<p><b>${C.text}</b></p>${choiceBlock(C, s.com)}</div>`:''}
  ${(s.com!=null||!C)?`<div class="row" style="margin-top:16px"><button class="btn red" id="nx">Vynést verdikt a uzavřít spis →</button></div>`:''}`;
  P.querySelectorAll('[data-pick]').forEach(b=>b.addEventListener('click',()=>{ const i=+b.dataset.pick; s.com=i; cred(C.options[i].ok?(role()==='urad'?7:5):-5, s); save(); phExpost(m,s,P); hud(); }));
  const nx=P.querySelector('#nx'); if(nx) nx.addEventListener('click',()=>{ finish(m,s); next(m,s); });
}
function finish(m,s){
  let sc = m.tasks.reduce((a,t)=>a+((s.ans[t.id]&&s.ans[t.id].pts)||0),0);
  if(m.attack && s.att!=null && m.attack.options[s.att].ok) sc+=10;
  if(m.commission && s.com!=null && m.commission.options[s.com].ok) sc+=10;
  const bonus = m.noShop ? 3 : Math.min(3, budgetOf(m,s)-spent(m,s));
  s.bonus = bonus; sc += bonus;
  s.score = sc; s.max = missionMax(m); s.done = true;
  s.lockedPts = m.tasks.filter(t=>t.needs && !s.bought.includes(t.needs)).reduce((a,t)=>a+taskMax(t),0);
  const pct = sc/s.max*100; cred(pct>=80?4:pct>=60?1:-3, s);
  save();
}
function phResult(m,s,P){
  const pct = s.score/s.max*100;
  const lockedPts = m.tasks.filter(t=>t.needs && !s.bought.includes(t.needs)).reduce((a,t)=>a+taskMax(t),0);
  const unlockedMax = s.max - lockedPts; const upct = unlockedMax ? s.score/unlockedMax*100 : 0;
  const verdict = upct>=85?'Rozhodnutí revize obstojí i u Nejvyššího správního soudu.':upct>=65?'Obhajitelné, komise ale bude mít doplňující otázky.':upct>=45?'Krajský soud by věc nejspíš vrátil k novému projednání.':'Zrušeno pro nepřezkoumatelnost. Zkus spis otevřít znovu.';
  P.innerHTML = `<div class="grid g2">
   <div class="card" style="text-align:center"><span class="stamp stamp-in ${upct>=50?'ok':''}">${upct>=50?'Revize obstála':'Vráceno'}</span>
     <div class="score-big" style="margin-top:14px">${s.score} <span class="muted" style="font-size:1.4rem">/ ${s.max}</span></div>
     <div class="stars" style="font-size:1.4rem" title="Hvězdičky se počítají z odemčených úloh">${stars(upct)}</div><p class="small muted" style="margin:6px auto 0">Úspěšnost z odemčených úloh: <b class="mono">${fmt(upct,0)} %</b> · celkem ${fmt(pct,0)} %</p><p style="margin:10px auto 0">${verdict}</p></div>
   <div class="card"><h3>Rozpis</h3><table>
     <tr><td>Úlohy analýzy</td><td class="n">${m.tasks.reduce((a,t)=>a+((s.ans[t.id]&&s.ans[t.id].pts)||0),0)} / ${m.tasks.reduce((a,t)=>a+taskMax(t),0)}</td></tr>
     ${m.attack?`<tr><td>Odpověď protistraně</td><td class="n">${m.attack.options[s.att]&&m.attack.options[s.att].ok?10:0} / 10</td></tr>`:''}
     ${m.commission?`<tr><td>Karta komise</td><td class="n">${m.commission.options[s.com]&&m.commission.options[s.com].ok?10:0} / 10</td></tr>`:''}
     <tr><td>Proporcionalita expertiz</td><td class="n">${s.bonus} / 3</td></tr></table>
     ${lockedPts?`<p class="small muted" style="margin-top:10px">Kvůli nekoupeným expertizám zůstalo zamčeno ${lockedPts} bodů. To je cena omezeného rozpočtu, ne chyba.</p>`:''}
     ${m.takeaway?`<h3 style="margin-top:14px">Hlavní poučení</h3><p>${m.takeaway}</p>`:''}</div></div>
  <div class="row" style="margin-top:18px"><button class="btn red" data-go="map">Zpět na spisy</button><button class="btn ghost" id="again">Otevřít spis znovu</button><button class="btn ghost" id="export">Export shrnutí pro seminář</button>
  ${m.id==='finale'?'<button class="btn" data-go="cert">Certifikát</button>':''}</div>`;
  P.querySelector('#again').addEventListener('click',()=>{ S.cred = Math.max(0, Math.min(100, S.cred - (s.credD||0))); delete S.missions[m.id]; save(); go('mission', m.id); });
  P.querySelector('#export').addEventListener('click',()=>exportMission(m,s));
}

function download(name, text, type){
  const blob = new Blob([text], {type:(type||'text/plain')+';charset=utf-8'}); const a = document.createElement('a');
  a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); setTimeout(()=>{ URL.revokeObjectURL(a.href); a.remove(); }, 500);
  toast('Soubor ' + name + ' se stahuje.');
}
const strip = h => String(h).replace(/<[^>]+>/g,'').replace(/&nbsp;/g,' ').replace(/\s+/g,' ').trim();
function exportMission(m,s){
  const L = [];
  L.push(`Competition Clinic – shrnutí spisu`, `${m.week}: ${m.title} (${m.guest})`, `Revizor: ${S.name}${S.team?' / tým '+S.team:''} · role: ${ROLES[role()].name}`, '');
  L.push(`Skóre: ${s.score} / ${s.max} (odemčené úlohy ${fmt(s.score/Math.max(1,s.max-(s.lockedPts||0))*100,0)} %)`);
  L.push(`Koupené expertizy: ${s.bought.map(id=>(m.expertises.find(e=>e.id===id)||{}).name).join(', ') || '–'}`, '');
  m.tasks.forEach((t,i)=>{ const a=s.ans[t.id]||{}; const locked = t.needs && !s.bought.includes(t.needs);
    L.push(`${i+1}. ${strip(t.q)}`, `   ${locked?'zamčeno (bez expertizy)':(a.done?(a.ok?'obstálo':'neobstálo')+` · ${a.pts}/${taskMax(t)} b.`:'nevyřešeno')}`); });
  if(m.attack && s.att!=null) L.push('', `Protistrana: ${strip(m.attack.options[s.att].t)} → ${m.attack.options[s.att].ok?'obstálo':'neobstálo'}`);
  if(m.commission && s.com!=null) L.push(`Komise: ${strip(m.commission.options[s.com].t)} → ${m.commission.options[s.com].ok?'obstálo':'neobstálo'}`);
  if(m.takeaway) L.push('', 'Poučení: '+strip(m.takeaway));
  L.push('', 'K diskusi v semináři: Proč jste zvolili tyto expertizy? Co by změnila expertiza, kterou jste nekoupili?');
  download(`klinika-${m.id}.txt`, L.join('\n'));
}

/* ---------- tools ---------- */
function toolsHtml(pfx, first){
  const tools = window.TOOLS || []; first = first || [];
  const idx = first.concat(tools.map((_,i)=>i).filter(i=>!first.includes(i)));
  return `<div class="grid g2">${idx.map(i=>[tools[i],i]).map(([t,i])=>`<div class="card tool ${first.includes(i)?'hl':''}">${first.includes(i)?'<span class="tag red">K tomuto spisu</span>':''}<h3>${t.name}</h3><p class="small muted">${t.note}</p>
    ${t.fields.map(f=>`<label class="field">${f.l}<input data-${pfx}t="${i}" data-k="${f.k}" value="${f.v}" ${f.text?'':'inputmode="decimal"'}></label>`).join('')}
    <div class="out" id="${pfx}out${i}"></div></div>`).join('')}</div>`;
}
function bindTools(root, pfx){
  const tools = window.TOOLS || [];
  const upd = i => { const v={}, raw={}; tools[i].fields.forEach(f=>{ const x=root.querySelector(`[data-${pfx}t="${i}"][data-k="${f.k}"]`).value; raw[f.k]=x; v[f.k]=num(x); });
    let r; try{ r=tools[i].calc(v,fmt,raw);}catch(e){ r='–'; } root.querySelector('#'+pfx+'out'+i).innerHTML = r; };
  tools.forEach((t,i)=>upd(i));
  root.querySelectorAll(`[data-${pfx}t]`).forEach(inp=>inp.addEventListener('input',()=>upd(+inp.getAttribute(`data-${pfx}t`))));
}
function vTools(){
  app.innerHTML = `<h1>Kalkulačky Competition Clinic</h1><p class="muted">Pracovní nástroje k misím. Stejné kalkulačky otevřeš i přímo v misi tlačítkem „Kalkulačky“ v datové místnosti. Komise hodnotí hlavně to, jestli víš, kdy který nástroj selhává.</p>${toolsHtml('p')}`;
  bindTools(app,'p');
}
function openCalcDrawer(first){
  const d = document.getElementById('drawer');
  d.innerHTML = `<div class="drawer-head"><h2 style="margin:0">Kalkulačky</h2><button class="btn ghost" id="dclose">Zavřít</button></div><p class="small muted">Rozpracované odpovědi v misi zůstávají uložené.</p>${toolsHtml('d', first)}`;
  d.hidden=false; d.classList.add('on'); bindTools(d,'d');
  d.querySelector('#dclose').addEventListener('click',()=>{ d.classList.remove('on'); d.hidden=true; });
  d.querySelector('#dclose').focus();
}

/* ---------- library ---------- */
function vLibrary(arg){
  const cats = [...new Set(LIB.map(x=>x.cat))];
  const cur = arg || 'Vše';
  const items = LIB.filter(x=>cur==='Vše'||x.cat===cur);
  app.innerHTML = `<h1>Knihovna judikatury a metod</h1><p class="muted">Pojmy, případy a literatura z přednášek předmětu. Hodí se při každé misi i ve finále.</p>
  <div class="filter">${['Vše',...cats].map(c=>`<button class="btn ${c===cur?'':'ghost'}" data-go="library" data-arg="${esc(c)}">${esc(c)}</button>`).join('')}</div>
  <div class="card">${items.map(x=>`<div class="lib-item"><div class="row" style="justify-content:space-between"><b>${x.name}</b><span class="tag">${esc(x.cat)}</span></div><div class="small">${x.text}</div></div>`).join('')}</div>`;
}

/* ---------- help ---------- */
function vHelp(){
  app.innerHTML = `<h1>Jak hrát</h1>
  <div class="grid g2">
   <div class="card"><h3>Smysl hry</h3><p>Hra kopíruje klinickou metodu předmětu Competition Clinic: nevyšetřuješ nový případ, ale zpětně reviduješ rozhodnutí úřadů a soudů. Ověřuješ vymezení trhu, metody, procesní obhajitelnost a skutečné dopady.</p>
   <p>Každý spis má šest fází: briefing, nákup expertiz, analýzu v datové místnosti, útok protistrany, obálku „Co se stalo potom“ s kartou komise a verdikt.</p></div>
   <div class="card"><h3>Body a kredibilita</h3><ul style="padding-left:18px;margin:0">
   <li>Úloha napoprvé = plné body, napodruhé = polovina, nápověda ubírá třetinu bodů (v roli Competition Clinic jen šestinu).</li>
   <li>Hvězdičky, průběžná známka i certifikát se počítají z odemčených úloh: nekoupená expertiza tě nepoškodí v procentech, jen přijdeš o body.</li>
   <li>Volitelný režim Rychlý soud dá na analýzu každého spisu 60 minut, stejně jako ukázkové kolo v semináři.</li>
   <li>Rozpočet expertiz (obvykle 12 b.) nestačí na všechno. Nekoupená expertiza zamkne úlohy.</li>
   <li>Nevyčerpané body rozpočtu dávají až 3 body za proporcionalitu.</li>
   <li>Kredibilita (0–100) roste se správnými odpověďmi protistraně a komisi. Ve finále se promítne do hodnocení.</li>
   <li>Pasti metody: některé expertizy dají data, na která nelze test použít (celofánový omyl, chybějící náklady). Odhal je.</li></ul></div>
   <div class="card"><h3>Ve výuce</h3><p>Hra funguje samostatně i v semináři: týmy hrají stejný spis, porovnají výběr expertiz a v diskusi obhajují verdikt. Doporučené je hrát spis v týdnu, kdy přednáší příslušný host, a finále před zkouškou.</p>
   <p class="small muted">Postup se ukládá v prohlížeči. Hra je formativní nástroj a nenahrazuje hodnocení projektu A–F ani anketní lístek spolupráce.</p></div>
   <div class="card"><h3>Zdroje</h3><p class="small">Interaktivní osnova předmětu <a href="https://is.muni.cz/el/econ/podzim2025/MPE_SOE2/index.qwarp" target="_blank" rel="noopener">MPE_SOE2, podzim 2025</a> a materiály hostů. Čísla v misích pocházejí z přednášek. Kde jsou doplněna herní data, mise to výslovně uvádí štítkem „herní data“.</p></div>
  </div><div class="row" style="margin-top:18px"><button class="btn red" data-go="${S.started?'map':'title'}">Do hry</button></div>`;
}

/* ---------- certificate ---------- */
const VYTKY = {
  t01:'Electrolux (C): srovnání před–po bez kontrolní skupiny, malý a zkreslený dotazník',
  t02:'Deklarované vs. skutečné preference v dotaznících',
  t04:'Autobusové stanice (B): jen pokuta, chybí behaviorální či strukturální opatření',
  t05:'Praha–Ostrava (A*): tržní podíly z kapacity místo obsazenosti',
  t07:'Pojmenování limitů analýzy včas',
  t08:'Google Merchant Center (A): systémová vs. marginální chybovost, chybí kvantifikace dopadu',
  t09:'Procesní obhajitelnost výroku (BABY DIREKT)',
  finale:'Smysl klinické praxe'
};
function vCert(){
  const t = totals(); const adj = Math.max(0, Math.min(100, t.pct + (S.cred-50)/10)); const g = grade(adj);
  const fin = S.missions.finale;
  if(!fin || !fin.done){ go('map'); return; }
  app.innerHTML = `<div class="cert">
    <div class="kicker mono small" style="color:var(--stamp)">Competition Clinic · ECON MUNI</div>
    <h1>Certifikát o absolvování revizní praxe</h1>
    <p style="margin:0 auto">Tímto se potvrzuje, že</p>
    <h2 style="margin:10px 0">${esc(S.name)}${S.team?` <span class="muted" style="font-size:1rem">(${esc(S.team)})</span>`:''}</h2>
    <p style="margin:0 auto">uzavřel(a) ${t.done} z ${M.length} spisů s celkovým ziskem ${t.sc} z ${t.mx} bodů a kredibilitou ${S.cred}.</p>
    <div style="margin:22px 0"><span class="stamp ${adj>=50?'ok':''}" style="font-size:2.4rem;padding:8px 26px">${g}</span></div>
    <p class="small muted" style="margin:0 auto">Herní hodnocení (podíl bodů upravený o kredibilitu ±5 p. b.). Nenahrazuje hodnocení předmětu, které uděluje garant na základě projektu, prezentace a diskuse s komisí.</p>
  </div>
  <div class="card" style="margin-top:18px"><h3>Přehled spisů</h3><div class="tablewrap"><table><tr><th>Spis</th><th class="n">Body / odemčené maximum</th><th class="n">% z odemčených</th><th class="n">Zamčeno</th></tr>
   ${M.map(m=>{const s=S.missions[m.id]; const um = s&&s.done? s.max-(s.lockedPts||0) : 0; return `<tr><td>${esc(m.week)} – ${esc(m.title)}</td><td class="n">${s&&s.done?s.score+'/'+um:'–'}</td><td class="n">${s&&s.done?fmt(s.score/Math.max(1,um)*100,0):'–'}</td><td class="n">${s&&s.done?(s.lockedPts||0)+' b.':'–'}</td></tr>`}).join('')}
  </table></div></div>
  <div class="card" style="margin-top:18px"><h3>Co si odnést ke zkoušce</h3>
   ${(()=>{ const weak = M.filter(m=>{ const st=S.missions[m.id]; if(!st||!st.done) return false; const a = m.attack && st.att!=null && !m.attack.options[st.att].ok; const c = m.commission && st.com!=null && !m.commission.options[st.com].ok; const pc = st.score/Math.max(1,st.max-(st.lockedPts||0)) < .7; return a||c||pc; });
     return weak.length ? `<p class="small">Spisy, kde jsi neobstál(a) u protistrany nebo komise, nebo máš méně než 70 % z odemčených úloh. Projdi si je znovu:</p><ul class="check">${weak.map(m=>{ const st=S.missions[m.id]; const why=[]; if(m.attack&&st.att!=null&&!m.attack.options[st.att].ok) why.push('protistrana'); if(m.commission&&st.com!=null&&!m.commission.options[st.com].ok) why.push('komise'); if(st.score/Math.max(1,st.max-(st.lockedPts||0))<.7) why.push('úlohy pod 70 %'); return `<li><label><input type="checkbox"> <b>${esc(m.week)} – ${esc(m.title)}</b> <span class="small muted">(${why.join(', ')})</span><br><span class="small">${m.takeaway||''}</span></label></li>`; }).join('')}</ul>` : '<p class="small">Žádné slabé místo: u protistrany i komise jsi všude obstál(a) a máš alespoň 70 % z odemčených úloh. Ke zkoušce si zopakuj hlavně vlastní projekt.</p>'; })()}
  </div>
  <div class="card" style="margin-top:18px"><h3>Výtky komise 2025, které jsi odvrátil(a)</h3>
   <p class="small muted">Karty komise jsou postavené na skutečných výtkách k projektům roku 2025. Zelená = v kampani jsi obstál(a).</p>
   <div class="tablewrap"><table><tr><th>Spis</th><th>Výtka / otázka komise</th><th class="n">Výsledek</th></tr>
   ${M.filter(m=>m.commission).map(m=>{ const st=S.missions[m.id]; const done=st&&st.done&&st.com!=null; const ok=done&&m.commission.options[st.com].ok;
     return `<tr><td>${esc(m.week)}</td><td>${VYTKY[m.id]?`<b>${VYTKY[m.id]}</b><br>`:''}<span class="small muted">${esc(m.commission.who)}: ${m.commission.text}</span></td><td class="n">${done?(ok?'<span class="tag ok">odvráceno</span>':'<span class="tag red">neobstálo</span>'):'<span class="tag">neotevřeno</span>'}</td></tr>`; }).join('')}
   </table></div></div>
  <div class="card" style="margin-top:18px"><h3>Anketní lístek spolupráce (týmový režim)</h3>
   <p class="small">Simulace podmínky ze sylabu: každý člen týmu anonymně hodnotí ostatní 0–5 body. Při opakovaném hodnocení 0 nebo 1 bod se konečná známka člena sníží o 1–2 stupně oproti známce projektu. Zde: dvě taková hodnocení = −1 stupeň, tři a více = −2 stupně.</p>
   <div id="peer"></div>
   <div class="row noprint" style="margin-top:10px"><button class="btn ghost" id="addp">Přidat člena</button><button class="btn" id="expc">Export výsledků</button></div></div>
  <div class="row noprint" style="margin-top:16px"><button class="btn" data-go="map">Zpět na spisy</button><button class="btn ghost" id="print">Tisk / uložit jako PDF</button></div>`;
  document.getElementById('print').addEventListener('click',()=>{ try{ window.print(); }catch(e){ toast('Tisk není v tomto prostředí dostupný. Použij Ctrl+P.'); } });
  const G='ABCDEF';
  if(!S.peer || !S.peer.length) S.peer = [{n:S.name, r:''}];
  const renderPeer = ()=>{
    document.getElementById('peer').innerHTML = `<div class="tablewrap"><table><tr><th>Člen týmu</th><th>Obdržená hodnocení (0–5, oddělená čárkou)</th><th class="n">Známka</th></tr>${S.peer.map((p,i)=>{
      const rs = String(p.r).split(/[,;\s]+/).filter(x=>x!=='').map(Number).filter(x=>!isNaN(x) && x>=0 && x<=5);
      const low = rs.filter(x=>x<=1).length; const down = low>=3?2:low>=2?1:0; const gi = Math.min(5, G.indexOf(g)+down);
      return `<tr><td><input class="pn" data-i="${i}" value="${esc(p.n)}" aria-label="Jméno"></td><td><input class="pr" data-i="${i}" value="${esc(p.r)}" placeholder="např. 4, 5, 1" aria-label="Hodnocení"></td><td class="n"><b>${G[gi]}</b>${down?` <span class="small" style="color:var(--stamp)">(−${down})</span>`:''}</td></tr>`; }).join('')}</table></div>`;
    document.querySelectorAll('#peer input').forEach(x=>x.addEventListener('change',()=>{ const p=S.peer[+x.dataset.i]; if(x.classList.contains('pn')) p.n=x.value; else p.r=x.value; save(); renderPeer(); }));
  };
  renderPeer();
  document.getElementById('addp').addEventListener('click',()=>{ if(S.peer.length>=6){ toast('Tým má nejvýš 6 členů.'); return; } S.peer.push({n:'',r:''}); save(); renderPeer(); });
  document.getElementById('expc').addEventListener('click',()=>{
    const L=['Competition Clinic – výsledky kampaně', `${S.name}${S.team?' / tým '+S.team:''} · role: ${ROLES[role()].name}`, `Body: ${t.sc}/${t.mx} · kredibilita ${S.cred} · herní známka ${g}`, '', 'Spisy:'];
    M.forEach(m=>{ const s=S.missions[m.id]; L.push(`- ${m.week} ${m.title}: ${s&&s.done? s.score+'/'+s.max : 'neuzavřeno'}`); });
    L.push('', 'Anketní lístek:'); S.peer.forEach(p=>L.push(`- ${p.n||'(bez jména)'}: ${p.r||'–'}`));
    L.push('', 'Herní hodnocení nenahrazuje hodnocení předmětu A–F.');
    download('klinika-vysledky.txt', L.join('\n'));
  });
}

render();
})();
