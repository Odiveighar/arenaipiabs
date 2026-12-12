// A mesma imagem circular que aparece na prévia é enviada ao Storage.
const recortePerfil={imagem:null,arquivo:null,versao:0};
function desenharRecorte(){
  const form=document.querySelector('#perfil-form'),canvas=form?.querySelector('#recorte-canvas'),img=recortePerfil.imagem;
  if(!form||!canvas||!img)return;
  const tamanho=canvas.width,zoom=Number(form.elements.zoom.value),x=Number(form.elements.posicaoX.value)/100,y=Number(form.elements.posicaoY.value)/100;
  const escala=Math.max(tamanho/img.naturalWidth,tamanho/img.naturalHeight)*zoom;
  const largura=img.naturalWidth*escala,altura=img.naturalHeight*escala;
  const ctx=canvas.getContext('2d');ctx.clearRect(0,0,tamanho,tamanho);ctx.save();ctx.beginPath();ctx.arc(tamanho/2,tamanho/2,tamanho/2,0,Math.PI*2);ctx.clip();ctx.drawImage(img,(tamanho-largura)*x,(tamanho-altura)*y,largura,altura);ctx.restore();
}
document.addEventListener('change',e=>{
  if(e.target.name!=='foto'||e.target.form?.id!=='perfil-form')return;
  const input=e.target,form=input.form,editor=form.querySelector('#recorte-editor'),erro=form.querySelector('#recorte-erro'),botao=form.querySelector('[type=submit]'),file=input.files[0],versao=++recortePerfil.versao;
  recortePerfil.imagem=null;recortePerfil.arquivo=null;editor.hidden=true;erro.textContent='';
  if(!file){botao.disabled=false;return}
  if(!['image/jpeg','image/png','image/webp'].includes(file.type)||file.size>20971520){erro.textContent='Escolha uma imagem JPG, PNG ou WebP de até 20 MB.';input.value='';botao.disabled=false;return}
  botao.disabled=true;erro.textContent='Carregando prévia...';const url=URL.createObjectURL(file),imagem=new Image();
  imagem.onload=()=>{URL.revokeObjectURL(url);if(versao!==recortePerfil.versao)return;if(!imagem.naturalWidth||!imagem.naturalHeight){erro.textContent='Não foi possível abrir esta imagem.';input.value='';botao.disabled=false;return}recortePerfil.imagem=imagem;recortePerfil.arquivo=file;form.elements.zoom.value='1';form.elements.posicaoX.value='50';form.elements.posicaoY.value='50';editor.hidden=false;erro.textContent='';botao.disabled=false;desenharRecorte()};
  imagem.onerror=()=>{URL.revokeObjectURL(url);if(versao!==recortePerfil.versao)return;erro.textContent='Não foi possível abrir esta imagem.';input.value='';botao.disabled=false};imagem.src=url;
});
document.addEventListener('input',e=>{if(e.target.form?.id==='perfil-form'&&['zoom','posicaoX','posicaoY'].includes(e.target.name))desenharRecorte()});
async function gerarFotoRecortada(file){
  const original=recortePerfil.arquivo,canvas=document.querySelector('#recorte-canvas');
  if(!original||!recortePerfil.imagem||!canvas||original.name!==file.name||original.size!==file.size||original.lastModified!==file.lastModified)throw Error('Aguarde a prévia da foto carregar e tente novamente.');
  desenharRecorte();const blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/png'));if(!blob)throw Error('Não foi possível preparar a foto. Tente outra imagem.');return blob;
}
