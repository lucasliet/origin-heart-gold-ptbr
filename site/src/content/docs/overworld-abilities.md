---
title: Habilidades no mapa
description: Quais habilidades têm efeito fora de batalha em Origin HeartGold v4.0.3 (taxas de encontro, níveis, natures, gêneros, itens segurados, chocagem de ovos, Coleta e mais), lido direto do código do jogo.
---

Algumas habilidades fazem efeito antes de a batalha começar: mudam quais Pokémon selvagens você encontra, com que frequência aparecem, quão rápido Ovos chocam e o que você encontra depois. Esta página lista todas as encontradas no código do jogo, com os números que **Origin HeartGold v4.0.3** realmente usa. Vários diferem do HeartGold original, então guias antigos podem estar errados.

## Como as regras funcionam

- **Líder significa o primeiro Pokémon da sua equipe.** Apenas esse espaço conta, mesmo se estiver desmaiado. Se o primeiro espaço tiver um Ovo, nenhuma habilidade de líder funciona. Habilidades Ocultas contam como qualquer outra.
- **Habilidades de equipe inteira** são exceção: Corpo Flamejante, Armadura Magma e Coleta olham para todos da sua equipe.
- Habilidades de líder também valem para encontros selvagens roteirizados, não só grama, cavernas e água.
- As porcentagens são rolagens internas do jogo: chances por encontro, não garantias.

## Quais Pokémon selvagens você encontra

| Habilidade | Exige | Efeito |
|---|---|---|
| [Sincronia](../abilities/synchronize/) | Líder | O Pokémon selvagem **sempre** terá a Natureza do líder. No jogo original era apenas 50%. |
| [Charme Fofo](../abilities/cute-charm/) | Líder | Chance de 2 em 3 de o Pokémon selvagem ser do sexo oposto ao do líder. Espécies de sexo fixo ou sem gênero não são afetadas. |
| [Estática](../abilities/static/) | Líder | Chance de 1 em 3 de o encontro ser sorteado apenas entre os Pokémon do tipo **Elétrico** daquela área, se houver algum. |
| [Magnetismo](../abilities/magnet-pull/) | Líder | O mesmo, para o tipo **Aço**. |
| [Chama Rápida](../abilities/flash-fire/) | Líder | O mesmo, para o tipo **Fogo**. Novidade desta hack. |
| [Dreno Tempestade](../abilities/storm-drain/) | Líder | O mesmo, para o tipo **Água**. Novidade desta hack. |
| [Colheita](../abilities/harvest/) | Líder | O mesmo, para o tipo **Planta**. Novidade desta hack. |
| [Para-Raios](../abilities/lightning-rod/) | Líder | Força o tipo Elétrico, mas apenas quando o jogo escolhe qual Pokémon visível no mapa irá surgir. |
| [Olhos Compostos](../abilities/compound-eyes/) | Líder | Pokémon selvagens seguram itens com mais frequência: sem item 20% (em vez de 45%), item comum 60% (50%), item raro 20% (5%). |

Nos testes, liderar com Estática na grama em área com Pokémon Elétricos (cerca de 1 em 10 normalmente) trouxe um encontro Elétrico aproximadamente 4 vezes em 10.

### Níveis selvagens

| Habilidade | Exige | Efeito |
|---|---|---|
| [Entusiasmo](../abilities/hustle/), [Pressão](../abilities/pressure/), [Espírito Vital](../abilities/vital-spirit/) | Líder | Chance de 1 em 2 de o Pokémon selvagem vir no **nível mais alto permitido pelo slot**. Na grama há também 1 em 2 de escolher o slot de nível mais alto da mesma espécie. |
| [Intimidação](../abilities/intimidate/), [Olhar Aguçado](../abilities/keen-eye/) | Líder | Chance de 1 em 2 de cancelar o encontro selvagem quando o Pokémon seria **5 ou mais níveis abaixo** do seu líder. Exige líder acima do Nv. 5. |

## Com que frequência aparecem

| Habilidade | Exige | Efeito |
|---|---|---|
| [Iluminação](../abilities/illuminate/), [Indefeso](../abilities/no-guard/), [Arena Armadilha](../abilities/arena-trap/) | Líder | Taxa de encontros **dobrada**. |
| [Fedor](../abilities/stench/), [Fumaça Branca](../abilities/white-smoke/), [Pés Rápidos](../abilities/quick-feet/) | Líder | Taxa de encontros **reduzida à metade**. |
| [Manto Nevado](../abilities/snow-cloak/) | Líder | Taxa de encontros pela metade na neve. Os únicos lugares com neve são o cume do Monte Silver e um campo nevado, e nenhum tem encontros selvagens, então na prática não faz nada. |

## Ovos e itens

| Habilidade | Exige | Efeito |
|---|---|---|
| [Corpo Flamejante](../abilities/flame-body/), [Armadura Magma](../abilities/magma-armor/) | Qualquer membro da equipe | Cada checagem de passos de Ovo remove **8** ciclos de chocagem em vez de 1: Ovos chocam cerca de oito vezes mais rápido. Múltiplos Pokémon não acumulam. No jogo original era apenas 2x. |
| [Coleta](../abilities/pickup/) | Qualquer membro da equipe | Após batalha, 10% de chance por Pokémon de encontrar um item, enviado direto para a Mochila. Veja a [tabela de Coleta](../mechanics/#coleta). Ovos não ativam. |
| [Pegar Mel](../abilities/honey-gather/) | - | **Não faz nada** na hack original: nunca gera Mel. Existe correção técnica, mas não faz parte do patch padrão. |

## Pesca e Esmagamento de Pedras

| Habilidade | Exige | Efeito |
|---|---|---|
| [Viscosidade](../abilities/sticky-hold/), [Ventosas](../abilities/suction-cups/) | Líder | A chance de fisgar na pesca é **dobrada** (lido do código do jogo; não testado jogando). |
| [Ventosas](../abilities/suction-cups/), [Magnetismo](../abilities/magnet-pull/), [Olhar Aguçado](../abilities/keen-eye/) | Líder | +5 pontos percentuais na chance de quebrar uma pedra revelar um item (apenas nos mapas onde pedras dão itens). |
| [Graça Serena](../abilities/serene-grace/), [Supersorte](../abilities/super-luck/) | Líder | Itens de Esmagamento de Pedras tendem mais aos mais raros. |

## Habilidades sem efeito encontrado fora de batalha

Fuga e Véu de Areia não fazem nada fora de batalha nesta hack, segundo busca completa pelas referências a habilidades no código do jogo.

## Problema conhecido: usar Surfar liderando com Colheita

Em testes na hack chinesa original, usar Surfar com **Colheita** na liderança às vezes iniciou uma batalha contra um Pokémon quebrado: espécie errada no Nv. 1 ou sem nome. Isso aconteceu em cerca de um terço dos encontros de Surfar no teste. O jogo varre 12 slots enquanto tabelas de água preenchem apenas 5, podendo ler dados residuais. Até haver correção padrão, evite Colheita como líder na água. No mesmo teste, Estática, Magnetismo e Chama Rápida não causaram anomalias. Dreno Tempestade não gerou Pokémon quebrados, mas pela mesma lógica de slots provavelmente torna o Pokémon raro da água muito mais frequente.

<small>Tudo acima, exceto notas marcadas como "não testado", foi confirmado em emulador contra a hack chinesa intacta. Página conferida por último contra a v4.0.3.</small>
