// /llms.txt (llmstxt.org): the site summary and its main links for AI assistants and search crawlers.
import type { APIRoute } from 'astro';
import { intro, docs, pageUrl, abs } from '../lib/llms';

export const GET: APIRoute = async () => {
	const { by, chapters } = await docs();
	const link = (id: string, label?: string) => {
		const d = by.get(id);
		const text = d?.data.description?.replace(/^(?:Origin HeartGold walkthrough, chapter|Detonado de Origin HeartGold, capítulo) \d+: /, '');
		return `- [${label ?? d?.data.title ?? id}](${pageUrl(id)})${text ? `: ${text}` : ''}`;
	};
	const ref = (path: string, label: string, text: string) => `- [${label}](${abs(path)}): ${text}`;
	const lines = [
		...intro(),
		'',
		'## Comece por aqui',
		'',
		link('patch', 'Baixar o patch em PT-BR'),
		link('faq', 'Perguntas frequentes'),
		link('about', 'Como jogar e como usar o guia'),
		link('difficulty'),
		link('mechanics'),
		'',
		'## Detonado (guia de missões)',
		'',
		link('guide', 'Visão geral do detonado'),
		...chapters.map((d) => link(d.id)),
		link('guide/known-issues'),
		link('guide/hidden-items'),
		'',
		'## Referência',
		'',
		ref('/pokemon/', 'Pokémon', 'cada Pokémon com tipos, habilidades, atributos base, golpes, evoluções e onde capturar'),
		ref('/locations/', 'Locais', 'Pokémon selvagens, treinadores, itens, lojas e missões de cada lugar'),
		ref('/items/', 'Itens', 'cada item e onde obtê-lo'),
		ref('/moves/', 'Golpes', 'atributos de golpes, efeitos, mudanças neste hack e quem aprende'),
		ref('/trainers/', 'Treinadores', 'Líderes de Ginásio, rivais e todas as outras equipes de treinadores'),
		ref('/abilities/', 'Habilidades', 'efeitos das habilidades e os Pokémon que as possuem'),
		ref('/tms/', 'TMs e HMs', 'cada TM e HM, onde obter e Pokémon compatíveis'),
		ref('/tutors/', 'Tutores de golpes', 'quem ensina qual golpe, onde e por qual pagamento'),
		ref('/team-builder/', 'Construtor de Equipes', 'planeje um time de seis com locais de captura e calculadora de dano'),
		ref('/damage-calc/', 'Calculadora de dano', 'seu time contra todos os treinadores em ordem de rota, com sets editáveis nos dois lados'),
		ref('/save-editor/', 'Editor de save', 'edite um arquivo de save no navegador'),
		'',
		'## Projeto',
		'',
		ref('/changelog/', 'Histórico de versões e colaboradores', 'o que mudou em cada lançamento e quem ajudou'),
		ref('/about/#créditos', 'Créditos', 'a hack original, v4, os patches chineses, o inglês v3 e fontes gráficas'),
		ref('/about/#licença', 'Licença', 'todos os direitos reservados ao texto do guia; links e citações curtas são bem-vindos'),
		ref('/contribute/', 'Relatar um problema ou contribuir', 'como relatar erros'),
		'',
		'## Opcional',
		'',
		`- [Texto completo](${abs('/llms-full.txt')}): as páginas iniciais, as perguntas frequentes e o resumo de cada capítulo do detonado em um único arquivo Markdown`,
		'',
	];
	return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
