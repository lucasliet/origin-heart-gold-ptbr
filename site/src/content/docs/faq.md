---
title: Perguntas frequentes
description: Respostas às dúvidas mais comuns sobre Origin HeartGold em PT-BR, de erros ao aplicar o patch e velocidade do jogo até natures, apelidos, evoluções e travas da história.
---

As dúvidas mais frequentes dos jogadores, com respostas diretas e links para os detalhes completos.

## Travou na história?

Muitas vezes a história só avança depois de falar com a pessoa certa, às vezes alguém com quem você já conversou. Se Blue ou Green pedir para você "perguntar por aí", fale novamente com todo mundo na cidade, inclusive dentro das casas. Estes são os pontos onde a maioria trava:

| Onde travou | O que fazer |
|---|---|
| Cidade de Pewter: Brock continua saindo do Ginásio | Siga-o até a casa no nordeste, ao museu (responda aos quizzes dos irmãos dele) e ao jardim de flores. |
| Monte Moon: guardas bloqueiam o caminho | Confira no guia do Monte Moon o que libera a passagem dos guardas falsos. |
| Cidade de Vermilion: "pergunte mais pela cidade" | Fale com todas as seis pessoas envolvidas, incluindo a Vovó Kin bem ao lado de Lt. Surge no canteiro de obras, depois volte até Blue ou seu amigo no Centro Pokémon. |
| Cidade de Lavender: nada acontece na Torre Pokémon | Vá à Casa Pokémon do Sr. Fuji e converse com o Cubone. |
| Cidade de Lavender: "Quero ver você..." e não dá para sair da cidade | A maldição de Lavender: compre os 10 Talismãs Puros da cartomante e use-os em uma saída, depois fale com a garota na casa da cartomante e responda Não. |
| Cidade de Celadon: onde está o Gloom da Erika? | Siga a cadeia da história do Gloom roubado na Cidade de Celadon no guia de missões. |
| Base Rocket de Celadon: senha da estátua de Persian | A senha muda conforme o dia da semana e a hora. Veja como ler no capítulo da Cidade de Celadon. |
| Cidade de Saffron: uma barreira bloqueia todos os portões | Converse com alguém nos portões norte, sul e oeste, depois volte até Sabrina no portão leste (Rota 8). |

Algumas escolhas de história acontecem uma única vez, como a bomba no S.S. Anne. Recompensas perdíveis ficam marcadas no guia; a página de Problemas conhecidos lista tudo que pode fechar permanentemente.

## Fazendo o jogo rodar

### Este é o site oficial? Onde baixo o patch?

Sim. Este é o site oficial da tradução em português brasileiro de Origin HeartGold. Os patches são publicados apenas nas nossas [releases do GitHub](https://github.com/lucasliet/origin-heart-gold-ptbr/releases). A página de [aplicação do patch](../patch/) aqui no site usa exatamente esse mesmo patch e o aplica direto no navegador. Se outro site oferecer o patch, não é oficial: baixe por aqui ou pelo GitHub. O que mudou em cada versão está no [histórico de versões](../changelog/).

### Este projeto tem suporte?

Não. A tradução é oferecida como está, sem atendimento a dúvidas nem recebimento de relatos de problema. As respostas mais comuns estão nesta página, e os comportamentos estranhos já conhecidos estão em [Problemas conhecidos](../guide/known-issues/). A equipe da tradução inglesa e a comunidade do projeto base se reúnem no [Discord deles](https://discord.gg/sQY2udrQS), que não atende esta versão em português.

### De qual arquivo de HeartGold eu preciso?

**Pokémon HeartGold Version (USA)**, uma cópia limpa e sem trim (CRC32 `C180A0E9`). Arquivos europeus, japoneses, coreanos ou já modificados não funcionam. O [aplicador deste site](../patch/) confere o arquivo automaticamente e aceita tanto `.nds` quanto `.zip`.

### O patch falha com "not a VCDIFF input", "source file too short", "secondary decompressor" ou "file too big"

Use o [aplicador deste site](../patch/): ele lida com arquivos `.zip` e avisa exatamente o que há de errado com a ROM. Se estiver aplicando manualmente, esses erros costumam significar:

- **Os dois arquivos estão trocados.** Seu HeartGold `.nds` é o arquivo de origem (source), e o `.xdelta` é o patch.
- **Um arquivo ainda está compactado.** Descompacte ambos antes.
- **Arquivo de HeartGold incorreto ou alterado.** Use uma cópia limpa americana (USA), não "Rev 1", europeia ou já modificada.
- **Ferramenta desatualizada.** Algumas ferramentas, como Rom Patcher JS e alguns apps de celular, não suportam este formato de patch. O [xdelta-wasm](https://kotcrab.github.io/xdelta-wasm/) funciona.

### Alguém pode me mandar a ROM já traduzida?

Não. Este projeto não distribui ROMs. Tudo de que você precisa é o patch e a sua própria cópia de HeartGold (USA).

### Qual emulador devo usar?

O patch em português foi testado no DeSmuME. O projeto base, em inglês, também é testado no [melonDS](https://melonds.kuribo64.net/). DraStic, Lemuroid e outros não foram testados. Para DS, DSi ou 3DS real, veja a próxima pergunta.

### Posso jogar em um DS, DSi ou 3DS real?

Deve funcionar, mas a versão em português não foi testada em console real. A hack chinesa original possui travas anti-pirataria que fazem o jogo congelar depois de um tempo ao rodar em flashcart ou loader em console real (frequentemente ao abrir um menu ou iniciar batalha), mesmo quando inicia normalmente. O patch já desativa essas verificações. Em emuladores nada muda.

- **3DS e 2DS com TWiLight Menu++:** atualize o TWiLight Menu++ e o nds-bootstrap para as versões mais recentes. Selecione o jogo, aperte **Y** para abrir as configurações por jogo e defina **Run in: DSi mode** e **VRAM: DSi**.
- **DSi com TWiLight Menu++, DSPico e flashcarts de DS/DS Lite (R4 com Wood R4, YSMenu, AKAIO…):** sem teste conhecido.
- **Não aplique outro patch anti-pirataria.** A correção já vem embutida no patch. Não aplique um patch anti-pirataria separado nem arquivo `.ips` do nds-bootstrap por cima, e desative a opção de anti-pirataria automática do seu flashcart para este jogo.

Travamentos em cenas de história que também ocorrem no emulador vêm da hack original, não do console: confira antes em [Problemas conhecidos](../guide/known-issues/).

### Como atualizo para uma versão nova sem perder meu progresso?

1. Aplique o novo patch novamente sobre sua ROM **original** de HeartGold (USA). Nunca é possível aplicar um patch sobre uma ROM já modificada.
2. **Salve dentro do jogo** antes de trocar de versão. Save states de emulador não são compatíveis entre versões diferentes.
3. Dê ao arquivo de save o mesmo nome do novo arquivo do jogo (por exemplo `Origin_HeartGold_PTBR.nds` e `Origin_HeartGold_PTBR.sav`), ou importe-o no emulador.

Novas versões da tradução não mudam o formato do save, então o seu save continua funcionando.

### O jogo fecha após o Gyarados da Misty, ao abrir a Mochila ou o resumo de um Pokémon, ou no Lembrador de Golpes

Você provavelmente está em um patch antigo, em inglês. Os travamentos após falas grandes como a da Misty e nas telas da Mochila e de resumo não acontecem no patch PT-BR. Atualize conforme o passo acima mantendo seu save.

### Existem vários patches por aí. Qual é este?

Este site cobre a tradução PT-BR construída sobre a tradução inglesa fiel à hack chinesa original (sem alterar equilíbrio nem adicionar modos extras, além das opções opcionais de dificuldade em Opções). Outros patches da comunidade (como level caps próprios ou modo difícil) precisam ser aplicados em uma ROM limpa separada; não é possível empilhá-los.

## Configurações e velocidade do jogo

### Por que o jogo roda rápido e desacelera nas cidades?

A hack chinesa original roda o mapa em uma velocidade mais alta (recurso de "60 fps"). Cidades com muitos personagens na tela exigem mais processamento, então parecem mais lentas. Isso faz parte da hack original, não da tradução. Certifique-se de que o próprio emulador está na velocidade normal (1x).

### Existe configuração de velocidade de texto?

Sim. A tela de Opções tem uma sétima linha, **VEL. TEXTO**, com **NORMAL** e **ALTA**. NORMAL é a velocidade original da hack. ALTA imprime até três letras por quadro quando há espaço e nunca é mais lenta que NORMAL. Jogos novos começam em ALTA. Se você carregar um save antigo criado antes dessa opção existir, ela aparecerá como NORMAL; mude em Opções e salve. RITMO DA MÚSICA continua como opção separada.

Caso volte para a hack chinesa ou uma versão mais antiga com um save desta versão, ajuste VEL. TEXTO de volta para NORMAL e salve antes.

### Por que Kanto toca a música de batalha de Johto?

Até você pisar pela primeira vez na Cidade de Vermilion (por qualquer entrada, o que também libera o ponto de Voar), batalhas selvagens e contra Treinadores em Kanto usam os temas de Johto. A partir dali mudam para os temas de Kanto. Temas de Líder de Ginásio, rival e batalhas especiais não mudam. Essa regra vem do HeartGold original.

### Alguns golpes não têm som. Meu jogo está quebrado?

Não. Na hack original estes golpes mais novos não possuem efeito sonoro: Bola Elétrica, Encharcar, Ataque de Chamas, Enroscar, Golpe Baixo, Spray Ácido, Jogo Sujo, Raio Simples, Você Primeiro, Coro, Voz Ecoante, Desgastar, Névoa Pura, Barulho Sincronizado e Banho de Veneno. Pulso do Terreno não tem animação. Golpes dos jogos originais mantêm os sons; se algum deles estiver mudo, verifique as configurações de áudio do emulador.

### Posso desligar a EXP compartilhada ou ativar um limite de nível?

Sim. A hack original não tem essas opções: toda a equipe divide EXP e EVs automaticamente ([detalhes](../mechanics/#compartilhamento-automático-de-exp-e-evs)). O patch adiciona três opções na segunda página de Opções: **DIVIDIR EXP.** (coloque em NÃO para que Pokémon no banco não ganhem EXP nem EVs, exceto quem segurar Partilha Exp.), **LIMITE DE NÍVEL** e **ITENS NA BATALHA** (PADRÃO ou TODOS), que controla quais remédios podem ser usados da Mochila em batalhas contra Treinadores. O limite acompanha seu avanço nos Ginásios; veja [Configurações de dificuldade](../difficulty/).

## Treinando seus Pokémon

### Como vejo os IVs e EVs?

Abra o RESUMO do Pokémon, vá até a página de atributos/golpes e aperte **L**. Mais comandos em [Mecânicas e controles](../mechanics/#controles-das-telas-de-informação).

### A chance de shiny foi aumentada? Como funcionam os limiares da cadeia de captura?

**Sim, o código verificado de encontros selvagens adiciona uma checagem extra de shiny mesmo sem cadeia.** Essa checagem começa em **1 em 4.096**, ou **1 em 2.048** com o [Amuleto Brilhante](../items/shiny-charm/). Os bônus aumentam após **6, 10 e 20 capturas concluídas** da mesma espécie e forma, valendo para o próximo encontro gerado.

| Capturas concluídas | Checagem extra: sem Encantar | Checagem extra: Amuleto Brilhante |
|---|---:|---:|
| 0 a 5 | 1 em 4.096 | 1 em 2.048 |
| 6 a 9 | 49 / 65.536 (cerca de 1 em 1.337) | 1 em 1.024 |
| 10 a 19 | 81 / 65.536 (cerca de 1 em 809) | 97 / 65.536 (cerca de 1 em 676) |
| 20+ | 113 / 65.536 (cerca de 1 em 580) | 1 em 512 |

**Essas são as chances da checagem extra, não a probabilidade combinada exata.** Se essa checagem falhar, a geração normal ainda pode produzir um shiny. Os rótulos de faixa mostrados dentro do jogo também ficam imprecisos em 10 e 20: use os limiares acima. Veja [cadeias de captura](../mechanics/#cadeias-de-captura) para resets da cadeia e bônus de IVs e Habilidade Oculta.

### Posso mudar Naturezas e Habilidades?

Sim, nas lojas:

- **Mentas** (alteram o efeito nos atributos da Natureza): $9.000 cada no 4º andar da Loja de Departamentos de Celadon e no 1º andar da Loja de Departamentos de Goldenrod. Por exemplo, a [Menta Firme](../items/adamant-mint/).
- [Cápsula de Habilidade](../items/ability-capsule/) ($25.000) e [Selo de Hab.](../items/ability-patch/) ($50.000): 4º andar da Loja de Departamentos de Celadon.
- **Habilidades Ocultas** também podem vir das cadeias de captura com o [Registro de Cadeia](../mechanics/#cadeias-de-captura).

### Por que todos os Pokémon selvagens que capturo têm a mesma Natureza?

O primeiro Pokémon da sua equipe tem a habilidade [Sincronia](../abilities/synchronize/). Nesta hack, Sincronia **sempre** passa sua Natureza para Pokémon selvagens (no HeartGold original funciona metade das vezes), inclusive shinies, mesmo se o líder estiver desmaiado. Coloque um Pokémon sem Sincronia na liderança para ter Naturezas aleatórias, ou lidere com um Pokémon de Sincronia com a Natureza desejada. Também funciona em batalhas roteirizadas contra um único Pokémon, como lendários; Pokémon recebidos de presente não são afetados.

### Como coloco apelido em um Pokémon capturado?

Capturas selvagens não perguntam por apelido nesta hack (presentes perguntam). Visite o avaliador de nomes na casa nordeste da Cidade de Viridian.

### Como evoluo Pokémon que evoluíam por troca, como Haunter, Kadabra ou Machoke?

Não é preciso trocar para as antigas evoluções por troca. Eles evoluem ao subir de nível segurando um item, muitas vezes apenas de dia ou de noite (por exemplo, Haunter segurando Talismã Mágico à noite). Cada [página de Pokémon](../pokemon/) mostra como evoluir, e as regras estão em [Mecânicas e controles](../mechanics/#evolução). Algumas evoluções mudaram totalmente: Karrablast e Shelmet simplesmente evoluem no Nv. 25; Boldore e Gurdurr evoluem no Nv. 35 (Gigalith) e Nv. 40 (Conkeldurr).

### Meu Pokémon não aprendeu o golpe de evolução

Na hack original, um Pokémon que evolui nunca aprende os golpes de evolução (Corte-veneno do Crobat, Golpe de Ar do Charizard, Mordida do Gyarados etc.). O patch oferece esses golpes no momento em que o Pokémon evolui, uma vez cada. Se evoluiu antes, use o Lembrador de Golpes.

### Outros Pokémon podem Mega Evoluir?

Não. Charizard é o único Pokémon que pode Mega Evoluir, segurando Charizardita: Mega Charizard Y com Natureza Tímida ou Modesta, e Mega Charizard X com qualquer outra Natureza ([formas por item segurado](../mechanics/#formas-por-item-segurado)).

### Onde consigo uma Bola de Luz?

- Quem escolhe Pikachu como inicial ganha uma como presente de despedida na Cidade de Pallet (pegue antes de ir para a Cidade de Viridian).
- Lt. Surge entrega uma após a batalha do Ginásio na Cidade de Vermilion (iniciais de Pikachu recebem Pedra do Trovão no lugar).
- [Pikachu](../pokemon/pikachu/) selvagens podem segurar uma.

### Por que não consigo usar Cura Total ou Reviver em batalha?

A hack original deixa a maioria dos remédios fora da Mochila de batalha: curas de status, Restauração Total, Poções Máximas, Hiperpoções, Reviveres, Éteres e Elixires. Leve Frutas que curam status (Lum, Pecha, Cheri etc.) ou as Flautas Azul, Amarela e Vermelha, que funcionam em batalha; para PP, a Fruta Leppa funciona na batalha. Se jogar com as opções de dificuldade, **ITENS NA BATALHA: TODOS** (segunda página de Opções) adiciona outros vinte remédios em batalhas contra Treinadores; veja [Configurações de dificuldade](../difficulty/#itens-na-batalha).

### Meu Pokémon ficou sem PP e não usa Insistência

Na hack original, um Pokémon sem PP nunca usa Insistência: LUTAR ainda abre a lista de golpes e todos avisam que estão sem PP. Troque de Pokémon ou use uma Fruta Leppa. Se o único Pokémon utilizável ficar sem PP e você não tiver Fruta Leppa, a batalha contra Treinador trava e exige reset. Atenção especial na batalha da Rota 12 contra o namorado (Treinador Ás Newt), que você precisa perder: o Rattata dele só conhece golpes do tipo Normal, então uma equipe só de tipo Fantasma não consegue vencer nem perder ali.

### Por que não encontro um Pokémon ou evento que outro jogador conseguiu?

Muitos eventos e alguns Pokémon selvagens dependem do seu inicial (Charmander, Pikachu ou Bulbasaur). Escolha seu inicial no topo de qualquer página do guia para ver exatamente o que aparece no seu jogo.

## Referências e editor de save

### Toda entrada de referência é obtenível ou verificada?

Não. Entradas que não podem ser obtidas aparecem marcadas como **INDISPONÍVEL NO JOGO**. Entradas sem rota de obtenção conhecida são marcadas separadamente. Confira a página do Pokémon ou do item antes de planejar a equipe. O [relatório de fontes](../reference-sources/) explica como as informações foram montadas.

### Como uso o editor de save?

Faça um backup antes e abra o arquivo de save do jogo no [editor de save](../save-editor/). Use um save bruto **`.sav` de 512 KiB** ou **`.dsv` do DeSmuME**, nunca um save state de emulador. Faça suas alterações, baixe a cópia modificada e importe pelas opções de arquivo de save do emulador. Tudo é processado localmente no seu navegador.

## Cheats e extras

### Existe algum menu de cheat?

A hack original tem um gerador de Pokémon embutido: no mapa, **segure SELECT e aperte X**. Escolha espécie, nível, Natureza, IVs, item segurado e mais (L e R trocam de página), depois aperte **START** para criar. Foi feito pelos desenvolvedores chineses, não adicionado pela tradução. Usar ou não fica a seu critério. O [editor de save](../save-editor/) deste site também permite editar seu save.

## Sobre a tradução

### O jogo inteiro está traduzido?

Sim, do começo ao fim, incluindo o pós-jogo.

### Existem fakemons ou Pokémon modificados?

Não há fakemons. A hack altera atributos, habilidades, golpes e evoluções de vários Pokémon. Cada [página de Pokémon](../pokemon/) mostra os dados reais da hack.

### Quão madura é a história?

Este jogo de fã contém linguagem forte, temas e insinuações sexuais, violência, morte e humor ácido. É destinado ao público maduro e não é recomendado para crianças.

A história se apoia no anime de Pokémon e no mangá Pokémon Adventures, com cenas próprias criadas pela hack. A tradução PT-BR mantém a história e o humor do original. Algumas falas com linguagem pesada, romance ou insinuação sexual foram suavizadas.
