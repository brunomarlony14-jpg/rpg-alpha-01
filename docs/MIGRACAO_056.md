# Integração da versão 0.5.6 no GitHub

Repositório: https://github.com/brunomarlony14-jpg/rpg-alpha-01

## Situação

Em 18/12/2026, a primeira tentativa de escrita retornou HTTP 403. Após a autorização do aplicativo para este repositório, a ramificação develop foi criada com sucesso a partir de main, no commit 811305ce70b3289e2010373cc1c8242092d2dfca. Esta integração prepara a versão 0.5.6 para homologação em develop, com os caminhos da raiz do repositório e testes ajustados ao novo local. A promoção à main depende da aprovação de Bruno.

## Arquivos a substituir (comparação com main de 17/12/2026)

- index.html
- arena/index.html
- laboratory/index.html
- interface/menu.js
- README.md (atualizado para informar a versão e as instruções)

## Arquivos novos

- interface/play.html
- interface/play.js
- interface/play.css
- assets/systems/creature-runtime.js
- assets/systems/hud-preferences.js
- tests/creature-runtime.test.cjs
- tests/hud-preferences.test.cjs
- tests/tower-doors.test.cjs
- docs/ARQUITETURA_NEXORYN.md
- docs/MIGRACAO_056.md

Os demais recursos da cópia (inclusive os 31 PNGs) coincidiam com a versão oficial no momento da comparação. Não é necessário reenviá-los se continuarem iguais. Preservar laboratory/goblins.html (legado, ausente da cópia 0.5.6), qualquer arquivo novo do GitHub e todo o histórico. Não enviar o ZIP como um único arquivo do jogo: extrair e sobrepor os arquivos nas pastas correspondentes.

## Passos

1. Resolver a permissão de escrita no GitHub.
2. Atualizar a comparação da main antes de modificar qualquer arquivo.
3. Criar develop a partir de main, ou conferir se já existe.
4. Copiar/subir os arquivos listados, preservando a estrutura. Não excluir arquivos legados.
5. Registrar um commit: Integra base de testes NEXORYN 0.5.6
6. Executar os três testes e homologar a navegação, controles, sprites, combate e passagens na versão de desenvolvimento.
7. Após aprovação, propor e integrar à main; não alterar o destino de hospedagem sem verificar a configuração existente.

A cópia empacotada não inclui arquivos de configuração interna da hospedagem, histórico Git ou dados locais do navegador. O HUD e salvamentos de endereços diferentes não são automaticamente compartilhados.

## Verificação técnica após a integração — 18/12/2026

- Commit de código homologado por testes automatizados: `c9d95438d364958266129c32cdd934d5b29d625c` (develop).
- Comparação do pacote NEXORYN_056_Integracao_GitHub.zip com a árvore do commit: 57 arquivos idênticos por SHA de blob; a diferença documental em docs/MIGRACAO_056.md é esperada. O arquivo legado laboratory/goblins.html existe no repositório e foi preservado.
- `node --test tests/*.test.cjs`: 3 testes aprovados, 0 falhas. Os arquivos de teste e de código avaliados coincidem com o commit.
- Candidato 0.5.7 RC1 recuperado separadamente: 5 testes aprovados, sem integração nesta etapa. Malphas e seus valores/arte provisórios ficam fora da base 0.5.6 até a conclusão da homologação.

### Homologação prática pendente (Android)

- [ ] Menu: iniciar jogo, voltar, abrir Torre e Laboratório; Novo Jogo não abre a aldeia experimental.
- [ ] HUD/controles: tela cheia, toque simultâneo, ataque/esquiva/salto e persistência de preferências após recarregar.
- [ ] Laboratório: selecionar criaturas, animações e combate; validar escala, direção, colisões, dano e morte.
- [ ] Torre: exterior, primeiro salão, condições das passagens e acesso permitido à sala do chefe.
- [ ] Verificar separação de progresso Campanha/Torre, além de desempenho (50 FPS exploração, 45 FPS combate como metas mínimas).

No momento da verificação técnica, a homologação prática ainda não havia sido executada pelo assistente.

## Aprovação da versão — 18/12/2026

Bruno aprovou explicitamente a versão 0.5.6 após a confirmação dos três testes automatizados. Autorizada a promoção de develop para main sem incluir a versão 0.5.7 RC1. A aprovação geral foi registrada; não foram fornecidos resultados individuais da lista Android nem medições de FPS, portanto não se declara a execução de cada teste prático.
