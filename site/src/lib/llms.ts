// llms.txt and llms-full.txt (W-009): what the site is, the official links, and the start-here text in plain Markdown.
// Built from the content collection at build time (src/pages/llms.txt.ts, src/pages/llms-full.txt.ts).
import { getCollection, type CollectionEntry } from 'astro:content';
import { SITE_URL, PREVIEW } from '../../site.config.mjs';
import { OFFICIAL_LINE, DISCORD_URL, GITHUB_URL, RELEASES_URL, latestRelease, formatDate, releaseUrl } from './site-meta';

// Links name the production pages, also in a /preview/ build (like its canonicals, W-022): the preview's llms files can't
// carry noindex, so they must not send crawlers into the preview.
const siteBase = import.meta.env.BASE_URL.replace(/\/?$/, '/');
const base = PREVIEW ? siteBase.replace(/preview\/$/, '') : siteBase;
export const abs = (path: string) => new URL(base + path.replace(/^\//, ''), SITE_URL).href;

export const LICENCE_NOTE = 'Os textos do guia e do site seguem os termos originais da equipe Origin HeartGold English (todos os direitos reservados a partir de 18 de outubro de 2026; textos anteriores permanecem CC0). Links e citações curtas com referência são bem-vindos. Termos completos: ' + `${GITHUB_URL}/blob/main/LICENSE-GUIDE`;

export function intro() {
	return [
		'# Pokémon Origin HeartGold — Tradução PT-BR',
		'',
		`> ${OFFICIAL_LINE} Origin HeartGold (起源心金) v4.0.3 é um jogo de fã chinês construído sobre Pokémon HeartGold, por 雁南飞TB (Yannanfei TB), com v4 por Alex. Esta tradução para português brasileiro é um patch gratuito para a sua própria ROM de Pokémon HeartGold Version (USA) (CRC32 C180A0E9); nenhuma ROM é fornecida. Versão atual do patch: v${latestRelease.version}, lançada em ${formatDate(latestRelease.date)}. Este site também traz o detonado (guia de missões), a Pokédex e páginas de referência para locais, itens, golpes, habilidades, TMs e treinadores.`,
		'',
		LICENCE_NOTE,
		'',
		'Links oficiais:',
		'',
		`- Site: ${abs('/')}`,
		`- Baixar e aplicar o patch no navegador: ${abs('/patch/')}`,
		`- Releases no GitHub (único lugar oficial de publicação dos patches): ${RELEASES_URL}`,
		`- Notas da última release: ${releaseUrl(latestRelease) ?? RELEASES_URL}`,
		`- Repositório no GitHub: ${GITHUB_URL}`,
		`- Discord (comunidade oficial do projeto base): ${DISCORD_URL}`,
	];
}

export type Doc = CollectionEntry<'docs'>;
export async function docs() {
	const all = await getCollection('docs');
	const by = new Map(all.map((d) => [d.id, d]));
	const chapters = all.filter((d) => /^guide\/ch\d+/.test(d.id)).sort((a, b) => (a.data.sidebar.order ?? 0) - (b.data.sidebar.order ?? 0));
	return { by, chapters };
}
export const pageUrl = (id: string) => abs(id === 'index' ? '/' : `/${id}/`);

/** Content Markdown/MDX made readable as plain Markdown: no imports, components, HTML or relative links. */
export function cleanMarkdown(body: string, id: string) {
	let s = body;
	s = s.replace(/^(import|export) .*$/gm, '');
	s = s.replace(/\{\/\*[\s\S]*?\*\/\}/g, '');
	s = s.replace(/<p class="patch-official">[\s\S]*?<\/p>/, `**${OFFICIAL_LINE}** Patch atual: **v${latestRelease.version}**, lançado em ${formatDate(latestRelease.date)} ([notas da release](${releaseUrl(latestRelease) ?? RELEASES_URL}), [todas as mudanças](${abs('/changelog/')})).`);
	s = s.replace(/^.*\{coverageTotals[^\n]*\n/gm, '');
	s = s.replace(/\{\w+ && [\s\S]*?\}(?=\n)/g, '');
	s = s.replace(/<details\b[\s\S]*?<\/details>/g, '');
	s = s.replace(/<aside class="chapter-warning"[\s\S]*?<\/aside>/g, '');
	s = s.replace(/<Aside[^>]*title="([^"]*)"[^>]*>/g, '> **$1:** ').replace(/<\/Aside>/g, '');
	s = s.replace(/<a href=\{REPO_URL(?: \+ '([^']*)')?\}>([^<]*)<\/a>/g, (_, p, t) => `[${t}](${GITHUB_URL}${p ?? ''})`);
	s = s.replace(/<a href=\{DISCORD_URL\}>([^<]*)<\/a>/g, `[$1](${DISCORD_URL})`);
	s = s.replace(/<a href="([^"]*)"[^>]*>([\s\S]*?)<\/a>/g, '[$2]($1)');
	s = s.replace(/<strong>\{OFFICIAL_LINE\}<\/strong>/g, `**${OFFICIAL_LINE}**`);
	s = s.replace(/<li\b[^>]*>/g, '- ').replace(/<\/li>/g, '');
	s = s.replace(/<strong>([^<]*)<\/strong>/g, '**$1**');
	s = s.replace(/<[A-Za-z/][^>]*>/g, '');
	s = s.replace(/\{[^{}\n]*\}/g, '');
	const here = pageUrl(id);
	s = s.replace(/\]\((?!https?:|mailto:)([^)\s]+)\)/g, (_, href: string) => `](${new URL(href, here).href})`);
	return s.replace(/^[ \t]+$/gm, '').replace(/\n{3,}/g, '\n\n').trim();
}

/** A chapter's walkthrough part (before the quest entries), plus the list of its quests. */
export function chapterOverview(d: Doc) {
	const body = d.body ?? '';
	let cut = body.indexOf('## Missões neste capítulo');
	let heading = 'Missões neste capítulo';
	if (cut < 0) {
		cut = body.indexOf('## Quests in this chapter');
		heading = 'Quests in this chapter';
	}
	const quests = [...body.slice(cut >= 0 ? cut : body.length).matchAll(/^## (.+)$/gm)].map((m) => m[1]).filter((h) => h !== heading);
	let text = cleanMarkdown(cut >= 0 ? body.slice(0, cut) : body, d.id);
	if (quests.length) text += '\n\nMissões neste capítulo:\n\n' + quests.map((q) => `- ${q}`).join('\n');
	return text;
}
