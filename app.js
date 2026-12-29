// Sura Mahjong — online play (Hall, tables, games against real people). Talks to the Supabase server.
{
const SB_URL = 'https://qbllsyqffgugzdpwmtig.supabase.co';
const SB_KEY = 'sb_publishable_45TUV43H9-2IBgAEc1aFMw_rv8JEJcU'; // publishable key: safe in the app, rules are on the server
const sb = supabase.createClient(SB_URL, SB_KEY, { auth: { persistSession: true, autoRefreshToken: true } });

// ---------- texts ----------
const TX = {
  en: { play: 'Play online', name: 'Your name at the table', namePh: 'e.g. Kate', enter: 'Enter the Hall', hall: 'Hall', online: n => `${n} online`,
    all: 'All', beginner: 'Beginners', intermediate: 'Intermediate', expert: 'Experienced', quick: 'Quick game', quickSub: 'We\'ll seat you at the nearest table of your level',
    free: 'Open seats', none: 'No open tables right now. Start one — others will join, and bots fill empty seats.', sit: 'Sit', watch: 'Watch', own: 'Your own table for friends', ownSub: 'Send a link — the table is just yours', create: 'Create',
    code: 'Have a code from a friend?', codePh: 'PION-7K2', join: 'Join', seats: (n) => `${n} of 4 seated`, playing: 'Game in progress',
    learning: 'learning table', fair: 'fair table', sec: s => s ? `${s} s per move` : 'no time limit', back: 'Back to the Hall', yourTable: 'Your table',
    invite: 'Invite friends', copy: 'Copy link', copied: 'Link copied', empty: 'Open seat', bot: 'bot', host: 'host', you: 'you',
    start: 'Start the game', startSub: 'Empty seats will be filled by bots', waitHost: 'Waiting for the host to start…', leave: 'Leave the table',
    mode: 'Mode', modeL: 'Learning: hints for everyone', modeF: 'Fair: no hints', time: 'Time per move', newPrivate: 'New table',
    seatN: ['East', 'South', 'West', 'North'], wall: n => `Wall: ${n}`,
    pass3: d => `Choose 3 tiles to pass ${d}`, dir: { R: 'right', A: 'across', L: 'left' }, passBtn: 'Pass 3 tiles', waitOthers: 'Waiting for the other players…',
    voteQ: 'Play a second Charleston?', yes: 'Yes', no: 'No', courtQ: 'Courtesy pass with the player across: choose 0–3 tiles', offer: n => `Offer ${n}`,
    yourTurnDraw: 'Your turn: take a tile from the wall', draw: 'Take a tile', yourTurnDisc: 'Your turn: choose a tile to discard', discard: 'Discard', mj: 'Mahjong!',
    oppT: p => `Table: ${p}`, rackN: n => `${n} tiles on the rack — hidden`, looksL: h => `looks like: ${h}`, expT: 'Exposed', discT: 'Discarded', noneT: 'Nothing exposed yet', closeB: 'Close', tapP: 'Tap a player to see their tiles', xchB: t => `Put ${t}, take the joker`, xchBtn: '🃏 Joker exchange', xchNo: 'You may take a joker from an exposed group on your turn (after drawing from the wall): put the matching real tile from your rack in its place. The bots can do this too — including from your groups.', xchNone: 'Nothing to exchange right now: no exposed group has a joker that one of your tiles could replace.', xch: 'Joker exchange', xchOpt: (p, t) => `${p}: put your ${t}, take the joker`, turnOf: p => `${p}'s turn`,
    claimQ: (p, t) => `${p} discarded ${t}. Take it?`, call: 'Call (expose)', passC: 'Pass', secs: n => `${n} s`,
    over: 'Game over', wallGame: 'The wall ran out — nobody won. A wall game.', won: (p, h) => `${p} won with hand ${h}!`, youWon: h => `Mahjong! You won with hand ${h}!`, jokerless: 'jokerless — double payment',
    pays: 'Score', again: 'To the Hall', hands: 'Everyone\'s tiles', exposed: 'Exposed', disc: 'Discards',
    err: { not_your_turn: 'It\'s not your turn yet.', no_jokers_in_charleston: 'Jokers can\'t be passed in the Charleston.', pass_three: 'Choose exactly 3 tiles.',
      not_mahjong: 'That\'s not Mahjong yet — check your hand against the card.', cannot_call: 'You can\'t call this tile: it doesn\'t complete a group of 3+ in your hand.',
      tile_not_in_hand: 'That tile isn\'t on your rack.', already_answered: 'You\'ve already answered.', premium_required: 'This needs Premium.', 'table full': 'This table is full.',
      'table not found': 'No table with that code.', 'table already playing': 'That game has already started.', need_matching_tile: 'You need the matching tile for this joker.', cannot_call_for_hand: 'Your chosen hand can\'t use this tile in an exposed group.', busy_try_again: 'Busy — try again.', fallback: 'Something went wrong. Try again.' } },
  ru: { play: 'Игра онлайн', name: 'Ваше имя за столом', namePh: 'например, Катя', enter: 'Войти в Зал', hall: 'Зал', online: n => `${n} онлайн`,
    all: 'Все', beginner: 'Новички', intermediate: 'Средний', expert: 'Опытные', quick: 'Быстрая игра', quickSub: 'Посадим за ближайший стол вашего уровня',
    free: 'Свободные места', none: 'Сейчас открытых столов нет. Создайте свой — другие подсядут, а пустые места займут боты.', sit: 'Сесть', watch: 'Смотреть', own: 'Свой стол для друзей', ownSub: 'Отправьте ссылку — стол только ваш', create: 'Создать',
    code: 'Есть код от подруги?', codePh: 'PION-7K2', join: 'Войти', seats: n => `Сели ${n} из 4`, playing: 'Идёт партия',
    learning: 'учебный стол', fair: 'честный стол', sec: s => s ? `${s} с на ход` : 'без лимита времени', back: 'В Зал', yourTable: 'Ваш стол',
    invite: 'Пригласить', copy: 'Скопировать ссылку', copied: 'Ссылка скопирована', empty: 'Свободно', bot: 'бот', host: 'хозяйка', you: 'вы',
    start: 'Начать игру', startSub: 'Пустые места займут боты', waitHost: 'Ждём, когда хозяйка стола начнёт…', leave: 'Встать из-за стола',
    mode: 'Режим', modeL: 'Учебный: подсказки у всех', modeF: 'Честный: без подсказок', time: 'Время на ход', newPrivate: 'Новый стол',
    seatN: ['Восток', 'Юг', 'Запад', 'Север'], wall: n => `В стене: ${n}`,
    pass3: d => `Выберите 3 плитки, чтобы передать ${d}`, dir: { R: 'вправо', A: 'напротив', L: 'влево' }, passBtn: 'Передать 3 плитки', waitOthers: 'Ждём остальных игроков…',
    voteQ: 'Играем второй Чарльстон?', yes: 'Да', no: 'Нет', courtQ: 'Пас вежливости с игроком напротив: выберите 0–3 плитки', offer: n => `Предложить ${n}`,
    yourTurnDraw: 'Ваш ход: возьмите плитку из стены', draw: 'Взять плитку', yourTurnDisc: 'Ваш ход: выберите плитку для сброса', discard: 'Сбросить', mj: 'Маджонг!',
    oppT: p => `Стол: ${p}`, rackN: n => `На стойке ${n} фишек — их не видно`, looksL: h => `похоже на: ${h}`, expT: 'Выложено', discT: 'Сброшено', noneT: 'Пока ничего не выложено', closeB: 'Закрыть', tapP: 'Нажмите на игрока, чтобы посмотреть его фишки', xchB: t => `Положить ${t}, забрать джокер`, xchBtn: '🃏 Обмен джокера', xchNo: 'Джокер из открытой группы можно забрать в свой ход (после того как взяли фишку из стены): положите вместо него такую же настоящую фишку со своей стойки. Боты тоже так умеют — и из ваших групп.', xchNone: 'Сейчас обменять нечего: ни в одной открытой группе нет джокера, вместо которого подошла бы ваша фишка.', xch: 'Обмен джокера', xchOpt: (p, t) => `${p}: положить ваш ${t}, забрать джокер`, turnOf: p => `Ходит ${p}`,
    claimQ: (p, t) => `${p} сбрасывает ${t}. Взять?`, call: 'Выложить', passC: 'Пас', secs: n => `${n} с`,
    over: 'Партия окончена', wallGame: 'Стена закончилась, маджонга нет — ничья.', won: (p, h) => `${p}: маджонг, рука ${h}!`, youWon: h => `Маджонг! Вы победили, рука ${h}!`, jokerless: 'без джокеров — двойная оплата',
    pays: 'Счёт', again: 'В Зал', hands: 'Плитки всех игроков', exposed: 'Выложено', disc: 'Сброс',
    err: { not_your_turn: 'Сейчас не ваш ход.', no_jokers_in_charleston: 'Джокеров в Чарльстоне передавать нельзя.', pass_three: 'Выберите ровно 3 плитки.',
      not_mahjong: 'Это ещё не маджонг — сверьте руку с карточкой.', cannot_call: 'Эту плитку взять нельзя: она не дополняет группу из 3+ в вашей руке.',
      tile_not_in_hand: 'Такой плитки нет на вашей подставке.', already_answered: 'Вы уже ответили.', premium_required: 'Это доступно в Премиуме.', 'table full': 'Стол уже заполнен.',
      'table not found': 'Стола с таким кодом нет.', 'table already playing': 'Партия за этим столом уже идёт.', need_matching_tile: 'Для этого джокера нужна такая же плитка.', cannot_call_for_hand: 'Для выбранной руки эту плитку выложить нельзя.', busy_try_again: 'Сервер занят — попробуйте ещё раз.', fallback: 'Что-то пошло не так. Попробуйте ещё раз.' } },
  es: { play: 'Jugar en línea', name: 'Tu nombre en la mesa', namePh: 'p. ej., Kate', enter: 'Entrar al Salón', hall: 'Salón', online: n => `${n} en línea`,
    all: 'Todas', beginner: 'Principiantes', intermediate: 'Intermedio', expert: 'Expertas', quick: 'Partida rápida', quickSub: 'Te sentamos en la mesa más cercana de tu nivel',
    free: 'Asientos libres', none: 'Ahora no hay mesas abiertas. Crea una: otras se unirán y los bots llenan los asientos vacíos.', sit: 'Sentarse', watch: 'Mirar', own: 'Tu mesa para amigas', ownSub: 'Envía un enlace: la mesa es solo tuya', create: 'Crear',
    code: '¿Tienes un código de una amiga?', codePh: 'PION-7K2', join: 'Entrar', seats: n => `${n} de 4 sentadas`, playing: 'Partida en curso',
    learning: 'mesa de aprendizaje', fair: 'mesa justa', sec: s => s ? `${s} s por jugada` : 'sin límite de tiempo', back: 'Al Salón', yourTable: 'Tu mesa',
    invite: 'Invitar', copy: 'Copiar enlace', copied: 'Enlace copiado', empty: 'Libre', bot: 'bot', host: 'anfitriona', you: 'tú',
    start: 'Empezar la partida', startSub: 'Los bots ocuparán los asientos vacíos', waitHost: 'Esperando a que la anfitriona empiece…', leave: 'Levantarse',
    mode: 'Modo', modeL: 'Aprendizaje: pistas para todas', modeF: 'Justa: sin pistas', time: 'Tiempo por jugada', newPrivate: 'Nueva mesa',
    seatN: ['Este', 'Sur', 'Oeste', 'Norte'], wall: n => `Pared: ${n}`,
    pass3: d => `Elige 3 fichas para pasar ${d}`, dir: { R: 'a la derecha', A: 'enfrente', L: 'a la izquierda' }, passBtn: 'Pasar 3 fichas', waitOthers: 'Esperando a las demás…',
    voteQ: '¿Jugamos un segundo Charleston?', yes: 'Sí', no: 'No', courtQ: 'Pase de cortesía con la jugadora de enfrente: elige 0–3 fichas', offer: n => `Ofrecer ${n}`,
    yourTurnDraw: 'Tu turno: toma una ficha de la pared', draw: 'Tomar ficha', yourTurnDisc: 'Tu turno: elige una ficha para descartar', discard: 'Descartar', mj: '¡Mahjong!',
    oppT: p => `Mesa: ${p}`, rackN: n => `${n} fichas en el atril, ocultas`, looksL: h => `parece: ${h}`, expT: 'Expuesto', discT: 'Descartado', noneT: 'Nada expuesto todavía', closeB: 'Cerrar', tapP: 'Toca a un jugador para ver sus fichas', xchB: t => `Poner ${t}, tomar el comodín`, xchBtn: '🃏 Cambiar comodín', xchNo: 'En tu turno (después de robar de la pared) puedes tomar un comodín de un grupo expuesto: pon en su lugar la ficha real de tu atril. Los bots también pueden, incluso de tus grupos.', xchNone: 'Ahora no hay nada que cambiar: ningún grupo expuesto tiene un comodín que puedas sustituir con tus fichas.', xch: 'Cambio de comodín', xchOpt: (p, t) => `${p}: pon tu ${t}, toma el comodín`, turnOf: p => `Turno de ${p}`,
    claimQ: (p, t) => `${p} descarta ${t}. ¿La tomas?`, call: 'Exponer', passC: 'Paso', secs: n => `${n} s`,
    over: 'Fin de la partida', wallGame: 'Se acabó la pared y nadie ganó: empate.', won: (p, h) => `¡${p} ganó con la mano ${h}!`, youWon: h => `¡Mahjong! Ganaste con la mano ${h}!`, jokerless: 'sin comodines: pago doble',
    pays: 'Puntos', again: 'Al Salón', hands: 'Fichas de todas', exposed: 'Expuesto', disc: 'Descartes',
    err: { not_your_turn: 'Todavía no es tu turno.', no_jokers_in_charleston: 'Los comodines no se pasan en el Charleston.', pass_three: 'Elige exactamente 3 fichas.',
      not_mahjong: 'Todavía no es Mahjong: compara tu mano con la carta.', cannot_call: 'No puedes tomar esta ficha: no completa un grupo de 3+.',
      tile_not_in_hand: 'Esa ficha no está en tu atril.', already_answered: 'Ya respondiste.', premium_required: 'Esto es de Premium.', 'table full': 'La mesa está llena.',
      'table not found': 'No hay mesa con ese código.', 'table already playing': 'Esa partida ya empezó.', need_matching_tile: 'Necesitas la misma ficha para ese comodín.', cannot_call_for_hand: 'Tu mano elegida no puede exponer esta ficha.', busy_try_again: 'Ocupado: inténtalo otra vez.', fallback: 'Algo salió mal. Inténtalo otra vez.' } },
};
const TILE_NAME = {
  en: { b: 'Bam', c: 'Crack', d: 'Dot', wN: 'North', wE: 'East', wW: 'West', wS: 'South', rR: 'Red Dragon', rG: 'Green Dragon', rS: 'Soap', f: 'Flower', j: 'Joker' },
  ru: { b: 'Bam', c: 'Crack', d: 'Dot', wN: 'Север', wE: 'Восток', wW: 'Запад', wS: 'Юг', rR: 'Красный дракон', rG: 'Зелёный дракон', rS: 'Soap', f: 'Цветок', j: 'Джокер' },
  es: { b: 'Bam', c: 'Crack', d: 'Dot', wN: 'Norte', wE: 'Este', wW: 'Oeste', wS: 'Sur', rR: 'Dragón rojo', rG: 'Dragón verde', rS: 'Soap', f: 'Flor', j: 'Comodín' },
};

// ---------- state ----------
const S = { lang: 'en', screen: 'boot', me: null, filter: 'all', tables: [], online: 1, tableId: null, table: null, players: [], gameId: null, view: null, sel: [], busy: false, mode: 'learning', turn: 12 };
try { S.turn = +(localStorage.getItem('sura_turn') ?? 12); } catch (e) {}
try { S.lang = localStorage.getItem('sura_lang') || (navigator.language || 'en').slice(0, 2); } catch (e) {}
if (!TX[S.lang]) S.lang = 'en';
const T = () => TX[S.lang];
const $app = document.getElementById('app');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const tname = k => { const N = TILE_NAME[S.lang]; return 'bcd'.includes(k[0]) && k.length === 2 ? `${k[1]} ${N[k[0]]}` : (N[k] || k); };
const ORD = k => { const s = k[0]; if ('bcd'.includes(s)) return 'bcd'.indexOf(s) * 10 + +k.slice(1); if (s === 'w') return 40 + 'NEWS'.indexOf(k[1]); if (s === 'r') return 50 + 'RGS'.indexOf(k[1]); return k === 'f' ? 60 : 70; };
const tileImg = (k, cls = '') => `<span class="tile ${cls}" role="img" aria-label="${esc(tname(k))}" style="background-image:url(tiles/${esc(k)}.webp)"></span>`;
let toastT = 0;
const toast = (m, ms = 2600) => { const el = document.getElementById('toast'); el.textContent = m; el.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove('on'), ms); };
const errText = e => { const E = T().err; const m = (e && (e.message || e.error || e)) || ''; for (const k in E) if (String(m).includes(k)) return E[k]; return E.fallback; };

async function fn(body) {
  const { data, error } = await sb.functions.invoke('table', { body });
  if (error) { let j = null; try { j = await error.context.json(); } catch (e) {} const err = new Error(j?.error || error.message); err.view = j?.view; throw err; }
  return data;
}

// ---------- boot ----------
async function boot() {
  const { data } = await sb.auth.getSession();
  if (data.session) await loadMe(); else { S.screen = 'welcome'; render(); }
}
async function loadMe() {
  const { data: u } = await sb.auth.getUser();
  if (!u?.user) { S.screen = 'welcome'; return render(); }
  const { data: p } = await sb.from('profiles').select('id,display_name,lang').eq('id', u.user.id).single();
  S.me = { id: u.user.id, name: p?.display_name || 'Player' };
  const code = new URLSearchParams(location.search).get('t');
  if (code) { history.replaceState(null, '', location.pathname); return joinByCode(code); }
  // came back to the page (reload, phone locked): continue the game you are in
  try {
    await sb.rpc('hall_cleanup');
    const { data: my } = await sb.from('table_seats').select('table_id').eq('user_id', S.me.id);
    const ids = (my || []).map(x => x.table_id);
    if (ids.length) {
      const { data: g } = await sb.from('games').select('id,table_id,status,started_at').in('table_id', ids).neq('status', 'finished').order('started_at', { ascending: false }).limit(1);
      let left = false; try { left = !!(g && g[0] && localStorage.getItem('sura_left_' + g[0].id)); } catch (x) {}
      if (g && g[0] && !left) { S.tableId = g[0].table_id; return goGame(g[0].id); }
    }
  } catch (e) {}
  goHall();
}
async function signIn(name) {
  name = name.trim().slice(0, 24); if (!name) return;
  const { error } = await sb.auth.signInAnonymously({ options: { data: { name } } });
  if (error) { toast(error.message); return; }
  const { data: u } = await sb.auth.getUser();
  await sb.from('profiles').update({ display_name: name, lang: S.lang }).eq('id', u.user.id);
  await loadMe();
}

// ---------- realtime ----------
let chans = [];
const unsub = () => { chans.forEach(c => sb.removeChannel(c)); chans = []; };
let presence = null;
function joinPresence() {
  if (presence) return;
  presence = sb.channel('hall-presence', { config: { presence: { key: S.me.id } } });
  presence.on('presence', { event: 'sync' }, () => { S.online = Math.max(1, Object.keys(presence.presenceState()).length); const el = document.getElementById('onl'); if (el) el.textContent = T().online(S.online); });
  presence.subscribe(st => { if (st === 'SUBSCRIBED') presence.track({ name: S.me.name }); });
}

// ---------- Hall ----------
async function goHall() {
  unsub(); S.screen = 'hall'; S.tableId = null; S.gameId = null; S.view = null; joinPresence(); render(); await loadHall();
  let t = 0; const re = () => { clearTimeout(t); t = setTimeout(loadHall, 400); };
  chans.push(sb.channel('hall').on('postgres_changes', { event: '*', schema: 'public', table: 'game_tables' }, re)
    .on('postgres_changes', { event: '*', schema: 'public', table: 'table_seats' }, re).subscribe());
}
async function loadHall() {
  const { data: ts } = await sb.from('game_tables').select('id,code,name,kind,level,mode,turn_seconds,status,host_id,created_at')
    .in('status', ['waiting', 'playing']).eq('kind', 'public').order('created_at', { ascending: false }).limit(30);
  const ids = (ts || []).map(t => t.id); let seats = [];
  if (ids.length) { const r = await sb.from('table_seats').select('table_id,seat,is_bot').in('table_id', ids); seats = r.data || []; }
  S.tables = (ts || []).map(t => ({ ...t, n: seats.filter(s => s.table_id === t.id && !s.is_bot).length, filled: seats.filter(s => s.table_id === t.id).map(s => s.seat) }));
  if (S.screen === 'hall') render();
}
async function quickGame() {
  const lv = S.filter === 'all' ? 'beginner' : S.filter;
  const t = S.tables.find(x => x.status === 'waiting' && x.level === lv && x.filled.length < 4);
  try {
    if (t) { await sb.rpc('join_table', { p_table: t.id }).then(r => { if (r.error) throw r.error; }); return goRoom(t.id); }
    const { data, error } = await sb.rpc('create_table', { p_name: `${T().quick} · ${S.me.name}`, p_kind: 'public', p_level: lv, p_mode: lv === 'beginner' ? 'learning' : 'fair', p_turn_seconds: S.turn, p_fill_bots: true });
    if (error) throw error; goRoom(data.id);
  } catch (e) { toast(errText(e)); }
}
async function sitAt(id) { const { error } = await sb.rpc('join_table', { p_table: id }); if (error) return toast(errText(error)); goRoom(id); }
async function joinByCode(code) {
  const { data, error } = await sb.rpc('join_table', { p_code: code.trim().toUpperCase() });
  if (error) { toast(errText(error)); return goHall(); }
  const { data: t } = await sb.from('game_tables').select('id').eq('code', code.trim().toUpperCase()).single();
  goRoom(t.id);
}
async function createPrivate() {
  const { data, error } = await sb.rpc('create_table', { p_name: `${S.me.name}`, p_kind: 'private', p_level: S.filter === 'all' ? 'intermediate' : S.filter, p_mode: S.mode, p_turn_seconds: S.turn, p_fill_bots: true });
  if (error) return toast(errText(error)); goRoom(data.id);
}

// ---------- Room ----------
async function goRoom(id) {
  unsub(); S.screen = 'room'; S.tableId = id; render(); await loadRoom();
  let t = 0; const re = () => { clearTimeout(t); t = setTimeout(loadRoom, 300); };
  chans.push(sb.channel('room-' + id)
    .on('postgres_changes', { event: '*', schema: 'public', table: 'table_seats', filter: `table_id=eq.${id}` }, re)
    .on('postgres_changes', { event: '*', schema: 'public', table: 'game_tables', filter: `id=eq.${id}` }, re)
    .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'games', filter: `table_id=eq.${id}` }, re).subscribe());
}
async function loadRoom() {
  const id = S.tableId; if (!id) return;
  const { data: t } = await sb.from('game_tables').select('*').eq('id', id).single(); S.table = t;
  const { data: pl } = await sb.rpc('table_players', { p_table: id }); S.players = pl || [];
  if (t && t.status !== 'waiting') {
    const { data: g } = await sb.from('games').select('id').eq('table_id', id).order('started_at', { ascending: false }).limit(1);
    if (g && g[0] && S.players.some(p => p.is_me)) return goGame(g[0].id);
  }
  if (S.screen === 'room') render();
}
async function startGame() {
  if (S.busy) return; S.busy = true; render();
  try { const r = await fn({ action: 'start', table_id: S.tableId }); S.busy = false; await goGame(r.game_id, r.view); refresh(); }
  catch (e) { S.busy = false; toast(errText(e)); render(); }
}
async function leaveTable() { await sb.rpc('leave_table', { p_table: S.tableId }); goHall(); }
const link = () => `${location.origin}${location.pathname}?t=${encodeURIComponent(S.table?.code || '')}`;

// ---------- Game ----------
let poll = 0, tickT = 0;
async function goGame(gid, view) { OZ = null;
  unsub(); S.screen = 'game'; S.gameId = gid; S.sel = []; lastJSON = ''; ORDER = null; lastHand = []; PICK = []; CARD_OPEN = null; STARTED = false; SAID = {};
  try { PICK = JSON.parse(localStorage.getItem('sura_pick_' + gid) || '[]'); if (PICK.length) STARTED = true; } catch (x) { PICK = []; }
  if (S.tableId == null) { const { data: g } = await sb.from('games').select('table_id').eq('id', gid).single(); S.tableId = g.table_id; }
  { const { data: pl } = await sb.rpc('table_players', { p_table: S.tableId }); S.players = pl || []; } // bots are seated at start
  if (view) setView(view); else await refresh();
  chans.push(sb.channel('game-' + gid).on('postgres_changes', { event: 'UPDATE', schema: 'public', table: 'games', filter: `id=eq.${gid}` }, () => refresh()).subscribe());
  clearInterval(poll); poll = setInterval(() => { if (S.screen === 'game' && S.view?.phase !== 'over') refresh(); }, 5000);
}
let refreshN = 0;
async function refresh() {
  try { const r = await fn({ action: 'state', game_id: S.gameId }); setView(r.view); } catch (e) { /* keep last view */ }
  if (++refreshN % 3 === 0 && S.tableId != null && S.players.some(p => !p.is_bot && !p.is_me)) checkSeats();
}
async function checkSeats() {
  const { data: pl } = await sb.rpc('table_players', { p_table: S.tableId }); if (!pl) return;
  const gone = S.players.filter(p => !p.is_bot && pl.some(q => q.seat === p.seat && q.is_bot));
  S.players = pl;
  gone.forEach(p => { const nb = pl.find(q => q.seat === p.seat); toast({ en: `${p.name} left — bot ${nb.name} took the seat`, es: `${p.name} salió: el bot ${nb.name} ocupa su lugar`, ru: `${p.name} вышла из игры — её место занял бот ${nb.name}` }[S.lang], 4500); });
  if (gone.length) { lastJSON = ''; render(); }
}
let lastJSON = '';
function setView(v) {
  if (DRAG && DRAG.on) { DRAG.pendView = v; return; }
  const j = JSON.stringify(v); if (j === lastJSON && S.view) return; lastJSON = j;
  const old = S.view; S.view = v;
  const handKey = v.my_hand.join(); if (!old || old.my_hand.join() !== handKey || old.phase !== v.phase || old.stage !== v.stage) S.sel = [];
  render();
  notes(v);
  // take the tile from the wall by yourself, like the practice game
  if (v.phase === 'play' && v.stage === 'draw' && v.turn === v.my_seat && !S.busy) {
    const key = 'd' + v.wall_count; if (S.autoDrew !== key) { S.autoDrew = key; setTimeout(() => { const w = S.view; if (w && w.phase === 'play' && w.stage === 'draw' && w.turn === w.my_seat) { if (S.busy) { S.autoDrew = null; setTimeout(refresh, 400); } else act({ action: 'draw' }); } else S.autoDrew = null; }, 120); }
  }
  clearTimeout(tickT);
  if (v.claim?.deadline) { const ms = v.claim.deadline - Date.now(); tickT = setTimeout(refresh, Math.max(300, ms + 400)); }
}
function optimistic(body) {
  const v = S.view; if (!v) return;
  const w = JSON.parse(JSON.stringify(v)), me = w.my_seat;
  if (body.action === 'discard') {
    const i = w.my_hand.indexOf(body.tile); if (i < 0) return;
    w.my_hand.splice(i, 1); w.discards.push({ k: body.tile, from: me }); w.hand_counts[me]--; w.stage = 'claim';
    w.claim = { from: me, tile: body.tile, deadline: 0 }; w.waiting_for = []; if (w.hint) w.hint.suggest = [];
  } else if (body.action === 'claim' && body.type === 'pass') { w.waiting_for = w.waiting_for.filter(x => x !== me); }
  else if (body.action === 'pass' || body.action === 'courtesy' || body.action === 'vote') { w.waiting_for = w.waiting_for.filter(x => x !== me); }
  else return;
  S.sel = []; S.view = w; render();
}
async function act(body) {
  if (S.busy) return; S.busy = true; optimistic(body);
  try { const r = await fn({ ...body, game_id: S.gameId }); S.busy = false; setView(r.view); }
  catch (e) { S.busy = false; lastJSON = ''; toast(errText(e)); if (e.view) setView(e.view); else refresh(); }
}
const pname = seat => { const p = S.players.find(x => x.seat === seat); if (!p) return T().seatN[seat]; return p.is_me ? T().you : p.name; };

// ---------- render ----------
function header(extra = '') {
  return `<div class="top"><a class="brand" href="index.html" style="text-decoration:none" aria-label="Sura Mahjong Academy"><b>Sura</b><small>MAHJONG ACADEMY</small></a>${extra}
  <div class="lang">${['en', 'es', 'ru'].map(l => `<button data-lang="${l}" class="${S.lang === l ? 'on' : ''}">${l.toUpperCase()}</button>`).join('')}</div></div>`;
}
function render() {
  const t = T();
  if (S.screen === 'welcome') {
    $app.innerHTML = `<div class="wrap col" style="min-height:90vh;justify-content:center">${header()}
      <img src="hero.webp" alt="" style="width:min(70%,280px);align-self:center;margin:8px 0">
      <h1 style="font-size:40px;text-align:center">${t.play}</h1>
      <form id="nameF" class="col"><label class="lbl" for="nm">${t.name}</label><input id="nm" type="text" maxlength="24" autocomplete="nickname" placeholder="${t.namePh}">
      <button class="btn" type="submit">${t.enter}</button></form>
      <p class="muted" style="text-align:center;font-size:12px"><a href="privacy.html#${S.lang}" style="color:inherit">${{en:'Privacy',es:'Privacidad',ru:'Конфиденциальность'}[S.lang]}</a> · <a href="terms.html#${S.lang}" style="color:inherit">${{en:'Terms',es:'Términos',ru:'Условия'}[S.lang]}</a></p></div>`;
    return;
  }
  if (S.screen === 'hall') return renderHall();
  if (S.screen === 'room') return renderRoom();
  if (S.screen === 'game') return renderGame();
}
function renderHall() {
  const t = T(); const lvls = ['all', 'beginner', 'intermediate', 'expert'];
  const list = S.tables.filter(x => S.filter === 'all' || x.level === S.filter);
  $app.innerHTML = `<div class="wrap col">${header(`<span class="pill"><span class="dot"></span><span id="onl">${t.online(S.online)}</span></span>`)}
    <div class="row" style="justify-content:space-between"><h1 style="font-size:40px">${t.hall}</h1><a class="ghost" href="index.html" style="display:inline-flex;align-items:center;text-decoration:none;min-height:40px;font-size:14px">← ${{en:'Lessons',es:'Lecciones',ru:'Уроки'}[S.lang]}</a></div>
    <div class="row" style="flex-wrap:wrap;gap:8px">${lvls.map(l => `<button class="${S.filter === l ? 'btn' : 'ghost'}" style="min-height:36px;border-radius:999px;padding:0 14px;font-size:14px" data-f="${l}">${t[l]}</button>`).join('')}</div>
    <button class="btn" id="quick">⚡ ${t.quick}</button><p class="muted" style="margin:-6px 0 0;text-align:center">${t.quickSub}</p>
    <div class="lbl">${t.free}</div>
    ${list.length ? list.map(x => `<div class="card row"><div style="flex:1"><b>${esc(x.name)}</b><div class="muted">${t[x.level]} · ${x.mode === 'learning' ? t.learning : t.fair} · ${t.sec(x.turn_seconds)}</div>
      <div style="font-size:13px;font-weight:600;color:${x.status === 'waiting' ? '#4E7A35' : '#8A6A2E'}">${x.status === 'waiting' ? t.seats(x.filled.length) : t.playing}</div></div>
      ${x.status === 'waiting' ? `<button class="btn" style="min-height:42px" data-sit="${x.id}">${t.sit}</button>` : ''}</div>`).join('') : `<p class="muted">${t.none}</p>`}
    <div class="card col" style="background:var(--pink2);border:0"><div class="row"><div style="flex:1"><b>${t.own}</b><div class="muted">${t.ownSub}</div></div></div>
      <div class="row" style="gap:8px;flex-wrap:wrap"><button class="${S.mode === 'learning' ? 'btn' : 'ghost'}" style="min-height:40px;font-size:14px" data-mode="learning">${t.modeL}</button><button class="${S.mode === 'fair' ? 'btn' : 'ghost'}" style="min-height:40px;font-size:14px" data-mode="fair">${t.modeF}</button></div>
      <button class="pinkb" id="mk">${t.create}</button></div>
    <form id="codeF" class="col card"><label class="lbl" for="cd">${t.code}</label><div class="row"><input id="cd" type="text" placeholder="${t.codePh}" autocomplete="off" style="text-transform:uppercase"><button class="ghost" type="submit">${t.join}</button></div></form>
    ${S.delAsk ? `<div class="card col" style="border:2px solid #B4463C"><p style="margin:0">${DEL()[S.lang].q}</p><div class="row" style="gap:8px;flex-wrap:wrap"><button class="btn" style="background:#B4463C" id="delYes">${DEL()[S.lang].y}</button><button class="ghost" id="delNo">${DEL()[S.lang].n}</button></div></div>`
      : `<p class="muted" style="text-align:center;font-size:12px"><a href="privacy.html#${S.lang}" style="color:inherit">${{en:'Privacy',es:'Privacidad',ru:'Конфиденциальность'}[S.lang]}</a> · <a href="terms.html#${S.lang}" style="color:inherit">${{en:'Terms',es:'Términos',ru:'Условия'}[S.lang]}</a> · <button id="delAsk" style="background:none;border:0;padding:0;min-height:0;color:inherit;font:inherit;text-decoration:underline;cursor:pointer">${DEL()[S.lang].b}</button></p>`}
  </div>`;
}
const DEL = () => ({en:{b:'Delete my account',q:'Delete your account for good? Your name, coins, Premium and game history will be erased. This cannot be undone.',y:'Yes, delete forever',n:'Cancel',done:'Your account has been deleted.'},
 ru:{b:'Удалить мой аккаунт',q:'Удалить аккаунт навсегда? Ваше имя, монеты, Премиум и история игр будут стёрты. Отменить это нельзя.',y:'Да, удалить навсегда',n:'Отмена',done:'Ваш аккаунт удалён.'},
 es:{b:'Eliminar mi cuenta',q:'¿Eliminar tu cuenta para siempre? Se borrarán tu nombre, monedas, Premium e historial de partidas. No se puede deshacer.',y:'Sí, eliminar para siempre',n:'Cancelar',done:'Tu cuenta ha sido eliminada.'}});
async function deleteAccount() {
  const { error } = await sb.rpc('delete_my_account');
  if (error) return toast(T().err.fallback);
  try { Object.keys(localStorage).filter(k => k.startsWith('sura_') && k !== 'sura_lang').forEach(k => localStorage.removeItem(k)); } catch (x) {}
  await sb.auth.signOut().catch(() => {});
  S.delAsk = false; S.me = null; unsub(); S.screen = 'welcome'; render(); toast(DEL()[S.lang].done, 4000);
}
function renderRoom() {
  const t = T(), tb = S.table; if (!tb) { $app.innerHTML = `<div class="wrap">${header()}<p class="muted">…</p></div>`; return; }
  const isHost = tb.host_id === S.me.id;
  const seats = [0, 1, 2, 3].map(i => { const p = S.players.find(x => x.seat === i);
    return `<div class="card row" style="padding:10px 14px"><span class="pill">${t.seatN[i]}</span><b style="flex:1">${p ? esc(p.is_me ? `${p.name} (${t.you})` : p.name) : `<span class="muted">${t.empty}</span>`}</b>${p && i === 0 ? `<span class="muted">${t.host}</span>` : !p ? `<span class="muted">${t.bot}?</span>` : ''}</div>`; }).join('');
  $app.innerHTML = `<div class="wrap col">${header()}
    <button class="ghost" id="toHall" style="align-self:flex-start">← ${t.back}</button>
    <h1 style="font-size:34px">${esc(tb.name)}</h1>
    <div class="muted">${tb.kind === 'private' ? t.yourTable : t[tb.level]} · ${tb.mode === 'learning' ? t.learning : t.fair} · ${t.sec(tb.turn_seconds)}</div>
    ${tb.kind === 'private' ? `<div class="card col"><div class="lbl">${t.invite}</div><div class="row"><input type="text" readonly value="${esc(link())}" aria-label="link"><button class="pinkb" id="cp">${t.copy}</button></div><div class="muted">Code: <b>${esc(tb.code)}</b></div></div>` : ''}
    <div class="col" style="gap:8px">${seats}</div>
    ${isHost ? `<button class="btn" id="go" ${S.busy ? 'disabled' : ''}>${t.start}</button><p class="muted" style="margin:-6px 0 0;text-align:center">${t.startSub}</p>` : `<p class="muted" style="text-align:center">${t.waitHost}</p>`}
    <button class="ghost" id="lv">${t.leave}</button></div>`;
}
const CO = {
  en: { coach: 'Coach', near: 'Closest hands on the card', away: n => n ? `${n} to go` : 'complete!', sugD: 'The dot under a tile is the suggested discard.', sugP: 'Dots mark three tiles you can safely pass.', canMJ: 'This tile completes your hand — tap Mahjong!', canCall: 'You can take this tile for an exposed group.', sort: '↺ Sort', you: 'You', newT: 'new tile glows' },
  ru: { coach: 'Подсказка', near: 'Ближайшие руки с карточки', away: n => n ? `не хватает ${n}` : 'собрана!', sugD: 'Точка под плиткой — что лучше сбросить.', sugP: 'Точками отмечены три плитки, которые можно отдать.', canMJ: 'Эта плитка завершает вашу руку — жмите «Маджонг!»', canCall: 'Эту плитку можно взять в открытую группу.', sort: '↺ По порядку', you: 'Вы', newT: 'новая плитка подсвечена' },
  es: { coach: 'Ayuda', near: 'Manos más cercanas de la carta', away: n => n ? `faltan ${n}` : '¡completa!', sugD: 'El punto bajo una ficha es el descarte sugerido.', sugP: 'Los puntos marcan tres fichas que puedes pasar.', canMJ: 'Esta ficha completa tu mano: ¡pulsa Mahjong!', canCall: 'Puedes tomar esta ficha para un grupo expuesto.', sort: '↺ Ordenar', you: 'Tú', newT: 'la ficha nueva brilla' },
};
const C = () => CO[S.lang];
const CARD_TX = {
  en: { h: 'Practice card', pick: 'Tap one or two hands you will build.', yours: 'Your hands', none: 'Choose a hand on the card below', colors: 'Colours are not suits: one colour = one suit, different colours = different suits. You choose which.', away: n => n ? `${n} to go` : 'complete!' },
  ru: { h: 'Учебная карточка', pick: 'Нажмите на одну или две руки, которые будете собирать.', yours: 'Ваши руки', none: 'Выберите руку на карточке ниже', colors: 'Цвета — не масти: один цвет = одна масть, разные цвета = разные масти. Какую масть взять, решаете вы.', away: n => n ? `не хватает ${n}` : 'собрана!' },
  es: { h: 'Carta de práctica', pick: 'Toca una o dos manos que vas a formar.', yours: 'Tus manos', none: 'Elige una mano en la carta de abajo', colors: 'Los colores no son palos: un color = un palo, colores distintos = palos distintos. Tú eliges cuál.', away: n => n ? `faltan ${n}` : '¡completa!' },
};
let PICK = [], CARD_OPEN = null, STARTED = false, SAID = {};
const NOTE_TX = {
  en: { no: ns => `${ns} said no — there is no second Charleston.`, yes: 'Everyone agreed: second Charleston!', court: (p, n, m) => n ? `Courtesy pass: ${p} offered ${n}, you offered ${m} — you swapped ${Math.min(n, m)}.` : `Courtesy pass: ${p} declined — no swap.` },
  ru: { no: ns => `${ns}: «нет» — второго Чарльстона не будет.`, yes: 'Все согласились: второй Чарльстон!', court: (p, n, m) => n ? `Пас вежливости: ${p} предложила ${n}, вы — ${m}, обменялись ${Math.min(n, m)}.` : `Пас вежливости: ${p} отказалась — обмена нет.` },
  es: { no: ns => `${ns} dijo que no: no hay segundo Charleston.`, yes: '¡Todas de acuerdo: segundo Charleston!', court: (p, n, m) => n ? `Pase de cortesía: ${p} ofreció ${n}, tú ${m}; cambiaron ${Math.min(n, m)}.` : `Pase de cortesía: ${p} no quiso: sin cambio.` },
};
function notes(v) {
  const X = NOTE_TX[S.lang];
  if (v.vote_no && v.vote_no.length && !SAID.no) { SAID.no = 1; toast(X.no(v.vote_no.map(i => i === v.my_seat ? T().you : pname(i)).join(', ')), 5000); }
  if (!SAID.yes && v.phase === 'charleston' && v.round === 2) { SAID.yes = 1; toast(X.yes, 4000); }
  if (v.court_offers && !SAID.court && v.phase === 'play') { SAID.court = 1; const ac = (v.my_seat + 2) % 4; toast(X.court(pname(ac), v.court_offers[ac], v.court_offers[v.my_seat]), 6000); }
}
const CH_TX = {
  en: { intro: 'Look at your tiles and choose the hand you will build on the card below. Then start the Charleston — the tile swap before play: three passes of 3 tiles (right, across, left).', start: 'Start the Charleston', pickFirst: 'First choose a hand on the card.',
        title: (r, n) => `Charleston ${r} · pass ${n} of 3`, choose: d => `Choose 3 tiles to pass ${d}`, btn: { R: 'Pass right →', A: 'Pass across ↑', L: 'Pass left ←' } },
  ru: { intro: 'Посмотрите плитки и выберите на карточке ниже руку, которую будете собирать. Затем начните Чарльстон — обмен плитками перед игрой: три передачи по 3 плитки (вправо, напротив, влево).', start: 'Начать Чарльстон', pickFirst: 'Сначала выберите руку на карточке.',
        title: (r, n) => `Чарльстон ${r} · передача ${n} из 3`, choose: d => `Выберите 3 плитки и передайте ${d}`, btn: { R: 'Передать вправо →', A: 'Передать напротив ↑', L: 'Передать влево ←' } },
  es: { intro: 'Mira tus fichas y elige en la carta de abajo la mano que vas a formar. Luego empieza el Charleston: el intercambio de fichas antes de jugar, tres pases de 3 fichas (derecha, enfrente, izquierda).', start: 'Empezar el Charleston', pickFirst: 'Primero elige una mano en la carta.',
        title: (r, n) => `Charleston ${r} · pase ${n} de 3`, choose: d => `Elige 3 fichas para pasar ${d}`, btn: { R: 'Pasar a la derecha →', A: 'Pasar enfrente ↑', L: 'Pasar a la izquierda ←' } },
};
document.addEventListener('toggle', e => { if (e.target.classList && e.target.classList.contains('ccard')) CARD_OPEN = e.target.open; }, true);
const SM = () => window.SMAG && window.SMAG._t;
const lineOf = h => { const H = SM().HANDS[h]; return H.cl.map(([t, c]) => `<span style="color:${SM().COL[c]}">${esc(t)}</span>`).join(' '); };
const CALL_TX = {
  en: { conc: h => `Hand ${h} is concealed (C): nothing can be exposed with it.`, need: h => `Hand ${h} has no group of 3+ of this tile.`, any: 'No hand on the card can use this tile in an exposed group.', dead: h => `Hand ${h} can no longer be made: what you have exposed doesn't fit it. Open the card and pick a hand that fits your exposed groups.`, have: (h, n) => `No need to call: hand ${h} needs ${n} of this tile and you already hold ${n}. The group is complete — keep it on your rack.` },
  ru: { conc: h => `Рука ${h} закрытая (C): с ней ничего выкладывать нельзя.`, need: h => `В руке ${h} нет группы из 3+ таких плиток.`, any: 'Эту плитку нельзя выложить ни для одной руки карточки.', dead: h => `Рука ${h} уже не собирается: то, что вы выложили, в неё не входит. Откройте карту и выберите руку, которая подходит к вашим открытым группам.`, have: (h, n) => `Колл не нужен: в руке ${h} нужно ${n} такие плитки, а у вас их уже ${n}. Группа собрана — держите её на стойке.` },
  es: { conc: h => `La mano ${h} es cerrada (C): con ella no se expone nada.`, need: h => `La mano ${h} no tiene un grupo de 3+ de esta ficha.`, any: 'Ninguna mano de la carta puede exponer esta ficha.', dead: h => `La mano ${h} ya no se puede formar: lo que expusiste no encaja. Abre la carta y elige una mano que encaje con tus grupos expuestos.`, have: (h, n) => `No hace falta: la mano ${h} necesita ${n} de esta ficha y ya tienes ${n}. El grupo está completo, guárdalo en tu atril.` },
};
function callCheck(v) {
  if (!SM() || !v.claim) return { ok: true };
  const k = v.claim.tile, X = CALL_TX[S.lang], exp = v.exposures[v.my_seat];
  if (k === 'j' || exp.some(e => e.k === k)) return { ok: false, why: X.any };
  const nat = v.my_hand.filter(x => x === k).length, J = v.my_hand.filter(x => x === 'j').length;
  const fits = hs => SM().evalHand(v.my_hand.map(x => ({ k: x })), exp, hs).filter(x => !x.v.conc)
    .some(({ v: va }) => va.g.some(([kk, n]) => kk === k && n >= 3 && nat >= 1 && nat < n && nat + J >= n - 1));
  const sizes = hs => [...new Set(SM().evalHand(v.my_hand.map(x => ({ k: x })), exp, hs).filter(x => !x.v.conc).flatMap(({ v: va }) => va.g.filter(([kk, n]) => kk === k && n >= 3 && nat >= 1 && nat < n && nat + J >= n - 1).map(([, n]) => n)))].sort();
  const have = hs => SM().evalHand(v.my_hand.map(x => ({ k: x })), exp, hs).filter(x => !x.v.conc).find(({ v: va }) => va.g.some(([kk, n]) => kk === k && n >= 3 && nat >= n));
  if (PICK.length) {
    if (fits(PICK)) return { ok: true, sizes: sizes(PICK) };
    const hv = have(PICK); if (hv) { const n = hv.v.g.find(([kk]) => kk === k)[1]; return { ok: false, why: X.have(SM().HANDS[hv.v.h].id, n) }; }
    const names = PICK.map(h => SM().HANDS[h].id).join(', ');
    if (exp.length && !SM().evalHand(v.my_hand.map(x => ({ k: x })), exp, PICK).length) return { ok: false, why: X.dead(names) };
    return { ok: false, why: PICK.every(h => SM().HANDS[h].conc) ? X.conc(names) : X.need(names) };
  }
  return fits(null) ? { ok: true, sizes: sizes(null) } : { ok: false, why: X.any };
}
function cardBox(v) {
  if (!SM()) return '';
  const X = CARD_TX[S.lang], lg = S.lang, Hs = SM().HANDS, per = {};
  if (v.hint) SM().evalHand(v.my_hand.map(k => ({ k })), v.exposures[v.my_seat]).forEach(x => { if (per[x.v.h] === undefined) per[x.v.h] = x.a; });
  let lastC = '';
  const rows = Hs.map((H, h) => { const head = H.cat !== lastC ? `<div class="ccat">${esc((SM().CAT[H.cat] || {})[lg] || H.cat)}</div>` : ''; lastC = H.cat;
    return head + `<button class="crow ${PICK.includes(h) ? 'on' : ''}" data-gp="${h}" aria-pressed="${PICK.includes(h)}"><b>${esc(H.id)}</b><span class="cl"><span>${lineOf(h)}</span><small>${esc((H.d || {})[lg] || '')}</small></span><span class="cv">${H.conc ? 'C' : 'X'} · ${H.val}${per[h] !== undefined ? `<small>${X.away(per[h])}</small>` : ''}</span></button>`; }).join('');
  const open = CARD_OPEN ?? (['charleston', 'vote', 'court'].includes(v.phase) || !PICK.length);
  return `<details class="card ccard" ${open ? 'open' : ''}><summary>${X.h}${PICK.length ? ` — ${X.yours}: ${PICK.map(h => Hs[h].id).join(', ')}` : ''}</summary><p class="muted" style="margin:6px 0">${X.pick}</p>${rows}<p class="muted" style="font-size:13px">${X.colors}</p></details>`;
}
const backs = n => '<i></i>'.repeat(Math.max(0, n));
function oppBox(seat, cls) {
  const v = S.view; const on = v.phase === 'play' && v.turn === seat && v.stage !== 'claim';
  const exps = v.exposures[seat].map(e => `<span class="grp">${e.t.map(k => tileImg(k, 'xs')).join('')}</span>`).join('');
  return `<div class="gopp ${cls}"><button class="gpill ${on ? 'on' : ''}" data-oz="${seat}" aria-label="${esc(T().oppT(pname(seat)))}"><b>${esc(pname(seat))}</b><small>${T().seatN[seat]} · ${v.hand_counts[seat]}</small><div class="gback">${backs(Math.min(14, v.hand_counts[seat]))}</div></button>${exps ? `<div class="gexp">${exps}</div>` : ''}</div>`;
}
let OZ = null; // seat whose table panel is open
function looksOf(v, seat) {
  const X = SM(); const ex = v.exposures[seat] || []; if (!X || !ex.length) return [];
  const ok = X.VARS.filter(va => !va.conc && ex.every(e => va.g.some(([k, n]) => k === e.k && n === e.t.length && n >= 3)));
  return [...new Set(ok.map(va => va.h))].map(h => X.HANDS[h].id);
}
function xchOpts(v) { const xo = []; v.exposures.forEach((es, o) => es.forEach((e, gi) => { if (e.t.includes('j') && v.my_hand.includes(e.k)) xo.push({ o, gi, k: e.k }); })); return xo; }
function ozBox(v) {
  if (OZ === null || v.phase === 'over') return ''; const t = T(), seat = OZ, me = v.my_seat;
  const myTurn = v.phase === 'play' && v.turn === me && v.stage === 'discard';
  const lk = seat !== me ? looksOf(v, seat) : [];
  const ex = (v.exposures[seat] || []).map((e, gi) => `<div class="ozg">${e.t.map(k => tileImg(k, 'sm')).join('')}${myTurn && e.t.includes('j') && v.my_hand.includes(e.k) ? `<button class="btn ozx" data-x="${seat},${gi}">🃏 ${esc(t.xchB(tname(e.k)))}</button>` : ''}</div>`).join('');
  const anyJ = (v.exposures[seat] || []).some(e => e.t.includes('j'));
  const ds = v.discards.filter(d => d.from === seat).map(d => `<span class="${d.taken ? 'tk' : ''}">${tileImg(d.k, 'xs')}</span>`).join('');
  return `<div class="ozov" data-ozc="1"><div class="ozb" role="dialog" aria-modal="true"><div class="ozh"><h3>${esc(t.oppT(pname(seat) + ' · ' + t.seatN[seat]))}</h3><button class="btn" data-a="ozX">${t.closeB}</button></div>
    <p class="muted">${seat !== me ? esc(t.rackN(v.hand_counts[seat])) : ''}${lk.length && lk.length <= 3 ? (seat !== me ? ' · ' : '') + esc(t.looksL(lk.join(', '))) : ''}</p>
    <h4>${t.expT}</h4>${ex || `<p class="muted">${t.noneT}</p>`}${anyJ ? `<p class="muted" style="font-size:13px">${t.xchNo}</p>` : ''}
    <h4>${t.discT}</h4><div class="ozd">${ds || '—'}</div></div></div>`;
}
function coachBox(v) {
  const h = v.hint; if (!h || v.phase === 'over') return '';
  const have = {}; v.my_hand.forEach(k => have[k] = (have[k] || 0) + 1); v.exposures[v.my_seat].forEach(e => e.t.forEach(k => have[k] = (have[k] || 0) + 1));
  const rows = h.hands.map(x => { const left = { ...have }; let J = left.j || 0;
    const grp = x.g.map(([k, n]) => `<span class="grp">${Array.from({ length: n }, () => { if (left[k] > 0) { left[k]--; return tileImg(k, 'xs'); } if (n >= 3 && J > 0) { J--; return tileImg('j', 'xs'); } return `<span class="miss">${tileImg(k, 'xs')}</span>`; }).join('')}</span>`).join('');
    return `<div class="tgt"><b>${esc(x.id)}</b>${grp}<small>${C().away(x.away)} · ${x.val}</small></div>`; }).join('');
  let tip = '';
  if (v.phase === 'play' && v.stage === 'claim' && h.canMJ) tip = C().canMJ; else if (v.phase === 'play' && v.stage === 'claim' && h.canCall) tip = C().canCall;
  else if (h.suggest.length === 1) tip = C().sugD; else if (h.suggest.length === 3) tip = C().sugP;
  return `<div class="coach"><h3>💡 ${C().coach}</h3><div class="lbl">${C().near}</div>${rows}${tip ? `<p class="muted" style="margin:4px 0 0">${tip}</p>` : ''}</div>`;
}
let lastHand = [], newIdx = -1, ORDER = null; // ORDER = the player's own arrangement of tile keys
function arrange(hand) {
  if (!ORDER) ORDER = hand.slice().sort((a, b) => ORD(a) - ORD(b));
  const left = {}; hand.forEach(k => left[k] = (left[k] || 0) + 1);
  const keep = []; ORDER.forEach(k => { if (left[k] > 0) { left[k]--; keep.push(k); } });
  hand.forEach(k => { if (left[k] > 0) { left[k]--; keep.push(k); } }); // new tiles go to the end
  ORDER = keep;
  const used = new Set();
  return keep.map(k => { const i = hand.findIndex((h, j) => h === k && !used.has(j)); used.add(i); return { k, i }; });
}
function renderGame() {
  const v = S.view, t = T(); if (!v) { $app.innerHTML = `<div class="wrap">${header()}<p class="muted">…</p></div>`; return; }
  const me = v.my_seat, rel = d => (me + d) % 4;
  const waitingMe = v.waiting_for.includes(me), h = v.hint || {};
  // which tile just arrived (draw or pass)
  if (v.my_hand.join() !== lastHand.join()) { const cnt = {}; lastHand.forEach(k => cnt[k] = (cnt[k] || 0) + 1); newIdx = -1;
    if (lastHand.length && v.my_hand.length === lastHand.length + 1) v.my_hand.forEach((k, i) => { if (cnt[k] > 0) cnt[k]--; else newIdx = i; });
    lastHand = v.my_hand.slice(); }
  const hand = arrange(v.my_hand);
  const sugLeft = {}; (h.suggest || []).forEach(k => sugLeft[k] = (sugLeft[k] || 0) + 1);
  const isSug = k => { if (sugLeft[k] > 0) { sugLeft[k]--; return true; } return false; };
  const last = v.discards[v.discards.length - 1];
  const pile = v.discards.slice(-25, -1).map(d => tileImg(d.k, 'xs')).join('');
  let status = '', actions = '', selMax = 0, noJ = false;
  if (v.phase === 'charleston') {
    const X = CH_TX[S.lang];
    if (v.round > 1 || v.step > 0) STARTED = true;
    if (!STARTED && waitingMe) {
      status = X.intro;
      actions = `<button class="btn" data-a="startCh" ${PICK.length ? '' : 'disabled'}>${X.start}</button>` + (PICK.length ? '' : `<p class="gmsg" style="flex-basis:100%;margin:4px 0 0;font-size:13px">${X.pickFirst}</p>`);
    } else {
      status = `<b>${X.title(v.round, v.step + 1)}</b><br>` + (waitingMe ? X.choose(t.dir[v.dir]) : t.waitOthers);
      if (waitingMe) { selMax = 3; noJ = true; actions = `<button class="btn" data-a="pass" ${S.sel.length === 3 ? '' : 'disabled'}>${X.btn[v.dir] || t.passBtn}</button>`; }
    }
  }
  else if (v.phase === 'vote') { status = waitingMe ? t.voteQ : t.waitOthers; if (waitingMe) actions = `<button class="btn" data-a="voteY">${t.yes}</button><button class="ghost" data-a="voteN">${t.no}</button>`; }
  else if (v.phase === 'court') { status = waitingMe ? t.courtQ : t.waitOthers; if (waitingMe) { selMax = 3; noJ = true; actions = `<button class="btn" data-a="court">${t.offer(S.sel.length)}</button>`; } }
  else if (v.phase === 'play') {
    if (v.stage === 'claim' && v.claim) {
      const ms = v.claim.deadline ? Math.max(0, v.claim.deadline - Date.now()) : 0;
      if (waitingMe) {
        const cc = callCheck(v);
        status = t.claimQ(esc(pname(v.claim.from)), esc(tname(v.claim.tile))) + (cc.why ? `<br><small style="opacity:.85">${cc.why}</small>` : '');
        const tot = v.turn_ms || ms;
        actions = `<button class="btn mj ${h.canMJ ? 'pulse' : ''}" data-a="cMJ">${t.mj}</button>${cc.ok && cc.sizes && cc.sizes.length > 1 ? cc.sizes.map(n => `<button class="pinkb" data-a="cCall" data-n="${n}">${t.call} · ${n}${n - 1 - v.my_hand.filter(x => x === v.claim.tile).length > 0 ? ` (${n - 1 - v.my_hand.filter(x => x === v.claim.tile).length} 🃏)` : ''}</button>`).join('') : `<button class="pinkb ${cc.ok && h.canCall ? 'pulse' : ''}" data-a="cCall" ${cc.ok ? '' : 'disabled'}>${t.call}</button>`}<button class="btn" data-a="cPass">${t.passC}</button><button class="ghost" data-a="xchI">${t.xchBtn}</button>` +
          (ms ? `<div class="gtimer"><i style="animation-duration:${tot}ms;animation-delay:-${Math.max(0, tot - ms)}ms"></i></div>` : ''); }
      else status = t.waitOthers;
    } else if (v.turn === me && v.stage === 'draw') { status = t.yourTurnDraw; actions = `<button class="btn" data-a="draw">${t.draw}</button>`; }
    else if (v.turn === me && v.stage === 'discard') {
      status = t.yourTurnDisc; selMax = 1;
      const xo = xchOpts(v);
      actions = `<button class="btn" data-a="disc" ${S.sel.length === 1 ? '' : 'disabled'}>${t.discard}</button><button class="btn mj ${h.canMJ ? 'pulse' : ''}" data-a="mj">${t.mj}</button>` +
        (xo.length ? xo.map(x => `<button class="ghost" data-x="${x.o},${x.gi}">🃏 ${esc(t.xchOpt(pname(x.o), tname(x.k)))}</button>`).join('') : `<button class="ghost" data-a="xchI">${t.xchBtn}</button>`);
    } else status = t.turnOf(esc(pname(v.turn)));
  } else if (v.phase === 'over') {
    const r = v.result || {}; const H = r.hand || '';
    status = r.draw ? t.wallGame : r.w === me ? t.youWon(H) : t.won(esc(pname(r.w)), H);
    if (r.jokerless) status += ` (${t.jokerless})`;
  }
  S.selMax = selMax; S.noJ = noJ;
  const myExp = v.exposures[me].map(e => `<span class="grp">${e.t.map(k => tileImg(k, 'sm')).join('')}</span>`).join('');
  const myOn = v.phase === 'play' && v.turn === me && v.stage === 'discard';
  const over = v.phase === 'over' ? `<div class="card col"><b class="serif" style="font-size:26px">${t.over}</b>
    ${v.result?.pay ? `<div class="lbl">${t.pays}</div>${v.result.pay.map((p, i) => `<div class="row"><span style="flex:1">${esc(pname(i))}</span><b style="color:${p >= 0 ? 'var(--sage)' : 'var(--bad)'}">${p > 0 ? '+' : ''}${p}</b></div>`).join('')}` : ''}
    ${v.revealed ? `<div class="lbl">${t.hands}</div>${v.revealed.map((hh, i) => `<div><div class="muted">${esc(pname(i))}</div><div class="row" style="gap:2px;flex-wrap:wrap">${hh.slice().sort((a, b) => ORD(a) - ORD(b)).map(k => tileImg(k, 'xs')).join('')}</div></div>`).join('')}` : ''}
    <button class="btn" id="toHall">${t.again}</button></div>` : '';
  const wb = v.wall_count;
  $app.innerHTML = `<div class="wrap col" style="gap:10px;padding-bottom:24px">${header(v.phase !== 'over' ? `<label class="gtime">${t.time} <select id="gtm">${[6, 12, 20, 0].map(n => `<option value="${n}" ${(v.turn_ms || 0) === n * 1000 ? 'selected' : ''}>${n ? t.secs(n) : ({ en: 'no limit', es: 'sin límite', ru: 'без лимита' })[S.lang]}</option>`).join('')}</select></label><button class="ghost" id="leaveG" style="min-height:36px;font-size:13px;padding:0 12px">${{en:'Leave game',es:'Salir',ru:'Выйти из партии'}[S.lang]}</button>` : '')}
    <div class="gtab3"><div class="gfloor"><div class="gwt">${backs(Math.min(16, Math.ceil(wb / 8)))}</div><div class="gwl">${backs(Math.min(9, Math.ceil(wb / 14)))}</div><div class="gwr">${backs(Math.min(9, Math.ceil(wb / 14)))}</div></div>
      ${oppBox(rel(2), 'go2')}${oppBox(rel(3), 'go3')}${oppBox(rel(1), 'go1')}
      <div class="gcen">${last ? `<div class="glast">${tileImg(last.k)}<small>${esc(pname(last.from))}</small></div>` : ''}<div class="gpile">${pile}</div><div class="gw">${t.wall(wb)}</div></div></div>
    <div class="gme ${myOn ? 'on' : ''}"><div class="gmetop"><span class="gmine">${PICK.length && SM() ? PICK.map(h => `<b>${esc(SM().HANDS[h].id)}</b> ${lineOf(h)}`).join(' · ') : `${C().you} · ${t.seatN[me]}`}</span><button class="gsort" id="sort">${C().sort}</button></div>
      ${myExp ? `<div class="gexp" style="margin-bottom:8px">${myExp}</div>` : ''}
      <div class="grack">${hand.map(x => `<button class="${S.sel.includes(x.i) ? 'sel' : ''} ${x.i === newIdx ? 'nw' : ''} ${isSug(x.k) && selMax ? 'sug' : ''}" data-i="${x.i}" data-k="${esc(x.k)}" aria-label="${esc(tname(x.k))}" aria-pressed="${S.sel.includes(x.i)}">${tileImg(x.k)}</button>`).join('')}</div>
      <p class="gmsg" role="status" aria-live="polite">${status}</p><div class="gact">${actions}</div></div>
    ${v.phase !== 'over' ? cardBox(v) : ''}${coachBox(v)}${over}</div>${ozBox(v)}`;
}

// ---------- events ----------
document.addEventListener('click', e => {
  if (e.target.dataset && e.target.dataset.ozc) { OZ = null; return render(); }
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.oz !== undefined) { OZ = +b.dataset.oz; return render(); }
  if (b.dataset.lang) { S.lang = b.dataset.lang; try { localStorage.setItem('sura_lang', S.lang); } catch (x) {} document.documentElement.lang = S.lang; return render(); }
  if (b.dataset.f) { S.filter = b.dataset.f; return render(); }
  if (b.dataset.mode) { S.mode = b.dataset.mode; return render(); }
  if (b.dataset.turn !== undefined) { S.turn = +b.dataset.turn; return render(); }
  if (b.dataset.sit) return sitAt(b.dataset.sit);
  if (b.id === 'delAsk') { S.delAsk = true; return render(); }
  if (b.id === 'delNo') { S.delAsk = false; return render(); }
  if (b.id === 'delYes') return deleteAccount();
  if (b.id === 'quick') return quickGame();
  if (b.id === 'mk') return createPrivate();
  if (b.id === 'toHall') return goHall();
  if (b.id === 'leaveG') {
    if (!confirm({en:'Leave this game? With bots only, the game ends.',es:'¿Salir de la partida? Si solo hay bots, la partida termina.',ru:'Выйти из партии? Если за столом только боты, партия закончится.'}[S.lang])) return;
    const gid = S.gameId; try { localStorage.setItem('sura_left_' + gid, '1'); } catch (x) {}
    sb.rpc('leave_game', { p_game: gid }).then(() => {}, () => {}); return goHall();
  }
  if (b.id === 'go') return startGame();
  if (b.id === 'lv') return leaveTable();
  if (b.dataset.gp !== undefined) { const h = +b.dataset.gp; PICK = PICK.includes(h) ? PICK.filter(x => x !== h) : [...PICK, h].slice(-2); try { localStorage.setItem('sura_pick_' + S.gameId, JSON.stringify(PICK)); } catch (x) {} return render(); }
  if (b.id === 'sort') { ORDER = (S.view?.my_hand || []).slice().sort((a, c) => ORD(a) - ORD(c)); return render(); }
  if (b.id === 'cp') { navigator.clipboard?.writeText(link()).then(() => toast(T().copied), () => {}); return; }
  if (b.dataset.i !== undefined && S.screen === 'game') {
    if (Date.now() - SUPP < 350) return; // that was a drag, not a tap
    const i = +b.dataset.i, v = S.view; if (!S.selMax) return;
    if (S.noJ && v.my_hand[i] === 'j') return toast(T().err.no_jokers_in_charleston);
    if (S.sel.includes(i)) S.sel = S.sel.filter(x => x !== i); else if (S.selMax === 1) S.sel = [i]; else if (S.sel.length < S.selMax) S.sel.push(i);
    return render();
  }
  if (b.dataset.x) { const [o, g] = b.dataset.x.split(',').map(Number); OZ = null; return act({ action: 'exchange', owner: o, group: g }); }
  const a = b.dataset.a; if (!a) return; const v = S.view, tiles = () => S.sel.map(i => v.my_hand[i]);
  if (a === 'ozX') { OZ = null; return render(); }
  if (a === 'xchI') { const t = T(); return toast(v.phase === 'play' && v.turn === v.my_seat && v.stage === 'discard' ? t.xchNone : t.xchNo, 6500); }
  if (a === 'startCh') { STARTED = true; CARD_OPEN = false; return render(); }
  if (a === 'pass') return act({ action: 'pass', tiles: tiles() });
  if (a === 'voteY') return act({ action: 'vote', yes: true });
  if (a === 'voteN') return act({ action: 'vote', yes: false });
  if (a === 'court') return act({ action: 'courtesy', tiles: tiles() });
  if (a === 'draw') return act({ action: 'draw' });
  if (a === 'disc') return act({ action: 'discard', tile: tiles()[0] });
  if (a === 'mj') return act({ action: 'mahjong' });
  if (a === 'cMJ') return act({ action: 'claim', type: 'mj' });
  if (a === 'cCall') return act({ action: 'claim', type: 'call', hands: PICK, ...(b.dataset.n ? { n: +b.dataset.n } : {}) });
  if (a === 'cPass') return act({ action: 'claim', type: 'pass' });
});
// drag tiles on your rack to arrange them (like the main game)
let DRAG = null, SUPP = 0;
const dragDown = e => {
  const b = e.target.closest('.grack button[data-k]'); if (!b || S.screen !== 'game') return;
  DRAG = { b, x: e.clientX, y: e.clientY, on: false };
};
const dragMove = e => {
  if (!DRAG) return; const b = DRAG.b;
  if (!DRAG.on) {
    if (Math.hypot(e.clientX - DRAG.x, e.clientY - DRAG.y) < 8) return;
    DRAG.on = true; const r = b.getBoundingClientRect(); const c = b.cloneNode(true);
    c.className = 'gclone'; c.style.width = r.width + 'px'; document.body.appendChild(c);
    DRAG.c = c; DRAG.w = r.width; DRAG.h = r.height; b.classList.add('ph');
  }
  e.preventDefault();
  DRAG.c.style.left = (e.clientX - DRAG.w / 2) + 'px'; DRAG.c.style.top = (e.clientY - DRAG.h / 2) + 'px';
  const el = document.elementFromPoint(e.clientX, e.clientY)?.closest('.grack button[data-k]');
  if (el && el !== b) { const r = el.getBoundingClientRect(); el.parentNode.insertBefore(b, e.clientX < r.left + r.width / 2 ? el : el.nextSibling); }
};
const endDrag = () => {
  if (!DRAG) return; const d = DRAG; DRAG = null; if (!d.on) return;
  d.c.remove(); d.b.classList.remove('ph');
  ORDER = [...document.querySelectorAll('.grack button[data-k]')].map(x => x.dataset.k);
  SUPP = Date.now();
  if (d.pendView) setView(d.pendView); else render();
};
// mouse/pen use pointer events; fingers use touch events (iPhone Safari can cancel pointer drags and scroll instead)
const isTouch = e => e.pointerType === 'touch';
document.addEventListener('pointerdown', e => { if (!isTouch(e)) dragDown(e); });
window.addEventListener('pointermove', e => { if (!isTouch(e)) dragMove(e); }, { passive: false });
window.addEventListener('pointerup', e => { if (!isTouch(e)) endDrag(); });
window.addEventListener('pointercancel', e => { if (!isTouch(e)) endDrag(); });
document.addEventListener('touchstart', e => { if (e.touches.length === 1) { const t = e.touches[0]; dragDown({ target: e.target, clientX: t.clientX, clientY: t.clientY }); } }, { passive: true });
window.addEventListener('touchmove', e => { if (!DRAG) return; e.preventDefault(); const t = e.touches[0]; dragMove({ clientX: t.clientX, clientY: t.clientY, preventDefault() {} }); }, { passive: false });
window.addEventListener('touchend', endDrag); window.addEventListener('touchcancel', endDrag);
document.addEventListener('change', e => {
  if (e.target.id === 'gtm') { const n = +e.target.value; S.turn = n; try { localStorage.setItem('sura_turn', String(n)); } catch (x) {} act({ action: 'time', seconds: n }); }
});
document.addEventListener('submit', e => {
  e.preventDefault();
  if (e.target.id === 'nameF') signIn(document.getElementById('nm').value);
  if (e.target.id === 'codeF') joinByCode(document.getElementById('cd').value);
});
// claim countdown display
document.documentElement.lang = S.lang;
// during testing: if the site has a newer version than this page, reload it (phones keep old pages for a while)
const APP_VERSION = '20261229a';
fetch('version.json?ts=' + Date.now(), { cache: 'no-store' }).then(r => r.json()).then(j => {
  if (j && j.v && j.v !== APP_VERSION && S.screen !== 'game') { const q = new URLSearchParams(location.search); q.set('v', j.v); location.replace('online.html?' + q.toString() + location.hash); }
}).catch(() => {});
if (location.hash === '#test') window.__sura = { S, goGame, goRoom, render };
boot();
}
