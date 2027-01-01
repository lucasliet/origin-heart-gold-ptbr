// Player-facing caveats: every effect the engine does not model, or models from an INFERRED/UNKNOWN
// finding in work/notes/damage_calc_mechanics.md. A result that depends on one of these carries the text.

/** Moves whose damage the engine cannot work out (no number is shown). */
export const UNMODELLED_MOVES: Record<string, string> = {
  'Beat Up': 'Beat Up acerta uma vez por membro saudável da equipe; não calculado.',
  'Present': 'Present tem poder aleatório (ou cura); não calculado.',
  'Magnitude': 'Magnitude tem poder aleatório; não calculado.',
  'Spit Up': 'Spit Up depende de Stockpile; não calculado.',
  'Natural Gift': 'Natural Gift depende da Fruta segurada; não calculado.',
  'Trump Card': 'Trump Card depende do PP restante; não calculado.',
  'Counter': 'Counter devolve o dano sofrido; não calculado.',
  'Mirror Coat': 'Mirror Coat devolve o dano sofrido; não calculado.',
  'Metal Burst': 'Metal Burst devolve o dano sofrido; não calculado.',
  'Comeuppance': 'Comeuppance devolve o dano sofrido; não calculado.',
  'Bide': 'Bide devolve o dano sofrido; não calculado.',
  'Psywave': 'Psywave causa dano aleatório; não calculado.',
  'Guillotine': 'Golpe de nocaute em um acerto: derrota se acertar.',
  'Horn Drill': 'Golpe de nocaute em um acerto: derrota se acertar.',
  'Fissure': 'Golpe de nocaute em um acerto: derrota se acertar.',
  'Sheer Cold': 'Golpe de nocaute em um acerto: derrota se acertar.',
  'Me First': 'Me First copia o golpe do alvo; não calculado.',
};

/** Moves calculated at their base power whose power can change in battle. */
export const CONDITIONAL_MOVES: Record<string, string> = {
  'Assurance': 'Assurance dobra de poder se o alvo já tiver sido atingido neste turno.',
  'Revenge': 'Revenge dobra de poder se o usuário tiver sido atingido primeiro neste turno.',
  'Avalanche': 'Avalanche dobra de poder se o usuário tiver sido atingido primeiro neste turno.',
  'Stomping Tantrum': 'Stomping Tantrum dobra de poder após um golpe falhar.',
  'Temper Flare': 'Temper Flare dobra de poder após um golpe falhar.',
  'Rollout': 'Rollout fica mais forte a cada turno consecutivo; mostrado o primeiro turno.',
  'Ice Ball': 'Ice Ball fica mais forte a cada turno consecutivo; mostrado o primeiro turno.',
  'Fury Cutter': 'Fury Cutter fica mais forte a cada acerto consecutivo; mostrado o primeiro uso.',
  'Echoed Voice': 'Echoed Voice fica mais forte a cada turno consecutivo; mostrado o primeiro turno.',
  'Round': 'Round dobra de poder quando um aliado o usa primeiro.',
  'Retaliate': 'Retaliate dobra de poder depois que um aliado desmaia no turno anterior.',
  'Fusion Flare': 'Fusion Flare dobra de poder após Fusion Bolt.',
  'Fusion Bolt': 'Fusion Bolt dobra de poder após Fusion Flare.',
  'Fire Pledge': 'Golpes de Juramento chegam a 150 de poder quando combinados.',
  'Water Pledge': 'Golpes de Juramento chegam a 150 de poder quando combinados.',
  'Grass Pledge': 'Golpes de Juramento chegam a 150 de poder quando combinados.',
  'Fickle Beam': 'Fickle Beam às vezes dobra para 160 de poder.',
  'Last Respects': 'Last Respects cresce com aliados desmaiados; considerado nenhum.',
  'Rage Fist': 'Rage Fist cresce cada vez que o usuário é atingido; considerado nenhum.',
  'Gust': 'Gust dobra de poder contra um alvo voando.',
  'Twister': 'Twister dobra de poder contra um alvo voando.',
  'Pursuit': 'Pursuit dobra de poder contra um alvo trocando.',
};

/** Fixed-damage or assumed-power moves (a number is shown, with this caveat). */
export const ASSUMED_MOVES: Record<string, string> = {
  'Fling': 'O poder de Fling usa os valores oficiais dos itens; não confirmado neste jogo.',
};

/**
 * Emulator-verified behaviour that differs from the official games (work/notes/damage_calc_parity.md). These
 * are certain, so they go into the matchup's `notes`, not its caveats.
 */
export const VERIFIED_MOVE_NOTES: Record<string, string> = {
  'Sonic Boom': 'Sonic Boom não tem dano fixo neste jogo: acerta como golpe de poder 1 (verificado no jogo).',
  'Dragon Rage': 'Dragon Rage não tem dano fixo neste jogo: acerta como golpe de poder 1 (verificado no jogo).',
};
export const VERIFIED_NOTES = {
  hail: 'O granizo aqui funciona como neve: Pokémon de tipo Gelo ganham Defesa ×1,5 e ninguém toma dano de granizo (verificado no jogo).',
  corrosion: 'Corrosion não permite que golpes de Veneno acertem o tipo Aço neste jogo (verificado no jogo).',
  soulDew: 'Soul Dew neste jogo: Atq. Esp. do portador ×1,5, mas a Def. Esp. do alvo também fica ×1,5, e o portador não ganha bônus de Def. Esp. (verificado no jogo).',
};

export const WEIGHT_MOVES = ['Low Kick', 'Grass Knot', 'Heavy Slam', 'Heat Crash'];
/** Always shown on weight moves: the hack never fills in battle weight (emulator-verified). */
export const WEIGHT_CAVEAT = 'Neste jogo golpes baseados em peso sempre usam o peso mínimo (0,1 kg).';
export const WEIGHT_METAL_CAVEAT = 'Heavy Metal / Light Metal / Float Stone sobre o peso mínimo é inferido, não verificado.';
export const FRIENDSHIP_MOVES = ['Return', 'Frustration', 'Pika Papow', 'Veevee Volley'];

type Side = 'attacker' | 'defender' | 'both';
/** Duplicate item ids whose lack of effect was checked in the emulator (damage_calc_parity.md "helmet", "items"). */
export const VERIFIED_INERT_ITEM_IDS = [110, 324];
/**
 * End-of-turn texts (desc.ts getEndOfTurn) whose amounts were checked in the emulator: Leftovers 1/16, burn 1/16,
 * poison 1/8, badly poisoned n×(1/16), sandstorm 1/16, Black Sludge 1/8 on a non-Poison holder.
 */
export const VERIFIED_EOT_TEXTS = ['Leftovers recovery', 'burn damage', 'poison damage', 'toxic damage',
  'sandstorm damage', 'Black Sludge damage'];
/** Ability effects that are not modelled or not verified, by engine ability name. */
export const ABILITY_CAVEATS: Record<string, [Side, string]> = {
  'Sturdy': ['defender', 'Sturdy sobrevive a um nocaute em um golpe com PS cheio; não refletido na chance de nocaute.'],
  'Intimidate': ['defender', 'A redução de -1 em Ataque de Intimidate está aplicada como entrada em campo; ajuste outros estágios manualmente.'],
  'Disguise': ['defender', 'Disguise bloqueia o primeiro acerto; não incluído.'],
  'Ice Face': ['defender', 'Ice Face bloqueia o primeiro golpe físico; não incluído.'],
  'Stance Change': ['both', 'Trocas de forma de Stance Change não estão incluídas.'],
  'Zen Mode': ['both', 'Mudança de forma de Zen Mode com PS baixo não está incluída.'],
  'Schooling': ['both', 'Mudanças de forma de Schooling não estão incluídas.'],
  'Power Construct': ['both', 'Mudança de forma de Power Construct não está incluída.'],
  'Shields Down': ['both', 'Mudança de forma de Shields Down não está incluída.'],
  'Hunger Switch': ['attacker', 'Mudança de forma de Hunger Switch não está incluída.'],
  'Zero to Hero': ['both', 'Mudança de forma de Zero to Hero não está incluída.'],
  'Gulp Missile': ['defender', 'Gulp Missile não está incluído.'],
  'Imposter': ['both', 'Imposter transforma no alvo; não incluído.'],
  'Illusion': ['both', 'Illusion não está incluído.'],
  'Trace': ['both', 'Trace copia a habilidade do oponente; não incluído.'],
  'Flash Fire': ['attacker', 'O bônus de Flash Fire após absorver golpe de Fogo não está incluído.'],
  'Blazing Awe': ['attacker', 'O bônus de Blazing Awe após absorver golpe de Fogo não está incluído.'],
  'Moxie': ['attacker', 'Aumentos de atributo ganhos durante a batalha não estão incluídos; ajuste os estágios manualmente.'],
  'Beast Boost': ['attacker', 'Aumentos de atributo ganhos durante a batalha não estão incluídos; ajuste os estágios manualmente.'],
  'Speed Boost': ['both', 'Aumentos de atributo ganhos durante a batalha não estão incluídos; ajuste os estágios manualmente.'],
  'Moody': ['both', 'Aumentos de atributo ganhos durante a batalha não estão incluídos; ajuste os estágios manualmente.'],
  'Anger Point': ['defender', 'Anger Point maximiza o Ataque após acerto crítico; não incluído.'],
  'Truant': ['attacker', 'Truant só ataca em turnos alternados.'],
  'Ninja Bond': ['defender', 'Supõe-se que Ninja Bond bloqueie golpes como Wonder Guard (não confirmado no jogo).'],
  'Wildfire': ['both', 'O sol de Wildfire foi aplicado; seu dano residual não está incluído.'],
  'Desert Hawk': ['both', 'O efeito de Velocidade de Desert Hawk não é conhecido e não está incluído.'],
  'Aurora Shine': ['defender', 'Aurora Shine: supõe-se Aurora Veil ativo.'],
  'Innards Out': ['defender', 'O dano de Innards Out no atacante não está incluído.'],
  'Battle Bond': ['attacker', 'Battle Bond: apenas a mudança de poder em Water Shuriken está incluída.'],
  'Unnamed ability #327': ['defender', 'Esta habilidade sem nome não protege o portador; em Batalha em Dupla reduz em 25% o dano em aliado com status (não incluído).'],
};

/** Held-item effects that are not modelled or not verified, by engine item name. */
export const ITEM_CAVEATS: Record<string, [Side, string]> = {
  'Focus Sash': ['defender', 'Focus Sash sobrevive a um nocaute em um golpe com PS cheio; não refletido na chance de nocaute.'],
  'Focus Band': ['defender', 'Focus Band pode permitir sobreviver a um nocaute; não refletido na chance de nocaute.'],
  'Sitrus Berry': ['defender', 'A cura de Sitrus Berry não está incluída na chance de nocaute.'],
  'Oran Berry': ['defender', 'A cura de Oran Berry não está incluída na chance de nocaute.'],
  'Figy Berry': ['defender', 'A cura de Frutas de emergência não está incluída na chance de nocaute.'],
  'Wiki Berry': ['defender', 'A cura de Frutas de emergência não está incluída na chance de nocaute.'],
  'Mago Berry': ['defender', 'A cura de Frutas de emergência não está incluída na chance de nocaute.'],
  'Aguav Berry': ['defender', 'A cura de Frutas de emergência não está incluída na chance de nocaute.'],
  'Iapapa Berry': ['defender', 'A cura de Frutas de emergência não está incluída na chance de nocaute.'],
  'Enigma Berry': ['defender', 'A cura de Enigma Berry não está incluída na chance de nocaute.'],
  'Liechi Berry': ['attacker', 'Aumentos de atributo de Frutas não estão incluídos; ajuste os estágios manualmente.'],
  'Petaya Berry': ['attacker', 'Aumentos de atributo de Frutas não estão incluídos; ajuste os estágios manualmente.'],
  'Ganlon Berry': ['defender', 'Aumentos de atributo de Frutas não estão incluídos; ajuste os estágios manualmente.'],
  'Apicot Berry': ['defender', 'Aumentos de atributo de Frutas não estão incluídos; ajuste os estágios manualmente.'],
  'Starf Berry': ['both', 'Aumentos de atributo de Frutas não estão incluídos; ajuste os estágios manualmente.'],
  'Weakness Policy': ['defender', 'O aumento de Weakness Policy após golpe supereficaz não está incluído.'],
  'Absorb Bulb': ['defender', 'Aumentos de atributo ao ser atingido não estão incluídos.'],
  'Cell Battery': ['defender', 'Aumentos de atributo ao ser atingido não estão incluídos.'],
  'Snowball': ['defender', 'Aumentos de atributo ao ser atingido não estão incluídos.'],
  'Metronome': ['attacker', 'O bônus do item Metronome considera o primeiro uso do golpe.'],
};

/** KO text when the move does not knock out within 9 hits (the engine's search limit). One phrase everywhere. */
export const NO_KO_TEXT = 'sem nocaute em 9 acertos';

export const CAVEATS = {
  natureGenerated: 'Natureza gerada pelo jogo; considerada neutra.',
  primalWeather: 'Chuva intensa / sol abrasador: não é sabido se golpes de Fogo ou Água falham; considerado ×0,5.',
  strongWinds: 'O comportamento dos ventos fortes não foi confirmado neste jogo.',
  endOfTurn: 'Alguns efeitos de fim de turno na chance de nocaute usam valores dos jogos modernos; não confirmado neste jogo.',
  multiHit: 'Acerta de 2 a 5 vezes; calculado para 3 acertos.',
  spreadTargets: 'Golpe em área: ×0,75 considerado por atingir dois ou mais Pokémon; contra um único alvo causa dano total.',
  sheerForce: 'Sheer Force: quais golpes recebem bônus é inferido dos dados.',
  bulletproof: 'Bulletproof: a lista de golpes de projétil/bomba bloqueados é inferida.',
  telepathy: 'Telepathy: supõe-se que o bônus exige Psychic Terrain (não confirmado no jogo).',
  rivalry: 'Rivalry não está incluída: depende do gênero dos dois Pokémon, e o gênero do seu não foi definido.',
  friendshipAssumed: 'Amizade não conhecida; considerado o máximo (255) para Return/Frustration.',
  levelUpMovesMissing: 'Este treinador usa os golpes padrão de nível, que não foram carregados.',
  inertItem: (name: string, id: number) => VERIFIED_INERT_ITEM_IDS.includes(id)
    ? `${name} não tem efeito em batalha neste jogo (verificado no jogo).`
    : `${name} não tem efeito em batalha neste jogo, segundo o código do jogo (não confirmado jogando).`,
  unknownItem: (_id: number) => 'O item segurado não consta nos dados da calculadora; tratado como sem item.',
  autoWeather: (who: string, what: string) => `${what} ativado pela habilidade de ${who}.`,
  supremeOverlord: 'Supreme Overlord: considerado nenhum aliado desmaiado.',
  speedItem: (name: string) => `${name} pode mudar quem age primeiro; não incluído.`,
};
