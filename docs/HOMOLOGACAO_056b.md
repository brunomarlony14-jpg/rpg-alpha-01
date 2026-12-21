# NEXORYN Alpha 0.5.6b — correção de homologação

Base: 0.5.6a, develop, commit 972958a05ab5f016a4fb15fbe6d308ceb938f96e.
Main permanece na 0.5.6 aprovada até nova autorização de promoção.

## Escopo

- BUG-001: o carregador anterior iniciava a contagem somente após o evento load do iframe. A 0.5.6b inicia o limite de 35 segundos antes da navegação, informa a fase e o tempo decorrido, e oferece nova tentativa ou retorno ao menu. Após 12 segundos, informa que a carga está demorando. Cada tentativa descarta o iframe anterior e desativa seu monitoramento; falhas de inicialização também podem ser recuperadas. Isso elimina a espera indefinida do carregador sob a condição testada, mas não garante redução do tempo de transferência nem elimina problemas de conexão/CDN.
- Campanha: não lança mais a aldeia experimental em Novo Jogo/Continuar. A criação de um personagem em slot vazio permanece disponível e salva o registro, retornando à tela informando que a história está em desenvolvimento. Slots já ocupados não podem ser sobrescritos enquanto a campanha não estiver disponível. O endereço direto de entrada da campanha também é bloqueado. Aldeia e cenários experimentais permanecem no Modo Desenvolvedor.
- Mantidos os arquivos dos motores Arena e Laboratório, todos os sprites, catálogo visual, configurações do HUD e chaves de armazenamento. Não altera combate, progressão, IA, Malphas ou balanceamento. Mantém os caminhos públicos legados.

## Evidências

- Cinco suítes Node aprovadas: paridade visual/assets, runtime de criaturas, HUD, portas, e novo teste de carregamento e campanha.
- Novo teste de regressão simula iframe sem evento load, prazo esgotado, descarte do iframe, nova tentativa com evento antigo atrasado, carga bem-sucedida, falha de inicialização, retorno ao menu, bloqueio de acesso direto, proteção dos slots e rota de cenários.
- Prévia local em navegador: menu 0.5.6b, seleção Continuar (slots pré-existentes preservados), proteção contra sobrescrita via Novo Jogo, aviso de campanha em desenvolvimento, carregamento da Torre, HUD previamente personalizado preservado, retorno, aldeia no laboratório de cenários e laboratório de criaturas/treino livre.
- Teste de rede lenta/falha real no Android não realizado nesta etapa. O timeout e retry são validados por simulação automatizada, não por bloqueio real da rede. Não houve benchmark comparável de FPS em hardware móvel. Os resultados do Android na 0.5.6a continuam como referência, não como homologação automática da 0.5.6b.

## Próximos passos

- Homologar o carregamento e os fluxos de Campanha/Torre/laboratórios no telefone.
- Medir FPS da aldeia/floresta, investigar o custo de renderização e otimizar separadamente; meta de 50 FPS na exploração e 45 FPS no combate.
- Integrar a 0.5.7 RC1 separadamente, vinculando vitória real contra Malphas ao salvamento de andares e desbloqueio permanente. Não simular vitória no jogo oficial.
- Promover para main apenas após aprovação de Bruno.
