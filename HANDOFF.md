# LEGADO — transferência 01/01/2027

Base Alpha 0.5.7; branch feature/campanha-capitulo-01; partida 304af1a; LORE.md consolidado em 389b1730d54d6554609cc5e891a4f7eb25509841. Recuperação documental da Fundação b8e7f99. Sem alterações funcionais. Pendências: auditoria integral de conflitos, preservar originais dos dois relatórios na biblioteca, localizar e reconciliar demais documentos mestres, validar cenas e variantes com diretor. Prioridade Capítulo 01. Registros abaixo preservados como históricos; não usar versões antigas como estado atual.

---

# NEXORYN — Transferência técnica

Data: 19/12/2026. Origem: ORION (relatório encaminhado por Bruno). Recebimento: BRUCE.

## Referência
- Oficial: Alpha 0.5.6, main, 524877bf1f80864fb0271f1bef0647f340498e53.
- Candidata auditada: Alpha 0.5.6b, develop e feature/operacao-fundacao, 760403b9444836c1d8a1c4d4882c26d5fbb52d89. Cabeça da branch de trabalho verificada por BRUCE antes deste registro.
- ORION corrigiu a identificação das branches após fetch explícito; a auditoria inicial da main é histórica.

## Resultados relatados pelo ORION
Sem alterações funcionais. Cinco suítes Node v20.20.2 aprovadas, zero falhas, cerca de 567 ms: asset-catalog, boot-and-campaign, creature-runtime, hud-preferences, tower-doors. Saída TAP mencionada, não anexada à transferência; BRUCE não reexecutou os testes nesta sessão.
Comparação com main: 55 arquivos alterados; HTML Arena ~60 KB e Laboratório ~78 KB; 57 referências originais e 40 imagens únicas extraídas; zero data:image nesses dois HTML. Catálogo assets/data/creature-catalog.js. Valores reportados, não medidos por BRUCE.
Carregamento: timeout 35 s, aviso 12 s, retry e descarte de iframe. Campanha bloqueada enquanto em desenvolvimento, proteção de slots. Salvamentos independentes no código: nexoryn.campaign.slots.v1 e ruins.tower.progress; HUD nexoryn.hud.v1 e legado arenaHUDdc. Registros tower03record e nexoryn.lab.record.

## Pendências e riscos
Nenhum P0 identificado no relatório, não garantia de ausência. QA-001/P1: homologação Android e rede/CDN real. PERF-001/P1 validação: FPS, memória, carregamento; metas 50 exploração, 45 combate, ideal 60. TEC-001/P2: lógica de salvamento da Torre duplicada entre Arena e Laboratório; verificar isolamento do laboratório. TEC-002/P2: laboratory/goblins.html legado ~14,9 MB; não excluir sem auditoria de referências. DOC-001/P2: documentação permanente. TEC-003 e TEC-004/P3: títulos legados e cache residual. DEV-001/P4: centralização incremental. DEV-002/P4: integração futura da 0.5.7 RC1, sujeita a escopo e aprovação.

## Continuidade
Consolidar AGENTS.md, PROJECT_STATE.md e demais documentos previstos no protocolo, aproveitando docs/ARQUITETURA_NEXORYN.md e docs/HOMOLOGACAO_056b.md. Preservar código funcional durante Operação Fundação. Homologar em Android real antes de promover a candidata. Nenhuma publicação oficial autorizada. Referência de recuperação: 760403b9444836c1d8a1c4d4882c26d5fbb52d89; reverter commits documentais isoladamente se necessário.

## Transferências futuras
Registrar responsável, data, versão, branch, commit base e final, escopo, arquivos, testes e evidências, limitações, riscos, pendências, próxima tarefa e recuperação. Distinguir resultados reportados de verificações próprias. GitHub é a referência comum; não presumir acesso às conversas da outra plataforma.

## BRUCE → ORION — 20/12/2026
Objetivo: continuidade da Operação Fundação. Base funcional develop 760403b9444836c1d8a1c4d4882c26d5fbb52d89; branch documental feature/operacao-fundacao, referência narrativa bd37a1e6af5122d559f2d0b2b441f9e11ffd7037. Consultar a cabeça atual antes de trabalhar.
Estrutura organizacional confirmada: BRUCE, ATLAS, ARES, NOVA, GAIA, VEGA, ARGUS; ORION externo. São conversas especializadas, não agentes autônomos. AGENTS.md e PROJECT_STATE.md receberam atualização organizacional. Nenhuma alteração funcional ou teste novo nesta consolidação. Pendências técnicas anteriores permanecem. Próxima tarefa proposta: revisar documentação e preparar auditoria da candidata, sem publicar ou alterar main. A entrega deste registro ao ORION depende de leitura ou encaminhamento explícito; não presumir recebimento.

## ORION → BRUCE — retorno de 20/12/2026
Relatório recebido via Bruno. ORION confirmou consulta aos onze documentos permanentes na referência bdf9876c043d485d935b946d2ef2db433dc024bc, verificada por BRUCE antes desta revisão. Sem alterações ou novos testes segundo o relatório. Identificou risco de ambiguidade no arco histórico de 50 anos e nas referências documentais de commits; BRUCE preserva histórico e explicita o estado substituído e a natureza temporal das referências. Recomendações: Android real, FPS/rede, isolamento dos saves da Torre e auditoria de referências ao laboratório legado antes de remoção. Integração operacional confirmada, não sincronização automática. Nenhuma promoção oficial autorizada. Próxima etapa: auditoria geral da base funcional 760403b. Recuperação documental: bdf9876, revertendo isoladamente as revisões se necessário.

## Auditoria parcial BRUCE — 20/12/2026
Base funcional inspecionada 760403b9444836c1d8a1c4d4882c26d5fbb52d89; base documental antes do registro 4c46d61601d395f7a97f32b0e90f7a75795519b7. Evidências Android encaminhadas pelo diretor: capturas de abertura/menu/créditos/aviso Campanha e slots persistentes após reabertura confirmada; vídeo com aviso de lentidão e retorno ao menu, modos sem carregamento concluído. Commit hospedado não confirmado. TEC-001: duplicação estática confirmada, sem chamada localizada ao módulo towerSave no Laboratório; Arena inicializa e consulta status, sem chamada localizada a completeFloor. Não comprova isolamento dinâmico nem vitória persistente. Nenhum teste automatizado novo, alteração funcional ou publicação. Próximo: auditoria de referências ao legado e retomada de testes Android com conexão adequada. Recuperação: reverter commits documentais isoladamente.

## Consolidação da auditoria preliminar — 20/12/2026
Base funcional 760403b9444836c1d8a1c4d4882c26d5fbb52d89; referência documental anterior a esta revisão 4708330cd82a7eaaabe4f8bf08dde176c51cd723. Inspeções estáticas: TEC-001 duplicação sem chamada localizada no laboratório; TEC-002 referências diretas não localizadas nos arquivos principais, preservar legado; VEGA 41/66 entradas visuais iniciais e CDN externo. Android: abertura/menu/créditos/Novo Jogo e persistência de slots preliminarmente observados em hospedagem de commit não confirmado; rede instável bloqueou modos, recuperação parcial. Sem novos testes automatizados, FPS ou homologação. Proposta de próximo ciclo Alpha 0.5.6c (nome e escopo sujeitos a validação): diagnóstico por recurso, avaliar Phaser local, carregamento seletivo, progresso real e identificação da versão; regressões e Android. Offline posterior. Preservar URLs, saves, funcionalidades e main; desenvolver em branch isolada após definição do escopo. Auditoria preliminar consolidada, homologação permanece aberta.

## Retorno ORION — Alpha 0.5.6c — 20/12/2026
Commit analisado 60732f60b1e5d243eca992da7437bacf6fdce79f, branch fix/056c-estabilidade. ORION relata execução local Node 20.20.2, 6/6 suítes, zero falhas, ~660 ms; logs não anexados. BRUCE verificou CI Node 22, execução 50636423401, etapa de testes success: https://github.com/brunomarlony14-jpg/rpg-alpha-01/actions/runs/50636423401 . Parecer favorável à continuidade controlada, sem homologação. ORION não identificou novos P0/P1; P3 cache inconsistente, P4 percentual nativo não ponderado. BRUCE aceita recomendações: Android P1, Phaser local e carregamento seletivo P2 em etapas isoladas, cache P3. BUG-001 permanece aberto; FPS, memória, rede, legibilidade e recuperação real pendentes. Sem publicação ou promoção de branches. Relato externo não reproduzido localmente por BRUCE.


## Validação Codespaces e Android — 20/12/2026
Base funcional confirmada 60732f60b1e5d243eca992da7437bacf6fdce79f; main preservada 524877bf1f80864fb0271f1bef0647f340498e53. Codespaces 2 núcleos, Node v24.22.2, 6/6 testes confirmados por capturas do diretor. Android via servidor temporário em origem distinta: validação preliminar por vídeo, ver TEST_CHECKLIST e BUGS. Orçamento adicional DEFINIDO pelo diretor: R$ 0; limites GitHub de gastos zero com bloqueio exibidos; Codespace aparentemente inativo após teste, armazenamento pode consumir franquia. Próximo: Phaser local e carregamento seletivo em etapas isoladas, regressões e Android. Feedback Dito (cunhado do diretor): assistência de mira opcional, javalis mais desafiadores, drops de cura/itens para crescimento nas hordas; somente feedback, sem implementação autorizada. Repositório de testes permanente ainda não implantado. Nenhuma promoção oficial.

## 21/12/2026 — GAIA → BRUCE | Fase 02 · História principal

> Registro histórico da Entrega 01. Para continuidade, usar a revisão da Entrega 02 abaixo.

**Entrega 01 apresentada a Bruno Marlony. Aguardando orientação do diretor para desenvolver cada ato.** Objetivo desta transferência — permitir a retomada da campanha sem transformar a estrutura proposta em cânone.

Base documental em `feature/operacao-fundacao`, commit `b85db2a3ee6450fd3dd3eb7a900852c5e0d2a0ba`. O index.html dessa base indica 0.5.6b. Essa referência identifica apenas a cópia consultada. Conferir novamente a versão antes de qualquer implementação. Prevalece a seção “Consolidação narrativa — 20/12/2026” de [LORE.md](LORE.md).

### Continuidade definida

- Presente — três reinos humanos e um império. Protagonista de 17 anos e irmã de 14, órfãos. Aldeia, lago e píer, estátua com placa interativa. Invasão, morte da irmã, intervenção do guarda e escolha entre perder um sentido e aceitar a perda. Ordem exata da intervenção e escolha em aberto.
- Passado — mil anos antes da era atual. O intervalo de 50 anos foi SUBSTITUÍDO. O protagonista inicialmente desconhece a viagem. Na taverna Olho Vivo, ajuda o órfão que roubou pão para a irmã doente. O ciclope se torna aliado. O jogador inicialmente desconhece que o jovem será o Primeiro Imperador.
- Após a separação, a irmã do jovem morre e ele entra na resistência. O protagonista busca voltar, treina com anão e elfo e passa por um período de amadurecimento. Morte do elfo planejada. Os amigos se reencontram e lutam juntos. Interpretações rivais da profecia mobilizam demônios e Igreja. O jovem une povos humanos e funda o Império.
- Legado — o Primeiro Imperador funda a aldeia descrita pelo amigo e ergue a estátua em sua homenagem. O Guerreiro Esquecido é o protagonista. Séculos depois, descendentes nobres atribuem seus feitos ao fundador. Não atribuir a fraude ao fundador ou ao imperador contemporâneo.
- Retorno previsto perto da metade do jogo. A preservação opcional de povos pode ampliar o acesso a equipamentos anões e recursos élficos. Ordem de progressão do Apocalipse — Malphas, Lucina, Varkhan e Rei Demônio Supremo. Preservar independência entre Campanha e Torre.

### PROPOSTO — seis atos e vinte capítulos

A numeração organiza a experiência do jogador. O momento das revelações e a duração dos atos ainda dependem de Bruno.

| Ato provisório | Capítulos provisórios |
| --- | --- |
| I · O fim da inocência | 01 Uma vida simples · 02 O lago · 03 A invasão · 04 O preço da perda |
| II · Um mundo desconhecido | 05 Uma terra desconhecida · 06 A taverna Olho Vivo · 07 Dois irmãos |
| III · O nascimento de uma lenda | 08 Os mestres · 09 A resistência · 10 A profecia · 11 O destino das civilizações · 12 O Primeiro Imperador |
| IV · O legado de mil anos | 13 O retorno · 14 O Guerreiro Esquecido · 15 A supremacia humana |
| V · O Apocalipse | 16 Malphas · 17 Lucina · 18 Varkhan |
| VI · O Soberano do Nexus | 19 A preparação final · 20 O Rei Demônio Supremo |

### PENDENTE — índice da entrega 01

- GAIA-001 a 007 — viagem temporal, paradoxo da aldeia e estátua, alteração do passado, relação entre soberanos demoníacos, profecia, Nexus e desfecho. Preservar como referência a rota NG+ sem armas em que o protagonista se torna Rei Demônio e provoca a invasão inicial. Conferir a aplicação dos 50% e as regras antes de definir finais.
- GAIA-009 a 015 — nome do imperador contemporâneo, magia do fundador e do protagonista, destino do anão, morte do elfo, lideranças religiosas e relação dos mestres com o guerreiro lendário.
- GAIA-016 a 022 — nomes territoriais, duração da permanência no passado, idade após o salto temporal, sucessão imperial, revelação da fraude, condições de preservação dos povos e vínculo narrativo entre Campanha e Torre.

**Próximo passo de BRUCE** — aguardar a orientação de Bruno. Se ele escolher o Ato I, retomar pela vida dos irmãos e esclarecer a sequência da escolha, do resgate e da viagem antes de fechar o roteiro. Não presumir aprovação dos seis atos.

**Evidência e limites** — conferência documental de LORE.md, AGENTS.md, HANDOFF.md, PROJECT_STATE.md e versão em index.html. Alteração restrita a HANDOFF.md. Sem mudanças de cânone, código, publicação ou testes de jogo.

## 21/12/2026 — GAIA → BRUCE | Fase 02 · Entrega 02

**Objetivo** — consolidar as definições de Bruno Marlony e retomar o arco inicial no presente. A ordem de aguardar da entrega anterior foi atendida e sucedida pela autorização de desenvolvimento direcionado.

**DEFINIDO** — invasão e morte da irmã → encontro na aldeia e escolha → resgate → missões, exploração e evolução no presente → integração ao exército imperial e libertação de aldeias → derrota diante de Malphas → sacrifício do mestre e herança da espada → descoberta das trevas → conflito entre luz e trevas → viagem de 1.000 anos ao passado → treinamento prolongado e amadurecimento → retorno ao presente → novo confronto com Malphas → Lucina → Varkhan → Rei Demônio Supremo.

**DEFINIDO** — magia inata rudimentar desde o início. Priorizar armas, técnicas físicas, força, velocidade, resistência, equipamentos, poções e manifestações básicas. Concentrar a aprendizagem elemental complexa no passado. Onda de choque, aceleração do golpe e relâmpago em área são exemplos de escala, sem árvore aprovada.

**SUBSTITUÍDAS** — transição direta do antigo capítulo 04 para a chegada ao passado no 05 e leitura do antigo capítulo 16 como estreia de Malphas. Preservar a escolha e o guarda. O conflito de poderes durante o segundo encontro é a causa da viagem.

### PROPOSTO — redistribuição em seis atos e vinte capítulos

| Ato | Capítulos de trabalho |
| --- | --- |
| I · A aldeia | 01 Um dia comum · 02 Pequenas aventuras (aprovado) · 03 Uma promessa (aprovado) · invasão no quarto dia |
| II · O presente após a invasão | 04 Invasão · 05 Os sobreviventes · Integração ao exército e libertação de aldeias · Malphas, descoberta das trevas e viagem (numeração em revisão) |
| III · Mil anos antes | 07 Chegada e taverna Olho Vivo · 08 Os dois amigos e a separação · 09 Os mestres e o amadurecimento · 10 Reencontro e resistência · 11 Profecia e destino dos povos · 12 Fundação do Império |
| IV · O legado | 13 Retorno · 14 Aldeia, estátua e falsificação histórica · 15 Supremacia humana |
| V · O Apocalipse | 16 Terceiro encontro com Malphas · 17 Lucina · 18 Varkhan |
| VI · O Soberano do Nexus | 19 Preparação final · 20 Rei Demônio Supremo |

O antigo primeiro ato foi condensado em 01–03. O novo segundo ato ocupa 04–06. Os antigos atos II e III foram reunidos em 07–12, preservando a morte da irmã do futuro imperador, o ciclope aliado, as missões religiosas, as decisões sobre os povos e o conflito ancestral. Os capítulos 13–20 mantêm os temas, com o reencontro explicitado no 16. A numeração não fixa a duração, a ordem interna do resgate ou o momento da revelação da estátua. Planejar o retorno perto da metade do tempo jogado.

### Pendências e próxima etapa

- GAIA-001 parcialmente resolvida. Causa, ocasião e destino da ida definidos. Permanecem em aberto o retorno e as regras temporais. GAIA-011 parcialmente resolvida. Luz e trevas coexistem, com descoberta das trevas durante a luta. Afinidades elementais específicas e técnicas seguem abertas.
- Preservar as demais pendências da Entrega 01, inclusive o paradoxo da aldeia, a profecia, o Nexus e os finais. Resultado do primeiro encontro atualizado abaixo. Não deduzir origem das trevas, resultado da escolha ou papel de Malphas na criação dos poderes.
- Próxima etapa autorizada — detalhar o arco inicial no presente, especialmente a primeira missão após o resgate, o percurso até Malphas e a passagem do combate à viagem. Submeter novos acontecimentos ao diretor antes de incorporá-los ao cânone.

### Rastreabilidade

Branch `feature/operacao-fundacao` · base `f90d77f458938c7137d7aeae6595aed4a091c8ed` · versão local da branch em index.html `0.5.6b`. Arquivos modificados nesta entrega — [LORE.md](LORE.md) e [HANDOFF.md](HANDOFF.md).

- [5c0a4d47](https://github.com/brunomarlony14-jpg/rpg-alpha-01/commit/5c0a4d479987564c4abf4ab77d15ae9bc098d425) — LORE.md, gravação conferida por releitura integral no GitHub.
- [6ba3d659](https://github.com/brunomarlony14-jpg/rpg-alpha-01/commit/6ba3d659a241906442acc3974283d75eab789992) — HANDOFF.md, revisão estrutural conferida por releitura integral no GitHub.
- Escopo documental. Sem código, promoção à main ou testes de jogo.

### Retomada do arco inicial — PROPOSTA para avaliação

| Trecho | Experiência do jogador | Limite de continuidade |
| --- | --- | --- |
| Antes da invasão | Conhecer a irmã no contexto da aldeia e reconhecer o píer como lugar importante para ela. | Preservar o segredo da estátua. |
| Primeira missão após o resgate | Proposta de objetivo local — verificar se o caminho entre a aldeia e o lago continua transitável. Reutilizar o percurso conhecido para mostrar o que mudou e permitir resolver obstáculos com arma e recursos básicos. | A rota, os obstáculos e a motivação ainda precisam de aprovação. Não exigir uma magia específica. |
| Exploração até Malphas | Aumentar gradualmente a exigência de preparação, escolha de equipamento e uso de poções. | Definir territórios e motivo concreto para procurar Malphas antes de escrever diálogos. |
| Batalha após as missões da resistência | Permitir que o jogador aplique as técnicas aprendidas antes da descoberta das trevas. Distinguir a manifestação das trevas do conflito com a luz que causa a viagem. | Derrota narrativa aprovada. Não fixar limiar de vida, poder desbloqueável ou domínio elemental antecipado. |

### GAIA → BRUCE · 21/12/2026 — Resistência da era atual

Base documental 0.5.6b em `feature/operacao-fundacao`, partida `c91385c780a385a7413db39c6e859aacdfdbb423`. Registro em LORE.md no commit `acac490241123aa7fe0b1d6474f4f26dfbedfc60`. Esta atualização complementa HANDOFF.md.

- **DEFINIDO** — após perder a irmã, o protagonista está desorientado e deseja vingança. A raiva o leva a entrar na pequena resistência após o encontro na aldeia.
- **APROVADO** — sobreviventes de diferentes aldeias formam o grupo liderado pelo guarda que salvou o protagonista. Distinguir esse grupo da resistência ancestral do futuro Primeiro Imperador.
- **PENDENTE** — definir a primeira missão do protagonista no grupo e o caminho até Malphas. A ida ao lago continua como proposta. A motivação individual não estabelece o objetivo coletivo.

### GAIA → BRUCE · 21/12/2026 — Roubo e exploração

Base documental 0.5.6b em `feature/operacao-fundacao`, partida `802297d0e7161765923d03a8a1eb7d8d0bb47311`. Atualizados GAME_DESIGN.md, LORE.md e HANDOFF.md.

**APROVADO** — Roubo será uma das principais magias utilitárias para explorar e abrir baús complexos. Preservar o ensino na caverna e a transmissão deliberada ao ancestral mil anos antes. Próximo ponto para avaliação — definir o primeiro baú acessível após a aula e o que ficará para uma visita posterior. Categorias, níveis, requisitos e interação entre eras continuam como propostas. Registro documental, sem implementação.

### GAIA → BRUCE · 21/12/2026 — Sacrifício do mestre

Base 0.5.6b da branch `feature/operacao-fundacao`, partida `4a220c1549456fb952e1365573ca8b3e24c0b396`. Arquivos alterados — LORE.md (`4fe7686441436ca27108a1c450246ed4c49a4854`) e HANDOFF.md.

**APROVADO.** Malphas vence a batalha após as missões da resistência. O guarda salva o discípulo pela segunda vez, entrega a espada e morre. A perda desperta as trevas. O choque com a luz envia o jovem e a espada mil anos ao passado. Ele preserva a versão herdada e compra a versão nova para o ancestral do mestre, iniciando a transmissão familiar da relíquia.

**SUBSTITUÍDA** a pendência sobre o resultado da primeira luta. Próximo passo proposto — planejar como encenar a derrota sem confundi-la com uma morte comum do jogador. Diálogos, transição jogável, inventário e eventual uso da espada no terceiro encontro aguardam validação. Nenhuma alteração funcional.

### GAIA → BRUCE · 21/12/2026 — Gareth

**DEFINIDO por Bruno Marlony.** Gareth é o guarda da era atual, líder da pequena resistência e mestre do protagonista. O nome do ancestral continua em aberto. Registro em LORE.md no commit `40ab7089804d2cd16b355171f0d39962653f0206` da branch `feature/operacao-fundacao`.

**APROVADO por Bruno Marlony.** Título oficial de Gareth — **O Guardião do Legado**. Registro em LORE.md no commit `cb7568bf8fb045b945674af727320b6cfce07f0e`.

### GAIA → BRUCE · A irmã e o cachecol amarelo

**DEFINIDO por Bruno Marlony.** O amarelo é a cor favorita da irmã. Usar laço amarelo em lugar do vermelho. Durante a invasão, ela volta para casa para tentar buscar o cachecol amarelo que vinha fazendo à mão havia algum tempo para o irmão. Essa volta leva à sua morte. Registro em LORE.md no commit `f1f452efb27c7f52e6498f7d23ad8a0dac606db9`.

**PENDENTE.** O estado da peça e como o irmão descobre o motivo da volta continuam em aberto.

### GAIA → BRUCE · Vittoria — A Menina do Laço Amarelo

**APROVADO por Bruno Marlony.** Nome e título oficiais da irmã do protagonista. Registro em LORE.md no commit `bbe98f9b011821c1b25e1b08c0dec25b6e6a20ea`. O apelido Vivi permanece como proposta.

### GAIA → BRUCE · Brennor — O Guerreiro Esquecido

**APROVADO por Bruno Marlony.** Nome e título oficiais do protagonista. GAIA-008 resolvida com a definição dos nomes dos irmãos Brennor e Vittoria. Registro em LORE.md no commit `c64730317b985871a74294c4f589d93cd0f97ba6`. A possibilidade de o jogador alterar o nome continua em aberto.

### GAIA → BRUCE · 22/12/2026 — Capítulo 02 aprovado

**APROVADO por Bruno Marlony.** Dia 02 — Pequenas aventuras. Kiara acorda Brennor, cinco missões apresentam a rotina da aldeia e o combate, Gareth orienta Brennor no encontro com o javali e Vittoria pede lã amarela para o presente ainda secreto. Cenas e diálogos em LORE.md, commit `160424f3fbe5ec55c9cd8bc6fa74e0383e0e3b95`. Os nomes das missões continuam provisórios.

**SUBSTITUÍDA** a proposta de situar a invasão no capítulo 02 e o resgate no 03. A invasão ocorre no quarto dia. Preservar a escolha e o resgate. A numeração posterior e o total de capítulos seguem em revisão. A continuação está registrada no Dia 03 abaixo.

Base documental 0.5.6b em `feature/operacao-fundacao`, partida `e87a4b4cec29aac1fcb7966b3e8ec2e7f7ea08a0`. Alterações em LORE.md e HANDOFF.md. Aprovação narrativa, sem implementação ou testes de jogo.

### GAIA → BRUCE · 22/12/2026 — Capítulo 03 aprovado

**APROVADO** — Uma promessa. Brennor prepara o café, Vittoria o acompanha pela floresta e ele promete viajar com ela pelo mundo. À noite, o jogador vê o cachecol que continua sendo surpresa para Brennor. Diálogos em LORE.md, commit `64b17248357c09b59b0016bc0df37757254d86a3`.

**PROPOSTO separadamente** — lembranças de Vittoria ao explorar novas regiões. A recuperação do cachecol e o apelido Vivi continuam pendentes.

Próxima etapa — apresentar a abertura da invasão no quarto dia. Base 0.5.6b em `feature/operacao-fundacao`, partida `1fef507c36f9254be33a974d5dd7d2d466cdf6da`. Apenas LORE.md e HANDOFF.md, sem implementação.

### GAIA → BRUCE · 22/12/2026 — Reencontro no quarto dia

**APROVADO** — Brennor encontra Vittoria viva. Os irmãos fogem juntos antes de ela se lembrar do presente e decidir voltar para casa. Registro em LORE.md no commit `760c58b7ec20ca8bb93a3536f80363f2f2d6d965`. Próximo trecho para avaliação — encenação da separação. Permanecem abertas as circunstâncias da recuperação do cachecol e a sequência da escolha e do resgate por Gareth.

Base documental 0.5.6b em `feature/operacao-fundacao`, partida `692e9bc6a211ca26ae7a22c0ef025c157c45725b`. Apenas LORE.md e HANDOFF.md, sem implementação.

### GAIA → BRUCE · 22/12/2026 — Três encontros com Malphas

**DEFINIDO.** No quarto dia, um soldado demoníaco mata Vittoria quando ela retorna com o cachecol. Ao lado do castelo de Malphas, Brennor vê o general e o Rei Demônio em forma base. Pode atacar ou fugir. Se atacar, Malphas o arremessa com magia, deixa-o à beira da morte e comenta a fragilidade humana. Gareth reconhece o perigo, permanece escondido e socorre Brennor após a partida dos dois.

**SUBSTITUÍDA** a contagem anterior. 1. Aldeia e escolha. 2. Batalha após as missões da resistência, sacrifício de Gareth e viagem. 3. Confronto em pé de igualdade após o retorno. Manter a Torre independente.

**PROPOSTO** — culpa por ter se escondido como uma das motivações de Gareth. **PENDENTE** — definir como o cachecol passa a Brennor na rota de ataque. Esta revisão prevalece sobre registros históricos conflitantes.

Base 0.5.6b em `feature/operacao-fundacao`, partida `cdfa0783eb451b3f4141ed7d547202f7f0f58848`. LORE.md em `f1357686dae244e3fe2c4e19b2631eb7bbe0d7ef` e HANDOFF.md. Sem alteração funcional.

### GAIA → BRUCE · 22/12/2026 — Terceiro encontro com Malphas

**DEFINIDO** — após o amadurecimento físico e mental na era ancestral, Brennor enfrenta Malphas em pé de igualdade e sente indiferença diante dele. Descartar a provocação sobre a fragilidade humana sugerida para Brennor. Falas e encenação continuam abertas. A equivalência narrativa de poder não fixa atributos de combate.

Base documental 0.5.6b em `feature/operacao-fundacao`, partida `07790e70a4cc78b4f805d43e4f99097b42f33f09`. LORE.md em `dc56b632f466ba431d8a0b12e15edaaf54ab32b0` e HANDOFF.md. Sem mudanças de código.

### GAIA → BRUCE · 22/12/2026 — Consequência da escolha na aldeia

**DEFINIDO por Bruno Marlony.** Apenas se atacar Malphas no primeiro encontro, Brennor perde permanentemente a visão do olho esquerdo em consequência da magia do general. A continuidade dessa condição acompanha a rota durante a era ancestral e após o retorno. **Visual definido por Bruno Marlony.** O olho afetado permanece fechado, com uma cicatriz visível sobre a pálpebra. Preservar esse detalhe nos retratos e sprites dessa rota após o ferimento. Eventuais efeitos de jogabilidade permanecem em aberto.

Base 0.5.6b em `feature/operacao-fundacao`. LORE.md em `b750f88bc3da110cdf73cb96454138acd737dd85` e HANDOFF.md. Registro narrativo sem implementação.

### GAIA → BRUCE · Brennor pós-ferimento V01

**APROVADO.** Referência descrita em LORE.md, commit `016eb0eaa425082681ac8aca00b1ee41322d6623`. Preservar a esquerda anatômica de Brennor (à direita de quem vê o retrato frontal) ao compor sprites e retratos. Cicatriz vertical sobre o olho esquerdo fechado apenas na rota de ataque após a lesão. Olho direito âmbar. Aprovação visual, sem implementação.

### GAIA → BRUCE · 22/12/2026 — Rota de fuga aprovada

**APROVADO.** Cenas 07B e 08 em LORE.md, commit `25079afd8de23d502ef943a55135d28558659a08`. Na fuga, Brennor recolhe o cachecol e mantém a visão dos dois olhos. Gareth o leva para um esconderijo enquanto os demônios ainda estão na aldeia. Só depois da partida deles os dois seguem até os sobreviventes. No ataque, Gareth aguarda a partida antes de socorrê-lo.

Preservar a escolha até a fala de Gareth no sacrifício. As rotas convergem sem hierarquia moral. Próxima etapa proposta — chegada à resistência. Base documental 0.5.6b, `feature/operacao-fundacao`, partida `b4106eceb1a1d4ab25ab91333d246c75cb86041d`. Apenas LORE.md e HANDOFF.md.

### GAIA → BRUCE · 22/12/2026 — Capítulo 05 aprovado

**APROVADO.** Três dias após a invasão, Brennor desperta na caverna com o cachecol ao lado. Preservar as diferenças das rotas e a conversa anterior com Gareth na fuga. A recuperação do cachecol no ataque continua pendente. A primeira base evolui visualmente com resgates, suprimentos e missões.

Os capítulos 04 (invasão) e 05 (Os sobreviventes) substituem a numeração provisória correspondente. Próximo passo proposto — detalhar a primeira missão e sua consequência visível no abrigo. Não fixar ainda a numeração posterior.

Base 0.5.6b em `feature/operacao-fundacao`, partida `87d14610d7a5bce032d66a797ef93fdc8261a347`. LORE.md em `c6ab927dd3c36c70f5cbb0711fd90e10dbe0c838`, GAME_DESIGN.md em `987f0ec12e94309b67624c6973da2350bf274ed5` e HANDOFF.md. Apenas documentação, sem implementação.

### GAIA → BRUCE · 22/12/2026 — Ecos da aldeia

**APROVADO.** Capítulo 05, cena 02. Gareth entrega uma espada simples a Brennor. Na primeira missão da resistência, o jovem procura sobreviventes e provisões nos arredores da aldeia. O ferreiro do Dia 02 é o primeiro resgate de destaque e libera a oficina. Ver GAME_DESIGN.md para os cinco efeitos no abrigo.

Origem das ferramentas e reencontro detalhados na atualização sobre Haldor. Base 0.5.6b em `feature/operacao-fundacao`, partida `f1b5fe5bfdf300f66bff303c5178bb87d1d632e8`. LORE.md em `a907a2d60e98fa8ea48fb4c5ddda099d86d3cc7c`, GAME_DESIGN.md em `16a5cf399ad94c088441c20c85a290fa87767df0` e HANDOFF.md. Sem alterações funcionais.

### GAIA → BRUCE · 22/12/2026 — Haldor e a oficina

**APROVADO.** Haldor, ferreiro de 52 anos e amigo da família, reconhece o cachecol de Vittoria na cena 03 do capítulo 05. O resgate libera a oficina nas duas rotas. Ferramentas de uma vida é opcional e permite melhorias. Próxima etapa proposta — retorno ao abrigo, preservando as duas possibilidades de coleta.

Branch `feature/operacao-fundacao`, versão 0.5.6b, partida `fe0eb57d9ed009353a36747e67fff97e787228ee`. LORE.md em `88f45272af1fd252114f3fd1f469da567567ee44`, GAME_DESIGN.md em `0683c4d7bd8c55e01264d4ab0b405b3f6cf551ee` e HANDOFF.md. Sem implementação.

### GAIA → BRUCE · 22/12/2026 — Trajes de Haldor

**DEFINIDO.** Personagem da V03 com roupa da V01 na aldeia. Manter a identidade ao trocar para traje especializado na resistência. A mudança acompanha a entrada de Haldor no grupo, independentemente da coleta opcional de ferramentas. Referência em LORE.md, commit `71f95abef117a68d0e57b41a048b0aaad96bc4af`. Registro documental, sem alteração de sprites.

### GAIA → BRUCE · Treino livre no acampamento

**DEFINIDO.** Sessões opcionais e repetíveis para ganhar XP, subir níveis e aprimorar manejo da espada e movimentação. Preservar a possibilidade de avançar sem treinos extras. **PROPOSTO.** Haldor e Gareth como instrutores, com especialidades complementares. Pendente validar exercícios, recompensas e domínio da arma.

Base 0.5.6b em `feature/operacao-fundacao`, partida `46441ca4146ed8cda1173e779f8ad347b9f8ca49`. GAME_DESIGN.md em `e4bebde9998b27f9b3a835d53e5e1d81be121773` e HANDOFF.md. Somente documentação.

### GAIA → BRUCE · 22/12/2026 — Limites do treino diante de Malphas

**DEFINIDO.** A vitória opcional sobre Gareth no treino não permite superar Malphas no segundo encontro. Somente diálogos exclusivos podem refletir o treino nessa batalha. Descartada a proposta de variar sua duração conforme o treino. Falas e critérios pendentes. Preservar a equivalência de poder no terceiro encontro.

Base 0.5.6b em `feature/operacao-fundacao`, partida `25155e53a55aad84b28591cb85ad3b74e952ca38`. GAME_DESIGN.md em `f7d4e5e9eafba38f067ef148f8b7efc11189e280` e HANDOFF.md. Somente documentação.

### GAIA → BRUCE · 22/12/2026 — Reação imperial

**DEFINIDO.** O imperador contemporâneo resiste e reagrupa o exército desde a invasão. A resistência organizada de Gareth se integra às forças imperiais antes do segundo encontro com Malphas. Brennor participa da libertação de aldeias com soldados experientes, cavaleiros e aventureiros. Mostrar perdas humanas expressivas e vitórias locais simultâneas.

**PENDENTE.** Forma do primeiro contato, comando das operações, situação de cada reino e divisão em capítulos. Próximo passo — propor a missão de transição. Base 0.5.6b em `feature/operacao-fundacao`, partida `5035165269442181ea34b9a5f8769d1ecde1c39a`. LORE.md em `f8c0a76b19fcc99077632d48428794e13011c2fe` e HANDOFF.md. Apenas documentação.

### GAIA → BRUCE · 22/12/2026 — Imperador contemporâneo

**DEFINIDO.** O imperador luta pessoalmente. Salvar um percentual de aldeias permite que Brennor seja reconhecido e possa conversar com ele diante de soldados. O imperador admite ter tolerado corrupção da nobreza e atos questionáveis da Igreja pelo que entendia como bem maior. Independentemente da conversa, enfrenta sozinho dois generais e morre protegendo a fuga da família e dos soldados.

Ver atualização de aprovação abaixo. Base 0.5.6b em `feature/operacao-fundacao`, partida `1f739577c85354abc0dca15cc4bb3a9fdd7fb69b`. LORE.md em `6cee04679541d57765cc6df64e539b64e9feae1e`, GAME_DESIGN.md em `9f6e72334a6e5c111b44a546b9b9fa85ee0fe7e7` e HANDOFF.md. Registro documental, sem implementação.

### GAIA → BRUCE · 22/12/2026 — Arco imperial aprovado

**APROVADO.** Reconhecimento aos 25%, 50%, 75% e 100%. Aos 75%, conversa opcional com três respostas. Independentemente da conversa, o jogador controla o imperador sozinho contra Lucina e Varkhan. A missão é bem-sucedida quando o último soldado chega à segurança. O imperador morre após garantir a fuga.

**PENDENTE.** Situar o sacrifício em relação à viagem temporal, preservar os três encontros com Malphas e os confrontos posteriores de Brennor com os generais. Detalhar contagem das aldeias, janela da conversa e novas tentativas.

Base 0.5.6b em `feature/operacao-fundacao`, partida `ffa598954b84e5689a1e3e50858c19f039b8eace`. LORE.md em `2d8c0a8f0009a9dafb4d28a72da943f314c537ba`, GAME_DESIGN.md em `8b4738b53c4de7812778e8fdc490b7df412d28b6` e HANDOFF.md. Aprovação narrativa e de design, sem implementação.

### GAIA → BRUCE · Motivação do Primeiro Imperador

**DEFINIDO.** O jovem ambiciona uma vida melhor para a irmã. Com a morte dela, abandona esse projeto e entra na resistência movido pela raiva. Sua ascensão decorre de suas ações. Ao escrever as cenas, deixar que o jogador perceba essa transformação pelas escolhas do personagem. A fala sobre conquistar o mundo era uma sugestão e não integra o cânone.

Base 0.5.6b em `feature/operacao-fundacao`, partida `c99fedce57307eedcf7720a1ca3a22bebf9ce2d2`. LORE.md em `0b723d25b92970e27a62c5e88c30bd1044822982` e HANDOFF.md. Apenas documentação.

### GAIA → BRUCE · 22/12/2026 — Raizen e revisão do Dia 01

**APROVADO.** Raizen — O Primeiro Imperador. GAIA-009 parcialmente resolvida. Nome do imperador contemporâneo ainda pendente. LORE.md em `10513e8ac1021c991e9d49e95717f6396be2c660`.

**Capítulo 01 — Um dia comum.** Roteiro preliminar recuperado da conversa, pendente de consolidação cena a cena. O bloco de três dias antes da invasão está definido.

1. Vittoria acorda Brennor com um travesseiro. O jogador assume o controle.
2. Exploração da casa, retrato dos pais, baú, espada simples e pista da lã amarela.
3. Missão proposta “Antes do anoitecer” — visitar Haldor, conhecer a praça e os moradores, buscar suprimentos na floresta e encontrar Vittoria no lago.
4. Interação com a placa do Guerreiro Esquecido na praça. Preservar o segredo da identidade.
5. Pôr do sol no píer. Os irmãos falam da ausência dos pais. Reservar a promessa de conhecer o mundo para o Dia 03.

**PENDENTE.** Fechar diálogos, objetivos obrigatórios e opcionais, suprimentos, condições de conclusão e transição para o despertar com Kiara no Dia 02. Não antecipar a aula de Gareth do Dia 02 nem usar coelhos como alvos. Inspeção estática de interface/menu.js em main 03f5b38 e develop a8e48f1 (0.5.6c) — campanha indisponível no menu oficial. Sem teste de execução.

Base documental 0.5.6b em `feature/operacao-fundacao`. Apenas LORE.md e HANDOFF.md.

### GAIA → BRUCE · Capítulo 01 — Residência aprovada

**APROVADO.** A Entrega 01 substitui a abertura preliminar acima. O pai morreu em serviço militar e a mãe faleceu depois. A espada antiga do pai é a primeira arma de treino. Preservar as duas entregas posteriores de Gareth. Abertura, residência, diálogos, objetos e lista de Antes do anoitecer em LORE.md e GAME_DESIGN.md.

**PENDENTE.** Causa da morte da mãe e detalhes de eventual vínculo entre o pai e Gareth. Próxima entrega — aldeia, moradores e rotinas. Restam especificações das missões, floresta, lago e transição para o Dia 02.

Base 0.5.6b em `feature/operacao-fundacao`, partida `8ab815435a8f3d6d1aae78a25b2770f4308b183c`. LORE.md em `4f1c41a710ea101263383874af0fafdfd8a781cc`, GAME_DESIGN.md em `cfe32f24ee6dc8848a74500ea622eca7f74b2e83` e HANDOFF.md. Sem implementação.

### GAIA → BRUCE · 22/12/2026 — Geografia das duas eras

**DEFINIDO.** Um grande continente reúne todas as civilizações no escopo atual. Raizen localiza a região por referências válidas na era ancestral. Uma lembrança de Vittoria inspira o nome da aldeia. **PENDENTE.** Validar a posição do lago e das fronteiras antes de fechar os nomes.

Base 0.5.6b em `feature/operacao-fundacao`, partida `304b369914affca4f4a06157203d3711b10e0cd0`. LORE.md em `a0cf96e463c6267b79ff08b5ab1d8b724ba20546` e HANDOFF.md. Somente documentação.

### GAIA → BRUCE · Dragões no continente

**DEFINIDO.** Muitas lendas, poucos avistamentos. A presença de dragões não estabelece uma nova potência territorial. **PROPOSTO.** Encontro com um dragão zumbi, sem capítulo ou classificação de chefe definidos. Referência em LORE.md, commit `84c484eae804595991874fda284b3be3215b5938`. Base 0.5.6b em `feature/operacao-fundacao`. Apenas documentação.
