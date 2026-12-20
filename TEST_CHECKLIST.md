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
