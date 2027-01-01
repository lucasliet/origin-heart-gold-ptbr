/** Brazilian Portuguese view of the generated game data: src/data/*.json stays as exported (English),
 * and src/data/locale/pt-br.json maps its names, places and phrases to the wording of the PT-BR patch. */
const FIELDS = {
  areas: {
    place: ['name', 'maps.name', 'encounters.label', 'headbutt.label', 'items.map', 'shops.room', 'statics.place'],
    text: ['encounters.sections.title', 'encNotes', 'safari.title', 'contest.note', 'contest.sets.title', 'headbutt.sections.title', 'items.near', 'gifts.pay', 'trades.label', 'trades.nickname', 'trades.conditions', 'statics.conditions'],
    species: ['encounters.sections.rows.name', 'safari.rows.name', 'contest.sets.rows.name', 'headbutt.sections.rows.name', 'trades.getName', 'trades.giveName', 'statics.name'],
    item: ['items.name', 'gifts.name', 'shops.stock.name'],
  },
  items: {
    item: ['name'],
    place: ['sources.place', 'neededBy.place', 'tutorUses.places.place', 'wildHeld.locations.place'],
    text: ['sources.pay', 'sources.near', 'sources.note', 'note', 'unavailableReason', 'evolutionUses.how', 'evolutionUses.blocked', 'tutorUses.cost', 'wildHeld.locations.method', 'legacyUseNotes.note', 'authorNotes.effectNote', 'authorNotes.changeNote', 'referenceNotes.effectNote', 'referenceNotes.changeNote', 'referenceNotes.useNote'],
  },
  species: {
    species: ['name', 'evoFrom.name', 'evoTo.name'],
    ability: ['abilities', 'hidden'],
    item: ['held'],
    text: ['eggGroups', 'growth', 'gender', 'evoFrom.how', 'evoFrom.blocked', 'evoFrom.original', 'evoTo.how', 'evoTo.blocked', 'evoTo.original', 'battleOnly', 'note', 'tmNote', 'unavailableReason', 'wildNotes', 'wildEncounters.method', 'wildSources.method', 'foundIn.methods', 'acquisitions.conditions', 'otherSources'],
    place: ['wildEncounters.place', 'wildSources.place', 'acquisitions.place'],
  },
  moves: {
    move: ['name'],
    text: ['authorNotes.effectNote', 'authorNotes.locationNote'],
    place: ['authorNotes.acquisitionComparison.configuredShops.place'],
  },
  abilities: {
    ability: ['name'],
    text: ['authorNotes.effectNote'],
  },
  tms: {
    text: ['authorNotes.effectNote', 'authorNotes.locationNote'],
    place: ['authorNotes.acquisitionComparison.configuredShops.place'],
  },
  tutors: {
    move: ['moveName'],
    text: ['cost', 'authorNotes.locationNote', 'authorNotes.costNote', 'authorNotes.note'],
    place: ['places.place'],
  },
  trainers: {
    item: ['items', 'team.item'],
    species: ['team.name'],
    ability: ['team.ability'],
    move: ['team.moves'],
    place: ['places.map'],
    text: ['places.how', 'places.conds', 'group', 'note'],
  },
  trainer_guide: {
    text: ['title', 'description', 'entries.note', 'entries.title'],
  },
  meta: {
    text: ['encExplainer', 'rateNames.walk', 'rateNames.surf', 'rateNames.rock', 'rateNames.old', 'rateNames.good', 'rateNames.super'],
  },
};

const translateAt = (value, path, map) => {
  if (Array.isArray(value)) return value.map(entry => translateAt(entry, path, map));
  if (!path.length) return typeof value === 'string' ? map[value] ?? value : value;
  if (value == null || typeof value !== 'object' || !(path[0] in value)) return value;
  return { ...value, [path[0]]: translateAt(value[path[0]], path.slice(1), map) };
};

const withDescription = (record, text) => text == null ? record : {
  ...record,
  ...(record.description && { description: { ...record.description, text } }),
  ...(record.effectText && { effectText: { ...record.effectText, text } }),
};

export const machineLabel = label => label.replace(/^TM(?=\d)/, 'MT').replace(/^HM(?=\d)/, 'MO');

const RECORDS = {
  items: (item, { descriptions, gameSpelling }) => withDescription({ ...item, game: gameSpelling.items[item.id] ?? null }, descriptions.items[item.id]),
  moves: (move, { descriptions, gameSpelling }) => withDescription({ ...move, tm: move.tm.map(machineLabel), game: gameSpelling.moves[move.id] ?? null }, descriptions.moves[move.id]),
  abilities: (ability, { descriptions }) => withDescription(ability, descriptions.abilities[ability.id]),
  species: mon => ({ ...mon, tms: Array.isArray(mon.tms) ? mon.tms.map(([label, move]) => [machineLabel(label), move]) : mon.tms }),
  tutors: tutor => ({ ...tutor, game: null }),
  tms: tm => ({ ...tm, label: machineLabel(tm.label) }),
  trainers: (trainer, { trainers }) => {
    const [cls, name] = trainers[trainer.id] ?? [trainer.cls, trainer.name];
    return { ...trainer, cls, name };
  },
};

const NAMED = new Set(['items', 'moves', 'abilities', 'species', 'areas']);

/** `english` keeps the exported name, so pages can show it and searches still match it. */
export function localizeData(file, data, locale) {
  const translated = Object.entries(FIELDS[file]).reduce((result, [kind, paths]) =>
    paths.reduce((current, path) => translateAt(current, path.split('.'), locale.maps[kind]), result), data);
  if (!Array.isArray(data)) return translated;
  const finish = RECORDS[file] ?? (record => record);
  return translated.map((record, index) => finish(
    NAMED.has(file) ? { ...record, english: data[index].name === record.name ? null : data[index].name } : record, locale));
}
