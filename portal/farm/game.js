import { plateArt } from './plate.js';
import {
  $,
  icons as I,
  decorate,
  esc,
  fmt,
  modal,
  close,
  sheet,
  btn,
  toast,
  FARM,
  load,
  profile,
} from '../shared.js';
import {
  foods,
  types,
  capacity,
  ready,
  cell,
  count,
  town,
  hint,
  start,
  inside,
  empty,
  sauces,
  valid,
  step,
  dish,
  describe,
  customer,
  season,
  tournamentDay,
  rankFor,
} from './sim.js';
decorate();
let game = start(),
  world,
  plan,
  selection,
  fishTimer,
  sauce = 0,
  ingredients = [],
  raw,
  cookFrame = 0;
const events = {};
const on = (key, fn) => (events[key] = fn);
const num = (n) => fmt(n) + ' FC';

const tiles = () =>
  '<div class="bagGrid">' +
  Object.entries(foods)
    .map(
      ([k, [t, ic]]) => '<div class="tile">' + I(ic) + t + '<strong>' + fmt(game.inv[k]) + '</strong></div>',
    )
    .join('') +
  '</div>';
const setPage = (name, icon, html) => sheet(name, icon, html.replaceAll('data-act=', 'data-a='));
function warn() {
  $('#saveError').hidden = false;
  $('#controls').hidden = true;
  $('#loading').hidden = true;
  $('#offer').hidden = true;
  $('#plan').hidden = true;
  $('#stick').hidden = true;
  $('#pins').hidden = true;
}
function paint() {
  const s = game;
  const currentSeason = season();
  $('#offer').hidden = s.land;
  $('#controls').hidden = !s.land || !!plan;
  $('#plan').hidden = !plan;
  $('#coins').textContent = num(s.coins);
  $('#fc').hidden = !s.land;
  $('#village').disabled = !s.land;
  $('#town').textContent = s.land ? town(s) + ' ・ ' + s.residents + '人' : 'たこ焼きファーム 3D';
  const [goal, a] = hint(s);
  $('#guide span').textContent = goal;
  $('#guide').dataset.a = a;
  const n = s.plots.filter((p) => types[p.t][4] && !ready(p)).length;
  $('#amount').textContent = n || '';
  if ($('#seasonMark')) {
    $('#seasonMark').textContent = currentSeason.name;
    $('#seasonMark').style.setProperty('--festival', currentSeason.color);
    $('#seasonProgress').textContent = game.festival.progress + ' / 3';
    $('#festivalTrack').style.setProperty('--progress', (game.festival.progress / 3) * 100 + '%');
  }
  const badge = $('#festivalBadge');
  if (badge) {
    badge.hidden = !s.land;
    $('#festivalName').textContent = currentSeason.name;
    $('#festivalMini').textContent = s.festival.progress + '/3';
    badge.style.setProperty('--festival', currentSeason.color);
  }
}
function change(a, data, after) {
  try {
    if (raw !== localStorage.getItem(FARM)) {
      location.reload();
      return;
    }
    const guest = a === 'sell' ? customer(game) : null;
    const sold = a === 'sell' ? game.plate : null;
    const res = step(game, a, data);
    const serial = JSON.stringify(res.s);
    localStorage.setItem(FARM, serial);
    game = res.s;
    raw = serial;
    if (modal().open) close();
    if (plan) {
      plan = selection = null;
      world.placement(false);
    }
    paint();
    world.rebuild();
    if (after) after();
    else if (guest && sold) {
      const matched = sold.match;
      setPage(matched ? guest.name + 'も大よろこび！' : 'お客さんの感想', matched ? 'heart' : 'message-circle',
        '<div class="customer-card"><span class="customer-avatar">' + guest.emoji + '</span><div><strong>' + esc(guest.name) + '</strong><p>「' + esc(matched ? guest.happy : 'ごちそうさま！また新しい味も食べに来るね。') + '」</p><small>' + esc(sold.name) + '　★' + sold.stars + '　' + num(sold.price) + '</small></div></div>' + btn('cook', '次のお客さんを迎える', 'cooking-pot', 'primary'));
    } else toast(res.result);
  } catch (e) {
    toast(e.name === 'QuotaExceededError' ? '空き容量が足りないため保存できません' : e.message);
  }
}
function openPlot(i) {
  const p = game.plots[i];
  if (!p || !game.land || plan) return;
  const [title, icon, , , food, delay] = types[p.t];
  let detail = '<div class="tile"><h3>' + describe(p.t) + '</h3>';
  if (food) detail += '<p>' + delay + '秒ごとに収穫できます。<br>現在の所持数　' + game.inv[food] + '</p>';
  if (p.t === 'home' || p.t === 'inn')
    detail +=
      '<p>入居中 ' +
      game.residents +
      '人 ／ 定員 ' +
      capacity(game) +
      '人<br>料理が売れると、空き家に新しい住民が引っ越してきます。</p>';
  if (p.t === 'pond') detail += '<p>最大記録　' + game.fishBest + ' g</p>';
  detail += '</div>';
  if (food || p.t === 'pond')
    detail +=
      '<button class="btn green" id="collect" data-a="collect" data-idx="' +
      i +
      '">' +
      (food ? '収穫する' : '釣りをする') +
      '</button>';
  if (p.t === 'diner') detail += btn('cook', 'お店を開く', 'chef-hat', 'primary');
  if (p.t === 'home' || p.t === 'inn') detail += btn('town', '街の発展を見る', 'users', 'green');
  detail += btn('move:' + i, '場所を変える', 'map-pin');
  if (count(game, p.t) > 1)
    detail += btn('remove:' + i, '撤去する（＋' + num(Math.floor(types[p.t][2] / 2)) + '）', 'minus');
  setPage(title, icon, detail);
  tick();
}
function tick() {
  const target = $('#collect');
  if (target && modal().open) {
    const p = game.plots[+target.dataset.idx];
    if (!p) return;
    const t = ready(p);
    target.disabled = !!t;
    target.textContent = t ? 'あと ' + t + ' 秒' : p.t === 'pond' ? '釣りをする' : '収穫する';
  }
  paint();
  world?.tick();
}
function cook() {
  if (game.plate) {
    const a = game.plate;
    setPage(
      '焼き上がり！',
      'cooking-pot',
      '<canvas width="720" height="326" class="plate" role="img" aria-label="焼きたてのたこ焼き"></canvas><div class="tile"><h3>' +
        esc(a.name) +
        '</h3><div class="stars">' +
        '★'.repeat(a.stars) +
        '</div><div class="price">売値 ' +
        num(a.price) +
        '</div><small>お客さんが待っています。</small></div>' +
        btn('sell', 'レストランで販売する', 'store', 'primary'),
    );
    plateArt($('.plate'), a);
    return;
  }
  ingredients = ingredients.filter((i) => game.inv[i]);
  const enough = game.inv.base > 0;
  const guest = customer(game), event = season();
  setPage(
    'レストラン',
    'cooking-pot',
    '<div class="tile"><h3>たこや木の実 ×1　（残り ' +
      game.inv.base +
      '）</h3><p>' +
      (enough ? 'ソースと具材を選んで焼こう。好みと季節に合わせると売値アップ！' : 'たこや木の実を収穫しよう。') +
      '</p></div>' +
      '<select id="sauce" aria-label="ソース">' +
      sauces
        .map((s, i) => '<option value="' + i + '" ' + (i === sauce ? 'selected' : '') + '>' + s + '</option>')
        .join('') +
      '</select>' +
      '<div class="grid2">' +
      Object.entries(foods)
        .slice(1)
        .map(
          ([id, [name, ic]]) =>
            '<button class="choice" data-a="ingredient:' +
            id +
            '" aria-pressed="' +
            ingredients.includes(id) +
            '" ' +
            (!game.inv[id] ? 'disabled' : '') +
            '>' +
            I(ic) +
            '<span>' +
            name +
            '<small>残り ' +
            game.inv[id] +
            '</small></span></button>',
        )
        .join('') +
      '</div>' +
      '<div class="customer-card"><span class="customer-avatar">' + guest.emoji + '</span><div><strong>' + esc(guest.name) + '</strong><p>「' + esc(guest.line) + '」</p><small>好み　' + esc(foods[guest.item][0]) + '・' + esc(sauces[guest.sauce]) + '</small></div></div>' +
      '<div class="festival-card"><strong id="seasonMark">' + esc(event.name) + '</strong><span>季節のメニューを3皿販売</span><b id="seasonProgress">' + game.festival.progress + ' / 3</b><div id="festivalTrack"><i></i></div>' + (game.festival.claimed ? '<small>特別コイン獲得済み</small>' : '') + '</div>' +
      '<div class="tile" id="estimate"></div>' +
      (enough
        ? btn('bake', 'たこ焼きを焼く', 'chef-hat', 'primary')
        : btn('harvest', '一括収穫', 'sprout', 'green')) +
      btn('recipes', 'レシピ帳 (' + game.recipes.length + ')', 'book-open'),
      btn('deliver', '青ねぎを納品（3〜10個）', 'package-check', 'green'),
  );
  $('#sauce').onchange = (e) => {
    sauce = Number(e.target.value);
    preview();
  };
  preview();
}
function preview() {
  const d = dish(game, sauce, ingredients);
  $('#estimate').innerHTML =
    '<h3>' +
    esc(d.name) +
    '</h3><p><span class="stars">' +
    '★'.repeat(d.stars) +
      '</span>　予想売値 ' +
    num(d.price) +
      '</p><small>' + (d.match ? '今日のお客さんの好み！ ＋24 FC' : 'お客さんの好みに合わせると ＋24 FC') + (d.seasonal ? '　季節メニュー ＋16 FC' : '') + '</small>';
}
function cookingGame() {
  let taps = 0, good = 0, position = 0, origin = performance.now(), done = false;
  setPage('焼き加減チャレンジ', 'flame', '<div class="tile"><h3>光るところでタップ！</h3><p>黄色い針を緑のゾーンに合わせよう。3回挑戦できます。</p></div><div class="heat-meter"><i></i><b></b></div><div class="heat-score" id="heatScore">成功 0 / 3</div><button class="btn primary" id="turnTap" data-a="turn">ひっくり返す！</button><small class="heat-help">2回以上成功で星と売値アップ</small>');
  const needle = $('.heat-meter b'), score = $('#heatScore'), button = $('#turnTap');
  function animate(now) {
    if (done || !modal().open) return;
    position = (Math.sin((now - origin) / 370) + 1) / 2;
    needle.style.left = (position * 100) + '%';
    cookFrame = requestAnimationFrame(animate);
  }
  cookFrame = requestAnimationFrame(animate);
  on('turn', () => {
    if (done) return;
    taps++;
    const hit = position >= 0.4 && position <= 0.62;
    if (hit) good++;
    score.textContent = hit ? 'いい焼き色！ 成功 ' + good + ' / 3' : 'もう少し！ 成功 ' + good + ' / 3';
    if (taps < 3) return;
    done = true;
    cancelAnimationFrame(cookFrame);
    button.disabled = true;
    const skill = Math.max(0, good - 1);
    score.textContent = good === 3 ? '完璧な焼き加減！ 追加ボーナス！' : good >= 2 ? '上出来！ 星と売値がアップ！' : '焼き上がり！次は緑のゾーンを狙おう';
    setTimeout(() => change('bake', { sauce, items: ingredients, skill }, cook), 650);
  });
}
function build() {
  setPage(
    '建てるものを選ぶ',
    'hammer',
    '<p>所持 ' +
      num(game.coins) +
      '　／　住民 ' +
      game.residents +
      '人</p><div class="grid2">' +
      Object.entries(types)
        .filter(([k]) => k !== 'diner')
        .map(([id, [title, ic, cost, min]]) => {
          const locked = game.residents < min,
            poor = cost > game.coins;
          return (
            '<button class="doTile" data-a="plan:' +
            id +
            '" ' +
            (locked || poor ? 'disabled' : '') +
            '>' +
            I(ic) +
            title +
            '<small>' +
            describe(id) +
            '</small><b>' +
            (locked ? '住民 ' + min + '人で解放' : num(cost) + (poor ? ' 不足' : '')) +
            '</b></button>'
          );
        })
        .join('') +
      '</div><p>建物をタップすると、今ある建物も移動できます。</p>',
  );
}
function planning(t, i) {
  close();
  plan = { t, i };
  selection = null;
  $('#plan p').textContent = types[t][0] + 'を置く「＋」を選んでね';
  $('[data-a=place]').disabled = true;
  world.placement(true);
  paint();
}
function onPlace(x, z) {
  if (!plan) return;
  if (!empty(game, x, z)) {
    toast('「＋」のある場所を選んでね');
    return;
  }
  selection = { x, z };
  world.select(x, z);
  $('#plan p').textContent =
    types[plan.t][0] + (plan.i === undefined ? '　' + num(types[plan.t][2]) : 'を移動');
  $('[data-a=place]').disabled = false;
}
function townInfo() {
  if (!game.land) return;
  const n = game.residents,
    next = Object.values(types).find((row) => row[3] > n);
  setPage(
    town(game),
    'users',
    '<div class="tile"><h3>' +
      esc(profile().name) +
      'のマイランド</h3><p>住民 ' +
      n +
      '人 ／ 定員 ' +
      capacity(game) +
      '人<br>販売 ' +
      game.sales +
      '皿　収穫 ' +
      game.harvests +
      '回　レシピ ' +
      game.recipes.length +
      '種</p></div>' +
      '<p>住宅を建てると1人が入居し、たこ焼きを1皿売るたびに、空きがあればもう1人が引っ越してきます。</p><div class="tile"><h3>' +
      (next ? '次は住民 ' + next[3] + '人で「' + next[0] + '」が解放！' : 'すべての施設が解放されました！') +
      '</h3><p>3人で集落、5人で小さな村、9人でにぎやかな街、19人で港町に発展します。</p></div>' +
      btn('tournaments', '港の三大会', 'trophy', 'green') +
      btn('challenge', '街の達成ミッション', 'award') +
      btn('build', '建築する', 'hammer', 'green') +
      btn('skins', '土地の景色を変更', 'map') +
      btn('all', '施設一覧・移動', 'grid-2x2'),
  );
}
function fishing(i) {
  setPage(
    'イカ釣り',
    'fish',
    '<p>浮きが沈んだら「釣り上げる」を押してね。</p><div class="aqua" id="float" style="padding:26px">' +
      I('waves') +
      '　待機中…</div>' +
      btn('hook', '釣り上げる', 'fish', 'green'),
  );
  let bite = false;
  fishTimer = setTimeout(
    () => {
      bite = true;
      const node = $('#float');
      if (!node) return;
      node.innerHTML = I('fish') + '　今だ！';
      node.style.background = '#ffe697';
      fishTimer = setTimeout(() => {
        bite = false;
        if (!modal().open) return;
        setPage('逃げられた！', 'fish', btn('fishing:' + i, 'もう一度挑戦する', 'fish', 'green'));
      }, 1750);
    },
    1250 + Math.random() * 1700,
  );
  events.hook = () => {
    clearTimeout(fishTimer);
    if (!bite) {
      setPage('ちょっと早かった！', 'fish', btn('fishing:' + i, 'もう一度挑戦する', 'fish', 'green'));
      return;
    }
    change('fish', { i, weight: Math.floor(160 + Math.random() * 1680) });
  };
}
function milestones() {
  const list = [
    ['釣り大会', 'fish', '1,000g以上のイカを釣る', '最大 ' + game.fishBest + 'g', game.fishBest >= 1000],
    ['納品大会', 'sprout', '青ねぎを10個納品する', '所持 ' + game.inv.green + '個', game.inv.green >= 10],
    ['たこ焼き品評会', 'chef-hat', '星5のたこ焼きを販売する', '最高 星' + (game.best || 0), game.best === 5],
  ];
  setPage(
    '街の達成ミッション',
    'trophy',
      '<p>農場づくりのミッション。達成すると部門ごとに1枚もらえます。</p>' +
      list
        .map(([name, icon, task, score, ok], i) => {
          const done = game.stamp & (1 << i);
          return (
            '<div class="tile"><h3>' +
            name +
            '</h3><p>' +
            task +
            '　' +
            score +
            '</p>' +
            (done
              ? '<small>達成・受取済み</small>'
              : ok
                ? btn('claim:' + i, i === 1 ? '10個納品して受け取る' : '報酬を受け取る', icon, 'green')
                : '<small>挑戦中</small>') +
            '</div>'
          );
        })
        .join('') +
      btn('skins', 'ルナコイン ' + game.luna + '枚・土地を見る', 'map'),
  );
}
on('challenge', milestones);
on('claim', (i) => change('challenge', { i: +i }));
function tournaments() {
  const status = tournamentDay(game);
  const active = game.tournament.week === status.cycle;
  const scores = { fish: active ? game.tournament.fish : 0, delivery: active ? game.tournament.delivery : 0, taste: active ? game.tournament.taste : 0 };
  const entries = [
    ['fish', '釣り大会', 'fish', scores.fish, scores.fish + ' g', '1,500 / 1,000 / 500 g'],
    ['delivery', '納品大会', 'sprout', scores.delivery, scores.delivery + ' 個', '30 / 20 / 10 個'],
    ['taste', '品評会', 'chef-hat', scores.taste, scores.taste + ' 皿', '星5を12 / 8 / 4 皿'],
  ];
  const prizes = [0, 5, 3, 1];
  const rows = entries.map(([key, title, icon, value, score, target], i) => {
    const claimed = !!(game.tournament.claimed & (1 << i));
    const rank = rankFor(value, key);
    const phase = ['fish', 'delivery', 'taste'].indexOf(key);
    const future = phase > status.phase;
    const current = phase === status.phase;
    let state;
    if (future) state = '<div class="live-score">開催までお待ちください</div>';
    else if (current && status.open) state = '<div class="live-score">' + (rank === 4 ? '目安まで挑戦中' : '現在 ' + rank + '位ライン') + '</div>';
    else if (current && status.rest) state = claimed
      ? '<div class="result-rank">' + (rank === 4 ? '参加記録を保存しました' : rank + '位　ルナコイン +' + prizes[rank]) + '</div>'
      : btn('tournamentClaim:' + i, rank === 4 ? '記録を保存' : rank + '位の報酬を受け取る', 'award', 'green');
    else state = '<div class="result-rank">' + (claimed ? rank === 4 ? '入賞ライン未到達・記録済み' : rank + '位を受取済み' : '開催終了') + '</div>';
    return '<div class="tile tournament-row"><div class="rowhead">' + I(icon) + '<div><h3>' + title + '</h3><p>今月の記録　<strong>' + esc(score) + '</strong></p></div></div><small>入賞の目安　' + target + '</small>' + state + '</div>';
  }).join('');
  const currentName = entries[status.phase][1];
  setPage('港の三大会', 'trophy', '<div class="competition-banner"><strong>' + (status.rest ? currentName + 'の結果発表・休憩日' : currentName + '開催中・第' + status.day + '日') + '</strong><p>' + (status.rest ? '次の大会まで' : '今週の開催はあと') + ' ' + Math.max(1, Math.ceil((status.ends - Date.now()) / 86400000)) + '日</p><small>釣り・納品・品評を順番に7日間開催し、間に3日休みます。</small></div>' + rows + '<div class="tile"><h3>入賞報酬</h3><p>1位 ルナコイン5枚 ／ 2位3枚 ／ 3位1枚</p><small>大会記録と報酬はブラウザに保存されます。</small></div>');
}
on('tournaments', tournaments);
on('tournamentClaim', (i) => change('tournament-claim', { i: +i }));
function skins() {
  setPage(
    'マイランドの景色',
    'map',
    '<p>農場や住民を残したまま、土地の景色を変えられます。初めての販売で、お試し特別コインが1枚もらえます。</p><div class="tile">試遊OCTO　' +
      game.octo +
      '<br>お試し特別コイン　' +
      game.special +
      '枚<br>ルナコイン　' +
      game.luna +
      '枚</div>' +
      ['海辺の島', '桜の島', '雪の島', '紅葉の島']
        .map((n, i) => {
          const own = game.unlocked.includes(i),
            active = game.skin === i,
            can = own || (i === 1 ? game.special >= 1 : i === 3 ? game.luna >= 3 : game.octo >= 500);
          return (
            '<button class="btn ' +
            (active ? 'green' : '') +
            '" data-a="skin:' +
            i +
            '" ' +
            (active || !can ? 'disabled' : '') +
            '>' +
            n +
            '　' +
            (active
              ? '選択中'
              : own
                ? '切り替える'
                : i === 1
                  ? '特別コイン1枚で交換'
                  : i === 3
                    ? 'ルナコイン3枚で交換'
                    : '500 試遊OCTOで購入') +
            '</button>'
          );
        })
        .join(''),
  );
}
function help() {
  setPage(
    '遊び方',
    'circle-help',
    '<div class="tile"><h3>① 収穫</h3><p>島を試遊OCTOで購入し、たこや木・ねぎ畑・飼育小屋をタップ。「一括収穫」も使えます。</p></div><div class="tile"><h3>② 料理と販売</h3><p>具材を選んで焼き加減チャレンジ。動く針が緑のゾーンに来たら3回タップ！成功が多いほど星と売値が上がります。</p></div><div class="tile"><h3>③ 街づくり</h3><p>家を建て、料理を売って住民を増やすと、新しい施設が解放されます。</p></div><p>' +
      (document.body.classList.contains('flat')
        ? 'この環境では軽量な平面マップを使用中です。'
        : '画面をドラッグして回転、ピンチで拡大縮小。「おさんぽ」では左下のスティックか矢印キーで歩けます。') +
      '</p><small>ゲスト体験版 v1.0 ・ このブラウザに自動保存します。実際のOCTOやトレカ特典は使いません。</small>',
  );
}
on('buy', () => change('buy'));
on('harvest', () => change('harvest', {}));
on('collect', () => {
  const i = +$('#collect').dataset.idx;
  if (game.plots[i].t === 'pond') fishing(i);
  else change('harvest', { i });
});
on('cook', cook);
on('sell', () => change('sell'));
on('deliver', () => change('deliver'));
on('bake', cookingGame);
on('ingredient', (id, b) => {
  if (ingredients.includes(id)) ingredients = ingredients.filter((t) => t !== id);
  else if (ingredients.length < 2) ingredients.push(id);
  else return toast('具材は2つまでです');
  b.setAttribute('aria-pressed', ingredients.includes(id));
  preview();
});
on('recipes', () =>
  setPage(
    'レシピ帳',
    'book-open',
    '<p>これまでに焼いたたこ焼き　' +
      game.recipes.length +
      '種</p>' +
      game.recipes.map((t) => {
        const f = game.formulas[game.recipes.indexOf(t)] || '';
        const [sauceId, items = ''] = f.split(':');
        const names = items ? items.split('+').map((id) => foods[id]?.[0] || id).join(' ＋') : '具材なし';
        return '<div class="tile"><h3>' + esc(t) + '</h3><small>' + (f ? esc(sauces[Number(sauceId)] || '') + ' ・ ' + esc(names) : '具材の組み合わせ記録なし') + '</small></div>';
      }).join('') +
      btn('cook', 'レストランに戻る', 'cooking-pot'),
  ),
);
on('all', () =>
  setPage(
    '施設一覧',
    'grid-2x2',
    game.plots
      .map((p, i) =>
        btn('view:' + i, types[p.t][0] + '　' + (p.x + 4) + '列 ' + (p.z + 4) + '行', types[p.t][1]),
      )
      .join(''),
  ),
);
on('view', (i) => openPlot(+i));
on('town', townInfo);
on('build', build);
on('plan', (t) => planning(t));
on('move', (i) => planning(game.plots[i].t, +i));
on('remove', (i) =>
  setPage(
    '撤去の確認',
    'house',
    '<p>' +
      types[game.plots[i].t][0] +
      'を撤去します。建築費の半額が戻ります。</p>' +
      btn('confirmRemove:' + i, '撤去する', 'minus', 'primary'),
  ),
);
on('confirmRemove', (i) => change('remove', { i: +i }));
on('place', () => {
  if (plan && selection) change(plan.i === undefined ? 'build' : 'move', { ...plan, ...selection });
});
on('cancel', () => {
  plan = selection = null;
  world.placement(false);
  paint();
});
on('skins', skins);
on('skin', (i) => change('skin', { i: +i }));
on('help', help);
on('fishing', (i) => fishing(+i));
on('bag', () =>
  setPage(
    '持ち物',
    'backpack',
    tiles() +
      '<div class="tile"><h3>' +
      num(game.coins) +
      '</h3><p>試遊OCTO　' +
      game.octo +
      '<br>お試し特別コイン　' +
      game.special +
      '枚<br>ルナコイン　' +
      game.luna +
      '枚（5皿ごとの試遊報酬）</p></div>' +
      btn('skins', '土地の景色を変更', 'map', 'green') +
      btn('tournaments', '港の三大会', 'trophy') +
      btn('challenge', '街の達成ミッション', 'award') +
      btn('recipes', 'レシピ帳', 'book-open') +
      btn('all', '施設一覧・移動', 'grid-2x2'),
  ),
);
on('rotate', () => world.rotate(1));
on('plus', () => world.zoomBy(1.16));
on('minus', () => world.zoomBy(0.86));
on('center', () => world.home());
on('walk', () => world.mode(!world.turn()));
function onWalk(w) {
  $('#stick').hidden = !w;
  $('[data-a=walk] span').textContent = w ? '街を見る' : 'おさんぽ';
  if (w) toast('左下のスティックか矢印キーで移動');
}
document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-a]');
  if (!b || b.disabled) return;
  const [key, arg] = b.dataset.a.split(':');
  events[key]?.(arg, b);
});
modal().addEventListener('close', () => {
  if (!modal().open) clearTimeout(fishTimer);
  if (!modal().open) cancelAnimationFrame(cookFrame);
});
function flatWorld() {
  document.body.classList.add('flat');
  $('#world').hidden = true;
  const board = $('#fallback');
  board.hidden = false;
  function rebuild() {
    let str = '';
    for (let z = -3; z <= 3; z++)
      for (let x = -3; x <= 3; x++) {
        const p = cell(game, x, z),
          id = game.plots.indexOf(p);
        str +=
          '<button ' +
          (inside(x, z) ? '' : 'class="path"') +
          ' data-cell="' +
          x +
          ',' +
          z +
          '" ' +
          (p ? 'data-i="' + id + '"' : '') +
          '>' +
          (p
            ? I(types[p.t][1]) +
              [
                'たこや木',
                'ねぎ畑',
                '牛小屋',
                '家',
                '食堂',
                'コーン',
                '鶏小屋',
                '釣り場',
                '公園',
                '風車',
                'ホテル',
                '灯台',
              ][Object.keys(types).indexOf(p.t)]
            : plan && inside(x, z)
              ? '＋'
              : '') +
          '</button>';
      }
    board.innerHTML = str;
  }
  board.onclick = (e) => {
    const target = e.target.closest('button');
    if (!target || !game.land) return;
    const [x, z] = target.dataset.cell.split(',').map(Number);
    if (plan) onPlace(x, z);
    else if (target.hasAttribute('data-i')) openPlot(+target.dataset.i);
  };
  rebuild();
  return {
    rebuild,
    placement: rebuild,
    tick() {},
    select(x, z) {
      board
        .querySelectorAll('button')
        .forEach((t) => t.classList.toggle('active', t.dataset.cell === x + ',' + z));
    },
  };
}
async function init() {
  try {
    raw = localStorage.getItem(FARM);
    if (raw !== null) {
      game = JSON.parse(raw);
      game.formulas ||= [];
      game.festival ||= { id: season().id, progress: 0, claimed: false };
      game.tournament ||= { started: 0, week: -1, fish: 0, delivery: 0, taste: 0, claimed: 0 };
      game.tournament = { started: 0, week: -1, fish: 0, delivery: 0, taste: 0, claimed: 0, ...game.tournament };
      if (!valid(game)) return warn();
      if (game.land && !game.tournament.started) game.tournament.started = Date.now();
      if (game.festival.id !== season().id) game.festival = { id: season().id, progress: 0, claimed: false };
      const migrated = JSON.stringify(game);
      if (migrated !== raw) { localStorage.setItem(FARM, migrated); raw = migrated; }
    }
  } catch {
    return warn();
  }
  try {
    const { createWorld } = await import('./world.js');
    world = createWorld({
      canvas: $('#world'),
      markers: $('#pins'),
      read: () => game,
      onHit: openPlot,
      onPlace,
      onWalk,
    });
  } catch (e) {
    console.warn('平面マップで起動', e);
    world = flatWorld();
    toast('軽量マップで起動しました');
  }
  $('#loading').hidden = true;
  paint();
  setInterval(() => {
    if (!document.hidden) tick();
  }, 500);
  window.addEventListener('storage', (e) => {
    if (e.key === FARM && raw !== e.newValue) location.reload();
  });
  window.addEventListener('pageshow', (e) => {
    if (e.persisted && localStorage.getItem(FARM) !== raw) location.reload();
  });
}
init();
