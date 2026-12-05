// Everyone drawn on the gothic hero sheet: the ten villains of Sword Qi as the bosses, their men (the same sheet in
// other colours with other hats and weapons) as the rank and file, and the townsfolk who carry a sword or a badge.
import { VILLAINS } from './cast.js';

const hair = (a, b, c) => [a, b, c];
const P = (o) => o;
// blades: see cast.js drawBlade. Rank-and-file weapons
const DAO = { len: 26, w: 2, curve: 3, edge: '#e8eef6', body: '#8a96a8', guard: '#6a5a3a', gw: 2, hilt: 5, grip: '#3a2414' };
const RUSTY = { len: 24, w: 2, curve: 2, edge: '#c8c0b0', body: '#7a6e60', guard: '#4a3a2a', gw: 2, hilt: 5, grip: '#2a1a10' };
const SPEAR = { len: 9, shaft: 30, w: 2, curve: 0, edge: '#f0f4f8', body: '#9aa4b0', guard: '#c02020', gw: 2, hilt: 12, grip: '#6a4a2a', pommel: '#8a96a4' };
const STAFF = { len: 0, shaft: 34, w: 2, curve: 0, edge: '#c89a5a', body: '#8a6234', guard: '#c89a5a', gw: 1, hilt: 12, grip: '#8a6234', pommel: '#c8a040' };
const CLUB = { len: 14, w: 3, curve: 0, square: true, edge: '#8a6a44', body: '#6a4a2a', back: '#4a3018', guard: '#4a3018', gw: 1, hilt: 4, grip: '#3a2414' };
const SHORT = { len: 16, w: 2, curve: 3, edge: '#e0e4f0', body: '#3a3e4c', guard: '#1a1a22', gw: 1.5, hilt: 3, grip: '#14141a' };
const NEEDLE = { len: 32, w: 1, curve: 0, edge: '#ffffff', body: '#b0b8d0', guard: '#c8a040', gw: 1, hilt: 4, grip: '#4a2a1a' };
const SCIM = { len: 26, w: 2, curve: 5, edge: '#fff4e0', body: '#c8b090', guard: '#c09040', gw: 2, hilt: 4, grip: '#3a2814' };
const BOW = { bow: true, len: 0, w: 1, edge: '#6a4a2a', body: '#6a4a2a', guard: '#6a4a2a', gw: 0, hilt: 0, grip: '#3a2414' };
export const BLADES = { DAO, RUSTY, SPEAR, STAFF, CLUB, SHORT, NEEDLE, SCIM, BOW };

// palette roles: hair, skin, cloak, metal, leather, cloth (see cast.js)
const SKIN = ['#f0b88a', '#c88454', '#8a5430'], SKIN2 = ['#e0a878', '#b07448', '#7a4628'];
export const GRUNTS = {
  pirate: { name: '水寇', pal: P({ hair: hair('#3a3a44', '#24242c', '#16161c'), skin: SKIN2, cloak: ['#3a5a7a', '#22384e', '#1a2c3e'], metal: ['#a0a8b0', '#6a7280', '#4a505a', '#363a42'], leather: ['#2a1e16', '#2a1e16'], cloth: ['#141820', '#2a3444', '#4a5a6e'], eye: '#ffd040' }),
    acc: [['cap', { c: hair('#3a3a44', '#24242c', '#16161c') }], ['headband', { c: ['#c02a2a', '#801818'], len: 6 }], ['stubble', { c: '#1a1414' }]], blade: DAO, pose: 'shoulder' },
  bandit: { name: '山賊', pal: P({ hair: SKIN, skin: SKIN, cloak: ['#6a5034', '#3e2c1c', '#2e2014'], metal: ['#8a8a8e', '#5a5a60', '#3e3e44', '#2c2c30'], leather: ['#2a1c10', '#2a1c10'], cloth: ['#1a1410', '#3e3024', '#5e4a38'], eye: '#ffd040' }),
    acc: [['bald', { c: ['#f8c89a', '#c88454', '#8a5430'] }], ['beard', { c: ['#3a2a20', '#1a1410'] }]], blade: RUSTY, pose: 'shoulder' },
  thug: { name: '地痞', pal: P({ hair: hair('#5a4636', '#3e3026', '#2a2019'), skin: SKIN, cloak: ['#7a6a4a', '#4a3e2a', '#3a301e'], metal: ['#8a7a6a', '#5a4e44', '#3e362e', '#2c2620'], leather: ['#2a1c10', '#2a1c10'], cloth: ['#1e1a14', '#4a4030', '#6e604a'], eye: '#f0f0f0' }),
    acc: [['strands', { c: ['#7a6450', '#3e3026'] }], ['stubble', { c: '#2a2018' }]], blade: CLUB, pose: 'shoulder' },
  spear: { name: '槍兵', pal: P({ hair: hair('#2a2420', '#1a1614', '#0e0c0a'), skin: SKIN, cloak: ['#7a2a1a', '#4a160e', '#3a100a'], metal: ['#b8c0c8', '#7a8490', '#525a64', '#3a4048'], leather: ['#2a1a10', '#2a1a10'], cloth: ['#14181c', '#3a424a', '#6a747e'], eye: '#ffcc30' }),
    acc: [['helmet', { c: ['#b8c0c8', '#7a8490', '#3a4048'], plume: ['#c01818', '#ff4a3a'] }]], blade: SPEAR, pose: 'pole', reach: 58 },
  archer: { name: '弓手', pal: P({ hair: hair('#3a2c20', '#261c14', '#18120c'), skin: SKIN, cloak: ['#4a6a3a', '#2a4022', '#20321a'], metal: ['#a09078', '#6e6250', '#4a4236', '#363026'], leather: ['#2a1c10', '#2a1c10'], cloth: ['#141a10', '#34402a', '#566a44'], eye: '#ffe080' }),
    acc: [['scarf', { c: ['#6a5a3a', '#9a8a5a'], len: 6 }], ['strawhat', { c: ['#c8a868', '#9a7a3e', '#5e4420'] }]], blade: BOW, pose: 'point', ranged: true },
  assassin: { name: '刺客', pal: P({ hair: hair('#2a2230', '#141018', '#0a080e'), skin: ['#e0b090', '#b07a5a', '#7a4a34'], cloak: ['#2a2a3a', '#14141e', '#0e0e16'], metal: ['#6a6a7a', '#44444e', '#2a2a32', '#1e1e24'], leather: ['#14141a', '#14141a'], cloth: ['#08080c', '#1e1e28', '#34344a'], eye: '#ff3a3a' }),
    acc: [['hood', { c: ['#34344a', '#1c1c28', '#0e0e16'] }], ['mask', { c: ['#121218', '#24242e'], tails: false }]], blade: SHORT, pose: 'reverse', fast: true },
  agent: { name: '東廠番子', pal: P({ hair: hair('#2a2430', '#18141e', '#0e0a12'), skin: ['#f4e0d0', '#d0b0a0', '#a08070'], cloak: ['#8a5a2a', '#5a3a18', '#462c12'], metal: ['#e0c070', '#a08030', '#6e5420', '#4e3a14'], leather: ['#2a1a0e', '#2a1a0e'], cloth: ['#1a120a', '#4a3420', '#7a5a38'], eye: '#ff4050' }),
    acc: [['eunuchhat', { c: ['#2a1a10', '#a08030', '#c02030'] }]], blade: NEEDLE, pose: 'point', fast: true },
  monk: { name: '血衣武僧', pal: P({ hair: ['#e8c0a0', '#b8846a', '#7e5444'], skin: ['#e8c0a0', '#b8846a', '#7e5444'], cloak: ['#b84a1a', '#7a2a0e', '#5e200a'], metal: ['#c8a050', '#8a6a20', '#5e4410', '#42300a'], leather: ['#3a1408', '#3a1408'], cloth: ['#2a0e06', '#5a2410', '#8a4020'], eye: '#ff3030' }),
    acc: [['bald', { c: ['#f8d8b8', '#b8846a', '#7e5444'] }], ['monkdots', { c: '#a8664c' }]], blade: STAFF, pose: 'pole', reach: 52 },
  soldier: { name: '黑風寨兵', pal: P({ hair: hair('#1a1614', '#100e0c', '#080606'), skin: SKIN2, cloak: ['#2a2a2e', '#141416', '#0e0e10'], metal: ['#7a7a84', '#4a4a52', '#2e2e34', '#202024'], leather: ['#1a1410', '#1a1410'], cloth: ['#0c0c0e', '#26262c', '#40404a'], eye: '#ff6030' }),
    acc: [['helmet', { c: ['#5a5a64', '#3a3a42', '#1e1e24'] }], ['beard', { c: ['#2a2420', '#141210'] }]], blade: { ...DAO, len: 28, w: 3, body: '#5a6070', edge: '#c8ccd8' }, pose: 'shoulder' },
  sand: { name: '狂沙馬賊', pal: P({ hair: hair('#3a2a1c', '#241a12', '#160f0a'), skin: ['#d89a6a', '#a86a3e', '#6e4224'], cloak: ['#a8643a', '#6a3a1e', '#542c16'], metal: ['#d0a860', '#9a7838', '#6a5020', '#4a3810'], leather: ['#3a2814', '#3a2814'], cloth: ['#241a10', '#54402a', '#8a7048'], eye: '#ffe6a0' }),
    acc: [['turban', { c: ['#e8d0a0', '#c0a070', '#8a6a3c', '#2060c0'] }], ['mask', { c: ['#8a6a4a', '#a88a5a'] }]], blade: SCIM, pose: 'side' },
  thief: { name: '小偷', pal: P({ hair: hair('#3a3028', '#241e18', '#16120e'), skin: SKIN, cloak: ['#5a5a4a', '#36362c', '#2a2a22'], metal: ['#8a8a7a', '#5a5a4e', '#3e3e36', '#2c2c26'], leather: ['#2a1c10', '#2a1c10'], cloth: ['#1a1a14', '#3a3a2e', '#5a5a48'], eye: '#f0f0f0' }),
    acc: [['cap', { c: hair('#3a3028', '#241e18', '#16120e') }], ['mask', { c: ['#3a3a30', '#5a5a4a'] }]], blade: SHORT, pose: 'reverse', fast: true },
};
// rank-and-file stats (chapter scaling in game.js). kind: human / beast; ai: melee / spear / archer / fast / beast
export const ETYPES = {
  pirate: { kind: 'human', ai: 'melee', hp: 42, atk: 8, spd: 58, exp: 10, gold: 6 },
  bandit: { kind: 'human', ai: 'melee', hp: 48, atk: 9, spd: 52, exp: 12, gold: 7 },
  thug: { kind: 'human', ai: 'melee', hp: 34, atk: 7, spd: 60, exp: 8, gold: 8, flee: 0.6 },
  spear: { kind: 'human', ai: 'spear', hp: 58, atk: 11, spd: 46, exp: 15, gold: 9 },
  archer: { kind: 'human', ai: 'archer', hp: 34, atk: 9, spd: 50, exp: 13, gold: 8 },
  assassin: { kind: 'human', ai: 'fast', hp: 38, atk: 10, spd: 82, exp: 16, gold: 10 },
  agent: { kind: 'human', ai: 'fast', hp: 48, atk: 11, spd: 76, exp: 18, gold: 12 },
  monk: { kind: 'human', ai: 'spear', hp: 64, atk: 11, spd: 48, exp: 18, gold: 9 },
  soldier: { kind: 'human', ai: 'melee', hp: 66, atk: 12, spd: 54, exp: 20, gold: 12 },
  sand: { kind: 'human', ai: 'melee', hp: 50, atk: 10, spd: 64, exp: 15, gold: 11 },
  thief: { kind: 'human', ai: 'thief', hp: 30, atk: 6, spd: 90, exp: 10, gold: 0 },
  wolf: { kind: 'beast', ai: 'beast', sprite: 'wolfGrey', hp: 30, atk: 8, spd: 95, exp: 9, gold: 0, name: '山狼' },
  wwolf: { kind: 'beast', ai: 'beast', sprite: 'wolf', hp: 40, atk: 10, spd: 100, exp: 12, gold: 0, name: '雪狼' },
  dog: { kind: 'beast', ai: 'beast', sprite: 'hound', hp: 24, atk: 6, spd: 88, exp: 6, gold: 0, name: '野狗' },
};

// ---- bosses: the Sword Qi villains, with what they say, how they fight and how it ends for them
const VIL = Object.fromEntries(VILLAINS.map((v) => [v.id, v]));
export const BOSSES = {
  liwugui: { v: 'li_gui', hp: 300, atk: 12, spd: 70, moves: ['slash', 'dash', 'slash'], fate: 'cut', music: 'boss2', exp: 120, gold: 120,
    line: ['哪來的野小子？', '這碼頭，現在姓黑風！'], drop: 'token1' },
  helian: { v: 'lang', hp: 420, atk: 14, spd: 72, moves: ['slash', 'summon', 'leap'], fate: 'cut', music: 'boss', exp: 180, gold: 150, summon: 'wolf',
    line: ['中原人，你聽——', '狼在笑你。'], drop: 'token2' },
  liuruyan: { v: 'she', hp: 460, atk: 15, spd: 74, moves: ['darts', 'slash', 'cloud'], fate: 'flee', music: 'boss2', exp: 240, gold: 220,
    line: ['小哥長得真俊，', '可惜——要死了。'], drop: 'antidote' },
  yewusheng: { v: 'ye_ws', hp: 520, atk: 17, spd: 90, moves: ['teleport', 'dash', 'darts'], fate: 'cut', music: 'boss', exp: 300, gold: 260,
    line: ['雨夜，', '殺人天。'], drop: 'ledger' },
  shaqianli: { v: 'sha', hp: 640, atk: 18, spd: 80, moves: ['spin', 'dash', 'leap'], fate: 'cut', music: 'boss2', exp: 380, gold: 320,
    line: ['沙子會埋掉一切，', '包括你。'], drop: 'letter' },
  liaochen: { v: 'liao', hp: 760, atk: 20, spd: 62, moves: ['slash', 'fire', 'leap'], fate: 'kneel', music: 'boss', exp: 460, gold: 360,
    line: ['阿彌陀佛——', '施主，貧僧送你往生。'], drop: 'sutra' },
  caowushang: { v: 'cao', hp: 860, atk: 22, spd: 92, moves: ['thrust', 'darts', 'teleport', 'qi'], fate: 'cut', music: 'boss2', exp: 560, gold: 420,
    line: ['咱家等你很久了。', '燈會好看嗎？'], drop: 'seal' },
  tuoba: { v: 'tuoba', hp: 900, atk: 23, spd: 60, moves: ['thrust', 'spin', 'leap'], fate: 'kneel', music: 'boss', exp: 600, gold: 400,
    line: ['黑風寨的門，', '從不為活人打開。'] },
  leibatian: { v: 'lei_ba', hp: 1050, atk: 25, spd: 66, moves: ['slash', 'leap', 'summon', 'spin'], fate: 'cut', music: 'boss', exp: 700, gold: 500, summon: 'soldier',
    line: ['十年前那把火沒燒死我，', '今天輪到你！'] },
  moqianqiu: { v: 'mo_qq', hp: 1300, atk: 27, spd: 84, moves: ['qi', 'teleport', 'dash', 'slash', 'swords'], fate: 'cut', music: 'final', exp: 0, gold: 0, final: true,
    line: ['白鹿那老東西的徒兒？', '好，讓我看看他教出了什麼。'] },
};
export function bossSpec(id) { const B = BOSSES[id]; return { ...VIL[B.v], ...B, id }; }

// ---- townsfolk on the hero sheet (no blade unless they carry one)
export const NPC_CHARS = {
  npc_quan: { name: '石老拳師', pal: { hair: ['#d8d8dc', '#a8a8b0', '#78787e'], skin: ['#f0b88a', '#c88454', '#8a5430'], cloak: ['#5a6a7a', '#36424e', '#2a343e'], metal: ['#a09078', '#6e6250', '#4a4236', '#363026'], leather: ['#2a1c10', '#2a1c10'], cloth: ['#1a1a1e', '#3a3a44', '#5a5a66'], eye: '#3a2a2a' },
    acc: [['cap', { c: ['#e8e8ec', '#b0b0b8', '#7a7a82'] }], ['topknot', { c: ['#f0f0f4', '#b0b0b8'] }], ['beard', { c: ['#e0e0e6', '#9a9aa2'] }]], unarmed: true },
  npc_zhao: { name: '趙捕快', pal: { hair: ['#3a2c20', '#261c14', '#18120c'], skin: SKIN, cloak: ['#2a2a34', '#18181e', '#121216'], metal: ['#c02a2a', '#8a1a1a', '#5a1010', '#400a0a'], leather: ['#1a1410', '#1a1410'], cloth: ['#14141a', '#2a2a36', '#4a4a5a'], eye: '#2a1a14' },
    acc: [['eunuchhat', { c: ['#1a1a1e', '#c02a2a', '#c02a2a'] }], ['stubble', { c: '#2a2018' }]], blade: DAO, pose: 'down' },
  npc_dojo: { name: '武館館主', pal: { hair: ['#2a2420', '#1a1614', '#0e0c0a'], skin: SKIN, cloak: ['#e8e0d0', '#b8b0a0', '#9a9284'], metal: ['#c8a040', '#8a6a20', '#5e4410', '#42300a'], leather: ['#2a1c10', '#2a1c10'], cloth: ['#1a1a1e', '#3a3a44', '#5a5a66'], eye: '#2a1a14' },
    acc: [['cap', { c: ['#3a3430', '#1a1614', '#0e0c0a'] }], ['topknot', { c: ['#3a3430', '#1a1614'], pin: '#c8a040' }], ['beard', { c: ['#2a2420', '#141210'] }]], unarmed: true },
  npc_zhou: { name: '周知縣', pal: { hair: ['#3a3a40', '#24242a', '#16161a'], skin: ['#f4d4b4', '#d0a07a', '#9a6a4a'], cloak: ['#3a5a9a', '#24386a', '#1c2c54'], metal: ['#e0c070', '#a08030', '#6e5420', '#4e3a14'], leather: ['#1a1410', '#1a1410'], cloth: ['#14182a', '#2a3456', '#4a5a8a'], eye: '#2a1a14' },
    acc: [['eunuchhat', { c: ['#121218', '#121218', '#e0c070'] }], ['goatee', { c: ['#3a3a40', '#1a1a20'] }]], unarmed: true },
  npc_vet: { name: '老兵', pal: { hair: ['#9a9aa0', '#6a6a70', '#44444a'], skin: SKIN2, cloak: ['#6a3a2a', '#42221a', '#341a14'], metal: ['#8a8a8e', '#5a5a60', '#3e3e44', '#2c2c30'], leather: ['#2a1c10', '#2a1c10'], cloth: ['#1a1410', '#3e3024', '#5e4a38'], eye: '#2a1a14' },
    acc: [['cap', { c: ['#aaaab0', '#6a6a70', '#44444a'] }], ['eyepatch', { c: '#0c0a0c' }], ['stubble', { c: '#6a6a70' }]], blade: SPEAR, pose: 'pole' },
  npc_han: { name: '韓烈校尉', pal: { hair: ['#2a2420', '#1a1614', '#0e0c0a'], skin: SKIN2, cloak: ['#9a1818', '#580c0c', '#440a0a'], metal: ['#dce4ec', '#8a96a4', '#58626e', '#3e464e'], leather: ['#2a1a10', '#2a1a10'], cloth: ['#14181c', '#3a424a', '#6a747e'], eye: '#2a1a14' },
    acc: [['helmet', { c: ['#dce4ec', '#8a96a4', '#4a525c'], plume: ['#c01818', '#ff4a3a'] }], ['stubble', { c: '#1a1410' }]], blade: { len: 30, w: 2, curve: 0, edge: '#f0f4f8', body: '#8a96a4', guard: '#c8a040', gw: 2, hilt: 5, grip: '#3a2010' }, pose: 'down' },
  npc_monk: { name: '慧明老和尚', pal: { hair: ['#ecc4a0', '#b8846a', '#7e5444'], skin: ['#ecc4a0', '#b8846a', '#7e5444'], cloak: ['#c8a050', '#8a6a2a', '#6a501e'], metal: ['#8a6a4a', '#6a4a2a', '#4a3018', '#341e0c'], leather: ['#3a2a14', '#3a2a14'], cloth: ['#3a3a40', '#5a5a64', '#8a8a96'], eye: '#2a1a14' },
    acc: [['bald', { c: ['#fcdcbc', '#b8846a', '#7e5444'] }], ['monkdots', { c: '#a8664c' }], ['beard', { c: ['#f0f0f4', '#b0b0b8'] }], ['beads', { c: ['#3a1a10', '#6a3a1a', '#e0c060'] }]], unarmed: true },
  npc_gu: { name: '顧長歌', pal: { hair: ['#c8c8d0', '#9898a2', '#6a6a74'], skin: SKIN, cloak: ['#3a3a4a', '#22222c', '#1a1a22'], metal: ['#c8b080', '#8a7448', '#5e4e2e', '#42361e'], leather: ['#1a1410', '#1a1410'], cloth: ['#14141a', '#2a2a36', '#4a4a5a'], eye: '#2a1a14' },
    acc: [['longhair', { c: ['#d0d0d8', '#9898a2', '#6a6a74'], len: 10 }], ['cap', { c: ['#d0d0d8', '#9898a2', '#6a6a74'] }], ['topknot', { c: ['#e0e0e8', '#a0a0aa'], pin: '#c8b080' }], ['beard', { c: ['#d8d8e0', '#9898a2'] }]],
    blade: { len: 34, w: 2, curve: 0, edge: '#f0f4f8', body: '#8a96a4', guard: '#c8b080', gw: 2, hilt: 5, grip: '#3a2010', tassel: '#c02020' }, pose: 'down' },
};
