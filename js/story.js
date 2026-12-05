// The story: who says what, side tasks, shops and what each victory opens. Steps are run by ui.js:
//   { who, text }  a line (who: 'me', 'npc', or { name, look | hero | boss })     { narr }  narration
//   { choice: [[label, steps], ...] }   { do: fn }   { shop: kind }   { inn: true }   { card: { title, sub } }   { cols }
import { S, G, toast, gainExp, startArena, maxHp, maxQi, persist } from './game.js';
import { MAPS } from './world.js';
import { HEROES } from './cast.js';

const me = (text) => ({ who: 'me', text });
const npc = (text) => ({ who: 'npc', text });
const narr = (text) => ({ narr: text });
const act = (fn) => ({ do: fn });
const name = () => HEROES[S.hero].name;
const flag = (f) => act(() => { S.flags[f] = true; });
const money = (n) => act(() => { S.gold += n; toast('獲得 ' + n + ' 兩銀子'); });
const give = (id, n = 1) => act(() => { S.items[id] = (S.items[id] || 0) + n; toast('獲得 ' + ITEMS[id].name + ' ×' + n); });
const exp = (n) => act(() => gainExp(n));
const learn = (id) => act(() => { S.techs[id] = true; G.events.push({ type: 'learn', id }); });
const startQ = (id) => act(() => { if (!S.quests[id]) { S.quests[id] = 'active'; S.qStart = S.qStart || {}; S.qStart[id] = { ...S.kills }; toast('接下任務：' + QUESTS[id].title, 3); G.events.push({ type: 'respawnTags' }); } });
const doneQ = (id) => act(() => { S.quests[id] = 'done'; toast('完成任務：' + QUESTS[id].title, 3); });
const key = (id) => act(() => { S.keyItems[id] = true; });

export const ITEMS = {
  med: { name: '金創藥', desc: '回復四成半氣血', price: 30 },
  qiPill: { name: '回氣散', desc: '回復六十點內力', price: 25 },
  bigPill: { name: '大還丹', desc: '氣血內力全滿', price: 120 },
};
export const KEY_ITEMS = {
  jade: ['半枚玉珮', '師父臨終所贈，雕著半隻白鹿。'], token1: ['黑風令・青石', '黑鐵令牌，背面刻著「青石」。'], token2: ['黑風令・柳河', '另一枚黑風令，背面刻著「柳河」。'],
  antidote: ['解藥', '柳如煙留下的解藥。'], ledger: ['帳冊', '周知縣查到的黑風寨帳冊。'], letter: ['密信', '「黑風寨主雷霸天親啟」。'], sutra: ['血佛經', '了塵交出的邪經，記著京城的陰謀。'],
  seal: ['東廠腰牌', '曹無傷的腰牌。'], basket: ['阿蓮的魚簍', '裡面有幾串銅錢。'], purse: ['繡花錢袋', '王夫人的錢袋。'],
};
export const TECHS = {
  qi: { name: '劍氣', how: 'I', desc: '凝內力為一道新月劍氣，耗二十內力。' },
  spin: { name: '旋風斬', how: '↓ + J', desc: '身劍合一，旋身斬擊四周，耗十五內力。' },
  lunge: { name: '流星突', how: '閃身中按 J', desc: '閃身之勢化為一刺，傷害加倍。' },
  triple: { name: '三疊劍氣', how: 'I', desc: '劍氣一化為三，扇形齊發。' },
  heal: { name: '回春訣', how: '↓ + I', desc: '運功療傷，耗四十內力回復三成半氣血。' },
};
export const QUESTS = {
  basket: { title: '阿蓮的魚簍', where: '白沙渡', desc: '水寇搶走了阿蓮爹的魚簍。在碼頭找回來。' },
  wolves: { title: '獵狼', where: '青石村', desc: '替獵戶老鄭打退五頭山狼（各處的狼都算）。', count: ['wolf', 5] },
  herb: { title: '採靈芝', where: '青石村', desc: '青石山道上長著三株靈芝，採來給草藥婆婆。', items: ['lingzhi', 3] },
  thugs: { title: '地痞鬧事', where: '柳河集', desc: '趕走市集西頭欺負小販的三個地痞。' },
  deliver: { title: '送藥過橋', where: '烏篷鎮', desc: '把小翠的藥送給住在東橋那頭的老秀才。' },
  flag: { title: '失落的軍旗', where: '落雁關', desc: '老兵的軍旗遺落在西出古道上。找回來。', items: ['banner', 1] },
  caravan: { title: '馬賊懸賞', where: '落雁關', desc: '胡商懸賞：打退六個狂沙馬賊。', count: ['sand', 6] },
  hunter: { title: '雪中尋父', where: '寒梅村', desc: '阿雪的爹進雪嶺打獵，三天沒回來。' },
  riddle: { title: '猜燈謎', where: '天京', desc: '燈謎攤主出了三道謎。' },
  purse: { title: '錢袋', where: '天京', desc: '小偷搶了王夫人的錢袋，往城中跑了。' },
};
export function questProgress(id) {
  const Q = QUESTS[id];
  if (Q.count) { const [t, n] = Q.count, base = (S.qStart && S.qStart[id] && S.qStart[id][t]) || 0, k = (S.kills[t] || 0) - base + (t === 'wolf' ? (S.kills.wwolf || 0) - ((S.qStart && S.qStart[id] && S.qStart[id].wwolf) || 0) : 0); return [Math.min(n, k), n]; }
  if (Q.items) { const [it, n] = Q.items; return [Object.keys(S.flags).filter((f) => f.startsWith('got_' + it)).length, n]; }
  return null;
}
// what the hero should do next (shown under the HUD)
export function objective() {
  const f = S.flags;
  if (f.cleared) return '江湖路遠，任你逍遙';
  if (!f.boss1) return f.lin_talked ? '到東邊碼頭趕走水寇' : '和林伯說話';
  if (!f.boss2) return S.visited.qingshi ? (f.shi_talked ? '上後山（村東）找狼禍的源頭' : '和村長石大娘說話') : '沿海岸竹林往青石村';
  if (!f.boss3) return S.visited.liuhe ? (f.zhao_talked ? '到東頭的醉仙樓追查下毒的人' : '找趙捕快打聽井水的事') : '翻過山道去柳河集';
  if (!f.antidote_given) return '把解藥交給百草堂的孫大夫';
  if (!f.boss4) return S.visited.wupeng ? '到縣衙（鎮東）見周知縣' : '沿柳河堤去烏篷鎮';
  if (!f.boss5) return S.visited.luoyan ? (f.han_talked ? '出東門迎戰狂沙馬賊' : '見守關的韓烈校尉') : '西出古道，前往落雁關';
  if (!f.boss6) return S.visited.hanmei ? '上寒山寺（村東）' : '越過雪嶺去寒梅村';
  if (!f.boss7) return S.visited.tianjing ? (f.gu_talked ? '趕往鼓樓（城東）' : '到六扇門找顧長歌') : '沿官道進京';
  if (!f.boss8) return '上黑風嶺';
  if (!f.boss9) return '攻入黑風寨';
  if (!f.boss10) return '直入聚義廳';
  return '';
}

// ---- shops: what each town sells; smiths raise the blade and the armour up to a cap
export const SHOPS = {
  baisha: { items: ['med', 'qiPill'] }, qingshi: { items: ['med', 'qiPill'], armorCap: 1 }, liuhe: { items: ['med', 'qiPill', 'bigPill'] },
  wupeng: { items: ['med', 'qiPill', 'bigPill'] }, luoyan: { items: ['med', 'qiPill', 'bigPill'] }, hanmei: { items: ['med', 'qiPill', 'bigPill'] },
  tianjing: { items: ['med', 'qiPill', 'bigPill'] }, heifeng: { items: ['med', 'qiPill', 'bigPill'], swordCap: 7, armorCap: 7 },
};
export const SMITH = { liuhe: { sword: 2, armor: 2 }, luoyan: { sword: 4, armor: 4 }, tianjing: { sword: 6, armor: 6 }, heifeng: { sword: 7, armor: 7 } };
export const swordPrice = () => 120 + 110 * S.sword;
export const armorPrice = () => 100 + 100 * S.armor;
export const SWORD_NAMES = ['舊劍', '磨利一番', '百鍊精鋼', '寒鐵加鋒', '龍泉名鍛', '玄鐵重鑄', '削鐵如泥', '神兵'];
export const ARMOR_NAMES = ['布衣', '皮甲', '鎖子軟甲', '鐵片甲', '烏金甲', '天蠶內甲', '金絲寶甲', '玄武甲'];

// ---- the prologue and the ending
export function prologue() {
  return [
    { card: { title: '江湖路', sub: '序' } },
    narr('東海之濱，白沙渡。'),
    narr('師父白鹿先生在這裡隱居了十年，昨夜病逝。'),
    narr('臨終前，他把半枚玉珮放進你的掌心。'),
    { who: { name: '白鹿先生', hero: 'npc_quan' }, text: '十年前，我與六扇門的顧長歌聯手，一把火燒了黑風寨……' },
    { who: { name: '白鹿先生', hero: 'npc_quan' }, text: '可近來江湖上又見黑風令。持此玉珮去京城找他，告訴他——黑風又起。' },
    act(() => { S.keyItems.jade = true; }),
    narr('你在師父墳前磕了三個頭，背起了劍。'),
    { card: { title: '白沙渡', sub: '第一章・漁村拂曉' } },
  ];
}
export function ending() {
  return [
    { card: { title: '黑風散盡', sub: '終章' } },
    narr('聚義廳的大火燒了一夜。'),
    narr('天亮時雨停了，顧長歌帶著官兵上山收拾殘局。'),
    { who: { name: '顧長歌', hero: 'npc_gu' }, text: '白鹿兄若在天有靈，也該放心了。' },
    { who: { name: '顧長歌', hero: 'npc_gu' }, text: '這半枚玉珮，你留著吧。合在一起，才是一隻完整的白鹿。' },
    me('我想先回白沙渡，給師父上一炷香。'),
  ];
}

// ---- the folk
function innSteps(n) {
  const cost = 10 + 6 * (MAPS[G.mapId].ch - 1);
  return [npc('客官，打尖還是住店？'), { choice: [
    ['住店歇息（' + cost + ' 兩，回滿並存檔）', [act(() => { if (S.gold < cost) { G.events.push({ type: 'say', text: '銀子不夠……' }); return; } S.gold -= cost; S.hp = maxHp(); S.qi = maxQi(); G.events.push({ type: 'rest' }); })]],
    ['打聽消息', [npc(GOSSIP[G.mapId] || '這年頭不太平，客官小心。')]],
    ['不用了', []],
  ] }];
}
const GOSSIP = {
  baisha: '碼頭那夥水寇，領頭的戴鬼面，聽說刀快得很。客官要去，先備幾帖金創藥。',
  qingshi: '後山那個披狼皮的，說的話我們聽不懂，可狼都聽他的。',
  liuhe: '醉仙樓新來的老闆娘，打扮得花枝招展，可沒人見她喝過自家的酒。',
  wupeng: '周大人是個清官。清官在這世道……難哪。',
  luoyan: '關外的馬賊專挑商隊下手，校尉大人的兵都被調去京城了。',
  hanmei: '寒山寺的鐘已經七天沒響了。',
  tianjing: '今晚上元燈會，皇上子時要登城樓賞燈呢！',
  heifeng: '',
};
export function npcTalk(n) {
  const f = S.flags, q = S.quests;
  switch (n.id) {
    case 'innkeeper': return innSteps(n);
    // ---- 白沙渡
    case 'lin':
      if (!f.boss1) return [npc('少俠，你是白鹿先生的徒弟吧？先生走了，村裡人都很難過。'), npc('可眼下……東邊碼頭來了一夥水寇，領頭的戴著鬼面，人稱「鬼面刀」厲無鬼。'), npc('他們搶魚搶船，還說要收什麼「黑風稅」。'), me('黑風？'), npc('少俠若肯出手，全村都記你的情。往東走，過了那面黑旗就是碼頭。'), flag('lin_talked')];
      if (!f.lin_reward) return [npc('水寇跑了，碼頭又能出船了！這是大夥兒湊的一點心意。'), money(100), flag('lin_reward'), npc('海岸竹林往西北，就是青石村。路上小心。')];
      return [npc('少俠一路順風。先生的墳，村裡會照看。')];
    case 'alian':
      if (!q.basket) return [npc('那夥水寇把我爹的魚簍搶走了……裡面有給我娘抓藥的錢。'), { choice: [['我替你找回來', [startQ('basket'), npc('真的嗎？他們都聚在東邊碼頭！')]], ['……', []]] }];
      if (q.basket === 'active' && S.keyItems.basket) return [npc('是我爹的魚簍！謝謝你！'), act(() => { delete S.keyItems.basket; }), give('med', 2), money(40), doneQ('basket'), exp(30)];
      if (q.basket === 'active') return [npc('魚簍是竹編的，蓋子上繫著紅繩。就在碼頭那邊。')];
      return [npc('娘吃了藥，好多了。少俠，謝謝你。')];
    case 'ahai':
      if (!f.boss1) return [npc('黑風？我小時候聽過，是北邊山裡的大山寨，十年前叫官府一把火給燒了。'), npc('怎麼又冒出來了……')];
      return [npc('那鬼面人的刀，我遠遠看了都腿軟。少俠好身手！')];
    // ---- 青石村
    case 'shiDaniang':
      if (!f.boss2) return [npc('外鄉人？唉，你來得不巧。'), npc('後山的狼群越來越凶，夜裡叼走了好幾頭羊，前天連獵戶都被咬傷了。'), npc('有人看見一個披狼皮的蠻子在山頭吹骨笛……狼群就是跟著他來的。'), me('後山怎麼走？'), npc('村子東頭，過了木牌就是。'), flag('shi_talked')];
      return [npc('狼群散了！孩子們終於敢出門了。石老拳師說想見你，就在大樹那兒。')];
    case 'laoZheng': {
      if (!q.wolves) return [npc('我這腿叫狼咬了，打不了獵。少俠，幫我打退五頭狼吧，酬勞少不了你的。'), { choice: [['好', [startQ('wolves')]], ['改天', []]] }];
      const [k, nn] = questProgress('wolves');
      if (q.wolves === 'active' && k >= nn) return [npc('好！這下山路安全多了。'), money(80), give('bigPill', 1), doneQ('wolves'), exp(40)];
      if (q.wolves === 'active') return [npc('已經打退 ' + k + ' 頭了，還差 ' + (nn - k) + ' 頭。山道和後山都有狼。')];
      return [npc('等腿好了，我請你吃烤山豬！')];
    }
    case 'shiQuan':
      if (!f.boss2) return [npc('老夫年輕時也走過江湖，如今老了，拳頭打不動狼了。'), npc('小子，若你能替村子除了狼禍，老夫教你一招。')];
      if (!S.techs.spin) return [npc('好小子，那蠻子都被你打跑了。'), npc('老夫這招「旋風斬」，是當年從一位劍客身上學來的。看好了——'), learn('spin'), npc('按住 ↓ 再出劍，身隨劍轉，四面皆敵也不怕。只是頗耗內力。')];
      return [npc('旋風斬練熟了沒有？')];
    case 'herbGran': {
      if (!q.herb) return [npc('青石山道的石縫裡長著靈芝，我老了爬不動。小伙子幫我採三株來？'), { choice: [['好', [startQ('herb')]], ['下次吧', []]] }];
      const [k, nn] = questProgress('herb');
      if (q.herb === 'active' && k >= nn) return [npc('三株都齊了！這是老婆子的回禮——熬了三天的養氣湯。'), act(() => { S.qiBonus += 20; S.qi = maxQi(); toast('內力上限 +20', 3); }), give('qiPill', 3), doneQ('herb'), exp(40)];
      if (q.herb === 'active') return [npc('採到 ' + k + ' 株了，還差 ' + (nn - k) + ' 株。靈芝會發光，好認得很。')];
      return [npc('那湯喝了，內力是不是足了些？')];
    }
    // ---- 柳河集
    case 'peddler':
      if (!q.thugs) return [npc('大俠救命！西頭那幾個地痞天天來收保護費，不給就砸攤子。'), { choice: [['我去會會他們', [startQ('thugs'), act(() => G.events.push({ type: 'respawnTags' }))]], ['……', []]] }];
      if (q.thugs === 'active' && f.thugs_done) return [npc('他們跑了！這是小人一點心意。'), money(100), doneQ('thugs'), exp(40)];
      if (q.thugs === 'active') return [npc('就在市集西頭，牌坊那邊！')];
      return [npc('大俠要不要看看我的菜？新鮮的！')];
    case 'zhao':
      if (!f.boss3) return [npc('你是外地來的？鎮上出了大事——井水被人下了毒，已經倒下十幾個人了。'), npc('孫大夫說這是五毒門的手法。我查到前幾天有人半夜在醉仙樓後院搬東西。'), npc('醉仙樓就在鎮東頭。我人手不夠……你若肯幫忙，就去看看。'), flag('zhao_talked')];
      if (!f.antidote_given) return [npc('你拿到解藥了？快送去百草堂給孫大夫！')];
      return [npc('多虧了你，柳河集才逃過一劫。往東過河堤就是烏篷鎮，路上當心。')];
    case 'sun':
      if (!f.boss3) return [npc('這毒來路古怪，是用蛇涎和蠍粉調的……老夫解不了。'), npc('下毒的人手上一定有解藥。')];
      if (!f.antidote_given) return [npc('這、這就是解藥！老夫馬上去熬。'), act(() => { delete S.keyItems.antidote; }), flag('antidote_given'), money(150), give('bigPill', 1), exp(60), npc('柳河集上下，都欠你一條命。')];
      return [npc('喝了藥的人都醒了。百草堂的藥，你隨便挑，算便宜些。')];
    case 'teller':
      return [npc('話說十年前，北邊黑風嶺上有座黑風寨，寨主雷霸天殺人如麻……'), npc('六扇門神捕顧長歌，聯手一位白衣劍客，一夜之間火燒黑風寨！'), npc('那位白衣劍客，江湖人稱「白鹿先生」。從此隱姓埋名，不知所蹤。'), me('……'), npc('客官怎麼了？聽得出神了？')];
    case 'liuGirl':
      return [npc(f.boss3 ? '井水乾淨了，花也開得好了。送你一朵吧。' : '醉仙樓的老闆娘？她呀，眼睛綠綠的，看人的時候像蛇一樣……')];
    // ---- 烏篷鎮
    case 'xiaocui':
      if (!q.deliver) return [npc('客官，能幫個忙嗎？東橋那頭的老秀才病了，這帖藥我送不過去——雨太大，船也不能撐。'), { choice: [['交給我', [startQ('deliver')]], ['……', []]] }];
      if (q.deliver === 'active' && f.delivered) return [npc('送到了？太好了！這是給你的謝禮。'), money(70), give('qiPill', 2), doneQ('deliver'), exp(50)];
      if (q.deliver === 'active') return [npc('老秀才就住在東橋過去那間屋子前。')];
      return [npc('雨停的時候，我撐船帶你遊烏篷河。')];
    case 'xiucai':
      if (q.deliver === 'active' && !f.delivered) return [npc('咳咳……是小翠托你送藥來的？好孩子。'), flag('delivered'), npc('老夫讀了一輩子書，只學會一件事：這世道，筆桿子不如刀把子。')];
      return [npc('周大人是個好官……可好官，往往活不長。')];
    case 'gengfu':
      return [npc('天乾物燥——小心火燭——'), npc(f.boss4 ? '這兩天夜裡總算安穩了。' : '這幾夜我總看見屋頂上有黑影跑過去，嚇死人了。')];
    case 'zhou':
      if (!f.boss4) return [npc('你就是柳河集那位俠士？趙捕快已經派人傳過話了。'), npc('本官查到，黑風寨的糧草銀錢都經過幾座城鎮周轉，帳冊就在本官手上。'), npc('這些天總覺得有人盯著本官——'), { narr: '窗外，雨聲裡傳來一聲極輕的瓦響。' }, me('退後！'), act(() => { G.events.push({ type: 'eventArena' }); })];
      return [npc('帳冊上寫著，黑風寨的兵器馬匹都從落雁關外運進來。'), npc('還有一行小字：「京城，上元夜」。……俠士，你往西去落雁關吧。')];
    // ---- 落雁關
    case 'huShang': {
      if (!q.caravan) return [npc('狂沙馬賊劫了我三車貨！我出賞金，打退六個馬賊，一百五十兩！'), { choice: [['成交', [startQ('caravan')]], ['再說', []]] }];
      const [k, nn] = questProgress('caravan');
      if (q.caravan === 'active' && k >= nn) return [npc('痛快！說好的賞金，一分不少。'), money(150), doneQ('caravan'), exp(60)];
      if (q.caravan === 'active') return [npc('打退了 ' + k + ' 個，還差 ' + (nn - k) + ' 個！古道和關外都有。')];
      return [npc('等商路通了，我給你帶西域的葡萄酒！')];
    }
    case 'oldSoldier':
      if (!q.flag) return [npc('我在這關上守了三十年。上個月巡邊遭了埋伏，營裡的軍旗丟在了西出古道上……'), npc('軍旗丟了，是當兵的恥辱。你若撿到，替我帶回來，我教你一手看家本事。'), startQ('flag')];
      if (q.flag === 'active' && questProgress('flag')[0] >= 1) return [npc('是它……是它！'), npc('好，老兵說話算話。我這招不是劍法，是當年在陣前從一個劍客身上看來的——劍氣一化為三。'), learn('triple'), doneQ('flag'), exp(60)];
      if (q.flag === 'active') return [npc('軍旗是紅底黑字，插在古道半路的一棵枯樹附近。')];
      return [npc('三疊劍氣，練得怎麼樣了？')];
    case 'hanLie':
      if (!f.boss5) return [npc('站住！……你不是馬賊。'), npc('狂沙刀客沙千里帶著馬賊，接連劫了三支商隊。關裡的兵都調走了，就剩我們幾個老弱。'), npc('他們今晚就在東門外紮營。你若有膽，就隨我出關！'), flag('han_talked')];
      return [npc('馬賊身上搜出一封信，寫著「黑風寨主雷霸天親啟」，送信的方向是北邊——雪嶺。'), npc('雪嶺那頭是寒梅村，再往東就是京城了。保重！')];
    // ---- 寒梅村
    case 'hunterGirl':
      if (!q.hunter) return [npc('我爹進雪嶺打獵，三天都沒回來……'), { choice: [['我去找他', [startQ('hunter')]], ['……', []]] }];
      if (q.hunter === 'active' && f.hunter_found) return [npc('爹回來了！你救了我們一家。'), give('bigPill', 2), money(60), doneQ('hunter'), exp(60)];
      if (q.hunter === 'active') return [npc('我爹穿著褐色的皮襖，雪嶺半路有個獵人歇腳的地方。')];
      return [npc('梅花開了，雪也快停了。')];
    case 'lostHunter':
      return [npc('有人……？咳，我叫雪狼咬傷了腿，困在這裡兩天了。'), npc('我自己慢慢走回村去，謝謝你，好心人。'), flag('hunter_found'), act(() => { n.hidden = true; })];
    case 'villager6':
      if (!f.boss6) return [npc('山上的寒山寺來了個紅衣和尚，把老和尚們都趕了出來。'), npc('他說要用活人煉什麼「血佛功」，村裡已經有兩個年輕人被抓上山了！'), npc('寺就在村東頭，你……你可千萬小心。')];
      return [npc('被抓走的孩子都回來了！阿彌陀佛，菩薩保佑。')];
    case 'huiming':
      if (!f.boss6) return [npc('阿彌陀佛。了塵是貧僧的師弟，二十年前走火入魔，叛出山門。'), npc('施主若要上山，貧僧只求一件事——給他一個回頭的機會。')];
      if (!S.techs.heal) return [npc('師弟他……肯回頭了。多謝施主手下留情。'), npc('貧僧無以為報，這套「回春訣」是本寺療傷心法，傳給施主。'), learn('heal'), npc('按住 ↓ 再運氣（I），以內力療傷。')];
      return [npc('回頭是岸。施主一路保重。')];
    // ---- 天京
    case 'riddle': {
      if (q.riddle === 'done') return [npc('猜謎的高手！明年再來！')];
      const R3 = [['一口咬掉牛尾巴（打一字）', ['告', '吉', '牛'], 0], ['千里相逢（打一字）', ['逢', '重', '遠'], 1], ['半部春秋（打一字）', ['春', '夏', '秦'], 2]];
      const ask = (i) => {
        if (i >= R3.length) return [npc('三道全中！這盞走馬燈和賞錢歸你了。'), money(120), give('bigPill', 1), doneQ('riddle'), exp(50)];
        const [qq, opts, ans] = R3[i];
        return [npc('第' + '一二三'[i] + '道：' + qq), { choice: opts.map((o, k) => [o, k === ans ? [npc('答對了！'), ...ask(i + 1)] : [npc('不對不對，再想想！')]]) }];
      };
      if (!q.riddle) return [npc('上元燈謎，猜中三道有賞！'), startQ('riddle'), ...ask(0)];
      return [npc('再來？'), ...ask(0)];
    }
    case 'lady7':
      if (!q.purse) return [npc('小偷！有個蒙面的小偷搶了我的錢袋，往城裡跑了！'), { choice: [['我去追', [startQ('purse'), act(() => G.events.push({ type: 'respawnTags' }))]], ['……', []]] }];
      if (q.purse === 'active' && S.keyItems.purse) return [npc('我的錢袋！多謝少俠！'), act(() => { delete S.keyItems.purse; }), money(120), doneQ('purse'), exp(40)];
      if (q.purse === 'active') return [npc('他往雜貨鋪那邊跑了！')];
      return [npc('今晚的燈真好看。')];
    case 'child7':
      return [npc(f.boss7 ? '剛才鼓樓那邊好大的動靜，是放煙火嗎？' : '聽說子時皇上要登城樓，我要擠到最前面去看！')];
    case 'gu':
      if (!f.gu_talked) return [me('前輩可是顧長歌？'), npc('……你是誰？'), act(() => {}), narr('你取出半枚玉珮。顧長歌從懷裡摸出另外半枚，兩塊玉合在一起，是一隻完整的白鹿。'), npc('白鹿兄他……走了？'), me('師父說：黑風又起。'), npc('果然。這一路的黑風令，老夫也查到了。'), npc('東廠督主曹無傷今夜要在鼓樓上動手，趁皇上子時登城樓，刺殺之後嫁禍給黑風寨餘黨。'), npc('可老夫查得越深越覺得——曹無傷跟黑風寨，本就是一夥的。'), npc('鼓樓在城東。老夫去城樓護駕，鼓樓就交給你了！'), flag('gu_talked')];
      if (!f.boss7) return [npc('快去鼓樓！')];
      return [npc('墨千秋……他是白鹿兄的師兄，當年也在黑風寨的大火裡。'), npc('原來沒死。黑風嶺就在京城北面，老夫隨後就到。')];
    case 'guCamp':
      return [npc('我在這裡替你守住退路。要歇息、買藥，跟我說。'), { choice: [['歇息（回滿並存檔）', [act(() => { S.hp = maxHp(); S.qi = maxQi(); G.events.push({ type: 'rest' }); })]], ['買東西', [{ shop: 'shop' }]], ['打鐵（強化）', [{ shop: 'smith' }]], ['走吧', []]] }];
    case 'dojo':
      if (!S.techs.lunge) return [npc('想學武館的「流星突」？閃身之中出劍，一刺破敵。學費兩百六十兩。'), { choice: [['拜師學藝（260 兩）', [act(() => { if (S.gold < 260) { G.events.push({ type: 'say', text: '銀子不夠。' }); return; } S.gold -= 260; S.techs.lunge = true; G.events.push({ type: 'learn', id: 'lunge' }); })]], ['再想想', []]] }];
      return [npc('流星突，要快，要準。多練。')];
  }
  return [npc('……')];
}

// ---- events
export function bossIntro(id) {
  return null;
}
export function onBossDown(id) {
  switch (id) {
    case 'liwugui': return [narr('鬼面人倒下了，水寇們四散奔逃。'), narr('你在他身上找到一枚黑鐵令牌，刻著「黑風」二字。背面刻著「青石」。'), key('token1'), act(() => { if (S.quests.basket === 'active') { S.keyItems.basket = true; toast('找到了阿蓮的魚簍'); } }), me('青石……是西北邊的青石村？')];
    case 'helian': return [narr('狼王倒下，狼群哀嚎著散入林中。'), narr('他腰間又是一枚黑風令，這一枚的背面刻著「柳河」。'), key('token2'), me('有人用黑風令，把一路的惡人串在了一起。')];
    case 'liuruyan': return [{ who: { name: '柳如煙', boss: 'liuruyan' }, text: '好、好俊的劍法……解藥給你，饒我一命。' }, key('antidote'), { who: { name: '柳如煙', boss: 'liuruyan' }, text: '黑風寨答應過我，事成之後給我一座城。哼，男人的話。' }, { who: { name: '柳如煙', boss: 'liuruyan' }, text: '他們下一個要殺的，是烏篷鎮的周知縣。信不信由你。' }, act(() => { if (G.boss) { G.boss.st = 'leave'; G.boss.t = 0; G.boss.face = 1; } }), narr('她身形一晃，翻過屋脊不見了。')];
    case 'yewusheng': return [narr('雨還在下。刺客倒在泥水裡，再也沒有起來。'), { who: { name: '周知縣', hero: 'npc_zhou' }, text: '俠士……本官這條命，是你給的。' }, act(() => { S.keyItems.ledger = true; })];
    case 'shaqianli': return [narr('狂沙刀客倒下，馬賊們丟下兵器逃進了大漠。'), narr('他懷裡有一封蠟封的密信。'), key('letter'), { who: { name: '韓烈校尉', hero: 'npc_han' }, text: '好！落雁關上下，敬你一碗酒！' }];
    case 'liaochen': return [{ who: { name: '了塵', boss: 'liaochen' }, text: '貧僧……輸了。' }, { who: { name: '了塵', boss: 'liaochen' }, text: '那些年輕人關在後殿，一個也沒傷。貧僧只是……想讓師兄看看，我也能成佛。' }, { who: { name: '了塵', boss: 'liaochen' }, text: '施主，京城有人要在上元夜行刺。東廠的曹無傷，和黑風寨本是一夥。' }, key('sutra'), { who: { name: '了塵', boss: 'liaochen' }, text: '去吧。貧僧去向師兄磕頭。' }, act(() => { if (G.boss) { G.boss.st = 'leave'; G.boss.t = 0; G.boss.face = -1; } })];
    case 'caowushang': return [narr('鼓樓下，最後一聲更鼓響過。城樓上的燈，一盞也沒滅。'), key('seal'), narr('曹無傷的腰牌背面，刻著三個字：墨千秋。')];
    case 'tuoba': return [{ who: { name: '拓跋烈', boss: 'tuoba' }, text: '我拓跋烈征戰半生，今日輸得心服。' }, { who: { name: '拓跋烈', boss: 'tuoba' }, text: '寨門開著。墨千秋不是我的主人……只是我的債主。告辭。' }, act(() => { if (G.boss) { G.boss.st = 'leave'; G.boss.t = 0; G.boss.face = 1; } })];
    case 'leibatian': return [narr('雷霸天轟然倒地，九環刀滾落一旁。'), narr('聚義廳的大門，在暴雨中緩緩打開。')];
    case 'moqianqiu': return [];
  }
  return [];
}
export function onBlocked() {
  const m = MAPS[G.mapId];
  if (G.mapId === 'baisha') return '碼頭被水寇佔著，先解決他們再說。';
  const ob = objective();
  return ob ? '還有事未了：' + ob : '前方的路還被擋著……';
}
export { persist };
