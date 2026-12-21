# NEXORYN — Alpha 0.5.6c

RPG medieval 2D em desenvolvimento, utilizando Phaser 3.90.0, HTML, CSS e JavaScript.

A Alpha 0.5.6c está em integração na develop, com diagnóstico de carregamento, Phaser local e carregamento seletivo no Laboratório. A publicação oficial depende de aprovação. As entradas originais permanecem em index.html, arena/index.html e laboratory/index.html.

## Executar

Sirva a raiz do projeto por HTTP (por exemplo, com Python 3: python -m http.server 8000) e abra a página inicial. A biblioteca Phaser 3.90.0 é servida localmente pelo projeto, sem dependência do CDN. Funcionamento offline não homologado.

## Testes

Com Node.js instalado, na raiz do projeto:

```sh
node --test tests/*.test.cjs
```

Os testes verificam lógica de criaturas, persistência do HUD, condições das portas da Torre e paridade de recursos e animações com 0.5.6. Também é necessário validar a jogabilidade em dispositivo Android.

## Organização

Veja [Diretrizes de arquitetura e desenvolvimento](docs/ARQUITETURA_NEXORYN.md) e [Guia de integração](docs/MIGRACAO_056.md).

A branch `main` mantém a versão estável; `develop` destina-se às próximas integrações. A 0.5.7 RC1 não faz parte desta versão. Consulte [Migração estrutural 0.5.6a](docs/MIGRACAO_056a.md) e [Homologação 0.5.6b](docs/HOMOLOGACAO_056b.md).
