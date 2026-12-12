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

Elenco, resultados e negociações permanecem simulados e salvos localmente. Contas, perfis e inscrições usam o Supabase. Há leitura de algumas ofertas de teste do Supabase. Há cadastro com e-mail e senha e campeonatos compartilhados com inscrição. Não há leilão concorrente, negociações reais, integração com jogos ou catálogo completo de jogadores. A classificação mistura resultados simulados com equipes fictícias. Lances e propostas são ilustrativos e não realizam transferências. Para produção são necessários backend, banco de dados, autenticação e regras validadas de cada liga.

## Catálogo e transferências

A vitrine de teste permite procurar por nome, edição ou categoria e filtrar por tipo de oferta e posição. O adaptador em `catalogo.js` aceita metadados individuais por carta, inclusive ID externo, categoria, edição, overall base e máximo, ímpetos e URL HTTPS de imagem. A vitrine combina exemplos locais com ofertas de teste lidas do Supabase; não importa imagens. Compras, elenco, saldo e lances continuam locais ao navegador. Uma integração completa requer fonte autorizada, autenticação e transações seguras para ofertas reais.

Os leilões exibem prazo de 24 horas iniciado e salvo no navegador de cada visitante; ao expirar, os lances locais são bloqueados. Ainda não há prazo compartilhado, vencedor automático ou liquidação. A formação aplica uma redução simulada de 10% fora da posição cadastrada e mostra a nota reduzida na carta; não corresponde à fórmula oficial do eFootball.

## Comunidade em teste

Contas por e-mail exigem confirmação. O Supabase deste projeto usa SMTP padrão, que restringe os destinatários aos membros da organização; será necessário configurar SMTP próprio para inscrições abertas. Campeonatos e inscrições são compartilhados, mas calendário, partidas, premiações, W.O., salários e restrições de cartas ainda não são automatizados. A atribuição do cargo DEV é feita no servidor após confirmação de e-mail, e não pode ser escolhida no cadastro.

## Ranking e conquistas de teste

O ranking usa apenas campeonatos simulados concluídos no navegador; o desempate é por títulos, vices e terceiros lugares. As conquistas calculam pódios, vitórias, gols, jogos sem sofrer gols e hat-trick. Sequências invictas usam apenas partidas que possuem data de registro, adicionada nesta versão; resultados antigos sem data não são usados para sequência. Um amistoso de teste pode ser criado na página Partidas. Estes dados não são compartilhados entre contas e ainda não há resultados validados dos campeonatos da comunidade.

A presença online é aproximada: contas conectadas atualizam sua presença a cada 30 segundos e desaparecem após cerca de 90 segundos sem atualização. Os perfis aceitam fotos JPG, PNG e WebP de até 20 MiB; imagens de perfil são públicas.

Na foto de perfil, uma prévia circular permite ajustar zoom e posição; a imagem recortada é enviada em PNG após salvar.

As fotografias de referência de jogadores no mercado e no elenco vêm do Wikimedia Commons. Os autores, licenças e arquivos de origem estão identificados em cada carta ou na seção de créditos do elenco; não são as artes oficiais do eFootball.
