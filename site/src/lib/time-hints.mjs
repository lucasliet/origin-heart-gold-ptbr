/** These are the encounter windows used by Origin HeartGold, not local browser time. */
export const TIME_HINTS = {
  morning: { label: 'Manhã', hours: '04:00 a 09:59', description: 'Encontros do início da manhã. Usa o relógio configurado no seu DS ou emulador.' },
  day: { label: 'Dia', hours: '10:00 a 19:59', description: 'Encontros diurnos, incluindo o fim da tarde antes das 20:00. Usa o relógio do jogo.' },
  evening: { label: 'Entardecer', hours: 'Parte do Dia', description: 'As tabelas de encontro incluem o entardecer em Dia, que termina às 19:59. A noite começa às 20:00. Siga eventuais horários mais restritos indicados por um evento.' },
  night: { label: 'Noite', hours: '20:00 a 03:59', description: 'Cruza a meia-noite: fim da noite e madrugada seguinte. Eventos de data específica ainda exigem a data indicada.' },
  any: { label: 'Qualquer horário', hours: 'Todas as 24 horas', description: 'Sem restrição de horário. Outros requisitos, como data, avanço na história ou método de encontro, ainda se aplicam.' },
};
const PT_KEY_MAP = {
  'any time': 'any',
  'all day': 'any',
  'qualquer horário': 'any',
  'o dia todo': 'any',
  morning: 'morning',
  'manhã': 'morning',
  day: 'day',
  dia: 'day',
  evening: 'evening',
  entardecer: 'evening',
  night: 'night',
  noite: 'night',
};
export const escapeHtml = value => String(value ?? '').replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
const shapes = {
  morning: '<path d="M3 17h18M5 21h14M6 13a6 6 0 0 1 12 0M12 2v3M3 7l2 2M21 7l-2 2"/>',
  day: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>',
  evening: '<path d="M3 17h18M5 21h14M6 13a6 6 0 0 1 12 0M12 2v4m-2-2 2 2 2-2"/>',
  night: '<path d="M20.5 14A8.8 8.8 0 0 1 10 3.5 9 9 0 1 0 20.5 14Z"/>',
  any: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
};
export function timeIcon(key) {
  return `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${shapes[key] ?? shapes.any}</svg>`;
}
export function timeHint(key, context = 'encounter') {
  if (key === 'day' && context === 'evolution') return { label: 'Evolução diurna', hours: '04:00 a 19:59', description: 'Para esta evolução, o período diurno inclui a manhã. Suba de nível nesses horários atendendo aos demais requisitos.' };
  return TIME_HINTS[key] ?? TIME_HINTS.any;
}
/** Call only on condition prose, never on names (Morning Sun and Sunny Day are moves). */
export function formatTimeHints(text, context = 'encounter') {
  const pattern = /(?<![\p{L}\p{N}])(qualquer horário|o dia todo|any time|all day|manhã|morning|entardecer|evening|dia|day|noite|night)(?![\p{L}\p{N}])/giu;
  let result = '', offset = 0;
  for (const match of String(text ?? '').matchAll(pattern)) {
    const raw = match[0];
    const key = PT_KEY_MAP[raw.toLowerCase()] ?? 'any';
    const hint = timeHint(key, context);
    const display = /^(any time|all day|morning|day|evening|night)$/i.test(raw) ? TIME_HINTS[key].label : raw;
    result += escapeHtml(text.slice(offset, match.index));
    result += `<button type="button" class="ohg-hint ohg-time ohg-time-${key}" data-time-hint="${key}" data-time-context="${context}" title="${escapeHtml(`${hint.hours}. ${hint.description}`)}">${timeIcon(key)}<span>${escapeHtml(display)}</span></button>`;
    offset = match.index + raw.length;
  }
  return result + escapeHtml(String(text ?? '').slice(offset));
}
