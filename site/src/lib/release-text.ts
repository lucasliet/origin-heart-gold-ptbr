import { splitCjk } from './rehype-a11y.mjs';

const escapeHtml = (text: string) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** One line of a release summary as HTML. The summaries use **bold** only. */
export const releaseChangeHtml = (text: string) => splitCjk(escapeHtml(text))
	.map((part) => typeof part === 'string' ? part : `<span lang="${part.lang}">${part.text}</span>`).join('')
	.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
