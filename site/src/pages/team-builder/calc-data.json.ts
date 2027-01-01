// Compact data for the damage calculator, fetched lazily by the Team Builder (see src/lib/calc/index.ts).
import species from '../../data/species.json';
import moves from '../../data/moves.json';
import abilities from '../../data/abilities.json';
import items from '../../data/items.json';
import trainers from '../../data/trainers.json';
import { formChanges } from '../../lib/verified-mechanics';
import { buildCalcData } from '../../lib/calc/data-projection.ts';
import * as localized from '../../lib/data';

// The engine matches the exported English names; the labels are what the calculator shows.
const labels = (records: { id: number; name: string; english?: string | null }[]) => records.filter(r => r.english).map(r => [r.id, r.name]);
const body = JSON.stringify({
  ...buildCalcData({ species, moves, abilities, items, trainers, formChanges }),
  labels: { species: labels(localized.species), moves: labels(localized.moves), abilities: labels(localized.abilities), items: labels(localized.items) },
});

export function GET() {
  return new Response(body, { headers: { 'Content-Type': 'application/json' } });
}
