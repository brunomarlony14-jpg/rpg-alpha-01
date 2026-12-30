# NEXORYN STUDIOS — NOVA
## Entrega técnica — Goblin Mago V1.0
Data: 29/12/2026 · Escopo: Capítulo 01 / Torre, primeiro andar.

**Status: aguardando homologação do diretor.** Conceito anterior Goblin Selvagem II preservado; classificação Avançado / azul permanece proposta. Nenhuma mecânica, estatística ou habilidade oficial foi definida nesta entrega. Não houve alteração, commit ou publicação no GitHub.

## Produção efetiva
- Conceito frontal original recuperado do arquivo `NEXORYN_Goblins_Referencias_Frontais.zip` e poses de ação anteriores reutilizadas.
- Sete spritesheets corporais em PNG RGBA. A caminhada V3 foi copiada sem alteração (SHA-256 igual ao original; ver manifest/QA).
- Novos ciclos de repouso e corrida, conjuração e ataque, dano e morte. Duas texturas de efeitos violeta independentes do corpo, apenas sugestões visuais.
- Oito GIFs individuais de avaliação. Os GIFs de ações únicas reiniciam para permitir inspeção; no jogo, essas ações devem executar uma vez.
- A extração por células inicialmente cortou a ponta de alguns cajados laterais. O problema foi corrigido usando componentes conectados da imagem-fonte inteira, sem regeneração redundante. Confirmado visualmente na textura final.

## Especificações
Cada quadro é 128 × 128. Corpo: quatro linhas, na ordem `down`, `right`, `up`, `left`. Base do pé y=121; origem sugerida (0,5; 121/128), sujeita à convenção de colisão/escala do jogo. Na corrida, as fases 2 e 5 (índices de base zero) têm base elevada para a suspensão. As texturas não contêm emissão mágica incorporada ao corpo; o cristal do cajado é parte do equipamento.

| Arquivo | Dimensão | Quadros por direção | FPS sugerido | Repetição |
|---|---:|---:|---:|---:|
| idle.png | 512 × 512 | 4 | 5 | -1 |
| walk.png | 1024 × 512 | 8 | 10 | -1 |
| run.png | 768 × 512 | 6 | 14 | -1 |
| cast.png | 512 × 512 | 4 | 7 | 0 |
| attack.png | 640 × 512 | 5 | 11 | 0 |
| hurt.png | 512 × 512 | 4 | 12 | 0 |
| death.png | 768 × 512 | 6 | 8 | 0 |
| vfx_charge.png | 768 × 128 | 6 (sem direção) | 10 | 0 |
| vfx_release.png | 768 × 128 | 6 (sem direção) | 12 | 0 |

148 quadros corporais + 12 quadros de efeitos. Todas as células contêm arte e os quadros de cada textura têm hashes distintos. Nenhum pixel não transparente na borda externa das células. Esta é uma validação técnica, não validação automática de anatomia.

## Integração recomendada
O catálogo da branch `feature/057-consolidacao` (`assets/data/creature-catalog.js`, blob `e8801a03ac79c858fe394deb07982b178ab802dd`) foi consultado novamente. Ainda não inclui `goblin_mago`. A estrutura existente usa `directions.goblin`, spritesheets de dimensão de quadro uniforme e tuplas `[count,rate,repeat]`.

Após homologação, BRUCE/ATLAS podem copiar a pasta `goblin_mago` para `assets/criaturas/goblin_mago`, adicionar a entrada abaixo ao catálogo de desenvolvimento, incluir o ID nas ordens seletivas de carregamento e registro, e adequar explicitamente a escala visual e os identificadores do Laboratório. Não modificar outras criaturas ou usar a escala de fallback do Goblin Selvagem sem avaliação.

```js
  goblin_mago: {
    folder: 'criaturas/goblin_mago',
    texturePrefix: 'mago',
    frameSize: 128,
    directions: directions.goblin,
    actions: {
      idle:[4,5,-1], walk:[8,10,-1], run:[6,14,-1],
      cast:[4,7,0], attack:[5,11,0], hurt:[4,12,0], death:[6,8,0]
    }
  },
```

Os efeitos não devem entrar na tabela corporal de quatro direções. Carregar separadamente com 128 × 128, somente quando necessários. O quadro de liberação sugerido do ataque é o índice 2 (zero-based), apenas como um marcador de efeito visual; sincronização com dano e regras de IA é decisão técnica posterior.

## Evidências
- QA automatizada de arquivos: 7 texturas corporais + 2 de efeitos, todos os 160 quadros presentes, margens transparentes, hashes únicos por textura, e caminhada V3 intacta.
- Teste isolado de catálogo em Node com a cópia real da estrutura do GitHub e entrada proposta somente na memória: 7 carregamentos, 28 registros direcionais, intervalos corretos, carregamento seletivo preservado. Resultado `PASS`. Ver `qa/QA_catalogo_mock.json`.
- Estimativa de texturas decodificadas em RGBA: exatamente 10 MiB para todas as folhas em conjunto, sem mipmaps e overhead. Usar carregamento seletivo, não presumir desempenho. Tamanho comprimido exato em `manifest.json`.
- Não foram executados testes de renderização em Phaser 3.90 ou em Android real. Nenhum FPS medido. Requer ARGUS/VEGA para homologação prática.

## Auditoria artística interna (subjetiva, não homologação)
| Ação | Nota interna | Observação |
|---|---:|---|
| Idle | 9/10 | Apoio estável, respiração discreta, capuz e cajado preservados. |
| Walk | 9/10 | V3 mantida sem alteração; pequenas variações do capuz já registradas. |
| Run | 9/10 | Impulsão e alternância, capa dinâmica, fase suspensa distinta da caminhada. |
| Cast | 9/10 | Preparação e elevação do cajado, término preparado para ataque. |
| Attack | 9/10 | Liberação e recuperação, duas poses intermediárias próximas entre si; efeitos separados. |
| Hurt | 9/10 | Recuo e retorno, sem dano gráfico. |
| Death | 9/10 | Recuo, ajoelhar, queda e repouso final; a passagem de ajoelhar à queda é estilizada. |

As notas são avaliação das poses e prévias, não teste em jogo. Há pequenas variações de luz e posição do capuz entre fontes. Ajustar velocidade de deslocamento e origem efetiva em cenário para prevenir deslizamento. Não se presume aprovação final, integração do combate, atributos ou versão oficial.

## Próximo passo
Avaliação visual pelo diretor; somente depois, integração em branch autorizada e testes em Laboratório e Torre, mantendo as demais criaturas atuais.
