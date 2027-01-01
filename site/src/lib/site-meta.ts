// Who we are and what the site is called: one place for titles, the official statement, the official channels,
// release data and breadcrumbs. Used by the route middleware (src/routeData.ts), the hero, footer, changelog and llms.txt.
import { REPO_URL, SITE_URL } from '../../site.config.mjs';
import releasesJson from '../data/releases.json';
import contributorsJson from '../data/contributors.json';
import { readPatchManifest, resolveReleases } from './latest-release.mjs';

export const SITE_NAME = 'Origin HeartGold PT-BR';
export const HOME_TITLE = 'Pokémon Origin HeartGold — Patch PT-BR e Guia';
export const ORG_NAME = 'Equipe de tradução Origin HeartGold PT-BR';
export const OFFICIAL_SITE_SENTENCE = 'O site oficial da tradução em português brasileiro de Origin HeartGold.';
export const OFFICIAL_LINE = `${OFFICIAL_SITE_SENTENCE} Os patches são publicados apenas nas nossas releases do GitHub.`;
export const DISCORD_URL = 'https://discord.gg/sQY2udrQS';
export const GITHUB_URL = REPO_URL;
export const RELEASES_URL = `${REPO_URL}/releases`;
export const SOCIAL_IMAGE = { path: 'og/default.png', width: 1200, height: 630, alt: 'Origin HeartGold — Tradução PT-BR · Patch e Guia' };
/** Titles longer than this drop the site suffix (or use the short one), so search results show the page part. */
export const TITLE_MAX = 60;

/** One public release. `github: false`: not a GitHub release of this project; `base`: a release of the English patch this
 * translation is built on; `includes`: earlier, never released versions folded into this one. */
export interface Release { version: string; tag: string; date: string; summary: string; changes: string[]; github: boolean; base?: boolean; url?: string; note?: string; includes?: string[] }
export const releases = (releasesJson as { releases: Release[] }).releases;
/** Newest first; the newest one is the latest GitHub release, whatever releases.json says. */
export const ownReleases: Release[] = resolveReleases(releases.filter((r) => !r.base), readPatchManifest());
export const baseReleases = releases.filter((r) => r.base);
export const latestRelease = ownReleases[0];
export const contributors = contributorsJson as Record<string, string[]>;
export const releaseUrl = (r: Release) => r.url ?? (r.github ? `${REPO_URL}/releases/tag/${r.tag}` : undefined);
export function formatDate(iso: string) {
	return new Date(iso + 'T12:00:00Z').toLocaleDateString('pt-BR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
}

/** "<page> · Origin HeartGold English", shortened when it gets too long. */
export function composeTitle(page: string) {
	const full = `${page} · ${SITE_NAME}`;
	if (full.length <= TITLE_MAX) return full;
	const short = `${page} · Origin HeartGold`;
	return short.length <= TITLE_MAX ? short : page;
}

/** Trim a description to about 160 characters at a word boundary. */
export function clampDescription(text: string, max = 160) {
	const t = text.replace(/\s+/g, ' ').trim();
	if (t.length <= max) return t;
	const cut = t.slice(0, max - 1);
	return cut.slice(0, cut.lastIndexOf(' ')).replace(/[,;:·—-]+$/, '') + '…';
}

/** The site's sections, by first path segment: the breadcrumb label and the decorative Pokémon of the index page. */
export const SECTIONS: Record<string, { label: string; mon: number }> = {
	'team-builder': { label: 'Montador de Equipe', mon: 133 },
	pokemon: { label: 'Pokémon', mon: 151 }, locations: { label: 'Locais', mon: 149 },
	items: { label: 'Itens', mon: 52 }, moves: { label: 'Golpes', mon: 448 },
	abilities: { label: 'Habilidades', mon: 197 }, tms: { label: 'TMs e HMs', mon: 137 },
	tutors: { label: 'Tutores de golpes', mon: 65 }, trainers: { label: 'Treinadores', mon: 6 },
	guide: { label: 'Guia de missões', mon: 133 }, calendar: { label: 'Encontros de calendário', mon: 251 },
	mechanics: { label: 'Mecânicas e controles', mon: 25 }, faq: { label: 'Perguntas frequentes', mon: 175 },
	patch: { label: 'Patch PT-BR', mon: 250 }, 'save-editor': { label: 'Editor de save', mon: 233 },
	about: { label: 'Sobre', mon: 154 }, contribute: { label: 'Contribuir', mon: 152 },
	'camera-codes': { label: 'Códigos de câmera', mon: 164 }, 'reference-sources': { label: 'Fontes de referência', mon: 201 },
	changelog: { label: 'Histórico de versões', mon: 143 },
};

export interface Crumb { name: string; href: string }
/** Início / Section / Page, as root-relative paths (with the base). The last crumb is the page itself. */
export function breadcrumbs(pathname: string, base: string, pageTitle: string): Crumb[] {
	const root = base.endsWith('/') ? base : base + '/';
	const parts = pathname.slice(root.length - 1).split('/').filter(Boolean);
	const out: Crumb[] = [{ name: 'Início', href: root }];
	if (!parts.length) return out;
	const section = SECTIONS[parts[0]];
	if (parts.length > 1 && section) out.push({ name: section.label, href: `${root}${parts[0]}/` });
	out.push({ name: parts.length === 1 && section ? section.label : pageTitle, href: `${root}${parts.join('/')}/` });
	return out;
}

export const absoluteUrl = (path: string) => new URL(path, SITE_URL).href;
