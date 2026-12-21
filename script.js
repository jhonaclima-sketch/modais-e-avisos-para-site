var CATS={todos:"Todos",modais:"Modais",confirmacao:"Confirmação",avisos:"Avisos (toast)",banners:"Banners e faixas",laterais:"Laterais e mobile"};
/* type: modal | confirm | toast | banner | cookies | drawer | sheet | fullscreen */
var ITEMS=[
{id:"cupom",cat:"modais",type:"modal",icon:"%",color:"#db2777",name:"Modal de promoção com cupom",desc:"Janelinha de desconto com código de cupom em destaque, para primeira compra.",title:"Você ganhou 15% OFF!",text:"Use o cupom abaixo na sua primeira compra e aproveite.",extra:"coupon",btn:"Quero aproveitar",keys:"promoção desconto cupom oferta popup"},
{id:"newsletter",cat:"modais",type:"modal",icon:"✉",color:"#6d28d9",name:"Modal de newsletter",desc:"Captura de e-mail com campo e botão, para lista de novidades e ofertas.",title:"Receba as novidades",text:"Cadastre seu e-mail e seja o primeiro a saber das promoções.",extra:"email",btn:"Quero receber",keys:"email cadastro lista novidades"},
{id:"login",cat:"modais",type:"modal",icon:"👤",color:"#2563eb",name:"Modal de login",desc:"Entrar na conta sem sair da página, com e-mail e senha.",title:"Entrar na sua conta",text:"Use seu e-mail e senha para continuar.",extra:"login",btn:"Entrar",keys:"login entrar conta senha usuário"},
{id:"sucesso",cat:"modais",type:"modal",icon:"✓",color:"#16a34a",name:"Modal de sucesso",desc:"Confirma pedido, cadastro ou mensagem enviada, com sinal de certo animado.",title:"Pedido confirmado!",text:"Recebemos seu pedido e já estamos preparando tudo. Obrigado!",btn:"Continuar comprando",keys:"sucesso pedido confirmado obrigado certo"},
{id:"produto",cat:"modais",type:"modal",icon:"🛍",color:"#ea580c",name:"Modal de produto rápido",desc:"Detalhe rápido do produto com preço e botão de comprar, sem trocar de página.",title:"Tênis Runner Pro",text:"Leve, respirável e com amortecimento reforçado.",extra:"price",btn:"Adicionar ao carrinho",keys:"produto preço comprar loja detalhe"},
{id:"whatsapp",cat:"modais",type:"modal",icon:"💬",color:"#16a34a",name:"Modal de atendimento WhatsApp",desc:"Convite para conversar no WhatsApp, com horário de atendimento.",title:"Precisa de ajuda?",text:"Fale com a gente no WhatsApp, seg a sex das 8h às 18h.",btn:"Conversar agora",keys:"whatsapp atendimento ajuda conversa contato"},
{id:"avaliacao",cat:"modais",type:"modal",icon:"★",color:"#f59e0b",name:"Modal de avaliação com estrelas",desc:"Pede nota de 1 a 5 estrelas depois da compra ou do atendimento.",title:"Como foi sua experiência?",text:"Toque nas estrelas para avaliar. Sua opinião ajuda muito!",extra:"stars",btn:"Enviar avaliação",keys:"avaliação estrelas nota opinião review"},
{id:"video",cat:"modais",type:"modal",icon:"▶",color:"#dc2626",name:"Modal de vídeo",desc:"Abre o vídeo de apresentação por cima da página, com fundo escuro.",title:"Conheça nosso trabalho",text:"Assista ao vídeo de apresentação (aqui entra o seu vídeo do YouTube).",extra:"video",btn:"Fechar vídeo",keys:"vídeo youtube apresentação play"},
{id:"excluir",cat:"confirmacao",type:"confirm",icon:"🗑",color:"#dc2626",name:"Confirmação de excluir",desc:"Pergunta antes de apagar, com botão vermelho — evita clique errado.",title:"Excluir este item?",text:"Essa ação não pode ser desfeita. Tem certeza?",btn:"Sim, excluir",btn2:"Cancelar",keys:"excluir apagar deletar certeza perigo"},
{id:"sair",cat:"confirmacao",type:"confirm",icon:"⚠",color:"#f59e0b",name:"Salvar antes de sair?",desc:"Avisa que há alterações não salvas antes de fechar a página.",title:"Alterações não salvas",text:"Você fez mudanças e ainda não salvou. Quer salvar antes de sair?",btn:"Salvar e sair",btn2:"Sair sem salvar",keys:"salvar sair alterações aviso"},
{id:"idade",cat:"confirmacao",type:"confirm",icon:"18",color:"#191726",name:"Confirmação de idade",desc:"Pergunta se a pessoa é maior de idade antes de mostrar o conteúdo.",title:"Você tem 18 anos ou mais?",text:"Este conteúdo é destinado apenas para maiores de idade.",btn:"Sim, tenho 18+",btn2:"Não",keys:"idade maior 18 confirmação"},
{id:"toast-sucesso",cat:"avisos",type:"toast",icon:"✓",color:"#16a34a",name:"Aviso de sucesso (toast)",desc:"Avisinho verde no canto confirmando que deu tudo certo. Some sozinho.",title:"Salvo com sucesso!",text:"Suas alterações foram guardadas.",keys:"toast sucesso salvo aviso canto"},
{id:"toast-erro",cat:"avisos",type:"toast",icon:"✕",color:"#dc2626",name:"Aviso de erro (toast)",desc:"Avisinho vermelho para quando algo dá errado no formulário ou no envio.",title:"Algo deu errado",text:"Confira os campos e tente novamente.",keys:"toast erro falha aviso vermelho"},
{id:"toast-atencao",cat:"avisos",type:"toast",icon:"!",color:"#f59e0b",name:"Aviso de atenção (toast)",desc:"Avisinho amarelo de atenção: estoque acabando, prazo vencendo etc.",title:"Atenção!",text:"Restam só 3 unidades deste produto.",keys:"toast atenção alerta amarelo estoque"},
{id:"toast-info",cat:"avisos",type:"toast",icon:"i",color:"#2563eb",name:"Aviso de informação (toast)",desc:"Avisinho azul com informação útil, sem urgência.",title:"Novidade no site",text:"Agora aceitamos Pix com 5% de desconto.",keys:"toast informação azul novidade pix"},
{id:"toast-copiado",cat:"avisos",type:"toast",icon:"⧉",color:"#6d28d9",name:"Aviso de copiado",desc:"Confirma que o código, a chave Pix ou o link foi copiado.",title:"Copiado!",text:"A chave Pix foi copiada. É só colar no seu banco.",keys:"copiado copiar pix código toast"},
{id:"toast-carrinho",cat:"avisos",type:"toast",icon:"🛒",color:"#ea580c",name:"Adicionado ao carrinho, com desfazer",desc:"Confirma o item no carrinho e oferece desfazer por alguns segundos.",title:"Adicionado ao carrinho",text:"Tênis Runner Pro — tamanho 42",undo:true,keys:"carrinho desfazer compra toast loja"},
{id:"banner-topo",cat:"banners",type:"banner",icon:"★",color:"#db2777",name:"Faixa de promoção no topo",desc:"Barra colorida no topo do site anunciando promoção, com botão de fechar.",title:"🔥 Semana do Cliente: até 40% OFF em todo o site!",keys:"faixa topo promoção barra banner"},
{id:"banner-frete",cat:"banners",type:"banner",icon:"🚚",color:"#0891b2",name:"Faixa de frete grátis com barra",desc:"Mostra quanto falta para ganhar frete grátis, com barrinha de progresso.",title:"Faltam R$ 40,00 para você ganhar FRETE GRÁTIS",progress:60,keys:"frete grátis barra progresso loja banner"},
{id:"cookies",cat:"banners",type:"cookies",icon:"🍪",color:"#92400e",name:"Aviso de cookies (LGPD)",desc:"Faixa de consentimento de cookies que todo site profissional precisa ter.",title:"Usamos cookies 🍪",text:"Usamos cookies para melhorar sua experiência e analisar o tráfego do site. Ao continuar, você concorda com a nossa Política de Privacidade.",btn:"Aceitar",btn2:"Recusar",keys:"cookies lgpd privacidade consentimento"},
{id:"manutencao",cat:"banners",type:"banner",icon:"🔧",color:"#475569",name:"Faixa de aviso importante",desc:"Comunica horário especial, feriado ou manutenção programada.",title:"⏰ No feriado funcionaremos das 9h às 13h. Agradecemos a compreensão!",keys:"aviso horário feriado manutenção faixa"},
{id:"drawer-carrinho",cat:"laterais",type:"drawer",icon:"🛒",color:"#ea580c",name:"Carrinho lateral (drawer)",desc:"Painel que desliza da direita com os itens, total e botão de finalizar.",title:"Seu carrinho (2)",keys:"carrinho lateral drawer painel loja"},
{id:"sheet-menu",cat:"laterais",type:"sheet",icon:"☰",color:"#6d28d9",name:"Menu de baixo (bottom sheet)",desc:"Menu que sobe de baixo no celular, igual aos aplicativos.",title:"O que você procura?",keys:"menu celular bottom sheet mobile opções"},
{id:"busca-cheia",cat:"laterais",type:"fullscreen",icon:"⌕",color:"#2563eb",name:"Busca em tela cheia",desc:"Busca grande ocupando a tela toda, com sugestões rápidas.",title:"Buscar no site",text:"Digite o que você procura...",extra:"search",btn:"Buscar",keys:"busca pesquisar tela cheia lupa"}
];
var grid=document.getElementById("grid"),search=document.getElementById("search"),filters=document.getElementById("filters"),empty=document.getElementById("empty");
var activeCat="todos",current=null;
document.getElementById("countStat").textContent=ITEMS.length;
Object.keys(CATS).forEach(function(k){var b=document.createElement("button");b.className="chip"+(k==="todos"?" active":"");b.textContent=CATS[k];b.type="button";b.onclick=function(){activeCat=k;document.querySelectorAll(".chip").forEach(function(c){c.classList.remove("active")});b.classList.add("active");render()};filters.appendChild(b)});
function mock(it){
 if(it.type==="toast")return '<div class="mock toastmock"><span class="ic" style="background:'+it.color+'">'+it.icon+'</span><span><b>'+it.title+'</b><p style="margin:2px 0 0">'+it.text+'</p></span></div>';
 if(it.type==="banner")return '<div class="mock bannermock" style="background:'+it.color+'"><b>'+it.title+'</b>'+(it.progress?'<div class="progress"><i style="width:'+it.progress+'%"></i></div>':'')+'</div>';
 if(it.type==="drawer")return '<div class="mock drawermock"><b>'+it.title+'</b><div class="linefake"></div><div class="linefake" style="width:70%"></div><div class="linefake"></div><span class="fakebtn" style="background:'+it.color+'">Finalizar</span></div>';
 if(it.type==="sheet")return '<div class="mock sheetmock"><div class="grab"></div><b>'+it.title+'</b><div class="linefake"></div><div class="linefake" style="width:75%"></div></div>';
 if(it.type==="cookies")return '<div class="mock" style="width:100%"><b>'+it.title+'</b><p>'+it.text+'</p><span class="fakebtn" style="background:'+it.color+'">Aceitar</span> <span class="fakebtn" style="background:#eceaf4;color:#35305a">Recusar</span></div>';
 return '<div class="mock"><span class="ic" style="background:'+it.color+'">'+it.icon+'</span><b>'+it.title+'</b><p>'+(it.text||"")+'</p><span class="fakebtn" style="background:'+it.color+'">'+(it.btn||"OK")+'</span></div>';
}
function render(){
 var q=search.value.trim().toLowerCase();grid.innerHTML="";var n=0;
 ITEMS.forEach(function(it){
  if(activeCat!=="todos"&&it.cat!==activeCat)return;
  if(q&&(it.name+" "+it.desc+" "+it.keys).toLowerCase().indexOf(q)<0)return;
  n++;var card=document.createElement("article");card.className="card";
  card.innerHTML='<div class="preview">'+mock(it)+'</div><div class="body"><span class="tag">'+CATS[it.cat]+'</span><h3>'+it.name+'</h3><p>'+it.desc+'</p><div class="actions"><button class="btn primary" type="button">▶ Testar</button><button class="btn" type="button">&lt;/&gt; Ver código</button></div></div>';
  card.querySelectorAll("button")[0].onclick=function(){test(it)};
  card.querySelectorAll("button")[1].onclick=function(){openDetail(it)};
  grid.appendChild(card);
 });
 empty.style.display=n?"none":"block";
}
search.addEventListener("input",render);
/* ---------- demos ---------- */
var overlay=document.getElementById("overlay"),demoModal=document.getElementById("demoModal"),scrim=document.getElementById("scrim");
var toastEl=document.getElementById("toastDemo"),bannerEl=document.getElementById("bannerDemo"),cookieEl=document.getElementById("cookieDemo"),drawerEl=document.getElementById("drawerDemo"),sheetEl=document.getElementById("sheetDemo");
var toastTimer=null;
function closeAll(){overlay.classList.remove("open");scrim.classList.remove("show");toastEl.classList.remove("show");bannerEl.classList.remove("show");cookieEl.classList.remove("show");drawerEl.classList.remove("open");sheetEl.classList.remove("open");clearTimeout(toastTimer)}
function extraHtml(it){
 if(it.extra==="coupon")return '<div class="coupon">BEMVINDO15</div>';
 if(it.extra==="email")return '<input class="field" type="email" placeholder="Seu melhor e-mail">';
 if(it.extra==="login")return '<input class="field" type="email" placeholder="E-mail"><input class="field" type="password" placeholder="Senha">';
 if(it.extra==="price")return '<p style="font-size:1.5rem;font-weight:800;color:'+it.color+';margin:6px 0">R$ 299,90 <small style="font-size:.8rem;color:#999;text-decoration:line-through">R$ 399,90</small></p>';
 if(it.extra==="stars")return '<div class="stars" id="stars">★★★★★</div>';
 if(it.extra==="video")return '<div style="background:#191726;color:#fff;border-radius:14px;height:190px;display:grid;place-items:center;font-size:44px">▶</div>';
 if(it.extra==="search")return '<input class="field" type="search" placeholder="Ex.: tênis, camiseta, promoção..." style="font-size:1.05rem;padding:16px"><p style="text-align:left"><b>Buscas frequentes:</b><br>promoção · lançamento · mais vendidos</p>';
 return "";
}
function test(it){
 closeAll();
 if(it.type==="modal"||it.type==="confirm"||it.type==="fullscreen"){
  demoModal.innerHTML='<button class="closeX" type="button" aria-label="Fechar">✕</button><span class="ic" style="background:'+it.color+'">'+it.icon+'</span><h2>'+it.title+'</h2><p>'+(it.text||"")+'</p>'+extraHtml(it)+
   (it.type==="confirm"?'<div class="row2"><button class="dbtn ghost" data-close type="button">'+it.btn2+'</button><button class="dbtn" style="background:'+it.color+'" data-close type="button">'+it.btn+'</button></div>'
   :'<button class="dbtn" style="background:'+it.color+'" data-close type="button">'+it.btn+'</button>');
  overlay.classList.add("open");
  demoModal.querySelector(".closeX").onclick=closeAll;
  demoModal.querySelectorAll("[data-close]").forEach(function(b){b.onclick=function(){closeAll();showCopied(it.type==="confirm"?"Você escolheu: "+b.textContent:"Fechou! É assim que ele aparece no site.")}});
  var st=document.getElementById("stars");if(st)st.onclick=function(){st.textContent="★★★★★";showCopied("Obrigado pela avaliação! ⭐")};
 }else if(it.type==="toast"){
  toastEl.innerHTML='<span class="ic" style="background:'+it.color+'">'+it.icon+'</span><span style="flex:1"><b>'+it.title+'</b><small>'+it.text+'</small></span>'+(it.undo?'<button class="undo" type="button">Desfazer</button>':'')+'<button type="button" aria-label="Fechar aviso">✕</button>';
  toastEl.classList.add("show");
  toastEl.querySelectorAll("button").forEach(function(b){b.onclick=function(){closeAll();if(b.className==="undo")showCopied("Item removido do carrinho.")}});
  toastTimer=setTimeout(closeAll,4500);
 }else if(it.type==="banner"){
  bannerEl.style.background=it.color;
  bannerEl.innerHTML=it.title+(it.progress?'<div class="progress" style="max-width:520px;margin:9px auto 2px"><i style="width:'+it.progress+'%"></i></div>':'')+'<button type="button" aria-label="Fechar faixa">✕</button>';
  bannerEl.classList.add("show");bannerEl.querySelector("button").onclick=closeAll;
 }else if(it.type==="cookies"){
  cookieEl.innerHTML='<b style="font-size:1.1rem">'+it.title+'</b><p>'+it.text+'</p><div class="row2"><button class="dbtn ghost" type="button">'+it.btn2+'</button><button class="dbtn" style="background:'+it.color+'" type="button">'+it.btn+'</button></div>';
  cookieEl.classList.add("show");
  cookieEl.querySelectorAll("button").forEach(function(b){b.onclick=function(){closeAll();showCopied("Escolha guardada: "+b.textContent)}});
 }else if(it.type==="drawer"){
  drawerEl.innerHTML='<button class="closeX" type="button" aria-label="Fechar">✕</button><h2 style="margin-top:4px">'+it.title+'</h2>'+
   '<div class="itemrow"><span>👟 Tênis Runner Pro<br><small style="color:#888">Tamanho 42</small></span><b>R$ 299,90</b></div>'+
   '<div class="itemrow"><span>🧢 Boné Aba Curva<br><small style="color:#888">Preto</small></span><b>R$ 79,90</b></div>'+
   '<div class="itemrow" style="border:0"><span>Total</span><b style="font-size:1.2rem">R$ 379,80</b></div>'+
   '<button class="dbtn" style="background:'+it.color+'" type="button">Finalizar compra</button><button class="dbtn ghost" type="button">Continuar comprando</button>';
  scrim.classList.add("show");requestAnimationFrame(function(){drawerEl.classList.add("open")});
  drawerEl.querySelectorAll("button").forEach(function(b){b.onclick=closeAll});
 }else if(it.type==="sheet"){
  sheetEl.innerHTML='<div class="grab"></div><h2 style="margin:0 0 8px">'+it.title+'</h2>'+
   ["🛍 Ver produtos","🏷 Promoções do dia","📦 Meus pedidos","💬 Falar no WhatsApp"].map(function(o){return '<div class="itemrow" style="cursor:pointer"><span>'+o+'</span><span>›</span></div>'}).join("")+
   '<button class="dbtn ghost" type="button">Cancelar</button>';
  scrim.classList.add("show");requestAnimationFrame(function(){sheetEl.classList.add("open")});
  sheetEl.querySelector("button").onclick=closeAll;
  sheetEl.querySelectorAll(".itemrow").forEach(function(r){r.onclick=function(){closeAll();showCopied("Você tocou em: "+r.textContent.replace("›","").trim())}});
 }
}
overlay.addEventListener("click",function(e){if(e.target===overlay)closeAll()});
scrim.addEventListener("click",closeAll);
document.addEventListener("keydown",function(e){if(e.key==="Escape"){closeAll();detail.classList.remove("open")}});
/* ---------- code snippets ---------- */
function slugId(it){return it.id.replace(/[^a-z0-9]/g,"")}
function snippets(it){
 var id=slugId(it),c=it.color,html="",css="",js="";
 if(it.type==="modal"||it.type==="confirm"||it.type==="fullscreen"){
  var inner="";
  if(it.extra==="coupon")inner='\n    <div class="cupom">BEMVINDO15</div>';
  if(it.extra==="email")inner='\n    <input type="email" placeholder="Seu melhor e-mail">';
  if(it.extra==="login")inner='\n    <input type="email" placeholder="E-mail">\n    <input type="password" placeholder="Senha">';
  if(it.extra==="price")inner='\n    <p class="preco">R$ 299,90</p>';
  if(it.extra==="stars")inner='\n    <div class="estrelas">★★★★★</div>';
  if(it.extra==="video")inner='\n    <!-- Troque pelo iframe do seu vídeo do YouTube -->\n    <div class="video">▶</div>';
  if(it.extra==="search")inner='\n    <input type="search" placeholder="Ex.: tênis, camiseta, promoção...">';
  var botoes=it.type==="confirm"
   ?'\n    <div class="linha">\n      <button class="btn-cancelar" data-fechar>'+it.btn2+'</button>\n      <button class="btn-ok" data-fechar>'+it.btn+'</button>\n    </div>'
   :'\n    <button class="btn-ok" data-fechar>'+it.btn+'</button>';
  html='<!-- Botão que abre (coloque onde quiser na página) -->\n<button id="abrir-'+id+'">Abrir</button>\n\n<!-- Modal: cole no final do body -->\n<div class="fundo-modal" id="modal-'+id+'">\n  <div class="modal">\n    <button class="fechar" data-fechar aria-label="Fechar">✕</button>\n    <span class="icone">'+it.icon+'</span>\n    <h2>'+it.title+'</h2>\n    <p>'+(it.text||"")+'</p>'+inner+botoes+'\n  </div>\n</div>';
  css='.fundo-modal{position:fixed;inset:0;background:rgba(10,8,30,.62);display:none;place-items:center;padding:18px;z-index:99}\n.fundo-modal.aberto{display:grid}\n.modal{background:#fff;color:#1c1930;border-radius:22px;max-width:430px;width:100%;padding:30px 26px;text-align:center;position:relative;animation:surgir .28s}\n@keyframes surgir{from{opacity:0;transform:scale(.88) translateY(14px)}}\n.modal .icone{width:64px;height:64px;border-radius:50%;background:'+c+';color:#fff;display:grid;place-items:center;margin:0 auto 14px;font-size:28px;font-weight:800}\n.modal p{color:#65617a;line-height:1.6}\n.modal input{width:100%;padding:13px;border:1px solid #ddd;border-radius:12px;margin:6px 0;box-sizing:border-box}\n.modal .fechar{position:absolute;top:10px;right:12px;border:0;background:#f0eef7;width:38px;height:38px;border-radius:50%;cursor:pointer}\n.modal .btn-ok{background:'+c+';color:#fff;border:0;font-weight:800;border-radius:12px;padding:14px 20px;width:100%;margin-top:10px;cursor:pointer}\n.modal .btn-cancelar{background:#f0eef7;color:#35305a;border:0;font-weight:700;border-radius:12px;padding:14px 20px;width:100%;margin-top:10px;cursor:pointer}\n.modal .linha{display:flex;gap:10px}.modal .linha button{flex:1}\n.modal .cupom{border:2px dashed '+c+';border-radius:12px;padding:13px;font-weight:800;letter-spacing:.12em;font-size:1.15rem}\n.modal .preco{font-size:1.5rem;font-weight:800;color:'+c+'}\n.modal .estrelas{font-size:34px;letter-spacing:5px;color:#f59e0b;cursor:pointer}\n.modal .video{background:#191726;color:#fff;border-radius:14px;height:190px;display:grid;place-items:center;font-size:44px}';
  js='const modal = document.getElementById("modal-'+id+'");\n\ndocument.getElementById("abrir-'+id+'").addEventListener("click", () => {\n  modal.classList.add("aberto");\n});\n\n// Fecha no X, nos botões e clicando fora\nmodal.querySelectorAll("[data-fechar]").forEach((b) => {\n  b.addEventListener("click", () => modal.classList.remove("aberto"));\n});\nmodal.addEventListener("click", (e) => {\n  if (e.target === modal) modal.classList.remove("aberto");\n});\ndocument.addEventListener("keydown", (e) => {\n  if (e.key === "Escape") modal.classList.remove("aberto");\n});';
 }else if(it.type==="toast"){
  html='<!-- Aviso: cole no final do body -->\n<div class="aviso" id="aviso-'+id+'">\n  <span class="icone">'+it.icon+'</span>\n  <span><b>'+it.title+'</b><small>'+it.text+'</small></span>'+(it.undo?'\n  <button class="desfazer">Desfazer</button>':'')+'\n  <button class="fechar" aria-label="Fechar aviso">✕</button>\n</div>\n\n<!-- Exemplo de botão que mostra o aviso -->\n<button id="mostrar-'+id+'">Mostrar aviso</button>';
  css='.aviso{position:fixed;right:18px;bottom:18px;z-index:99;background:#1c1930;color:#fff;border-radius:16px;padding:15px 17px;display:none;gap:12px;align-items:center;box-shadow:0 22px 50px rgba(0,0,0,.35);max-width:min(380px,calc(100vw - 36px));font-family:sans-serif}\n.aviso.visivel{display:flex;animation:deslizar .3s}\n@keyframes deslizar{from{opacity:0;transform:translateX(40px)}}\n.aviso .icone{width:40px;height:40px;flex:none;border-radius:50%;background:'+c+';display:grid;place-items:center;font-weight:800}\n.aviso small{display:block;color:#c9c4e8;margin-top:2px}\n.aviso button{background:none;border:0;color:#fff;cursor:pointer;font-size:16px}\n.aviso .desfazer{color:#fbbf24;font-weight:800;font-size:14px}';
  js='const aviso = document.getElementById("aviso-'+id+'");\nlet tempo;\n\nfunction mostrarAviso() {\n  aviso.classList.add("visivel");\n  clearTimeout(tempo);\n  tempo = setTimeout(() => aviso.classList.remove("visivel"), 4500); // some sozinho\n}\n\ndocument.getElementById("mostrar-'+id+'").addEventListener("click", mostrarAviso);\naviso.querySelector(".fechar").addEventListener("click", () => aviso.classList.remove("visivel"));'+(it.undo?'\naviso.querySelector(".desfazer").addEventListener("click", () => {\n  aviso.classList.remove("visivel");\n  // aqui você remove o item do carrinho de verdade\n});':'');
 }else if(it.type==="banner"){
  html='<!-- Faixa: cole logo no começo do body -->\n<div class="faixa" id="faixa-'+id+'">\n  '+it.title+(it.progress?'\n  <div class="barra"><span style="width:'+it.progress+'%"></span></div>':'')+'\n  <button class="fechar" aria-label="Fechar faixa">✕</button>\n</div>';
  css='.faixa{position:relative;background:'+c+';color:#fff;text-align:center;padding:14px 48px;font-weight:700;font-family:sans-serif}\n.faixa .fechar{position:absolute;right:10px;top:50%;transform:translateY(-50%);background:rgba(255,255,255,.22);color:#fff;border:0;border-radius:50%;width:34px;height:34px;cursor:pointer}\n.faixa .barra{height:10px;background:rgba(255,255,255,.35);border-radius:99px;overflow:hidden;max-width:520px;margin:9px auto 2px}\n.faixa .barra span{display:block;height:100%;background:#fff;border-radius:99px}';
  js='document.querySelector("#faixa-'+id+' .fechar").addEventListener("click", () => {\n  document.getElementById("faixa-'+id+'").remove();\n});';
 }else if(it.type==="cookies"){
  html='<!-- Aviso de cookies: cole no final do body -->\n<div class="cookies" id="cookies">\n  <b>'+it.title+'</b>\n  <p>'+it.text+'</p>\n  <div class="linha">\n    <button class="btn-recusar">'+it.btn2+'</button>\n    <button class="btn-aceitar">'+it.btn+'</button>\n  </div>\n</div>';
  css='.cookies{position:fixed;left:16px;right:16px;bottom:16px;z-index:99;background:#fff;color:#1c1930;border-radius:18px;padding:20px;box-shadow:0 24px 60px rgba(0,0,0,.3);max-width:760px;margin:auto;font-family:sans-serif}\n.cookies p{color:#65617a;line-height:1.55}\n.cookies .linha{display:flex;gap:10px}\n.cookies button{flex:1;border:0;border-radius:12px;padding:14px;font-weight:800;cursor:pointer}\n.cookies .btn-aceitar{background:'+c+';color:#fff}\n.cookies .btn-recusar{background:#f0eef7;color:#35305a}';
  js='const cookies = document.getElementById("cookies");\n\n// Se a pessoa já escolheu antes, não mostra de novo\nif (localStorage.getItem("cookies-escolha")) cookies.remove();\n\nfunction escolher(valor) {\n  localStorage.setItem("cookies-escolha", valor);\n  cookies.remove();\n}\ncookies.querySelector(".btn-aceitar").addEventListener("click", () => escolher("aceitou"));\ncookies.querySelector(".btn-recusar").addEventListener("click", () => escolher("recusou"));';
 }else if(it.type==="drawer"){
  html='<!-- Botão que abre -->\n<button id="abrir-carrinho">🛒 Carrinho</button>\n\n<!-- Fundo escuro + painel lateral: cole no final do body -->\n<div class="fundo-escuro" id="fundo-carrinho"></div>\n<aside class="carrinho-lateral" id="carrinho">\n  <button class="fechar" aria-label="Fechar">✕</button>\n  <h2>Seu carrinho (2)</h2>\n  <div class="item"><span>👟 Tênis Runner Pro</span><b>R$ 299,90</b></div>\n  <div class="item"><span>🧢 Boné Aba Curva</span><b>R$ 79,90</b></div>\n  <div class="item total"><span>Total</span><b>R$ 379,80</b></div>\n  <button class="btn-ok">Finalizar compra</button>\n</aside>';
  css='.fundo-escuro{position:fixed;inset:0;background:rgba(10,8,30,.55);z-index:98;display:none}\n.fundo-escuro.visivel{display:block}\n.carrinho-lateral{position:fixed;top:0;right:0;bottom:0;width:min(380px,92vw);background:#fff;color:#1c1930;z-index:99;padding:24px;transform:translateX(105%);transition:transform .32s;box-shadow:-20px 0 60px rgba(0,0,0,.25);font-family:sans-serif}\n.carrinho-lateral.aberto{transform:none}\n.carrinho-lateral .fechar{position:absolute;top:14px;right:14px;border:0;background:#f0eef7;width:38px;height:38px;border-radius:50%;cursor:pointer}\n.carrinho-lateral .item{display:flex;justify-content:space-between;padding:13px 0;border-bottom:1px solid #eceaf4}\n.carrinho-lateral .total{border:0;font-size:1.1rem}\n.carrinho-lateral .btn-ok{background:'+c+';color:#fff;border:0;font-weight:800;border-radius:12px;padding:15px;width:100%;margin-top:14px;cursor:pointer}';
  js='const carrinho = document.getElementById("carrinho");\nconst fundo = document.getElementById("fundo-carrinho");\n\nfunction abrirCarrinho() {\n  carrinho.classList.add("aberto");\n  fundo.classList.add("visivel");\n}\nfunction fecharCarrinho() {\n  carrinho.classList.remove("aberto");\n  fundo.classList.remove("visivel");\n}\ndocument.getElementById("abrir-carrinho").addEventListener("click", abrirCarrinho);\ncarrinho.querySelector(".fechar").addEventListener("click", fecharCarrinho);\nfundo.addEventListener("click", fecharCarrinho);';
 }else if(it.type==="sheet"){
  html='<!-- Botão que abre -->\n<button id="abrir-menu">☰ Menu</button>\n\n<!-- Fundo escuro + menu de baixo: cole no final do body -->\n<div class="fundo-escuro" id="fundo-menu"></div>\n<div class="menu-baixo" id="menu-baixo">\n  <div class="pegada"></div>\n  <h2>O que você procura?</h2>\n  <a href="#">🛍 Ver produtos</a>\n  <a href="#">🏷 Promoções do dia</a>\n  <a href="#">📦 Meus pedidos</a>\n  <a href="#">💬 Falar no WhatsApp</a>\n  <button class="cancelar">Cancelar</button>\n</div>';
  css='.fundo-escuro{position:fixed;inset:0;background:rgba(10,8,30,.55);z-index:98;display:none}\n.fundo-escuro.visivel{display:block}\n.menu-baixo{position:fixed;left:0;right:0;bottom:0;z-index:99;background:#fff;color:#1c1930;border-radius:24px 24px 0 0;padding:14px 22px 24px;transform:translateY(105%);transition:transform .32s;box-shadow:0 -20px 60px rgba(0,0,0,.25);font-family:sans-serif}\n.menu-baixo.aberto{transform:none}\n.menu-baixo .pegada{width:46px;height:5px;border-radius:99px;background:#ddd9ec;margin:0 auto 16px}\n.menu-baixo a{display:block;color:#1c1930;text-decoration:none;padding:15px 2px;border-bottom:1px solid #eceaf4;font-weight:600}\n.menu-baixo .cancelar{width:100%;border:0;background:#f0eef7;color:#35305a;font-weight:800;border-radius:12px;padding:15px;margin-top:14px;cursor:pointer}';
  js='const menu = document.getElementById("menu-baixo");\nconst fundo = document.getElementById("fundo-menu");\n\nfunction abrirMenu() {\n  menu.classList.add("aberto");\n  fundo.classList.add("visivel");\n}\nfunction fecharMenu() {\n  menu.classList.remove("aberto");\n  fundo.classList.remove("visivel");\n}\ndocument.getElementById("abrir-menu").addEventListener("click", abrirMenu);\nmenu.querySelector(".cancelar").addEventListener("click", fecharMenu);\nfundo.addEventListener("click", fecharMenu);';
 }
 return {html:html,css:css,js:js};
}
/* ---------- detail + copy ---------- */
var detail=document.getElementById("detail");
function openDetail(it){
 current=it;var s=snippets(it);
 document.getElementById("dTitle").textContent=it.name;
 document.getElementById("dDesc").textContent=it.desc;
 document.getElementById("codeHtml").textContent=s.html;
 document.getElementById("codeCss").textContent=s.css;
 document.getElementById("codeJs").textContent=s.js;
 detail.classList.add("open");detail.querySelector(".sheet").scrollTop=0;
}
document.getElementById("dClose").onclick=function(){detail.classList.remove("open")};
detail.addEventListener("click",function(e){if(e.target===detail)detail.classList.remove("open")});
document.getElementById("dTest").onclick=function(){detail.classList.remove("open");test(current)};
function copyText(t,msg){
 function done(){showCopied(msg||"✓ Código copiado!")}
 if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(t).then(done,function(){fallback()})}else fallback();
 function fallback(){var ta=document.createElement("textarea");ta.value=t;ta.style.position="fixed";ta.style.opacity="0";document.body.appendChild(ta);ta.select();try{document.execCommand("copy")}catch(e){}ta.remove();done()}
}
document.querySelectorAll("[data-copy]").forEach(function(b){
 b.onclick=function(){var s=snippets(current);copyText(s[b.dataset.copy],"✓ "+b.dataset.copy.toUpperCase()+" copiado!")};
});
document.getElementById("copyAll").onclick=function(){
 var s=snippets(current);
 copyText("<!-- ===== HTML ===== -->\n"+s.html+"\n\n/* ===== CSS ===== */\n"+s.css+"\n\n// ===== JavaScript =====\n"+s.js,"✓ Tudo copiado: HTML + CSS + JS");
};
var copiedBar=document.getElementById("copiedBar"),copiedTimer=null;
function showCopied(msg){copiedBar.textContent=msg;copiedBar.classList.add("show");clearTimeout(copiedTimer);copiedTimer=setTimeout(function(){copiedBar.classList.remove("show")},2600)}
/* theme */
var themeBtn=document.getElementById("themeBtn");
function syncTheme(){var dark=document.body.classList.contains("dark")||(!document.body.classList.contains("light")&&window.matchMedia("(prefers-color-scheme: dark)").matches);themeBtn.textContent=dark?"☀️ Tema claro":"🌙 Tema escuro"}
themeBtn.onclick=function(){
 var dark=document.body.classList.contains("dark")||(!document.body.classList.contains("light")&&window.matchMedia("(prefers-color-scheme: dark)").matches);
 document.body.classList.toggle("dark",!dark);document.body.classList.toggle("light",dark);syncTheme();
};
syncTheme();render();
