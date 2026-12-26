import { createRestaurantSession, seatCount } from './restaurant-session.js?v=15';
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
  residentsBook,
  season,
  tournamentDay,
  rankFor,
} from './sim.js?v=15';
decorate();
let game = start(),
  world,
  plan,
  selection,
  fishTimer,
  sauce = 0,
  ingredients = [],
  raw,
  cookFrame = 0,
  restaurantView = 'service',
  restaurantWorld = null;
const restaurantSession = createRestaurantSession();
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
const setPage = (name, icon, html) => { restaurantWorld?.dispose(); restaurantWorld = null; sheet(name, icon, html.replaceAll('data-act=', 'data-a=')); };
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
function change(a, data, after, quiet = false) {
  try {
    if (raw !== localStorage.getItem(FARM)) {
      location.reload();
      return;
    }
    const guest = a === 'sell' ? customer(game, game.plate?.guestName) : null;
    const sold = a === 'sell' ? game.plate : null;
    const res = step(game, a, data);
    const serial = JSON.stringify(res.s);
    localStorage.setItem(FARM, serial);
    game = res.s;
    raw = serial;
    if (modal().open && !quiet) close();
    if (plan) {
      plan = selection = null;
      world.placement(false);
    }
    paint();
    world.rebuild();
    if (quiet) { toast(res.result); return true; }
    if (after) after();
    else if (guest && sold) {
      const matched = sold.match;
      setPage(matched ? guest.name + 'も大よろこび！' : 'お客さんの感想', matched ? 'heart' : 'messages-square',
        '<div class="customer-card"><span class="customer-avatar">' + guest.emoji + '</span><div><strong>' + esc(guest.name) + '</strong><p>「' + esc(matched ? guest.happy : 'ごちそうさま！また新しい味も食べに来るね。') + '」</p><small>' + esc(sold.name) + '　★' + sold.stars + '　' + num(sold.price) + '</small></div></div>' + btn('cook', '次のお客さんを迎える', 'cooking-pot', 'primary'));
    } else toast(res.result);
    return true;
  } catch (e) {
    toast(e.name === 'QuotaExceededError' ? '空き容量が足りないため保存できません' : e.message);
    return false;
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
  if (p.t === 'diner') detail += btn('cook', 'レストランを管理', 'store', 'primary');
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
const restaurantLabels = { service: '営業', prep: '仕込み', menu: 'メニュー', staff: 'スタッフ', jobs: '求人', guests: '客図鑑', memo: 'メモ', sales: '売上' };
function restaurantTabs(active) {
  return '<div class="restaurant-tabs">' + Object.entries(restaurantLabels).map(([key, label]) => '<button data-a="restaurantTab:' + key + '" class="' + (active === key ? 'active' : '') + '">' + label + '</button>').join('') + '</div>';
}
function restaurant(tab = restaurantView) {
  restaurantView = tab;
  if (tab === 'prep') return cook();
  const r = game.restaurant;
  let content = '';
  if (tab === 'service') {
    const target = r.level * 80;
    content = '<div class="restaurant-front"><span>🍽️</span><div><strong id="restOpen">' + (r.open ? '営業中' : '閉店中') + '</strong><small>函館のマイランド食堂</small></div><b id="restTime">10:00</b></div><div class="restaurant-level"><strong id="restLevel">Lv.' + r.level + ' 食堂</strong><span id="restXp">次まで ' + Math.max(0, target - r.xp) + ' XP</span><div><i id="restProgress" style="width:' + Math.min(100, r.xp / target * 100) + '%"></i></div></div><div class="restaurant-stats"><div><small>評判</small><b id="restRating">' + r.rating + '</b></div><div><small>清潔度</small><b id="restClean">' + r.cleanliness + '%</b></div><div><small>客席</small><b id="restSeats">0/' + seatCount(r) + '</b></div></div><div class="restaurant-controls"><button id="restToggle" data-a="restaurantToggle" class="btn primary">' + (r.open ? '閉店する' : '開店する') + '</button><span id="restStock">作り置き ' + (r.stock||[]).length + '皿</span></div><div class="restaurant-3d"><canvas id="restaurantCanvas" aria-label="ボクセルのレストラン店内"></canvas><div id="restaurantActors" class="restaurant-actors"></div><div class="restaurant-caption" id="restCaption">注文・配膳・会計の吹き出しをタップ</div></div><div class="restaurant-orders" id="restOrders"></div><div class="tile"><h3>営業成績</h3><p id="restSales">販売 ' + game.sales + '皿　売上 ' + num(r.totalSales) + '</p><small>ホール係を雇うと注文・配膳・会計を自動で行います。1回の営業は店内時間10〜22時（約5分）です。</small></div>' + btn('restaurantTab:prep', '作り置きを仕込む', 'chef-hat', 'green') + btn('clean', '店内を掃除（20 FC）', 'flower-2', 'green');
  } else if (tab === 'menu') {
    content = '<div class="tile"><h3>本日のメニュー ' + r.menu.length + '/5</h3><p>発見した創作たこ焼きを最大5品登録。メニュー変更は閉店中にできます。</p></div>' + (game.recipes.length ? game.recipes.map((name) => '<div class="tile menu-recipe"><div><strong>' + esc(name) + '</strong><small>' + esc(recipeMaterials(name)) + '　／　在庫 ' + (r.stock||[]).filter(p=>p.name===name).length + '皿</small></div><button class="btn ' + (r.menu.includes(name) ? 'green' : '') + '" data-a="restaurantMenu:' + esc(name) + '" ' + (r.open ? 'disabled' : '') + '>' + (r.menu.includes(name) ? '登録中・外す' : 'メニューに追加') + '</button></div>').join('') : '<p>まず「仕込み」で自分のたこ焼きを作って、レシピを発見しよう。</p>');
  } else if (tab === 'staff') {
    const names = { cook: '仕込みシェフ', hall: 'ホールスタッフ', cleaner: 'おそうじ係' }, effects = { cook: '焼き加減に星＋1、売値＋12 FC', hall: '注文・配膳・会計を自動で担当', cleaner: '営業中の清潔度低下を軽減' };
    content = '<div class="tile"><h3>スタッフ ' + r.staff.length + '/3人</h3><p>役割の違う仲間を採用して、お店を育てよう。</p></div>' + (r.staff.length ? r.staff.map((role) => '<div class="tile"><h3>🧑‍🍳 ' + names[role] + '</h3><p>' + effects[role] + '</p><small>在籍中</small></div>').join('') : '<div class="tile">まだスタッフはいません。求人から仲間を探そう！</div>') + btn('restaurantTab:jobs', '求人を見る', 'users', 'green');
  } else if (tab === 'jobs') {
    const candidates = [['cook', '仕込みシェフ', 350, '焼き加減チャレンジを助ける'], ['hall', 'ホールスタッフ', 280, '注文・配膳・会計を自動化'], ['cleaner', 'おそうじ係', 300, '店内をきれいに保つ']];
    content = '<p>採用費は一度だけ。スタッフは最大3人まで。</p>' + candidates.map(([role, name, cost, effect]) => '<div class="tile"><h3>' + name + '</h3><p>' + effect + '</p>' + (r.staff.includes(role) ? '<small>採用済み</small>' : '<button class="btn green" data-a="hire:' + role + '" ' + (r.staff.length >= 3 || game.coins < cost ? 'disabled' : '') + '>採用　' + cost + ' FC</button>') + '</div>').join('');
  } else if (tab === 'guests') {
    content = '<p>料理を食べに来た住民の記録。</p>' + residentsBook.map((person) => '<div class="tile customer-card"><span class="customer-avatar">' + person.emoji + '</span><div><strong>' + esc(person.name) + '</strong><p>' + (r.guests[person.name] || 0) + '回来店</p><small>好み：' + esc(foods[person.item][0]) + '・' + esc(sauces[person.sauce]) + '</small></div></div>').join('');
  } else if (tab === 'memo') {
    const goals = [['創作料理を3種発見', game.recipes.length, 3], ['評判50を目指す', r.rating, 50], ['レストランLv.3', r.level, 3], ['住民10人の港町へ', game.residents, 10]];
    content = '<p>お店と街の成長メモ</p>' + goals.map(([label, value, target]) => '<div class="tile memo-row"><strong>' + label + '</strong><span>' + value + ' / ' + target + '</span><div><i style="width:' + Math.min(100, value / target * 100) + '%"></i></div></div>').join('');
  } else if (tab === 'sales') {
    content = '<div class="tile"><h3>売上記録</h3><p>販売 ' + game.sales + '皿　／　これまでの売上 ' + num(r.totalSales) + '</p></div>' + (r.records.length ? r.records.map((x) => '<div class="tile sale-row"><strong>' + esc(x.name) + '</strong><span>' + num(x.price) + '</span><small>' + esc(x.guest) + '　★' + x.stars + '</small></div>').join('') : '<p>最初のたこ焼きを販売すると、ここに記録されます。</p>');
  }
  setPage('レストラン', 'store', restaurantTabs(tab) + content);
  if (tab === 'service') {
    const canvas = $('#restaurantCanvas'), overlay = $('#restaurantActors');
    const act=(a,data)=>change(a,data,null,true);
    const onStatus=(guests,clock,server)=>{
      if(!canvas.isConnected)return;
      const r=game.restaurant, min=Math.floor(600+Math.min(clock,300)*2.4);
      $('#restTime').textContent=String(Math.floor(min/60)).padStart(2,'0')+':'+String(min%60).padStart(2,'0')+' '+(min<660?'朝営業':min<840?'ランチ':min<1020?'ティータイム':min<1260?'ディナー':'ラストオーダー');
      $('#restOpen').textContent=r.open?'営業中':guests.length?'閉店準備中':'閉店中';
      $('#restToggle').textContent=r.open?'閉店する':'開店する';
      $('#restLevel').textContent='Lv.'+r.level+' 食堂';
      $('#restXp').textContent='次まで '+Math.max(0,r.level*80-r.xp)+' XP';
      $('#restProgress').style.width=Math.min(100,r.xp/(80*r.level)*100)+'%';
      $('#restRating').textContent=r.rating;$('#restClean').textContent=r.cleanliness+'%';
      $('#restSeats').textContent=guests.length+'/'+seatCount(r);
      $('#restStock').textContent='作り置き '+(r.stock||[]).length+'皿';
      $('#restSales').textContent='今回 '+Math.max(0,game.sales-restaurantSession.startSales)+'皿 / '+num(Math.max(0,r.totalSales-restaurantSession.startRevenue))+'　累計 '+num(r.totalSales);
      $('#restCaption').textContent=r.open?(r.staff.includes('hall')?'スタッフが自動で接客中':'注文・配膳・会計をタップ'):(guests.length?'最後のお客さんを接客中':'開店するとお客さんが来店');
      const names={arrive:'入店中',think:'メニューを選んでいます',call:'注文',ordering:'注文受付中',stockwait:'在庫なし・仕込み待ち',cook:'調理中',servewait:'配膳',serving:'配膳中',eat:'食事中',walkcash:'会計へ移動',cashwait:'会計',cashwork:'会計中',reaction:'ごちそうさま！',leave:'退店中'};
      const orderHtml=guests.map(g=>'<div class="restaurant-order"><div><strong>'+esc(g.name)+'</strong><small>'+esc(g.order||'')+'</small></div>'+(['call','servewait','cashwait'].includes(g.state)?'<button type="button" data-a="restGuest:'+g.id+'" '+(server.job?'disabled':'')+'>'+names[g.state]+'</button>':'<span>'+names[g.state]+'</span>')+'</div>').join('');
      const el=$('#restOrders');if(el.dataset.html!==orderHtml){el.dataset.html=orderHtml;el.innerHTML=orderHtml||'<small>まだお客さんはいません</small>';}
    };
    onStatus(restaurantSession.guests,restaurantSession.clock,restaurantSession.server);
    import('./restaurant-world.js?v=15').then(({createRestaurantWorld})=>{
      if(!canvas.isConnected||!modal().open)return;
      restaurantWorld=createRestaurantWorld({canvas,overlay,read:()=>game,session:restaurantSession,act,onStatus});
    }).catch(()=>{
      if(!canvas.isConnected||!modal().open)return;
      canvas.hidden=true;$('#restCaption').textContent='軽量モード：下の一覧から接客できます';
      const timer=setInterval(()=>{if(!canvas.isConnected){clearInterval(timer);return;}restaurantSession.tick(.25,game,act);onStatus(restaurantSession.guests,restaurantSession.clock,restaurantSession.server);},250);
      restaurantWorld={dispose:()=>clearInterval(timer)};
    });
  }
}
function recipeMaterials(name) {
  const index = game.recipes.indexOf(name), formula = game.formulas[index];
  if (!formula) return '食材の記録はありません';
  const [sauceId, ids = ''] = formula.split(':');
  return 'ボディ：たこや木の実　／　トッピング：' + (ids ? ids.split('+').map((id) => foods[id]?.[0] || id).join('＋') : 'なし') + '　／　' + sauces[Number(sauceId)];
}
function cook() {
  const tabs = restaurantTabs('prep');
  const stock=game.restaurant.stock||[];
  const stockPanel='<div class="tile"><h3>作り置き '+stock.length+'/60皿</h3><p>登録済みのレシピをまとめて仕込めます。</p></div>'+game.recipes.map((name,i)=>'<div class="tile"><strong>'+esc(name)+'</strong><small> 在庫 '+stock.filter(p=>p.name===name).length+'皿　'+esc(recipeMaterials(name))+'</small><div class="prep-amount">'+[1,3,5].map(n=>'<button data-a="restBatch:'+i+'-'+n+'">'+n+'皿作る</button>').join('')+'</div></div>').join('');
  if (game.plate) {
    const a = game.plate;
    setPage(
      '焼き上がり！',
      'cooking-pot',
      tabs + '<canvas width="720" height="326" class="plate" role="img" aria-label="焼きたてのたこ焼き"></canvas><div class="tile"><h3>' +
        esc(a.name) +
        '</h3><div class="stars">' +
        '★'.repeat(a.stars) +
        '</div><div class="price">売値 ' +
        num(a.price) +
        '</div><small>作り置きに追加すると営業中に提供できます。メニューに登録して開店しましょう。</small></div>' +
        btn('restStock', '作り置きに追加する', 'store', 'primary'),
    );
    plateArt($('.plate'), a);
    return;
  }
  ingredients = ingredients.filter((i) => game.inv[i]);
  const enough = game.inv.base > 0;
  const event = season();
  setPage(
    'レストラン',
    'cooking-pot',
      tabs + stockPanel + '<div class="tile"><h3>創作たこ焼き・新レシピ</h3></div><div class="tile"><h3>たこ焼きボディ　たこや木の実 ×1　（残り ' +
      game.inv.base +
      '）</h3><p>' +
      (enough ? 'ボディに具材を最大3種類のせて、ソースを選ぼう。新しい組み合わせをメニューに登録できます。' : 'たこや木の実を収穫して、たこ焼きボディを作ろう。') +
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
      '<div class="festival-card"><strong id="seasonMark">' + esc(event.name) + '</strong><span>季節のメニューを3皿販売</span><b id="seasonProgress">' + game.festival.progress + ' / 3</b><div id="festivalTrack"><i></i></div>' + (game.festival.claimed ? '<small>特別コイン獲得済み</small>' : '') + '</div>' +
      '<div class="tile" id="estimate"></div>' +
      (enough
        ? btn('bake', 'たこ焼きを焼く', 'chef-hat', 'primary')
        : btn('harvest', '一括収穫', 'sprout', 'green')) +
      btn('recipes', '創作レシピ図鑑 (' + game.recipes.length + ')', 'book-open') +
      btn('deliver', '青ねぎを納品（3〜10個）', 'boxes', 'green'),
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
      '</p><small>' + (d.match ? '好みに合うお客さんで ＋24 FC' : 'お客さんの好みに合わせると ＋24 FC') + (d.seasonal ? '　季節メニュー ＋16 FC' : '') + '</small>';
}
function cookingGame() {
  let taps = 0, good = 0, position = 0, origin = performance.now(), done = false;
  setPage('焼き加減チャレンジ', 'cooking-pot', '<div class="tile"><h3>光るところでタップ！</h3><p>黄色い針を緑のゾーンに合わせよう。3回挑戦できます。</p></div><div class="heat-meter"><i></i><b></b></div><div class="heat-score" id="heatScore">成功 0 / 3</div><button class="btn primary" id="turnTap" data-a="turn">ひっくり返す！</button><small class="heat-help">2回以上成功で星と売値アップ</small>');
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
    setTimeout(() => change('bake', { sauce, items: ingredients, skill, forStock:true }, cook), 650);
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
      '<div class="tile"><h3>① 収穫</h3><p>島を試遊OCTOで購入し、たこや木・ねぎ畑・飼育小屋をタップ。「一括収穫」も使えます。</p></div><div class="tile"><h3>② 創作料理と営業</h3><p>たこ焼きボディにトッピングを最大3種類のせ、ソースを選んで焼こう。発見した料理はメニューに登録。営業中に販売すると評判と店のレベルが上がります。</p></div><div class="tile"><h3>③ 街づくり</h3><p>家を建て、料理を売って住民を増やすと、新しい施設が解放されます。</p></div><p>' +
      (document.body.classList.contains('flat')
        ? 'この環境では軽量な平面マップを使用中です。'
        : '画面をドラッグして回転、ピンチで拡大縮小。「おさんぽ」では左下のスティックか矢印キーで歩けます。') +
      '</p><small>ゲスト体験版 v1.5 ・ このブラウザに自動保存します。実際のOCTOやトレカ特典は使いません。</small>',
  );
}
on('buy', () => change('buy'));
on('harvest', () => change('harvest', {}));
on('collect', () => {
  const i = +$('#collect').dataset.idx;
  if (game.plots[i].t === 'pond') fishing(i);
  else change('harvest', { i });
});
on('cook', () => restaurant('service'));
on('restaurantTab', (tab) => restaurant(tab));
on('restaurantToggle', () => change('restaurant-toggle', {}, null, true));
on('restGuest', id => restaurantSession.request(restaurantSession.guests.find(g=>g.id===+id),game));
on('restStock', () => change('restaurant-stock', {}, cook));
on('restBatch', arg => {const [i,n]=arg.split('-').map(Number);change('restaurant-batch',{name:game.recipes[i],n},cook);});
on('restaurantMenu', (name) => change('restaurant-menu', { name }, () => restaurant('menu')));
on('hire', (role) => change('restaurant-hire', { role }, () => restaurant('jobs')));
on('clean', () => change('restaurant-clean', {}, () => restaurant('service')));
on('prep', cook);
on('sell', () => change('sell'));
on('deliver', () => change('deliver'));
on('bake', cookingGame);
on('ingredient', (id, b) => {
  if (ingredients.includes(id)) ingredients = ingredients.filter((t) => t !== id);
  else if (ingredients.length < 3) ingredients.push(id);
  else return toast('トッピングは3種類までです');
  b.setAttribute('aria-pressed', ingredients.includes(id));
  preview();
});
on('recipes', () => restaurant('menu'));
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
  if (!modal().open) { restaurantWorld?.dispose(); restaurantWorld = null; }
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
      const savedRestaurant = game.restaurant && typeof game.restaurant === 'object' ? game.restaurant : {};
      game.restaurant = {
        open: savedRestaurant.open === true,
        level: Number.isSafeInteger(savedRestaurant.level) && savedRestaurant.level > 0 ? Math.min(99, savedRestaurant.level) : 1,
        xp: Number.isSafeInteger(savedRestaurant.xp) && savedRestaurant.xp >= 0 ? savedRestaurant.xp : 0,
        rating: Number.isSafeInteger(savedRestaurant.rating) && savedRestaurant.rating >= 0 ? Math.min(100, savedRestaurant.rating) : 30,
        cleanliness: Number.isSafeInteger(savedRestaurant.cleanliness) && savedRestaurant.cleanliness >= 0 ? Math.min(100, savedRestaurant.cleanliness) : 100,
        totalSales: Number.isSafeInteger(savedRestaurant.totalSales) && savedRestaurant.totalSales >= 0 ? savedRestaurant.totalSales : 0,
        staff: Array.isArray(savedRestaurant.staff) ? [...new Set(savedRestaurant.staff.filter((role) => ['cook', 'hall', 'cleaner'].includes(role)))].slice(0, 3) : [],
        menu: Array.isArray(savedRestaurant.menu) ? [...new Set(savedRestaurant.menu.filter((name) => game.recipes.includes(name)))].slice(0, 5) : [],
        guests: savedRestaurant.guests && typeof savedRestaurant.guests === 'object' && !Array.isArray(savedRestaurant.guests) ? savedRestaurant.guests : {},
        stock: Array.isArray(savedRestaurant.stock) ? savedRestaurant.stock : [],
        records: Array.isArray(savedRestaurant.records) ? savedRestaurant.records.filter((row) => row && typeof row.name === 'string' && Number.isSafeInteger(row.price) && Number.isSafeInteger(row.stars) && typeof row.guest === 'string').slice(0, 10) : [],
      };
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
