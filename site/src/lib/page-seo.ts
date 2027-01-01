// Unique search titles and descriptions for the generated reference pages (W-014, W-015).
// The page part only: the route middleware adds " · Origin HeartGold PT-BR".
import { species, items, moves, abilities, trainers, areas, moveLearners, abilityHolders, typeLabel, catLabel, pocketLabel, areaLabel, type Species, type Item, type Move, type Ability, type Area, type Trainer } from './data';
import { playerMoveDescription, playerAbilityDescription, playerItemDescription, firstSentence } from './reference-format.mjs';
import { trainerProfileById } from './trainer-profiles';
import { teamLevelRange, inactiveEncounter } from './trainer-encounters.mjs';
import { clampDescription } from './site-meta';

export interface PageSeo { title: string; description: string; canonical?: string }

const count = (names: string[]) => names.reduce((m, n) => m.set(n, (m.get(n) ?? 0) + 1), new Map<string, number>());
const speciesNames = count(species.map((s) => s.name));
const itemNames = count(items.map((i) => i.name));
const moveNames = count(moves.map((m) => m.name));
const abilityNames = count(abilities.map((a) => a.name));
const dex = (s: Species) => String(s.baseSpeciesId).padStart(4, '0');
const list = (xs: string[]) => xs.length <= 1 ? xs.join('') : `${xs.slice(0, -1).join(', ')} e ${xs[xs.length - 1]}`;

export function pokemonSeo(s: Species): PageSeo {
	const title = (speciesNames.get(s.name) ?? 0) > 1 ? `${s.name} (#${dex(s)}, forma ${s.formId})` : `${s.name} (#${dex(s)})`;
	const bst = s.stats.reduce((a, b) => a + b, 0);
	const places = new Set(s.wildEncounters.map((w) => w.area)).size;
	const where = s.unavailableReason ? 'Indisponível no jogo normal.'
		: places ? `Encontrado em ${places} ${places === 1 ? 'local' : 'locais'}.`
		: s.acquisitions.length ? 'Presente, troca ou encontro único.' : '';
	const abil = [...new Set([...s.abilities, ...(s.hidden ? [s.hidden] : [])])];
	const typesText = s.types.map(typeLabel).join('/');
	const description = clampDescription(`${s.name} (#${dex(s)}${(speciesNames.get(s.name) ?? 0) > 1 ? `, forma ${s.formId}` : ''}) em Pokémon Origin HeartGold: tipo ${typesText}, ${abil.length === 1 ? 'habilidade' : 'habilidades'} ${abil.join(', ')}, total de atributos base ${bst}. ${where} Golpes e evoluções.`);
	return { title, description };
}

const sourceKind: Record<string, string> = {
	'item ball': 'itens no chão', hidden: 'itens ocultos', gift: 'presentes', prize: 'prêmios', 'bought/exchanged': 'trocas', shop: 'lojas',
	automatic: 'automático', 'savings reward': 'recompensas de economia', 'minigame prize': 'prêmios de minijogo', 'held by wild Pokémon': 'Pokémon selvagens',
	Pickup: 'Pickup', tree: 'árvores', stolen: 'roubo em batalha',
};
const sameName = (pool: Map<string, number>, name: string) => (pool.get(name) ?? 0) > 0;
const nth = <T extends { id: number; name: string }>(pool: T[], x: T) => pool.filter((p) => p.name === x.name).sort((a, b) => a.id - b.id).indexOf(x) + 1;

export function itemSeo(i: Item): PageSeo {
	let title = i.name;
	if ((itemNames.get(i.name) ?? 0) > 1) title += ` (variante ${nth(items, i)})`;
	else if (sameName(moveNames, i.name) || sameName(abilityNames, i.name)) title += ' (item)';
	const kinds = [...new Set(i.sources.map((s) => sourceKind[s.kind] ?? s.kind))];
	if (i.wildHeld?.length && !kinds.includes('Pokémon selvagens')) kinds.push('Pokémon selvagens');
	const where = i.unavailableReason ? 'Indisponível no jogo normal.'
		: kinds.length ? `Onde conseguir: ${list(kinds)}.` : 'Sem fonte conhecida no jogo normal.';
	const price = (itemNames.get(i.name) ?? 0) > 1 && i.price ? ` Preço de venda $${Math.floor(i.price / 2).toLocaleString('pt-BR')}.` : '';
	const effect = firstSentence(playerItemDescription(i));
	return { title, description: clampDescription(`${i.name} em Origin HeartGold (bolso ${pocketLabel(i.pocket)}). ${where}${price} ${effect}`) };
}

export function moveSeo(m: Move): PageSeo {
	let title = m.name;
	if ((moveNames.get(m.name) ?? 0) > 1) title += ` (variante ${nth(moves, m)})`;
	else if (sameName(itemNames, m.name) || sameName(abilityNames, m.name) || trainerLabels.has(m.name)) title += ' (golpe)';
	const stats = [m.power !== '—' && `poder ${m.power}`, m.acc !== '—' && `precisão ${m.acc}${/^\d+$/.test(m.acc) ? '%' : ''}`, `PP ${m.pp}`].filter(Boolean).join(', ');
	const learners = moveLearners.get(m.id)?.length ?? 0;
	const effect = firstSentence(playerMoveDescription(m) || '');
	return { title, description: clampDescription(`${m.name}, golpe ${catLabel(m.cat).toLowerCase()} do tipo ${typeLabel(m.type)} em Origin HeartGold: ${stats}. ${learners} Pokémon podem aprender. ${effect}`) };
}

export function abilitySeo(a: Ability): PageSeo {
	let title = a.name;
	if ((abilityNames.get(a.name) ?? 0) > 1) {
		const mask = a.description?.text.match(/Its (.+?) shines/)?.[1];
		title += mask ? ` (${mask})` : ` (variante ${nth(abilities, a)})`;
	} else if (sameName(moveNames, a.name) || sameName(itemNames, a.name)) title += ' (habilidade)';
	const holders = abilityHolders.get(a.id)?.length ?? 0;
	const effect = firstSentence(playerAbilityDescription(a) || 'Nenhuma descrição de efeito disponível.');
	return { title, description: clampDescription(`${title.includes('(') ? title : `${a.name} (habilidade)`} em Origin HeartGold: ${effect} ${holders ? `${holders} Pokémon podem ter.` : 'Nenhum Pokémon possui.'}`) };
}

export function locationSeo(a: Area): PageSeo {
	const name = areaLabel(a.name);
	const wild = new Set(a.encounters.flatMap((e) => e.sections.flatMap((s) => s.rows.map((r) => r.id)))).size;
	const parts = [
		wild && `${wild} Pokémon selvagens`, a.trainers.length && `${a.trainers.length} ${a.trainers.length === 1 ? 'treinador' : 'treinadores'}`,
		(a.items.length + a.gifts.length) && `${a.items.length + a.gifts.length} itens`, a.shops.length && 'lojas',
	].filter(Boolean) as string[];
	const what = parts.length ? list(parts) : 'missões e eventos';
	return { title: name, description: clampDescription(`${name} em Origin HeartGold: ${what}, com as missões que acontecem no local.`) };
}

const trainerSeoById = new Map<number, PageSeo>();
const trainerLabels = new Set<string>();
{
	const placeOf = (t: Trainer) => t.places.find((p) => p.map && !inactiveEncounter(p))?.map ?? t.places.find((p) => p.map)?.map ?? null;
	const lead = (t: Trainer) => t.team[0]?.name;
	const singles = new Map<string, Trainer[]>();
	for (const t of trainers) {
		const profile = trainerProfileById.get(t.id)!;
		trainerLabels.add(profile.label);
		if (profile.teams.length === 1) singles.set(profile.label, [...(singles.get(profile.label) ?? []), t]);
	}
	const profileLabels = count([...new Set(trainers.map((t) => trainerProfileById.get(t.id)!))].map((p) => p.label));
	const shortPlace = (t: Trainer) => placeOf(t)?.replace(/ \(.*\)$/, '') ?? null;
	const steps: ((t: Trainer) => string | null)[] = [shortPlace, (t) => lead(t) ? `com ${lead(t)}` : null, (t) => teamLevelRange(t), (t) => `registro ${t.id}`];
	const titles = new Map<number, string>();
	for (const [label, group] of singles) {
		const clash = group.length > 1 || (profileLabels.get(label) ?? 0) > 1 || moveNames.has(label) || itemNames.has(label);
		let names = new Map(group.map((t) => [t.id, label]));
		if (clash) {
			let si = 0;
			const extra = new Map<number, string[]>(group.map((t) => [t.id, []]));
			const render = () => new Map(group.map((t) => [t.id, extra.get(t.id)!.length ? `${label}, ${extra.get(t.id)!.join(', ')}` : `${label} (treinador)`]));
			names = render();
			while (si < steps.length && (group.length === 1 ? false : new Set(names.values()).size < group.length || si === 0)) {
				const dupes = count([...names.values()]);
				for (const t of group) {
					if (si > 0 && (dupes.get(names.get(t.id)!) ?? 0) < 2) continue;
					const v = steps[si](t);
					if (v) extra.get(t.id)!.push(v);
				}
				names = render();
				si++;
			}
			if (group.length === 1 && shortPlace(group[0])) names = new Map([[group[0].id, `${label}, ${shortPlace(group[0])}`]]);
		}
		for (const [id, n] of names) titles.set(id, n);
	}
	for (const t of trainers) {
		const profile = trainerProfileById.get(t.id)!;
		const place = placeOf(t);
		const teams = profile.teams.length;
		const title = titles.get(t.id) ?? ((profileLabels.get(profile.label) ?? 0) > 1 || moveNames.has(profile.label) || itemNames.has(profile.label) ? `${profile.label} (treinador)` : profile.label);
		const first = teamLevelRange(profile.teams[0]), last = teamLevelRange(profile.teams[teams - 1]);
		const description = teams === 1
			? (title !== profile.label && !title.endsWith('(treinador)')
				? `${title}: treinador em Origin HeartGold com ${t.team.length} Pokémon (${teamLevelRange(t)})${lead(t) ? ` liderado por ${lead(t)}` : ''}. Equipe completa com golpes, habilidades e itens segurados${place && !title.includes(place.replace(/ \(.*\)$/, '')) ? `, enfrentado em ${place}` : ''}.`
				: `${profile.label} em Origin HeartGold${place ? `, enfrentado em ${place}` : ''}: ${t.team.length} Pokémon (${teamLevelRange(t)})${lead(t) ? ` liderado por ${lead(t)}` : ''}, com golpes, habilidades e itens segurados.`)
			: `${profile.label} em Origin HeartGold: todas as ${teams} equipes, ${first === last ? `todas no ${first}` : `de ${first} a ${last}`}, com locais de batalha, revanches e aparições como parceiro.`;
		trainerSeoById.set(t.id, { title, description: clampDescription(description), canonical: profile.id === t.id ? undefined : `/trainers/records/${profile.id}/` });
	}
}
export const trainerSeo = (t: Trainer) => trainerSeoById.get(t.id)!;
