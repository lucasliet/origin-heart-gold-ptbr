---
title: Habilidades no mapa
description: Quais habilidades têm efeito fora de batalha em Origin HeartGold v4.0.3 (taxas de encontro, níveis, natures, gêneros, itens segurados, chocagem de ovos, Pickup e mais), lido direto do código do jogo.
---

Algumas habilidades fazem efeito antes de a batalha começar: mudam quais Pokémon selvagens você encontra, com que frequência aparecem, quão rápido Ovos chocam e o que você encontra depois. Esta página lista todas as encontradas no código do jogo, com os números que **Origin HeartGold v4.0.3** realmente usa. Vários diferem do HeartGold original, então guias antigos podem estar errados.

## Como as regras funcionam

- **Líder significa o primeiro Pokémon da sua equipe.** Apenas esse espaço conta, mesmo se estiver desmaiado. Se o primeiro espaço tiver um Ovo, nenhuma habilidade de líder funciona. Hidden Abilities contam como qualquer outra.
- **Habilidades de equipe inteira** são exceção: Flame Body, Magma Armor e Pickup olham para todos da sua equipe.
- Habilidades de líder também valem para encontros selvagens roteirizados, não só grama, cavernas e água.
- As porcentagens são rolagens internas do jogo: chances por encontro, não garantias.

## Quais Pokémon selvagens você encontra

| Habilidade | Exige | Efeito |
|---|---|---|
| [Synchronize](../abilities/synchronize/) | Líder | O Pokémon selvagem **sempre** terá a Nature do líder. No jogo original era apenas 50%. |
| [Cute Charm](../abilities/cute-charm/) | Líder | Chance de 2 em 3 de o Pokémon selvagem ser do sexo oposto ao do líder. Espécies de sexo fixo ou sem gênero não são afetadas. |
| [Static](../abilities/static/) | Líder | Chance de 1 em 3 de o encontro ser sorteado apenas entre os Pokémon do tipo **Elétrico** daquela área, se houver algum. |
| [Magnet Pull](../abilities/magnet-pull/) | Líder | O mesmo, para o tipo **Aço**. |
| [Flash Fire](../abilities/flash-fire/) | Líder | O mesmo, para o tipo **Fogo**. Novidade desta hack. |
| [Storm Drain](../abilities/storm-drain/) | Líder | O mesmo, para o tipo **Água**. Novidade desta hack. |
| [Harvest](../abilities/harvest/) | Líder | O mesmo, para o tipo **Planta**. Novidade desta hack. |
| [Lightning Rod](../abilities/lightning-rod/) | Líder | Força o tipo Elétrico, mas apenas quando o jogo escolhe qual Pokémon visível no mapa irá surgir. |
| [Compound Eyes](../abilities/compound-eyes/) | Líder | Pokémon selvagens seguram itens com mais frequência: sem item 20% (em vez de 45%), item comum 60% (50%), item raro 20% (5%). |

Nos testes, liderar com Static na grama em área com Pokémon Elétricos (cerca de 1 em 10 normalmente) trouxe um encontro Elétrico aproximadamente 4 vezes em 10.

### Níveis selvagens

| Habilidade | Exige | Efeito |
|---|---|---|
| [Hustle](../abilities/hustle/), [Pressure](../abilities/pressure/), [Vital Spirit](../abilities/vital-spirit/) | Líder | Chance de 1 em 2 de o Pokémon selvagem vir no **nível mais alto permitido pelo slot**. Na grama há também 1 em 2 de escolher o slot de nível mais alto da mesma espécie. |
| [Intimidate](../abilities/intimidate/), [Keen Eye](../abilities/keen-eye/) | Líder | Chance de 1 em 2 de cancelar o encontro selvagem quando o Pokémon seria **5 ou mais níveis abaixo** do seu líder. Exige líder acima do Nv. 5. |

## Com que frequência aparecem

| Habilidade | Exige | Efeito |
|---|---|---|
| [Illuminate](../abilities/illuminate/), [No Guard](../abilities/no-guard/), [Arena Trap](../abilities/arena-trap/) | Líder | Taxa de encontros **dobrada**. |
| [Stench](../abilities/stench/), [White Smoke](../abilities/white-smoke/), [Quick Feet](../abilities/quick-feet/) | Líder | Taxa de encontros **reduzida à metade**. |
| [Snow Cloak](../abilities/snow-cloak/) | Líder | Taxa de encontros pela metade na neve. Os únicos lugares com neve são o cume de Mt. Silver e um campo nevado, e nenhum tem encontros selvagens, então na prática não faz nada. |

## Ovos e itens

| Habilidade | Exige | Efeito |
|---|---|---|
| [Flame Body](../abilities/flame-body/), [Magma Armor](../abilities/magma-armor/) | Qualquer membro da equipe | Cada checagem de passos de Ovo remove **8** ciclos de chocagem em vez de 1: Ovos chocam cerca de oito vezes mais rápido. Múltiplos Pokémon não acumulam. No jogo original era apenas 2x. |
| [Pickup](../abilities/pickup/) | Qualquer membro da equipe | Após batalha, 10% de chance por Pokémon de encontrar um item, enviado direto para a Mochila. Veja a [tabela de Pickup](../mechanics/#pickup). Ovos não ativam. |
| [Honey Gather](../abilities/honey-gather/) | - | **Não faz nada** na hack original: nunca gera Honey. Existe correção técnica, mas não faz parte do patch padrão. |

## Pesca e Rock Smash

| Habilidade | Exige | Efeito |
|---|---|---|
| [Sticky Hold](../abilities/sticky-hold/), [Suction Cups](../abilities/suction-cups/) | Líder | A chance de fisgar na pesca é **dobrada** (lido do código do jogo; não testado jogando). |
| [Suction Cups](../abilities/suction-cups/), [Magnet Pull](../abilities/magnet-pull/), [Keen Eye](../abilities/keen-eye/) | Líder | +5 pontos percentuais na chance de quebrar uma pedra revelar um item (apenas nos mapas onde pedras dão itens). |
| [Serene Grace](../abilities/serene-grace/), [Super Luck](../abilities/super-luck/) | Líder | Itens de Rock Smash tendem mais aos mais raros. |

## Habilidades sem efeito encontrado fora de batalha

Run Away e Sand Veil não fazem nada fora de batalha nesta hack, segundo busca completa pelas referências a habilidades no código do jogo.

## Problema conhecido: usar Surf liderando com Harvest

Em testes na hack chinesa original, usar Surf com **Harvest** na liderança às vezes iniciou uma batalha contra um Pokémon quebrado: espécie errada no Nv. 1 ou sem nome. Isso aconteceu em cerca de um terço dos encontros de Surf no teste. O jogo varre 12 slots enquanto tabelas de água preenchem apenas 5, podendo ler dados residuais. Até haver correção padrão, evite Harvest como líder na água. No mesmo teste, Static, Magnet Pull e Flash Fire não causaram anomalias. Storm Drain não gerou Pokémon quebrados, mas pela mesma lógica de slots provavelmente torna o Pokémon raro da água muito mais frequente.

<small>Tudo acima, exceto notas marcadas como "não testado", foi confirmado em emulador contra a hack chinesa intacta. Página conferida por último contra a v4.0.3.</small>
