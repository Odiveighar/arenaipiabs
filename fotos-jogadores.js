// Fotografias de referência do Wikimedia Commons. Dados e licenças disponíveis em cada link de origem.
const fotosJogadores = {
  "Lionel Messi": {
    "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c8/Leo_Messi_Argentina_v_Egypt_7_July_2026-1.jpg/330px-Leo_Messi_Argentina_v_Egypt_7_July_2026-1.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    "fonte": "https://commons.wikimedia.org/wiki/File:Leo_Messi_Argentina_v_Egypt_7_July_2026-1.jpg",
    "autor": "Bryan Berlin",
    "licenca": "CC BY-SA 4.0",
    "licenca_url": "https://creativecommons.org/licenses/by-sa/4.0"
  },
  "Ruud Gullit": {
    "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/67/25th_Laureus_World_Sports_Awards_-_Ruud_Gullit_-_240422_131911_%28cropped%29.jpg/330px-25th_Laureus_World_Sports_Awards_-_Ruud_Gullit_-_240422_131911_%28cropped%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    "fonte": "https://commons.wikimedia.org/wiki/File:25th_Laureus_World_Sports_Awards_-_Ruud_Gullit_-_240422_131911_(cropped).jpg",
    "autor": "Barcex",
    "licenca": "CC BY-SA 4.0",
    "licenca_url": "https://creativecommons.org/licenses/by-sa/4.0"
  },
  "Harry Kane": {
    "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a3/Harry_Kane_England_v_Ghana_23_June_2026-219_%28cropped%29.jpg/330px-Harry_Kane_England_v_Ghana_23_June_2026-219_%28cropped%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    "fonte": "https://commons.wikimedia.org/wiki/File:Harry_Kane_England_v_Ghana_23_June_2026-219_(cropped).jpg",
    "autor": "Bryan Berlin",
    "licenca": "CC BY-SA 4.0",
    "licenca_url": "https://creativecommons.org/licenses/by-sa/4.0"
  },
  "Ousmane Dembélé": {
    "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2f/Ousmane_Dembele_France_v_Senegal_16_June_2026-341_%28cropped%29.jpg/330px-Ousmane_Dembele_France_v_Senegal_16_June_2026-341_%28cropped%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    "fonte": "https://commons.wikimedia.org/wiki/File:Ousmane_Dembele_France_v_Senegal_16_June_2026-341_(cropped).jpg",
    "autor": "Bryan Berlin",
    "licenca": "CC BY-SA 4.0",
    "licenca_url": "https://creativecommons.org/licenses/by-sa/4.0"
  },
  "Cristiano Ronaldo": {
    "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/26/Cristiano_Ronaldo_Croatia_v_Portugal_2_July_2026-075_%28cropped%29.jpg/330px-Cristiano_Ronaldo_Croatia_v_Portugal_2_July_2026-075_%28cropped%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    "fonte": "https://commons.wikimedia.org/wiki/File:Cristiano_Ronaldo_Croatia_v_Portugal_2_July_2026-075_(cropped).jpg",
    "autor": "Bryan Berlin",
    "licenca": "CC BY-SA 4.0",
    "licenca_url": "https://creativecommons.org/licenses/by-sa/4.0"
  },
  "Neymar Jr": {
    "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c0/Neymar_Junior_Brazil_V_Morocco_13_June_2026-40.jpg/330px-Neymar_Junior_Brazil_V_Morocco_13_June_2026-40.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    "fonte": "https://commons.wikimedia.org/wiki/File:Neymar_Junior_Brazil_V_Morocco_13_June_2026-40.jpg",
    "autor": "Bryan Berlin",
    "licenca": "CC BY-SA 4.0",
    "licenca_url": "https://creativecommons.org/licenses/by-sa/4.0"
  },
  "Cole Palmer": {
    "url": "https://upload.wikimedia.org/wikipedia/commons/f/fb/Cole_Palmer_2025_FIFA_Club_World_Cup_Final.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
    "fonte": "https://commons.wikimedia.org/wiki/File:Cole_Palmer_2025_FIFA_Club_World_Cup_Final.jpg",
    "autor": "The White House",
    "licenca": "Public domain",
    "licenca_url": ""
  },
  "Luis Díaz": {
    "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c7/FC_RB_Salzburg_gegen_FC_Bayern_M%C3%BCnchen_%282026-01-06_Testspiel%29_40_%28Luiz_D%C3%ADaz%29.jpg/330px-FC_RB_Salzburg_gegen_FC_Bayern_M%C3%BCnchen_%282026-01-06_Testspiel%29_40_%28Luiz_D%C3%ADaz%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    "fonte": "https://commons.wikimedia.org/wiki/File:FC_RB_Salzburg_gegen_FC_Bayern_M%C3%BCnchen_(2026-01-06_Testspiel)_40_(Luiz_D%C3%ADaz).jpg",
    "autor": "Werner100359",
    "licenca": "CC BY-SA 4.0",
    "licenca_url": "https://creativecommons.org/licenses/by-sa/4.0"
  },
  "Alisson Becker": {
    "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4f/Alisson_Becker_Brazil_V_Morocco_13_June_2026-117_%28cropped%29.jpg/330px-Alisson_Becker_Brazil_V_Morocco_13_June_2026-117_%28cropped%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    "fonte": "https://commons.wikimedia.org/wiki/File:Alisson_Becker_Brazil_V_Morocco_13_June_2026-117_(cropped).jpg",
    "autor": "Bryan Berlin",
    "licenca": "CC BY-SA 4.0",
    "licenca_url": "https://creativecommons.org/licenses/by-sa/4.0"
  },
  "Roberto Carlos": {
    "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a8/LS3_1288_%2853332367864%29_%28cropped%29.jpg/330px-LS3_1288_%2853332367864%29_%28cropped%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    "fonte": "https://commons.wikimedia.org/wiki/File:LS3_1288_(53332367864)_(cropped).jpg",
    "autor": "Web Summit",
    "licenca": "CC BY 2.0",
    "licenca_url": "https://creativecommons.org/licenses/by/2.0"
  },
  "Kylian Mbappé": {
    "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/95/Kylian_Mbappe_France_v_Senegal_16_June_2026-391_%28cropped%29.jpg/330px-Kylian_Mbappe_France_v_Senegal_16_June_2026-391_%28cropped%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    "fonte": "https://commons.wikimedia.org/wiki/File:Kylian_Mbappe_France_v_Senegal_16_June_2026-391_(cropped).jpg",
    "autor": "Bryan Berlin",
    "licenca": "CC BY-SA 4.0",
    "licenca_url": "https://creativecommons.org/licenses/by-sa/4.0"
  },
  "Virgil van Dijk": {
    "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5d/20160604_AUT_NED_8876_%28cropped%29.jpg/330px-20160604_AUT_NED_8876_%28cropped%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    "fonte": "https://commons.wikimedia.org/wiki/File:20160604_AUT_NED_8876_(cropped).jpg",
    "autor": "Ailura",
    "licenca": "CC BY-SA 3.0 at",
    "licenca_url": "https://creativecommons.org/licenses/by-sa/3.0/at/deed.en"
  },
  "Thibaut Courtois": {
    "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a4/Thibaut_Courtois_Belgium_v_USA_6_July_2026-076_%28cropped%29.jpg/330px-Thibaut_Courtois_Belgium_v_USA_6_July_2026-076_%28cropped%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    "fonte": "https://commons.wikimedia.org/wiki/File:Thibaut_Courtois_Belgium_v_USA_6_July_2026-076_(cropped).jpg",
    "autor": "Bryan Berlin",
    "licenca": "CC BY-SA 4.0",
    "licenca_url": "https://creativecommons.org/licenses/by-sa/4.0"
  },
  "Vinícius Júnior": {
    "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/10/Vin%C3%ADcius_J%C3%BAnior_Brazil_V_Morocco_13_June_2026-207_%28cropped%29.jpg/330px-Vin%C3%ADcius_J%C3%BAnior_Brazil_V_Morocco_13_June_2026-207_%28cropped%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    "fonte": "https://commons.wikimedia.org/wiki/File:Vin%C3%ADcius_J%C3%BAnior_Brazil_V_Morocco_13_June_2026-207_(cropped).jpg",
    "autor": "Bryan Berlin",
    "licenca": "CC BY-SA 4.0",
    "licenca_url": "https://creativecommons.org/licenses/by-sa/4.0"
  },
  "Jude Bellingham": {
    "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/23/Jude_Bellingham_England_v_Ghana_23_June_2026-061_%28cropped%29.jpg/330px-Jude_Bellingham_England_v_Ghana_23_June_2026-061_%28cropped%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    "fonte": "https://commons.wikimedia.org/wiki/File:Jude_Bellingham_England_v_Ghana_23_June_2026-061_(cropped).jpg",
    "autor": "Bryan Berlin",
    "licenca": "CC BY-SA 4.0",
    "licenca_url": "https://creativecommons.org/licenses/by-sa/4.0"
  },
  "Erling Haaland": {
    "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f0/Erling_Braut_Haaland_Norway.jpg/330px-Erling_Braut_Haaland_Norway.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    "fonte": "https://commons.wikimedia.org/wiki/File:Erling_Braut_Haaland_Norway.jpg",
    "autor": "Jahrenvisuals",
    "licenca": "CC BY 4.0",
    "licenca_url": "https://creativecommons.org/licenses/by/4.0"
  },
  "Achraf Hakimi": {
    "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/36/Achraf_Hakimi_Morocco_v_Norway_7_June_2026-32.jpg/330px-Achraf_Hakimi_Morocco_v_Norway_7_June_2026-32.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    "fonte": "https://commons.wikimedia.org/wiki/File:Achraf_Hakimi_Morocco_v_Norway_7_June_2026-32.jpg",
    "autor": "Bryan Berlin",
    "licenca": "CC BY-SA 4.0",
    "licenca_url": "https://creativecommons.org/licenses/by-sa/4.0"
  },
  "Marquinhos": {
    "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4f/Marquinhos_Brazil_V_Morocco_13_June_2026-153_%28cropped%29.jpg/330px-Marquinhos_Brazil_V_Morocco_13_June_2026-153_%28cropped%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    "fonte": "https://commons.wikimedia.org/wiki/File:Marquinhos_Brazil_V_Morocco_13_June_2026-153_(cropped).jpg",
    "autor": "Bryan Berlin",
    "licenca": "CC BY-SA 4.0",
    "licenca_url": "https://creativecommons.org/licenses/by-sa/4.0"
  },
  "Marc Cucurella": {
    "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8a/Marc_Cucurella_Argentina_v_Spain_19_July_2026-064_%28cropped%29.jpg/330px-Marc_Cucurella_Argentina_v_Spain_19_July_2026-064_%28cropped%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    "fonte": "https://commons.wikimedia.org/wiki/File:Marc_Cucurella_Argentina_v_Spain_19_July_2026-064_(cropped).jpg",
    "autor": "Bryan Berlin",
    "licenca": "CC BY-SA 4.0",
    "licenca_url": "https://creativecommons.org/licenses/by-sa/4.0"
  },
  "Vitinha": {
    "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/be/Vitinha_Croatia_v_Portugal_2_July_2026-183.jpg/330px-Vitinha_Croatia_v_Portugal_2_July_2026-183.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    "fonte": "https://commons.wikimedia.org/wiki/File:Vitinha_Croatia_v_Portugal_2_July_2026-183.jpg",
    "autor": "Bryan Berlin",
    "licenca": "CC BY-SA 4.0",
    "licenca_url": "https://creativecommons.org/licenses/by-sa/4.0"
  },
  "Michael Olise": {
    "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/04/Michael_Olise_France_v_Senegal_16_June_2026-307_%28cropped%29.jpg/330px-Michael_Olise_France_v_Senegal_16_June_2026-307_%28cropped%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    "fonte": "https://commons.wikimedia.org/wiki/File:Michael_Olise_France_v_Senegal_16_June_2026-307_(cropped).jpg",
    "autor": "Bryan Berlin",
    "licenca": "CC BY-SA 4.0",
    "licenca_url": "https://creativecommons.org/licenses/by-sa/4.0"
  }
};

function fotoJogador(nome){return Object.prototype.hasOwnProperty.call(fotosJogadores,nome)?fotosJogadores[nome]:null}
function escaparFoto(v){return String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function creditoFoto(nome){const f=fotoJogador(nome);if(!f)return '';const lic=f.licenca_url?`<a href="${escaparFoto(f.licenca_url)}" target="_blank" rel="noopener noreferrer">${escaparFoto(f.licenca)}</a>`:escaparFoto(f.licenca);return `Foto (recorte): ${escaparFoto(f.autor)} · ${lic} · <a href="${escaparFoto(f.fonte)}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a>`}
