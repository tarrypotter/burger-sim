'use strict';
/* 오늘도 버거집 4: 내 버거 연구소, 러시 타임, 단골 수첩, 가게 꾸미기, 기록과 업적, 자리 비운 사이 장사, 도장 쿠폰.
   index.html의 게임 코드 위에 얹는다. 저장은 같은 state 안에 새 칸만 더한다. */

/* ---------- 저장 칸 ---------- */
(() => {
  const o = (k, v) => { if (!state[k] || typeof state[k] !== 'object') state[k] = v; };
  o('lab', { list: [], n: 0 }); if (!Array.isArray(state.lab.list)) state.lab.list = [];
  o('reg', {}); o('deco', {}); o('own', {}); o('ach', {}); o('dexm', {}); o('soldAll', {});
  o('rush', { best: 0, combo: 0, plays: 0, served: 0 });
  o('stamp', { n: 0, coupon: 0, used: 0 });
  if (typeof state.shop !== 'string') state.shop = '';
})();
const plusState = () => ({ lab: { list: [], n: 0 }, reg: {}, deco: {}, own: {}, ach: {}, dexm: {}, soldAll: {}, rush: { best: 0, combo: 0, plays: 0, served: 0 }, stamp: { n: 0, coupon: 0, used: 0 }, shop: '' });
const freshState0 = freshState;
freshState = () => Object.assign(freshState0(), plusState());
const shopName = () => (state.shop || '').trim() || '오늘도 버거집';

/* ---------- 그림 ---------- */
const INK = '#2A2420';
const svg = (body, cls = 'food', vb = 48) => `<svg class="${cls}" viewBox="0 0 ${vb} ${vb}" aria-hidden="true">${body}</svg>`;
const st = `stroke="${INK}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"`;
const cupSvg = (body, band, opt = {}) => svg(`${opt.straw === false ? '' : `<path d="M27 11l3-8 6 1" fill="none" ${st}/>`}<path d="M12 15h24l-3 28a2 2 0 01-2 2H17a2 2 0 01-2-2z" fill="${body}" ${st}/>${band ? `<path d="M13.400 25h21.200l-1.100 10H14.500z" fill="${band}"/>` : ''}${opt.ice ? `<path d="M18 21h5v5h-5zM26 24h5v5h-5z" fill="#fff" opacity=".65"/>` : ''}${opt.cream ? `<path d="M12 15c0-4 4-4 5-7 1-3 6-4 8-1 4-1 6 2 6 4 3 0 5 2 5 4z" fill="${opt.cream}" ${st}/>` : `<path d="M10 11h28v5H10z" fill="#fff" ${st}/>`}${opt.top || ''}`);
const friesSvg = (c, box = '#D93A2B', curl) => svg(`${curl ? `<path d="M13 20c-3-6 5-8 4-13M22 20c-4-6 5-9 2-15M29 20c-2-7 6-7 4-14M36 20c-1-5 4-6 2-11" fill="none" stroke="${INK}" stroke-width="6.500" stroke-linecap="round"/><path d="M13 20c-3-6 5-8 4-13M22 20c-4-6 5-9 2-15M29 20c-2-7 6-7 4-14M36 20c-1-5 4-6 2-11" fill="none" stroke="${c}" stroke-width="3" stroke-linecap="round"/>` : `<path d="M11 22l-1-13h5l1 13M17 22V5h5v17M23 22l1-15h5l-1 15M30 22l3-13 5 1-3 12" fill="${c}" ${st}/>`}<path d="M9 20c5 4 25 4 30 0l-3 23a2 2 0 01-2 2H14a2 2 0 01-2-2z" fill="${box}" ${st}/><path d="M18 30c4 3 8 3 12 0" fill="none" stroke="#fff" stroke-width="2.600" stroke-linecap="round"/>`);
const FOOD = {
  fries: friesSvg('#F7C948'), s_curly_fries: friesSvg('#EFA13B', '#3F7D45', 1), s_truffle_fries: friesSvg('#E9B949', '#2A2420'),
  cola: cupSvg('#D93A2B', '#fff'), zero_cola: cupSvg('#3A3532', '#D93A2B'), cider: cupSvg('#3F9D5A', '#fff'),
  americano: cupSvg('#7A4A2B', '', { ice: 1 }), orange_juice: cupSvg('#F59A2E', '', { ice: 1 }), shake: cupSvg('#FFF3DC', '#E7A955', { cream: '#fff' }),
  s_strawberry_shake: cupSvg('#F7A8B8', '#fff', { cream: '#FFE3EA', top: '<circle cx="24" cy="6" r="3.400" fill="#D93A2B"/>' }), s_grapefruit_ade: cupSvg('#F0705A', '', { ice: 1 }),
  s_apple_cinnamon: cupSvg('#D9A441', '', { ice: 1 }), s_blue_lemonade: cupSvg('#4FA8DC', '', { ice: 1 }), s_caramel_latte: cupSvg('#D3A06B', '#fff', { straw: false }), s_cookie_shake: cupSvg('#8A5E42', '#fff', { cream: '#EADBC8' }),
  nugget: svg(`<path d="M7 21c1-7 9-9 14-6s4 11-2 13S6 28 7 21z" fill="#E0A04A" ${st}/><path d="M25 15c4-6 13-4 16 2s-3 12-9 10-10-7-7-12z" fill="#EDB25C" ${st}/><path d="M15 32c4-6 15-6 19 0s-3 11-9 11-14-5-10-11z" fill="#D8933B" ${st}/>`),
  s_bomb_nugget: svg(`<path d="M6 26h36l-4 17H10z" fill="#D93A2B" ${st}/><circle cx="15" cy="21" r="7" fill="#E0A04A" ${st}/><circle cx="33" cy="21" r="7" fill="#D8933B" ${st}/><circle cx="24" cy="14" r="7.500" fill="#EDB25C" ${st}/>`),
  cheese_stick: svg(`<rect x="7" y="9" width="34" height="9" rx="4.500" fill="#E9A845" ${st}/><path d="M9 25h24c4 0 5 9 0 9H9c-4 0-4-9 0-9z" fill="#E9A845" ${st}/><path d="M33 25c5-1 4 5 8 7 2 1 1 4-2 3-3-1-5 0-6-1z" fill="#FFE07A" ${st}/>`),
  s_sweet_cheeseball: svg(`<circle cx="17" cy="30" r="10" fill="#E08E3A" ${st}/><circle cx="33" cy="28" r="9.500" fill="#EDA44D" ${st}/><circle cx="24" cy="16" r="9.500" fill="#F2B45F" ${st}/><path d="M20 14c2-3 5-3 7-1" fill="none" stroke="#fff" stroke-width="2.400" stroke-linecap="round"/>`),
  hashbrown: svg(`<ellipse cx="24" cy="26" rx="18" ry="12" fill="#DB9A3E" ${st}/><path d="M13 23l5 2M22 20l6 1M31 25l5 2M17 31l6 1M28 32l5-1" ${st} fill="none" opacity=".45"/>`),
  onion_ring: svg(`<circle cx="18" cy="27" r="12" fill="#E3A24A" ${st}/><circle cx="18" cy="27" r="5" fill="#FFF6E0" ${st}/><circle cx="32" cy="19" r="10.500" fill="#EDB25C" ${st}/><circle cx="32" cy="19" r="4.200" fill="#FFF6E0" ${st}/>`),
  coleslaw: svg(`<path d="M10 23c0-8 7-12 14-12s14 4 14 12z" fill="#F3E7B8" ${st}/><path d="M16 20l4-4M24 21l3-6M30 20l3-2" stroke="#F08A3C" stroke-width="2.600" stroke-linecap="round"/><path d="M19 21l2-2M28 19l2-3" stroke="#6DB04A" stroke-width="2.600" stroke-linecap="round"/><path d="M7 23h34c0 11-7 18-17 18S7 34 7 23z" fill="#fff" ${st}/>`),
  s_corn_soup: svg(`<ellipse cx="24" cy="21" rx="16" ry="5" fill="#F7D154" ${st}/><path d="M8 21c0 12 6 20 16 20s16-8 16-20" fill="#fff" ${st}/><path d="M18 12c-2-3 2-4 0-7M27 12c-2-3 2-4 0-7" fill="none" ${st} opacity=".5"/>`),
  s_apple_pie: svg(`<path d="M5 34L38 14c5 3 6 9 5 16L8 40z" fill="#E7A955" ${st}/><path d="M5 34l36-9" fill="none" ${st}/><path d="M15 31l3 5M24 28l3 6M33 26l3 5" fill="none" ${st}/>`)
};
FOOD.s_onion_platter = FOOD.onion_ring;
const setPic = s => `<span class="pic-duo">${stackHTML((MENU[s.burger] || MENU.classic).recipe, 'tiny')}${FOOD[s.side] || ''}${FOOD[s.drink] || ''}</span>`;
function tilePic(it) {
  if (it.kind === 'set') return setPic(setFor(it.id));
  if (it.kind === 'burger') return stackHTML((MENU[it.id] || MENU.classic).recipe, 'tile-stack');
  return FOOD[it.id] || FOOD.cola;
}

/* 선 아이콘: 화면에 뜨는 그림 글자를 같은 굵기의 선 그림으로 바꾼다 */
const LINE = {
  box: 'M4 8l8-4 8 4v9l-8 4-8-4zM4 8l8 4 8-4M12 12v9', shop: 'M4 9l1.500-5h13L20 9M4 9a2.600 2.600 0 005.300 0 2.600 2.600 0 005.300 0A2.600 2.600 0 0020 9M5.500 11.500V20h13v-8.500M10 20v-5h4v5', bag: 'M6 8h12l1 12H5zM9 8V6.500a3 3 0 016 0V8',
  car: 'M4 16v-3.500L6 7.500h12l2 5V16zM4 12.500h16M7 16v2.500M17 16v2.500M7.500 14.300h.010M16.500 14.300h.010', spark: 'M12 3l1.800 6.200L20 11l-6.200 1.800L12 19l-1.800-6.200L4 11l6.200-1.800z', bolt: 'M13 3L5 13.500h6L10 21l8-10.500h-6z',
  flame: 'M12 3c1 3.500 5 5.500 5 10a5 5 0 01-10 0c0-2 1-3.400 2.200-4.600.3 1.600 1 2.300 1.800 2.600C10.600 8.200 10.800 5.500 12 3z', bill: 'M6 3h12v18l-2-1.500-2 1.500-2-1.500-2 1.500-2-1.500L6 21zM9 8h6M9 12h6M9 16h3', cook: 'M7 13a4 4 0 01.5-7.800A4.500 4.500 0 0112 3a4.500 4.500 0 014.500 2.200A4 4 0 0117 13v7H7zM7 16.500h10',
  truck: 'M3 6h11v10H3zM14 10h4l3 3v3h-7zM7 19a1.800 1.800 0 100-3.600A1.800 1.800 0 007 19zM17 19a1.800 1.800 0 100-3.600 1.800 1.800 0 000 3.600z', warn: 'M12 4l9 16H3zM12 10v4M12 17h.010', basket: 'M4 10h16l-2 10H6zM8 10l3-6M16 10l-3-6M9 13.500v3M12 13.500v3M15 13.500v3',
  person: 'M12 11.500a3.800 3.800 0 100-7.600 3.800 3.800 0 000 7.600zM5 20.500c0-3.800 3-6 7-6s7 2.200 7 6', users: 'M9 11a3.200 3.200 0 100-6.400A3.200 3.200 0 009 11zM3 19c0-3.300 2.700-5.500 6-5.500s6 2.200 6 5.500M16 5a3 3 0 010 5.600M17.500 14c2.100.7 3.500 2.500 3.500 5',
  target: 'M12 3.500a8.500 8.500 0 100 17 8.500 8.500 0 000-17zM12 7.500a4.500 4.500 0 100 9 4.500 4.500 0 000-9zM12 12h.010', pan: 'M9.500 7a6 6 0 100 12 6 6 0 000-12zM14.500 10L21 5M9.500 13h.010', tower: 'M6 21V4h12v17M4 21h16M9.500 8h1M13.500 8h1M9.500 12h1M13.500 12h1M10.500 21v-4h3v4',
  bell: 'M5 17h14a7 7 0 00-14 0zM4 20h16M12 10V7.500M10.500 7.500h3', star: 'M12 4l2.400 5 5.600.7-4.100 3.800 1.100 5.500-5-2.800-5 2.800 1.100-5.500L4 9.700 9.600 9z', crown: 'M4 18h16M4 15l-1-8 5 3.500L12 5l4 5.500L21 7l-1 8z', pad: 'M7 8h10a5 5 0 010 10c-2 0-2.500-2-5-2s-3 2-5 2A5 5 0 017 8zM8 11v3M6.500 12.500h3M15.500 12h.010M17.500 13.500h.010',
  check: 'M4.500 12.500l5 5 10-11', gift: 'M4 9h16v4H4zM5.500 13v7h13v-7M12 9v11M12 9C9 9 7.500 7.500 8.500 5.500S12 6 12 9zM12 9c3 0 4.500-1.500 3.500-3.500S12 6 12 9z', broom: 'M19 4l-7 8M8 11l5 5-3 4.500L3.500 14zM6 17l2-2', list: 'M8 6h12M8 12h12M8 18h12M4 6h.010M4 12h.010M4 18h.010',
  snow: 'M12 3v18M4.200 7.500l15.600 9M4.200 16.500l15.600-9M9.500 4.500L12 7l2.500-2.500M9.500 19.500L12 17l2.500 2.500', tool: 'M14.500 6.500a4 4 0 015-3l-2.500 3 .5 2 2 .5 3-2.500a4 4 0 01-5.500 4L8 20.500 4.500 17l9.500-9.500', cup: 'M8 21h8M12 16v5M7 4h10v5a5 5 0 01-10 0zM17 5h3v2a3 3 0 01-3 3M7 5H4v2a3 3 0 003 3',
  eye: 'M3 12c3-5 6-7 9-7s6 2 9 7c-3 5-6 7-9 7s-6-2-9-7zM12 15a3 3 0 100-6 3 3 0 000 6z', dish: 'M12 5a7.500 7.500 0 100 15 7.500 7.500 0 000-15zM12 9a3.500 3.500 0 100 7 3.500 3.500 0 000-7z', up: 'M12 20V5M5.500 11.500L12 5l6.500 6.500', city: 'M3 21h18M5 21V9h5v12M10 21V4h5v17M15 21v-9h4v9M12.500 8h.010M12.500 12h.010M7.500 13h.010',
  chart: 'M4 4v16h16M8 16v-4M12 16V8M16 16v-6', door: 'M6 21V3.500h12V21M4 21h16M14.500 12.500h.010', wallet: 'M4 7h14a2 2 0 012 2v9a2 2 0 01-2 2H6a2 2 0 01-2-2zM4 7l11-3v3M16 13.500h.010', cash: 'M3 7h18v10H3zM12 14.500a2.500 2.500 0 100-5 2.500 2.500 0 000 5zM6 10v4M18 10v4', tag: 'M4 4h8l8 8-8 8-8-8zM8.500 8.500h.010',
  help: 'M12 3.500a8.500 8.500 0 100 17 8.500 8.500 0 000-17zM9.500 9.500a2.500 2.500 0 113.500 2.300c-.7.4-1 .9-1 1.700M12 16.500h.010', sun: 'M12 16a4 4 0 100-8 4 4 0 000 8zM12 3v2M12 19v2M3 12h2M19 12h2M5.600 5.600L7 7M17 17l1.400 1.400M5.600 18.400L7 17M17 7l1.400-1.400', cal: 'M5 6h14v14H5zM5 10h14M9 4v4M15 4v4',
  fist: 'M6 10h12v5a4 4 0 01-4 4h-4a4 4 0 01-4-4zM9 10V7.500a1.500 1.500 0 013 0V10M12 7.500a1.500 1.500 0 013 0V10', run: 'M14 5.500h.010M8 21l3-5-2-3 2-5 4 3h3M13 11l1 5 3 4M8 10l-2 3', clock: 'M12 3.500a8.500 8.500 0 100 17 8.500 8.500 0 000-17zM12 7.500V12l3 2', cart: 'M3 5h3l2 10h10l2-7H7M9.500 19h.010M16.500 19h.010',
  leaf: 'M5 19C4 10 10 5 20 4c0 10-5 16-13 14M5 19c2-5 5-8 9-10', chat: 'M4 5h16v11H11l-5 4v-4H4zM8.500 10.500h7', redo: 'M20 11a8 8 0 10-2.300 6M20 5v6h-6', screen: 'M4 5h16v11H4zM9 20h6M12 16v4', bank: 'M4 9l8-5 8 5zM6 9v8M10 9v8M14 9v8M18 9v8M4 20h16', horn: 'M4 10v4h3l9 4V6L7 10zM19 9.500a4 4 0 010 5', plus: 'M12 5v14M5 12h14',
  trash: 'M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13M10.500 11v5M13.500 11v5', chair: 'M7 4v9h10V4M7 13v7M17 13v7M7 8h10', soap: 'M6 12h12a2 2 0 012 2v4a2 2 0 01-2 2H6a2 2 0 01-2-2v-4a2 2 0 012-2zM9 8.500a1.800 1.800 0 100-3.600 1.800 1.800 0 000 3.600zM15 6h.010', knife: 'M4 20L18 4c3 5 1 10-5 12l-3-3', bulb: 'M9 17c0-2-3-3.500-3-7a6 6 0 0112 0c0 3.500-3 5-3 7zM10 20.500h4',
  home: 'M4 11l8-7 8 7M6 9.500V20h12V9.500M10 20v-6h4v6', news: 'M4 5h13v14H6a2 2 0 01-2-2zM17 9h3v8a2 2 0 01-2 2M7.500 9h6M7.500 12.500h6M7.500 16h4', map: 'M4 6l5-2 6 2 5-2v14l-5 2-6-2-5 2zM9 4v14M15 6v14', tree: 'M12 21v-6M12 15a5.500 5.500 0 01-3-10 4 4 0 016.500.5A5 5 0 0112 15z', wave: 'M3 9c3-3 6 3 9 0s6 3 9 0M3 15c3-3 6 3 9 0s6 3 9 0',
  wheat: 'M12 21V8M12 8c-2-1-2-4 0-5 2 1 2 4 0 5zM12 13c-3 0-4-2-4-4 3 0 4 2 4 4zM12 13c3 0 4-2 4-4-3 0-4 2-4 4zM12 18c-3 0-4-2-4-4 3 0 4 2 4 4zM12 18c3 0 4-2 4-4-3 0-4 2-4 4z', mount: 'M3 19l6-11 4 6 2.500-4L21 19z', orange: 'M12 20.500a7 7 0 100-14 7 7 0 000 14zM12 6.500c0-2 1.500-3 3.500-3', heart: 'M12 20s-7.500-4.600-7.500-10A4.200 4.200 0 0112 7.500 4.200 4.200 0 0119.500 10c0 5.400-7.500 10-7.500 10z',
  badge: 'M7 4h10v7H7zM12 11v3M12 21a3.500 3.500 0 100-7 3.500 3.500 0 000 7z', wc: 'M7.500 7.500h.010M16.500 7.500h.010M5.500 11h4v5h-1v4h-2v-4h-1zM16.500 11l-2 6h1.200v3h1.600v-3h1.200zM12 4v16', sad: 'M12 3.500a8.500 8.500 0 100 17 8.500 8.500 0 000-17zM8.500 16c2-2.500 5-2.500 7 0M9 10h.010M15 10h.010', burger: 'M5 10a7 5 0 0114 0zM4 13h16M5 16h14v1.500a2 2 0 01-2 2H7a2 2 0 01-2-2z',
  book: 'M5 4h12a2 2 0 012 2v14H7a2 2 0 01-2-2zM5 18a2 2 0 012-2h12M9 8h6', paint: 'M5 4h11v5H5zM16 6.500h3V12h-7v3M10.500 15h3v6h-3z', flask: 'M9.500 3h5M10.500 3v6L5 19a1.500 1.500 0 001.300 2h11.400A1.500 1.500 0 0019 19l-5.500-10V3M7.500 15h9'
};
const li = (k, cls = '') => `<svg class="li ${cls}" viewBox="0 0 24 24" aria-hidden="true"><path d="${LINE[k]}"/></svg>`;
const EMO = { '📦': 'box', '🏪': 'shop', '🛍️': 'bag', '🚗': 'car', '✨': 'spark', '⚡': 'bolt', '🔥': 'flame', '🧾': 'bill', '🧑‍🍳': 'cook', '👨‍🍳': 'cook', '🚚': 'truck', '👔': 'badge', '⚠️': 'warn', '🧺': 'basket', '🙋‍♀️': 'person', '🙋': 'person', '🎯': 'target', '🧑‍💼': 'person', '👩‍💼': 'person', '🧑‍🎓': 'person', '🍳': 'pan', '🏢': 'tower', '🚻': 'wc', '🛎️': 'bell', '⭐': 'star', '🌟': 'star', '👥': 'users', '🤝': 'users', '👑': 'crown', '🕹️': 'pad', '✅': 'check', '🎁': 'gift', '🧽': 'broom', '🧹': 'broom', '📋': 'list', '🧊': 'snow', '❄️': 'snow', '🛠️': 'tool', '🏆': 'cup', '👀': 'eye', '🍽️': 'dish', '⬆️': 'up', '🏙️': 'city', '🌆': 'city', '📈': 'chart', '📊': 'chart', '🚪': 'door', '👛': 'wallet', '💵': 'cash', '💰': 'cash', '🏷️': 'tag', '❓': 'help', '🌅': 'sun', '📅': 'cal', '💪': 'fist', '🏃': 'run', '⏳': 'clock', '🛒': 'cart', '🥬': 'leaf', '💬': 'chat', '🔄': 'redo', '↺': 'redo', '📺': 'screen', '🖥️': 'screen', '🏦': 'bank', '📣': 'horn', '🚑': 'plus', '🗑️': 'trash', '🗑': 'trash', '🪑': 'chair', '🧼': 'soap', '🔪': 'knife', '💡': 'bulb', '🏠': 'home', '🏘️': 'home', '🚶': 'person', '📰': 'news', '🗺️': 'map', '🌳': 'tree', '🌊': 'wave', '🌾': 'wheat', '🏔️': 'mount', '🍊': 'orange', '🛵': 'truck', '😤': 'sad', '😢': 'sad', '🤖': '', '🍔': 'burger' };
const EMO_FOOD = { '🍟': 'fries', '🥤': 'cola', '🍗': 'nugget', '🥔': 'hashbrown', '🧅': 'onion_ring', '🥗': 'coleslaw', '🧀': 'cheese_stick', '☕': 'americano', '🧃': 'orange_juice', '🥛': 'shake', '🥣': 's_corn_soup', '🥧': 's_apple_pie' };
const EMO_RE = new RegExp([...Object.keys(EMO), ...Object.keys(EMO_FOOD)].sort((a, b) => b.length - a.length).join('|'), 'g');
function icoSwap(root) {
  const hit = [];
  if (root.nodeType === 3) hit.push(root);
  else { const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT); while (w.nextNode()) hit.push(w.currentNode); }
  hit.forEach(n => {
    const p = n.parentElement; if (!p || /^(SCRIPT|STYLE|TEXTAREA|OPTION)$/.test(p.tagName)) return;
    EMO_RE.lastIndex = 0; if (!EMO_RE.test(n.data)) return;
    const t = document.createElement('template');
    t.innerHTML = esc(n.data).replace(EMO_RE, m => EMO_FOOD[m] ? FOOD[EMO_FOOD[m]] : EMO[m] ? li(EMO[m]) : '').replace(/^ /, '\u200a');
    n.replaceWith(t.content);
  });
}
const icoWatch = new MutationObserver(ms => ms.forEach(m => m.addedNodes.forEach(n => { if (n.isConnected && (n.nodeType === 1 || n.nodeType === 3)) icoSwap(n); })));

/* 손님 얼굴 */
function faceSVG(f, bg = '#FFE9B8') {
  const [skin, hair, cut, shirt, x] = f;
  const back = { long: `<path d="M17 28c0-20 30-20 30 0v20H17z" fill="${hair}" ${st}/>`, bob: `<path d="M17 28c0-19 30-19 30 0v11H17z" fill="${hair}" ${st}/>`, bun: `<circle cx="32" cy="10" r="6" fill="${hair}" ${st}/>` }[cut] || '';
  const front = { short: `<path d="M19 27c-1-16 27-16 26 0-3-1-5-5-6-7-4 4-14 4-20 7z" fill="${hair}" ${st}/>`, long: `<path d="M20 28c-1-15 25-15 24 0-6-2-8-5-9-8-3 5-9 7-15 8z" fill="${hair}" ${st}/>`, bob: `<path d="M19 28c0-17 26-17 26 0-9-1-17-1-26 0z" fill="${hair}" ${st}/>`, bun: `<path d="M19 27c0-15 26-15 26 0-5-6-21-6-26 0z" fill="${hair}" ${st}/>`, curl: `<path d="M18 27c-5-5 0-12 5-11 2-6 12-6 15-1 7-1 11 7 7 12-4-4-20-5-27 0z" fill="${hair}" ${st}/>`, cap: `<path d="M18 25c0-15 28-15 28 0z" fill="${hair}" ${st}/><path d="M34 25h17c0 3-10 4-17 3z" fill="${hair}" ${st}/>`, bald: `<path d="M19 30c-2-4 0-7 1-7M45 30c2-4 0-7-1-7" fill="none" stroke="${hair}" stroke-width="4" stroke-linecap="round"/>` }[cut];
  const extra = { glass: `<g fill="#fff" fill-opacity=".5" ${st}><circle cx="26" cy="32" r="4.600"/><circle cx="38" cy="32" r="4.600"/><path d="M30.600 32h2.800"/></g>`, beard: `<path d="M20 34c0 14 24 14 24 0-3 4-8 3-12 3s-9 1-12-3z" fill="${hair}" ${st}/>`, blush: `<circle cx="24" cy="37" r="2.600" fill="#F49A8A"/><circle cx="40" cy="37" r="2.600" fill="#F49A8A"/>`, band: `<path d="M19 24c8-4 18-4 26 0" fill="none" stroke="#D93A2B" stroke-width="4"/>` }[x] || '';
  return `<svg class="face" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="31" fill="${bg}"/><clipPath id="fc"><circle cx="32" cy="32" r="31"/></clipPath><g clip-path="url(#fc)">${back}<path d="M10 66c0-14 10-18 22-18s22 4 22 18z" fill="${shirt}" ${st}/><path d="M28 42h8v7c-2 3-6 3-8 0z" fill="${skin}" ${st}/><path d="M20 28c0-13 24-13 24 0v5c0 8-5 13-12 13s-12-5-12-13z" fill="${skin}" ${st}/>${front}${x === 'beard' ? extra : ''}<circle cx="27" cy="32" r="1.900" fill="${INK}"/><circle cx="37" cy="32" r="1.900" fill="${INK}"/><path d="M28 39c2 2.200 6 2.200 8 0" fill="none" stroke="${INK}" stroke-width="2.200" stroke-linecap="round"/>${x === 'beard' ? '' : extra}</g></svg>`;
}

/* ---------- 단골 수첩 ---------- */
const REGS = [
  { id: 'r1', name: '문지호', job: '새벽 택배 기사', fav: 'double', face: ['#E8BC96', '#2B2320', 'cap', '#5B8DEF'], s: ['새벽 다섯 시, 첫 끼는 꼭 여기서 먹어요.', '딸이 그려 준 버거 그림을 차 안에 붙여 뒀어요.', '오늘 딸이 태권도 띠를 땄대요. 두 개 포장이요!', '이사를 갔는데도 배달 구역은 이 동네로 남겨 달라고 했어요.'] },
  { id: 'r2', name: '서춘자', job: '시장 반찬 가게 사장', fav: 'bulgogi', face: ['#F3D2B3', '#8C8680', 'curl', '#B07CC6', 'blush'], s: ['젊은 사람 음식이라더니 내 입에도 맞네.', '우리 가게 파김치랑 먹으면 기가 막혀요.', '손주가 여기 가자고 졸라서 일주일에 두 번은 와요.', '가게 문 닫는 날엔 여기 창가 자리가 내 자리예요.'] },
  { id: 'r3', name: '강도윤', job: '임용 시험 준비생', fav: 'cheese', face: ['#F7DFC6', '#3A2E2A', 'short', '#7FB069', 'glass'], s: ['공부하다 막히면 치즈버거가 답이에요.', '모의고사 점수가 처음으로 올랐어요.', '1차 붙었어요. 2차까지 감자튀김 끊을 겁니다.', '합격했어요! 첫 월급날엔 제가 살게요.'] },
  { id: 'r4', name: '이레나', job: '밴드 기타리스트', fav: 'spicy_chicken', face: ['#F3D2B3', '#8E3B5E', 'bob', '#3A3532'], s: ['공연 끝나면 매운 게 당겨요.', '여기서 가사 한 줄 건졌어요. 제목은 비밀.', '새 노래 제목이 「치킨버거 블루스」예요.', '다음 공연 포스터에 이 가게 창문을 그려 넣었어요.'] },
  { id: 'r5', name: '박만복', job: '은퇴한 기관사', fav: 'classic', face: ['#E8BC96', '#B9B2A8', 'bald', '#6C8EAD', 'glass'], s: ['버거는 기본이 제일이지.', '정시에 나오는 버거는 정시에 오는 기차 같아요.', '아내랑 처음 먹은 양식이 햄버거였어요.', '오늘은 둘이 왔어요. 아내가 창가 자리를 좋아해서.'] },
  { id: 'r6', name: '유세라', job: '야간 근무 간호사', fav: 'veggie', face: ['#F7DFC6', '#4A3428', 'bun', '#8FD3C8'], s: ['퇴근하고 먹는 가벼운 버거가 최고예요.', '동료들 것까지 여섯 개 부탁해요.', '환자분이 퇴원하면서 고맙다고 했어요. 기분 좋은 날.', '밤새운 날엔 여기 불빛만 봐도 힘이 나요.'] },
  { id: 'r7', name: '조태식', job: '체육관 관장', fav: 'signature', face: ['#D9A277', '#2B2320', 'short', '#D93A2B', 'beard'], s: ['단백질! 패티 두 장이면 합격.', '회원들한테는 비밀입니다. 저 여기 단골인 거.', '들켰어요. 이제 회원들이랑 같이 옵니다.', '체육관 회식은 앞으로 전부 여기서 합니다.'] },
  { id: 'r8', name: '한솔', job: '만화가 지망생', fav: 'truffle', face: ['#F3D2B3', '#6B4A2F', 'long', '#E9C46A', 'glass'], s: ['버섯 향을 맡으면 그림이 잘 그려져요.', '주인공이 버거집 알바생인 만화를 그리는 중이에요.', '공모전 2등! 심사평에 "버거가 맛있어 보인다"고 적혔어요.', '연재가 정해졌어요. 1화 배경은 당연히 여기예요.'] },
  { id: 'r9', name: '백금희', job: '유치원 선생님', fav: 'shrimp', face: ['#F7DFC6', '#8B5E3C', 'bun', '#F49AB0', 'blush'], s: ['오늘 하루도 무사히! 새우버거로 마무리해요.', '아이들이 점토로 햄버거를 만들었어요. 이 가게래요.', '현장 학습 때 견학 와도 될까요?', '아이들이 감사 카드를 스무 장이나 썼어요. 벽에 붙여 주세요.'] },
  { id: 'r10', name: '남궁현', job: '천문대 연구원', fav: 'bacon', face: ['#E8BC96', '#2B2320', 'curl', '#3A4A6B'], s: ['별 보는 날은 밤이 길어서 베이컨이 필요해요.', '토성 고리랑 어니언링, 닮지 않았어요?', '새 소행성을 찾았어요. 이름 후보에 "버거"가 있어요.', '이름이 정해졌어요. 이제 하늘에도 이 가게가 있어요.'] },
  { id: 'r11', name: '도라희', job: '푸드 트럭 주인', fav: 'mine', face: ['#D9A277', '#1F1B19', 'bun', '#F08A3C', 'band'], s: ['여기만 파는 버거가 있다길래 찾아왔어요.', '이 조합은 어떻게 생각해 낸 거예요?', '저도 신메뉴를 만들었어요. 먹어 보고 솔직히 말해 줘요.', '우리 트럭이랑 같이 축제 나가요. 간판은 내가 그릴게요.'], tip: '내 버거를 출시하면 와요' },
  { id: 'r12', name: '은수저', job: '이름 없는 미식가', fav: 'season', face: ['#F3D2B3', '#C9C2B8', 'short', '#2A2420', 'glass'], s: ['……계절 메뉴 하나.', '소스가 지난번보다 낫군.', '내 수첩에 이 가게 자리를 한 줄 남겨 뒀소.', '별점은 안 매기오. 그냥 자주 오는 걸로 대신하지.'], tip: '시즌 버거를 팔 때 와요' }
];
const REG_AT = [1, 4, 10, 22];
const regLv = id => { const n = (state.reg[id] || {}).n || 0; return REG_AT.filter(x => n >= x).length; };
const regFav = r => r.fav === 'mine' ? (myMenus()[0] || {}).id : r.fav === 'season' ? (seasonBurgers()[0] || {}).id : r.fav;
const regFavName = r => r.fav === 'mine' ? '이 가게만의 버거' : r.fav === 'season' ? '시즌 버거' : MENU[r.fav].name;
const heartsHTML = (n, max = 4) => `<span class="hearts" aria-label="${n}단계">${Array.from({ length: max }, (_, i) => `<i class="${i < n ? 'on' : ''}">${li('heart')}</i>`).join('')}</span>`;
function regPool() { return REGS.filter(r => { const f = regFav(r); return f && MENU[f] && (MENU[f].unlock || 1) <= state.day; }); }
function regHit(id, n, where) {
  const r = REGS.find(x => x.id === id); if (!r) return;
  const o = state.reg[id] || (state.reg[id] = { n: 0, day: state.day }), was = regLv(id);
  o.n += n; o.last = state.day;
  const now = regLv(id);
  if (now > was) {
    const gift = [2000, 5000, 12000, 30000][now - 1];
    state.wallet += gift; state.rep = clamp(state.rep + 1, 0, 100);
    if (now === 4) state.stars++;
    pop(`${faceSVG(r.face)}<div><b>${was ? `${r.name} 님과 더 친해졌어요` : `새 단골, ${r.name} 님`}</b><small>${esc(r.s[now - 1])}</small></div>`);
    if (Sound.perfect) Sound.perfect();
    checkAch();
  } else if (where === 'boss') noteLive(`단골 ${r.name} 님이 ${regFavName(r)} 드시러 왔어요`);
  save();
}
let popT = 0;
function pop(html) {
  let el = $('#pop');
  if (!el) { el = document.createElement('div'); el.id = 'pop'; el.setAttribute('role', 'status'); document.body.appendChild(el); }
  el.innerHTML = html; el.classList.remove('on'); void el.offsetWidth; el.classList.add('on');
  clearTimeout(popT); popT = setTimeout(() => el.classList.remove('on'), 4200);
}
/* 알바 주문에 단골이 섞여 온다 */
const makeOrder0 = makeOrder;
makeOrder = function () {
  const o = makeOrder0();
  if (Math.random() < 0.3) {
    const l = regPool(), r = l.length ? pick(l) : null;
    if (r) {
      const m = MENU[regFav(r)];
      if (!o.note) { o.menu = m.id; o.expect = [...m.recipe]; o.who = { name: '단골 ' + r.name, reg: r.id }; }
    }
  }
  if (!o.who.reg) o.who = { ...o.who };
  return o;
};
const serve0 = serve;
serve = function () {
  const o = activeOrder(), n = shift ? shift.perfect : 0, s = shift ? shift.served : 0;
  serve0();
  if (o && shift && shift.served > s) {
    if (shift.perfect > n) { if (o.who.reg && (!shift.auto || Math.random() < .3)) regHit(o.who.reg, 1); taste(o.menu, 'made'); }
    checkAch();
  }
};
/* 줄 서 있는 손님 얼굴: 이름마다 늘 같은 얼굴 */
const CUST_FACE = { '출근길 직장인': ['#F3D2B3', '#2B2320', 'short', '#3A4A6B'], '하교한 학생': ['#F7DFC6', '#4A3428', 'bob', '#5B8DEF', 'blush'], '배고픈 택배 기사님': ['#D9A277', '#3A2E2A', 'cap', '#7FB069'], '산책 나온 할머니': ['#F3D2B3', '#B9B2A8', 'curl', '#B07CC6', 'glass'], '운동 끝난 대학생': ['#E8BC96', '#2B2320', 'short', '#D93A2B', 'band'], '주말 가족 손님': ['#F7DFC6', '#6B4A2F', 'long', '#F08A3C'], '야근하는 개발자': ['#F3D2B3', '#2B2320', 'curl', '#6C8EAD', 'glass'], '단골 아저씨': ['#E8BC96', '#5B524A', 'bald', '#8A5E33', 'beard'] };
function whoFace(w) { const r = w.reg && REGS.find(x => x.id === w.reg); return faceSVG(r ? r.face : CUST_FACE[w.name] || CUST_FACE['출근길 직장인'], r ? '#FFD0C9' : '#FFE9B8'); }

/* ---------- 내 버거 연구소 ---------- */
const LAB_PARTS = ['patty', 'chicken_patty', 'shrimp_patty', 'bulgogi', 'bacon', 'cheese', 'lettuce', 'tomato', 'onion', 'pickle', 'mushroom', 'coleslaw', 'sauce', 'spicy'];
const LAB_FEE = 150000;
const labSlots = () => state.stars >= 30 ? 4 : state.stars >= 15 ? 3 : state.stars >= 5 ? 2 : 1;
let labDraft = { mid: ['patty', 'cheese'], name: '', price: 0, id: '', tasted: null };
const labCost = mid => ING.bun_bottom.cost + ING.bun_top.cost + mid.reduce((a, x) => a + ING[x].cost, 0);
function labTaste(mid) {
  const n = k => mid.filter(x => x === k).length, has = k => mid.includes(k), good = [], bad = [];
  const meat = mid.filter(x => ['patty', 'chicken_patty', 'shrimp_patty', 'bulgogi'].includes(x)).length;
  const veg = ['lettuce', 'tomato', 'onion', 'pickle', 'mushroom', 'coleslaw'].filter(has), sauce = n('sauce') + n('spicy');
  let v = 28;
  if (meat === 1) v += 14; else if (meat === 2) { v += 17; good.push('고기가 든든해요'); } else if (meat === 3) v += 10; else if (meat > 3) { v -= 6; bad.push('고기가 너무 많아 입이 안 벌어져요'); }
  else if (veg.length >= 4) { v += 13; good.push('채소만으로도 꽉 찬 맛'); } else { v -= 10; bad.push('가운데가 허전해요'); }
  if (n('cheese') === 1 || n('cheese') === 2) v += 8; else if (n('cheese') > 3) { v -= 7; bad.push('치즈가 다른 맛을 덮어요'); }
  v += Math.min(3, veg.length) * 5;
  if (['lettuce', 'onion', 'pickle', 'coleslaw'].some(has)) { v += 4; good.push('아삭한 식감이 살아 있어요'); } else bad.push('씹는 맛이 부족해요');
  if (sauce === 0) { v -= 6; bad.push('소스가 없어 퍽퍽해요'); } else if (sauce <= 2) v += 8; else { v -= 9; bad.push('소스가 흘러넘쳐요'); }
  if (mid.length >= 4 && mid.length <= 7) v += 6; else if (mid.length > 9) { v -= 9; bad.push('너무 높아 한입에 안 들어가요'); }
  if (mid[0] === 'lettuce' || mid[0] === 'coleslaw') { v += 4; good.push('아래에 깐 채소가 빵을 지켜 줘요'); } else if (mid[0] === 'tomato') { v -= 4; bad.push('토마토 물에 아래 빵이 젖어요'); }
  if (/sauce|spicy/.test(mid[mid.length - 1])) v += 3;
  const i = mid.indexOf('cheese'); if (i > 0 && /patty|bulgogi/.test(mid[i - 1])) { v += 4; good.push('고기 위에서 치즈가 잘 녹았어요'); }
  const duo = [];
  if (has('shrimp_patty') && has('coleslaw')) duo.push('새우와 코울슬로는 단짝이에요');
  if (has('chicken_patty') && has('spicy')) duo.push('매콤한 치킨, 멈출 수가 없어요');
  if (has('mushroom') && has('cheese')) duo.push('버섯 향에 치즈가 착 붙어요');
  if (has('bulgogi') && has('onion')) duo.push('불고기엔 역시 양파죠');
  if (has('bacon') && has('cheese')) duo.push('짭짤한 베이컨에 고소한 치즈');
  if (has('patty') && has('pickle') && has('onion')) duo.push('옛날 버거집에서 먹던 그 맛');
  v += Math.min(2, duo.length) * 8; good.unshift(...duo.slice(0, 2));
  if (has('shrimp_patty') && has('bulgogi')) { v -= 9; bad.unshift('바다 맛과 불고기가 따로 놀아요'); }
  if (has('coleslaw') && has('mushroom')) { v -= 6; bad.unshift('물기가 많아 질척해요'); }
  if (has('sauce') && has('spicy') && has('bulgogi')) { v -= 5; bad.unshift('양념이 너무 세요'); }
  if (v > 70) v = 70 + (v - 70) * 0.66;
  const score = clamp(Math.round(v), 8, 100);
  return { score, good: good.slice(0, 3), bad: bad.slice(0, 2) };
}
const labFair = (mid, score) => Math.round((labCost(mid) * 2.3 + 1800 + score * 34) / 100) * 100;
const labGrade = s => s >= 92 ? '전설의 맛' : s >= 80 ? '줄 서서 먹을 맛' : s >= 65 ? '또 먹고 싶은 맛' : s >= 45 ? '먹을 만한 맛' : '갸우뚱한 맛';
function labSync(x) {
  MENU[x.id] = { id: x.id, kind: 'burger', mine: true, name: x.name, price: x.fair, pop: Math.max(0.4, x.score / 100 * 5), desc: `이 가게에서만 파는 버거 · ${labGrade(x.score)}`, recipe: ['bun_bottom', ...x.mid, 'bun_top'] };
  state.prices[x.id] = x.price;
}
function myMenus() { return state.lab && state.lab.list ? state.lab.list.filter(x => x.on).map(x => { if (!MENU[x.id]) labSync(x); return MENU[x.id]; }) : []; }
state.lab.list.forEach(labSync);
const LAB_NAME = { patty: '수제', chicken_patty: '크리스피', shrimp_patty: '바다', bulgogi: '불고기', bacon: '스모키', mushroom: '숲속', spicy: '화끈', coleslaw: '새콤' };
function labIdea(mid) {
  const a = Object.keys(LAB_NAME).filter(k => mid.includes(k)).map(k => LAB_NAME[k]);
  return `${a[a.length - 1] || '한 끼'} ${pick(['왕', '달밤', '골목', '사장님', '소문난', '두툼', '주말', '비밀'])}버거`;
}
RENDER.lab = () => {
  const d = labDraft, own = state.lab.list, edit = d.id && own.find(x => x.id === d.id), t = d.tasted, cost = labCost(d.mid);
  const free = own.length < labSlots() || edit;
  $('#s-lab').innerHTML = `<div class="page two">
    <section class="pcol">
      <div class="lab-stage"><div class="lab-plate">${stackHTML(['bun_bottom', ...d.mid, 'bun_top'], 'lab-stack')}<div class="plate"></div></div>
        ${t ? `<div class="lab-score s${t.score >= 80 ? 3 : t.score >= 55 ? 2 : 1}"><b>${t.score}</b><span>${labGrade(t.score)}</span></div>` : ''}</div>
      <div class="lab-info"><span>재료비 <b class="num">${won(cost)}</b></span><span>${d.mid.length}장</span></div>
      <div class="lab-tools"><button class="btn btn-line" type="button" data-p="lab-undo"${d.mid.length ? '' : ' disabled'}>한 장 빼기</button><button class="btn btn-line" type="button" data-p="lab-clear"${d.mid.length ? '' : ' disabled'}>비우기</button><button class="btn btn-mustard" type="button" data-p="lab-taste"${d.mid.length ? '' : ' disabled'}>맛보기</button></div>
      ${t ? `<ul class="lab-say">${t.good.map(x => `<li class="g">${x}</li>`).join('')}${t.bad.map(x => `<li class="b">${x}</li>`).join('')}</ul>` : ''}
    </section>
    <section class="pcol lab-r${t ? ' t' : ''}">
      <div class="lab-grid">${LAB_PARTS.map(k => { const n = d.mid.filter(x => x === k).length; return `<button type="button" class="lab-ing" data-p="lab-add" data-k="${k}">${swatch(k)}<b>${ING[k].name}</b><small class="num">${won(ING[k].cost)}</small>${n ? `<em>${n}</em>` : ''}</button>`; }).join('')}</div>
      ${t ? `<div class="paper p-3 mt-3 lab-sell"><label>이름<input id="labName" type="text" maxlength="14" value="${esc(d.name)}" placeholder="버거 이름"></label><button class="chip" type="button" data-p="lab-idea">다른 이름</button>
        <label class="wide">가격 <b class="num" id="labPriceT">${won(d.price)}</b><input id="labPrice" type="range" min="${Math.ceil(cost * 1.2 / 100) * 100}" max="${Math.round(labFair(d.mid, t.score) * 1.6 / 100) * 100}" step="100" value="${d.price}"></label>
        <p id="labHint" class="wide"></p>
        <button class="btn btn-ketchup wide py-2" type="button" data-p="lab-go"${free ? '' : ' disabled'}>${edit ? '이대로 바꾸기' : free ? `출시하기 · ${won(LAB_FEE)}` : `자리가 없어요 (${own.length}/${labSlots()})`}</button></div>` : ''}
      <h3 class="ph">파는 중 <small>${own.length}/${labSlots()}${labSlots() < 4 ? ` · 별 ${[5, 15, 30][labSlots() - 1]}개에 한 자리 더` : ''}</small></h3>
      ${own.length ? own.map(x => `<div class="lab-row${x.on ? '' : ' off'}">${stackHTML(['bun_bottom', ...x.mid, 'bun_top'], 'tiny')}<div class="grow"><b>${esc(x.name)}</b><small>${x.score}점 · ${won(x.price)} · ${(x.sold || 0).toLocaleString()}개 팔림</small></div><button class="btn btn-line btn-sm" type="button" data-p="lab-edit" data-k="${x.id}">고치기</button><button class="btn btn-line btn-sm" type="button" data-p="lab-share" data-k="${x.id}">자랑</button></div>`).join('') : '<p class="muted small-p">아직 없어요. 재료를 쌓고 맛을 본 뒤 출시해 보세요.</p>'}
    </section></div>`;
  labHint();
};
function labHint() {
  const el = $('#labHint'), t = labDraft.tasted; if (!el || !t) return;
  const fair = labFair(labDraft.mid, t.score), r = labDraft.price / fair;
  el.textContent = `하나 팔면 ${won(labDraft.price - labCost(labDraft.mid))} 남아요. ${r > 1.25 ? '비싸서 찾는 손님이 적겠어요.' : r > 1.05 ? '조금 비싼 편이에요.' : r > 0.85 ? '딱 좋은 값이에요.' : '싸서 금방 나가겠어요.'}`;
}
function labGo() {
  const d = labDraft, t = d.tasted; if (!t) return;
  const name = (d.name || '').trim() || labIdea(d.mid);
  const same = allMenus().find(m => m.id !== d.id && m.recipe.join() === ['bun_bottom', ...d.mid, 'bun_top'].join());
  if (same) { Sound.fail(); return toast(`${same.name}와 똑같아요. 한 가지만 바꿔 보세요`); }
  const edit = state.lab.list.find(x => x.id === d.id);
  if (!edit) {
    if (state.lab.list.length >= labSlots()) return;
    if (state.cash < LAB_FEE) { Sound.fail(); return toast(`가게 현금이 ${won(LAB_FEE - state.cash)} 모자라요`); }
    state.cash -= LAB_FEE;
  }
  const x = edit || { id: 'my' + (++state.lab.n), sold: 0, day: state.day, on: true };
  Object.assign(x, { name, mid: [...d.mid], score: t.score, fair: labFair(d.mid, t.score), price: d.price, on: true });
  if (!edit) state.lab.list.push(x);
  labSync(x); Sound.fanfare(); save(); checkAch();
  labDraft = { mid: ['patty', 'cheese'], name: '', price: 0, id: '', tasted: null };
  RENDER.lab();
  dialog(edit ? '버거를 바꿨어요' : '새 버거 출시!', `<div class="lab-done">${stackHTML(MENU[x.id].recipe, 'small')}<b>${esc(x.name)}</b><span>${x.score}점 · ${labGrade(x.score)}</span></div>`,
    [{ label: '매장에서 팔리는 거 보기', cls: 'btn-ketchup', fn: () => go('boss') }, { label: '내가 먼저 먹어 보기', fn: () => { guest.cat = 'burger'; go('guest'); } }, { label: '닫기' }]);
}
/* 자랑 그림 */
const LAYER_C = { bun_bottom: ['#DE9C4B', 26], bun_top: ['#E7A955', 58], patty: ['#6B3A22', 24], cheese: ['#F5B82E', 12], lettuce: ['#6DB04A', 13], tomato: ['#E2483A', 12], onion: ['#EBD5E7', 10], pickle: ['#4E8B3A', 10], bacon: ['#C9593F', 11], sauce: ['#EE8A3C', 8], spicy: ['#D9542B', 8], chicken_patty: ['#C98A3E', 24], shrimp_patty: ['#E9A48D', 24], bulgogi: ['#8A5232', 24], mushroom: ['#B08A6A', 13], coleslaw: ['#F3E7B8', 13] };
function labCard(x) {
  const c = document.createElement('canvas'); c.width = 1080; c.height = 1350; const g = c.getContext('2d');
  g.fillStyle = '#D93A2B'; g.fillRect(0, 0, 1080, 1350); g.fillStyle = '#FFF6E0'; g.fillRect(0, 210, 1080, 930);
  g.fillStyle = '#D93A2B'; for (let i = 0; i < 18; i++) { g.beginPath(); g.arc(30 + i * 60, 210, 30, 0, Math.PI); g.fill(); }
  const rec = ['bun_bottom', ...x.mid, 'bun_top'], hs = rec.map(k => LAYER_C[k][1] * 3), tot = hs.reduce((a, b) => a + b, 0), k = Math.min(1.25, 720 / tot); let y = 680 + tot * k / 2;
  g.fillStyle = 'rgba(42,36,32,.12)'; g.beginPath(); g.ellipse(540, y + 8, 340, 34, 0, 0, 7); g.fill();
  rec.forEach((id, i) => { const h = hs[i] * k, w = id === 'cheese' || id === 'lettuce' ? 600 : /bun/.test(id) ? 550 : 565; y -= h; g.fillStyle = LAYER_C[id][0]; g.strokeStyle = '#2A2420'; g.lineWidth = 8; g.beginPath(); if (id === 'bun_top') { g.moveTo(540 - w / 2, y + h); g.bezierCurveTo(540 - w / 2, y - h * .3, 540 + w / 2, y - h * .3, 540 + w / 2, y + h); g.closePath(); } else rr(g, 540 - w / 2, y, w, h, Math.min(h / 2, 26)); g.fill(); g.stroke(); });
  g.textAlign = 'center'; g.fillStyle = '#fff'; g.font = '64px "Black Han Sans",sans-serif'; g.fillText(shopName(), 540, 118);
  g.font = '92px "Black Han Sans",sans-serif'; g.fillText(x.name, 540, 1232, 980); g.font = '700 40px Pretendard,sans-serif'; g.fillText(`${x.score}점 · ${labGrade(x.score)} · ${won(x.price)}`, 540, 1312);
  return c;
}
async function shareCanvas(c, name) {
  const b = await new Promise(r => c.toBlob(r, 'image/png')); if (!b) return toast('그림을 만들지 못했어요');
  const f = new File([b], name + '.png', { type: 'image/png' });
  if (navigator.canShare && navigator.canShare({ files: [f] })) { try { await navigator.share({ files: [f] }); } catch (e) {} return; }
  const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = f.name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); toast('그림을 저장했어요');
}

/* ---------- 러시 타임: 셋을 놓칠 때까지 쌓는 빠른 주문 ---------- */
const RUSH_KEYS = '1234567890';
const RUSH_SET = [['patty', 'cheese', 'lettuce', 'tomato'], ['onion', 'sauce'], ['bacon', 'pickle'], ['chicken_patty', 'spicy']];
let rush = null;
function rushIngs(n) { return RUSH_SET.slice(0, Math.min(4, 1 + Math.floor(n / 6))).flat(); }
function rushOrder() {
  const L = rush.ings = rushIngs(rush.n), meats = L.filter(x => /patty/.test(x)), rest = L.filter(x => !/patty/.test(x));
  const len = Math.min(6, 2 + Math.floor(rush.n / 5) + (Math.random() < .4 ? 1 : 0)), mid = [pick(meats)];
  while (mid.length < len) { const k = Math.random() < .14 ? pick(meats) : pick(rest); if (k !== mid[mid.length - 1]) mid.push(k); }
  const l = regPool(), r = Math.random() < .25 && l.length ? pick(l) : null;
  const c = r ? { name: r.name, reg: r.id } : pick(DATA.customers);
  const max = (Math.max(2.1, 5.2 - rush.n * .07) + len * Math.max(.5, .95 - rush.n * .009)) * wsMissMul() ** -.25;
  rush.o = { mid, at: 0, max, left: max, who: c, gold: rush.n > 3 && Math.random() < .12 };
}
function startRush() {
  rush = { n: 0, life: 3, score: 0, combo: 0, best: 0, over: false, last: 0, ready: 3 };
  rushOrder(); drawRush();
  rush.last = performance.now();
  const R = rush;
  const step = now => { if (rush !== R || R.over) return; const dt = Math.min(.25, (now - R.last) / 1000); R.last = now; rushTick(dt); requestAnimationFrame(step); };
  requestAnimationFrame(step);
}
function rushTick(dt) {
  if (document.hidden) return;
  if (rush.ready > 0) { const was = Math.ceil(rush.ready); rush.ready -= dt * 1.4; const el = $('#rGo'); if (el) { el.textContent = rush.ready > 0 ? Math.ceil(rush.ready) : ''; el.hidden = rush.ready <= 0; } if (Math.ceil(rush.ready) !== was) Sound.ui(); return; }
  rush.o.left -= dt;
  const b = $('#rBar'); if (b) { const k = clamp(rush.o.left / rush.o.max, 0, 1); b.style.transform = `scaleX(${k})`; b.className = k < .3 ? 'low' : ''; }
  if (rush.o.left <= 0) rushMiss();
}
function rushMiss() {
  rush.life--; rush.combo = 0; Sound.fail(); if (navigator.vibrate) navigator.vibrate(80);
  if (rush.life <= 0) return endRush();
  rush.n++; rushOrder(); drawRush('miss');
}
function rushTap(k) {
  if (!rush || rush.over || rush.ready > 0) return;
  const o = rush.o;
  if (o.mid[o.at] !== k) {
    rush.combo = 0; o.left -= 1.2; Sound.wrong(); const el = $('.r-card'); if (el) { el.classList.remove('shake'); void el.offsetWidth; el.classList.add('shake'); } $('#rCombo').textContent = ''; return;
  }
  o.at++; Sound.tap(o.at);
  if (o.at < o.mid.length) return paintRush();
  rush.combo++; rush.best = Math.max(rush.best, rush.combo); rush.n++;
  const pts = Math.round((60 + o.mid.length * 20 + 80 * o.left / o.max) * (1 + Math.min(20, rush.combo - 1) * .1) * (o.gold ? 3 : 1) / 10) * 10;
  rush.score += pts; Sound.perfect();
  if (o.who.reg) { rush.reg = rush.reg || {}; rush.reg[o.who.reg] = 1; }
  if (rush.n % 15 === 0 && rush.life < 3) { rush.life++; }
  rushOrder(); drawRush('ok', pts);
}
function paintRush() {
  const o = rush.o;
  $('#rStack').innerHTML = layersHTML(['bun_bottom', ...o.mid.slice(0, o.at)], o.at);
  document.querySelectorAll('.r-list li').forEach((el, i) => { el.className = i < o.at ? 'done' : i === o.at ? 'next' : ''; });
}
function drawRush(fx, pts) {
  const el = $('#s-rush'); if (!el || !rush) return;
  const o = rush.o;
  el.innerHTML = `<div class="rush">
    <div class="r-top"><span class="r-life">${[0, 1, 2].map(i => `<i class="${i < rush.life ? 'on' : ''}">${li('heart')}</i>`).join('')}</span><b class="num r-score">${rush.score.toLocaleString()}</b><span class="r-n num">${rush.n + 1}번째</span></div>
    <div class="r-card${fx ? ' in' : ''}${o.gold ? ' gold' : ''}">
      <div class="r-who">${whoFace(o.who)}<div><b>${esc(o.who.name)}</b>${o.gold ? '<small>점수 세 배 손님</small>' : ''}</div><em id="rCombo">${rush.combo > 1 ? rush.combo + '연속' : ''}</em></div>
      <div class="r-time"><i id="rBar"></i></div>
      <div class="r-mid"><ol class="r-list">${o.mid.map((k, i) => `<li class="${i ? '' : 'next'}">${swatch(k)}<span>${ING[k].name}</span></li>`).join('')}</ol>
      <div class="r-plate"><div class="stack r-stack" id="rStack">${layersHTML(['bun_bottom'])}</div><div class="plate"></div>${pts ? `<div class="r-pts">+${pts}</div>` : ''}<b id="rGo"${rush.ready > 0 ? '' : ' hidden'}>${Math.ceil(rush.ready)}</b></div></div>
    </div>
    <div class="r-keys n${rush.ings.length}">${rush.ings.map((k, i) => `<button type="button" data-p="rush" data-k="${k}">${swatch(k)}<b>${ING[k].name}</b><kbd>${RUSH_KEYS[i]}</kbd></button>`).join('')}</div></div>`;
}
function endRush() {
  const R = rush; if (!R || R.over) return; R.over = true;
  const done = Math.max(0, R.n - (3 - Math.max(0, R.life))), pay = Math.round(Math.min(60000, R.score * 1.1) * wsTipMul() / 100) * 100, rec = R.score > state.rush.best;
  state.rush.best = Math.max(state.rush.best, R.score); state.rush.combo = Math.max(state.rush.combo, R.best); state.rush.plays++; state.rush.served += done;
  state.wallet += pay; state.earned += pay; addXp('work', 6 + Math.min(40, done)); if (done) bump('work_serve', done);
  Object.keys(R.reg || {}).forEach(id => regHit(id, 1)); save(); checkAch();
  if (current !== 'rush') return toast(`러시 타임 ${R.score.toLocaleString()}점 · 지갑 +${won(pay)}`);
  if (rec) Sound.fanfare(); else Sound.cash();
  $('#s-rush').innerHTML = `<div class="rush r-end"><p>${rec ? '새 기록!' : '수고했어요'}</p><b class="num">${R.score.toLocaleString()}</b><dl><dt>나간 버거</dt><dd>${done}개</dd><dt>최고 연속</dt><dd>${R.best}번</dd><dt>받은 돈</dt><dd class="pos">+${won(pay)}</dd><dt>내 최고 점수</dt><dd>${state.rush.best.toLocaleString()}</dd></dl>
    <button class="btn btn-ketchup py-2" type="button" data-p="rush-go">한 번 더</button><button class="btn btn-line py-2" type="button" data-p="back">나가기</button></div>`;
}
RENDER.rush = () => { if (!rush || rush.over) startRush(); else drawRush(); };

/* ---------- 가게 꾸미기 ---------- */
const DECO = {
  wall: [{ k: 'cream', n: '크림', c: ['#F1E3C9', '#E2CFAC'], p: 0 }, { k: 'mint', n: '민트', c: ['#CFE6DA', '#A9CDBB'], p: 300000 }, { k: 'sky', n: '하늘', c: ['#CFE2F1', '#A5C6DE'], p: 300000 }, { k: 'rose', n: '분홍', c: ['#F6D3CF', '#E3AFA9'], p: 500000 }, { k: 'brick', n: '벽돌', c: ['#B9624A', '#8E4331'], p: 1200000, t: 'brick' }, { k: 'night', n: '남색', c: ['#2F3A56', '#1F2840'], p: 2500000 }],
  floor: [{ k: 'cream', n: '크림 타일', c: ['#F8F3E7', '#EDE4D1'], p: 0 }, { k: 'check', n: '흑백 바둑판', c: ['#F4F1EA', '#3B3734'], p: 600000 }, { k: 'red', n: '빨강 바둑판', c: ['#FFF6E8', '#DB6A5C'], p: 600000 }, { k: 'mint', n: '민트 타일', c: ['#EAF4EE', '#BFDCCB'], p: 400000 }, { k: 'wood', n: '나무', c: ['#D9A871', '#CC9860'], p: 1500000 }, { k: 'stone', n: '회색 돌', c: ['#D5D6D3', '#BFC1BE'], p: 2000000 }],
  neon: [{ k: 'pink', n: '분홍 네온', c: ['#FF5FA2', '#FFD3E6'], p: 0 }, { k: 'green', n: '초록 네온', c: ['#39D98A', '#D2FFE7'], p: 200000 }, { k: 'gold', n: '노랑 네온', c: ['#FFB020', '#FFF0C2'], p: 200000 }, { k: 'blue', n: '파랑 네온', c: ['#3FA7FF', '#D5ECFF'], p: 200000 }],
  wear: [{ k: 'team', n: '부서별 옷', c: ['#E4794F', '#5B8DEF'], p: 0 }, { k: 'red', n: '빨강 유니폼', c: ['#D93A2B', '#F5B82E'], p: 400000 }, { k: 'navy', n: '남색 유니폼', c: ['#2F3F66', '#FFFDF7'], p: 400000 }, { k: 'green', n: '초록 유니폼', c: ['#3F7D45', '#FFF3D6'], p: 400000 }, { k: 'black', n: '검정 유니폼', c: ['#2A2420', '#F5B82E'], p: 900000 }]
};
const DECO_T = { wall: '벽', floor: '바닥', neon: '네온', wear: '유니폼' };
const deco = k => DECO[k].find(x => x.k === state.deco[k]) || DECO[k][0];
const decoPic = (k, x) => k === 'floor' ? `<i style="background:conic-gradient(${x.c[0]} 25%,${x.c[1]} 0 50%,${x.c[0]} 0 75%,${x.c[1]} 0) 0 0/20px 20px"></i>` : k === 'neon' ? `<i style="background:#2A2420;color:${x.c[1]};text-shadow:0 0 6px ${x.c[0]},0 0 12px ${x.c[0]}">OPEN</i>` : k === 'wear' ? `<i style="background:linear-gradient(90deg,${x.c[0]} 28%,${x.c[1]} 0 72%,${x.c[0]} 0)"></i>` : `<i style="background:${x.t === 'brick' ? `repeating-linear-gradient(0deg,transparent 0 8px,rgba(255,240,225,.45) 8px 10px),${x.c[0]}` : `linear-gradient(${x.c[0]} 78%,${x.c[1]} 0)`}"></i>`;
let decoScene = null;
RENDER.deco = () => {
  if (decoScene) { decoScene.stop(); decoScene = null; }
  $('#s-deco').innerHTML = `<div class="page two"><section class="pcol"><div class="deco-view"><canvas id="decoCv" data-fit="height" role="img" aria-label="꾸민 매장"></canvas></div></section><section class="pcol">
    <div class="paper p-3 mb-3 name-row"><label>가게 이름<input id="shopName" type="text" maxlength="10" value="${esc(state.shop)}" placeholder="오늘도 버거집"></label><button class="btn btn-ketchup" type="button" data-p="shop-name">간판 달기</button></div>
    <p class="muted small-p">가게 현금 <b class="num">${won(state.cash)}</b></p>
    ${Object.keys(DECO).map(k => `<h3 class="ph">${DECO_T[k]}</h3><div class="deco-row">${DECO[k].map(x => { const have = !x.p || state.own[k + x.k], on = deco(k) === x; return `<button type="button" class="deco${on ? ' on' : ''}" data-p="deco" data-k="${k}" data-v="${x.k}" aria-pressed="${on}">${decoPic(k, x)}<b>${x.n}</b><small>${on ? '쓰는 중' : have ? '바꾸기' : wonShort(x.p)}</small></button>`; }).join('')}</div>`).join('')}</section></div>`;
  try { decoScene = makeShopScene($('#decoCv'), { served: 8, revenue: 42000 }, { idle: true, store: state.vizStore, viewFloor: 1 }); } catch (e) { console.error(e); }
};
function setDeco(k, v) {
  const x = DECO[k].find(y => y.k === v); if (!x || deco(k) === x) return;
  if (x.p && !state.own[k + v]) {
    if (state.cash < x.p) { Sound.fail(); return toast(`가게 현금이 ${won(x.p - state.cash)} 모자라요`); }
    state.cash -= x.p; state.own[k + v] = 1; gainRep(0.5); Sound.cash();
  } else Sound.pop();
  state.deco[k] = v; save(); checkAch();
  const y = $('#main').scrollTop; RENDER.deco(); $('#main').scrollTop = y;
  if (liveScene) { liveScene.stop(); liveScene = null; }
}

/* ---------- 도감, 기록, 업적 ---------- */
let bookTab = 'reg';
const dexAll = () => [...DATA.menus, ...(DATA.seasonMenus || []).filter(m => m.kind === 'burger')];
function taste(id, how) { if (!MENU[id] || MENU[id].mine) return; const o = state.dexm[id] || (state.dexm[id] = {}); if (!o[how]) { o[how] = 1; } }
const dexN = how => dexAll().filter(m => (state.dexm[m.id] || {})[how]).length;
const soldSum = () => Object.values(state.soldAll).reduce((a, b) => a + b, 0);
const ACH = [
  { id: 'cook1', n: '첫 완벽 서빙', g: 1, v: () => Math.max(state.best, state.rush.served ? 1 : 0), w: 3000 },
  { id: 'cook50', n: '버거 100개 만들기', g: 100, v: () => (state.stats.work_serve || 0), w: 20000 },
  { id: 'cook500', n: '버거 500개 만들기', g: 500, v: () => (state.stats.work_serve || 0), w: 80000 },
  { id: 'best12', n: '한 근무에 완벽 서빙 8개', g: 8, v: () => state.best, w: 20000 },
  { id: 'rush3', n: '러시 타임 3,000점', g: 3000, v: () => state.rush.best, w: 15000 },
  { id: 'rush10', n: '러시 타임 10,000점', g: 10000, v: () => state.rush.best, w: 50000 },
  { id: 'combo15', n: '러시 타임 15연속', g: 15, v: () => state.rush.combo, w: 30000 },
  { id: 'lab1', n: '내 버거 출시', g: 1, v: () => state.lab.list.length, w: 10000 },
  { id: 'lab85', n: '85점 넘는 내 버거', g: 85, v: () => Math.max(0, ...state.lab.list.map(x => x.score)), w: 40000 },
  { id: 'labsell', n: '내 버거 300개 팔기', g: 300, v: () => state.lab.list.reduce((a, x) => a + (x.sold || 0), 0), w: 60000 },
  { id: 'reg3', n: '단골 세 명', g: 3, v: () => REGS.filter(r => regLv(r.id)).length, w: 10000 },
  { id: 'reg12', n: '단골 열두 명', g: 12, v: () => REGS.filter(r => regLv(r.id)).length, w: 50000 },
  { id: 'regmax', n: '단골과 가장 친해지기', g: 4, v: () => Math.max(...REGS.map(r => regLv(r.id))), w: 40000 },
  { id: 'eat5', n: '버거 다섯 가지 먹어 보기', g: 5, v: () => dexN('ate'), w: 15000 },
  { id: 'eatall', n: '기본 메뉴 모두 먹기', g: 10, v: () => DATA.menus.filter(m => (state.dexm[m.id] || {}).ate).length, w: 60000 },
  { id: 'stamp', n: '도장 쿠폰 쓰기', g: 1, v: () => state.stamp.used, w: 10000 },
  { id: 'sold1k', n: '가게 버거 1,000개 팔기', g: 1000, v: soldSum, w: 30000 },
  { id: 'sold1w', n: '가게 버거 10,000개 팔기', g: 10000, v: soldSum, w: 120000 },
  { id: 'store3', n: '지점 세 곳', g: 3, v: () => state.stores.length, w: 40000 },
  { id: 'store8', n: '지점 여덟 곳', g: 8, v: () => state.stores.length, w: 150000 },
  { id: 'star15', n: '별 15개', g: 15, v: () => state.stars, w: 30000 },
  { id: 'star80', n: '별 80개', g: 80, v: () => state.stars, w: 200000 },
  { id: 'rep90', n: '평판 90점', g: 90, v: () => Math.round(state.rep), w: 50000 },
  { id: 'deco4', n: '벽, 바닥, 네온, 유니폼 바꾸기', g: 4, v: () => Object.keys(DECO).filter(k => deco(k).p).length, w: 40000 },
  { id: 'day30', n: '30일 장사', g: 30, v: () => state.day, w: 50000 },
  { id: 'loan0', n: '빚 없이 현금 1억', g: 100000000, v: () => state.loan ? 0 : state.cash, w: 200000 }
];
const achReady = () => ACH.filter(a => !state.ach[a.id] && a.v() >= a.g);
let achSeen = null;
function checkAch() {
  const r = achReady().map(a => a.id);
  if (achSeen) r.filter(id => !achSeen.has(id)).slice(0, 1).forEach(id => { const a = ACH.find(x => x.id === id); setTimeout(() => pop(`<span class="pop-i">${li('cup')}</span><div><b>${a.n}</b><small>기록에서 ${won(a.w)}을 받을 수 있어요</small></div>`), 900); });
  achSeen = new Set(r);
}
RENDER.book = () => {
  const el = $('#s-book'), tabs = [['reg', '단골'], ['dex', '도감'], ['log', '장사 기록'], ['ach', '업적']], rdy = achReady().length;
  el.innerHTML = `<div class="page"><div class="seg" role="tablist">${tabs.map(([k, n]) => `<button type="button" role="tab" aria-selected="${bookTab === k}" data-p="tab" data-k="${k}">${n}${k === 'ach' && rdy ? `<i>${rdy}</i>` : ''}</button>`).join('')}</div>${BOOK[bookTab]()}</div>`;
};
const BOOK = {
  reg() {
    return `<p class="bk-sum"><b class="num">${REGS.filter(r => regLv(r.id)).length}</b> / ${REGS.length}명</p><div class="reg-grid">${REGS.map(r => { const lv = regLv(r.id), n = (state.reg[r.id] || {}).n || 0; return lv
      ? `<button type="button" class="reg" data-p="reg" data-k="${r.id}">${faceSVG(r.face)}<b>${r.name}</b><small>${r.job}</small>${heartsHTML(lv)}</button>`
      : `<div class="reg no">${faceSVG(['#CFC8BA', '#BDB5A6', r.face[2], '#BDB5A6'], '#E6DFD0')}<b>?</b><small>${r.tip || `${regFavName(r)}를 좋아해요`}</small></div>`; }).join('')}</div>`;
  },
  dex() {
    return `<p class="bk-sum"><b class="num">${dexN('ate')}</b> / ${dexAll().length}가지 먹어 봄</p><div class="dex-grid">${dexAll().map(m => { const o = state.dexm[m.id] || {}, see = o.ate || o.made; return `<div class="dex${see ? '' : ' no'}">${stackHTML(m.recipe, 'tile-stack')}<b>${see ? m.name : '?'}</b><small>${[o.ate ? '먹어 봄' : '', o.made ? '만들어 봄' : ''].filter(Boolean).join(' · ') || (seasonById(m.id) ? '시즌 버거' : '아직')}</small></div>`; }).join('')}</div>`;
  },
  log() {
    const L = state.log.slice(0, 14).reverse(), mx = Math.max(1, ...L.map(l => Math.abs(l.profit))), best = Object.entries(state.soldAll).filter(([id]) => MENU[id]).sort((a, b) => b[1] - a[1]).slice(0, 6), top = best.length ? best[0][1] : 1;
    const sum = L.reduce((a, l) => a + l.profit, 0);
    return `<div class="log-two"><section><h3 class="ph">하루 순이익 <small>최근 ${L.length}일 합계 ${won(sum)}</small></h3>${L.length ? `<div class="bars">${L.map(l => `<div title="${l.day}일차 ${won(l.profit)}"><i class="${l.profit < 0 ? 'neg' : ''}" style="height:${Math.max(3, Math.round(Math.abs(l.profit) / mx * 100))}%"></i><span>${l.day}</span></div>`).join('')}</div><div class="paper log-list">${[...L].reverse().slice(0, 7).map(l => `<div class="row-item"><div class="grow"><b>${l.day}일차</b><small>손님 ${l.served}명 · 놓친 손님 ${l.lost}명 · 매출 ${wonShort(l.revenue || 0)}</small></div><b class="num ${l.profit >= 0 ? 'pos' : 'neg'}">${l.profit >= 0 ? '+' : ''}${wonShort(l.profit)}</b></div>`).join('')}</div>` : '<p class="muted small-p">사장으로 하루 장사를 마치면 여기에 남아요.</p>'}</section>
      <section><h3 class="ph">많이 팔린 버거</h3>${best.length ? `<div class="paper best">${best.map(([id, n], i) => `<div><em>${i + 1}</em>${stackHTML(MENU[id].recipe, 'tiny')}<div class="grow"><b>${esc(MENU[id].name)}</b><span class="q-bar"><i style="width:${Math.round(n / top * 100)}%"></i></span></div><b class="num">${n.toLocaleString()}</b></div>`).join('')}</div>` : '<p class="muted small-p">아직 팔린 버거가 없어요.</p>'}
      <h3 class="ph">지금까지</h3><dl class="paper sums">${[['영업일', state.day + '일차'], ['판 버거', soldSum().toLocaleString() + '개'], ['받은 팁', won(state.tipsTotal || 0)], ['알바로 번 돈', won(state.earned)], ['근무', state.shifts + '번'], ['러시 최고', state.rush.best.toLocaleString() + '점']].map(([a, b]) => `<dt>${a}</dt><dd class="num">${b}</dd>`).join('')}</dl></section></div>`;
  },
  ach() {
    const l = [...ACH].sort((a, b) => (state.ach[a.id] ? 2 : a.v() >= a.g ? 0 : 1) - (state.ach[b.id] ? 2 : b.v() >= b.g ? 0 : 1));
    return `<p class="bk-sum"><b class="num">${Object.keys(state.ach).length}</b> / ${ACH.length}</p><div class="ach-grid">${l.map(a => { const v = Math.max(0, a.v()), done = state.ach[a.id], ok = v >= a.g; return `<div class="ach${done ? ' done' : ok ? ' ok' : ''}"><div class="grow"><b>${a.n}</b><span class="q-bar"><i style="width:${Math.round(clamp(v / a.g, 0, 1) * 100)}%"></i></span><small class="num">${done ? '받았어요' : `${a.g >= 1000000 ? wonShort(Math.min(v, a.g)) : Math.min(v, a.g).toLocaleString()} / ${a.g >= 1000000 ? wonShort(a.g) : a.g.toLocaleString()}`}</small></div>${done ? li('check') : `<button class="btn ${ok ? 'btn-ketchup' : 'btn-line'} btn-sm" type="button" data-p="ach" data-k="${a.id}"${ok ? '' : ' disabled'}>${wonShort(a.w)}</button>`}</div>`; }).join('')}</div>`;
  }
};
function regSheet(id) {
  const r = REGS.find(x => x.id === id), o = state.reg[id], lv = regLv(id), nx = REG_AT[lv];
  $('#sheetTitle').textContent = r.name;
  $('#sheetBody').innerHTML = `<div class="reg-top">${faceSVG(r.face)}<div><b>${r.job}</b><small>좋아하는 메뉴 ${regFavName(r)}</small>${heartsHTML(lv)}</div></div>
    <ol class="reg-say">${r.s.map((t, i) => i < lv ? `<li>${esc(t)}</li>` : `<li class="no">아직 듣지 못한 이야기</li>`).join('')}</ol>
    <p class="muted small-p">${o.n}번 왔어요${nx ? ` · ${nx - o.n}번 더 오면 다음 이야기` : ' · 가장 친한 단골이에요'}</p><div class="pb-safe"></div>`;
  sheet.show();
}

/* ---------- 자리 비운 사이 장사 ---------- */
let away = null;
function awayCheck() {
  const gap = (Date.now() - (+state.seen || Date.now())) / 3600000;
  if (gap < 0.25 || !state.log.length) return;
  const L = state.log.slice(0, 5), avg = L.reduce((a, l) => a + l.profit, 0) / L.length, rev = L.reduce((a, l) => a + (l.revenue || 0), 0) / L.length;
  const h = Math.min(8, gap), amt = Math.round(Math.max(avg * 1.5, rev * 0.12) * h / 8 / 1000) * 1000;
  if (amt >= 1000) away = { h: gap, amt };
}
const gapText = h => h < 1 ? `${Math.round(h * 60)}분` : h < 48 ? `${Math.floor(h)}시간` : `${Math.floor(h / 24)}일`;
setInterval(() => { if (!document.hidden && !away) state.seen = Date.now(); }, 20000);
addEventListener('pagehide', () => { if (!away) state.seen = Date.now(); keepLive(); save(); });
document.addEventListener('visibilitychange', () => { if (document.hidden) { if (!away) state.seen = Date.now(); keepLive(); save(); } else if (!away) { awayCheck(); if (!away) state.seen = Date.now(); else if (current === 'home') RENDER.home(); } });

/* ---------- 사장 모드에 얹기 ---------- */
const liveOrder0 = liveOrder;
liveOrder = function (n) {
  const r = liveOrder0(n);
  if (!r.leave && Math.random() < 0.012) { const l = regPool(); if (l.length) regHit(pick(l).id, 1, 'boss'); }
  return r;
};
const closeDay0 = closeDay;
closeDay = function () {
  Object.entries(live.sold || {}).forEach(([id, n]) => { state.soldAll[id] = (state.soldAll[id] || 0) + n; const x = state.lab.list.find(y => y.id === id); if (x) x.sold = (x.sold || 0) + n; });
  closeDay0(); checkAch(); save();
};
const resetGame0 = resetGame;
resetGame = function () { state.lab.list.forEach(x => { delete MENU[x.id]; }); resetGame0(); achSeen = new Set(); away = null; labDraft = { mid: ['patty', 'cheese'], name: '', price: 0, id: '', tasted: null }; save(); };
const isWide = () => matchMedia('(min-width:900px)').matches || matchMedia('(min-width:600px) and (max-height:520px)').matches;
function moreHTML() {
  const b = (k, i, t, s, p) => `<button type="button" ${p ? `data-p="${p}" data-k="${k}"` : `data-act="panel" data-k="${k}"`}><span class="mi">${li(i)}</span><span><b>${t}</b><small>${s}</small></span></button>`;
  const left = hqLeft('supply') + hqLeft('labor') + hqLeft('marketing'), rdy = achReady().length;
  return `<div class="service-pick more">
    ${b('open', 'chart', '영업 현황', `오늘 매출 ${wonShort(live ? Math.round(live.revenue) : 0)}`)}
    ${b('goal', 'star', '오늘의 목표', `별 ${state.stars}개 · ${rankNow().name}`)}
    ${b('hq', 'gift', '본사 지원', left ? `받을 지원 ${left}개` : '오늘은 다 받았어요')}
    ${b('lab', 'flask', '내 버거', state.lab.list.length ? state.lab.list.map(x => esc(x.name)).join(', ') : '우리 가게만의 버거 만들기', 'go')}
    ${b('deco', 'paint', '가게 꾸미기', '이름, 벽, 바닥, 네온, 유니폼', 'go')}
    ${b('book', 'book', '단골과 기록', rdy ? `받을 업적 ${rdy}개` : `단골 ${REGS.filter(r => regLv(r.id)).length}명`, 'go')}
    ${b('price', 'tag', '가격', '메뉴마다 남는 돈')}
    ${b('loan', 'cash', '대출', state.loan ? `남은 빚 ${wonShort(state.loan)}` : '빚 없음')}
    ${b('review', 'chat', '리뷰', state.reviews.length ? `${state.reviews.length}개` : '아직 없음')}
    ${b('growth', 'bolt', '성장', `사장 Lv.${bossLvOf()} · 알바 Lv.${workLvOf()}`)}
    ${b('help', 'help', '하는 방법', '움직이기, 서빙, 목표')}
    <button type="button" data-act="reset"><span class="mi">${li('redo')}</span><span><b>처음부터</b><small>모든 기록 지우기</small></span></button></div>`;
}
const RENDERboss0 = RENDER.boss;
RENDER.boss = () => { RENDERboss0(); if (isWide() && !bossSheetKey) { bossSheetKey = 'more'; renderBossSheet('more'); } };
const closeBossSheet0 = closeBossSheet;
closeBossSheet = function () { if (isWide() && current === 'boss') { bossSheetKey = 'more'; renderBossSheet('more'); } else closeBossSheet0(); };

/* ---------- 홈과 알바 첫 화면 ---------- */
RENDER.home = () => {
  topChip(`${state.day}일차`); $('#title').textContent = shopName();
  const top = myMenus()[0], rec = top ? top.recipe : ['bun_bottom', 'patty', 'cheese', 'lettuce', 'tomato', 'bun_top'], q = readyCount(), a = achReady().length, regs = REGS.filter(r => regLv(r.id)).length;
  const s0 = state.stores[0];
  $('#s-home').innerHTML = `<div class="page home">
    <div class="hero"><div class="stack hero-stack" aria-hidden="true">${layersHTML(rec, heroPlayed ? Infinity : 0)}</div><h2 class="display">${esc(shopName())}</h2>
      <button class="region-line" type="button" data-act="region">${regionOf().name} ${esc(s0.name)}${state.stores.length > 1 ? ` 외 ${state.stores.length - 1}곳` : ''} · ${rankNow().name}</button></div>
    <div class="home-main">
    ${away ? `<div class="away"><div><b>${gapText(away.h)} 동안 점장이 가게를 지켰어요</b><span class="num">+${won(away.amt)}</span></div><button class="btn btn-mustard" type="button" data-p="away">받기</button></div>` : ''}
    <div class="roles">
      <button class="role" type="button" data-go="boss"><span class="badge-ic" style="background:#F6C3BC">${li('shop')}</span><span><b>사장</b><small>서빙하고, 설비 들이고, 지점 늘리기</small></span><span class="stat num">Lv.${bossLvOf()}<br>${wonShort(state.cash)}</span></button>
      <button class="role" type="button" data-go="work"><span class="badge-ic" style="background:var(--mustard)">${li('pan')}</span><span><b>알바</b><small>주문대로 굽고 쌓아서 내보내기</small></span><span class="stat num">Lv.${workLvOf()}<br>최고 ${state.best}개</span></button>
      <button class="role" type="button" data-go="guest"><span class="badge-ic" style="background:#BFE0B5">${li('bag')}</span><span><b>손님</b><small>골라 먹고 별점 남기기</small></span><span class="stat num">지갑<br>${won(state.wallet)}</span></button>
    </div>
    <div class="tiles">
      <button type="button" data-p="go" data-k="rush">${li('flame')}<b>러시 타임</b><small class="num">${state.rush.best ? `최고 ${state.rush.best.toLocaleString()}` : '빨리 쌓기'}</small></button>
      <button type="button" data-p="go" data-k="lab">${li('flask')}<b>내 버거</b><small>${top ? esc(top.name) : '새로 만들기'}</small></button>
      <button type="button" data-p="go" data-k="book">${li('book')}<b>단골과 기록</b><small>단골 ${regs}명</small>${a ? `<i>${a}</i>` : ''}</button>
      <button type="button" data-p="go" data-k="deco">${li('paint')}<b>꾸미기</b><small>${deco('wall').n} 벽</small></button>
      <button type="button" data-act="quest">${li('target')}<b>출석과 퀘스트</b><small>${q ? `받을 보상 ${q}개` : '오늘 할 일'}</small>${q ? `<i>${q}</i>` : ''}</button>
      <button type="button" data-p="stamp">${li('badge')}<b>도장 쿠폰</b><small class="num">${state.stamp.coupon ? `무료 ${state.stamp.coupon}장` : `${state.stamp.n} / 10`}</small></button>
    </div></div></div>`;
  heroPlayed = true;
};
const RENDERwork0 = RENDER.work;
RENDER.work = () => {
  if (shift) return RENDERwork0();
  $('#main').classList.remove('game-mode');
  $('#s-work').innerHTML = `<div class="page two">
    <section class="pcol">
      <button class="rush-card" type="button" data-p="go" data-k="rush"><span>${li('flame')}</span><b>러시 타임</b><small>셋을 놓칠 때까지, 점점 빨라져요</small><em class="num">${state.rush.best ? `최고 ${state.rush.best.toLocaleString()}` : '처음 하기'}</em></button>
      <h3 class="ph">근무하기 <small>${WORK.seconds}초 · 시급 ${won(WORK.wage)}${tipBonusPct() ? ` · 팁 +${tipBonusPct()}%` : ''}</small></h3>
      <div class="part-grid one">${Object.entries(WORK_PARTS).map(([k, p]) => `<button class="part-card" type="button" data-act="start" data-k="${k}"><span class="part-ic">${li({ burger: 'burger', stock: 'box', counter: 'bell' }[k])}</span><span><b>${p.name}</b><small>${p.desc}</small></span></button>`).join('')}</div>
    </section><section class="pcol">
      <h3 class="ph">내 실력 <small>지갑 ${won(state.wallet)}</small></h3>
      <button class="paper stat-card" type="button" data-act="wstat">${WSTAT.map(s => `<span>${s.name}<i style="--v:${wsLv(s.k) * 10}%"></i><b class="num">${wsLv(s.k)}</b></span>`).join('')}<em>키우기</em></button>
      <div class="status-row"><div><b class="num">${state.shifts}번</b><span>근무</span></div><div><b class="num">${state.best}개</b><span>최고 완벽 서빙</span></div><div><b class="num">${wonShort(state.earned)}</b><span>번 돈</span></div></div>
    </section></div>`;
};

/* ---------- 도장 쿠폰: 버거 열 개에 하나 무료 ---------- */
function couponOff() { if (!guest.coupon || !state.stamp.coupon) return 0; const l = guest.cart.filter(it => MENU[it.menu]).map(itemPrice); return l.length ? Math.max(...l) : 0; }
function stampSheet() {
  $('#sheetTitle').textContent = '도장 쿠폰';
  $('#sheetBody').innerHTML = `<div class="stamp">${Array.from({ length: 10 }, (_, i) => `<span class="${i < state.stamp.n ? 'on' : ''}">${i < state.stamp.n ? stackHTML(['bun_bottom', 'patty', 'cheese', 'bun_top'], 'tiny') : i + 1}</span>`).join('')}</div>
    <p class="small-p">손님으로 버거를 하나 먹을 때마다 도장 하나, 열 개면 가장 비싼 버거 하나가 무료예요.</p><p class="small-p"><b>무료 쿠폰 ${state.stamp.coupon}장</b> · 지금까지 ${state.stamp.used}장 썼어요</p>
    <button class="btn btn-ketchup w-100 py-2" type="button" data-p="go" data-k="guest">먹으러 가기</button><div class="pb-safe"></div>`;
  sheet.show();
}
const renderCart0 = renderCart;
renderCart = function () {
  renderCart0();
  const el = $('#guestCart'), burgers = guest.cart.some(it => MENU[it.menu]);
  if (el && burgers && state.stamp.coupon) el.querySelector('.t-sum').insertAdjacentHTML('afterend', `<button class="btn btn-line cp${guest.coupon ? ' on' : ''}" type="button" data-p="coupon" aria-pressed="${!!guest.coupon}">무료 쿠폰</button>`);
};
const pay0 = pay;
pay = function () {
  const ids = guest.cart.map(it => it.menu).filter(id => MENU[id]), use = couponOff() > 0, w = state.wallet;
  pay0();
  if (guest.phase !== 'kitchen' || state.wallet === w && !use) return;
  if (use) { state.stamp.coupon--; state.stamp.used++; guest.coupon = false; }
  ids.forEach(id => taste(id, 'ate'));
  state.stamp.n += ids.length; while (state.stamp.n >= 10) { state.stamp.n -= 10; state.stamp.coupon++; setTimeout(() => pop(`<span class="pop-i">${li('badge')}</span><div><b>도장 열 개!</b><small>다음 버거 하나는 무료예요</small></div>`), 600); }
  save(); checkAch();
};

/* ---------- 누르기 ---------- */
document.addEventListener('click', e => {
  const b = e.target.closest('[data-p]'); if (!b || b.disabled) return;
  const a = b.dataset.p, k = b.dataset.k, d = labDraft;
  if (a === 'rush') return;
  if (a === 'go') { Sound.ui(); if (sheetEl.classList.contains('show')) sheet.hide(); setTimeout(() => go(k), sheetEl.classList.contains('show') ? 260 : 0); }
  else if (a === 'back') history.back();
  else if (a === 'away') { state.cash += away.amt; away = null; state.seen = Date.now(); Sound.cash(); save(); RENDER.home(); toast('가게 현금에 넣었어요'); }
  else if (a === 'stamp') { Sound.ui(); stampSheet(); }
  else if (a === 'coupon') { guest.coupon = !guest.coupon; Sound.pop(); renderCart(); }
  else if (a === 'rush-go') startRush();
  else if (a === 'lab-add') { if (d.mid.length >= 11) { Sound.fail(); return toast('더 쌓으면 무너져요'); } d.mid.push(k); d.tasted = null; Sound.tap(d.mid.length); reLab(true); }
  else if (a === 'lab-undo') { d.mid.pop(); d.tasted = null; Sound.pop(); reLab(); }
  else if (a === 'lab-clear') { d.mid = []; d.tasted = null; Sound.dump(); reLab(); }
  else if (a === 'lab-taste') { d.tasted = labTaste(d.mid); d.price = labFair(d.mid, d.tasted.score); if (!d.name) d.name = labIdea(d.mid); if (d.tasted.score >= 80) Sound.perfect(); else if (d.tasted.score >= 45) Sound.ok(); else Sound.wrong(); reLab(); }
  else if (a === 'lab-idea') { d.name = labIdea(d.mid); $('#labName').value = d.name; Sound.ui(); }
  else if (a === 'lab-go') labGo();
  else if (a === 'lab-edit') {
    const x = state.lab.list.find(y => y.id === k); if (!x) return; Sound.ui();
    dialog(esc(x.name), '<p class="mb-0">고치는 값은 받지 않아요.</p>', [{ label: '재료와 가격 고치기', cls: 'btn-ketchup', fn: () => { labDraft = { mid: [...x.mid], name: x.name, price: x.price, id: x.id, tasted: labTaste(x.mid) }; RENDER.lab(); $('#main').scrollTop = 0; } }, { label: x.on ? '잠시 안 팔기' : '다시 팔기', fn: () => { x.on = !x.on; save(); RENDER.lab(); } }, { label: '메뉴에서 빼기', fn: () => { state.lab.list = state.lab.list.filter(y => y !== x); guest.cart = guest.cart.filter(it => it.menu !== x.id); save(); RENDER.lab(); toast(`${x.name}을 뺐어요`); } }, { label: '닫기' }]);
  }
  else if (a === 'lab-share') { const x = state.lab.list.find(y => y.id === k); if (x) shareCanvas(labCard(x), x.name); }
  else if (a === 'deco') setDeco(k, b.dataset.v);
  else if (a === 'shop-name') { state.shop = ($('#shopName').value || '').trim().slice(0, 10); save(); Sound.fanfare(); toast(`간판을 「${shopName()}」으로 달았어요`); RENDER.deco(); }
  else if (a === 'tab') { bookTab = k; Sound.ui(); RENDER.book(); }
  else if (a === 'reg') { Sound.ui(); regSheet(k); }
  else if (a === 'ach') { const x = ACH.find(y => y.id === k); if (x && !state.ach[k] && x.v() >= x.g) { state.ach[k] = state.day; state.wallet += x.w; Sound.fanfare(); save(); checkAch(); toast(`지갑 +${won(x.w)}`); RENDER.book(); } }
});
function reLab(drop) { const y = $('#main').scrollTop; RENDER.lab(); $('#main').scrollTop = y; if (drop) { const l = document.querySelectorAll('.lab-stack .layer'), x = l[l.length - 2]; if (x) x.classList.add('drop'); } }
document.addEventListener('pointerdown', e => { const b = e.target.closest('[data-p="rush"]'); if (b) { e.preventDefault(); rushTap(b.dataset.k); } });
document.addEventListener('input', e => {
  if (e.target.id === 'labName') labDraft.name = e.target.value;
  if (e.target.id === 'labPrice') { labDraft.price = +e.target.value; $('#labPriceT').textContent = won(labDraft.price); labHint(); }
});
document.addEventListener('keydown', e => {
  if (e.target.closest && e.target.closest('input,textarea') || e.metaKey || e.ctrlKey) return;
  if (current === 'rush' && rush) {
    if (rush.over && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); return startRush(); }
    const i = RUSH_KEYS.indexOf(e.key); if (i >= 0 && rush.ings && rush.ings[i]) { e.preventDefault(); rushTap(rush.ings[i]); }
  } else if (e.key === ' ' && (current === 'boss' || current === 'work' && shift)) {
    if (e.target.closest && e.target.closest('button')) return; const b = $(current === 'boss' ? '#bossA' : '#workA'); if (b) { e.preventDefault(); b.click(); }
  } else if (current === 'work' && shift && shift.part === 'burger' && W && activeOrder()) {
    const i = RUSH_KEYS.indexOf(e.key);
    if (i >= 0 && W.ing && W.ing[i]) { e.preventDefault(); W.ing[i].click(); }
    else if (e.key === 'Enter') { e.preventDefault(); const b = document.querySelector('#s-work [data-act="serve"]'); if (b) b.click(); }
    else if (e.key === 'Backspace') { e.preventDefault(); undoLayer(); }
  }
});

/* ---------- 뒤로 가기: 열린 창부터 닫는다 ---------- */
let navBusy = 0;
const ovOpen = () => dlgEl.classList.contains('show') ? 'dlg' : sheetEl.classList.contains('show') ? 'sheet' : (bossSheetKey && !isWide() && current === 'boss') ? 'boss' : '';
function ovPush() { if (!(history.state && history.state.ov)) history.pushState({ ov: 1 }, ''); }
function ovPop() { setTimeout(() => { if (!ovOpen() && history.state && history.state.ov) { navBusy = 1; history.back(); } }, 30); }
dlgEl.addEventListener('shown.bs.modal', ovPush); sheetEl.addEventListener('shown.bs.offcanvas', ovPush);
dlgEl.addEventListener('hidden.bs.modal', ovPop); sheetEl.addEventListener('hidden.bs.offcanvas', ovPop);
const openBossSheet0 = openBossSheet;
openBossSheet = function (k) { openBossSheet0(k); if (!isWide()) ovPush(); };
const closeBossSheet1 = closeBossSheet;
closeBossSheet = function () { closeBossSheet1(); if (!isWide()) ovPop(); };
addEventListener('popstate', () => {
  if (navBusy) { navBusy = 0; return; }
  const o = ovOpen();
  if (o === 'dlg') dlg.hide(); else if (o === 'sheet') sheet.hide(); else if (o === 'boss') closeBossSheet1();
  else if (history.state && history.state.ov) history.back();
});

/* ---------- 시작 ---------- */
const route0 = route;
route = function () {
  const was = current;
  route0();
  if (was === 'rush' && current !== 'rush' && rush && !rush.over) endRush();
  if (was === 'deco' && current !== 'deco' && decoScene) { decoScene.stop(); decoScene = null; }
  $('#app').dataset.r = current;
  $('#main').classList.toggle('game-mode', current === 'boss' || current === 'rush' || (current === 'work' && !!shift));
};
let wideWas = isWide();
addEventListener('resize', () => { const w = isWide(); if (w !== wideWas) { wideWas = w; if (current === 'boss') { bossSheetKey = w ? 'more' : null; RENDER.boss(); } } });
icoWatch.observe(document.body, { childList: true, subtree: true });
icoSwap(document.body);
awayCheck(); achSeen = new Set(achReady().map(a => a.id));
applyHQPrices();
addEventListener('hashchange', () => route());
route();
if (!away) state.seen = Date.now();
save();
/* 첫 실행: 권역과 1호점을 미리 채워 둔 채로 안내 */
if (firstRun) setTimeout(() => { try { openRegionSheet(true); } catch (e) {} }, 500);
if ('serviceWorker' in navigator && (location.protocol === 'https:' || /^(localhost|127\.0\.0\.1)$/.test(location.hostname))) addEventListener('load', () => navigator.serviceWorker.register('./sw.js', { scope: './' }).catch(() => {}));
