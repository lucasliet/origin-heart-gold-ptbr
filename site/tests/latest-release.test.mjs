import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { readPatchManifest, resolveReleases } from '../src/lib/latest-release.mjs';

const written = { version: '1.0.0', tag: 'v1.0.0', date: '2027-01-01', summary: 'Resumo', changes: ['Mudança'], github: true };
const manifest = (tag, date) => ({
	available: true, tag, file: `patch_${tag}.xdelta`, size: 1, patched_sha1: 'a'.repeat(40), prerelease: false,
	release_url: `https://github.com/example/repo/releases/tag/${tag}`, date,
});

test('the written releases are used while no release is published', () => {
	assert.deepEqual(resolveReleases([written], undefined), [written]);
});

test('the published date and link win over the written ones', () => {
	const [latest, ...rest] = resolveReleases([written], manifest('v1.0.0', '2027-01-02'));
	assert.equal(rest.length, 0);
	assert.equal(latest.date, '2027-01-02');
	assert.equal(latest.url, 'https://github.com/example/repo/releases/tag/v1.0.0');
	assert.deepEqual(latest.changes, written.changes);
});

test('a release that releases.json does not describe yet is still the latest', () => {
	const [latest, previous] = resolveReleases([written], manifest('v1.0.1', '2027-02-01'));
	assert.equal(latest.version, '1.0.1');
	assert.equal(latest.date, '2027-02-01');
	assert.ok(latest.summary);
	assert.equal(previous, written);
});

test('the manifest is read from public/patch and ignored when missing or unavailable', (t) => {
	const site = mkdtempSync(path.join(tmpdir(), 'site-'));
	t.after(() => rmSync(site, { recursive: true }));
	assert.equal(readPatchManifest(site), undefined);
	const write = (value) => writeFileSync(path.join(site, 'public/patch/latest.json'), JSON.stringify(value));
	mkdirSync(path.join(site, 'public/patch'), { recursive: true });
	write({ available: false, reason: 'no published release' });
	assert.equal(readPatchManifest(site), undefined);
	write(manifest('v1.0.0', '2027-01-01'));
	assert.equal(readPatchManifest(site).tag, 'v1.0.0');
});
