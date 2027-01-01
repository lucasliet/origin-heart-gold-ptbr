# Masmorras, Torre de Batalha e eventos gerais do jogo

[← Índice do guia](README.md)

**Missões nesta página:**

- [Praça do Monte Moon: a dança dos Clefairy (noites de segunda-feira)](#praça-do-monte-moon-a-dança-dos-clefairy-noites-de-segunda-feira)
- [Ruínas de Alph: os quatro painéis de pedra e as paredes das câmaras (continua os tópicos das Ruínas de Alph da Cidade de Cherrygrove a Cidade de Azalea)](#ruínas-de-alph-os-quatro-painéis-de-pedra-e-as-paredes-das-câmaras-continua-os-tópicos-das-ruínas-de-alph-da-cidade-de-cherrygrove-a-cidade-de-azalea)
- [Floresta do Tempo: o labirinto de clareiras (continua os tópicos da Floresta do Tempo da Floresta Ilex e da Cidade de Goldenrod)](#floresta-do-tempo-o-labirinto-de-clareiras-continua-os-tópicos-da-floresta-do-tempo-da-floresta-ilex-e-da-cidade-de-goldenrod)
- [Lago da Fúria: quando acontece o "dia calmo" (continua o trio do lago e os visitantes do dia calmo do Lago da Fúria, da Cidade de Blackthorn e além)](#lago-da-fúria-quando-acontece-o-dia-calmo-continua-o-trio-do-lago-e-os-visitantes-do-dia-calmo-do-lago-da-fúria-da-cidade-de-blackthorn-e-além)
- [Golpes de campo: qual Insígnia cada um exige](#golpes-de-campo-qual-insígnia-cada-um-exige)
- [Pequenos extras](#pequenos-extras)

## Praça do Monte Moon: a dança dos Clefairy (noites de segunda-feira)
<!-- quest: kind=side; id=q-0363 -->

**Onde:** a pequena entrada de caverna entre o Monte Moon e a Praça do Monte Moon.

**Quem recebe / quando:** toda semana, às **segundas-feiras das 20h00 às 23h59** ou às **terças-feiras da meia-noite às 3h59**, pelo relógio do DS.

**Como funciona:**
1. Nesse horário, a passagem da entrada para a Square leva você a uma cópia da Square onde seis Clefairy dançam em volta de uma rocha. O jogo define o destino da passagem quando você entra na caverna de acesso, então se der 20h00 enquanto você estiver lá dentro, saia e entre de novo.
2. Entre e siga para oeste, passando pela placa "Fechado". A cena acontece quando você chega ao extremo oeste da área, cerca de dez passos a oeste e alguns passos ao sul da placa.
3. Quando a dança termina, uma **Pedra da Lua** aparece onde eles dançaram, alguns passos a nordeste de onde você está parado. Pegue-a **antes de sair**: se você sair e voltar, a pedra some e a passagem leva para a Square normal pelo resto do dia.

**Recompensa:** Pedra da Lua.

**Observações:** depois que você viu a dança, a passagem leva para a Square normal novamente até o dia virar. A dança e uma nova Pedra da Lua voltam **toda noite de segunda-feira**. Como o dia vira à meia-noite, a dança também pode acontecer mais uma vez entre meia-noite e 3h59 na terça-feira, mesmo que você já a tenha visto na noite de segunda (testado em emulador: com a dança marcada como vista às 22h00 de segunda, a passagem leva para a Square normal, e assim que o relógio passa da meia-noite ela leva para a dança de novo). No restante do tempo a Square é o mapa normal com a gangue de Asher ([Cidade de Pewter a Cidade de Vermilion](02-pewter-to-vermilion.md)). Esse é o evento do jogo original, mantido pela hack.

*Fonte:* arquivo de script 8 (mapa 448; `GetWeekday` = 1 com período de tempo 3, ou = 2 com período 4, move os warps da Square para o mapa 513 a menos que a flag 2741 esteja marcada), arquivo 10 (mapa 513; script 1 marca flag 664 a cada entrada e oculta os Clefairy fora desses horários, script 3 dança disparada em ≈8,16, L309 limpa flag 664 para mostrar a Poké Bola da Pedra da Lua em ≈11,12, L775 marca 2741; script 4 dá item 81). Períodos de tempo: tabela de horas arm9 0x020F2A94 (período 3 = 20h00–23h59, 4 = 00h00–03h59). Flag 2741 é uma flag diária: arm9 0x0203FBAC limpa as flags 2720–2911 a cada novo dia.

## Ruínas de Alph: os quatro painéis de pedra e as paredes das câmaras (continua os tópicos das Ruínas de Alph da Cidade de Cherrygrove a Cidade de Azalea)
<!-- quest: kind=main; id=q-0364 -->

**Onde:** as quatro câmaras pequenas das Ruínas de Alph. Cada uma tem um painel de pedra no meio da sala e uma parede entalhada atrás dele.

| Câmara | Painel | O que abre a parede do fundo |
|---|---|---|
| Câmara de Kabuto (nordeste, a que tem o pesquisador) | Kabuto | ficar bem na frente da parede, de frente para ela, e usar uma **Corda de Fuga** da Mochila |
| Câmara de Aerodactyl (sudeste) | Aerodactyl | ficar bem na frente da parede, de frente para ela, e usar **Clarão** pelo menu da equipe |
| Câmara de Omanyte (sudoeste) | Omanyte | ficar bem na frente da parede, de frente para ela, e usar uma **Pedra da Água** da Mochila |
| Câmara de Ho-Oh (noroeste) | Ho-Oh | examinar a parede com **Ho-Oh na sua equipe** |

**Como funciona:**
1. **Painéis:** examine o painel e gire e deslize as peças até completar a imagem. Quando estiver resolvido, o chão cede e você cai no **Salão Subterrâneo**. Dali em diante, Unown selvagens aparecem no Salão Subterrâneo. Nada mais é entregue.
2. **Paredes:** examinar uma parede mostra apenas uma curta linha de escrita Unown em uma tábua de pedra. Ela não dá nenhuma dica em palavras (testado em emulador, todas as quatro câmaras). Faça o que a tabela diz e a parede desmorona. Testado em emulador: a Corda de Fuga, Clarão e a Pedra da Água abriram cada um a sua parede quando usados de frente para ela, e você continua na câmara (a Corda de Fuga não tira você de lá). Uma Pedra da Água usada dois passos atrás da parede não fez nada.
3. **Atrás de cada parede** fica o mesmo lugar: o salão do mundo dos sonhos do capítulo da Molly ([Cidade de Cherrygrove a Cidade de Azalea](08-cherrygrove-to-azalea.md)). Esse é o caminho de volta para a revanche pós-jogo contra **Entei** nos "Ruínas de Alph: pequenos extras" da [Cidade de Cherrygrove a Cidade de Azalea](08-cherrygrove-to-azalea.md). Qualquer uma das quatro paredes funciona, não apenas a de Kabuto. Por qualquer parede que você tenha entrado, a porta de saída embaixo no salão sempre leva de volta para a **câmara de Kabuto**.
4. **Relatório Unown:** o pesquisador no Centro de Pesquisa nunca escreve nenhuma anotação no seu Relatório Unown. Ele só diz sempre que as ruínas têm "uns 1.500 anos" (veja [o problema conhecido](known-issues.md#anotações-do-relatório-unown)).

**Recompensa:** Unown nas ruínas; acesso ao salão do mundo dos sonhos.

**Observações:** ao final do capítulo da Molly a parede de Kabuto fecha de novo, então você precisa reabri-la. No jogo original, cada parede levava a uma sala pequena com escrita Unown. Essas salas ainda existem nos dados do jogo, mas nada leva até elas agora. Uma versão anterior deste guia dizia que a Floresta da Ilha na Ilha Seis não tem Pokémon selvagens até você resolver um painel; isso não é verdade (veja [o problema conhecido](known-issues.md#pokémon-selvagens-na-floresta-da-ilha)).

*Fonte:* arquivos de script 39 (Kabuto: `AlphPuzzle 0`, flag 2423; script 3 da parede marca 539; script 4 pesquisador), 41 (Aerodactyl: `AlphPuzzle 1`, flag 2424; script 3 banco de mensagem de movimento de campo 209#28, marca 541), 43 (Omanyte: `AlphPuzzle 2`, flag 2425; script 3 marca 543), 45 (Ho-Oh: `AlphPuzzle 3`, flag 2426; script 2 `PlayerHasSpecies 250`, marca 545), eventos das câmaras (painel em 6,6; warp da parede (6,2) → mapa 324 warp 0 em todas as quatro; porta do mapa 324 (6,17) → mapa 312), arquivo 38 (Centro de Pesquisa, L804–L2321: anotações exigem var 0x40EC ≥ 1, que nada alcançável aumenta, D-1427), trava de encontros da Floresta da Ilha (ov2 0x02248420, D-1430), arquivo 51 L4269 (limpa 539, ao final do capítulo da Molly após o Relatório Unown). Paredes: objeto 0 em 6,2, script 2 `OpenAlphHiddenRoom` (emulador, CN todas as quatro câmaras e EN Kabuto/Aerodactyl, 2026-10-06, work/build/harness/guide-review-20261006/ch13/walls_*: uma tábua de letras Unown, nenhuma string de a027 lida; as linhas dos enigmas 72#2, 73#0, 75#0, 76#0 nunca são mostradas, veja D-0955). Itens/movimento da parede (emulador, CN e EN, 2026-10-06, work/build/harness/guide-review-20261006/pass2-C/walls_{rope,flash,stone,stone_away}_*: parado em 6,3 de frente para a parede, Corda de Fuga (item 78) da Mochila marca 539, Clarão pelo menu da equipe marca 541, Pedra da Água (item 84) da Mochila marca 543, o jogador permanece no mapa; Pedra da Água em 6,5 deixa 543 limpa).

## Floresta do Tempo: o labirinto de clareiras (continua os tópicos da Floresta do Tempo da Floresta Ilex e da Cidade de Goldenrod)
<!-- quest: kind=main; id=q-0365 -->

**Onde:** a Floresta do Tempo, entre a clareira de entrada (onde ficam a guarda e Celebi) e a parte alta da floresta com o santuário.

**Quem recebe / quando:** toda vez que você vai para o norte pela floresta: no capítulo de Sammy ([Floresta Ilex e Cidade de Goldenrod](09-ilex-goldenrod.md), "Sammy e o Celebi ferido", etapa 5) e para o santuário (Shaymin, Celebi).

**Como funciona:** cada clareira tem seis saídas: centro inferior, esquerda inferior, esquerda superior, centro superior, direita superior e direita inferior. A maioria manda você para outra clareira. O caminho para atravessar:

| De | Pegue a saída | Você chega em |
|---|---|---|
| Clareira de entrada | **centro superior** | clareira 2 |
| Clareira 2 | **centro superior** | clareira 3 |
| Clareira 3 | **direita superior** | clareira 4 |
| Clareira 4 | **esquerda superior** | clareira 5 |
| Clareira 5 | **centro superior** | a parte alta da floresta (caminho do santuário) |

**Observações:**
- Você chega parado em cima de uma saída. Saia de cima dela antes de escolher a próxima.
- As saídas esquerda superior e direita superior só funcionam quando você entra nelas de lado (esquerda ou direita). Subir direto para cima delas não faz nada.
- Saídas erradas ou fazem você andar em círculo entre clareiras ou jogam você de volta à clareira de entrada.
- Enquanto a guarda tiver mandado você buscar o remédio no capítulo de Sammy, a última saída manda você de volta à clareira de entrada em vez de avançar. O mesmo acontece desde o momento em que Bugsy entrega o Mel para a caça aos insetos na Floresta Ilex, e continua após a caçada até a velha guarda na Floresta Ilex iniciar o capítulo de Sammy. De qualquer forma, não há nada para você no santuário antes desse capítulo.
- Durante o capítulo de Sammy, Sammy, Celebi e a guarda ficam parados na saída centro superior da clareira de entrada e a bloqueiam até a cena deles avançar.
- Na hack original em chinês, não entre na Floresta do Tempo no meio da caça aos insetos de Bugsy: os dois compartilham o progresso, e a cena errada pode tocar. Corrigido no patch PT-BR (veja [o problema conhecido](known-issues.md#floresta-do-tempo-durante-a-caça-aos-insetos)).
- Testado em emulador: a rota acima leva à parte alta da floresta depois que o capítulo de Sammy termina. Durante a busca pelo remédio, e depois que a caça aos insetos acabou, a última saída coloca você de volta na parte inferior da clareira de entrada.

*Fonte:* arquivo de script 106 (mapa 462; coord triggers em 49,13 em var 0x4099 = 2 ou 4 → volta para a entrada em 17,82; 49,50 em 0x4099 = 4), banco de eventos 416 (36 warps com seus índices de destino; rota 327 w3 → 462 w6 → w9 → w30 → w34 → w19 → w20 → w17 → w15 → 327 w6), mapa 327 banco de eventos 298 (warp 3 em 17,77 → mapa 462 warp 6; warp 6 em 15,39 ← mapa 462 warp 15), arquivo 52 L2875 (define 0x4099 = 4 quando a guarda pede o remédio), arquivo 92 L6516 (Bugsy entrega o Mel: 0x4099 = 2; a caçada então define 3/4/5 em L10693/L10735/L2209/L2398), L5713 (recompensa da caçada: volta para 2), L5372 (cena de Sammy da guarda, script 16 em var 0x40A2 = 17: 0x4099 = 3), D-1429. Emulador (CN e EN, 2026-10-06): a rota percorrida com 0x4099 = 6, 4 e 2, work/build/harness/guide-review-20261006/ch13/maze_*.

## Lago da Fúria: quando acontece o "dia calmo" (continua o trio do lago e os visitantes do dia calmo do Lago da Fúria, da Cidade de Blackthorn e além)
<!-- quest: kind=side; id=q-0366 -->

**Onde:** Lago da Fúria.

**Quem recebe / quando:** às **quartas-feiras**, depois que você limpou o QG da Equipe Rocket na Cidade de Mahogany (a cena em que Green ou Red vai para casa ao fim do QG) **e** viu a cena de Petrel na casa do guardião do lago ([Lago da Fúria, Cidade de Blackthorn e além](12-lake-of-rage-to-sinjoh.md)).

**Como funciona:**
1. O jogo faz a verificação quando você **entra no Lago da Fúria ou na Rota 43** vindo de outro mapa. Se for quarta-feira (pelo relógio do DS) e o QG da Equipe Rocket estiver concluído, ele marca o dia como calmo. Em qualquer outro dia ele limpa a marca.
2. Em um dia calmo, depois que você viu a cena de Petrel, o lago mostra Pescador Carson (Escama Vermelha), Wesley (o irmão da quarta-feira) e um item no chão, e o primeiro encontro do trio do lago é liberado (Uxie, Mesprit e Azelf: veja esse tópico no [Lago da Fúria, na Cidade de Blackthorn e além](12-lake-of-rage-to-sinjoh.md)). Antes da cena de Petrel nenhum deles aparece, mesmo em uma quarta-feira calma.
3. O item no chão é um **PP Máximo** se você o pegar entre 19h00 e 6h59 pelo relógio do DS, e uma **Escama de Coração** no resto do dia. Ele volta em quartas-feiras calmas futuras, desde que você tenha visitado o lago em um dia diferente de quarta-feira no intervalo.

**Observações:** se você já estiver no lago quando o dia mudar, saia e volte para a verificação rodar de novo. A fala do Prof. Hale de que "o aguaceiro sobre o Lago da Fúria para por um dia, toda quarta-feira" é exata. Testado em emulador: em uma quarta-feira após o QG da Equipe Rocket e a cena de Petrel, Carson, Wesley, o item e o trio aparecem quando você entra no lago. Antes da cena de Petrel, ou em uma quinta-feira, eles não aparecem. Entrar na Rota 43 em uma quarta-feira também marca o dia, entrar em uma quinta-feira limpa a marca, e sem o QG da Equipe Rocket nenhuma quarta-feira é calma. As duas janelas de horário do item não foram testadas.

*Fonte:* emulador (ROM chinesa; o caso da quarta-feira também na build em inglês; 2026-10-06, work/build/harness/guide-review-20261006/ch13/calm_* e calm2_*: var 0x4037 e flags de ocultação 508/510/586 após um warp para o mapa 88 ou 45). Código do jogo (função arm9 em 0x0203A580: exige flag 202, mapa 88 ou 45, dia da semana 3; então escreve var 0x4037 = 0xF229 pelo definidor de slot de evento em 0x02065EB8, tabela em 0x020FB2BC), arquivo 90 L2861 (2º subsolo do QG da Equipe Rocket marca flag 202), arquivo 934 script 1 (L126: 0x40B2 < 5 oculta flags 508/510/586–588; L1749: 0x4037 = 0xF229 → L5595 limpa 508 (Carson, Wesley), 510 (item, a menos que flag 327) e 586 (trio, a menos que 649); caso contrário limpa 327), arquivo 935 L551 (cena de Petrel define 0x40B2 = 5), arquivo 934 script 27 (objeto Poké Bola de item ≈539,73; `ScrCmd_522` hora 19–23 ou 0–6 → item 53 PP Máximos, senão 93 Escamas de Coração), banco 71#59 (fala do Prof. Hale).

## Golpes de campo: qual Insígnia cada um exige
<!-- quest: kind=main; id=q-0367 -->

**Onde:** em qualquer lugar onde você encontrar um obstáculo, e no menu da equipe. A hack mudou os requisitos originais de Insígnias para a própria ordem de Insígnias dela.

**Como funciona:** examinar um obstáculo só oferece o golpe se você tiver a Insígnia. Sem ela você só vê a descrição ("Parece que dá para cortar esta árvore!"); na água não acontece nada. Golpes escolhidos pelo menu da equipe de um Pokémon (Voar, Clarão e os demais) verificam as mesmas Insígnias.

| Golpe | Insígnia necessária |
|---|---|
| Esmagamento de Pedras | Insígnia da Rocha (Brock) |
| [Cortar](/moves/cut/) | Insígnia da Cascata (Misty) |
| Força | Insígnia do Trovão (Lt. Surge) |
| [Surfar](/moves/surf/) | Insígnia do Arco-Íris (Erika) |
| [Voar](/moves/fly/) | Insígnia do Pântano (Sabrina) |
| Redemoinho | Insígnia do Vulcão (Blaine) |
| Cachoeira | Insígnia da Terra (Giovanni) |
| Escalada | Insígnia da Ascensão (Clair) |
| Clarão, Cabeçada | nenhuma Insígnia |

**Observações:**
- **Você não precisa de um Pokémon que saiba o golpe** quando examina um obstáculo ou a água. Com a Insígnia certa, o jogo usa seu primeiro Pokémon saudável, quaisquer que sejam os golpes dele. O menu da equipe ainda mostra apenas os golpes que o Pokémon conhece, então Voar e Clarão exigem mesmo um Pokémon que os saiba. O uso de obstáculos sem MO é um recurso intencional da v4. O comportamento preciso acima foi verificado no código do jogo; nem todos os obstáculos e caminhos do menu da equipe foram rejogados (veja [a nota de comportamento](known-issues.md#golpes-de-campo-sem-o-golpe)).
- Surfar e Escalada não podem ser usados enquanto alguém está andando com você.
- Testado em emulador: na margem do Lago da Fúria a pergunta de Surfar aparece tendo a Insígnia do Arco-Íris como única Insígnia, e nada acontece sem nenhuma Insígnia.

*Fonte:* emulador (ROM chinesa, 2026-10-06, work/build/harness/guide-review-20261006/ch13/surf_*: apenas insígnia 3 → banco 209#14; sem insígnias → sem mensagem). Arquivo de script 146 (`CheckBadge` 1 Cortar L105, 0 Esmagamento de Pedras L674, 2 Força L1327, 15 Escalada L1873, 7 Cachoeira L2402, 6 Redemoinho L2559; script 5 de Surfar e script 15 de Cabeçada não têm nenhum). IDs das insígnias pelas cenas de `GiveBadge`: 0 Rochedo (arquivo 750), 1 Cascata (758), 2 Trovão (776), 3 Arco-Íris (853), 4 Pântano (826), 6 Vulcão (15), 7 Terra (741 L2863), 15 Ascensão (112). Verificações no menu da equipe: tabela de movimentos de campo arm9 0x020FB5D0 (Cortar 1, Voar 4, Surfar 3, Força 2, Esmagamento de Pedras 0, Cachoeira 7, Escalada 15, Redemoinho 6; verificação de Clarão 0x0206773C não testa Insígnia). Aviso na água: ov1 0x021E65E4 (apenas Insígnia 3). `GetPartySlotWithMove` (cmd 141, 0x0204C8D4) ignora o movimento e retorna o primeiro slot saudável da equipe (ov1 0x02205200 → arm9 0x02053500), D-1428.

## Pequenos extras
<!-- quest: kind=side; id=q-0368 -->

- **Farol de Olivine 5º andar:** um fotógrafo fica no canto sudoeste às **quartas-feiras e sábados**. Ele tira uma foto sua para o álbum de fotos. Ele fica fora desde o fim da batalha de Ginásio contra Jasmine até você iniciar a busca pelo remédio de Amphy. Testado em emulador: presente numa quarta e num sábado, ausente numa quinta e durante esse intervalo.
- **Farol de Olivine 4º andar:** a abertura na parede leste, alguns passos a leste das escadas que sobem do 3º andar pelo lado leste, faz você cair na saliência externa.
- **1º subsolo da Trilha de Gelo:** os quatro buracos no meio do andar, entre as escadas, derrubam você para o 3º subsolo.
- **Cataratas Tohjo:** uma Poké Bola de item alguns passos a oeste da entrada da sala escondida guarda uma **Pedra Alvorada**.
- **1º subsolo da Caverna Cerulean:** uma Poké Bola de item no canto sudeste, cerca de 20 passos ao sul da passagem do lado leste, guarda uma **Placa de Água**.

*Fonte:* Farol 5º andar: arquivo de script 65 (`CameronPhoto`; on-load script 2: flag 477 limpa → oculto, senão dia da semana 3 ou 6 limpa a flag de ocultação 638 dele), fotógrafo ≈2,14. Flag 477 é marcada em novo jogo (arquivo 149 @82) e na Rota 39 (arquivo 249 @4122), limpa ao fim da batalha do Ginásio de Jasmine (arquivo 909 @16062) e durante a cena do Farol (arquivo 66 @1175/@1396), marcada de novo em @1848 e quando a busca pelo remédio começa (@2515). Emulador (CN, 2026-10-06, work/build/harness/guide-review-20261006/ch13/photo_cn: flag 638 após entrar no 5º andar; qua/sáb com 477 marcada → aparece, qui → oculto, qua com 477 limpa → oculto). Farol 4º andar: arquivo 64 (coord script 1 em ≈16,9, a abertura na parede leste; `Warp` para mapa 221) → arquivo 63; escadas do 3º andar em ≈10,7. O Treinador em ≈15,8 (objeto 1) tem flag de ocultação 477, então nem sempre está lá. 1º subsolo da Trilha de Gelo: arquivo 100, buracos em ≈11,10, 10,18, 18,7, 19,19. Cataratas Tohjo: arquivo 113, Poké Bola em ≈23,12. 1º subsolo da Caverna Cerulean: arquivo 11, Poké Bola em ≈57,39.

Veja [Problemas conhecidos](known-issues.md#masmorras-torre-de-batalha-e-eventos-gerais) para suspeitas de bugs da hack nesta área.
