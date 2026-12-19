# NEXORYN — Diretrizes de arquitetura e desenvolvimento

Registro de decisões de 18/12/2026. Referência de continuidade para o RPG medieval 2D NEXORYN.

## Princípios permanentes

1. O GitHub é a fonte oficial do código e do histórico. A versão hospedada para testes serve para homologação, não para manter uma cópia divergente indefinidamente.
2. Campanha, Torre do Apocalipse e Laboratório de Criaturas devem consultar os mesmos sistemas e recursos, sem duplicar funcionalidades já aprovadas.
3. Uma criatura tem um identificador estável, uma pasta canônica de sprites e uma configuração central (atributos, animações, escala, colisão, comportamento e habilidades). Os modos definem onde e quando ela aparece; diferenças de balanceamento específicas são configurações, não novas cópias do personagem.
4. Alterações visuais compatíveis devem exigir apenas substituição dos arquivos na pasta da criatura. Se dimensões, número de quadros ou nomes mudarem, atualizar também a configuração central. Novas criaturas precisam de registro no catálogo central, inclusão nos cenários autorizados e testes.
5. Os recursos visuais e sonoros devem ser separados da lógica; preferir arquivos reutilizáveis a imagens Base64 incorporadas no HTML. Remover duplicações somente depois de verificar todas as referências e validar equivalência. Preservar temporariamente caminhos legados quando indispensáveis.
6. Os sistemas comuns (combate, movimentação, inteligência artificial, HUD, salvamento, progressão, inventário, armas, habilidades e carregamento) devem evoluir incrementalmente. Não reescrever tudo em uma única atualização nem empurrar experimentos para modos oficiais.
7. Campanha e Torre mantêm salvamentos independentes; preferências de HUD e controles são compartilhadas e persistentes no mesmo endereço. Versionar os formatos de salvamento e prever migração. Mudança de domínio não transfere automaticamente localStorage; considerar exportação/importação antes de desativar endereços.
8. Preservar os caminhos públicos já utilizados de Arena e Laboratório. Manter navegação de ida e volta à tela principal, tela cheia e controles móveis. Priorizar Android, multitoque e estabilidade. Meta: 50 FPS em exploração, 45 FPS em combate, ideal de 60 FPS; confirmar em testes reais.
9. O Laboratório de Criaturas tem duas áreas: visual/animações (seletor, direção, velocidade, repetição, pausa/pose, controle de IA e HUD das criaturas) e combate/hordas, com piso verde simples para facilitar inspeção.
10. Não avançar conteúdos experimentais para a campanha oficial sem aprovação. A aldeia experimental, em particular, não deve abrir automaticamente ao selecionar Novo Jogo.

## Criação e integração de criaturas

Fluxo: conceito visual → aprovação → tratamento técnico → animação seguinte → teste visual e de combate no laboratório → validação → integração na pasta compartilhada → ativação nos módulos apropriados. Não duplicar sprites por modo; manter nomes de ações consistentes (por exemplo idle, walk, run, attack, hurt, death; outras dependem da criatura). Criaturas não hostis podem possuir ações específicas.

## Arquitetura desejada (proposta incremental, não implementada por completo na 0.5.6)

- core/: inicialização, carregamento, configuração e regras gerais.
- systems/: combate, movimentação, IA, HUD, salvamento, progressão, inventário, armas e habilidades.
- data/: catálogo central de criaturas, equipamentos, itens e mapas, com IDs estáveis.
- assets/: personagens, criaturas, cenários, armas, efeitos, sons, imagens de interface.
- arena/ e laboratory/: entradas públicas existentes; podem delegar para módulos internos compartilhados. Campanha como módulo independente, com suas próprias regras.
- interface/: menu, navegação e interface comum.
- tests/: verificações automatizadas de regressão.

Manter Phaser 3.90.0, HTML, CSS e JavaScript neste ciclo. A arquitetura acima é uma direção, não uma exigência de migrar todos os caminhos agora.

## Base 0.5.6 — situação verificada em 18/12/2026

- A versão de testes foi desenvolvida em uma hospedagem separada do GitHub.
- Commit da versão de testes: 95f289c9253fb699212e917da39ae94b0e55d50f.
- Commit oficial anterior observado: 811305ce70b3289e2010373cc1c8242092d2dfca.
- Comparação de arquivos de jogo: 44 idênticos (incluindo 31 PNGs), 4 modificados e 5 novos. O GitHub possui também laboratory/goblins.html, ausente da versão nova; preservar o arquivo legado até avaliação.
- A versão nova contém assets/systems/creature-runtime.js e assets/systems/hud-preferences.js. O catálogo completo e a unificação das mecânicas ainda são pendentes.
- Dois arquivos HTML grandes (arena e laboratory) ainda contêm recursos Base64. Os sprites do protagonista estão duplicados em assets/player e assets/personagens/protagonista. A limpeza deve ser feita como uma etapa posterior e testada.
- Três testes automatizados cobrem movimentação/colisões de criaturas, preferências do HUD e desbloqueio das passagens da torre; não substituem testes práticos.
- A 0.5.6 contém navegação integrada, HUD compartilhado, seleção de criaturas no laboratório e conexão entre exterior, primeiro salão e acesso à sala do chefe. Combate final do chefe e conteúdo narrativo ainda exigem desenvolvimento e validação.

## Processo de versões

1. Preservar main como versão estável e o histórico já existente.
2. Criar develop a partir de main; integrar a 0.5.6 nela, preservando arquivos legados e caminhos públicos.
3. Executar node --test tests/*.test.cjs e testes jogáveis no Android. Verificar retorno ao menu, tela cheia, HUD salvo, controles, combate, sprites, colisões e passagens. Verificar também os salvamentos por modo.
4. Após aprovação de Bruno, abrir/revisar a proposta de integração e promover à main. Não mesclar antes da aprovação.
5. Usar commits pequenos, descritivos, com títulos de até 59 caracteres; documentar alterações e resultados dos testes.
6. A cada ciclo, homologar uma versão derivada do commit correspondente do GitHub, evitando fontes paralelas divergentes.
7. Não incluir configuração interna de hospedagem, credenciais, imagens pessoais ou dados de salvamento do usuário no repositório público.

## Próximos ciclos técnicos em ordem

- Consolidar a 0.5.6 no GitHub e homologá-la.
- Extrair imagens incorporadas no HTML, resolver duplicidade dos sprites do protagonista e verificar recursos compartilhados.
- Centralizar catálogo de criaturas e ampliar o carregador de sprites.
- Consolidar combate, movimentação e IA de forma incremental, com testes.
- Centralizar armas, habilidades, equipamentos, progressão e configurações dos mapas.
- Ampliar os testes automatizados continuamente e retomar as etapas do cronograma original.
