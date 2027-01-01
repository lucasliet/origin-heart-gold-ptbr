import { readFileSync } from 'node:fs';
import path from 'node:path';
import { isPatchManifest } from './patch-manifest.mjs';

const MANIFEST = path.join('public', 'patch', 'latest.json');

/** The manifest of the newest GitHub release, written by the site workflow; undefined when no release is published. */
export function readPatchManifest(siteDir = process.cwd()) {
	try {
		const manifest = JSON.parse(readFileSync(path.join(siteDir, MANIFEST), 'utf8'));
		return isPatchManifest(manifest) ? manifest : undefined;
	} catch (error) {
		if (error.code === 'ENOENT') return undefined;
		throw error;
	}
}

const fromManifest = ({ tag, date, release_url }) => ({
	version: tag.slice(1), tag, date, url: release_url, github: true, changes: [],
	summary: 'Veja o que mudou nas notas da versão no GitHub.',
});

/** This project's releases, newest first. The GitHub release decides which one is the latest; releases.json describes it. */
export function resolveReleases(releases, manifest) {
	if (!manifest?.date) return releases;
	const published = fromManifest(manifest);
	const written = releases.find((release) => release.tag === manifest.tag);
	const latest = written ? { ...written, date: published.date, url: published.url } : published;
	return [latest, ...releases.filter((release) => release !== written)];
}
