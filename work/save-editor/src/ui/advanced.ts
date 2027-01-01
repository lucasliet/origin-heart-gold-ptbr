import {h} from './dom.js';
import {combobox} from './combobox.js';
import {readPokemonMetadata,patchPokemonMetadata,patchPokemonExperience,decodePokemon,type PokemonMetadata} from '../core/pokemon.js';
import {editorReference} from '../core/editor-reference.js';
import {recordAt,fillBox,sortBox,batchBox,searchPokemon,type PokemonLocation} from '../core/operations.js';
import {patchPokemonStats} from '../core/pokemon.js';
import {type BundledOriginData} from '../core/bundled-data.js';
export interface EditorContext {
 bytes:Uint8Array;location:PokemonLocation;data:BundledOriginData;
 commit:(change:(bytes:Uint8Array)=>Uint8Array,message:string)=>void;
 navigate:(location:PokemonLocation)=>void;error:(message:string)=>void;
}
function download(text:string,name:string):void {const url=URL.createObjectURL(new Blob([text],{type:'application/json'})),a=h('a',{href:url,download:name});a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}
function field(label:string,input:HTMLElement):HTMLElement{return h('label',{class:'field'},label,input);}
function numeric(value:number,min:number,max:number,change:(n:number)=>void):HTMLInputElement {const input=h('input',{type:'number',value,min,max,step:1});input.addEventListener('change',()=>{if(input.value!==''&&Number.isInteger(Number(input.value)))change(Number(input.value));});return input;}
export function metadataFields(metadata:PokemonMetadata,change:(changes:Partial<PokemonMetadata>)=>void,isEgg=false):HTMLElement {
 const fields=h('div',{class:'editor-fields'});
 const addNumber=(label:string,key:'friendship'|'language'|'originGame'|'metLevel'|'metLocation'|'eggLocation'|'encounterType',max:number)=>fields.append(field(label,numeric(metadata[key],0,max,n=>change({[key]:n}))));
 addNumber(isEgg?'Ciclos para chocar':'Amizade','friendship',255);addNumber('ID do idioma','language',8);addNumber('ID do jogo de origem','originGame',255);addNumber('Nível de encontro','metLevel',100);addNumber('ID do local de encontro','metLocation',65535);addNumber('ID do local do Ovo (0 = não chocado)','eggLocation',65535);addNumber('ID do tipo de encontro','encounterType',255);
 const balls=['Bola Mestra','Ultra Bola','Grande Bola','Poké Bola','Bola Safari','Bola Rede','Bola Mergulho','Bola Ninho','Bola Repetição','Bola Tempo','Bola Luxo','Bola Presenteada','Bola Crepúsculo','Bola Cura','Bola Rápida','Bola Preciosa','Bola Veloz','Bola Nível','Bola Isca','Bola Pesada','Bola Amor','Bola Amizade','Bola Lunar','Bola Esporte'];
 const ball=h('select',{},...balls.map((name,i)=>h('option',{value:i+1},name)));ball.value=String(metadata.ball||4);ball.addEventListener('change',()=>change({ball:Number(ball.value)}));fields.append(field('Capturado com',ball));
 const gender=h('select',{},h('option',{value:'male'},'Masculino'),h('option',{value:'female'},'Feminino'));gender.value=metadata.otGender;gender.addEventListener('change',()=>change({otGender:gender.value as 'male'|'female'}));fields.append(field('Gênero do TO',gender));
 for(const key of ['metDate','eggDate'] as const){const date=h('input',{type:'date',value:metadata[key],min:'2000-01-01',max:'2255-12-31'});date.addEventListener('change',()=>change({[key]:date.value}));fields.append(field(key==='metDate'?'Data de encontro':'Data do Ovo',date));}
 const fateful=h('input',{type:'checkbox',checked:metadata.fateful});fateful.addEventListener('change',()=>change({fateful:fateful.checked}));fields.append(field('Encontro fatídico',fateful));return fields;
}
export function advancedPokemon(ctx:EditorContext):DocumentFragment {
 const record=recordAt(ctx.bytes,ctx.location),mon=decodePokemon(record),metadata=readPokemonMetadata(record);
 const patch=(changes:Partial<PokemonMetadata>)=>ctx.commit(bytes=>{
 const current=recordAt(bytes,ctx.location),next=patchPokemonMetadata(current,changes);
 return ctx.location.kind==='party'?patchParty(bytes,ctx.location.slot,next):patchBox(bytes,ctx.location.box,ctx.location.slot,next);
 },'Detalhes do Pokémon atualizados');
 const nickname=h('input',{type:'text',value:metadata.nickname??'',maxlength:10,'aria-label':'Apelido'});nickname.addEventListener('change',()=>patch({nickname:nickname.value,nicknamed:true}));
 const named=h('input',{type:'checkbox',checked:metadata.nicknamed});named.addEventListener('change',()=>patch(named.checked?{nicknamed:true}:{nickname:ctx.data.catalog.getSpecies(mon.speciesId)!.name.slice(0,10),nicknamed:false}));
 const personal=ctx.data.getPersonal(mon.speciesId,mon.form),exp=numeric(mon.experience,personal.growthThresholds[1]!,personal.growthThresholds[100]!,experience=>ctx.commit(bytes=>{
 const next=patchPokemonExperience(recordAt(bytes,ctx.location),experience,personal);return ctx.location.kind==='party'?patchParty(bytes,ctx.location.slot,next):patchBox(bytes,ctx.location.box,ctx.location.slot,next);
 },'Experiência atualizada'));
 const encounter=metadataFields(metadata,patch,mon.isEgg);
 const friendship=encounter.firstElementChild!;friendship.remove();
 const identity=h('section',{class:'tile span-2 pokemon-identity'},h('h2',{},'Apelido e amizade'),
   h('div',{class:'editor-fields identity-fields'},field('Apelido',nickname),field('Possui apelido',named),friendship,field('Experiência',exp)));
 const origin=h('section',{class:'tile span-4 pokemon-origin'},h('h2',{},'Origem e encontro'),encounter);
 const cards=document.createDocumentFragment();cards.append(identity,origin);return cards;
}
import {patchPartyRecord as patchParty,patchBoxRecord as patchBox} from '../core/save.js';
export function boxTools(ctx:EditorContext,box:number):HTMLElement {
 const section=h('details',{class:'editor-advanced'},h('summary',{},'Ferramentas da caixa'),h('div',{class:'editor-tools'},
 h('button',{type:'button',class:'btn small',onclick:()=>ctx.commit(bytes=>sortBox(bytes,box),'Caixa ordenada')},'Ordenar por espécie'),
 h('button',{type:'button',class:'btn small',disabled:!decodePokemon(recordAt(ctx.bytes,ctx.location)).speciesId,onclick:()=>ctx.commit(bytes=>fillBox(bytes,box,recordAt(bytes,ctx.location)),'Espaços livres preenchidos com Pokémon distintos')},'Preencher espaços vazios'),
 h('button',{type:'button',class:'btn small',onclick:()=>ctx.commit(bytes=>batchBox(bytes,box,record=>{const mon=decodePokemon(record),personal=ctx.data.getPersonal(mon.speciesId,mon.form);return patchPokemonStats(record,{ivs:{hp:31,attack:31,defense:31,speed:31,spAttack:31,spDefense:31}},personal,personal.growthThresholds);}), 'IVs da caixa maximizados')},'Maximizar IVs da caixa'),
 h('button',{type:'button',class:'btn small',onclick:()=>ctx.commit(bytes=>batchBox(bytes,box,record=>patchPokemonMetadata(record,{friendship:255})),'Amizade da caixa maximizada')},'Maximizar amizade da caixa')));
 const search=h('input',{type:'search',placeholder:'Buscar na equipe e em todas as caixas','aria-label':'Buscar na base de Pokémon'}),list=h('div',{class:'editor-tools'});
 search.addEventListener('input',()=>{try{list.replaceChildren(...searchPokemon(ctx.bytes,search.value,ctx.data).slice(0,40).map(match=>h('button',{type:'button',class:'btn small',onclick:()=>ctx.navigate(match.location)},`${match.name} · ${match.location.kind==='party'?`Equipe ${match.location.slot+1}`:`Caixa ${match.location.box+1}/${match.location.slot+1}`}`)));}catch(error){ctx.error(String(error));}});section.append(search,list);return section;
}
export function itemReference(ctx:EditorContext):HTMLElement {
 const display=h('div',{}),picker=combobox({id:'reference-item',label:'Buscar qualquer item',value:undefined,choices:ctx.data.inventory.items.filter(i=>!i.name.startsWith('Item #')),onSelect:id=>{
 const item=ctx.data.inventory.getItem(id)!,ref=editorReference.items[id];if(!ref)return;
 display.replaceChildren(h('h3',{},item.name),h('p',{class:'note'},`#${id} · Preço ${ref.price} · Efeito segurado ${ref.hold} (${ref.holdParameter}) · Arremessar ${ref.flingPower} / efeito ${ref.flingEffect} · Uso mapa ${ref.fieldUse} · batalha ${ref.battleUse} · equipe ${ref.partyUse}`),h('button',{type:'button',class:'btn small',onclick:()=>ctx.commit(bytes=>{const inventory=readInventory(bytes),pocket=POCKETS.find(p=>p.id===item.pocket)!,items=inventory.pockets[item.pocket].map(i=>({...i})),existing=items.find(i=>i.id===id);if(existing)existing.quantity=Math.min(pocket.maxQuantity,existing.quantity+1);else items.push({id,quantity:1});return patchInventoryPocket(bytes,item.pocket,items,ctx.data.inventory);},'Item adicionado')},'Adicionar ×1 à mochila'));
 }});
 return h('details',{class:'editor-advanced'},h('summary',{},'Referência de itens'),picker,display);
}
import {POCKETS,readInventory,patchInventoryPocket} from '../core/inventory.js';
import {readPokedex,patchPokedex,completePokedex} from '../core/pokedex.js';
let selectedDexSpecies=1;
export function pokedexTile(ctx:EditorContext):HTMLElement {
 const tile=h('section',{class:'tile span-2 pokedex-tile'},h('h2',{},'Pokédex',h('span',{class:'aside'},'1.025 espécies')));
 try {
   const dex=readPokedex(ctx.bytes),display=h('div',{class:'dex-selection'});
   const metric=(label:string,count:number)=>h('div',{class:'dex-metric'},
     h('div',{class:'dex-metric-label'},h('span',{},label),h('strong',{class:'num'},count.toLocaleString('pt-BR'))),
     h('progress',{max:1025,value:count,'aria-label':`${label} Pokémon`}),h('span',{class:'dex-percent num'},`${Math.round(count/1025*100)}%`));
   const showSpecies=(id:number)=>{
     const species=ctx.data.catalog.getSpecies(id)!;
     display.replaceChildren(h('div',{class:'dex-species-heading'},img(miniSpriteUrl(id,false),species.name),
       h('div',{},h('span',{class:'dex-number num'},`Nº ${String(id).padStart(4,'0')}`),h('h3',{},species.name))),
       h('div',{class:'dex-flags'},...(['seen','caught'] as const).map(key=>h('button',{type:'button',class:'dex-flag','aria-pressed':String(dex[key][id-1]),
         onclick:()=>ctx.commit(bytes=>patchPokedex(bytes,id,{[key]:!dex[key][id-1]}),'Registro da Pokédex atualizado')},
         h('span',{'aria-hidden':'true'},dex[key][id-1]?'✓':'○'),key==='seen'?'Visto':'Capturado'))));
   };
   const picker=combobox({id:'dex-species',label:'Espécie da Pokédex',value:selectedDexSpecies,choices:[...ctx.data.catalog.species],onSelect:id=>{selectedDexSpecies=id;showSpecies(id);}});
   showSpecies(selectedDexSpecies);
   tile.append(h('div',{class:'dex-metrics'},metric('Vistos',dex.seenCount),metric('Capturados',dex.caughtCount)),
     h('div',{class:'dex-browser'},picker,display),h('button',{type:'button',class:'btn ghost dex-complete',onclick:()=>ctx.commit(completePokedex,'Todas as espécies base marcadas como vistas e capturadas')},'Marcar todos vistos e capturados'));
 } catch(error){tile.append(h('p',{class:'note'},String(error)));}
 return tile;
}
import {img,miniSpriteUrl} from './sprites.js';

import {readMysteryGifts,patchGiftReceived,removePendingGift,removeWonderCard,exportWonderCard,importWonderCard} from '../core/mystery-gift.js';
export function mysteryGiftTile(ctx:EditorContext):HTMLElement {
 const state=readMysteryGifts(ctx.bytes),tile=h('section',{class:'tile span-2'},h('h2',{},'Mystery Gift'));
 const enabled=h('input',{type:'checkbox',checked:state.received[2047]});enabled.addEventListener('change',()=>ctx.commit(bytes=>patchGiftReceived(bytes,2047,enabled.checked),'Flag especial de recebimento atualizada'));tile.append(field('Flag especial de recebimento (2047)',enabled));
 const tags=['Vazio','Pokémon','Ovo','Item','Regras de batalha','Decoração','Decoração Pokémon','Ovo de Manaphy','Cartão de Sócio','Carta do Carvalho','Flauta Celeste','Pokétch','Chave Secreta','Pokémon de filme','Pokéwalker','Foto'];
 for(const card of state.cards){const occupied=card.tag>0&&card.tag<16;tile.append(h('details',{class:'editor-advanced'},h('summary',{},`Cartão ${card.slot+1} · ${occupied?(card.title??`#${card.id}`):'Vazio'}`),occupied?h('div',{class:'editor-tools'},h('span',{class:'note'},`ID ${card.id} · ${tags[card.tag]}`),h('button',{class:'btn small',type:'button',onclick:()=>download(exportWonderCard(ctx.bytes,card.slot),`card-${card.id}.ohgwc4`)},'Exportar cartão'),h('button',{class:'btn small',type:'button',onclick:()=>ctx.commit(bytes=>removeWonderCard(bytes,card.slot),'Cartão e presentes pendentes removidos')},'Remover cartão e presente')):null));}
 const pending=state.gifts.filter(g=>g.tag>0&&g.tag<16);tile.append(h('details',{class:'editor-advanced'},h('summary',{},`Presentes pendentes · ${pending.length}/8`),...pending.map(g=>h('div',{class:'editor-tools'},h('span',{},`${g.slot+1}. ${tags[g.tag]} · cartão ${g.cardSlot+1}`),h('button',{type:'button',class:'btn small',onclick:()=>ctx.commit(bytes=>removePendingGift(bytes,g.slot),'Presente pendente removido')},'Remover presente pendente')))));
 let flagID=0;const status=h('p',{class:'note'},'Recebimento 0: '+(state.received[0]?'Recebido':'Disponível')),id=numeric(0,0,2046,n=>{flagID=n;status.textContent=`Recebimento ${n}: ${state.received[n]?'Recebido':'Disponível'}`;});tile.append(h('details',{class:'editor-advanced'},h('summary',{},'Flags de recebimento'),field('ID do presente',id),status,h('div',{class:'editor-tools'},...([true,false] as const).map(received=>h('button',{type:'button',class:'btn small',onclick:()=>ctx.commit(bytes=>patchGiftReceived(bytes,flagID,received),'Recebimento atualizado')},received?'Marcar recebido':'Liberar de novo')))));
 const importFile=h('input',{type:'file',accept:'.ohgwc4,application/json','aria-label':'Importar Cartão Maravilha do Origin'});importFile.addEventListener('change',()=>{void (async()=>{try{const input=importFile.files?.[0];if(!input)return;const text=await input.text();ctx.commit(bytes=>importWonderCard(bytes,text,ctx.data),'Cartão Maravilha importado');}catch(error){ctx.error(String(error));}})();});
 tile.append(h('details',{class:'editor-advanced'},h('summary',{},'Importar cartão do Origin'),importFile,h('p',{class:'note'},'Importa cartões .ohgwc4 nativos de Pokémon, Ovo ou Item exportados do Origin. Cartões especiais e flags não relacionadas são preservados.')));return tile;
}
