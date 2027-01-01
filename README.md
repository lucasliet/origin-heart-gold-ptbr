# Pokémon Origin HeartGold: Tradução PT-BR

Tradução feita por fãs para o português brasileiro de **起源心金 (Pokémon Origin HeartGold) v4.0.3**, uma ROM hack chinesa de Pokémon HeartGold. A hack reconta a história com personagens de Pokémon Origins, do anime e de Pokémon Adventures, traduzida para PT-BR a partir do projeto de tradução em inglês [origin-heart-gold-EN-translation](https://github.com/originheartgold/origin-heart-gold-EN-translation).

> [!WARNING]
> **Conteúdo adulto**
>
> Este jogo de fã contém linguagem forte, temas e insinuações sexuais, violência, morte e humor ácido. É destinado ao público maduro e não é recomendado para crianças.

## Como jogar

**Site oficial desta tradução PT-BR: https://lucasliet.github.io/origin-heart-gold-ptbr/**

[Aplique o patch no seu jogo aqui](https://lucasliet.github.io/origin-heart-gold-ptbr/patch/) e jogue em um emulador. As verificações automatizadas rodam no DeSmuME; as correções de travamento e batalha também foram testadas no melonDS.
O funcionamento em consoles DS, DSi e 3DS reais segue em teste: o patch já desativa as travas anti-pirataria da hack, então não aplique outro patch anti-pirataria por cima. Veja as [Perguntas frequentes](https://lucasliet.github.io/origin-heart-gold-ptbr/faq/#posso-jogar-em-um-ds-dsi-ou-3ds-real) para instruções de uso. O projeto é distribuído como está e não oferece suporte.

Travou em alguma missão? O [Guia de missões](https://lucasliet.github.io/origin-heart-gold-ptbr/guide/) ([código-fonte](guide/README.md)) cobre missões secundárias, quebra-cabeças e eventos fáceis de perder, região por região.

Não encontra algum Pokémon? A [Pokédex](https://lucasliet.github.io/origin-heart-gold-ptbr/pokemon/) lista os golpes por nível, MTs, tutores e golpes de ovo de cada espécie, como evoluir, onde capturar e muito mais.

**Status:** versão atual na [release mais recente](https://github.com/lucasliet/origin-heart-gold-ptbr/releases/latest), baseada na v1.0.0-rc8 em inglês. Todas as 67.078 strings traduzíveis foram localizadas para português brasileiro: golpes, habilidades e itens usam os nomes oficiais em português (referência: Pokémon GO), lugares traduzem só a palavra genérica (“Cidade de Pallet”) e as espécies de Pokémon seguem em inglês, passando pelas verificações automatizadas de caixa de texto e largura de fonte.

## Como funciona

O texto em português fica em `work/translate/locales/pt-br/banks/`: um arquivo JSON por banco de mensagens, com a referência de cada string e o campo `text`. O texto original em chinês e a tradução em inglês que serve de base ficam em `work/translate/banks/` e não são alterados aqui. Ferramentas em Python em `work/tools/` validam o texto dentro das caixas de diálogo do DS, quebram linhas, registram decisões de nomes e compilam a ROM e o patch `.xdelta`. Todas as outras alterações feitas na ROM chinesa (gráficos, glifos de fonte com acentuação PT-BR, patches de código e poucas strings fora dos arquivos de mensagem) ficam documentadas em `work/patches/` ([FIXES.md](work/patches/FIXES.md)); os patches de código, dados e strings fixas usam código-fonte [armips](https://github.com/Kingcom/armips) ([toolchain](work/notes/toolchain.md)). Veja [CONTRIBUTING.md](CONTRIBUTING.md) para contribuir.

## Arquivos gerados

Execute todos os comandos a partir da raiz do repositório. Nunca edite arquivos gerados à mão: altere a fonte e gere novamente.

**Não versionados, reconstruídos apenas a partir do repositório:**

| Arquivo | Comando |
|---|---|
| `work/translate/decisions/DIGEST.md` (nomes e regras para tradutores) | `python3 work/tools/decisions.py render-progress --out work/translate/decisions/DIGEST.md` |
| `work/translate/decisions/DECISIONS.md` + `decisions.csv` | `python3 work/tools/decisions.py report` |
| `work/translate/decisions/HACK_FINDINGS.md` | `python3 work/tools/findings_report.py` |
| `site/src/content/docs/guide/` (páginas do guia no site) | `python3 work/tools/site/sync_guide.py` (o CI também executa) |

**Não versionados, exigem suas próprias ROMs** (configure `work/rom/` conforme [CONTRIBUTING.md](CONTRIBUTING.md#building-the-rom-optional)):

| Arquivo | Comando |
|---|---|
| `work/extract/` (textos extraídos das ROMs) | `python3 work/tools/msgtool.py extract …` (veja CONTRIBUTING.md, passo 2) |
| Bancos da Pokédex `a027/0793-0797`, `0804-0813` | `python3 work/tools/ws.py init --narc a027` |
| `work/graphics/generated/`, `weather_en/`, `dex_type_list_en.png`, `naming_labels_en.png` | `python3 work/tools/gfx.py regenerate` (`build.py` executa) |
| `work/build/` (ROM traduzida e patch `.xdelta`) | `python3 work/tools/build.py` |
| `work/rom/preview_*.json` | `python3 work/tools/msgtool.py patch-preview <patch.delta> <out.nds> --report <out.json>` |

**Versionados embora gerados.** Precisam de uma ROM para serem gerados, e o CI ou as ferramentas dependem deles:

| Arquivo | Comando | Por que é versionado |
|---|---|---|
| `site/src/data/*.json` (dados do jogo no site) | `python3 work/tools/site/build.py --content` | o build do site no CI não tem ROM |
| `site/src/data/primo.json` | `python3 work/tools/primo_passwords.py --site` (precisa do build traduzido) | mesmo motivo |
| `work/save-editor/src/core/generated-reference.ts` | `(cd work/save-editor && npm run build) && node work/save-editor/scripts/generate-reference.mjs work/build/origin_hg_v4.0.3_ptbr_wip.nds` | o CI testa o editor de save |
| `work/save-editor/src/ui/generated-locale.ts` (nomes em português no editor de save) | `node work/save-editor/scripts/generate-locale.mjs` | o CI testa o editor de save |
| `work/docs/*.md` (documentação do jogo) | `python3 work/tools/docs/gen_docs.py` | referenciado no guia |
| `work/tools/font_widths.json` | `python3 work/tools/textmetrics.py build-widths <rom>` | `qa.py` lê em toda verificação |
| `work/translate/bank_maps.json` | `python3 work/translate/scripts/build_bank_maps.py` (também precisa de `work/translate/ref/hgss_map_constants.json`) | usado pelas ferramentas e tradutores |
| `work/glossary/*.json` | editado manualmente | usado pelo `qa.py` e demais ferramentas |

Os bancos de tradução (`work/translate/locales/pt-br/banks/` e `work/translate/banks/`) guardam a tradução em si, portanto são arquivos-fonte, não saída gerada. O mesmo vale para `site/src/data/locale/pt-br.json`, com os nomes e as frases em português que o site mostra por cima dos dados exportados.

## Créditos

- **起源心金 (Origin HeartGold):** hack original por [雁南飞TB](https://space.bilibili.com/1461403176) (Yannanfei TB). Versão v4.0.x por [Alex](https://youhua.baidu.com/home/main?lp=home_follow_main&un=chendelpiero), construída sobre a [hg-engine](https://github.com/BluRosie/hg-engine), com agradecimentos especiais de Alex a 耿耿耿耿鬼酱, 叶师傅 e 呱呱. Canais oficiais: grupo QQ 1055021987 e o [起源心金 Tieba](https://tieba.baidu.com/f?kw=%E8%B5%B7%E6%BA%90%E5%BF%83%E9%87%91).
- **Tradução base para o inglês:** [Equipe Origin HeartGold English](https://github.com/originheartgold/origin-heart-gold-EN-translation), cujo trabalho de extração, ferramentas, patches de correção, guia e site serve de base para este projeto em português brasileiro.
- **hg-engine** e seus colaboradores: engine e ícones/letras utilizados no projeto. Veja [os créditos deles](https://github.com/BluRosie/hg-engine/blob/main/CREDITS.md).
- **u/Shake69:** tradução parcial da v3 em inglês, reutilizada como referência base no projeto original com permissão.
- **u/riap0526:** empacotamento dos patches chineses e documentação original.
- **IA avançada de treinadores:** adaptada da tradução espanhola de luisvent.
- **Xzonn:** tabela de caracteres chineses da Gen 4.
- **[pret/pokeheartgold](https://github.com/pret/pokeheartgold)**, **[ndspy](https://github.com/RoadrunnerWMC/ndspy)** e **[PokéAPI](https://pokeapi.co/)**.

Notas completas de fontes e créditos: [work/notes/credits_and_sources.md](work/notes/credits_and_sources.md) e [work/graphics/CREDITS.md](work/graphics/CREDITS.md).

## Licença

Este é um projeto gratuito e não comercial feito por fãs, sem vínculo ou endosso da Nintendo, Creatures Inc., GAME FREAK inc. ou The Pokémon Company. Pokémon e todos os nomes, textos e gráficos relacionados pertencem a essas empresas. A hack chinesa pertence aos seus autores. Este repositório não contém ROMs.

- **Ferramentas e scripts** (`work/tools/`, `work/translate/scripts/`, `work/glossary/*.py`): [Apache 2.0](LICENSE).
- **Trabalho de tradução dentro do jogo e dados de tradução:** [CC0 1.0](LICENSE-CONTENT), no limite dos direitos próprios do projeto.
- **Texto do guia e do site** (`guide/`, páginas escritas manualmente em `site/src` e PDF do guia): sujeitos aos termos originais do projeto base ([LICENSE-GUIDE](LICENSE-GUIDE)). Links e citações curtas com referência são bem-vindos. Dados factuais do jogo em si não são reivindicados.
- **`work/tools/melonds_shim/`**: [GPL-3.0-or-later](work/tools/melonds_shim/LICENSE.md), por vincular ao [melonDS](https://github.com/melonDS-emu/melonDS) (GPLv3). `work/tools/melonds.py` permanece Apache 2.0.
- **`work/tools/charmaps/charmap_zh_xzonn_gen4.tsv`:** [GPL-3.0](work/tools/charmaps/LICENSE-GPL-3.0.txt), de [Xzonn/PokemonChineseTranslationRevise](https://github.com/Xzonn/PokemonChineseTranslationRevise).
- **Fora dessas licenças:** textos e gráficos oficiais da Nintendo, texto chinês da hack, linhas v3 de u/Shake69, gráficos em `work/graphics/` derivados da ROM americana ou da hg-engine (incluindo os assets em `work/graphics/vendor/`, estritamente gratuitos e não comerciais, com crédito) e o `xdelta-wasm` incluído em `site/public/vendor/xdelta-wasm/` (Apache-2.0; runtime Emscripten sob MIT). Cada item mantém os termos do respectivo titular.

Distribuições devem permanecer gratuitas: sem paywalls e sem links de doação, conforme exigido pela hg-engine.
