import { CATEGORY_PT, TARGET_PT, TYPE_PT, evolutionNoteText, moveEffectText } from './player-terms.mjs';

const STAT_PT = {
  Attack: 'Ataque',
  Defense: 'Defesa',
  Speed: 'Velocidade',
  'Sp. Atk': 'Atq. Esp.',
  'Sp. Def': 'Def. Esp.',
  Accuracy: 'Precisão',
  Evasion: 'Evasão',
  accuracy: 'Precisão',
  evasion: 'Evasão',
  'all stats': 'Todos os atributos',
};

const CHANCE_PT = { flinch: 'hesitação', burn: 'queimadura', paralysis: 'paralisia', poison: 'envenenamento', confusion: 'confusão', freezing: 'congelamento', sleep: 'sono' };

const FIELD_PT = {
  Type: 'Tipo',
  Category: 'Categoria',
  Power: 'Poder',
  Accuracy: 'Precisão',
  PP: 'PP',
  Priority: 'Prioridade',
  Target: 'Alvo',
};

/** Explicitly empty configured payment lists are free; absent data remains unknown. */
export function formatTutorCost(cost) {
  if (Array.isArray(cost)) return cost.length ? cost.join(', ') : 'Grátis';
  return cost == null ? 'Custo desconhecido' : String(cost);
}

/** Keep undecoded HP costs and disputed effects in source details, not as gameplay advice. */
export function playerMoveEffects(move) {
  if (move.conflicts.some(c => c.kind === 'unresolved-behavior')) return [];
  return move.effectSummary.flatMap(({text}) => {
    if (text.includes('HP loss/cost field')) return [];
    return [text.replace(/^Configured /, '')
      .replace(/^(\d+)% (?:chance of (\w+)|(flinch) chance)\.$/, (_, chance, effect, flinch) => `${chance}% de chance de ${CHANCE_PT[effect ?? flinch]}.`)
      .replace(/^hits: (.+)\.$/, 'Acerta $1 vezes.')
      .replace(/^critical-hit stage: \+(.+)\.$/, (_, stage) => `Taxa de acerto crítico: +${stage} ${Number(stage) === 1 ? 'estágio' : 'estágios'}.`)
      .replace(/^healing: /, 'PS restaurados: ')
      .replace(/^drain: /, 'PS drenados: ')
      .replace(/^recoil: /, 'Recuo: ')
      .replace(/^(.+) change: ([+-]\d+) stage\(s\)(?:, (\d+)% chance)?\.$/, (_, stat, stages, chance) => {
        const s = STAT_PT[stat] ?? stat;
        return `${s} ${stages} ${Math.abs(Number(stages)) === 1 ? 'estágio' : 'estágios'}${chance ? `; ${chance}% de chance` : ''}.`;
      })];
  });
}

/** Player wording of existing acquisition audits; originals remain in source panels. */
export function playerItemCaveat(id, text) {
  const specific = {
    15: 'Compre na Cidade de Saffron ou receba de presente na Rota 16. As Lojas Pokémon comuns não vendem.',
    32: 'Use as máquinas de venda listadas acima; as lojas da Cidade de Azalea não vendem Limonada.',
    86: 'Procure em itens ocultos ou no presente da Rota 9. A loja da Cidade de Azalea não vende.',
    155: 'Custa $100 na Cidade de New Bark, $80 na Cidade de Goldenrod ou $20 na Cidade de Viridian.',
    169: 'Obtido na troca de Cacos na Cidade de Fuchsia.', 170: 'Obtido na troca de Cacos na Cidade de Fuchsia.',
    171: 'Ganhe nos cartões de Raspadinha da Fronteira de Batalha.', 172: 'Obtido na troca de Cacos na Cidade de Fuchsia.',
    173: 'Obtido na troca de Cacos na Cidade de Fuchsia.', 174: 'Ganhe nos cartões de Raspadinha da Fronteira de Batalha.',
    201: 'Compre com o vendedor do S.S. Anne por $800.', 202: 'Compre com o vendedor do S.S. Anne por $800.',
    203: 'Roube do Pinsir do Recruta da Equipe Rocket no S.S. Anne usando Ladrão ou Cobiça. Seu Pokémon continua segurando a Fruta após a batalha.',
    204: 'Roube do Empoleon do Nadador♂ Ned na Rota 21 usando Ladrão ou Cobiça. Seu Pokémon continua segurando a Fruta após a batalha.',
    205: 'Nenhuma forma conhecida de obter na v4.', 206: 'Nenhuma forma conhecida de obter na v4.',
    209: 'Compre com o vendedor da Rota 9 por $1.500.', 210: 'Compre com o vendedor da Rota 9 por $1.500.',
    242: 'Compre na Cidade de Goldenrod ou receba de presente nos locais listados acima.',
    286: 'Nenhuma forma conhecida de obter na v4.',
    370: 'Receba como presente na casa da Rota 26.',
    373: 'Nenhuma forma conhecida de obter a MT46. Não conte com a missão do Meowth na Ilha Seis para isso.',
    429: 'A receita da Trilha de Gelo exige 10 unidades de Fruta Durin, 5 Doces Raros, Cinza Sagrada, Água Fresca e $10.000.',
    481: 'Vem do evento da Cidade de Olivine.',
  };
  if (specific[id]) return specific[id];
  if (text.startsWith('The author’s S rarity')) return 'Notas antigas de disponibilidade ignoram as lojas ou outras fontes listadas acima.';
  return text.replace(/Configured sources/g, 'Fontes').replace(/configured /g, '')
    .replace(/The audited v4 sources/g, 'As fontes da v4').replace(/the audited vendors/g, 'os vendedores')
    .replace(/the audited quest/g, 'a missão').replace(/ in the reachable scripts/g, '')
    .replace(/reachable v4/g, 'v4').replace(/reachable TM46/g, 'MT46').replace(/reachable /g, '')
    .replace(/, recorded separately under Sources/g, '').replace(/ \(D-\d+\)/g, '');
}

/** Presentation only: original descriptions, test limits and provenance stay in normalized data. */
export function playerMoveDescription(move) {
  const practical = {
    55: 'Dispara um jato de água no alvo. Não causa queimadura.',
    295: 'Ataca com um clarão de luz. Tem 30% de chance de reduzir a Def. Esp. do alvo em um estágio.',
    307: 'Lança uma explosão de chamas com 10% de chance de queimar o alvo. Ataca novamente no próximo turno sem precisar recarregar.',
    337: 'Corta o alvo com garras enormes e afiadas.',
    340: 'Ataca no mesmo turno, com 30% de chance de paralisar o alvo.',
    344: 'Avança contra o alvo carregado de eletricidade, com 10% de chance de paralisia. Sem dano de recuo ao nocautear um Pokémon selvagem.',
    461: 'Aumenta o Atq. Esp. e a Velocidade do usuário em um estágio. O usuário permanece em batalha sem desmaiar.',
  };
  return practical[move.id] ?? move.authorNotes.find(n => n.effectNote)?.effectNote ?? move.description?.text ?? '';
}

export function playerAbilityDescription(ability) {
  if (ability.id === 41) return ability.description?.text ?? '';
  return ability.authorNotes.find(n => n.effectNote)?.effectNote ?? ability.description?.text ?? '';
}

/** A single labeled baseline; missing previous values remain explicitly absent. */
export function playerMoveChanges(move) {
  const comparison = move.originalComparison;
  if (!comparison) return [];
  const names = {Type: TYPE_PT, Category: CATEGORY_PT, Target: TARGET_PT};
  const value = (field, text) => field === 'Accuracy' && text !== '—' ? `${text}%` : names[field]?.[text] ?? text;
  return [
    ...comparison.fields.map(({field, before, after}) => {
      const label = FIELD_PT[field] ?? field;
      return before == null
        ? `${label}: agora ${value(field, after)}.`
        : `${label}: ${value(field, before)} → ${value(field, after)}.`;
    }),
    ...comparison.effects.map(({text}) => moveEffectText(text)),
  ];
}

/** Access prose is usable only when the source identity and place agree. */
export function playerTutorAccess(tutor) {
  return [...new Set(tutor.authorNotes.filter(n => n.comparison?.identityMatches !== false && n.comparison?.locationAreas?.length && n.locationNote).map(n => n.locationNote))];
}

export function playerItemDescription(item) {
  return item.referenceNotes.find(n => n.effectNote)?.effectNote ?? item.effectText?.text ?? 'Nenhuma descrição de efeito disponível.';
}

export function playerNote(text) {
  if (!text) return '';
  if (text.startsWith('Every wild Unown') || text.startsWith('Unown selvagens sempre')) return 'Unown selvagens sempre aparecem na forma A, então as outras letras não podem ser capturadas normalmente.';
  if (text.startsWith("Lycanroc's form depends") || text.startsWith('A forma de Lycanroc')) return 'A forma de Lycanroc depende do horário em que Rockruff evolui: Forma Crepúsculo das 17:00 às 19:59, Forma Meia-Noite das 20:00 às 03:59, e Forma Meio-Dia nos demais horários.';
  return evolutionNoteText(text).replace(/ \(tested in an emulator[^)]*\)/gi, '')
    .replace(/; read from the game code; not tested in game/gi, '')
    .replace(/ Read from the game code; not tested in game\./gi, '')
    .replace(/ Tested in an emulator[^.]*\./gi, '');
}

/** The first sentence of a game text, for search descriptions. Abbreviations don't end a sentence. */
export function firstSentence(text) {
  return (text.match(/^.*?(?<!\b(?:Sp|Lv|Nv|Mt|Prof|Dr|Mr|Mrs|Ms|Lt|St|vs|approx|aprox|e\.g|i\.e|S\.S|Atq|Def|Vel|PS))[.!?](?=\s|$)/)?.[0] ?? text).trim();
}
