---
title: Configurações de dificuldade
description: O limite de nível opcional, a chave de compartilhamento de EXP e o limite de itens de batalha adicionados pelo patch, e exatamente quando o limite sobe.
---

O patch adiciona três configurações opcionais de dificuldade: um **limite de nível** que acompanha seu progresso nos Ginásios, uma chave para desligar o **compartilhamento de EXP** para Pokémon no banco, e um **limite de itens de batalha** contra Treinadores. A hack chinesa original não possui nenhuma dessas opções; são extras do patch. Com o limite desligado e o compartilhamento ligado, a EXP funciona exatamente como na hack original. A opção de itens começa em PADRÃO, mantendo as regras da hack original; ALL libera mais remédios (veja [Itens de batalha](#itens-na-batalha)).

## Como ativar as configurações

1. Abra o menu no mapa (X) e escolha **OPÇÕES**.
2. Aperte **L** ou **R**, ou toque nas setas na parte inferior da tela, para ir à página **2/2**, intitulada **DIFICULDADE**. Segurar **L** ao escolher OPÇÕES abre essa página direto.
3. Escolha um valor para cada linha:
   - **ITENS NA BATALHA:** PADRÃO ou TODOS.
   - **DIVIDIR EXP.:** SIM ou NÃO.
   - **LIMITE DE NÍVEL:** NÃO ou SIM.
4. Escolha **CONFIRMAR** para aplicar as mudanças (em ambas as páginas de Opções), ou **SAIR** / aperte **B** para descartar.
5. **Salve o jogo** para manter as configurações. Confirmar altera apenas enquanto o jogo estiver aberto; nada é salvo automaticamente.

Um jogo novo, ou um save feito sem essas opções, começa com **ITENS NA BATALHA em PADRÃO, DIVIDIR EXP. em SIM e LIMITE DE NÍVEL em NÃO**. Você pode mudar qualquer opção quando quiser fora de batalha. Uma batalha já iniciada mantém as configurações e o limite com que começou.

## Limite de nível

Com **LIMITE DE NÍVEL em SIM**, seus Pokémon param de ganhar EXP em batalhas (selvagens e contra Treinadores) assim que alcançam o nível do limite atual. O limite depende de quais Ginásios você já venceu, conforme a tabela abaixo.

- **O Pokémon alcança o nível limite, mas não passa dele.** No limite ele não ganha mais EXP de batalha e o jogo não exibe mensagem de EXP para ele.
- **EXP acima do limite é descartada.** Não fica acumulada para depois nem vai para outros Pokémon. Quando o limite sobe, o Pokémon continua de onde parou.
- **Nada é removido.** Pokémon que já estejam acima do limite (capturados, recebidos ou treinados antes de ligar o limite) mantêm nível e EXP, e podem batalhar normalmente. Apenas não ganham mais EXP até o limite ultrapassá-los.
- **EVs continuam sendo ganhos.** Um Pokémon no limite ainda recebe EVs das batalhas.
- **Em batalhas com parceiro,** o limite vale apenas para os seus próprios Pokémon.

### Quando o limite sobe

O limite é definido pelo **primeiro Ginásio desta lista que você ainda não venceu**. A lista segue a ordem em que você enfrenta os Líderes nesta hack, começando por Kanto com Brock.

| Próximo Ginásio não vencido | Onde | Limite de nível |
|---|---|---:|
| Brock (Insígnia da Rocha) | Cidade de Pewter | **12** |
| Misty (Insígnia da Cascata) | Cidade de Cerulean | **20** |
| Lt. Surge (Insígnia do Trovão) | Cidade de Vermilion | **25** |
| Erika (Insígnia do Arco-Íris) | Cidade de Celadon | **38** |
| Koga (Insígnia da Alma) | Cidade de Fuchsia | **55** |
| Blaine (Insígnia do Vulcão) | Ilha Cinnabar | **65** |
| Sabrina (Insígnia do Pântano) | Cidade de Saffron | **80** |
| Giovanni (Insígnia da Terra) | Cidade de Viridian | **100** |
| Todos os Ginásios de Johto e após todos | Johto | **100** |

Na prática, **o limite deixa de restringir você depois de vencer Sabrina** (com todos os Ginásios anteriores de Kanto também vencidos): dali em diante passa para 100, o máximo normal, pelo resto do jogo, incluindo toda Johto.

- **O limite sobe depois da batalha do Ginásio.** A batalha contra o Líder ainda usa o limite antigo, então um Pokémon no limite não ganha EXP nela. O novo limite vale a partir da próxima batalha.
- **Erika conta como vencida assim que você vence a batalha no Ginásio de Celadon.** Nesta hack ela só entrega a Insígnia do Arco-Íris depois, na cerimônia após o evento do Gloom roubado, mas o limite já sobe para 55 logo após a vitória.
- **Vale sempre o Ginásio mais cedo ainda pendente.** Vencer um Ginásio adiante antes não sobe o limite além de um Ginásio pulado. Por exemplo, se iniciar a invasão da Cidade de Saffron sem ter vencido Koga, o limite fica em **55** até você voltar e derrotá-lo.
- **O limite nunca diminui.** Vencer mais Ginásios só mantém ou aumenta o limite.

### O que o limite não restringe

- **Doces Raros** continuam subindo o nível normalmente, mesmo acima do limite.
- **A Creche Pokémon** continua subindo o nível dos Pokémon deixados lá, mesmo acima do limite.
- **Algumas batalhas não são afetadas** pelo limite nem por DIVIDIR EXP.: Zona do Safári, Concurso de Insetos, demonstração de captura, batalhas na Fronteira de Batalha, batalhas link e gravações assistidas depois. Elas seguem as regras originais.

## Divisão de EXP

Na hack original toda a equipe divide a EXP de cada batalha: quem participou ganha o valor integral e quem ficou no banco ganha metade (veja [Mecânicas e controles](../mechanics/#compartilhamento-automático-de-exp-e-evs)).

- **DIVIDIR EXP. em SIM** (padrão) mantém esse compartilhamento.
- **DIVIDIR EXP. em NÃO** faz com que **Pokémon no banco não ganhem EXP nem EVs**, exceto um Pokémon segurando Partilha Exp. (veja abaixo). Apenas quem entrou em batalha recebe ganhos, na mesma quantidade de antes: desligar não transfere a parte do banco para quem lutou.
- Um Pokémon **segurando Partilha Exp.** continua compartilhando mesmo com DIVIDIR EXP. em NÃO: recebe a mesma EXP e EVs que receberia com DIVIDIR EXP. em SIM, tendo participado ou não. Os demais no banco não ganham nada.
- Com **LIMITE DE NÍVEL em SIM**, quem lutou e quem segura Partilha Exp. ainda param no limite.

## Itens na batalha

- **PADRÃO** (padrão): batalhas contra Treinadores permitem os mesmos itens da Mochila da hack chinesa original: Frutas, as Flautas Azul, Amarela e Vermelha, além de Poção, Superpoção, as bebidas, Pó de Cura e Suco de Fruta. Outros remédios ficam de fora, como no original.
- **TODOS**: batalhas contra Treinadores liberam uma variedade maior de itens na Mochila, vinte remédios a mais do que em PADRÃO, incluindo itens que a hack original não oferece em batalha.

A regra vale apenas em batalhas contra Treinadores; Zona do Safári, Concurso de Insetos e as outras batalhas especiais acima seguem regras próprias.

De qualquer forma, itens segurados, itens usados pelo oponente, batalhas selvagens e itens usados fora de batalha funcionam como na hack original.

## Batalhas que você pode perder

As **batalhas de história que permitem derrota** (onde perder dá sequência à história em vez de mandar você ao Centro Pokémon) também respeitam as três configurações. Exemplos: Blue na **Cidade de Pewter** logo antes do Ginásio de Brock (e no Laboratório do Carvalho, Cidade de Cerulean e no S.S. Anne); Misty na Rota 3; Red e Green; Bruno no Centro Pokémon da Cidade de Pewter; várias batalhas contra Executivos da Equipe Rocket e Giovanni; os desafiantes do Restaurante de Celadon e a batalha contra Jessie e James no Poço dos Slowpoke. Perder continua a história normalmente.

<details class="tech" data-pagefind-ignore="all">
<summary>Fonte técnica (arquivos de implementação e pesquisa)</summary>

work/research/difficulty-armips/: IMPLEMENTATION.md; native/caps.c (dg_cap_resolve); native/runtime.c (dg_battle_begin); native/growth.c; native/options.c; native/settings.c; research/progression.md; research/gym_schedule.json (D-2312); research/options-two-pages.md; research/items.md. CHANGELOG.md rc7. Exceções de Doce Raro e Creche Pokémon: D-2304/D-2307.

</details>
