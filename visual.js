// Mantém o saldo visível em todas as telas da demonstração.
const previousVisualRender=render;
render=function(){previousVisualRender();const value=document.querySelector('#wallet-balance');if(value)value.textContent=money(data.cash);document.body.dataset.page=location.hash.slice(1)||'inicio'};
render();
