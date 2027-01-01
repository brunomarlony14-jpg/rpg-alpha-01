# Estado vigente — 01/01/2027

Alpha 0.5.7: otimização exterior P1 aberta conforme docs/CICLO_057.md. Metas mantidas: exploração >=50 FPS, combate >=45 FPS, ideal >=60 FPS. Não há benchmark contínuo ou memória homologada nesta operação. Medir em Android real, com commit, dispositivo, cenário, duração, FPS e travamentos. Não usar inspeções antigas como métricas atuais.

> LEGADO — 01/01/2027. Registro histórico recuperado da Fundação (b8e7f997e244922a10bbb2a0168816967c6337ad). Base original anterior à Alpha 0.5.7. Informações de versão, tarefas, bugs, testes e desempenho abaixo exigem reconciliação com a versão atual; não constituem homologação atual. Consultar docs/CICLO_057.md, docs/CAMPANHA_01_DIRETRIZES_E_ORDENS.md e HANDOFF.md. Preservar decisões aprovadas e protocolo vigente.

# Desempenho
Metas: ideal >=60 FPS; exploração >=50; combate >=45; zero falhas críticas, perdas de save e regressões críticas.
Sem benchmark Android real da 0.5.6b confirmado. ORION relatou HTML Arena ~60 KB e Laboratório ~78 KB após extração; não equivale a redução total de download ou memória. Timeout 35 s, aviso 12 s, não são medidas de carregamento real.
Registrar dispositivo, navegador, commit, cenário, duração, FPS médio/mínimo, memória, entidades, partículas, carregamento, travamentos. Comparar sob condições equivalentes. Ver HANDOFF e docs/HOMOLOGACAO_056b.md.

## VEGA — inspeção estática 20/12/2026
Base funcional 760403b; base documental antes do registro de21c1ea4b9bebb271c48c77d4a46996087987bb. Catálogo assets/data/creature-catalog.js carrega integralmente 32 spritesheets (protagonista 6, selvagem 5, soldado 7, elite 7, Ravok 7). Arena preload linha 70 enfileira 9 imagens + 32 sheets = 41; Laboratório linha 70 enfileira 34 imagens + 32 sheets = 66, incluindo dois aliases de URLs de imagens já enfileiradas. Não equivalem a downloads únicos, bytes ou memória. Ambos dependem de Phaser 3.90.0 via jsDelivr (linha 15). Nenhum data:image nos dois HTML ativos inspecionados. Menu pré-carrega quatro WebP; interface/play.js tem aviso 12s e limite 35s. Sem medição de rede, cache HTTP, FPS ou memória. Não foi localizada lógica de service worker nos cinco arquivos inspecionados; não prova ausência no repositório inteiro.
Propostas: medir waterfall e falhas por recurso; avaliar Phaser local com licença e versão preservadas; separar recursos essenciais por cenário, preservando registro de animações e dependências; progresso por eventos do loader; cache versionado e offline opcional com atualização segura e sem interferência em saves; compressão somente após medir e validar visual. Priorizar diagnóstico antes de alterar código. Nenhuma implementação ou publicação realizada.
