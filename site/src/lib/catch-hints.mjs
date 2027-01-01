import { escapeHtml } from './time-hints.mjs';

// Guide-defined comparison bands, not game rules or per-throw probabilities.
const bands = [
  { min: 200, level: 1, name: 'Muito fácil', tone: 'easy' },
  { min: 120, level: 2, name: 'Fácil', tone: 'easy' },
  { min: 60, level: 3, name: 'Moderada', tone: 'moderate' },
  { min: 30, level: 4, name: 'Difícil', tone: 'hard' },
  { min: 0, level: 5, name: 'Muito difícil', tone: 'very-hard' },
];
export function catchHint(value) {
  const known = value !== null && value !== '' && Number.isInteger(Number(value)) && Number(value) >= 0 && Number(value) <= 255;
  const band = known ? bands.find(band => Number(value) >= band.min) : { level: 0, name: 'Desconhecida', tone: 'unknown' };
  return {
    ...band,
    label: `Dificuldade de captura: ${band.name}`,
    detail: known ? `Valor base: ${Number(value)} / 255` : 'Valor base de captura desconhecido',
    description: 'Mais barras preenchidas indicam captura mais difícil. Esta classificação relativa do guia usa o valor base de captura: valores menores significam captura mais difícil. Não é uma porcentagem. A chance por lançamento também depende do PS restante, de condições de status e da Poké Bola usada.',
  };
}
export function catchIcon() {
  return '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3"/><path d="M3 12h6m6 0h6"/></svg>';
}
export function formatCatchHint(value) {
  const hint = catchHint(value);
  const rating = hint.level ? ` (${hint.level} de 5)` : '';
  const meter = `<span class="ohg-catch-meter" aria-hidden="true">${Array.from({ length: 5 }, (_, i) => `<i${i < hint.level ? ' class="filled"' : ''}></i>`).join('')}</span>`;
  return `<button type="button" class="ohg-hint ohg-catch ohg-catch-${hint.tone}" data-catch-hint="${escapeHtml(value ?? '')}" aria-label="${escapeHtml(hint.label + rating)}" title="${escapeHtml(`${hint.label}. ${hint.detail}. ${hint.description}`)}">${catchIcon()}<span>Captura: ${hint.name.toLowerCase()}</span>${meter}</button>`;
}
