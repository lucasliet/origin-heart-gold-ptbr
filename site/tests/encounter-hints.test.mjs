import test from 'node:test';
import assert from 'node:assert/strict';
import { formatEncounterHints } from '../src/lib/encounter-hints.mjs';

test('method and time hints preserve compound encounter conditions without nested buttons', () => {
  for (const [text, expected] of [
    ['Grass/cave, morning and day', 'Grama / caverna, manhã e dia'],
    ['Safari Zone: Forest area selected, Good Rod, night; object requirements vary', 'Safari Zone: área Forest selecionada, Good Rod, noite; as exigências de objetos variam'],
    ['Radio on Hoenn Sound (replaces the 10% grass slots)', 'Encontros de rádio em Hoenn Sound (substitui os espaços de 10% de Grama)'],
    ['Headbutt: Rare trees', 'Headbutt: árvores raras'],
    ['Bug-Catching Contest: Set 2: Tuesdays, Thursdays and Saturdays', 'Bug-Catching Contest: conjunto 2: terças, quintas e sábados'],
    ['Bug-Catching Contest: Set 2: Tuesdays, with the National Pokédex', 'Bug-Catching Contest: conjunto 2: terças, com a National Pokédex'],
    ['Calendar encounter: October 16, any time (replaces the 1% grass/cave slot)', 'Encontro de calendário: 16 de outubro, qualquer horário (substitui o espaço de 1% de Grama / caverna)'],
  ]) {
    const html = formatEncounterHints(text);
    assert.equal(html.replace(/<[^>]*>/g, ''), expected);
    assert.match(html, /data-encounter-hint=/);
    assert.doesNotMatch(html, /<button[^>]*>(?:(?!<\/button>)[\s\S])*<button/);
  }
  const land = formatEncounterHints('Grass/cave, day');
  assert.equal((land.match(/data-encounter-hint=/g) ?? []).length, 1);
  assert.match(land, /data-time-hint="day"/);
});

test('method descriptions escape untrusted text and keep native title fallback', () => {
  const html = formatEncounterHints('<script>Surfing</script> & "Old Rod"');
  assert.doesNotMatch(html, /<script>/);
  assert.match(html, /&lt;script&gt;/);
  assert.match(html, /&amp; &quot;/);
  assert.match(html, /title="Pesque com a Old Rod/);
  assert.equal(formatEncounterHints('Unknown method'), 'Unknown method');
});
