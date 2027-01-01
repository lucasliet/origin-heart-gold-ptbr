---
title: Configurações de dificuldade
description: O limite de nível opcional, a chave de compartilhamento de EXP e o limite de itens de batalha adicionados ao patch na rc7 (atualizados na rc8), e exatamente quando o limite sobe.
---

A partir da **rc7**, o patch adiciona três configurações opcionais de dificuldade: um **limite de nível** que acompanha seu progresso nos Ginásios, uma chave para desligar o **compartilhamento de EXP** para Pokémon no banco, e um **limite de itens de batalha** contra Treinadores. A hack chinesa original não possui nenhuma dessas opções; são extras do patch. Com o limite desligado e o compartilhamento ligado, a EXP funciona exatamente como na hack original. A opção de itens começa em DEFAULT, mantendo as regras da hack original; ALL libera mais remédios (veja [Itens de batalha](#itens-de-batalha-items)).

## Como ativar as configurações

1. Abra o menu no mapa (X) e escolha **OPTIONS**.
2. Aperte **L** ou **R**, ou toque nas setas na parte inferior da tela, para ir à página **2/2**, intitulada **DIFFICULTY**. Segurar **L** ao escolher OPTIONS abre essa página direto.
3. Escolha um valor para cada linha:
   - **ITEMS:** DEFAULT ou ALL (chamado LIMITED ou ALL na rc7).
   - **SHARE:** ON ou OFF.
   - **CAP:** OFF ou ON.
4. Escolha **CONFIRM** para aplicar as mudanças (em ambas as páginas de Opções), ou **QUIT** / aperte **B** para descartar.
5. **Salve o jogo** para manter as configurações. Confirmar altera apenas enquanto o jogo estiver aberto; nada é salvo automaticamente.

Um jogo novo, ou um save anterior à rc7, começa com **ITEMS DEFAULT, SHARE ON, CAP OFF**. Você pode mudar qualquer opção quando quiser fora de batalha. Uma batalha já iniciada mantém as configurações e o limite com que começou.

## Limite de nível (CAP)

Com **CAP ON**, seus Pokémon param de ganhar EXP em batalhas (selvagens e contra Treinadores) assim que alcançam o nível do limite atual. O limite depende de quais Ginásios você já venceu, conforme a tabela abaixo.

- **O Pokémon alcança o nível limite, mas não passa dele.** No limite ele não ganha mais EXP de batalha e o jogo não exibe mensagem de EXP para ele.
- **EXP acima do limite é descartada.** Não fica acumulada para depois nem vai para outros Pokémon. Quando o limite sobe, o Pokémon continua de onde parou.
- **Nada é removido.** Pokémon que já estejam acima do limite (capturados, recebidos ou treinados antes de ligar CAP ON) mantêm nível e EXP, e podem batalhar normalmente. Apenas não ganham mais EXP até o limite ultrapassá-los.
- **EVs continuam sendo ganhos.** Um Pokémon no limite ainda recebe EVs das batalhas.
- **Em batalhas com parceiro,** o limite vale apenas para os seus próprios Pokémon.

### Quando o limite sobe

O limite é definido pelo **primeiro Ginásio desta lista que você ainda não venceu**. A lista segue a ordem em que você enfrenta os Líderes nesta hack, começando por Kanto com Brock.

| Próximo Ginásio não vencido | Onde | Limite de nível |
|---|---|---:|
| Brock (Boulder Badge) | Pewter City | **12** |
| Misty (Cascade Badge) | Cerulean City | **20** |
| Lt. Surge (Thunder Badge) | Vermilion City | **25** |
| Erika (Rainbow Badge) | Celadon City | **38** |
| Koga (Soul Badge) | Fuchsia City | **55** |
| Blaine (Volcano Badge) | Cinnabar Island | **65** |
| Sabrina (Marsh Badge) | Saffron City | **80** |
| Giovanni (Earth Badge) | Viridian City | **100** |
| Todos os Ginásios de Johto e após todos | Johto | **100** |

Na prática, **o limite deixa de restringir você depois de vencer Sabrina** (com todos os Ginásios anteriores de Kanto também vencidos): dali em diante passa para 100, o máximo normal, pelo resto do jogo, incluindo toda Johto.

- **O limite sobe depois da batalha do Ginásio.** A batalha contra o Líder ainda usa o limite antigo, então um Pokémon no limite não ganha EXP nela. O novo limite vale a partir da próxima batalha.
- **Erika conta como vencida assim que você vence a batalha no Ginásio de Celadon.** Nesta hack ela só entrega a Rainbow Badge depois, na cerimônia após o evento do Gloom roubado, mas o limite já sobe para 55 logo após a vitória.
- **Vale sempre o Ginásio mais cedo ainda pendente.** Vencer um Ginásio adiante antes não sobe o limite além de um Ginásio pulado. Por exemplo, se iniciar a invasão de Saffron City sem ter vencido Koga, o limite fica em **55** até você voltar e derrotá-lo.
- **O limite nunca diminui.** Vencer mais Ginásios só mantém ou aumenta o limite.

### O que o limite não restringe

- **Rare Candies** continuam subindo o nível normalmente, mesmo acima do limite.
- **O Day Care** continua subindo o nível dos Pokémon deixados lá, mesmo acima do limite.
- **Algumas batalhas não são afetadas** pelo limite nem por SHARE: Safari Zone, Bug-Catching Contest, demonstração de captura, batalhas na Battle Frontier, batalhas link e gravações assistidas depois. Elas seguem as regras originais.

## Compartilhamento de EXP (SHARE)

Na hack original toda a equipe divide a EXP de cada batalha: quem participou ganha o valor integral e quem ficou no banco ganha metade (veja [Mecânicas e controles](../mechanics/#compartilhamento-automático-de-exp-e-evs)).

- **SHARE ON** (padrão) mantém esse compartilhamento.
- **SHARE OFF** faz com que **Pokémon no banco não ganhem EXP nem EVs**, exceto um Pokémon segurando Exp. Share (veja abaixo). Apenas quem entrou em batalha recebe ganhos, na mesma quantidade de antes: desligar não transfere a parte do banco para quem lutou.
- Um Pokémon **segurando Exp. Share** continua compartilhando mesmo com SHARE OFF: recebe a mesma EXP e EVs que receberia com SHARE ON, tendo participado ou não. Os demais no banco não ganham nada. (Na rc7, SHARE OFF desligava o item também; isso foi corrigido na rc8.)
- Com **CAP ON** ativo, quem lutou e quem segura Exp. Share ainda param no limite.

## Itens de batalha (ITEMS)

- **DEFAULT** (padrão): batalhas contra Treinadores permitem os mesmos itens da Mochila da hack chinesa original: Berries, as Blue, Yellow e Red Flutes, além de Potion, Super Potion, as bebidas, Heal Powder e Berry Juice. Outros remédios ficam de fora, como no original.
- **ALL**: batalhas contra Treinadores liberam uma variedade maior de itens na Mochila, vinte remédios a mais do que em DEFAULT, incluindo itens que a hack original não oferece em batalha.

Na rc7 a primeira opção se chamava **LIMITED** e liberava apenas Berries e Flutes. Como era mais restritiva que a hack original, a rc8 renomeou para DEFAULT e restaurou as regras originais. A regra vale apenas em batalhas contra Treinadores; Safari Zone, Bug-Catching Contest e as outras batalhas especiais acima seguem regras próprias.

De qualquer forma, itens segurados, itens usados pelo oponente, batalhas selvagens e itens usados fora de batalha funcionam como na hack original.

## Corrigido na rc8

Dois problemas da rc7 foram resolvidos na rc8:

- **Batalhas de história que permitem derrota** (onde perder dá sequência à história em vez de mandar você ao Pokémon Center) agora respeitam as três configurações. Na rc7 elas ignoravam CAP e SHARE OFF. Exemplos: Blue em **Pewter City** logo antes do Ginásio de Brock (e no Laboratório de Oak, Cerulean City e no S.S. Anne); Misty na Rota 3; Red e Green; Bruno no Pokémon Center de Pewter City; várias batalhas contra Executivos da Equipe Rocket e Giovanni; os desafiantes do Restaurante de Celadon e a batalha contra Jessie e James no Slowpoke Well. Perder ainda continua a história como antes.
- **SHARE OFF não desliga mais um Exp. Share segurado.** Quem segura o item divide como em SHARE ON, enquanto o restante do banco não ganha nada.

<details class="tech" data-pagefind-ignore="all">
<summary>Fonte técnica (arquivos de implementação e pesquisa)</summary>

work/research/difficulty-armips/: IMPLEMENTATION.md; native/caps.c (dg_cap_resolve); native/runtime.c (dg_battle_begin); native/growth.c; native/options.c; native/settings.c; research/progression.md; research/gym_schedule.json (D-2312); research/options-two-pages.md; research/items.md. CHANGELOG.md rc7. Exceções de Rare Candy e Day Care: D-2304/D-2307.

</details>
