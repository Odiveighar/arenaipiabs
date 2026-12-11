// Adaptador do catálogo: cada oferta aponta para uma versão, não só para um nome.
// O catálogo demonstrativo não é uma conexão com o Supabase nem dados oficiais.
const filtrosCatalogo={busca:'',tipo:'todos',posicao:'todas'};
function normalizarCarta(c,oferta){
  const url=typeof c.imagem_url==='string' && /^https:\/\//i.test(c.imagem_url)?c.imagem_url:'';
  return {id:String(c.id_externo||c.id||''),nome:String(c.nome||c.name||''),posicao:String(c.posicao||c.pos||''),
    overall:Number(c.overall_base??c.rating??c.overall)||0, maximo:c.overall_max??null,
    categoria:String(c.categoria||c.tier||'BÁSICO'),edicao:String(c.nome_edicao||'Versão de teste'),
    impetos:c.impetos_slots??null,imagem:url,oferta};
}
function catalogoDemo(){
  return [...data.market.map((p,i)=>normalizarCarta({...p,id:'mercado-'+i},{tipo:'compra',indice:i,valor:p.price})),
    ...auctionPlayers.map(p=>normalizarCarta(p,{tipo:'leilao',id:p.id,valor:data.bids[p.id]||p.base}))];
}
function filtradasCatalogo(){
  const busca=filtrosCatalogo.busca.toLocaleLowerCase('pt-BR');
  return catalogoDemo().filter(c=>(!busca||`${c.nome} ${c.edicao} ${c.categoria}`.toLocaleLowerCase('pt-BR').includes(busca))&&
    (filtrosCatalogo.tipo==='todos'||c.oferta.tipo===filtrosCatalogo.tipo)&&
    (filtrosCatalogo.posicao==='todas'||c.posicao===filtrosCatalogo.posicao));
}
function cartaOferta(c){
  const leilao=c.oferta.tipo==='leilao',destaque=c.categoria==='ESPECIAL';
  const inicial=c.nome.split(' ').map(x=>x[0]).slice(0,2).join('').toUpperCase();
  return `<article class="transfer-card ${destaque?'transfer-special':''}"><div class="transfer-art">${c.imagem?`<img src="${esc(c.imagem)}" alt="Carta de ${esc(c.nome)}" loading="lazy" referrerpolicy="no-referrer">`:`<span class="transfer-initials" aria-hidden="true">${esc(inicial)}</span>`}<div class="transfer-rating"><strong>${c.overall||'—'}</strong><span>${esc(c.posicao)}</span></div><span class="transfer-type">${esc(c.categoria)}</span></div><div class="transfer-info"><h4>${esc(c.nome)}</h4><p>${esc(c.edicao)}</p><div class="transfer-meta"><span>${c.maximo!==null?'Máx. '+esc(String(c.maximo)):'Máx. não informado'}</span><span>${c.impetos!==null?esc(String(c.impetos))+' ímpeto(s)':'Ímpetos não informados'}</span></div><div class="transfer-bottom"><div><small>${leilao?'Lance atual':'Valor'}</small><strong>${money(c.oferta.valor)}</strong></div><button class="action" ${leilao?`data-auction="${esc(c.oferta.id)}"`:`data-buy="${c.oferta.indice}"`}>${leilao?'Dar lance + € 2 mi':'Contratar'}</button></div></div></article>`;
}
auctionsView=function(){
  const todas=catalogoDemo(),lista=filtradasCatalogo(),posicoes=[...new Set(todas.map(c=>c.posicao))].sort();
  return `<div class="notice">Mercado de demonstração: notas e valores são simulados. Lances não descontam saldo nem concluem transferências.</div><section class="transfer-hero"><div><span class="squad-kicker">CENTRAL DE TRANSFERÊNCIAS</span><h3>ENCONTRE SUA PRÓXIMA CARTA</h3><p>Explore as ofertas de compra e os leilões de teste. Cada versão terá sua própria carta.</p></div><div class="transfer-wallet"><small>SALDO DISPONÍVEL</small><strong>${money(data.cash)}</strong></div></section><form id="catalogo-filtros" class="transfer-filters"><label>Buscar jogador<input name="busca" value="${esc(filtrosCatalogo.busca)}" placeholder="Nome, edição ou categoria"></label><label>Oferta<select name="tipo"><option value="todos" ${filtrosCatalogo.tipo==='todos'?'selected':''}>Todas</option><option value="compra" ${filtrosCatalogo.tipo==='compra'?'selected':''}>Compra</option><option value="leilao" ${filtrosCatalogo.tipo==='leilao'?'selected':''}>Leilão</option></select></label><label>Posição<select name="posicao"><option value="todas">Todas</option>${posicoes.map(p=>`<option value="${esc(p)}" ${filtrosCatalogo.posicao===p?'selected':''}>${esc(p)}</option>`).join('')}</select></label><button class="button">BUSCAR</button><button type="button" id="limpar-filtros" class="filter-clear">Limpar</button></form><div class="transfer-heading"><div><span class="squad-kicker">VITRINE DE TESTE</span><h3>CARTAS DISPONÍVEIS</h3></div><span>${lista.length} ${lista.length===1?'oferta':'ofertas'}</span></div>${lista.length?`<div class="transfer-grid">${lista.map(cartaOferta).join('')}</div>`:'<div class="card empty">Nenhuma carta encontrada. Altere a busca ou limpe os filtros.</div>'}<p class="catalog-note">As cartas desta vitrine são exemplos sem imagens oficiais. O catálogo real será disponibilizado após a confirmação da fonte e integração com o banco.</p><div class="wide">${section('Negociar com clubes',`<p class="empty">Envie uma proposta fictícia pelo jogador de outro clube.</p><button class="action" data-offer="1">Propor € 15 mi ao Real Vale</button><p class="empty">${data.offers.length?`Propostas enviadas nesta simulação: ${data.offers.length}.`:'Nenhuma proposta enviada ainda.'}</p>`)}</div>`;
};
document.addEventListener('submit',e=>{if(e.target.id!=='catalogo-filtros')return;e.preventDefault();const f=new FormData(e.target);filtrosCatalogo.busca=String(f.get('busca')||'').trim();filtrosCatalogo.tipo=String(f.get('tipo')||'todos');filtrosCatalogo.posicao=String(f.get('posicao')||'todas');render()});
document.addEventListener('click',e=>{if(!e.target.closest('#limpar-filtros'))return;Object.assign(filtrosCatalogo,{busca:'',tipo:'todos',posicao:'todas'});render()});
render();
