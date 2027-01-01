# Problemas conhecidos

[← Índice do guia](README.md)

Estes são suspeitos bugs da hack original em chinês, encontrados ao ler os arquivos do jogo. A tradução mantém o comportamento da hack exatamente como ele é, então eles são relatados aqui, não corrigidos. Vários deles já vêm corrigidos no patch PT-BR. **Entradas marcadas com "Corrigido no patch PT-BR" não acontecem no patch atual; elas continuam listadas para quem joga a hack original em chinês.** A maioria ainda não foi confirmada dentro do jogo; as entradas que foram testadas em emulador informam isso.

Cada entrada explica o que você faria no jogo, o que dá errado e como evitar ou recuperar. A maior parte trata de um item, cena ou batalha perdidos. Alguns podem travar o jogo (uma derrota no Túnel de Pedra ou contra o Magcargo da Torre Pokémon, entrar na Cidade de Goldenrod em um estado incomum da história; a Batalha em Dupla da Loja de Departamentos com apenas um Pokémon já vem corrigida no patch PT-BR), e duas cenas gravam além do fim dos registros de história do jogo, invadindo os dados da sua Pokédex (veja [Registros de história fora do limite (dados do save)](#registros-de-história-fora-do-limite-dados-do-save)).

## Confira estes primeiro

Estas entradas podem travar o jogo, custar dinheiro ou itens, ou fechar uma missão ou batalha para sempre. Todo o resto nesta página é cosmético, a seu favor ou não pode acontecer em uma partida normal.

- **Podem travar o jogo:** [Derrota para o garoto do canto no Túnel de Pedra](#derrota-para-o-garoto-do-canto-no-túnel-de-pedra), [Derrota para o Magcargo da Torre Pokémon](#derrota-para-o-magcargo-da-torre-pokémon), [Travamento ao entrar na Cidade de Goldenrod](#travamento-ao-entrar-na-cidade-de-goldenrod).
- **Podem deixar você preso:** [Festa do S.S. Anne nunca começa](#festa-do-ss-anne-nunca-começa), [Sem Insistência quando um Pokémon fica sem PP](#sem-insistência-quando-um-pokémon-fica-sem-pp).
- **Grava nos dados da sua Pokédex:** [Registros de história fora do limite (dados do save)](#registros-de-história-fora-do-limite-dados-do-save).
- **Podem levar mais dinheiro ou itens do que deveriam:** [Oferendas da Torre Sprout](#oferendas-da-torre-sprout), [MO01 do Forno de Carvão](#mo01-do-forno-de-carvão), [Empréstimo de Pidgeot devolve outro Pidgeot](#empréstimo-de-pidgeot-devolve-outro-pidgeot).
- **Perdidos para sempre se você não agir antes:** [Desafio de Bruno na Cidade de Pewter](#desafio-de-bruno-na-cidade-de-pewter), [Missão do Charmander para quem começou com Pikachu](#missão-do-charmander-para-quem-começou-com-pikachu), [Prova da Virtude e o trevo de quatro folhas](#prova-da-virtude-e-o-trevo-de-quatro-folhas), [Prazo do roubo em Cerulean](#prazo-do-roubo-em-cerulean), [Invasão ao abrigo da Rota 5](#invasão-ao-abrigo-da-rota-5), [Magcargo da Torre Pokémon pode ser perdido](#magcargo-da-torre-pokémon-pode-ser-perdido), [Treinadores ignorados na Torre Pokémon somem](#treinadores-ignorados-na-torre-pokémon-somem), [Gyarados da Misty e as provas do Ginásio de Viridian](#gyarados-da-misty-e-as-provas-do-ginásio-de-viridian), [Trocar de lado no conflito da construção](#trocar-de-lado-no-conflito-da-construção), [Nadadora♀ Marina e a entrega para o Dragonair](#nadadora-marina-e-a-entrega-para-o-dragonair), [Derrota no telhado de Celadon](#derrota-no-telhado-de-celadon), [Frutas Sitrus e o concurso de comida](#frutas-sitrus-e-o-concurso-de-comida), [Prazos dos doces da vovó](#prazos-dos-doces-da-vovó), [Cynthia e Steven na Cidade de Fuchsia](#cynthia-e-steven-na-cidade-de-fuchsia), [Misty some do Ginásio de Cerulean](#misty-some-do-ginásio-de-cerulean), [MT14 Nevasca](#mt14-nevasca), [Onix de Cristal](#onix-de-cristal), [Casal da pichação em Cinnabar](#casal-da-pichação-em-cinnabar), [MT86 Nó de Grama](#mt86-nó-de-grama), [Derrota para Deoxys](#derrota-para-deoxys), [Envelope vermelho dos motoqueiros e Irmãzona](#envelope-vermelho-dos-motoqueiros-e-irmãzona), [Garoto do Wooper em Cherrygrove e o caçador do trevo](#garoto-do-wooper-em-cherrygrove-e-o-caçador-do-trevo), [Aula da Academia Pokémon e Jovem Ward](#aula-da-academia-pokémon-e-jovem-ward), [Derrota para Goh na Caverna União](#derrota-para-goh-na-caverna-união), [MO08 e o quiz do Sr. Pokémon](#mo08-e-o-quiz-do-sr-pokémon), [Brock no Museu de Pewter e a Chikorita da Rota 30](#brock-no-museu-de-pewter-e-a-chikorita-da-rota-30), [Koume, Sakura e a caça aos insetos](#koume-sakura-e-a-caça-aos-insetos), [Capacete Rochoso e a caça aos insetos](#capacete-rochoso-e-a-caça-aos-insetos), [Missão do Purugly e a caça aos insetos](#missão-do-purugly-e-a-caça-aos-insetos), [Floresta do Tempo durante a caça aos insetos](#floresta-do-tempo-durante-a-caça-aos-insetos), [Batalhas no Mundo dos Sonhos antes do velho](#batalhas-no-mundo-dos-sonhos-antes-do-velho), [Cena das feras na Torre Queimada e o líder da expedição](#cena-das-feras-na-torre-queimada-e-o-líder-da-expedição) (e as três feras), [Pedra do Jirachi e o contador da história](#pedra-do-jirachi-e-o-contador-da-história), [Frutas Durin para o Spray Antienvelhecimento](#frutas-durin-para-o-spray-antienvelhecimento), [Treinadores do Ginásio de Blackthorn](#treinadores-do-ginásio-de-blackthorn).
- **Apenas uma chance (salve antes):** [Lugia: uma chance](#lugia-uma-chance), [Uxie, Mesprit e Azelf: uma chance](#uxie-mesprit-e-azelf-uma-chance), [Chatot do Petrel: uma chance](#chatot-do-petrel-uma-chance), [Raikou: uma chance](#raikou-uma-chance), [Dialga e Palkia: uma chance](#dialga-e-palkia-uma-chance), [Giratina após a visita de Lance](#giratina-após-a-visita-de-lance), [Arceus e Regigigas fora de alcance](#arceus-e-regigigas-fora-de-alcance).

## Da Cidade de Pallet à Cidade de Pewter

[Missões desta página](01-pallet-to-pewter.md)

### Missão do ladrão Mankey e cena do Blue em Viridian

**A cena do Blue na Cidade de Viridian poderia encerrar a missão do ladrão Mankey, mas na prática não pode.** Se a cena de despedida do Blue na Cidade de Viridian acontecesse enquanto a missão do Mankey ainda estivesse aberta, o Mankey desapareceria e a Bola Veloz seria perdida. Em uma partida normal, a cena do Blue sempre vem antes: ela bloqueia a única passagem para o norte a partir da guarita da Rota 1, antes que você consiga chegar ao zelador da iluminação pública. O tutorial da Rota 1 também já fechou o mesmo passo, então nada muda. Inofensivo. Testado em emulador (build em inglês): não dá para contornar o Blue, porque o caminho ao redor é um lago, e pisar no ponto dispara a cena dele.

*Fonte:* file 739 script 14 (bloco L3274, `SetFlag 1330` em @3339). Gatilho de passo em ≈1023–1026,266 (var 0x4075 == 0) atravessando o único caminho ao norte a partir da guarita da Rota 1; o zelador fica em ≈1019,255. As outras flags da missão (1335/1336) não são tocadas pela cena. Caminho lido dos dados de colisão do mapa (barrancos e obstáculos de MO não modelados). Emulador (work/build/harness/guide-review-20261006/ch01/mankey_blue_en/): a tentativa de contornar os objetos do Blue (≈1027–1028,266) para no lago; o gatilho reproduz 445#13/14/16/69/17.

### Versão não utilizada da missão do ladrão

**O jogo guarda uma versão não utilizada da missão do ladrão.** Nela, o Pikachu ou o Mankey foge e, na Rota 22, um homem furioso quer matar o Mankey ("Impedir?"). Nenhum jogador consegue vê-la. Uma dessas cenas não utilizadas chega até a tocar o grito de Arcanine para o Mankey, com a fala "Meowth: Meo-!". Inofensivo.

*Fonte:* file 739 scripts 27 (Pikachu foge, flag 1336) e 30 (Mankey foge; `PlayCry 59` Arcanine com msg 59 "Meowth: Meo-!", depois msg 63), e file 212 scripts 9, 10 (perseguição na Rota 22, msg 59 "Stop him?", msg 41/43). Nenhum objeto, coord trigger ou cabeçalho de script do mapa os utiliza (o cabeçalho de Viridian executa apenas script 9; o cabeçalho da Rota 22 apenas script 2). Corrigido: a lista antiga também citava os scripts 26 e 31 do 739, que são cópias não utilizadas de dias da semana (limpam a flag 638 às quartas/sextas) e não fazem parte da missão.

### Empréstimo de Pidgeot devolve outro Pidgeot

**O empréstimo de Pidgeot na Floresta de Viridian devolve um Pidgeot diferente.** A guardiã das flores pega o seu Pidgeot emprestado. Quando ela o devolve, você recebe um Pidgeot fixo no Nv. 20 em vez do seu, embora ela diga que está devolvendo o seu. Empreste a ela um Pidgeot que você não se importe em perder (veja [Floresta de Viridian: empreste um Pidgeot a ela](01-pallet-to-pewter.md#floresta-de-viridian-emprestar-um-pidgeot-apenas-iniciais-de-pikachu)). Testado em emulador: o Pidgeot devolvido vem no Nv. 20, sem item, com OT em branco e ID No. 04336.

*Fonte:* file 115 L4827 (seleção da equipe), L5794 (devolução: `GiveLoanMon 6, 20, 75`, registro de troca 6); D-1392.

### Pedido de Pidgeotto ou Pidgeot

**Na hack em chinês, o mesmo pedido cita um Pidgeotto e depois um Pidgeot.** A guardiã das flores primeiro diz que precisa de um Pidgeotto, depois pede um Pidgeot, e apenas um Pidgeot é aceito. A tradução em inglês pede um Pidgeot nas duas falas. Cosmético.

*Fonte:* bank 0130#149 (比比鸟 Pidgeotto, depois 比雕 Pidgeot); file 115 L4877 aceita apenas espécie 18 (Pidgeot), caso contrário msg 153. Corrigido em inglês com aprovação do usuário (D-0540, D-1496).

### Aviso de apelido do Poliwag diz Poliwhirl

**Na hack em chinês, o jogo pergunta "Dar um apelido a Poliwhirl?" depois que você recebe um Poliwag.** Você recebe mesmo um Poliwag. O patch PT-BR pergunta pelo Poliwag. Cosmético. Um presente separado de Poliwhirl na mesma casa não pode ser alcançado.

*Fonte:* bank 0537#87; file 842 L6375 (`GiveMon 60` depois msg 87); o presente de Poliwhirl é script 9, inalcançável. Corrigido na base em inglês com aprovação do usuário (D-2282, D-1496).

### Cena de espionagem não utilizada na Rota 2

**Uma cena não utilizada na Rota 2 encerraria a missão das flores da Floresta de Viridian.** Os arquivos contêm uma cena em que Jessie, James e Meowth espionam você. Ela marcaria a etapa do Spearow na missão das flores como concluída, encerrando a missão (e seus 2 Meis) sem que fossem jogados. Jessie e James nunca aparecem na Rota 2, então a cena não pode começar. Inofensivo.

*Fonte:* file 169 script 4 (L354–L674) é o script de conversa dos objetos 14/15 da Rota 2 (sprites de Jessie/James), cuja hide flag é 1366 (a flag temporária sempre ativada da hack; limpa apenas por um instante em cutscenes); nada exibe os objetos 14/15. Ele termina com `SetFlag 1062`, que a guardiã das flores (file 115 L622) trata como missão concluída; a missão real define 1062 em file 115 @2800 após entregar 2 Meis (item 94).

### Encontros de Yellow e Cynthia pulam a checagem de par romântico

**Os encontros de Yellow e Cynthia não verificam para quem você se declarou.** Eles apenas verificam se você se declarou para alguém e se a rota da própria personagem não está bloqueada. Na prática isso não importa: todo final do Mundo dos Sonhos bloqueia todos os pares exceto quem você escolheu.

*Fonte:* files 739 L2297, 859 L715 verificam a flag global de declaração 1645 e a própria flag de bloqueio; bloqueios do Mundo dos Sonhos em file 898 L2046–L2638.

### Os dois Charmanders resgatados

**Os dois Charmanders resgatados compartilham o mesmo interruptor, mas isso não causa problemas.** O Charmander da Rota 2 que depois espera no Centro Pokémon de Pewter e o Charmander "da carta" na Rota 3 usam o mesmo interruptor de liga/desliga. O da Rota 3 nunca consegue aparecer mesmo (veja [Cidade de Pewter a Cidade de Vermilion](#da-cidade-de-pewter-à-cidade-de-vermilion)), e pegar o do Centro Pokémon o remove para sempre, como pretendido. Se você não o pegar, ele continua no Centro Pokémon após a Insígnia da Cascata.

*Fonte:* flag 1360 é a hide flag do objeto 13 do Centro Pokémon de Pewter (file 751 script 11, `HidePerson 13` quando pego). Limpa pelo resgate na Rota 2 Leste (file 170 @2290, @3013), ativada por file 170 @2630 e pela cena inalcançável da carta na Rota 3 (file 175 @2266); file 115 a ativa na configuração da Floresta de Viridian (@5712/@5763/@6977). A Insígnia da Cascata (file 758 @3887, após `GiveBadge 1`) ativa a flag 1367, que esconde apenas o Charmander de campo na Rota 2 Leste (zone 414 object 3) e o Treinador do Centro Pokémon de Pewter (object 12).

### Capanga da Rota 22 e Blue da Estrada da Vitória dividem um registro

**Derrotar o capanga da Rota 22 e ajudar Blue corretamente na Estrada da Vitória ficam salvos como uma coisa só.** Nenhum efeito visível foi encontrado: o capanga deixa a Rota 22 quando você passa pela Floresta de Viridian, e a cena da Insígnia de Brock reinicia esse registro muito antes da Estrada da Vitória, que o ativa novamente de qualquer forma. Inofensivo.

*Fonte:* flag 1521: ativada ao vencer o capanga da Rota 22 (file 212 script 8, @705, trainer 172; sua hide flag 1235 é limpa na Rota 1, file 168 @650, e ativada na cena da Floresta de Viridian, file 115 @5616), limpa pela cena da Insígnia de Brock (file 750 @651, após MT80), ativada ou limpa pela cena de Blue na Estrada da Vitória (file 109 @4273 / @10996). A declaração de Blue (file 109 L1025) exige que ela esteja ativada.

### Bola Amizade nunca é recolhida

**O fabricante de bolas de Bolota nunca recolhe a Bola Amizade que pede.** Você só precisa ter uma na Mochila, e continua com ela. Testado em emulador: após responder Sim para "Dar uma Bola Amizade a ele?" e toda a cena da Nidoran♀, a Bola Amizade continua na Mochila.

*Fonte:* file 170 L165 `HasItem 497` (Bola Amizade) sem nenhum `TakeItem` em todo o arquivo; D-1399. Emulador: `emu_harness.py hackbugs --case friendball` (ambas as ROMs).

### Morar junto com seu par

**Ir morar junto com seu par parece impossível para todo mundo.** Na etapa em que você confere a Mailbox no PC do andar de cima em casa, o jogo interrompe a verificação para todo jogador que já escolheu um inicial — ou seja, todo mundo — antes de olhar quem é o seu par. Assim, a carta de amor e as cenas de mudança depois dela nunca acontecem. Pelo mesmo motivo, a visita da Mãe na quinta etapa de cada par sempre reproduz a versão da Cynthia. Testado em emulador com Yellow como par: Cynthia vai até a casa, e o PC do andar de cima não faz nada na etapa da mudança.

*Fonte:* file 843 script 1 (PC do 2º andar, zone 64): em var 0x40B5 = 6 ele salta para L363, que verifica a flag 106 (pegou um inicial; ativada em file 738 @3946/@4080 e file 840 @238, nunca limpa) e vai para `End` em L4292. A etapa 7 só é definida dentro dos ramos dos pares após essa verificação (file 843 @1668/@1911/@2159/@2400), então a cena da etapa 8 (file 843 script 4, tabela de quadros 0x40B5 = 8; também testaria 106 antes e rodaria a versão da Cynthia, L1041) não pode ser alcançada. A visita da Mãe na etapa 5 de cada par (file 736 script 4, tabela de quadros 0x40B5 = 5) também testa 106 primeiro e roda a versão da Cynthia (L559) (D-1391). Emulador: `emu_harness.py guide0107 --case mom_visit,living` (com 106 limpa como controle, a visita da Yellow e a carta de amor acontecem).

### Incompatibilidades de Romance Mail

**Os pedidos de Romance Mail não batem com o que é recolhido.** Se fosse possível chegar à mudança, alguns pares pediriam uma Mail e levariam outra, e duas dessas Mails não podem ser obtidas em lugar algum. Red nem sequer tem cena de carta de amor. Isso só importa se a mudança algum dia se tornar alcançável (veja a entrada acima). Corrigido no patch PT-BR para as cenas da Cynthia na casa na Cidade de Pallet: ela agora recolhe a Carta Neve que pede e sua resposta "Agora não posso" exibe sua própria fala. O "Descansar um pouco" da Cynthia tem entrada própria na [Floresta Ilex e na Cidade de Goldenrod](#floresta-ilex-e-cidade-de-goldenrod).

*Fonte:* carta de amor no PC do 2º andar (ramos de file 843 L363): Yellow verifica e recolhe Carta Coração (143, L1345/@2836); Green verifica e recolhe Carta Grama (137, L1372/@3234); Misty verifica Carta Grama (137, L1399) mas recolhe Carta Bolhas (139, @3637); Cynthia verifica Carta Neve (144, L1318) mas recolhe Carta Coração (143, @2438). "Descansar um pouco" do 1º andar (file 842 script 15): Yellow 143/143, Green 137/137, Misty 139/139, Cynthia verifica 144 (L7063) mas recolhe 139 (@8417). Red não tem ramo de carta de amor, e o menu do script 13 dele não tem a opção "Descansar um pouco" (537#210 inalcançável). Carta Bolhas e Carta Neve não têm fonte no jogo (site/src/data/items.json: sem fontes) (D-1398, D-1343).

### Prova da Virtude e o trevo de quatro folhas

**A prova da Virtude da Yellow compartilha um interruptor com a história do trevo de quatro folhas na Ilha Cinco.** Falar com o examinador da prova da Virtude na porta do Ginásio de Viridian, antes de ter ajudado a Yellow, esconde o Treinador doente na Ilha Cinco e impede a cena do caçador de trevos. Ele volta após a cena com o velho monge na casa ao lado da balsa da Ilha Um (veja [Ilha Cinco: o trevo de quatro folhas](05-saffron-cinnabar.md#ilha-cinco-o-trevo-de-quatro-folhas-fale-por-ele)). Se você falar com o examinador de novo após essa cena, antes de ajudar a Yellow e antes da cena do trevo, o Treinador doente some outra vez. Por segurança, ajude a Yellow logo após falar com o examinador, ou conclua a cena do trevo na Ilha Cinco antes de ir ao Ginásio de Viridian. Na direção inversa, a cena do trevo pode fazer a Yellow pedir ajuda na Cidade de Viridian mesmo se você nunca tiver encontrado o examinador. Não confirmado no jogo.

*Fonte:* flag 1228 é a hide flag do Treinador doente na Ilha Cinco (file 58 object 23) e trava a cena do caçador (file 58 script 15, L543/L571: ativada → L2051, linha 70 ou 69). Ativada pelo examinador da Virtude em toda conversa enquanto a flag 1695 (Yellow ainda não ajudada) está ativada (file 741 @1226), pela cena do trevo (file 58 @4421) e seu desfecho (@7736); limpa pela cena do monge na casa da balsa (file 737 @3408, executa enquanto a flag 1604 está limpa). Yellow (file 739 script 11, L621) oferece "Help her out?" enquanto 1228 está ativada. Corrigido: a entrada antiga dizia que a flag escondia um objeto no 2º subsolo da Caverna União; nenhum objeto da Caverna União usa 1228.

### Academia Pokémon reinicia após a missão das Bolotas

**Concluir a missão do fabricante de bolas de Bolota faz a Academia Pokémon voltar ao estado inicial.** Para quem começou com Pikachu e não tem a missão das Bolotas, a cena da Equipe Rocket na Floresta de Viridian faz o mesmo. Depois disso, o professor (Earl) volta a pedir que você derrote os dois intercambistas, embora Steven e Cynthia já tenham ido embora (então quem nunca fez esse desafio não consegue mais concluí-lo agora), e dois alunos voltam para as falas de antes da saída da Cynthia. Cosmético.

*Fonte:* flag 1057 é tanto a flag de "Encomenda + Rota 22 concluídas" (ativada por file 738 @1651 / file 212 @1931 / file 739 @985, junto com a hide flag 1244 dos estudantes) quanto a hide flag do homem das Bolotas (casa nordeste de Pewter, file 754 object 3). A missão dele a limpa em ambos os desfechos (file 170 @3782 recusa, @4355 sucesso), assim como o ramo de inicial Pikachu na cena da Floresta de Viridian (file 115 L5748 → L6969, @6973). A Academy (file 859) verifica 1057: script 1 L111 (ativada → menu de aulas; limpa → desafio dos intercambistas, estudantes escondidos por 1244 que segue ativada), script 4 L222 e script 8 L455 (falas dos alunos).

## Da Cidade de Pewter à Cidade de Vermilion

[Missões desta página](02-pewter-to-vermilion.md)

### Charmander da carta na Rota 3

**O Charmander "da carta" na Rota 3 nunca aparece.** Sua batalha selvagem (Nv. 15) e sua carta não podem ser alcançadas. A versão com Ralts da mesma cena funciona. Efeito colateral: o Charmander do Centro Pokémon de Pewter não é removido por ela (veja [Cidade de Pallet a Cidade de Pewter](#da-cidade-de-pallet-à-cidade-de-pewter)).

*Fonte:* file 175 object 4 (script 7, L2160) fica escondido pela flag 1366, a flag temporária que a hack mantém ativada e só limpa por um instante em cutscenes. Nada exibe o objeto 4. A cópia do Ralts (object 3, flag 1361) funciona.

### Cena não utilizada do bloqueio na Rota 3

**Uma cena não utilizada na Rota 3 teria sido um segundo caminho para passar pelo bloqueio do Monte Moon.** Nela, Steven se juntaria ao grupo do bloqueio direto da Rota 3. Nada no jogo a inicia, então vencer Steven no Museu de Pewter e depois falar com ele dentro do Monte Moon é o único jeito. Inofensivo.

*Fonte:* file 175 script 14 (mesmas falas da conversa com Steven dentro da caverna, file 133) ativaria 1312, limparia 1358 (Steven no bloqueio) e esconderia os objetos 26/27; nenhum objeto, coord trigger (a Rota 3 tem só o script 17) ou script de mapa a executa. O caminho funcional: vencer no Museu de Pewter limpa 1312 (file 753 @4110), a conversa com Steven dentro do Monte Moon ativa 1312 e limpa 1358 (file 133 @1598/@1602).

### Desafio de Bruno na Cidade de Pewter

**Perder para Bruno na Cidade de Pewter ainda conta como concluído.** Ele nunca oferece o desafio de novo, vencendo ou perdendo, e deixa a Cidade de Pewter para sempre depois do bloqueio do Monte Moon. Salve antes de falar com ele. Possivelmente intencional (um desafio de tentativa única).

*Fonte:* file 751 L616 ativa a flag do desafio 1328 antes da batalha (script 8, L323 → L601 elogio). 1328 volta a ser limpa pela cena da Molly nas Ruínas de Alph (file 51 @4281), mas Bruno e seu Pupitar (objetos 10/11 do Centro Pokémon de Pewter) ficam escondidos pela flag 1311, ativada no fim do bloqueio do Monte Moon (file 7 @2938, file 9 @5498) e nunca limpa, então o desafio não pode voltar.

### Missão do Charmander para quem começou com Pikachu

**Jogadores que começaram com Pikachu podem perder a missão do Charmander sem aviso.** Conquistar a Insígnia da Cascata remove o Treinador no Centro Pokémon de Pewter que dá início a ela. Faça essa missão antes do Ginásio da Misty (veja [Cidade de Pallet a Cidade de Pewter](01-pallet-to-pewter.md)).

*Fonte:* file 758 L3887 ativa a flag 1367.

### Catador de cogumelos da Rota 9 para quem começou com Pikachu

**Jogadores que começaram com Pikachu nunca encontram o catador de cogumelos da Rota 9.** Jogadores com outros iniciais o encontram desde o começo. Para quem começou com Pikachu, ele é removido na cena da Praça do Monte Moon e nada o traz de volta.

*Fonte:* sua hide flag 2274 é ativada pelas batalhas contra a Rocket no Monte Moon (file 7 @2056), limpa no fim do bloqueio (file 7 @2930) e ativada novamente só para iniciais Pikachu na cena da Praça do Monte Moon (file 9 @5969). Nada a limpa depois disso.

### Registros de batalha do Monte Moon reutilizados

**Dois registros de batalha do Monte Moon são reutilizados mais tarde.** Um é reutilizado pelo Ímã que um morador da Cidade de Vermilion entrega após o conflito no canteiro de obras. Pegá-lo antes do Monte Moon é impossível, porque a Cidade de Vermilion não pode ser alcançada antes de liberar o bloqueio do Monte Moon. O outro é reutilizado pela cena de presente do Lt. Surge após a Insígnia do Trovão, e também é o que faz o Teddiursa fujão aparecer na cozinha do S.S. Anne durante a festa. Se você pudesse sair do navio depois que o Teddiursa foge e ganhar a Insígnia do Trovão antes de buscá-lo, o Teddiursa sumiria. Busque o Teddiursa assim que ele fugir. Não confirmado no jogo.

*Fonte:* file 774 L1545/@4127 (morador da Cidade de Vermilion, exige a flag do conflito da construção 1056; entrega o item 242 Ímã) usa 2271 como sua flag de "entregue". A cena pós-Insígnia de Lt. Surge (file 776, L1351 → @1518; entrega o item 236 Bolas de Luz, ou 83 Pedras do Trovão para iniciais Pikachu, além do número dele) ativa 2272. Ambas são limpas no fim do bloqueio (file 7 @2918/@2922). 2272 também é a hide flag do Teddiursa da cozinha no S.S. Anne 1º subsolo (file 162 object 14, script 5; ativada quando você fala com ele, @1646), limpa quando ele foge na festa (file 156 @1726). Corrigido: o Ímã não é o presente do Lt. Surge.

### Prazo do roubo em Cerulean

**O roubo de Cerulean não pode ser concluído após a cena da Sabrina na Torre Pokémon.** Se você não tiver derrotado o capanga da Equipe Rocket na Rota 24 até lá, o Estojo de MTs e MT28 ×5 são perdidos. Se você o derrotou mas não voltou até o policial, apenas as 2 Frutas Cheri são perdidas. Conclua o roubo antes de fazer a Sabrina rir na Torre Pokémon.

*Fonte:* a cena da tomada ativa 1024 ("caso encerrado", file 17 @12111) e esconde o capanga (1033, @12115). O homem tonto (file 756 script 16) verifica 1039 e 1024 antes, então o único código que traz o capanga de volta (756 @2131, `ClearFlag 1033`) nunca mais é alcançado.

### Invasão ao abrigo da Rota 5

**Dá para passar ao redor da invasão ao abrigo da Rota 5, e ela fecha na mesma cena da Sabrina.** A invasão começa quando você atravessa um ponto cerca de 11 passos ao norte da porta do abrigo; descer por qualquer uma das faixas laterais pula a cena. Ela só pode começar depois da Insígnia da Cascata da Misty. Se a invasão não tiver acontecido até a cena da Sabrina na Torre Pokémon, ela é perdida: o Bulbasaur e o Growlithe na Rota 5 somem e não há recompensa.

*Fonte:* coord trigger da Rota 5 script 3 em x 1297–1302, z 160 (var 0x409E == 0), 11 passos ao norte da porta da Casa da Rota 5 (1297,171); faixas laterais x 1291–1293 e x 1306–1308; vindo do norte, o caminho central desce um barranco (z 159) direto na linha do gatilho (colisão reverificada em 2026-10-06). A cena da Praça do Monte Moon define 0x409E = 1 (file 9 @5616) e a cena da Insígnia da Cascata volta para 0 (file 758 L8030, @8044), então o gatilho só fica armado após a Insígnia. Na tomada, file 17 L12165 testa 0x409E ≠ 1, depois ativa 1043, limpa 1045 e 305, define 0x409E = 1 e ativa 1037/1038 (o Bulbasaur e o Growlithe, objetos 0/3 da Rota 5).

### Foto da Misty no Cabo de Cerulean

**A foto da Misty no Cabo de Cerulean nunca aparece para quem não se declarou para ela.** Depois da sua entrada final no Hall da Fama, a Misty deveria aparecer na ponta do Cabo de Cerulean, na Rota 25, para uma foto amigável caso você nunca tenha se declarado para ninguém ou o romance com ela esteja fechado. O jogo parece liberá-la apenas durante uma hora da tarde, mas a verificação foi escrita de modo que ela fica escondida em todas as horas. Nada mais a faz aparecer lá. Jogadores na rota de romance da Misty recebem a foto do encontro dela normalmente. Testado em emulador: às 12:00, 14:00 e 15:00 ela não está lá.

*Fonte:* script de mapa do file 216 (scripts on-load de cabeçalho 4/9 → L3164): após flag 2261, se flag 1645 estiver limpa ou 2142 ativada ele vai para L8294: `ScrCmd_522` → `CompareVarToValue 0x4000, 14` → `GoToIf ≠` L8288 (`SetFlag 598`), depois o mesmo para 15, então 598 (hide flag do objeto 35 da Rota 25, Misty, script 41 → L7584 foto amigável, `CameronPhoto 84`) fica sempre ativada. ScrCmd_522 é lido como a hora: file 172 (script 13) compara com todos os valores 0–23. Apenas file 758 @6735 limpa 598 (início do encontro com a Misty), e o script do mapa a ativa novamente ao entrar (D-1441).

### Placa da Cidade de Pewter

**A placa da cidade da Cidade de Pewter diz "Se quiser aprender, volte quando quiser."** A hack aponta a placa para uma fala do tutor de Garra de Metal em vez do texto próprio da placa. Cosmético; o chinês faz a mesma coisa.

*Fonte:* D-1354; file 748 script 4 `DirectionSignpost` msg 20 = bank 0453#20 (fala do tutor, também `NPCMsg 20` no script 31). A string é compartilhada, então não pode ser alterada só para a placa.

## Da Cidade de Vermilion à Cidade de Celadon

[Missões desta página](03-vermilion-to-celadon.md)

### Vermilion Fan Club: Green e Red

**Green e Red nunca aparecem no Vermilion Fan Club.** Suas duas falas (uma por gênero do jogador) e o Ivysaur ao lado deles não podem ser vistos. Inofensivo.

*Fonte:* file 780 objects 6 (Green/Red, script 12, `GenderMsgBox 22, 23`) e 7 (Ivysaur, script 11) são escondidos pela flag 1366, a flag temporária que a hack mantém ativada; nada neste mapa a limpa.

### Preço da MT no S.S. Anne

**A loja do navio S.S. Anne exige $400 na checagem, mas cobra $4,000.** Com $400–$3,999 você ainda consegue comprar e seu dinheiro cai para $0 (testado em emulador: $1,000 → $0, $5,000 → $1,000). O menu diz "MT63" (em chinês também), mas você recebe **MT21 Frustração**. **Corrigido no patch PT-BR:** a loja recusa se você tiver menos de $4,000. Na hack original, tenha pelo menos $4,000 antes de comprar.

*Fonte:* file 156 L4328 `HasEnoughMoneyImmediate 400`, L4349 `SubMoneyImmediate 4000`; bank 252#31 ("Frustração MT63, $4000"); item 348.

### Festa do S.S. Anne nunca começa

**No S.S. Anne, entregar o Mel da garota cedo demais, ou falar com o Blue primeiro, deixa você preso no navio.** A festa só é anunciada se você entregar o Mel à garota depois de batalhar com o senhor no salão principal ("este velho aqui"). Se você entregar antes dessa batalha, ou falar com o Blue no salão antes de entregar (ele começa uma batalha na hora), a festa nunca começa, o sequestro nunca acontece e você não pode sair: o marinheiro na saída não sai do lugar e perder uma batalha manda você de volta ao salão. Salve antes de embarcar, batalhe com o velho primeiro e deixe o Blue para depois que a festa for anunciada. O Capitão não entrega MO01 nesta viagem; o novo capitão do S.S. Anne entrega depois (após a Insígnia da Sabrina), e Cortar não é necessário antes disso. Testado em emulador. Veja [S.S. Anne: o mel do Teddiursa e o sal](03-vermilion-to-celadon.md#ss-anne-o-mel-da-teddiursa-e-o-sal-inicia-a-festa).

*Fonte:* D-1549. O registro "antes da festa" do navio (flag 1440) nunca é ativado antes do sequestro (apenas 156 @6350); com ele limpo, os ramos da festa do velho e do Blue (156 L4604 / L4502) ativam os registros que o script do Mel da garota verifica (1424 "conheceu o Capitão" → anúncio em 161 L1535; 1423 "Mel entregue" → apenas o agradecimento dela). Emulador: `emu_harness.py vqueue --case ssanne_story` (variantes oldboy_first, honey_first, blue_first), ROM CN e build EN.

### Grito do Walrein do Archie

**Archie diz "Walrein", mas você ouve o grito do Wailord.** Cosmético.

*Fonte:* file 157 L853/L1392, `PlayCry 321` (Wailord).

### Registros do S.S. Anne reutilizados

**Vários registros do S.S. Anne são reutilizados em outros lugares, sem prejuízo.** Eles são reiniciados quando a festa do S.S. Anne começa, e os outros lugares que os usam vêm mais tarde na história, então nada perceptível foi encontrado. A batalha de festa do cavalheiro com Raticate também mantém o Treinador de Flareon e seu Flareon na Rota 7 fora de vista até o combate de treino da Misty lá, que é a ordem pretendida. O presente de Pedra da Água do avô e essa batalha acontecem ambos no navio antes que você possa sair dele, então nunca vêm depois da cena da Rota 7.

*Fonte:* 1516 é a flag da Pedra da Água do avô (file 161 L1235–L1269, item 84) e a flag de batalha do Cavalheiro Norris (file 156 script 31, L1816/L1866, trainer 156); ela é limpa quando a festa começa (file 157 L582, file 161 L1933) e pela cena da Rota 7 (file 186 L1799), e também é a hide flag dos objetos 6/7 da Rota 7 (homem do Flareon e Flareon, scripts 5/7). 1421–1425 são limpas no início da festa (157 L562–L578, 161 L1913–L1929) e reutilizadas pelo 3º andar da Estrada da Vitória (file 110 L5256/L5260), pelos mapas do Planalto Índigo que usam os espaços originais de Goldenrod 5º andar da Loja de Departamentos e Ecruteak Southwest House (files 900, 923; 1421/1422 são hide flags lá); 1423 também pela Cidade de Celadon (file 783, hide flag de Green e Ivysaur, objects 35/36) e Estrada da Vitória (file 109 L201); 1424 também pela tomada de Saffron (file 17 L12081), guarita da Rota 8 (file 189 L107), Cidade de Saffron (file 824 L6985, hide flag do object 3) e Silph S.A. (file 834 L6052); 1425 (bomba desarmada, file 162 L2154) é lida pela cena do Celebi na Floresta Ilex (file 52 L4247). O avô (file 161 object 0, hide flag 534) fica escondido do início da festa em diante (157 @546, 161 @1897; 534 nunca é limpa); Norris (156 object 35, hide flag 1440) do sequestro em diante (156 @6350; 1440 só é limpa no início da festa). O garçom (156 script 30, L1602–L1661) exige 1423, 1424 e 1516–1519, então a batalha de festa de Norris é obrigatória e 1516 permanece ativada até a cena da Rota 7 (186 L1799).

### Cópia não utilizada da cena do Regice

**O jogo guarda uma cópia não utilizada da cena do Regice no Túnel de Pedra.** Inofensivo.

*Fonte:* file 129 script 23 duplica script 22 (Regice, `GiveMon 378, 90`); apenas o script 22 tem um evento de placa (zone 342, bg em 18,115); nada usa o script 23.

### Cópia inalcançável da Caverna Escura

**Uma cópia inalcançável da Caverna Escura guarda cenas sobrando.** Nada leva até ela. Inofensivo.

*Fonte:* file 964 (Caverna Escura, lado da Rota 31, map/zone 176). Nenhum warp nos dados de eventos de qualquer mapa leva a 176, e seu script referencia IDs de mensagem até 114 em um banco de 49 strings (338, compartilhado com a Usina Elétrica, file 196); o arquivo é um duplicado do file 960 da Rota 41 (o arquivo da Rota 41 no HeartGold original era 964) e seus IDs correspondem ao banco 735 da Rota 41.

### Catador de cogumelos fica com seu Repelente

**O catador de cogumelos da Rota 9 nunca recolhe seu Repelente.** Ele pede um Repelente, mas tenta recolher Encomenda do Carvalho em vez disso, então você fica com o Repelente e ganha o Zinco de graça. (Quem começou com Pikachu nunca o encontra; veja [Cidade de Pewter a Cidade de Vermilion](#da-cidade-de-pewter-à-cidade-de-vermilion).)

*Fonte:* file 190 verifica o item 79 (Repelente) mas executa `TakeItem 484` (Encomenda do Carvalho) em L5333.

### Verificação de Insígnia da Marisa

**Marisa na Rota 11 pede sete Insígnias, mas só verifica a Insígnia do Pântano.** Ela só aparece depois da cena do Deck de Observação da Torre de Rádio na Cidade de Goldenrod, muito tempo depois de você já ter conquistado a Insígnia do Pântano, então isso não muda nada.

*Fonte:* file 197 script 13 L840 `CheckBadge 4` apenas (badge 4 = Insígnia do Pântano, entregue por Sabrina no file 826 `GiveBadge 4`); msg de recusa 97 ("pelo menos sete Insígnias"). Sua hide flag 759 só é limpa pela cena do Deck de Observação da Torre de Rádio (file 34 L6136, zone 190) e ativada em novo jogo (file 842 L4984).

### Verificação de Insígnia da Veterana Dawn

**Veterana Dawn na Rota 9 exige apenas a Insígnia do Pântano.** Ela pede para você voltar depois de ter "juntado mais algumas" Insígnias, mas a única Insígnia que verifica é a Insígnia do Pântano. Possivelmente intencional. Prioridade baixa. Testado em emulador: apenas com a Insígnia do Pântano ela aceita; com todas as outras Insígnias exceto essa ela recusa.

*Fonte:* file 190 script 20 L1252 `CheckBadge 4` (badge 4 = Insígnia do Pântano, file 826 `GiveBadge 4`) → L3929; msg de recusa 137; batalha `TrainerBattle 977` em L5932 (Batalha em Dupla 977 ×2 em L5992). Object 33 não tem hide flag (D-1444).

### Derrota para o Magcargo da Torre Pokémon

**Perder para o Magcargo na Torre Pokémon trava o jogo.** A batalha não manda você para um Centro Pokémon: o jogo tenta recomeçar a luta sem voltar para o mapa, e a tela fica preta. Cure-se e salve antes de desafiá-lo, e garanta que consegue vencer. Testado em emulador (ROM em chinês e build em inglês).

*Fonte:* file 17 L2529 `WildBattle 219`; em derrota L2546 salta de volta para L2519. Observado (`emu_harness.py guide0813 --case magcargo`, equipe só com Borrifada): após a derrota o script executa L2519 `TouchscreenMenuShow` novamente e nunca chega ao segundo `PlayCry`/`WildBattle`; o campo não retorna, a tela fica preta por 3.000 quadros com apertos de A/B/START (CPU em loop em 0x01FF8030). Mesmo mecanismo do garoto do canto no Túnel de Pedra (D-1548): uma batalha roteirizada perdida não restaura o campo (D-1560).

### Magcargo da Torre Pokémon pode ser perdido

**É fácil perder o Magcargo da Torre Pokémon.** Derrotá-lo, capturá-lo ou fugir o remove para sempre, assim como sair do andar por qualquer escada antes de lidar com ele. Responder Não para "Capturar?" é seguro enquanto você permanecer no andar. O aviso não alerta você disso. Capture-o na primeira tentativa.

*Fonte:* file 17: a cena da Equipe Magma que o revela (ramo de script 31, L2459–L2517) ativa sua hide flag 1155 em L2493 sem escondê-lo (ele estava visível desde que a cena do Cubone do Sr. Fuji limpou 1155, file 769 L2399), então qualquer recarregamento o esconde; o Magcargo é object 8 (script 10, aviso de captura L671 → L2519). Um nocaute, captura ou fuga ativa 1155 novamente e o esconde (L2553); só a derrota reinicia a luta. Fora isso, 1155 só é ativada pelo resgate no Túnel de Pedra (file 129 L1109) e limpa pela casa do Sr. Fuji (file 769 L2399), ambos anteriores.

### Treinadores ignorados na Torre Pokémon somem

**Treinadores da Torre Pokémon que você ainda não enfrentou desaparecem depois que você derrota os dois capangas da ilusão.** Médium Colette (no andar do Blue) e as ilusões de "Prof. Carvalho", "Archie" e "Petrel" somem na próxima vez que um andar carregar, por exemplo após subir ou descer uma escada, e suas batalhas são perdidas. Nenhum deles tem item. Enfrente-os na subida. "Mãe" bloqueia o caminho, então você sempre já a derrotou até lá. Testado em emulador (ROM em chinês e build em inglês).

*Fonte:* flag 1155 é a hide flag dos objetos da torre 3 (Colette, trainer 220), 5 ("Prof. Carvalho", 232), 9 ("Mom", 207), 10, 12 ("Archie", 231) e 13 ("Petrel", 230), além do Magcargo; a cena dos capangas da ilusão a ativa em file 17 L2493 (veja a entrada acima). Emulador: work/build/harness/guide-review-20261006/pass2-B/tower_{cn,en}_set (objetos 3, 5, 9, 10, 12, 13 escondidos, 11 visível) e tower_en_clear (todos visíveis).

### Contador de romance e Torre Pokémon

**O contador de encontros de romance também é o contador da história da Torre Pokémon, sem prejuízo.** Vencer Blue na Torre Pokémon é obrigatório: a cena do QG da Equipe Rocket só começa depois disso. O mesmo contador depois comanda a cena da Rota 25 e os encontros do pós-jogo, que vêm muito depois, e a cena da torre não pode ser repetida.

*Fonte:* vencer Blue na torre define var 0x40B5 = 1 (file 17 L3796); o coord trigger do 3º subsolo do QG da Equipe Rocket (file 91, script 1 em 38,23) exige 0x40B5 == 1, e script 22 define 2 (L2562). A Rota 25 define 3 (file 216 L12222); os scripts de encontro (739, 758, 859, 228, 809, 843, 842, 736) usam 3–11 e exigem o Hall da Fama final (ex. 739 L2286, flag 2261). Nunca volta a 0. Nota à parte: o portão da Zona do Safári ainda mantém o coord trigger original do Parque dos Amigos em 0x40B5 == 0 (file 809, script 4), que não pode disparar depois que a torre for concluída.

### Reinício do registro da tarefa da Sabrina na torre

**Duas cenas posteriores reiniciam o registro da tarefa da Sabrina na Torre Pokémon, provavelmente sem prejuízo.** Responder Não ao plano da Sabrina na Rota 8 durante a tomada da Equipe Rocket e a cena pós-jogo da Rota 25 com Misty, Brock e Curtis reiniciam esse registro. Quando qualquer uma das duas pode acontecer, a Sabrina já saiu da torre, então a tarefa acabou, e a própria cena dela no Ginásio de Saffron depois que Saffron é libertada reinicia o registro de qualquer jeito.

*Fonte:* flag 1504 é ativada quando ela passa a tarefa (file 17 L7426) e verificada por ela e pelos Ghosts da torre (L1372, L1487, L1563, L1612). É limpa na Rota 8 (file 188 script 16, ambas as respostas "Não" → L1957; com 1504 limpa a conversa seguinte só repete a pergunta, L626 → L1792, e Sim ainda prossegue), na Rota 25 (file 216 script 41 L11142, ativada de novo em L11203; ali a flag é reutilizada como registro do Curtis, file 216 L2497, L2533, L2603), no Ginásio de Saffron (file 826 L920) e no file 912 L3775 (zone 228, Caverna Cerulean). A tomada esconde a Sabrina da torre (file 17 L12069, object 38, hide flag 1100).

### Garota da Rota 11 e Swablu

**A garota da Rota 11 pode lamentar um Swablu que você nunca viu ser levado.** Se você pulou a invasão ao abrigo da Rota 5, ela chora "Levaram o Swabluzinho!", mesmo essa cena nunca tendo acontecido. Cosmético.

*Fonte:* file 17 L12165–L12204 (alternativa da tomada quando var 0x409E ≠ 1) limpa 1045 mas deixa a hide flag 1160 do Swablu ativada (ativada para todos na cena da Praça do Monte Moon, file 9 @5578; só a invasão a limpa, file 179 L1538). A garota (file 197 script 8, object 1) então segue L684 → L1755 → 1160 ativada → L3111 (msg 88).

### Cenas não utilizadas de Zapdos e Fruta Lum

**Duas cenas não utilizadas permanecem nos arquivos.** Um Zapdos selvagem (Nv. 50) na Rota 10 e uma Fruta Lum do Squirtle da Rota 9 para jogadores que não escolheram Pikachu não podem ser alcançados; o Squirtle só aparece para iniciais Pikachu. Inofensivo.

*Fonte:* Rota 10 (file 191) script 4 (`WildBattle 145, 50`) não é usado por nenhum objeto ou placa. Rota 9 (file 190) script 6 L656 → L3284 entrega o item 157 apenas quando a flag 1288 (inicial Pikachu, ativada no file 738 L3891) está limpa, mas o Squirtle (object 10, hide flag 1096, ativada pela Praça do Monte Moon file 9 @5550) só aparece na cena da armadilha exclusiva de Pikachu (script 3, L164/L230) e sua continuação (coord script 5, resgate da Equipe Rocket, L4060 → L4624; só dispara depois que a cena da armadilha redefine var 0x40B0 para 0, L2459).

### Maldição antecipada de Lavender

**Chegar à Cidade de Lavender antes da cena do Prof. Hale no Túnel de Pedra iniciaria a maldição de Lavender antes da hora.** Todas as saídas a pé puxariam você de volta ("Uma força misteriosa puxou você!"), como na missão secundária da maldição, mas sem o preparo normal dela. Voar ainda tira você de lá. Em uma partida normal isso não acontece: antes dessa cena, a única entrada para a Cidade de Lavender é pelo Túnel de Pedra. O Snorlax adormecido fecha a Rota 12, os portões da Cidade de Saffron estão fechados e você ainda não consegue chegar à Cidade de Celadon nem à Rota 8.

*Fonte:* file 765 script 10 coord triggers (saídas norte, oeste e sul) disparam em var 0x40BA == 0, o valor desde o início do jogo. O resgate no Túnel de Pedra muda para 1 (file 129 L1189); a leitura da vidente volta para 0 para iniciar a maldição (file 771 L1082/L1386) e quebrar a maldição define 1 (file 771 L1208). Com 10 Talismã Puros compradas (flag 2003) a armadilha ainda puxa você de volta (765 L547–L592). A missão da maldição é descrita em 03-vermilion-to-celadon.md. Alcance (lido de scripts e colisão de mapas, não testado em jogo): os portões das Rotas 5/6 (files 182, 185, coord script 2) bloqueiam enquanto var 0x409F == 0, definido como 1 apenas pela passagem do portão da Rota 8 (189 L97); o portão da Rota 7 (187) bloqueia enquanto 0x40B9 == 0 (definido apenas por 795 L960); o portão da Rota 8 (189 script 2) só é acessível pela Rota 8; o grupo do Snorlax da Rota 12 (hide flag 1158, ativada apenas em 199 L1464) fecha a saída da guarita da Rota 11 (flood fill de colisão); os lados norte e sul da Rota 10 só se ligam pelo Túnel de Pedra ou pela água, e Surfar exige a Insígnia do Arco-Íris (D-1428).

### Gyarados da Misty e as provas do Ginásio de Viridian

**O Gyarados da Misty é perdido se você concluiu as provas antecipadas do Ginásio de Viridian.** O presente de Gyarados da Misty é para jogadores homens que escolheram Bulbasaur. Se um jogador assim encontrou Giovanni no fim dessas provas, ele nunca recebe o Gyarados. A despedida da Misty ainda diz "Pode ficar com aquele meu Gyarados", e diz isso para qualquer pessoa que tenha concluído as provas. A mesma confusão também bloqueia uma troca na Ilha Um (veja [Ilhas Sevii e Planalto Índigo](#ilhas-sevii-e-planalto-índigo)).

*Fonte:* o presente (file 172 script 28, L2415–L2513: exige flag 1289 = inicial Bulbasaur, jogador homem, e 1081 limpa; `GiveLoanMon 8, 20, 101`) ativa 1081, que file 741 script 7 L511 (checagem de virtude do Giovanni) também ativa; despedida em file 853 L3484 (1081 ativada → msg 106 "Keep that Gyarados of mine", senão msg 85). File 845 (Ilha Um) também usa 1081.

### Sala de leilão e Blastoise

**A sala de leilão chama um Blastoise solitário de "tão comuns quanto vira-latas de beira de estrada".** Se Blastoise for seu único Pokémon das linhas dos iniciais de Kanto, a verificação de "vender" deixa ele passar. Os outros Pokémon das linhas dos iniciais de Kanto funcionam. Use outro.

*Fonte:* file 798 L590–L742: espécies 1–8 desviam para L791, mas L742 `PlayerHasSpecies 9` não tem comparação nem desvio depois e cai direto em msg 9.

### Fotógrafo de rua de Celadon

**O fotógrafo de rua de Celadon nunca aparece.** Ele exigiria que o dia fosse terça-feira e sexta-feira ao mesmo tempo. O fotógrafo do 2º andar da Loja de Departamentos (sextas-feiras) funciona.

*Fonte:* file 783 L1984 limpa a flag 638 apenas se o dia da semana for 2 **e** 5 ao mesmo tempo (dois saltos "≠" para L4250), então ela segue ativada (638 é a hide flag compartilhada de todo fotógrafo de ponto, object 13 aqui). A cópia do 2º andar da Loja de Departamentos (file 788 L442, dia da semana 5 apenas) funciona.

### Amiga na invasão ao Ginásio de Celadon

**Na sua primeira tentativa de entrar escondido no Ginásio de Celadon, a amiga na porta é sempre a Misty, mesmo para quem começou com Charmander.** Jogadores com Charmander só veem a Green depois de uma tentativa fracassada. Cosmético.

*Fonte:* ambos os ramos no 5º andar da Loja de Departamentos limpam a hide flag 1174 da Misty (file 791 script 7: L983 → L1546 para flag 1287 = Charmander, senão L994), e a hide flag 1423 da Green ainda está ativada desde a batalha de festa contra Blue no S.S. Anne (file 156 @4524; exigida pelo garçom, 156 L1602). Após uma tentativa fracassada, file 783 L8258 limpa 1423 para jogadores de Charmander em vez disso (L8277); L7414 também a limpa.

### Pistas de Gloom do garçom Grant

**O garçom Grant exige as duas pistas do Gloom, não só uma.** Colete ambas antes de falar com ele.

*Fonte:* file 797 script 3 L91–L231: 1479 ativada → L212 exige 1480; 1480 ativada → L227 exige 1479; só então L311. Uma nota anterior dizia "1479 ou 1480".

### Agradecimento do homem das Eviolitas

**O homem das Eviolitas agradece por você ter expulsado a Equipe Rocket mesmo se você ainda não tiver feito isso.** Ele entrega os 5 Eviolitas a qualquer momento. Cosmético.

*Fonte:* file 783 script 4 (object 8, sem hide flag) verifica apenas sua própria flag 1523 antes de entregar item 110 ×5 (Eviolita).

### Registros das pistas de Gloom reutilizados

**Alguns registros das pistas de Gloom são reutilizados por cenas posteriores, provavelmente sem prejuízo.** Todas essas cenas acontecem depois da história da Cidade de Celadon, quando o garçom Grant não os verifica mais.

*Fonte:* 1479 é ativada pelo concurso de comida (file 803 L271) e pelo Ginásio do Bugsy (file 866 L4372); 1480 por file 787 L157 e pela cena pós-jogo do Cabo de Cerulean (file 216 L11158); 1481 por Celadon (file 783 L6068), Cabo de Cerulean (216 L11154) e Floresta Ilex (file 92 L6595, limpa L5797). O 3º andar da Estrada da Vitória limpa todas as três (file 110 L5422–L5430). Grant pula as verificações depois que a flag 1702 é ativada (file 797 L73).

### Fala de agradecimento do Lt. Surge

**Lt. Surge nunca diz sua fala de agradecimento por ficar do lado da lei.** Jogadores que ficaram do lado do Blue no conflito da construção também ouvem a fala dos moradores. Cosmético.

*Fonte:* a escolha de lado no Centro Pokémon de Vermilion ativa 1064 (Blue, file 777 L614) ou 1065 (Green, L651). A fala pós-Insígnia de Surge verifica 1064 (file 776 @917 → msg 18), mas o conflito da construção (file 774 script 44, L2664/L2668 e L4909/L4913) limpa ambas antes da batalha, e apenas 1065 é ativada novamente (L9403), então 478#18 é inalcançável (D-1393).

### Brock na Caverna dos Diglett

**Brock nunca aparece na Caverna dos Diglett.** Ele exigiria que a hora fosse 17, 18 e 19 ao mesmo tempo. Testado em emulador às 17:30, 18:30 e 19:30 após o Hall da Fama final: ele não está lá.

*Fonte:* file 5 L608 limpa sua hide flag 610 (object 7) apenas se `ScrCmd_522` retornar 17 **e** 18 **e** 19 (três saltos "≠" para L711) (D-1394). `ScrCmd_522` retorna a hora atual (observado em emulador às 0, 6, 7, 12, 18, 19 e 23 horas, `emu_harness.py guide0107 --case monday`); em toda a ROM ele só é comparado com valores 3–22.

### Tutor de Feixe Sinalizador no Túnel de Pedra

**O tutor do Túnel de Pedra que pede uma Bola Crepúsculo ensina Bola de Pólen, e a versão em inglês agora diz isso.** Ele é o Treinador que achava que Feixe Sinalizador iluminava cavernas (essa piada continua igual). Na hack em chinês, todas as falas ainda dizem Feixe Sinalizador, mas seu Pokémon aprende Bola de Pólen (um golpe especial do tipo Inseto, 90 de poder). Nesta tradução, a oferta, o aprendizado, o agradecimento, o esquecimento e a desistência citam Bola de Pólen, para que o texto bata com o que você recebe. Essa é uma alteração intencional e aprovada pelo usuário em relação ao diálogo chinês. Ele pega uma Bola Crepúsculo de qualquer forma. Testado em emulador na ROM em chinês: com três golpes e com quatro, o Pokémon aprendeu Bola de Pólen e uma Bola Crepúsculo foi recolhida.

*Fonte:* file 129 script 25 (object 33): `MonHasMove`/`SetMonMove` usam o golpe 676 (Bola de Pólen) em L4277, L5194 e L5360; o texto em chinês (142#133–#146) diz 信号光线 (Feixe Sinalizador, golpe 324); `TakeItem 13` (Bola Crepúsculo) em L5241 e L5484 (D-1338, D-2361, D-2386; `emu_harness.py hackbugs --case tutor`).

### Derrota para o garoto do canto no Túnel de Pedra

**Perder para o garoto do canto no Túnel de Pedra trava o jogo.** A batalha dele não manda você para um Centro Pokémon: o jogo continua com o diálogo do garoto disfarçado de "Pikachu" antes que o mapa tenha voltado, e a tela fica preta. Salve antes de falar com ele e garanta que consegue vencer. Testado em emulador (ROM em chinês e build em inglês).

*Fonte:* file 129 script 18 (object 17, → L2872): Jovem Willy (trainer 606, L2879); em derrota L2897 salta para L3782 (menu "Não jogue Poké Bolas nas pessoas!" do Criança Poké Ernie, trainer 194). Sim → L4368, Sim → L5166 ativa a flag 1554 de Ernie sem batalha; a flag 1966 de Willy segue limpa (D-1395). Em vez disso, observou-se: a derrota em `TrainerBattle 606 0 0 0` não restaura o campo antes de L3782, msg 46 nunca é exibida e a CPU acaba executando na memória heap (tela preta). Controles: `TrainerBattle 606 0 1 0` volta para o Túnel de Pedra; com `WhiteOut` depois, o jogador acorda no Centro Pokémon. `emu_harness.py guide0107 --case corner_kid`; D-1548.

### Trocar de lado no conflito da construção

**Trocar de lado após perder o conflito da construção em Vermilion bloqueia os dois pares.** Cada derrota manda você para um Centro Pokémon e permite escolher um lado de novo, mas o bloqueio de romance da sua primeira escolha continua ativo. Se você então escolher o outro lado, os dois pares ligados ao conflito ficam bloqueados. Só o desejo na Floresta da Ilha, na Ilha Seis, consegue desfazer isso (veja [Cidade de Saffron a Ilha Cinnabar](#cidade-de-saffron-a-ilha-cinnabar)). Mantenha sua primeira escolha. Parcialmente confirmado em emulador: o reinício e o bloqueio duplo foram observados; a batalha perdida em si não foi jogada (D-1555).

*Fonte:* a escolha é feita no Centro Pokémon de Vermilion (file 777 script 11): lado do Blue ativa 1064 + 2141 (L614), lado da Green ativa 1065 + 2153 (L651); nenhum limpa o bloqueio do outro. Uma derrota no conflito causa white out (file 774 L6321) e o reinício do conflito (774 L2623) mostra Green e Blue novamente (limpa 1058), então trocar ativa ambos (D-1397). Desfazer: file 55 L3017–L3075.

## Cidade de Celadon, Cidade de Fuchsia e Cidade de Saffron

[Missões desta página](04-celadon-fuchsia-saffron.md)

### Nadadora♀ Marina e a entrega para o Dragonair

**Derrotar Nadadora♀ Marina na Rota 41 antes da entrega da Poção Secreta mata o Dragonair.** A verificação de "tarde demais" da Ciclovia olha se você derrotou a Marina, provavelmente por engano, em vez de um motoqueiro da Ciclovia. Se você a derrotou, a entrega falha. A Rota 41 fica em Johto, então isso só importa se você deixar a entrega em aberto até lá. Faça a entrega da Poção Secreta antes de enfrentá-la.

*Fonte:* file 211 L530 verifica flag 1689 (trainer 329, Nadadora♀ Marina, Rota 41), não um motoqueiro da Ciclovia (1674–1682, 1687, 1692, 1693).

### Verificação na entrega da Poção Secreta

**A entrega da Poção Secreta não verifica se você está carregando uma.** O Guardião Baoba da Zona do Safári "pega" a Poção Secreta no portão da Ciclovia sem verificar se você a tem. Inofensivo em uma partida normal: a cena só começa enquanto você está na entrega, e não dá para descartar a poção.

*Fonte:* file 211 script 5 (portão da Ciclovia, zone 423): `TakeItem 464` em L289/L391/L460 sem `HasItem` antes. O mesmo script também ativa a flag 1207 (L201), que esconde Cynthia e Steven na Cidade de Fuchsia (veja abaixo).

### Verificação de Insígnia do Designer de Som

**O Designer de Som do Clube Game Freak pede todas as oito Insígnias de Kanto, mas só verifica a Insígnia da Terra.** Ele entrega os Sons de GB assim que você tiver a Insígnia da Terra do Giovanni, quaisquer que sejam suas outras Insígnias. Inofensivo.

*Fonte:* file 796 L476 `CheckBadge 7` (Insígnia da Terra, entregue por Giovanni em file 741 L2863), depois Sons de GB (item 502) em L865; msg de recusa 7.

### Derrota no telhado de Celadon

**Perder para Jessie & James no telhado de Celadon ainda conclui a missão de cuidados de Tony e Mary.** Você é enviado para um Centro Pokémon e perde o desfecho, mas a cena não repete, e a massagem da Suzie passa a ser grátis daí em diante. Só perder primeiro para o Beedrill faz a cena repetir. Salve antes de subir ao telhado se quiser ver o desfecho.

*Fonte:* file 792 define var 0x40D0 = 2 (@1530), ativa as flags 1544/1545 e limpa 1535 (L1933–L1945) antes de `TrainerBattle 460 461`; uma derrota causa white out (L2849). A cena do telhado é um coord trigger em 4,5 em var 0x40D0 == 0 (script 21); Suzie (file 794 L758) dá a massagem grátis no valor 2. Beedrill é o trainer 462; perder para ele deixa a var em 0, então a cena repete.

### Cena do telhado de Celadon antes da Rota 7

**Você pode chegar à cena do telhado de Celadon antes da cena da Rota 7, mas só em uma janela curta.** A cena do telhado deveria vir depois da cena da Rota 7 e da massagem grátis da Suzie, mas nada impede que ela aconteça antes se você alcançar o telhado primeiro. A Passagem Subterrânea permite pular a cena da Rota 7, porém suas portas só ficam abertas do bloqueio do Monte Moon até o resgate do Prof. Hale no Túnel de Pedra (quando você ainda não consegue alcançar a Rota 8), e novamente a partir da tomada de Saffron pela Equipe Rocket. Se isso acontecer, a cena posterior da Rota 7 e a massagem da Suzie preparam a cena do telhado de novo, então ela pode tentar repetir com Tony e Mary já ausentes. Outros caminhos até o telhado não foram verificados. Não confirmado no jogo.

*Fonte:* o coord trigger do telhado (file 792 script 21, em 4,5, var 0x40D0 == 0) pode disparar enquanto a var ainda está no valor inicial 0. A cena da Rota 7 a define como 1 (file 186 L1819, coord trigger em x 1271), a massagem da Suzie volta para 0 (file 794 L1402, só enquanto flag 1535 estiver ativada), o telhado define 2 (file 792 @1530). A saída da Passagem Subterrânea na Rota 7 (warp em 1261,247) fica a oeste do gatilho da Rota 7, mas um objeto bloqueador fica em cada porta da Passagem Subterrânea enquanto a flag 1226 estiver limpa (sua hide flag: Rota 5 object 22, Rota 6 objects 10/20, Rota 7 object 22 em 1261,248, Rota 8 object 9). 1226 é ativada (portas abertas) pela cena do bloqueio do Monte Moon (file 9 @5598) e pela tomada de Saffron (file 17 @12023), e limpa (portas fechadas) pelo resgate no Túnel de Pedra (file 129 @1141). A Rota 8 não pode ser alcançada antes do resgate (veja Maldição antecipada de Lavender). Emulador (ROM em chinês): na Rota 7 com 1226 limpa o jogador para abaixo do bloqueador; com ela ativada o mesmo trajeto entra na guarita (work/build/harness/guide-review-20261006/known-issues/C/). A cena do perfume da Erika em Celadon (file 783 L4521–L4612) encerra a missão: esconde Tony e Mary (1544/1545), limpa 1535 e define a var como 1, a menos que já seja 2.

### Frutas Sitrus e o concurso de comida

**Carregar dez ou mais Frutas Sitrus bloqueia silenciosamente o prêmio do concurso de comida.** A regra só é sugerida indiretamente ("comer todas as Frutas Sitrus que ganhar"). Guarde Frutas Sitrus extras no PC antes.

*Fonte:* file 803 L444 `HasItem 158 ×10` → L828 (msg de regras 13) em vez do prêmio em L465.

### Prazos dos doces da vovó

**Os doces da vovó para Shota têm prazos que ninguém menciona.** A entrega fecha quando a Equipe Rocket toma Cidade de Saffron, porque Shota desaparece. A recompensa da vovó (a Bola Mestra, ou 2 Doces Raros se você esconder a verdade dela) é perdida se você não tiver voltado para contar a ela antes de Saffron ser libertada. Faça os dois imediatamente.

*Fonte:* Shota (file 762 object 6) fica escondido pela flag 1226 (ativada na tomada, file 17 @12023; também ativada na cena do bloqueio do Monte Moon, file 9 @5598, e limpa pelo resgate no Túnel de Pedra, file 129 @1141, então ele fica lá do resgate até a tomada). A vovó é file 794 script 13: em var 0x40CF = 2 o menu dela entrega a Bola Mestra (item 1, L1108) ou 2 Doces Raros (item 50, L948). A libertação (file 834 @5994) define a var como 5, o que só mostra uma fala de encerramento (L861).

### Incenso de Moça Eve

**Moça Eve na Rota 13 oferece "incenso", mas entrega uma Semente Milagrosa.** Em chinês também diz incenso. Cosmético.

*Fonte:* bank 343#32 (熏香); file 201 L1818 entrega item 239 (Semente Milagrosa).

### Escamas de Coração de Lara

**Lara na Rota 14 promete "estas Escamas de Coração", mas entrega uma só Escama de Coração.** Em chinês diz a mesma coisa. Cosmético. Testado em emulador: chega exatamente uma Escama de Coração.

*Fonte:* bank 344#62 (这几个漂亮鳞片); file 202 L3529 entrega item 93 (Escama de Coração) ×1 (D-1502; `emu_harness.py hackbugs --case lara`).

### Cynthia e Steven na Cidade de Fuchsia

**Cynthia e Steven deixam Cidade de Fuchsia quando a Equipe Rocket toma Cidade de Saffron, e na ordem normal não voltam mais.** Eles aparecem quando você consegue a Insígnia da Alma, e a tomada os remove. Só a cena da Insígnia da Alma os traz de volta, então se você já tiver a Insígnia quando a tomada começar (a ordem usual), eles somem para sempre. Batalhe contra eles antes da ligação da Sabrina na Torre Pokémon.

*Fonte:* flag 1207 esconde ambos (Cynthia: file 804 object 34; Steven: file 119 object 8, prédio de entrada da Zona do Safári). Ela é ativada em file 17 L12127 (tomada), file 9 L5586 (Monte Moon) e file 211 @201 (entrega da Poção Secreta, parte da configuração única de Fuchsia, coord script 5 da guarita da Rota 18 em var 0x40D4 == 0, que sempre roda antes da sua primeira visita a Fuchsia e portanto antes da Insígnia da Alma), e a única limpeza está na cena da Insígnia da Alma do Koga (file 806 @1981; a Insígnia é `GiveBadge 5` em L407).

### Segundo final inalcançável da Silph S.A.

**Um segundo final da Silph S.A. com recompensas extras não pode ser alcançado.** Nele, Lance entregaria a você um **Partilha Exp. e 10 Doces Raros**. Em vez disso você recebe o Gravador VS. Em uma partida normal não dá para iniciá-lo: durante a tomada você só entra na sala do presidente como parte do desfecho, que o marca como concluído antes que você possa se mover de novo.

*Fonte:* file 795 script 7 (coord trigger em 9,11–13 na sala do presidente, zone 377, em var 0x40A6 == 0; Chefe Rocket trainer 402 em L1530, depois item 216 ×1 e item 50 ×10 em L2549/L2565). Durante a tomada a porta da sala (warp da Silph S.A. HQ em 1,41) fica bloqueada por Ariana (object 22, hide flag 1208, limpa na tomada, file 17 L11991). A batalha dela (file 834 L1401) teleporta você para dentro da sala no script de desfecho, que define 0x40A6 = 1 (L5074/L5215) antes do warp para o Centro Pokémon. Antes da tomada a porta está aberta (1208 ativada em file 9 L5590) e 0x40A6 é 1 (file 9 L5634); a troca de Mel no S.S. Anne 1º subsolo a redefine para 0 (file 162 @1658), mas o coord trigger do 1º subsolo ao lado (script 6, 29–31,4–6, var == 0) volta para 1 (@459), assim como o início da festa do Archie (file 156 @426) e file 157 @1512. Enquanto ela estiver em 0, barreiras invisíveis também bloqueiam os portões de Saffron nas Rotas 5, 7 e 8 (file 179 script 18, 186 script 16, 188 script 20). A própria tomada a define como 0 (file 17 @12045). Não verificado: sair do 1º subsolo logo após a troca de Mel sem pisar naquele gatilho e depois passar pela Rota 6.

### Boneco Substituto não é verificada

**O desfecho de Saffron nunca verifica se você carrega o Boneco Substituto.** Inofensivo: a cena acontece do mesmo jeito com ou sem ela.

*Fonte:* file 834 L6010 `TakeItem 451` sem `HasItem`. A boneca vem do homem na casa ao lado daquela para onde Sabrina teleporta você (file 830 script 2, L410; ele entrega uma sempre que você fala com ele durante a tomada). O teleporte da Sabrina na Rota 8 também executa `TakeItem 451` (file 188 L2775).

### Homem do "MO de Surfar" em Fuchsia

**Em chinês, o homem na casa a sudoeste da Cidade de Fuchsia pergunta sobre o "MO de Surfar", mas verifica MO04 Força.** A fala dele também menciona mover a grande rocha dentro de casa, que é trabalho de Força, então o patch em inglês diz "MO de Força". Só a fala dele muda; nada é entregue. Cosmético. Testado em emulador: com MO04 na Mochila ele diz a fala da MO; sem ela, a fala do lago.

*Fonte:* file 810 script 3 @98 `HasItem` item 423 (MO04) → L334 (linha 509#6, 冲浪技能机); caso contrário msg 5. Nenhum item é entregue em nenhum dos caminhos. A porta dele fica em ≈1222,435 (casa a sudoeste de Fuchsia), não na sala dos patrulheiros (D-1403; `emu_harness.py hackbugs --case hm04`). Corrigido em inglês com aprovação do usuário (D-1496, D-1572).

### Pedra Brilhante da Rota 17

**A Pedra Brilhante na Rota 17 nunca aparece.** Sua Poké Bola de item é removida durante a cena do bloqueio do Monte Moon, muito antes de você chegar à Rota 17, e nada a traz de volta. Testado em emulador: com a marca que a cena do Monte Moon deixa, o item não está lá; sem ela, o item está lá e entrega a Pedra Brilhante. O fato de a cena do Monte Moon ativar essa marca foi lido do script dela.

*Fonte:* object 21 em 1143,402 (file 209 script 4, item 107) fica escondido pela flag 1890, que a cena do bloqueio do Monte Moon ativa (file 9 @5522) e nada limpa (D-1400; `emu_harness.py hackbugs --case shinystone`).

### Colette e o registro da Ciclovia

**As pessoas que aparecem depois que a gangue da Ciclovia vai embora compartilham um registro com Médium Colette na Torre Pokémon.** São eles o garoto da Bola Rápida na Rota 16, o tutor de Golpe de Ar na Rota 18 e os ciclistas comuns da Rota 17. Se você ainda não derrotou Colette, eles já ficam por lá antes mesmo de a gangue ser expulsa. Se você a derrotar depois, eles desaparecem, e voltam quando a gangue for expulsa ou após a Insígnia do Pântano da Sabrina. Na ordem usual (Colette primeiro) funciona como pretendido. Se eles já estiverem lá e você ainda não tiver enfrentado Colette, fale com eles antes. Se Colette tiver sumido sem ser enfrentada (veja [Treinadores ignorados na Torre Pokémon somem](#treinadores-ignorados-na-torre-pokémon-somem)), o registro nunca é ativado, então essas pessoas simplesmente ficam lá. Impacto baixo.

*Fonte:* flag 1580 é a flag de derrota da trainer 220 (Colette, Torre Pokémon object 3, script 3219) e a hide flag do object 0 da Rota 16, objects 22–27 da Rota 17 e object 3 da Rota 18 (D-1401). Colette (torre object 3) também fica escondida pela flag 1155 depois que os capangas da ilusão são derrotados, então uma Colette não enfrentada nunca ativa 1580. Ela é limpa ao derrotar Valentão Paxton (file 210 L1625), pelo Ginásio de Saffron (file 826 L1003/L1406) e pelo personagem de teste deixado na Rota 38 (file 248 L204/L277).

### Misty some do Ginásio de Cerulean

**Vencer o encontro com a Misty na Zona de Lazer faz com que ela suma do Ginásio de Cerulean, e o romance dela trava.** Iniciar o encontro remove a Misty do Ginásio. Após a vitória, o encontro termina no Ginásio, mas ela não reaparece lá nem no Cabo de Cerulean, então o próximo encontro dela ("Quero que você conheça a minha mãe"), que só ela pode oferecer no Ginásio, nunca começa. Todas as outras cenas que a trazem de volta ao Ginásio fazem parte da história principal, que já acabou antes de os encontros serem liberados após a entrada final no Hall da Fama, então nada conhecido desfaz isso. Se em vez disso você perder uma das batalhas do encontro, Misty espera na ponta do Cabo de Cerulean: tire a foto dela lá, o encontro do Cabo acontece de novo e ela volta para o Ginásio ([Zona de Lazer: encontro da Misty](04-celadon-fuchsia-saffron.md#zona-de-lazer-o-encontro-da-misty-o-parque-dos-amigos-e-a-batalha-em-dupla-de-casais)). Salve antes do encontro. Suspeito bug da hack. Testado em emulador: após o fim do encontro, Misty não está no Ginásio, nem depois de sair e voltar, nem no Cabo.

*Fonte:* D-1402. A hide flag 595 da Misty é ativada quando o encontro da Zona de Lazer começa (file 758 @7636). O final de vitória (file 809 L4324–L4360) teleporta você para o Ginásio e define var 0x40B5 = 4 mas nunca limpa 595; a etapa var-4 do Ginásio é a fala "conhecer minha mãe" (758 @3687 → L6462), e a limpeza on-load do Ginásio (758 @6412, após o Hall da Fama final) só roda quando flag 1645 está limpa ou 2142 (bloqueio da Misty) ativada (às horas 14–15 ativa 595 em vez disso, 758 L7038). O Cabo exige var 0x40B5 = 3 e 595 ativada (216 @3197–@3221), então após uma vitória ela não fica lá também. Uma derrota em qualquer uma das quatro Multi Battles do encontro causa white out (809 L4885) mantendo 0x40B5 em 3 (definida quando o encontro começa, 809 @592), e o fim do encontro do Cabo limpa 595 (216 @12236). As outras limpezas de 595 são cenas únicas da história antes do Hall da Fama final: Deck de Observação da Torre de Rádio (file 34 @3795), cena do Orbe Azul nas Ilhas Seafoam (file 195 script 12 @1850, exige var 0x408C = 14 da despedida no Ginásio da Misty, 758 @6372), batalha do vírus no Chalé à beira-mar (file 217 @1398), pós-Silph Co. (files 795 @2860, 834 @5956), pós-base da Rocket em Celadon (file 853 @3778), Caverna Cerulean / Prof. Carvalho (file 912 @3767) e a batalha de Campeão contra Blue antes do Hall da Fama (file 821 script 1, objeto do Blue, escondido pela flag 1496 do Hall da Fama em diante, file 822 @86; → @2513). A cena de Seafoam não pode estar pendente após o Hall da Fama final: o relatório da rodada 2 no QG da Liga exige var 0x408C = 15 (file 31 @2039), que só aquela cena define (195 @1854).

### Modo Captura Fixa do Parque dos Amigos nunca termina

**Um show Captura Fixa no Parque dos Amigos nunca termina com pontuação ou prêmio.** Você paga $10,000, a contagem começa e dá para capturar os Pokémon selvagens do parque, mas o show conta apenas os seis Pokémon transferidos de um jogo de Game Boy Advance, então "capturou todos os seis" nunca acontece, por mais que você capture. A pontuação e a Fruta de prêmio (uma delas a Fruta Anaba, para 3,300–3,499 pontos) só são entregues no show normal, que exige seis Pokémon migrados de um jogo de GBA. Fique com o que capturar e saia do parque quando terminar. Suspeito bug da hack. Testado em emulador: seis capturas no modo Captura Fixa não mudaram nada; com seis Pokémon estocados gravados no save, o show normal terminou após a sexta captura, deu a pontuação e entregou uma Fruta.

*Fonte:* D-1570. File 809 L6431–L6574 (entrada Captura Fixa), file 12 script 2 (contagem regressiva, `PalParkAction 0`) e script 3 (cena "capturou os Pokémon estocados"), file 809 script 2 (pontuação) e L4435 (faixas de prêmio: abaixo de 3,000 / 3,300 / 3,500 / 10,000 pontos; Fruta Anaba 166 na lista 3,300–3,499, L5171). As flags de captura (arm9 0x021D3214 +0x30) são ativadas apenas por 0x02054C38 para a entrada escolhida pelo encontro por passos do show (0x02054B8C), que exige Pokémon estocados (array 28 do save, carregado por 0x02054A70). `emu_harness.py open --case palpark`.

### Travamento na Batalha em Dupla da Zona do Safári

**Corrigido no patch PT-BR: os encontros selvagens na Zona do Safári são sempre batalhas individuais.** Na hack em chinês, cerca de um em cada quatro encontros selvagens na Zona do Safári pode virar uma Batalha em Dupla quebrada que trava o jogo. Se você tiver dois ou mais Pokémon capazes de batalhar, o jogo pode montar uma Batalha em Dupla selvagem, mas a Zona do Safári cria apenas um Pokémon selvagem: o segundo é lixo invisível e o jogo trava no menu de comandos. Na hack original, entre na Zona do Safári com apenas um Pokémon capaz de batalhar (deposite o resto ou leve Pokémon desmaiados). Testado em emulador (ROM em chinês e build em inglês) e relatado por jogadores; a correção foi testada no DeSmuME e no melonDS.

*Fonte:* D-1535. ov2 0x022470C4: a rolagem de Batalha em Dupla selvagem (rand % 4 com 2+ Pokémon utilizáveis) roda antes da verificação de Safari, e o ramo da Safari (0x0224718C → 0x02248204) cria apenas um Pokémon selvagem. O Concurso de Insetos passa pelo mesmo código (lido apenas do código); você entra nele com um Pokémon, então não precisa de aviso. Correção: work/patches/safari-no-wild-double (D-2289), uma exceção aprovada pelo usuário para D-1337.

## Cidade de Saffron a Ilha Cinnabar

[Missões desta página](05-saffron-cinnabar.md)

### Aula de Chicote Relâmpago ensina Carregar

**Corrigido no patch PT-BR: a aula de "Chicote Relâmpago" do Ma Baoguo no Fighting Dojo de Saffron sempre ensina Troca Elétrica.** Na hack original, ela ensina Carregar a um Pokémon com espaço livre para golpe, e só um Pokémon que já saiba quatro golpes (e esqueça um) aprende Troca Elétrica. De qualquer forma ele diz que aprendeu Chicote Relâmpago e cobra $10,000; na hack original, ensine a um Pokémon que saiba quatro golpes. Testado em emulador: um Pikachu com três golpes aprendeu Carregar, um com quatro golpes aprendeu Troca Elétrica; $10,000 foram cobrados nas duas vezes.

*Fonte:* file 829 L4309: `CountMonMoves` ≤ 3 → L6363 `SetMonMove` golpe 268 (Carregar, o número antigo da v3 do golpe); quatro golpes → @4437 golpe 521 (Troca Elétrica); o caminho de tentativa extra (L6641, @6748) também usa 268 (D-1347; `emu_harness.py hackbugs --case tutor`).

### MT14 Nevasca

**MT14 Nevasca pode ser perdido.** A única MT14 vem da batalha sem Poké Bolas contra Articuno nas Ilhas Seafoam: derrote-o, escolha capturá-lo, e o pesquisador impede você e entrega MT14. A cena pós-jogo da Equipe Rocket lá (Lawrence e Archie) remove Articuno até Lance visitar sua casa após o Hall da Fama final, e depois disso só sobra a batalha de captura. Pegue MT14 antes dessa cena da Equipe Rocket. Antes dela, Articuno está lá para todo mundo.

*Fonte:* D-1422. File 195 @957 esconde Articuno com `HidePerson` (object 2, hide flag 1368); file 842 @2177 limpa 1368 (exige flag 2261). O script de Articuno (195 script 10) roda a batalha sem Poké Bolas (trainer 505) apenas enquanto 2261 está limpa; depois de 2261 oferece apenas "Capturar Articuno?" (L2249; a batalha de captura ativa 1368 em L2696). A MT14 do pesquisador (item 341) fica em L2960, flag 1483. A cena do Ralts do pintor na Rota 3 que também ativa 1368 (file 175 script 16, L1145) nunca é disparada (D-1423), e file 115 L5744 é o resgate inicial do Eevee na Floresta de Viridian.

### Moltres e o convidado do S.S. Anne

**A batalha de um convidado do S.S. Anne compartilha um registro com o Moltres do pós-jogo, sem prejuízo.** Moltres só pode ser desafiado após sua primeira entrada no Hall da Fama final, que reinicia esse registro. Entradas posteriores no Hall da Fama não reiniciam, então um Moltres capturado, derrotado ou do qual se fugiu some para sempre. Se você nunca enfrentou aquele convidado, Moltres já fica no vulcão antes disso, mas você não consegue alcançá-lo.

*Fonte:* flag 1517 é a hide flag de Moltres (file 812 object 8) e a flag de batalha do convidado da festa do S.S. Anne (trainer 157; files 156 L1932, 158 L305). Os pontos na beira da lava (812 script 6) exigem flag 2261; o mesmo bloco único do Hall da Fama final que ativa 2261 limpa 1517 (file 822 L2458/L2474; entradas posteriores seguem o ramo da flag 2404). Moltres ativa 1517 após a batalha (812 L7914).

### Lairon da Rota 21 chamado de Onix

**O Lairon do Treinador da Rota 21 é chamado de Onix uma vez, e você ouve o grito de Onix.** Você não batalha contra ele; o Lairon fica ao lado dele tentando quebrar a barreira do Mr. Mime. Em chinês também diz Onix nessa fala. Cosmético. As duas falas em que ele manda o Lairon entrar dizem Lairon, como em chinês; o comentário posterior dele e o grito continuam sendo de Onix, como na hack.

*Fonte:* bank 0732#18/#19 dizem Lairon (可多拉) e #21 diz Onix (大岩蛇); o grito é da espécie 95 (Onix) (file 957 L260/L610; D-0691).

### Menu de charada não utilizado em Cinnabar

**Um menu de charada não utilizado na Ilha Cinnabar mostra as falas erradas.** Suas opções de resposta são falas da Amber. Nada leva até ele. Inofensivo.

*Fonte:* file 812 script 7 (L919): itens de menu 9–12 são mensagens da Amber; nenhum objeto ou placa no mapa usa script 7.

### Gelo das Ilhas Seafoam (não é bug)

**O gelo nas Ilhas Seafoam não volta após a cena da Equipe Rocket.** Isso não é bug: uma nota anterior dizia que o gelo voltava depois que o Moltres de Lawrence o derretia, mas remover os blocos de gelo nessa cena os marca como derretidos para sempre, igual a derretê-los com seu próprio Magcargo ou Moltres.

*Fonte:* file 195 L797–L825 esconde os objetos de gelo 4–6 com `HidePerson`; a hide flag deles é 1500, e `HidePerson` ativa a hide flag de um objeto permanentemente (nota de engine em work/notes/guide_errata.md). Os caminhos de Pokémon na liderança definem 1500 explicitamente (L2086, L2207, L2645).

### Gritos de Pokémon trocados

**Alguns gritos de Pokémon não correspondem ao Pokémon.** Você ouve Ursaring para "Zangoose: Zaaaa-go!" e Flygon para "Shiftry" na Floresta da Ilha, Spinda para "Butterfree" na Ilha Dois e Poliwhirl para "Manaphy". Cosmético.

*Fonte:* file 55 script 7 (grito de Ursaring, bank 0084#20); file 55 script 12 (grito de Flygon, 0084#61); file 734 script 17 (grito de Spinda, 0440#73); file 965 script 10 (espécie 61 Poliwhirl, 0393#76).

### Desejo da Floresta da Ilha

**O desejo da Floresta da Ilha desfaz escolhas de romance que outras cenas tratam como definitivas.** Desejar "Quero ter mais charme" reabre todos os pares, incluindo o bloqueio de Blue na Estrada da Vitória e os bloqueios do canteiro de obras de Vermilion, contanto que você não tenha falado com o velho do Mundo dos Sonhos nem enfrentado Will ou Karen lá, e não tenha entrado no sonho na Fazenda MooMoo sem a leitura de amor "futuro próximo" da vidente. Funciona uma vez. Pode ser uma segunda chance intencional.

*Fonte:* file 55 L3017–L3075 limpa 2141–2145 e 2153–2157, a menos que a flag 2300 esteja ativada (ativada pelo velho na sua primeira conversa, file 898 @59, pelo fim da batalha de Will/Karen, 898 @2325, e pela entrada no sonho na Fazenda MooMoo quando flag 1619 está limpa, file 251 @1283; limpa apenas por essa entrada quando 1619 está ativada, 251 @872). Qualquer desejo ativa flag 0x892 (2194) em L3094, então funciona uma vez.

### Onix de Cristal

**O Onix de Cristal está apenas no Nv. 40, e você tem uma só tentativa.** Todo Treinador na ilha dele está no Nv. 62 ou acima, então o nível parece sobra de desenvolvimento. Aconteça o que acontecer na batalha (capturado, nocauteado, fuga ou derrota sua), o Onix some depois. Traga Poké Bolas e salve antes.

*Fonte:* file 24 L88 (`WildBattle 2143` = Onix forma 1, nível `0xff28` = 40); flag 2912 (a hide flag do Onix) é ativada antes da batalha (L84), e uma derrota causa white out (L972).

### Manaphy no Nv. 1

**Manaphy é entregue no Nv. 1.** A maioria dos presentes lendários vem no Nv. 80–95 (Jirachi é Nv. 5). Possivelmente intencional ("recém-chocado").

*Fonte:* file 965 L543 `GiveMon 490, 1`. Outros presentes: Regis 90 (file 129), Latias/Latios 80 (file 239), Shaymin/Celebi 90 (file 52), Mew 90 (file 58), Ho-Oh 95 (file 21), Jirachi 5 (file 81 L1259).

### Casal da pichação em Cinnabar

**Perder para o casal da pichação em Cinnabar conta como deixá-los entalhar seus nomes.** Não dá para tentar de novo. Salve antes da batalha. Testado em emulador: após a derrota você acorda no Centro Pokémon, e o casal passa a dizer apenas que seus nomes estão entalhados na rocha.

*Fonte:* flag 1742 é ativada antes da Batalha em Dupla (file 812 @3390, trainers 982/983) e limpa apenas na vitória (L3453); uma derrota causa white out (L4661) e o casal então segue o ramo "entalhado" (L1394 → L3216) (D-1420; `emu_harness.py hackbugs --case graffiti`, ambas as ROMs).

### Despedida do mercador de itens Choice

**"Nada, valeu" no mercador de itens Choice em Saffron mostra um rótulo de menu em vez de sua despedida.** Você vê "As reformas da Liga Pokémon" em vez de "Se tiver interesse, volte outro dia!". O mesmo acontece se você cancelar o menu. Cosmético. Testado em emulador.

*Fonte:* file 824 L2989 exibe 521#40 em vez de 521#23 após item de menu 22 (D-1421; `emu_harness.py hackbugs --case merchant`).

## Ilhas Sevii e Planalto Índigo

[Missões desta página](06-sevii-islands-indigo.md)

### Peregrinação pula Ilha Seis

**Você pode concluir a peregrinação pelas ilhas sem fazer a prova da Ilha Seis.** Isso também pula o roubo do Deoxys. A prova final da Ilha Sete nunca verifica Ilha Seis; a prova de todas as outras ilhas é verificada.

*Fonte:* o portão da prova final da Ilha Sete (file 870 L1364) testa `0x40a2 >= 3`, o que é sempre verdadeiro assim que a peregrinação começa (ela exige `0x40a2 >= 19`). Todas as outras ilhas têm verificação própria (0x40b2, 2346, 0x40b3, 0x409e, 2175). Provavelmente deveria ser a var da Ilha Seis 0x40b4 (≥ 3) ou flag 2195.

### MT86 Nó de Grama

**MT86 Nó de Grama pode ser perdido.** A mulher com Roserade na Ilha Um, sua única fonte, age como se você já tivesse feito a troca caso você tenha pego o Gyarados da Misty (jogadores homens com Bulbasaur) ou concluído as provas antecipadas do Ginásio de Viridian. Ela então apenas explica como Nó de Grama funciona e nunca oferece a troca. Nada desfaz isso.

*Fonte:* file 845 script 6 (L331 `CheckFlag 1081` → L1205, msg 12; a troca em L1223–L1318 recolhe item 239 Sementes Milagrosa, entrega item 413 MT86 e ativa 1081). A mesma flag é ativada pelo presente de Gyarados da Misty (file 172 script 28 L2507, exige flag 1289 = inicial Bulbasaur e jogador homem; também L11039) e pelas provas antecipadas do Ginásio de Viridian (file 741 L511). Nada limpa 1081. items.json lista o presente da Ilha Um como única fonte de MT86.

### Preço da Concha-Sino na Ilha Seis

**A Concha-Sino da Ilha Seis custa $200, não os $5,000 que o menu diz.** A seu favor.

*Fonte:* file 943 L3288 verifica e L3314 cobra $200; menu bank 625#48.

### Derrota para Deoxys

**Perder para Deoxys na Ilha Seis faz perder Deoxys e toda a história do Lucky Deus Meowth depois dele.** A Estrela Vermelha Caída desaparece para sempre no instante em que a batalha pós-jogo contra Deoxys começa. Se você perder, sofre white out, e a alegação do chefe, Jessie, James e Meowth no restaurante da Ilha Um, o Lucky Deus Meowth e a mudança na Floresta da Ilha nunca acontecem. Fugir ou nocautear Deoxys também faz perder Deoxys, mas nesse caso a história continua normalmente. Salve antes de examinar a Estrela Vermelha, e recarregue se perder (veja [Ilha Seis: Deoxys e o Lucky Deus Meowth](06-sevii-islands-indigo.md#ilha-seis-deoxys-e-o-deus-meowth-da-sorte-pós-jogo)). Testado em emulador (ROM em chinês e build em inglês): após uma derrota a Estrela Vermelha desaparece, e o interruptor que traz Jessie, James e Meowth ao restaurante continua desligado.

*Fonte:* file 943 script 11: `HidePerson 4` (L3623) ativa a hide flag 2188 da Estrela Vermelha antes de `WildBattle 386` (Nv. 95, L5002); `CheckBattleWon` falso (derrota) → L3755 `WhiteOut`, pulando a cena do chefe (L5026–L6407), que contém a única limpeza alcançável da flag 1331 (L6397), a hide flag de Jessie, James e Meowth no restaurante da Ilha Um. 2188 só é limpa pela visita única de Lance em casa (file 842 L2205). Emulador: work/build/harness/guide-review-20261006/ch06/deoxys_{cn,en} (2188 ativada no início da batalha e após o white out, 1331 ainda ativada, Estrela Vermelha ausente ao retornar).

### Batalha em Dupla do chefe da Ilha Quatro

**Escolher "Em dupla" contra o chefe da Ilha Quatro faz você enfrentar o time de Cavalheiro Bernard (como Batalha em Dupla) em vez do time do chefe.** "Individual" traz a batalha certa. Escolha Batalha Individual se quiser enfrentar o chefe.

*Fonte:* file 861 L1985 → L2429 inicia `TrainerBattle 378, 378` (Bernard) em vez de 845 (o chefe, Tian, usado por Batalha Individual em L2496).

### Kecleon da Ilha Sete

**A cena do Kecleon da Ilha Sete pede um Alomomola na liderança, mas toca o grito de Noctowl.** Depois que a turista reclama que seus lanches vivem sumindo, o bloqueio invisível só reage se o primeiro Pokémon saudável da sua equipe for um Alomomola. Você então ouve o grito de Noctowl com o nome do seu Alomomola e uma fala "Nooo-tow!". Provavelmente deveria ser Noctowl, mas só um Alomomola funciona, então coloque um na frente. Testado em emulador: com um Alomomola a cena e a batalha de Kecleon acontecem; com um Noctowl nada acontece.

*Fonte:* file 870 script 9 (turista, ativa 2197), script 12 (bloqueador, Ilha Sete object 16, hide flag 2198) → L1038–L1054 (`GetPartyLeadAlive`, `CompareVarToValue` espécie 594, Alomomola nesta ROM) → L1500, `PlayCry 164` (Noctowl) ×3 com msg 34 "{lead}: Nooo-tow!"; Kecleon `WildBattle 352` em L1703, depois item 42 (Biscoito de Lava).

### Cena não utilizada dos motoqueiros da Ilha Um

**Uma cena de restaurante não utilizada duplica o pedido dos motoqueiros da Ilha Um.** A que funciona fica no Centro Pokémon da Ilha Um. Inofensivo.

*Fonte:* file 894 script 16 (ativa 2021) não é usado por nenhum objeto, placa ou gatilho no mapa dele (zone 205); a cópia funcional é file 889 script 6 (Centro Pokémon da Ilha Um, object 9, ativa 2021 em L442).

### Envelope vermelho dos motoqueiros e Irmãzona

**Aceitar o envelope vermelho dos motoqueiros uma única vez faz Irmãzona nunca trocar de lado.** Nas Ruínas do Estaleiro na Ilha Três, o Chefe oferece um envelope vermelho ($200,000). Se você aceitar, um inspetor da Liga multa você depois na Ilha Um e, após isso, a batalha final de Paxton sempre trata Irmãzona como quem não aprendeu a andar de bicicleta: mesmo que você a tenha ensinado, ela luta contra você. Ela já terá saído de casa até lá, então não dá para ensiná-la de novo. Se quiser ela do seu lado, escolha "Eu ensino a pilotar" com Irmãzona e recuse o envelope. Isso pode ser intencional como punição por aceitar o suborno, e não um bug. Não confirmado no jogo.

*Fonte:* Irmãzona (file 782 script 20, object 19 na casa da Ilha Três, hide flag 2019): "Vou ensinar você a andar de bicicleta" define var 0x4097 = 5 (L2893); toda escolha real termina em L5861 `SetFlag 2019` + `HidePerson 19`, e nada limpa 2019 depois disso (apenas a escolha anterior "mandar os motoqueiros para Alto Mare", file 826 L983). Suborno: file 879 msg 17 Sim → L1490, $200,000 (4 × `AddMoney 50000`), var 0x4097 = 6 (L1915); os motoqueiros das Ruínas do Estaleiro permanecem (hide flag 1663 só é ativada no fim da sequência, L2420), então a cena pode ser repetida. Coord trigger da Ilha Um (file 845 script 20, 146,160, var 0x4097 == 6) → multa 8 × `SubMoneyImmediate 50000` (L1533–L1575), depois L1612 `SetVar 0x4097, 1`. A verificação de troca em file 879 L1283 (`0x4097 == 5` → L1931, msg 52) então sempre falha. Caso extremo: um jogador que aceita o suborno antes de visitar Irmãzona ainda pode definir 5 com ela depois (o inspetor então não dispara). Bate com as Notas das "Ruínas do Estaleiro" do capítulo 06 do guia.

### Flauta Celeste após o Hall da Fama

**A Flauta Celeste não pode ser obtida após o Hall da Fama.** A guardiã do santuário da Ilha Sete sempre diz apenas para mantê-la em segurança. Sem ela, o replay das Ruínas de Alph e as Ruínas de Sinjoh permanecem trancados (veja [Lago da Fúria, Cidade de Blackthorn e além](#lago-da-fúria-cidade-de-blackthorn-e-além)). A verificação da guardiã foi testada em emulador: após o relatório no QG da Liga ela diz só para mantê-la em segurança, e um passo antes na história ela a empresta. O fato de o relatório sempre vir antes foi lido dos scripts.

*Fonte:* file 942 script 4 (L104/L110): o ramo "manter em segurança" dispara em `0x40b7 >= 4`, mas o QG da Liga (file 31 L3316) já define 0x40b7 = 4 antes do Hall da Fama, então a oferta pós-jogo em L263, o único lugar que entrega item 536 e define 0x40b7 = 5 (L539), não pode ser alcançada. Tranca file 49 L694 e file 131. A verificação provavelmente deveria ser `>= 5`.

### Verificação de Insígnia do guarda da Estrada da Vitória

**O guarda da Estrada da Vitória pede oito Insígnias, mas só verifica a Insígnia da Terra.** Com a Insígnia da Terra ele deixa você passar, quantas outras Insígnias você tiver.

*Fonte:* file 763 script 3, L361 `CheckBadge 7` (Insígnia da Terra, entregue em file 741 L2863); a mesma única verificação repete em L2761, L2839, L2917; msg de recusa 22 ("oito ou mais Insígnias").

### Duas revelações de Janine

**Dois funcionários disfarçados podem ambos se revelar como Janine.** Isso só acontece para um jogador homem com Charmander que ficou do lado do ambientalista na Rota 11 e deixou o S.S. Anne afundar: Caça-Ruínas Axel e Dama dos Aromas Wendy na Estrada da Vitória ambos fazem a revelação. Inofensivo.

*Fonte:* file 110 script 36: jogadores homens vão para L8952 (Axel, trainer 569) e L9087 (Wendy, trainer 567). Com flag 1287 (inicial Charmander, file 738 L4031) ativada, 1610 limpa (não ficou do lado do cortador de grama, file 197 L2390), 1895 ativada (ficou do lado do ambientalista, file 197 L2640) e 1093 ativada (S.S. Anne afundou, file 157 L2852; também ativada no Túnel de Pedra em file 129 L1212), ambos os ramos alcançam a revelação da Janine (L10000 → L10147 e L9177 → L10147, msg 3).

## Liga Pokémon, Monte Silver e Cidade de New Bark

[Missões desta página](07-league-to-cherrygrove.md)

### Batalha Individual de Yellow na sala do Campeão

**O "Individual" da Yellow na sala do Campeão é uma Batalha em Dupla.** Quando você chama Yellow à sala do Campeão com "Chamar alguém para batalhar", ambas as opções iniciam a mesma Batalha em Dupla. A Batalha Individual da Yellow no Monte Silver está correto. Testado em emulador: "Individual" manda dois Pokémon dela ao mesmo tempo.

*Fonte:* D-1447. File 821 L3742 e L3791: ambas as escolhas do menu iniciam `TrainerBattle 951, 951`. Blue e Gold usam `x, 0` para individuais, e no Monte Silver (file 107 L6518) o individuais da Yellow usa `951, 0`.

### Luxio e Luxray

**Em chinês, a viajante de Sinnoh chama seu Pokémon de "Luxio" depois que você responde "Luxray".** O quiz e o grito ambos dizem Luxray, então o patch em inglês diz Luxray. Cosmético.

*Fonte:* bank 0536#49 diz 我的这只电光狮 (Luxio); o menu do quiz (file 841 L916–L940; Laboratório do Prof. Elm 2º andar) aceita índice 2 = 0536#35 雷电狮 (Luxray) em L984 → L2395, e a linha do grito 0536#55 diz Luxray. Corrigido em inglês com aprovação do usuário (D-0764, D-1496, D-1572).

### Fala do tutor de Semente Dreno

**O tutor de Semente Dreno no Centro Pokémon de Cherrygrove diz que seu Pokémon "já sabe Passar o Bastão!".** A fala foi copiada do tutor de Passar o Bastão da Cidade de New Bark. Cosmético.

*Fonte:* bank 0544#11 (已经会接力棒了), exibido em file 849 L398 após `MonHasMove … 73` (Semente Dreno) em L331.

### Nomes nos treinos da Elite dos Quatro

**Na hack em chinês, as revanches de treino da Elite dos Quatro mostram o nome de outro Treinador.** Nas batalhas de treino do pós-jogo, Agatha ou Lance é quem conversa, mas a batalha usa os dados de outro Treinador, então a batalha abre com "Elite dos Quatro Koga" na sala da Agatha e "Elite dos Quatro Lorin" na sala do Lance, sob as imagens da Agatha e do Lance. A tradução em português nomeia esses dois Treinadores como Agatha e Lance, então você vê os nomes certos. As batalhas da primeira rodada usam os Treinadores certos. Cosmético. Testado em emulador em ambas as versões.

*Fonte:* a sala da Agatha (file 818 L1509) inicia trainer 703, chamado Koga (阿桔); a sala do Lance (file 820 L1479, Batalha em Dupla L1545) inicia trainer 705, chamado Lorin (梨琳). Batalha em Dupla da Agatha: L1575 (703 ×2). Fala de introdução da Agatha antes da batalha: 818 L1502. As batalhas da primeira rodada usam 247 Agatha e 246 Lance (D-1442).

### Caixa do Tio Bolota

**O Tio Bolota não verifica se você tem a Caixa de Bolotas do Kurt.** Ele admira "isso que você está segurando" e a compra quer você carregue uma ou não. Inofensivo: todo mundo recebe a caixa, e itens-chave não podem ser jogados fora.

*Fonte:* file 225 script 15 (Rota 29): sem `HasItem`; cada uma das três ofertas executa `TakeItem 468` (L3692, L3737, L3782) e depois devolve item 468 junto com o dinheiro.

### Pepita da Rota 26

**O Treinador de Phanpy na Rota 26 entrega MT41 pela sua Pepita, mas deixa você ficar com a Pepita.** Isso acontece quando você escolhe dar o item a ele; vender para ele funciona normalmente. A seu favor. Testado em emulador: "É sua" entrega MT41 e a Pepita continua na Mochila; "Vender" recolhe e paga $30,000.

*Fonte:* file 218: o caminho de dar (L1551) entrega item 368 (MT41) e ativa flag 1111, mas não tem `TakeItem`; o caminho de vender (L1522) recolhe item 92 (D-1404).

### Garoto do Wooper em Cherrygrove e o caçador do trevo

**O garoto do Wooper em Cherrygrove e o caçador de trevos da Ilha Cinco compartilham um interruptor.** Falar com o garoto chorando na Cidade de Cherrygrove (cuja Poké Bola o Wooper roubou) também remove o caçador de trevos na Ilha Cinco, o homem que encontra o trevo de quatro folhas. Se você ainda não fez a cena do trevo na Ilha Cinco, ela não pode ser iniciada até a cena das Ruínas de Alph em que você promete à Molly procurar o Prof. Hale, o que o traz de volta. Nada é perdido a menos que essa cena das Ruínas de Alph nunca aconteça; as Ervas da Vida do Monte Silver (que precisam da cena da Ilha Cinco) apenas ficam esperando. Faça a cena do trevo na Ilha Cinco antes de falar com o garoto. Efeito colateral: se você forçou a venda na Ilha Cinco, o caçador volta após a cena das Ruínas de Alph e apenas repete uma fala. Cosmético.

*Fonte:* flag 1973 é a hide flag do caçador (Ilha Cinco object 24, file 58 script 15; ativada quando a venda é forçada, L7740) e a flag "falou com o garoto" da missão do Wooper (file 847 L1106, verificada pela Poké Bola em L1133). Limpa pela cena da Molly nas Ruínas de Alph (file 51 L4289, com 1975/1978). O dono do Turtwig no Monte Silver que entrega as Ervas da Vida aparece pelo caminho "Deixa pra lá" da Ilha Cinco (file 58 L4425 limpa sua hide flag 1530) (D-1405).

### Sprite do Deoxys de Saqueador

**O Deoxys titular do Executivo Saqueador usa uma forma que o jogo não define, então ele aparece em batalha como uma pequena figura distorcida.** Cosmético. Testado em emulador (ROM em chinês e build em inglês). Lido apenas do código do jogo: ele usa os atributos normais de Deoxys.

*Fonte:* D-1498; trainer 865, espaço 1 da equipe, forma 4 (sem entrada na tabela de formas; a busca de atributos recorre ao Deoxys base). Nota de trabalho: work/notes/trainer_runtime_review.md.

## Da Cidade de Cherrygrove à Cidade de Azalea

[Missões desta página](08-cherrygrove-to-azalea.md)

### Escolha do Marill na Caverna União

**Deixar Yamamoto capturar Marill na Caverna União ainda conta como salvá-lo.** Mesmo se você responder Não para "Intervir para que não levem o Marill?", a dona e seu Marill reaparecem na Cidade de Violet após a cena da Crystal no fim da Floresta Ilex, e ela agradece por você ter intervindo. Inofensivo.

*Fonte:* file 56 L785–L989: o caminho do Não define a var da missão 0x40AD = 8 (L969) igual ao caminho do Sim (L2838), apenas sem limpar as flags 1528/1825. A cena da Crystal na Floresta Ilex (file 92 L10515 → L10927) limpa 1825 e 1528 sempre que a var já for 8, então Cidade de Violet (file 854 L1810) exibe a fala de agradecimento 548#113.

### Azumarill da dona do Marill

**Na hack em chinês, a dona do Marill lamenta "meu Azumarill".** O Pokémon dela é um Marill em todo o resto do jogo. A tradução em inglês diz Marill. A fala só aparece se você nunca tiver encontrado o Marill dela na Caverna União. Cosmético.

*Fonte:* bank 548#114 (玛力露丽), exibido por file 854 L3837 quando a flag 1528 está ativada (ativada pela cena da Crystal na Floresta Ilex, file 92 L10528–L10534, quando a var da missão não é 8); 548#113 também erra a grafia (玛丽露). Corrigido em inglês com aprovação do usuário (D-0934, D-1496).

### Aula da Academia Pokémon e Jovem Ward

**Algumas respostas na aula da Academia Pokémon fazem uma derrota para Jovem Ward custar a recompensa.** Suas respostas na aula decidem o presente do professor: a maioria das respostas leva a MT67 Reciclar, e apenas um conjunto completo de respostas "seguras" entrega 2 Pérolas Grandes em vez disso. As respostas que levam a MT67 também marcam a aula como concluída, então se você perder para Ward depois, o professor só repete a fala de encerramento e você não ganha nada. Se perder após apenas respostas "seguras", a aula simplesmente recomeça. Os Pokémon de Ward estão no Nv. 4–5, então perder é improvável. Salve antes da aula.

*Fonte:* file 82 (Cidade de Violet, casa leste): flag 1858 é ao mesmo tempo "aula concluída" (scripts 6–12 a verificam) e "dar MT67". É ativada pelas respostas 0–2 de Flexibilidade (L963), respostas 0–2 de Sylveon (L1119), "Sim, trapaceei o caminho inteiro" (L1275) e respostas 0, 1, 3 de Pokémon iniciante (L1646/L1673/L1700). `TrainerBattle 752` (Jovem Ward) em L1727; uma derrota salta para L1904 `WhiteOut`. Após vitória, L1837: flag ativada → item 394 (MT67), limpa → L1910 item 89 ×2 (Pérola Grande).

### Oferendas da Torre Sprout

**Os monges da Torre Sprout recolhem a oferenda mesmo que você não possa pagar.** Quando um monge no térreo pede uma oferenda e você responde Sim, você pode passar mesmo com dinheiro insuficiente, e seu dinheiro cai para $0. Responder Não faz você batalhar contra ele em vez disso. O Ancião no 3º andar verifica seu dinheiro antes de vender seus sutras. Testado em emulador com o primeiro monge ($3,000): $1,000 → $0, $5,000 → $2,000.

*Fonte:* file 16 L1022, L1110, L1216 usam `SubMoneyImmediate` ($3,000 / $5,000 / $10,000) sem checagem de dinheiro (caminhos do Sim L973/L1053/L1167; Não inicia `TrainerBattle 747` etc.). O 3º andar (file 18 L2384/L2480) usa `HasEnoughMoneyImmediate 5000`.

### Garota da Poção nas Ruínas de Alph (não é bug)

**A missão da garota da Poção nas Ruínas de Alph funciona.** Ela pergunta "Você tem uma Poção para me emprestar?", pega uma Poção se você tiver ("Mentira. Você nem tem uma Poção." se você responder Sim sem ter) e então fala sobre o rosto dela na estátua. Uma versão anterior desta página dizia que ela pulava o pedido e agradecia por uma Poção que você nunca entregou; isso se baseava em uma cena do Laboratório do Prof. Elm que nunca roda. Testado em emulador (ROM em chinês e build em inglês): ela pediu a Poção, pegou uma e avançou para a etapa da estátua.

*Fonte:* file 37 script 19 (object 1, sem hide flag) pede a Poção enquanto var 0x4079 está em 0–2 (L1271; `HasItem 17` em L1859 → L3312 recolhe e define 3 em @3364, senão msg 52), mostra o agradecimento em 3 (L1308) e a pergunta da estátua em 4 (L1319); a estátua (file 42 L236) exige 3. Kanto define a var apenas como 0/1/2 (files 739 @965, 212 @3120, 115 @5535). O `SetVar 0x4079 3` do laboratório (file 840 @3184/@3314) fica no script 15 do laboratório, que nunca executa (exige var 0x4108 = 8, que nenhum script define; emulador: work/build/harness/bugreports-20261006/miltank/). Emulador: var 0x4079 = 2, script 19 → msgs 50, 53, 54, Poção −1, var → 3 (work/build/harness/guide-review-20261006/known-issues/potion_cn|en/).

### Contador da Igglybuff na Rota 32

**A cena da tempestade da Igglybuff na Rota 32 compartilha um contador de progresso com cenas anteriores da história, sem prejuízo.** Várias cenas da história de Kanto também alteram esse contador, mas todas acontecem antes de você chegar à Rota 32 e o deixam em um valor de "não iniciado", então a cena da tempestade começa normalmente quando você fala com a Enfermeira Joy ou com a Treinadora da Igglybuff.

*Fonte:* var 0x40A6 é definida como 1 pela Praça do Monte Moon (file 9 L5634), S.S. Anne (files 156 L426, 157 L1512, 162 L459) e Silph S.A. (files 795 L2208, 834 L5074/L5215), e como 0 por S.S. Anne 1º subsolo (file 162 L1658) e pela tomada de Saffron (file 17 L12045). A missão usa 2–5: a Treinadora da Igglybuff (file 232 L1516–L1562) define 2 a partir de qualquer valor abaixo de 3; Enfermeira Joy (file 233) trata 0, 1 e 5 igualmente antes de sua flag de pedido 1983 ser ativada. A nota anterior dizia "definida como 0 pelo 2º andar da Torre Sprout", o que está errado.

### Regra dos quatro Pokémon do Bugsy

**A regra de "No máximo quatro Pokémon podem entrar!" do Bugsy nunca se aplica.** Você pode levar seis. A verificação lê um número temporário que o jogo zera antes de cada conversa, então nunca bate. Testado em emulador: com seis Pokémon ele aceita, inclusive logo após outro script ter definido esse número como 5.

*Fonte:* file 866 script 2 → L367 compara var 0x8005 com 5 e 6 (→ L4470, msg 12), mas nunca carrega a contagem da equipe (sem `GetPartyCount`, ao contrário da revanche em L4541). 0x8005 é uma variável temporária. Observado: ela lê 0 em L367 tanto em uma conversa nova quanto após um script avulso executar `SetVar 0x8005 5` (vars temporárias não sobrevivem entre scripts), e a conversa segue para a checagem de tipo (D-1432, D-1563).

### Fala da revanche do Bugsy

**Depois que você vence uma revanche contra Bugsy, ele diz sua fala de recusa.** Você vê "Nenhum dos seus Pokémon pode ser de um tipo forte contra Inseto." em vez de uma fala de vitória. Cosmético.

*Fonte:* file 866 L4530 e L4590 exibem a mensagem 22 após `TrainerBattle 713` (L4505, Batalha em Dupla L4565).

### MO01 do Forno de Carvão

**O aprendiz do Forno de Carvão recolhe MO01 sem verificar se você o tem.** Ao escolher Sim em "Dar a ele a MT de Cortar?", jogadores sem MO01 ainda recebem o Alho-poró, e jogadores com ele perdem sua MO01. Se você ainda precisar de MO01, responda Não. Testado em emulador: com MO01 você recebe o Alho-poró e perde a MO; sem ele você ainda recebe o Alho-poró.

*Fonte:* file 871 L602 (msg 51) → L1428–L1804: todo caminho termina em L1773 (Alho-poró, item 259) e L1796 `TakeItem 420` (MO01) sem verificação `HasItem`; ativa flag 1984.

### Cortador de Ar ou Lâmina Solar

**O mestre do Forno de Carvão elogia Cortador de Ar, mas ensina Lâmina Solar.** Em chinês também diz Cortador de Ar nessa fala; o resto das falas dele diz Lâmina Solar. Cosmético.

*Fonte:* bank 563#60 (真空斩); o tutor ensina o golpe 669 (Lâmina Solar; file 871 L1964/L2499), e as mensagens 63–72 dizem Lâmina Solar (日光刃).

### Derrota para Goh na Caverna União

**Perder para Goh na Caverna União pode repetir a cena da isca.** Se você perder, responder Sim para "Ajudar o Goh com a pedra?" recomeça a cena da isca do zero, e Não não registra o resultado. Vença a batalha. Não confirmado no jogo.

*Fonte:* file 56: a batalha contra Goh (L3512 `TrainerBattle 755, 0, 1, 0`, sem white out) salta para L4012 em derrota; Sim em L4419 e L4533 salta para L1587 (o início da cena da isca) em vez de L3588 (o final da captura do Goh); o caminho do Não (L4550–L4604) não define nenhuma flag ou var (var 0x40A8 = 2 e flags 762/677 são definidas em outro lugar, em L2367–L2377).

### Cinco Sinos da Maré do Kurt

**Kurt entrega cinco Sinos da Maré para você.** Provavelmente copiado dos presentes dele de bolas de Bolota. Inofensivo.

*Fonte:* file 60 (1º subsolo do Poço dos Slowpoke) L3457–L3469 define item 503 quantidade 0x8005 = 5.

### Encontros da Rota 30 (referência)

**Os encontros de Green e Red na Rota 30 têm a verificação de declaração invertida.** Veja [Floresta Ilex e Cidade de Goldenrod](#floresta-ilex-e-cidade-de-goldenrod) para a entrada completa.

*Fonte:* file 228 L761 e L789; detalhes na entrada da Floresta Ilex e da Cidade de Goldenrod.

### MO08 e o quiz do Sr. Pokémon

**Estar com MO08 Escalada pula o quiz do Sr. Pokémon para sempre.** O quiz dele (prêmio: Partilha Exp.) só abre depois que o problema na Caverna Escura acaba. Assim que você carrega MO08, que o Montanhista do Monte Mortar entrega pelo Mapa dele (veja [Monte Mortar: o Hitmontop fujão e o mapa do Montanhista](11-cianwood-mahogany.md#monte-mortar-o-hitmontop-fujão-e-o-mapa-do-montanhista--mo08-escalada)), ele só dá uma dica sobre Escalada. Faça o quiz antes de entregar o Mapa. Outros Partilhas Exp. podem ser obtidos na Cidade de Viridian e na Silph S.A. Possivelmente intencional (uma dica de fim de jogo substitui o quiz).

*Fonte:* file 229 script 1: L30 `HasItem 427` (MO08) → L88 (msg 29) antes de qualquer outra verificação; o quiz exige flag 1808 (L51) e entrega item 216 uma vez (flag 2335, L607–L625). A única fonte de MO08 é a troca do Mapa no Monte Mortar (site/src/data/items.json).

### Passeio da Crystal

**O "Vamos dar uma volta juntos" da Crystal não leva a lugar nenhum.** Mostra uma fala e termina. Crystal não tem cenas nem progresso de encontros, embora você possa se declarar para ela.

*Fonte:* file 851 L966 (menu 96, exibido após flag 1645 ativada e bloqueio da Crystal 2145 limpo) → L1676: uma mensagem (100), depois `End`.

### Brock no Museu de Pewter e a Chikorita da Rota 30

**Falar com Brock no Museu de Pewter pode fazer a Chikorita da Rota 30 sumir.** Se você falar com ele após a cena do orfanato em Cherrygrove, mas antes da cena da Chikorita na Rota 30, enquanto o quiz dos irmãos dele ainda não tiver terminado, a Chikorita some para sempre. Faça a cena da Rota 30 antes. Testado em emulador: falar com ele ativa o registro que esconde a Chikorita.

*Fonte:* flag 1323 esconde a Chikorita e sua Treinadora (objetos 25/26 da Rota 30) e marca a cena como concluída (file 227 L1026, ativada em L4192). Ela é limpa uma vez por file 851 @492 e ativada por Brock em toda conversa enquanto o quiz dos irmãos dele não estiver concluído (file 753 L683/L3496 → L3506) (D-1424).

### MT de Girobola fica com você

**O garoto do Forretress na Cidade de Violet deixa você ficar com a MT de Girobola.** A seu favor. Testado em emulador: depois que você o entrega, MT74 continua na Mochila.

*Fonte:* file 854 L535 `HasItem 401` (MT74); a entrega em L3872–L3895 apenas ativa a flag 1850; o arquivo não tem `TakeItem 401` (D-1425).

### Regras de tipo do Falkner, do Bugsy e do cospe-fogo

**As regras de tipo do Falkner, do Bugsy e do cospe-fogo da Rota 32 deixam passar Pokémon que não deveriam, e o Falkner recusa alguns que deveria aceitar.** As verificações deles são listas de Pokémon proibidos que param na Pokédex de Sinnoh, então muitos Pokémon posteriores passam (por exemplo Yungoos ou Gumshoos com o Falkner). Falkner recusa Rotom mesmo na forma Voador (Rotom Ventilador). Bugsy deixa entrar Hippowdon. O cospe-fogo deixa entrar Carnivine e Magnezone.

*Fonte:* Falkner (file 856 L971–L14807, 692 espécies; 226 espécies posteriores não-Voador passam); cospe-fogo (file 232 script 13, 457 espécies até #493: toda espécie não-Fogo exceto Carnivine e Magnezone, nada depois); Bugsy (file 866, 203 espécies: Hippowdon e 55 espécies posteriores Fogo/Voador/Pedra passam) (D-1426). Recontado contra site/src/data/species.json.

## Floresta Ilex e Cidade de Goldenrod

[Missões desta página](09-ilex-goldenrod.md)

### Frutas Sitrus do Celebi

**O tratamento do Celebi nunca verifica nem recolhe as 10 Frutas Sitrus que o guarda pede.** Apenas as 10 Águas Fresca são verificadas, e nada é recolhido. A seu favor.

*Fonte:* file 52 L2885 e L3574 são ambos `HasItem 30 ×10` (Água Fresca); bank 81#13, #107 pedem Frutas Sitrus (大树果); file 52 não tem `TakeItem`.

### Koume, Sakura e a caça aos insetos

**Falar com Koume, Sakura ou o guarda de fogo durante a caça aos insetos da Floresta Ilex pode quebrar a caça.** Eles compartilham os contadores de progresso dos insetos, então um inseto pode ficar capturável sem Mel, ou a verificação de "tudo concluído" do Bugsy pode nunca passar. Os pedidos deles são para depois da caça, mas eles já estão por lá durante ela. Termine a caça aos insetos antes de falar com eles. Não confirmado no jogo.

*Fonte:* file 92: o estado de Kricketune (var 0x409A) também é a var da missão de Koume (Koume, Floresta Ilex script 19, verifica 2/3/4); Sakura na guarita norte (file 869 L120–L198) a define como 3 ou 4. O estado de Burmy (var 0x409B) também é a var do guarda do Houndour (script 31, L4155 define 2). Ambos ficam visíveis durante a caça (a hide flag 2033 de Koume/Sakura só é ativada em L8232). O fim da caça (L5669–L5737) redefine 0x409A/0x409B para 1, o valor inicial das missões. Flags 2101/2102.

### Noah e Flo

**Pescador Noah e Treinadora Ás Flo na Floresta Ilex contam como um só Treinador.** Derrote um e o outro só diz a fala de pós-batalha. Você perde o prêmio em dinheiro de uma batalha.

*Fonte:* file 92 scripts 24 (trainer 100, Noah) e 26 (trainer 119, Flo) ambos verificam e ativam a flag 1460 (L1229/L1279, L1314/L1364).

### Preço do Irmão Cabeleireiro

**O Irmão Cabeleireiro mais novo exige $500, mas cobra $300.** No jogo americano ele verifica e cobra $300; a hack aumentou só a verificação. **Corrigido no patch PT-BR:** $300 já bastam. Na hack original, tenha $500 com você.

*Fonte:* file 94 L2806 (`HasEnoughMoneyImmediate 500`) / L2912 (`SubMoneyImmediate 300`).

### Fala do armazém do atendente de Goldenrod

**A fala sobre "negócios secretos no armazém" do atendente de Goldenrod nunca pode ser vista.** Depois do caso da foto ele sempre diz "Ao norte de Azalea, a Mary é a mais bela!". Apenas texto de ambientação.

*Fonte:* file 882 L2238–L2277: as três verificações em var 0x4098 (≠ 0, ≠ 1, ≠ 2 → L15727, msg 99) excluem todos os valores, então 573#93 é inalcançável.

### Capanga da Torre de Rádio e o velho

**Um ramo esquecido em uma conversa da tomada da Torre de Rádio não pode ser alcançado.** Na Cidade de Goldenrod durante a tomada, um capanga da Equipe Rocket está intimidando um velho na barricada dele. Se você respondesse Sim para "Dar uma lição neste Recruta?" estando parado entre os dois, o jogo iniciaria a aula de Limonada do tutor de Extrema Rapidez em vez da batalha. Não dá para ficar ali: uma barricada ocupa aquele espaço, então você sempre fala com eles de outro lado. Inofensivo.

*Fonte:* file 882 script 38 (capanga object 36 em 369,355 e velho object 39 em 369,357, hide flag 441): L1659 → L2572 `GetPlayerCoords`; em Y do jogador = 356 salta para L2193, a checagem de Limonada do tutor de Extrema Rapidez (`HasItem 32`). Os objetos de barricada 37 (368,356) e 38 (369,356) compartilham a hide flag 441, então todo quadro de onde é possível falar com o capanga ou o velho tem Y = 354, 355, 357 ou 358. Versões anteriores citavam apenas o objeto 37 e deixavam isso sem confirmação. Lido dos dados de evento, não testado no jogo.

### Botão B no quiz da rádio

**Apertar B no quiz da rádio no 1º andar da Torre de Rádio não é um atalho (não é bug).** Uma nota anterior dizia que B contava como resposta certa. Testado em emulador: B escolhe a última opção da pergunta, como se você tivesse tocado nela. Por acaso isso está certo na primeira pergunta (4 canais), mas errado na segunda, então apertar B em todas as perguntas reprova no quiz. Responda normalmente.

*Fonte:* file 29 script 3: os cinco menus (L327, L419, L511, L603, L695) são `MenuInit [1, 1, 0, 1, 0x800C]`; cada um testa apenas os três índices errados (L375–L407, L467–L499, L559–L591, L651–L683, L743–L775) e prossegue nos demais casos. Observado (`emu_harness.py guide0813 --case radio_quiz`): com B o valor lido em L375 e L467 é 3 (o último botão), não 0xFFFE, então a pergunta 2 salta para a cópia de resposta errada (L2310) e o quiz termina com msg 125. D-1479, D-1561.

### Fala de loteria da Buena

**Após uma senha certa que não rende prêmio, a cena da Buena termina com a fala da atendente da loteria.** Você vê "O número sorteado é [seu nome]! Ele bate com o ID No. de algum dos seus Pokémon? Vamos conferir!", e então a Buena volta andando. No jogo americano ela diz "Sintonize no meu programa amanhã também!" aqui. Seu ponto ainda é salvo. Cosmético. Testado em emulador: a cena exibe o "Ganhou um ponto!" da Buena e depois a fala da loteria.

*Fonte:* file 29 L5656 (alcançado de L4574, L4890, L5204, L5396, L5506 quando var 0x413A não é um total de prêmio) exibe bank 0063#32, a fala de loteria da Felicity; o buffer 0 guarda por último o nome do jogador (L3859). 2º andar da Torre de Rádio original (file 30 L1384) exibe msg 32 do próprio banco, o "Sintonize meu programa amanhã de novo!" da Buena; a hack moveu o script para o arquivo do 1º andar e mudou apenas o caminho de prêmio para msg 87 (L5675). D-1478.

### Falas do dono da Loja de Bicicletas

**As falas do dono da Loja de Bicicletas não batem com o que ele verifica.** Ele agradece por você ter derrotado os motoqueiros e diz "Você já tem uma Bicicleta", mas só verifica se você já tem o Passe. Inofensivo.

*Fonte:* file 887 script 1: L18 `HasItem 480` (Passe) é a única verificação; msgs 0 e 1 então entregam o item 480.

### Batalha em Dupla da Loja de Departamentos com um Pokémon

**Corrigido no patch PT-BR: defender o homem cego no 6º andar da Loja de Departamentos com menos de dois Pokémon não trava o jogo; a Batalha em Dupla vira uma Batalha Individual.** Na hack original, ela trava o jogo. A Batalha em Dupla dos compradores começa sem verificar o tamanho da sua equipe. Com um Pokémon, um segundo Pokémon quebrado ("nnnnnnr", Nv. 2) aparece ao lado do seu, e o jogo trava assim que você escolhe LUTAR. Na hack original, tenha pelo menos dois Pokémon antes de responder Sim. Testado em emulador (ROM em chinês e build em inglês); com uma equipe cheia a mesma batalha ocorre normalmente.

*Fonte:* file 901 script 11, L3087 `TrainerBattle 777, 778, 0, 0` (sem `GetPartyCount` antes). Observado (`emu_harness.py guide0813 --case white_flute`): equipe reduzida a um como o jogo deixa após um depósito (contagem 1, os outros espaços limpos); ambas as equipes dos compradores são montadas, o menu de batalha aparece, tocar em FIGHT deixa a tela inferior em branco e a CPU em loop em 0x01FF8030; o controle com seis Pokémon conclui o turno (D-1559).

### Preço da vidente

**A leitura do Pokémon ideal pela vidente exige $300 na checagem, mas cobra $10,000.** Com $300–$9,999 você ainda recebe o item, e seu dinheiro cai para $0. **Corrigido no patch PT-BR:** ela recusa se você tiver menos de $10,000. Na hack original, tenha $10,000 antes de pedir. Testado em emulador: $5,000 → $0 com o item; $20,000 → $10,000. Se você pedir uma leitura de amor sem ter $10,000, ela recusa e o menu tátil na tela inferior fica escondido; você ainda pode andar e apertar X para abrir o menu. Cosmético.

*Fonte:* file 895 L228 `HasEnoughMoneyImmediate 300`; `SubMoneyImmediate 10000` em L313/L537/L589. Leitura de amor: L323 → L484 sem `TouchscreenMenuShow` (D-1546).

### Encontros de Green e Red na Rota 30

**Declarar-se para qualquer pessoa fecha os encontros de Green e Red na Rota 30.** É o oposto dos encontros de todos os outros pares, que exigem uma declaração. Além disso, o ramo de jogador homem verifica a flag errada, então o bloqueio próprio da Green nunca é verificado: um jogador homem que nunca se declarou recebe os encontros da Green não importa quem ele tenha escolhido no Mundo dos Sonhos.

*Fonte:* file 228 L761: `CheckFlag 1645` → `GoToIf [1]` manda você para a conversa simples "Como você tem passado?" quando você **se declarou**, o oposto de todos os outros scripts de encontro (739 L2301, 859 L719, 851 L930, 758 L3645, 216 L2786). Para jogadores homens L789 verifica a flag 106 (pegou um inicial, sempre ativada) onde o ramo feminino verifica o bloqueio de Red 2154, então o bloqueio de Green 2141 nunca é verificado.

### Jogadoras e a declaração ao Red

**Uma jogadora nunca consegue se declarar para Red após o Mundo dos Sonhos.** A declaração de Red verifica o bloqueio da Green em vez do bloqueio do Red, e toda escolha no Mundo dos Sonhos que uma jogadora pode fazer bloqueia Green, inclusive escolher Red.

*Fonte:* file 109 script 21 (2º andar da Estrada da Vitória object 15) L2369 verifica apenas a flag 2141 para ambos os gêneros; nada no file 109 verifica o bloqueio de Red 2154. Toda escolha feminina ativa 2141 (file 898 L2392–L2632, incluindo "Red" em L2443–L2475, o único bloco que deixa 2154 limpa).

### Leituras de amor e declarações

**Qualquer leitura de amor concluída conta para as declarações, mesmo "Prefiro só amizade" ou respostas erradas.** Isso só importa para pares reabertos após o Mundo dos Sonhos.

*Fonte:* file 895 L430/L989/L1497 ativam a flag 1618 para toda leitura concluída; as declarações (files 109, 110, 758, 923) verificam apenas 1618, não a flag de "futuro próximo" 1619 (ativada só em L993; lida por file 895 L601 e pela Fazenda MooMoo, file 251 L861).

### Sala de parceiros da Torre de Batalha (referência)

**As cenas da sala de parceiros da Torre de Batalha que reabririam Yellow e Misty não podem ser alcançadas.** Veja [Fronteira de Batalha, Cidade de Cianwood e Cidade de Mahogany](#fronteira-de-batalha-cidade-de-cianwood-e-cidade-de-mahogany) para a entrada completa.

*Fonte:* file 75 L1521, L1658; file 249 L4250–L4254; detalhes na entrada da Fronteira de Batalha, da Cidade de Cianwood e da Cidade de Mahogany.

### Batalhas no Mundo dos Sonhos antes do velho

**Se você enfrentar Will ou Karen no Mundo dos Sonhos antes de falar com o velho, perde a escolha de par.** Ele desaparece após qualquer uma das batalhas, e sair pela estátua quebrada então bloqueia todos os pares. Fale com o velho primeiro. Provavelmente intencional, mas fácil de perder.

*Fonte:* file 898: ambos os finais de batalha (L1261 Will, L1757 Karen) vão para L2307, que ativa a flag 2300 (hide flag do velho; ele é object 0, script 2). A estátua (object 3, script 6, com a Pluma Lunar → L1763) salta para L2337 e bloqueia 2141–2145 e 2153–2157 a menos que a escolha do velho tenha ativado 2302 (L1808).

### Capacete Rochoso e a caça aos insetos

**Pegar o Capacete Rochoso na Floresta Ilex antes de terminar a caça aos insetos estraga a caça.** O homem do Capacete Rochoso está ligado ao Ariados da caça. Se você pegar o Capacete Rochoso primeiro, a rocha do Ariados não faz nada e a caça conta o Ariados sem creditar você. A caça ainda pode ser concluída, mas você consegue lidar com no máximo dois insetos pessoalmente, então perde o prêmio máximo. Se você encontrar o Ariados primeiro, ele não entrega o Capacete Rochoso até a caça terminar. Um Capacete Rochoso pego no meio da caça significa que dá para conseguir um segundo depois. Termine a caça aos insetos primeiro. A parte do homem do Capacete Rochoso foi testada em emulador (o presente dele ativa o registro do Ariados); a caça em si não foi jogada do início ao fim.

*Fonte:* file 92 script 20 verifica e ativa a flag 2104 (@985/@1056, entrega item 324), a flag de "concluído" do Ariados: o ponto do Mel ignora você quando ela está ativada (L1927 → L4344) sem somar à sua contagem, mas toda verificação de fim da caça (L4490, L4608, L9322, L9722) exige apenas 2104, e a rocha do Skorupi também resolve um Ariados ainda escondido (L9976–L10004), então a caça termina com no máximo dois insetos creditados (sem prêmio máximo, PP Máximo + Escama de Coração). 2104 é limpa no fim da caça (L5709) (D-1412).

### Missão do Purugly e a caça aos insetos

**Sair da Floresta Ilex no meio da caça pode embaralhar a missão do Purugly em Goldenrod.** A cena da Equipe Rocket pode começar assim que você entra na casa da garota, pular a escolha da clínica ou contar como "ficou com o Purugly", e concluir a caça aos insetos depois apaga seu progresso com o Purugly. Termine a caça aos insetos primeiro. Não confirmado no jogo.

*Fonte:* var 0x409D é ao mesmo tempo o estado do Ariados (file 92, valores 1–5) e o estado da missão do Purugly (file 897, valores 2–6); o fim da caça a redefine para 1 (file 92 L5737) (D-1413).

### Prêmio do Sorteio Diário de sexta-feira

**O prêmio do Sorteio Diário de sexta-feira não é o anunciado.** A atendente anuncia uma Bola Preciosa, mas o 1º prêmio é um Doce Antigo. Em chinês também diz Bola Preciosa.

*Fonte:* file 901 L1946 (1º prêmio) → cadeia dos dias da semana L2792 → L4034 entrega item 54 (Doce Antigo) às sextas-feiras; bank 589#42 (D-1414).

### Opção de 500 fichas no Cassino

**Com o preço aumentado no Cassino, "500 fichas por $50000" entrega apenas 50 fichas.** **Corrigido no patch PT-BR:** a opção entrega 500 fichas. Na hack original, escolha "50 fichas por $5000" em vez disso, quantas vezes precisar. Testado: $60,000 → $10,000 por 50 fichas; a opção de $5,000 entrega as mesmas 50 fichas.

*Fonte:* file 903 L6374–L6455 (menu 94/95) → L7575: `HasEnoughMoneyImmediate 50000`, `SubMoneyImmediate 50000`, `GiveCoins 50` (L7596–L7623) (D-1415).

### "Descansar um pouco" da Cynthia

**O "Descansar um pouco" da Cynthia pede uma Carta Neve, mas tentaria recolher uma Carta Bolhas.** Em casa na Cidade de Pallet, Cynthia só adiciona "Descansar um pouco" ao menu dela se você estiver carregando uma Carta Neve, mas escolher a opção tenta recolher uma Carta Bolhas em vez disso. Na prática a opção nunca aparece: ela exige a etapa da mudança, que nenhum jogador consegue concluir, e nenhuma das duas Mails pode ser obtida em lugar nenhum do jogo (veja [Cidade de Pallet a Cidade de Pewter](#da-cidade-de-pallet-à-cidade-de-pewter), que também lista as outras incompatibilidades de Mail). No mesmo menu, "Agora não posso" mostra a fala de despedida da Misty em vez da fala da Cynthia. Inofensivo.

*Fonte:* file 842 script 15 (1º andar, Cynthia object 8, hide flag 422): L1064 exige var 0x40B5 ≥ 7 → L7063 `HasItem 144` (Carta Neve) → menu 537#197 "Descansar um pouco" → L7154 → L8417 `TakeItem 139` (Carta Bolhas; resultado não verificado) → warp para 2º andar, 0x40B5 = 8 (L8473). "I'm busy" (L7161) exibe 537#212 (Misty) em vez de #218. 0x40B5 = 7 só é definida no file 843 (2º andar), cujo script do PC (script 1, L41 → L363) termina em L4292 para todo jogador com um inicial (flag 106) enquanto a var está em 6, o valor deixado pela visita da Mãe (file 736 script 4). Itens 139/144 não têm fonte (site/src/data/items.json; D-1398).

### Fotógrafo da Rota 34

**O fotógrafo nunca aparece na Rota 34.** A visita dele lá verifica uma Insígnia que não existe, então ele fica sempre escondido e você não consegue tirar a foto dele nessa rota. Cosmético. Testado em emulador (quarta e quinta-feira, todas as 16 Insígnias). Lido apenas do script: uma fala da Rota 30 nunca aparece pelo mesmo motivo.

*Fonte:* D-1334; file 237 @4691 `CheckBadge 18` (sempre falso) → L6244 ativa a hide flag 638 do fotógrafo; Rota 30: file 227 @789 `CheckBadge 16`.

### Travamento ao entrar na Cidade de Goldenrod

**Entrar na Cidade de Goldenrod pode travar o jogo se tanto os moradores quanto a multidão da tomada da Equipe Rocket estiverem ligados ao mesmo tempo.** A cidade passa a precisar de mais gráficos de personagens do que o jogo tem espaço para carregar. Normalmente a história troca um grupo pelo outro, mas algumas cenas (a primeira entrada no Hall da Fama, o deck da Torre de Rádio e o 1º andar) alternam apenas um deles, e ainda não se sabe qual ordem real na história deixa ambos ligados. Mantenha um save de antes de entrar em Goldenrod. Testado em emulador (ROM em chinês e build em inglês) com ambos os grupos ligados.

*Fonte:* D-1547; hide flags 439 (moradores) e 441 (multidão da tomada): 33 gráficos de overworld para 32 espaços. Mudanças de flag única: file 822 @2482, file 34 @1195, file 29 @3194/@3407.

### Placa da Floricultura de Goldenrod

**A placa ao lado da Floricultura de Goldenrod o chama de Loja Pokémon.** A loja lá dentro continua sendo a Floricultura (Vasos de Frutas e outros artigos). A placa em chinês diz a mesma coisa; a em inglês mantém isso. Cosmético.

*Fonte:* D-1475. File 882 script 30 (evento bg em ≈373,333, `TrainerTips 46`, bank 0573#46 友好商店); a porta da Floricultura fica em ≈371,332. Observado em emulador (`emu_harness.py vqueue --case sign`): a placa lê 0573#46 e fica sob o toldo da Floricultura.

## Torre de Rádio, Cidade de Ecruteak e Cidade de Olivine

[Missões desta página](10-ecruteak-olivine.md)

### Domo Pokéathlon e a árvore da Rota 36 (não é bug)

**Visitar o Domo Pokéathlon não afeta a árvore da Rota 36.** Uma versão anterior desta página alertava que uma primeira visita ao Dome entre a Insígnia da Planície e a cena da árvore estranha faria Crystal desaparecer da árvore e bloquearia a estrada para a Cidade de Ecruteak. A cutscene da primeira visita ao Dome do jogo original nunca roda nesta hack, então nada no Dome mexe com a Crystal. Testado em emulador (ROM em chinês e build em inglês): entrar caminhando a partir da entrada do Dome após a Insígnia da Planície não disparou cena alguma, e o grupo da Crystal continuou ligado.

*Fonte:* flag 551 esconde Crystal, Gold, Bayleef e Quilava na árvore (file 243 objects 3, 11–13; ativada em novo jogo, file 149 L178; limpa pela Insígnia da Planície, file 883 L621; ativada pela cena da árvore, file 243 L1179). A cena original de primeira visita ao Dome 1º andar (file 123 script 1 → L981/L1046, que limpa e reativa 551) era iniciada por um coord trigger em ≈23,10; os eventos do Dome na hack (events 252, zone 281) não têm coord triggers, e o cabeçalho de script do mapa (file 384) só roda script 24 ao carregar (`SetFlag 2515`). A ROM americana tem o gatilho. Emulador: flags 551/463 limpas, var 0x40E2 = 0, caminhado da entrada (≈23,22) até ≈23,10: apenas script 24 rodou, sem mensagem, 551 ainda limpa (work/build/harness/guide-review-20261006/known-issues/dome_cn|en/).

### Contador da missão do amor de filhote

**A missão do amor de filhote compartilha um contador de progresso com a história do Ginásio de Goldenrod, provavelmente sem prejuízo.** A história do Ginásio sempre termina antes de a missão poder começar.

*Fonte:* var 0x408D: a missão usa valores 5–9 (files 245 L778/L1076 e 25 L2510/L4192/L5289), a cadeia do Ginásio 1–4 (files 32 L2650, 883 L673/L1012/L1846, 888, 890). A mãe fica na guarita do Parque Nacional na Rota 36 (file 245, zone 104), que você só alcança depois que a Insígnia da Planície (define a var como 4) abre as Rotas 35 e 36.

### Carta do Pidgey da Rota 35

**Ler a carta do Pidgey da Rota 35 não faz a Enfermeira Joy da Cidade de Viridian entregar seu presente de novo.** Os dois compartilham um interruptor, mas sem prejuízo: aquela Enfermeira Joy já foi embora até lá e nada a traz de volta.

*Fonte:* flag 1061 é limpa por file 240 L4099 (Pidgey), verificada por file 925 L648 (quem escreveu) e file 742 L238–L279 (Enfermeira Joy do Centro Pokémon de Viridian, object 8, 2 Curas Paralisia); file 883 L613 (Insígnia da Planície) a ativa. O objeto dela fica escondido pela flag 1244 (ativada em file 738 L1655 e file 212 L1935, nunca limpa). A carta não pode ser lida antes da Insígnia da Planície.

### Prof. Birch e o Sudowoodo desmascarado

**O Sudowoodo desmascarado já fica na Rota 36 antes da cena da árvore estranha, e a lembrança de Birch sobre o resgate passa a seguir o Sudowoodo.** Todo jogador encontra o Sudowoodo perto da guarita do Parque Nacional assim que chega àquela parte da Rota 36, antes da cena da árvore estranha, quer tenha salvado o Prof. Birch na Rota 12 ou não. Depois da Insígnia da Planície, Birch na casa do avaliador de amizade em Goldenrod não "se lembra" mais de ter sido resgatado, mesmo que você o tenha salvado. Concluir a história do Sudowoodo da Rota 36 o faz "se lembrar" de novo, mesmo que você nunca o tenha salvado. Cosmético.

*Fonte:* flag 111 é a hide flag do Sudowoodo desmascarado (file 243 object 20) e "salvou Prof. Birch" (ativada em file 199 L2249; lida em file 888 L272). A Insígnia da Planície a limpa (file 883 L617), e o fim da história do Sudowoodo na Rota 36 a ativa de novo (file 243 L3814); nenhum outro script mexe nela. O Sudowoodo (≈392,235) fica a oeste da árvore estranha (object 4, ≈415,246), na parte da Rota 36 acessada pela guarita do Parque Nacional, que abre só após a Insígnia da Planície, então 111 já está limpa para todo mundo quando você chega lá. O texto antigo dizia que apenas quem não salvou Birch o vê cedo.

### Desafio de Will e Karen no Parque Nacional

**Will e Karen podem pular o desafio do Parque Nacional se você tiver feito certas outras cenas antes.** A cena de Gold no Cassino e a aposta da pedra bruta em uma Casa dos Ilhéus contam como derrotá-los, e ele então só diz "Vencer a gente faz bem ao seu ego, hein?". Também funciona no sentido inverso: derrotar Will e Karen pula a cena de Gold no Cassino. A Insígnia da Planície e a cena do Silver na Rota 37 reiniciam tudo isso, então apenas cenas no meio desse intervalo contam. Cosmético. Não confirmado no jogo.

*Fonte:* flag 1604 é ativada por file 25 L2668 (Will e Karen derrotados), file 903 L3184 (cena de Gold no Cassino, que por sua vez é pulada quando 1604 está ativada, L2003) e file 737 L3404 (Casa dos Ilhéus, zone 507); lida em file 25 L478/L796 (→ L2585, msg 123), file 737 L442 e file 58 L2051 (apenas verificação, não ativação). Limpa pela Insígnia da Planície (file 883 L649) e pela cena da Rota 37 (file 246 L331).

### Mensagem da fita do Arthur

**Corrigido no patch PT-BR: o presente de fita do Arthur na Rota 36 (e o dos outros seis irmãos dos dias da semana) termina normalmente.** Na hack original, a mensagem fica presa na tela. Isso acontece com todos os sete irmãos dos dias da semana. Arthur entrega sua fita às quintas-feiras depois que você conhece os sete. O seu primeiro Pokémon da equipe recebe a fita, mas a cena para logo após a mensagem de "colocou a fita", que permanece na tela. O jogo não trava: você ainda consegue andar, e apertar X abre o menu (que limpa a mensagem) e permite salvar. Versões anteriores desta página chamavam isso de travamento; testado em emulador, não é um travamento.

*Fonte:* file 243 script 2 (dia da semana 4, var 0x4094 = 7) → L1617 → L2301–L2334: `GiveRibbon` 62, `PlayFanfare [20]`, depois opcode 2009 em @2334, que o interpretador (RunScriptContext 0x0203F474) rejeita por ser ≥ 843 comandos e interrompe o script (D-1331; work/notes/softlock_audit.md). Observado para todos os sete irmãos em ambas as ROMs (`emu_harness.py guide0813 --case ribbon`): o byte de fita do líder muda, o script morre no opcode inválido, a janela permanece aberta, o jogador anda, X abre o menu e SALVAR pergunta se quer salvar; o presente diário normal (var 0x4094 = 6) termina sem problemas. O restante do final original (`WaitFanfare`, o `SetFlag` do dia, `CloseMsg`, `ReleaseAll`) nunca executa (D-1558).

### Tamanho do desafio pós-jogo do Morty

**O desafio pós-jogo do Morty pede três Pokémon, mas exige seis.** Se você voltar após o Hall da Fama final sem a Insígnia da Névoa, Morty pede um 3 contra 3 e depois diz "Use pelo menos seis Pokémon". A batalha ainda é uma Batalha em Dupla 6 contra 6. Leve seis Pokémon.

*Fonte:* file 918 L500 → L1055: 605#79 (3 contra 3), depois a verificação da história principal exibe 605#20. Trainer 31 ×2.

### Pokémon Nv. 1 do Morty

**O time do Ginásio do Morty tem três Pokémon no Nv. 1.** Os dados da equipe dele têm Gengar, Dusclops e Mismagius no Nv. 80, além de Mimikyu, Dhelmise e Sinistcha no Nv. 1, seis Pokémon ao todo. A batalha usa mesmo esse time: testado em emulador, o lado dele tem Gengar, Dusclops e Mismagius no Nv. 80 e Mimikyu, Dhelmise e Sinistcha no Nv. 1, então metade do lado dele desmaia quase na hora.

*Fonte:* dados de equipe do trainer 31 (Morty), party count 6 (site/src/data/trainers.json, exportado da ROM); usado pela batalha do Ginásio `TrainerBattle 31, 31` em file 918 (D-1440).

### Regra de Fantasma do Morty

**A regra "fracos contra o tipo Fantasma" do Morty recusa alguns Pokémon que não deveria e deixa outros entrarem.** Ela recusa Exeggutor e Rotom, que são Psíquico ou Fantasma nesta hack. Deixa entrar Stunfisk, Yungoos e Gumshoos, que não são. (Golduck e Noctowl são Psíquico nesta hack, então estão certos.)

*Fonte:* file 918 L1140–L13661 é uma lista fixa de 660 espécies banidas, não uma verificação de tipo (todas saltam para L14645). Recusados: Exeggutor (103), Rotom (479), além de Meloetta (648, obtida apenas no encontro do calendário de 14 de julho). A lista é incompleta após #493.

### Charada da lanterna 2 (não é bug)

**A resposta da charada da lanterna 2 está certa.** Isso não é bug. A pista "Cabeça redonda, mão redonda também, corpo e olhos redondos, e antenas ele tem" combina com Ledyba, No. 165, então a resposta é 5.

*Fonte:* file 916 L6188 (bank 603#126); índice de menu 4 ("5") é a única opção que não salta para a cadeia de falha (L7067). Ledyba é #165. Versões anteriores desta página a listavam como não confirmada.

### Dúzia de Leite Moomoo

**O fazendeiro da Fazenda MooMoo promete uma dúzia de Leite Moomoo, mas entrega uma.** Em chinês também diz "uma dúzia". Cosmético.

*Fonte:* bank 391#15 (一打哞哞牛奶); file 251 L1370 exibe msg 15, depois L1375–L1387 entrega item 33 (Leite Moomoo) ×1 via `CallStd 2033`, flag 2301.

### Regra de Defesa da Jasmine

**A regra de Defesa da Jasmine recusa Aegislash e deixa vários Pokémon fracos entrarem.** A regra dela exige três Pokémon com Defesa base de 130 ou mais. Aegislash é recusado embora Doublade seja permitido; Stunfisk, Yungoos e Gumshoos entram. Mesma lacuna da lista do Morty.

*Fonte:* file 909 L839–L14918 é uma lista de 742 espécies banidas (→ L15137), correta de #1–#493 mas irregular depois: Aegislash (#681, Def base 140) recusado; Stunfisk, Yungoos e Gumshoos (Def 30–84) passam entre os Pokémon que você pode obter. Texto da regra 607#30.

### Fala cortada da MT da Jasmine

**A fala "E esta MT também..." da Jasmine é cortada e nenhuma MT é entregue no Ginásio.** MT91 Canhão de Flash vem depois, no Farol, após você levar a Poção Secreta. Provavelmente intencional (a emergência no Farol a interrompe), mas parece ter sido perdido.

*Fonte:* file 909 L14988 (msg 3), depois L15154 ("Senhorita Jasmine! Problemas!!!"); a MT (item 418) é entregue em file 66 L3606.

### Peça de Máquina não utilizada no porto de Olivine

**Uma cena não utilizada de Peça de Máquina no porto de Olivine não pode ser alcançada.** A Peça de Máquina do Café é a que funciona. Inofensivo.

*Fonte:* file 152 script 6 entrega uma Peça de Máquina (item 481), ativa flag 458 e esconde object 3, mas zone 240 tem apenas objects 0–2 e nada o executa. A cópia do Café fica em file 915 L1968–L1986.

### Registro do Machoke do Café reiniciado

**Duas cenas da história reiniciam o registro de você ter alimentado o Machoke do Café, sem prejuízo.** Ambas acontecem antes de você poder chegar ao Café.

*Fonte:* flag 458 é limpa por file 246 L303 (cena da Rota 37) e file 23 L3547 (cena da Torre Queimada), e ativada por file 915 L1986 (Peça de Máquina do Café) e file 152 L222 (cópia não utilizada).

### Personagem de teste da guarita da Rota 38

**Um personagem de teste esquecido poderia quebrar a história dos Motoqueiros de Alto Mare se algum dia aparecesse.** Ele fica escondido na guarita da Rota 38 para a Cidade de Ecruteak e oferece "Mandar para Alto Mare" ou "Manter em Kanto". Ele deve continuar escondido. Inofensivo em uma partida normal.

*Fonte:* file 248 script 4 (guarita da Rota 38 para Ecruteak object 2, hide flag 1366) reescreve flags 2013–2023, 1109, 1663, 1673, 1580 e var 0x4097 (L145–L208, menu 248 msgs 3–5; veja [Cidade de Saffron a Ilha Cinnabar](05-saffron-cinnabar.md) e [Ilhas Sevii e Planalto Índigo](06-sevii-islands-indigo.md)).

### Registro de Will e Karen, falso capanga e Chimchar

**Recusar Will e Karen, derrotar o falso capanga da Rota 39 e pegar o Chimchar do Prof. Rowan ficam todos salvos como uma coisa só.** Em uma partida normal isso não causa efeito: Rowan vai embora após a Insígnia da Planície, e a Rota 39 só pode ser alcançada após a cena de Silver na Rota 37, que remove Will e Karen. Não confirmado no jogo.

*Fonte:* flag 1620 é ativada por file 25 L2654/L2763/L5333 (Não para Will e Karen; scripts 7/8 então saltam para a fala "preciso de provas"), file 249 L776/L2122 (falso capanga) e file 890 L2175 (Chimchar; script 10 a verifica em L343), e limpa pela Insígnia da Planície (file 883 L653) e pela cena da Rota 37 (file 246 L327) (D-1431).

### Menu de Fruta Leppa de Olivine

**O menu de Fruta Leppa do vendedor de Olivine nunca aparece.** Ele sempre vende Apólices de Fraqueza.

*Fonte:* file 907 L2237 salta para o ramo da Fruta Leppa (L3165) apenas enquanto flag 106 (pegou um inicial) está limpa; 106 é ativada quando você recebe seu inicial (file 738 L3946/L4080, file 840 L238) e nunca limpa (D-1418).

### Ordem de falha nas charadas da lanterna

**Uma resposta errada na 4ª ou 5ª charada da lanterna faz o Vovô perguntar as charadas 2–5 de novo antes de dizer que você falhou.** Cosmético.

*Fonte:* file 916 L6631–L6715 e L6809–L6893 saltam para L6935, a charada 2 da cadeia de falha, em vez da charada 5 (L7331) ou da fala de falha (L7463) (D-1419).

### Conversa na guarita da Rota 36

**As pessoas na guarita da Rota 36 sempre dizem que a árvore estranha ainda bloqueia a estrada, mesmo depois que ela sumiu.** Cosmético. Testado em emulador. Lido apenas do script: a fala "já está aberta" da porta da Elite dos Quatro e uma fala da Rota 4 nunca aparecem pelo mesmo motivo.

*Fonte:* D-1336; file 862 verifica flag 450 (0x1C2), que a hack nunca ativa (a árvore é escondida pela flag 463); files 817 @1623 e 178 @121.

## Fronteira de Batalha, Cidade de Cianwood e Cidade de Mahogany

[Missões desta página](11-cianwood-mahogany.md)

### Recompensa do Desafio das Ilhas Redemoinho

**O Desafio das Ilhas Redemoinho paga a recompensa após visitar apenas uma ilha, repetidas vezes.** Depois de visitar apenas a ilha noroeste, você pode resgatar um prêmio, aceitar o desafio de novo e voltar direto para pegar outro prêmio. Testado em emulador: entregar relatório, aceitar de novo, entregar relatório de novo: dois prêmios.

*Fonte:* file 872 L2417–L2450 testa a flag 2097 quatro vezes em vez de 2097/2098/2099/2100, depois limpa 2094 e oferece o desafio novamente.

### Resposta do quiz da ilha nordeste

**O quiz da ilha nordeste aceita Cidade de Azalea, e não Cidade de Ecruteak, como o outro lugar ligado a Lugia.** Possivelmente intencional (o Sino da Maré sob o Poço dos Slowpoke).

*Fonte:* file 960 L1397–L1491 (e a cópia em L2878): bank 0735#53–57; opções 1–3 saltam para a linha de falha L2952, então apenas a opção 0 (Cidade de Azalea) passa.

### Lugia: uma chance

**Lugia some para sempre depois que você o captura, nocauteia ou foge.** Só uma derrota permite tentar de novo. Salve antes da batalha.

*Fonte:* file 104 L3915 `WildBattle 249`; `CheckBattleWon` só é falso em derrota ou empate (→ L4216 `WhiteOut`). Qualquer outro resultado ativa flag 579 (hide flag de Lugia), esconde o círculo de invocação das irmãs e ativa 265 (L3939–L3967); as irmãs então vão embora (flag 581, L4154). A única limpeza de 579 fica dentro da cutscene de invocação (L3616), e a oferta de Satsuki no teatro de dança (file 924 L4299) é fechada por 265.

### Estátua do Monte Mortar e o Orbe Lustroso

**A estátua do Monte Mortar diz que ressoou com seu Orbe Lustroso sem verificar se você tem um.** Ela abre após o Hall da Fama final, não o primeiro, e leva você ao espaço de Palkia.

*Fonte:* file 98 script 3 L137–L179: exige apenas flag 2261, sem `HasItem`; depois `Warp 521`.

### Cópia do Desafio das Ilhas Redemoinho na Caverna Escura

**A cópia inalcançável da Caverna Escura também guarda uma cópia do Desafio das Ilhas Redemoinho.** Nada leva até aquela caverna. Inofensivo.

*Fonte:* file 964 (zone 176, Caverna Escura lado da Rota 31) verifica as mesmas flags 2094–2100 (L104–L385, L2650/L2661). Nenhum warp de mapa nem `Warp` de script leva até zone 176.

### Yellow e Misty na sala de parceiros da Torre de Batalha

**Yellow e Misty nunca aparecem na sala de parceiros da Torre de Batalha.** Por isso as cenas que reabririam o romance delas não podem ser alcançadas. Elas são removidas quando a cena do Gold na Rota 39 acontece, o que você sempre vê antes de a Fronteira de Batalha abrir; Yellow também vai embora na sua primeira visita à Casa do Treinador.

*Fonte:* file 75 objects 2 (Yellow, flag 603) e 5 (Misty, flag 336). 603 é ativada por file 249 L4250 (cena do Gold na Rota 39) e file 746 L80 (primeira visita à Casa do Treinador); 336 por file 249 L4254; nada limpa nenhuma das duas. As cenas limpariam os bloqueios de romance 2143/2142 (file 75 L1521, L1658).

### Pedra do Jirachi sem Pedaços de Estrela

**A pedra do Jirachi pode ser "consertada" sem nenhum Pedaço de Estrela.** Escolha Sim repetidamente para consertar a pedra. Cada conserto recolhe um Pedaço de Estrela se você tiver uma, mas ainda conta se você não tiver nenhuma. A seu favor. Testado em emulador: sem Pedaços de Estrela a pedra ainda desperta após sete consertos; com dez, sete são usadas.

*Fonte:* file 81 script 10 → L1588 (menu) → L1801–L1861: `TakeItem 91` (Pedaço de Estrela) roda sem verificação `HasItem` e seu resultado é ignorado; `AddVar 0x408C, 1` sempre vem em seguida.

### Pedra do Jirachi e o contador da história

**A pedra do Jirachi conta seus consertos em um contador da história, e a cena dela sobrescreve o progresso dessa história.** Se você já concluiu a história lendária que termina com a Crystal levando Suicune para o orfanato na Cidade de Cherrygrove, a pedra precisa de exatamente sete consertos. Se você ainda não concluiu, ela precisa de mais, e quando a pedra vira Jirachi a cena sobrescreve o progresso dessa história, então as cenas restantes dela podem nunca acontecer. Conclua essa história antes de começar a consertar a pedra. Testado em emulador com a história concluída: o sétimo conserto desperta Jirachi.

*Fonte:* file 81 L1849 `AddVar 0x408C, 1`, L1855 Jirachi aparece em ≥ 24 (→ L1985). 0x408C é a var da história de investigação lendária (valores 0–17: files 739, 738, 212, 178, 853, 923, 900, 815, 899, 31, 129, 758, 195, 851); seu maior valor é 17, definido em Cherrygrove quando Crystal leva Suicune para o orfanato (file 847 L5336). Consertos necessários: 24 − valor atual (7 em 17). A cena do Jirachi define 0x408C = 23 antes da batalha contra a Equipe Rocket (L2637, trainers 629/630) e 25 depois dela (L2868); verificações da história que ainda esperam 3, 12 ou 15 (files 178, 758, 129, 31, 133, 195) nunca mais podem passar. A pedra exige flag 2261 (Hall da Fama final).

### Homem de Cortar na Fronteira de Batalha sem MO01

**Sem MO01, o homem de Cortar na Fronteira de Batalha inicia a rotina do fotógrafo em vez disso.** Quase todo jogador já tem MO01 até lá. Testado em emulador: sem MO01 falar com ele tira uma foto; com ela ele diz sua fala sobre Cortar.

*Fonte:* file 81 script 6 L1043–L1057: sem item 420 (MO01) salta para L1491, dentro da rotina de foto do fotógrafo de terça/sábado (verificação de dia da semana em L1377).

### Anúncio da batalha de memória Batalha em Dupla

**A batalha de memória Batalha em Dupla anuncia uma Batalha Individual.** Cosmético.

*Fonte:* file 78 L1033 exibe msg 32 ("a Batalha Individual nas suas memórias") antes de `TrainerBattle x, x` (Double); msg 33 ("Batalha em Dupla") não é usada.

### Poção Secreta entregue de novo

**Durante a crise do Amphy, Gold e Crystal entregam outra Poção Secreta toda vez que você fala com eles sem ter uma.** A cena na Farmácia de Cianwood repete e o farmacêutico entrega uma nova, então você pode acabar com várias. A seu favor. Curar Amphy consome uma; Gold e Crystal então deixam a farmácia, e o balcão de remédios herbais do farmacêutico (fechado enquanto eles estão lá) abre novamente. Testado em emulador (ROM em chinês e build em inglês): após a cura o balcão volta a vender. A entrega repetida foi lida do script.

*Fonte:* file 878: scripts 2/3 (Gold, Crystal) testam apenas `HasItem 464` (L187/L351) antes de repetir a cena e entregar item 464 em L1170, sem flag. O balcão (script 1) abre somente enquanto flag 471 está ativada; Gold, Crystal e seus Pokémon (objects 1–4) usam 471 como hide flag. 471 é ativada pela cena do Gold na Rota 39 (file 249 L4118) e limpa quando a crise começa (file 66 L2507); a cura (file 66 script 16) executa `HidePerson 0` na Jasmine, cuja hide flag é 471, então ela ativa 471 novamente. Emulador: work/build/harness/guide-review-20261006/ch11/ (cure_{cn,en}: 471 limpa → ativada, uma Poção Secreta recolhida; after_{cn,en}: menu do balcão exibido). Corrigido: esta entrada costumava dizer que o balcão nunca reabre e que Gold e Crystal ficam para sempre.

### Bola Isca mantida

**A garota da Bola Isca "recebe" sua Bola Isca, mas você fica com ela.** A seu favor.

*Fonte:* file 872 L3369–L3396 agradece e entrega a recompensa, sem `TakeItem` (o único `TakeItem` do arquivo é o do tutor de Corpo-a-corpo em L5159).

### Regra de Lutador do Chuck

**A regra de apenas Lutadores do Chuck recusa Staraptor e deixa alguns Pokémon não-Lutadores entrarem.** Staraptor é Lutador/Voador nesta hack, ainda assim é recusado. Stunfisk, Braviary, Yungoos e Gumshoos passam.

*Fonte:* file 874 L1213–L14950 é uma lista de 724 espécies banidas (→ L15233) cobrindo todo Pokémon não-Lutador até a Gen 4, mas faltando muitos posteriores; ela bane a espécie 398 (D-1409). A maioria das espécies posteriores faltantes (Patrat, Woobat, Klink e outros) não pode ser obtida nesta hack; os obteníveis que passam são 618, 628, 734, 735.

### Green e Silver junto à estátua de Persian (não é bug)

**Green, Silver e seus Pokémon junto à estátua de Persian vão embora para sempre após a cena deles.** Isso não é bug. Uma versão anterior desta página dizia que eles poderiam voltar a cada visita, mas o desfecho da cena os remove permanentemente.

*Fonte:* file 881 objects 10–13 (zone 385) usam hide flag 2235, que nenhum `SetFlag` toca, mas script 13 termina com `HidePerson 10–13` (L1317–L1329), e `HidePerson` ativa a hide flag do objeto permanentemente (nota de engine em work/notes/guide_errata.md).

### Chatot do Petrel: uma chance

**O Chatot do Petrel só pode ser capturado uma vez, logo após a cena da sala de rádio, e apenas antes de você sair do 2º subsolo do QG da Equipe Rocket.** Quando a cena termina, todo mundo sai exceto o Chatot. Fale com ele: "O Chatot do Petrel. Ninguém mais o quer. Capturar?" → Sim inicia uma batalha selvagem contra um Chatot (Nv. 10). Capturar, nocautear, fugir ou perder o removem para sempre, e o mesmo vale para sair do andar sem falar com ele. Responder Não é seguro enquanto você permanecer no andar. Possivelmente intencional. Testado em emulador (ROM em chinês e build em inglês): após a cena o Chatot oferece a batalha.

*Fonte:* file 90 script 6 (L888 `CheckFlag 500` → L2874, msg 111#99; `WildBattle 441` em L3650). O Chatot é 2º subsolo object 31 com hide flag 500. O desfecho da sala de rádio (script 5) executa `HidePerson` nos objects 29, 30, 32–41 (L2582–L2813), que compartilham a hide flag 500, então 500 é ativada enquanto o Chatot ainda está na tela; qualquer carregamento posterior do andar o esconde. Após a batalha L3674 ativa 500 e o esconde; uma derrota vai para `WhiteOut` (L3629), com 500 já ativada. Emulador: work/build/harness/guide-review-20261006/ch11/chatot_{cn,en}. Corrigido: esta entrada costumava dizer que o Chatot nunca pode ser capturado.

### Presente não utilizado de Asa Prateada em Mahogany

**Um presente não utilizado de Asa Prateada na Cidade de Mahogany não pode ser alcançado.** Inofensivo.

*Fonte:* file 933 script 7 entrega uma Asa Prateada (item 482), ativa flag 2336 e esconde object 25, mas zone 133 (Casa Leste de Mahogany, quarto do Archer) tem apenas objects 0–24 e nada executa script 7. A flag 2336 também é ativada no telhado da Torre dos Sinos (file 21 L5896).

### Regra de clima do Pryce

**A regra de clima do Pryce bane por Pokémon, não por Habilidade.** A regra dele é "nenhum Pokémon cujas Habilidades mudem o clima". Ela bane Probopass (cujas Habilidades aqui são Robustez, Magnetismo e Ponto de Energia) e bane Charizard, Wailord e os demais mesmo sem uma Habilidade de clima. As Habilidades normais do Charizard aqui (Poder Solar, Incêndio, Garras Firmes) não incluem nenhuma Habilidade de clima; apenas uma forma especial tem Seca. Vanilluxe (Alerta de Neve) não é banido, mas não pode ser obtido.

*Fonte:* file 928 L269–L782: 28 verificações de espécie (→ L1083, msg 14). Banidos sem Habilidade de clima: Charizard (6), Probopass (476).

### Cena das feras na Torre Queimada e o líder da expedição

**A cena de Entei, Raikou e Suicune na Torre Queimada pode ser perdida, e as três feras junto com ela.** Depois que [Lance visita sua casa](01-pallet-to-pewter.md#cidade-de-pallet-a-visita-de-lance-em-casa-após-o-hall-da-fama-final), veja a [cena da soltura na Torre Queimada](10-ecruteak-olivine.md#torre-queimada-prof-hale-molly-e-as-três-feras-pós-jogo-liberta-entei-suicune-e-raikou) antes de falar de novo com o [líder da expedição no Monte Mortar](11-cianwood-mahogany.md#monte-mortar-a-expedição-de-cinco-membros-o-caminho-até-o-altar-necessária-no-capítulo-final). Nessa janela ele cumprimenta você como se nunca tivessem se visto. Se você responder Sim para "Você batalha bem mesmo?" e vencê-lo, o "Entre na expedição" dele reinicia a expedição. A cena da soltura então nunca acontece, então Entei (Ruínas de Alph), Suicune (Rota 25) e Raikou (Rota 47) nunca aparecem. Responda Não para evitar a batalha. Testado em emulador (ROM em chinês e build em inglês): após a vitória o subsolo da Torre Queimada continua vazio; após Não a cena acontece.

*Fonte:* var 0x409F: a visita de Lance (file 842 @2223) define 11; a cena da Torre Queimada (file 23 script 14, coord trigger 12–18,18–20 em 0x409F = 11) define 12 (L6953) e limpa as hide flags das feras 2318/2319/2320 (L6941–L6949; ativadas em novo jogo por file 842 @484–@492; objetos: Ruínas de Alph zone 326 obj 22, Rota 25 obj 34, Rota 47 obj 33). O líder (file 962 script 2, object 4, hide flag 461 nunca ativada) executa seu caminho de primeiro encontro para qualquer valor diferente de 3, 5 ou 10; vencer `TrainerBattle 897` (Psíquico Hewitt, L2706) leva à entrada na expedição, que termina em L3482 `SetVar 0x409F, 3` (D-1406). Emulador: var 0x409F = 11, líder → Sim, vitória → var 3, sem cena no gatilho; → Não → var 11, cena roda (msg 136) (work/build/harness/guide-review-20261006/known-issues/F/).

### Opção de Lugia da Satsuki

**A opção "Lugia" da Satsuki pode levar ao caminho do Ho-Oh e a um segundo Ho-Oh.** Se você já capturou Ho-Oh mas não Lugia, o primeiro menu dela é "Quero ver Lugia / Deixa para lá", e escolher Lugia mostra a fala do Ho-Oh ("o Sino Cintilante ainda está nas mãos do Morty"). Fale com ela de novo e escolha Lugia no menu completo em vez disso. A opção errada também reabre a batalha do Sino Cintilante do Morty e a Torre dos Sinos, então um segundo Ho-Oh pode ser capturado, repetidas vezes enquanto Lugia estiver sem captura. A parte do menu foi testada em emulador: "Quero ver Lugia" dá a fala do Sino Cintilante e reinicia a etapa da história que Morty verifica; o segundo Ho-Oh não foi jogado até o fim.

*Fonte:* file 924 L4299 (var 0x40A9 ≥ 11) → menu curto em L4915; escolha 0 salta para L4968 (609#87) e define var 0x40A9 = 7; Morty (file 918) verifica 7; Ho-Oh `GiveMon 250, 95` em file 21 @6116 (D-1407).

### Taxa do tutor de Corpo-a-corpo

**O tutor de Corpo-a-corpo sai de graça se seu Pokémon precisar esquecer um golpe.** Ele ainda diz que vai pegar as 3 Doces Raros. A seu favor. Testado em emulador: com espaço livre para golpe ele recolheu 3 Doces Raros; quando um golpe foi substituído ele não recolheu nenhuma.

*Fonte:* file 872 verifica as candies em @3410 mas só recolhe no caminho de espaço livre (@5159); o caminho de esquecer um golpe termina em L5393 com a mesma fala e sem `TakeItem` (D-1408).

### Batalha em Dupla de Lex

**O "Em dupla" de Lex na Rota 41 é uma Batalha Individual.** Ambas as opções iniciam a mesma Batalha Individual; Batalha em Dupla apenas adiciona uma verificação de tamanho da equipe. Testado em emulador: "Em dupla" manda apenas um Pokémon.

*Fonte:* file 960 script 2: menu L583–L604; ambos os caminhos iniciam `TrainerBattle 823, 0` (Swimmer Lex, L2332/L2392); Batalha em Dupla adiciona `GetPartyCount` (L2368) (D-1410).

### Falas da senha nas Ruínas do Acampamento

**Nas Ruínas do Acampamento, jogadoras veem uma das falas de Silver no lugar errado, e os dígitos lidos em voz alta estão errados.** Quando Green testa o número do papel amassado, ela lê 0-7-3-2-2, o que não bate nem com o papel (325003225300469) nem com a senha real 14246. Jogadoras veem ali a fala do Silver "Nesta bolinha de papel está escrito..." no lugar. Use 14246.

*Fonte:* file 881 @3792 `GenderMsgBox 90 91`: jogadoras veem 572#91 fora do lugar; 572#90 lê em voz alta 0-7-3-2-2 (D-1411; o rótulo de locutor mesclado é D-1121).

## Lago da Fúria, Cidade de Blackthorn e além

[Missões desta página](12-lake-of-rage-to-sinjoh.md)

### Respostas do quiz dos guardiões do lago

**Duas respostas do quiz dos guardiões do lago parecem erradas.** Na pergunta dos Koffing, tanto 0 quanto 2 fecham a conta (10 Mankey, Koffing e Mareep somando 26 pernas permitem 0–3 Koffing), mas apenas 2 é aceito. A pergunta do Pikachu aceita 14, embora quatro golpes possam ser aprendidos em 24 ordens, e 24 nem está entre as opções (12, 14, 16, 18). O texto em chinês talvez traga alguma regra oculta. Responda 2 e 14. A pergunta do Pikachu foi testada em emulador: só 14 avança; 12, 16, 18 e o botão B (que escolhe a última opção, 18) falham.

*Fonte:* bank 0618#8–12 e #28–32; file 935 L1111–L1198 (Q4: D-1439; `emu_harness.py hackbugs --case uxie`, o valor lido em L1260).

### Uxie, Mesprit e Azelf: uma chance

**Uxie, Mesprit e Azelf somem para sempre depois que você os captura, nocauteia ou foge.** Só uma derrota permite tentar de novo. Salve antes de cada batalha.

*Fonte:* file 934 scripts 29–31 (`WildBattle` 480/481/482 em L1563/L1636/L1709): `CheckBattleWon` só é falso em derrota ou empate (comando 220 → 0x0205172C), então uma captura, nocaute ou fuga esconde o guardião e ativa sua hide flag (586/587/588) e flag de "prova" (649/651/652). Apenas as provas dos lagos em file 935 (L795, L1404, L1517) limpam 649/651/652, e elas avançam var 0x4098 para que não possam ser repetidas.

### Spray Antienvelhecimento nunca é gasto

**O Spray Antienvelhecimento nunca acaba.** Um frasco funciona para sempre. Como o velho não faz outro enquanto você tiver um ("Você já não tem um Spray Antienvelhecimento? Use esse primeiro."), nunca dá para pegar um segundo. A seu favor.

*Fonte:* file 101 L5813–L5872 verifica item 429 e exibe "usou o Spray Antienvelhecimento!", mas nenhum script recolhe o item 429; 0121#151 diz que um frasco vale uma viagem; a recusa `HasItem 429` do fabricante fica em L5984 → L7021 (msg 152).

### Frutas Durin para o Spray Antienvelhecimento

**O Spray Antienvelhecimento precisa de 20 Frutas Durin, mas o jogo entrega apenas 16.** Swinub precisa comer 10 antes de o velho aceitar fazer o spray, e o spray em si consome mais 10. O Centro Pokémon de Mahogany dá 15 e Cidade de Fuchsia dá 1. Você precisa do spray para seguir Giovanni no capítulo final, então plante Frutas Durin para cultivar mais se faltar. Possivelmente intencional.

*Fonte:* file 101 L5640 (e L6733, L6873) recolhe 10 para Swinub, o que ativa a flag da receita 2249 (L7013, verificada em L3961/L4224); L6005/L6110 verifica e recolhe 10 para o spray (mais 5 Doces Raros, Cinza Sagrada, Água Fresca, $10,000). Presentes: 15 em Mahogany (file 931 L402), 1 em Fuchsia (file 804 L4158). Nenhum outro script entrega o item 182.

### Treinadores do Ginásio de Blackthorn

**Os Treinadores do Ginásio de Blackthorn podem nunca batalhar com você.** Se você aceitar o pedido do fazendeiro da Fazenda MooMoo para investigar sua Miltank doente (o pedido que leva ao Mundo dos Sonhos; ele faz o pedido assim que a terceira ordem do QG da Liga deixa a Miltank doente) antes de chegar à Cidade de Blackthorn, os quatro Treinadores do Ginásio são pulados e o Treinador da entrada só diz "Boas-vindas ao Ginásio de Blackthorn." Ainda dá para desafiar Clair. Para ter as batalhas contra os Treinadores do Ginásio, faça Cidade de Blackthorn antes de ajudar a Fazenda MooMoo. A parte do Ginásio foi testada em emulador: após o Sim ao fazendeiro o Treinador da entrada só diz sua fala; antes disso ele batalha com você.

*Fonte:* coord triggers do file 939 (scripts 7, 8, 10) exigem var 0x40A3 = 1, 2, 3 em sequência (script 7 L346 recorre a msg 13 em L14262); trainers 932–935. A var é definida como 1 apenas no fim do conflito da construção em Vermilion (file 774 L1161), como 5 quando você responde Sim ao fazendeiro da Fazenda MooMoo (file 251 L1423, oferecido enquanto flag 744 está limpa, isto é, a partir da ordem da rodada 3 do QG da Liga, file 31 @4666; o `ClearFlag 744` no Laboratório do Prof. Elm, file 840 @3194/@3324, fica no script 15 do laboratório, que nunca executa) e como 6 no Mundo dos Sonhos (file 898 L2307). O texto antigo citava apenas o Mundo dos Sonhos.

### Regra de Dragão da Clair

**A regra de apenas Dragões da Clair deixa muitos Pokémon não-Dragões entrarem.** Muitos Pokémon posteriores à Pokédex de Sinnoh entram; dos que você pode conseguir, Snivy, Excadrill, Stunfisk, Amaura, Yungoos e Gumshoos passam. Entre Pokémon mais antigos, Seadra é permitido mas Horsea não; Magmar, Porygon, Kecleon, Corphish, Shieldon e Drapion são permitidos; Trapinch e Swablu não são.

*Fonte:* file 939 L853–L14096 é uma lista de 698 espécies banidas (`PlayerHasSpecies`), não uma verificação de tipo; conferido contra os tipos em site/src/data/species.json. Espécies não-Dragão até #493 que passam: linha de Charmander, Rhydon, Kangaskhan, Seadra, Magmar, Gyarados, Lapras, linha de Porygon, Aerodactyl, Dunsparce, Corphish, Crawdaunt, Kecleon, linha de Cranidos, linha de Shieldon, Drapion. 225 espécies não-Dragão de #494–#1025 passam.

### Mensagem da fita do Santos e do Wesley

**Corrigido no patch PT-BR: o presente de fita do Santos (e o do Wesley no Lago da Fúria) termina normalmente.** Na hack original, a mensagem fica presa na tela. É o mesmo deslize de todos os sete irmãos dos dias da semana. Eles só oferecem a fita depois que você conhece os sete, no dia próprio de cada um. O seu primeiro Pokémon recebe a fita; afaste-se andando ou aperte X para limpar a mensagem. O jogo não trava (testado em emulador; veja [Mensagem da fita do Arthur](#mensagem-da-fita-do-arthur)).

*Fonte:* file 937 script 7: ramo da fita quando var 0x4094 = 7 e dia da semana 6 (L197 → L1611 → L2751); L2774 `GiveRibbon` 64, `PlayFanfare [20]` em L2780, opcode 2009 em @2784. Wesley: file 934 L5643 `GiveRibbon` 61, mesmos bytes (@5653). Ambos observados com `emu_harness.py guide0813 --case ribbon` (Wesley em uma quarta-feira calma, flag 202 e var 0x40B2 = 5). D-1331, D-1558; work/notes/softlock_audit.md.

### Darumaka da Trilha de Gelo e Modo Zen Darmanitan

**Os Darumaka da Trilha de Gelo (manhãs e durante o dia) evoluem para um Darmanitan preso em Modo Zen.** Os Darumaka em si parecem e batalham como Darumaka comuns do tipo Fogo, mas no Nv. 35 viram Modo Zen Darmanitan (Fogo/Psíquico, Ataque baixo, Atq. Esp. alto), e nada os faz voltar ao normal fora de batalha. Testado em emulador.

*Fonte:* registro de encontro 60 usa Darumaka forma 1, que a tabela de formas não define (apenas forma 2 → 1173), então usa os dados da forma base (D-1443); evoluir mantém a forma 1, e Darmanitan forma 1 é Modo Zen (personal 1174) (D-1491). Emulador (`emu_harness.py hackbugs --case darumaka`): o resumo de um Darumaka forma 1 mostra um Darumaka normal, tipo Fogo; após um Doce Raro no Nv. 34 ele vira Darmanitan forma 1 com o sprite e os tipos de Modo Zen e Atk 28 / Atq. Esp. 103 no Nv. 35.

### Tutor de Jogo Duro ensina Debater-se

**Corrigido no patch PT-BR: o tutor de "Jogo Duro" em Blackthorn ensina Jogo Duro.** Na hack original ele ensina Debater-se. O pai da Treinadora do Dragonair fujão promete Jogo Duro, e todas as falas dizem Jogo Duro, mas seu Pokémon aprende Debater-se. Testado em emulador: um Pokémon com três golpes e um com quatro aprenderam Debater-se; a tela de esquecer golpe já mostra Debater-se como o novo golpe.

*Fonte:* file 944 script 8: `MonHasMove`/`SetMonMove` usam o golpe 175 (Debater-se; Jogo Duro é 583) em L1925, L3461 e L3619 (D-1305; 626#62). Emulador: `emu_harness.py hackbugs --case tutor`, ambas as ROMs.

### Suco de Fruta do Gallade

**O Gallade da Rota 48 "pega" seu Suco de Fruta, mas você fica com ela.** A seu favor.

*Fonte:* file 261 L1239 `HasItem 43` (Suco de Fruta); o arquivo não tem nenhum `TakeItem`.

### Registro do quiz do Ancião da Toca do Dragão

**Uma resposta errada no quiz do Ancião da Toca do Dragão é anotada, mas nada usa esse registro.** Provavelmente uma recompensa removida (no HeartGold decidia o presente do Dratini). Inofensivo.

*Fonte:* file 112 L1318 ativa a flag 219 em todo ramo "Hã? Não entendi direito..."; nenhum script verifica 219.

### Cena e item não utilizados na Toca do Dragão

**Uma cena e uma Poké Bola de item não utilizadas na Toca do Dragão continuam nos arquivos.** Não podem ser alcançadas. Inofensivo.

*Fonte:* file 111 script 5 (uma Batalha Multi de Silver / Lance / Clair, `MultiBattle 736, 733, 734` em L1212, sobra do jogo original) move os objects 9–12, mas o mapa 253 só tem objects 0–9 e nada executa script 5. Script 11 (uma Poké Bola de Escama de Dragão, item 235, usando a flag 2256 do script 10) também não está ligado a nenhum objeto.

### Raikou: uma chance

**Raikou na Rota 47 some para sempre depois que você o captura, nocauteia ou foge.** Só uma derrota permite tentar de novo. Salve antes da batalha. Pode ser intencional (igual a Lugia).

*Fonte:* file 260 L5082 `WildBattle 243`; `CheckBattleWon` só é falso em derrota ou empate, então qualquer outro resultado ativa a flag 2320 e o esconde (L5106/L5110). A única limpeza de 2320 é a cena única das feras na Torre Queimada (file 23 L6949, var 0x409F 11 → 12).

### Dialga e Palkia: uma chance

**Dialga e Palkia somem para sempre depois que você os captura, nocauteia ou foge.** Só uma derrota permite tentar de novo. Salve antes de cada batalha.

*Fonte:* file 130 scripts 10/11: `WildBattle 483` em L2706 ativa a flag 2342 e `WildBattle 484` em L2748 ativa 2343 em qualquer resultado exceto derrota ou empate. A visita pós-Liga do Lance (file 842 L2193/L2197) é a única limpeza após a batalha, e ela roda uma vez só (após o Hall da Fama final). A cena do Cyrus no capítulo final (file 130 L1667) também limpa 2342 para a batalha e a ativa novamente após uma vitória (L1951). Palkia não volta depois da história: a cena da captura do Giovanni o remove com `HidePerson 6` (L2381), que ativa sua hide flag 2343 permanentemente (emulador CN e EN: o comando ativa 2343 e Palkia some após recarregar, work/build/harness/guide-review-20261006/pass2-A/palkia_hide_{cn,en}); apenas a visita do Lance limpa 2343 (file 842 L2197).

### Fala do Treinador Sênior da Rota 45

**A fala "sobrou 1" do Treinador Sênior da Rota 45 não pode ser vista.** Inofensivo.

*Fonte:* file 258 script 4 L221 → L2047 (msg 51) executa apenas quando a flag 234 está ativada, mas 234 (ativada em L7201 após o presente dele) também é a própria hide flag dele (Rota 45 object 3).

### Arceus e Regigigas fora de alcance

**Arceus não pode ser invocado na prática, porque a Flauta Celeste não pode ser obtida após o Hall da Fama.** Arceus precisa da flauta, e o círculo central do Palco Mystri só reage se sua flauta tiver vindo do presente pós-jogo da guardiã do santuário da Ilha Sete, que não pode ser alcançado (veja [Ilhas Sevii e Planalto Índigo](#ilhas-sevii-e-planalto-índigo)). A mesma flauta é o caminho de volta para dentro do templo após a história, então o Regigigas pós-jogo lá dentro também fica fora de alcance.

*Fonte:* file 131: o coord trigger do círculo central (16,14, script 10) exige var 0x40B7 = 5, definida apenas em file 942 L539 (o presente da guardiã do santuário), que é a oferta inalcançável da Flauta Celeste (file 942 L104). Script 10 L579–L661 então exige também flag 2261, item 536 e espécies 483/484/487 na equipe; Arceus é script 11 (L1335, flag 2306). Regigigas: script 9 (L1008, flag 2305, limpa pelo Hall da Fama final, file 822 L2498); o acesso pós-jogo ao templo exige a flauta (file 49 L694). O texto antigo citava L590 para a verificação da var; L590 é o `HasItem` da flauta.

### Sala não utilizada do Kyogre na Caverna Reversa

**Uma segunda sala da Caverna Reversa com um Kyogre continua nos arquivos, mas nada leva até lá.** Inofensivo.

*Fonte:* file 134 (map 525, sala de Kyogre na "Caverna Reversa", Kyogre selvagem Nv. 50 em L178, exige o Orbe Azul, item 535, em L85); nenhum mapa ou script teleporta para 525; Rota 47 (map 151) teleporta apenas para map 526.

### Cabana do espaço de Palkia

**Não dá para entrar na cabana no espaço de Palkia.** Por isso as cenas do homem do Abra e da Cynthia nunca acontecem, e a cena do círculo de Arceus no Palco Mystri não pode ser vista. Inofensivo. Testado em emulador: caminhar contra a porta da cabana não faz nada.

*Fonte:* a porta da cabana da zone 521 (20,25 → zone 523) não tem comportamento de porta e 20,26 é bloqueado; nenhum script teleporta para dentro (D-1417, dos dados de colisão do mapa). A Cynthia do file 132 (object 0, hide flag 733) também precisaria de 733 limpa: novo jogo (file 149 L464) ativa 732, não 733, e 733 é ativada nas Ruínas de Alph (file 53 L752); apenas o próprio file 132 a limpa. File 131 scripts 4–6 também exigem um Arceus de evento como seu único Pokémon.

### Giratina após a visita de Lance

**A visita de Lance poderia permitir um segundo Giratina, mas provavelmente não na prática.** A visita de Lance traz Giratina de volta. Ela acontece uma única vez, assim que você chega em casa após o Hall da Fama final, e Giratina só pode ser invocado após essa mesma entrada no Hall da Fama, então não há oportunidade de enfrentá-lo no intervalo. Não confirmado no jogo.

*Fonte:* file 135 L2400–L2528 exige flag 2261 e ativa a flag "concluído" 2340 de Giratina em qualquer resultado exceto derrota ou empate (captura, nocaute ou fuga); a visita de Lance (file 842 script 7 → L1083, `ClearFlag 2340` em L2201) a limpa. A visita roda a partir do script de quadro do mapa de casa em var 0x4106 = 3, que o primeiro Hall da Fama (file 822 L175) e o final (L2558, mesmo bloco que ativa 2261) definem; entradas posteriores no Hall da Fama (caminho L322) não definem. Seus outros definidores (encerramento da Liga Prateada, file 107 @9512; cena da Sabrina no Monte Silver, file 844 @3224; descanso na cama do 2º andar em var 0x40A2 = 20, file 843 @1031) rodam todos antes do Hall da Fama final, enquanto 2261 está limpa, então seguem o outro ramo do script 7. O texto antigo dizia que 2340 é ativada "apenas em captura ou vitória".

### Contador do Dragonite da Rota 45

**A missão do Dragonite da Rota 45 compartilha um contador de progresso com cenas iniciais de Kanto, sem prejuízo.** As cenas da festa do S.S. Anne, o conflito da construção em Vermilion e as cenas da Cidade de Saffron usam o mesmo contador, e a tomada de Saffron pela Equipe Rocket o reinicia. Tudo isso já acabou antes que você possa chegar à Rota 45, então isso não causa problemas em uma partida normal.

*Fonte:* var 0x40A5: file 258 (L2386 = 2 batalha pendente, L2851 = 3, L732 ≥ 3 → tutor de Ultraje; Rota 45 coord script 14 no valor 2). Outros escritores, todos em Kanto: S.S. Anne files 156 (L420/L809/L6488; coord script 18 no valor 0), 157 (L590/L1506), 161 (L1947), 162 (L1664); Vermilion file 774 L1267; Saffron file 755 L3152 (coord script 16 no valor 0); reiniciado na tomada, file 17 L12039 (D-1416). O texto antigo citava "Farol de Olivine e S.S. Aqua"; nenhum arquivo do Farol de Olivine usa essa var.

## Masmorras, Torre de Batalha e eventos gerais

[Missões desta página](13-dungeons-and-common.md)

### Anotações do Relatório Unown

**O Centro de Pesquisa das Ruínas de Alph nunca entrega nenhuma anotação do Relatório Unown.** O pesquisador sempre diz apenas sua fala de "uns 1.500 anos". As salas ocultas de que as anotações posteriores dependem também não podem ser alcançadas: as quatro paredes das câmaras agora levam ao salão do mundo dos sonhos. Não foi verificado se os Unown ! e ? dependem disso.

*Fonte:* file 38 L804–L929: todo ramo de anotação exige var 0x40EC ≥ 1 (L877–L922, L1495, L1519), e os únicos comandos `AddVar 0x40EC` da hack estão em blocos inalcançáveis (file 41 @562–620, file 45 @540–598) (D-1427). As anotações avançam var 0x403E (L2304), então ela permanece em 0. As paredes das câmaras teleportam para map 324 e nada leva às salas ocultas (files 40, 44, 46, 47; mapas 313, 317, 319, 320 não têm warp de entrada), então var 0x40F1 nunca sobe (file 38 L1437–L1476). Anotações 71#34–#45 não podem ser vistas.

### Saída das salas ocultas das Ruínas de Alph

**Uma saída esquecida nas salas ocultas das Ruínas de Alph aponta para a Floresta da Ilha.** Não pode ser usada: as salas não podem ser alcançadas. Inofensivo.

*Fonte:* as saídas das salas teleportam para map 492 quando 0x403E ≥ 7 (files 40/44/46/47 L386 → L452 `Warp 492`); a hack reutilizou map 492 como a Floresta da Ilha. 0x403E nunca sai de 0.

### Painel de Ho-Oh e a batalha de Silver

**Resolver o painel de Ho-Oh antes do mundo dos sonhos do capítulo da Molly faz aquele mundo dos sonhos tratar a parte de Silver como já concluída.** O painel e a parte de Silver no mundo dos sonhos compartilham um registro. A câmara de Ho-Oh (noroeste) fica aberta desde a sua primeira visita às Ruínas de Alph, e o painel dela não tem condição de história, então você pode resolvê-lo antes. Depois, ao chegar ao mundo dos sonhos, Silver e seu Croconaw já ficam parados perto da escadaria para o céu em vez de chegarem com você, e Gold e Crystal também não estão reunidos ao seu redor. A cena de abertura então os moveria dos lugares errados, e a batalha de Silver no mundo dos sonhos é pulada; não foi testado se o resto do capítulo roda normalmente depois disso. Por segurança, deixe o painel de Ho-Oh para depois do capítulo da Molly. Testado em emulador (ROM em chinês e build em inglês), apenas na chegada: com o painel resolvido, Silver e Croconaw ficam junto à escadaria e o grupo não está reunido; sem resolvê-lo, os três esperam ao seu lado.

*Fonte:* file 45 script 1: após `AlphPuzzle 3`, flag 2426 (painel resolvido) → L134, que limpa flag 565 (L182; com 273 limpa, 546 ativada). 565 é ativada em novo jogo (file 149 L190) e fora isso só é limpa no mundo dos sonhos (file 50 L3224, após a Batalha Multi de Silver; objetos 14/15 então exibidos). No mundo dos sonhos (map 325, file 50) 565 é a hide flag de Silver e Croconaw junto à escadaria (objects 14/15, 18–19,48); o posicionamento ao carregar o mapa a testa antes da verificação de chegada (L2686 → L3305: objetos do grupo de Silver 0/1/8/10 movidos para longe, depois `End` antes do posicionamento de chegada de var 0x40AB = 3 em L2719); o portão da escadaria "Vamos esperar até todo mundo chegar" (L2556 → L3272) espera por 565, 1980 e 1981, e as outras verificações de conclusão ficam em L2745, L2944, L3486, L3684, L3827. A câmara (zone 318) é acessada pelo exterior das Ruínas de Alph (warp em ≈425,289, sem objeto ou flag no caminho). Emulador: work/build/harness/guide-review-20261006/pass2-A/hooh_{early,normal}_en e hooh_arrive_{early,normal}_cn (var 0x40AB = 3, 1980/1981 ativadas; com 565 limpa, objetos 0 em 38,3, 2 em 43,50, 4 em 47,64, 14 em 18,48; com 565 ativada, 0/2/4 em 57,49 / 56,50 / 57,52, 14 escondido). Conduzir a batalha da cena de abertura falhou no harness, então o restante é apenas leitura.

### Golpes de campo sem o golpe

**Surfar, Cachoeira e os outros golpes de campo funcionam sem um Pokémon que os conheça.** Você só precisa da Insígnia; seu primeiro Pokémon saudável é usado. O menu da equipe ainda lista apenas golpes que o Pokémon conhece. Esse é um recurso intencional sem necessidade de MO, não um bug. Testado em emulador para Cortar: com a Insígnia da Cascata e uma equipe onde ninguém conhece Cortar, uma árvore de Cortar ainda oferece o corte. Os outros golpes de campo foram lidos do código do jogo.

*Fonte:* o comando de script 141 da hack (`GetPartySlotWithMove`, handler 0x0204C8D4) retorna o primeiro espaço saudável que não seja Ovo; a verificação de água (ov1 0x021E65E4) exige apenas a Insígnia do Arco-Íris e a verificação de Cachoeira (ov1 0x021E5C86) sempre passa (D-1428). Emulador (`emu_harness.py hackbugs --case cut`): o aviso de Cortar (std script 10000) lê o espaço 0 com uma equipe só com Borrifada, e o espaço 2 com o líder em 0 PS; nunca lê 6.

### Floresta do Tempo durante a caça aos insetos

**Entrar na Floresta do Tempo no meio da caça aos insetos da Floresta Ilex dispara cenas do capítulo posterior do Sammy.** Os dois compartilham um registro de progresso. Dependendo de até onde a caça avançou, pisar na clareira de entrada da floresta reproduz a cena de chegada de Sammy e Celebi sem Sammy, Celebi nem o guarda, ou o labirinto deixa você passar para a floresta superior, onde a cena de Saqueador começa imediatamente e leva à batalha dele. Qualquer uma das duas também altera o próprio progresso da caça, então a caça pode não continuar normalmente depois (não testado). **Corrigido no patch PT-BR:** as duas cenas só rodam enquanto o capítulo do Sammy estiver ativo, então a caça não pode iniciá-las. Na hack original, termine a caça aos insetos antes de entrar na Floresta do Tempo. Do momento em que Bugsy entrega o Mel a você, e após a caça até que o velho guarda na Floresta Ilex inicie o capítulo do Sammy, a última saída do labirinto apenas manda você de volta à clareira de entrada, o que é inofensivo. Testado em emulador (ROM em chinês e build em inglês): com os valores da caça, a cena de chegada vazia roda por completo e a cena de Saqueador entra na batalha; o teste do labirinto está na [Floresta do Tempo: o labirinto de clareiras](13-dungeons-and-common.md#floresta-do-tempo-o-labirinto-de-clareiras-continua-os-tópicos-da-floresta-do-tempo-da-floresta-ilex-e-da-cidade-de-goldenrod).

*Fonte:* var 0x4099: a entrega de Mel do Bugsy define 2 (file 92 L6516); a caça define 3 (L10693), 4 (L10735) e 5 (L2209, L2398 e outros) e volta para 2 na recompensa (L5713); apenas a cena do Sammy com o guarda (script 16 em var 0x40A2 = 17) define 3 (L5372) e limpa a hide flag 1120 dos personagens (L5378; ativada em novo jogo, file 842 L292). A Floresta do Tempo (map 327, file 52) tem coord triggers em 0x4099 = 3 (script 1, clareira de entrada 16–18,81–82; termina com 0x4099 = 4 em L2875) e = 5 (script 3, chegada na floresta superior 15,38; Saqueador, Sammy e Celebi são objects 7–11, hide flag 2110, ativada apenas no fim daquela cena, L2397; a cena continua definindo 6, L2405); a cópia em labirinto da Floresta Ilex (map 462, file 106) manda você de volta da última saída em 2 e 4 (D-1429). A porta da floresta na Floresta Ilex não tem condição. Emulador: work/build/harness/guide-review-20261006/pass2-A/fot_{v3,v5}_{cn,en} (0x4099 = 3: cena de chegada, bank 81 #0–16, personagens ausentes, 0x4099 → 4; 0x4099 = 5: falas do Saqueador bank 81 #59–73, depois `TrainerBattle`); labirinto: ch13/maze_*.

### Pokémon selvagens na Floresta da Ilha

**Floresta da Ilha na Ilha Seis tem Pokémon selvagens desde o começo (não é bug).** Uma nota anterior dizia que a grama e a água de lá ficavam vazias até você resolver um painel das Ruínas de Alph. Testado em emulador: sem nenhum painel resolvido, Pokémon selvagens aparecem na grama alta normalmente.

*Fonte:* map 492 está dentro do intervalo de verificação de encontros das Ruínas de Alph do jogo original (ov2 0x02248420: mapas 490–492, flags 2423–2426) (D-1430). Observado (`emu_harness.py guide0813 --case island_forest`, ambas as ROMs): 400 passos em dois blocos de grama alta em 46,33 com flags 2423–2426 limpas renderam 4–8 batalhas selvagens (Electrike, Seedot, Wurmple, Meditite, Carnivine, Lotad, Surskit, Cherubi), tantas quanto com flag 2423 ativada. Encontros na água não foram testados (D-1562).

### Golpes que funcionam diferente

**Alguns golpes se comportam diferente dos jogos oficiais.** Podem ser mudanças intencionais da hack; estão listados para você saber o que esperar. Todos testados em emulador:
- **[Investida Trovão](/moves/volt-tackle/)** não causa dano de recuo (Dois Gumes ainda causa).
- **[Queimadura Explosiva](/moves/blast-burn/)** não precisa de turno de recarga; você pode agir de novo no turno seguinte (Hiper-raio ainda precisa). Planta Mortal, Hidro Canhão e Demolidor de Pedras usam os mesmos dados de golpe, mas não foram testados.
- **[Dança Lunar](/moves/lunar-dance/)** não faz o usuário desmaiar; em vez disso, aumenta Velocidade e Atq. Esp. do usuário.
- **[Quicar](/moves/bounce/)** ataca no turno em que você o escolhe; o usuário não salta para o alto antes (Voar ainda leva dois turnos). Veja "Golpes de um turno e de dois turnos" abaixo para a lista completa.

*Fonte:* D-1319 (Investida Trovão: efeito de recuo, valor de recuo 0), D-1318 (Queimadura Explosiva, Hidro Canhão, Planta Mortal, Demolidor de Pedras: efeito de recarga sem a flag de recarga), D-1311 (Dança Lunar: campos Atq. Esp./Velocidade +1). Emulador (`emu_harness.py hackbugs --case move`, ambas as ROMs): um usuário Nv. 100 contra um Pokémon selvagem; Investida Trovão nocauteou um Magikarp sem perder PS (Dois Gumes custou 4 PS); após Queimadura Explosiva o menu de comandos seguinte veio após um ataque da Blissey, após Hiper-raio veio após dois; Dança Lunar exibiu "Velocidade rose" e "Atq. Esp. rose" e o usuário continuou em campo.

*Fonte (Quicar):* D-1350 (flag de carga limpa; descrição 0738#340 corrigida, D-2410). Emulador (`emu_harness.py vqueue --case probe`, ambas as ROMs): Quicar exibiu "used Quicar!", sem mensagem "sprang up" (1#734) e sem erro, e o menu de comandos voltava todo turno; Voar exibiu "flew up high" (1#714) e acertou no turno seguinte.

### Golpes de um turno e de dois turnos

**A hack transformou alguns golpes que levam dois turnos nos jogos oficiais em golpes de um turno, e as descrições dos golpes nem sempre estão atualizadas.** A hack em chinês faz o mesmo; é design intencional, não uma alteração do patch em inglês. Testado em emulador (ROM em chinês e build em inglês, mesmo resultado), um usuário Nv. 100 contra um Shuckle selvagem que usou Borrifada e depois Proteger:

- **Um turno (ataca assim que você escolhe):**
  - **[Quicar](/moves/bounce/)**. A descrição em inglês agora também diz isso (em chinês ainda diz "turno 1 ... turno 2"). Não há turno no ar, então um oponente que use Proteger antes de você o bloqueia no turno em que você escolher o golpe.
  - **[Vento Navalha](/moves/razor-wind/)**, **[Quebra-crânio](/moves/skull-bash/)** e **[Ataque do Céu](/moves/sky-attack/)**. As descrições deles já dizem isso.
- **Dois turnos (um turno carregando, depois o ataque), como nos jogos oficiais:** [Voar](/moves/fly/), [Cavar](/moves/dig/), [Mergulhar](/moves/dive/), [Raio Solar](/moves/solar-beam/), [Lâmina Solar](/moves/solar-blade/), [Força das Sombras](/moves/shadow-force/), [Força Fantasma](/moves/phantom-force/), [Choque Congelante](/moves/freeze-shock/), [Queimadura de Gelo](/moves/ice-burn/), [Geomancia](/moves/geomancy/), [Raio Meteórico](/moves/meteor-beam/) e [Eletrotiro](/moves/electro-shot/). Com Voar, Cavar, Mergulhar, Raio Solar, Lâmina Solar, Choque Congelante e Queimadura de Gelo, o Proteger de um oponente no turno de carga não impede o carregamento, mas bloqueia o turno do ataque. Força das Sombras e Força Fantasma atravessaram Proteger no teste.
- **Não testado:** [Queda Livre](/moves/sky-drop/) (não fez nada contra o Pokémon de teste).

Paciência, que também dura dois turnos, funciona como nos jogos oficiais.

*Fonte:* D-1350 (Quicar: flag de carga limpa, descrição 0738#340 corrigida em inglês, D-2410; Vento Navalha, Quebra-crânio e Ataque do Céu têm a mesma flag limpa e descrições de um turno). Os outros doze golpes mantêm a flag de carga. Emulador (batalha selvagem roteirizada, um golpe de cada lado, toda mensagem de batalha registrada): Quicar, Vento Navalha, Quebra-crânio e Ataque do Céu levaram uma ação do oponente por comando; os golpes de dois turnos levaram duas antes de o menu de comandos voltar, com sua mensagem de carga (Voar 1#714, Cavar 1#726, Mergulhar 1#722, Raio Solar e Lâmina Solar 1#746) na primeira. Com o oponente usando Proteger, Quicar foi bloqueado na hora ("protected itself", mesmo turno); Voar, Cavar, Mergulhar, Raio Solar e Lâmina Solar carregaram e foram bloqueados no segundo turno. Resultados completos: work/notes/two-turn-moves-docs_fix.md.

### Mensagens de batalha que exibem o nome errado

**Algumas mensagens de batalha imprimem a palavra ou o lado errado.** Cosmético; o jogo em chinês faz o mesmo:
- Após **Encharcar**, **Mutável**, **Troca de Cor** e mudanças de tipo parecidas, a mensagem diz o golpe em vez do novo tipo ("…transformou-se no tipo Encharcar!"). Corrigido no patch PT-BR: a mensagem diz o novo tipo ("…transformou-se no tipo Água!").
- Quando a **Visão do Futuro** de um Pokémon selvagem acerta o seu Pokémon, a mensagem diz "O … selvagem sofreu o ataque Visão do Futuro!" com o nome do seu Pokémon; quando o seu acerta o selvagem, omite "O … selvagem". A mensagem segue o lado do Pokémon que usou o golpe.

*Fonte:* D-1461 (battle_string 1#1212–1215), D-1568 (1#1464–1467). Emulador (`emu_harness.py vqueue --case probe`, ambas as ROMs): Encharcar em um Geodude selvagem imprimiu 1#1213 com 浸水 / Encharcar no espaço do tipo (corrigido por work/patches/type-change-message, D-2290); um Greninja com Mutável usando Ataque Rápido imprimiu 1#1212 com o nome do golpe; a Visão do Futuro de um Mewtwo selvagem na Chansey do jogador imprimiu 1#1465, o do jogador em um Shuckle selvagem 1#1464.

### Sem Insistência quando um Pokémon fica sem PP

**Um Pokémon sem nenhum PP restante nunca usa Insistência.** Escolher LUTAR abre a lista de golpes, e todos os golpes dizem que estão sem PP, então não dá para escolher um ataque. Troque para outro Pokémon ou use uma Fruta Leppa da Mochila (Éteres e Elixires não podem ser usados em batalha, veja [Remédios de status em batalha](#remédios-de-status-em-batalha)). Se o seu único Pokémon que ainda pode batalhar não tiver PP restante e você não tiver Fruta Leppa, uma batalha de Treinador não pode continuar e você precisa resetar. Fique atento na batalha da Rota 12 contra o namorado (Treinador Ás Newt): o Rattata dele só conhece golpes do tipo Normal, então uma equipe de tipos Fantasma não consegue nem perder nem vencer ali. Leve um Pokémon que não seja do tipo Fantasma. Suspeito bug da hack; o jogo em chinês faz o mesmo. Testado em emulador (ROM em chinês e build em inglês).

*Fonte:* com todos os quatro golpes em 0 PP, LUTAR abre a lista de golpes e cada golpe exibe sua mensagem de "sem PP"; o turno não pode ser enviado (sem Insistência). Visto contra trainer 185 (Rota 12 Treinador Ás Newt, file 199 `TrainerBattle 185, 0, 1, 0`; Rattata Nv. 13 com Abanar a Cauda, Foco de Energia, Ataque Rápido, Investida) e trainer 5. Evidência em emulador: work/build/harness/bugreports-20261006/struggle/. Fruta Leppa fica no bolso de cura de PS/PP da Mochila de batalha; Éter, Éter Máximo, Elixir e Elixir Máximo não ficam (D-1495, work/notes/status_healers_rc5.md).

### Pokémon trocados não ganham bônus de Exp.

**Pokémon de outro Treinador ganham a mesma Exp. que os seus.** Nos jogos oficiais, um Pokémon trocado recebe 1,5 vez a Exp. e uma mensagem de "bônus"; aqui ele recebe a quantidade normal e a mensagem normal. Provavelmente uma mudança intencional.

*Fonte:* D-1377. Emulador (`emu_harness.py vqueue --case exp`, ambas as ROMs): um Mewtwo Nv. 50 derrotando uma Chansey selvagem Nv. 10 ganhou 62 Exp. com o próprio OT ID e com um OT ID diferente; ambos imprimiram battle_string 2#29, nunca a 2#30 com bônus.

### Ligações de pares sobre o Ginásio de Celadon

**Seus pares dizem que um Venonat adoraria o Ginásio de Celadon, mas quem reage lá é um Tangela andando atrás de você.** Um Tangela andando com você enrola seus cipós em você e se diverte; um Venonat apenas "parece um pouco nervoso", como qualquer outro Pokémon. As ligações em chinês também dizem Venonat.

*Fonte:* D-1191 (a027/0653 #66, #139). Emulador (`emu_harness.py vqueue --case follow`, ambas as ROMs): falar com um Tangela seguidor no Ginásio de Celadon lê 0258#725; Venonat e Pikachu leem 0258#205.

### Evoluções que não podem acontecer

**Alguns Pokémon têm um método de evolução que o jogo nunca verifica, então não conseguem evoluir desse jeito.** Pancham nunca vira Pangoro, e Gimmighoul, Kubfu, Yamask de Galar, Basculin (Forma Listra Branca), Pawmo, Rellor e Finizen nunca evoluem pelo método que seus dados definem. Farfetch'd de Galar não consegue virar Sirfetch'd acertando golpes críticos; um Farfetch'd comum ainda evolui para Sirfetch'd no Nv. 40. Eevee não consegue virar Leafeon em uma Pedra de Musgo e Nosepass não consegue virar Probopass em um campo magnético, mas Pedra da Folha e Pedra do Trovão ainda funcionam. Petilil segurando uma Faixa Preta durante o dia não vira Lilligant de Hisui: o jogo diz "Petilil evoluiu para Petilil", consome a Faixa Preta e continua sendo um Petilil; uma Pedra Solar então transforma esse Petilil em Lilligant de Hisui (testado em emulador). **Corrigido no patch PT-BR:** ele evolui direto para Lilligant de Hisui (testado em emulador). A maioria desses Pokémon nem pode ser encontrada no jogo. A página de cada Pokémon (por exemplo [Eevee](/pokemon/eevee/#evolution)) marca esses métodos como impossíveis e lista os métodos que ainda funcionam. Verificado no código do jogo; testado em emulador para Pancham: um Pancham que chega ao Nv. 32 com um tipo Sombrio na equipe continua sendo um Pancham.

*Fonte:* D-1481. Tabela de evolução `a/0/3/4` (10 espaços × 6 bytes), verificação de evolução arm9 0x020700FC: no switch de subida de nível os métodos 31–36 caem em "sem evolução" e métodos 38+ falham na verificação de limite (`cmp r0, #0x25`); métodos 24–26 comparam um código de evolução de mapa que é sempre 0 (stub 0x0203AAA0, copiado para a configuração de batalha em 0x020511B8). O contexto de troca trata apenas métodos 5–6, uso de item apenas 7, 16, 17. Petilil: D-1485 (a configuração da evolução gera espécie 548 em vez de 549 para Lilligant de Hisui; um patch de correção desativado, D-2334, corrige isso).

### Coisas que não dá para obter, embora existam no jogo

**Alguns Pokémon, itens e formas existem nos dados do jogo, mas não podem ser obtidos.** Lido do código do jogo; não testado no jogo salvo onde a entrada informa:
- **MT46 (Ladrão):** sua Poké Bola de item nunca foi colocada em um mapa.
- **Flapple, Appletun e Alcremie:** Applin precisa de Maçã Azeda ou Maçã Doce e Milcery de um Sweet, e nenhum desses itens pode ser obtido.
- **Sky Forme do Shaymin:** a Gracídea só funciona em um Shaymin de evento, e o Shaymin da Floresta do Tempo não é um (testado em emulador: a Gracídea não faz nada com ele; no mesmo Shaymin marcado como Pokémon de evento ela funciona).
- **Letras de Unown:** todo Unown selvagem sai como A (testado em emulador: 65 Unown selvagens, todos A).
- **Alguns Pokémon e formas posteriores** têm atributos e golpes nos dados do jogo, mas nenhuma rota normal de jogo foi encontrada pela auditoria de disponibilidade. A [Pokédex](/pokemon/) os mantém como referência e marca as entradas auditadas indisponíveis com um motivo. A falta de fonte em outra entrada significa que sua disponibilidade ainda é incerta; não é prova de que não possa ser obtida.
- **[Fruta Apicot](/items/apicot-berry/) e [Fruta Lansat](/items/lansat-berry/):** nenhuma fonte foi encontrada na auditoria expandida de itens. O aviso antigo também listava Qualot, Tamato, Salac e Petaya, mas essas têm fontes: [Qualot](/items/qualot-berry/) e [Tamato](/items/tamato-berry/) são prêmios configurados da Raspadinha da Fronteira de Batalha; [Salac](/items/salac-berry/) e [Petaya](/items/petaya-berry/) podem ser roubadas de Pokémon de Treinadores e mantidas após a batalha (testado em emulador). Essas rotas não restauram as antigas lojas de berries.
- **Garra de Aperto:** sua Poké Bola de item nunca foi colocada em um mapa, e nenhuma loja o vende.
- **Volcanion:** seu horário de 16 de abril no calendário do Lago da Fúria nunca dispara (não há grama lá), e nada mais o entrega. Testado em emulador.
- **Groudon Primitivo e Kyogre Primitivo:** Orbe Vermelho e Orbe Azul são itens-chave que invocam Groudon, Kyogre e Deoxys. Não podem ser dados a um Pokémon para segurar, e mesmo quando um está segurando (edição de save) não ocorre Reversão Primitiva. Testado em emulador.

*Fonte:* D-1339 (Poké Bola de item MT46, std 7136 não usado), D-1493 (Maçã Azeda, Maçã Doce, Sweets não têm fonte), D-1490 (verificação da Gracídea arm9 0x02071024 exige a flag fateful), D-1487 (forma de Unown selvagem gravada de volta em ov2 0x02248AD4), work/notes/availability_audit.md (revisão expandida de disponibilidade), work/tools/site/items_extra_sources.json (rotas de Raspadinha e roubo de Treinadores), D-1345 (a v4 transformou as antigas listas 5 e 22 da loja de berries em listas de itens X; work/notes/sheet_mismatch_verification.md §4.6), D-1494 (Poké Bola de item Garra de Aperto, std script 7223 não usado), D-1488 (tabela do calendário arm9 0x020F6A64; taxa de caminhada em terra do Lago da Fúria 0), D-1571 (Red/Orbe Azul não têm opção Dar; sem código de Reversão Primitiva).

### Ladrão em batalhas selvagens duplica o item

**Roubar o item segurado por um Pokémon selvagem com Ladrão entrega o item duas vezes.** Após a batalha, o Pokémon que usou Ladrão segura o item e outro igual vai para sua Mochila. Contra Treinadores você só fica com o item segurado. A seu favor. Suspeito bug da hack. Testado em emulador (Leite Moomoo de uma Miltank selvagem; uma Eviolita).

*Fonte:* D-1569. `emu_harness.py open --case thief`: mensagem de batalha 1#1432; Mochila +1 e o item segurado pelo ladrão após batalha selvagem; sem mudança sem Ladrão; batalhas de Treinadores: Mochila inalterada (work/notes/emu_harness.md, seção Ladrão).

### Registros de história fora do limite (dados do save)

**Duas cenas gravam além do fim dos registros de história do jogo.** O promotor da Loja Pokémon de Viridian na Rota 1, que dá a você um Suco de Fruta, e o final da expedição do Monte Mortar anotam que aconteceram em uma posição além do espaço que o save reserva para o progresso da história. Ambas as cenas ainda acontecem normalmente uma vez. Medido em emulador, ambas as anotações caem nos dados da Pokédex do seu save. A do promotor marca como "visto" o registro No. 1335, além do fim da Pokédex; abrir a Pokédex ou o Cartão de Treinador nunca lê isso, então nada visível muda. A da expedição marca como "capturado" o Weezing (No. 110) sem sua marca de "visto"; a Pokédex ignora isso (testado em emulador: o espaço do Weezing continua vazio até você ver um). Não há como evitar: a expedição é necessária no capítulo final.

*Fonte:* D-1333; work/notes/softlock_audit.md. File 168 script 4 `CheckFlag 7286` (0x1C76) em @235, `SetFlag 7286` em @1954 (promo da Loja Pokémon de Viridian na Rota 1, Suco de Fruta item 43); file 962 @1819 `SetFlag 4461` (0x116D) no fim da expedição, junto a `SetFlag 675`. A hack tem 3.232 flags: arm9 `GetFlagAddr` (0x0204F8E4) limita o índice de byte em 0x194 e ainda assim forma base + 0x2E0 + índice além do limite; tamanho do bloco 0x474 (0x0204F840). Layout original: 0x116D → bit de capturado na Pokédex para espécie 110, 0x1C76 → um byte de idioma na Pokédex. Provavelmente erros de digitação para 0x0C76 / 0x016D. Observado na hack (`emu_harness.py guide0107 --case promo_flag,mortar_flag`, ambas as ROMs): o handler de SetFlag (PC 0x0204F8B6) grava no offset de save 0x151A bit 6 (7286) e 0x13B9 bit 5 (4461); ambos ficam dentro do array 6 do save (offset 0x13A8, 0x374 bytes, magic 0xBEEFCAFE, a Pokédex): +0x172 = bit de visto do No. 1335 (bits de visto +0xCC, 200 bytes), +0x11 = bit de capturado do No. 110 (bits de capturado +0x4). Com o bit limpo antes, a cena do promotor roda (falas 2–7, Suco de Fruta), o ativa, e a conversa seguinte mostra apenas a fala 1. Hooks de leitura enquanto a Pokédex e o Cartão de Treinador estavam abertos: nenhuma leitura da word do No. 1335 (controle: a word de capturado do No. 1 é lida). D-1550.

### Remédios de status em batalha

**A maioria dos remédios não pode ser usada pela Mochila em batalha.** Antídoto, Cura Queimadura, Cura Gelo, Despertar, Cura Paralisia, Cura Total, Restauração Total, Biscoito de Lava, Poção Máxima, Hiperpoção, Pó de Energia, Raiz de Energia, Reviver, Máximo Reviver, Erva da Vida, Éter, Éter Máximo, Elixir, Elixir Máximo e Cinza Sagrada não aparecem na Mochila de batalha. Isso pode ser intencional; o jogo em chinês faz o mesmo. Leve Frutas de cura de status (Pecha, Cheri, Lum e outras) ou as Flautas Azul, Amarela e Vermelha, que aparecem; Pó de Cura aparece em PS/PP Restore. Testado em emulador (ROM em chinês e build em inglês).

*Fonte:* D-1495; as flags de bolso de batalha desses itens são 0 nos dados de itens (a/0/1/7, idênticos nas duas ROMs). Nota de trabalho: work/notes/status_healers_rc5.md.

### Pokémon de Treinadores com Habilidades incomuns

**Alguns Pokémon de Treinadores têm uma Habilidade que sua espécie normalmente não pode ter**, por exemplo um Glalie que inicia granizo (Alerta de Neve) ou um Houndoom que traz sol intenso (Seca). A batalha usa a Habilidade do Treinador. Cerca de 165 dos 3.891 Pokémon de Treinadores do jogo; possivelmente intencional. Testado em emulador.

*Fonte:* D-1341; o registro de equipe do treinador armazena a Habilidade (observado para trainers 146 e 376). Lista completa: work/notes/docs_crossref.md §4.

### Pokédex para no No. 709

**A lista da Pokédex termina no No. 0709 (Kommo-o), e não existe modo Pokédex Nacional.** Pokémon após esse ponto (e Pumpkaboo e Gourgeist) nunca ganham entrada na Pokédex, mesmo quando você os vê ou captura, e do No. 0504 em diante o número da Pokédex não é o número da Pokédex Nacional. Seus Pokémon em si não são afetados. Testado em emulador (ROM em chinês e build em inglês).

*Fonte:* D-1523; tabela de ordem da dex a/0/7/4 file 12 (781 entradas); a verificação de modo Nacional (arm9 0x0202AA74) sempre retorna 0.
