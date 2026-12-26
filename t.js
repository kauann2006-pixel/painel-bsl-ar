/* Pixel do Meta do simulador (SIMULADOR BSL LIGHT, só do simulador).
   O cadastro sai como Lead padrão (é o que as campanhas otimizam); os outros saem com nome próprio (ContactSimulador...).
   A LP do totem usa outro Pixel (FORMULARIO PX), então não mistura. */
(function(){
  if(window.fbq) return; // o próprio site já carregou um Pixel
  // A troca de nome fica DENTRO da função oficial. Não trocar window.fbq por outra função: o arquivo do Meta
  // precisa achar a fila (queue) nela, senão os eventos ficam parados e nada chega ao Pixel.
  const nome=a=>{a=[].slice.call(a);
    if(a[0]==='track'&&a[1]==='Lead'&&window.__bslRepete){a[0]='trackCustom';a[1]='NovaSimulacaoSimulador'} // mesma pessoa simulando de novo não conta como lead novo
    else if(a[0]==='track'&&a[1]!=='PageView'&&a[1]!=='Lead'){a[0]='trackCustom';a[1]+='Simulador'}
    return a};
  !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){const a=nome(arguments);n.callMethod?n.callMethod.apply(n,a):n.queue.push(a)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
  fbq('init','2350912185695273');fbq('track','PageView');
})();
/* Rastreio BSL (Simulador): visitante, anúncio, etapas do quiz, escolhas, scroll, tempo e cliques.
   Envia eventos para a planilha (Apps Script) e eventos-chave para o Meta Pixel. */
(()=>{
const TRK = 'https://script.google.com/macros/s/AKfycbyDAGfg_WeW3i5JY9XMjlaIfyDHrEaqHDJRrfHUFiYq59LtfjGwUXRrvdJABcC-_oJI9Q/exec'; // URL do app da web do Apps Script (termina em /exec)
const PAGE = 'simulador';

const ls={g:k=>{try{return localStorage.getItem(k)}catch(e){return null}},s:(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}}};
const ss={g:k=>{try{return sessionStorage.getItem(k)}catch(e){return null}},s:(k,v)=>{try{sessionStorage.setItem(k,v)}catch(e){}}};
const rid=n=>{const a='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';let s='';for(let i=0;i<n;i++)s+=a[Math.floor(Math.random()*a.length)];return s};

// Visitante (fica no aparelho) e sessão (cada visita)
let vid=ls.g('bsl_vid');if(!vid){vid=rid(6);ls.s('bsl_vid',vid)}
let sid=ss.g('bsl_sid');const novaSessao=!sid;if(!sid){sid=rid(8);ss.s('bsl_sid',sid)}

// Origem: parâmetros do anúncio. Guarda a primeira origem da sessão.
const q=new URLSearchParams(location.search);
let src=null;try{src=JSON.parse(ss.g('bsl_src')||'null')}catch(e){}
if(!src||q.get('utm_source')){
  src={s:q.get('utm_source')||(document.referrer&&!document.referrer.includes(location.host)?new URL(document.referrer).hostname:'direto'),
       c:q.get('utm_campaign')||'',t:q.get('utm_term')||'',a:q.get('utm_content')||'',id:q.get('ad_id')||'',
       pl:q.get('utm_placement')||'',fb:q.get('fbclid')?1:0};
  ss.s('bsl_src',JSON.stringify(src));
}
const disp=/iPhone|Android.+Mobile|Mobile/i.test(navigator.userAgent)?'celular':(/iPad|Tablet|Android/i.test(navigator.userAgent)?'tablet':'computador');
const t0=Date.now();let ativo=0,ultimo=Date.now(),visivel=!document.hidden;
const tempoAtivo=()=>Math.round((ativo+(visivel?Date.now()-ultimo:0))/1000);
document.addEventListener('visibilitychange',()=>{if(document.hidden){ativo+=Date.now()-ultimo;visivel=false;evt('pausa','',tempoAtivo());flush(true)}else{ultimo=Date.now();visivel=true}});

// Fila de envio
let fila=[];
function evt(e,etapa='',valor=''){
  fila.push([Date.now(),vid,sid,PAGE,e,etapa,String(valor).slice(0,120),src.s,src.c,src.t,src.a,src.id,src.pl,disp,tempoAtivo()]);
  if(fila.length>=8)flush();
}
function flush(fim){
  if(!fila.length||!TRK.startsWith('http'))return;
  const body=JSON.stringify(fila);fila=[];
  if(fim&&navigator.sendBeacon){navigator.sendBeacon(TRK,new Blob([body],{type:'text/plain'}));return}
  fetch(TRK,{method:'POST',body,headers:{'Content-Type':'text/plain'},keepalive:true,mode:'no-cors'}).catch(()=>{});
}
setInterval(()=>flush(),5000);
addEventListener('pagehide',()=>{evt('saida',maxEtapa,`scroll ${maxScroll}%`);flush(true)});
let maxEtapa='',maxScroll=0;

const px=(n,p)=>{try{if(window.fbq)fbq('trackCustom',n,Object.assign({anuncio:src.a,campanha:src.c},p||{}))}catch(e){}};

// 1) Entrada
evt(novaSessao?'entrou':'recarregou','',document.referrer?new URL(document.referrer).hostname:'');

// 2) Etapas do simulador (cada tela conta uma vez)
const NOMES=['01 Início','02 Onde vai usar','03 Tipo de projeto','04 Tamanho','05 Distância','06 Necessidade','07 Formulário','08 Resultado',
  '04 Tamanho','05 Distância','07 Formulário','08 Resultado','06 Necessidade']; // as 5 últimas telas são do caminho Eventos / Locadora (metragem, modelo, contato, WhatsApp, necessidade)
const steps=[...document.querySelectorAll('section.step')];const TOTAL=8;
const vistas=new Set();
function marcar(){const i=steps.findIndex(s=>s.classList.contains('on'));if(i<0)return;const n=NOMES[i]||('Tela '+(i+1));
  if(vistas.has(n))return;vistas.add(n);if(n>maxEtapa)maxEtapa=n;evt('etapa',n,Math.round(parseInt(n)/TOTAL*100)+'%');
  // o site abre na tela 02 (sem capa): só conta como "iniciou" quem responde a primeira pergunta
  if(i===2||i===8)px('IniciouSimulacao');if(i===6||i===10)px('ChegouFormulario');
  if(i===10)form('apareceu');
  if(i===7&&vistas.has('07 Formulário')&&ldB&&!umaVez.has('apareceu'))form('pulou','contato já salvo');
  if(i===7||i===11){evt('enviou_form');flush()}}
const mo=new MutationObserver(marcar);steps.forEach(s=>mo.observe(s,{attributes:true,attributeFilter:['class']}));marcar();

// 3) Escolhas feitas no quiz (finalidade, projeto, necessidade)
document.addEventListener('click',e=>{const b=e.target.closest('#opts .opt,#cens button,#cens .cen,#necs .opt,#evNecs .opt');if(!b)return;
  const t=(b.querySelector('b')||b).textContent.trim();const onde=b.closest('#opts')?'finalidade':b.closest('#necs,#evNecs')?'necessidade':'projeto';evt('escolha',onde,t)},true);

// 3b) Formulário, passo a passo: apareceu, tocou, erro, WhatsApp ok, nome ok; e quem pulou porque já deixou contato antes
const umaVez=new Set();const form=(p,v)=>{if(umaVez.has(p))return;umaVez.add(p);evt('form_'+p,'',v||'')};
const ldB=document.getElementById('ldB'),fNome=document.getElementById('fNome'),fErr=document.getElementById('err');
if(ldB)new MutationObserver(()=>{if(!ldB.hidden)form('apareceu')}).observe(ldB,{attributes:true,attributeFilter:['hidden']});
if(fNome)new MutationObserver(()=>{if(!fNome.hidden)form('whats_ok')}).observe(fNome,{attributes:true,attributeFilter:['hidden']});
if(fErr)new MutationObserver(()=>{if(fErr.textContent)form('erro',fErr.textContent)}).observe(fErr,{childList:true});
['tel','evTel'].forEach(id=>{const c=document.getElementById(id);if(c)c.addEventListener('input',()=>form('digitou'))});
const evErr=document.getElementById('evErr');if(evErr)new MutationObserver(()=>{if(evErr.textContent)form('erro',evErr.textContent)}).observe(evErr,{childList:true});

// 4) Rolagem e tempo ativo
const marcos=[25,50,75,90];
addEventListener('scroll',()=>{const h=document.documentElement;const p=Math.round((h.scrollTop+innerHeight)/h.scrollHeight*100);
  if(p>maxScroll){maxScroll=Math.min(100,p);marcos.forEach(m=>{if(maxScroll>=m&&!marcos['f'+m]){marcos['f'+m]=1;evt('scroll','',m+'%')}})}},{passive:true});
[10,30,60,120,300].forEach(s=>{const chk=setInterval(()=>{if(tempoAtivo()>=s){clearInterval(chk);evt('tempo','',s+'s');if(s===60)px('Engajou60s')}},1000)});

// 5) Cliques no WhatsApp (com o código do visitante na mensagem) e no grupo
document.addEventListener('click',e=>{const a=e.target.closest('a[href]');if(!a)return;
  if(a.href.includes('wa.me')){
    try{const u=new URL(a.href);const t=u.searchParams.get('text')||'';if(!t.includes('cód.')){u.searchParams.set('text',t+` (cód. ${vid})`);a.href=u.toString()}}catch(_){}
    evt('clique_whats',a.id==='kauan'?'capa':'resultado',a.textContent.trim());flush(true);
  } else if(a.href.includes('chat.whatsapp.com')){evt('clique_grupo','',a.textContent.trim());flush(true)}
},true);
// Visualização em 3D/AR no espaço do cliente
const arv=document.getElementById('arv');
if(arv)new MutationObserver(()=>{if(!arv.hidden&&!arv.dataset.trk){arv.dataset.trk=1;evt('abriu_3d');px('Abriu3D')}else if(arv.hidden)delete arv.dataset.trk}).observe(arv,{attributes:true,attributeFilter:['hidden']});
const arGo=document.getElementById('arGo');if(arGo)arGo.addEventListener('click',()=>{evt('abriu_ar_celular');flush()});
const redo=document.getElementById('redo');if(redo)redo.addEventListener('click',()=>evt('refez_quiz'));
})();
