# arenaipiabas

Demonstração interativa de gestão de liga de futebol virtual, com dados fictícios. Funciona como site estático, sem dependências.

## Usar localmente

Abra `index.html` no navegador ou sirva a pasta com qualquer servidor HTTP estático.

## Publicar na Vercel com GitHub

1. Crie ou use um repositório GitHub e envie os arquivos desta pasta.
2. Na Vercel, importe o repositório em Add New > Project.
3. Selecione framework Other, mantenha o diretório raiz e clique em Deploy. Não é necessário comando de build.
4. Os próximos pushes na branch conectada geram novos deploys.

## Limitações da demonstração

Os dados são fictícios e salvos no armazenamento local do navegador. Há leitura de algumas ofertas de teste do Supabase. Não há autenticação, clubes compartilhados, usuários reais, leilão concorrente, negociações reais, integração com jogos ou catálogo completo de jogadores. A classificação mistura resultados simulados com equipes fictícias. Lances e propostas são ilustrativos e não realizam transferências. Para produção são necessários backend, banco de dados, autenticação e regras validadas de cada liga.

## Catálogo e transferências

A vitrine de teste permite procurar por nome, edição ou categoria e filtrar por tipo de oferta e posição. O adaptador em `catalogo.js` aceita metadados individuais por carta, inclusive ID externo, categoria, edição, overall base e máximo, ímpetos e URL HTTPS de imagem. A vitrine combina exemplos locais com ofertas de teste lidas do Supabase; não importa imagens. Compras, elenco, saldo e lances continuam locais ao navegador. Uma integração completa requer fonte autorizada, autenticação e transações seguras para ofertas reais.

Os leilões exibem prazo de 24 horas iniciado e salvo no navegador de cada visitante; ao expirar, os lances locais são bloqueados. Ainda não há prazo compartilhado, vencedor automático ou liquidação. A formação aplica uma redução simulada de 10% fora da posição cadastrada e mostra a nota reduzida na carta; não corresponde à fórmula oficial do eFootball.
