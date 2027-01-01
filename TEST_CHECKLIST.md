# Checklist vigente — Alpha 0.5.7

CI 52669017833 success no candidato 508cbe3 conforme docs/CICLO_057.md; não reexecutado nesta operação. Publicação provisória não equivale a homologação.
- [ ] Seleção de andares e repetição do primeiro
- [ ] Persistência após fechar navegador e isolamento Campanha/Torre
- [ ] FPS exterior >=50 e combate >=45 em Android real
- [ ] Regressão de HUD e sobreposição de interface
- [ ] Campanha: integração do roteiro v1.2, quatro níveis de exploração, retorno exato, checkpoints e variantes
- [ ] Regressões completas Arena/Laboratório e menu oficial

Histórico abaixo preservado; não transportar aprovações entre commits automaticamente.

> LEGADO — 01/01/2027. Registro histórico da Fundação (b8e7f997e244922a10bbb2a0168816967c6337ad), anterior à Alpha 0.5.7. Requer reconciliação; não constitui estado ou homologação atual. Consultar HANDOFF.md e docs/CICLO_057.md.

# Checklist de homologação 0.5.6b
Todos os itens manuais abaixo pendentes; não inferir aprovação por testes simulados.
## Interface
- [ ] menu
- [ ] Novo Jogo
- [ ] Continuar
- [ ] modos
- [ ] configurações
- [ ] HUD
- [ ] personalização
- [ ] persistência
## Jogabilidade
- [ ] movimento
- [ ] multitoque
- [ ] básico
- [ ] especial
- [ ] supremo
- [ ] esquiva
- [ ] invulnerabilidade
- [ ] salto
- [ ] interação
- [ ] troca armas
- [ ] estamina
- [ ] vida
- [ ] XP
- [ ] nível
- [ ] morte/reinício
## Criaturas
- [ ] repouso
- [ ] caminhada
- [ ] patrulha
- [ ] alerta
- [ ] perseguição
- [ ] ataque
- [ ] dano
- [ ] atordoamento
- [ ] retorno
- [ ] morte
- [ ] colisões
- [ ] direção
- [ ] sprites
## Mundo
- [ ] mapas
- [ ] colisões ambientais
- [ ] limites
- [ ] câmera
- [ ] transições
- [ ] NPCs
- [ ] interações
- [ ] ausência de experimentos indevidos
## Sistemas
- [ ] saves campanha/torre
- [ ] independência
- [ ] recuperação
- [ ] compatibilidade
- [ ] persistência após fechar navegador
- [ ] retorno menu
## Desempenho
- [ ] FPS exploração/combate
- [ ] múltiplos inimigos
- [ ] efeitos
- [ ] memória
- [ ] carregamento
- [ ] travamentos
Estados: aprovado com evidência, reprovado, parcial, pendente, bloqueado, não aplicável. ORION reportou 5/5 suítes Node aprovadas (HANDOFF); BRUCE não reexecutou. Registrar dispositivo, commit, passos e evidência.

## Evidências Android — 20/12/2026
Hospedagem de teste informada na conversa; commit não confirmado, comportamento compatível com 0.5.6b. Capturas do diretor confirmam abertura, menu, créditos, aviso de campanha em desenvolvimento após Novo Jogo e slots Lucy/Teste visíveis após fechar e reabrir (reabertura confirmada pelo diretor). Aprovação preliminar desses fluxos somente na hospedagem observada; Continuar não confirmado separadamente. Vídeo de aproximadamente 3min26s: aviso de lentidão e retorno ao menu observados; cenários não carregaram em conexão instável relatada. Timeout de 35s e retry não validados integralmente. Combate, FPS e demais testes pendentes/bloqueados. Não atribuir resultados ao commit funcional sem verificar hospedagem.

## CI Alpha 0.5.6c — 20/12/2026
Branch fix/056c-estabilidade, commit 8e71048e6abe025b6850001c4b20a264da5f036c. GitHub Actions execução 50636011485, job 156245299137: completed/success; etapa node --test tests/*.test.cjs success. Cinco suítes existentes identificadas previamente; logs TAP individuais não consultados. Evidência: https://github.com/brunomarlony14-jpg/rpg-alpha-01/actions/runs/50636011485 . Não substitui testes Android, FPS, validação visual ou homologação. Workflow restrito à branch candidata.

## Retorno ORION — Alpha 0.5.6c — 20/12/2026
Commit analisado 60732f60b1e5d243eca992da7437bacf6fdce79f, branch fix/056c-estabilidade. ORION relata execução local Node 20.20.2, 6/6 suítes, zero falhas, ~660 ms; logs não anexados. BRUCE verificou CI Node 22, execução 50636423401, etapa de testes success: https://github.com/brunomarlony14-jpg/rpg-alpha-01/actions/runs/50636423401 . Parecer favorável à continuidade controlada, sem homologação. ORION não identificou novos P0/P1; P3 cache inconsistente, P4 percentual nativo não ponderado. BRUCE aceita recomendações: Android P1, Phaser local e carregamento seletivo P2 em etapas isoladas, cache P3. BUG-001 permanece aberto; FPS, memória, rede, legibilidade e recuperação real pendentes. Sem publicação ou promoção de branches. Relato externo não reproduzido localmente por BRUCE.


## Validação Codespaces e Android — 20/12/2026
Codespaces: capturas do diretor confirmam branch fix/056c-estabilidade, commit 60732f6, árvore limpa, Node v24.22.2, 6 pass e 0 fail. Execução distinta exibiu 343,82 ms. Servidor HTTP porta 8000 e vídeo Android de 9min46s: abertura, menu, bloqueio campanha, Torre, movimento/combate, HUD acessível, aldeia, mapa-múndi, laboratório, animações, hordas e retorno observados por amostragem visual BRUCE. Hordas: 71 abates, nível 10, fase 02 concluída conforme análise anterior. Validação preliminar, não homologação; persistência, isolamento dinâmico, timeout/retry e desempenho contínuo pendentes.
