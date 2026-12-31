# ATLAS 004 — Integração da exploração

30/12/2026 · P1 · feature/atlas-exploracao-004 · implementação 419f8d109b2f8ca7b8de7049e31273f4366b6377

## Base e auditoria

Alpha 0.5.7, main 95f38bb. A base c396c06 da ordem estava três commits à frente, zero atrás, apenas documentação. O título HTML e o menu ainda indicam 0.5.6c. A versão foi identificada pelo histórico e docs/CICLO_057.md. AGENTS.md e Protocolo Mestre não recuperados nos caminhos consultados. Aplicadas governança fornecida e diretrizes da ordem.

interface/menu.js mantém três personagens e uma tela de espera. interface/play.js bloqueia a Campanha e faz a ponte com ambientes de teste. A única mudança no menu é o botão Campanha · protótipo em Modo Desenvolvedor. Reutiliza Phaser local 3.90.0 e os perfis já existentes. Arena, Laboratório, controles e preferências anteriores intactos no diff. Não carregar o runtime de combate na exploração.

## Contrato

- Servir a raiz HTTP. Acessar campaign/ pelo modo desenvolvedor, selecionar slot, tocar para caminhar ou usar setas. A até 64 unidades, tocar em Entrar ou pressionar E. Retornar na área inicial. Slots reabre o seletor.
- campaign/core.mjs registra mundo → Bravel → floresta → lago/coreto, planície dos coelhos, montanha das aves ou região dos slimes. Para expandir, registrar id estável, nível, título, conexões e spawn, adicionar portal na origem e campaign/maps/id.json. Evitar sobreposição dos raios. Ciclos ativos são bloqueados. Retorno desempilha a posição exata anterior.
- campaign/view.mjs usa uma cena parametrizada em 540 × 960. O carregador busca somente o JSON do destino (color hexadecimal e caption), com limite de 8 segundos. O recurso anterior é substituído após sucesso. Marcadores são destruídos ao trocar. PROPOSTO layout, cores, coordenadas e controles de teste. Sem texturas finais, NPCs ou combate. Integrar camadas e colisões com a arte validada.
- advance em Bravel simula rotina → aventuras → promessa → invasão → pós-invasão (ruins, ainda dia 4). O último estado persiste ao sair e retornar. GAIA e ARES devem ligar os eventos aprovados a esse contrato e substituir o botão de teste. Habitats opcionais.
- nexoryn.campaign.slots.v1 somente leitura. Migração por associação de perfil sem conversão nem alteração de chapter. Slots vazios recebem identidade de teste separada. nexoryn.campaign.preview. + índice + identidade guarda version 1, day, invaded, id, x, y, path. Grava em transição e avanço, sem salvar cada passo. Versões desconhecidas e origens inválidas bloqueiam abertura. Falha de carga ou escrita preserva o último checkpoint. Verificação de gravação concorrente não é trava atômica entre abas.

## Evidências e entrega

Node 24.24.0, node --test tests/campaign.test.cjs, 4 passaram, 0 falharam. Cobertura de proximidade, dupla entrada, quatro destinos, pilha, recarga, dias, variante, slots, dados legados simulados, indisponibilidade, quota, conflito, corrupção e versão futura. Sintaxe de menu, cena e teste de navegador verificada com node --check.

PENDENTE P1 antes da integração oficial. Confirmar suíte completa e tests/campaign.browser.cjs no Actions, incluindo toque e recarga. Chromium ausente no executor, navegador remoto sem rota local. Validar em Android real suspensão, retorno, controles, legibilidade e metas 50/45 FPS com VEGA e ARGUS. Sem homologação. Reversão por retirada da branch ou reversão do commit de implementação, mantendo dados no armazenamento. Não integrar o gatilho de CI específico da branch na publicação.
