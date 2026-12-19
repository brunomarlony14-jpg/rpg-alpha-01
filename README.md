# NEXORYN — Alpha 0.5.6b

RPG medieval 2D em desenvolvimento, utilizando Phaser 3.90.0, HTML, CSS e JavaScript.

A versão Alpha 0.5.6 foi aprovada por Bruno em 18/12/2026 e permanece na main. A versão 0.5.6b candidata em develop corrige a separação da Campanha e a recuperação de carregamento sobre a 0.5.6a estrutural; não inclui novos combates ou conteúdo experimental. As entradas originais permanecem em index.html, arena/index.html e laboratory/index.html.

## Executar

Sirva a raiz do projeto por HTTP (por exemplo, com Python 3: python -m http.server 8000) e abra a página inicial. A biblioteca Phaser é carregada de um CDN; há necessidade de conexão para o primeiro carregamento.

## Testes

Com Node.js instalado, na raiz do projeto:

```sh
node --test tests/*.test.cjs
```

Os testes verificam lógica de criaturas, persistência do HUD, condições das portas da Torre e paridade de recursos e animações com 0.5.6. Também é necessário validar a jogabilidade em dispositivo Android.

## Organização

Veja [Diretrizes de arquitetura e desenvolvimento](docs/ARQUITETURA_NEXORYN.md) e [Guia de integração](docs/MIGRACAO_056.md).

A branch `main` mantém a versão estável; `develop` destina-se às próximas integrações. A 0.5.7 RC1 não faz parte desta versão. Consulte [Migração estrutural 0.5.6a](docs/MIGRACAO_056a.md) e [Homologação 0.5.6b](docs/HOMOLOGACAO_056b.md).
