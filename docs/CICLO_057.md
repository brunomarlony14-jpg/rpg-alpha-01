# Ciclo Alpha 0.5.7

Base oficial: 03f5b387a4c4670f37e1e30adcfe903cf5191274. Diretor autorizou avanço das frentes técnica e bestiário em 21/12/2026.

## Ordem de execução
1. ARGUS: confirmar Pages, analisar vídeo quando disponível, testar persistência e isolamento dos saves e regressões.
2. VEGA/ATLAS: medir carregamento e FPS, revisar carregador seletivo e recuperação de falhas, preservar URLs e saves.
3. NOVA: recuperar arte e sprites aprovados do Coelho Marrom, auditar quadros e âncoras, integrar primeiro no Laboratório após validação visual e técnica. Não presumir sprites disponíveis.
4. ARES: avaliar feedback de mira, poções e recompensas; mudanças de balanceamento ainda propostas.
5. GAIA: consolidar narrativa de mil anos e planejar aldeia, floresta e missões sem alterar cânone aprovado.

## Critérios de aceitação
Testes automatizados e Android real; exploração >=50 FPS, combate >=45 FPS, ideal 60+. Sem regressões críticas ou perda de saves. Evidências registradas antes de homologar. Publicação somente com autorização expressa. Sem custo adicional contratado.

## Pendências iniciais
Pages não confirmado; vídeo Android não recebido; métricas e persistência pendentes. Nenhum agente autônomo acionado. Plano de execução sequencial sob BRUCE.


## Consolidação técnica — 21/12/2026
- 6c1f01f: consulta de interação única por quadro.
- eb7b71d: elimina mensagens intermediárias redundantes.
- d757542: redesenho de sombras condicionado à geometria.
- CI 50953306164: sucesso no commit d757542; FPS e regressão visual Android pendentes.
- Diretriz do diretor: família Coelho apenas conceitos visuais, sem produção para combate ou drops; proposta monstruosa descartada. Substitui integração de combate do coelho prevista neste ciclo.
- Próxima etapa: comparar Android com 0.5.6c. Sem publicação oficial.

## Operação Autonomia e retorno Android — 26/12/2026
- Base candidata testada: 14e55872e7ace0f3c9e8fe0af0b09a375998a773, Codespace separado da origem oficial.
- CI 50958314505: 18/18 testes Node.js, inicialização Arena e Laboratório no Chromium, pacote e upload bem-sucedidos.
- Diretor relata funcionamento satisfatório no Android; exterior da Torre antes livre, agora avanço condicionado à eliminação de hordas. Diretor informa que a diferença não é um problema. Origem e escopo da mudança pendentes de verificação; não constitui aprovação de alteração estrutural nem bug confirmado.
- Gravação recebida, sem análise de quadros ou FPS confirmada. Persistência, regressões completas e homologação final pendentes. Sem publicação oficial.

## Retomada — 28/12/2026
- CI 51960171451: 23/23 testes, Arena e Laboratório Chromium, pacote e upload aprovados no commit 98bacee.
- APROVADO: manter progressão exterior da Torre por hordas; regra preexistente na base oficial.
- Automação de testes e pacotes concluída. Link permanente pendente; Codespace retornou 404. Não bloquear desenvolvimento.
- Homologação final: FPS, persistência Android, regressões e confirmação Pages pendentes. Sem publicação oficial.
- Retomar bestiário: inventariar sprites aprovados e preparar integração visual não combatente do Coelho Marrom, condicionada à disponibilidade dos recursos.


## Decisão criativa — 29/12/2026
- APROVADO pelo diretor: primeira região da Torre dedicada à Necromancia, cinco andares: 1 Lich I; 2 Death Knight; 3 Cavaleiro Espectral; 4 Cavaleiro Abissal; 5 Lich II.
- SUBSTITUÍDO: Malphas como primeiro chefe da Torre. Generais do Apocalipse reservados para etapas avançadas; posições futuras ainda pendentes. Não altera por si só a narrativa da Campanha.
- Meta de 31/12: Capítulo 01 e primeiro andar com Lich I. Priorizar esqueletos comum e soldado e recursos existentes; atributos e mecânicas detalhadas pendentes.
- ATLAS: revisar limite anterior de quatro andares e compatibilidade dos saves, sem apagar progresso nem unificar Campanha e Torre. Preservar URLs. NOVA: recuperar e validar sprites essenciais; ARGUS: regressões e Android. Nenhuma implementação ou publicação oficial nesta alteração documental.


## Revisão criativa — 29/12/2026 (posterior)
- APROVADO: substitui a sequência anterior de cinco andares da Necromancia. Andar 1 Goblin de Elite; 2 Esqueleto Soldado; 3 Rei Goblin; 4 Lich I; 5 em diante pendente. Generais permanecem reservados para etapas avançadas.
- APROVADO: primeiro andar exclusivamente de goblins. Exterior: selvagens I/II; portão: guardião de elite; segunda horda: selvagens e soldados; terceira: soldados e elites; chefe: Goblin de Elite ampliado e fortalecido. Preservar bônus de guardião anteriormente aprovado; quantidades e atributos finais pendentes.
- DEFINIDO: classificação dinâmica por encontro, reutilizando identidade e animações; chefes maiores, com vida, dano, defesa e resistência superiores apenas no encontro. Criaturas podem reaparecer como inimigos comuns em andares posteriores. Multiplicadores exatos propostos, não aprovados.
- Meta 31/12: Capítulo 01 e primeiro andar com Goblin de Elite. Esqueletos e Lich deixam de ser dependências desse andar. Preservar saves, URLs e funcionalidades; sem publicação oficial. Registro documental, implementação e testes pendentes.


## Aprovação da projeção de dez andares — 29/12/2026
- APROVADO pelo diretor: 01 Goblin de Elite; 02 Esqueleto Soldado; 03 Rei Goblin; 04 Lich I; 05 Death Knight; 06 Cavaleiro Espectral; 07 Lich II; 08 Ogro Tribal; 09 Golem Vulcânico; 10 Cavaleiro Abissal. Substitui projeções anteriores conflitantes.
- Progressão por ciclos, reaproveitamento de antigos chefes como inimigos regulares e modificadores exclusivos do encontro de chefe. Malphas, Lucina, Varkhan e Rei Demônio Supremo reservados para andares superiores, posições exatas pendentes.
- Prioridade de 31/12 permanece Capítulo 01 e andar 01. Atributos numéricos, composição detalhada, implementação e testes pendentes. Referências ilustrativas não substituem artes oficiais da NOVA. Sem alteração de código ou publicação oficial.


## Revisão do Guardião — 29/12/2026
- APROVADO: Goblin Soldado fortalecido substitui Goblin de Elite no portão. Guardião inferior ao chefe final. Substitui bônus anterior específico do guardião de elite.
- Composição: exterior selvagens; portão soldado guardião; recepção selvagens e soldados; câmara soldados e elites; chefe final elite fortalecido.
- Parâmetros iniciais para testes: guardião escala 1,2, HP 2x, dano 1,25x, defesa 1,2x; chefe escala 1,5, HP 5x, dano 1,8x, defesa 1,5x. Resistência elevada/alta respectivamente. Valores sujeitos a balanceamento e validação; garantir hierarquia efetiva. Sem alteração de código ou publicação.


## Estrutura interna aprovada — 29/12/2026
- Exterior e guardião soldado precedem três seções internas distintas: 01 recepção (selvagens e soldados); 02 salão interior (soldados e elites); 03 câmara do chefe (elite fortalecido e reforços invocados durante o combate).
- APROVADO como balanceamento inicial: invocações únicas ao atingir 75% HP (2 selvagens), 50% (2 soldados), 25% (1 elite comum). Sem geração infinita. Substitui proposta de horda prévia na câmara do chefe.
- Vitória e desbloqueio persistente do segundo andar. Implementação das seções e invocações, critérios de vitória com reforços vivos e testes pendentes. Guardião já alterado no código em 7f5c3d0, ainda não homologado.


## Correção do diretor — terceira horda
- DEFINIDO: preservar três seções internas. A terceira horda ocorre na própria câmara do chefe, antes do confronto final. Somente após eliminar essa horda começa o combate contra o Elite fortalecido, que invoca reforços adicionais durante a luta. Substitui explicitamente a exclusão da horda prévia registrada na seção anterior.
- Preservar composição da terceira horda (soldados e elites) e gatilhos de invocação aprovados. Distribuição detalhada das duas primeiras seções internas ainda requer confirmação; não presumir uma horda adicional obrigatória. Implementação e testes pendentes.


## Balanceamento inicial — recuperação
- DEFINIDO pelo diretor: testar o primeiro andar sem recuperação automática de vida entre seções. Preservar HP nas transições e não adicionar cura de descanso. Manter regeneração natural de estamina existente, sem bônus novos. Não alterar outros modos nem consumíveis existentes. Avaliar dificuldade em testes antes de propor cura.

## Operação Torre — refinamento 9/10 (29/12/2026)
- DEFINIDO: diretor autorizou buscar qualidade 9/10. Nota preliminar subjetiva 7,6/10, não percentual de conclusão.
- Base e23d590: exterior modular; 16 inimigos externos, 10 no primeiro salão, 8 na segunda seção, 5 na terceira horda, chefe e 5 reforços (45 previstos). Impacto Sísmico: 45 HP, raio 180, preparação 1200 ms, recarga 12000 ms, repulsão 65, ativação HP <=75%. Diretor avaliou positivamente a habilidade e a melhoria do combate. Manter balanceamento nesta etapa.
- CI 52558780058: testes Node, inicialização Chromium e pacote concluídos com sucesso. Não equivale a homologação Android. Persistência após reinício pendente.
- Plano: acabamento exterior, otimização (50 FPS exploração/45 combate), diferenciação dos salões, apresentação e efeitos do chefe, encerramento e homologação. Detalhes criativos de recompensas e cinematográficas permanecem propostas. Preservar Campanha e Torre independentes, URLs, colisões e progressão. Prioridade de 31/12 permanece capítulo 01 e andar 01. Sem publicação oficial.

## Hierarquia de criaturas e continuidade — 29/12/2026
- DEFINIDO pelo diretor: categorias gerais Comum, Avançado, Raro, Supremo e Divino. Diferenciação cromática também nos ataques. Paleta proposta: cinza, azul, roxo, vermelho, dourado; preservar sinalização inequívoca de perigo.
- DEFINIDO: dentro da família goblin, Rei > Elite > Soldado > Selvagem em força, velocidade, inteligência, resistência e demais atributos naturais. Separar atributos naturais de modificadores de encontro. Classificações individuais propostas: Selvagem Comum, Soldado Avançado, Elite Raro, Rei Supremo. Multiplicadores numéricos e IA detalhada sujeitos a balanceamento.
- DEFINIDO: primeiro andar com um único Elite, o chefe. Antigos chefes elegíveis como subordinados/comandantes somente após estreia como chefe; respeitar raridade e hierarquia. Rei Goblin pode invocar Elites; um Rei lidera legião, não hordas de reis; Elite lidera soldados. Não exigir presença de chefes anteriores em todos os andares.
- Proposta de composição 45: exterior 15 selvagens + guardião soldado; salão 6 selvagens + 4 soldados; passagem 2 selvagens + 6 soldados; câmara 5 soldados; chefe Elite; reforços 2 selvagens + 3 soldados. Substitui Elites comuns no plano, implementação e balanceamento pendentes.
- P1: diretor relata retorno pelo menu principal iniciando diretamente andar 01 sem seleção. Persistência real ainda não comprovada nem refutada. Priorizar menu que consulte save existente, permita repetir andar 01 e distinga desbloqueio de disponibilidade; não apagar saves nem liberar conteúdo inexistente.
- Base verificada 13c7552d3d90bccdbde483fc234df19b69e358d7. Registro documental apenas, sem publicação oficial.

### Balanceamento entre famílias
- DEFINIDO pelo diretor: aplicar hierarquia proporcional a cada família, sem equiparar atributos absolutos de categorias iguais entre espécies. Esqueleto comum deve ser naturalmente mais forte que Goblin Soldado no contexto indicado; HP 100 versus 115 ou 150 são exemplos, não valores fixados.
- Diretor delega balanceamento técnico a BRUCE. Modelo técnico: base por família, progressão hierárquica, especialização individual e modificadores de encontro separados. Preservar superioridade intrafamiliar definida e diferenças naturais entre famílias. Centralizar dados, evitar duplicação e validar dificuldade, tempo de combate, IA e desempenho antes de homologação.
- Implementação e valores finais pendentes de testes. Base documental 778917869385e9e1697fdc52554748297556dd56; sem publicação oficial.

### Organização dos modos — decisão do diretor
- DEFINIDO: três modos principais: Campanha, Torre do Apocalipse e Laboratório. Arena de hordas é modalidade interna do Laboratório, não quarto modo principal. Concentrar testes de hordas, criaturas e desenvolvimento/inspeção de cenários no Laboratório.
- Preservar URLs existentes, funcionalidades aprovadas e independência dos saves Campanha/Torre. Nome técnico arena/index.html não implica modo Arena independente. Migração de interface e eventuais rotas internas requer verificação de regressão.
- Catálogo geral preliminar apresentado em conversa: 48 registros visuais do JSON existente mais 12 complementares; atributos HP, MP, ATQ, MAG, DEF, RM, VEL, ESQ, RES, INT; futuros precisão, críticos, velocidade de ataque, regeneração, elementos, efeitos, alcance, percepção, comando, XP e recompensas. Centralização proposta; valores individuais não homologados. Coelhos e Kiara não combatentes, ciclopes neutros. Preservar esboço em conversa; tabela integral ainda não versionada.
- Prioridade imediata: seleção de andares/persistência, único Elite chefe no andar 01, balanceamento e conclusão do capítulo 01 e andar 01. Não expandir catálogo em runtime antes de resolver prioridades. Registro documental apenas, base 77bb3febca63cd33d117863427f3471584f6cd06.


## Publicação provisória Alpha 0.5.7 — autorização do diretor
- Candidato 508cbe3; CI 52669017833 concluída com sucesso. Backup release/alpha-056c-backup da main 03f5b38.
- DEFINIDO: manter 45 inimigos (19 selvagens, 11 magos, 14 soldados, 1 Elite chefe único). Publicação provisória autorizada.
- P1: seleção de andares, desempenho exterior e validação complementar de persistência. P2: sobreposição de interface. Pendências não encerradas.
- Próximo ciclo: Capítulo 01 da Campanha. Homologação integral ainda pendente.
