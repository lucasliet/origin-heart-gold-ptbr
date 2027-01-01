import test from 'node:test';
import assert from 'node:assert/strict';
import {playerMoveEffects,playerItemCaveat,playerMoveChanges,playerMoveDescription} from '../src/lib/reference-format.mjs';
import {readFileSync} from 'node:fs';
const moves=JSON.parse(readFileSync(new URL('../src/data/moves.json',import.meta.url),'utf8'));
const bySlug=slug=>moves.find(m=>m.slug===slug);
test('original move comparisons retain values and useful changed behavior',()=>{
 assert.deepEqual(playerMoveChanges(bySlug('blast-burn')), [
  'Categoria: Especial → Físico.', 'Poder: 150 → 100.', 'Precisão: 90% → 100%.', 'PP: 5 → 10.',
  'Não precisa mais recarregar.', 'Ganha 10% de chance de queimar o alvo.',
 ]);
 assert.equal(bySlug('blast-burn').originalComparison.baseline,'Pokémon HeartGold');
 assert.ok(playerMoveChanges(bySlug('bounce')).includes('Ataca em um turno, sem gastar o primeiro saltando.'));
 assert.match(playerMoveChanges(bySlug('lunar-dance')).join(' '),/Aumenta o Atq\. Esp\. e a Velocidade.*em vez de sacrificar/);
 assert.deepEqual(bySlug('luster-purge').authorNotes[0].highlightedFields,[]);
 assert.deepEqual(playerMoveChanges(bySlug('luster-purge')),['Poder: 70 → 95.','Chance de reduzir a Def. Esp.: 50% → 30%.']);
});
test('source notes do not invent changes to stale or later moves',()=>{
 for(const slug of ['water-gun','pound']) assert.deepEqual(playerMoveChanges(bySlug(slug)),[]);
 const water=bySlug('water-gun');assert.ok(water.conflicts.some(c=>c.kind==='stale-description'));
 assert.equal(bySlug('play-rough').originalComparison.baseline,null);
 assert.deepEqual(playerMoveChanges(bySlug('play-rough')),['Precisão: agora 100%.']);
 const newTmOnly=moves.find(m=>m.id>467&&m.authorNotes.length&&m.authorNotes.every(n=>n.changeKind!=='changed'));
 assert.ok(newTmOnly);assert.deepEqual(playerMoveChanges(newTmOnly),[]);
 const claw=bySlug('dragon-claw');
 assert.equal(claw.originalComparison.fields.length,0);
 assert.equal(claw.originalComparison.effects[0].uncertain,true);
 assert.deepEqual(playerMoveChanges(claw),['O aumento de acerto crítico anunciado não está confirmado.']);
 assert.doesNotMatch(playerMoveDescription(claw),/crítico/i);
});
test('player effect summaries preserve chances and stages without inventing disputed effects',()=>{
 assert.deepEqual(playerMoveEffects(bySlug('swords-dance')),['Ataque +2 estágios.']);
 assert.deepEqual(playerMoveEffects(bySlug('growl')),['Ataque -1 estágio.']);
 assert.deepEqual(playerMoveEffects(bySlug('luster-purge')),['Def. Esp. -1 estágio; 30% de chance.']);
 for(const slug of ['blast-burn','volt-tackle','lunar-dance'])assert.deepEqual(playerMoveEffects(bySlug(slug)),[]);
 for(const slug of ['struggle','clangorous-soul','chloroblast']){
  assert.ok(bySlug(slug).effects.heal<0);
  assert.ok(!playerMoveEffects(bySlug(slug)).some(t=>/HP loss\/cost|PS restaurados/.test(t)));
 }
 for(const m of moves){
  assert.ok(!playerMoveEffects(m).some(t=>/Configured|decoded|\b0% de chance/.test(t)),m.name);
  // The player summary must not mutate the evidence records used in source details.
  const original=JSON.stringify(m);playerMoveEffects(m);assert.equal(JSON.stringify(m),original);
 }
});
test('player item instructions retain practical acquisition without source disputes',()=>{
 for(const id of [171,174])assert.match(playerItemCaveat(id,''),/Raspadinha/);
 assert.match(playerItemCaveat(203,''),/Pinsir.*S\.S\. Anne.*Ladrão ou Cobiça.*continua segurando/);
 assert.match(playerItemCaveat(204,''),/Empoleon.*Rota 21.*Ladrão ou Cobiça.*continua segurando/);
 assert.match(playerItemCaveat(205,''),/Nenhuma forma conhecida de obter na v4/);
});
