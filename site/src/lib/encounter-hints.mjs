import { encounterMethodText } from './player-terms.mjs';
import { escapeHtml, formatTimeHints } from './time-hints.mjs';

/** Explanations of existing encounter categories; the row retains its exact conditions. */
export const ENCOUNTER_HINTS = {
  land: { label: 'Grama / caverna', description: 'Encontros terrestres na grama ou em cavernas, conforme o local. Siga o horário e as condições listadas nesta linha.' },
  grass: { label: 'Grama', description: 'Ande pela grama alta na área listada. Siga eventuais condições de horário ou especiais exibidas.' },
  cave: { label: 'Caverna', description: 'Encontros caminhando dentro da caverna listada. Siga eventuais condições de horário ou especiais exibidas.' },
  surf: { label: 'Surfando', description: 'Encontre Pokémon na água usando Surf na área listada.' },
  oldrod: { label: 'Old Rod', description: 'Pesque com a Old Rod. Cada vara tem sua própria tabela de encontros; a chance exibida é a fatia da espécie nos encontros, não a chance de fisgar.' },
  goodrod: { label: 'Good Rod', description: 'Pesque com a Good Rod. Cada vara tem sua própria tabela de encontros; a chance exibida é a fatia da espécie nos encontros, não a chance de fisgar.' },
  superrod: { label: 'Super Rod', description: 'Pesque com a Super Rod. Cada vara tem sua própria tabela de encontros; a chance exibida é a fatia da espécie nos encontros, não a chance de fisgar.' },
  headbutt: { label: 'Headbutt', description: 'Use Headbutt no tipo de árvore listado. Árvores comuns e raras dependem do seu ID de Treinador; árvores especiais usam uma tabela separada.' },
  rock: { label: 'Rock Smash', description: 'Use Rock Smash em pedras quebráveis nesta área. A chance exibida se aplica quando ocorre um encontro de Pokémon.' },
  radio: { label: 'Encontros de rádio', description: 'Sintonize o rádio na estação listada nesta linha. Esses encontros substituem os slots indicados na grama; os demais não mudam.' },
  swarm: { label: 'Swarm', description: 'Exige as condições de swarm listadas. As taxas exibidas cobrem os slots substituídos; os demais não mudam.' },
  safari: { label: 'Safari Zone', description: 'Selecione a área do Safari listada. Os Pokémon disponíveis podem depender de blocos posicionados e da evolução deles; não há taxa fixa estabelecida.' },
  contest: { label: 'Bug-Catching Contest', description: 'Participe do concurso sob as condições de dia da semana e National Pokédex exibidas. Os valores são pesos internos, não porcentagens.' },
  calendar: { label: 'Encontro de calendário', description: 'Exige a data e o horário exibidos, usando o relógio do jogo. Esses encontros substituem um slot de grama/caverna nessa data.' },
};
const shapes = {
  grass: '<path d="M4 20h16M7 20C7 14 5 10 3 8c5 1 8 5 9 12 0-8 3-14 8-17-2 6-3 12-3 17M12 15C10 9 9 6 7 4"/>',
  cave: '<path d="m2 20 4-12 6-5 6 5 4 12H2Zm6 0v-5a4 4 0 0 1 8 0v5M8 7l2 3m6-3-2 3"/>',
  surf: '<path d="M2 8c3 3 4-3 7 0s4-3 7 0 4-3 6 0M2 14c3 3 4-3 7 0s4-3 7 0 4-3 6 0M2 20c3 3 4-3 7 0s4-3 7 0 4-3 6 0"/>',
  rod: '<path d="M4 21 15 3h4v12a5 5 0 0 1-10 0v-2l3 3M7 16l3 2M15 3l-1 9"/>',
  headbutt: '<path d="M10 21v-5H6a4 4 0 0 1-2-7 5 5 0 0 1 4-6 5 5 0 0 1 8 0 5 5 0 0 1 4 6 4 4 0 0 1-2 7h-4v5M8 21h8"/>',
  rock: '<path d="m3 19 2-10 6-6 9 5 2 11H3ZM11 3l-1 6 5 3-3 7M2 4l2 2m16-3-2 2"/>',
  radio: '<rect x="3" y="8" width="18" height="13" rx="2"/><path d="m5 8 13-5M14 12h4m-4 4h4"/><circle cx="8" cy="14" r="2"/>',
  swarm: '<rect x="8" y="7" width="8" height="14" rx="4"/><path d="M9 3l2 4m4-4-2 4M4 9l4 2m12-2-4 2M3 15h5m8 0h5M5 21l3-3m11 3-3-3M12 11v10"/>',
  safari: '<path d="m3 11 3-8h3v10m12-2-3-8h-3v10M9 12h6M9 7h6"/><circle cx="6" cy="16" r="4"/><circle cx="18" cy="16" r="4"/>',
  contest: '<circle cx="12" cy="9" r="6"/><path d="m8 14-2 8 6-3 6 3-2-8m-7-5 2 2 4-4"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 11h18m-14 4h2m6 0h2m-10 3h2"/>',
};
shapes.land = '<path d="m8 20 3-11 5-5 5 16H8Zm5 0v-5a2 2 0 0 1 4 0v5M2 20h7M5 20c0-5-1-8-3-10m3 7 3-5"/>';
export function encounterIcon(key) {
  return `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${shapes[key] ?? shapes.rod}</svg>`;
}
const terms = {
  'grass/cave': 'land', 'grama / caverna': 'land', 'grama/caverna': 'land',
  grass: 'grass', grama: 'grass',
  cave: 'cave', caverna: 'cave',
  surfing: 'surf', surfando: 'surf',
  'old rod': 'oldrod', 'good rod': 'goodrod', 'super rod': 'superrod',
  headbutt: 'headbutt', 'headbutt em árvores': 'headbutt',
  'rock smash': 'rock',
  radio: 'radio', 'rádio': 'radio', 'encontros de rádio': 'radio',
  swarm: 'swarm',
  'safari zone': 'safari',
  'bug-catching contest': 'contest',
  'calendar encounter': 'calendar', 'encontro de calendário': 'calendar',
};
/** Only method fields: never annotate Pokémon, item or move names in ordinary prose. */
export function formatEncounterHints(value) {
  const text = encounterMethodText(value);
  const pattern = /(?<![\p{L}\p{N}])(grass\/cave|grama\s*\/\s*caverna|grama|grass|caverna|cave|surfando|surfing|old rod|good rod|super rod|headbutt em árvores|headbutt|rock smash|encontros de rádio|rádio|radio|swarm|safari zone|bug-catching contest|encontro de calendário|calendar encounter)(?![\p{L}\p{N}])/giu;
  let result = '', offset = 0;
  for (const match of text.matchAll(pattern)) {
    const key = terms[match[0].toLowerCase().replace(/\s+/g, ' ')], hint = ENCOUNTER_HINTS[key];
    result += formatTimeHints(text.slice(offset, match.index));
    result += `<button type="button" class="ohg-hint ohg-method ohg-method-${key}" data-encounter-hint="${key}" title="${escapeHtml(hint.description)}">${encounterIcon(key)}<span>${escapeHtml(hint.label)}</span></button>`;
    offset = match.index + match[0].length;
  }
  return result + formatTimeHints(text.slice(offset));
}
