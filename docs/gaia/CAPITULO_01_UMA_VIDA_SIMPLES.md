# Uma vida simples
## NEXORYN STUDIOS · Campanha · Capítulo 01
Ordem 001 · P1 · 30/12/2026 · GAIA → BRUCE · Revisão 1 para Bruno Marlony

**PROPOSTO para avaliação.** O jogador aprende o caminho de casa até a praça acompanhando a irmã. Depois da invasão, precisa reconhecer esse mesmo caminho para orientar os sobreviventes. O que ela lhe ensinou de manhã tem utilidade antes de o capítulo terminar.

### 1. Continuidade e limites

| Estado | Base recuperada e aplicação |
|---|---|
| DEFINIDO | Ordem 001 e histórico de GAIA de 15 a 23/12. Presente, Bravel, protagonista de 17 anos e irmã de 14. Casa, praça, ferraria, igreja e taverna. Começar pela rotina dos irmãos. |
| DEFINIDO | A invasão destrói a aldeia. O protagonista presencia a morte da irmã e um guarda o salva. Ainda no presente, o herói cumpre missões, explora e evolui antes do primeiro confronto com Malphas. |
| DEFINIDO | Restrição interna de continuidade de 22/12. A descoberta das trevas no confronto e o conflito com a luz antecedem o deslocamento de mil anos. Não mostrar esses fatos, a identidade da estátua ou o futuro dos irmãos nesta abertura. |
| APROVADO | Preservar “Toque para iniciar” e o protagonista na apresentação. O conceito visual de Kiara foi aprovado. Sua participação é opcional e a disponibilidade de sprites continua por verificar. |
| PENDENTE | Registros mencionam pais falecidos, laço amarelo, cachecol ou lenço, Gareth e uma possível escolha no resgate. Preservar o laço como referência visual. Não fixar causa da morte dos pais, posse ou transferência do tecido, ferimento, sacrifício ou nome definitivo. Usar “Guarda” na tela. |
| PROPOSTO | Toda encenação, fala, recompensa, posição, mecânica e divisão abaixo. A tarefa após o resgate encerra esta proposta. O limite definitivo do capítulo permanece PENDENTE. |

**Base documental.** GitHub main, Alpha 0.5.7, 95f38bb1c2bca632be5927d41f3724c365f955e8. O README ainda menciona 0.5.6c. Consultado docs/CICLO_057.md, que prevê trabalho de GAIA na aldeia, floresta e missões. LORE.md, GAME_DESIGN.md, DECISIONS.md e HANDOFF.md não foram localizados na raiz ou em docs/ de main e develop (a8e48f1a6efe821d64dc73eba7fab524aa35a8ad). Histórico parcialmente recuperado, sem transcrição integral das cenas. Este relatório serve de transferência para avaliação.

### 2. Bravel e elenco · PROPOSTO

Usar um único mapa exterior em dois estados. Da soleira da casa vê-se a praça. À esquerda, a ferraria e a passagem estreita junto à taverna. À direita, a igreja com o sino. Atrás da praça, caminho do lago, com vista para as montanhas. Representar o píer na borda do mapa se houver arte compatível. Sem carregar floresta ou interiores. Após o ataque, destroços fecham a rua central. A passagem lateral continua transitável.

| Papel | Presença e função |
|---|---|
| Protagonista | Usar nome do slot ou “Irmão” no diálogo. Começa convencido de que conhece todos os atalhos. Termina repetindo as instruções dela. |
| Irmã | Laço amarelo, iniciativa própria, humor seco. Quer chegar ao píer a tempo de ver os peixes. Descobre a passagem que o irmão ignora. |
| Ferreiro | Trabalha junto à praça. Precisa de ajuda para desobstruir a rua. Reaparece junto à igreja. |
| Taverneira | Recebe a entrega e, mais tarde, orienta moradores fora de quadro. |
| Guarda | Referência interna Gareth. Resgata o irmão e pede orientação. Não conhece a passagem. |
| Kiara | Filhote cinza rajada, patas brancas, curiosa e inofensiva. Só aparece no evento opcional. |

### 3. Roteiro e catálogo funcional · PROPOSTO

A ordem das falas é a ordem de exibição. Cada fala ocupa uma caixa. As ações entre colchetes não aparecem no texto. Fora dos gatilhos, moradores permanecem em animação ociosa, sem ícone de conversa. Cada conclusão grava a próxima etapa uma única vez. Nenhum evento concede XP, moeda ou equipamento nesta revisão.

#### C01-E00 · Só mais um minuto — abertura
**Local e elenco** — Soleira da casa, irmãos.  
**Início** — Novo jogo de Campanha confirmado em slot disponível. Escurecimento breve. Texto “Bravel” e, em seguida, “Capítulo 01 — Uma vida simples”. A irmã já está à porta, olhando para a rua.

- Irmã — Se você disser “só mais um minuto”, eu vou sozinha.
- Irmão — Só mais um…
- Irmã — Ótimo. Fico com os dois lugares no píer.
- Irmão — Espera. Você viu os peixes de novo?
- Irmã — Vi. E hoje eu vou provar que eles pulam mais alto que o seu joelho.
- [Batidas metálicas vindas da praça.]
- Irmão — O que foi isso?
- Irmã — A roda da carroça soltou de novo. Vem por aqui.

**Objetivo** — Avançar a conversa.  
**Conclusão e recompensa** — Última fala aceita. Liberar movimento, mostrar “Encontre sua irmã na praça” e iniciar M01.  
**Imagem, som e dependências** — Fachada, irmãos, título, manhã, duas batidas. Câmera fixa até devolver o controle. ATLAS precisa validar criação do slot e bloqueio de comandos durante a fala.

#### C01-M01 · A rua entupida — principal
**Local e elenco** — Praça, junto à ferraria. Irmãos e ferreiro.  
**Início** — E00 concluído. A irmã aguarda ao lado do ferreiro.  
**Objetivo** — Caminhar até ela, interagir e retirar o cesto do caminho.

- Ferreiro — Cuidado com o eixo! Se a carroça tombar, lá se vão as maçãs.
- Irmão — Eu seguro. Você tira a roda.
- Irmã — E com que mão ele vai pôr a outra?
- Ferreiro — Ela tem razão. Levem aquele cesto pra taverna. Já me dá espaço pra trabalhar.
- Irmão — Pela praça não passa.
- Irmã — Por trás da ferraria passa. Eu te mostro.

[Exibir “Pegue o cesto”. Se voltar ao ferreiro antes da coleta, ele diz “O cesto junto à roda, por favor.”]

**Conclusão e recompensa** — Interagir com o cesto após a conversa. Ocultar objeto, marcar carga narrativa e abrir M02.  
**Imagem, som e dependências** — Roda ou carroça parada, cesto, som de madeira. Colisão fixa, interação contextual e marcador. Sem física de carga ou inventário novo.

#### C01-M02 · Onde a sombra acaba — principal
**Local e elenco** — Ferraria, passagem lateral e taverna. Irmãos e taverneira.  
**Início** — Cesto recolhido. Posicionar a irmã na esquina.  
**Objetivo** — Localizar a passagem e entregar o cesto.

- [Na esquina, uma vez.]
- Irmã — Viu a sombra da chaminé? Onde ela acaba, vira à esquerda.
- Irmão — Desde quando tem um caminho aí?
- Irmã — Desde que você ficou grande demais pra brincar de esconder.
- [Interagir com a taverneira.]
- Taverneira — Achei que ia ter que servir torta sem maçã.
- Irmã — Se sobrar uma, a gente aceita.
- Taverneira — Uma torta?
- Irmã — Eu ia pedir uma maçã, mas gostei da ideia.
- Taverneira — Voltem depois que esfriar.

**Conclusão e recompensa** — Aceitar a última fala, consumir carga, liberar ida ao píer e M03. Se chegar à entrega sem ativar a esquina, tocar as três primeiras falas antes da entrega.  
**Imagem, som e dependências** — Chaminé com sombra pintada, placa da taverna e ruído de cesto pousando. ATLAS registra pista vista. NOVA reposiciona a irmã fora de quadro ou em transição curta. Sem IA de escolta.

#### C01-S01 · Caçadora de botas — secundária opcional
**Local e elenco** — Degrau da taverna. Irmãos e Kiara.  
**Início** — Após M02, antes da conversa no píer, somente com recurso validado.  
**Objetivo** — Parar junto à gata e interagir uma vez.

- [Kiara toca a ponta da bota.]
- Irmão — Essa bota é nova, Kiara.
- Irmã — Fica parado. Ela só caça o que foge.
- Irmão — E se eu quiser andar?
- Irmã — Aí eu aposto na Kiara.

**Conclusão e recompensa** — Encerrar conversa e registrar S01 vista. Recompensa narrativa em M03. Ignorar ou sair da área mantém M03 livre.  
**Imagem, som e dependências** — Sprite ocioso e miado opcional. Sem dano, alvo ou colisão impeditiva. NOVA valida identidade visual. Omitir S01 se faltar arte.

#### C01-M03 · Até o joelho — principal
**Local e elenco** — Píer na margem do lago. Irmãos.  
**Início** — M02 concluída. Ir ao píer não inicia a cena automaticamente.  
**Objetivo** — Falar com a irmã e observar a água ao lado dela.

- [Somente se S01 vista.] Irmã — Olha só. As duas botas chegaram inteiras.
- Irmã — Senta aqui. E não bate o pé na madeira.
- Irmão — Você inventou essa história só pra me fazer sair de casa?
- Irmã — Shhh. Olha ali.

[Exibir “Observar a água”. Ao interagir, surgem círculos na água e ouve-se um salto. Sem teste de reflexo.]

- Irmão — Isso nem chegou no meu joelho.
- Irmã — Chegou no meu.
- Irmão — Ah, agora é o seu joelho?
- Irmã — Amanhã a gente traz uma vara e faz uma marca. Aí não tem discussão.
- Irmão — Amanhã, então.
- [O sino toca três vezes em rápida sucessão.]
- Irmã — Ele nunca toca assim.
- Irmão — Fica perto de mim.

**Conclusão e recompensa** — Última fala inicia E04 na entrada da praça. A visita opcional expira sem penalidade.  
**Imagem, som e dependências** — Água, borda de madeira, dois anéis simples, respingo e sino com legenda. Sem animação de pesca ou necessidade de sentar. Gravar a espera pela interação para permitir retomada.

#### C01-E04 · O terceiro toque — acontecimento obrigatório
**Local e elenco** — Acesso à praça e abrigo junto à igreja. Irmãos, ferreiro e guarda.  
**Início** — M03 concluída. Gravar entrada da cena. Mostrar a praça atacada, moradores fora de quadro, silhuetas demoníacas e fogo ao fundo.  
**Objetivo** — Acompanhar a cena. Retirar marcadores de objetivo e comandos de combate. Não sugerir que a perda poderia ser evitada por habilidade.

- Ferreiro — Pra igreja! Saiam do meio da rua!
- Irmã — A passagem, lembra? Pela ferraria!
- [Um impacto separa os dois. O irmão vê uma das criaturas atingir a irmã. Ela cai. A criatura sai do quadro. Sem detalhe gráfico.]
- Irmão — Ei! Olha pra mim.
- [Ele se ajoelha ao lado dela. O sino para.]
- Irmão — Eu tô aqui. Aperta a minha mão.
- [A mão dela permanece imóvel. O guarda se abaixa e verifica o pulso.]
- Guarda — Ela morreu, rapaz.
- Irmão — Não. Espera um pouco.
- [Estalo de madeira. O guarda o puxa para fora do alcance de uma viga. Corte breve para o abrigo.]
- Guarda — Fica aqui comigo. Respira.

**Conclusão e recompensa** — Resgate confirmado. Gravar Bravel devastada, ausência da irmã e etapa M05 na mesma operação. Sem tela de derrota.  
**Imagem, som e dependências** — Mesmo mapa com bloqueios alternados, fumaça limitada, sombra, impacto, silêncio e corte. Usar enquadramentos estáticos para mãos, queda e retirada se faltarem poses. GAIA precisa de validação da encenação, do agressor e da agência do jogador. Não atribuir o golpe a um chefe específico.

#### C01-M05 · A passagem — principal no presente
**Local e elenco** — Abrigo da igreja, fundos da ferraria e taverna. Irmão, guarda e taverneira.  
**Início** — E04 concluído. Devolver controle no abrigo.  
**Objetivo** — Ouvir o guarda, localizar a passagem pelo outro lado e avisar a taverneira.

- [Interagir com o guarda.]
- Guarda — Tem gente presa na taverna. A rua cedeu. Você conhece outro caminho?
- Irmão — A sombra…
- Guarda — O quê?
- Irmão — A chaminé da ferraria. Tem uma passagem atrás dela.
- Guarda — Consegue mostrar a saída pra quem tá lá? Eu seguro este lado.
- [Se retornar ao guarda durante a busca.] Guarda — Eu fico aqui. Chama por eles na porta.
- [Na passagem, uma vez.] Irmão — Onde a sombra acaba…
- [À porta da taverna.]
- Irmão — Sou eu! Dá pra sair pelos fundos!
- Taverneira — Tem duas crianças comigo. Cabe todo mundo?
- Irmão — Um de cada vez. Segue a parede até a igreja. O guarda tá esperando.
- Taverneira — Ouviram? Mãos dadas. Vamos.

**Conclusão e recompensa** — Depois da fala final, registrar grupo avisado e iniciar E06. Se o jogador achar a porta antes da pista, disparar a fala da passagem na porta. Recompensa visível no abrigo.  
**Imagem, som e dependências** — Mesma chaminé, mesmo traçado. Manter a base da chaminé visível mesmo sem sombra. Vozes representadas por texto e passos opcionais. Abrir interação da porta apenas após falar com o guarda. Sem cronômetro, combate, escolta ou simulação de multidão.

#### C01-E06 · A marca — encerramento
**Local e elenco** — Abrigo da igreja com vista para a margem. Protagonista, taverneira e guarda.  
**Início** — M05 concluída. Corte para o abrigo. A taverneira agora está ao lado do guarda.  
**Objetivo** — Acompanhar a chegada e concluir a conversa.

- Taverneira — Estamos todos aqui. Como você conhecia aquela passagem?
- Irmão — Ela me mostrou hoje.
- [Pausa. A taverneira se senta perto dele.]
- Guarda — Quando você estiver pronto, vamos procurar os outros.
- Irmão — Só mais um minuto.
- [Corte para a água. Um peixe salta. Duas ondas se abrem junto ao píer.]
- Irmão — Passou do meu joelho.

[Escurecer. Exibir “Fim do Capítulo 01 — Uma vida simples”.]

**Conclusão e recompensa** — Gravar capítulo concluído no presente. Oferecer “Voltar ao menu” após confirmação da gravação. Manter o slot concluído, sem iniciar outro capítulo automaticamente.  
**Imagem, som e dependências** — Reutilizar plano e respingo de M03. Pausa avançável, legendas e retorno ao menu. Sem profecia, salto temporal ou promessa de conteúdo disponível.

### 4. Transferência técnica para BRUCE · PROPOSTO

**Primeira entrega jogável** — E00, M01 e M02, com retorno seguro após a entrega. Em versão interna, sinalizar “Fim da prévia” e manter M03 disponível para uma versão posterior. Não gravar capítulo completo. Segunda etapa até E06 após validação da invasão. S01 é independente.

**Estado mínimo por slot da Campanha** — Usar o mecanismo existente após auditoria. Registrar etapa, subetapa e indicadores de pista vista e S01 vista. Derivar carga, personagens, bloqueios e objetivo da etapa. Evitar duas fontes de verdade. Nunca gravar dados da Torre, Arena ou Laboratório.

| Entrada | Próximo ponto seguro | Recuperação |
|---|---|---|
| E00 | M01 conversa → coleta | Casa ou praça, conforme progresso |
| M01 coleta | M02 entrega | Cesto fora do chão, aviso da entrega |
| M02 entrega | M03 conversa → observar | Píer disponível, S01 apenas antes da conversa |
| S01 | Retomar M03 conversa | Manter indicador opcional e não repetir |
| M03 observar | E04 | Reiniciar cena se interrompida antes do resgate |
| E04 | M05 guarda → porta | Abrigo, mapa destruído e irmã ausente |
| M05 porta | E06 | Taverneira no abrigo |
| E06 | C01 concluído | Menu da Campanha, sem repetir a invasão |

Avançar por toque solto, consumir a entrada antes de liberar movimento e impedir duplo acionamento. Interrupção de conversa retoma o início do bloco ainda não confirmado. Se uma gravação falhar, manter estado em memória e oferecer “Tentar salvar novamente”. Não substituir slot antigo sem migração validada. Saídas prematuras do mapa mantêm o objetivo atual visível.

### 5. Recursos e responsáveis · PROPOSTO

| Frente | Entrega e dependência |
|---|---|
| GAIA | Validar texto e enquadramentos com o diretor. Conferir geografia do lago e percurso em ambos os estados. |
| ATLAS | Auditar cenas, slots, diálogos, gatilhos, câmera e colisões na base oficial antes de integrar. Recuperar gravação anterior em falha. |
| ARES | Validar movimento e interação por toque, neutralizar ações durante cenas e devolver controle sem ataque involuntário. Não mudar atributos. |
| NOVA | Inventariar protagonista jovem, irmã, três adultos, silhueta e Kiara opcional. Priorizar poses existentes e cortes. Não usar visual futuro sem aprovação. |
| VEGA | Medir praça e invasão, limitar fumaça, reutilizar texturas. Meta de exploração ≥50 FPS, ideal ≥60. Meta de combate ≥45 em regressão dos modos existentes. |
| ARGUS | Registrar build, aparelho, navegador, passos e evidências por cenário. Separar automação, navegador e Android real. |
| BRUCE | Resolver pendências criativas com Bruno, revisar viabilidade e autorizar integração em branch própria. |

**Inventário mínimo a conferir** — Um exterior modular com cinco fachadas, praça, chaminé, margem e píer. Dois estados de colisão, cesto, obstáculo e destroços. Cinco personagens humanos, ameaça em silhueta e gata opcional. Interface de fala, objetivo, interação e fim. Sons de metal, madeira, cesto, água, sino, impacto e passos. Substituir som ausente por indicação textual. Sem dublagem, trilha nova, serviço pago ou contratação. Nenhum arquivo de arte ou áudio foi verificado como pronto nesta entrega.

### 6. Aceite, decisões e riscos

**PENDENTE de Bruno, em ordem de impacto**

1. Aprovar o corte após M05 e E06 ou delimitar a abertura antes da invasão. A ordem histórica posterior permanece preservada.
2. Validar a causa imediata da morte, a presença do guarda e se existe escolha de reação. Uma escolha exigirá falas e testes próprios. Nenhuma bifurcação está homologada.
3. Confirmar nomes, laço e cachecol, eventual entrega e momento da cicatriz. A revisão evita mostrar transferência ou lesão permanente.
4. Validar o trajeto do lago, a tarefa das maçãs, o motivo do joelho e a participação opcional de Kiara.

**Riscos previstos e testes de aceite propostos** — Prioridades de triagem, sem alegação de defeitos observados.

- P0 · Comparar saves dos demais modos antes e depois de novo jogo, retomada e falha de gravação. Nenhum dado alheio pode mudar.
- P1 · Recarregar cada ponto da tabela, inclusive durante E04. Nenhuma etapa pode bloquear a rota, duplicar a entrega ou restaurar a irmã após o resgate.
- P1 · Percorrer a rota com e sem S01, ignorar os dois gatilhos de passagem e tentar entregar antes da coleta. Ambos os percursos válidos chegam a E06. Eventos fora de ordem não avançam.
- P2 · Testar Android sem som e com toques rápidos. Sino, pista e objetivo precisam ser compreensíveis. Conferir legibilidade e retorno do controle.
- P2 · Comparar FPS com e sem fumaça. Se necessário, substituir partículas por sobreposição estática preservando a leitura do atalho.
- P3 · Conferir continuidade do laço, orientação dos sprites e posição da sombra nos dois estados.
- P4 · Rever duração das pausas e quebras de linha depois da leitura em tela.

**Limites da entrega** — Roteiro documental para revisão. Nenhuma implementação, medição de FPS ou homologação em dispositivo. A nota 9/10 é meta de avaliação. A reversão consiste em retirar apenas o commit documental da branch de trabalho. Nenhuma publicação oficial.
