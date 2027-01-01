# Pendências vigentes — Alpha 0.5.7

| ID | Prioridade | Estado |
|---|---|---|
| TOR-SEL | P1 | Seleção de andares ausente; preservar desbloqueios e repetição |
| PERF-EXT | P1 | Desempenho exterior abaixo da meta em amostras anteriores; medir novamente |
| QA-SAVE | P1 | Persistência real após reinício e isolamento complementar pendentes |
| UI-OVER | P2 | Sobreposição de interface pendente |
| DOC-001 | P2 | Recuperação dos documentos concluída; reconciliação e backup pendentes |

Fonte: docs/CICLO_057.md, autorização de publicação provisória. Nenhum problema histórico é encerrado por esta atualização. IDs novos são identificadores documentais de BRUCE.

> LEGADO — 01/01/2027. Registro histórico recuperado da Fundação (b8e7f997e244922a10bbb2a0168816967c6337ad). Base original anterior à Alpha 0.5.7. Informações de versão, tarefas, bugs, testes e desempenho abaixo exigem reconciliação com a versão atual; não constituem homologação atual. Consultar docs/CICLO_057.md, docs/CAMPANHA_01_DIRETRIZES_E_ORDENS.md e HANDOFF.md. Preservar decisões aprovadas e protocolo vigente.

# Inventário
| ID | Prioridade | Estado |
|---|---|---|
| BUG-001 | P1 | Correção de timeout na candidata; rede real pendente |
| QA-001 | P1 | Homologação Android pendente |
| PERF-001 | P1 validação | FPS/memória pendentes |
| TEC-001 | P2 | Duplicação lógica Torre relatada; verificar |
| TEC-002 | P2 | goblins.html legado; auditar referências antes de excluir |
| DOC-001 | P2 | Consolidação documental em andamento |
| TEC-003/004 | P3 | Títulos/cache legados relatados |
| DEV-001/002 | P4 | Centralização e futura integração 0.5.7 |
P0: nenhum identificado pelo ORION, não garantia. P0 crítico; P1 alto; P2 médio; P3 baixo; P4 melhoria. Priorizar P0/P1. Ver HANDOFF.

## Atualização 20/12/2026
BUG-001: recuperação parcial observada em vídeo Android (aviso de lentidão e retorno ao menu); carregamento dos modos bloqueado, causa não determinada. QA-001: abertura/menu/créditos/Novo Jogo e persistência de slots preliminarmente observados, commit hospedado não confirmado. PERF-001: sem FPS. TEC-001: inspeção estática de 760403b confirma módulo towerSave duplicado em arena/index.html e laboratory/index.html, linhas 34–41; Arena chama initialize na linha 43 e status na linha 397; Laboratório não apresenta referências ao identificador towerSave além da declaração, nem chamada a completeFloor localizada em ambos os arquivos. Não há evidência de escrita efetiva pelo Laboratório nesse fluxo; teste dinâmico permanece pendente. Não remover nem refatorar nesta auditoria.

## TEC-002 — inspeção de referências, 20/12/2026
Base funcional 760403b. Inspecionados index.html, interface/menu.js, interface/play.js, arena/index.html, laboratory/index.html, README, docs/ARQUITETURA_NEXORYN.md, docs/MIGRACAO_056.md, docs/MIGRACAO_056a.md e tests/asset-catalog.test.cjs. Nenhuma referência executável direta a goblins.html nesses arquivos; interface/play.js linha 144 usa laboratory/index.html. Documentos de migração determinam preservação temporária por compatibilidade. Busca de código na main retornou referências documentais, não cobre integralmente develop. Conteúdo interno do legado, acessos diretos externos e árvore completa não auditados. Manter arquivo e URL; tamanho ~14,9 MB reportado anteriormente, não medido nesta inspeção. Não inferir impacto no download inicial. Estado P2 parcialmente investigado, sem autorização de remoção. Nenhum teste funcional novo.

## Retorno ORION — Alpha 0.5.6c — 20/12/2026
Commit analisado 60732f60b1e5d243eca992da7437bacf6fdce79f, branch fix/056c-estabilidade. ORION relata execução local Node 20.20.2, 6/6 suítes, zero falhas, ~660 ms; logs não anexados. BRUCE verificou CI Node 22, execução 50636423401, etapa de testes success: https://github.com/brunomarlony14-jpg/rpg-alpha-01/actions/runs/50636423401 . Parecer favorável à continuidade controlada, sem homologação. ORION não identificou novos P0/P1; P3 cache inconsistente, P4 percentual nativo não ponderado. BRUCE aceita recomendações: Android P1, Phaser local e carregamento seletivo P2 em etapas isoladas, cache P3. BUG-001 permanece aberto; FPS, memória, rede, legibilidade e recuperação real pendentes. Sem publicação ou promoção de branches. Relato externo não reproduzido localmente por BRUCE.


## Validação Codespaces e Android — 20/12/2026
BUG-001 P1: jogo carregou no Codespaces em Android, mas aviso de lentidão observado; causa e recuperação integral pendentes. QA-001: validação funcional preliminar positiva, homologação aberta. PERF-001: amostras visuais do contador interno: Torre 50–58, exploração 41–54, hordas 47–58 FPS; exploração abaixo da meta em parte das amostras. Sem médias contínuas ou memória medida. Conferir identificação da versão no menu (P2 proposto).
