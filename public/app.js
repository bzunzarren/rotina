{
const MODS={run:['Corrida','#d6283b'],bike:['Pedal','#e07a00'],nat:['Natação','#0a8fb3'],musc:['Musculação','#4b5d73'],pil:['Pilates','#d14d8b'],jiu:['Jiu-jitsu','#1d3fa6'],fut:['Futevôlei','#b88a00'],rest:['Descanso','#6b7a8c'],outro:['Outro','#3f8f6b']};
const ADDMODS=['run','bike','nat','musc','pil','jiu','fut','outro'];
const DAYS=['Seg','Ter','Qua','Qui','Sex','Sáb','Dom'];
const FULL=['Segunda','Terça','Quarta','Quinta','Sexta','Sábado','Domingo'];
const WHO=['a','b'];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pad=n=>String(n).padStart(2,'0');
const iso=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const parse=k=>{const [y,m,d]=k.split('-').map(Number);return new Date(y,m-1,d)};
const addD=(k,n)=>{const d=parse(k);d.setDate(d.getDate()+n);return iso(d)};
const dow=k=>(parse(k).getDay()+6)%7;
const fmt=k=>{const d=parse(k);return pad(d.getDate())+'/'+pad(d.getMonth()+1)};
const num=(v,dec=1)=>{const n=Math.round((+v||0)*10**dec)/10**dec;return String(n).replace('.',',')};
const toNum=v=>{const n=parseFloat(String(v??'').replace(',','.'));return isFinite(n)&&n>0?n:0};
const uid=()=>Math.random().toString(36).slice(2,9);

// ---- Plano (vem da planilha treino.xlsx) ----
const today=iso(new Date());
const wkStart=k=>addD(k,-dow(k));            // semana de segunda a domingo
let PLAN=[],FIRST=today,LASTP=today,PLAN_ERR='';
const norm=s=>String(s??'').normalize('NFD').replace(/[̀-ͯ]/g,'').trim().toLowerCase();
const MODMAP=[[/corr/,'run'],[/pedal|bike|bicic|ciclis/,'bike'],[/nata/,'nat'],[/muscula/,'musc'],[/pilat/,'pil'],[/jiu/,'jiu'],[/fute/,'fut'],[/descan/,'rest']];
const modOf=t=>{const n=norm(t);for(const [r,m] of MODMAP)if(r.test(n))return m;return 'outro'};
function cellDate(v){
  if(typeof v==='number'){const d=new Date(Math.round((v-25569)*864e5));return d.getUTCFullYear()+'-'+pad(d.getUTCMonth()+1)+'-'+pad(d.getUTCDate())}
  const m=String(v??'').match(/(\d{1,2})\/(\d{1,2})\/(\d{2,4})/);if(m)return (m[3].length===2?'20'+m[3]:m[3])+'-'+pad(m[2])+'-'+pad(m[1]);
  const m2=String(v??'').match(/(\d{4})-(\d\d)-(\d\d)/);return m2?m2[0]:null;
}
function cellTime(v){
  if(typeof v==='number'){const mins=Math.round((v%1)*1440);return pad(Math.floor(mins/60))+':'+pad(mins%60)}
  const s=String(v??'').trim();const m=s.match(/^(\d{1,2})[:h](\d{2})?/);return m?pad(m[1])+':'+(m[2]||'00'):s;
}
function minutesOf(mod,txt){
  if(mod==='pil')return 60;if(mod==='musc'||mod==='rest')return 0;
  const t=String(txt);const til=t.match(/~\s*(\d+)\s*'/);const first=t.match(/(\d+)\s*'/);
  if(mod==='bike')return first?+first[1]:0;
  return til?+til[1]:first?+first[1]:0;
}
function metersOf(txt){let m=0;String(txt).replace(/(?:(\d+)\s*x\s*)?(\d+)\s*m\b/gi,(_,x,v)=>{m+=(+x||1)*(+v);return ''});return m}
async function loadPlan(){
  const r=await fetch(window.CONFIG.planilha,{cache:'no-cache'});if(!r.ok)throw new Error('Não achei a planilha '+window.CONFIG.planilha);
  const wb=XLSX.read(await r.arrayBuffer(),{type:'array'});
  const ws=wb.Sheets['Cronograma']||wb.Sheets[wb.SheetNames[0]];
  const rows=XLSX.utils.sheet_to_json(ws,{header:1,raw:true,defval:''});
  const hi=rows.findIndex(r=>r.some(c=>norm(c)==='data')&&r.some(c=>norm(c)==='modalidade'));if(hi<0)throw new Error('A planilha precisa das colunas Data e Modalidade');
  const H=rows[hi].map(norm),col=n=>H.findIndex(h=>h.startsWith(n));
  const cD=col('data'),cM=col('modalidade'),cT=col('treino'),cH=col('horario'),cO=col('observ');
  const seen={};const out=[];
  for(const r of rows.slice(hi+1)){
    const date=cellDate(r[cD]);if(!date||!String(r[cM]).trim())continue;
    const mod=modOf(r[cM]),title=String(cT>=0?r[cT]:'').trim()||String(r[cM]).trim();
    const key=date+'|'+mod;const n=seen[key]=(seen[key]||0)+1;
    out.push({id:key+'|'+n,date,mod,label:String(r[cM]).trim(),t:cH>=0?cellTime(r[cH]):'',title,obs:String(cO>=0?r[cO]:'').trim(),dur:minutesOf(mod,title),m:mod==='nat'?metersOf(title):0});
  }
  if(!out.length)throw new Error('A planilha não tem treinos');
  PLAN=out;FIRST=out.reduce((a,x)=>x.date<a?x.date:a,out[0].date);LASTP=out.reduce((a,x)=>x.date>a?x.date:a,out[0].date);
}
const allDays=(to)=>{const r=[];for(let k=FIRST;k<=to;k=addD(k,1))r.push(k);return r};
function fixedFor(who,k){
  const P=window.PESSOAS[who];if(!P||!P.fixos||k<FIRST||k>LASTP)return [];
  return P.fixos.filter(f=>f[0]===dow(k)).map(f=>({id:'f'+k+f[2]+f[1],date:k,mod:f[2],t:f[1],title:f[3],obs:'',dur:f[4],fixed:true}));
}
const sortKey=t=>{if(/^\d\d:\d\d$/.test(t)){const [h,m]=t.split(':').map(Number);return h*60+m}
  if(/manh/i.test(t))return 7*60;if(/ap[oó]s/i.test(t))return 5*60+1;if(/tarde/i.test(t))return 15*60;if(/noite/i.test(t))return 19*60;return 12*60};

// ---- Estado ----
let token=null,me=null;try{token=localStorage.getItem('rotina-token');me=localStorage.getItem('rotina-who')}catch(e){}
const STATES={};let baseUpd=0,viewWho='a',sel=today;
const SV=5; // versão dos dados (5 = plano lido da planilha)
const blank=()=>({v:SV,done:{},extras:[],metas:{},moved:{},upd:0});
function prep(st){if(!st||st.v!==SV)return blank();st.done=st.done||{};st.extras=st.extras||[];st.metas=st.metas||{};st.moved=st.moved||{};return st}
const S=()=>STATES[viewWho];
const readonly=()=>viewWho!==me;
const nome=w=>window.PESSOAS[w].nome;

function itemsOf(who,k){
  const st=STATES[who];
  const plan=[...PLAN.filter(p=>p.date===k),...fixedFor(who,k)].map(p=>({...p,...(st.done[p.id]||{status:'todo'})}));
  // Treinos remanejados de outro dia ("Não fiz")
  for(const [nid,m] of Object.entries(st.moved||{}))if(m.to===k)plan.push({...m.src,id:nid,date:k,moved:true,from:m.from,...(st.done[nid]||{status:'todo'})});
  for(const p of plan){const m=st.moved&&st.moved[p.id+'@m'];if(m)p.movedTo=m.to}
  const ex=st.extras.filter(e=>e.date===k).map(e=>({...e,status:'done',extra:true,t:''}));
  return [...plan.sort((a,b)=>sortKey(a.t)-sortKey(b.t)),...ex];
}
const countable=i=>i.mod!=='rest';
// Metas da semana: km (corrida, natação), minutos (pedal) e dias (musculação, pilates)
const GOALS=[{mod:'run',unit:'km'},{mod:'bike',unit:'min'},{mod:'nat',unit:'km'},{mod:'musc',unit:'dias'},{mod:'pil',unit:'dias'}];
const isKm=m=>m==='run'||m==='nat';
const fmtU=(v,u)=>u==='km'?num(v)+' km':u==='min'?num(v,0)+' min':num(v,0)+(v==1?' dia':' dias');
const weekDays=w=>[...Array(7)].map((_,i)=>addD(w,i));
// Meta padrão da semana: tirada da planilha (pedal = minutos previstos, natação = metros previstos, musculação/pilates = dias previstos)
function planGoals(w){
  const g={run:0,bike:0,nat:0,musc:0,pil:0},dm=new Set(),dp=new Set();
  for(const p of PLAN)if(wkStart(p.date)===w){if(p.mod==='bike')g.bike+=p.dur;if(p.mod==='nat')g.nat+=p.m/1000;if(p.mod==='musc')dm.add(p.date);if(p.mod==='pil')dp.add(p.date)}
  g.nat=Math.round(g.nat*10)/10;g.musc=dm.size;g.pil=dp.size;return g;
}
function weekTotals(who,w){
  const v={run:0,bike:0,nat:0,musc:0,pil:0},days={musc:new Set(),pil:new Set()};
  for(const k of weekDays(w))for(const i of itemsOf(who,k))if(i.status==='done'){
    if(isKm(i.mod))v[i.mod]+=toNum(i.km);else if(i.mod==='bike')v.bike+=toNum(i.min);else if(days[i.mod])days[i.mod].add(k)}
  v.musc=days.musc.size;v.pil=days.pil.size;
  const M=STATES[who].metas,own=M[w]||{};
  // corrida: vale a última meta que a pessoa definiu antes desta semana
  const prev=Object.keys(M).filter(x=>x<w&&M[x].run!=null).sort().pop();
  const g={...planGoals(w),run:prev?M[prev].run:window.CONFIG.metaCorridaKm,...own};
  return {v,g};
}

// ---- Servidor ----
async function api(path,opt={}){
  const r=await fetch(path,{...opt,headers:{'content-type':'application/json',...(token?{authorization:'Bearer '+token}:{})}});
  let b={};try{b=await r.json()}catch(e){}
  if(r.status===401&&path!=='/api/login'){logout();throw new Error('auth')}
  return {status:r.status,body:b};
}
async function fetchState(w){const {status,body}=await api('/api/state?who='+w);if(status!==200)throw new Error(body.error||'erro');return body.state}
function cacheMine(){try{localStorage.setItem('rotina-state5-'+me,JSON.stringify(STATES[me]))}catch(e){}}
function syncMsg(t){const e=document.getElementById('sync');e.hidden=!t;e.textContent=t||''}
let pushTimer=null,pushing=false;
function save(){
  STATES[me].upd=Date.now();cacheMine();syncMsg('Salvando…');
  clearTimeout(pushTimer);pushTimer=setTimeout(push,700);
}
async function push(){
  if(pushing){clearTimeout(pushTimer);pushTimer=setTimeout(push,700);return}
  pushing=true;
  try{
    const {status,body}=await api('/api/state',{method:'PUT',body:JSON.stringify({state:STATES[me],base:baseUpd})});
    if(status===200){baseUpd=body.upd;syncMsg('')}
    else if(status===409){STATES[me]=prep(body.state);baseUpd=body.state.upd;cacheMine();syncMsg('Atualizado com o que foi marcado em outro aparelho.');render()}
    else syncMsg('Não salvou: '+(body.error||status)+'. Tento de novo na próxima marcação.');
  }catch(e){if(e.message!=='auth')syncMsg('Sem internet — salvo no celular, envio quando voltar.')}
  pushing=false;
}
window.addEventListener('online',()=>{if(me&&STATES[me]&&STATES[me].upd>baseUpd)push()});

// ---- Tela ----
let asking=null; // {id} do treino esperando km/min
let adding=false,histN=14;
function render(){
  if(!S())return;
  const ro=readonly(),n=nome(viewWho),w=wkStart(sel);
  document.getElementById('who').innerHTML=WHO.map(x=>`<button data-who="${x}" aria-pressed="${x===viewWho}">${esc(nome(x))}${x===me?' (você)':''}</button>`).join('');
  const roEl=document.getElementById('ro');roEl.hidden=!ro;roEl.textContent=`Vendo a rotina de ${n} — só leitura.`;
  document.querySelectorAll('.mine').forEach(x=>x.hidden=ro);
  const pre=document.getElementById('pre');
  pre.hidden=!(PLAN_ERR||today<FIRST||today>LASTP);
  pre.textContent=PLAN_ERR?'Problema na planilha: '+PLAN_ERR:today<FIRST?`Os treinos começam ${FULL[dow(FIRST)].toLowerCase()}, ${fmt(FIRST)}.`:`A planilha de treino vai só até ${fmt(LASTP)}. Atualize o treino.xlsx pra continuar.`;
  document.getElementById('title').textContent=(ro?n:'Meu dia')+(sel===today?' — hoje':'');
  document.getElementById('sub').textContent=`${FULL[dow(sel)]}, ${fmt(sel)}`;
  const minW=wkStart(FIRST),maxW=[wkStart(LASTP),wkStart(today)].sort().pop();
  document.getElementById('wks').innerHTML=`<button data-nav="-7" ${w<=minW?'disabled':''} aria-label="Semana anterior">‹</button><b>${fmt(w)} a ${fmt(addD(w,6))}</b><button data-nav="7" ${w>=maxW?'disabled':''} aria-label="Próxima semana">›</button>`;
  document.getElementById('tabs').innerHTML=weekDays(w).map(k=>{
    const it=itemsOf(viewWho,k).filter(countable),dn=it.filter(x=>x.status==='done').length;const p=it.length?Math.round(dn/it.length*100):0;
    return `<button class="tab${k===today?' hoje':''}" data-k="${k}" aria-pressed="${k===sel}">${k===today?'Hoje':DAYS[dow(k)]}<small>${fmt(k)}</small><span class="mini"><i style="width:${p}%"></i></span></button>`}).join('');
  const its=itemsOf(viewWho,sel),cnt=its.filter(countable),dn=cnt.filter(i=>i.status==='done').length;
  const wt=weekTotals(viewWho,w);
  document.getElementById('score').innerHTML=`<div><b>${dn}/${cnt.length}</b><span>treinos feitos no dia</span></div><div><b>${num(wt.v.run)}<small>/${num(+wt.g.run||0)} km</small></b><span>corrida na semana</span></div><div><b>${num(wt.v.bike,0)}<small>/${num(+wt.g.bike||0,0)} min</small></b><span>pedal na semana</span></div>`;
  document.getElementById('line').innerHTML=its.length?its.map(card).join(''):`<li class="hint" style="padding:10px 0">${sel>LASTP?'Ainda não tem treino na planilha pra este dia.':'Sem treino neste dia.'}</li>`;
  renderAdd();renderGoals();renderHist();
}
function card(i){
  const [n,c]=MODS[i.mod]||MODS.outro;const ro=readonly();
  if(i.mod==='rest')return `<li class="ev" style="--c:${c}"><time>—</time><span class="dot"></span><div class="box"><div class="k">${n}</div><div class="t">${esc(i.title)}</div></div></li>`;
  const cls=i.status==='done'?' done':i.status==='miss'?' miss':'';
  let title=i.title,desc='';
  if(i.mod==='musc'&&!i.extra)title='Musculação';
  else if(i.mod==='bike'&&!i.extra)title=`Pedal — ${i.dur} min`;
  else if(i.mod==='run'||i.mod==='nat')desc=i.extra?'':i.title;
  if(i.mod==='run'&&!i.extra)title=/brick/i.test(i.title)?`Corrida (brick) — ${i.dur} min`:`Corrida — ~${i.dur} min`;
  if(i.mod==='nat'&&!i.extra)title=`Natação — ~${i.dur} min`;
  if(i.extra)title=`${n}${i.note?' — '+i.note:''}`;
  const res=i.status==='done'?[isKm(i.mod)&&toNum(i.km)?num(i.km)+' km':'',(i.mod==='bike'||i.extra)&&toNum(i.min)?num(i.min,0)+' min':''].filter(Boolean).join(' · '):'';
  let acts='';
  if(ro)acts=`<span class="chip" style="--c:${i.status==='done'?c:'#888'}">${i.status==='done'?'Feito'+(res?' · '+res:''):i.status==='miss'?'Não fez'+(i.movedTo?` → ${DAYS[dow(i.movedTo)]} ${fmt(i.movedTo)}`:''):'A fazer'}</span>`;
  else if(asking===i.id){const isRun=isKm(i.mod);const cur=isRun?(toNum(i.km)?num(i.km):''):(toNum(i.min)?num(i.min,0):(i.dur||''));
    acts=`<form class="ask" data-i="${i.id}"><label>${isRun?'Quantos km?':'Quantos minutos?'}<input name="v" inputmode="decimal" value="${cur}" placeholder="${isRun?(i.mod==='nat'?'ex: 0,8':'ex: 3,5'):''}" required></label><button class="ok" type="submit">Salvar</button><button type="button" data-a="cancel">Cancelar</button></form>`}
  else if(i.extra)acts=`<span class="chip" style="--c:${c}">Feito${res?' · '+res:''}</span><button data-a="edit" data-i="${i.id}">Editar</button><button data-a="delx" data-i="${i.id}">Remover</button>`;
  else if(i.status==='todo')acts=`<button class="ok" data-a="done" data-i="${i.id}">Fiz</button><button data-a="miss" data-i="${i.id}">Não fiz</button>`;
  else acts=`<span class="chip" style="--c:${i.status==='done'?c:'#888'}">${i.status==='done'?'Feito'+(res?' · '+res:''):'Não fiz'+(i.movedTo?` → foi pra ${DAYS[dow(i.movedTo)]} ${fmt(i.movedTo)}`:i.fixed?'':' · sem dia livre pra remanejar')}</span>${i.status==='done'&&(isKm(i.mod)||i.mod==='bike')?`<button data-a="edit" data-i="${i.id}">Editar ${isKm(i.mod)?'km':'min'}</button>`:''}<button data-a="undo" data-i="${i.id}">Desfazer</button>`;
  return `<li class="ev${cls}" style="--c:${c}"><time>${esc(/^\d\d:\d\d$/.test(i.t)?i.t:'')}</time><span class="dot"></span><div class="box"><div class="k">${n}${i.t&&!/^\d\d:\d\d$/.test(i.t)?' · '+esc(i.t):''}${i.fixed?' · horário fixo':''}${i.extra?' · treino extra':''}${i.moved?` · remanejado de ${DAYS[dow(i.from)]} ${fmt(i.from)}`:''}</div><div class="t">${esc(title)}</div>${desc?`<div class="d">${esc(desc)}</div>`:''}${i.obs?`<div class="why">${esc(i.obs)}</div>`:''}<div class="acts">${acts}</div></div></li>`;
}
function renderAdd(){
  const el=document.getElementById('addw');if(readonly()){el.innerHTML='';return}
  if(!adding){el.innerHTML=`<button class="dayoff" id="addb">+ Adicionar treino feito neste dia</button>`;return}
  el.innerHTML=`<form class="addf" id="addf"><h3>Treino extra — ${fmt(sel)}</h3>
    <label>Modalidade<select name="mod">${ADDMODS.map(m=>`<option value="${m}">${MODS[m][0]}</option>`).join('')}</select></label>
    <label class="km">Km<input name="km" inputmode="decimal" placeholder="ex: 2"></label>
    <label class="mn">Minutos<input name="min" inputmode="numeric" placeholder="ex: 20"></label>
    <label class="wide">Observação (opcional)<input name="note" maxlength="60"></label>
    <div class="acts"><button class="ok" type="submit" style="--c:var(--brand)">Salvar</button><button type="button" id="addc">Cancelar</button></div></form>`;
  syncAddForm();
}
function syncAddForm(){const f=document.getElementById('addf');if(!f)return;f.querySelector('.km').hidden=!isKm(f.mod.value);f.querySelector('.mn').firstChild.textContent=f.mod.value==='bike'?'Minutos':'Minutos (opcional)'}
function renderGoals(){
  const ro=readonly();
  const w=wkStart(sel);document.getElementById('gtitle').textContent=`Metas da semana · ${fmt(w)} a ${fmt(addD(w,6))}`;
  document.getElementById('goals').innerHTML=[0].map(()=>{const t=weekTotals(viewWho,w);
    const bar=(v,g,c)=>`<div class="bar" style="--c:${c}"><i style="width:${g?Math.min(100,v/g*100):0}%"></i></div>`;
    const ed=ro?'':`<details class="wkd"><summary>Ajustar meta</summary><form class="goalf" data-w="${w}">${GOALS.map(G=>`<label>${MODS[G.mod][0]} (${G.unit})<input name="${G.mod}" inputmode="decimal" value="${G.unit==='km'?num(+t.g[G.mod]||0):+t.g[G.mod]||0}"></label>`).join('')}<button class="ok" type="submit" style="--c:var(--brand)">Salvar</button></form></details>`;
    return `<div class="goal">
      ${GOALS.filter(G=>(+t.g[G.mod]||0)>0||t.v[G.mod]>0).map(G=>{const v=t.v[G.mod],g=+t.g[G.mod]||0;return `<div class="grow"><span>${MODS[G.mod][0]}</span>${bar(v,g,MODS[G.mod][1])}<span>${G.unit==='km'?num(v):num(v,0)} / ${fmtU(g,G.unit)}</span></div>`}).join('')}${ed}</div>`}).join('');
}
function renderHist(){
  const ready=WHO.every(w=>STATES[w]);if(!ready)return;
  // Totais por modalidade
  const mods=['run','bike','nat','musc','pil','jiu','fut'];
  const DATES=allDays([LASTP,today].sort().pop());
  const tot={};for(const w of WHO){tot[w]={};for(const k of DATES)for(const i of itemsOf(w,k)){if(!countable(i))continue;const t=tot[w][i.mod]=tot[w][i.mod]||{p:0,d:0};if(!i.extra&&!i.moved)t.p++;if(i.status==='done')t.d++}}
  const kmT=(w,m='run')=>DATES.reduce((a,k)=>a+itemsOf(w,k).filter(i=>i.status==='done'&&i.mod===m).reduce((s,i)=>s+toNum(i.km),0),0);
  const minT=w=>DATES.reduce((a,k)=>a+itemsOf(w,k).filter(i=>i.status==='done'&&i.mod==='bike').reduce((s,i)=>s+toNum(i.min),0),0);
  const rows=mods.filter(m=>WHO.some(w=>tot[w][m])).map(m=>`<tr><td>${MODS[m][0]}</td>${WHO.map(w=>{const t=tot[w][m];return `<td>${t?`${t.d}${t.p?' / '+t.p:''}`:'—'}</td>`}).join('')}</tr>`).join('');
  document.getElementById('tot').innerHTML=`<table><thead><tr><th>Treinos feitos</th>${WHO.map(w=>`<th>${esc(nome(w))}</th>`).join('')}</tr></thead><tbody>${rows}
    <tr><td>Corrida (km)</td>${WHO.map(w=>`<td><b>${num(kmT(w))} km</b></td>`).join('')}</tr>
    <tr><td>Pedal (min)</td>${WHO.map(w=>`<td><b>${num(minT(w),0)} min</b></td>`).join('')}</tr>
    <tr><td>Natação (km)</td>${WHO.map(w=>`<td><b>${num(kmT(w,'nat'))} km</b></td>`).join('')}</tr></tbody></table>
    <p class="hint">Desde ${fmt(FIRST)}. Feitos / previstos na planilha. Treinos extras contam como feitos.</p>`;
  if(today<FIRST){document.getElementById('hist').innerHTML='<p class="hint">O histórico começa a aparecer no primeiro dia de treino.</p>';return}
  const allD=DATES.filter(k=>k<=today).reverse(),days=allD.slice(0,histN);
  const chip=i=>{const [n,c]=MODS[i.mod]||MODS.outro;const st=i.status==='done'?'✓':i.status==='miss'?'✗':'·';
    const x=i.status==='done'?(isKm(i.mod)&&toNum(i.km)?' '+num(i.km)+'km':i.mod==='bike'&&toNum(i.min)?' '+num(i.min,0)+'min':''):'';
    return `<span class="hc ${i.status}" style="--c:${c}">${st} ${n}${x}${i.extra?' +':''}${i.moved?' ↪':''}</span>`};
  document.getElementById('hist').innerHTML=`<div class="hrow hhead"><span></span>${WHO.map(w=>`<b>${esc(nome(w))}</b>`).join('')}</div>`+days.map(k=>
    `<div class="hrow"><span class="hd"><b>${DAYS[dow(k)]}</b> ${fmt(k)}</span>${WHO.map(w=>{const it=itemsOf(w,k);
      return `<div>${it.some(i=>i.mod==='rest')&&it.length===1?'<span class="hint">Descanso</span>':it.filter(countable).map(chip).join('')}</div>`}).join('')}</div>`).join('')+
    (allD.length>histN?`<button class="more" id="more">Mostrar mais dias</button>`:'')+
    `<p class="hint">✓ feito · ✗ não fez · • não marcado · + treino extra · ↪ remanejado</p>`;
}

// ---- Ações ----
function mark(id,patch){const st=STATES[me];if(patch===null)delete st.done[id];else st.done[id]={...(st.done[id]||{}),...patch};save();render()}
// Escolhe o dia mais leve que sobra na semana (a partir de amanhã do treino e nunca antes de hoje)
function pickDay(it){
  let start=addD(it.date,1);if(start<today)start=today;
  const cands=weekDays(wkStart(start)).filter(k=>k>=start);
  let best=null,bs=1e9;
  for(const k of cands){const its=itemsOf(me,k);
    const sc=its.filter(countable).length+(its.some(x=>x.mod===it.mod&&x.status!=='miss')?3:0)+(its.some(x=>x.mod==='rest')?20:0); // descanso só em último caso
    if(sc<bs){bs=sc;best=k}}
  return best;
}
function dropMoves(id){const st=STATES[me];const nid=id+'@m';if(st.moved[nid]){dropMoves(nid);delete st.moved[nid];delete st.done[nid]}}
function miss(it){
  const st=STATES[me];st.done[it.id]={status:'miss',at:Date.now()};dropMoves(it.id);
  if(!it.fixed){const to=pickDay(it);if(to)st.moved[it.id+'@m']={to,from:it.date,src:{mod:it.mod,t:it.t,title:it.title,obs:it.obs,dur:it.dur}}}
  save();render();
}
document.getElementById('line').addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b||readonly())return;const a=b.dataset.a,id=b.dataset.i;
  if(a==='cancel'){asking=null;render();return}
  if(!id)return;
  const it=itemsOf(me,sel).find(i=>i.id===id);if(!it)return;
  if(a==='done'||a==='edit'){if(isKm(it.mod)||it.mod==='bike'||(it.extra&&a==='edit')){asking=id;render();const inp=document.querySelector('form.ask input');if(inp){inp.focus();inp.select()}}else mark(id,{status:'done',at:Date.now()})}
  else if(a==='miss')miss(it);
  else if(a==='undo'){dropMoves(id);mark(id,null)}
  else if(a==='delx'){STATES[me].extras=STATES[me].extras.filter(x=>x.id!==id);save();render()}
});
document.getElementById('line').addEventListener('submit',e=>{
  const f=e.target.closest('form.ask');if(!f)return;e.preventDefault();
  const id=f.dataset.i,it=itemsOf(me,sel).find(i=>i.id===id);const v=toNum(f.v.value);if(!v){f.v.focus();return}
  asking=null;
  if(it.extra){const x=STATES[me].extras.find(e=>e.id===id);if(x){if(isKm(it.mod))x.km=v;else x.min=v}save();render();return}
  mark(id,{status:'done',at:it.status==='done'&&it.at?it.at:Date.now(),...(isKm(it.mod)?{km:v}:{min:v})});
});
document.getElementById('addw').addEventListener('click',e=>{
  if(e.target.id==='addb'){adding=true;renderAdd();return}
  if(e.target.id==='addc'){adding=false;renderAdd()}
});
document.getElementById('addw').addEventListener('change',e=>{if(e.target.name==='mod')syncAddForm()});
document.getElementById('addw').addEventListener('submit',e=>{
  e.preventDefault();const f=e.target;const mod=f.mod.value,km=toNum(f.km.value),min=toNum(f.min.value);
  if(isKm(mod)&&!km){f.km.focus();return}
  if(mod==='bike'&&!min){f.min.focus();return}
  STATES[me].extras.push({id:'x'+uid(),date:sel,mod,km:isKm(mod)?km:0,min,note:f.note.value.trim(),at:Date.now()});
  adding=false;save();render();
});
document.getElementById('goals').addEventListener('submit',e=>{
  e.preventDefault();const f=e.target;if(readonly())return;
  const m={};for(const G of GOALS){const v=parseFloat(String(f[G.mod].value).replace(',','.'));m[G.mod]=isFinite(v)&&v>=0?v:0}
  STATES[me].metas[f.dataset.w]=m;save();render();
});
document.getElementById('tabs').addEventListener('click',e=>{const b=e.target.closest('[data-k]');if(!b)return;sel=b.dataset.k;asking=null;adding=false;render()});
document.getElementById('wks').addEventListener('click',e=>{const b=e.target.closest('[data-nav]');if(!b||b.disabled)return;const k=addD(wkStart(sel),+b.dataset.nav);sel=(today>=k&&today<=addD(k,6))?today:k;asking=null;adding=false;render()});
document.getElementById('hist').addEventListener('click',e=>{if(e.target.id==='more'){histN+=14;renderHist()}});
document.getElementById('cur').onclick=()=>{sel=clampToday();render()};
const clampToday=()=>today<FIRST?FIRST:today;
document.getElementById('who').addEventListener('click',e=>{
  const b=e.target.closest('[data-who]');if(!b||b.dataset.who===viewWho)return;
  viewWho=b.dataset.who;asking=null;adding=false;render();if(viewWho!==me)refreshOther();
});
async function refreshOther(){
  const o=WHO.find(x=>x!==me);
  try{STATES[o]=prep(await fetchState(o));render()}catch(e){}
}
setInterval(()=>{if(me&&!document.hidden)refreshOther()},60000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&me){refreshOther();checkMine()}});
async function checkMine(){
  if(pushing||(STATES[me]&&STATES[me].upd>baseUpd))return;
  try{const st=await fetchState(me);if(st&&st.upd>baseUpd&&st.v===SV){STATES[me]=prep(st);baseUpd=st.upd;cacheMine();render()}}catch(e){}
}

// ---- Login ----
const loginEl=document.getElementById('login');
function showLogin(){loginEl.hidden=false;document.getElementById('app').hidden=true;document.getElementById('pin').value='';document.getElementById('lerr').textContent=''}
document.getElementById('lf').addEventListener('submit',async e=>{
  e.preventDefault();const err=document.getElementById('lerr');err.textContent='Entrando…';
  try{
    const {status,body}=await api('/api/login',{method:'POST',body:JSON.stringify({name:document.getElementById('pin').value})});
    if(status!==200){err.textContent=body.error||'Não deu certo';return}
    token=body.token;me=body.who;try{localStorage.setItem('rotina-token',token);localStorage.setItem('rotina-who',me)}catch(x){}
    start();
  }catch(x){err.textContent='Sem conexão. Tente de novo.'}
});
function logout(){try{localStorage.removeItem('rotina-token');localStorage.removeItem('rotina-who')}catch(e){}token=null;me=null;showLogin()}
document.getElementById('out').onclick=logout;

let planReady=null;
async function start(){
  loginEl.hidden=true;document.getElementById('app').hidden=false;
  if(!planReady)planReady=loadPlan().catch(e=>{PLAN_ERR=e.message});
  await planReady;
  let cached=null;try{cached=JSON.parse(localStorage.getItem('rotina-state5-'+me)||'null')}catch(e){}
  STATES[me]=prep(cached);
  const o=WHO.find(x=>x!==me);STATES[o]=STATES[o]||blank();
  viewWho=me;sel=clampToday();render();
  try{
    const [mine,other]=await Promise.all([fetchState(me),fetchState(o)]);
    STATES[o]=prep(other);
    const srv=mine&&mine.v===SV?mine:null;
    baseUpd=mine?mine.upd:0;
    if(srv&&(!cached||srv.upd>=cached.upd)){STATES[me]=prep(srv);cacheMine()}
    else if(cached&&cached.upd>0){push()}
    render();
  }catch(e){if(e.message!=='auth')syncMsg('Sem internet — mostrando o que está salvo neste celular.')}
}
if(token&&me&&window.PESSOAS[me])start();else showLogin();
}
