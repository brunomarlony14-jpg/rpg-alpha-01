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
