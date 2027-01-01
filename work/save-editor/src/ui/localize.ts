import type { BundledOriginData } from '../core/bundled-data.js';
import { getAbility } from '../core/species-info.js';
import { localeCatalogue } from './generated-locale.js';

type Named = { readonly id: number; readonly name?: string | undefined };

const rename = <T extends Named>(names: Record<number, string>) => (record: T): T =>
  names[record.id] && record.name ? Object.freeze({...record, name: names[record.id]}) : record;

/** Same data with the item and move names the Portuguese game shows. Species keep their names. */
export function localizeOriginData(data: BundledOriginData): BundledOriginData {
  const item = rename<BundledOriginData['inventory']['items'][number]>(localeCatalogue.items);
  const move = rename<BundledOriginData['catalog']['moves'][number]>(localeCatalogue.moves);
  const moves = Object.freeze(data.catalog.moves.map(move));
  const moveById = new Map(moves.map(record => [record.id, record]));
  const items = Object.freeze(data.inventory.items.map(item));
  const itemById = new Map(items.map(record => [record.id, record]));
  return Object.freeze({
    ...data,
    catalog: Object.freeze({...data.catalog, moves, getMove: (id: number) => moveById.get(id) ?? data.catalog.getMove(id)}),
    inventory: Object.freeze({...data.inventory, items, getItem: (id: number) => itemById.get(id)}),
  });
}

export function localizedAbility(id: number) {
  const ability = getAbility(id), translated = localeCatalogue.abilities[id];
  return ability && translated ? {...ability, name: translated[0]!, description: translated[1] || ability.description} : ability;
}
