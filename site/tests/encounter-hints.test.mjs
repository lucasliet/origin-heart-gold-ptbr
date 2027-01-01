import test from 'node:test';
import assert from 'node:assert/strict';
import { formatEncounterHints } from '../src/lib/encounter-hints.mjs';

test('method and time hints preserve compound encounter conditions without nested buttons', () => {
  for (const [text, expected] of [
    ['Grama/caverna, manhã e dia', 'Grama / caverna, manhã e dia'],
    ['Zona do Safári: área Floresta selecionada, Vara Boa, noite; as exigências de objetos variam', 'Zona do Safári: área Floresta selecionada, Vara Boa, noite; as exigências de objetos variam'],
    ['Rádio em Hoenn Sound (substitui os espaços de 10% de grama)', 'Encontros de rádio em Hoenn Sound (substitui os espaços de 10% de Grama)'],
    ['Cabeçada: árvores raras', 'Cabeçada: árvores raras'],
    ['Concurso de Insetos: conjunto 2: terças, quintas e sábados', 'Concurso de Insetos: conjunto 2: terças, quintas e sábados'],
    ['Concurso de Insetos: conjunto 2: terças, com a Pokédex Nacional', 'Concurso de Insetos: conjunto 2: terças, com a Pokédex Nacional'],
    ['Encontro de calendário: 16 de outubro, qualquer horário (substitui o espaço de 1% de grama/caverna)', 'Encontro de calendário: 16 de outubro, qualquer horário (substitui o espaço de 1% de Grama / caverna)'],
  ]) {
    const html = formatEncounterHints(text);
    assert.equal(html.replace(/<[^>]*>/g, ''), expected);
    assert.match(html, /data-encounter-hint=/);
    assert.doesNotMatch(html, /<button[^>]*>(?:(?!<\/button>)[\s\S])*<button/);
  }
  const land = formatEncounterHints('Grama/caverna, dia');
  assert.equal((land.match(/data-encounter-hint=/g) ?? []).length, 1);
  assert.match(land, /data-time-hint="day"/);
});

test('method descriptions escape untrusted text and keep native title fallback', () => {
  const html = formatEncounterHints('<script>Surfando</script> & "Vara Antiga"');
  assert.doesNotMatch(html, /<script>/);
  assert.match(html, /&lt;script&gt;/);
  assert.match(html, /&amp; &quot;/);
  assert.match(html, /title="Pesque com a Vara Antiga/);
  assert.equal(formatEncounterHints('Unknown method'), 'Unknown method');
});
