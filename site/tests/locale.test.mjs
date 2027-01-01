import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { localizeData, machineLabel } from '../src/lib/localize-data.mjs';

const read = path => JSON.parse(readFileSync(new URL(path, import.meta.url), 'utf8'));
const data = name => read(`../src/data/${name}.json`);
const bank = id => new Map(read(`../../work/translate/locales/pt-br/banks/a027/${id}.json`).strings.map(row => [Number(row.ref.split('#')[1]), row.text]));
const flat = text => text.replace(/\{[^}]*\}/g, ' ').replace(/\s+/g, ' ').trim();
const locale = data('locale/pt-br');
const localized = name => localizeData(name, data(name), locale);

test('every named item, move and ability has a Portuguese entry and keeps its English name', () => {
  for (const [file, kind] of [['items', 'item'], ['moves', 'move'], ['abilities', 'ability']]) {
    const source = data(file);
    localized(file).forEach((record, index) => {
      const { name } = source[index];
      assert.equal(record.name, locale.maps[kind][name] ?? name);
      assert.equal(record.english, record.name === name ? null : name);
      assert.equal(record.slug, source[index].slug, 'links do not change with the language');
    });
  }
});

test('trainer names match the names shown in battle', () => {
  const names = bank('0719');
  const shown = localized('trainers').filter(trainer => trainer.name && trainer.name !== 'Treinador sem nome' && names.get(trainer.id));
  assert.ok(shown.length > 900);
  for (const trainer of shown) {
    if (trainer.name === 'da Equipe Rocket') assert.equal(names.get(trainer.id), 'Recruta');
    else assert.equal(trainer.name, flat(names.get(trainer.id)), `trainer ${trainer.id}`);
  }
});

test('item and move descriptions come from the game text', () => {
  for (const [file, id] of [['items', '0218'], ['moves', '0738']]) {
    const texts = new Set([...bank(id).values()].map(flat));
    const descriptions = Object.values(locale.descriptions[file]);
    assert.ok(descriptions.length > 500);
    for (const text of descriptions) assert.ok(texts.has(text), `${file}: ${text}`);
  }
});

test('machine labels use the Portuguese prefixes', () => {
  assert.equal(machineLabel('TM46'), 'MT46');
  assert.equal(machineLabel('HM08'), 'MO08');
  for (const machine of localized('tms')) assert.match(machine.label, /^M[TO]\d+$/);
});
