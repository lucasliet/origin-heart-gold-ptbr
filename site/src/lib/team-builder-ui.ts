import { TEAM_SIZE, filterCatalog, availableTeamPokemon } from './team-builder.mjs';
import { STORAGE_KEY_V2, loadStoredState, saveStoredState, parseStateHash, stateHash, sanitizeSets, sanitizeSet, sanitizeOpponent, replaceMember, removeMember, opponentHash } from './team-builder-state.mjs';
import { encounterChance } from './encounter-format.mjs';
import { referenceArtwork } from '../../../work/save-editor/src/ui/artwork';
import { formatTimeHints } from './time-hints.mjs';
import { formatCatchHint } from './catch-hints.mjs';
import { formatEncounterHints } from './encounter-hints.mjs';

type Mon = { id: number; name: string; slug: string; baseSpeciesId: number; formId: number; types: string[]; region: string; stats: number[]; abilities: string[]; hidden: string | null; availability: string };
export const escape = (value: unknown) => String(value ?? '').replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]!);
const TYPE_PT: Record<string, string> = {
  Normal: 'Normal', Fighting: 'Lutador', Flying: 'Voador', Poison: 'Veneno', Ground: 'Terra',
  Rock: 'Pedra', Bug: 'Inseto', Ghost: 'Fantasma', Steel: 'Aço', Fire: 'Fogo',
  Water: 'Água', Grass: 'Planta', Electric: 'Elétrico', Psychic: 'Psíquico', Ice: 'Gelo',
  Dragon: 'Dragão', Dark: 'Sombrio', Fairy: 'Fada',
};
const typeLabel = (t: string) => TYPE_PT[t] ?? t;
const REGION_PT: Record<string, string> = {
  'Galar and Hisui': 'Galar e Hisui',
};
const labels: Record<string, string> = { documented: 'Fonte documentada', unknown: 'Sem fonte conhecida', battle: 'Apenas em batalha', unavailable: 'Indisponível' };
const kinds: Record<string, string> = { gift: 'Presente', egg: 'Ovo de presente', trade: 'Troca', loan: 'Empréstimo', 'loan-return': 'Devolução de empréstimo', starter: 'Escolha de inicial', prize: 'Prêmio', static: 'Encontro roteirizado' };
export const hues: Record<string, number> = { Normal: 42, Grass: 140, Poison: 280, Fire: 22, Water: 205, Electric: 46, Ice: 182, Fighting: 10, Ground: 32, Flying: 220, Psychic: 326, Bug: 85, Rock: 40, Ghost: 268, Dragon: 250, Dark: 255, Steel: 195, Fairy: 330 };
/** Pokémon artwork in its type-coloured frame (shared with the damage calculator page). Thumbnails load the 96 px
 * sprite (about 1 KB); only `large` images load the 512 px HOME artwork (about 150 KB). */
export function artHtml(baseSpeciesId: number, formId: number, type: string, extra = '', large = false) {
  const image = referenceArtwork(baseSpeciesId, formId);
  const fallbacks = large ? [image?.fallback] : [image?.src, image?.fallback];
  return `<span class="tb-art${extra}" style="--mon-hue:${hues[type] ?? 42}">${image ? `<img src="${escape(large ? image.src : image.sprite)}"${large ? '' : ' class="tb-sprite"'} data-fallback="${escape(fallbacks.join(' '))}" alt="" width="${large ? 128 : 96}" height="${large ? 128 : 96}" loading="lazy" decoding="async" />` : '<span class="tb-art-empty" aria-hidden="true">◇</span>'}</span>`;
}
/** Tries the next artwork source in `data-fallback` (sprite, HOME, official), then hides a missing image. */
export const wireImages = (parent: HTMLElement) => parent.querySelectorAll<HTMLImageElement>('img[data-fallback]').forEach(img => {
  if (img.dataset.wired) return;
  img.dataset.wired = '1';
  img.addEventListener('error', () => {
    const [next, ...rest] = (img.dataset.fallback ?? '').split(' ').filter(Boolean);
    if (next) { img.dataset.fallback = rest.join(' '); img.classList.remove('tb-sprite'); img.src = next; }
    else { img.hidden = true; img.parentElement!.classList.add('tb-art-unavailable'); }
  });
});

export function setupTeamBuilder() {
  const root = document.querySelector<HTMLElement>('#team-builder');
  if (!root || root.dataset.ready) return;
  root.dataset.ready = 'true';
  const catalog: Mon[] = JSON.parse(document.querySelector('#tb-data')!.textContent!);
  const byId = new Map(catalog.map(mon => [mon.id, mon]));
  const availableCatalog: Mon[] = availableTeamPokemon(catalog);
  const knownIds = new Set(availableCatalog.map(mon => mon.id));
  const get = <T extends HTMLElement = HTMLElement>(id: string) => root.querySelector<T>(`#tb-${id}`)!;
  const url = (path: string) => `${root.dataset.base!.replace(/\/$/, '')}/${path.replace(/^\//, '')}`;
  const link = (href: string | null, text: unknown) => href ? `<a href="${escape(url(href))}">${escape(text)}</a>` : escape(text);
  const types = (mon: Mon) => mon.types.map(type => `<span class="type type-${escape(type.toLowerCase())}">${escape(typeLabel(type))}</span>`).join('');
  const tone = (mon: Mon) => `style="--mon-hue:${hues[mon.types[0]] ?? 42}"`;
  const art = (mon: Mon, extra = '', large = false) => artHtml(mon.baseSpeciesId, mon.formId, mon.types[0], extra, large);
  let team: number[] = [];
  let sets: Record<number, any> = {};
  let opponent: any = null;
  let storageAvailable = true;
  try { ({ team, sets, opponent } = loadStoredState(localStorage, knownIds)); }
  catch { storageAvailable = false; }
  const linked = parseStateHash(location.hash, knownIds);
  if (linked.team && !(history.state?.tb && history.state.saved && storageAvailable)) { team = linked.team; sets = linked.sets ?? {}; }
  if (linked.opponent !== undefined) opponent = linked.opponent;
  let active: number | null = team[0] ?? null;
  let page = 0;
  let request = 0;
  const pageSize = 24;
  const cache = new Map<number, any>();
  const status = (text: string) => { get('status').textContent = text; };

  let lastHash = '';
  function persist(push = false) {
    sets = sanitizeSets(sets, team);
    try { saveStoredState(localStorage, { team, sets, opponent }); storageAvailable = true; }
    catch { storageAvailable = false; }
    get('save-status').textContent = storageAvailable
      ? '✓ Salvo neste navegador'
      : 'Armazenamento do navegador indisponível. Copie o link do seu time para não perdê-lo.';
    writeLink(push);
    get('share-fallback').hidden = true;
  }
  function writeLink(push = false) {
    const hash = stateHash({ team, sets, opponent }, { battle: root.dataset.view === 'battle' });
    try { history[push ? 'pushState' : 'replaceState']({ tb: true, view: root.dataset.view, saved: storageAvailable }, '', `${location.pathname}${location.search}${hash}`); }
    catch {}
    lastHash = location.hash;
    get<HTMLAnchorElement>('open-calc').href = `${url('/damage-calc/')}${storageAvailable ? opponentHash(opponent) : stateHash({ team, sets, opponent }, { battle: true })}`;
  }

  function renderTeam() {
    get('team-count').textContent = `${team.length} / ${TEAM_SIZE}`;
    get<HTMLButtonElement>('clear').disabled = !team.length;
    get('slots').innerHTML = Array.from({ length: TEAM_SIZE }, (_, index) => {
      const mon = byId.get(team[index]);
      return mon ? `<div class="tb-slot ${active === mon.id ? 'is-selected' : ''}" ${tone(mon)}>
        <button class="tb-slot-select" type="button" data-select="${mon.id}" aria-label="Ver guia de obtenção de ${escape(mon.name)}" aria-pressed="${active === mon.id}">
          <span class="tb-slot-number">${String(index + 1).padStart(2, '0')}</span>${art(mon)}<strong>${escape(mon.name)}</strong><span>${types(mon)}</span>
          ${mon.formId ? '<small>Artwork da forma padrão</small>' : ''}
          ${mon.availability !== 'documented' ? `<small class="tb-warning">${labels[mon.availability]}</small>` : ''}
        </button><button type="button" class="tb-remove" data-remove="${mon.id}" aria-label="Remover ${escape(mon.name)} da equipe">×</button>
      </div>` : `<button type="button" class="tb-slot tb-empty-slot" data-empty aria-label="Escolher Pokémon para a vaga ${index + 1}"><span class="tb-slot-number">${String(index + 1).padStart(2, '0')}</span><span class="tb-plus" aria-hidden="true">+</span><span>Quem vem agora?</span></button>`;
    }).join('');
    wireImages(get('slots'));
    const counts = new Map<string, number>();
    for (const id of team) for (const type of byId.get(id)!.types) counts.set(type, (counts.get(type) ?? 0) + 1);
    get('summary').innerHTML = team.length ? [...counts].map(([type, count]) => `<span class="tb-team-type" style="--mon-hue:${hues[type] ?? 42}"><i aria-hidden="true"></i>${escape(typeLabel(type))} <b>${count}</b></span>`).join('') : '<span class="tb-help">Seis vagas. Monte como quiser.</span>';
  }

  function renderCatalog() {
    const matches: Mon[] = filterCatalog(availableCatalog, {
      query: get<HTMLInputElement>('search').value, type: get<HTMLSelectElement>('type').value,
      region: get<HTMLSelectElement>('region').value,
    });
    const pages = Math.max(1, Math.ceil(matches.length / pageSize));
    page = Math.min(page, pages - 1);
    get('result-count').textContent = `${matches.length.toLocaleString('pt-BR')} Pokémon`;
    get('page').textContent = `Página ${page + 1} de ${pages}`;
    get<HTMLButtonElement>('previous').disabled = page === 0;
    get<HTMLButtonElement>('next').disabled = page + 1 === pages;
    get('catalog').innerHTML = matches.length ? matches.slice(page * pageSize, (page + 1) * pageSize).map(mon => {
      const added = team.includes(mon.id), full = team.length === TEAM_SIZE && !added;
      return `<button type="button" class="tb-mon ${added ? 'is-added' : ''}" ${tone(mon)} data-add="${mon.id}" aria-label="${added ? 'Ver guia de obtenção de' : 'Adicionar'} ${escape(mon.name)}${added ? '' : ' à equipe'}" ${full ? 'disabled' : ''}>
        <span class="tb-dex">#${String(mon.baseSpeciesId).padStart(3, '0')}</span><span class="tb-mon-action" aria-hidden="true">${added ? '✓' : full ? '−' : '+'}</span>
        ${art(mon)}<strong>${escape(mon.name)}</strong><span>${types(mon)}</span>
        ${mon.formId ? '<small>Artwork da forma padrão</small>' : ''}
        ${mon.availability !== 'documented' ? `<small class="tb-warning">${labels[mon.availability]}</small>` : ''}
      </button>`;
    }).join('') : '<p class="tb-empty">Nenhum Pokémon corresponde a esses filtros. Tente outro nome ou limpe os filtros. Apenas Pokémon com fonte documentada aparecem aqui.</p>';
    wireImages(get('catalog'));
  }

  function condition(step: any, compact = false) {
    let text = compact ? step.text.replace(/^(?:Level up at Lv|Subir de nível no Nv\.?) (\d+)$/i, 'Nv. $1') : step.text;
    let result = '';
    while (text) {
      const next = step.links.map((entry: any) => ({ ...entry, index: text.indexOf(entry.name) })).filter((entry: any) => entry.index >= 0).sort((a: any, b: any) => a.index - b.index)[0];
      if (!next) { result += formatTimeHints(text, 'evolution'); break; }
      result += formatTimeHints(text.slice(0, next.index), 'evolution') + link(next.href, next.name);
      text = text.slice(next.index + next.name.length);
    }
    return result;
  }

  function evolutionStep(step: any) {
    const from = byId.get(step.from.id), to = byId.get(step.to.id);
    return `<li class="tb-alternative ${step.blocked ? 'tb-blocked' : ''}"><div class="tb-mini-path">${from ? art(from) : ''}${link(step.from.href, step.from.name)} <span aria-hidden="true">→</span>${to ? art(to) : ''}${link(step.to.href, step.to.name)}</div>
      <p>${step.blocked ? '<strong>Método indisponível. </strong>' : step.kind === 'form' ? '<strong>Forma por item segurado. </strong>' : ''}${condition(step)}</p></li>`;
  }

  function evolutionJourney(detail: any) {
    const nodes = [detail.id], chosen: any[] = [];
    const seen = new Set(nodes);
    let current = detail.id;
    while (true) {
      const candidates = detail.steps.filter((step: any) => step.to.id === current && !step.blocked && !seen.has(step.from.id));
      candidates.sort((a: any, b: any) => Number(byId.get(a.from.id)?.availability !== 'documented') - Number(byId.get(b.from.id)?.availability !== 'documented'));
      const step = candidates[0];
      if (!step) break;
      chosen.unshift(step); nodes.unshift(step.from.id); seen.add(step.from.id); current = step.from.id;
    }
    const alternatives = detail.steps.filter((step: any) => !chosen.includes(step));
    return `<div class="tb-journey" role="group" aria-label="Linha evolutiva">${nodes.map((id, i) => {
      const mon = byId.get(id)!;
      return `<div class="tb-stage ${id === detail.id ? 'tb-stage-selected' : ''}" ${tone(mon)}>
        ${i ? '<span class="tb-path-arrow" aria-hidden="true">→</span>' : ''}
        <button type="button" data-stage="${id}" aria-label="Mostrar locais de captura de ${escape(mon.name)}">${art(mon)}<strong>${escape(mon.name)}</strong><span class="tb-stage-tag">${id === detail.id ? 'Sua escolha' : i === 0 ? 'Comece aqui' : 'Evolua'}</span></button>
        ${i ? `<div class="tb-evo-condition">${chosen[i - 1].kind === 'form' ? '<span class="tb-help">Forma por item segurado</span>' : ''}${condition(chosen[i - 1], true)}</div>` : ''}
      </div>`;
    }).join('')}</div>${alternatives.length ? `<details class="tb-more"><summary>Outras rotas e métodos indisponíveis <span>${alternatives.length}</span></summary><ul class="tb-evolution">${alternatives.map(evolutionStep).join('')}</ul></details>` : ''}`;
  }

  function sources(member: any, isSelected: boolean) {
    const wildTable = (rows: any[]) => `<ul class="tb-encounters" aria-label="Locais de encontro de ${escape(member.name)}">${rows.map(enc => `<li><div>${link(enc.href, enc.place)}<span class="tb-method">${formatEncounterHints(enc.method)}</span></div><div class="tb-encounter-rate"><strong title="Chance de encontro">${escape(encounterChance(enc))}</strong><span>Nv. ${escape(enc.level ?? '—')}</span></div></li>`).join('')}</ul>`;
    const notes = [...new Set(member.wild.flatMap((enc: any) => enc.notes))];
    const mon = byId.get(member.id)!;
    const places = new Set(member.wild.map((enc: any) => enc.area)).size;
    const sourceSummary = [places ? `${places} ${places === 1 ? 'local selvagem' : 'locais selvagens'}` : '', member.acquisitions.length ? `${member.acquisitions.length} ${member.acquisitions.length === 1 ? 'presente / troca' : 'presentes / trocas'}` : '', member.calendar.length ? 'Evento de calendário' : ''].filter(Boolean).join(' · ') || (member.unavailableReason ? 'Indisponível' : member.otherSources || 'Ver requisitos');
    return `<details class="tb-source" id="tb-source-${member.id}">
      <summary>${art(mon)}<span class="tb-source-name"><strong>${escape(member.name)}</strong><span>${escape(sourceSummary)}</span></span><span class="tb-source-toggle" aria-hidden="true">+</span></summary>
      <div class="tb-source-body">
        <div class="tb-source-facts"><span>${isSelected ? 'Sua escolha' : 'Estágio anterior / forma base'}</span><span>${formatCatchHint(member.catchRate)}</span></div>
        ${member.unavailableReason ? `<p class="tb-warning"><strong>Indisponível no jogo normal.</strong> ${escape(member.unavailableReason)}</p>` : ''}
        ${member.battleOnly ? `<p class="tb-warning">${escape(member.battleOnly)}</p>` : ''}
        ${member.acquisitions.length ? `<ul class="tb-acquisitions">${member.acquisitions.map((source: any) => `<li><strong>${escape(kinds[source.kind] ?? source.kind)}${source.level != null ? ` · Nv. ${source.level}` : ''}</strong> - ${link(source.href, source.place)}.
          ${source.offer ? ` Entregue ${link(source.offer.href, source.offer.name)} em troca.` : ''} ${escape(source.conditions)}
          ${source.quests.map((quest: any) => link(quest.href, quest.title)).join(' · ')}</li>`).join('')}</ul>` : ''}
        ${member.wild.length ? wildTable(member.wild.slice(0, 3)) : ''}
        ${member.wild.length > 3 ? `<details class="tb-more"><summary>Mostrar mais ${member.wild.length - 3} encontros</summary>${wildTable(member.wild.slice(3))}</details>` : ''}
        ${notes.map(note => `<p class="tb-help">${escape(note)}</p>`).join('')}
        ${member.calendar.length ? `<ul class="tb-calendar">${member.calendar.map((event: any) => `<li><strong>${escape(event.date)} · ${formatTimeHints(event.period)}</strong> - ${link(`/locations/${event.area}/#calendar`, event.place)}${event.level != null ? ` · Nv. ${event.level}` : ''}. ${event.status === 'configured' ? '' : '<strong>Disponibilidade não confirmada. </strong>'}${escape(event.note)}</li>`).join('')}</ul>` : ''}
        ${member.otherSources ? `<p>${escape(member.otherSources)}</p>` : ''}
        ${!member.wild.length && !member.acquisitions.length && !member.calendar.length && !member.otherSources ? `<p>${member.unavailableReason ? 'Nenhuma fonte obtenível documentada.' : 'Nenhuma captura direta ou presente documentado. Veja os requisitos de evolução ou forma acima.'} ${escape(member.note)}</p>` : ''}
        ${member.quests.length ? `<p class="tb-help">Condições de missão: ${member.quests.map((quest: any) => link(quest.href, quest.title)).join(' · ')}</p>` : ''}
        <p class="tb-help">${link(member.href, `Página completa de ${member.name} na Pokédex`)}</p>
      </div></details>`;
  }

  async function renderDetails() {
    const token = ++request, id = active;
    const panel = get('details');
    if (id == null) {
      panel.setAttribute('aria-busy', 'false');
      panel.innerHTML = '<div class="tb-empty"><span class="tb-empty-mark" aria-hidden="true">✦</span><strong>Conheça seu próximo companheiro.</strong><span>Escolha um Pokémon para ver sua evolução<br />e onde capturá-lo primeiro.</span></div>';
      return;
    }
    const mon = byId.get(id)!;
    panel.setAttribute('aria-busy', 'true');
    panel.innerHTML = `<p>Carregando guia de obtenção de ${escape(mon.name)}…</p>`;
    try {
      if (!cache.has(id)) {
        const response = await fetch(url(`/team-builder/pokemon/${id}.json`));
        if (!response.ok) throw new Error('Não foi possível carregar os dados de obtenção');
        const data = await response.json();
        if (data.id !== id || !Array.isArray(data.members)) throw new Error('Dados de obtenção inválidos');
        cache.set(id, data);
      }
      if (token !== request) return;
      const detail = cache.get(id);
      const members = detail.members;
      const evolutionNotes = [...new Set(detail.members.flatMap((member: any) => member.evoNotes))];
      panel.innerHTML = `<div class="tb-detail-heading" ${tone(mon)}><div><span class="tb-eyebrow">#${String(mon.baseSpeciesId).padStart(3, '0')} · ${escape(REGION_PT[mon.region] ?? mon.region)}</span><h3>${escape(mon.name)}</h3><span>${types(mon)}</span><p>${link(`/pokemon/${mon.slug}/`, 'Pokédex →')}</p>${mon.formId ? '<small class="tb-help">Artwork da forma padrão</small>' : ''}</div>${art(mon, '', true)}</div>
        <details class="tb-stat-details"><summary>Atributos base e habilidades <span>Total ${mon.stats.reduce((a, b) => a + b, 0)}</span></summary><div class="tb-stat-grid">${['PS', 'Ataque', 'Defesa', 'Atq. Esp.', 'Def. Esp.', 'Velocidade'].map((name, i) => `<div><span>${name}</span><strong>${mon.stats[i]}</strong><i style="--stat:${Math.min(100, mon.stats[i] / 2)}%"></i></div>`).join('')}</div>
        <p class="tb-help">${escape(mon.abilities.join(' / ') || 'Nenhuma documentada')}${mon.hidden ? ` · Oculta: ${escape(mon.hidden)}` : ''}</p></details>
        <h4>Linha evolutiva <span>${detail.steps.length ? 'Toque em um estágio para localizar' : ''}</span></h4>
        ${evolutionJourney(detail)}
        ${evolutionNotes.length ? `<details class="tb-more tb-evolution-notes"><summary>Antes de evoluir <span>${evolutionNotes.length} ${evolutionNotes.length === 1 ? 'dica' : 'dicas'}</span></summary>${evolutionNotes.map(note => `<p class="tb-evolution-note">${escape(note)}</p>`).join('')}</details>` : ''}
        ${detail.next.length ? `<details class="tb-more"><summary>No que ${escape(mon.name)} pode evoluir</summary><ul class="tb-evolution">${detail.next.map(evolutionStep).join('')}</ul></details>` : ''}
        <h4>Encontrar e capturar <span>Locais, horários e condições</span></h4>
        ${members.map((member: any) => sources(member, member.id === id)).join('')}`;
      wireImages(panel);
    } catch {
      if (token !== request) return;
      panel.innerHTML = `<p>Não foi possível carregar este guia de obtenção. Sua equipe continua salva na página.</p><button type="button" data-retry>Tentar novamente</button> ${link(`/pokemon/${mon.slug}/`, `Abrir ${mon.name} na Pokédex`)}`;
    } finally { if (token === request) panel.setAttribute('aria-busy', 'false'); }
  }

  let battle: { refresh(): void; selectOpponent(opponent: any): void; openMemberPicker(): void } | null = null;
  let battleLoading: Promise<void> | null = null;
  let battleStale = false;
  function openBattle() {
    if (battle || battleLoading) return;
    const body = get('battle-body');
    body.setAttribute('aria-busy', 'true');
    body.innerHTML = '<p class="tb-help">Carregando calculadora de dano…</p>';
    battleLoading = import('./battle-check').then(({ mountBattleCheck }) => mountBattleCheck({
      root, panel: body, url, escape, hues, wireImages, teamStrip: false,
      art: (id, size = 'sm') => { const mon = byId.get(id); return mon ? art(mon, ` tb-art-${size}`) : '<span class="tb-art"></span>'; },
      team: () => team, active: () => active,
      setActive: id => { active = id; renderTeam(); void renderDetails(); },
      sets: () => sets,
      setSet: (id, set) => { const clean = sanitizeSet(set); if (clean) sets[id] = clean; else delete sets[id]; persist(); },
      opponent: () => opponent,
      setOpponent: (next, push) => { opponent = sanitizeOpponent(next); persist(push); },
      replaceTeam: (ids, next) => { team = ids.filter(id => knownIds.has(id)).slice(0, TEAM_SIZE); sets = sanitizeSets(next, team); active = team[0] ?? null; update(); },
      replaceMember: (oldId, newId) => {
        const next = replaceMember({ team, sets }, oldId, newId, knownIds);
        if (!next.team) { status(next.reason === 'full' ? 'Sua equipe está cheia. Remova ou troque um Pokémon para adicionar outro.' : 'Esse Pokémon não pode entrar na sua equipe.'); return false; }
        ({ team, sets, active } = next); planner(); return true;
      },
      removeMember: id => { ({ team, sets, active } = removeMember({ team, sets, active }, id)); planner(); },
      canJoin: id => knownIds.has(id),
      status,
    })).then(view => { battle = view; battleStale = false; body.setAttribute('aria-busy', 'false'); })
      .catch(() => {
        battleLoading = null;
        body.setAttribute('aria-busy', 'false');
        body.innerHTML = '<p>Não foi possível carregar a calculadora de dano. Sua equipe continua salva na página.</p><button type="button" data-battle-retry>Tentar novamente</button>';
      });
  }
  function showView(view: string) {
    root.dataset.view = view;
    root.querySelectorAll<HTMLButtonElement>('[data-view]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.view === view)));
    if (view !== 'battle') return;
    openBattle();
    if (battle && battleStale) queueMicrotask(() => { if (battleStale && root.dataset.view === 'battle') refreshBattle(); });
  }
  function refreshBattle() { battleStale = false; battle?.refresh(); }
  function switchView(view: string) {
    const from = root.dataset.view;
    if (from === view) return;
    const push = from === 'battle' || view === 'battle';
    if (push) { try { history.replaceState({ ...(history.state ?? {}), tb: true, view: from }, ''); } catch {} }
    showView(view);
    persist(push);
  }
  showView(linked.battle ? 'battle' : 'browse');
  function update() {
    planner();
    if (root.dataset.view === 'battle') refreshBattle(); else battleStale = true;
  }
  function planner() { persist(); renderTeam(); renderCatalog(); void renderDetails(); }
  function addFromCalculator() { void battleLoading?.then(() => battle?.openMemberPicker()); }
  root.addEventListener('click', event => {
    const button = (event.target as Element).closest<HTMLButtonElement>('button');
    if (!button || button.disabled) return;
    if (button.dataset.view) {
      switchView(button.dataset.view);
      if (button.dataset.view === 'battle' && button.closest('.tb-guide')) get('battle-heading').scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
      return;
    }
    if (button.hasAttribute('data-battle-retry')) { openBattle(); return; }
    if (button.hasAttribute('data-battle-back')) { switchView('guide'); get('guide-heading').scrollIntoView({ block: 'start', behavior: 'instant' }); return; }
    if (button.dataset.stage) {
      const source = get<HTMLDetailsElement>(`source-${button.dataset.stage}`); source.open = true;
      source.querySelector('summary')?.focus({ preventScroll: true });
      source.scrollIntoView({ block: 'nearest', behavior: 'instant' }); return;
    }
    if (button.hasAttribute('data-empty')) {
      if (root.dataset.view === 'battle') { addFromCalculator(); return; }
      showView('browse'); get('search').focus(); return;
    }
    if (button.hasAttribute('data-retry')) { void renderDetails(); return; }
    if (button.dataset.remove) {
      const id = Number(button.dataset.remove), index = team.indexOf(id);
      team = team.filter(member => member !== id);
      if (active === id) active = team[Math.min(index, team.length - 1)] ?? null;
      update(); status(`${byId.get(id)!.name} removido da sua equipe.`);
      get('slots').querySelector<HTMLButtonElement>('[data-select], [data-empty]')?.focus();
    } else if (button.dataset.add || button.dataset.select) {
      const id = Number(button.dataset.add || button.dataset.select);
      if (!knownIds.has(id)) return;
      if (!team.includes(id)) {
        if (team.length === TEAM_SIZE) { status('Sua equipe está cheia. Remova um Pokémon para adicionar outro.'); return; }
        team.push(id); status(`${byId.get(id)!.name} adicionado. ${team.length} de ${TEAM_SIZE} vagas preenchidas.`);
      }
      active = id; update();
      const selector = button.dataset.add ? `[data-add="${id}"]` : `[data-select="${id}"]`;
      root.querySelector<HTMLButtonElement>(selector)?.focus({ preventScroll: true });
      if (button.dataset.select && root.dataset.view === 'battle') { status(`${byId.get(id)!.name} selecionado na calculadora de dano.`); return; }
      if (button.dataset.select) { showView('guide'); get('guide-heading').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block: 'start' }); }
    }
  });
  for (const id of ['search', 'type', 'region']) get(id).addEventListener(id === 'search' ? 'input' : 'change', () => { page = 0; renderCatalog(); });
  get('reset').addEventListener('click', () => {
    for (const id of ['search', 'type', 'region']) get<HTMLInputElement>('' + id).value = '';
    page = 0; renderCatalog(); get('search').focus();
  });
  get('previous').addEventListener('click', () => { page--; renderCatalog(); });
  get('next').addEventListener('click', () => { page++; renderCatalog(); });
  get('clear').addEventListener('click', () => { team = []; sets = {}; active = null; if (root.dataset.view !== 'battle') showView('browse'); update(); status('Equipe limpa. Escolha um Pokémon para começar novamente.'); get('search').focus(); });
  get('share').addEventListener('click', async () => {
    const href = new URL(location.href); href.hash = stateHash({ team, sets, opponent }, { battle: root.dataset.view === 'battle' });
    try { await navigator.clipboard.writeText(href.href); status('Link da equipe copiado. Qualquer pessoa com este link pode abrir seu time.'); }
    catch { get('share-fallback').hidden = false; const input = get<HTMLInputElement>('share-url'); input.value = href.href; input.focus(); input.select(); status('Copie o link selecionado para compartilhar sua equipe.'); }
  });
  window.addEventListener('popstate', event => {
    if (!event.state?.tb) return;
    const shared = parseStateHash(location.hash, knownIds);
    if (shared.battle) {
      opponent = shared.opponent ?? null;
      showView('battle');
      battle?.selectOpponent(opponent);
    } else showView(event.state.view === 'battle' ? 'browse' : event.state.view ?? 'browse');
    update();
  });
  function reloadSaved() {
    try { ({ team, sets } = loadStoredState(localStorage, knownIds)); } catch { return; }
    if (active == null || !team.includes(active)) active = team[0] ?? null;
    writeLink(); renderTeam(); renderCatalog(); void renderDetails();
    if (root.dataset.view === 'battle') refreshBattle(); else battleStale = true;
  }
  window.addEventListener('storage', event => { if (event.key === STORAGE_KEY_V2) reloadSaved(); });
  window.addEventListener('pageshow', event => { if (event.persisted) reloadSaved(); });
  window.addEventListener('hashchange', () => {
    if (location.hash === lastHash) return;
    const shared = parseStateHash(location.hash, knownIds);
    if (shared.team !== null) { team = shared.team; sets = shared.sets ?? {}; active = team[0] ?? null; }
    if (shared.battle) {
      if (shared.opponent !== undefined) { opponent = shared.opponent; }
      showView('battle');
      if (battle && shared.opponent !== undefined) battle.selectOpponent(shared.opponent);
    }
    if (shared.team !== null || shared.battle) update();
  });
  root.querySelector<HTMLElement>('.tb-app')!.hidden = false;
  update();
}
