/** Keep ROM contest weights and unknown odds distinct from percentages. */
export function encounterChance(encounter) {
	if (encounter.encounterRate == null || encounter.rateKind === 'unknown') return 'Não fixada';
	if (encounter.rateKind === 'weight') return `${encounter.encounterRate} (peso)`;
	return `${encounter.encounterRate}%`;
}
