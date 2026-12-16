/* Portão do 3D/AR (site publicado).
   O código principal do site vem embaralhado. Este arquivo roda antes dele e decide quem vê o "Visualizar no seu espaço em 3D":
   - iPhone: continua como era (iOS 13+).
   - Android: só Samsung topo de linha (Galaxy S20 em diante, S FE, Ultra, Note 10/20, Z Fold/Flip).
   - Outros Android: o site trata como "celular sem 3D" e mostra só o WhatsApp, sem aviso.
   A mesma regra está no código legível (fonte/index.html, SAMSUNG_TOPO); se o site for gerado de novo pelo gerar.mjs, este arquivo deixa de ser usado. */
(function(){
  var UA=navigator.userAgent, AND=/Android/i.test(UA);
  var TOPO=function(m){ return /SM-(S9\d\d|G9[89]\d|N9[78]\d|F[79]\d\d)/i.test(m||''); };
  var rodou=false;
  function rodar(){
    if(rodou) return; rodou=true;
    var s=document.getElementById('bsl-main'); if(!s) return;
    var n=document.createElement('script'); n.text=s.textContent; s.parentNode.insertBefore(n,s.nextSibling);
  }
  function bloquear(){
    // o código do site considera "sem 3D" o Android com pouca memória
    try{ Object.defineProperty(Navigator.prototype,'deviceMemory',{get:function(){return 1},configurable:true}); }catch(e){}
    try{ Object.defineProperty(navigator,'deviceMemory',{get:function(){return 1},configurable:true}); }catch(e){}
    // tira o aviso "não funciona neste celular": a pessoa só vê o botão do WhatsApp
    var tira=function(){ var c=document.getElementById('cta'); if(!c) return;
      [].forEach.call(c.querySelectorAll('.arnote'),function(p){ if(/não funciona neste celular/i.test(p.textContent)) p.remove(); }); };
    var c=document.getElementById('cta'); if(c) new MutationObserver(tira).observe(c,{childList:true,subtree:true});
  }
  function decidir(modelo){ if(AND&&!TOPO(modelo)) bloquear(); rodar(); }
  if(!AND) return rodar();
  var m=(UA.match(/SM-[A-Z0-9]+/i)||[''])[0];
  if(m||!(navigator.userAgentData&&navigator.userAgentData.getHighEntropyValues)) return decidir(m);
  var t=setTimeout(function(){ decidir(''); },1200);
  navigator.userAgentData.getHighEntropyValues(['model']).then(function(h){ clearTimeout(t); decidir(h.model||''); },function(){ clearTimeout(t); decidir(''); });
})();
