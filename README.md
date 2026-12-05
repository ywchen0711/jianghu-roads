# 江湖路 Jianghu Roads

A pixel-art wuxia side-scrolling action RPG in the browser, made with the open-licence art of *Moonshadow Castle II*.
Pick one of Sword Qi's ten swordsmen and walk the long road from a fishing village on the east coast, through seven towns, to the
bandit stronghold on Black Wind Ridge. All text is in Traditional Chinese.

**Play:** https://ywchen0711.github.io/jianghu-roads/

一劍一路，走遍江湖八城。師父臨終前留下半枚玉珮與一句話：「黑風又起。」你從東海邊的白沙渡出發，
一路經過山村、市集、水鄉古鎮、邊關、雪村與上元燈會的京城，直上黑風嶺。

## Controls

| | Keyboard | Gamepad | Touch (landscape) |
|---|---|---|---|
| Move | ← → / A D | d-pad / left stick | stick (left) |
| Jump | K / Space | A | 跳 |
| Attack (three-hit combo; in the air: a rising cut) | J | X | 攻 |
| Dodge (a quick dash, invulnerable) | L / Shift | B | 閃 |
| Sword-qi 劍氣 (costs 內力) | I | Y | 氣 |
| Talk / enter a shop or inn | E / ↑ | RB / ↑ | 談 (appears near people) |
| Medicine | U | LB | 藥 |
| Menu (status, items, techniques, tasks, 江湖圖, system) | Esc / Tab · M opens the map | Start · Back | ☰ |

Techniques learned on the way: **旋風斬** (↓ + J), **流星突** (J while dodging), **三疊劍氣** (I fires three), **回春訣** (↓ + I heals).

## The journey

| | Place | Look | Trouble | Boss |
|---|---|---|---|---|
| 1 | 白沙渡 Baisha Ferry | fishing village at dawn, the sea, boats, nets | river pirates on the docks | 鬼面刀 厲無鬼 |
| 2 | 青石村 Qingshi Village | mountain village, clear morning | wolves led by a man in a wolf pelt | 天狼刀主 赫連狼 |
| 3 | 柳河集 Liuhe Market | market town, bright afternoon, stalls | the town well poisoned | 蛇蠍娘子 柳如煙 |
| 4 | 烏篷鎮 Wupeng | canal town, rainy night, stone bridges | assassins come for the magistrate | 血影刺客 夜無聲 |
| 5 | 落雁關 Luoyan Pass | frontier town at dusk, walls and gate tower | desert raiders | 狂沙刀客 沙千里 |
| 6 | 寒梅村 Hanmei | snow village, plum blossom | a mad monk holds the mountain temple | 血佛魔僧 了塵 |
| 7 | 天京 Tianjing | the capital on the night of the lantern festival | a plot against the emperor at the drum tower | 東廠督主 曹無傷 |
| 8 | 黑風寨 Black Wind | the stronghold in a storm | the masterminds | 鐵甲將軍 拓跋烈 · 黑風寨主 雷霸天 · 邪劍仙 墨千秋 |

Between them run seven roads (coast bamboo path, mountain path, willow riverbank, old western road, snow ridge, imperial highway,
Black Wind Ridge) with bandits, spearmen, archers, assassins, eunuch agents, warrior monks, wolves and wild dogs.
Every town has an inn (rest and save), a shop, folk to talk to and one or two side tasks; three have smiths for blade and armour,
one a 武館. The 江湖圖 travels between towns you have reached. Progress saves to `localStorage` on entering a place, at inns and
after each victory. A playthrough takes about 40–60 minutes.

## Development

Plain HTML, canvas and ES modules — no build step. Serve the folder (ES modules do not load from `file://`).
The world is drawn into a 384×216 buffer and scaled up; text is drawn at screen resolution.

- `js/main.js` — boot, frame loop, story events, the test hooks `window.__jh`
- `js/game.js` — rules: the hero, enemies and bosses (their moves), physics, combat, maps, arenas, saving
- `js/render.js` — backdrops, scenery, people, effects, weather, the bosses' finishes
- `js/ui.js` — HUD, dialogue, menus, shop, 江湖圖, title, touch controls
- `js/story.js` — every line, the side tasks, shops; `js/world.js` — the places; `js/chars.js` — bosses, their men, townsfolk
- `js/cast.js` — Sword Qi's cast (palette remaps and code-drawn hats, masks and blades), extended; `js/art.js`, `js/props.js` — art
- `tools/build_assets.py` — copies and cuts the art and music from Moonshadow Castle II and Sword Qi
- `tools/smoke.mjs` — plays the whole game in headless Chrome to the ending (`npm test`); `tools/look.mjs`, `play.mjs`,
  `events.mjs`, `phone.mjs`, `realtime.mjs`, `roster.mjs` — screenshots

Credits and licences: [CREDITS.md](CREDITS.md).
