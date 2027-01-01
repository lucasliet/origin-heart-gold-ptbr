import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { EditorError } from '../dist/core/errors.js';
import { errorTextPt } from '../dist/ui/error-text.js';
import { localizeOriginData, localizedAbility } from '../dist/ui/localize.js';
import { loadBundledOriginData } from '../dist/core/bundled-data.js';

const sources = ['../../save-core/src/', '../src/core/'].flatMap(folder => readdirSync(new URL(folder, import.meta.url))
  .filter(name => name.endsWith('.ts')).map(name => readFileSync(new URL(folder + name, import.meta.url), 'utf8')));
const coreMessages = new Set(sources.flatMap(text => [...text.matchAll(/EditorError\('[a-z-]+',\s*'((?:[^'\\]|\\.)*)'/g)].map(match => match[1])));
const english = /\b(the|must|choose|invalid|unsupported|unknown|expected)\b/i;
const text = (message, context) => errorTextPt(new EditorError('invalid-input', message, context), () => 'Poção');

test('no core message reaches the player in English', () => {
  assert.ok(coreMessages.size > 100);
  for (const message of coreMessages) assert.notEqual(text(message), message);
});

test('common failures say what to do in Portuguese', () => {
  assert.equal(text('Level must be 1–100.'), 'O nível deve ficar entre 1 e 100.');
  assert.equal(text('Coins must be 0–50000.'), 'Fichas: use um número de 0 a 50000.');
  assert.equal(text('PP must be between 0 and 24.'), 'PP: use um número de 0 a 24.');
  assert.match(text('General checksum failed.'), /corrompida/);
  assert.match(text('Neither copy of the save is intact. General checksum failed.'), /backup/);
  assert.equal(text('x', { kind: 'wrong-pocket', itemId: 17, pocketLabel: 'Medicine' }), 'Poção não vai neste bolso.');
  assert.doesNotMatch(text('Something new'), english);
  assert.doesNotMatch(errorTextPt(new Error('boom')), /boom/);
});

test('item, move and ability names follow the Portuguese game', () => {
  const data = localizeOriginData(loadBundledOriginData());
  assert.equal(data.catalog.getMove(33).name, 'Investida');
  assert.equal(data.inventory.getItem(17).name, 'Poção');
  assert.equal(data.catalog.getSpecies(1).name, 'Bulbasaur');
  assert.notEqual(localizedAbility(65).name, 'Overgrow');
  assert.equal(data.catalog.moves.length, loadBundledOriginData().catalog.moves.length);
});
