/** Manually reviewed native mechanics for v4.0.3; kept outside the generated JSON.
 * Evidence: work/notes/chinese_source_rom_verify_{data,mechanics,calendar}.md.
 * CN CRC32 59CBBDAA; the reviewed code/table ranges also match the existing EN WIP.
 * Keep configured calendar rows distinct from proven acquisition routes.
 */
export interface EngineItemSource {
	item: number; kind: string; area: null; place: string; qty: number;
	note: string; quests: { title: string; href: string }[];
}
export const engineItemSources: EngineItemSource[] = [
	{ item: 744, kind: 'automatic', area: null, place: 'Equipamento inicial', qty: 1,
		note: 'Adicionado à Mochila durante a configuração do novo jogo.',
		quests: [{ title: 'Cadeias de captura e o Registro de Cadeia', href: '/mechanics/#cadeias-de-captura' }] },
	{ item: 745, kind: 'automatic', area: null, place: 'Após batalha', qty: 1,
		note: 'O jogo adiciona um Alocador EV após batalha caso você ainda não tenha um. A tela exata da primeira obtenção não foi testada.',
		quests: [{ title: 'Redistribuição de EVs', href: '/mechanics/#alocador-ev' }] },
	...[{ item: 740, savings: '30.000' }, { item: 741, savings: '40.000' }, { item: 743, savings: '50.000' }].map(({ item, savings }) => ({
		item, kind: 'savings reward', area: null, place: 'Compras das economias da Mãe', qty: 1,
		note: `Limiar nas economias: $${savings}. Custa $3.000 das suas economias. Entra na fila de entrega; atingir o valor não garante recebimento imediato.`,
		quests: [{ title: 'Amuletos comprados pela Mãe', href: '/mechanics/#amuletos-da-mãe-charms' }],
	})),
];

export interface FormChange {
	base: number; result: number; item: number; condition: string;
	natures?: { only?: string[]; except?: string[] };
}
export const formChanges: FormChange[] = [
	{ base: 6, result: 1027, item: 325, condition: 'Qualquer Natureza, menos Tímida ou Modesta.', natures: { except: ['Timid', 'Modest'] } },
	{ base: 6, result: 1028, item: 325, condition: 'Natureza Tímida ou Modesta.', natures: { only: ['Timid', 'Modest'] } },
	{ base: 150, result: 1440, item: 114, condition: 'Sem exigência de Natureza.' },
	{ base: 658, result: 1194, item: 761, condition: 'Sem exigência de Natureza.' },
	{ base: 487, result: 1152, item: 112, condition: 'Sem exigência de Natureza.' },
	...[1162, 1163, 1165, 1164, 1167, 1154, 1156, 1157, 1155, 1166, 1159, 1158, 1160, 1168, 1169, 1161].map((result, i) => ({
		base: 493, result, item: 298 + i, condition: 'A habilidade Multitipo muda o tipo conforme a Placa. Testado em emulador.',
	})),
];

export interface CalendarEncounter {
	key: string; month: number; day: number; date: string; zone: number; area: string;
	place: string; species: number; pokemon: number; form: number; name: string;
	period: string; level: number | null; status: 'configured' | 'unresolved' | 'unavailable'; note: string;
}
export const calendarEncounters: CalendarEncounter[] = [
	{ key: 'keldeo', month: 6, day: 23, date: '23 de junho', zone: 181, area: 'fuchsia-city', place: 'Cidade de Fuchsia, reserva florestal do Koga', species: 647, pokemon: 647, form: 0, name: 'Keldeo', period: 'Dia inteiro', level: 5, status: 'configured', note: 'Apenas na reserva florestal; não em toda a Cidade de Fuchsia. Testado em emulador: um Keldeo Nv. 5 apareceu de manhã, de dia e à noite, e foi capturado.' },
	{ key: 'meloetta', month: 7, day: 14, date: '14 de julho', zone: 117, area: 'ilex-forest', place: 'Floresta Ilex', species: 648, pokemon: 648, form: 0, name: 'Meloetta', period: 'Dia inteiro', level: 6, status: 'configured', note: 'Substitui o último slot de encontro terrestre. Testado em emulador: uma Meloetta Nv. 6 apareceu e foi capturada.' },
	{ key: 'hoopa', month: 7, day: 18, date: '18 de julho', zone: 90, area: 'mt-silver', place: 'Monte Silver, lado de fora', species: 720, pokemon: 720, form: 0, name: 'Hoopa', period: 'Apenas de manhã', level: 50, status: 'configured', note: '04:00 a 09:59. Nenhuma das formas de Hoopa aparece de dia (10:00 a 19:59): surgem os Pokémon comuns no lugar. Testado em emulador: Hoopa Nv. 50 às 04:00, 06:00 e 09:59; capturado.' },
	{ key: 'hoopa-unbound', month: 7, day: 18, date: '18 de julho', zone: 90, area: 'mt-silver', place: 'Monte Silver, lado de fora', species: 720, pokemon: 1243, form: 1, name: 'Hoopa Unbound', period: 'Apenas à noite', level: 50, status: 'configured', note: '20:00 a 03:59, enquanto a data for 18 de julho: madrugada e noite do dia 18, não a madrugada do dia 19. Testado em emulador: Hoopa Unbound Nv. 50 às 20:00, 22:00 e 03:59, capturado, permanecendo Hoopa Unbound na equipe (Psíquico/Sombrio).' },
	{ key: 'diancie', month: 7, day: 19, date: '19 de julho', zone: 492, area: 'island-forest', place: 'Floresta da Ilha', species: 719, pokemon: 719, form: 4, name: 'Diancie', period: 'Dia inteiro', level: 17, status: 'configured', note: 'A entrada usa um número de forma indefinido no jogo, então aparece como Diancie normal (não Mega Diancie). Testado em emulador: Diancie Nv. 17 com sprite normal, tipo Pedra/Fada e atributos normais; capturado.' },
	{ key: 'genesect', month: 8, day: 11, date: '11 de agosto', zone: 113, area: 'ruins-of-alph', place: 'Ruínas de Alph, lado de fora', species: 649, pokemon: 649, form: 0, name: 'Genesect', period: 'Dia inteiro', level: 5, status: 'configured', note: 'Apenas na área externa; não nas câmaras de quebra-cabeça. Testado em emulador: um Genesect Nv. 5 apareceu e foi capturado.' },
	{ key: 'floette-eternal-flower', month: 10, day: 16, date: '16 de outubro', zone: 96, area: 'national-park', place: 'Parque Nacional', species: 670, pokemon: 1222, form: 5, name: 'Floette (Flor Eterna)', period: 'Dia inteiro', level: 14, status: 'configured', note: 'Tabela normal de encontros do parque; não confirmado no Concurso de Insetos. Testado em emulador: uma Floette Nv. 14 na forma Flor Eterna (tipo Fada e atributos da forma) apareceu, foi capturada e manteve a forma.' },
];
