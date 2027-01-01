/**
 * The damage calculator (internally "battle check": ids, file names and the #battle= link keep that name):
 * your team, opponent picker, team overview grid and matchup view on top of the damage engine in ./calc. Used
 * by the Team Builder's calculator view and by the /damage-calc/ page. This module, the engine and both data
 * files load only when the calculator opens (see setupTeamBuilder), so the planner's first load is unchanged.
 */
import { loadCalc, mirrorField, NO_KO_TEXT } from './calc/index.ts';
import { trainerMon, LATER } from './battle-check-data.mjs';
import { trainerProfilePath } from './trainer-encounters.mjs';
import {
  createDex, resolveSet, compactSet, learnableMoves, exportShowdown, importShowdown, localNames, NATURES, STAT_LABELS, DEFAULT_LEVEL,
  normalizeName, evolutionLevel, EV_TOTAL, applyFoeEdit, cleanFoeEdit,
} from './battle-sets.mjs';
import { CAVEATS } from './calc/caveats.ts';
import { STATS, BOOST_STATS, STATUSES, TEAM_SIZE, sanitizeSet } from './team-builder-state.mjs';
// Loaded as a URL (not `import '…css'`) so Astro doesn't hoist it into the planner's first page load.
import styleHref from '../styles/battle-check.css?url';

type Any = any;
export interface BattleHost {
  root: HTMLElement;
  panel: HTMLElement;
  url(path: string): string;
  escape(value: unknown): string;
  art(speciesId: number, size?: 'sm' | 'md'): string;
  wireImages(parent: HTMLElement): void;
  hues: Record<string, number>;
  team(): number[];
  active(): number | null;
  setActive(id: number): void;
  sets(): Record<number, Any>;
  setSet(id: number, set: Any): void;
  opponent(): Any;
  /** `push`: a new opponent gets its own history entry, so Back returns to the previous one. */
  setOpponent(opponent: Any, push?: boolean): void;
  replaceTeam(ids: number[], sets: Record<number, Any>): void;
  /** Puts `newId` in `oldId`'s slot (null: a free slot) and selects it; the opponent stays. False if it can't join. */
  replaceMember(oldId: number | null, newId: number): boolean;
  removeMember(id: number): void;
  /** False in the Team Builder, whose own team panel adds and removes members: only the add picker is drawn. */
  teamStrip?: boolean;
  canJoin(id: number): boolean;
  status(text: string): void;
}

const STATUS_NAMES: Record<string, string> = { brn: 'Queimado', par: 'Paralisado', psn: 'Envenenado', tox: 'Grav. envenenado', slp: 'Dormindo', frz: 'Congelado' };
const WEATHERS = ['Sun', 'Rain', 'Sand', 'Hail', 'Harsh Sunshine', 'Heavy Rain', 'Strong Winds'];
const WEATHER_PT: Record<string, string> = { Sun: 'Sol', Rain: 'Chuva', Sand: 'Vento de Areia', Hail: 'Granizo', 'Harsh Sunshine': 'Sol abrasador', 'Heavy Rain': 'Chuva intensa', 'Strong Winds': 'Ventos fortes' };
const TERRAINS = ['Electric', 'Grassy', 'Psychic', 'Misty'];
const TERRAIN_PT: Record<string, string> = { Electric: 'Terreno Raio', Grassy: 'Terreno de Grama', Psychic: 'Terreno Psíquico', Misty: 'Terreno Névoa' };
const TYPE_PT: Record<string, string> = { Normal: 'Normal', Fighting: 'Lutador', Flying: 'Voador', Poison: 'Veneno', Ground: 'Terra', Rock: 'Pedra', Bug: 'Inseto', Ghost: 'Fantasma', Steel: 'Aço', Fire: 'Fogo', Water: 'Água', Grass: 'Planta', Electric: 'Elétrico', Psychic: 'Psíquico', Ice: 'Gelo', Dragon: 'Dragão', Dark: 'Sombrio', Fairy: 'Fada' };
const CAT_PT: Record<string, string> = { Physical: 'Físico', Special: 'Especial', Status: 'Status' };
const NATURE_PT: Record<string, string> = {
  Hardy: 'Robusta', Lonely: 'Solitária', Brave: 'Brava', Adamant: 'Firme', Naughty: 'Travessa',
  Bold: 'Ousada', Docile: 'Dócil', Relaxed: 'Tranquila', Impish: 'Arteira', Lax: 'Desleixada',
  Timid: 'Tímida', Hasty: 'Apressada', Serious: 'Séria', Jolly: 'Alegre', Naive: 'Ingênua',
  Modest: 'Modesta', Mild: 'Branda', Quiet: 'Quieta', Bashful: 'Acanhada', Rash: 'Imprudente',
  Calm: 'Calma', Gentle: 'Gentil', Sassy: 'Atrevida', Careful: 'Cuidadosa', Quirky: 'Excêntrica',
};
const STAT_PT: Record<string, string> = { hp: 'PS', atk: 'Atq', def: 'Def', spa: 'AEsp', spd: 'DEsp', spe: 'Vel' };
const SIDE_TOGGLES: Array<[string, string]> = [['reflect', 'Reflexo'], ['lightScreen', 'Tela de Luz'], ['auroraVeil', 'Véu Aurora'], ['helpingHand', 'Mão Amiga'], ['tailwind', 'Vento a Favor'], ['stealthRock', 'Pedras Furtivas']];
const PAGE = 40;
/** Base caveats that an edited field of a trainer's Pokémon makes obsolete. */
const FOE_CAVEATS = { nature: CAVEATS.natureGenerated, moves: CAVEATS.levelUpMovesMissing };

function loadStyles() {
  if (document.querySelector('link[data-battle-check]')) return Promise.resolve();
  return new Promise<void>(resolve => {
    const link = document.createElement('link');
    link.rel = 'stylesheet'; link.href = styleHref; link.dataset.battleCheck = '';
    link.onload = link.onerror = () => resolve();
    document.head.append(link);
  });
}

export async function mountBattleCheck(host: BattleHost) {
  const base = host.url('/team-builder/');
  const styles = loadStyles();
  const [calcData, battleData] = await Promise.all(['calc-data.json', 'battle-data.json'].map(async file => {
    const response = await fetch(`${base}${file}`);
    if (!response.ok) throw new Error(`Could not load ${file}`);
    return response.json();
  }));
  await styles;
  const calc = loadCalc(calcData);
  const dex = createDex(calcData, battleData);
  const inPortuguese = localNames(dex);
  const moveName = (m: Any) => dex.moves.get(m.moveId)?.name ?? m.name;
  const areaNames: Record<string, string> = battleData.areaNames ?? {};
  const mainIds: Record<number, number> = battleData.mainIds ?? {};
  const trainers = (battleData.trainers as Any[]).map(([id, cls, name, double, flags, area, places, team], order) => {
    const mons = (team as Any[]).map(trainerMon);
    const label = `${cls} ${name}`.trim() || 'Treinador sem nome';
    const levels = mons.map((m: Any) => m.level);
    const lo = Math.min(...levels), hi = Math.max(...levels);
    const search = normalizeSearch([label, areaNames[area] ?? '', ...places.flatMap((p: string[]) => [p[0]]), ...mons.map((m: Any) => dex.species.get(m.id)?.name ?? '')].join(' '));
    return { id, cls, name, label, double: !!double, flags, area, places, mons, order, maxLevel: hi, levelText: lo === hi ? `Nv. ${hi}` : `Nv. ${lo}-${hi}`, search };
  });
  const trainerById = new Map(trainers.map(t => [t.id, t]));
  const saved = host.opponent();
  if ((saved?.trainer != null && !trainerById.has(saved.trainer)) || (saved?.species && !dex.species.has(saved.species))) {
    host.setOpponent(null);
    host.status('Esse oponente não foi encontrado. Escolha um abaixo.');
  }
  const { escape } = host;
  const panel = host.panel;
  const hue = (type: string) => host.hues[type] ?? 42;

  // ------------------------------------------------------------------ view state (not saved)
  let query = '';
  let shown = PAGE;
  let picking = false;
  let foeIndex = 0;
  let field: Any = { format: '', spread: '', weather: '', terrain: '', crit: false, trickRoom: false, gravity: false, mine: {}, theirs: {} };
  const expanded = new Set<string>();
  /** Edits to trainer Pokémon (set and condition), by `${trainerId}:${index}`: this visit only, never saved or shared. */
  const foeEdits: Record<string, Any> = {};
  /** The inline species picker of "Your team": `replace` is the member being swapped (null: a free slot). */
  let memberPicking: { replace: number | null } | null = null;
  let memberQuery = '';
  let memberShown = PAGE;

  panel.innerHTML = `
    <div class="tb-bc">
      <section class="tb-bc-opponent" aria-labelledby="tb-bc-opponent-heading">
        <h3 id="tb-bc-opponent-heading" class="tb-bc-label">Oponente</h3>
        <div id="tb-bc-foe"></div>
        <div id="tb-bc-picker"></div>
      </section>
      <section class="tb-bc-team" aria-labelledby="tb-bc-team-heading" id="tb-bc-team"></section>
      <section class="tb-bc-overview" aria-labelledby="tb-bc-overview-heading" id="tb-bc-overview"></section>
      <section class="tb-bc-matchup" aria-labelledby="tb-bc-matchup-heading" id="tb-bc-matchup"></section>
      <div class="tb-bc-tools">
        <details class="tb-bc-disclosure" id="tb-bc-set"></details>
        <details class="tb-bc-disclosure" id="tb-bc-field"></details>
        <details class="tb-bc-disclosure" id="tb-bc-io"></details>
      </div>
      <p class="tb-bc-note">Os cálculos seguem o código de batalha deste jogo; resultados marcados (⚠) são estimativas. Quem age primeiro compara apenas a Velocidade; a prioridade de cada golpe é listada individualmente.</p>
    </div>`;
  const $ = <T extends HTMLElement = HTMLElement>(id: string) => panel.querySelector<T>(`#tb-bc-${id}`)!;

  // ------------------------------------------------------------------ sets
  function opponentSets(): Array<{ speciesId: number; set: Any; label: string; details: string[]; base?: Any; edited?: boolean }> {
    const opp = host.opponent();
    if (opp?.trainer != null) {
      const t = trainerById.get(opp.trainer);
      if (!t) return [];
      return t.mons.map((mon: Any, i: number) => {
        const base = calc.fromTrainerMon(mon);
        const edit = foeEdits[`${t.id}:${i}`];
        const set = applyFoeEdit(base, edit, FOE_CAVEATS);
        return { speciesId: mon.id, set, base, edited: !!edit, label: dex.species.get(mon.id)?.name ?? `#${mon.id}`, details: monDetails(set) };
      });
    }
    if (opp?.species) {
      const resolved = resolveSet(dex, opp.species, opp.set, { level: DEFAULT_LEVEL });
      return [{ speciesId: opp.species, set: resolved.calc, label: dex.species.get(opp.species)?.name ?? '', details: monDetails(resolved.calc) }];
    }
    return [];
  }
  function monDetails(set: Any) {
    return [`Nv. ${set.level}`, set.itemId ? dex.items.get(set.itemId)?.name : 'Sem item', set.abilityId ? dex.abilities.get(set.abilityId)?.name : '', NATURE_PT[set.nature ?? 'Hardy'] ?? set.nature ?? 'Robusta'].filter(Boolean) as string[];
  }
  function contextLevel() {
    const opp = host.opponent();
    if (opp?.trainer != null) {
      const t = trainerById.get(opp.trainer);
      if (t) return { level: t.maxLevel, why: `iguala o nível mais alto de ${t.label}` };
    }
    if (opp?.species) {
      const level = sanitizeSet(opp.set)?.level ?? DEFAULT_LEVEL;
      return { level, why: 'iguala o nível do oponente' };
    }
    return { level: DEFAULT_LEVEL, why: 'padrão até você escolher um oponente' };
  }
  const mine = (id: number) => resolveSet(dex, id, host.sets()[id], { level: contextLevel().level });
  const teamIds = () => host.team().filter(id => dex.species.has(id));
  const selectedMine = () => {
    const team = teamIds();
    const active = host.active();
    return active != null && team.includes(active) ? active : team[0] ?? null;
  };

  /** The field for your attacks (`out`) or theirs (`back`, already mirrored). */
  function calcField(direction: 'out' | 'back' = 'out'): Any {
    const opp = host.opponent();
    const trainer = opp?.trainer != null ? trainerById.get(opp.trainer) : null;
    const gameType = field.format || (trainer?.double ? 'Doubles' : 'Singles');
    const none = field.weather === 'none' || field.terrain === 'none';
    // Doubles: a spread move against a lone Pokémon does full damage. Automatic: the side being hit has one Pokémon.
    const targets = direction === 'out' ? opponentSets().length : teamIds().length;
    const spreadTargets = gameType !== 'Doubles' ? undefined : field.spread ? Number(field.spread) : targets === 1 ? 1 : undefined;
    const out = {
      gameType, spreadTargets,
      weather: field.weather && field.weather !== 'none' ? field.weather : undefined,
      terrain: field.terrain && field.terrain !== 'none' ? field.terrain : undefined,
      abilityField: !none, crit: field.crit, trickRoom: field.trickRoom, gravity: field.gravity,
      attackerSide: { ...field.mine }, defenderSide: { ...field.theirs },
    };
    return direction === 'out' ? out : mirrorField(out);
  }
  /** Re-renders while keeping keyboard focus (and the caret) on the same control. */
  function selectorFor(el: Element | null): string | null {
    if (!el || !panel.contains(el)) return null;
    if (el.id) return `#${CSS.escape(el.id)}`;
    for (const attr of Array.from(el.attributes)) if (attr.name.startsWith('data-bc-')) return `[${attr.name}="${CSS.escape(attr.value)}"]`;
    if (el.tagName === 'SUMMARY' && el.parentElement) {
      const parent = selectorFor(el.parentElement);
      return parent ? `${parent} > summary` : null;
    }
    return null;
  }
  function keepFocus(draw: () => void) {
    const el = document.activeElement as HTMLElement | null;
    const selector = selectorFor(el);
    const caret = el instanceof HTMLInputElement && /^(text|search)$/.test(el.type) ? [el.selectionStart, el.selectionEnd] : null;
    // Nested disclosures (Advanced, the opponent's set and condition) stay open across re-renders.
    const open = new Map(Array.from(panel.querySelectorAll<HTMLDetailsElement>('details[data-bc-details]')).map(d => [d.dataset.bcDetails, d.open]));
    draw();
    panel.querySelectorAll<HTMLDetailsElement>('details[data-bc-details]').forEach(d => { if (open.has(d.dataset.bcDetails)) d.open = !!open.get(d.dataset.bcDetails); });
    if (!selector || el?.isConnected) return;
    const next = panel.querySelector<HTMLElement>(selector);
    if (!next) return;
    next.focus({ preventScroll: true });
    if (caret && next instanceof HTMLInputElement && caret[0] != null) { try { next.setSelectionRange(caret[0], caret[1]); } catch { /* not a text field */ } }
  }

  // ------------------------------------------------------------------ helpers
  function normalizeSearch(text: string) { return text.normalize('NFKD').replace(/\p{M}/gu, '').replace(/['‘’]/g, '').toLowerCase(); }
  const pct = (n: number) => (Math.round(n * 10) / 10).toString();
  // Above 100 % only says "knocks out": the exact damage is in the move's details.
  const cap = (n: number) => n > 100 ? '>100' : pct(n);
  const range = (m: Any) => m.minPercent > 100 ? '>100%' : `${pct(m.minPercent)}-${pct(Math.min(100, m.maxPercent))}%`;
  const koText = (m: Any) => m.koChanceText || (m.maxDamage > 0 ? NO_KO_TEXT : 'sem dano');
  function verdict(m: Any) {
    if (!m || !m.modelled || m.maxDamage <= 0) return '';
    if (!m.koHits) return NO_KO_TEXT;
    const what = m.koHits === 1 ? 'OHKO' : `${m.koHits}HKO`;
    if (m.koChance == null) return `~${what}`;
    return m.koChance >= 1 ? what : `${what} ${Math.round(m.koChance * 1000) / 10}%`;
  }
  const hits = (m: Any) => !m || !m.modelled || m.maxDamage <= 0 ? 99 : !m.koHits ? 50 : m.koHits + (m.koChance != null && m.koChance < 1 ? 0.5 : 0);
  function best(result: Any) {
    const damaging = result.moves.filter((m: Any) => m.modelled && m.category !== 'Status' && m.maxDamage > 0);
    damaging.sort((a: Any, b: Any) => hits(a) - hits(b) || (b.minPercent + b.maxPercent) - (a.minPercent + a.maxPercent));
    return damaging[0] ?? null;
  }
  function safeMatchup(a: Any, b: Any, f: Any) {
    try { return calc.calculateMatchup(a, b, f); } catch { return null; }
  }
  function safeSpeed(a: Any, b: Any, f: Any) {
    try { return calc.speedOrder(a, b, f); } catch { return null; }
  }
  const EDITED = ' <span class="tb-bc-chip tb-bc-edited">Editado</span>';
  const typeChip = (type: string) => `<span class="type type-${escape(type.toLowerCase())}">${escape(TYPE_PT[type] ?? type)}</span>`;

  // ------------------------------------------------------------------ opponent
  function drawFoe() {
    const opp = host.opponent();
    const box = $('foe');
    const t = opp?.trainer != null ? trainerById.get(opp.trainer) : null;
    if (picking || (!t && !opp?.species)) { box.innerHTML = ''; renderPicker(); return; }
    $('picker').innerHTML = '';
    const sets = opponentSets();
    let heading = '';
    if (t) {
      const place = t.places[0];
      heading = `<div class="tb-bc-foe-head"><div><strong class="tb-bc-foe-name">${escape(t.label)}</strong>
        <span class="tb-bc-foe-meta">${escape([place?.[0], t.levelText].filter(Boolean).join(' · '))}${t.double ? ' · <span class="tb-bc-chip">Batalha em Dupla</span>' : ''}</span>
        ${place ? `<span class="tb-bc-foe-how">${escape(place[1])}${place[2] ? `, ${escape(place[2])}` : ''}${t.places.length > 1 ? ` · <a href="${escape(host.url(trainerProfilePath(mainIds[t.id] ?? t.id, t.id)))}">${t.places.length - 1} ${t.places.length === 2 ? 'batalha a mais' : 'batalhas a mais'}</a>` : ''}</span>` : ''}</div>
        <button type="button" class="tb-bc-button" data-bc-change>Trocar</button></div>`;
    } else {
      heading = `<div class="tb-bc-foe-head"><div><strong class="tb-bc-foe-name">Qualquer Pokémon</strong><span class="tb-bc-foe-meta">Cálculo livre contra um Pokémon escolhido por você.</span></div><button type="button" class="tb-bc-button" data-bc-change>Trocar</button></div>`;
    }
    foeIndex = Math.min(foeIndex, Math.max(0, sets.length - 1));
    box.innerHTML = `${heading}
      <div class="tb-bc-foe-team" role="group" aria-label="Pokémon do oponente">${sets.map((entry, i) => {
        const mon = dex.species.get(entry.speciesId);
        return `<button type="button" class="tb-bc-foe-mon" data-bc-foe="${i}" aria-pressed="${i === foeIndex}" style="--mon-hue:${hue(mon?.types?.[0])}">
          ${host.art(entry.speciesId, 'sm')}<span class="tb-bc-foe-text"><strong>${escape(entry.label)}${entry.edited ? EDITED : ''}</strong><small>${escape(entry.details.join(' · '))}</small></span></button>`;
      }).join('')}</div>
      ${opp?.species ? customEditor(opp) : ''}
      ${sets[foeIndex] ? opp?.species ? conditionPanel(sets[foeIndex], 'foe') : trainerFoeEditor(sets[foeIndex], sets.some(entry => entry.edited)) : ''}`;
    host.wireImages(box);
  }
  const renderFoe = () => keepFocus(drawFoe);

  /** HP, status and stat stages of the custom opponent. */
  function conditionPanel(entry: Any, who: string) {
    return `<details class="tb-bc-disclosure tb-bc-condition" data-bc-details="condition"><summary>Condição de ${escape(entry.label)} <span>${escape(conditionSummary(entry.set))}</span></summary>
      <div class="tb-bc-form">${conditionFields(who, entry.set)}</div></details>`;
  }
  function conditionSummary(s: Any) {
    const stages = BOOST_STATS.filter((st: string) => s.boosts?.[st]).map((st: string) => `${STAT_PT[st]} ${s.boosts[st] > 0 ? '+' : ''}${s.boosts[st]}`);
    return [s.curHPPercent < 100 ? `${s.curHPPercent}% PS` : 'PS cheio', s.status ? STATUS_NAMES[s.status] : 'Saudável', stages.length ? stages.join(', ') : 'sem estágios alterados'].join(' · ');
  }
  function trainerFoeEditor(entry: Any, teamEdited: boolean) {
    const mon = dex.species.get(entry.speciesId);
    const abilityChoices = [...new Set([entry.base.abilityId, ...(mon?.abilityIds ?? []), mon?.hiddenAbilityId].filter(id => id > 0))];
    const resolved = { calc: entry.set, autoLevel: false, suggestedMoves: false, abilityChoices };
    return `<details class="tb-bc-disclosure tb-bc-condition" data-bc-details="tfoe-set"><summary>Editar set de ${escape(entry.label)}${entry.edited ? EDITED : ''} <span>${escape([...entry.details, conditionSummary(entry.set)].join(' · '))}</span></summary>
      <div class="tb-bc-form">${setFields('tfoe', entry.speciesId, resolved, '', false, entry.base)}</div>
      <div class="tb-bc-form"><p class="tb-bc-label tb-bc-wide">Condição</p>${conditionFields('tfoe', entry.set)}</div>
      <p class="tb-bc-hint">Alterações valem apenas até você sair ou recarregar esta página. Não são salvas nem compartilhadas.</p>
      <div class="tb-bc-row">
        <button type="button" class="tb-bc-button" data-bc-reset-foe${entry.edited ? '' : ' disabled'}>Restaurar dados do jogo</button>
        ${teamEdited ? '<button type="button" class="tb-bc-button tb-bc-quiet" data-bc-reset-foes>Restaurar equipe inteira</button>' : ''}
      </div></details>`;
  }
  function conditionFields(who: string, s: Any) {
    return `<label>PS atual %<input type="number" min="1" max="100" inputmode="numeric" data-bc-field="${who}:hp" value="${s.curHPPercent ?? 100}" /></label>
      <label>Status<select data-bc-field="${who}:status">${options([['', 'Saudável'], ...STATUSES.map((st: string) => [st, STATUS_NAMES[st]] as [string, string])], s.status ?? '')}</select></label>
      ${BOOST_STATS.map((st: string) => `<label>Estágio ${STAT_PT[st]}<select data-bc-field="${who}:boost:${st}">${options(Array.from({ length: 13 }, (_, i) => [i - 6, i - 6 > 0 ? `+${i - 6}` : String(i - 6)] as [number, string]), s.boosts?.[st] ?? 0)}</select></label>`).join('')}`;
  }

  function drawPicker() {
    const box = $('picker');
    const terms = normalizeSearch(query).trim().split(/\s+/).filter(Boolean);
    const matches = trainers.filter(t => terms.every(term => t.search.includes(term)));
    let lastArea: string | null = null;
    const rows: string[] = [];
    for (const t of matches.slice(0, shown)) {
      const group = t.flags & 3 ? 'Parceiros e cenas que nunca acontecem' : t.flags & LATER ? 'Revanches e batalhas posteriores' : t.area ? areaNames[t.area] ?? 'Outros locais' : 'Local de batalha desconhecido';
      if (group !== lastArea) { rows.push(`<li class="tb-bc-group" role="presentation">${escape(group)}</li>`); lastArea = group; }
      const tags = [t.double ? 'Em dupla' : '', t.flags & 1 ? 'Parceiro' : '', t.flags & 2 ? 'Cena inativa' : ''].filter(Boolean);
      rows.push(`<li><button type="button" class="tb-bc-trainer" data-bc-trainer="${t.id}">
        <span class="tb-bc-trainer-team" aria-hidden="true">${t.mons.slice(0, 6).map((m: Any) => host.art(m.id, 'sm')).join('')}</span>
        <span class="tb-bc-trainer-text"><strong>${escape(t.label)}</strong><small>${escape([t.places[0]?.[0] || 'Local desconhecido', t.levelText, ...tags].join(' · '))}</small></span></button></li>`);
    }
    const opp = host.opponent();
    box.innerHTML = `<div class="tb-bc-search">
        <label class="tb-search"><span class="sr-only">Buscar treinadores</span><input type="search" id="tb-bc-query" placeholder="Buscar treinador, local ou Pokémon…" autocomplete="off" value="${escape(query)}" /></label>
        <button type="button" class="tb-bc-button" data-bc-any>Qualquer Pokémon</button>
        ${opp?.trainer != null || opp?.species ? '<button type="button" class="tb-bc-button tb-bc-quiet" data-bc-cancel>Cancelar</button>' : ''}
      </div>
      <p class="tb-bc-hint" id="tb-bc-count" role="status">${matches.length ? `${matches.length.toLocaleString('pt-BR')} ${matches.length === 1 ? 'equipe' : 'equipes'} na ordem da rota` : 'Nenhum treinador encontrado. Tente um nome, local ou Pokémon.'}</p>
      <ul class="tb-bc-trainers" aria-label="Treinadores">${rows.join('')}</ul>
      ${matches.length > shown ? `<button type="button" class="tb-bc-button tb-bc-more" data-bc-more>Mostrar mais (${(matches.length - shown).toLocaleString('pt-BR')} restantes)</button>` : ''}`;
    host.wireImages(box);
  }
  const renderPicker = () => keepFocus(drawPicker);

  const joinable = [...dex.species.values()].filter((mon: Any) => host.canJoin(mon.id))
    .map((mon: Any) => ({ id: mon.id, name: mon.name, types: mon.types as string[], search: normalizeSearch(`${mon.name} ${mon.types.join(' ')}`) }));
  function drawTeam() {
    const box = $('team');
    const team = teamIds();
    if (memberPicking?.replace != null && !team.includes(memberPicking.replace)) memberPicking = team.length < TEAM_SIZE ? { replace: null } : null;
    if (host.teamStrip === false) {
      box.hidden = !memberPicking;
      box.innerHTML = memberPicking ? `<h3 id="tb-bc-team-heading" class="tb-bc-label">Adicionar Pokémon</h3><div id="tb-bc-member-picker">${memberPicker()}</div>` : '';
      host.wireImages(box);
      return;
    }
    const picked = selectedMine();
    const cards = team.map(id => {
      const mon = dex.species.get(id)!;
      const swapping = memberPicking?.replace === id;
      return `<div class="tb-bc-member" style="--mon-hue:${hue(mon.types?.[0])}">
        <button type="button" class="tb-bc-member-pick" data-bc-member="${id}" aria-pressed="${id === picked}">${host.art(id, 'sm')}<span class="tb-bc-foe-text"><strong>${escape(mon.name)}</strong><small>${escape(monDetails(mine(id).calc).slice(0, 2).join(' · '))}</small></span></button>
        <span class="tb-bc-member-actions"><button type="button" class="tb-bc-icon" data-bc-swap="${id}" aria-expanded="${swapping}" aria-controls="tb-bc-member-picker" aria-label="Trocar ${escape(mon.name)} por outro Pokémon" title="Trocar"><span aria-hidden="true">⇄</span></button>
        <button type="button" class="tb-bc-icon" data-bc-remove="${id}" aria-label="Remover ${escape(mon.name)} da sua equipe" title="Remover"><span aria-hidden="true">×</span></button></span></div>`;
    });
    if (team.length < TEAM_SIZE) cards.push(`<button type="button" class="tb-bc-member tb-bc-member-add" data-bc-add aria-expanded="${memberPicking?.replace === null}" aria-controls="tb-bc-member-picker"><span class="tb-plus" aria-hidden="true">+</span>Adicionar Pokémon</button>`);
    box.innerHTML = `<div class="tb-bc-team-head"><h3 id="tb-bc-team-heading" class="tb-bc-label">Sua equipe <span>${team.length} / ${TEAM_SIZE}</span></h3>
        <p class="tb-bc-hint">Troque, adicione ou remova Pokémon aqui. O oponente permanece.</p></div>
      <div class="tb-bc-members" role="group" aria-label="Seus Pokémon">${cards.join('')}</div>
      <div id="tb-bc-member-picker">${memberPicking ? memberPicker() : ''}</div>`;
    host.wireImages(box);
  }
  const renderTeam = () => keepFocus(drawTeam);
  const memberCountText = (n: number) => n ? `${n.toLocaleString('pt-BR')} Pokémon disponíveis neste jogo` : 'Nenhum Pokémon encontrado. Tente um nome ou tipo.';
  function memberPicker() {
    const replacing = memberPicking?.replace != null ? dex.species.get(memberPicking.replace)?.name : null;
    const terms = normalizeSearch(memberQuery).trim().split(/\s+/).filter(Boolean);
    const team = host.team();
    const matches = joinable.filter(mon => !team.includes(mon.id) && terms.every(term => mon.search.includes(term)));
    const label = replacing ? `Trocar ${replacing} por…` : 'Adicionar um Pokémon…';
    return `<div class="tb-bc-member-picker">
      <div class="tb-bc-search">
        <label class="tb-search"><span class="sr-only">${escape(replacing ? `Buscar Pokémon para trocar por ${replacing}` : 'Buscar Pokémon para adicionar')}</span><input type="search" id="tb-bc-member-query" placeholder="${escape(label)}" autocomplete="off" value="${escape(memberQuery)}" /></label>
        <button type="button" class="tb-bc-button tb-bc-quiet" data-bc-member-cancel>Cancelar</button>
      </div>
      <p class="tb-bc-hint" id="tb-bc-member-count">${escape(memberCountText(matches.length))}</p>
      <ul class="tb-bc-species" aria-label="Pokémon">${matches.slice(0, memberShown).map(mon => `<li><button type="button" class="tb-bc-join" data-bc-join="${mon.id}" style="--mon-hue:${hue(mon.types[0])}">
        ${host.art(mon.id, 'sm')}<span class="tb-bc-foe-text"><strong>${escape(mon.name)}</strong><small>${escape(mon.types.map(t => TYPE_PT[t] ?? t).join(' · '))}</small></span></button></li>`).join('')}</ul>
      ${matches.length > memberShown ? `<button type="button" class="tb-bc-button tb-bc-more" data-bc-member-more>Mostrar mais (${(matches.length - memberShown).toLocaleString('pt-BR')} restantes)</button>` : ''}
    </div>`;
  }
  function openMemberPicker(replace: number | null) {
    memberPicking = { replace }; memberQuery = ''; memberShown = PAGE;
    renderTeam();
    const input = $<HTMLInputElement>('member-query');
    input.focus({ preventScroll: true });
    $('team').scrollIntoView({ block: 'nearest', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
  }
  function closeMemberPicker(focus: string | null) {
    memberPicking = null; memberQuery = '';
    renderTeam();
    // Without the strip, focus returns to the Team Builder's empty slot that opened the picker.
    if (focus) (panel.querySelector<HTMLElement>(focus) ?? host.root.querySelector<HTMLElement>('#tb-slots [data-empty]'))?.focus();
  }

  function customEditor(opp: Any) {
    const resolved = resolveSet(dex, opp.species, opp.set, { level: DEFAULT_LEVEL });
    return `<details class="tb-bc-disclosure tb-bc-custom" data-bc-details="custom"${opp.set ? '' : ' open'}><summary>Escolher o Pokémon e seu set <span>${escape(dex.species.get(opp.species)?.name ?? '')}</span></summary>
      <div class="tb-bc-form"><label class="tb-bc-wide">Pokémon<input list="tb-bc-species" data-bc-foe-species value="${escape(dex.species.get(opp.species)?.name ?? '')}" autocomplete="off" /></label>
      ${setFields('foe', opp.species, resolved, `padrão ${DEFAULT_LEVEL}`, false)}</div></details>`;
  }

  // ------------------------------------------------------------------ overview grid
  function drawOverview() {
    const box = $('overview');
    const team = teamIds();
    const foes = opponentSets();
    if (!foes.length) { box.innerHTML = ''; return; }
    if (!team.length) {
      box.innerHTML = `<div class="tb-bc-empty"><strong>Adicione Pokémon à sua equipe para comparar.</strong><span>Os golpes e atributos estão listados acima.</span><button type="button" class="tb-bc-button" data-bc-add>Adicionar Pokémon</button></div>`;
      return;
    }
    const f = calcField('out'), fBack = calcField('back');
    const pickedMine = selectedMine();
    const rows = team.map(id => {
      const me = mine(id).calc;
      const mon = dex.species.get(id)!;
      const cells = foes.map((foe, j) => {
        const out = safeMatchup(me, foe.set, f);
        const back = safeMatchup(foe.set, me, fBack);
        const speed = safeSpeed(me, foe.set, f);
        const a = out ? best(out) : null, b = back ? best(back) : null;
        const ha = hits(a), hb = hits(b);
        const first = speed?.faster === 'a';
        const tone = ha >= 99 && hb >= 99 ? 'even' : ha < hb || (ha === hb && first) ? 'good' : ha > hb || (ha === hb && speed?.faster === 'b') ? 'bad' : 'even';
        const word = { good: 'Favorável', even: 'Equilibrado', bad: 'Arriscado' }[tone];
        const label = `${mon.name} contra ${foe.label}: ${a ? `seu ${moveName(a)} ${range(a)}, ${koText(a)}` : 'sem golpe de dano'}. ${b ? `O ${moveName(b)} deles ${range(b)}` : 'Sem golpe de dano do oponente'}. ${first ? 'Você age primeiro' : speed?.faster === 'b' ? 'Oponente age primeiro' : 'Empate de Velocidade'}. ${word}.`;
        const selected = id === pickedMine && j === foeIndex;
        return `<td><button type="button" class="tb-bc-cell tb-bc-${tone}" data-bc-cell="${id}:${j}" aria-pressed="${selected}" aria-label="${escape(label)}">
          <strong>${a ? `${escape(cap(a.maxPercent))}%` : '—'}</strong><span>${escape(a ? verdict(a) : 'Sem dano')}</span>
          <small><span aria-hidden="true">↩</span> ${b ? `${escape(cap(b.maxPercent))}%` : '—'}</small></button></td>`;
      }).join('');
      return `<tr><th scope="row"><button type="button" class="tb-bc-rowhead" data-bc-mine="${id}" aria-pressed="${id === pickedMine}">${host.art(id, 'sm')}<span>${escape(mon.name)}</span></button></th>${cells}</tr>`;
    }).join('');
    box.innerHTML = `<div class="tb-bc-section-head"><h3 id="tb-bc-overview-heading">Visão geral da equipe</h3>
        <p class="tb-bc-hint">Seu melhor acerto (% máx.) e veredicto · <span aria-hidden="true">↩</span> melhor resposta deles. <span class="tb-bc-legend"><i class="tb-bc-good"></i>Favorável <i class="tb-bc-even"></i>Equilibrado <i class="tb-bc-bad"></i>Arriscado</span></p></div>
      <div class="tb-bc-grid-scroll"><table class="tb-bc-grid"><caption class="sr-only">Visão geral da equipe: seus Pokémon contra cada oponente</caption><thead><tr><td></td>${foes.map((foe, j) => `<th scope="col"><button type="button" class="tb-bc-colhead" data-bc-foe="${j}" aria-pressed="${j === foeIndex}">${host.art(foe.speciesId, 'sm')}<span>${escape(foe.label)}</span>${foe.edited ? '<b class="tb-bc-chip tb-bc-edited">Editado</b>' : ''}</button></th>`).join('')}</tr></thead>
      <tbody>${rows}</tbody></table></div>`;
    host.wireImages(box);
  }
  const renderOverview = () => keepFocus(drawOverview);

  // ------------------------------------------------------------------ matchup
  function moveRow(m: Any, side: string, isBest: boolean, defenderHP: number) {
    const key = `${side}:${m.moveId}`;
    const open = expanded.has(key);
    const detailId = `tb-bc-detail-${side}-${m.moveId}`;
    const flags = m.caveats?.length ?? 0;
    if (!m.modelled) {
      return `<li class="tb-bc-move is-unmodelled"><div class="tb-bc-move-main"><span class="tb-bc-move-name">${escape(moveName(m))}<small>${escape(TYPE_PT[m.type] ?? m.type)} · não calculado</small></span>
        <span class="tb-bc-reason">${escape(inPortuguese(m.caveats?.[0] ?? 'O dano deste golpe não pode ser calculado.'))}</span></div></li>`;
    }
    const lo = Math.min(100, m.minPercent), hi = Math.min(100, m.maxPercent);
    const rolls = m.rolls?.length ? m.rolls : [];
    const prio = m.priority ? ` · prioridade ${m.priority > 0 ? '+' : ''}${m.priority}` : '';
    return `<li class="tb-bc-move${isBest ? ' is-best' : ''}" style="--type-hue:${hue(m.type)}">
      <button type="button" class="tb-bc-move-main" data-bc-move="${escape(key)}" aria-expanded="${open}" aria-controls="${detailId}">
        <span class="tb-bc-move-name">${escape(moveName(m))}${isBest ? '<em class="tb-bc-best">Melhor</em>' : ''}<small>${escape(TYPE_PT[m.type] ?? m.type)} · ${escape(CAT_PT[m.category] ?? m.category)}${escape(prio)}</small></span>
        <span class="tb-bc-bar" aria-hidden="true"><i style="width:${lo}%"></i><b style="left:${lo}%;width:${Math.max(0, hi - lo)}%"></b></span>
        <span class="tb-bc-numbers"><strong>${escape(range(m))}</strong><span>${escape(koText(m))}</span></span>
        ${flags ? `<span class="tb-bc-flag" title="${escape(inPortuguese(m.caveats.join(' ')))}"><span aria-hidden="true">⚠</span> ${flags}<span class="sr-only"> ${flags === 1 ? 'nota' : 'notas'}, abra para detalhes</span></span>` : ''}
      </button>
      <div class="tb-bc-move-detail" id="${detailId}"${open ? '' : ' hidden'}>
        ${m.description ? `<p>${escape(inPortuguese(m.description))}</p>` : ''}
        ${flags ? `<ul class="tb-bc-caveats">${m.caveats.map((c: string) => `<li><span aria-hidden="true">⚠</span> ${escape(inPortuguese(c))}</li>`).join('')}</ul>` : ''}
        ${m.notes?.length ? `<ul class="tb-bc-notes">${m.notes.map((n: string) => `<li><span aria-hidden="true">✓</span> ${escape(inPortuguese(n))}</li>`).join('')}</ul>` : ''}
        ${m.maxDamage > 0 ? `<p class="tb-bc-hint">Dano: ${m.minDamage}-${m.maxDamage} PS de ${defenderHP} (${escape(pct(m.minPercent))}-${escape(pct(m.maxPercent))}%)</p>` : ''}
        ${rolls.length ? `<p class="tb-bc-rolls"><span>Rolagens de dano (de ${defenderHP} PS)</span> ${escape(rolls.join(', '))}</p>` : ''}
        <p class="tb-bc-hint">Chance de acerto crítico: ${escape(critText(m.critChance))}</p>
      </div></li>`;
  }
  function critText(chance: number) {
    if (chance >= 1) return 'sempre';
    if (chance <= 0) return 'nenhuma';
    return `1 em ${Math.round(1 / chance)}`;
  }
  function moveList(result: Any, side: string) {
    if (!result) return '<p class="tb-bc-hint">Este confronto não pôde ser calculado.</p>';
    const top = best(result);
    const damaging = result.moves.filter((m: Any) => m.category !== 'Status');
    const status = result.moves.filter((m: Any) => m.category === 'Status');
    return `<ul class="tb-bc-moves">${damaging.map((m: Any) => moveRow(m, side, m === top, result.defender.maxHP)).join('') || '<li class="tb-bc-hint">Sem golpes de dano.</li>'}</ul>
      ${status.length ? `<p class="tb-bc-status">Também: ${status.map((m: Any) => escape(moveName(m))).join(', ')} <span>(sem dano direto)</span></p>` : ''}`;
  }

  function fieldSourceText(result: Any) {
    const out: string[] = [];
    const ability = (from: Any) => dex.abilities.get(dex.abilityByName.get(normalizeName(from.ability)))?.name ?? from.ability;
    const whose = (from: Any) => `${inPortuguese(from.name)} (${from.side === 'attacker' ? 'seu' : 'do oponente'})`;
    if (result?.field?.weatherFrom) out.push(`${WEATHER_PT[result.field.weather] ?? result.field.weather} por ${whose(result.field.weatherFrom)} (${ability(result.field.weatherFrom)}).`);
    if (result?.field?.terrainFrom) out.push(`${TERRAIN_PT[result.field.terrain] ?? result.field.terrain} por ${whose(result.field.terrainFrom)} (${ability(result.field.terrainFrom)}).`);
    return out;
  }
  function noAttackText(id: number, moveIds: number[]) {
    const name = dex.species.get(id)!.name;
    const moveNames = moveIds.map(m => dex.moves.get(m)?.name).filter(Boolean);
    if (moveNames.length === 1 && dex.moves.get(moveIds[0])?.english === 'Transform') return `${name} aprende apenas ${moveNames[0]}, que copia o oponente; isso não pode ser calculado. Adicione golpes em Editar set para comparar.`;
    return `${name} não tem golpe de dano sugerido. Adicione golpes em Editar set para comparar.`;
  }
  function drawMatchup() {
    const box = $('matchup');
    const foes = opponentSets();
    const id = selectedMine();
    if (!foes.length || id == null) { box.innerHTML = ''; return; }
    const foe = foes[foeIndex] ?? foes[0];
    const me = mine(id);
    const f = calcField('out');
    const out = safeMatchup(me.calc, foe.set, f);
    const back = safeMatchup(foe.set, me.calc, calcField('back'));
    const speed = safeSpeed(me.calc, foe.set, f);
    const myName = dex.species.get(id)!.name;
    const speedText = !speed ? '' : speed.faster === 'tie'
      ? `Empate de Velocidade em ${speed.aSpeed}: qualquer um pode agir primeiro`
      : `${escape(speed.faster === 'a' ? myName : foe.label)} age primeiro · Velocidade ${speed.aSpeed} vs ${speed.bSpeed}${speed.trickRoom ? ' (Sala de Truques)' : ''}`;
    const speedFlags = [...(speed?.caveats ?? [])];
    const notes = [...new Set([...(out?.notes ?? []), ...(back?.notes ?? [])].filter((n: string) => !/ \((?:checked in game|verificado no jogo)\)\.$/.test(n)))];
    const auto = [...new Set([...fieldSourceText(out)])];
    const damaging = me.calc.moveIds.some((m: number) => dex.moves.get(m)?.cat !== 'Status');
    const team = teamIds();
    box.innerHTML = `<div class="tb-bc-section-head"><h3 id="tb-bc-matchup-heading">Confronto</h3>
        ${team.length > 1 ? `<div class="tb-bc-mine" role="group" aria-label="Seus Pokémon">${team.map(m => `<button type="button" data-bc-mine="${m}" aria-pressed="${m === id}" aria-label="${escape(dex.species.get(m)!.name)}">${host.art(m, 'sm')}</button>`).join('')}</div>` : ''}</div>
      <div class="tb-bc-versus">
        <div>${host.art(id, 'md')}<span><strong>${escape(myName)}</strong><small>Nv. ${me.calc.level} · ${out ? `${out.attacker.maxHP} PS` : ''}</small></span></div>
        <span class="tb-bc-vs" aria-hidden="true">vs</span>
        <div>${host.art(foe.speciesId, 'md')}<span><strong>${escape(foe.label)}</strong><small>Nv. ${foe.set.level} · ${out ? `${out.defender.maxHP} PS` : ''}</small></span></div>
      </div>
      ${speed ? `<p class="tb-bc-speed"><span aria-hidden="true">⚡</span> ${speedText}${speedFlags.length ? ` <span class="tb-bc-flag" title="${escape(speedFlags.join(' '))}"><span aria-hidden="true">⚠</span><span class="sr-only">Nota: ${escape(speedFlags.join(' '))}</span></span>` : ''}</p>` : ''}
      ${auto.length || notes.length ? `<p class="tb-bc-hint">${[...auto, ...notes].map(n => escape(inPortuguese(n))).join(' ')}</p>` : ''}
      <div class="tb-bc-columns">
        <section aria-label="Seus golpes"><h4>Seus golpes <span>contra ${escape(foe.label)}</span></h4>${me.suggestedMoves ? `<p class="tb-bc-suggested">${escape(damaging ? 'Golpes sugeridos: os ataques mais fortes até este nível, incluindo golpes aprendidos antes de evoluir. Altere em Editar set.' : noAttackText(id, me.calc.moveIds))}</p>` : ''}${moveList(out, 'mine')}</section>
        <section aria-label="Golpes do oponente"><h4>Golpes do oponente <span>contra ${escape(myName)}</span></h4>${moveList(back, 'theirs')}</section>
      </div>`;
    host.wireImages(box);
  }
  const renderMatchup = () => keepFocus(drawMatchup);

  // ------------------------------------------------------------------ set editor
  function options(list: Array<[string | number, string]>, value: unknown) {
    return list.map(([v, label]) => `<option value="${escape(v)}"${String(v) === String(value ?? '') ? ' selected' : ''}>${escape(label)}</option>`).join('');
  }
  function evolutionNote(speciesId: number, level: number) {
    const evo = evolutionLevel(dex, speciesId);
    if (!evo || level >= evo.level) return '';
    return `${dex.species.get(speciesId)!.name} normalmente evolui no Nv. ${evo.level}${evo.exact ? '' : ' ou depois'}.`;
  }
  function formNote(set: Any) {
    const form = calc.battlesAs(set);
    if (!form.changed) return null;
    return { text: `Segurando ${dex.items.get(set.itemId)?.name}: batalha como ${form.name}${form.abilityId ? ` com ${dex.abilities.get(form.abilityId)?.name}` : ''}.`, form };
  }
  function setFields(who: string, speciesId: number, resolved: Any, levelHint: string, condition = true, foe: Any = null) {
    const s = resolved.calc;
    const evo = foe ? '' : evolutionNote(speciesId, s.level);
    const form = formNote(s);
    const learnable = learnableMoves(dex, speciesId);
    const listId = `tb-bc-moves-${who}`;
    const natureLabel = (n: Any[]) => {
      const pt = NATURE_PT[n[0]] ?? n[0];
      return n[1] ? `${pt} (+${STAT_PT[n[1]]} −${STAT_PT[n[2]]})` : `${pt} (neutra)`;
    };
    const natures: Array<[string, string]> = NATURES.map(n => [n[0], natureLabel(n)]);
    if (foe && !foe.nature) natures.unshift(['', 'Gerada pelo jogo (neutra)']);
    const levelNote = foe ? s.level === foe.level ? 'Dos dados do jogo' : `Dados do jogo: Nv. ${foe.level}` : resolved.autoLevel ? `Nv. ${s.level}: ${levelHint}` : 'Limpe para igualar ao oponente';
    const movesLegend = foe
      ? foe.moveIds.length === s.moveIds.length && foe.moveIds.every((m: number, i: number) => m === s.moveIds[i]) ? '<span class="tb-bc-chip">Dados do jogo</span>' : `<button type="button" class="tb-bc-link" data-bc-reset-moves="${who}">Usar golpes do jogo</button>`
      : resolved.suggestedMoves ? '<span class="tb-bc-chip">Golpes sugeridos</span>' : `<button type="button" class="tb-bc-link" data-bc-reset-moves="${who}">Usar golpes sugeridos</button>`;
    const unusual = foe && learnable.length ? s.moveIds.filter((m: number) => !learnable.includes(m)).map((m: number) => dex.moves.get(m)?.name).filter(Boolean) : [];
    const evTotal = STATS.reduce((sum: number, st: string) => sum + (s.evs[st] ?? 0), 0);
    const moveNote = foe
      ? `${unusual.length ? `Fora do learnset normal: ${unusual.join(', ')}. ` : ''}Pokémon de treinadores podem ter golpes fora do learnset normal, então qualquer golpe é aceito.`
      : learnable.length ? `${learnable.length} golpes que pode aprender neste jogo` : 'Sem dados de learnset: qualquer golpe é aceito.';
    return `
      <label>Nível<input type="number" min="1" max="100" inputmode="numeric" data-bc-field="${who}:level" value="${resolved.autoLevel ? '' : s.level}" placeholder="${foe ? foe.level : s.level}" /><small>${escape(levelNote)}</small>${evo ? `<small class="tb-bc-evo">${escape(evo)}</small>` : ''}</label>
      <label>Natureza<select data-bc-field="${who}:nature">${options(natures, s.nature ?? (foe ? '' : 'Hardy'))}</select></label>
      <label>Habilidade<select data-bc-field="${who}:ability">${options(resolved.abilityChoices.map((a: number) => [a, `${dex.abilities.get(a)?.name ?? a}${a === dex.species.get(speciesId)?.hiddenAbilityId && !dex.species.get(speciesId)?.abilityIds.includes(a) ? ' (oculta)' : ''}`]), s.abilityId)}</select>${form ? `<small>${escape(form.text)}</small>` : ''}</label>
      <label>Item segurado<input list="tb-bc-items" data-bc-field="${who}:item" value="${escape(s.itemId ? dex.items.get(s.itemId)?.name : '')}" placeholder="Sem item" autocomplete="off" /></label>
      <fieldset class="tb-bc-wide tb-bc-moves-edit"><legend>Golpes ${movesLegend}</legend>
        ${[0, 1, 2, 3].map(i => `<input list="${listId}" data-bc-field="${who}:move${i}" aria-label="Golpe ${i + 1}" value="${escape(s.moveIds[i] ? dex.moves.get(s.moveIds[i])?.name : '')}" placeholder="—" autocomplete="off" />`).join('')}
        <datalist id="${listId}">${learnable.map(m => `<option value="${escape(dex.moves.get(m)!.name)}"></option>`).join('')}</datalist>
        <small${unusual.length ? ' class="tb-bc-evo"' : ''}>${escape(moveNote)}</small></fieldset>
      <details class="tb-bc-advanced tb-bc-wide" data-bc-details="${who}-advanced"><summary>Avançado <span>${condition ? 'IVs, EVs, PS, status, estágios' : 'IVs, EVs'}</span></summary>
        <div class="tb-bc-stats" role="group" aria-label="IVs e EVs">
          <span></span>${STATS.map(st => `<span class="tb-bc-stat-label">${STAT_PT[st]}</span>`).join('')}
          <span class="tb-bc-stat-label">IVs</span>${STATS.map(st => `<input type="number" min="0" max="31" inputmode="numeric" aria-label="IV de ${STAT_PT[st]}" data-bc-field="${who}:iv:${st}" value="${s.ivs[st]}" />`).join('')}
          <span class="tb-bc-stat-label">EVs</span>${STATS.map(st => `<input type="number" min="0" max="255" step="4" inputmode="numeric" aria-label="EV de ${STAT_PT[st]}" data-bc-field="${who}:ev:${st}" value="${s.evs[st]}" />`).join('')}
        </div>
        ${foe && evTotal > EV_TOTAL ? `<p class="tb-bc-hint tb-bc-evo">Os EVs somam ${evTotal}, acima do limite normal de ${EV_TOTAL}. Treinadores neste jogo podem ter mais, então o valor é aceito.</p>` : ''}
        ${condition ? `<div class="tb-bc-form">${conditionFields(who, s)}</div>` : ''}
      </details>`;
  }

  function setSummary(id: number, resolved: Any) {
    const s = resolved.calc;
    const form = formNote(s)?.form;
    return [`Nv. ${s.level}${resolved.autoLevel ? ' (auto)' : ''}`, NATURE_PT[s.nature ?? 'Hardy'] ?? s.nature ?? 'Robusta',
      form ? `batalha como ${form.name}` : '', dex.abilities.get(form?.abilityId ?? s.abilityId)?.name,
      s.itemId ? dex.items.get(s.itemId)?.name : 'sem item', resolved.suggestedMoves ? 'golpes sugeridos' : 'seus golpes',
      evolutionNote(id, s.level)].filter(Boolean).join(' · ');
  }
  function drawSetEditor() {
    const box = $<HTMLDetailsElement>('set');
    const id = selectedMine();
    if (id == null || !opponentSets().length) { box.hidden = true; return; }
    box.hidden = false;
    const mon = dex.species.get(id)!;
    const resolved = mine(id);
    const ctx = contextLevel();
    const open = box.open;
    box.innerHTML = `<summary>Editar set de ${escape(mon.name)} <span>${escape(setSummary(id, resolved))}</span></summary>
      <div class="tb-bc-form">${setFields('mine', id, resolved, ctx.why)}</div>
      <div class="tb-bc-row">
        <button type="button" class="tb-bc-button" data-bc-copy-set>Copiar como texto Showdown</button>
        <button type="button" class="tb-bc-button tb-bc-quiet" data-bc-reset-set${host.sets()[id] ? '' : ' disabled'}>Restaurar padrão</button>
      </div>`;
    box.open = open;
  }
  const renderSetEditor = () => keepFocus(drawSetEditor);

  function drawField() {
    const box = $<HTMLDetailsElement>('field');
    if (!opponentSets().length) { box.hidden = true; return; }
    box.hidden = false;
    const f = calcField();
    const sideBoxes = (side: 'mine' | 'theirs') => `<fieldset><legend>${side === 'mine' ? 'Seu lado' : 'Lado do oponente'}</legend>
      ${SIDE_TOGGLES.map(([key, label]) => `<label class="tb-bc-check"><input type="checkbox" data-bc-side="${side}:${key}"${field[side][key] ? ' checked' : ''} />${label}</label>`).join('')}
      <label>Spikes<select data-bc-side="${side}:spikes">${options([[0, 'Nenhum'], [1, '1 camada'], [2, '2 camadas'], [3, '3 camadas']], field[side].spikes ?? 0)}</select></label></fieldset>`;
    const gameTypeLabel = f.gameType === 'Doubles' ? 'Em dupla' : 'Individual';
    const active = [gameTypeLabel, field.weather && field.weather !== 'none' ? (WEATHER_PT[field.weather] ?? field.weather) : '', field.terrain && field.terrain !== 'none' ? (TERRAIN_PT[field.terrain] ?? field.terrain) : '',
      f.gameType === 'Doubles' && field.spread ? (field.spread === '1' ? 'golpes em área acertam um' : 'golpes em área acertam dois') : '',
      field.trickRoom ? 'Sala de Truques' : '', field.gravity ? 'Gravidade' : '', field.crit ? 'acertos críticos' : '',
      ...['mine', 'theirs'].flatMap(side => SIDE_TOGGLES.filter(([key]) => field[side][key]).map(([, label]) => `${label} (${side === 'mine' ? 'você' : 'oponente'})`))].filter(Boolean);
    const open = box.open;
    box.innerHTML = `<summary>Campo <span>${escape(active.join(' · '))}</span></summary>
      <div class="tb-bc-form">
        <label>Batalha<select data-bc-global="format">${options([['', `Automático (${f.gameType === 'Doubles' && !field.format ? 'batalha em dupla' : 'batalha individual'})`], ['Singles', 'Batalha individual'], ['Doubles', 'Batalha em dupla']], field.format)}</select></label>
        <label>Golpes em área<select data-bc-global="spread"${f.gameType === 'Doubles' ? '' : ' disabled'}>${options([['', 'Automático (por Pokémon restantes)'], ['2', 'Acertar dois Pokémon (×0,75)'], ['1', 'Acertar um Pokémon (dano total)']], field.spread)}</select><small>Batalhas em dupla: golpes como Earthquake ou Surf causam 75% de dano quando atingem mais de um Pokémon. No automático, causa dano total quando há apenas um Pokémon do lado.</small></label>
        <label>Clima<select data-bc-global="weather">${options([['', 'Automático (por habilidades)'], ['none', 'Nenhum (ignorar habilidades)'], ...WEATHERS.map(w => [w, WEATHER_PT[w] ?? w] as [string, string])], field.weather)}</select></label>
        <label>Terreno<select data-bc-global="terrain">${options([['', 'Automático (por habilidades)'], ['none', 'Nenhum (ignorar habilidades)'], ...TERRAINS.map(t => [t, TERRAIN_PT[t] ?? t] as [string, string])], field.terrain)}</select></label>
        <div class="tb-bc-checks">
          <label class="tb-bc-check"><input type="checkbox" data-bc-global="crit"${field.crit ? ' checked' : ''} />Acertos críticos</label>
          <label class="tb-bc-check"><input type="checkbox" data-bc-global="trickRoom"${field.trickRoom ? ' checked' : ''} />Sala de Truques</label>
          <label class="tb-bc-check"><input type="checkbox" data-bc-global="gravity"${field.gravity ? ' checked' : ''} />Gravidade</label>
        </div>
        ${sideBoxes('mine')}${sideBoxes('theirs')}
      </div>
      <p class="tb-bc-hint">Clima, terreno e Aurora Veil de habilidades como Drought entram automaticamente; o confronto avisa quando isso ocorre. “Nenhum” também ignora habilidades de entrada. Stealth Rock e Spikes contam na chance de KO daquele lado.</p>`;
    box.open = open;
  }
  const renderField = () => keepFocus(drawField);

  function renderIO() {
    const box = $<HTMLDetailsElement>('io');
    const open = box.open;
    box.innerHTML = `<summary>Importar / exportar <span>texto Showdown</span></summary>
      <p class="tb-bc-hint">Cole um ou mais sets no formato Showdown para substituir sua equipe. Os nomes seguem a Pokédex deste guia (grafias do Showdown como “Raichu-Alola” também funcionam). Um set sem “Level:” segue o nível do oponente.</p>
      <label class="sr-only" for="tb-bc-import">Texto Showdown</label>
      <textarea id="tb-bc-import" rows="6" spellcheck="false" placeholder="Venusaur @ Miracle Seed&#10;Ability: Overgrow&#10;Level: 30&#10;Modest Nature&#10;- Giga Drain"></textarea>
      <div class="tb-bc-row">
        <button type="button" class="tb-bc-button" data-bc-import>Importar como minha equipe</button>
        <button type="button" class="tb-bc-button tb-bc-quiet" data-bc-import-member>Aplicar ao Pokémon selecionado</button>
        <button type="button" class="tb-bc-button tb-bc-quiet" data-bc-export>Copiar minha equipe como texto</button>
      </div>
      <div id="tb-bc-io-result" role="alert"></div>`;
    box.open = open;
  }

  // Shared datalists: items and all species (custom opponent).
  const lists = document.createElement('div');
  lists.innerHTML = `<datalist id="tb-bc-items">${[...dex.items.values()].sort((a: Any, b: Any) => a.name.localeCompare(b.name)).map((i: Any) => `<option value="${escape(i.name)}"></option>`).join('')}</datalist>
    <datalist id="tb-bc-species">${[...dex.species.values()].map((s: Any) => `<option value="${escape(s.name)}"></option>`).join('')}</datalist>`;
  panel.append(lists);

  function renderResults() { renderOverview(); renderMatchup(); }
  function renderAll() { renderFoe(); renderTeam(); renderResults(); renderSetEditor(); renderField(); }
  /** Announces the selected matchup through the planner's status line (the panel itself is not a live region). */
  function announceMatchup() {
    const id = selectedMine();
    const foe = opponentSets()[foeIndex];
    if (id != null && foe) host.status(`Confronto: seu ${dex.species.get(id)!.name} contra ${foe.label}.`);
  }
  function announceOpponent() {
    const opp = host.opponent();
    const t = opp?.trainer != null ? trainerById.get(opp.trainer) : null;
    const sets = opponentSets();
    if (t) host.status(`Oponente: ${t.label}, ${t.levelText}, ${sets.length} Pokémon.`);
    else if (opp?.species) host.status(`Oponente: ${dex.species.get(opp.species)?.name ?? 'um Pokémon'}.`);
  }

  // ------------------------------------------------------------------ editing
  function updateSet(who: string, key: string, raw: string, input: HTMLInputElement | HTMLSelectElement) {
    const opp = host.opponent();
    const speciesId = who === 'mine' ? selectedMine() : opp?.species;
    if (speciesId == null) return;
    const saved = { ...(who === 'mine' ? host.sets()[speciesId] : opp.set) };
    const resolved = who === 'mine' ? mine(speciesId) : resolveSet(dex, speciesId, opp.set, { level: DEFAULT_LEVEL });
    const [field1, stat] = key.split(':');
    const num = Number(raw);
    let error = '';
    if (field1 === 'level') { if (raw === '') delete saved.level; else if (num >= 1 && num <= 100) saved.level = Math.round(num); else error = 'O nível deve estar entre 1 e 100.'; }
    else if (field1 === 'nature') saved.nature = raw;
    else if (field1 === 'ability') saved.ability = num;
    else if (field1 === 'item') {
      if (!raw.trim()) delete saved.item;
      else { const item = dex.itemByName.get(normalizeName(raw)); if (item) saved.item = item; else error = `“${raw}” não é um item deste jogo.`; }
    } else if (field1.startsWith('move')) {
      const index = Number(field1.slice(4));
      const moves = [...resolved.calc.moveIds];
      if (!raw.trim()) moves.splice(index, 1);
      else {
        const move = dex.moveByName.get(normalizeName(raw));
        const learnable = learnableMoves(dex, speciesId);
        if (!move) error = `“${raw}” não é um golpe deste jogo.`;
        else if (learnable.length && !learnable.includes(move)) error = `${dex.species.get(speciesId)!.name} não aprende ${dex.moves.get(move).name} neste jogo.`;
        else if (moves.some((m, i) => m === move && i !== index)) error = `${dex.species.get(speciesId)!.name} já conhece ${dex.moves.get(move).name}.`;
        else moves[index] = move;
      }
      if (!error) saved.moves = [...new Set(moves.filter(Boolean))];
    } else if (field1 === 'iv' || field1 === 'ev') {
      const max = field1 === 'iv' ? 31 : 255;
      if (!(num >= 0 && num <= max) || raw === '') error = `${field1 === 'iv' ? 'IVs' : 'EVs'} devem estar entre 0 e ${max}.`;
      else {
        saved[`${field1}s`] = { ...(saved[`${field1}s`] ?? {}), [stat]: Math.round(num) };
        const total = STATS.reduce((sum: number, st: string) => sum + (saved.evs?.[st] ?? 0), 0);
        if (field1 === 'ev' && who === 'mine' && total > EV_TOTAL) error = `Os EVs somam ${total}; o máximo por Pokémon é ${EV_TOTAL}.`;
      }
    } else if (field1 === 'hp') { if (num >= 1 && num <= 100) saved.hp = Math.round(num) === 100 ? undefined : Math.round(num); else error = 'PS deve estar entre 1 e 100%.'; }
    else if (field1 === 'status') saved.status = raw || undefined;
    else if (field1 === 'boost') saved.boosts = { ...(saved.boosts ?? {}), [stat]: num };
    input.setAttribute('aria-invalid', String(!!error));
    if (error) { host.status(error); input.title = error; return; }
    input.removeAttribute('title');
    const compact = compactSet(dex, speciesId, saved);
    if (who === 'mine') host.setSet(speciesId, compact);
    else host.setOpponent({ species: speciesId, set: compact ?? undefined });
    renderResults();
    if (who === 'foe') renderFoe();
    renderSetEditor();
  }
  function updateTrainerFoe(key: string, raw: string, input: HTMLInputElement | HTMLSelectElement) {
    const opp = host.opponent();
    const t = opp?.trainer != null ? trainerById.get(opp.trainer) : null;
    const mon = t?.mons[foeIndex];
    if (!t || !mon) return;
    const slot = `${t.id}:${foeIndex}`;
    const base = calc.fromTrainerMon(mon);
    const edit = { ...(foeEdits[slot] ?? {}) };
    const current = applyFoeEdit(base, edit, FOE_CAVEATS);
    const [field1, stat] = key.split(':');
    const num = Number(raw);
    let error = '';
    if (field1 === 'level') { if (raw === '') delete edit.level; else if (num >= 1 && num <= 100) edit.level = Math.round(num); else error = 'O nível deve estar entre 1 e 100.'; }
    else if (field1 === 'nature') edit.nature = raw || null;
    else if (field1 === 'ability') edit.ability = num;
    else if (field1 === 'item') {
      if (!raw.trim()) edit.item = 0;
      else { const item = dex.itemByName.get(normalizeName(raw)); if (item) edit.item = item; else error = `“${raw}” não é um item deste jogo.`; }
    } else if (field1.startsWith('move')) {
      const index = Number(field1.slice(4));
      const moves = [...current.moveIds];
      if (!raw.trim()) moves.splice(index, 1);
      else {
        const move = dex.moveByName.get(normalizeName(raw));
        if (!move) error = `“${raw}” não é um golpe deste jogo.`;
        else if (moves.some((m: number, i: number) => m === move && i !== index)) error = `${dex.species.get(mon.id)?.name} já conhece ${dex.moves.get(move).name}.`;
        else moves[index] = move;
      }
      if (!error) edit.moves = [...new Set(moves.filter(Boolean))];
    } else if (field1 === 'iv' || field1 === 'ev') {
      const max = field1 === 'iv' ? 31 : 255;
      if (!(num >= 0 && num <= max) || raw === '') error = `${field1 === 'iv' ? 'IVs' : 'EVs'} devem estar entre 0 e ${max}.`;
      else edit[`${field1}s`] = { ...(edit[`${field1}s`] ?? {}), [stat]: Math.round(num) };
    } else if (field1 === 'hp') { if (num >= 1 && num <= 100) edit.hp = Math.round(num); else error = 'PS deve estar entre 1 e 100%.'; }
    else if (field1 === 'status') edit.status = raw;
    else if (field1 === 'boost') edit.boosts = { ...(edit.boosts ?? {}), [stat]: num };
    input.setAttribute('aria-invalid', String(!!error));
    if (error) { host.status(error); input.title = error; return; }
    input.removeAttribute('title');
    if (edit.nature === null) delete edit.nature;
    const clean = cleanFoeEdit(base, edit);
    if (clean) foeEdits[slot] = clean; else delete foeEdits[slot];
    renderFoe(); renderResults();
  }
  function resetTrainerFoe(all: boolean) {
    const opp = host.opponent();
    if (opp?.trainer == null) return;
    for (const slot of Object.keys(foeEdits)) if (all ? slot.startsWith(`${opp.trainer}:`) : slot === `${opp.trainer}:${foeIndex}`) delete foeEdits[slot];
    renderFoe(); renderResults();
    const name = opponentSets()[foeIndex]?.label;
    host.status(all ? 'A equipe inteira voltou para os dados do jogo.' : `${name} voltou para os dados do jogo.`);
    $('foe').querySelector<HTMLElement>('[data-bc-details="tfoe-set"] > summary')?.focus();
  }

  async function copy(text: string, done: string) {
    try { await navigator.clipboard.writeText(text); host.status(done); return true; }
    catch {
      const area = $<HTMLTextAreaElement>('io').querySelector('textarea');
      if (area) { $<HTMLDetailsElement>('io').open = true; area.value = text; area.focus(); area.select(); }
      host.status('Copie o texto selecionado.');
      return false;
    }
  }
  function ioResult(errors: string[], warnings: string[], done = '') {
    const box = $('io-result');
    box.innerHTML = `${errors.length ? `<ul class="tb-bc-errors">${errors.map(e => `<li>${escape(e)}</li>`).join('')}</ul>` : ''}
      ${warnings.length ? `<ul class="tb-bc-warnings">${warnings.map(w => `<li>${escape(w)}</li>`).join('')}</ul>` : ''}${done ? `<p class="tb-bc-done">${escape(done)}</p>` : ''}`;
  }

  // ------------------------------------------------------------------ events
  panel.addEventListener('click', event => {
    const target = event.target as HTMLElement;
    const button = target.closest<HTMLButtonElement>('button');
    if (!button || button.disabled) return;
    const d = button.dataset;
    if (d.bcTrainer) {
      host.setOpponent({ trainer: Number(d.bcTrainer) }, true); picking = false; foeIndex = 0; expanded.clear();
      renderAll(); announceOpponent();
      $('foe').querySelector<HTMLElement>('[data-bc-change]')?.focus();
    } else if (d.bcChange !== undefined) { picking = true; renderFoe(); $<HTMLInputElement>('query').focus(); }
    else if (d.bcCancel !== undefined) { picking = false; renderFoe(); $('foe').querySelector<HTMLElement>('[data-bc-change]')?.focus(); }
    else if (d.bcAny !== undefined) {
      const current = host.opponent();
      host.setOpponent(current?.species ? current : { species: selectedMine() ?? 25 }, !current?.species); picking = false; foeIndex = 0;
      renderAll(); announceOpponent(); panel.querySelector<HTMLElement>('[data-bc-foe-species]')?.focus();
    } else if (d.bcMore !== undefined) { shown += PAGE; renderPicker(); }
    else if (d.bcFoe) { foeIndex = Number(d.bcFoe); expanded.clear(); renderFoe(); renderResults(); announceMatchup(); }
    else if (d.bcMine || d.bcMember) { host.setActive(Number(d.bcMine || d.bcMember)); expanded.clear(); renderTeam(); renderResults(); renderSetEditor(); announceMatchup(); }
    else if (d.bcAdd !== undefined) openMemberPicker(null);
    else if (d.bcSwap) {
      if (memberPicking?.replace === Number(d.bcSwap)) closeMemberPicker(`[data-bc-swap="${d.bcSwap}"]`);
      else openMemberPicker(Number(d.bcSwap));
    } else if (d.bcMemberCancel !== undefined) {
      const back = memberPicking?.replace != null ? `[data-bc-swap="${memberPicking.replace}"]` : '[data-bc-add]';
      closeMemberPicker(back);
    } else if (d.bcMemberMore !== undefined) { memberShown += PAGE; renderTeam(); }
    else if (d.bcJoin) {
      const id = Number(d.bcJoin);
      const old = memberPicking?.replace ?? null;
      if (!host.replaceMember(old, id)) return;
      const name = dex.species.get(id)!.name;
      memberPicking = null; memberQuery = ''; expanded.clear();
      // The new member is selected and its set editor opened: change its set straight away.
      $<HTMLDetailsElement>('set').open = true;
      renderAll();
      host.status(old != null ? `${dex.species.get(old)?.name} trocado por ${name}. O oponente não mudou.` : `${name} adicionado. ${teamIds().length} de ${TEAM_SIZE} vagas preenchidas.`);
      (panel.querySelector<HTMLElement>(`[data-bc-member="${id}"]`) ?? panel.querySelector<HTMLElement>('#tb-bc-set > summary'))?.focus();
    } else if (d.bcRemove) {
      const id = Number(d.bcRemove);
      const index = teamIds().indexOf(id);
      if (memberPicking?.replace === id) memberPicking = null;
      host.removeMember(id); expanded.clear();
      renderAll();
      host.status(`${dex.species.get(id)?.name} removido da sua equipe.`);
      const team = teamIds();
      panel.querySelector<HTMLElement>(team.length ? `[data-bc-member="${team[Math.min(index, team.length - 1)]}"]` : '[data-bc-add]')?.focus();
    } else if (d.bcResetFoe !== undefined || d.bcResetFoes !== undefined) resetTrainerFoe(d.bcResetFoes !== undefined);
    else if (d.bcCell) {
      const [id, j] = d.bcCell.split(':').map(Number);
      host.setActive(id); foeIndex = j; expanded.clear(); renderFoe(); renderResults(); renderSetEditor(); announceMatchup();
      $('matchup').scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
      $('matchup').querySelector<HTMLElement>('[data-bc-move]')?.focus({ preventScroll: true });
    } else if (d.bcMove) {
      const open = !expanded.has(d.bcMove);
      if (open) expanded.add(d.bcMove); else expanded.delete(d.bcMove);
      button.setAttribute('aria-expanded', String(open));
      const detail = panel.querySelector<HTMLElement>(`#${button.getAttribute('aria-controls')}`);
      if (detail) detail.hidden = !open;
    } else if (d.bcResetMoves) {
      if (d.bcResetMoves === 'tfoe') {
        const opp = host.opponent(); const slot = `${opp?.trainer}:${foeIndex}`;
        const edit = { ...(foeEdits[slot] ?? {}) }; delete edit.moves;
        if (Object.keys(edit).length) foeEdits[slot] = edit; else delete foeEdits[slot];
        renderFoe(); renderResults(); host.status('Golpes do jogo restaurados.');
        panel.querySelector<HTMLElement>('[data-bc-field="tfoe:move0"]')?.focus();
        return;
      }
      if (d.bcResetMoves === 'mine') { const id = selectedMine(); if (id == null) return; const s = { ...(host.sets()[id] ?? {}) }; delete s.moves; host.setSet(id, compactSet(dex, id, s)); renderSetEditor(); panel.querySelector<HTMLElement>('[data-bc-field="mine:move0"]')?.focus(); }
      else { const opp = host.opponent(); const s = { ...(opp.set ?? {}) }; delete s.moves; host.setOpponent({ species: opp.species, set: compactSet(dex, opp.species, s) ?? undefined }); renderFoe(); }
      renderResults(); host.status('Golpes sugeridos restaurados.');
    } else if (d.bcResetSet !== undefined) {
      const id = selectedMine(); if (id == null) return;
      host.setSet(id, null); renderSetEditor(); renderResults(); host.status(`Set de ${dex.species.get(id)!.name} restaurado ao padrão.`);
      $('set').querySelector<HTMLElement>('summary')?.focus();
    } else if (d.bcCopySet !== undefined) {
      const id = selectedMine(); if (id == null) return;
      void copy(exportShowdown(dex, id, mine(id)), `Set de ${dex.species.get(id)!.name} copiado como texto Showdown.`);
    } else if (d.bcExport !== undefined) {
      const text = teamIds().map(id => exportShowdown(dex, id, mine(id))).join('\n\n');
      if (!text) { ioResult(['Sua equipe está vazia.'], []); return; }
      void copy(text, 'Equipe copiada como texto Showdown.').then(ok => ioResult([], [], ok ? 'Equipe copiada como texto Showdown.' : 'Copie o texto selecionado.'));
    } else if (d.bcImport !== undefined || d.bcImportMember !== undefined) {
      const text = $<HTMLTextAreaElement>('import').value;
      const result = importShowdown(dex, text, { canUse: (id: number) => host.canJoin(id) });
      const errors = [...result.errors];
      for (const entry of result.sets) if (!host.canJoin(entry.speciesId)) errors.push(`${entry.name} não pode entrar no montador: não há forma documentada de obtê-lo neste jogo.`);
      if (d.bcImportMember !== undefined) {
        const id = selectedMine();
        if (id == null) errors.push('Adicione um Pokémon à sua equipe primeiro.');
        else if (result.sets.length !== 1) errors.push('Cole exatamente um set para aplicar ao Pokémon selecionado.');
        else if (result.sets[0].speciesId !== id) errors.push(`Este set é de ${result.sets[0].name}, mas ${dex.species.get(id)!.name} está selecionado.`);
        if (errors.length) { ioResult(errors, result.warnings); return; }
        host.setSet(id!, result.sets[0].set); renderSetEditor(); renderResults();
        ioResult([], result.warnings, `Set aplicado em ${result.sets[0].name}.`); return;
      }
      if (result.sets.length > 6) errors.push('Uma equipe pode ter no máximo seis Pokémon.');
      const ids = result.sets.map(entry => entry.speciesId);
      if (new Set(ids).size !== ids.length) errors.push('Cada Pokémon só pode aparecer uma vez no montador.');
      if (errors.length) { ioResult(errors, result.warnings); return; }
      host.replaceTeam(ids, Object.fromEntries(result.sets.map(entry => [entry.speciesId, entry.set])));
      renderAll(); ioResult([], result.warnings, `${ids.length} Pokémon importados. Nada fora da equipe foi alterado.`);
    }
  });
  panel.addEventListener('input', event => {
    const input = event.target as HTMLInputElement;
    if (input.id === 'tb-bc-query') {
      query = input.value; shown = PAGE;
      renderPicker();
    } else if (input.id === 'tb-bc-member-query') {
      memberQuery = input.value; memberShown = PAGE;
      renderTeam();
      // Announced through the page's status line: the count itself is redrawn on every keystroke.
      host.status($('member-count').textContent ?? '');
    }
  });
  panel.addEventListener('change', event => {
    const input = event.target as HTMLInputElement;
    // A typed field fires "change" as focus leaves it: re-render once focus has reached the next control, so
    // keepFocus can put it back there (Tab keeps working).
    if (input.tagName === 'INPUT' && input.type !== 'checkbox') setTimeout(() => onChange(input), 0);
    else onChange(input);
  });
  function onChange(input: HTMLInputElement) {
    const d = input.dataset;
    if (d.bcField) {
      const [who, ...rest] = d.bcField.split(':');
      if (who === 'tfoe') updateTrainerFoe(rest.join(':'), input.value, input);
      else updateSet(who, rest.join(':'), input.value, input);
    } else if (d.bcGlobal) {
      field[d.bcGlobal] = input.type === 'checkbox' ? input.checked : input.value;
      renderResults(); refreshFieldSummary();
    } else if (d.bcSide) {
      const [side, key] = d.bcSide.split(':');
      field[side] = { ...field[side], [key]: input.type === 'checkbox' ? input.checked : Number(input.value) };
      renderResults(); refreshFieldSummary();
    } else if (input.hasAttribute('data-bc-foe-species')) {
      const ids = dex.speciesByName.get(normalizeName(input.value)) ?? [];
      if (!ids.length) { input.setAttribute('aria-invalid', 'true'); host.status(`“${input.value}” não é um Pokémon deste jogo.`); return; }
      input.setAttribute('aria-invalid', 'false');
      host.setOpponent({ species: ids[0] }, true); foeIndex = 0; renderFoe(); renderResults(); renderSetEditor(); announceOpponent();
    }
  }
  function refreshFieldSummary() { renderField(); }

  renderAll(); renderIO();
  if (!host.opponent()) $<HTMLInputElement>('query')?.focus({ preventScroll: true });

  return {
    /** The team, active member or opponent changed outside the calculator. */
    refresh() { renderAll(); },
    /** Opens "Sua equipe"'s species picker for a free slot (the Team Builder's empty slots use it). */
    openMemberPicker() { if (teamIds().length < TEAM_SIZE) openMemberPicker(null); },
    selectOpponent(opponent: Any) {
      if (opponent?.trainer != null && !trainerById.has(opponent.trainer)) { host.status('A equipe desse treinador não foi encontrada. Escolha um oponente abaixo.'); host.setOpponent(null); picking = true; }
      else if (opponent?.species && !dex.species.has(opponent.species)) { host.status('Esse Pokémon não foi encontrado. Escolha um oponente abaixo.'); host.setOpponent(null); picking = true; }
      else { host.setOpponent(opponent); picking = false; }
      foeIndex = 0; renderAll();
    },
  };
}
