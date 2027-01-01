import { EditorError } from '../core/errors.js';

const FALLBACK = 'O editor recusou essa mudança. O save original não foi alterado.';
const UNEXPECTED = 'Algo deu errado. O seu save original não foi alterado. Recarregue o editor e tente de novo.';

const TEXT: Record<string, string> = {
  'A boxed replacement must preserve PID because the existing party tail uses it as its encryption key.': 'Este Pokémon da equipe só aceita um substituto com a mesma personalidade. Remova-o e adicione o novo.',
  'A party Pokémon is needed as the trainer template.': 'É preciso ter um Pokémon na equipe para servir de modelo.',
  'Ability slot must be 0, 1 or 2.': 'Escolha um espaço de Habilidade válido.',
  'All eight pending gift slots are occupied.': 'Os oito espaços de presentes pendentes estão ocupados.',
  'All three Wonder Card slots are occupied.': 'Os três espaços de Cartão Maravilha estão ocupados.',
  'An empty move slot must have zero PP and PP Ups.': 'Um espaço de golpe vazio não pode ter PP nem Mais PP.',
  'Box is full.': 'A Caixa está cheia.',
  'Choose None, Infected or Cured for Pokérus.': 'Escolha Nenhum, Infectado ou Curado para o Pokérus.',
  'Choose a gender.': 'Escolha um gênero.',
  'Choose a named move from the available choices.': 'Escolha um golpe da lista.',
  'Choose a shiny state.': 'Escolha se o Pokémon é brilhante.',
  'Choose a supported species.': 'Escolha uma espécie da lista.',
  'Choose a valid ability.': 'Escolha uma Habilidade válida.',
  'Choose a valid item.': 'Escolha um item válido.',
  'Choose an Origin .ohgpk4 file.': 'Escolha um arquivo .ohgpk4 do Origin.',
  'Choose an Origin .ohgwc4 file.': 'Escolha um arquivo .ohgwc4 do Origin.',
  'Choose an empty destination slot.': 'Escolha um espaço vazio como destino.',
  'Choose an occupied Wonder Card.': 'Escolha um espaço que tenha Cartão Maravilha.',
  'Choose an occupied slot.': 'Escolha um espaço com Pokémon.',
  'Choose up to four moves.': 'Escolha até quatro golpes.',
  'Could not find a matching personality value.': 'Não foi possível gerar um Pokémon com essa combinação.',
  'Could not generate a distinct personality.': 'Não foi possível gerar um Pokémon com identidade própria.',
  'Could not generate distinct identities.': 'Não foi possível gerar Pokémon com identidades diferentes.',
  'Could not read the selected save. Choose the file again.': 'Não foi possível ler o save. Escolha o arquivo de novo.',
  'Editing equal-counter mirrors is unsupported; save once in-game first': 'As duas cópias deste save têm o mesmo contador. Salve uma vez no jogo e abra o arquivo de novo.',
  'Egg gift does not contain an egg.': 'Este presente de Ovo não tem um Ovo.',
  'Egg stat editing is unsupported.': 'Não dá para editar os atributos de um Ovo.',
  'Eggs cannot have their ability changed.': 'Não dá para mudar a Habilidade de um Ovo.',
  'Eggs cannot hold items.': 'Ovos não seguram itens.',
  'Expected a 512 KiB .sav file or a DeSmuME .dsv save. Emulator save states are unsupported.': 'Use um arquivo .sav de 512 KiB ou um .dsv do DeSmuME. Save states de emulador não funcionam.',
  'Expected a Wonder Card.': 'O arquivo não é um Cartão Maravilha.',
  'Expected a raw 512 KiB Origin save (.sav).': 'Use um save .sav do Origin com 512 KiB.',
  'Experience must fit this species’ level 1–100 growth curve.': 'A experiência não combina com os níveis 1 a 100 desta espécie.',
  'HP and status require a party record.': 'PS e condição só podem ser editados em Pokémon da equipe.',
  'Hatch the egg before changing gender.': 'Choque o Ovo antes de mudar o gênero.',
  'Hatch the egg before changing species.': 'Choque o Ovo antes de mudar a espécie.',
  'Invalid DeSmuME footer.': 'O final do arquivo .dsv do DeSmuME está inválido.',
  'Invalid date.': 'Data inválida.',
  'Invalid item stack.': 'Item ou quantidade inválida.',
  'Invalid move ID, PP, or PP Ups.': 'Golpe, PP ou Mais PP inválido.',
  'Keep at least one party Pokémon.': 'Deixe pelo menos um Pokémon na equipe.',
  'Level must be 1–100.': 'O nível deve ficar entre 1 e 100.',
  'Native recovery would select an invalid storage block through its artificial zero counter; editing is unsafe.': 'As Caixas deste save estão danificadas, e editar poderia piorar. Salve no jogo e tente de novo.',
  'No coherent general/storage generation is intact; native recovery is unsafe.': 'Nenhuma cópia deste save está inteira. Use um backup.',
  'No gender change preserves this Pokémon’s nature, ability and shiny status.': 'Mudar o gênero deste Pokémon mudaria também a Natureza, a Habilidade ou o brilho.',
  'OT name contains unsupported characters or surrounding spaces.': 'O nome do TO tem caracteres que o jogo não aceita ou espaços nas pontas.',
  'OT name must contain 1–7 characters.': 'O nome do TO deve ter de 1 a 7 caracteres.',
  'Only native Pokémon, Egg and Item gift imports are validated.': 'Só dá para importar presentes de Pokémon, Ovo e item.',
  'Origin Pokédex marker is missing.': 'A Pokédex deste save não foi reconhecida.',
  'PC box or slot is outside storage.': 'Essa Caixa ou esse espaço não existe no PC.',
  'PP Ups must be between 0 and 3.': 'O número de Mais PP deve ficar entre 0 e 3.',
  'Party slot is outside the current party.': 'Esse espaço está fora da equipe atual.',
  'Pokémon checksum mismatch.': 'Os dados deste Pokémon estão corrompidos.',
  'Reference data unavailable. Reload the editor before editing inventory.': 'Os dados de itens não carregaram. Recarregue o editor.',
  'Reference growth data unavailable. Reload the editor before changing level.': 'Os dados de experiência não carregaram. Recarregue o editor.',
  'Remove held mail before transferring between party and PC.': 'Tire a Carta do Pokémon antes de passar entre a equipe e o PC.',
  'Save data must be exactly 512 KiB.': 'O save deve ter exatamente 512 KiB.',
  'That gender is not possible for this species.': 'Esta espécie não pode ter esse gênero.',
  'The party is full. Remove a Pokémon first.': 'A equipe está cheia. Remova um Pokémon primeiro.',
  'The party needs at least one Pokémon.': 'A equipe precisa de pelo menos um Pokémon.',
  'This Pokémon is naturally shiny. Removing that would require changing its identity and is not supported.': 'Este Pokémon é brilhante por natureza, e isso não pode ser removido.',
  'This Wonder Card is already stored.': 'Este Cartão Maravilha já está guardado.',
  'This file has the size of a DeSmuME .dsv save but no valid DeSmuME footer.': 'O arquivo tem o tamanho de um .dsv do DeSmuME, mas não é um .dsv válido.',
  'This species cannot have the selected gender.': 'Esta espécie não pode ter esse gênero.',
  'This unique gift was already received. Clear its receipt flag first if you intend to receive it again.': 'Este presente único já foi recebido. Desmarque o recebimento para receber de novo.',
  'Total EVs cannot exceed 510.': 'A soma dos EVs não pode passar de 510.',
  'Trainer name must have 1–7 characters.': 'O nome do Treinador deve ter de 1 a 7 caracteres.',
  'Transfers append to the party.': 'O Pokémon entra no próximo espaço livre da equipe.',
  'Unknown Origin gift item.': 'O item deste presente não existe no Origin.',
  'Unknown box.': 'Essa Caixa não existe.',
  'Unsupported Origin species or form.': 'Esta espécie ou forma não existe no Origin.',
  'Unsupported Poké Ball.': 'Esta Poké Bola não existe no Origin.',
  'Unsupported Pokémon flags: record may be open or corrupt.': 'Os dados deste Pokémon podem estar corrompidos.',
  'Unsupported Wonder Card ID.': 'Número de Cartão Maravilha inválido.',
  'Unsupported Wonder Card type.': 'Este tipo de Cartão Maravilha não é aceito.',
  'Unsupported nature.': 'Escolha uma Natureza da lista.',
  'Unsupported nickname characters.': 'O apelido tem caracteres que o jogo não aceita.',
  'Unsupported party header: expected capacity 6 and count 0–6.': 'A equipe deste save não foi reconhecida.',
  'Unsupported species form.': 'Esta forma não existe no Origin.',
  'Unsupported species/form.': 'Esta espécie ou forma não existe no Origin.',
  'Unsupported trainer name.': 'O nome do Treinador tem caracteres que o jogo não aceita.',
  'Use a template without natural shininess to fill a box with exactly one shiny copy.': 'Use como modelo um Pokémon que não seja brilhante por natureza.',
};

const LABEL: Record<string, string> = {
  'Base stat': 'Atributo base', Coins: 'Fichas', 'Current HP': 'PS atuais', EV: 'EV', Hours: 'Horas', IV: 'IV', Item: 'Item', Level: 'Nível',
  'Maximum HP': 'PS máximos', 'Met level': 'Nível do encontro', Minutes: 'Minutos', Money: 'Dinheiro', Move: 'Golpe', Nature: 'Natureza', PP: 'PP',
  'Poké Ball': 'Poké Bola', Quantity: 'Quantidade', Seconds: 'Segundos', 'Secret ID': 'ID secreto', Species: 'Espécie', 'Trainer ID': 'ID de Treinador',
  Year: 'Ano', friendship: 'Amizade', level: 'Nível',
};
const labelText = (label: string) => LABEL[label] ?? 'Esse valor';

const PATTERNS: readonly [RegExp, (...groups: string[]) => string][] = [
  [/^(.+) must be (?:an integer from |between )?(\d+)(?:–| to | and )(\d+)\.$/, (label, min, max) => `${labelText(label!)}: use um número de ${min} a ${max}.`],
  [/^.+ holds at most (\d+) different items\.$/, max => `Este bolso guarda no máximo ${max} itens diferentes.`],
  [/^Neither copy of the save is intact\./, () => 'Nenhuma cópia deste save está inteira. Confira se é um save do Origin HeartGold ou use um backup.'],
  [/ checksum failed\.$/, () => 'Parte deste save está corrompida.'],
  [/ has an unsupported footer\.$/, () => 'Este arquivo não parece ser um save do Origin HeartGold.'],
];

/** Portuguese text for the errors of the shared save core, which keeps its own messages in English. */
export function errorTextPt(error: unknown, itemName?: (id: number) => string | undefined): string {
  if (!(error instanceof EditorError)) return UNEXPECTED;
  const { context, message } = error;
  if (context) {
    const item = itemName?.(context.itemId) ?? `Item nº ${context.itemId}`;
    return context.kind === 'wrong-pocket' ? `${item} não vai neste bolso.` : `${item} aparece mais de uma vez. Mude a quantidade.`;
  }
  const exact = TEXT[message];
  if (exact) return exact;
  for (const [pattern, text] of PATTERNS) {
    const match = pattern.exec(message);
    if (match) return text(...match.slice(1));
  }
  return FALLBACK;
}
