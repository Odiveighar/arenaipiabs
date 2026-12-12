// Adaptador do catálogo: cada oferta aponta para uma versão, não só para um nome.
// Ofertas de teste compartilhadas são lidas do Supabase; ações permanecem locais.
const filtrosCatalogo={busca:'',tipo:'todos',posicao:'todas'};
// Prazo local de demonstração; ainda não há encerramento compartilhado.
data.prazosDemo ||= {};
function prazoDemo(id){data.prazosDemo ||= {};if(!data.prazosDemo[id]){data.prazosDemo[id]=Date.now()+86400000;save()}return data.prazosDemo[id]}
function textoPrazo(t){const n=Math.max(0,Math.ceil((t-Date.now())/1000));if(!n)return 'Encerrado';return 'Termina em '+String(Math.floor(n/3600)).padStart(2,'0')+':'+String(Math.floor(n%3600/60)).padStart(2,'0')+':'+String(n%60).padStart(2,'0')}

const supabaseCatalogo={url:'https://iprcircpuflzanfjoggb.supabase.co',chave:'sb_publishable_Kum-iKLhbqPjeskHHfNepA_SI7JJ4UC',ofertas:[],estado:'carregando'};
async function carregarOfertasBanco(){
  try{const response=await fetch(supabaseCatalogo.url+'/rest/v1/rpc/arenaipiabas_ofertas_demo',{headers:{apikey:supabaseCatalogo.chave,Authorization:'Bearer '+supabaseCatalogo.chave}});if(!response.ok)throw Error('HTTP '+response.status);const rows=await response.json();if(!Array.isArray(rows))throw Error('Resposta inválida');supabaseCatalogo.ofertas=rows;supabaseCatalogo.estado='conectado'}catch(error){console.warn('Catálogo indisponível:',error);supabaseCatalogo.estado='erro'}
  if(location.hash==='#mercado')render();
}

function normalizarCarta(c,oferta){
  const nome=String(c.nome||c.name||''),foto=fotoJogador(nome);const url=typeof c.imagem_url==='string' && /^https:\/\//i.test(c.imagem_url)?c.imagem_url:(foto?.url||'');
  return {id:String(c.id_externo||c.id||''),nome:String(c.nome||c.name||''),posicao:String(c.posicao||c.pos||''),
    overall:Number(c.overall_base??c.rating??c.overall)||0, maximo:c.overall_max??null,
    categoria:String(c.categoria||c.tier||'BÁSICO'),edicao:String(c.nome_edicao||'Versão de teste'),
    impetos:c.impetos_slots??null,imagem:url,credito:!c.imagem_url&&foto?creditoFoto(nome):'',oferta};
}
function catalogoDemo(){
  return [...data.market.map((p,i)=>normalizarCarta({...p,id:'mercado-'+i},{tipo:'compra',indice:i,valor:p.price})),
    ...auctionPlayers.map(p=>normalizarCarta(p,{tipo:'leilao',id:p.id,valor:data.bids[p.id]||p.base})),
    ...supabaseCatalogo.ofertas.filter(p=>!(data.ofertasBancoCompradas||[]).includes(p.oferta_id)).map(p=>normalizarCarta(p,{tipo:p.tipo,id:p.oferta_id,banco:true,valor:(data.bids||{})['banco-'+p.oferta_id]||Number(p.valor)}))];
}
function filtradasCatalogo(){
  const busca=filtrosCatalogo.busca.toLocaleLowerCase('pt-BR');
  return catalogoDemo().filter(c=>(!busca||`${c.nome} ${c.edicao} ${c.categoria}`.toLocaleLowerCase('pt-BR').includes(busca))&&
    (filtrosCatalogo.tipo==='todos'||c.oferta.tipo===filtrosCatalogo.tipo)&&
    (filtrosCatalogo.posicao==='todas'||c.posicao===filtrosCatalogo.posicao));
}
function cartaOferta(c){
  const leilao=c.oferta.tipo==='leilao',destaque=/especial|epic|legend|big time/i.test(c.categoria);
  const inicial=c.nome.split(' ').map(x=>x[0]).slice(0,2).join('').toUpperCase(),fim=leilao?prazoDemo((c.oferta.banco?'banco-':'local-')+c.oferta.id):null;
  return `<article class="transfer-card ${destaque?'transfer-special':''}"><div class="transfer-art">${c.imagem?`<img src="${esc(c.imagem)}" alt="Foto de ${esc(c.nome)}" loading="lazy" referrerpolicy="no-referrer" onerror="this.hidden=true">`:`<span class="transfer-initials" aria-hidden="true">${esc(inicial)}</span>`}<div class="transfer-rating"><strong>${c.overall||'—'}</strong><span>${esc(c.posicao)}</span></div><span class="transfer-type">${esc(c.categoria)}</span></div><div class="transfer-info"><h4>${esc(c.nome)}</h4><p>${esc(c.edicao)}${c.oferta.banco?' · Carta '+esc(c.id.slice(-6)):''}</p>${c.credito?`<p class="photo-credit">${c.credito}</p>`:''}<div class="transfer-meta"><span>${c.maximo!==null?'Máx. '+esc(String(c.maximo)):'Máx. não informado'}</span><span>${c.impetos!==null?esc(String(c.impetos))+' ímpeto(s)':'Ímpetos não informados'}</span></div>${leilao?`<div class="auction-clock" data-fim="${fim}">${textoPrazo(fim)}</div>`:''}<div class="transfer-bottom"><div><small>${leilao?'Lance atual':'Valor'}</small><strong>${money(c.oferta.valor)}</strong></div><button class="action" ${c.oferta.banco?`data-oferta-banco="${esc(c.oferta.id)}"`:(leilao?`data-auction="${esc(c.oferta.id)}"`:`data-buy="${c.oferta.indice}"`)} ${leilao&&fim<=Date.now()?'disabled':''}>${leilao?(fim<=Date.now()?'Encerrado':'Dar lance + € 2 mi'):'Contratar'}</button></div></div></article>`;
}
auctionsView=function(){
  const todas=catalogoDemo(),lista=filtradasCatalogo(),posicoes=[...new Set(todas.map(c=>c.posicao))].sort();
  return `<div class="notice">Mercado de demonstração: notas e valores são simulados. Lances não descontam saldo nem concluem transferências.</div><section class="transfer-hero"><div><span class="squad-kicker">CENTRAL DE TRANSFERÊNCIAS</span><h3>ENCONTRE SUA PRÓXIMA CARTA</h3><p>Explore as ofertas de compra e os leilões de teste. Cada versão terá sua própria carta.</p></div><div class="transfer-wallet"><small>SALDO DISPONÍVEL</small><strong>${money(data.cash)}</strong></div></section><form id="catalogo-filtros" class="transfer-filters"><label>Buscar jogador<input name="busca" value="${esc(filtrosCatalogo.busca)}" placeholder="Nome, edição ou categoria"></label><label>Oferta<select name="tipo"><option value="todos" ${filtrosCatalogo.tipo==='todos'?'selected':''}>Todas</option><option value="compra" ${filtrosCatalogo.tipo==='compra'?'selected':''}>Compra</option><option value="leilao" ${filtrosCatalogo.tipo==='leilao'?'selected':''}>Leilão</option></select></label><label>Posição<select name="posicao"><option value="todas">Todas</option>${posicoes.map(p=>`<option value="${esc(p)}" ${filtrosCatalogo.posicao===p?'selected':''}>${esc(p)}</option>`).join('')}</select></label><button class="button">BUSCAR</button><button type="button" id="limpar-filtros" class="filter-clear">Limpar</button></form><div class="transfer-heading"><div><span class="squad-kicker">VITRINE DE TESTE</span><h3>CARTAS DISPONÍVEIS</h3></div><span>${lista.length} ${lista.length===1?'oferta':'ofertas'}</span></div>${lista.length?`<div class="transfer-grid">${lista.map(cartaOferta).join('')}</div>`:'<div class="card empty">Nenhuma carta encontrada. Altere a busca ou limpe os filtros.</div>'}<p class="catalog-note">${supabaseCatalogo.estado==='conectado'?'Ofertas do banco carregadas.':'Conexão com o catálogo: '+(supabaseCatalogo.estado==='erro'?'indisponível no momento.':'carregando...')} Valores, compras e lances são de teste. O prazo de 24 horas começa neste navegador e não é compartilhado. Fotografias dos jogadores: Wikimedia Commons; arte oficial das cartas ainda não está disponível.</p><div class="wide">${section('Negociar com clubes',`<p class="empty">Envie uma proposta fictícia pelo jogador de outro clube.</p><button class="action" data-offer="1">Propor € 15 mi ao Real Vale</button><p class="empty">${data.offers.length?`Propostas enviadas nesta simulação: ${data.offers.length}.`:'Nenhuma proposta enviada ainda.'}</p>`)}</div>`;
};
document.addEventListener('submit',e=>{if(e.target.id!=='catalogo-filtros')return;e.preventDefault();const f=new FormData(e.target);filtrosCatalogo.busca=String(f.get('busca')||'').trim();filtrosCatalogo.tipo=String(f.get('tipo')||'todos');filtrosCatalogo.posicao=String(f.get('posicao')||'todas');render()});
document.addEventListener('click',e=>{if(!e.target.closest('#limpar-filtros'))return;Object.assign(filtrosCatalogo,{busca:'',tipo:'todos',posicao:'todas'});render()});
render();

document.addEventListener('click',e=>{const button=e.target.closest('[data-oferta-banco]');if(!button)return;const o=supabaseCatalogo.ofertas.find(x=>x.oferta_id===button.dataset.ofertaBanco);if(!o)return;if(o.tipo==='leilao'&&prazoDemo('banco-'+o.oferta_id)<=Date.now())return;if(o.tipo==='leilao'){data.bids['banco-'+o.oferta_id]=(data.bids['banco-'+o.oferta_id]||Number(o.valor))+2}else{if(data.players.length>=23){alert('Limite de teste: 11 titulares e até 12 reservas.');return}if(data.cash<Number(o.valor)){alert('Saldo insuficiente para esta contratação.');return}data.cash-=Number(o.valor);data.players.push({name:o.nome,pos:o.posicao,rating:o.overall_base,cardId:o.carta_id});data.ofertasBancoCompradas||=[];data.ofertasBancoCompradas.push(o.oferta_id)}save();render()});
carregarOfertasBanco();

// Impede lances também no manipulador antigo e atualiza o relógio sem refazer a página.
document.addEventListener('click',e=>{const b=e.target.closest('[data-auction]');if(b&&prazoDemo('local-'+b.dataset.auction)<=Date.now()){e.preventDefault();e.stopImmediatePropagation()}},true);
setInterval(()=>{document.querySelectorAll('.auction-clock[data-fim]').forEach(el=>{const fim=Number(el.dataset.fim);el.textContent=textoPrazo(fim);if(fim<=Date.now()){const b=el.closest('.transfer-info')?.querySelector('button');if(b){b.disabled=true;b.textContent='Encerrado'}}})},1000);
