// Sura Mahjong Academy — practice game v2: you (East) vs 3 bots, practice card, in-game helper
(function(){
const SU=['b','c','d'];
const ORD=k=>{const s=k[0];if('bcd'.includes(s))return 'bcd'.indexOf(s)*10+ +k.slice(1);if(s==='w')return 40+'NEWS'.indexOf(k[1]);if(s==='r')return 50+'RGS'.indexOf(k[1]);return k==='f'?60:70};
const toT=k=>{const s=k[0];if('bcd'.includes(s))return{s,n:+k.slice(1)};if(s==='w'||s==='r')return{s,n:k[1]};return{s:k}};
const DR={b:'rG',c:'rR',d:'rS'};
const PERMS=[];SU.forEach(x=>SU.forEach(y=>{if(x!==y)PERMS.push([x,y,SU.find(q=>q!==x&&q!==y)])}));
const DP=[['rR','rG'],['rR','rS'],['rG','rS']];
const D3=(ru,en,es)=>({ru,en,es});
const HANDS=[
 {cat:'2026',id:'A',val:25,cl:[['FF',0],['2026',1],['2222',2],['6666',3]],d:D3('2026 одной масти, 2222 и 6666 двух других','2026 in one suit, 2222 and 6666 in the other two','2026 de un palo, 2222 y 6666 de los otros dos'),
  n:D3('0 — это Soap (белый дракон). Как ноль он подходит к любой масти.','0 is Soap (the White Dragon). As a zero it goes with any suit.','El 0 es Soap (Dragón Blanco). Como cero vale para cualquier palo.'),
  gen:()=>PERMS.map(([x,y,z])=>[['f',2],[x+2,1],['rS',1],[x+2,1],[x+6,1],[y+2,4],[z+6,4]])},
 {cat:'2026',id:'B',val:30,cl:[['2026',1],['NNNN',0],['SSSS',0],['FF',0]],d:D3('2026 любой масти, четыре Севера и четыре Юга','2026 in any suit, four Norths and four Souths','2026 de cualquier palo, cuatro Nortes y cuatro Sures'),
  n:D3('0 — это Soap, он подходит к любой масти.','0 is Soap and goes with any suit.','El 0 es Soap y vale para cualquier palo.'),
  gen:()=>SU.map(x=>[[x+2,1],['rS',1],[x+2,1],[x+6,1],['wN',4],['wS',4],['f',2]])},
 {cat:'2468',id:'C',val:25,cl:[['FF',0],['222',1],['444',1],['666',2],['888',2]],d:D3('2 и 4 одной масти, 6 и 8 другой','2s and 4s one suit, 6s and 8s another','2 y 4 de un palo, 6 y 8 de otro'),
  gen:()=>PERMS.map(([x,y])=>[['f',2],[x+2,3],[x+4,3],[y+6,3],[y+8,3]])},
 {cat:'2468',id:'D',val:25,cl:[['22',1],['444',1],['66',1],['888',1],['DDDD',1]],d:D3('всё одной масти и дракон этой масти','all one suit plus that suit\'s dragon','todo de un palo y el dragón de ese palo'),
  n:D3('D того же цвета — дракон этой масти: Bam → зелёный, Crack → красный, Dot → белый (Soap).','A D in the same colour is that suit\'s dragon: Bam → Green, Crack → Red, Dot → White (Soap).','Una D del mismo color es el dragón de ese palo: Bam → Verde, Crack → Rojo, Dot → Blanco (Soap).'),
  gen:()=>SU.map(x=>[[x+2,2],[x+4,3],[x+6,2],[x+8,3],[DR[x],4]])},
 {cat:'like',id:'E',val:25,cl:[['FFFF',0],['1111',1],['111',2],['111',3]],d:D3('одно и то же число во всех трёх мастях','the same number in all three suits','el mismo número en los tres palos'),
  n:D3('Любое число от 1 до 9, например 7: 7777 Bam, 777 Crack, 777 Dot.','Any number 1–9, e.g. 7: 7777 Bam, 777 Crack, 777 Dot.','Cualquier número del 1 al 9, p. ej. 7: 7777 Bam, 777 Crack, 777 Dot.'),
  gen:()=>{const o=[];for(let n=1;n<=9;n++)SU.forEach(x=>{const [y,z]=SU.filter(q=>q!==x);o.push([['f',4],[x+n,4],[y+n,3],[z+n,3]])});return o}},
 {cat:'run',id:'F',val:25,cl:[['FFFF',0],['1111',1],['2222',1],['33',1]],d:D3('любые 3 числа подряд, одна масть','any 3 consecutive numbers, one suit','3 números seguidos cualesquiera, un palo'),
  n:D3('Можно 1-2-3, 4-5-6, 7-8-9 и так далее.','Can be 1-2-3, 4-5-6, 7-8-9 and so on.','Puede ser 1-2-3, 4-5-6, 7-8-9, etc.'),
  gen:()=>{const o=[];SU.forEach(x=>{for(let n=1;n<=7;n++)o.push([['f',4],[x+n,4],[x+(n+1),4],[x+(n+2),2]])});return o}},
 {cat:'run',id:'G',val:25,cl:[['111',1],['2222',1],['333',1],['DDDD',1]],d:D3('3 числа подряд одной масти и дракон этой масти','3 consecutive numbers in one suit plus that suit\'s dragon','3 números seguidos de un palo y el dragón de ese palo'),
  n:D3('Числа любые подряд. D — дракон той же масти.','Any consecutive numbers. D is the dragon of the same suit.','Cualquier número seguido. D es el dragón del mismo palo.'),
  gen:()=>{const o=[];SU.forEach(x=>{for(let n=1;n<=7;n++)o.push([[x+n,3],[x+(n+1),4],[x+(n+2),3],[DR[x],4]])});return o}},
 {cat:'odd',id:'H',val:30,cl:[['11',1],['333',1],['5555',1],['777',1],['99',1]],d:D3('ровно 1, 3, 5, 7, 9 — всё одной масти','exactly 1, 3, 5, 7, 9 — all one suit','exactamente 1, 3, 5, 7, 9 — todo de un palo'),
  n:D3('Цифры на карте точные: другие нечётные числа нельзя. Меняется только масть.','Numbers on the card are exact: no other odd numbers. Only the suit can change.','Los números de la carta son exactos: no valen otros impares. Solo cambia el palo.'),
  gen:()=>SU.map(x=>[[x+1,2],[x+3,3],[x+5,4],[x+7,3],[x+9,2]])},
 {cat:'odd',id:'I',val:25,cl:[['FF',0],['111',1],['333',1],['555',1],['DDD',2]],d:D3('1, 3, 5 одной масти и дракон другой масти','1s, 3s, 5s in one suit plus a dragon of another suit','1, 3 y 5 de un palo y un dragón de otro palo'),
  n:D3('Цвет дракона другой — значит, это дракон другой масти, не той, что у цифр.','The dragon is a different colour, so it belongs to a different suit than the numbers.','El dragón es de otro color: es de un palo distinto al de los números.'),
  gen:()=>PERMS.map(([x,y])=>[['f',2],[x+1,3],[x+3,3],[x+5,3],[DR[y],3]])},
 {cat:'wd',id:'J',val:25,cl:[['NNNN',0],['EEE',0],['WWW',0],['SSSS',0]],d:D3('только ветра','winds only','solo vientos'),gen:()=>[[['wN',4],['wE',3],['wW',3],['wS',4]]]},
 {cat:'wd',id:'K',val:25,cl:[['NNN',0],['SSS',0],['DDDD',2],['DDDD',3]],d:D3('Север, Юг и два разных дракона','North, South and two different dragons','Norte, Sur y dos dragones distintos'),
  n:D3('Драконы любые, но два разных.','Any dragons, as long as they are two different ones.','Cualquier dragón, pero dos distintos.'),
  gen:()=>DP.map(([p,q])=>[['wN',3],['wS',3],[p,4],[q,4]])},
 {cat:'wd',id:'L',val:30,cl:[['FF',0],['DDDD',2],['DDDD',3],['NEWS',0]],d:D3('два разных дракона и по одному каждого ветра','two different dragons and one of each wind','dos dragones distintos y uno de cada viento'),
  n:D3('NEWS — четыре одиночные фишки: Север, Восток, Запад, Юг.','NEWS is four singles: North, East, West, South.','NEWS son cuatro fichas sueltas: Norte, Este, Oeste, Sur.'),
  gen:()=>DP.map(([p,q])=>[['f',2],[p,4],[q,4],['wN',1],['wE',1],['wW',1],['wS',1]])},
 {cat:'369',id:'M',val:25,cl:[['FF',0],['3333',1],['6666',2],['9999',3]],d:D3('3, 6 и 9 в трёх разных мастях','3s, 6s and 9s in three different suits','3, 6 y 9 en tres palos distintos'),
  gen:()=>PERMS.map(([x,y,z])=>[['f',2],[x+3,4],[y+6,4],[z+9,4]])},
 {cat:'sp',id:'N',val:50,conc:1,noJ:1,cl:[['NN',0],['EE',0],['WW',0],['SS',0],['11',1],['22',1],['33',1]],d:D3('пары ветров и 1, 2, 3 одной масти','pairs of winds and 1, 2, 3 in one suit','parejas de vientos y 1, 2, 3 de un palo'),
  gen:()=>SU.map(x=>[['wN',2],['wE',2],['wW',2],['wS',2],[x+1,2],[x+2,2],[x+3,2]])},
 {cat:'sp',id:'O',val:50,conc:1,noJ:1,cl:[['FF',0],['2468',1],['DD',1],['2468',2],['DD',2]],d:D3('2468 в двух мастях, у каждой пара своего дракона','2468 in two suits, each with a pair of its own dragon','2468 en dos palos, cada uno con una pareja de su dragón'),
  n:D3('D того же цвета — дракон этой масти: Bam → зелёный, Crack → красный, Dot → белый.','A D in the same colour is that suit\'s dragon: Bam → Green, Crack → Red, Dot → White.','Una D del mismo color es el dragón de ese palo: Bam → Verde, Crack → Rojo, Dot → Blanco.'),
  gen:()=>[['b','c'],['b','d'],['c','d']].map(([x,y])=>[['f',2],[x+2,1],[x+4,1],[x+6,1],[x+8,1],[DR[x],2],[y+2,1],[y+4,1],[y+6,1],[y+8,1],[DR[y],2]])}
];
const CAT={'2026':D3('2026','2026','2026'),'2468':D3('2468','2468','2468'),like:D3('Одинаковые числа','Like numbers','Números iguales'),run:D3('Числа подряд','Consecutive run','Números seguidos'),odd:D3('13579','13579','13579'),wd:D3('Ветра и драконы','Winds & dragons','Vientos y dragones'),'369':D3('369','369','369'),sp:D3('Пары и одиночные','Singles & pairs','Sueltas y parejas')};
const COL=['var(--ink)','#1f7a4a','#b3261e','#1d4f91'];
const VARS=[];
const add=(h,g)=>{const r={},m={},H=HANDS[h];g.forEach(([k,c])=>{r[k]=(r[k]||0)+c;if(c<3||H.noJ)m[k]=(m[k]||0)+c});VARS.push({h,g,r,m,conc:!!H.conc,noJ:!!H.noJ})};
HANDS.forEach((H,h)=>{H.line=H.cl.map(x=>x[0]).join(' ');H.gen().forEach(g=>add(h,g))});

function tally(hand,exp){const c={};let J=0;hand.forEach(t=>t.k==='j'?J++:c[t.k]=(c[t.k]||0)+1);exp.forEach(e=>c[e.k]=(c[e.k]||0)+e.t.length);return{c,J}}
function valid(v,exp){if(exp.length&&v.conc)return false;return exp.every(e=>v.g.some(([k,n])=>k===e.k&&n===e.t.length&&n>=3))}
function away(v,{c,J}){let st=0,fl=0;for(const k in v.r){let h=c[k]||0;const m=v.m[k]||0;if(h<m){st+=m-h;h=0}else h-=m;fl+=Math.max(0,v.r[k]-m-h)}return v.noJ?st+fl:st+Math.max(0,fl-J)}
function evalHand(hand,exp,hs){const t=tally(hand,exp);return VARS.filter(v=>valid(v,exp)&&(!hs||hs.includes(v.h))).map(v=>({v,a:away(v,t)})).sort((a,b)=>a.a-b.a)}
const size=(hand,exp)=>hand.length+exp.reduce((s,e)=>s+e.t.length,0);
function isMJ(hand,exp){return size(hand,exp)===14&&evalHand(hand,exp).some(x=>x.a===0)}
function chooseDiscard(hand,exp,noJoker,hs){
 const keys=[...new Set(hand.map(t=>t.k))];let cand=keys.filter(k=>k!=='j');if(!cand.length&&!noJoker)cand=keys;
 let best=null,bs=1e9;
 for(const k of cand){const i=hand.findIndex(t=>t.k===k);const h2=hand.slice(0,i).concat(hand.slice(i+1));const l=evalHand(h2,exp,hs).map(x=>x.a);
  const s=(l[0]??20)*100+(l[1]??20)*10+(l[2]??20)+Math.random()*.5;if(s<bs){bs=s;best=hand[i]}}
 return best}
function pickN(hand,n,hs){let h=[...hand];const out=[];for(let i=0;i<n;i++){const t=chooseDiscard(h,[],true,hs);if(!t)break;out.push(t);h=h.filter(x=>x!==t)}return out}
function makeWall(){const w=[];let id=0;const p=(k,n)=>{for(let i=0;i<n;i++)w.push({k,id:id++})};SU.forEach(s=>{for(let n=1;n<=9;n++)p(s+n,4)});'NEWS'.split('').forEach(d=>p('w'+d,4));'RGS'.split('').forEach(d=>p('r'+d,4));p('f',8);p('j',8);
 for(let i=w.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[w[i],w[j]]=[w[j],w[i]]}return w}

const GT={
ru:{title:'Пробная игра против трёх ботов',
 choose:'Вы — Восток, у вас 14 фишек. Справа от вас Юг, напротив Запад, слева Север. Посмотрите на свои фишки и на карту: какую руку вы бы выбрали? Нажмите на одну или две строки.',
 tips:['Масти можно менять. Например, в руке A 222 и 444 могут быть любой одной масти, а 666 и 888 — любой другой.','Выберите сразу две руки, а во время Чарльстона решите, какую выгоднее собирать.','Считайте джокеры: они заменяют фишку в группе из 3 и больше, но не в паре.'],
 startCh:'Начать Чарльстон',pickOne:'Выберите хотя бы одну руку.',choice:'Ваш выбор',keep:h=>`Собираю ${h}`,change:'Выбор можно поменять в любой момент: нажмите на другую строку карты.',
 cardH:'Учебная карта',colors:'Цвета — это не масти: один цвет = одна масть, разные цвета = разные масти. Какую масть взять, решаете вы.',
 seat:['Восток','Юг','Запад','Север'],you:'Вы',bots:['','Роуз','Дейзи','Айрис'],newG:'↺ Новая игра',hints:'Подсказки',wall:n=>`В стене: ${n}`,dir:{R:'вправо',A:'напротив',L:'влево'},
 pick3:(r,d,n)=>`${r===1?'Первый':'Второй'} Чарльстон, передача ${n} из 3: выберите 3 ненужные фишки и передайте ${d}.`,
 passB:d=>`Передать ${d} (3)`,noJ:'Джокеров передавать нельзя.',got:'Пришли 3 новые фишки — они подсвечены.',
 vote:'Первый Чарльстон закончен. Проводим второй? Нужно согласие всех четверых.',yes2:'Да, второй Чарльстон',stop:'Стоп',
 stopped:p=>`${p} говорит «стоп» — второго Чарльстона не будет.`,youStop:'Вы сказали «стоп» — второго Чарльстона не будет.',
 court:'Вежливая передача с игроком напротив (Запад) — по желанию. Выберите от 0 до 3 фишек.',courtB:n=>`Предложить ${n}`,skip:'Не нужно',
 courtR:(a,b,n)=>`Вы предложили ${a}, Запад — ${b}. Берём меньшее: ${n}.`,
 first:'Чарльстон закончен! Вы Восток — сбросьте первую фишку: нажмите на неё дважды или выберите и нажмите «Сбросить».',
 turn:'Ваш ход: выберите ненужную фишку и сбросьте.',drew:t=>`Вы взяли из стены ${t}.`,disc:'Сбросить',
 discBy:(p,t)=>`${p} сбрасывает ${t}.`,youDisc:t=>`Вы сбросили ${t}.`,youTook:t=>`«Колл!» Вы забрали ${t} и открыли группу.`,pickFirst:'Сначала нажмите на фишку, которую хотите сбросить, — она приподнимется. Потом «Сбросить» (или нажмите на неё ещё раз).',goOn:'Игра продолжается: выберите фишку и сбросьте.',dead:'Ваша открытая группа больше не подходит ни к одной руке на карте. В настоящей игре такая рука «мёртвая»: открытую группу забрать назад нельзя, выиграть уже не получится, но вы продолжаете ходить и сбрасывать до конца партии.',fits:h=>`Эта группа подходит к руке ${h}.`,callQ:'Нужна эта фишка? Решайте, пока идёт полоска.',call:'Колл!',callN:(n,j)=>`Колл: ${n}`+(j?` (${j} джок.)`:''),mj:'Маджонг!',pass:'Пропустить',
 jkDead:'Сброшенный джокер забрать нельзя.',
 called:(p,t)=>`«Колл!» ${p} забирает ${t} и открывает группу.`,youCalled:'Группа открыта. Теперь сбросьте одну фишку.',
 xch:'Можно обменять джокер: нажмите на джокер в открытой группе.',xchDone:'Обмен джокера: джокер теперь у вас!',
 why:{dead:h=>`Рука ${h} уже не собирается: то, что вы выложили, в неё не входит (выложенную группу забрать нельзя). Нажмите на карту и выберите другую руку, которая подходит к вашим открытым группам.`,conc:'Нельзя: ваша рука закрытая (C). Сброс в ней можно взять только для маджонга.',
  pair:(t,h)=>`Нельзя: в руке ${h} ${t} — это пара или одиночная фишка. Колл делают только для группы из 3 и больше одинаковых. Для пары или одиночки сброс можно взять, только если он даёт маджонг.`,
  notIn:t=>`Нельзя: ${t} нет в выбранной руке — забирать её незачем.`,
  notFit:(t,h)=>`Не стоит: ${t} не подходит к руке ${h} в том виде, как вы её уже собираете (по фишкам на стойке). Такой колл испортит руку.`,
  have:(t,n,h)=>`Колл не нужен: в руке ${h} нужно ${n} такие плитки, а у вас на стойке их уже ${n}. Группа собрана — держите её на стойке.`,few:(t,n,h)=>`Пока нельзя: чтобы открыть группу из ${n}, у вас на стойке уже должно быть ${n-1} фишки ${t} или джокеры. Сейчас: ${h}.`,
  notMJ:(n,h)=>`Это ещё не маджонг: до руки ${h} не хватает ${n}.`,jPair:t=>`Не хватает настоящей плитки ${t}: в паре джокер использовать нельзя — пара собирается только из двух настоящих одинаковых плиток.`},
 youWin:'Маджонг! Вы выиграли!',botWin:p=>`${p}: «Маджонг!»`,self:'из стены',onDisc:p=>`на сбросе: ${p}`,
 pays:(p,n)=>`${p} платит ${n}`,gets:(p,n)=>`${p} получает ${n}`,jl:'Без джокеров: всё ×2',youPay:n=>`Вы платите ${n}`,youGet:n=>`Вы получаете ${n}`,winHand:p=>`Выигрышная рука — ${p}:`,winExp:'Фишки с синей чертой снизу были выложены открыто (коллом).',
 wallG:'Стена закончилась, а маджонга нет — ничья. Перемешиваем и играем снова.',tot:'Счёт',
 away:n=>n?`не хватает ${n}`:'готово!',sugD:'Золотая точка — подсказка, какую фишку лучше отдать.',
 pts:n=>`+${n} очков в академию`,again:'Сыграть ещё',discs:'сбросы',looks:h=>`похоже на: ${h}`,
 watch:'Следите за соперниками: их сбросы и открытые группы показывают, что они собирают. Не отдавайте нужную им фишку.',
 danger:(t,p,h)=>`Осторожно: ${t} может пригодиться игроку ${p} — его открытые группы похожи на руку ${h}.`,
 anT:'Разбор партии',an:{init:(b,a,p,c)=>`По стартовым фишкам ближе всего была рука ${b} (не хватало ${a}). Вы выбрали ${p} (не хватало ${c}). Сравнивайте руки по тому, сколько фишек не хватает.`,initOk:p=>`Хороший выбор руки: по стартовым фишкам ${p} была ближе всего.`,pass:(t,h)=>`В Чарльстоне вы отдали ${t}, а она нужна для руки ${h}.`,disc:(n,t,a)=>`Ход ${n}: вы сбросили ${t}, а она была нужна вашей руке. Лучше было отдать ${a}.`,jokerSafe:'Вы сбросили джокера, который не нужен руке без джокеров. Это правильно и безопасно: сброшенный джокер никто не может забрать.',joker:'Вы сбросили джокера. В американском маджонге это почти всегда потеря: джокер заменяет любую фишку в группе.',missMJ:t=>`Вы пропустили маджонг: сброс ${t} завершал вашу руку!`,missCall:t=>`Можно было сделать колл на ${t}: он подходил к вашей руке и на стойке хватало фишек.`,wrong:n=>`Ошибочных коллов и «маджонгов»: ${n}. Это нормально — так и учатся. Перечитайте объяснения, которые появлялись.`,fed:(t,p)=>`Ваш сброс ${t} дал маджонг игроку ${p}. Перед сбросом смотрите на открытые группы и сбросы соперников.`,clean:'Все ваши сбросы были разумными — отлично!',deep:'Подробный разбор от помощника',deepQ:'Разбери мою партию: что я сделала хорошо и где ошиблась?'},timeL:'Время на решение:',sec:'сек',noLim:'без ограничения',pause:'⏸ Пауза',resume:'▶ Продолжить',paused:'Пауза: игра остановлена, подумайте спокойно. Можно сразу нажать «Колл!», «Маджонг!» или «Пропустить».',pileT:'Все сбросы',pileHint:'нажмите, чтобы рассмотреть',close:'Закрыть',left:'ещё',order:'Сбросы по порядку',pileNote:'✕ — сколько таких фишек уже сброшено, ▣ — сколько лежит в открытых группах. «Ещё» — сколько ещё может прийти из стены или лежит у соперников (ваши фишки на стойке тоже учтены). Каждой фишки по 4, цветов и джокеров по 8. Пока окно открыто, игра стоит на паузе.',oppT:p=>`Стол: ${p}`,rackT:'Фишки на стойке (открыты после партии)',expT:'Открытые группы',none:'Пока ничего не выложено.',discT:'Сбросы по порядку (бледные — забраны коллом)',rackN:n=>`На стойке ${n} фишек — их не видно`,xchB:t=>`Положить ${t}, забрать джокер`,xchNo:'Джокер из открытой группы можно забрать в свой ход (после того как взяли фишку из стены): положите вместо него такую же настоящую фишку со своей стойки. Боты тоже так умеют — и из ваших групп.',botXch:(p,t,o)=>`${p} обменивает джокер: кладёт ${t} в группу игрока ${o} и забирает джокер себе.`,botXchYou:(p,t)=>`${p} забирает джокер из вашей открытой группы и кладёт туда ${t}. Так можно: обмен джокера разрешён в любой открытой группе.`,why2:{head:t=>`Почему сбросить ${t}:`,notNeed:h=>`она не нужна вашей руке ${h}.`,less:(h,a)=>`лишних фишек на стойке нет, все нужны руке ${h}. Но без этой до руки будет не хватать ${a} — это самая маленькая потеря.`,several:l=>`Ненужных фишек несколько (ещё ${l}), а эта самая безопасная:`,seen:n=>`таких уже видно на столе: ${n} — значит, у соперников их меньше, и вряд ли кто-то их собирает;`,oppSame:(p,t)=>`${p} сама сбрасывала ${t} — ей она не нужна;`,oppSuit:(p,s)=>`${p} сбрасывает ${s} — похоже, эту масть она не собирает;`,severalNo:l=>`Ненужных фишек несколько (ещё ${l}). Соперники пока ничем себя не выдали, поэтому они почти одинаково безопасны.`,keep:(t,p,h)=>`А ${t} лучше придержать: открытые группы игрока ${p} похожи на руку ${h}, ей эта фишка может пригодиться.`,tip:'Так думают и за настоящим столом: сначала — что не нужно мне, потом — что не поможет соседям.',suit:{b:'бамбуки (Bam)',c:'иероглифы (Crack)',d:'круги (Dot)'}},xchBtn:'🃏 Обмен джокера',xchOpt:(p,t)=>`${p}: положить ${t}`,xchWhen:'Обменять джокер можно только в свой ход — после того как вы взяли фишку из стены.',xchNone:'Сейчас обменять нечего: ни в одной открытой группе нет джокера, вместо которого подошла бы ваша фишка.',xchPick:'Выберите, какой джокер забрать:',xchDoneP:(p,t)=>`Обмен джокера: вы положили ${t} в группу (${p}) и забрали джокер. Теперь сбросьте одну фишку.`,drag:'Фишки можно перетаскивать: разложите их по группам, а ненужные отодвиньте в конец.',sortB:'↺ По порядку',chatT:'Помощник по игре',chatIntro:'Спросите о правилах или о своей ситуации. Помощник видит ваш стол и сбросы, но не чужие фишки.',
 ask:'Спросить',ph:'Например: можно ли сделать колл на пару?',chips:['Можно ли сделать колл на пару цветов?','Какую руку мне лучше собирать?','Что, похоже, собирают соперники?'],
 na:'Помощник сейчас недоступен.',busy:'Слишком много вопросов подряд — попробуйте через минуту.',err:'Не получилось получить ответ. Попробуйте ещё раз.'},
en:{title:'Practice game vs three bots',
 choose:'You are East with 14 tiles. South is on your right, West across, North on your left. Look at your tiles and the card: which hand would you choose? Tap one or two lines.',
 tips:['Suits can be swapped. In hand A, 222 and 444 can be any one suit, and 666 and 888 any other.','Pick two hands now, then decide during the Charleston which one is better.','Count your jokers: they fill a group of 3 or more, never a pair.'],
 startCh:'Start the Charleston',pickOne:'Choose at least one hand.',choice:'Your choice',keep:h=>`Go for ${h}`,change:'You can change your choice any time: tap another line on the card.',
 cardH:'Practice card',colors:'Colours are not suits: one colour = one suit, different colours = different suits. You choose which suit.',
 seat:['East','South','West','North'],you:'You',bots:['','Rose','Daisy','Iris'],newG:'↺ New game',hints:'Hints',wall:n=>`Wall: ${n}`,dir:{R:'right',A:'across',L:'left'},
 pick3:(r,d,n)=>`${r===1?'First':'Second'} Charleston, pass ${n} of 3: choose 3 tiles you don't need and pass them ${d}.`,
 passB:d=>`Pass ${d} (3)`,noJ:'Jokers can never be passed.',got:'Three new tiles arrived — they are highlighted.',
 vote:'The first Charleston is done. Second Charleston? All four players must agree.',yes2:'Yes, second Charleston',stop:'Stop',
 stopped:p=>`${p} says stop — no second Charleston.`,youStop:'You said stop — no second Charleston.',
 court:'Optional courtesy pass with the player across (West). Choose 0 to 3 tiles.',courtB:n=>`Offer ${n}`,skip:'No thanks',
 courtR:(a,b,n)=>`You offered ${a}, West offered ${b}. Go with the smaller: ${n}.`,
 first:'The Charleston is over! You are East — discard the first tile: tap it twice, or select it and tap Discard.',
 turn:'Your turn: choose a tile you don\'t need and discard it.',drew:t=>`You drew ${t}.`,disc:'Discard',
 discBy:(p,t)=>`${p} discards ${t}.`,youDisc:t=>`You discarded ${t}.`,youTook:t=>`"Call!" You took ${t} and exposed a group.`,pickFirst:'First tap the tile you want to discard — it lifts up. Then tap Discard (or tap the tile again).',goOn:'The game goes on: choose a tile and discard it.',dead:'Your exposed group no longer fits any hand on the card. In a real game this hand is dead: an exposure can\'t be taken back and you can\'t win, but you keep drawing and discarding until the game ends.',fits:h=>`This group fits hand ${h}.`,callQ:'Need this tile? Decide before the bar runs out.',call:'Call!',callN:(n,j)=>`Call: ${n}`+(j?` (${j} joker)`:''),mj:'Mahjong!',pass:'Pass',
 jkDead:'A discarded joker can\'t be taken.',
 called:(p,t)=>`"Call!" ${p} takes ${t} and exposes a group.`,youCalled:'Group exposed. Now discard one tile.',
 xch:'You can exchange a joker: tap the joker in an exposed group.',xchDone:'Joker exchange: the joker is yours!',
 why:{dead:h=>`Hand ${h} can no longer be made: what you have exposed doesn't fit it (exposed groups can't be taken back). Open the card and pick another hand that fits your exposed groups.`,conc:'Not allowed: your hand is concealed (C). You may take a discard only for Mahjong.',
  pair:(t,h)=>`Not allowed: in hand ${h}, ${t} is a pair or a single. You can call only for a group of 3 or more identical tiles. For a pair or a single you may take a discard only if it gives you Mahjong.`,
  notIn:t=>`Not allowed: ${t} isn't in your chosen hand, so there's no reason to take it.`,
  notFit:(t,h)=>`Not a good idea: ${t} doesn't fit hand ${h} the way you are already building it (judging by your rack). This call would spoil the hand.`,
  have:(t,n,h)=>`No need to call: hand ${h} needs ${n} of this tile and you already hold ${n}. The group is complete — keep it on your rack.`,few:(t,n,h)=>`Not yet: to expose a group of ${n}, you must already hold ${n-1} ${t} or jokers. You have ${h}.`,
  notMJ:(n,h)=>`That's not Mahjong yet: you're ${n} away from hand ${h}.`,jPair:t=>`You need a real ${t}: a joker can't be used in a pair — a pair is two real matching tiles.`},
 youWin:'Mahjong! You win!',botWin:p=>`${p}: "Mahjong!"`,self:'self-drawn',onDisc:p=>`on a discard from ${p}`,
 pays:(p,n)=>`${p} pays ${n}`,gets:(p,n)=>`${p} gets ${n}`,jl:'Jokerless: everything ×2',youPay:n=>`You pay ${n}`,youGet:n=>`You get ${n}`,winHand:p=>`Winning hand — ${p}:`,winExp:'Tiles with a blue line underneath were exposed (called).',
 wallG:'The wall ran out and nobody has Mahjong — a wall game. Shuffle and play again.',tot:'Score',
 away:n=>n?`${n} to go`:'ready!',sugD:'A gold dot is a hint: a good tile to give away.',
 pts:n=>`+${n} academy points`,again:'Play again',discs:'discards',looks:h=>`looks like: ${h}`,
 watch:'Watch your opponents: their discards and exposures show what they are building. Don\'t hand them the tile they need.',
 danger:(t,p,h)=>`Careful: ${t} may help ${p} — their exposures look like hand ${h}.`,
 anT:'Game review',an:{init:(b,a,p,c)=>`From your starting tiles, hand ${b} was closest (${a} to go). You chose ${p} (${c} to go). Compare hands by how many tiles are missing.`,initOk:p=>`Good choice: from your starting tiles, ${p} was the closest hand.`,pass:(t,h)=>`In the Charleston you passed ${t}, but hand ${h} needs it.`,disc:(n,t,a)=>`Turn ${n}: you discarded ${t}, which your hand needed. ${a} would have been a better discard.`,jokerSafe:'You discarded a joker your no-joker hand couldn\'t use. That\'s right, and safe: nobody can take a discarded joker.',joker:'You discarded a joker. In American mahjong that is almost always a loss: a joker can stand in for any tile in a group.',missMJ:t=>`You missed Mahjong: the discarded ${t} completed your hand!`,missCall:t=>`You could have called ${t}: it fit your hand and you had enough tiles.`,wrong:n=>`Wrong calls or Mahjong claims: ${n}. That's fine — that's how you learn. Reread the explanations that came up.`,fed:(t,p)=>`Your discard ${t} gave ${p} Mahjong. Before discarding, check your opponents' exposures and discards.`,clean:'All your discards were sensible — well done!',deep:'Detailed review from the helper',deepQ:'Review my game: what did I do well and where did I go wrong?'},timeL:'Time to decide:',sec:'s',noLim:'no limit',pause:'⏸ Pause',resume:'▶ Resume',paused:'Paused: the game is stopped, take your time. You can tap Call, Mahjong or Pass right away.',pileT:'All discards',pileHint:'tap to take a closer look',close:'Close',left:'left',order:'Discards in order',pileNote:'✕ — how many of this tile have been discarded, ▣ — how many are in exposed groups. "Left" — how many may still come from the wall or sit with opponents (tiles on your rack are counted too). There are 4 of each tile, 8 flowers and 8 jokers. The game is paused while this window is open.',oppT:p=>`Table: ${p}`,rackT:'Tiles on the rack (revealed after the game)',expT:'Exposed groups',none:'Nothing exposed yet.',discT:'Discards in order (faded = taken by a call)',rackN:n=>`${n} tiles on the rack — hidden`,xchB:t=>`Put ${t}, take the joker`,xchNo:'You may take a joker from an exposed group on your turn (after drawing from the wall): put the matching real tile from your rack in its place. The bots can do this too — including from your groups.',botXch:(p,t,o)=>`${p} exchanges a joker: puts ${t} into ${o}'s group and takes the joker.`,botXchYou:(p,t)=>`${p} takes the joker from your exposed group and puts ${t} there. That's allowed: a joker can be exchanged from any exposed group.`,why2:{head:t=>`Why discard ${t}:`,notNeed:h=>`your hand ${h} doesn't need it.`,less:(h,a)=>`every tile here is useful, but without this one you're still ${a} away from hand ${h} — the smallest loss.`,several:l=>`Several tiles are useless (also ${l}), and this one is the safest:`,seen:n=>`${n} of these are already visible on the table, so opponents hold fewer and are unlikely to collect them;`,oppSame:(p,t)=>`${p} discarded ${t} herself — she doesn't need it;`,oppSuit:(p,s)=>`${p} keeps discarding ${s} — she probably isn't collecting that suit;`,severalNo:l=>`Several tiles are useless (also ${l}). Your opponents haven't given anything away yet, so they're about equally safe.`,keep:(t,p,h)=>`Better keep ${t}: ${p}'s exposures look like hand ${h}, so she might use it.`,tip:'That\'s how players think at a real table: first what I don\'t need, then what won\'t help my neighbours.',suit:{b:'Bams',c:'Cracks',d:'Dots'}},xchBtn:'🃏 Joker exchange',xchOpt:(p,t)=>`${p}: put ${t}`,xchWhen:'You can exchange a joker only on your turn — after you draw from the wall.',xchNone:'Nothing to exchange right now: no exposed group has a joker that one of your tiles could replace.',xchPick:'Choose which joker to take:',xchDoneP:(p,t)=>`Joker exchange: you put ${t} into the group (${p}) and took the joker. Now discard one tile.`,drag:'Drag tiles to arrange them: build your groups and move the ones you don\'t need to the end.',sortB:'↺ Sort',chatT:'Game helper',chatIntro:'Ask about the rules or your situation. The helper sees your table and the discards, not other players\' tiles.',
 ask:'Ask',ph:'For example: can I call for a pair?',chips:['Can I call a discard for a pair of flowers?','Which hand should I go for?','What do my opponents seem to be building?'],
 na:'The helper is not available right now.',busy:'Too many questions in a row — try again in a minute.',err:'Could not get an answer. Please try again.'},
es:{title:'Partida de práctica contra tres bots',
 choose:'Eres el Este, con 14 fichas. A tu derecha está el Sur, enfrente el Oeste y a tu izquierda el Norte. Mira tus fichas y la carta: ¿qué mano elegirías? Toca una o dos líneas.',
 tips:['Los palos se pueden cambiar. En la mano A, 222 y 444 pueden ser de un palo cualquiera, y 666 y 888 de otro.','Elige dos manos ahora y decide durante el Charleston cuál te conviene más.','Cuenta tus comodines: completan un grupo de 3 o más, nunca una pareja.'],
 startCh:'Empezar el Charleston',pickOne:'Elige al menos una mano.',choice:'Tu elección',keep:h=>`Voy por ${h}`,change:'Puedes cambiar tu elección cuando quieras: toca otra línea de la carta.',
 cardH:'Carta de práctica',colors:'Los colores no son palos: un color = un palo, colores distintos = palos distintos. Tú eliges el palo.',
 seat:['Este','Sur','Oeste','Norte'],you:'Tú',bots:['','Rose','Daisy','Iris'],newG:'↺ Nueva partida',hints:'Pistas',wall:n=>`Pared: ${n}`,dir:{R:'a la derecha',A:'enfrente',L:'a la izquierda'},
 pick3:(r,d,n)=>`${r===1?'Primer':'Segundo'} Charleston, pase ${n} de 3: elige 3 fichas que no necesitas y pásalas ${d}.`,
 passB:d=>`Pasar ${d} (3)`,noJ:'Los comodines nunca se pasan.',got:'Llegaron 3 fichas nuevas: están resaltadas.',
 vote:'Terminó el primer Charleston. ¿Hacemos el segundo? Los cuatro deben estar de acuerdo.',yes2:'Sí, segundo Charleston',stop:'Alto',
 stopped:p=>`${p} dice «alto»: no hay segundo Charleston.`,youStop:'Dijiste «alto»: no hay segundo Charleston.',
 court:'Pase de cortesía opcional con el jugador de enfrente (Oeste). Elige de 0 a 3 fichas.',courtB:n=>`Ofrecer ${n}`,skip:'No, gracias',
 courtR:(a,b,n)=>`Ofreciste ${a} y el Oeste ${b}. Se toma la menor: ${n}.`,
 first:'¡Terminó el Charleston! Eres el Este: descarta la primera ficha. Tócala dos veces o elígela y pulsa Descartar.',
 turn:'Tu turno: elige una ficha que no necesites y descártala.',drew:t=>`Sacaste ${t} de la pared.`,disc:'Descartar',
 discBy:(p,t)=>`${p} descarta ${t}.`,youDisc:t=>`Descartaste ${t}.`,youTook:t=>`«¡Call!» Tomaste ${t} y expusiste un grupo.`,pickFirst:'Primero toca la ficha que quieres descartar: se levanta. Luego pulsa Descartar (o tócala otra vez).',goOn:'El juego sigue: elige una ficha y descártala.',dead:'Tu grupo expuesto ya no encaja en ninguna mano de la carta. En una partida real esta mano está muerta: no puedes retirar el grupo ni ganar, pero sigues robando y descartando hasta el final.',fits:h=>`Este grupo encaja en la mano ${h}.`,callQ:'¿Necesitas esta ficha? Decide antes de que se acabe la barra.',call:'¡Call!',callN:(n,j)=>`Call: ${n}`+(j?` (${j} comodín)`:''),mj:'¡Mahjong!',pass:'Pasar',
 jkDead:'Un comodín descartado no se puede tomar.',
 called:(p,t)=>`«¡Call!» ${p} toma ${t} y expone un grupo.`,youCalled:'Grupo expuesto. Ahora descarta una ficha.',
 xch:'Puedes cambiar un comodín: toca el comodín de un grupo expuesto.',xchDone:'Cambio de comodín: ¡el comodín es tuyo!',
 why:{dead:h=>`La mano ${h} ya no se puede formar: lo que expusiste no encaja en ella (los grupos expuestos no se pueden retirar). Abre la carta y elige otra mano que encaje con tus grupos expuestos.`,conc:'No se puede: tu mano es cerrada (C). Solo puedes tomar un descarte para Mahjong.',
  pair:(t,h)=>`No se puede: en la mano ${h}, ${t} es una pareja o una ficha suelta. Solo se hace Call para un grupo de 3 o más fichas iguales. Para una pareja o una ficha suelta solo puedes tomar el descarte si te da Mahjong.`,
  notIn:t=>`No se puede: ${t} no está en la mano que elegiste, no tiene sentido tomarla.`,
  notFit:(t,h)=>`No conviene: ${t} no encaja en la mano ${h} tal como ya la estás armando (según tu atril). Ese Call estropearía la mano.`,
  have:(t,n,h)=>`No hace falta: la mano ${h} necesita ${n} de esta ficha y ya tienes ${n}. El grupo está completo, guárdalo en tu atril.`,few:(t,n,h)=>`Todavía no: para exponer un grupo de ${n} ya debes tener ${n-1} ${t} o comodines. Tienes ${h}.`,
  notMJ:(n,h)=>`Todavía no es Mahjong: te faltan ${n} para la mano ${h}.`,jPair:t=>`Te falta un ${t} real: el comodín no se puede usar en una pareja, que son dos fichas reales iguales.`},
 youWin:'¡Mahjong! ¡Ganaste!',botWin:p=>`${p}: «¡Mahjong!»`,self:'de la pared',onDisc:p=>`con el descarte de ${p}`,
 pays:(p,n)=>`${p} paga ${n}`,gets:(p,n)=>`${p} recibe ${n}`,jl:'Sin comodines: todo ×2',youPay:n=>`Pagas ${n}`,youGet:n=>`Recibes ${n}`,winHand:p=>`Mano ganadora — ${p}:`,winExp:'Las fichas con una línea azul debajo estaban expuestas (con Call).',
 wallG:'Se acabó la pared y nadie tiene Mahjong: empate. Se mezcla y se juega otra vez.',tot:'Marcador',
 away:n=>n?`faltan ${n}`:'¡lista!',sugD:'El punto dorado es una pista: una buena ficha para pasar.',
 pts:n=>`+${n} puntos de la academia`,again:'Jugar otra vez',discs:'descartes',looks:h=>`parece: ${h}`,
 watch:'Observa a tus rivales: sus descartes y grupos expuestos muestran qué están armando. No les des la ficha que necesitan.',
 danger:(t,p,h)=>`Cuidado: ${t} puede servirle a ${p}: sus grupos expuestos parecen de la mano ${h}.`,
 anT:'Análisis de la partida',an:{init:(b,a,p,c)=>`Con tus fichas iniciales, la mano más cercana era ${b} (faltaban ${a}). Elegiste ${p} (faltaban ${c}). Compara las manos por cuántas fichas faltan.`,initOk:p=>`Buena elección: con tus fichas iniciales, ${p} era la mano más cercana.`,pass:(t,h)=>`En el Charleston pasaste ${t}, pero la mano ${h} la necesita.`,disc:(n,t,a)=>`Turno ${n}: descartaste ${t}, que tu mano necesitaba. Era mejor descartar ${a}.`,jokerSafe:'Descartaste un comodín que tu mano sin comodines no podía usar. Es correcto y seguro: nadie puede tomar un comodín descartado.',joker:'Descartaste un comodín. En el mahjong americano casi siempre es una pérdida: el comodín sustituye cualquier ficha de un grupo.',missMJ:t=>`Te perdiste un Mahjong: el descarte ${t} completaba tu mano.`,missCall:t=>`Podías hacer Call con ${t}: encajaba en tu mano y tenías fichas suficientes.`,wrong:n=>`Calls o Mahjongs equivocados: ${n}. Es normal: así se aprende. Vuelve a leer las explicaciones.`,fed:(t,p)=>`Tu descarte ${t} le dio Mahjong a ${p}. Antes de descartar, mira los grupos expuestos y los descartes de los rivales.`,clean:'Todos tus descartes fueron sensatos. ¡Muy bien!',deep:'Análisis detallado del ayudante',deepQ:'Analiza mi partida: ¿qué hice bien y en qué me equivoqué?'},timeL:'Tiempo para decidir:',sec:'s',noLim:'sin límite',pause:'⏸ Pausa',resume:'▶ Seguir',paused:'Pausa: el juego está detenido, piénsalo con calma. Puedes pulsar Call, Mahjong o Pasar cuando quieras.',pileT:'Todos los descartes',pileHint:'toca para verlos de cerca',close:'Cerrar',left:'quedan',order:'Descartes en orden',pileNote:'✕ — cuántas de esta ficha se descartaron, ▣ — cuántas están en grupos expuestos. «Quedan» — cuántas pueden salir aún de la pared o tienen los rivales (también se cuentan las de tu atril). Hay 4 de cada ficha, 8 flores y 8 comodines. El juego está en pausa mientras esta ventana está abierta.',oppT:p=>`Mesa: ${p}`,rackT:'Fichas del atril (se muestran al terminar)',expT:'Grupos expuestos',none:'Todavía no hay nada expuesto.',discT:'Descartes en orden (los pálidos se tomaron con Call)',rackN:n=>`${n} fichas en el atril, ocultas`,xchB:t=>`Poner ${t}, tomar el comodín`,xchNo:'En tu turno (después de robar de la pared) puedes tomar un comodín de un grupo expuesto: pon en su lugar la ficha real de tu atril. Los bots también pueden, incluso de tus grupos.',botXch:(p,t,o)=>`${p} cambia un comodín: pone ${t} en el grupo de ${o} y se lleva el comodín.`,botXchYou:(p,t)=>`${p} toma el comodín de tu grupo expuesto y pone ${t} en su lugar. Está permitido: el comodín se puede cambiar en cualquier grupo expuesto.`,why2:{head:t=>`Por qué descartar ${t}:`,notNeed:h=>`tu mano ${h} no la necesita.`,less:(h,a)=>`aquí todas sirven, pero sin esta te faltarán ${a} para la mano ${h}: es la pérdida más pequeña.`,several:l=>`Hay varias fichas que no sirven (también ${l}), y esta es la más segura:`,seen:n=>`ya se ven ${n} en la mesa, así que los rivales tienen menos y difícilmente las juntan;`,oppSame:(p,t)=>`${p} descartó ${t} ella misma: no la necesita;`,oppSuit:(p,s)=>`${p} descarta ${s}: parece que no junta ese palo;`,severalNo:l=>`Hay varias fichas que no sirven (también ${l}). Los rivales todavía no han mostrado nada, así que son casi igual de seguras.`,keep:(t,p,h)=>`Mejor guarda ${t}: los grupos expuestos de ${p} parecen de la mano ${h} y podría servirle.`,tip:'Así se piensa en una mesa real: primero lo que no necesito, luego lo que no ayude a los vecinos.',suit:{b:'Bambús (Bam)',c:'Caracteres (Crack)',d:'Círculos (Dot)'}},xchBtn:'🃏 Cambiar comodín',xchOpt:(p,t)=>`${p}: poner ${t}`,xchWhen:'Solo puedes cambiar un comodín en tu turno, después de robar de la pared.',xchNone:'Ahora no hay nada que cambiar: ningún grupo expuesto tiene un comodín que puedas sustituir con tus fichas.',xchPick:'Elige qué comodín tomar:',xchDoneP:(p,t)=>`Cambio de comodín: pusiste ${t} en el grupo (${p}) y te llevaste el comodín. Ahora descarta una ficha.`,drag:'Arrastra las fichas para ordenarlas: arma tus grupos y deja al final las que no necesitas.',sortB:'↺ Ordenar',chatT:'Ayudante de juego',chatIntro:'Pregunta sobre las reglas o tu situación. El ayudante ve tu mesa y los descartes, no las fichas de los demás.',
 ask:'Preguntar',ph:'Por ejemplo: ¿puedo hacer Call para una pareja?',chips:['¿Puedo hacer Call para una pareja de flores?','¿Qué mano me conviene armar?','¿Qué parecen estar armando mis rivales?'],
 na:'El ayudante no está disponible ahora.',busy:'Demasiadas preguntas seguidas: inténtalo en un minuto.',err:'No se pudo obtener respuesta. Inténtalo otra vez.'}};

let G=null,EL=null,MAIN=null,API=null,CHAT=[],chatBusy=false,CHAT_AC=null;
const tx=()=>GT[API.S().lang]||GT.en;
const nm=k=>API.name(toT(k));
const pn=i=>i===0?tx().you:`${tx().bots[i]} (${tx().seat[i]})`;
const later=(f,ms=700)=>{const id=G.gid;setTimeout(()=>{if(G&&G.gid===id){if(G.paused)G.q.push(f);else f()}},ms)};
const claimMs=()=>{const t=API.S().gTime;return t===0?0:(t||12)*1000};
function claimCheck(p){if(G.stage!=='claim'||G.pend!==p)return;if(!p.deadline)return;const r=p.deadline-Date.now();if(r>60)return later(()=>claimCheck(p),r);playerClaim(null)}
function setPause(on){if(!G||G.phase==='over')return;if(on===!!G.paused)return;G.paused=on;const p=G.pend;
 if(p&&G.stage==='claim'&&p.deadline){if(on)p.rem=p.deadline-Date.now();else{p.deadline=Date.now()+p.rem;later(()=>claimCheck(p),p.rem)}}
 if(!on){const q=G.q;G.q=[];q.forEach(f=>f())}draw()}
const sortH=h=>h.sort((a,b)=>ORD(a.k)-ORD(b.k)||a.id-b.id);
const clearNew=()=>G.hands[0].forEach(t=>delete t.nw);
const hints=()=>API.S().gHints===true;
const L=h=>HANDS[h].id;
const AUTO={ru:[l=>`${l} — пары или одиночные фишки: джокеры в них ставить нельзя, а со сброса их можно взять только для маджонга.`,'C — закрытая рука без джокеров: всё собирается из стены, сброс можно взять только для маджонга.'],
 en:[l=>`${l}: pairs or singles. Jokers can't go there, and you may take such a tile from a discard only for Mahjong.`,'C — a concealed hand with no jokers: everything comes from the wall, a discard only for Mahjong.'],
 es:[l=>`${l}: parejas o fichas sueltas. No admiten comodines, y del descarte solo se toman para Mahjong.`,'C — mano cerrada sin comodines: todo sale de la pared, un descarte solo para Mahjong.']};
function noteFor(h){const H=HANDS[h],lg=API.S().lang,A=AUTO[lg]||AUTO.en,o=[];if(H.n)o.push(H.n[lg]||H.n.en);
 if(H.conc)o.push(A[1]);else{const ps=H.cl.map(x=>x[0]).filter(t=>t.length<3||new Set(t).size>1);if(ps.length)o.push(A[0]([...new Set(ps)].join(', ')))}return o}
// messages are stored as keys so they follow the language switch
const R=a=>a&&typeof a==='object'?(a.p!==undefined?pn(a.p):a.k!==undefined?nm(a.k):a.d!==undefined?tx().dir[a.d]:''):a;
const say=(...parts)=>{G.msg=parts};const also=(...parts)=>{G.msg=G.msg.concat(parts)};
const msgText=()=>G.msg.map(([k,...a])=>{let f=k.startsWith('why.')?tx().why[k.slice(4)]:tx()[k];return typeof f==='function'?f(...a.map(R)):f}).join(' ');

function start(){
 CHAT=[];chatBusy=false;if(CHAT_AC)try{CHAT_AC.abort()}catch(e){}
 G={gid:Math.random(),paused:false,q:[],phase:'choose',round:1,step:0,hands:[[],[],[],[]],exp:[[],[],[],[]],dh:[[],[],[],[]],wall:makeWall(),disc:[],last:null,turn:0,stage:'',sel:[],msg:[],opt:null,res:null,pick:[]};
 for(let i=0;i<4;i++)for(let n=0;n<(i?13:14);n++)G.hands[i].push(G.wall.pop());
 G.an={init:G.hands[0].map(t=>({k:t.k})),pass:[],disc:[],miss:[],wrong:0,n:0,jk:0,log:[]};
 say(['choose']);
}
const hs0=()=>G.pick.length?G.pick:null;
function pass(){
 if(G.sel.length!==3)return;
 const dir=(G.round===1?'RAL':'LAR')[G.step],off={R:1,A:2,L:3}[dir];
 const picks=[G.sel.map(id=>G.hands[0].find(t=>t.id===id))];
 {const b=evalHand(G.hands[0],[],hs0())[0];if(b){picks[0].forEach(t=>{if(neededByAll(t.k,hs0()))G.an.pass.push({k:t.k,h:b.v.h})})}G.an.log.push('Charleston pass '+dir+': '+picks[0].map(t=>t.k).join(','))}
 for(let i=1;i<4;i++)picks.push(pickN(G.hands[i],3));
 picks.forEach((p,i)=>G.hands[i]=G.hands[i].filter(t=>!p.includes(t)));
 clearNew();
 picks.forEach((p,i)=>{const to=(i+off)%4;p.forEach(t=>{if(to===0)t.nw=1;G.hands[to].push(t)})});
 G.step++;G.sel=[];
 if(G.step<3)say(['got'],['pick3',G.round,{d:(G.round===1?'RAL':'LAR')[G.step]},G.step+1]);
 else if(G.round===1){G.phase='vote';say(['got'],['vote'])}
 else{G.phase='court';say(['got'],['court'])}
 draw();
}
function vote(yes){
 if(!yes){G.phase='court';say(['youStop'],['court']);return draw()}
 const no=[1,2,3].find(()=>Math.random()<.25);
 if(no){G.phase='court';say(['stopped',{p:no}],['court'])}
 else{G.phase='charl';G.round=2;G.step=0;say(['pick3',2,{d:'L'},1])}
 draw();
}
function court(n){
 const b=Math.floor(Math.random()*4),m=Math.min(n,b);clearNew();
 if(m>0){const mine=G.sel.slice(0,m).map(id=>G.hands[0].find(t=>t.id===id)),his=pickN(G.hands[2],m);
  G.hands[0]=G.hands[0].filter(t=>!mine.includes(t));G.hands[2]=G.hands[2].filter(t=>!his.includes(t));
  his.forEach(t=>{t.nw=1;G.hands[0].push(t)});G.hands[2].push(...mine)}
 G.sel=[];G.phase='play';G.turn=0;G.stage='discard';
 say(...(n||b?[['courtR',n,b,m]]:[]),['first'],['watch']);draw();
}
function discard(i,t){
 G.xchOpts=null;
 if(i===0&&G.phase==='play'){G.an.n++;if(t.k==='j'){const l=evalHand(G.hands[0],G.exp[0],hs0()),b=l.length?l[0].a:0;if(l.length&&l.filter(x=>x.a<=b).every(x=>x.v.noJ))G.an.jkSafe=(G.an.jkSafe||0)+1;else G.an.jk++}else{const hs=hs0(),rm=x=>{const k=G.hands[0].indexOf(x);return G.hands[0].slice(0,k).concat(G.hands[0].slice(k+1))},a1=(evalHand(rm(t),G.exp[0],hs)[0]||{a:99}).a,alt=chooseDiscard(G.hands[0],G.exp[0],true,hs),a2=alt?(evalHand(rm(alt),G.exp[0],hs)[0]||{a:99}).a:99;if(a1>a2&&alt.k!==t.k&&neededByAll(t.k,hs))G.an.disc.push({n:G.an.n,k:t.k,alt:alt.k})}G.an.log.push(`Turn ${G.an.n}: player discarded ${t.k}`)}
 G.hands[i]=G.hands[i].filter(x=>x!==t);G.sel=[];
 G.last={t,from:i};G.disc.push(t);G.dh[i].push(t);say(i===0?['youDisc',{k:t.k}]:['discBy',{p:i},{k:t.k}]);G.stage='wait';draw();claims(i);
}
function canMJ(j,k){return isMJ([...G.hands[j],{k}],G.exp[j])}
function canEx(j,k){
 const {c,J}=tally(G.hands[j],[]),nat=c[k]||0,l=evalHand(G.hands[j],G.exp[j]);if(!l.length)return 0;const best=l[0].a;
 for(const {v,a} of l){if(a>best)break;if(v.conc)continue;if(G.exp[j].some(e=>e.k===k))continue;
  const g=v.g.find(([kk,n])=>kk===k&&n>=3);if(!g)continue;if(nat<2||nat>=g[1]||nat+J<g[1]-1||a>6)continue;return g[1]}
 return 0}
// why the player may or may not call: uses only the hands the player chose
// a pair (or single) that must be real tiles while the player still holds a joker: the joker can't fill it
function pairGap(hand,b){if(!b)return null;const {c,J}=tally(hand,[]);if(!J)return null;for(const k in b.v.m){if((c[k]||0)<b.v.m[k])return k}return null}
function explainCall(k){
 const hs=hs0()||HANDS.map((_,h)=>h),{c,J}=tally(G.hands[0],[]),nat=c[k]||0;
 const l=evalHand(G.hands[0],G.exp[0],hs);if(!l.length)return{why:G.exp[0].length&&hs0()?['why.dead',hs0().map(L).join(', ')]:['why.conc']};
 if(l.every(x=>x.v.conc))return{why:['why.conc']};
 const best=l.find(x=>!x.v.conc)?.a??99,near=l.filter(x=>!x.v.conc&&x.a<=best+1);
 let few=null,pair=null,have=null;const ok=new Set();
 for(const {v} of near){
  const g=v.g.find(([kk,n])=>kk===k&&n>=3&&!G.exp[0].some(e=>e.k===k));
  if(g){if(nat>=g[1]){have=have||['why.have',{k},g[1],L(v.h)];continue}if(nat+J>=g[1]-1){ok.add(g[1]);continue}few=few||['why.few',{k},g[1],nat+J]}
  else if(v.r[k])pair=pair||['why.pair',{k},L(v.h)]}
 if(ok.size){const opts=[...ok].sort();return{n:opts[0],opts,nat}}
 if(have||few||pair)return{why:have||few||pair};
 if(l.some(x=>!x.v.conc&&x.v.r[k]))return{why:['why.notFit',{k},L(near[0].v.h)]};
 return{why:['why.notIn',{k}]}
}
function callAdvice(k){const l=evalHand(G.hands[0],G.exp[0],hs0());if(!l.length||l[0].v.conc)return false;const best=l[0].a,nat=tally(G.hands[0],[]).c[k]||0;
 if(G.exp[0].some(e=>e.k===k))return false;
 return l.filter(x=>x.a===best&&!x.v.conc).some(x=>x.v.g.some(([kk,n])=>kk===k&&n>=3&&nat>=n-1))}
// a tile counts as "needed" only if every equally-close way of building the chosen hand(s) needs it
function neededByAll(k,hs){const l=evalHand(G.hands[0],G.exp[0],hs);if(!l.length)return false;const best=l[0].a,c=tally(G.hands[0],[]).c[k]||0;
 return l.filter(x=>x.a<=best).every(x=>x.v.r[k]&&c<=x.v.r[k])}
function nearest(hand){const l=evalHand(hand,G.exp[0]);return l[0]}
function claims(from){
 const k=G.last.t.k;const bc={};
 if(k!=='j')for(let j=1;j<4;j++)if(j!==from)bc[j]={mj:canMJ(j,k),c:canEx(j,k)};
 if(from!==0&&k!=='j'){G.pend={from,bc,t0:Date.now(),mjOk:canMJ(0,k),callOk:callAdvice(k)};const ms=claimMs();G.pend.ms=ms;G.pend.deadline=ms?Date.now()+ms:0;G.stage='claim';also(['callQ']);draw();const p=G.pend;if(ms)later(()=>claimCheck(p),ms);return}
 if(k==='j'&&from!==0)also(['jkDead']);
 later(()=>resolve(from,bc,null),650);
}
function playerClaim(choice,want){
 const p=G.pend,k=G.last.t.k;
 if(choice===null){if(p.mjOk)G.an.miss.push({k,mj:1});else if(p.callOk)G.an.miss.push({k})}
 if(choice==='mj'&&!canMJ(0,k)){G.an.wrong++;const hh=[...G.hands[0],{k}],b=nearest(hh),pg=pairGap(hh,b);say(['why.notMJ',b?b.a:'?',L(b?b.v.h:0)],...(pg?[['why.jPair',{k:pg}]]:[]));return draw()}
 if(choice==='ex'){const r=explainCall(k);if(!r.n){G.an.wrong++;say(r.why);return draw()}G.an.log.push('Player called '+k);G.opt={c:want&&r.opts.includes(want)?want:r.n}}
 G.stage='wait';G.pend=null;resolve(p.from,p.bc,choice);
}
function resolve(from,bc,pc){
 const ord=[1,2,3].map(d=>(from+d)%4);
 for(const j of ord)if(j===0?pc==='mj':bc[j]?.mj){if(from===0)G.an.fed={k:G.last.t.k,p:j};const t=G.disc.pop();G.last=null;G.hands[j].push(t);return finish(j,from)}
 for(const j of ord)if(j===0?pc==='ex':bc[j]?.c)return expose(j,j===0?G.opt.c:bc[j].c);
 next((from+1)%4);
}
function expose(j,n){
 const t=G.disc.pop();G.last=null;t.taken=1;const grp=[t];
 for(const want of [t.k,'j'])while(grp.length<n){const x=G.hands[j].find(y=>y.k===want);if(!x)break;G.hands[j]=G.hands[j].filter(y=>y!==x);grp.push(x)}
 G.exp[j].push({k:t.k,t:grp});G.turn=j;G.opt=null;say(j===0?['youTook',{k:t.k}]:['called',{p:j},{k:t.k}]);
 if(j===0){G.stage='discard';const fh=[...new Set(evalHand(G.hands[0],G.exp[0]).map(x=>x.v.h))];if(fh.length)also(['fits',fh.map(L).join(', ')],['youCalled']);else also(['dead'],['youCalled']);draw()}else{G.stage='wait';draw();later(()=>discard(j,chooseDiscard(G.hands[j],G.exp[j])),800)}
}
function next(i){
 if(!G.wall.length){G.phase='over';G.res={draw:1};award(5);say(['wallG']);return draw()}
 G.turn=i;const t=G.wall.pop();
 if(i===0){clearNew();t.nw=1;G.hands[0].push(t);G.stage='discard';say(['drew',{k:t.k}],['turn']);if(hints()&&canXch())also(['xch']);return draw()}
 G.hands[i].push(t);G.stage='wait';draw();
 later(()=>{const x=botXch(i);if(isMJ(G.hands[i],G.exp[i]))finish(i,null);else if(x){draw();later(()=>discard(i,chooseDiscard(G.hands[i],G.exp[i])),1100)}else discard(i,chooseDiscard(G.hands[i],G.exp[i]))},600);
}
function canXch(){return G.exp.some(es=>es.some(e=>e.t.some(t=>t.k==='j')&&G.hands[0].some(t=>t.k===e.k)))}
function award(n){const S=API.S();S.pts+=n;S.gPlayed=(S.gPlayed||0)+1;API.save();API.renderHead()}
function finish(w,from){
 const x=evalHand(G.hands[w],G.exp[w]).find(q=>q.a===0),v=x.v,H=HANDS[v.h];
 const anyJ=G.hands[w].some(t=>t.k==='j')||G.exp[w].some(e=>e.t.some(t=>t.k==='j'));
 const jl=!v.noJ&&!anyJ,mult=jl?2:1,pay=[0,0,0,0];
 for(let o=0;o<4;o++)if(o!==w){const a=(from===null||o===from?2:1)*H.val*mult;pay[o]-=a;pay[w]+=a}
 const S=API.S();S.gTot=S.gTot||[0,0,0,0];pay.forEach((p,i)=>S.gTot[i]+=p);
 G.phase='over';G.stage='';G.res={w,from,v,pay,jl};say(w===0?['youWin']:['botWin',{p:w}]);award(w===0?30:5);draw();
}
// what an opponent's exposures say about their hand (public information only)
function looks(j){if(!G.exp[j].length)return[];return[...new Set(VARS.filter(v=>!v.conc&&valid(v,G.exp[j])).map(v=>v.h))]}
function dangerFor(k){for(let j=1;j<4;j++){const hs=looks(j);if(!hs.length||hs.length>2)continue;
 if(VARS.some(v=>hs.includes(v.h)&&valid(v,G.exp[j])&&v.r[k]&&!G.exp[j].some(e=>e.k===k)))return['danger',{k},{p:j},hs.map(L).join(', ')]}return null}

function rackList(){const ids=new Set(G.hands[0].map(t=>t.id));G.order=(G.order||[]).filter(id=>ids.has(id));const have=new Set(G.order);
 sortH([...G.hands[0]]).forEach(t=>{if(!have.has(t.id))G.order.push(t.id)});const m=new Map(G.hands[0].map(t=>[t.id,t]));return G.order.map(id=>m.get(id))}
// ---------- discard advice: own hand first, then safety from public information ----------
function safety(k){let sc=0;const R=[];if(k==='j')return{sc:-99,R};
 const seen=G.disc.filter(t=>t.k===k).length+G.exp.reduce((n,es)=>n+es.reduce((m,e)=>m+e.t.filter(t=>t.k===k).length,0),0);
 if(seen){sc+=seen;R.push(['seen',seen])}
 const su='bcd'.includes(k[0])?k[0]:null;
 for(let j=1;j<4;j++){
  if(G.dh[j].some(t=>t.k===k)){sc+=2;R.push(['oppSame',j])}
  else if(su){const n=G.dh[j].filter(t=>t.k[0]===su).length;if(n>=2&&!G.exp[j].some(e=>e.k[0]===su)){sc+=1;R.push(['oppSuit',j,su])}}
  const hs=looks(j);if(hs.length&&hs.length<=3&&VARS.some(v=>hs.includes(v.h)&&valid(v,G.exp[j])&&v.r[k])){sc-=5;R.push(['danger',j,hs.map(L).join(', ')])}
 }
 return{sc,R}}
function suggestDiscard(){
 const hand=G.hands[0],exp=G.exp[0],hs=hs0(),keys=[...new Set(hand.map(t=>t.k))].filter(k=>k!=='j');if(!keys.length)return null;
 const rm=k=>{const i=hand.findIndex(t=>t.k===k);return hand.slice(0,i).concat(hand.slice(i+1))};
 const own=keys.map(k=>{const l=evalHand(rm(k),exp,hs).map(x=>x.a);return{k,a:l[0]??20,s:(l[0]??20)*100+(l[1]??20)*10+(l[2]??20)}});
 const bestA=Math.min(...own.map(o=>o.a));
 const free=own.filter(o=>o.a===bestA);
 free.forEach(o=>{o.saf=safety(o.k);o.tot=o.saf.sc*12-o.s});
 free.sort((a,b)=>b.tot-a.tot);
 const pick=free[0],t=hand.find(x=>x.k===pick.k),T=tx().why2;
 const cur=evalHand(hand,exp,hs)[0],h=cur?L(cur.v.h):'';
 const needed=cur&&pick.a>cur.a;
 let out=`<b>💡 ${T.head(nm(pick.k))}</b><br>`+(needed?T.less(h,pick.a):T.notNeed(h));
 const others=free.slice(1).map(o=>nm(o.k));
 const rs=pick.saf.R.filter(r=>r[0]!=='danger');
 if(others.length&&!needed)out+=' '+(rs.length?T.several(others.slice(0,5).join(', ')):T.severalNo(others.slice(0,5).join(', ')));
 if(rs.length)out+='<ul>'+rs.slice(0,3).map(r=>`<li>${r[0]==='seen'?T.seen(r[1]):r[0]==='oppSame'?T.oppSame(pn(r[1]),nm(pick.k)):T.oppSuit(pn(r[1]),T.suit[r[2]])}</li>`).join('')+'</ul>';
 
 const dang=free.slice(1).map(o=>({o,d:o.saf.R.find(r=>r[0]==='danger')})).find(x=>x.d);
 if(dang)out+=`<div>⚠️ ${T.keep(nm(dang.o.k),pn(dang.d[1]),dang.d[2])}</div>`;
 out+=`<small>${T.tip}</small>`;
 return{t,html:out}}
// ---------- view ----------
const tl=(k,cls='sm')=>API.tile(toT(k),cls);
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
function expHtml(i){return G.exp[i].map((e,ei)=>`<span class="grp2">${e.t.map((t,ti)=>{
 const ok=t.k==='j'&&G.phase==='play'&&G.turn===0&&G.stage==='discard'&&G.hands[0].some(h=>h.k===e.k);
 return ok?`<button class="gx ${hints()?'pulse':''}" data-gx="${i},${ei},${ti}" aria-label="joker exchange">${tl(t.k)}</button>`:tl(t.k)}).join('')}</span>`).join('')}
const FLC=['','#E58FA0','#EFC85E','#A493D8'];
const flw=i=>`<svg class="gav" viewBox="0 0 24 24" aria-hidden="true"><g fill="${FLC[i]}">${[0,72,144,216,288].map(a=>`<ellipse cx="12" cy="6.6" rx="3.7" ry="5.1" transform="rotate(${a} 12 12)"/>`).join('')}</g><circle cx="12" cy="12" r="2.7" fill="#F7D98C"/></svg>`;
function opp(i){const lk=hints()?looks(i):[];const on=G.turn===i&&G.phase==='play';
 return `<div class="gpill ${on?'on':''}" data-oz="${i}">${flw(i)}<span class="gpn"><b>${tx().bots[i]}</b><small>${tx().seat[i]} · ${G.hands[i].length}</small></span></div>${G.exp[i].length?`<div class="gexp">${expHtml(i)}</div>`:''}${lk.length&&lk.length<=3?`<div class="glook">${tx().looks(lk.map(L).join(', '))}</div>`:''}`}
const backs=n=>'<i></i>'.repeat(Math.max(0,n));
function lineHtml(h){return HANDS[h].cl.map(([s,c])=>`<span style="color:${COL[c]}">${s}</span>`).join(' ')}
function cardBox(){
 const T=tx(),show=hints()||G.phase==='choose'&&false,per={};
 if(hints())evalHand(G.hands[0],G.exp[0]).forEach(x=>{if(per[x.v.h]===undefined)per[x.v.h]=x.a});
 const lg=API.S().lang;let lastC='';
 const rows=HANDS.map((H,h)=>{const head=H.cat!==lastC?`<div class="gcat">${CAT[H.cat][lg]||CAT[H.cat].en}</div>`:'';lastC=H.cat;const on=G.pick.includes(h);
  return head+`<button class="grow ${on?'on':''}" data-gp="${h}"><b>${H.id}</b><span class="gl"><span>${lineHtml(h)}</span><small>${H.d[lg]||H.d.en}</small>${on?noteFor(h).map(t=>`<small class="gnote">💡 ${t}</small>`).join(''):''}</span><span class="gv">${H.conc?'C':'X'} · ${H.val}${hints()&&per[h]!==undefined?`<small>${T.away(per[h])}</small>`:''}</span></button>`}).join('');
 const keep=G.pick.length===2&&G.phase!=='choose'?`<div class="gact">${G.pick.map(h=>`<button class="ghost" data-gk="${h}">${T.keep(L(h))}</button>`).join('')}</div>`:'';
 return `<details class="gcard" ${G.phase==='choose'||G.phase==='charl'||G.phase==='vote'||G.phase==='court'?'open':''}><summary>${T.cardH}${G.pick.length?` — ${T.choice}: ${G.pick.map(L).join(', ')}`:''}</summary>${rows}<p class="note">${T.colors}</p>${G.phase!=='choose'?`<p class="note">${T.change}</p>`:''}${keep}</details>`}
function targetBox(){
 if(!G.pick.length)return'';const T=tx();
 return `<div class="ghint"><b>${T.choice}:</b> ${G.pick.map(h=>`<span class="gtag">${L(h)} · ${lineHtml(h)}</span>`).join(' ')}${G.pick.map(h=>noteFor(h).map(t=>`<small class="gnote">💡 ${L(h)}: ${t}</small>`).join('')).join('')}${hints()?G.pick.map(h=>{const x=evalHand(G.hands[0],G.exp[0],[h])[0];if(!x)return'';const v=x.v,{c,J}=tally(G.hands[0],G.exp[0]),cc={...c};let jl=J;
  return `<div class="tgt"><small>${L(h)} — ${T.away(x.a)}</small>${v.g.map(([k,n])=>`<span class="grp2">${Array.from({length:n},()=>{if((cc[k]||0)>0){cc[k]--;return tl(k)}if(n>=3&&!v.noJ&&jl>0){jl--;return tl('j')}return `<span class="miss">${tl(k)}</span>`}).join('')}</span>`).join('')}</div>`}).join('')+(G.phase!=='over'?`<small>${T.sugD}</small>`:''):''}</div>`}
function review(){
 const a=G.an,T=tx(),out=[];if(!a)return'';
 const per={};evalHand(a.init.map((t,i)=>({k:t.k,id:i})),[]).forEach(x=>{if(per[x.v.h]===undefined)per[x.v.h]=x.a});
 const best=+Object.keys(per).sort((x,y)=>per[x]-per[y])[0],fp=a.first||G.pick;
 if(fp.length){if(fp.includes(best)||fp.some(h=>per[h]<=per[best]+1))out.push(['ok',T.an.initOk(fp.map(L).join(', '))]);else out.push(['bad',T.an.init(L(best),per[best],fp.map(L).join(', '),Math.min(...fp.map(h=>per[h])))])}
 a.pass.slice(0,2).forEach(x=>out.push(['bad',T.an.pass(nm(x.k),L(x.h))]));
 a.miss.filter(x=>x.mj).forEach(x=>out.push(['bad',T.an.missMJ(nm(x.k))]));
 const fin=evalHand(G.hands[0],G.exp[0],G.pick.length?G.pick:null)[0];if(!(fin&&fin.v.conc))a.miss.filter(x=>!x.mj).slice(0,2).forEach(x=>out.push(['tip',T.an.missCall(nm(x.k))]));
 if(a.jk)out.push(['bad',T.an.joker]);
 if(a.jkSafe)out.push(['ok',T.an.jokerSafe]);
 a.disc.slice(0,3).forEach(x=>out.push(['bad',T.an.disc(x.n,nm(x.k),nm(x.alt))]));
 if(!a.disc.length&&!a.jk&&a.n>=3)out.push(['ok',T.an.clean]);
 if(a.fed)out.push(['bad',T.an.fed(nm(a.fed.k),pn(a.fed.p))]);
 if(a.wrong)out.push(['tip',T.an.wrong(a.wrong)]);
 const ic={ok:'✓',bad:'✗',tip:'💡'};
 return `<div class="grev"><h3>${T.anT}</h3><ul>${out.map(([c,t])=>`<li class="${c}"><b>${ic[c]}</b> ${esc(t)}</li>`).join('')}</ul><button class="ghost" data-g="deep">${T.an.deep}</button></div>`}
function reviewText(){const a=G.an;return `Starting 14 tiles: ${a.init.map(t=>t.k).join(',')}. First chosen hands: ${(a.first||[]).map(L).join(',')}; final chosen: ${G.pick.map(L).join(',')}.
Tile codes: b=Bam, c=Crack, d=Dot + number; wN/wE/wW/wS winds; rR red, rG green, rS white dragon (Soap); f flower; j joker.
Log: ${a.log.join('; ')}.
Tiles passed in Charleston that the chosen hand needed: ${a.pass.map(x=>x.k).join(',')||'none'}. Questionable discards (needed tile thrown while a better one existed): ${a.disc.map(x=>`turn ${x.n} ${x.k} (better ${x.alt})`).join('; ')||'none'}. Jokers discarded: ${a.jk}. Missed Mahjong: ${a.miss.filter(x=>x.mj).map(x=>x.k).join(',')||'none'}. Possible calls passed: ${a.miss.filter(x=>!x.mj).map(x=>x.k).join(',')||'none'}. Wrong call/Mahjong attempts: ${a.wrong}. Player's discard gave a bot Mahjong: ${a.fed?a.fed.k:'no'}.
Result: ${G.res.draw?'wall game':G.res.w===0?'player won with hand '+L(G.res.v.h):'bot won with hand '+L(G.res.v.h)}.`}
function openOv(o){G.pileOpen=!!o.pile;G.oppOpen=o.opp!=null?o.opp:null;if(G.phase==='play'&&!G.paused){G.pileAuto=true;return setPause(true)}return draw()}
function botXch(i){for(let j=0;j<4;j++)for(const e of G.exp[j]){const ji=e.t.findIndex(t=>t.k==='j');if(ji<0)continue;const nat=G.hands[i].find(t=>t.k===e.k);if(!nat)continue;
 const jk=e.t[ji];e.t[ji]=nat;G.hands[i]=G.hands[i].filter(t=>t!==nat);G.hands[i].push(jk);say(j===0?['botXchYou',{p:i},{k:e.k}]:['botXch',{p:i},{k:e.k},{p:j}]);return true}return false}
function oppBox(i){const T=tx(),myTurn=G.phase==='play'&&G.turn===0&&G.stage==='discard',lk=hints()?looks(i):[];
 const ex=G.exp[i].map((e,ei)=>`<div class="ozg">${e.t.map((t,ti)=>{if(t.k!=='j')return tl(t.k);const ok=myTurn&&G.hands[0].some(h=>h.k===e.k);
  return `<span class="ozj">${tl(t.k)}${ok?`<button class="btn" data-gx="${i},${ei},${ti}">${T.xchB(nm(e.k))}</button>`:''}</span>`}).join('')}</div>`).join('');
 const anyJ=G.exp[i].some(e=>e.t.some(t=>t.k==='j'));
 return `<div class="gov" role="dialog" aria-modal="true"><div class="gbox gozb"><div class="gbh"><h3>${T.oppT(tx().bots[i]+' · '+tx().seat[i])}</h3><button class="btn" data-g="pileX">${T.close}</button></div>
 <p class="note">${T.rackN(G.hands[i].length)}${lk.length&&lk.length<=3?' · '+T.looks(lk.map(L).join(', ')):''}</p>
 ${G.phase==='over'?`<h4>${T.rackT}</h4><div class="pord">${sortH([...G.hands[i]]).map(t=>tl(t.k)).join('')}</div>`:''}<h4>${T.expT}</h4>${ex||`<p class="note">${T.none}</p>`}${anyJ?`<p class="note">${T.xchNo}</p>`:''}
 <h4>${T.discT}</h4><div class="pord">${G.dh[i].map(t=>`<span class="${t.taken?'tk':''}">${tl(t.k)}</span>`).join('')||'—'}</div></div></div>`}
function pileBox(){
 const T=tx(),dis={},exp={},mine={};G.disc.forEach(t=>dis[t.k]=(dis[t.k]||0)+1);G.exp.forEach(es=>es.forEach(e=>e.t.forEach(t=>exp[t.k]=(exp[t.k]||0)+1)));G.hands[0].forEach(t=>mine[t.k]=(mine[t.k]||0)+1);
 const rows=[...SU.map(x=>[1,2,3,4,5,6,7,8,9].map(n=>x+n)),['wN','wE','wW','wS','rR','rG','rS','f','j']];
 const cell=k=>{const tot=k==='f'||k==='j'?8:4,d=dis[k]||0,e=exp[k]||0,m=mine[k]||0,left=Math.max(0,tot-d-e-m);
  return `<div class="pc ${d||e?'seen':''} ${left===0?'gone':''}">${tl(k)}<span class="pd">${d?'✕'+d:''}${e?` <i>▣${e}</i>`:''}</span><span class="pl">${T.left}: ${left}</span></div>`};
 return `<div class="gov" role="dialog" aria-modal="true"><div class="gbox"><div class="gbh"><h3>${T.pileT}</h3><button class="btn" data-g="pileX">${T.close}</button></div>
 <p class="note">${T.pileNote}</p>${rows.map(r=>`<div class="prow">${r.map(cell).join('')}</div>`).join('')}
 <h4>${T.order}</h4><div class="pord">${G.disc.map(t=>tl(t.k)).join('')||'—'}</div></div></div>`}
function arranged(w,v){const pool=[...G.hands[w].map(t=>({k:t.k,ex:0})),...G.exp[w].flatMap(e=>e.t.map(t=>({k:t.k,ex:1})))];
 const take=k=>{let i=pool.findIndex(t=>t.k===k);if(i<0)i=pool.findIndex(t=>t.k==='j');return i<0?null:pool.splice(i,1)[0]};
 return v.g.map(([k,n])=>`<span class="grp2">${Array.from({length:n},()=>{const t=take(k);return t?`<span class="${t.ex?'wex':''}">${tl(t.k,'')}</span>`:''}).join('')}</span>`).join('')}
function resBox(){
 const r=G.res,S=API.S(),tot=S.gTot||[0,0,0,0],T=tx();let h='';
 if(!r.draw){const H=HANDS[r.v.h];h=`<p><b>${H.id} · ${lineHtml(r.v.h)} · ${H.val}</b> — ${r.from===null?T.self:T.onDisc(pn(r.from))}${r.jl?' · '+T.jl:''}</p>
 <p class="gwho">${T.winHand(pn(r.w))}</p><div class="gwin">${arranged(r.w,r.v)}</div>${G.exp[r.w].length?`<p class="note">${T.winExp}</p>`:''}
 <p>${r.pay.map((p,i)=>i===0?(p>0?T.youGet(p):T.youPay(-p)):p>0?T.gets(pn(i),p):T.pays(pn(i),-p)).join(' · ')}</p>`}
 return `<div class="gres">${h}<p><b>${T.tot}:</b> ${tot.map((p,i)=>`${pn(i)} ${p>0?'+':''}${p}`).join(' · ')}</p><p class="fb">${T.pts(r.draw||r.w?5:30)}</p><button class="btn" data-g="new">${T.again}</button></div>${review()}`}
function draw(){
 if(!MAIN)return;if(DRAG&&DRAG.on){DRAG.pend=1;return}const S=API.S(),T=tx(),H=hints();
 let sug=[];
 if(H&&G.phase==='charl')sug=pickN(G.hands[0],3,hs0()).map(t=>t.id);
 let why='';if(H&&G.phase==='play'&&G.turn===0&&G.stage==='discard'){const r=suggestDiscard();if(r){sug=[r.t.id];why=r.html}}
 let act='';
 if(G.phase==='choose')act=`<button class="btn" data-g="go" ${G.pick.length?'':'disabled'}>${T.startCh}</button>`;
 if(G.phase==='charl')act=`<button class="btn" data-g="pass" ${G.sel.length===3?'':'disabled'}>${T.passB(T.dir[(G.round===1?'RAL':'LAR')[G.step]])}</button>`;
 if(G.phase==='vote')act=`<button class="btn" data-g="y2">${T.yes2}</button><button class="ghost" data-g="stop">${T.stop}</button>`;
 if(G.phase==='court')act=`<button class="btn" data-g="court">${T.courtB(G.sel.length)}</button><button class="ghost" data-g="skipc">${T.skip}</button>`;
 if(G.phase==='play'&&G.turn===0&&G.stage==='discard')act=`<button class="btn mj" data-g="mjs">${T.mj}</button><button class="btn" data-g="disc">${T.disc}</button><button class="ghost gxb" data-g="xch">${T.xchBtn}</button>`+(G.xchOpts?G.xchOpts.map(o=>`<button class="ghost gxo" data-gx="${o.pi},${o.ei},${o.ti}">${T.xchOpt(o.pi===0?T.you:tx().bots[o.pi],nm(o.k))}</button>`).join(''):'');
 if(G.stage==='claim'){const cr=explainCall(G.last.t.k);act=(cr.opts&&cr.opts.length>1?cr.opts.map(n=>`<button class="btn" data-g="callN" data-n="${n}">${T.callN(n,Math.max(0,n-1-cr.nat))}</button>`).join(''):`<button class="btn" data-g="call">${T.call}</button>`)+`<button class="btn mj" data-g="mjc">${T.mj}</button><button class="ghost" data-g="pass2">${T.pass}</button><button class="ghost gxb" data-g="xch">${T.xchBtn}</button>${G.pend.ms?`<div class="gtimer"><i style="animation-duration:${G.pend.ms}ms;animation-delay:-${G.pend.ms-(G.paused?G.pend.rem:G.pend.deadline-Date.now())}ms;animation-play-state:${G.paused?'paused':'running'}"></i></div>`:''}`;}
 const last=G.last?`<div class="glast">${tl(G.last.t.k)}</div>`:'';
 MAIN.innerHTML=`<div class="gtop"><h2>${T.title}</h2><label class="toggle"><input type="checkbox" data-gh="1" ${H?'checked':''}>${T.hints}</label><label class="gtime">${T.timeL} <select data-gtm="1">${[6,12,20,0].map(v=>`<option value="${v}" ${(S.gTime??12)===v?'selected':''}>${v?v+' '+T.sec:T.noLim}</option>`).join('')}</select></label>${G.phase==='play'?`<button class="ghost gpause" data-g="pause">${G.paused?T.resume:T.pause}</button>`:''}<button class="ghost" data-g="new">${T.newG}</button></div>${G.paused?`<div class="gpaused">${T.paused}</div>`:''}
 <div class="gtab3"><div class="gfloor ${S.mat==='classic'?'':'gmat'}" style="background:${API.matBg(S.mat)}"><div class="gwt">${backs(Math.min(16,Math.ceil(G.wall.length/8)))}</div><div class="gwl">${backs(Math.min(9,Math.ceil(G.wall.length/14)))}</div><div class="gwr">${backs(Math.min(9,Math.ceil(G.wall.length/14)))}</div></div>
 <div class="gopp go2">${opp(2)}</div><div class="gopp go3">${opp(3)}</div><div class="gopp go1">${opp(1)}</div>
 <button class="gcen" data-g="pile" aria-label="${T.pileT}">${last}<div class="gpile">${G.disc.slice(G.last?-25:-24,G.last?-1:undefined).map(t=>tl(t.k)).join('')}</div><div class="gw">${T.wall(G.wall.length)}${G.disc.length?' · 🔍':''}</div></button>
 <div class="gseat ${G.turn===0&&G.phase==='play'?'on':''}">${T.you} · ${T.seat[0]}</div></div>
 <div class="gme ${G.turn===0&&G.phase==='play'&&G.stage==='discard'?'on':''}"><div class="gmetop"><span class="gmine">${G.pick.length?`${T.choice}: ${G.pick.map(h=>`<b>${L(h)}</b> ${lineHtml(h)}`).join(' · ')}`:''}</span><button class="gsort" data-g="sort">${T.sortB}</button></div>${G.exp[0].length?`<div class="gexp">${expHtml(0)}</div>`:''}<div class="grack" data-me="1">${rackList().map(t=>`<button data-gt="${t.id}" class="${G.sel.includes(t.id)?'sel':''} ${t.nw?'nw':''} ${sug.includes(t.id)?'sug':''}" aria-label="${nm(t.k)}">${API.tile(toT(t.k),'')}</button>`).join('')}</div>
 <p class="gmsg" aria-live="polite">${esc(msgText())}</p><div class="gact">${act}</div>${why?`<div class="gwhy">${why}</div>`:''}</div>
 ${G.phase==='choose'?`<ul class="gtips">${T.tips.map(t=>`<li>${t}</li>`).join('')}</ul>`:''}<p class="note gdrag2">${T.drag}</p>
 ${G.phase==='over'?resBox():targetBox()}${cardBox()}${G.pileOpen?pileBox():''}${G.oppOpen!=null?oppBox(G.oppOpen):''}`;
}
// ---------- helper chat ----------
let SAMPLE;
function getSample(){if(SAMPLE===undefined){SAMPLE=null;try{const p=window.claude?.use?.('sample');if(p)p.then(s=>{SAMPLE=s}).catch(()=>{})}catch(e){}}return SAMPLE}
function stateText(){
 const pk=t=>nm(t.k),lines=[];
 lines.push(`Phase: ${G.phase}${G.phase==='charl'?` (Charleston ${G.round}, pass ${G.step+1} of 3)`:''}. Wall tiles left: ${G.wall.length}. Player is East; South (Rose) is on the right, West (Daisy) across, North (Iris) on the left.`);
 lines.push(`Player's rack (${G.hands[0].length}): ${sortH([...G.hands[0]]).map(pk).join(', ')}`);
 lines.push(`Player's exposures: ${G.exp[0].map(e=>e.t.map(pk).join('+')).join(' | ')||'none'}`);
 lines.push(`Hands the player chose: ${G.pick.map(h=>HANDS[h].id+' '+HANDS[h].line).join('; ')||'none yet'}`);
 if(G.last)lines.push(`Current discard: ${pk(G.last.t)} from ${['East (player)','South','West','North'][G.last.from]}`);
 for(let j=1;j<4;j++)lines.push(`${['','South (Rose)','West (Daisy)','North (Iris)'][j]}: ${G.hands[j].length} hidden tiles; exposures: ${G.exp[j].map(e=>e.t.map(pk).join('+')).join(' | ')||'none'}; discards: ${G.dh[j].map(pk).join(', ')||'none'}`);
 lines.push(`Player's own discards: ${G.dh[0].map(pk).join(', ')||'none'}`);
 return lines.join('\n')}
const SYS=lang=>`You are a friendly, patient mahjong teacher inside Sura Mahjong Academy, a learning app for American mahjong (NMJL rules). Answer in ${({ru:'Russian',en:'English',es:'Spanish'})[lang]||'English'}, in plain text without markdown, briefly (2-6 sentences), concretely about the player's situation. Never claim to know other players' hidden tiles; reason only from the public information given. Teach the reasoning rather than only giving the answer.
This game uses a PRACTICE card, not the real NMJL card (D = dragon: same colour as numbers = that suit's dragon, Bam-Green, Crack-Red, Dot-White/Soap; 0 = Soap used as zero, any suit):
${HANDS.map(H=>`${H.id} ${H.line} — ${H.conc?'C':'X'}, ${H.val}: ${H.d.en}${H.n?'. '+H.n.en:''}`).join('\n')}
Colours on a card are not specific suits: same colour = same suit, different colours = different suits, the player chooses which.
Key rules: 152 tiles; F = flower; jokers only in groups of 3+ (never in pairs or singles, never passed in the Charleston). Charleston: everyone passes 3 tiles at once, first Charleston right-across-left (required), second left-across-right only if all four agree (one stop cancels it), then an optional courtesy pass of 0-3 tiles with the player across (smaller number wins). Blind pass allowed on the last pass of each Charleston. Play: East discards first, play goes to the right (counterclockwise). Each turn draw 1 and discard 1. You may call a discard only to complete a group of 3+ identical tiles (expose it) or for Mahjong (then even for a pair or single). Concealed (C) hands: discards only for Mahjong. A discard is dead once the next player has racked a tile from the wall. Mahjong beats an exposure; for the same purpose the player next in turn wins. Joker exchange on your turn: put the real tile into an exposed group and take its joker. Scoring: discarder pays 2x the value and others 1x; self-drawn: everyone pays 2x; jokerless (in a hand that allows jokers): another 2x. Wall game = no winner.`;
function chatDraw(){
 const box=EL&&EL.querySelector('.gchat');if(!box)return;const T=tx();
 box.querySelector('.gct').textContent=T.chatT;box.querySelector('.gci').textContent=T.chatIntro;
 const ip=box.querySelector('input');ip.placeholder=T.ph;box.querySelector('[data-gs]').textContent=T.ask;
 box.querySelector('.gcc').innerHTML=T.chips.map((c,i)=>`<button class="ghost" data-gq="${i}">${esc(c)}</button>`).join('');
 const log=box.querySelector('.gclog');log.innerHTML='';
 CHAT.forEach(m=>{const p=document.createElement('p');p.className=m.role==='user'?'gu':'ga';p.textContent=m.content||'…';log.appendChild(p)});
 log.scrollTop=log.scrollHeight;
}
async function askHelper(q,extra=''){
 q=q.trim();if(!q)return;if(chatBusy&&CHAT_AC){try{CHAT_AC.abort()}catch(e){}}const T=tx(),S=API.S();
 let s=getSample();
 if(!s){await new Promise(r=>setTimeout(r,1500));s=SAMPLE}
 CHAT.push({role:'user',content:q});const ans={role:'assistant',content:''};CHAT.push(ans);chatDraw();
 if(!s){ans.content=T.na;return chatDraw()}
 chatBusy=true;const ac=new AbortController();CHAT_AC=ac;const gid=G.gid;
 const hist=CHAT.slice(0,-2).slice(-6),msgs=[];
 hist.forEach(m=>msgs.push({role:m.role,content:m.content}));
 msgs.push({role:'user',content:`${SYS(S.lang)}\n\nCurrent game state:\n${stateText()}\n\nPlayer's question: ${q}${extra}`});
 while(msgs.length&&msgs[0].role!=='user')msgs.shift();
 try{const r=await s(msgs,{cache:false,modelTier:'default',signal:ac.signal,onText:({text})=>{if(CHAT_AC===ac){ans.content=text;chatDraw()}}});if(CHAT_AC===ac)ans.content=r.text||ans.content}
 catch(e){if(CHAT_AC!==ac||ac.signal.aborted)return;ans.content=e&&e.code==='rate_limited'?T.busy:e&&e.code==='not_granted'?T.na:T.err}
 if(CHAT_AC===ac){chatBusy=false;CHAT_AC=null}if(G.gid===gid)chatDraw();
}
let DRAG=null,SUPP=0;
function pdown(e){if(e.pointerType==='touch')return;const b=e.target.closest('.grack[data-me] button[data-gt]');if(!b||!MAIN.contains(b)||!G||G.phase==='over')return;DRAG={b,x:e.clientX,y:e.clientY,on:false}}
function pmove(e){if(!DRAG||e.pointerType==='touch')return;const b=DRAG.b;
 if(!DRAG.on){if(Math.hypot(e.clientX-DRAG.x,e.clientY-DRAG.y)<8)return;DRAG.on=true;const r=b.getBoundingClientRect();const c=b.cloneNode(true);c.className='gclone';c.style.width=r.width+'px';document.body.appendChild(c);DRAG.c=c;DRAG.w=r.width;DRAG.h=r.height;b.classList.add('ph')}
 e.preventDefault();DRAG.c.style.left=(e.clientX-DRAG.w/2)+'px';DRAG.c.style.top=(e.clientY-DRAG.h/2)+'px';
 const el=document.elementFromPoint(e.clientX,e.clientY)?.closest('.grack[data-me] button[data-gt]');
 if(el&&el!==b){const r=el.getBoundingClientRect();el.parentNode.insertBefore(b,e.clientX<r.left+r.width/2?el:el.nextSibling)}}
function pup(e){if(!DRAG||(e&&e.pointerType==='touch'))return;const d=DRAG;DRAG=null;if(!d.on)return;d.c.remove();d.b.classList.remove('ph');
 const rk=MAIN.querySelector('.grack[data-me]');if(rk)G.order=[...rk.querySelectorAll('button[data-gt]')].map(x=>+x.dataset.gt);SUPP=Date.now();draw()}
function click(e){
 const b=e.target.closest('button');
 if(!b){const oz=e.target.closest('[data-oz]');if(oz&&MAIN.contains(oz)&&G){e.stopPropagation();return openOv({opp:+oz.dataset.oz})}return}
 if(!EL.contains(b))return;e.stopPropagation();
 if(b.dataset.gs!==undefined){const ip=EL.querySelector('.gchat input');askHelper(ip.value);ip.value='';return}
 if(b.dataset.gq!==undefined)return askHelper(tx().chips[+b.dataset.gq]);
 if(b.dataset.gt!==undefined&&Date.now()-SUPP<350)return;
 const g=b.dataset.g;
 if(g==='sort'){G.order=[];return draw()}
 if(g==='deep'){askHelper(tx().an.deepQ,'\n\nThe game has ended. Give a warm, concrete coach-style review in 5-8 short points: what went well, the key mistakes with the move and the reason, and 2 tips for next time. Game record:\n'+reviewText());EL.querySelector('.gchat').scrollIntoView({behavior:'smooth'});return}
 if(g==='new'){start();chatDraw();return draw()}
 if(g==='pause')return setPause(!G.paused);
 if(g==='pile')return openOv({pile:1});
 if(g==='pileX'){G.pileOpen=false;G.oppOpen=null;if(G.pileAuto){G.pileAuto=false;return setPause(false)}return draw()}
 if(G&&G.paused&&['call','mjc','pass2','disc','mjs'].includes(g))setPause(false);
 if(b.dataset.gp!==undefined){const h=+b.dataset.gp;G.pick=G.pick.includes(h)?G.pick.filter(x=>x!==h):[...G.pick,h].slice(-2);return draw()}
 if(b.dataset.gk!==undefined){G.pick=[+b.dataset.gk];return draw()}
 if(g==='go'){if(!G.pick.length)return;G.an.first=[...G.pick];G.phase='charl';say(['pick3',1,{d:'R'},1]);return draw()}
 if(g==='pass')return pass();if(g==='y2')return vote(true);if(g==='stop')return vote(false);
 if(g==='court')return court(G.sel.length);if(g==='skipc'){G.sel=[];return court(0)}
 if(g==='disc'){if(G.sel.length===1)return discard(0,G.hands[0].find(t=>t.id===G.sel[0]));say(['pickFirst']);return draw()}
 if(g==='mjs'){if(isMJ(G.hands[0],G.exp[0]))return finish(0,null);G.an.wrong++;const b2=nearest(G.hands[0]);const pg=pairGap(G.hands[0],b2);say(...(b2?[['why.notMJ',b2.a,L(b2.v.h)]]:[['dead']]),...(pg?[['why.jPair',{k:pg}]]:[]),['goOn']);return draw()}
 if(g==='xch'){if(!(G.phase==='play'&&G.turn===0&&G.stage==='discard')){also(['xchWhen']);return draw()}
  const o=[];G.exp.forEach((es,pi)=>es.forEach((e,ei)=>e.t.forEach((t,ti)=>{if(t.k==='j'&&G.hands[0].some(h=>h.k===e.k))o.push({pi,ei,ti,k:e.k})})));
  if(!o.length){say(['xchNone']);G.xchOpts=null;return draw()}
  if(o.length===1){const x=o[0];const e2=G.exp[x.pi][x.ei],nat=G.hands[0].find(t=>t.k===e2.k),jk=e2.t[x.ti];e2.t[x.ti]=nat;G.hands[0]=G.hands[0].filter(t=>t!==nat);clearNew();jk.nw=1;G.hands[0].push(jk);G.xchOpts=null;say(['xchDoneP',x.pi===0?tx().you:tx().bots[x.pi],nm(x.k)]);return draw()}
  G.xchOpts=o;say(['xchPick']);return draw()}
 if(g==='call')return playerClaim('ex');if(g==='callN')return playerClaim('ex',+b.dataset.n);if(g==='mjc')return playerClaim('mj');if(g==='pass2')return playerClaim(null);
 if(b.dataset.gx){const [pi,ei,ti]=b.dataset.gx.split(',').map(Number),e2=G.exp[pi][ei],nat=G.hands[0].find(t=>t.k===e2.k);if(!nat)return;
  const jk=e2.t[ti];e2.t[ti]=nat;G.hands[0]=G.hands[0].filter(t=>t!==nat);clearNew();jk.nw=1;G.hands[0].push(jk);G.xchOpts=null;say(['xchDone']);return draw()}
 if(b.dataset.gt!==undefined){const id=+b.dataset.gt,t=G.hands[0].find(x=>x.id===id);if(!t)return;
  if(G.phase==='charl'||G.phase==='court'){if(t.k==='j'){say(['noJ']);return draw()}
   G.sel=G.sel.includes(id)?G.sel.filter(x=>x!==id):G.sel.length<3?[...G.sel,id]:G.sel;return draw()}
  if(G.phase==='play'&&G.turn===0&&G.stage==='discard'){if(G.sel[0]===id)return discard(0,t);G.sel=[id];
   const d=hints()&&dangerFor(t.k);say(['turn']);if(d)also(d);return draw()}}
}
function change(e){if(e.target.dataset.gh){API.S().gHints=e.target.checked;API.save();draw()}if(e.target.dataset.gtm){API.S().gTime=+e.target.value;API.save();draw()}}
function keydown(e){if(e.key==='Enter'&&e.target.closest('.gchat')){e.preventDefault();askHelper(e.target.value);e.target.value=''}}
const CSS=`.gwho{font-weight:700;margin:10px 0 4px}.gwin{display:flex;flex-wrap:wrap;gap:10px;justify-content:center;padding:10px;background:#5a3a1f;border-radius:14px}.gwin .tile{--w:clamp(26px,5.6vw,46px)}.gwin .wex{box-shadow:0 4px 0 #1d4f91;border-radius:6px}
[data-oz]{cursor:zoom-in}.gzi{font-size:10px;opacity:.8}
.ozg{display:flex;flex-wrap:wrap;gap:4px;align-items:flex-end;margin:8px 0;padding:8px;background:var(--bg,#f4f1ea);border-radius:12px}.ozg .tile.sm{--w:clamp(36px,9vw,56px)}
.ozj{display:inline-flex;flex-direction:column;align-items:center;gap:4px}.ozj .btn{min-height:34px;font-size:12px;padding:0 8px}.gozb .pord .tile.sm{--w:clamp(28px,6vw,40px)}.gozb .tk{opacity:.35}
.gov{position:fixed;inset:0;z-index:9000;background:#0009;display:flex;align-items:flex-start;justify-content:center;padding:16px;overflow:auto}
.gbox{background:var(--card,#fff);color:var(--ink);border-radius:18px;padding:16px;max-width:760px;width:100%;box-shadow:0 20px 50px #0007}
.gbh{display:flex;align-items:center;justify-content:space-between;gap:10px}.gbh h3{font-size:24px}.gbox h4{margin:14px 0 6px;font-family:Marcellus,serif;font-weight:400;font-size:18px}
.prow{display:grid;grid-template-columns:repeat(9,minmax(0,1fr));gap:6px;margin:8px 0}
.pc{display:flex;flex-direction:column;align-items:center;gap:2px;opacity:.55;font-size:11px;line-height:1.15}.pc.seen{opacity:1}.pc.gone .pl{color:#b3261e;font-weight:700}
.pc .tile.sm{--w:clamp(28px,7vw,48px)}.pd{font-weight:700;color:#b3261e;min-height:1.2em}.pd i{font-style:normal;color:#1d4f91}.pl{color:var(--soft)}
.pord{display:flex;flex-wrap:wrap;gap:3px}.pord .tile.sm{--w:clamp(24px,5vw,34px)}
.gtime{font-size:14px;display:flex;gap:6px;align-items:center}.gtime select{font:inherit;padding:6px 8px;border-radius:10px;border:1px solid var(--line);background:var(--card);color:var(--ink)}.gpaused{background:#e7c46a;color:#1b1e1a;border-radius:12px;padding:8px 12px;margin-bottom:10px;font-weight:600}
.gcat{font-weight:700;font-size:13px;text-transform:uppercase;letter-spacing:.06em;color:var(--soft);margin:14px 0 2px}.gnote{display:block;color:var(--ink)!important;margin-top:4px;line-height:1.35}.ghint .gnote{margin-top:6px}
.grev{background:var(--card);border:1px solid var(--line);border-radius:16px;padding:14px;margin-top:16px}.grev h3{font-size:22px}.grev ul{list-style:none;padding:0;margin:10px 0}.grev li{margin:8px 0;line-height:1.45}.grev .ok b{color:#1f7a4a}.grev .bad b{color:#b3261e}.grev .ghost{margin:0}
.grack button.ph{opacity:.3}.gclone{position:fixed;z-index:9999;pointer-events:none;background:none;padding:0;transform:scale(1.12);filter:drop-shadow(0 8px 10px #0006)}.gclone .tile{--w:clamp(30px,6.3vw,52px)}
.gsort{float:right;min-height:30px;padding:0 10px;font-size:12px;background:#0003;color:#f3efe2;border-radius:9px}.gdrag{display:block;text-align:center;opacity:.7;margin-top:8px;font-size:12px}
.gm{max-width:900px}.gtop{display:flex;gap:12px;align-items:center;flex-wrap:wrap;margin-bottom:10px}.gtop h2{font-size:clamp(22px,4vw,30px);margin-right:auto}.gtop .ghost{margin:0}
.gtab{border-radius:20px;box-shadow:inset 0 0 0 1px #0002;aspect-ratio:1;width:min(100%,640px);margin:0 auto;padding:12%;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.25fr) minmax(0,1fr);grid-template-rows:auto 1fr auto;gap:8px;grid-template-areas:". w ." "n c s" ". e .";background-size:cover!important;background-position:center!important}
.gtab.gmat{padding:13.5%}.go2{grid-area:w}.go3{grid-area:n;align-self:center}.go1{grid-area:s;align-self:center}.gtab .gcen{grid-area:c;align-self:center}
.gseat{grid-area:e;justify-self:center;background:#0b3a2cd9;color:#f3efe2;border-radius:10px;padding:4px 10px;font-size:12px;font-weight:600}
.gopp{background:#0b3a2ce6;color:#f3efe2;border-radius:12px;padding:6px 8px;font-size:12px;min-height:54px}
.gname{font-weight:600;font-size:12px}.gname b{color:#e7c46a}.glook{color:#e7c46a;font-size:11px;margin-top:3px}
.gback{display:flex;flex-wrap:wrap;gap:2px;margin:4px 0}.gback i{width:7px;height:11px;border-radius:2px;background:#e7c46a;box-shadow:inset 0 -2px 0 #a8822a}
.gexp{display:flex;flex-wrap:wrap;gap:6px}.grp2{display:inline-flex;gap:1px}
.gexp .tile.sm{--w:20px}.gme .gexp .tile.sm,.gres .gexp .tile.sm{--w:30px}
.gdh{display:flex;flex-wrap:wrap;gap:1px;align-items:center;margin-top:5px}.gdh small{opacity:.75;margin-right:3px;font-size:10px}.gdh .tile.sm{--w:14px}.gdh .tk{opacity:.35}
.gx{background:none;padding:0;min-height:0;border-radius:6px}.gx.pulse{outline:3px solid #e7c46a;animation:gP 1s ease-in-out infinite alternate}@keyframes gP{to{outline-color:#fff}}
.gcen{background:#fffe;color:#1b1e1a;border-radius:14px;padding:8px;text-align:center;min-height:130px;display:block;width:100%;font:inherit;cursor:zoom-in}.gzoom{font-size:11px;color:#555;margin-top:6px}.gw{font-size:12px;color:#555}
.glast{display:flex;justify-content:center;margin:4px 0}.glast .tile.sm{--w:46px}
.gpile{display:flex;flex-wrap:wrap;gap:2px;justify-content:center}.gpile .tile.sm{--w:17px}
.gmsg{font-weight:600;margin:12px 2px 8px;min-height:1.5em}.gtips{margin:0 0 10px;padding-inline-start:20px;color:var(--soft)}.gtips li{margin:4px 0}
.gact{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-bottom:10px}.gact .ghost{margin:0}
.gtimer{flex:1 1 120px;height:8px;border-radius:5px;background:#0002;overflow:hidden}.gtimer i{display:block;height:100%;background:#e7c46a;animation:gT linear forwards}@keyframes gT{from{width:100%}to{width:0}}
.btn.mj{background:#b3261e}.btn[disabled]{opacity:.45;cursor:default}
.gme{background:#5a3a1f;color:#f3efe2;border-radius:14px;padding:8px 8px 12px;box-shadow:inset 0 -6px 0 #3e2712}.gme .gexp{margin:6px 0 8px}
.grack{display:flex;flex-wrap:wrap;gap:3px;justify-content:center;margin-top:6px}.grack .tile{--w:clamp(30px,6.3vw,52px)}
.grack button{touch-action:none;-webkit-touch-callout:none;user-select:none;-webkit-user-select:none;background:none;padding:0;min-height:0;border-radius:8px;transition:transform .15s;position:relative}
.grack button.sel{transform:translateY(-10px)}.grack button.sel .tile{outline:3px solid #e7c46a;border-radius:7px}
.grack button.nw .tile img{filter:drop-shadow(0 0 5px #ffe58a) drop-shadow(0 0 2px #ffe58a)}
.grack button.sug::after{content:'';position:absolute;left:50%;bottom:-8px;width:7px;height:7px;margin-left:-3px;border-radius:50%;background:#e7c46a}
.ghint,.gres,.gcard,.gchat{background:var(--card);border:1px solid var(--line);border-radius:16px;padding:14px;margin-top:16px}
.gtag{display:inline-block;margin:2px 8px 2px 0;font-weight:700;letter-spacing:.03em}
.ghint .tgt{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin:8px 0}.ghint .tgt small{width:100%}.ghint .tile.sm{--w:clamp(20px,4.6vw,30px)}.ghint .miss{opacity:.28;display:inline-flex}
.gres .grack .tile{--w:clamp(26px,5.5vw,44px)}
.gcard summary{font-family:Marcellus,serif;font-size:20px;cursor:pointer}
.grow{display:grid;grid-template-columns:28px minmax(0,1fr) auto;gap:10px;align-items:center;width:100%;text-align:start;background:var(--bg);color:var(--ink);border:2px solid var(--line);margin-top:8px;padding:8px 12px}
.grow.on{border-color:#16614a;background:#16614a1a}.grow b{font-size:18px}.gl{font-weight:700;letter-spacing:.04em;display:flex;flex-direction:column}.gl small,.gv small{font-weight:400;letter-spacing:0;color:var(--soft)}.gv{text-align:end;font-weight:600;display:flex;flex-direction:column}
.gclog{max-height:320px;overflow:auto;display:flex;flex-direction:column;gap:8px;margin:10px 0}.gclog p{margin:0;padding:8px 12px;border-radius:12px;white-space:pre-wrap;max-width:92%}
.gu{align-self:flex-end;background:#16614a;color:#fff}.ga{align-self:flex-start;background:var(--bg)}
.gcrow{display:flex;gap:8px}.gcrow input{flex:1;font:inherit;padding:10px 12px;border-radius:12px;border:1px solid var(--line);background:var(--bg);color:var(--ink);min-height:44px}
.gcc{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}.gcc .ghost{margin:0;min-height:36px;font-size:14px}.gct{font-size:22px}.gci{color:var(--soft);margin:4px 0 0}
@media(max-width:560px){.gtab,.gtab.gmat{padding:9%;gap:5px;width:100%}.gopp{padding:5px;font-size:11px;min-height:0}.gcen{min-height:100px}.gexp .tile.sm{--w:15px}.gdh .tile.sm{--w:11px}}`;
function mount(el,api){
 API=api;
 if(EL!==el){EL=el;el.innerHTML='<div class="gm"><div class="gmain"></div><div class="gchat"><h3 class="gct"></h3><p class="gci"></p><div class="gclog"></div><div class="gcrow"><input type="text" maxlength="400"><button class="btn" data-gs="1"></button></div><div class="gcc"></div></div></div>';
  MAIN=el.querySelector('.gmain');el.addEventListener('click',click);el.addEventListener('change',change);el.addEventListener('keydown',keydown);el.addEventListener('pointerdown',pdown);window.addEventListener('pointermove',pmove,{passive:false});window.addEventListener('pointerup',pup);window.addEventListener('keydown',e=>{if(e.key==='Escape'&&G&&G.pileOpen&&MAIN){const b=MAIN.querySelector('[data-g=pileX]');if(b)b.click()}});window.addEventListener('pointercancel',pup);
  el.addEventListener('touchstart',e=>{if(e.touches.length!==1)return;const x=e.touches[0];DRAG=null;const b=e.target.closest('.grack[data-me] button[data-gt]');if(!b||!MAIN.contains(b)||!G||G.phase==='over')return;DRAG={b,x:x.clientX,y:x.clientY,on:false}},{passive:true});
  window.addEventListener('touchmove',e=>{if(!DRAG)return;e.preventDefault();const x=e.touches[0];const d=DRAG;DRAG.t=1;pmove({clientX:x.clientX,clientY:x.clientY,preventDefault(){}})},{passive:false});
  window.addEventListener('touchend',()=>pup());window.addEventListener('touchcancel',()=>pup())}
 if(!document.getElementById('gmCSS')){const s=document.createElement('style');s.id='gmCSS';s.textContent=CSS;document.head.appendChild(s)}
 getSample();
 if(!G)start();draw();chatDraw();
}
function cardTab(lg,t){let lastC='';const C={ru:['Учебная карта','Карта придумана для обучения, но устроена как настоящая: разделы, цвета мастей, X и C. Официальная карта NMJL выходит каждую весну, её покупают отдельно.','X — можно забирать сбросы и выкладывать группы. C — рука закрытая, сброс только для маджонга. D — дракон. 0 — белый дракон (Soap) как ноль. Цвета — это не масти: один цвет = одна масть, разные цвета = разные масти.'],
 en:['Practice card','This card was made for learning but works like the real one: sections, suit colours, X and C. The official NMJL card comes out every spring and is sold separately.','X — you may call discards and expose groups. C — concealed hand, a discard only for Mahjong. D — dragon. 0 — White Dragon (Soap) as zero. Colours are not suits: one colour = one suit, different colours = different suits.'],
 es:['Carta de práctica','Esta carta es para aprender, pero funciona como la real: secciones, colores de palos, X y C. La carta oficial de la NMJL sale cada primavera y se vende aparte.','X — puedes tomar descartes y exponer grupos. C — mano cerrada, descarte solo para Mahjong. D — dragón. 0 — Dragón Blanco (Soap) como cero. Los colores no son palos: un color = un palo, colores distintos = palos distintos.']}[lg]||null;
 const c=C||[t.cardT,t.cardIntro,t.cardNote];
 return `<h2 style="font-size:32px;margin-bottom:8px">${c[0]}</h2><p class="note">${c[1]}</p><div class="gcard" style="margin-top:12px">${HANDS.map(H=>{const hd=H.cat!==lastC?`<div class="gcat">${CAT[H.cat][lg]||CAT[H.cat].en}</div>`:'';lastC=H.cat;return hd+`<div class="grow"><b>${H.id}</b><span class="gl"><span>${H.cl.map(([x,k])=>`<span style="color:${COL[k]}">${x}</span>`).join(' ')}</span><small>${H.d[lg]||H.d.en}</small></span><span class="gv">${H.conc?'C':'X'} · ${H.val}</span></div>`}).join('')}</div><p class="note">${c[2]}</p>`}
function ensureCSS(){if(!document.getElementById('gmCSS')){const s=document.createElement('style');s.id='gmCSS';s.textContent=CSS;document.head.appendChild(s)}}
window.SMAG={cardTab:(lg,t)=>{ensureCSS();return cardTab(lg,t)},mount,_t:{get G(){return G},HANDS,VARS,CAT,COL,evalHand,isMJ,chooseDiscard,pickN,makeWall,tally,away}};
})();
