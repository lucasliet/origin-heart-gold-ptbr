# Problemas conhecidos

[← Índice do guia](README.md)

Estes são suspeitos bugs da hack original em chinês, encontrados ao ler os arquivos do jogo. A tradução mantém o comportamento da hack exatamente como ele é, então eles são relatados aqui, não corrigidos. Vários deles foram corrigidos no patch em inglês; as respectivas entradas dizem a partir de qual versão. **Entradas marcadas com "Corrigido em rc8" não acontecem mais na v1.0.0-rc8 e posteriores; elas continuam listadas para que jogadores de uma versão anterior saibam o que esperar.** A maioria ainda não foi confirmada dentro do jogo; as entradas que foram testadas em emulador informam isso.

Cada entrada explica o que você faria no jogo, o que dá errado e como evitar ou recuperar. A maior parte trata de um item, cena ou batalha perdidos. Alguns podem travar o jogo (uma derrota em Rock Tunnel ou contra o Magcargo da Torre Pokémon, entrar em Goldenrod City em um estado incomum da história; a Double Battle da Loja de Departamentos com apenas um Pokémon foi corrigida na rc8), e duas cenas gravam além do fim dos registros de história do jogo, invadindo os dados da sua Pokédex (veja [Registros de história fora do limite (dados do save)](#registros-de-história-fora-do-limite-dados-do-save)).

## Confira estes primeiro

Estas entradas podem travar o jogo, custar dinheiro ou itens, ou fechar uma missão ou batalha para sempre. Todo o resto nesta página é cosmético, a seu favor ou não pode acontecer em uma partida normal.

- **Podem travar o jogo:** [Derrota para o garoto do canto em Rock Tunnel](#derrota-para-o-garoto-do-canto-em-rock-tunnel), [Derrota para o Magcargo da Torre Pokémon](#derrota-para-o-magcargo-da-torre-pokémon), [Travamento ao entrar em Goldenrod City](#travamento-ao-entrar-em-goldenrod-city).
- **Podem deixar você preso:** [Festa do S.S. Anne nunca começa](#festa-do-ss-anne-nunca-começa), [Sem Struggle quando um Pokémon fica sem PP](#sem-struggle-quando-um-pokémon-fica-sem-pp).
- **Grava nos dados da sua Pokédex:** [Registros de história fora do limite (dados do save)](#registros-de-história-fora-do-limite-dados-do-save).
- **Podem levar mais dinheiro ou itens do que deveriam:** [Oferendas da Sprout Tower](#oferendas-da-sprout-tower), [HM01 da Charcoal Kiln](#hm01-da-charcoal-kiln), [Empréstimo de Pidgeot devolve outro Pidgeot](#empréstimo-de-pidgeot-devolve-outro-pidgeot).
- **Perdidos para sempre se você não agir antes:** [Desafio de Bruno em Pewter City](#desafio-de-bruno-em-pewter-city), [Missão do Charmander para quem começou com Pikachu](#missão-do-charmander-para-quem-começou-com-pikachu), [Prova da Virtude e o trevo de quatro folhas](#prova-da-virtude-e-o-trevo-de-quatro-folhas), [Prazo do roubo em Cerulean](#prazo-do-roubo-em-cerulean), [Invasão ao abrigo da Rota 5](#invasão-ao-abrigo-da-rota-5), [Magcargo da Torre Pokémon pode ser perdido](#magcargo-da-torre-pokémon-pode-ser-perdido), [Treinadores ignorados na Torre Pokémon somem](#treinadores-ignorados-na-torre-pokémon-somem), [Gyarados da Misty e as provas do Ginásio de Viridian](#gyarados-da-misty-e-as-provas-do-ginásio-de-viridian), [Trocar de lado no conflito da construção](#trocar-de-lado-no-conflito-da-construção), [Swimmer Marina e a entrega para o Dragonair](#swimmer-marina-e-a-entrega-para-o-dragonair), [Derrota no telhado de Celadon](#derrota-no-telhado-de-celadon), [Sitrus Berries e o concurso de comida](#sitrus-berries-e-o-concurso-de-comida), [Prazos dos doces da vovó](#prazos-dos-doces-da-vovó), [Cynthia e Steven em Fuchsia City](#cynthia-e-steven-em-fuchsia-city), [Misty some do Ginásio de Cerulean](#misty-some-do-ginásio-de-cerulean), [TM14 Blizzard](#tm14-blizzard), [Crystal Onix](#crystal-onix), [Casal da pichação em Cinnabar](#casal-da-pichação-em-cinnabar), [TM86 Grass Knot](#tm86-grass-knot), [Derrota para Deoxys](#derrota-para-deoxys), [Envelope vermelho dos motoqueiros e Big Sis](#envelope-vermelho-dos-motoqueiros-e-big-sis), [Garoto do Wooper em Cherrygrove e o caçador do trevo](#garoto-do-wooper-em-cherrygrove-e-o-caçador-do-trevo), [Aula da Pokémon Academy e Youngster Ward](#aula-da-pokémon-academy-e-youngster-ward), [Derrota para Goh em Union Cave](#derrota-para-goh-em-union-cave), [HM08 e o quiz do Mr. Pokémon](#hm08-e-o-quiz-do-mr-pokémon), [Brock no Pewter Museum e a Chikorita da Rota 30](#brock-no-pewter-museum-e-a-chikorita-da-rota-30), [Koume, Sakura e a caça aos insetos](#koume-sakura-e-a-caça-aos-insetos), [Rocky Helmet e a caça aos insetos](#rocky-helmet-e-a-caça-aos-insetos), [Missão do Purugly e a caça aos insetos](#missão-do-purugly-e-a-caça-aos-insetos), [Forest of Time durante a caça aos insetos](#forest-of-time-durante-a-caça-aos-insetos), [Batalhas no Dream World antes do velho](#batalhas-no-dream-world-antes-do-velho), [Cena das feras na Burned Tower e o líder da expedição](#cena-das-feras-na-burned-tower-e-o-líder-da-expedição) (e as três feras), [Pedra do Jirachi e o contador da história](#pedra-do-jirachi-e-o-contador-da-história), [Durin Berries para o Anti-Age Spray](#durin-berries-para-o-anti-age-spray), [Treinadores do Ginásio de Blackthorn](#treinadores-do-ginásio-de-blackthorn).
- **Apenas uma chance (salve antes):** [Lugia: uma chance](#lugia-uma-chance), [Uxie, Mesprit e Azelf: uma chance](#uxie-mesprit-e-azelf-uma-chance), [Chatot do Petrel: uma chance](#chatot-do-petrel-uma-chance), [Raikou: uma chance](#raikou-uma-chance), [Dialga e Palkia: uma chance](#dialga-e-palkia-uma-chance), [Giratina após a visita de Lance](#giratina-após-a-visita-de-lance), [Arceus e Regigigas fora de alcance](#arceus-e-regigigas-fora-de-alcance).

## Pallet Town a Pewter City

[Missões desta página](01-pallet-to-pewter.md)

### Missão do ladrão Mankey e cena do Blue em Viridian

**A cena do Blue em Viridian City poderia encerrar a missão do ladrão Mankey, mas na prática não pode.** Se a cena de despedida do Blue em Viridian City acontecesse enquanto a missão do Mankey ainda estivesse aberta, o Mankey desapareceria e a Fast Ball seria perdida. Em uma partida normal, a cena do Blue sempre vem antes: ela bloqueia a única passagem para o norte a partir da guarita da Rota 1, antes que você consiga chegar ao zelador da iluminação pública. O tutorial da Rota 1 também já fechou o mesmo passo, então nada muda. Inofensivo. Testado em emulador (build em inglês): não dá para contornar o Blue, porque o caminho ao redor é um lago, e pisar no ponto dispara a cena dele.

*Fonte:* file 739 script 14 (bloco L3274, `SetFlag 1330` em @3339). Gatilho de passo em ≈1023–1026,266 (var 0x4075 == 0) atravessando o único caminho ao norte a partir da guarita da Rota 1; o zelador fica em ≈1019,255. As outras flags da missão (1335/1336) não são tocadas pela cena. Caminho lido dos dados de colisão do mapa (barrancos e obstáculos de HM não modelados). Emulador (work/build/harness/guide-review-20261006/ch01/mankey_blue_en/): a tentativa de contornar os objetos do Blue (≈1027–1028,266) para no lago; o gatilho reproduz 445#13/14/16/69/17.

### Versão não utilizada da missão do ladrão

**O jogo guarda uma versão não utilizada da missão do ladrão.** Nela, o Pikachu ou o Mankey foge e, na Rota 22, um homem furioso quer matar o Mankey ("Detê-lo?"). Nenhum jogador consegue vê-la. Uma dessas cenas não utilizadas chega até a tocar o grito de Arcanine para o Mankey, com a fala "Meowth: Meo-!". Inofensivo.

*Fonte:* file 739 scripts 27 (Pikachu foge, flag 1336) e 30 (Mankey foge; `PlayCry 59` Arcanine com msg 59 "Meowth: Meo-!", depois msg 63), e file 212 scripts 9, 10 (perseguição na Rota 22, msg 59 "Stop him?", msg 41/43). Nenhum objeto, coord trigger ou cabeçalho de script do mapa os utiliza (o cabeçalho de Viridian executa apenas script 9; o cabeçalho da Rota 22 apenas script 2). Corrigido: a lista antiga também citava os scripts 26 e 31 do 739, que são cópias não utilizadas de dias da semana (limpam a flag 638 às quartas/sextas) e não fazem parte da missão.

### Empréstimo de Pidgeot devolve outro Pidgeot

**O empréstimo de Pidgeot em Viridian Forest devolve um Pidgeot diferente.** A guardiã das flores pega o seu Pidgeot emprestado. Quando ela o devolve, você recebe um Pidgeot fixo no Nv. 20 em vez do seu, embora ela diga que está devolvendo o seu. Empreste a ela um Pidgeot que você não se importe em perder (veja [Viridian Forest: empreste um Pidgeot a ela](01-pallet-to-pewter.md#viridian-forest-emprestar-um-pidgeot-apenas-iniciais-de-pikachu)). Testado em emulador: o Pidgeot devolvido vem no Nv. 20, sem item, com OT em branco e ID No. 04336.

*Fonte:* file 115 L4827 (seleção da equipe), L5794 (devolução: `GiveLoanMon 6, 20, 75`, registro de troca 6); D-1392.

### Pedido de Pidgeotto ou Pidgeot

**Na hack em chinês, o mesmo pedido cita um Pidgeotto e depois um Pidgeot.** A guardiã das flores primeiro diz que precisa de um Pidgeotto, depois pede um Pidgeot, e apenas um Pidgeot é aceito. A tradução em inglês pede um Pidgeot nas duas falas. Cosmético.

*Fonte:* bank 0130#149 (比比鸟 Pidgeotto, depois 比雕 Pidgeot); file 115 L4877 aceita apenas espécie 18 (Pidgeot), caso contrário msg 153. Corrigido em inglês com aprovação do usuário (D-0540, D-1496).

### Aviso de apelido do Poliwag diz Poliwhirl

**Na hack em chinês, o jogo pergunta "Dar um apelido a Poliwhirl?" depois que você recebe um Poliwag.** Você recebe mesmo um Poliwag. O patch em inglês pergunta "Give Poliwag a nickname?" da rc6 em diante; da rc5 para trás nomeia Poliwhirl, como o chinês. Cosmético. Um presente separado de Poliwhirl na mesma casa não pode ser alcançado.

*Fonte:* bank 0537#87; file 842 L6375 (`GiveMon 60` depois msg 87); o presente de Poliwhirl é script 9, inalcançável. Corrigido em inglês com aprovação do usuário na rc6 (D-2282, D-1496).

### Cena de espionagem não utilizada na Rota 2

**Uma cena não utilizada na Rota 2 encerraria a missão das flores de Viridian Forest.** Os arquivos contêm uma cena em que Jessie, James e Meowth espionam você. Ela marcaria a etapa do Spearow na missão das flores como concluída, encerrando a missão (e seus 2 Honey) sem que fossem jogados. Jessie e James nunca aparecem na Rota 2, então a cena não pode começar. Inofensivo.

*Fonte:* file 169 script 4 (L354–L674) é o script de conversa dos objetos 14/15 da Rota 2 (sprites de Jessie/James), cuja hide flag é 1366 (a flag temporária sempre ativada da hack; limpa apenas por um instante em cutscenes); nada exibe os objetos 14/15. Ele termina com `SetFlag 1062`, que a guardiã das flores (file 115 L622) trata como missão concluída; a missão real define 1062 em file 115 @2800 após entregar 2 Honey (item 94).

### Encontros de Yellow e Cynthia pulam a checagem de par romântico

**Os encontros de Yellow e Cynthia não verificam para quem você se declarou.** Eles apenas verificam se você se declarou para alguém e se a rota da própria personagem não está bloqueada. Na prática isso não importa: todo final do Dream World bloqueia todos os pares exceto quem você escolheu.

*Fonte:* files 739 L2297, 859 L715 verificam a flag global de declaração 1645 e a própria flag de bloqueio; bloqueios do Dream World em file 898 L2046–L2638.

### Os dois Charmanders resgatados

**Os dois Charmanders resgatados compartilham o mesmo interruptor, mas isso não causa problemas.** O Charmander da Rota 2 que depois espera no Centro Pokémon de Pewter e o Charmander "da carta" na Rota 3 usam o mesmo interruptor de liga/desliga. O da Rota 3 nunca consegue aparecer mesmo (veja [Pewter City a Vermilion City](#pewter-city-a-vermilion-city)), e pegar o do Centro Pokémon o remove para sempre, como pretendido. Se você não o pegar, ele continua no Centro Pokémon após a Cascade Badge.

*Fonte:* flag 1360 é a hide flag do objeto 13 do Centro Pokémon de Pewter (file 751 script 11, `HidePerson 13` quando pego). Limpa pelo resgate na Rota 2 Leste (file 170 @2290, @3013), ativada por file 170 @2630 e pela cena inalcançável da carta na Rota 3 (file 175 @2266); file 115 a ativa na configuração de Viridian Forest (@5712/@5763/@6977). A Cascade Badge (file 758 @3887, após `GiveBadge 1`) ativa a flag 1367, que esconde apenas o Charmander de campo na Rota 2 Leste (zone 414 object 3) e o Treinador do Centro Pokémon de Pewter (object 12).

### Capanga da Rota 22 e Blue da Victory Road dividem um registro

**Derrotar o capanga da Rota 22 e ajudar Blue corretamente na Victory Road ficam salvos como uma coisa só.** Nenhum efeito visível foi encontrado: o capanga deixa a Rota 22 quando você passa por Viridian Forest, e a cena da Insígnia de Brock reinicia esse registro muito antes da Victory Road, que o ativa novamente de qualquer forma. Inofensivo.

*Fonte:* flag 1521: ativada ao vencer o capanga da Rota 22 (file 212 script 8, @705, trainer 172; sua hide flag 1235 é limpa na Rota 1, file 168 @650, e ativada na cena de Viridian Forest, file 115 @5616), limpa pela cena da Insígnia de Brock (file 750 @651, após TM80), ativada ou limpa pela cena de Blue na Victory Road (file 109 @4273 / @10996). A declaração de Blue (file 109 L1025) exige que ela esteja ativada.

### Friend Ball nunca é recolhida

**O fabricante de Apricorn Balls nunca recolhe a Friend Ball que pede.** Você só precisa ter uma na Bag, e continua com ela. Testado em emulador: após responder Sim para "Dar uma Friend Ball a ele?" e toda a cena da Nidoran♀, a Friend Ball continua na Bag.

*Fonte:* file 170 L165 `HasItem 497` (Friend Ball) sem nenhum `TakeItem` em todo o arquivo; D-1399. Emulador: `emu_harness.py hackbugs --case friendball` (ambas as ROMs).

### Morar junto com seu par

**Ir morar junto com seu par parece impossível para todo mundo.** Na etapa em que você confere a Mailbox no PC do andar de cima em casa, o jogo interrompe a verificação para todo jogador que já escolheu um inicial — ou seja, todo mundo — antes de olhar quem é o seu par. Assim, a carta de amor e as cenas de mudança depois dela nunca acontecem. Pelo mesmo motivo, a visita da Mãe na quinta etapa de cada par sempre reproduz a versão da Cynthia. Testado em emulador com Yellow como par: Cynthia vai até a casa, e o PC do andar de cima não faz nada na etapa da mudança.

*Fonte:* file 843 script 1 (PC do 2F, zone 64): em var 0x40B5 = 6 ele salta para L363, que verifica a flag 106 (pegou um inicial; ativada em file 738 @3946/@4080 e file 840 @238, nunca limpa) e vai para `End` em L4292. A etapa 7 só é definida dentro dos ramos dos pares após essa verificação (file 843 @1668/@1911/@2159/@2400), então a cena da etapa 8 (file 843 script 4, tabela de quadros 0x40B5 = 8; também testaria 106 antes e rodaria a versão da Cynthia, L1041) não pode ser alcançada. A visita da Mãe na etapa 5 de cada par (file 736 script 4, tabela de quadros 0x40B5 = 5) também testa 106 primeiro e roda a versão da Cynthia (L559) (D-1391). Emulador: `emu_harness.py guide0107 --case mom_visit,living` (com 106 limpa como controle, a visita da Yellow e a carta de amor acontecem).

### Incompatibilidades de Romance Mail

**Os pedidos de Romance Mail não batem com o que é recolhido.** Se fosse possível chegar à mudança, alguns pares pediriam uma Mail e levariam outra, e duas dessas Mails não podem ser obtidas em lugar algum. Red nem sequer tem cena de carta de amor. Isso só importa se a mudança algum dia se tornar alcançável (veja a entrada acima). Corrigido em rc8 para as cenas da Cynthia na casa em Pallet Town: ela agora recolhe a Snow Mail que pede e sua resposta "I'm busy" exibe sua própria fala. O "Rest in my room" da Cynthia tem entrada própria em [Ilex Forest e Goldenrod City](#ilex-forest-e-goldenrod-city).

*Fonte:* carta de amor no PC do 2F (ramos de file 843 L363): Yellow verifica e recolhe Heart Mail (143, L1345/@2836); Green verifica e recolhe Grass Mail (137, L1372/@3234); Misty verifica Grass Mail (137, L1399) mas recolhe Bubble Mail (139, @3637); Cynthia verifica Snow Mail (144, L1318) mas recolhe Heart Mail (143, @2438). "Rest in my room" do 1F (file 842 script 15): Yellow 143/143, Green 137/137, Misty 139/139, Cynthia verifica 144 (L7063) mas recolhe 139 (@8417). Red não tem ramo de carta de amor, e o menu do script 13 dele não tem a opção "Rest in my room" (537#210 inalcançável). Bubble Mail e Snow Mail não têm fonte no jogo (site/src/data/items.json: sem fontes) (D-1398, D-1343).

### Prova da Virtude e o trevo de quatro folhas

**A prova da Virtude da Yellow compartilha um interruptor com a história do trevo de quatro folhas em Five Island.** Falar com o examinador da prova da Virtude na porta do Ginásio de Viridian, antes de ter ajudado a Yellow, esconde o Treinador doente em Five Island e impede a cena do caçador de trevos. Ele volta após a cena com o velho monge na casa ao lado da balsa de One Island (veja [Five Island: o trevo de quatro folhas](05-saffron-cinnabar.md#five-island-o-trevo-de-quatro-folhas-fale-por-ele)). Se você falar com o examinador de novo após essa cena, antes de ajudar a Yellow e antes da cena do trevo, o Treinador doente some outra vez. Por segurança, ajude a Yellow logo após falar com o examinador, ou conclua a cena do trevo em Five Island antes de ir ao Ginásio de Viridian. Na direção inversa, a cena do trevo pode fazer a Yellow pedir ajuda em Viridian City mesmo se você nunca tiver encontrado o examinador. Não confirmado no jogo.

*Fonte:* flag 1228 é a hide flag do Treinador doente em Five Island (file 58 object 23) e trava a cena do caçador (file 58 script 15, L543/L571: ativada → L2051, linha 70 ou 69). Ativada pelo examinador da Virtude em toda conversa enquanto a flag 1695 (Yellow ainda não ajudada) está ativada (file 741 @1226), pela cena do trevo (file 58 @4421) e seu desfecho (@7736); limpa pela cena do monge na casa da balsa (file 737 @3408, executa enquanto a flag 1604 está limpa). Yellow (file 739 script 11, L621) oferece "Help her out?" enquanto 1228 está ativada. Corrigido: a entrada antiga dizia que a flag escondia um objeto em Union Cave B2F; nenhum objeto de Union Cave usa 1228.

### Pokémon Academy reinicia após a missão das Apricorns

**Concluir a missão do fabricante de Apricorn Balls faz a Pokémon Academy voltar ao estado inicial.** Para quem começou com Pikachu e não tem a missão das Apricorns, a cena da Equipe Rocket em Viridian Forest faz o mesmo. Depois disso, o professor (Earl) volta a pedir que você derrote os dois intercambistas, embora Steven e Cynthia já tenham ido embora (então quem nunca fez esse desafio não consegue mais concluí-lo agora), e dois alunos voltam para as falas de antes da saída da Cynthia. Cosmético.

*Fonte:* flag 1057 é tanto a flag de "Encomenda + Rota 22 concluídas" (ativada por file 738 @1651 / file 212 @1931 / file 739 @985, junto com a hide flag 1244 dos estudantes) quanto a hide flag do homem das Apricorns (casa nordeste de Pewter, file 754 object 3). A missão dele a limpa em ambos os desfechos (file 170 @3782 recusa, @4355 sucesso), assim como o ramo de inicial Pikachu na cena de Viridian Forest (file 115 L5748 → L6969, @6973). A Academy (file 859) verifica 1057: script 1 L111 (ativada → menu de aulas; limpa → desafio dos intercambistas, estudantes escondidos por 1244 que segue ativada), script 4 L222 e script 8 L455 (falas dos alunos).

## Pewter City a Vermilion City

[Missões desta página](02-pewter-to-vermilion.md)

### Charmander da carta na Rota 3

**O Charmander "da carta" na Rota 3 nunca aparece.** Sua batalha selvagem (Nv. 15) e sua carta não podem ser alcançadas. A versão com Ralts da mesma cena funciona. Efeito colateral: o Charmander do Centro Pokémon de Pewter não é removido por ela (veja [Pallet Town a Pewter City](#pallet-town-a-pewter-city)).

*Fonte:* file 175 object 4 (script 7, L2160) fica escondido pela flag 1366, a flag temporária que a hack mantém ativada e só limpa por um instante em cutscenes. Nada exibe o objeto 4. A cópia do Ralts (object 3, flag 1361) funciona.

### Cena não utilizada do bloqueio na Rota 3

**Uma cena não utilizada na Rota 3 teria sido um segundo caminho para passar pelo bloqueio de Mt. Moon.** Nela, Steven se juntaria ao grupo do bloqueio direto da Rota 3. Nada no jogo a inicia, então vencer Steven no Pewter Museum e depois falar com ele dentro de Mt. Moon é o único jeito. Inofensivo.

*Fonte:* file 175 script 14 (mesmas falas da conversa com Steven dentro da caverna, file 133) ativaria 1312, limparia 1358 (Steven no bloqueio) e esconderia os objetos 26/27; nenhum objeto, coord trigger (a Rota 3 tem só o script 17) ou script de mapa a executa. O caminho funcional: vencer no Pewter Museum limpa 1312 (file 753 @4110), a conversa com Steven dentro de Mt. Moon ativa 1312 e limpa 1358 (file 133 @1598/@1602).

### Desafio de Bruno em Pewter City

**Perder para Bruno em Pewter City ainda conta como concluído.** Ele nunca oferece o desafio de novo, vencendo ou perdendo, e deixa Pewter City para sempre depois do bloqueio de Mt. Moon. Salve antes de falar com ele. Possivelmente intencional (um desafio de tentativa única).

*Fonte:* file 751 L616 ativa a flag do desafio 1328 antes da batalha (script 8, L323 → L601 elogio). 1328 volta a ser limpa pela cena da Molly em Ruins of Alph (file 51 @4281), mas Bruno e seu Pupitar (objetos 10/11 do Centro Pokémon de Pewter) ficam escondidos pela flag 1311, ativada no fim do bloqueio de Mt. Moon (file 7 @2938, file 9 @5498) e nunca limpa, então o desafio não pode voltar.

### Missão do Charmander para quem começou com Pikachu

**Jogadores que começaram com Pikachu podem perder a missão do Charmander sem aviso.** Conquistar a Cascade Badge remove o Treinador no Centro Pokémon de Pewter que dá início a ela. Faça essa missão antes do Ginásio da Misty (veja [Pallet Town a Pewter City](01-pallet-to-pewter.md)).

*Fonte:* file 758 L3887 ativa a flag 1367.

### Catador de cogumelos da Rota 9 para quem começou com Pikachu

**Jogadores que começaram com Pikachu nunca encontram o catador de cogumelos da Rota 9.** Jogadores com outros iniciais o encontram desde o começo. Para quem começou com Pikachu, ele é removido na cena da Mt. Moon Square e nada o traz de volta.

*Fonte:* sua hide flag 2274 é ativada pelas batalhas contra a Rocket em Mt. Moon (file 7 @2056), limpa no fim do bloqueio (file 7 @2930) e ativada novamente só para iniciais Pikachu na cena da Mt. Moon Square (file 9 @5969). Nada a limpa depois disso.

### Registros de batalha de Mt. Moon reutilizados

**Dois registros de batalha de Mt. Moon são reutilizados mais tarde.** Um é reutilizado pelo Magnet que um morador de Vermilion City entrega após o conflito no canteiro de obras. Pegá-lo antes de Mt. Moon é impossível, porque Vermilion City não pode ser alcançada antes de liberar o bloqueio de Mt. Moon. O outro é reutilizado pela cena de presente do Lt. Surge após a Thunder Badge, e também é o que faz o Teddiursa fujão aparecer na cozinha do S.S. Anne durante a festa. Se você pudesse sair do navio depois que o Teddiursa foge e ganhar a Thunder Badge antes de buscá-lo, o Teddiursa sumiria. Busque o Teddiursa assim que ele fugir. Não confirmado no jogo.

*Fonte:* file 774 L1545/@4127 (morador de Vermilion City, exige a flag do conflito da construção 1056; entrega o item 242 Magnet) usa 2271 como sua flag de "entregue". A cena pós-Insígnia de Lt. Surge (file 776, L1351 → @1518; entrega o item 236 Light Ball, ou 83 Thunder Stone para iniciais Pikachu, além do número dele) ativa 2272. Ambas são limpas no fim do bloqueio (file 7 @2918/@2922). 2272 também é a hide flag do Teddiursa da cozinha no S.S. Anne B1F (file 162 object 14, script 5; ativada quando você fala com ele, @1646), limpa quando ele foge na festa (file 156 @1726). Corrigido: o Magnet não é o presente do Lt. Surge.

### Prazo do roubo em Cerulean

**O roubo de Cerulean não pode ser concluído após a cena da Sabrina na Torre Pokémon.** Se você não tiver derrotado o capanga da Equipe Rocket na Rota 24 até lá, a TM Case e TM28 ×5 são perdidos. Se você o derrotou mas não voltou até o policial, apenas as 2 Cheri Berries são perdidas. Conclua o roubo antes de fazer a Sabrina rir na Torre Pokémon.

*Fonte:* a cena da tomada ativa 1024 ("caso encerrado", file 17 @12111) e esconde o capanga (1033, @12115). O homem tonto (file 756 script 16) verifica 1039 e 1024 antes, então o único código que traz o capanga de volta (756 @2131, `ClearFlag 1033`) nunca mais é alcançado.

### Invasão ao abrigo da Rota 5

**Dá para passar ao redor da invasão ao abrigo da Rota 5, e ela fecha na mesma cena da Sabrina.** A invasão começa quando você atravessa um ponto cerca de 11 passos ao norte da porta do abrigo; descer por qualquer uma das faixas laterais pula a cena. Ela só pode começar depois da Cascade Badge da Misty. Se a invasão não tiver acontecido até a cena da Sabrina na Torre Pokémon, ela é perdida: o Bulbasaur e o Growlithe na Rota 5 somem e não há recompensa.

*Fonte:* coord trigger da Rota 5 script 3 em x 1297–1302, z 160 (var 0x409E == 0), 11 passos ao norte da porta da Casa da Rota 5 (1297,171); faixas laterais x 1291–1293 e x 1306–1308; vindo do norte, o caminho central desce um barranco (z 159) direto na linha do gatilho (colisão reverificada em 2026-10-06). A cena da Mt. Moon Square define 0x409E = 1 (file 9 @5616) e a cena da Cascade Badge volta para 0 (file 758 L8030, @8044), então o gatilho só fica armado após a Insígnia. Na tomada, file 17 L12165 testa 0x409E ≠ 1, depois ativa 1043, limpa 1045 e 305, define 0x409E = 1 e ativa 1037/1038 (o Bulbasaur e o Growlithe, objetos 0/3 da Rota 5).

### Foto da Misty em Cerulean Cape

**A foto da Misty em Cerulean Cape nunca aparece para quem não se declarou para ela.** Depois da sua entrada final no Hall da Fama, a Misty deveria aparecer na ponta de Cerulean Cape, na Rota 25, para uma foto amigável caso você nunca tenha se declarado para ninguém ou o romance com ela esteja fechado. O jogo parece liberá-la apenas durante uma hora da tarde, mas a verificação foi escrita de modo que ela fica escondida em todas as horas. Nada mais a faz aparecer lá. Jogadores na rota de romance da Misty recebem a foto do encontro dela normalmente. Testado em emulador: às 12:00, 14:00 e 15:00 ela não está lá.

*Fonte:* script de mapa do file 216 (scripts on-load de cabeçalho 4/9 → L3164): após flag 2261, se flag 1645 estiver limpa ou 2142 ativada ele vai para L8294: `ScrCmd_522` → `CompareVarToValue 0x4000, 14` → `GoToIf ≠` L8288 (`SetFlag 598`), depois o mesmo para 15, então 598 (hide flag do objeto 35 da Rota 25, Misty, script 41 → L7584 foto amigável, `CameronPhoto 84`) fica sempre ativada. ScrCmd_522 é lido como a hora: file 172 (script 13) compara com todos os valores 0–23. Apenas file 758 @6735 limpa 598 (início do encontro com a Misty), e o script do mapa a ativa novamente ao entrar (D-1441).

### Placa de Pewter City

**A placa da cidade de Pewter City diz "Se quiser aprender, volte quando quiser."** A hack aponta a placa para uma fala do tutor de Metal Claw em vez do texto próprio da placa. Cosmético; o chinês faz a mesma coisa.

*Fonte:* D-1354; file 748 script 4 `DirectionSignpost` msg 20 = bank 0453#20 (fala do tutor, também `NPCMsg 20` no script 31). A string é compartilhada, então não pode ser alterada só para a placa.

## Vermilion City a Celadon City

[Missões desta página](03-vermilion-to-celadon.md)

### Vermilion Fan Club: Green e Red

**Green e Red nunca aparecem no Vermilion Fan Club.** Suas duas falas (uma por gênero do jogador) e o Ivysaur ao lado deles não podem ser vistos. Inofensivo.

*Fonte:* file 780 objects 6 (Green/Red, script 12, `GenderMsgBox 22, 23`) e 7 (Ivysaur, script 11) são escondidos pela flag 1366, a flag temporária que a hack mantém ativada; nada neste mapa a limpa.

### Preço da TM no S.S. Anne

**A loja do navio S.S. Anne exige $400 na checagem, mas cobra $4,000.** Com $400–$3,999 você ainda consegue comprar e seu dinheiro cai para $0 (testado em emulador: $1,000 → $0, $5,000 → $1,000). O menu diz "TM63" (em chinês também), mas você recebe **TM21 Frustration**. **Corrigido em rc8:** a loja agora recusa se você tiver menos de $4,000. Na rc7 e anteriores, tenha pelo menos $4,000 antes de comprar.

*Fonte:* file 156 L4328 `HasEnoughMoneyImmediate 400`, L4349 `SubMoneyImmediate 4000`; bank 252#31 ("Frustration TM63, $4000"); item 348.

### Festa do S.S. Anne nunca começa

**No S.S. Anne, entregar o Honey da garota cedo demais, ou falar com o Blue primeiro, deixa você preso no navio.** A festa só é anunciada se você entregar o Honey à garota depois de batalhar com o senhor no salão principal ("este velho rapaz"). Se você entregar antes dessa batalha, ou falar com o Blue no salão antes de entregar (ele começa uma batalha na hora), a festa nunca começa, o sequestro nunca acontece e você não pode sair: o marinheiro na saída não sai do lugar e perder uma batalha manda você de volta ao salão. Salve antes de embarcar, batalhe com o velho primeiro e deixe o Blue para depois que a festa for anunciada. O Capitão não entrega HM01 nesta viagem; o novo capitão do S.S. Anne entrega depois (após a Insígnia da Sabrina), e Cut não é necessário antes disso. Testado em emulador. Veja [S.S. Anne: o mel do Teddiursa e o sal](03-vermilion-to-celadon.md#ss-anne-o-mel-da-teddiursa-e-o-sal-inicia-a-festa).

*Fonte:* D-1549. O registro "antes da festa" do navio (flag 1440) nunca é ativado antes do sequestro (apenas 156 @6350); com ele limpo, os ramos da festa do velho e do Blue (156 L4604 / L4502) ativam os registros que o script do Honey da garota verifica (1424 "conheceu o Capitão" → anúncio em 161 L1535; 1423 "Honey entregue" → apenas o agradecimento dela). Emulador: `emu_harness.py vqueue --case ssanne_story` (variantes oldboy_first, honey_first, blue_first), ROM CN e build EN.

### Grito do Walrein do Archie

**Archie diz "Walrein", mas você ouve o grito do Wailord.** Cosmético.

*Fonte:* file 157 L853/L1392, `PlayCry 321` (Wailord).

### Registros do S.S. Anne reutilizados

**Vários registros do S.S. Anne são reutilizados em outros lugares, sem prejuízo.** Eles são reiniciados quando a festa do S.S. Anne começa, e os outros lugares que os usam vêm mais tarde na história, então nada perceptível foi encontrado. A batalha de festa do cavalheiro com Raticate também mantém o Treinador de Flareon e seu Flareon na Rota 7 fora de vista até o combate de treino da Misty lá, que é a ordem pretendida. O presente de Water Stone do avô e essa batalha acontecem ambos no navio antes que você possa sair dele, então nunca vêm depois da cena da Rota 7.

*Fonte:* 1516 é a flag da Water Stone do avô (file 161 L1235–L1269, item 84) e a flag de batalha do Gentleman Norris (file 156 script 31, L1816/L1866, trainer 156); ela é limpa quando a festa começa (file 157 L582, file 161 L1933) e pela cena da Rota 7 (file 186 L1799), e também é a hide flag dos objetos 6/7 da Rota 7 (homem do Flareon e Flareon, scripts 5/7). 1421–1425 são limpas no início da festa (157 L562–L578, 161 L1913–L1929) e reutilizadas pela Victory Road 3F (file 110 L5256/L5260), pelos mapas do Indigo Plateau que usam os espaços originais de Goldenrod Dept. Store 5F e Ecruteak Southwest House (files 900, 923; 1421/1422 são hide flags lá); 1423 também por Celadon City (file 783, hide flag de Green e Ivysaur, objects 35/36) e Victory Road (file 109 L201); 1424 também pela tomada de Saffron (file 17 L12081), guarita da Rota 8 (file 189 L107), Saffron City (file 824 L6985, hide flag do object 3) e Silph Co. (file 834 L6052); 1425 (bomba desarmada, file 162 L2154) é lida pela cena do Celebi em Ilex Forest (file 52 L4247). O avô (file 161 object 0, hide flag 534) fica escondido do início da festa em diante (157 @546, 161 @1897; 534 nunca é limpa); Norris (156 object 35, hide flag 1440) do sequestro em diante (156 @6350; 1440 só é limpa no início da festa). O garçom (156 script 30, L1602–L1661) exige 1423, 1424 e 1516–1519, então a batalha de festa de Norris é obrigatória e 1516 permanece ativada até a cena da Rota 7 (186 L1799).

### Cópia não utilizada da cena do Regice

**O jogo guarda uma cópia não utilizada da cena do Regice em Rock Tunnel.** Inofensivo.

*Fonte:* file 129 script 23 duplica script 22 (Regice, `GiveMon 378, 90`); apenas o script 22 tem um evento de placa (zone 342, bg em 18,115); nada usa o script 23.

### Cópia inalcançável de Dark Cave

**Uma cópia inalcançável de Dark Cave guarda cenas sobrando.** Nada leva até ela. Inofensivo.

*Fonte:* file 964 (Dark Cave, lado da Rota 31, map/zone 176). Nenhum warp nos dados de eventos de qualquer mapa leva a 176, e seu script referencia IDs de mensagem até 114 em um banco de 49 strings (338, compartilhado com a Power Plant, file 196); o arquivo é um duplicado do file 960 da Rota 41 (o arquivo da Rota 41 no HeartGold original era 964) e seus IDs correspondem ao banco 735 da Rota 41.

### Catador de cogumelos fica com seu Repel

**O catador de cogumelos da Rota 9 nunca recolhe seu Repel.** Ele pede um Repel, mas tenta recolher Oak's Parcel em vez disso, então você fica com o Repel e ganha o Zinc de graça. (Quem começou com Pikachu nunca o encontra; veja [Pewter City a Vermilion City](#pewter-city-a-vermilion-city).)

*Fonte:* file 190 verifica o item 79 (Repel) mas executa `TakeItem 484` (Oak's Parcel) em L5333.

### Verificação de Insígnia da Marisa

**Marisa na Rota 11 pede sete Insígnias, mas só verifica a Marsh Badge.** Ela só aparece depois da cena do Deck de Observação da Radio Tower em Goldenrod City, muito tempo depois de você já ter conquistado a Marsh Badge, então isso não muda nada.

*Fonte:* file 197 script 13 L840 `CheckBadge 4` apenas (badge 4 = Marsh Badge, entregue por Sabrina no file 826 `GiveBadge 4`); msg de recusa 97 ("pelo menos sete Insígnias"). Sua hide flag 759 só é limpa pela cena do Deck de Observação da Radio Tower (file 34 L6136, zone 190) e ativada em novo jogo (file 842 L4984).

### Verificação de Insígnia da Veteran Dawn

**Veteran Dawn na Rota 9 exige apenas a Marsh Badge.** Ela pede para você voltar depois de ter "juntado mais algumas" Insígnias, mas a única Insígnia que verifica é a Marsh Badge. Possivelmente intencional. Prioridade baixa. Testado em emulador: apenas com a Marsh Badge ela aceita; com todas as outras Insígnias exceto essa ela recusa.

*Fonte:* file 190 script 20 L1252 `CheckBadge 4` (badge 4 = Marsh Badge, file 826 `GiveBadge 4`) → L3929; msg de recusa 137; batalha `TrainerBattle 977` em L5932 (Doubles 977 ×2 em L5992). Object 33 não tem hide flag (D-1444).

### Derrota para o Magcargo da Torre Pokémon

**Perder para o Magcargo na Torre Pokémon trava o jogo.** A batalha não manda você para um Centro Pokémon: o jogo tenta recomeçar a luta sem voltar para o mapa, e a tela fica preta. Cure-se e salve antes de desafiá-lo, e garanta que consegue vencer. Testado em emulador (ROM em chinês e build em inglês).

*Fonte:* file 17 L2529 `WildBattle 219`; em derrota L2546 salta de volta para L2519. Observado (`emu_harness.py guide0813 --case magcargo`, equipe só com Splash): após a derrota o script executa L2519 `TouchscreenMenuShow` novamente e nunca chega ao segundo `PlayCry`/`WildBattle`; o campo não retorna, a tela fica preta por 3.000 quadros com apertos de A/B/START (CPU em loop em 0x01FF8030). Mesmo mecanismo do garoto do canto em Rock Tunnel (D-1548): uma batalha roteirizada perdida não restaura o campo (D-1560).

### Magcargo da Torre Pokémon pode ser perdido

**É fácil perder o Magcargo da Torre Pokémon.** Derrotá-lo, capturá-lo ou fugir o remove para sempre, assim como sair do andar por qualquer escada antes de lidar com ele. Responder Não para "Capturá-lo?" é seguro enquanto você permanecer no andar. O aviso não alerta você disso. Capture-o na primeira tentativa.

*Fonte:* file 17: a cena da Equipe Magma que o revela (ramo de script 31, L2459–L2517) ativa sua hide flag 1155 em L2493 sem escondê-lo (ele estava visível desde que a cena do Cubone do Mr. Fuji limpou 1155, file 769 L2399), então qualquer recarregamento o esconde; o Magcargo é object 8 (script 10, aviso de captura L671 → L2519). Um nocaute, captura ou fuga ativa 1155 novamente e o esconde (L2553); só a derrota reinicia a luta. Fora isso, 1155 só é ativada pelo resgate em Rock Tunnel (file 129 L1109) e limpa pela casa do Mr. Fuji (file 769 L2399), ambos anteriores.

### Treinadores ignorados na Torre Pokémon somem

**Treinadores da Torre Pokémon que você ainda não enfrentou desaparecem depois que você derrota os dois capangas da ilusão.** Medium Colette (no andar do Blue) e as ilusões de "Prof. Oak", "Archie" e "Petrel" somem na próxima vez que um andar carregar, por exemplo após subir ou descer uma escada, e suas batalhas são perdidas. Nenhum deles tem item. Enfrente-os na subida. "Mom" bloqueia o caminho, então você sempre já a derrotou até lá. Testado em emulador (ROM em chinês e build em inglês).

*Fonte:* flag 1155 é a hide flag dos objetos da torre 3 (Colette, trainer 220), 5 ("Prof. Oak", 232), 9 ("Mom", 207), 10, 12 ("Archie", 231) e 13 ("Petrel", 230), além do Magcargo; a cena dos capangas da ilusão a ativa em file 17 L2493 (veja a entrada acima). Emulador: work/build/harness/guide-review-20261006/pass2-B/tower_{cn,en}_set (objetos 3, 5, 9, 10, 12, 13 escondidos, 11 visível) e tower_en_clear (todos visíveis).

### Contador de romance e Torre Pokémon

**O contador de encontros de romance também é o contador da história da Torre Pokémon, sem prejuízo.** Vencer Blue na Torre Pokémon é obrigatório: a cena da Rocket HQ só começa depois disso. O mesmo contador depois comanda a cena da Rota 25 e os encontros do pós-jogo, que vêm muito depois, e a cena da torre não pode ser repetida.

*Fonte:* vencer Blue na torre define var 0x40B5 = 1 (file 17 L3796); o coord trigger da Rocket HQ B3F (file 91, script 1 em 38,23) exige 0x40B5 == 1, e script 22 define 2 (L2562). A Rota 25 define 3 (file 216 L12222); os scripts de encontro (739, 758, 859, 228, 809, 843, 842, 736) usam 3–11 e exigem o Hall da Fama final (ex. 739 L2286, flag 2261). Nunca volta a 0. Nota à parte: o portão da Safari Zone ainda mantém o coord trigger original de Pal Park em 0x40B5 == 0 (file 809, script 4), que não pode disparar depois que a torre for concluída.

### Reinício do registro da tarefa da Sabrina na torre

**Duas cenas posteriores reiniciam o registro da tarefa da Sabrina na Torre Pokémon, provavelmente sem prejuízo.** Responder Não ao plano da Sabrina na Rota 8 durante a tomada da Equipe Rocket e a cena pós-jogo da Rota 25 com Misty, Brock e Curtis reiniciam esse registro. Quando qualquer uma das duas pode acontecer, a Sabrina já saiu da torre, então a tarefa acabou, e a própria cena dela no Ginásio de Saffron depois que Saffron é libertada reinicia o registro de qualquer jeito.

*Fonte:* flag 1504 é ativada quando ela passa a tarefa (file 17 L7426) e verificada por ela e pelos Ghosts da torre (L1372, L1487, L1563, L1612). É limpa na Rota 8 (file 188 script 16, ambas as respostas "Não" → L1957; com 1504 limpa a conversa seguinte só repete a pergunta, L626 → L1792, e Sim ainda prossegue), na Rota 25 (file 216 script 41 L11142, ativada de novo em L11203; ali a flag é reutilizada como registro do Curtis, file 216 L2497, L2533, L2603), no Ginásio de Saffron (file 826 L920) e no file 912 L3775 (zone 228, Cerulean Cave). A tomada esconde a Sabrina da torre (file 17 L12069, object 38, hide flag 1100).

### Garota da Rota 11 e Swablu

**A garota da Rota 11 pode lamentar um Swablu que você nunca viu ser levado.** Se você pulou a invasão ao abrigo da Rota 5, ela chora "Levaram o pequeno Swablu!", mesmo essa cena nunca tendo acontecido. Cosmético.

*Fonte:* file 17 L12165–L12204 (alternativa da tomada quando var 0x409E ≠ 1) limpa 1045 mas deixa a hide flag 1160 do Swablu ativada (ativada para todos na cena da Mt. Moon Square, file 9 @5578; só a invasão a limpa, file 179 L1538). A garota (file 197 script 8, object 1) então segue L684 → L1755 → 1160 ativada → L3111 (msg 88).

### Cenas não utilizadas de Zapdos e Lum Berry

**Duas cenas não utilizadas permanecem nos arquivos.** Um Zapdos selvagem (Nv. 50) na Rota 10 e uma Lum Berry do Squirtle da Rota 9 para jogadores que não escolheram Pikachu não podem ser alcançados; o Squirtle só aparece para iniciais Pikachu. Inofensivo.

*Fonte:* Rota 10 (file 191) script 4 (`WildBattle 145, 50`) não é usado por nenhum objeto ou placa. Rota 9 (file 190) script 6 L656 → L3284 entrega o item 157 apenas quando a flag 1288 (inicial Pikachu, ativada no file 738 L3891) está limpa, mas o Squirtle (object 10, hide flag 1096, ativada por Mt. Moon Square file 9 @5550) só aparece na cena da armadilha exclusiva de Pikachu (script 3, L164/L230) e sua continuação (coord script 5, resgate da Equipe Rocket, L4060 → L4624; só dispara depois que a cena da armadilha redefine var 0x40B0 para 0, L2459).

### Maldição antecipada de Lavender

**Chegar a Lavender Town antes da cena do Prof. Hale em Rock Tunnel iniciaria a maldição de Lavender antes da hora.** Todas as saídas a pé puxariam você de volta ("Uma força misteriosa puxou você para perto!"), como na missão secundária da maldição, mas sem o preparo normal dela. Fly ainda tira você de lá. Em uma partida normal isso não acontece: antes dessa cena, a única entrada para Lavender Town é por Rock Tunnel. O Snorlax adormecido fecha a Rota 12, os portões de Saffron City estão fechados e você ainda não consegue chegar a Celadon City nem à Rota 8.

*Fonte:* file 765 script 10 coord triggers (saídas norte, oeste e sul) disparam em var 0x40BA == 0, o valor desde o início do jogo. O resgate em Rock Tunnel muda para 1 (file 129 L1189); a leitura da vidente volta para 0 para iniciar a maldição (file 771 L1082/L1386) e quebrar a maldição define 1 (file 771 L1208). Com 10 Cleanse Tags compradas (flag 2003) a armadilha ainda puxa você de volta (765 L547–L592). A missão da maldição é descrita em 03-vermilion-to-celadon.md. Alcance (lido de scripts e colisão de mapas, não testado em jogo): os portões das Rotas 5/6 (files 182, 185, coord script 2) bloqueiam enquanto var 0x409F == 0, definido como 1 apenas pela passagem do portão da Rota 8 (189 L97); o portão da Rota 7 (187) bloqueia enquanto 0x40B9 == 0 (definido apenas por 795 L960); o portão da Rota 8 (189 script 2) só é acessível pela Rota 8; o grupo do Snorlax da Rota 12 (hide flag 1158, ativada apenas em 199 L1464) fecha a saída da guarita da Rota 11 (flood fill de colisão); os lados norte e sul da Rota 10 só se ligam por Rock Tunnel ou pela água, e Surf exige a Rainbow Badge (D-1428).

### Gyarados da Misty e as provas do Ginásio de Viridian

**O Gyarados da Misty é perdido se você concluiu as provas antecipadas do Ginásio de Viridian.** O presente de Gyarados da Misty é para jogadores homens que escolheram Bulbasaur. Se um jogador assim encontrou Giovanni no fim dessas provas, ele nunca recebe o Gyarados. A despedida da Misty ainda diz "Fique com esse meu Gyarados", e diz isso para qualquer pessoa que tenha concluído as provas. A mesma confusão também bloqueia uma troca em One Island (veja [Sevii Islands e Indigo Plateau](#sevii-islands-e-indigo-plateau)).

*Fonte:* o presente (file 172 script 28, L2415–L2513: exige flag 1289 = inicial Bulbasaur, jogador homem, e 1081 limpa; `GiveLoanMon 8, 20, 101`) ativa 1081, que file 741 script 7 L511 (checagem de virtude do Giovanni) também ativa; despedida em file 853 L3484 (1081 ativada → msg 106 "Keep that Gyarados of mine", senão msg 85). File 845 (One Island) também usa 1081.

### Sala de leilão e Blastoise

**A sala de leilão chama um Blastoise solitário de "comum como cachorro vira-lata".** Se Blastoise for seu único Pokémon das linhas dos iniciais de Kanto, a verificação de "vender" deixa ele passar. Os outros Pokémon das linhas dos iniciais de Kanto funcionam. Use outro.

*Fonte:* file 798 L590–L742: espécies 1–8 desviam para L791, mas L742 `PlayerHasSpecies 9` não tem comparação nem desvio depois e cai direto em msg 9.

### Fotógrafo de rua de Celadon

**O fotógrafo de rua de Celadon nunca aparece.** Ele exigiria que o dia fosse terça-feira e sexta-feira ao mesmo tempo. O fotógrafo do 2F da Loja de Departamentos (sextas-feiras) funciona.

*Fonte:* file 783 L1984 limpa a flag 638 apenas se o dia da semana for 2 **e** 5 ao mesmo tempo (dois saltos "≠" para L4250), então ela segue ativada (638 é a hide flag compartilhada de todo fotógrafo de ponto, object 13 aqui). A cópia do 2F da Loja de Departamentos (file 788 L442, dia da semana 5 apenas) funciona.

### Amiga na invasão ao Ginásio de Celadon

**Na sua primeira tentativa de entrar escondido no Ginásio de Celadon, a amiga na porta é sempre a Misty, mesmo para quem começou com Charmander.** Jogadores com Charmander só veem a Green depois de uma tentativa fracassada. Cosmético.

*Fonte:* ambos os ramos no 5F da Loja de Departamentos limpam a hide flag 1174 da Misty (file 791 script 7: L983 → L1546 para flag 1287 = Charmander, senão L994), e a hide flag 1423 da Green ainda está ativada desde a batalha de festa contra Blue no S.S. Anne (file 156 @4524; exigida pelo garçom, 156 L1602). Após uma tentativa fracassada, file 783 L8258 limpa 1423 para jogadores de Charmander em vez disso (L8277); L7414 também a limpa.

### Pistas de Gloom do garçom Grant

**O garçom Grant exige as duas pistas do Gloom, não só uma.** Colete ambas antes de falar com ele.

*Fonte:* file 797 script 3 L91–L231: 1479 ativada → L212 exige 1480; 1480 ativada → L227 exige 1479; só então L311. Uma nota anterior dizia "1479 ou 1480".

### Agradecimento do homem dos Eviolites

**O homem dos Eviolites agradece por você ter expulsado a Equipe Rocket mesmo se você ainda não tiver feito isso.** Ele entrega os 5 Eviolites a qualquer momento. Cosmético.

*Fonte:* file 783 script 4 (object 8, sem hide flag) verifica apenas sua própria flag 1523 antes de entregar item 110 ×5 (Eviolite).

### Registros das pistas de Gloom reutilizados

**Alguns registros das pistas de Gloom são reutilizados por cenas posteriores, provavelmente sem prejuízo.** Todas essas cenas acontecem depois da história de Celadon City, quando o garçom Grant não os verifica mais.

*Fonte:* 1479 é ativada pelo concurso de comida (file 803 L271) e pelo Ginásio do Bugsy (file 866 L4372); 1480 por file 787 L157 e pela cena pós-jogo de Cerulean Cape (file 216 L11158); 1481 por Celadon (file 783 L6068), Cerulean Cape (216 L11154) e Ilex Forest (file 92 L6595, limpa L5797). A Victory Road 3F limpa todas as três (file 110 L5422–L5430). Grant pula as verificações depois que a flag 1702 é ativada (file 797 L73).

### Fala de agradecimento do Lt. Surge

**Lt. Surge nunca diz sua fala de agradecimento por ficar do lado da lei.** Jogadores que ficaram do lado do Blue no conflito da construção também ouvem a fala dos moradores. Cosmético.

*Fonte:* a escolha de lado no Centro Pokémon de Vermilion ativa 1064 (Blue, file 777 L614) ou 1065 (Green, L651). A fala pós-Insígnia de Surge verifica 1064 (file 776 @917 → msg 18), mas o conflito da construção (file 774 script 44, L2664/L2668 e L4909/L4913) limpa ambas antes da batalha, e apenas 1065 é ativada novamente (L9403), então 478#18 é inalcançável (D-1393).

### Brock em Diglett's Cave

**Brock nunca aparece em Diglett's Cave.** Ele exigiria que a hora fosse 17, 18 e 19 ao mesmo tempo. Testado em emulador às 17:30, 18:30 e 19:30 após o Hall da Fama final: ele não está lá.

*Fonte:* file 5 L608 limpa sua hide flag 610 (object 7) apenas se `ScrCmd_522` retornar 17 **e** 18 **e** 19 (três saltos "≠" para L711) (D-1394). `ScrCmd_522` retorna a hora atual (observado em emulador às 0, 6, 7, 12, 18, 19 e 23 horas, `emu_harness.py guide0107 --case monday`); em toda a ROM ele só é comparado com valores 3–22.

### Tutor de Signal Beam em Rock Tunnel

**O tutor de Rock Tunnel que pede uma Dusk Ball ensina Pollen Puff, e a versão em inglês agora diz isso.** Ele é o Treinador que achava que Signal Beam iluminava cavernas (essa piada continua igual). Na hack em chinês, todas as falas ainda dizem Signal Beam, mas seu Pokémon aprende Pollen Puff (um golpe especial do tipo Inseto, 90 de poder). Nesta tradução, a oferta, o aprendizado, o agradecimento, o esquecimento e a desistência citam Pollen Puff, para que o texto bata com o que você recebe. Essa é uma alteração intencional e aprovada pelo usuário em relação ao diálogo chinês. Ele pega uma Dusk Ball de qualquer forma. Testado em emulador na ROM em chinês: com três golpes e com quatro, o Pokémon aprendeu Pollen Puff e uma Dusk Ball foi recolhida.

*Fonte:* file 129 script 25 (object 33): `MonHasMove`/`SetMonMove` usam o golpe 676 (Pollen Puff) em L4277, L5194 e L5360; o texto em chinês (142#133–#146) diz 信号光线 (Signal Beam, golpe 324); `TakeItem 13` (Dusk Ball) em L5241 e L5484 (D-1338, D-2361, D-2386; `emu_harness.py hackbugs --case tutor`).

### Derrota para o garoto do canto em Rock Tunnel

**Perder para o garoto do canto em Rock Tunnel trava o jogo.** A batalha dele não manda você para um Centro Pokémon: o jogo continua com o diálogo do garoto disfarçado de "Pikachu" antes que o mapa tenha voltado, e a tela fica preta. Salve antes de falar com ele e garanta que consegue vencer. Testado em emulador (ROM em chinês e build em inglês).

*Fonte:* file 129 script 18 (object 17, → L2872): Youngster Willy (trainer 606, L2879); em derrota L2897 salta para L3782 (menu "Não jogue Poké Balls nas pessoas!" do Poké Kid Ernie, trainer 194). Sim → L4368, Sim → L5166 ativa a flag 1554 de Ernie sem batalha; a flag 1966 de Willy segue limpa (D-1395). Em vez disso, observou-se: a derrota em `TrainerBattle 606 0 0 0` não restaura o campo antes de L3782, msg 46 nunca é exibida e a CPU acaba executando na memória heap (tela preta). Controles: `TrainerBattle 606 0 1 0` volta para Rock Tunnel; com `WhiteOut` depois, o jogador acorda no Centro Pokémon. `emu_harness.py guide0107 --case corner_kid`; D-1548.

### Trocar de lado no conflito da construção

**Trocar de lado após perder o conflito da construção em Vermilion bloqueia os dois pares.** Cada derrota manda você para um Centro Pokémon e permite escolher um lado de novo, mas o bloqueio de romance da sua primeira escolha continua ativo. Se você então escolher o outro lado, os dois pares ligados ao conflito ficam bloqueados. Só o desejo em Island Forest, em Six Island, consegue desfazer isso (veja [Saffron City a Cinnabar Island](#saffron-city-a-cinnabar-island)). Mantenha sua primeira escolha. Parcialmente confirmado em emulador: o reinício e o bloqueio duplo foram observados; a batalha perdida em si não foi jogada (D-1555).

*Fonte:* a escolha é feita no Centro Pokémon de Vermilion (file 777 script 11): lado do Blue ativa 1064 + 2141 (L614), lado da Green ativa 1065 + 2153 (L651); nenhum limpa o bloqueio do outro. Uma derrota no conflito causa white out (file 774 L6321) e o reinício do conflito (774 L2623) mostra Green e Blue novamente (limpa 1058), então trocar ativa ambos (D-1397). Desfazer: file 55 L3017–L3075.

## Celadon City, Fuchsia City e Saffron City

[Missões desta página](04-celadon-fuchsia-saffron.md)

### Swimmer Marina e a entrega para o Dragonair

**Derrotar Swimmer Marina na Rota 41 antes da entrega da Secret Potion mata o Dragonair.** A verificação de "tarde demais" da Cycling Road olha se você derrotou a Marina, provavelmente por engano, em vez de um motoqueiro da Cycling Road. Se você a derrotou, a entrega falha. A Rota 41 fica em Johto, então isso só importa se você deixar a entrega em aberto até lá. Faça a entrega da Secret Potion antes de enfrentá-la.

*Fonte:* file 211 L530 verifica flag 1689 (trainer 329, Swimmer Marina, Rota 41), não um motoqueiro da Cycling Road (1674–1682, 1687, 1692, 1693).

### Verificação na entrega da Secret Potion

**A entrega da Secret Potion não verifica se você está carregando uma.** O Guardião Baoba da Safari Zone "pega" a Secret Potion no portão da Cycling Road sem verificar se você a tem. Inofensivo em uma partida normal: a cena só começa enquanto você está na entrega, e não dá para descartar a poção.

*Fonte:* file 211 script 5 (portão da Cycling Road, zone 423): `TakeItem 464` em L289/L391/L460 sem `HasItem` antes. O mesmo script também ativa a flag 1207 (L201), que esconde Cynthia e Steven em Fuchsia City (veja abaixo).

### Verificação de Insígnia do Designer de Som

**O Designer de Som do Game Freak Club pede todas as oito Insígnias de Kanto, mas só verifica a Earth Badge.** Ele entrega o GB Sounds assim que você tiver a Earth Badge do Giovanni, quaisquer que sejam suas outras Insígnias. Inofensivo.

*Fonte:* file 796 L476 `CheckBadge 7` (Earth Badge, entregue por Giovanni em file 741 L2863), depois GB Sounds (item 502) em L865; msg de recusa 7.

### Derrota no telhado de Celadon

**Perder para Jessie & James no telhado de Celadon ainda conclui a missão de cuidados de Tony e Mary.** Você é enviado para um Centro Pokémon e perde o desfecho, mas a cena não repete, e a massagem da Suzie passa a ser grátis daí em diante. Só perder primeiro para o Beedrill faz a cena repetir. Salve antes de subir ao telhado se quiser ver o desfecho.

*Fonte:* file 792 define var 0x40D0 = 2 (@1530), ativa as flags 1544/1545 e limpa 1535 (L1933–L1945) antes de `TrainerBattle 460 461`; uma derrota causa white out (L2849). A cena do telhado é um coord trigger em 4,5 em var 0x40D0 == 0 (script 21); Suzie (file 794 L758) dá a massagem grátis no valor 2. Beedrill é o trainer 462; perder para ele deixa a var em 0, então a cena repete.

### Cena do telhado de Celadon antes da Rota 7

**Você pode chegar à cena do telhado de Celadon antes da cena da Rota 7, mas só em uma janela curta.** A cena do telhado deveria vir depois da cena da Rota 7 e da massagem grátis da Suzie, mas nada impede que ela aconteça antes se você alcançar o telhado primeiro. O Underground Path permite pular a cena da Rota 7, porém suas portas só ficam abertas do bloqueio de Mt. Moon até o resgate do Prof. Hale em Rock Tunnel (quando você ainda não consegue alcançar a Rota 8), e novamente a partir da tomada de Saffron pela Equipe Rocket. Se isso acontecer, a cena posterior da Rota 7 e a massagem da Suzie preparam a cena do telhado de novo, então ela pode tentar repetir com Tony e Mary já ausentes. Outros caminhos até o telhado não foram verificados. Não confirmado no jogo.

*Fonte:* o coord trigger do telhado (file 792 script 21, em 4,5, var 0x40D0 == 0) pode disparar enquanto a var ainda está no valor inicial 0. A cena da Rota 7 a define como 1 (file 186 L1819, coord trigger em x 1271), a massagem da Suzie volta para 0 (file 794 L1402, só enquanto flag 1535 estiver ativada), o telhado define 2 (file 792 @1530). A saída do Underground Path na Rota 7 (warp em 1261,247) fica a oeste do gatilho da Rota 7, mas um objeto bloqueador fica em cada porta do Underground Path enquanto a flag 1226 estiver limpa (sua hide flag: Rota 5 object 22, Rota 6 objects 10/20, Rota 7 object 22 em 1261,248, Rota 8 object 9). 1226 é ativada (portas abertas) pela cena do bloqueio de Mt. Moon (file 9 @5598) e pela tomada de Saffron (file 17 @12023), e limpa (portas fechadas) pelo resgate em Rock Tunnel (file 129 @1141). A Rota 8 não pode ser alcançada antes do resgate (veja Maldição antecipada de Lavender). Emulador (ROM em chinês): na Rota 7 com 1226 limpa o jogador para abaixo do bloqueador; com ela ativada o mesmo trajeto entra na guarita (work/build/harness/guide-review-20261006/known-issues/C/). A cena do perfume da Erika em Celadon (file 783 L4521–L4612) encerra a missão: esconde Tony e Mary (1544/1545), limpa 1535 e define a var como 1, a menos que já seja 2.

### Sitrus Berries e o concurso de comida

**Carregar dez ou mais Sitrus Berries bloqueia silenciosamente o prêmio do concurso de comida.** A regra só é sugerida indiretamente ("coma todas as Sitrus Berries que ganhar"). Guarde Sitrus Berries extras no PC antes.

*Fonte:* file 803 L444 `HasItem 158 ×10` → L828 (msg de regras 13) em vez do prêmio em L465.

### Prazos dos doces da vovó

**Os doces da vovó para Shota têm prazos que ninguém menciona.** A entrega fecha quando a Equipe Rocket toma Saffron City, porque Shota desaparece. A recompensa da vovó (a Master Ball, ou 2 Rare Candies se você esconder a verdade dela) é perdida se você não tiver voltado para contar a ela antes de Saffron ser libertada. Faça os dois imediatamente.

*Fonte:* Shota (file 762 object 6) fica escondido pela flag 1226 (ativada na tomada, file 17 @12023; também ativada na cena do bloqueio de Mt. Moon, file 9 @5598, e limpa pelo resgate em Rock Tunnel, file 129 @1141, então ele fica lá do resgate até a tomada). A vovó é file 794 script 13: em var 0x40CF = 2 o menu dela entrega a Master Ball (item 1, L1108) ou 2 Rare Candies (item 50, L948). A libertação (file 834 @5994) define a var como 5, o que só mostra uma fala de encerramento (L861).

### Incenso de Lass Eve

**Lass Eve na Rota 13 oferece "incenso", mas entrega uma Miracle Seed.** Em chinês também diz incenso. Cosmético.

*Fonte:* bank 343#32 (熏香); file 201 L1818 entrega item 239 (Miracle Seed).

### Heart Scales de Lara

**Lara na Rota 14 promete "estas Heart Scales", mas entrega uma só Heart Scale.** Em chinês diz a mesma coisa. Cosmético. Testado em emulador: chega exatamente uma Heart Scale.

*Fonte:* bank 344#62 (这几个漂亮鳞片); file 202 L3529 entrega item 93 (Heart Scale) ×1 (D-1502; `emu_harness.py hackbugs --case lara`).

### Cynthia e Steven em Fuchsia City

**Cynthia e Steven deixam Fuchsia City quando a Equipe Rocket toma Saffron City, e na ordem normal não voltam mais.** Eles aparecem quando você consegue a Soul Badge, e a tomada os remove. Só a cena da Soul Badge os traz de volta, então se você já tiver a Insígnia quando a tomada começar (a ordem usual), eles somem para sempre. Batalhe contra eles antes da ligação da Sabrina na Torre Pokémon.

*Fonte:* flag 1207 esconde ambos (Cynthia: file 804 object 34; Steven: file 119 object 8, prédio de entrada da Safari Zone). Ela é ativada em file 17 L12127 (tomada), file 9 L5586 (Mt. Moon) e file 211 @201 (entrega da Secret Potion, parte da configuração única de Fuchsia, coord script 5 da guarita da Rota 18 em var 0x40D4 == 0, que sempre roda antes da sua primeira visita a Fuchsia e portanto antes da Soul Badge), e a única limpeza está na cena da Soul Badge do Koga (file 806 @1981; a Insígnia é `GiveBadge 5` em L407).

### Segundo final inalcançável da Silph Co.

**Um segundo final da Silph Co. com recompensas extras não pode ser alcançado.** Nele, Lance entregaria a você um **Exp. Share e 10 Rare Candies**. Em vez disso você recebe o Vs. Recorder. Em uma partida normal não dá para iniciá-lo: durante a tomada você só entra na sala do presidente como parte do desfecho, que o marca como concluído antes que você possa se mover de novo.

*Fonte:* file 795 script 7 (coord trigger em 9,11–13 na sala do presidente, zone 377, em var 0x40A6 == 0; Rocket Boss trainer 402 em L1530, depois item 216 ×1 e item 50 ×10 em L2549/L2565). Durante a tomada a porta da sala (warp da Silph Co. HQ em 1,41) fica bloqueada por Ariana (object 22, hide flag 1208, limpa na tomada, file 17 L11991). A batalha dela (file 834 L1401) teleporta você para dentro da sala no script de desfecho, que define 0x40A6 = 1 (L5074/L5215) antes do warp para o Centro Pokémon. Antes da tomada a porta está aberta (1208 ativada em file 9 L5590) e 0x40A6 é 1 (file 9 L5634); a troca de Honey no S.S. Anne B1F a redefine para 0 (file 162 @1658), mas o coord trigger de B1F ao lado (script 6, 29–31,4–6, var == 0) volta para 1 (@459), assim como o início da festa do Archie (file 156 @426) e file 157 @1512. Enquanto ela estiver em 0, barreiras invisíveis também bloqueiam os portões de Saffron nas Rotas 5, 7 e 8 (file 179 script 18, 186 script 16, 188 script 20). A própria tomada a define como 0 (file 17 @12045). Não verificado: sair do B1F logo após a troca de Honey sem pisar naquele gatilho e depois passar pela Rota 6.

### Sub. Doll não é verificada

**O desfecho de Saffron nunca verifica se você carrega a Sub. Doll.** Inofensivo: a cena acontece do mesmo jeito com ou sem ela.

*Fonte:* file 834 L6010 `TakeItem 451` sem `HasItem`. A boneca vem do homem na casa ao lado daquela para onde Sabrina teleporta você (file 830 script 2, L410; ele entrega uma sempre que você fala com ele durante a tomada). O teleporte da Sabrina na Rota 8 também executa `TakeItem 451` (file 188 L2775).

### Homem do "Surf TM" em Fuchsia

**Em chinês, o homem na casa a sudoeste de Fuchsia City pergunta sobre o "Surf TM", mas verifica HM04 Strength.** A fala dele também menciona mover a grande rocha dentro de casa, que é trabalho de Strength, então o patch em inglês diz "Strength HM". Só a fala dele muda; nada é entregue. Cosmético. Testado em emulador: com HM04 na Bag ele diz a fala do HM; sem ela, a fala do lago.

*Fonte:* file 810 script 3 @98 `HasItem` item 423 (HM04) → L334 (linha 509#6, 冲浪技能机); caso contrário msg 5. Nenhum item é entregue em nenhum dos caminhos. A porta dele fica em ≈1222,435 (casa a sudoeste de Fuchsia), não na sala dos patrulheiros (D-1403; `emu_harness.py hackbugs --case hm04`). Corrigido em inglês com aprovação do usuário (D-1496, D-1572).

### Shiny Stone da Rota 17

**A Shiny Stone na Rota 17 nunca aparece.** Sua Poké Ball de item é removida durante a cena do bloqueio de Mt. Moon, muito antes de você chegar à Rota 17, e nada a traz de volta. Testado em emulador: com a marca que a cena de Mt. Moon deixa, o item não está lá; sem ela, o item está lá e entrega a Shiny Stone. O fato de a cena de Mt. Moon ativar essa marca foi lido do script dela.

*Fonte:* object 21 em 1143,402 (file 209 script 4, item 107) fica escondido pela flag 1890, que a cena do bloqueio de Mt. Moon ativa (file 9 @5522) e nada limpa (D-1400; `emu_harness.py hackbugs --case shinystone`).

### Colette e o registro da Cycling Road

**As pessoas que aparecem depois que a gangue da Cycling Road vai embora compartilham um registro com Medium Colette na Torre Pokémon.** São eles o garoto da Quick Ball na Rota 16, o tutor de Air Slash na Rota 18 e os ciclistas comuns da Rota 17. Se você ainda não derrotou Colette, eles já ficam por lá antes mesmo de a gangue ser expulsa. Se você a derrotar depois, eles desaparecem, e voltam quando a gangue for expulsa ou após a Marsh Badge da Sabrina. Na ordem usual (Colette primeiro) funciona como pretendido. Se eles já estiverem lá e você ainda não tiver enfrentado Colette, fale com eles antes. Se Colette tiver sumido sem ser enfrentada (veja [Treinadores ignorados na Torre Pokémon somem](#treinadores-ignorados-na-torre-pokémon-somem)), o registro nunca é ativado, então essas pessoas simplesmente ficam lá. Impacto baixo.

*Fonte:* flag 1580 é a flag de derrota da trainer 220 (Colette, Torre Pokémon object 3, script 3219) e a hide flag do object 0 da Rota 16, objects 22–27 da Rota 17 e object 3 da Rota 18 (D-1401). Colette (torre object 3) também fica escondida pela flag 1155 depois que os capangas da ilusão são derrotados, então uma Colette não enfrentada nunca ativa 1580. Ela é limpa ao derrotar Roughneck Paxton (file 210 L1625), pelo Ginásio de Saffron (file 826 L1003/L1406) e pelo personagem de teste deixado na Rota 38 (file 248 L204/L277).

### Misty some do Ginásio de Cerulean

**Vencer o encontro com a Misty na Resort Zone faz com que ela suma do Ginásio de Cerulean, e o romance dela trava.** Iniciar o encontro remove a Misty do Ginásio. Após a vitória, o encontro termina no Ginásio, mas ela não reaparece lá nem em Cerulean Cape, então o próximo encontro dela ("Quero que você conheça minha mãe"), que só ela pode oferecer no Ginásio, nunca começa. Todas as outras cenas que a trazem de volta ao Ginásio fazem parte da história principal, que já acabou antes de os encontros serem liberados após a entrada final no Hall da Fama, então nada conhecido desfaz isso. Se em vez disso você perder uma das batalhas do encontro, Misty espera na ponta de Cerulean Cape: tire a foto dela lá, o encontro do Cabo acontece de novo e ela volta para o Ginásio ([Resort Zone: encontro da Misty](04-celadon-fuchsia-saffron.md#resort-zone-o-encontro-da-misty-o-pal-park-e-a-batalha-em-dupla-de-casais)). Salve antes do encontro. Suspeito bug da hack. Testado em emulador: após o fim do encontro, Misty não está no Ginásio, nem depois de sair e voltar, nem no Cabo.

*Fonte:* D-1402. A hide flag 595 da Misty é ativada quando o encontro da Resort Zone começa (file 758 @7636). O final de vitória (file 809 L4324–L4360) teleporta você para o Ginásio e define var 0x40B5 = 4 mas nunca limpa 595; a etapa var-4 do Ginásio é a fala "conhecer minha mãe" (758 @3687 → L6462), e a limpeza on-load do Ginásio (758 @6412, após o Hall da Fama final) só roda quando flag 1645 está limpa ou 2142 (bloqueio da Misty) ativada (às horas 14–15 ativa 595 em vez disso, 758 L7038). O Cabo exige var 0x40B5 = 3 e 595 ativada (216 @3197–@3221), então após uma vitória ela não fica lá também. Uma derrota em qualquer uma das quatro Multi Battles do encontro causa white out (809 L4885) mantendo 0x40B5 em 3 (definida quando o encontro começa, 809 @592), e o fim do encontro do Cabo limpa 595 (216 @12236). As outras limpezas de 595 são cenas únicas da história antes do Hall da Fama final: Deck de Observação da Radio Tower (file 34 @3795), cena do Blue Orb em Seafoam Islands (file 195 script 12 @1850, exige var 0x408C = 14 da despedida no Ginásio da Misty, 758 @6372), batalha do vírus na Sea Cottage (file 217 @1398), pós-Silph Co. (files 795 @2860, 834 @5956), pós-base da Rocket em Celadon (file 853 @3778), Cerulean Cave / Prof. Oak (file 912 @3767) e a batalha de Campeão contra Blue antes do Hall da Fama (file 821 script 1, objeto do Blue, escondido pela flag 1496 do Hall da Fama em diante, file 822 @86; → @2513). A cena de Seafoam não pode estar pendente após o Hall da Fama final: o relatório da rodada 2 no QG da Liga exige var 0x408C = 15 (file 31 @2039), que só aquela cena define (195 @1854).

### Modo Fixed Catch do Pal Park nunca termina

**Um show Fixed Catch no Pal Park nunca termina com pontuação ou prêmio.** Você paga $10,000, a contagem começa e dá para capturar os Pokémon selvagens do parque, mas o show conta apenas os seis Pokémon transferidos de um jogo de Game Boy Advance, então "capturou todos os seis" nunca acontece, por mais que você capture. A pontuação e a Berry de prêmio (uma delas a Nanab Berry, para 3,300–3,499 pontos) só são entregues no show normal, que exige seis Pokémon migrados de um jogo de GBA. Fique com o que capturar e saia do parque quando terminar. Suspeito bug da hack. Testado em emulador: seis capturas no modo Fixed Catch não mudaram nada; com seis Pokémon estocados gravados no save, o show normal terminou após a sexta captura, deu a pontuação e entregou uma Berry.

*Fonte:* D-1570. File 809 L6431–L6574 (entrada Fixed Catch), file 12 script 2 (contagem regressiva, `PalParkAction 0`) e script 3 (cena "capturou os Pokémon estocados"), file 809 script 2 (pontuação) e L4435 (faixas de prêmio: abaixo de 3,000 / 3,300 / 3,500 / 10,000 pontos; Nanab Berry 166 na lista 3,300–3,499, L5171). As flags de captura (arm9 0x021D3214 +0x30) são ativadas apenas por 0x02054C38 para a entrada escolhida pelo encontro por passos do show (0x02054B8C), que exige Pokémon estocados (array 28 do save, carregado por 0x02054A70). `emu_harness.py open --case palpark`.

### Travamento na Double Battle da Safari Zone

**Corrigido em rc6 no patch em inglês: os encontros selvagens na Safari Zone são sempre batalhas individuais.** Na hack em chinês, e nos patches em inglês até a rc5, cerca de um em cada quatro encontros selvagens na Safari Zone pode virar uma Double Battle quebrada que trava o jogo. Se você tiver dois ou mais Pokémon capazes de batalhar, o jogo pode montar uma Double Battle selvagem, mas a Safari Zone cria apenas um Pokémon selvagem: o segundo é lixo invisível e o jogo trava no menu de comandos. Na rc5 ou anteriores, entre na Safari Zone com apenas um Pokémon capaz de batalhar (deposite o resto ou leve Pokémon desmaiados). Testado em emulador (ROM em chinês e build em inglês) e relatado por jogadores; a correção foi testada no DeSmuME e no melonDS.

*Fonte:* D-1535. ov2 0x022470C4: a rolagem de Double Battle selvagem (rand % 4 com 2+ Pokémon utilizáveis) roda antes da verificação de Safari, e o ramo da Safari (0x0224718C → 0x02248204) cria apenas um Pokémon selvagem. O Bug-Catching Contest passa pelo mesmo código (lido apenas do código); você entra nele com um Pokémon, então não precisa de aviso. Correção: work/patches/safari-no-wild-double (D-2289), uma exceção aprovada pelo usuário para D-1337.

## Saffron City a Cinnabar Island

[Missões desta página](05-saffron-cinnabar.md)

### Aula de Lightning Whip ensina Charge

**Corrigido em rc8: a aula de "Lightning Whip" do Ma Baoguo no Fighting Dojo de Saffron agora sempre ensina Volt Switch.** Na rc7 e anteriores, ela ensinava Charge a um Pokémon com espaço livre para golpe, e só um Pokémon que já soubesse quatro golpes (e esquecesse um) aprendia Volt Switch. De qualquer forma ele diz que aprendeu Lightning Whip e cobra $10,000; nessas versões, ensine a um Pokémon que saiba quatro golpes. Testado em emulador: um Pikachu com três golpes aprendeu Charge, um com quatro golpes aprendeu Volt Switch; $10,000 foram cobrados nas duas vezes.

*Fonte:* file 829 L4309: `CountMonMoves` ≤ 3 → L6363 `SetMonMove` golpe 268 (Charge, o número antigo da v3 do golpe); quatro golpes → @4437 golpe 521 (Volt Switch); o caminho de tentativa extra (L6641, @6748) também usa 268 (D-1347; `emu_harness.py hackbugs --case tutor`).

### TM14 Blizzard

**TM14 Blizzard pode ser perdido.** O único TM14 vem da batalha sem Poké Balls contra Articuno em Seafoam Islands: derrote-o, escolha capturá-lo, e o pesquisador impede você e entrega TM14. A cena pós-jogo da Equipe Rocket lá (Lawrence e Archie) remove Articuno até Lance visitar sua casa após o Hall da Fama final, e depois disso só sobra a batalha de captura. Pegue TM14 antes dessa cena da Equipe Rocket. Antes dela, Articuno está lá para todo mundo.

*Fonte:* D-1422. File 195 @957 esconde Articuno com `HidePerson` (object 2, hide flag 1368); file 842 @2177 limpa 1368 (exige flag 2261). O script de Articuno (195 script 10) roda a batalha sem Poké Balls (trainer 505) apenas enquanto 2261 está limpa; depois de 2261 oferece apenas "Capturar Articuno?" (L2249; a batalha de captura ativa 1368 em L2696). O TM14 do pesquisador (item 341) fica em L2960, flag 1483. A cena do Ralts do pintor na Rota 3 que também ativa 1368 (file 175 script 16, L1145) nunca é disparada (D-1423), e file 115 L5744 é o resgate inicial do Eevee em Viridian Forest.

### Moltres e o convidado do S.S. Anne

**A batalha de um convidado do S.S. Anne compartilha um registro com o Moltres do pós-jogo, sem prejuízo.** Moltres só pode ser desafiado após sua primeira entrada no Hall da Fama final, que reinicia esse registro. Entradas posteriores no Hall da Fama não reiniciam, então um Moltres capturado, derrotado ou do qual se fugiu some para sempre. Se você nunca enfrentou aquele convidado, Moltres já fica no vulcão antes disso, mas você não consegue alcançá-lo.

*Fonte:* flag 1517 é a hide flag de Moltres (file 812 object 8) e a flag de batalha do convidado da festa do S.S. Anne (trainer 157; files 156 L1932, 158 L305). Os pontos na beira da lava (812 script 6) exigem flag 2261; o mesmo bloco único do Hall da Fama final que ativa 2261 limpa 1517 (file 822 L2458/L2474; entradas posteriores seguem o ramo da flag 2404). Moltres ativa 1517 após a batalha (812 L7914).

### Lairon da Rota 21 chamado de Onix

**O Lairon do Treinador da Rota 21 é chamado de Onix uma vez, e você ouve o grito de Onix.** Você não batalha contra ele; o Lairon fica ao lado dele tentando quebrar a barreira do Mr. Mime. Em chinês também diz Onix nessa fala. Cosmético. Na rc8, as duas falas em que ele manda o Lairon entrar dizem Lairon, como em chinês (patches anteriores em inglês diziam Onix ali); o comentário posterior dele e o grito continuam sendo de Onix, como na hack.

*Fonte:* bank 0732#18/#19 dizem Lairon (可多拉) e #21 diz Onix (大岩蛇); o grito é da espécie 95 (Onix) (file 957 L260/L610; D-0691).

### Menu de charada não utilizado em Cinnabar

**Um menu de charada não utilizado em Cinnabar Island mostra as falas erradas.** Suas opções de resposta são falas da Amber. Nada leva até ele. Inofensivo.

*Fonte:* file 812 script 7 (L919): itens de menu 9–12 são mensagens da Amber; nenhum objeto ou placa no mapa usa script 7.

### Gelo de Seafoam Islands (não é bug)

**O gelo em Seafoam Islands não volta após a cena da Equipe Rocket.** Isso não é bug: uma nota anterior dizia que o gelo voltava depois que o Moltres de Lawrence o derretia, mas remover os blocos de gelo nessa cena os marca como derretidos para sempre, igual a derretê-los com seu próprio Magcargo ou Moltres.

*Fonte:* file 195 L797–L825 esconde os objetos de gelo 4–6 com `HidePerson`; a hide flag deles é 1500, e `HidePerson` ativa a hide flag de um objeto permanentemente (nota de engine em work/notes/guide_errata.md). Os caminhos de Pokémon na liderança definem 1500 explicitamente (L2086, L2207, L2645).

### Gritos de Pokémon trocados

**Alguns gritos de Pokémon não correspondem ao Pokémon.** Você ouve Ursaring para "Zangoose: Zaaaa-go!" e Flygon para "Shiftry" em Island Forest, Spinda para "Butterfree" em Two Island e Poliwhirl para "Manaphy". Cosmético.

*Fonte:* file 55 script 7 (grito de Ursaring, bank 0084#20); file 55 script 12 (grito de Flygon, 0084#61); file 734 script 17 (grito de Spinda, 0440#73); file 965 script 10 (espécie 61 Poliwhirl, 0393#76).

### Desejo de Island Forest

**O desejo de Island Forest desfaz escolhas de romance que outras cenas tratam como definitivas.** Desejar "Quero ficar mais atraente" reabre todos os pares, incluindo o bloqueio de Blue na Victory Road e os bloqueios do canteiro de obras de Vermilion, contanto que você não tenha falado com o velho do Dream World nem enfrentado Will ou Karen lá, e não tenha entrado no sonho em MooMoo Farm sem a leitura de amor "futuro próximo" da vidente. Funciona uma vez. Pode ser uma segunda chance intencional.

*Fonte:* file 55 L3017–L3075 limpa 2141–2145 e 2153–2157, a menos que a flag 2300 esteja ativada (ativada pelo velho na sua primeira conversa, file 898 @59, pelo fim da batalha de Will/Karen, 898 @2325, e pela entrada no sonho em MooMoo Farm quando flag 1619 está limpa, file 251 @1283; limpa apenas por essa entrada quando 1619 está ativada, 251 @872). Qualquer desejo ativa flag 0x892 (2194) em L3094, então funciona uma vez.

### Crystal Onix

**O Crystal Onix está apenas no Nv. 40, e você tem uma só tentativa.** Todo Treinador na ilha dele está no Nv. 62 ou acima, então o nível parece sobra de desenvolvimento. Aconteça o que acontecer na batalha (capturado, nocauteado, fuga ou derrota sua), o Onix some depois. Traga Poké Balls e salve antes.

*Fonte:* file 24 L88 (`WildBattle 2143` = Onix forma 1, nível `0xff28` = 40); flag 2912 (a hide flag do Onix) é ativada antes da batalha (L84), e uma derrota causa white out (L972).

### Manaphy no Nv. 1

**Manaphy é entregue no Nv. 1.** A maioria dos presentes lendários vem no Nv. 80–95 (Jirachi é Nv. 5). Possivelmente intencional ("recém-chocado").

*Fonte:* file 965 L543 `GiveMon 490, 1`. Outros presentes: Regis 90 (file 129), Latias/Latios 80 (file 239), Shaymin/Celebi 90 (file 52), Mew 90 (file 58), Ho-Oh 95 (file 21), Jirachi 5 (file 81 L1259).

### Casal da pichação em Cinnabar

**Perder para o casal da pichação em Cinnabar conta como deixá-los entalhar seus nomes.** Não dá para tentar de novo. Salve antes da batalha. Testado em emulador: após a derrota você acorda no Centro Pokémon, e o casal passa a dizer apenas que seus nomes estão entalhados na rocha.

*Fonte:* flag 1742 é ativada antes da Double Battle (file 812 @3390, trainers 982/983) e limpa apenas na vitória (L3453); uma derrota causa white out (L4661) e o casal então segue o ramo "entalhado" (L1394 → L3216) (D-1420; `emu_harness.py hackbugs --case graffiti`, ambas as ROMs).

### Despedida do mercador de itens Choice

**"Nada, obrigado" no mercador de itens Choice em Saffron mostra um rótulo de menu em vez de sua despedida.** Você vê "As reformas da Liga Pokémon" em vez de "Se tiver interesse, volte na próxima vez!". O mesmo acontece se você cancelar o menu. Cosmético. Testado em emulador.

*Fonte:* file 824 L2989 exibe 521#40 em vez de 521#23 após item de menu 22 (D-1421; `emu_harness.py hackbugs --case merchant`).

## Sevii Islands e Indigo Plateau

[Missões desta página](06-sevii-islands-indigo.md)

### Peregrinação pula Six Island

**Você pode concluir a peregrinação pelas ilhas sem fazer a prova de Six Island.** Isso também pula o roubo do Deoxys. A prova final de Seven Island nunca verifica Six Island; a prova de todas as outras ilhas é verificada.

*Fonte:* o portão da prova final de Seven Island (file 870 L1364) testa `0x40a2 >= 3`, o que é sempre verdadeiro assim que a peregrinação começa (ela exige `0x40a2 >= 19`). Todas as outras ilhas têm verificação própria (0x40b2, 2346, 0x40b3, 0x409e, 2175). Provavelmente deveria ser a var de Six Island 0x40b4 (≥ 3) ou flag 2195.

### TM86 Grass Knot

**TM86 Grass Knot pode ser perdido.** A mulher com Roserade em One Island, sua única fonte, age como se você já tivesse feito a troca caso você tenha pego o Gyarados da Misty (jogadores homens com Bulbasaur) ou concluído as provas antecipadas do Ginásio de Viridian. Ela então apenas explica como Grass Knot funciona e nunca oferece a troca. Nada desfaz isso.

*Fonte:* file 845 script 6 (L331 `CheckFlag 1081` → L1205, msg 12; a troca em L1223–L1318 recolhe item 239 Miracle Seed, entrega item 413 TM86 e ativa 1081). A mesma flag é ativada pelo presente de Gyarados da Misty (file 172 script 28 L2507, exige flag 1289 = inicial Bulbasaur e jogador homem; também L11039) e pelas provas antecipadas do Ginásio de Viridian (file 741 L511). Nada limpa 1081. items.json lista o presente de One Island como única fonte de TM86.

### Preço do Shell Bell em Six Island

**O Shell Bell de Six Island custa $200, não os $5,000 que o menu diz.** A seu favor.

*Fonte:* file 943 L3288 verifica e L3314 cobra $200; menu bank 625#48.

### Derrota para Deoxys

**Perder para Deoxys em Six Island faz perder Deoxys e toda a história do Lucky Meowth God depois dele.** A Fallen Red Star desaparece para sempre no instante em que a batalha pós-jogo contra Deoxys começa. Se você perder, sofre white out, e a alegação do chefe, Jessie, James e Meowth no restaurante de One Island, o Lucky Meowth God e a mudança em Island Forest nunca acontecem. Fugir ou nocautear Deoxys também faz perder Deoxys, mas nesse caso a história continua normalmente. Salve antes de examinar a Red Star, e recarregue se perder (veja [Six Island: Deoxys e o Lucky Meowth God](06-sevii-islands-indigo.md#six-island-deoxys-e-o-deus-meowth-da-sorte-pós-jogo)). Testado em emulador (ROM em chinês e build em inglês): após uma derrota a Red Star desaparece, e o interruptor que traz Jessie, James e Meowth ao restaurante continua desligado.

*Fonte:* file 943 script 11: `HidePerson 4` (L3623) ativa a hide flag 2188 da Red Star antes de `WildBattle 386` (Nv. 95, L5002); `CheckBattleWon` falso (derrota) → L3755 `WhiteOut`, pulando a cena do chefe (L5026–L6407), que contém a única limpeza alcançável da flag 1331 (L6397), a hide flag de Jessie, James e Meowth no restaurante de One Island. 2188 só é limpa pela visita única de Lance em casa (file 842 L2205). Emulador: work/build/harness/guide-review-20261006/ch06/deoxys_{cn,en} (2188 ativada no início da batalha e após o white out, 1331 ainda ativada, Red Star ausente ao retornar).

### Doubles do chefe de Four Island

**Escolher "Doubles" contra o chefe de Four Island faz você enfrentar o time de Gentleman Bernard (como Double Battle) em vez do time do chefe.** "Singles" traz a batalha certa. Escolha Singles se quiser enfrentar o chefe.

*Fonte:* file 861 L1985 → L2429 inicia `TrainerBattle 378, 378` (Bernard) em vez de 845 (o chefe, Tian, usado por Singles em L2496).

### Kecleon de Seven Island

**A cena do Kecleon de Seven Island pede um Alomomola na liderança, mas toca o grito de Noctowl.** Depois que a turista reclama que seus lanches vivem sumindo, o bloqueio invisível só reage se o primeiro Pokémon saudável da sua equipe for um Alomomola. Você então ouve o grito de Noctowl com o nome do seu Alomomola e uma fala "Nooo-tow!". Provavelmente deveria ser Noctowl, mas só um Alomomola funciona, então coloque um na frente. Testado em emulador: com um Alomomola a cena e a batalha de Kecleon acontecem; com um Noctowl nada acontece.

*Fonte:* file 870 script 9 (turista, ativa 2197), script 12 (bloqueador, Seven Island object 16, hide flag 2198) → L1038–L1054 (`GetPartyLeadAlive`, `CompareVarToValue` espécie 594, Alomomola nesta ROM) → L1500, `PlayCry 164` (Noctowl) ×3 com msg 34 "{lead}: Nooo-tow!"; Kecleon `WildBattle 352` em L1703, depois item 42 (Lava Cookie).

### Cena não utilizada dos motoqueiros de One Island

**Uma cena de restaurante não utilizada duplica o pedido dos motoqueiros de One Island.** A que funciona fica no Centro Pokémon de One Island. Inofensivo.

*Fonte:* file 894 script 16 (ativa 2021) não é usado por nenhum objeto, placa ou gatilho no mapa dele (zone 205); a cópia funcional é file 889 script 6 (Centro Pokémon de One Island, object 9, ativa 2021 em L442).

### Envelope vermelho dos motoqueiros e Big Sis

**Aceitar o envelope vermelho dos motoqueiros uma única vez faz Big Sis nunca trocar de lado.** Nas Shipyard Ruins em Three Island, o Chefe oferece um envelope vermelho ($200,000). Se você aceitar, um inspetor da Liga multa você depois em One Island e, após isso, a batalha final de Paxton sempre trata Big Sis como quem não aprendeu a andar de bicicleta: mesmo que você a tenha ensinado, ela luta contra você. Ela já terá saído de casa até lá, então não dá para ensiná-la de novo. Se quiser ela do seu lado, escolha "Vou ensinar você a andar de bicicleta" com Big Sis e recuse o envelope. Isso pode ser intencional como punição por aceitar o suborno, e não um bug. Não confirmado no jogo.

*Fonte:* Big Sis (file 782 script 20, object 19 na casa de Three Island, hide flag 2019): "Vou ensinar você a andar de bicicleta" define var 0x4097 = 5 (L2893); toda escolha real termina em L5861 `SetFlag 2019` + `HidePerson 19`, e nada limpa 2019 depois disso (apenas a escolha anterior "mandar os motoqueiros para Alto Mare", file 826 L983). Suborno: file 879 msg 17 Sim → L1490, $200,000 (4 × `AddMoney 50000`), var 0x4097 = 6 (L1915); os motoqueiros de Shipyard Ruins permanecem (hide flag 1663 só é ativada no fim da sequência, L2420), então a cena pode ser repetida. Coord trigger de One Island (file 845 script 20, 146,160, var 0x4097 == 6) → multa 8 × `SubMoneyImmediate 50000` (L1533–L1575), depois L1612 `SetVar 0x4097, 1`. A verificação de troca em file 879 L1283 (`0x4097 == 5` → L1931, msg 52) então sempre falha. Caso extremo: um jogador que aceita o suborno antes de visitar Big Sis ainda pode definir 5 com ela depois (o inspetor então não dispara). Bate com as Notas de "Shipyard Ruins" do capítulo 06 do guia.

### Azure Flute após o Hall da Fama

**A Azure Flute não pode ser obtida após o Hall da Fama.** A guardiã do santuário de Seven Island sempre diz apenas para mantê-la em segurança. Sem ela, o replay de Ruins of Alph e as Sinjoh Ruins permanecem trancados (veja [Lake of Rage, Blackthorn City e além](#lake-of-rage-blackthorn-city-e-além)). A verificação da guardiã foi testada em emulador: após o relatório no QG da Liga ela diz só para mantê-la em segurança, e um passo antes na história ela a empresta. O fato de o relatório sempre vir antes foi lido dos scripts.

*Fonte:* file 942 script 4 (L104/L110): o ramo "manter em segurança" dispara em `0x40b7 >= 4`, mas o QG da Liga (file 31 L3316) já define 0x40b7 = 4 antes do Hall da Fama, então a oferta pós-jogo em L263, o único lugar que entrega item 536 e define 0x40b7 = 5 (L539), não pode ser alcançada. Tranca file 49 L694 e file 131. A verificação provavelmente deveria ser `>= 5`.

### Verificação de Insígnia do guarda da Victory Road

**O guarda da Victory Road pede oito Insígnias, mas só verifica a Earth Badge.** Com a Earth Badge ele deixa você passar, quantas outras Insígnias você tiver.

*Fonte:* file 763 script 3, L361 `CheckBadge 7` (Earth Badge, entregue em file 741 L2863); a mesma única verificação repete em L2761, L2839, L2917; msg de recusa 22 ("oito ou mais Insígnias").

### Duas revelações de Janine

**Dois funcionários disfarçados podem ambos se revelar como Janine.** Isso só acontece para um jogador homem com Charmander que ficou do lado do ambientalista na Rota 11 e deixou o S.S. Anne afundar: Ruin Maniac Axel e Aroma Lady Wendy na Victory Road ambos fazem a revelação. Inofensivo.

*Fonte:* file 110 script 36: jogadores homens vão para L8952 (Axel, trainer 569) e L9087 (Wendy, trainer 567). Com flag 1287 (inicial Charmander, file 738 L4031) ativada, 1610 limpa (não ficou do lado do cortador de grama, file 197 L2390), 1895 ativada (ficou do lado do ambientalista, file 197 L2640) e 1093 ativada (S.S. Anne afundou, file 157 L2852; também ativada em Rock Tunnel em file 129 L1212), ambos os ramos alcançam a revelação da Janine (L10000 → L10147 e L9177 → L10147, msg 3).

## Liga Pokémon, Mt. Silver e New Bark Town

[Missões desta página](07-league-to-cherrygrove.md)

### Singles de Yellow na sala do Campeão

**O "Singles" da Yellow na sala do Campeão é uma Double Battle.** Quando você chama Yellow à sala do Campeão com "Chamar um Treinador", ambas as opções iniciam a mesma Double Battle. O Singles da Yellow em Mt. Silver está correto. Testado em emulador: "Singles" manda dois Pokémon dela ao mesmo tempo.

*Fonte:* D-1447. File 821 L3742 e L3791: ambas as escolhas do menu iniciam `TrainerBattle 951, 951`. Blue e Gold usam `x, 0` para individuais, e em Mt. Silver (file 107 L6518) o individuais da Yellow usa `951, 0`.

### Luxio e Luxray

**Em chinês, a viajante de Sinnoh chama seu Pokémon de "Luxio" depois que você responde "Luxray".** O quiz e o grito ambos dizem Luxray, então o patch em inglês diz Luxray. Cosmético.

*Fonte:* bank 0536#49 diz 我的这只电光狮 (Luxio); o menu do quiz (file 841 L916–L940; Laboratório do Prof. Elm 2F) aceita índice 2 = 0536#35 雷电狮 (Luxray) em L984 → L2395, e a linha do grito 0536#55 diz Luxray. Corrigido em inglês com aprovação do usuário (D-0764, D-1496, D-1572).

### Fala do tutor de Leech Seed

**O tutor de Leech Seed no Centro Pokémon de Cherrygrove diz que seu Pokémon "já sabe Baton Pass".** A fala foi copiada do tutor de Baton Pass de New Bark Town. Cosmético.

*Fonte:* bank 0544#11 (已经会接力棒了), exibido em file 849 L398 após `MonHasMove … 73` (Leech Seed) em L331.

### Nomes nos treinos da Elite dos Quatro

**Na hack em chinês, as revanches de treino da Elite dos Quatro mostram o nome de outro Treinador.** Nas batalhas de treino do pós-jogo, Agatha ou Lance é quem conversa, mas a batalha usa os dados de outro Treinador, então a batalha abre com "Elite dos Quatro Koga" na sala da Agatha e "Elite dos Quatro Lorin" na sala do Lance, sob as imagens da Agatha e do Lance. A tradução em português nomeia esses dois Treinadores como Agatha e Lance, então você vê os nomes certos. As batalhas da primeira rodada usam os Treinadores certos. Cosmético. Testado em emulador em ambas as versões.

*Fonte:* a sala da Agatha (file 818 L1509) inicia trainer 703, chamado Koga (阿桔); a sala do Lance (file 820 L1479, Doubles L1545) inicia trainer 705, chamado Lorin (梨琳). Doubles da Agatha: L1575 (703 ×2). Fala de introdução da Agatha antes da batalha: 818 L1502. As batalhas da primeira rodada usam 247 Agatha e 246 Lance (D-1442).

### Caixa do Tio Apricorn

**O Tio Apricorn não verifica se você tem a Apricorn Box do Kurt.** Ele admira "essa coisa que você está segurando" e a compra quer você carregue uma ou não. Inofensivo: todo mundo recebe a caixa, e itens-chave não podem ser jogados fora.

*Fonte:* file 225 script 15 (Rota 29): sem `HasItem`; cada uma das três ofertas executa `TakeItem 468` (L3692, L3737, L3782) e depois devolve item 468 junto com o dinheiro.

### Nugget da Rota 26

**O Treinador de Phanpy na Rota 26 entrega TM41 pelo seu Nugget, mas deixa você ficar com o Nugget.** Isso acontece quando você escolhe dar o item a ele; vender para ele funciona normalmente. A seu favor. Testado em emulador: "Pode ficar" entrega TM41 e o Nugget continua na Bag; "Vender" recolhe e paga $30,000.

*Fonte:* file 218: o caminho de dar (L1551) entrega item 368 (TM41) e ativa flag 1111, mas não tem `TakeItem`; o caminho de vender (L1522) recolhe item 92 (D-1404).

### Garoto do Wooper em Cherrygrove e o caçador do trevo

**O garoto do Wooper em Cherrygrove e o caçador de trevos de Five Island compartilham um interruptor.** Falar com o garoto chorando em Cherrygrove City (cuja Poké Ball o Wooper roubou) também remove o caçador de trevos em Five Island, o homem que encontra o trevo de quatro folhas. Se você ainda não fez a cena do trevo em Five Island, ela não pode ser iniciada até a cena de Ruins of Alph em que você promete à Molly procurar o Prof. Hale, o que o traz de volta. Nada é perdido a menos que essa cena de Ruins of Alph nunca aconteça; as Revival Herbs de Mt. Silver (que precisam da cena de Five Island) apenas ficam esperando. Faça a cena do trevo em Five Island antes de falar com o garoto. Efeito colateral: se você forçou a venda em Five Island, o caçador volta após a cena de Ruins of Alph e apenas repete uma fala. Cosmético.

*Fonte:* flag 1973 é a hide flag do caçador (Five Island object 24, file 58 script 15; ativada quando a venda é forçada, L7740) e a flag "falou com o garoto" da missão do Wooper (file 847 L1106, verificada pela Poké Ball em L1133). Limpa pela cena da Molly em Ruins of Alph (file 51 L4289, com 1975/1978). O dono do Turtwig em Mt. Silver que entrega as Revival Herbs aparece pelo caminho "Deixa pra lá" de Five Island (file 58 L4425 limpa sua hide flag 1530) (D-1405).

### Sprite do Deoxys de Marauder

**O Deoxys titular do Executivo Marauder usa uma forma que o jogo não define, então ele aparece em batalha como uma pequena figura distorcida.** Cosmético. Testado em emulador (ROM em chinês e build em inglês). Lido apenas do código do jogo: ele usa os atributos normais de Deoxys.

*Fonte:* D-1498; trainer 865, espaço 1 da equipe, forma 4 (sem entrada na tabela de formas; a busca de atributos recorre ao Deoxys base). Nota de trabalho: work/notes/trainer_runtime_review.md.

## Cherrygrove City a Azalea Town

[Missões desta página](08-cherrygrove-to-azalea.md)

### Escolha do Marill em Union Cave

**Deixar Yamamoto capturar Marill em Union Cave ainda conta como salvá-lo.** Mesmo se você responder Não para "Intervir e impedir que o Marill seja capturado?", a dona e seu Marill reaparecem em Violet City após a cena da Crystal no fim de Ilex Forest, e ela agradece por você ter intervindo. Inofensivo.

*Fonte:* file 56 L785–L989: o caminho do Não define a var da missão 0x40AD = 8 (L969) igual ao caminho do Sim (L2838), apenas sem limpar as flags 1528/1825. A cena da Crystal em Ilex Forest (file 92 L10515 → L10927) limpa 1825 e 1528 sempre que a var já for 8, então Violet City (file 854 L1810) exibe a fala de agradecimento 548#113.

### Azumarill da dona do Marill

**Na hack em chinês, a dona do Marill lamenta "meu Azumarill".** O Pokémon dela é um Marill em todo o resto do jogo. A tradução em inglês diz Marill. A fala só aparece se você nunca tiver encontrado o Marill dela em Union Cave. Cosmético.

*Fonte:* bank 548#114 (玛力露丽), exibido por file 854 L3837 quando a flag 1528 está ativada (ativada pela cena da Crystal em Ilex Forest, file 92 L10528–L10534, quando a var da missão não é 8); 548#113 também erra a grafia (玛丽露). Corrigido em inglês com aprovação do usuário (D-0934, D-1496).

### Aula da Pokémon Academy e Youngster Ward

**Algumas respostas na aula da Pokémon Academy fazem uma derrota para Youngster Ward custar a recompensa.** Suas respostas na aula decidem o presente do professor: a maioria das respostas leva a TM67 Recycle, e apenas um conjunto completo de respostas "seguras" entrega 2 Big Pearls em vez disso. As respostas que levam a TM67 também marcam a aula como concluída, então se você perder para Ward depois, o professor só repete a fala de encerramento e você não ganha nada. Se perder após apenas respostas "seguras", a aula simplesmente recomeça. Os Pokémon de Ward estão no Nv. 4–5, então perder é improvável. Salve antes da aula.

*Fonte:* file 82 (Violet City, casa leste): flag 1858 é ao mesmo tempo "aula concluída" (scripts 6–12 a verificam) e "dar TM67". É ativada pelas respostas 0–2 de Limber (L963), respostas 0–2 de Sylveon (L1119), "Sim, trapaceei o caminho inteiro" (L1275) e respostas 0, 1, 3 de Pokémon iniciante (L1646/L1673/L1700). `TrainerBattle 752` (Youngster Ward) em L1727; uma derrota salta para L1904 `WhiteOut`. Após vitória, L1837: flag ativada → item 394 (TM67), limpa → L1910 item 89 ×2 (Big Pearl).

### Oferendas da Sprout Tower

**Os monges da Sprout Tower recolhem a oferenda mesmo que você não possa pagar.** Quando um monge no térreo pede uma oferenda e você responde Sim, você pode passar mesmo com dinheiro insuficiente, e seu dinheiro cai para $0. Responder Não faz você batalhar contra ele em vez disso. O Ancião no 3F verifica seu dinheiro antes de vender seus sutras. Testado em emulador com o primeiro monge ($3,000): $1,000 → $0, $5,000 → $2,000.

*Fonte:* file 16 L1022, L1110, L1216 usam `SubMoneyImmediate` ($3,000 / $5,000 / $10,000) sem checagem de dinheiro (caminhos do Sim L973/L1053/L1167; Não inicia `TrainerBattle 747` etc.). O 3F (file 18 L2384/L2480) usa `HasEnoughMoneyImmediate 5000`.

### Garota da Potion em Ruins of Alph (não é bug)

**A missão da garota da Potion em Ruins of Alph funciona.** Ela pergunta "Você tem uma Potion que possa me emprestar?", pega uma Potion se você tiver ("Mentiroso. Você nem tem uma Potion." se você responder Sim sem ter) e então fala sobre o rosto dela na estátua. Uma versão anterior desta página dizia que ela pulava o pedido e agradecia por uma Potion que você nunca entregou; isso se baseava em uma cena do Laboratório do Prof. Elm que nunca roda. Testado em emulador (ROM em chinês e build em inglês): ela pediu a Potion, pegou uma e avançou para a etapa da estátua.

*Fonte:* file 37 script 19 (object 1, sem hide flag) pede a Potion enquanto var 0x4079 está em 0–2 (L1271; `HasItem 17` em L1859 → L3312 recolhe e define 3 em @3364, senão msg 52), mostra o agradecimento em 3 (L1308) e a pergunta da estátua em 4 (L1319); a estátua (file 42 L236) exige 3. Kanto define a var apenas como 0/1/2 (files 739 @965, 212 @3120, 115 @5535). O `SetVar 0x4079 3` do laboratório (file 840 @3184/@3314) fica no script 15 do laboratório, que nunca executa (exige var 0x4108 = 8, que nenhum script define; emulador: work/build/harness/bugreports-20261006/miltank/). Emulador: var 0x4079 = 2, script 19 → msgs 50, 53, 54, Potion −1, var → 3 (work/build/harness/guide-review-20261006/known-issues/potion_cn|en/).

### Contador da Igglybuff na Rota 32

**A cena da tempestade da Igglybuff na Rota 32 compartilha um contador de progresso com cenas anteriores da história, sem prejuízo.** Várias cenas da história de Kanto também alteram esse contador, mas todas acontecem antes de você chegar à Rota 32 e o deixam em um valor de "não iniciado", então a cena da tempestade começa normalmente quando você fala com a Enfermeira Joy ou com a Treinadora da Igglybuff.

*Fonte:* var 0x40A6 é definida como 1 por Mt. Moon Square (file 9 L5634), S.S. Anne (files 156 L426, 157 L1512, 162 L459) e Silph Co. (files 795 L2208, 834 L5074/L5215), e como 0 por S.S. Anne B1F (file 162 L1658) e pela tomada de Saffron (file 17 L12045). A missão usa 2–5: a Treinadora da Igglybuff (file 232 L1516–L1562) define 2 a partir de qualquer valor abaixo de 3; Enfermeira Joy (file 233) trata 0, 1 e 5 igualmente antes de sua flag de pedido 1983 ser ativada. A nota anterior dizia "definida como 0 pela Sprout Tower 2F", o que está errado.

### Regra dos quatro Pokémon do Bugsy

**A regra de "no máximo quatro Pokémon" do Bugsy nunca se aplica.** Você pode levar seis. A verificação lê um número temporário que o jogo zera antes de cada conversa, então nunca bate. Testado em emulador: com seis Pokémon ele aceita, inclusive logo após outro script ter definido esse número como 5.

*Fonte:* file 866 script 2 → L367 compara var 0x8005 com 5 e 6 (→ L4470, msg 12), mas nunca carrega a contagem da equipe (sem `GetPartyCount`, ao contrário da revanche em L4541). 0x8005 é uma variável temporária. Observado: ela lê 0 em L367 tanto em uma conversa nova quanto após um script avulso executar `SetVar 0x8005 5` (vars temporárias não sobrevivem entre scripts), e a conversa segue para a checagem de tipo (D-1432, D-1563).

### Fala da revanche do Bugsy

**Depois que você vence uma revanche contra Bugsy, ele diz sua fala de recusa.** Você vê "Nenhum dos seus Pokémon pode ter um tipo forte contra Inseto…" em vez de uma fala de vitória. Cosmético.

*Fonte:* file 866 L4530 e L4590 exibem a mensagem 22 após `TrainerBattle 713` (L4505, Doubles L4565).

### HM01 da Charcoal Kiln

**O aprendiz da Charcoal Kiln recolhe HM01 sem verificar se você o tem.** Ao escolher Sim em "Dar a ele o TM de Cut?", jogadores sem HM01 ainda recebem o Leek, e jogadores com ele perdem seu HM01. Se você ainda precisar de HM01, responda Não. Testado em emulador: com HM01 você recebe o Leek e perde o HM; sem ele você ainda recebe o Leek.

*Fonte:* file 871 L602 (msg 51) → L1428–L1804: todo caminho termina em L1773 (Leek, item 259) e L1796 `TakeItem 420` (HM01) sem verificação `HasItem`; ativa flag 1984.

### Air Cutter ou Solar Blade

**O mestre da Charcoal Kiln elogia Air Cutter, mas ensina Solar Blade.** Em chinês também diz Air Cutter nessa fala; o resto das falas dele diz Solar Blade. Cosmético.

*Fonte:* bank 563#60 (真空斩); o tutor ensina o golpe 669 (Solar Blade; file 871 L1964/L2499), e as mensagens 63–72 dizem Solar Blade (日光刃).

### Derrota para Goh em Union Cave

**Perder para Goh em Union Cave pode repetir a cena da isca.** Se você perder, responder Sim para "Ajudar Goh a mover a rocha?" recomeça a cena da isca do zero, e Não não registra o resultado. Vença a batalha. Não confirmado no jogo.

*Fonte:* file 56: a batalha contra Goh (L3512 `TrainerBattle 755, 0, 1, 0`, sem white out) salta para L4012 em derrota; Sim em L4419 e L4533 salta para L1587 (o início da cena da isca) em vez de L3588 (o final da captura do Goh); o caminho do Não (L4550–L4604) não define nenhuma flag ou var (var 0x40A8 = 2 e flags 762/677 são definidas em outro lugar, em L2367–L2377).

### Cinco Tidal Bells do Kurt

**Kurt entrega cinco Tidal Bells para você.** Provavelmente copiado dos presentes dele de Apricorn Balls. Inofensivo.

*Fonte:* file 60 (Slowpoke Well B1F) L3457–L3469 define item 503 quantidade 0x8005 = 5.

### Encontros da Rota 30 (referência)

**Os encontros de Green e Red na Rota 30 têm a verificação de declaração invertida.** Veja [Ilex Forest e Goldenrod City](#ilex-forest-e-goldenrod-city) para a entrada completa.

*Fonte:* file 228 L761 e L789; detalhes na entrada de Ilex Forest e Goldenrod City.

### HM08 e o quiz do Mr. Pokémon

**Estar com HM08 Rock Climb pula o quiz do Mr. Pokémon para sempre.** O quiz dele (prêmio: Exp. Share) só abre depois que o problema em Dark Cave acaba. Assim que você carrega HM08, que o Hiker de Mt. Mortar entrega pelo Mapa dele (veja [Mt. Mortar: o Hitmontop fujão e o mapa do Montanhista](11-cianwood-mahogany.md#mt-mortar-o-hitmontop-fujão-e-o-mapa-do-hiker--hm08-rock-climb)), ele só dá uma dica sobre Rock Climb. Faça o quiz antes de entregar o Mapa. Outros Exp. Shares podem ser obtidos em Viridian City e na Silph Co. Possivelmente intencional (uma dica de fim de jogo substitui o quiz).

*Fonte:* file 229 script 1: L30 `HasItem 427` (HM08) → L88 (msg 29) antes de qualquer outra verificação; o quiz exige flag 1808 (L51) e entrega item 216 uma vez (flag 2335, L607–L625). A única fonte de HM08 é a troca do Mapa em Mt. Mortar (site/src/data/items.json).

### Passeio da Crystal

**O "Vamos dar um passeio juntos" da Crystal não leva a lugar nenhum.** Mostra uma fala e termina. Crystal não tem cenas nem progresso de encontros, embora você possa se declarar para ela.

*Fonte:* file 851 L966 (menu 96, exibido após flag 1645 ativada e bloqueio da Crystal 2145 limpo) → L1676: uma mensagem (100), depois `End`.

### Brock no Pewter Museum e a Chikorita da Rota 30

**Falar com Brock no Pewter Museum pode fazer a Chikorita da Rota 30 sumir.** Se você falar com ele após a cena do orfanato em Cherrygrove, mas antes da cena da Chikorita na Rota 30, enquanto o quiz dos irmãos dele ainda não tiver terminado, a Chikorita some para sempre. Faça a cena da Rota 30 antes. Testado em emulador: falar com ele ativa o registro que esconde a Chikorita.

*Fonte:* flag 1323 esconde a Chikorita e sua Treinadora (objetos 25/26 da Rota 30) e marca a cena como concluída (file 227 L1026, ativada em L4192). Ela é limpa uma vez por file 851 @492 e ativada por Brock em toda conversa enquanto o quiz dos irmãos dele não estiver concluído (file 753 L683/L3496 → L3506) (D-1424).

### TM de Gyro Ball fica com você

**O garoto do Forretress em Violet City deixa você ficar com o TM de Gyro Ball.** A seu favor. Testado em emulador: depois que você o entrega, TM74 continua na Bag.

*Fonte:* file 854 L535 `HasItem 401` (TM74); a entrega em L3872–L3895 apenas ativa a flag 1850; o arquivo não tem `TakeItem 401` (D-1425).

### Regras de tipo do Falkner, do Bugsy e do cospe-fogo

**As regras de tipo do Falkner, do Bugsy e do cospe-fogo da Rota 32 deixam passar Pokémon que não deveriam, e o Falkner recusa alguns que deveria aceitar.** As verificações deles são listas de Pokémon proibidos que param na Pokédex de Sinnoh, então muitos Pokémon posteriores passam (por exemplo Yungoos ou Gumshoos com o Falkner). Falkner recusa Rotom mesmo na forma Voador (Fan Rotom). Bugsy deixa entrar Hippowdon. O cospe-fogo deixa entrar Carnivine e Magnezone.

*Fonte:* Falkner (file 856 L971–L14807, 692 espécies; 226 espécies posteriores não-Voador passam); cospe-fogo (file 232 script 13, 457 espécies até #493: toda espécie não-Fogo exceto Carnivine e Magnezone, nada depois); Bugsy (file 866, 203 espécies: Hippowdon e 55 espécies posteriores Fogo/Voador/Pedra passam) (D-1426). Recontado contra site/src/data/species.json.

## Ilex Forest e Goldenrod City

[Missões desta página](09-ilex-goldenrod.md)

### Sitrus Berries do Celebi

**O tratamento do Celebi nunca verifica nem recolhe as 10 Sitrus Berries que o guarda pede.** Apenas as 10 Fresh Water são verificadas, e nada é recolhido. A seu favor.

*Fonte:* file 52 L2885 e L3574 são ambos `HasItem 30 ×10` (Fresh Water); bank 81#13, #107 pedem Sitrus Berries (大树果); file 52 não tem `TakeItem`.

### Koume, Sakura e a caça aos insetos

**Falar com Koume, Sakura ou o guarda de fogo durante a caça aos insetos de Ilex Forest pode quebrar a caça.** Eles compartilham os contadores de progresso dos insetos, então um inseto pode ficar capturável sem Honey, ou a verificação de "tudo concluído" do Bugsy pode nunca passar. Os pedidos deles são para depois da caça, mas eles já estão por lá durante ela. Termine a caça aos insetos antes de falar com eles. Não confirmado no jogo.

*Fonte:* file 92: o estado de Kricketune (var 0x409A) também é a var da missão de Koume (Koume, Ilex Forest script 19, verifica 2/3/4); Sakura na guarita norte (file 869 L120–L198) a define como 3 ou 4. O estado de Burmy (var 0x409B) também é a var do guarda do Houndour (script 31, L4155 define 2). Ambos ficam visíveis durante a caça (a hide flag 2033 de Koume/Sakura só é ativada em L8232). O fim da caça (L5669–L5737) redefine 0x409A/0x409B para 1, o valor inicial das missões. Flags 2101/2102.

### Noah e Flo

**Fisherman Noah e Ace Trainer Flo em Ilex Forest contam como um só Treinador.** Derrote um e o outro só diz a fala de pós-batalha. Você perde o prêmio em dinheiro de uma batalha.

*Fonte:* file 92 scripts 24 (trainer 100, Noah) e 26 (trainer 119, Flo) ambos verificam e ativam a flag 1460 (L1229/L1279, L1314/L1364).

### Preço do Irmão Cabeleireiro

**O Irmão Cabeleireiro mais novo exige $500, mas cobra $300.** No jogo americano ele verifica e cobra $300; a hack aumentou só a verificação. **Corrigido em rc8:** $300 já bastam. Na rc7 e anteriores, tenha $500 com você.

*Fonte:* file 94 L2806 (`HasEnoughMoneyImmediate 500`) / L2912 (`SubMoneyImmediate 300`).

### Fala do armazém do atendente de Goldenrod

**A fala sobre "negócios secretos no armazém" do atendente de Goldenrod nunca pode ser vista.** Depois do caso da foto ele sempre diz "Ao norte de Azalea, a Mary é a mais bonita!". Apenas texto de ambientação.

*Fonte:* file 882 L2238–L2277: as três verificações em var 0x4098 (≠ 0, ≠ 1, ≠ 2 → L15727, msg 99) excluem todos os valores, então 573#93 é inalcançável.

### Capanga da Radio Tower e o velho

**Um ramo esquecido em uma conversa da tomada da Radio Tower não pode ser alcançado.** Em Goldenrod City durante a tomada, um capanga da Equipe Rocket está intimidando um velho na barricada dele. Se você respondesse Sim para "Dar uma lição nesse capanga da Equipe Rocket?" estando parado entre os dois, o jogo iniciaria a aula de Lemonade do tutor de Extreme Speed em vez da batalha. Não dá para ficar ali: uma barricada ocupa aquele espaço, então você sempre fala com eles de outro lado. Inofensivo.

*Fonte:* file 882 script 38 (capanga object 36 em 369,355 e velho object 39 em 369,357, hide flag 441): L1659 → L2572 `GetPlayerCoords`; em Y do jogador = 356 salta para L2193, a checagem de Lemonade do tutor de Extreme Speed (`HasItem 32`). Os objetos de barricada 37 (368,356) e 38 (369,356) compartilham a hide flag 441, então todo quadro de onde é possível falar com o capanga ou o velho tem Y = 354, 355, 357 ou 358. Versões anteriores citavam apenas o objeto 37 e deixavam isso sem confirmação. Lido dos dados de evento, não testado no jogo.

### Botão B no quiz da rádio

**Apertar B no quiz da rádio no 1F da Radio Tower não é um atalho (não é bug).** Uma nota anterior dizia que B contava como resposta certa. Testado em emulador: B escolhe a última opção da pergunta, como se você tivesse tocado nela. Por acaso isso está certo na primeira pergunta (4 canais), mas errado na segunda, então apertar B em todas as perguntas reprova no quiz. Responda normalmente.

*Fonte:* file 29 script 3: os cinco menus (L327, L419, L511, L603, L695) são `MenuInit [1, 1, 0, 1, 0x800C]`; cada um testa apenas os três índices errados (L375–L407, L467–L499, L559–L591, L651–L683, L743–L775) e prossegue nos demais casos. Observado (`emu_harness.py guide0813 --case radio_quiz`): com B o valor lido em L375 e L467 é 3 (o último botão), não 0xFFFE, então a pergunta 2 salta para a cópia de resposta errada (L2310) e o quiz termina com msg 125. D-1479, D-1561.

### Fala de loteria da Buena

**Após uma senha certa que não rende prêmio, a cena da Buena termina com a fala da atendente da loteria.** Você vê "O número sorteado é [seu nome]! Ele bate com o ID No. de algum dos seus Pokémon? Vamos conferir!", e então a Buena volta andando. No jogo americano ela diz "Sintonize meu programa amanhã de novo!" aqui. Seu ponto ainda é salvo. Cosmético. Testado em emulador: a cena exibe o "Você ganhou um ponto!" da Buena e depois a fala da loteria.

*Fonte:* file 29 L5656 (alcançado de L4574, L4890, L5204, L5396, L5506 quando var 0x413A não é um total de prêmio) exibe bank 0063#32, a fala de loteria da Felicity; o buffer 0 guarda por último o nome do jogador (L3859). Radio Tower 2F original (file 30 L1384) exibe msg 32 do próprio banco, o "Sintonize meu programa amanhã de novo!" da Buena; a hack moveu o script para o arquivo do 1F e mudou apenas o caminho de prêmio para msg 87 (L5675). D-1478.

### Falas do dono da Loja de Bicicletas

**As falas do dono da Loja de Bicicletas não batem com o que ele verifica.** Ele agradece por você ter derrotado os motoqueiros e diz "Você já tem uma Bicicleta", mas só verifica se você já tem o Pass. Inofensivo.

*Fonte:* file 887 script 1: L18 `HasItem 480` (Pass) é a única verificação; msgs 0 e 1 então entregam o item 480.

### Double Battle da Loja de Departamentos com um Pokémon

**Corrigido em rc8: defender o homem cego no 6F da Loja de Departamentos com menos de dois Pokémon não trava mais o jogo; a Double Battle vira uma Single Battle.** Na rc7 e anteriores ela travava o jogo. A Double Battle dos compradores começa sem verificar o tamanho da sua equipe. Com um Pokémon, um segundo Pokémon quebrado ("nnnnnnr", Nv. 2) aparece ao lado do seu, e o jogo trava assim que você escolhe FIGHT. Nessas versões, tenha pelo menos dois Pokémon antes de responder Sim. Testado em emulador (ROM em chinês e build em inglês); com uma equipe cheia a mesma batalha ocorre normalmente.

*Fonte:* file 901 script 11, L3087 `TrainerBattle 777, 778, 0, 0` (sem `GetPartyCount` antes). Observado (`emu_harness.py guide0813 --case white_flute`): equipe reduzida a um como o jogo deixa após um depósito (contagem 1, os outros espaços limpos); ambas as equipes dos compradores são montadas, o menu de batalha aparece, tocar em FIGHT deixa a tela inferior em branco e a CPU em loop em 0x01FF8030; o controle com seis Pokémon conclui o turno (D-1559).

### Preço da vidente

**A leitura do Pokémon ideal pela vidente exige $300 na checagem, mas cobra $10,000.** Com $300–$9,999 você ainda recebe o item, e seu dinheiro cai para $0. **Corrigido em rc8:** ela agora recusa se você tiver menos de $10,000. Na rc7 e anteriores, tenha $10,000 antes de pedir. Testado em emulador: $5,000 → $0 com o item; $20,000 → $10,000. Se você pedir uma leitura de amor sem ter $10,000, ela recusa e o menu tátil na tela inferior fica escondido; você ainda pode andar e apertar X para abrir o menu. Cosmético.

*Fonte:* file 895 L228 `HasEnoughMoneyImmediate 300`; `SubMoneyImmediate 10000` em L313/L537/L589. Leitura de amor: L323 → L484 sem `TouchscreenMenuShow` (D-1546).

### Encontros de Green e Red na Rota 30

**Declarar-se para qualquer pessoa fecha os encontros de Green e Red na Rota 30.** É o oposto dos encontros de todos os outros pares, que exigem uma declaração. Além disso, o ramo de jogador homem verifica a flag errada, então o bloqueio próprio da Green nunca é verificado: um jogador homem que nunca se declarou recebe os encontros da Green não importa quem ele tenha escolhido no Dream World.

*Fonte:* file 228 L761: `CheckFlag 1645` → `GoToIf [1]` manda você para a conversa simples "Como você tem passado?" quando você **se declarou**, o oposto de todos os outros scripts de encontro (739 L2301, 859 L719, 851 L930, 758 L3645, 216 L2786). Para jogadores homens L789 verifica a flag 106 (pegou um inicial, sempre ativada) onde o ramo feminino verifica o bloqueio de Red 2154, então o bloqueio de Green 2141 nunca é verificado.

### Jogadoras e a declaração ao Red

**Uma jogadora nunca consegue se declarar para Red após o Dream World.** A declaração de Red verifica o bloqueio da Green em vez do bloqueio do Red, e toda escolha no Dream World que uma jogadora pode fazer bloqueia Green, inclusive escolher Red.

*Fonte:* file 109 script 21 (Victory Road 2F object 15) L2369 verifica apenas a flag 2141 para ambos os gêneros; nada no file 109 verifica o bloqueio de Red 2154. Toda escolha feminina ativa 2141 (file 898 L2392–L2632, incluindo "Red" em L2443–L2475, o único bloco que deixa 2154 limpa).

### Leituras de amor e declarações

**Qualquer leitura de amor concluída conta para as declarações, mesmo "Só amigos é melhor" ou respostas erradas.** Isso só importa para pares reabertos após o Dream World.

*Fonte:* file 895 L430/L989/L1497 ativam a flag 1618 para toda leitura concluída; as declarações (files 109, 110, 758, 923) verificam apenas 1618, não a flag de "futuro próximo" 1619 (ativada só em L993; lida por file 895 L601 e pela MooMoo Farm, file 251 L861).

### Sala de parceiros da Battle Tower (referência)

**As cenas da sala de parceiros da Battle Tower que reabririam Yellow e Misty não podem ser alcançadas.** Veja [Battle Frontier, Cianwood City e Mahogany Town](#battle-frontier-cianwood-city-e-mahogany-town) para a entrada completa.

*Fonte:* file 75 L1521, L1658; file 249 L4250–L4254; detalhes na entrada de Battle Frontier, Cianwood City e Mahogany Town.

### Batalhas no Dream World antes do velho

**Se você enfrentar Will ou Karen no Dream World antes de falar com o velho, perde a escolha de par.** Ele desaparece após qualquer uma das batalhas, e sair pela estátua quebrada então bloqueia todos os pares. Fale com o velho primeiro. Provavelmente intencional, mas fácil de perder.

*Fonte:* file 898: ambos os finais de batalha (L1261 Will, L1757 Karen) vão para L2307, que ativa a flag 2300 (hide flag do velho; ele é object 0, script 2). A estátua (object 3, script 6, com a Lunar Wing → L1763) salta para L2337 e bloqueia 2141–2145 e 2153–2157 a menos que a escolha do velho tenha ativado 2302 (L1808).

### Rocky Helmet e a caça aos insetos

**Pegar o Rocky Helmet em Ilex Forest antes de terminar a caça aos insetos estraga a caça.** O homem do Helmet está ligado ao Ariados da caça. Se você pegar o Helmet primeiro, a rocha do Ariados não faz nada e a caça conta o Ariados sem creditar você. A caça ainda pode ser concluída, mas você consegue lidar com no máximo dois insetos pessoalmente, então perde o prêmio máximo. Se você encontrar o Ariados primeiro, ele não entrega o Helmet até a caça terminar. Um Helmet pego no meio da caça significa que dá para conseguir um segundo depois. Termine a caça aos insetos primeiro. A parte do homem do Helmet foi testada em emulador (o presente dele ativa o registro do Ariados); a caça em si não foi jogada do início ao fim.

*Fonte:* file 92 script 20 verifica e ativa a flag 2104 (@985/@1056, entrega item 324), a flag de "concluído" do Ariados: o ponto do Honey ignora você quando ela está ativada (L1927 → L4344) sem somar à sua contagem, mas toda verificação de fim da caça (L4490, L4608, L9322, L9722) exige apenas 2104, e a rocha do Skorupi também resolve um Ariados ainda escondido (L9976–L10004), então a caça termina com no máximo dois insetos creditados (sem prêmio máximo, PP Max + Heart Scale). 2104 é limpa no fim da caça (L5709) (D-1412).

### Missão do Purugly e a caça aos insetos

**Sair de Ilex Forest no meio da caça pode embaralhar a missão do Purugly em Goldenrod.** A cena da Equipe Rocket pode começar assim que você entra na casa da garota, pular a escolha da clínica ou contar como "ficou com o Purugly", e concluir a caça aos insetos depois apaga seu progresso com o Purugly. Termine a caça aos insetos primeiro. Não confirmado no jogo.

*Fonte:* var 0x409D é ao mesmo tempo o estado do Ariados (file 92, valores 1–5) e o estado da missão do Purugly (file 897, valores 2–6); o fim da caça a redefine para 1 (file 92 L5737) (D-1413).

### Prêmio do Sorteio Diário de sexta-feira

**O prêmio do Sorteio Diário de sexta-feira não é o anunciado.** A atendente anuncia uma Cherish Ball, mas o 1º prêmio é um Old Gateau. Em chinês também diz Cherish Ball.

*Fonte:* file 901 L1946 (1º prêmio) → cadeia dos dias da semana L2792 → L4034 entrega item 54 (Old Gateau) às sextas-feiras; bank 589#42 (D-1414).

### Opção de 500 fichas no Game Corner

**Com o preço aumentado no Game Corner, "500 coins for $50000" entrega apenas 50 fichas.** **Corrigido em rc8:** a opção entrega 500 fichas. Na rc7 e anteriores, escolha "50 coins for $5000" em vez disso, quantas vezes precisar. Testado: $60,000 → $10,000 por 50 fichas; a opção de $5,000 entrega as mesmas 50 fichas.

*Fonte:* file 903 L6374–L6455 (menu 94/95) → L7575: `HasEnoughMoneyImmediate 50000`, `SubMoneyImmediate 50000`, `GiveCoins 50` (L7596–L7623) (D-1415).

### "Rest in my room" da Cynthia

**O "Rest in my room" da Cynthia pede uma Snow Mail, mas tentaria recolher uma Bubble Mail.** Em casa em Pallet Town, Cynthia só adiciona "Rest in my room" ao menu dela se você estiver carregando uma Snow Mail, mas escolher a opção tenta recolher uma Bubble Mail em vez disso. Na prática a opção nunca aparece: ela exige a etapa da mudança, que nenhum jogador consegue concluir, e nenhuma das duas Mails pode ser obtida em lugar nenhum do jogo (veja [Pallet Town a Pewter City](#pallet-town-a-pewter-city), que também lista as outras incompatibilidades de Mail). No mesmo menu, "I'm busy" mostra a fala de despedida da Misty em vez da fala da Cynthia. Inofensivo.

*Fonte:* file 842 script 15 (1F, Cynthia object 8, hide flag 422): L1064 exige var 0x40B5 ≥ 7 → L7063 `HasItem 144` (Snow Mail) → menu 537#197 "Rest in my room" → L7154 → L8417 `TakeItem 139` (Bubble Mail; resultado não verificado) → warp para 2F, 0x40B5 = 8 (L8473). "I'm busy" (L7161) exibe 537#212 (Misty) em vez de #218. 0x40B5 = 7 só é definida no file 843 (2F), cujo script do PC (script 1, L41 → L363) termina em L4292 para todo jogador com um inicial (flag 106) enquanto a var está em 6, o valor deixado pela visita da Mãe (file 736 script 4). Itens 139/144 não têm fonte (site/src/data/items.json; D-1398).

### Fotógrafo da Rota 34

**O fotógrafo nunca aparece na Rota 34.** A visita dele lá verifica uma Insígnia que não existe, então ele fica sempre escondido e você não consegue tirar a foto dele nessa rota. Cosmético. Testado em emulador (quarta e quinta-feira, todas as 16 Insígnias). Lido apenas do script: uma fala da Rota 30 nunca aparece pelo mesmo motivo.

*Fonte:* D-1334; file 237 @4691 `CheckBadge 18` (sempre falso) → L6244 ativa a hide flag 638 do fotógrafo; Rota 30: file 227 @789 `CheckBadge 16`.

### Travamento ao entrar em Goldenrod City

**Entrar em Goldenrod City pode travar o jogo se tanto os moradores quanto a multidão da tomada da Equipe Rocket estiverem ligados ao mesmo tempo.** A cidade passa a precisar de mais gráficos de personagens do que o jogo tem espaço para carregar. Normalmente a história troca um grupo pelo outro, mas algumas cenas (a primeira entrada no Hall da Fama, o deck da Radio Tower e o 1F) alternam apenas um deles, e ainda não se sabe qual ordem real na história deixa ambos ligados. Mantenha um save de antes de entrar em Goldenrod. Testado em emulador (ROM em chinês e build em inglês) com ambos os grupos ligados.

*Fonte:* D-1547; hide flags 439 (moradores) e 441 (multidão da tomada): 33 gráficos de overworld para 32 espaços. Mudanças de flag única: file 822 @2482, file 34 @1195, file 29 @3194/@3407.

### Placa do Goldenrod Flower Shop

**A placa ao lado do Goldenrod Flower Shop o chama de Loja Pokémon.** A loja lá dentro continua sendo o Flower Shop (Berry Pots e outros artigos). A placa em chinês diz a mesma coisa; a em inglês mantém isso. Cosmético.

*Fonte:* D-1475. File 882 script 30 (evento bg em ≈373,333, `TrainerTips 46`, bank 0573#46 友好商店); a porta do Flower Shop fica em ≈371,332. Observado em emulador (`emu_harness.py vqueue --case sign`): a placa lê 0573#46 e fica sob o toldo do Flower Shop.

## Radio Tower, Ecruteak City e Olivine City

[Missões desta página](10-ecruteak-olivine.md)

### Pokéathlon Dome e a árvore da Rota 36 (não é bug)

**Visitar o Pokéathlon Dome não afeta a árvore da Rota 36.** Uma versão anterior desta página alertava que uma primeira visita ao Dome entre a Plain Badge e a cena da árvore estranha faria Crystal desaparecer da árvore e bloquearia a estrada para Ecruteak City. A cutscene da primeira visita ao Dome do jogo original nunca roda nesta hack, então nada no Dome mexe com a Crystal. Testado em emulador (ROM em chinês e build em inglês): entrar caminhando a partir da entrada do Dome após a Plain Badge não disparou cena alguma, e o grupo da Crystal continuou ligado.

*Fonte:* flag 551 esconde Crystal, Gold, Bayleef e Quilava na árvore (file 243 objects 3, 11–13; ativada em novo jogo, file 149 L178; limpa pela Plain Badge, file 883 L621; ativada pela cena da árvore, file 243 L1179). A cena original de primeira visita ao Dome 1F (file 123 script 1 → L981/L1046, que limpa e reativa 551) era iniciada por um coord trigger em ≈23,10; os eventos do Dome na hack (events 252, zone 281) não têm coord triggers, e o cabeçalho de script do mapa (file 384) só roda script 24 ao carregar (`SetFlag 2515`). A ROM americana tem o gatilho. Emulador: flags 551/463 limpas, var 0x40E2 = 0, caminhado da entrada (≈23,22) até ≈23,10: apenas script 24 rodou, sem mensagem, 551 ainda limpa (work/build/harness/guide-review-20261006/known-issues/dome_cn|en/).

### Contador da missão do amor de filhote

**A missão do amor de filhote compartilha um contador de progresso com a história do Ginásio de Goldenrod, provavelmente sem prejuízo.** A história do Ginásio sempre termina antes de a missão poder começar.

*Fonte:* var 0x408D: a missão usa valores 5–9 (files 245 L778/L1076 e 25 L2510/L4192/L5289), a cadeia do Ginásio 1–4 (files 32 L2650, 883 L673/L1012/L1846, 888, 890). A mãe fica na guarita do National Park na Rota 36 (file 245, zone 104), que você só alcança depois que a Plain Badge (define a var como 4) abre as Rotas 35 e 36.

### Carta do Pidgey da Rota 35

**Ler a carta do Pidgey da Rota 35 não faz a Enfermeira Joy de Viridian City entregar seu presente de novo.** Os dois compartilham um interruptor, mas sem prejuízo: aquela Enfermeira Joy já foi embora até lá e nada a traz de volta.

*Fonte:* flag 1061 é limpa por file 240 L4099 (Pidgey), verificada por file 925 L648 (quem escreveu) e file 742 L238–L279 (Enfermeira Joy do Centro Pokémon de Viridian, object 8, 2 Paralyze Heals); file 883 L613 (Plain Badge) a ativa. O objeto dela fica escondido pela flag 1244 (ativada em file 738 L1655 e file 212 L1935, nunca limpa). A carta não pode ser lida antes da Plain Badge.

### Prof. Birch e o Sudowoodo desmascarado

**O Sudowoodo desmascarado já fica na Rota 36 antes da cena da árvore estranha, e a lembrança de Birch sobre o resgate passa a seguir o Sudowoodo.** Todo jogador encontra o Sudowoodo perto da guarita do National Park assim que chega àquela parte da Rota 36, antes da cena da árvore estranha, quer tenha salvado o Prof. Birch na Rota 12 ou não. Depois da Plain Badge, Birch na casa do avaliador de amizade em Goldenrod não "se lembra" mais de ter sido resgatado, mesmo que você o tenha salvado. Concluir a história do Sudowoodo da Rota 36 o faz "se lembrar" de novo, mesmo que você nunca o tenha salvado. Cosmético.

*Fonte:* flag 111 é a hide flag do Sudowoodo desmascarado (file 243 object 20) e "salvou Prof. Birch" (ativada em file 199 L2249; lida em file 888 L272). A Plain Badge a limpa (file 883 L617), e o fim da história do Sudowoodo na Rota 36 a ativa de novo (file 243 L3814); nenhum outro script mexe nela. O Sudowoodo (≈392,235) fica a oeste da árvore estranha (object 4, ≈415,246), na parte da Rota 36 acessada pela guarita do National Park, que abre só após a Plain Badge, então 111 já está limpa para todo mundo quando você chega lá. O texto antigo dizia que apenas quem não salvou Birch o vê cedo.

### Desafio de Will e Karen no National Park

**Will e Karen podem pular o desafio do National Park se você tiver feito certas outras cenas antes.** A cena de Gold no Game Corner e a aposta da pedra bruta em uma Casa dos Ilhéus contam como derrotá-los, e ele então só diz "Vencer a gente faz você se achar mesmo, né?". Também funciona no sentido inverso: derrotar Will e Karen pula a cena de Gold no Game Corner. A Plain Badge e a cena do Silver na Rota 37 reiniciam tudo isso, então apenas cenas no meio desse intervalo contam. Cosmético. Não confirmado no jogo.

*Fonte:* flag 1604 é ativada por file 25 L2668 (Will e Karen derrotados), file 903 L3184 (cena de Gold no Game Corner, que por sua vez é pulada quando 1604 está ativada, L2003) e file 737 L3404 (Casa dos Ilhéus, zone 507); lida em file 25 L478/L796 (→ L2585, msg 123), file 737 L442 e file 58 L2051 (apenas verificação, não ativação). Limpa pela Plain Badge (file 883 L649) e pela cena da Rota 37 (file 246 L331).

### Mensagem da ribbon do Arthur

**Corrigido em rc8: o presente de ribbon do Arthur na Rota 36 (e o dos outros seis irmãos dos dias da semana) agora termina normalmente.** Na rc7 e anteriores, a mensagem ficava presa na tela. Isso acontecia com todos os sete irmãos dos dias da semana. Arthur entrega sua ribbon às quintas-feiras depois que você conhece os sete. O seu primeiro Pokémon da equipe recebe a ribbon, mas a cena para logo após a mensagem de "colocou a ribbon", que permanece na tela. O jogo não trava: você ainda consegue andar, e apertar X abre o menu (que limpa a mensagem) e permite salvar. Versões anteriores desta página chamavam isso de travamento; testado em emulador, não é um travamento.

*Fonte:* file 243 script 2 (dia da semana 4, var 0x4094 = 7) → L1617 → L2301–L2334: `GiveRibbon` 62, `PlayFanfare [20]`, depois opcode 2009 em @2334, que o interpretador (RunScriptContext 0x0203F474) rejeita por ser ≥ 843 comandos e interrompe o script (D-1331; work/notes/softlock_audit.md). Observado para todos os sete irmãos em ambas as ROMs (`emu_harness.py guide0813 --case ribbon`): o byte de ribbon do líder muda, o script morre no opcode inválido, a janela permanece aberta, o jogador anda, X abre o menu e SALVAR pergunta se quer salvar; o presente diário normal (var 0x4094 = 6) termina sem problemas. O restante do final original (`WaitFanfare`, o `SetFlag` do dia, `CloseMsg`, `ReleaseAll`) nunca executa (D-1558).

### Tamanho do desafio pós-jogo do Morty

**O desafio pós-jogo do Morty pede três Pokémon, mas exige seis.** Se você voltar após o Hall da Fama final sem a Fog Badge, Morty pede um 3 contra 3 e depois diz "Por favor, use pelo menos seis Pokémon". A batalha ainda é uma Double Battle 6 contra 6. Leve seis Pokémon.

*Fonte:* file 918 L500 → L1055: 605#79 (3 contra 3), depois a verificação da história principal exibe 605#20. Trainer 31 ×2.

### Pokémon Nv. 1 do Morty

**O time do Ginásio do Morty tem três Pokémon no Nv. 1.** Os dados da equipe dele têm Gengar, Dusclops e Mismagius no Nv. 80, além de Mimikyu, Dhelmise e Sinistcha no Nv. 1, seis Pokémon ao todo. A batalha usa mesmo esse time: testado em emulador, o lado dele tem Gengar, Dusclops e Mismagius no Nv. 80 e Mimikyu, Dhelmise e Sinistcha no Nv. 1, então metade do lado dele desmaia quase na hora.

*Fonte:* dados de equipe do trainer 31 (Morty), party count 6 (site/src/data/trainers.json, exportado da ROM); usado pela batalha do Ginásio `TrainerBattle 31, 31` em file 918 (D-1440).

### Regra de Fantasma do Morty

**A regra "fraco contra Fantasma" do Morty recusa alguns Pokémon que não deveria e deixa outros entrarem.** Ela recusa Exeggutor e Rotom, que são Psíquico ou Fantasma nesta hack. Deixa entrar Stunfisk, Yungoos e Gumshoos, que não são. (Golduck e Noctowl são Psíquico nesta hack, então estão certos.)

*Fonte:* file 918 L1140–L13661 é uma lista fixa de 660 espécies banidas, não uma verificação de tipo (todas saltam para L14645). Recusados: Exeggutor (103), Rotom (479), além de Meloetta (648, obtida apenas no encontro do calendário de 14 de julho). A lista é incompleta após #493.

### Charada da lanterna 2 (não é bug)

**A resposta da charada da lanterna 2 está certa.** Isso não é bug. A pista "Cabeça redonda, mãos redondas, corpo redondo também, olhos redondos, e antenas apontando para fora" combina com Ledyba, No. 165, então a resposta é 5.

*Fonte:* file 916 L6188 (bank 603#126); índice de menu 4 ("5") é a única opção que não salta para a cadeia de falha (L7067). Ledyba é #165. Versões anteriores desta página a listavam como não confirmada.

### Dúzia de Moomoo Milk

**O fazendeiro da MooMoo Farm promete uma dúzia de Moomoo Milk, mas entrega uma.** Em chinês também diz "uma dúzia". Cosmético.

*Fonte:* bank 391#15 (一打哞哞牛奶); file 251 L1370 exibe msg 15, depois L1375–L1387 entrega item 33 (Moomoo Milk) ×1 via `CallStd 2033`, flag 2301.

### Regra de Defesa da Jasmine

**A regra de Defesa da Jasmine recusa Aegislash e deixa vários Pokémon fracos entrarem.** A regra dela exige três Pokémon com Defesa base de 130 ou mais. Aegislash é recusado embora Doublade seja permitido; Stunfisk, Yungoos e Gumshoos entram. Mesma lacuna da lista do Morty.

*Fonte:* file 909 L839–L14918 é uma lista de 742 espécies banidas (→ L15137), correta de #1–#493 mas irregular depois: Aegislash (#681, Def base 140) recusado; Stunfisk, Yungoos e Gumshoos (Def 30–84) passam entre os Pokémon que você pode obter. Texto da regra 607#30.

### Fala cortada do TM da Jasmine

**A fala "E este TM também..." da Jasmine é cortada e nenhum TM é entregue no Ginásio.** TM91 Flash Cannon vem depois, no Farol, após você levar a Secret Potion. Provavelmente intencional (a emergência no Farol a interrompe), mas parece ter sido perdido.

*Fonte:* file 909 L14988 (msg 3), depois L15154 ("Senhorita Jasmine! Problemas!!!"); o TM (item 418) é entregue em file 66 L3606.

### Machine Part não utilizada no porto de Olivine

**Uma cena não utilizada de Machine Part no porto de Olivine não pode ser alcançada.** A Machine Part do Café é a que funciona. Inofensivo.

*Fonte:* file 152 script 6 entrega uma Machine Part (item 481), ativa flag 458 e esconde object 3, mas zone 240 tem apenas objects 0–2 e nada o executa. A cópia do Café fica em file 915 L1968–L1986.

### Registro do Machoke do Café reiniciado

**Duas cenas da história reiniciam o registro de você ter alimentado o Machoke do Café, sem prejuízo.** Ambas acontecem antes de você poder chegar ao Café.

*Fonte:* flag 458 é limpa por file 246 L303 (cena da Rota 37) e file 23 L3547 (cena da Burned Tower), e ativada por file 915 L1986 (Machine Part do Café) e file 152 L222 (cópia não utilizada).

### Personagem de teste da guarita da Rota 38

**Um personagem de teste esquecido poderia quebrar a história dos Motoqueiros de Alto Mare se algum dia aparecesse.** Ele fica escondido na guarita da Rota 38 para Ecruteak City e oferece "Mandá-los para Alto Mare" ou "Mantê-los em Kanto". Ele deve continuar escondido. Inofensivo em uma partida normal.

*Fonte:* file 248 script 4 (guarita da Rota 38 para Ecruteak object 2, hide flag 1366) reescreve flags 2013–2023, 1109, 1663, 1673, 1580 e var 0x4097 (L145–L208, menu 248 msgs 3–5; veja [Saffron City a Cinnabar Island](05-saffron-cinnabar.md) e [Sevii Islands e Indigo Plateau](06-sevii-islands-indigo.md)).

### Registro de Will e Karen, falso capanga e Chimchar

**Recusar Will e Karen, derrotar o falso capanga da Rota 39 e pegar o Chimchar do Prof. Rowan ficam todos salvos como uma coisa só.** Em uma partida normal isso não causa efeito: Rowan vai embora após a Plain Badge, e a Rota 39 só pode ser alcançada após a cena de Silver na Rota 37, que remove Will e Karen. Não confirmado no jogo.

*Fonte:* flag 1620 é ativada por file 25 L2654/L2763/L5333 (Não para Will e Karen; scripts 7/8 então saltam para a fala "preciso de provas"), file 249 L776/L2122 (falso capanga) e file 890 L2175 (Chimchar; script 10 a verifica em L343), e limpa pela Plain Badge (file 883 L653) e pela cena da Rota 37 (file 246 L327) (D-1431).

### Menu de Leppa Berry de Olivine

**O menu de Leppa Berry do vendedor de Olivine nunca aparece.** Ele sempre vende Weakness Policies.

*Fonte:* file 907 L2237 salta para o ramo da Leppa Berry (L3165) apenas enquanto flag 106 (pegou um inicial) está limpa; 106 é ativada quando você recebe seu inicial (file 738 L3946/L4080, file 840 L238) e nunca limpa (D-1418).

### Ordem de falha nas charadas da lanterna

**Uma resposta errada na 4ª ou 5ª charada da lanterna faz o Vovô perguntar as charadas 2–5 de novo antes de dizer que você falhou.** Cosmético.

*Fonte:* file 916 L6631–L6715 e L6809–L6893 saltam para L6935, a charada 2 da cadeia de falha, em vez da charada 5 (L7331) ou da fala de falha (L7463) (D-1419).

### Conversa na guarita da Rota 36

**As pessoas na guarita da Rota 36 sempre dizem que a árvore estranha ainda bloqueia a estrada, mesmo depois que ela sumiu.** Cosmético. Testado em emulador. Lido apenas do script: a fala "já está aberta" da porta da Elite dos Quatro e uma fala da Rota 4 nunca aparecem pelo mesmo motivo.

*Fonte:* D-1336; file 862 verifica flag 450 (0x1C2), que a hack nunca ativa (a árvore é escondida pela flag 463); files 817 @1623 e 178 @121.

## Battle Frontier, Cianwood City e Mahogany Town

[Missões desta página](11-cianwood-mahogany.md)

### Recompensa do Desafio das Whirl Islands

**O Desafio das Whirl Islands paga a recompensa após visitar apenas uma ilha, repetidas vezes.** Depois de visitar apenas a ilha noroeste, você pode resgatar um prêmio, aceitar o desafio de novo e voltar direto para pegar outro prêmio. Testado em emulador: entregar relatório, aceitar de novo, entregar relatório de novo: dois prêmios.

*Fonte:* file 872 L2417–L2450 testa a flag 2097 quatro vezes em vez de 2097/2098/2099/2100, depois limpa 2094 e oferece o desafio novamente.

### Resposta do quiz da ilha nordeste

**O quiz da ilha nordeste aceita Azalea Town, e não Ecruteak City, como o outro lugar ligado a Lugia.** Possivelmente intencional (o Tidal Bell sob o Slowpoke Well).

*Fonte:* file 960 L1397–L1491 (e a cópia em L2878): bank 0735#53–57; opções 1–3 saltam para a linha de falha L2952, então apenas a opção 0 (Azalea Town) passa.

### Lugia: uma chance

**Lugia some para sempre depois que você o captura, nocauteia ou foge.** Só uma derrota permite tentar de novo. Salve antes da batalha.

*Fonte:* file 104 L3915 `WildBattle 249`; `CheckBattleWon` só é falso em derrota ou empate (→ L4216 `WhiteOut`). Qualquer outro resultado ativa flag 579 (hide flag de Lugia), esconde o círculo de invocação das irmãs e ativa 265 (L3939–L3967); as irmãs então vão embora (flag 581, L4154). A única limpeza de 579 fica dentro da cutscene de invocação (L3616), e a oferta de Satsuki no teatro de dança (file 924 L4299) é fechada por 265.

### Estátua de Mt. Mortar e o Lustrous Orb

**A estátua de Mt. Mortar diz que ressoou com seu Lustrous Orb sem verificar se você tem um.** Ela abre após o Hall da Fama final, não o primeiro, e leva você ao espaço de Palkia.

*Fonte:* file 98 script 3 L137–L179: exige apenas flag 2261, sem `HasItem`; depois `Warp 521`.

### Cópia do Desafio das Whirl Islands em Dark Cave

**A cópia inalcançável de Dark Cave também guarda uma cópia do Desafio das Whirl Islands.** Nada leva até aquela caverna. Inofensivo.

*Fonte:* file 964 (zone 176, Dark Cave lado da Rota 31) verifica as mesmas flags 2094–2100 (L104–L385, L2650/L2661). Nenhum warp de mapa nem `Warp` de script leva até zone 176.

### Yellow e Misty na sala de parceiros da Battle Tower

**Yellow e Misty nunca aparecem na sala de parceiros da Battle Tower.** Por isso as cenas que reabririam o romance delas não podem ser alcançadas. Elas são removidas quando a cena do Gold na Rota 39 acontece, o que você sempre vê antes de a Battle Frontier abrir; Yellow também vai embora na sua primeira visita à Trainer House.

*Fonte:* file 75 objects 2 (Yellow, flag 603) e 5 (Misty, flag 336). 603 é ativada por file 249 L4250 (cena do Gold na Rota 39) e file 746 L80 (primeira visita à Trainer House); 336 por file 249 L4254; nada limpa nenhuma das duas. As cenas limpariam os bloqueios de romance 2143/2142 (file 75 L1521, L1658).

### Pedra do Jirachi sem Star Pieces

**A pedra do Jirachi pode ser "consertada" sem nenhuma Star Piece.** Escolha Sim repetidamente para consertar a pedra. Cada conserto recolhe uma Star Piece se você tiver uma, mas ainda conta se você não tiver nenhuma. A seu favor. Testado em emulador: sem Star Pieces a pedra ainda desperta após sete consertos; com dez, sete são usadas.

*Fonte:* file 81 script 10 → L1588 (menu) → L1801–L1861: `TakeItem 91` (Star Piece) roda sem verificação `HasItem` e seu resultado é ignorado; `AddVar 0x408C, 1` sempre vem em seguida.

### Pedra do Jirachi e o contador da história

**A pedra do Jirachi conta seus consertos em um contador da história, e a cena dela sobrescreve o progresso dessa história.** Se você já concluiu a história lendária que termina com a Crystal levando Suicune para o orfanato em Cherrygrove City, a pedra precisa de exatamente sete consertos. Se você ainda não concluiu, ela precisa de mais, e quando a pedra vira Jirachi a cena sobrescreve o progresso dessa história, então as cenas restantes dela podem nunca acontecer. Conclua essa história antes de começar a consertar a pedra. Testado em emulador com a história concluída: o sétimo conserto desperta Jirachi.

*Fonte:* file 81 L1849 `AddVar 0x408C, 1`, L1855 Jirachi aparece em ≥ 24 (→ L1985). 0x408C é a var da história de investigação lendária (valores 0–17: files 739, 738, 212, 178, 853, 923, 900, 815, 899, 31, 129, 758, 195, 851); seu maior valor é 17, definido em Cherrygrove quando Crystal leva Suicune para o orfanato (file 847 L5336). Consertos necessários: 24 − valor atual (7 em 17). A cena do Jirachi define 0x408C = 23 antes da batalha contra a Equipe Rocket (L2637, trainers 629/630) e 25 depois dela (L2868); verificações da história que ainda esperam 3, 12 ou 15 (files 178, 758, 129, 31, 133, 195) nunca mais podem passar. A pedra exige flag 2261 (Hall da Fama final).

### Homem de Cut na Battle Frontier sem HM01

**Sem HM01, o homem de Cut na Battle Frontier inicia a rotina do fotógrafo em vez disso.** Quase todo jogador já tem HM01 até lá. Testado em emulador: sem HM01 falar com ele tira uma foto; com ela ele diz sua fala sobre Cut.

*Fonte:* file 81 script 6 L1043–L1057: sem item 420 (HM01) salta para L1491, dentro da rotina de foto do fotógrafo de terça/sábado (verificação de dia da semana em L1377).

### Anúncio da batalha de memória Doubles

**A batalha de memória Doubles anuncia uma Single Battle.** Cosmético.

*Fonte:* file 78 L1033 exibe msg 32 ("a Single Battle nas suas memórias") antes de `TrainerBattle x, x` (Double); msg 33 ("Double Battle") não é usada.

### Secret Potion entregue de novo

**Durante a crise do Amphy, Gold e Crystal entregam outra Secret Potion toda vez que você fala com eles sem ter uma.** A cena na Farmácia de Cianwood repete e o farmacêutico entrega uma nova, então você pode acabar com várias. A seu favor. Curar Amphy consome uma; Gold e Crystal então deixam a farmácia, e o balcão de remédios herbais do farmacêutico (fechado enquanto eles estão lá) abre novamente. Testado em emulador (ROM em chinês e build em inglês): após a cura o balcão volta a vender. A entrega repetida foi lida do script.

*Fonte:* file 878: scripts 2/3 (Gold, Crystal) testam apenas `HasItem 464` (L187/L351) antes de repetir a cena e entregar item 464 em L1170, sem flag. O balcão (script 1) abre somente enquanto flag 471 está ativada; Gold, Crystal e seus Pokémon (objects 1–4) usam 471 como hide flag. 471 é ativada pela cena do Gold na Rota 39 (file 249 L4118) e limpa quando a crise começa (file 66 L2507); a cura (file 66 script 16) executa `HidePerson 0` na Jasmine, cuja hide flag é 471, então ela ativa 471 novamente. Emulador: work/build/harness/guide-review-20261006/ch11/ (cure_{cn,en}: 471 limpa → ativada, uma Secret Potion recolhida; after_{cn,en}: menu do balcão exibido). Corrigido: esta entrada costumava dizer que o balcão nunca reabre e que Gold e Crystal ficam para sempre.

### Lure Ball mantida

**A garota da Lure Ball "recebe" sua Lure Ball, mas você fica com ela.** A seu favor.

*Fonte:* file 872 L3369–L3396 agradece e entrega a recompensa, sem `TakeItem` (o único `TakeItem` do arquivo é o do tutor de Close Combat em L5159).

### Regra de Lutador do Chuck

**A regra de apenas Lutadores do Chuck recusa Staraptor e deixa alguns Pokémon não-Lutadores entrarem.** Staraptor é Lutador/Voador nesta hack, ainda assim é recusado. Stunfisk, Braviary, Yungoos e Gumshoos passam.

*Fonte:* file 874 L1213–L14950 é uma lista de 724 espécies banidas (→ L15233) cobrindo todo Pokémon não-Lutador até a Gen 4, mas faltando muitos posteriores; ela bane a espécie 398 (D-1409). A maioria das espécies posteriores faltantes (Patrat, Woobat, Klink e outros) não pode ser obtida nesta hack; os obteníveis que passam são 618, 628, 734, 735.

### Green e Silver junto à estátua de Persian (não é bug)

**Green, Silver e seus Pokémon junto à estátua de Persian vão embora para sempre após a cena deles.** Isso não é bug. Uma versão anterior desta página dizia que eles poderiam voltar a cada visita, mas o desfecho da cena os remove permanentemente.

*Fonte:* file 881 objects 10–13 (zone 385) usam hide flag 2235, que nenhum `SetFlag` toca, mas script 13 termina com `HidePerson 10–13` (L1317–L1329), e `HidePerson` ativa a hide flag do objeto permanentemente (nota de engine em work/notes/guide_errata.md).

### Chatot do Petrel: uma chance

**O Chatot do Petrel só pode ser capturado uma vez, logo após a cena da sala de rádio, e apenas antes de você sair da Rocket HQ B2F.** Quando a cena termina, todo mundo sai exceto o Chatot. Fale com ele: "O Chatot do Petrel. Ninguém mais o quer. Capturar?" → Sim inicia uma batalha selvagem contra um Chatot (Nv. 10). Capturar, nocautear, fugir ou perder o removem para sempre, e o mesmo vale para sair do andar sem falar com ele. Responder Não é seguro enquanto você permanecer no andar. Possivelmente intencional. Testado em emulador (ROM em chinês e build em inglês): após a cena o Chatot oferece a batalha.

*Fonte:* file 90 script 6 (L888 `CheckFlag 500` → L2874, msg 111#99; `WildBattle 441` em L3650). O Chatot é B2F object 31 com hide flag 500. O desfecho da sala de rádio (script 5) executa `HidePerson` nos objects 29, 30, 32–41 (L2582–L2813), que compartilham a hide flag 500, então 500 é ativada enquanto o Chatot ainda está na tela; qualquer carregamento posterior do andar o esconde. Após a batalha L3674 ativa 500 e o esconde; uma derrota vai para `WhiteOut` (L3629), com 500 já ativada. Emulador: work/build/harness/guide-review-20261006/ch11/chatot_{cn,en}. Corrigido: esta entrada costumava dizer que o Chatot nunca pode ser capturado.

### Presente não utilizado de Silver Wing em Mahogany

**Um presente não utilizado de Silver Wing em Mahogany Town não pode ser alcançado.** Inofensivo.

*Fonte:* file 933 script 7 entrega uma Silver Wing (item 482), ativa flag 2336 e esconde object 25, mas zone 133 (Casa Leste de Mahogany, quarto do Archer) tem apenas objects 0–24 e nada executa script 7. A flag 2336 também é ativada no telhado da Bell Tower (file 21 L5896).

### Regra de clima do Pryce

**A regra de clima do Pryce bane por Pokémon, não por Ability.** A regra dele é "nenhum Pokémon cujas Abilities mudem o clima". Ela bane Probopass (cujas Abilities aqui são Sturdy, Magnet Pull e Power Spot) e bane Charizard, Wailord e os demais mesmo sem uma Ability de clima. As Abilities normais do Charizard aqui (Solar Power, Blaze, Tough Claws) não incluem nenhuma Ability de clima; apenas uma forma especial tem Drought. Vanilluxe (Snow Warning) não é banido, mas não pode ser obtido.

*Fonte:* file 928 L269–L782: 28 verificações de espécie (→ L1083, msg 14). Banidos sem Ability de clima: Charizard (6), Probopass (476).

### Cena das feras na Burned Tower e o líder da expedição

**A cena de Entei, Raikou e Suicune na Burned Tower pode ser perdida, e as três feras junto com ela.** Depois que [Lance visita sua casa](01-pallet-to-pewter.md#pallet-town-a-visita-de-lance-em-casa-após-o-hall-da-fama-final), veja a [cena da soltura na Burned Tower](10-ecruteak-olivine.md#burned-tower-prof-hale-molly-e-as-três-feras-pós-jogo-liberta-entei-suicune-e-raikou) antes de falar de novo com o [líder da expedição em Mt. Mortar](11-cianwood-mahogany.md#mt-mortar-a-expedição-de-cinco-membros-o-caminho-até-o-altar-necessária-no-capítulo-final). Nessa janela ele cumprimenta você como se nunca tivessem se visto. Se você responder Sim para "Você é mesmo um Treinador forte?" e vencê-lo, o "Por favor, junte-se à minha expedição" dele reinicia a expedição. A cena da soltura então nunca acontece, então Entei (Ruins of Alph), Suicune (Rota 25) e Raikou (Rota 47) nunca aparecem. Responda Não para evitar a batalha. Testado em emulador (ROM em chinês e build em inglês): após a vitória o subsolo da Burned Tower continua vazio; após Não a cena acontece.

*Fonte:* var 0x409F: a visita de Lance (file 842 @2223) define 11; a cena da Burned Tower (file 23 script 14, coord trigger 12–18,18–20 em 0x409F = 11) define 12 (L6953) e limpa as hide flags das feras 2318/2319/2320 (L6941–L6949; ativadas em novo jogo por file 842 @484–@492; objetos: Ruins of Alph zone 326 obj 22, Rota 25 obj 34, Rota 47 obj 33). O líder (file 962 script 2, object 4, hide flag 461 nunca ativada) executa seu caminho de primeiro encontro para qualquer valor diferente de 3, 5 ou 10; vencer `TrainerBattle 897` (Psychic Hewitt, L2706) leva à entrada na expedição, que termina em L3482 `SetVar 0x409F, 3` (D-1406). Emulador: var 0x409F = 11, líder → Sim, vitória → var 3, sem cena no gatilho; → Não → var 11, cena roda (msg 136) (work/build/harness/guide-review-20261006/known-issues/F/).

### Opção de Lugia da Satsuki

**A opção "Lugia" da Satsuki pode levar ao caminho do Ho-Oh e a um segundo Ho-Oh.** Se você já capturou Ho-Oh mas não Lugia, o primeiro menu dela é "Quero ver Lugia / Deixa pra lá", e escolher Lugia mostra a fala do Ho-Oh ("o Clear Bell ainda está nas mãos do Morty"). Fale com ela de novo e escolha Lugia no menu completo em vez disso. A opção errada também reabre a batalha do Clear Bell do Morty e a Bell Tower, então um segundo Ho-Oh pode ser capturado, repetidas vezes enquanto Lugia estiver sem captura. A parte do menu foi testada em emulador: "Quero ver Lugia" dá a fala do Clear Bell e reinicia a etapa da história que Morty verifica; o segundo Ho-Oh não foi jogado até o fim.

*Fonte:* file 924 L4299 (var 0x40A9 ≥ 11) → menu curto em L4915; escolha 0 salta para L4968 (609#87) e define var 0x40A9 = 7; Morty (file 918) verifica 7; Ho-Oh `GiveMon 250, 95` em file 21 @6116 (D-1407).

### Taxa do tutor de Close Combat

**O tutor de Close Combat sai de graça se seu Pokémon precisar esquecer um golpe.** Ele ainda diz que vai pegar as 3 Rare Candies. A seu favor. Testado em emulador: com espaço livre para golpe ele recolheu 3 Rare Candies; quando um golpe foi substituído ele não recolheu nenhuma.

*Fonte:* file 872 verifica as candies em @3410 mas só recolhe no caminho de espaço livre (@5159); o caminho de esquecer um golpe termina em L5393 com a mesma fala e sem `TakeItem` (D-1408).

### Doubles de Lex

**O "Doubles" de Lex na Rota 41 é uma Single Battle.** Ambas as opções iniciam a mesma Single Battle; Doubles apenas adiciona uma verificação de tamanho da equipe. Testado em emulador: "Doubles" manda apenas um Pokémon.

*Fonte:* file 960 script 2: menu L583–L604; ambos os caminhos iniciam `TrainerBattle 823, 0` (Swimmer Lex, L2332/L2392); Doubles adiciona `GetPartyCount` (L2368) (D-1410).

### Falas da senha nas Boot Camp Ruins

**Nas Boot Camp Ruins, jogadoras veem uma das falas de Silver no lugar errado, e os dígitos lidos em voz alta estão errados.** Quando Green testa o número do papel amassado, ela lê 0-7-3-2-2, o que não bate nem com o papel (325003225300469) nem com a senha real 14246. Jogadoras veem ali a fala do Silver "Este papel amassado diz..." no lugar. Use 14246.

*Fonte:* file 881 @3792 `GenderMsgBox 90 91`: jogadoras veem 572#91 fora do lugar; 572#90 lê em voz alta 0-7-3-2-2 (D-1411; o rótulo de locutor mesclado é D-1121).

## Lake of Rage, Blackthorn City e além

[Missões desta página](12-lake-of-rage-to-sinjoh.md)

### Respostas do quiz dos guardiões do lago

**Duas respostas do quiz dos guardiões do lago parecem erradas.** Na pergunta dos Koffing, tanto 0 quanto 2 fecham a conta (10 Mankey, Koffing e Mareep somando 26 pernas permitem 0–3 Koffing), mas apenas 2 é aceito. A pergunta do Pikachu aceita 14, embora quatro golpes possam ser aprendidos em 24 ordens, e 24 nem está entre as opções (12, 14, 16, 18). O texto em chinês talvez traga alguma regra oculta. Responda 2 e 14. A pergunta do Pikachu foi testada em emulador: só 14 avança; 12, 16, 18 e o botão B (que escolhe a última opção, 18) falham.

*Fonte:* bank 0618#8–12 e #28–32; file 935 L1111–L1198 (Q4: D-1439; `emu_harness.py hackbugs --case uxie`, o valor lido em L1260).

### Uxie, Mesprit e Azelf: uma chance

**Uxie, Mesprit e Azelf somem para sempre depois que você os captura, nocauteia ou foge.** Só uma derrota permite tentar de novo. Salve antes de cada batalha.

*Fonte:* file 934 scripts 29–31 (`WildBattle` 480/481/482 em L1563/L1636/L1709): `CheckBattleWon` só é falso em derrota ou empate (comando 220 → 0x0205172C), então uma captura, nocaute ou fuga esconde o guardião e ativa sua hide flag (586/587/588) e flag de "prova" (649/651/652). Apenas as provas dos lagos em file 935 (L795, L1404, L1517) limpam 649/651/652, e elas avançam var 0x4098 para que não possam ser repetidas.

### Anti-Age Spray nunca é gasto

**O Anti-Age Spray nunca acaba.** Um frasco funciona para sempre. Como o velho não faz outro enquanto você tiver um ("Você já não tem um Anti-Age Spray? Use esse primeiro."), nunca dá para pegar um segundo. A seu favor.

*Fonte:* file 101 L5813–L5872 verifica item 429 e exibe "usou o Anti-Age Spray!", mas nenhum script recolhe o item 429; 0121#151 diz que um frasco vale uma viagem; a recusa `HasItem 429` do fabricante fica em L5984 → L7021 (msg 152).

### Durin Berries para o Anti-Age Spray

**O Anti-Age Spray precisa de 20 Durin Berries, mas o jogo entrega apenas 16.** Swinub precisa comer 10 antes de o velho aceitar fazer o spray, e o spray em si consome mais 10. O Centro Pokémon de Mahogany dá 15 e Fuchsia City dá 1. Você precisa do spray para seguir Giovanni no capítulo final, então plante Durin Berries para cultivar mais se faltar. Possivelmente intencional.

*Fonte:* file 101 L5640 (e L6733, L6873) recolhe 10 para Swinub, o que ativa a flag da receita 2249 (L7013, verificada em L3961/L4224); L6005/L6110 verifica e recolhe 10 para o spray (mais 5 Rare Candies, Sacred Ash, Fresh Water, $10,000). Presentes: 15 em Mahogany (file 931 L402), 1 em Fuchsia (file 804 L4158). Nenhum outro script entrega o item 182.

### Treinadores do Ginásio de Blackthorn

**Os Treinadores do Ginásio de Blackthorn podem nunca batalhar com você.** Se você aceitar o pedido do fazendeiro da MooMoo Farm para investigar sua Miltank doente (o pedido que leva ao Dream World; ele faz o pedido assim que a terceira ordem do QG da Liga deixa a Miltank doente) antes de chegar a Blackthorn City, os quatro Treinadores do Ginásio são pulados e o Treinador da entrada só diz "Bem-vindo ao Ginásio de Blackthorn, Campeão." Ainda dá para desafiar Clair. Para ter as batalhas contra os Treinadores do Ginásio, faça Blackthorn City antes de ajudar a MooMoo Farm. A parte do Ginásio foi testada em emulador: após o Sim ao fazendeiro o Treinador da entrada só diz sua fala; antes disso ele batalha com você.

*Fonte:* coord triggers do file 939 (scripts 7, 8, 10) exigem var 0x40A3 = 1, 2, 3 em sequência (script 7 L346 recorre a msg 13 em L14262); trainers 932–935. A var é definida como 1 apenas no fim do conflito da construção em Vermilion (file 774 L1161), como 5 quando você responde Sim ao fazendeiro da MooMoo Farm (file 251 L1423, oferecido enquanto flag 744 está limpa, isto é, a partir da ordem da rodada 3 do QG da Liga, file 31 @4666; o `ClearFlag 744` no Laboratório do Prof. Elm, file 840 @3194/@3324, fica no script 15 do laboratório, que nunca executa) e como 6 no Dream World (file 898 L2307). O texto antigo citava apenas o Dream World.

### Regra de Dragão da Clair

**A regra de apenas Dragões da Clair deixa muitos Pokémon não-Dragões entrarem.** Muitos Pokémon posteriores à Pokédex de Sinnoh entram; dos que você pode conseguir, Snivy, Excadrill, Stunfisk, Amaura, Yungoos e Gumshoos passam. Entre Pokémon mais antigos, Seadra é permitido mas Horsea não; Magmar, Porygon, Kecleon, Corphish, Shieldon e Drapion são permitidos; Trapinch e Swablu não são.

*Fonte:* file 939 L853–L14096 é uma lista de 698 espécies banidas (`PlayerHasSpecies`), não uma verificação de tipo; conferido contra os tipos em site/src/data/species.json. Espécies não-Dragão até #493 que passam: linha de Charmander, Rhydon, Kangaskhan, Seadra, Magmar, Gyarados, Lapras, linha de Porygon, Aerodactyl, Dunsparce, Corphish, Crawdaunt, Kecleon, linha de Cranidos, linha de Shieldon, Drapion. 225 espécies não-Dragão de #494–#1025 passam.

### Mensagem da ribbon do Santos e do Wesley

**Corrigido em rc8: o presente de ribbon do Santos (e o do Wesley no Lake of Rage) agora termina normalmente.** Na rc7 e anteriores, a mensagem ficava presa na tela. Era o mesmo deslize de todos os sete irmãos dos dias da semana. Eles só oferecem a ribbon depois que você conhece os sete, no dia próprio de cada um. O seu primeiro Pokémon recebe a ribbon; afaste-se andando ou aperte X para limpar a mensagem. O jogo não trava (testado em emulador; veja [Mensagem da ribbon do Arthur](#mensagem-da-ribbon-do-arthur)).

*Fonte:* file 937 script 7: ramo da ribbon quando var 0x4094 = 7 e dia da semana 6 (L197 → L1611 → L2751); L2774 `GiveRibbon` 64, `PlayFanfare [20]` em L2780, opcode 2009 em @2784. Wesley: file 934 L5643 `GiveRibbon` 61, mesmos bytes (@5653). Ambos observados com `emu_harness.py guide0813 --case ribbon` (Wesley em uma quarta-feira calma, flag 202 e var 0x40B2 = 5). D-1331, D-1558; work/notes/softlock_audit.md.

### Darumaka de Ice Path e Zen Mode Darmanitan

**Os Darumaka de Ice Path (manhãs e durante o dia) evoluem para um Darmanitan preso em Zen Mode.** Os Darumaka em si parecem e batalham como Darumaka comuns do tipo Fogo, mas no Nv. 35 viram Zen Mode Darmanitan (Fogo/Psíquico, Ataque baixo, Sp. Atk alto), e nada os faz voltar ao normal fora de batalha. Testado em emulador.

*Fonte:* registro de encontro 60 usa Darumaka forma 1, que a tabela de formas não define (apenas forma 2 → 1173), então usa os dados da forma base (D-1443); evoluir mantém a forma 1, e Darmanitan forma 1 é Zen Mode (personal 1174) (D-1491). Emulador (`emu_harness.py hackbugs --case darumaka`): o resumo de um Darumaka forma 1 mostra um Darumaka normal, tipo Fogo; após uma Rare Candy no Nv. 34 ele vira Darmanitan forma 1 com o sprite e os tipos de Zen Mode e Atk 28 / Sp. Atk 103 no Nv. 35.

### Tutor de Play Rough ensina Flail

**Corrigido em rc8: o tutor de "Play Rough" em Blackthorn agora ensina Play Rough.** Na rc7 e anteriores ele ensinava Flail. O pai da Treinadora do Dragonair fujão promete Play Rough, e todas as falas dizem Play Rough, mas seu Pokémon aprendia Flail. Testado em emulador: um Pokémon com três golpes e um com quatro aprenderam Flail; a tela de esquecer golpe já mostra Flail como o novo golpe.

*Fonte:* file 944 script 8: `MonHasMove`/`SetMonMove` usam o golpe 175 (Flail; Play Rough é 583) em L1925, L3461 e L3619 (D-1305; 626#62). Emulador: `emu_harness.py hackbugs --case tutor`, ambas as ROMs.

### Berry Juice do Gallade

**O Gallade da Rota 48 "pega" sua Berry Juice, mas você fica com ela.** A seu favor.

*Fonte:* file 261 L1239 `HasItem 43` (Berry Juice); o arquivo não tem nenhum `TakeItem`.

### Registro do quiz do Ancião de Dragon's Den

**Uma resposta errada no quiz do Ancião de Dragon's Den é anotada, mas nada usa esse registro.** Provavelmente uma recompensa removida (no HeartGold decidia o presente do Dratini). Inofensivo.

*Fonte:* file 112 L1318 ativa a flag 219 em todo ramo "Hã? Não entendi direito..."; nenhum script verifica 219.

### Cena e item não utilizados em Dragon's Den

**Uma cena e uma Poké Ball de item não utilizadas em Dragon's Den continuam nos arquivos.** Não podem ser alcançadas. Inofensivo.

*Fonte:* file 111 script 5 (uma Multi Battle de Silver / Lance / Clair, `MultiBattle 736, 733, 734` em L1212, sobra do jogo original) move os objects 9–12, mas o mapa 253 só tem objects 0–9 e nada executa script 5. Script 11 (uma Poké Ball de Dragon Scale, item 235, usando a flag 2256 do script 10) também não está ligado a nenhum objeto.

### Raikou: uma chance

**Raikou na Rota 47 some para sempre depois que você o captura, nocauteia ou foge.** Só uma derrota permite tentar de novo. Salve antes da batalha. Pode ser intencional (igual a Lugia).

*Fonte:* file 260 L5082 `WildBattle 243`; `CheckBattleWon` só é falso em derrota ou empate, então qualquer outro resultado ativa a flag 2320 e o esconde (L5106/L5110). A única limpeza de 2320 é a cena única das feras na Burned Tower (file 23 L6949, var 0x409F 11 → 12).

### Dialga e Palkia: uma chance

**Dialga e Palkia somem para sempre depois que você os captura, nocauteia ou foge.** Só uma derrota permite tentar de novo. Salve antes de cada batalha.

*Fonte:* file 130 scripts 10/11: `WildBattle 483` em L2706 ativa a flag 2342 e `WildBattle 484` em L2748 ativa 2343 em qualquer resultado exceto derrota ou empate. A visita pós-Liga do Lance (file 842 L2193/L2197) é a única limpeza após a batalha, e ela roda uma vez só (após o Hall da Fama final). A cena do Cyrus no capítulo final (file 130 L1667) também limpa 2342 para a batalha e a ativa novamente após uma vitória (L1951). Palkia não volta depois da história: a cena da captura do Giovanni o remove com `HidePerson 6` (L2381), que ativa sua hide flag 2343 permanentemente (emulador CN e EN: o comando ativa 2343 e Palkia some após recarregar, work/build/harness/guide-review-20261006/pass2-A/palkia_hide_{cn,en}); apenas a visita do Lance limpa 2343 (file 842 L2197).

### Fala do Treinador Sênior da Rota 45

**A fala "Só me restou 1" do Treinador Sênior da Rota 45 não pode ser vista.** Inofensivo.

*Fonte:* file 258 script 4 L221 → L2047 (msg 51) executa apenas quando a flag 234 está ativada, mas 234 (ativada em L7201 após o presente dele) também é a própria hide flag dele (Rota 45 object 3).

### Arceus e Regigigas fora de alcance

**Arceus não pode ser invocado na prática, porque a Azure Flute não pode ser obtida após o Hall da Fama.** Arceus precisa da flauta, e o círculo central da Mystri Stage só reage se sua flauta tiver vindo do presente pós-jogo da guardiã do santuário de Seven Island, que não pode ser alcançado (veja [Sevii Islands e Indigo Plateau](#sevii-islands-e-indigo-plateau)). A mesma flauta é o caminho de volta para dentro do templo após a história, então o Regigigas pós-jogo lá dentro também fica fora de alcance.

*Fonte:* file 131: o coord trigger do círculo central (16,14, script 10) exige var 0x40B7 = 5, definida apenas em file 942 L539 (o presente da guardiã do santuário), que é a oferta inalcançável da Azure Flute (file 942 L104). Script 10 L579–L661 então exige também flag 2261, item 536 e espécies 483/484/487 na equipe; Arceus é script 11 (L1335, flag 2306). Regigigas: script 9 (L1008, flag 2305, limpa pelo Hall da Fama final, file 822 L2498); o acesso pós-jogo ao templo exige a flauta (file 49 L694). O texto antigo citava L590 para a verificação da var; L590 é o `HasItem` da flauta.

### Sala não utilizada do Kyogre em Reversal Cave

**Uma segunda sala de Reversal Cave com um Kyogre continua nos arquivos, mas nada leva até lá.** Inofensivo.

*Fonte:* file 134 (map 525, sala de Kyogre em "Reversal Cave", Kyogre selvagem Nv. 50 em L178, exige a Blue Orb, item 535, em L85); nenhum mapa ou script teleporta para 525; Rota 47 (map 151) teleporta apenas para map 526.

### Cabana do espaço de Palkia

**Não dá para entrar na cabana no espaço de Palkia.** Por isso as cenas do homem do Abra e da Cynthia nunca acontecem, e a cena do círculo de Arceus na Mystri Stage não pode ser vista. Inofensivo. Testado em emulador: caminhar contra a porta da cabana não faz nada.

*Fonte:* a porta da cabana da zone 521 (20,25 → zone 523) não tem comportamento de porta e 20,26 é bloqueado; nenhum script teleporta para dentro (D-1417, dos dados de colisão do mapa). A Cynthia do file 132 (object 0, hide flag 733) também precisaria de 733 limpa: novo jogo (file 149 L464) ativa 732, não 733, e 733 é ativada em Ruins of Alph (file 53 L752); apenas o próprio file 132 a limpa. File 131 scripts 4–6 também exigem um Arceus de evento como seu único Pokémon.

### Giratina após a visita de Lance

**A visita de Lance poderia permitir um segundo Giratina, mas provavelmente não na prática.** A visita de Lance traz Giratina de volta. Ela acontece uma única vez, assim que você chega em casa após o Hall da Fama final, e Giratina só pode ser invocado após essa mesma entrada no Hall da Fama, então não há oportunidade de enfrentá-lo no intervalo. Não confirmado no jogo.

*Fonte:* file 135 L2400–L2528 exige flag 2261 e ativa a flag "concluído" 2340 de Giratina em qualquer resultado exceto derrota ou empate (captura, nocaute ou fuga); a visita de Lance (file 842 script 7 → L1083, `ClearFlag 2340` em L2201) a limpa. A visita roda a partir do script de quadro do mapa de casa em var 0x4106 = 3, que o primeiro Hall da Fama (file 822 L175) e o final (L2558, mesmo bloco que ativa 2261) definem; entradas posteriores no Hall da Fama (caminho L322) não definem. Seus outros definidores (encerramento da Silver Conference, file 107 @9512; cena da Sabrina em Mt. Silver, file 844 @3224; descanso na cama do 2F em var 0x40A2 = 20, file 843 @1031) rodam todos antes do Hall da Fama final, enquanto 2261 está limpa, então seguem o outro ramo do script 7. O texto antigo dizia que 2340 é ativada "apenas em captura ou vitória".

### Contador do Dragonite da Rota 45

**A missão do Dragonite da Rota 45 compartilha um contador de progresso com cenas iniciais de Kanto, sem prejuízo.** As cenas da festa do S.S. Anne, o conflito da construção em Vermilion e as cenas de Saffron City usam o mesmo contador, e a tomada de Saffron pela Equipe Rocket o reinicia. Tudo isso já acabou antes que você possa chegar à Rota 45, então isso não causa problemas em uma partida normal.

*Fonte:* var 0x40A5: file 258 (L2386 = 2 batalha pendente, L2851 = 3, L732 ≥ 3 → tutor de Outrage; Rota 45 coord script 14 no valor 2). Outros escritores, todos em Kanto: S.S. Anne files 156 (L420/L809/L6488; coord script 18 no valor 0), 157 (L590/L1506), 161 (L1947), 162 (L1664); Vermilion file 774 L1267; Saffron file 755 L3152 (coord script 16 no valor 0); reiniciado na tomada, file 17 L12039 (D-1416). O texto antigo citava "Olivine Lighthouse e S.S. Aqua"; nenhum arquivo do Farol de Olivine usa essa var.

## Masmorras, Battle Tower e eventos gerais

[Missões desta página](13-dungeons-and-common.md)

### Anotações do Unown Report

**O Research Center de Ruins of Alph nunca entrega nenhuma anotação do Unown Report.** O pesquisador sempre diz apenas sua fala de "cerca de 1.500 anos atrás". As salas ocultas de que as anotações posteriores dependem também não podem ser alcançadas: as quatro paredes das câmaras agora levam ao salão do mundo dos sonhos. Não foi verificado se os Unown ! e ? dependem disso.

*Fonte:* file 38 L804–L929: todo ramo de anotação exige var 0x40EC ≥ 1 (L877–L922, L1495, L1519), e os únicos comandos `AddVar 0x40EC` da hack estão em blocos inalcançáveis (file 41 @562–620, file 45 @540–598) (D-1427). As anotações avançam var 0x403E (L2304), então ela permanece em 0. As paredes das câmaras teleportam para map 324 e nada leva às salas ocultas (files 40, 44, 46, 47; mapas 313, 317, 319, 320 não têm warp de entrada), então var 0x40F1 nunca sobe (file 38 L1437–L1476). Anotações 71#34–#45 não podem ser vistas.

### Saída das salas ocultas de Ruins of Alph

**Uma saída esquecida nas salas ocultas de Ruins of Alph aponta para Island Forest.** Não pode ser usada: as salas não podem ser alcançadas. Inofensivo.

*Fonte:* as saídas das salas teleportam para map 492 quando 0x403E ≥ 7 (files 40/44/46/47 L386 → L452 `Warp 492`); a hack reutilizou map 492 como Island Forest. 0x403E nunca sai de 0.

### Painel de Ho-Oh e a batalha de Silver

**Resolver o painel de Ho-Oh antes do mundo dos sonhos do capítulo da Molly faz aquele mundo dos sonhos tratar a parte de Silver como já concluída.** O painel e a parte de Silver no mundo dos sonhos compartilham um registro. A câmara de Ho-Oh (noroeste) fica aberta desde a sua primeira visita a Ruins of Alph, e o painel dela não tem condição de história, então você pode resolvê-lo antes. Depois, ao chegar ao mundo dos sonhos, Silver e seu Croconaw já ficam parados perto da escadaria para o céu em vez de chegarem com você, e Gold e Crystal também não estão reunidos ao seu redor. A cena de abertura então os moveria dos lugares errados, e a batalha de Silver no mundo dos sonhos é pulada; não foi testado se o resto do capítulo roda normalmente depois disso. Por segurança, deixe o painel de Ho-Oh para depois do capítulo da Molly. Testado em emulador (ROM em chinês e build em inglês), apenas na chegada: com o painel resolvido, Silver e Croconaw ficam junto à escadaria e o grupo não está reunido; sem resolvê-lo, os três esperam ao seu lado.

*Fonte:* file 45 script 1: após `AlphPuzzle 3`, flag 2426 (painel resolvido) → L134, que limpa flag 565 (L182; com 273 limpa, 546 ativada). 565 é ativada em novo jogo (file 149 L190) e fora isso só é limpa no mundo dos sonhos (file 50 L3224, após a Multi Battle de Silver; objetos 14/15 então exibidos). No mundo dos sonhos (map 325, file 50) 565 é a hide flag de Silver e Croconaw junto à escadaria (objects 14/15, 18–19,48); o posicionamento ao carregar o mapa a testa antes da verificação de chegada (L2686 → L3305: objetos do grupo de Silver 0/1/8/10 movidos para longe, depois `End` antes do posicionamento de chegada de var 0x40AB = 3 em L2719); o portão da escadaria "Vamos esperar até todo mundo chegar" (L2556 → L3272) espera por 565, 1980 e 1981, e as outras verificações de conclusão ficam em L2745, L2944, L3486, L3684, L3827. A câmara (zone 318) é acessada pelo exterior de Ruins of Alph (warp em ≈425,289, sem objeto ou flag no caminho). Emulador: work/build/harness/guide-review-20261006/pass2-A/hooh_{early,normal}_en e hooh_arrive_{early,normal}_cn (var 0x40AB = 3, 1980/1981 ativadas; com 565 limpa, objetos 0 em 38,3, 2 em 43,50, 4 em 47,64, 14 em 18,48; com 565 ativada, 0/2/4 em 57,49 / 56,50 / 57,52, 14 escondido). Conduzir a batalha da cena de abertura falhou no harness, então o restante é apenas leitura.

### Movimentos de campo sem o golpe

**Surf, Waterfall e os outros movimentos de campo funcionam sem um Pokémon que os conheça.** Você só precisa da Insígnia; seu primeiro Pokémon saudável é usado. O menu da equipe ainda lista apenas golpes que o Pokémon conhece. Esse é um recurso intencional sem necessidade de HM, não um bug. Testado em emulador para Cut: com a Cascade Badge e uma equipe onde ninguém conhece Cut, uma árvore de Cut ainda oferece o corte. Os outros movimentos de campo foram lidos do código do jogo.

*Fonte:* o comando de script 141 da hack (`GetPartySlotWithMove`, handler 0x0204C8D4) retorna o primeiro espaço saudável que não seja Ovo; a verificação de água (ov1 0x021E65E4) exige apenas a Rainbow Badge e a verificação de Waterfall (ov1 0x021E5C86) sempre passa (D-1428). Emulador (`emu_harness.py hackbugs --case cut`): o aviso de Cut (std script 10000) lê o espaço 0 com uma equipe só com Splash, e o espaço 2 com o líder em 0 HP; nunca lê 6.

### Forest of Time durante a caça aos insetos

**Entrar na Forest of Time no meio da caça aos insetos de Ilex Forest dispara cenas do capítulo posterior do Sammy.** Os dois compartilham um registro de progresso. Dependendo de até onde a caça avançou, pisar na clareira de entrada da floresta reproduz a cena de chegada de Sammy e Celebi sem Sammy, Celebi nem o guarda, ou o labirinto deixa você passar para a floresta superior, onde a cena de Marauder começa imediatamente e leva à batalha dele. Qualquer uma das duas também altera o próprio progresso da caça, então a caça pode não continuar normalmente depois (não testado). **Corrigido em rc8:** as duas cenas só rodam enquanto o capítulo do Sammy estiver ativo, então a caça não pode mais iniciá-las. Na rc7 e anteriores, termine a caça aos insetos antes de entrar na Forest of Time. Do momento em que Bugsy entrega o Honey a você, e após a caça até que o velho guarda em Ilex Forest inicie o capítulo do Sammy, a última saída do labirinto apenas manda você de volta à clareira de entrada, o que é inofensivo. Testado em emulador (ROM em chinês e build em inglês): com os valores da caça, a cena de chegada vazia roda por completo e a cena de Marauder entra na batalha; o teste do labirinto está em [Forest of Time: o labirinto de clareiras](13-dungeons-and-common.md#floresta-do-tempo-o-labirinto-de-clareiras-continua-os-tópicos-da-floresta-do-tempo-de-ilex-forest-e-goldenrod-city).

*Fonte:* var 0x4099: a entrega de Honey do Bugsy define 2 (file 92 L6516); a caça define 3 (L10693), 4 (L10735) e 5 (L2209, L2398 e outros) e volta para 2 na recompensa (L5713); apenas a cena do Sammy com o guarda (script 16 em var 0x40A2 = 17) define 3 (L5372) e limpa a hide flag 1120 dos personagens (L5378; ativada em novo jogo, file 842 L292). A Forest of Time (map 327, file 52) tem coord triggers em 0x4099 = 3 (script 1, clareira de entrada 16–18,81–82; termina com 0x4099 = 4 em L2875) e = 5 (script 3, chegada na floresta superior 15,38; Marauder, Sammy e Celebi são objects 7–11, hide flag 2110, ativada apenas no fim daquela cena, L2397; a cena continua definindo 6, L2405); a cópia em labirinto de Ilex Forest (map 462, file 106) manda você de volta da última saída em 2 e 4 (D-1429). A porta da floresta em Ilex Forest não tem condição. Emulador: work/build/harness/guide-review-20261006/pass2-A/fot_{v3,v5}_{cn,en} (0x4099 = 3: cena de chegada, bank 81 #0–16, personagens ausentes, 0x4099 → 4; 0x4099 = 5: falas do Marauder bank 81 #59–73, depois `TrainerBattle`); labirinto: ch13/maze_*.

### Pokémon selvagens em Island Forest

**Island Forest em Six Island tem Pokémon selvagens desde o começo (não é bug).** Uma nota anterior dizia que a grama e a água de lá ficavam vazias até você resolver um painel de Ruins of Alph. Testado em emulador: sem nenhum painel resolvido, Pokémon selvagens aparecem na grama alta normalmente.

*Fonte:* map 492 está dentro do intervalo de verificação de encontros de Ruins of Alph do jogo original (ov2 0x02248420: mapas 490–492, flags 2423–2426) (D-1430). Observado (`emu_harness.py guide0813 --case island_forest`, ambas as ROMs): 400 passos em dois blocos de grama alta em 46,33 com flags 2423–2426 limpas renderam 4–8 batalhas selvagens (Electrike, Seedot, Wurmple, Meditite, Carnivine, Lotad, Surskit, Cherubi), tantas quanto com flag 2423 ativada. Encontros na água não foram testados (D-1562).

### Golpes que funcionam diferente

**Alguns golpes se comportam diferente dos jogos oficiais.** Podem ser mudanças intencionais da hack; estão listados para você saber o que esperar. Todos testados em emulador:
- **[Volt Tackle](/moves/volt-tackle/)** não causa dano de recuo (Double-Edge ainda causa).
- **[Blast Burn](/moves/blast-burn/)** não precisa de turno de recarga; você pode agir de novo no turno seguinte (Hyper Beam ainda precisa). Frenzy Plant, Hydro Cannon e Rock Wrecker usam os mesmos dados de golpe, mas não foram testados.
- **[Lunar Dance](/moves/lunar-dance/)** não faz o usuário desmaiar; em vez disso, aumenta Speed e Sp. Atk do usuário.
- **[Bounce](/moves/bounce/)** ataca no turno em que você o escolhe; o usuário não salta para o alto antes (Fly ainda leva dois turnos). Veja "Golpes de um turno e de dois turnos" abaixo para a lista completa.

*Fonte:* D-1319 (Volt Tackle: efeito de recuo, valor de recuo 0), D-1318 (Blast Burn, Hydro Cannon, Frenzy Plant, Rock Wrecker: efeito de recarga sem a flag de recarga), D-1311 (Lunar Dance: campos Sp. Atk/Speed +1). Emulador (`emu_harness.py hackbugs --case move`, ambas as ROMs): um usuário Nv. 100 contra um Pokémon selvagem; Volt Tackle nocauteou um Magikarp sem perder HP (Double-Edge custou 4 HP); após Blast Burn o menu de comandos seguinte veio após um ataque da Blissey, após Hyper Beam veio após dois; Lunar Dance exibiu "Speed rose" e "Sp. Atk rose" e o usuário continuou em campo.

*Fonte (Bounce):* D-1350 (flag de carga limpa; descrição 0738#340 corrigida, D-2410). Emulador (`emu_harness.py vqueue --case probe`, ambas as ROMs): Bounce exibiu "used Bounce!", sem mensagem "sprang up" (1#734) e sem erro, e o menu de comandos voltava todo turno; Fly exibiu "flew up high" (1#714) e acertou no turno seguinte.

### Golpes de um turno e de dois turnos

**A hack transformou alguns golpes que levam dois turnos nos jogos oficiais em golpes de um turno, e as descrições dos golpes nem sempre estão atualizadas.** A hack em chinês faz o mesmo; é design intencional, não uma alteração do patch em inglês. Testado em emulador (ROM em chinês e build em inglês, mesmo resultado), um usuário Nv. 100 contra um Shuckle selvagem que usou Splash e depois Protect:

- **Um turno (ataca assim que você escolhe):**
  - **[Bounce](/moves/bounce/)**. A descrição em inglês agora também diz isso (em chinês ainda diz "turno 1 ... turno 2"). Não há turno no ar, então um oponente que use Protect antes de você o bloqueia no turno em que você escolher o golpe.
  - **[Razor Wind](/moves/razor-wind/)**, **[Skull Bash](/moves/skull-bash/)** e **[Sky Attack](/moves/sky-attack/)**. As descrições deles já dizem isso.
- **Dois turnos (um turno carregando, depois o ataque), como nos jogos oficiais:** [Fly](/moves/fly/), [Dig](/moves/dig/), [Dive](/moves/dive/), [Solar Beam](/moves/solar-beam/), [Solar Blade](/moves/solar-blade/), [Shadow Force](/moves/shadow-force/), [Phantom Force](/moves/phantom-force/), [Freeze Shock](/moves/freeze-shock/), [Ice Burn](/moves/ice-burn/), [Geomancy](/moves/geomancy/), [Meteor Beam](/moves/meteor-beam/) e [Electro Shot](/moves/electro-shot/). Com Fly, Dig, Dive, Solar Beam, Solar Blade, Freeze Shock e Ice Burn, o Protect de um oponente no turno de carga não impede o carregamento, mas bloqueia o turno do ataque. Shadow Force e Phantom Force atravessaram Protect no teste.
- **Não testado:** [Sky Drop](/moves/sky-drop/) (não fez nada contra o Pokémon de teste).

Bide, que também dura dois turnos, funciona como nos jogos oficiais.

*Fonte:* D-1350 (Bounce: flag de carga limpa, descrição 0738#340 corrigida em inglês, D-2410; Razor Wind, Skull Bash e Sky Attack têm a mesma flag limpa e descrições de um turno). Os outros doze golpes mantêm a flag de carga. Emulador (batalha selvagem roteirizada, um golpe de cada lado, toda mensagem de batalha registrada): Bounce, Razor Wind, Skull Bash e Sky Attack levaram uma ação do oponente por comando; os golpes de dois turnos levaram duas antes de o menu de comandos voltar, com sua mensagem de carga (Fly 1#714, Dig 1#726, Dive 1#722, Solar Beam e Solar Blade 1#746) na primeira. Com o oponente usando Protect, Bounce foi bloqueado na hora ("protected itself", mesmo turno); Fly, Dig, Dive, Solar Beam e Solar Blade carregaram e foram bloqueados no segundo turno. Resultados completos: work/notes/two-turn-moves-docs_fix.md.

### Mensagens de batalha que exibem o nome errado

**Algumas mensagens de batalha imprimem a palavra ou o lado errado.** Cosmético; o jogo em chinês faz o mesmo:
- Após **Soak**, **Protean**, **Color Change** e mudanças de tipo parecidas, a mensagem diz o golpe em vez do novo tipo ("…transformed into the Soak type!"). Corrigido em rc6 no patch em inglês e na versão PT-BR: a mensagem diz o novo tipo ("…se transformou no tipo Água!").
- Quando o **Future Sight** de um Pokémon selvagem acerta o seu Pokémon, a mensagem diz "The wild …took the Future Sight attack!" com o nome do seu Pokémon; quando o seu acerta o selvagem, omite "The wild". A mensagem segue o lado do Pokémon que usou o golpe.

*Fonte:* D-1461 (battle_string 1#1212–1215), D-1568 (1#1464–1467). Emulador (`emu_harness.py vqueue --case probe`, ambas as ROMs): Soak em um Geodude selvagem imprimiu 1#1213 com 浸水 / Soak no espaço do tipo (corrigido por work/patches/type-change-message, D-2290); um Greninja com Protean usando Quick Attack imprimiu 1#1212 com o nome do golpe; o Future Sight de um Mewtwo selvagem na Chansey do jogador imprimiu 1#1465, o do jogador em um Shuckle selvagem 1#1464.

### Sem Struggle quando um Pokémon fica sem PP

**Um Pokémon sem nenhum PP restante nunca usa Struggle.** Escolher LUTAR abre a lista de golpes, e todos os golpes dizem que estão sem PP, então não dá para escolher um ataque. Troque para outro Pokémon ou use uma Leppa Berry da Mochila (Ethers e Elixirs não podem ser usados em batalha, veja [Remédios de status em batalha](#remédios-de-status-em-batalha)). Se o seu único Pokémon que ainda pode batalhar não tiver PP restante e você não tiver Leppa Berry, uma batalha de Treinador não pode continuar e você precisa resetar. Fique atento na batalha da Rota 12 contra o namorado (Ace Trainer Newt): o Rattata dele só conhece golpes do tipo Normal, então uma equipe de tipos Fantasma não consegue nem perder nem vencer ali. Leve um Pokémon que não seja do tipo Fantasma. Suspeito bug da hack; o jogo em chinês faz o mesmo. Testado em emulador (ROM em chinês e build em inglês).

*Fonte:* com todos os quatro golpes em 0 PP, LUTAR abre a lista de golpes e cada golpe exibe sua mensagem de "sem PP"; o turno não pode ser enviado (sem Struggle). Visto contra trainer 185 (Rota 12 Ace Trainer Newt, file 199 `TrainerBattle 185, 0, 1, 0`; Rattata Nv. 13 com Tail Whip, Focus Energy, Quick Attack, Tackle) e trainer 5. Evidência em emulador: work/build/harness/bugreports-20261006/struggle/. Leppa Berry fica no bolso de cura de PS/PP da Mochila de batalha; Ether, Max Ether, Elixir e Max Elixir não ficam (D-1495, work/notes/status_healers_rc5.md).

### Pokémon trocados não ganham bônus de Exp.

**Pokémon de outro Treinador ganham a mesma Exp. que os seus.** Nos jogos oficiais, um Pokémon trocado recebe 1,5 vez a Exp. e uma mensagem de "bônus"; aqui ele recebe a quantidade normal e a mensagem normal. Provavelmente uma mudança intencional.

*Fonte:* D-1377. Emulador (`emu_harness.py vqueue --case exp`, ambas as ROMs): um Mewtwo Nv. 50 derrotando uma Chansey selvagem Nv. 10 ganhou 62 Exp. com o próprio OT ID e com um OT ID diferente; ambos imprimiram battle_string 2#29, nunca a 2#30 com bônus.

### Ligações de pares sobre o Ginásio de Celadon

**Seus pares dizem que um Venonat adoraria o Ginásio de Celadon, mas quem reage lá é um Tangela andando atrás de você.** Um Tangela andando com você enrola seus cipós em você e se diverte; um Venonat apenas "parece um pouco nervoso", como qualquer outro Pokémon. As ligações em chinês também dizem Venonat.

*Fonte:* D-1191 (a027/0653 #66, #139). Emulador (`emu_harness.py vqueue --case follow`, ambas as ROMs): falar com um Tangela seguidor no Ginásio de Celadon lê 0258#725; Venonat e Pikachu leem 0258#205.

### Evoluções que não podem acontecer

**Alguns Pokémon têm um método de evolução que o jogo nunca verifica, então não conseguem evoluir desse jeito.** Pancham nunca vira Pangoro, e Gimmighoul, Kubfu, Galarian Yamask, White-Striped Basculin, Pawmo, Rellor e Finizen nunca evoluem pelo método que seus dados definem. Galarian Farfetch'd não consegue virar Sirfetch'd acertando golpes críticos; um Farfetch'd comum ainda evolui para Sirfetch'd no Nv. 40. Eevee não consegue virar Leafeon em uma Moss Rock e Nosepass não consegue virar Probopass em um campo magnético, mas Leaf Stone e Thunder Stone ainda funcionam. Petilil segurando uma Black Belt durante o dia não vira Hisuian Lilligant: o jogo diz "Petilil evoluiu para Petilil", consome a Black Belt e continua sendo um Petilil; uma Sun Stone então transforma esse Petilil em Hisuian Lilligant (testado em emulador). **Corrigido em rc8:** ele evolui direto para Hisuian Lilligant (testado em emulador). A maioria desses Pokémon nem pode ser encontrada no jogo. A página de cada Pokémon (por exemplo [Eevee](/pokemon/eevee/#evolution)) marca esses métodos como impossíveis e lista os métodos que ainda funcionam. Verificado no código do jogo; testado em emulador para Pancham: um Pancham que chega ao Nv. 32 com um tipo Sombrio na equipe continua sendo um Pancham.

*Fonte:* D-1481. Tabela de evolução `a/0/3/4` (10 espaços × 6 bytes), verificação de evolução arm9 0x020700FC: no switch de subida de nível os métodos 31–36 caem em "sem evolução" e métodos 38+ falham na verificação de limite (`cmp r0, #0x25`); métodos 24–26 comparam um código de evolução de mapa que é sempre 0 (stub 0x0203AAA0, copiado para a configuração de batalha em 0x020511B8). O contexto de troca trata apenas métodos 5–6, uso de item apenas 7, 16, 17. Petilil: D-1485 (a configuração da evolução gera espécie 548 em vez de 549 para Hisuian Lilligant; um patch de correção desativado, D-2334, corrige isso).

### Coisas que não dá para obter, embora existam no jogo

**Alguns Pokémon, itens e formas existem nos dados do jogo, mas não podem ser obtidos.** Lido do código do jogo; não testado no jogo salvo onde a entrada informa:
- **TM46 (Thief):** sua Poké Ball de item nunca foi colocada em um mapa.
- **Flapple, Appletun e Alcremie:** Applin precisa de Tart Apple ou Sweet Apple e Milcery de um Sweet, e nenhum desses itens pode ser obtido.
- **Sky Forme do Shaymin:** a Gracidea só funciona em um Shaymin de evento, e o Shaymin da Forest of Time não é um (testado em emulador: a Gracidea não faz nada com ele; no mesmo Shaymin marcado como Pokémon de evento ela funciona).
- **Letras de Unown:** todo Unown selvagem sai como A (testado em emulador: 65 Unown selvagens, todos A).
- **Alguns Pokémon e formas posteriores** têm atributos e golpes nos dados do jogo, mas nenhuma rota normal de jogo foi encontrada pela auditoria de disponibilidade. A [Pokédex](/pokemon/) os mantém como referência e marca as entradas auditadas indisponíveis com um motivo. A falta de fonte em outra entrada significa que sua disponibilidade ainda é incerta; não é prova de que não possa ser obtida.
- **[Apicot Berry](/items/apicot-berry/) e [Lansat Berry](/items/lansat-berry/):** nenhuma fonte foi encontrada na auditoria expandida de itens. O aviso antigo também listava Qualot, Tamato, Salac e Petaya, mas essas têm fontes: [Qualot](/items/qualot-berry/) e [Tamato](/items/tamato-berry/) são prêmios configurados da Raspadinha da Battle Frontier; [Salac](/items/salac-berry/) e [Petaya](/items/petaya-berry/) podem ser roubadas de Pokémon de Treinadores e mantidas após a batalha (testado em emulador). Essas rotas não restauram as antigas lojas de berries.
- **Grip Claw:** sua Poké Ball de item nunca foi colocada em um mapa, e nenhuma loja o vende.
- **Volcanion:** seu horário de 16 de abril no calendário do Lake of Rage nunca dispara (não há grama lá), e nada mais o entrega. Testado em emulador.
- **Primal Groudon e Primal Kyogre:** Red Orb e Blue Orb são itens-chave que invocam Groudon, Kyogre e Deoxys. Não podem ser dados a um Pokémon para segurar, e mesmo quando um está segurando (edição de save) não ocorre Primal Reversion. Testado em emulador.

*Fonte:* D-1339 (Poké Ball de item TM46, std 7136 não usado), D-1493 (Tart Apple, Sweet Apple, Sweets não têm fonte), D-1490 (verificação da Gracidea arm9 0x02071024 exige a flag fateful), D-1487 (forma de Unown selvagem gravada de volta em ov2 0x02248AD4), work/notes/availability_audit.md (revisão expandida de disponibilidade), work/tools/site/items_extra_sources.json (rotas de Raspadinha e roubo de Treinadores), D-1345 (a v4 transformou as antigas listas 5 e 22 da loja de berries em listas de itens X; work/notes/sheet_mismatch_verification.md §4.6), D-1494 (Poké Ball de item Grip Claw, std script 7223 não usado), D-1488 (tabela do calendário arm9 0x020F6A64; taxa de caminhada em terra do Lake of Rage 0), D-1571 (Red/Blue Orb não têm opção Dar; sem código de Primal Reversion).

### Thief em batalhas selvagens duplica o item

**Roubar o item segurado por um Pokémon selvagem com Thief entrega o item duas vezes.** Após a batalha, o Pokémon que usou Thief segura o item e outro igual vai para sua Bag. Contra Treinadores você só fica com o item segurado. A seu favor. Suspeito bug da hack. Testado em emulador (Moomoo Milk de uma Miltank selvagem; um Eviolite).

*Fonte:* D-1569. `emu_harness.py open --case thief`: mensagem de batalha 1#1432; Bag +1 e o item segurado pelo ladrão após batalha selvagem; sem mudança sem Thief; batalhas de Treinadores: Bag inalterada (work/notes/emu_harness.md, seção Thief).

### Registros de história fora do limite (dados do save)

**Duas cenas gravam além do fim dos registros de história do jogo.** O promotor da Loja Pokémon de Viridian na Rota 1, que dá a você uma Berry Juice, e o final da expedição de Mt. Mortar anotam que aconteceram em uma posição além do espaço que o save reserva para o progresso da história. Ambas as cenas ainda acontecem normalmente uma vez. Medido em emulador, ambas as anotações caem nos dados da Pokédex do seu save. A do promotor marca como "visto" o registro No. 1335, além do fim da Pokédex; abrir a Pokédex ou o Trainer Card nunca lê isso, então nada visível muda. A da expedição marca como "capturado" o Weezing (No. 110) sem sua marca de "visto"; a Pokédex ignora isso (testado em emulador: o espaço do Weezing continua vazio até você ver um). Não há como evitar: a expedição é necessária no capítulo final.

*Fonte:* D-1333; work/notes/softlock_audit.md. File 168 script 4 `CheckFlag 7286` (0x1C76) em @235, `SetFlag 7286` em @1954 (promo da Loja Pokémon de Viridian na Rota 1, Berry Juice item 43); file 962 @1819 `SetFlag 4461` (0x116D) no fim da expedição, junto a `SetFlag 675`. A hack tem 3.232 flags: arm9 `GetFlagAddr` (0x0204F8E4) limita o índice de byte em 0x194 e ainda assim forma base + 0x2E0 + índice além do limite; tamanho do bloco 0x474 (0x0204F840). Layout original: 0x116D → bit de capturado na Pokédex para espécie 110, 0x1C76 → um byte de idioma na Pokédex. Provavelmente erros de digitação para 0x0C76 / 0x016D. Observado na hack (`emu_harness.py guide0107 --case promo_flag,mortar_flag`, ambas as ROMs): o handler de SetFlag (PC 0x0204F8B6) grava no offset de save 0x151A bit 6 (7286) e 0x13B9 bit 5 (4461); ambos ficam dentro do array 6 do save (offset 0x13A8, 0x374 bytes, magic 0xBEEFCAFE, a Pokédex): +0x172 = bit de visto do No. 1335 (bits de visto +0xCC, 200 bytes), +0x11 = bit de capturado do No. 110 (bits de capturado +0x4). Com o bit limpo antes, a cena do promotor roda (falas 2–7, Berry Juice), o ativa, e a conversa seguinte mostra apenas a fala 1. Hooks de leitura enquanto a Pokédex e o Trainer Card estavam abertos: nenhuma leitura da word do No. 1335 (controle: a word de capturado do No. 1 é lida). D-1550.

### Remédios de status em batalha

**A maioria dos remédios não pode ser usada pela Bag em batalha.** Antidote, Burn Heal, Ice Heal, Awakening, Paralyze Heal, Full Heal, Full Restore, Lava Cookie, Max Potion, Hyper Potion, Energy Powder, Energy Root, Revive, Max Revive, Revival Herb, Ether, Max Ether, Elixir, Max Elixir e Sacred Ash não aparecem na Bag de batalha. Isso pode ser intencional; o jogo em chinês faz o mesmo. Leve Berries de cura de status (Pecha, Cheri, Lum e outras) ou as Flautas Azul, Amarela e Vermelha, que aparecem; Heal Powder aparece em HP/PP Restore. Testado em emulador (ROM em chinês e build em inglês).

*Fonte:* D-1495; as flags de bolso de batalha desses itens são 0 nos dados de itens (a/0/1/7, idênticos nas duas ROMs). Nota de trabalho: work/notes/status_healers_rc5.md.

### Pokémon de Treinadores com Abilities incomuns

**Alguns Pokémon de Treinadores têm uma Ability que sua espécie normalmente não pode ter**, por exemplo um Glalie que inicia granizo (Snow Warning) ou um Houndoom que traz sol intenso (Drought). A batalha usa a Ability do Treinador. Cerca de 165 dos 3.891 Pokémon de Treinadores do jogo; possivelmente intencional. Testado em emulador.

*Fonte:* D-1341; o registro de equipe do treinador armazena a Ability (observado para trainers 146 e 376). Lista completa: work/notes/docs_crossref.md §4.

### Pokédex para no No. 709

**A lista da Pokédex termina no No. 0709 (Kommo-o), e não existe modo National Pokédex.** Pokémon após esse ponto (e Pumpkaboo e Gourgeist) nunca ganham entrada na Pokédex, mesmo quando você os vê ou captura, e do No. 0504 em diante o número da Pokédex não é o número da National Pokédex. Seus Pokémon em si não são afetados. Testado em emulador (ROM em chinês e build em inglês).

*Fonte:* D-1523; tabela de ordem da dex a/0/7/4 file 12 (781 entradas); a verificação de modo Nacional (arm9 0x0202AA74) sempre retorna 0.
