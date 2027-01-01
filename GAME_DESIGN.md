# Design vigente — 01/01/2027

- DEFINIDO: três modos principais Campanha, Torre do Apocalipse e Laboratório. Arena de hordas interna ao Laboratório; preservar arena/index.html e laboratory/index.html e saves independentes.
- APROVADO: Torre andares 1 Goblin de Elite, 2 Esqueleto Soldado, 3 Rei Goblin, 4 Lich I, 5 Death Knight, 6 Cavaleiro Espectral, 7 Lich II, 8 Ogro Tribal, 9 Golem Vulcânico, 10 Cavaleiro Abissal. Generais reservados para etapas avançadas. Apenas primeiro andar publicado provisoriamente; não inferir disponibilidade dos demais.
- Andar 01: 45 inimigos (19 selvagens, 11 magos, 14 soldados, 1 Elite chefe), guardião soldado fortalecido, três seções internas, horda prévia na câmara e reforços únicos do chefe. Sem cura automática entre seções. Preservar progressão, repetição e desbloqueio; seleção pendente.
- DEFINIDO: categorias Comum/Avançado/Raro/Supremo/Divino, hierarquia proporcional por família, atributos naturais separados de modificadores de encontro. Rei > Elite > Soldado > Selvagem; antigos chefes podem reaparecer após estreia. Valores e paleta final sujeitos a validação. Coelhos e Kiara não combatentes; ciclopes neutros.
- Campanha: quatro níveis de exploração, retorno ao ponto de origem, quatro dias no Capítulo 01, roteiro v1.2 e retratos reutilizáveis. Preservar cenas históricas aprovadas; reconciliar conflitos antes de implementar. Rota ataque: ferimento esquerdo permanente; fuga: visão intacta. Sem unificar saves.
- Preservar HUD personalizável, controles móveis e funcionalidades aprovadas. Consultar docs/CICLO_057.md, LORE.md, docs/CAMPANHA_01_DIRETRIZES_E_ORDENS.md e docs/RETRATOS_NARRATIVOS.md. Histórico abaixo contém propostas e decisões substituídas; não usar como especificação vigente sem conferir.

> LEGADO — 01/01/2027. Registro histórico recuperado da Fundação (b8e7f997e244922a10bbb2a0168816967c6337ad). Base original anterior à Alpha 0.5.7. Informações de versão, tarefas, bugs, testes e desempenho abaixo exigem reconciliação com a versão atual; não constituem homologação atual. Consultar docs/CICLO_057.md, docs/CAMPANHA_01_DIRETRIZES_E_ORDENS.md e HANDOFF.md. Preservar decisões aprovadas e protocolo vigente.

# Design — registro inicial
RPG ação 2D, Android, Phaser 3.90. Modos Campanha, Torre, Arena e Laboratório; preservar entradas públicas. Laboratório visual/animações e combate/hordas. HUD personalizável persistente, controles móveis multitoque. Mecânicas previstas no checklist não constituem confirmação de implementação. Campanha bloqueada na candidata; aldeia experimental isolada. Catálogo central de criaturas e sistemas comuns incrementais. Ver docs/ARQUITETURA_NEXORYN.md. Inventário detalhado de armas, atributos e mecânicas aprovadas pendente de recuperação e conferência.

## Decisões recuperadas de conversas anteriores
Referência de design, não confirmação de implementação na 0.5.6b.
- Resolução lógica 540×960, vertical 9:16; câmera acompanha jogador; HUD retrato, nível, HP 100/100, estamina 20/20; direcional virtual, ataque, especial, salto, esquiva, interação, seletor de armas; espada inicial; multitoque e teclado, sem zoom/rolagem involuntária.
- Combate: esquiva com invulnerabilidade temporária, XP e nível, orbes, morte. Espada: especial Corte em Área (curto/médio), supremo Chuva das Lâminas (médio/longo, menor que flecha), dissipação no limite.
- Torre: exterior/tutorial, Goblin de Elite Guardião do Portão (+30% HP, demais atributos iguais), Malphas, Lucina, Varkhan, Rei Demônio. Vitória real desbloqueia próximo andar permanentemente; morte não apaga progresso; repetir andares. Implementação da progressão completa pendente.
- Criaturas: Goblin Selvagem I primitivo, II mago, Soldado cobre, Elite prata, Rei Demônio ouro; morcego e javali. Bípedes sem poderes: repouso, patrulha, alerta, provocação, perseguição, combate, retorno, dano, atordoamento, morte. Oito direções lógicas, quatro sprites direcionais; referência de quadros repouso 6, caminhada 10, ataque 12, morte 12, conferir por criatura. Goblin Selvagem: caminhada 64×64, transparente, sem legendas; não alterar outras animações em correção isolada. Soldado mais organizado, validações específicas pendentes.
- Kiara: conceito visual aprovado 18/12, gata filhote cinza rajada, patas brancas, peito/queixo claros, orelhas grandes, olhos expressivos, cauda rajada escura na ponta. Criatura única amigável da vila. Comportamento brincalhão e mordidinha inofensiva, imunidade a ataques e animações idle/walk/run/sneak/attack/sit/sleep/play são propostas de implementação, não concluídas.
- HUD: personalização por arraste, tamanho e transparência; preservar preferências. HUD adaptativo apenas proposta opcional, nunca mover botões durante combate sem aprovação.
- Mapas: aldeia, floresta, exterior e Torre; laboratório visual e combate separados. Mapa-múndi estilo Chrono Trigger/Zelda/Pokémon. Ver LORE.md.

## Campanha — magia Roubo e baús

**APROVADO por Bruno Marlony.** Roubo é uma das principais magias utilitárias de exploração. Permite abrir baús complexos para obter itens. Diferentes tipos de baú podem exigir maior domínio da magia, incentivando o retorno a locais já explorados.

**PROPOSTO.** A classificação em sete tipos de baú, os cinco níveis de Roubo, as chaves alternativas e os selos especiais continuam sujeitos a avaliação. A hipótese de conservar itens em baús entre eras também permanece em aberto. Nenhuma tabela de requisitos ou recompensas está fechada.

## Campanha · Capítulo 05 — Abrigo da resistência

**APROVADO por Bruno Marlony.** A caverna funciona como primeira base operacional da resistência no presente. O espaço inclui área de descanso e recuperação, fogueira central, depósito de suprimentos, espaço de treinamento, enfermaria improvisada, quadro de missões e área de planejamento de Gareth.

O jogador acompanha visualmente a evolução do acampamento conforme resgata sobreviventes, recupera suprimentos e realiza missões. O abrigo começa com recursos escassos. As primeiras melhorias estão descritas abaixo. A sequência das etapas e os requisitos detalhados permanecem em aberto.

### Ecos da aldeia — primeira missão da resistência

**APROVADO por Bruno Marlony.** Após receber a espada simples de Gareth, Brennor retorna aos arredores da aldeia, procura sobreviventes, recupera alimentos, coleta ervas medicinais, elimina pequenos grupos de goblins e volta ao acampamento. O primeiro resgate de destaque é o do ferreiro já conhecido no Dia 02.

| Ação ou recurso | Efeito no abrigo |
| --- | --- |
| Recuperar alimentos | Preparação das primeiras refeições |
| Coletar ervas medicinais | Melhoria da enfermaria |
| Recuperar ferramentas | Reparos no abrigo |
| Resgatar sobreviventes | Novos habitantes e serviços |
| Resgatar o ferreiro | Liberação da oficina |


#### Ferramentas de uma vida

**APROVADO.** Objetivo secundário de Ecos da aldeia. Após libertar Haldor e antes de deixar a antiga oficina, Brennor pode recuperar as ferramentas do ferreiro. O resgate por si só libera a oficina no acampamento. Recuperar as ferramentas permite reparos no abrigo e uma oficina mais completa para aprimorar equipamentos. Quantidades, custos e benefícios específicos permanecem em aberto.

### Acampamento da resistência — treino livre

**DEFINIDO por Bruno Marlony.** O jogador pode seguir a campanha de imediato ou dedicar tempo a treinos opcionais e repetíveis no acampamento. Treinar concede experiência para subir níveis de Brennor e permite aperfeiçoar o manejo da espada e a movimentação. A referência é a liberdade de repetir combates nos mapas iniciais. As sessões extras não são pré-requisito para continuar a história.

**PROPOSTO.** Haldor orienta o manejo da lâmina e Gareth conduz exercícios de movimentação e combate. Usar a progressão de XP existente. Permanecem em aberto a distribuição das aulas, os valores de XP e a forma de representar o domínio da espada. Não presumir uma segunda barra de experiência.

#### Segundo encontro com Malphas

**DEFINIDO por Bruno Marlony.** Brennor pode vencer Gareth em duelo de treino. Mesmo assim, por mais que treine, perde para Malphas antes da viagem temporal. Nesse confronto, a única variação específica por treinamento permitida são falas exclusivas. Não criar fases, mudanças de duração, recompensas ou desfechos condicionados ao treino. Preservar a progressão normal de XP, as falas ligadas à escolha na aldeia, o sacrifício de Gareth e a viagem. Texto e critérios das falas de treino permanecem em aberto.

## Reconquista · Encontro com o imperador contemporâneo

**DEFINIDO.** Antes da morte do imperador, atingir 75% de aldeias salvas por Brennor libera a oportunidade de encontrá-lo no campo de batalha. O reconhecimento decorre da atuação em defesa da humanidade. O encontro é opcional. Abaixo do limiar ou sem realizar a conversa, a história prossegue e o imperador ainda se sacrifica para proteger a família e os soldados.


**APROVADO em 22/12/2026.** Marcos de reconhecimento por aldeias libertadas.

| Percentual alcançado | Reconhecimento |
| --- | --- |
| 25% | Soldados |
| 50% | Comandantes |
| 75% | Acesso à conversa opcional O preço de governar |
| 100% | Reconhecimento máximo pela campanha |

As três respostas da conversa convergem para a reflexão registrada em LORE.md. A última batalha é jogável em todas as rotas, inclusive abaixo de 75% ou se o jogador dispensar a conversa.

### A última batalha do imperador

O jogador controla temporariamente o imperador sozinho contra Lucina e Varkhan. Objetivo — resistir até que a família, os sobreviventes e os soldados escapem. A passagem do último soldado pelo ponto de segurança confirma o sucesso. A morte do imperador após a retirada é o desfecho da missão vitoriosa. Vencer não exige derrotar os generais.

**PENDENTE.** Conjunto de aldeias elegíveis, critério de libertação, tratamento de reocupações, janela da conversa e regras de nova tentativa em caso de falha antes da retirada.

## Campanha · Dia 01 — Residência dos irmãos

**APROVADO.** Após o despertar, o jogador controla Brennor e recebe “Encontre Vittoria na cozinha”. Pode explorar livremente a residência. A abertura introduz movimentação, interação, diálogos, inventário, equipamentos e registro de missões.

| Objeto | Interação |
| --- | --- |
| Cama | Descansar |
| Baú | Acessar armazenamento |
| Espada do pai | Equipar a primeira arma de treinamento |
| Espelho | Observar aparência |
| Retrato | Ver a família. Se Vittoria estiver próxima, incluir a troca de provocações |
| Estante | Consultar livros |
| Lareira | Examinar |
| Novelo amarelo | Primeira inspeção com fala de Brennor. Segunda com reação de Vittoria |
| Portas | Passar entre ambientes |

### Antes do anoitecer

Ao receber a lista no café da manhã, Brennor deve equipar a espada, visitar Haldor, comprar mantimentos, coletar ingredientes na floresta e encontrar Vittoria no píer. Preservar a distinção entre a espada inicial do pai, a espada simples entregue por Gareth antes de Ecos da aldeia e a relíquia herdada no sacrifício do mestre.

**PENDENTE.** Detalhar itens, quantidades e condições de conclusão. Para implementação, prever a espada já equipada ao receber a lista e estabelecer quando Vittoria estará ao alcance do retrato e do novelo.
