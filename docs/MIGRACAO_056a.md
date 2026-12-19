# NEXORYN Alpha 0.5.6a — refatoração estrutural

Base aprovada: main, commit `524877bf1f80864fb0271f1bef0647f340498e53`. Candidato em develop; não publicar sem aprovação.

## Alterações

- Removidas 57 ocorrências Base64 dos HTML ativos arena/index.html e laboratory/index.html: 40 imagens únicas, extraídas sem reprocessar ou alterar bytes.
- HTML da Arena: 9.970.745 → 61.365 bytes. HTML do Laboratório: 7.658.087 → 79.430 bytes. Redução conjunta dos HTMLs: cerca de 99,2%, não uma medição de FPS.
- Sprites do Ravok em assets/criaturas/ravok/. Decorações comuns em assets/cenarios/compartilhados/. Imagens específicas do laboratório permanecem separadas das da Torre.
- O terreno da Arena declarava MIME JPEG, mas continha PNG. Arquivo salvo como PNG, sem alterar bytes. Terreno JPEG do Laboratório é distinto e preservado.
- Barril e casa da aldeia eram reutilizados com chaves diferentes; usam o mesmo arquivo, mantendo cada chave Phaser. O mesmo vale para Ravok e decorações presentes nos dois modos.
- assets/data/creature-catalog.js centraliza IDs, pastas canônicas, quadros, velocidades, repetição, ordenação das direções, escala e rotinas de carregamento/registro de animações do protagonista, Goblin Selvagem, Soldado, Elite e Ravok.
- Arena e Laboratório utilizam o catálogo comum. Regras de combate, IA, salvamento, HUD, navegação, caminhos públicos e balanceamento não alterados. Campanha continua não jogável: usará os mesmos recursos quando implementada.
- A pasta canônica do protagonista é assets/personagens/protagonista/. A cópia física assets/player/ e a página laboratory/goblins.html são mantidas temporariamente por compatibilidade; não removê-las até a auditoria integral dos caminhos legados.
- Não incorpora Malphas 0.5.7 RC1 nem Kiara; ambos seguem para ciclos posteriores.

## Validação

- Quatro suítes Node aprovadas (criaturas, HUD, portas e paridade de recursos).
- O teste asset-catalog verifica 57 referências extraídas, SHA-256, formato real dos arquivos, dimensões dos sprites e paridade da ordem e configuração de carregamento e registro de todas as animações com 0.5.6.
- Não houve medição de FPS nem homologação jogável no Android nesta etapa. Antes de promover à main, testar menu, tela cheia, controles, animações, combate, colisões, passagens e saves no aparelho.

## Próxima etapa

Auditar dependências legadas antes de apagar a cópia assets/player. Ampliar o catálogo de criaturas para atributos, colisões e habilidades; unificar os sistemas gradualmente, sem migrar experimentos para os modos oficiais.
