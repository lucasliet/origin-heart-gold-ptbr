/** Portuguese wording for the closed set of English phrases stored in the generated data. */
export const TYPE_PT = {
  Normal: 'Normal', Fighting: 'Lutador', Flying: 'Voador', Poison: 'Veneno', Ground: 'Terra', Rock: 'Pedra',
  Bug: 'Inseto', Ghost: 'Fantasma', Steel: 'Aço', Fire: 'Fogo', Water: 'Água', Grass: 'Planta',
  Electric: 'Elétrico', Psychic: 'Psíquico', Ice: 'Gelo', Dragon: 'Dragão', Dark: 'Sombrio', Fairy: 'Fada',
};
export const TARGET_PT = { 'Selected target': 'alvo escolhido', 'All opponents': 'todos os oponentes', User: 'usuário' };
export const CATEGORY_PT = { Physical: 'Físico', Special: 'Especial', Status: 'Status' };
const MONTH_PT = { June: 'junho', July: 'julho', August: 'agosto', October: 'outubro' };
const STAT_PT = { Attack: 'Ataque', Defense: 'Defesa', Speed: 'Velocidade', 'Sp. Atk': 'Atq. Esp.', 'Sp. Def': 'Def. Esp.' };
const GENDER_PT = { male: 'macho', female: 'fêmea' };
const COMPARISON_PT = { higher: 'maior que a', lower: 'menor que a', equal: 'igual à' };

const applyRules = (text, rules) => rules.reduce((result, [pattern, replacement]) => result.replace(pattern, replacement), String(text ?? ''));

const EVOLUTION_RULES = [
  [/^the item it needs, (.+), can't be obtained$/, 'o item necessário, $1, não pode ser obtido'],
  [/^level up near a Moss Rock$/, 'subir de nível perto de uma Moss Rock'],
  [/^level up in a special magnetic field$/, 'subir de nível em um campo magnético especial'],
  [/^land (\d+) critical hits in one battle$/, 'acertar $1 golpes críticos na mesma batalha'],
  [/^lose (\d+ )?HP without fainting, then pass under a stone arch$/, 'perder $1PS sem desmaiar e passar sob um arco de pedra'],
  [/^a scroll from the Tower of Two Fists$/, 'um pergaminho da Tower of Two Fists'],
  [/^lose (\d+ )?HP to recoil damage$/, 'perder $1PS com dano de recuo'],
  [/^walk with it$/, 'andar com ele'],
  [/^collect Gimmighoul Coins$/, 'juntar Gimmighoul Coins'],
  [/ in a Union Circle$/, ' em um Union Circle'],
  [/ with a Dark-type Pokémon in the party$/, ' com um Pokémon do tipo Sombrio na equipe'],
  [/^with \{\} in the party$/, 'com {} na equipe'],
  [/^with high friendship \((\d+) or more\)/, 'com amizade alta ($1 ou mais)'],
  [/^with friendship (\d+) or more/, 'com amizade $1 ou mais'],
  [/^with Attack (higher|lower|equal) (?:than|to) Defense$/, (_, comparison) => `com Ataque ${COMPARISON_PT[comparison]} Defesa`],
  [/^with a spare party slot and a Poké Ball in the Bag$/, 'com um espaço livre na equipe e uma Pokébola na Mochila'],
  [/^for about half of them \(fixed for each Pokémon\)$/, 'em cerca de metade dos casos (fixo para cada Pokémon)'],
  [/^(male|female) only$/, (_, gender) => `só ${GENDER_PT[gender]}`],
  [/^while it rains$/, 'enquanto chove'],
  [/^by trade$/, 'por troca'],
  [/^level up (holding|knowing)\b/, (_, verb) => `subir de nível ${verb === 'holding' ? 'segurando' : 'conhecendo'}`],
  [/^trade holding\b/, 'trocar segurando'],
  [/^use\b/, 'usar'],
  [/ \((male|female)\)$/, (_, gender) => ` (${GENDER_PT[gender]})`],
  [/ \((day|night)\)$/, (_, period) => ` (${period === 'day' ? 'dia' : 'noite'})`],
  [/^holding\b/, 'segurando'],
  [/^knowing a Fairy-type move\b/, 'conhecendo um golpe do tipo Fada'],
  [/^knowing\b/, 'conhecendo'],
  [/^using\b/, 'usando'],
  [/^at night \(([\d:]+)–([\d:]+)\)$/, 'à noite ($1 a $2)'],
  [/^during the day \(([\d:]+)–([\d:]+)\)$/, 'de dia ($1 a $2)'],
  [/^between ([\d:]+) and ([\d:]+)$/, 'entre $1 e $2'],
  [/\b(?:at )?Lv (\d+)/, (match, level) => `${match.startsWith('at') ? 'no ' : ''}Nv. ${level}`],
  [/, alongside the normal evolution$/, ', junto com a evolução normal'],
];

const METHOD_RULES = [
  [/^Safari Zone: (.+) area selected, /, 'Safari Zone: área $1 selecionada, '],
  [/^Calendar encounter: (\w+) (\d+), (.+) \(replaces the (\d+)% grass\/cave slot\)$/,
    (_, month, day, period, chance) => `Encontro de calendário: ${day} de ${MONTH_PT[month] ?? month}, ${period} (substitui o espaço de ${chance}% de grama/caverna)`],
  [/: Set (\d+): /, ': conjunto $1: '],
  [/\bTuesdays\b/, 'terças'],
  [/\bThursdays and Saturdays$/, 'quintas e sábados'],
  [/, with the National Pokédex$/, ', com a National Pokédex'],
  [/; object requirements vary$/, '; as exigências de objetos variam'],
  [/^Radio on (.+) \(replaces the (\d+)% grass slots\)$/, 'Rádio em $1 (substitui os espaços de $2% de grama)'],
  [/\bCommon trees$/, 'árvores comuns'],
  [/\bRare trees$/, 'árvores raras'],
  [/\bSpecial trees$/, 'árvores especiais'],
  [/\(form (\d+)\)$/, '(forma $1)'],
  [/\bmorning and day\b/, 'manhã e dia'],
  [/\bmorning and night\b/, 'manhã e noite'],
  [/\bday and night\b/, 'dia e noite'],
  [/\bany time\b/, 'qualquer horário'],
  [/\ball day\b/, 'o dia todo'],
  [/\bmorning\b/, 'manhã'],
  [/\bday\b/, 'dia'],
  [/\bnight\b/, 'noite'],
];

const MOVE_EFFECT_RULES = [
  [/^Adds a (\d+)% chance to make the target flinch\.$/, 'Ganha $1% de chance de fazer o alvo hesitar.'],
  [/^Adds a (\d+)% chance to confuse the target\.$/, 'Ganha $1% de chance de confundir o alvo.'],
  [/^Adds a (\d+)% chance to burn the target\.$/, 'Ganha $1% de chance de queimar o alvo.'],
  [/^Adds a (\d+)% chance to lower the target’s (Speed|Defense) by one stage\.$/,
    (_, chance, stat) => `Ganha ${chance}% de chance de reduzir a ${STAT_PT[stat]} do alvo em um estágio.`],
  [/^(Defense|Sp\. Def|Sp\. Atk) (boost|drop) chance: (.+)\.$/,
    (_, stat, change, values) => `Chance de ${change === 'boost' ? 'aumentar' : 'reduzir'} ${stat === 'Sp. Atk' ? 'o' : 'a'} ${STAT_PT[stat]}: ${values}.`],
  [/^Confusion chance: (.+)\.$/, 'Chance de confusão: $1.'],
  [/^Flinch chance: (.+)\.$/, 'Chance de hesitação: $1.'],
  [/^Raises the user’s Sp\. Atk and Speed by one stage instead of lowering the target’s accuracy\.$/,
    'Aumenta o Atq. Esp. e a Velocidade do usuário em um estágio, em vez de reduzir a precisão do alvo.'],
  [/^Raises the user’s Sp\. Atk and Speed by one stage instead of sacrificing the user to restore its replacement\.$/,
    'Aumenta o Atq. Esp. e a Velocidade do usuário em um estágio, em vez de sacrificar o usuário para restaurar o substituto.'],
  [/^Hits exactly (\d+) times instead of 2–5 times\.$/, 'Acerta exatamente $1 vezes, em vez de 2 a 5.'],
  [/^Now hits twice per use\.$/, 'Agora acerta duas vezes por uso.'],
  [/^Recharge turn removed\.$/, 'Não precisa mais recarregar.'],
  [/^The advertised critical-hit boost is not confirmed\.$/, 'O aumento de acerto crítico anunciado não está confirmado.'],
  [/^Adds HP recovery equal to half the damage dealt\.$/, 'Passa a recuperar PS equivalentes à metade do dano causado.'],
  [/^Attacks in one turn instead of spending the first turn bouncing up\.$/, 'Ataca em um turno, sem gastar o primeiro saltando.'],
  [/^No recoil when knocking out a wild Pokémon\.$/, 'Sem dano de recuo ao nocautear um Pokémon selvagem.'],
  [/^Adds a two-stage drop to the user’s Sp\. Atk\.$/, 'Passa a reduzir o Atq. Esp. do usuário em dois estágios.'],
];

const EVOLUTION_NOTE_RULES = [
  [/^Lycanroc[’']s form depends on when Rockruff evolves: Dusk Form at ([\d:]+)–([\d:]+), Midnight Form at ([\d:]+)–([\d:]+), otherwise Midday Form\.$/,
    'A forma de Lycanroc depende do horário em que Rockruff evolui: Forma Dusk das $1 às $2, Forma Midnight das $3 às $4 e Forma Midday nos demais horários.'],
  [/^The level check comes first: evolve it into (.+) before Lv (\d+), or it becomes (.+)\.$/,
    'A verificação de nível vem primeiro: evolua para $1 antes do Nv. $2, ou ele vira $3.'],
  [/^If it knows a Fairy-type move and has friendship (\d+) or more, it becomes Sylveon, not Espeon, Umbreon or Glaceon\.$/,
    'Se conhecer um golpe do tipo Fada e tiver amizade $1 ou mais, vira Sylveon, e não Espeon, Umbreon ou Glaceon.'],
  [/^With high friendship it becomes Espeon during the day even while holding Never-Melt Ice: evolve it into Glaceon before its friendship gets high\.$/,
    'Com amizade alta, vira Espeon de dia mesmo segurando Never-Melt Ice: evolua para Glaceon antes que a amizade fique alta.'],
  [/^Darumaka caught in Ice Path look like ordinary Darumaka but evolve into Darmanitan that remain in Zen Mode outside battle\.$/,
    'Os Darumaka capturados em Ice Path parecem comuns, mas evoluem para Darmanitan que ficam no Modo Zen fora de batalha.'],
  [/^Evolving Rockruff in the evening gives Dusk Form, at night Midnight Form, otherwise Midday Form\.$/,
    'Evoluir Rockruff ao entardecer resulta na Forma Dusk; à noite, na Forma Midnight; nos demais horários, na Forma Midday.'],
];

export const evolutionText = text => applyRules(text, EVOLUTION_RULES);
export const encounterMethodText = text => applyRules(text, METHOD_RULES);
export const moveEffectText = text => applyRules(text, MOVE_EFFECT_RULES);
export const evolutionNoteText = text => applyRules(text, EVOLUTION_NOTE_RULES);
