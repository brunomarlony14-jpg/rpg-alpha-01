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
