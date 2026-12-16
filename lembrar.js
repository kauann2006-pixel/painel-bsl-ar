/* Lembrar o WhatsApp (site publicado).
   Depois que a pessoa coloca WhatsApp e nome uma vez, as próximas simulações no mesmo aparelho
   pulam o formulário e vão direto para o resultado. Cada simulação continua sendo enviada para a
   planilha dos leads (o próprio site envia ao mostrar o resultado), então todas as tentativas ficam salvas.
   No resultado aparece "Não é você? Trocar WhatsApp" para apagar o número salvo.
   A mesma regra está no código legível (fonte/index.html, LEMBRAR); se o site for gerado de novo pelo gerar.mjs, este arquivo deixa de ser usado. */
(function(){
  var K='bslLead';
  var $=function(id){ return document.getElementById(id); };
  var ler=function(){ try{ var d=JSON.parse(localStorage.getItem(K)||'null'); return d&&String(d.tel||'').replace(/\D/g,'').length>=10&&d.nome?d:null; }catch(e){ return null; } };
  var salvar=function(tel,nome){ try{ localStorage.setItem(K,JSON.stringify({tel:tel,nome:nome})); }catch(e){} };
  var apagar=function(){ try{ localStorage.removeItem(K); }catch(e){} };
  var form=$('lead'), ldB=$('ldB'), tel=$('tel'), nome=$('nome'), s6=$('s6');
  if(!form||!ldB||!tel||!nome) return;
  var auto=false;
  var enviar=function(){ if(form.requestSubmit) form.requestSubmit(); else form.dispatchEvent(new Event('submit',{cancelable:true,bubbles:true})); };

  // 1) Já tem WhatsApp salvo: quando o formulário aparece, preenche e envia sozinho
  new MutationObserver(function(){
    if(ldB.hidden) return;
    var d=ler(); if(!d||auto) return;
    auto=true; window.__bslRepete=true; form.style.visibility='hidden';
    tel.value=d.tel; tel.dispatchEvent(new Event('input',{bubbles:true})); enviar();
    nome.value=d.nome; nome.dispatchEvent(new Event('input',{bubbles:true})); enviar();
    setTimeout(function(){ form.style.visibility=''; auto=false; window.__bslRepete=false; },1500);
  }).observe(ldB,{attributes:true,attributeFilter:['hidden']});

  // 2) Primeira vez: ao enviar o nome (formulário válido), guarda WhatsApp e nome no aparelho
  form.addEventListener('submit',function(){
    var $fN=$('fNome'); if(!$fN||$fN.hidden) return;
    var t=tel.value.replace(/\D/g,''), n=(nome.value.trim().split(/\s+/)[0]||'');
    if(t.length>=10&&n.length>=2) salvar(tel.value,n);
  },true);

  // 3) No resultado: "Não é você? Trocar WhatsApp"
  var pe=function(){ var f=s6&&s6.querySelector('.rfoot'); if(!f||!ler()||$('trocaWa')) return;
    var b=document.createElement('button'); b.type='button'; b.id='trocaWa'; b.className='btn link'; b.textContent='Não é você? Trocar WhatsApp';
    b.addEventListener('click',function(){ apagar(); b.remove(); });
    f.appendChild(b); };
  if(s6) new MutationObserver(pe).observe(s6,{attributes:true,attributeFilter:['class']});
})();
