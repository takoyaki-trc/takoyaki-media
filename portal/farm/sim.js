// Local trial economy only. No access to the existing wallet or player credentials.
export const foods = {
  base: ['たこや木の実', 'cherry'],
  green: ['青ねぎ', 'sprout'],
  cheese: ['チーズ', 'milk'],
  corn: ['とうもろこし', 'wheat'],
  fish: ['イカ', 'fish'],
  egg: ['たまご', 'egg'],
};
export const types = {
  tree: ['たこや木', 'tree-deciduous', 85, 0, 'base', 18],
  field: ['ねぎ畑', 'sprout', 55, 0, 'green', 20],
  barn: ['飼育小屋', 'milk', 120, 0, 'cheese', 26],
  home: ['青い屋根の家', 'house', 130, 0],
  diner: ['レストラン', 'cooking-pot', 0, 0],
  corn: ['とうもろこし畑', 'wheat', 110, 3, 'corn', 24],
  coop: ['にわとり小屋', 'egg', 150, 5, 'egg', 25],
  pond: ['釣り場', 'fish', 180, 5],
  park: ['花の公園', 'flower-2', 165, 7],
  mill: ['風車小屋', 'wind', 260, 9],
  inn: ['港のホテル', 'building-2', 420, 13],
  beacon: ['白い灯台', 'landmark', 600, 19],
};
export const descriptions = {
  home: '住民の定員 ＋2',
  diner: 'たこ焼きを焼いて販売',
  tree: '18秒ごとにたこや木の実 ＋4',
  field: '20秒ごとに青ねぎ ＋2',
  barn: '26秒ごとにチーズ ＋2',
  corn: '24秒ごとにコーン ＋2',
  coop: '25秒ごとにたまご ＋2',
  pond: 'イカ釣り。記録を大会へ登録',
  park: '1か所ごとに料理の売値 ＋8',
  mill: '収穫量 ＋1（各施設）',
  inn: '住民の定員 ＋6。旅人が来店',
  beacon: '観光客が来店。料理の売値 ＋30',
};
export const describe = (t) => descriptions[t] || foods[types[t][4]][0] + 'を収穫';
export const sauces = ['甘口ソース', 'ピリ辛どろ', '函館しお'];
export const residentsBook = [
  { name: '港の船長', emoji: '🧑‍✈️', item: 'fish', sauce: 2, line: '港の帰りに、イカ入りのしお味をひと皿！', happy: 'こりゃうまい！港仲間にも教えてくるよ。' },
  { name: 'ねぎ好きの園芸家', emoji: '👩‍🌾', item: 'green', sauce: 0, line: '畑の青ねぎに合う甘口をお願い。', happy: 'ねぎの香りが最高！畑仕事の疲れも飛んだよ。' },
  { name: 'チーズ好きの学生', emoji: '🧑‍🎓', item: 'cheese', sauce: 1, line: '今日はチーズ多めのピリ辛が食べたい！', happy: 'この組み合わせ、友だちにも自慢しちゃおう。' },
  { name: '卵好きの親子', emoji: '👨‍👩‍👧', item: 'egg', sauce: 0, line: 'たまごを使った甘口を一緒に食べよう。', happy: 'ふわふわでおいしいね！また家族で来るよ。' },
  { name: 'コーン好きの旅人', emoji: '🧳', item: 'corn', sauce: 2, line: '旅のおともにコーン入りのしお味！', happy: '函館の思い出がひとつ増えたよ。' },
  { name: '小さなたこ民', emoji: '🐙', item: 'green', sauce: 1, line: 'ねぎ入りのピリ辛を食べてみたい！', happy: 'ぴりっとして元気が出た！' },
];
export const customer = (s, name = '') => {
  if (name) {
    const exact = residentsBook.find((p) => p.name === name);
    if (exact) return exact;
  }
  if (name === '夜景を見に来た旅人' || ((count(s, 'inn') || count(s, 'beacon')) && s.sales % 4 === 3))
    return { name: '夜景を見に来た旅人', emoji: '🌃', item: 'fish', sauce: 2, line: '港の夜景を見たあとに、イカのしお味を食べたいな。', happy: '夜景もたこ焼きも、忘れられない旅になった！' };
  const people = Math.max(1, Math.min(residentsBook.length, s.residents));
  return residentsBook[s.sales % people];
};
export const season = (date = new Date()) => {
  const month = date.getMonth() + 1;
  return month === 12 || month <= 2
    ? { id: 'winter', name: '冬の港まつり', ingredient: 'egg', sauce: 2, color: '#d9efff', item: 'たまご' }
    : month <= 5
      ? { id: 'spring', name: '桜の花まつり', ingredient: 'cheese', sauce: 0, color: '#ffe1ef', item: 'チーズ' }
      : month <= 8
        ? { id: 'summer', name: '函館みなと祭り', ingredient: 'fish', sauce: 1, color: '#d5fbec', item: 'イカ' }
        : { id: 'autumn', name: '実りの収穫祭', ingredient: 'corn', sauce: 0, color: '#ffedca', item: 'コーン' };
};
const day = 86_400_000;
export const tournamentDay = (s, now = Date.now()) => {
  const t = s.tournament;
  if (!t?.started || now < t.started) return { open: true, day: 1, rest: false, phase: 0, key: 'fish', ends: t?.started || now };
  const elapsed = now - t.started;
  const cycle = Math.floor(elapsed / (30 * day));
  const cycleDay = Math.floor((elapsed % (30 * day)) / day);
  const phase = Math.floor(cycleDay / 10);
  const currentDay = cycleDay % 10;
  const key = ['fish', 'delivery', 'taste'][phase];
  return {
    open: currentDay < 7,
    day: currentDay < 7 ? currentDay + 1 : currentDay - 6,
    rest: currentDay >= 7,
    phase,
    key,
    cycle,
    ends: t.started + (cycle * 30 + phase * 10 + (currentDay < 7 ? 7 : 10)) * day,
  };
};
const tournamentScore = (s, key) => s.tournament?.[key] || 0;
export const ranks = { fish: [1500, 1000, 500], delivery: [30, 20, 10], taste: [12, 8, 4] };
export const rankFor = (score, key) => ranks[key].findIndex((target) => score >= target) + 1 || 4;
export const count = (s, t) => s.plots.filter((b) => b.t === t).length;
export const capacity = (s) => count(s, 'home') * 2 + count(s, 'inn') * 6;
export const town = (s) =>
  s.residents >= 19
    ? '港町'
    : s.residents >= 9
      ? 'にぎやかな街'
      : s.residents >= 5
        ? '小さな村'
        : s.residents >= 3
          ? '集落'
          : '開拓地';
export const ready = (p, now = Date.now()) => Math.max(0, Math.ceil((p.due - now) / 1000));
export const cell = (s, x, z) => s.plots.find((p) => p.x === x && p.z === z);
export const inside = (x, z) =>
  Number.isInteger(x) &&
  Number.isInteger(z) &&
  Math.abs(x) <= 3 &&
  Math.abs(z) <= 3 &&
  z !== 0 &&
  !(x === 0 && z > 0);
export const empty = (s, x, z) => inside(x, z) && !cell(s, x, z);
export const makePlot = (t, x, z) => ({ t, x, z, due: 0 });
export function start() {
  return {
    v: 1,
    land: false,
    octo: 1500,
    special: 0,
    luna: 0,
    coins: 300,
    residents: 0,
    sales: 0,
    inv: Object.fromEntries(Object.keys(foods).map((f) => [f, 0])),
    plots: [
      makePlot('tree', -1, 1),
      makePlot('field', 1, 1),
      makePlot('diner', 0, -1),
      makePlot('home', -2, -1),
      makePlot('barn', 2, -1),
    ],
    recipes: [],
    plate: null,
    last: '',
    harvests: 0,
    fishBest: 0,
    skin: 0,
    unlocked: [0],
    stamp: 0,
    best: 0,
    formulas: [],
    festival: { id: season().id, progress: 0, claimed: false },
    tournament: { started: 0, week: -1, fish: 0, delivery: 0, taste: 0, claimed: 0 },
    restaurant: { open: false, level: 1, xp: 0, rating: 30, cleanliness: 100, totalSales: 0, staff: [], menu: [], guests: {}, records: [], stock: [] },
    rev: 0,
  };
}
const num = (x, limit = 1e9) => Number.isSafeInteger(x) && x >= 0 && x <= limit;
const titleOk = (t) => typeof t === 'string' && t.length < 45;
export function valid(s) {
  if (
    !s ||
    s.v !== 1 ||
    s.land !== true ||
    !['octo', 'coins', 'special', 'luna', 'sales', 'residents', 'fishBest', 'harvests', 'rev', 'stamp'].every(
      (k) => num(s[k]),
    ) ||
    !num(s.best ?? 0, 5) ||
    !num(s.stamp, 7) ||
    !s.inv ||
    !Object.keys(foods).every((k) => num(s.inv[k])) ||
    !Array.isArray(s.plots) ||
    s.plots.length > 39 ||
    !s.plots.every(
      (p) =>
        p && typeof p.t === 'string' && Object.hasOwn(types, p.t) && inside(p.x, p.z) && num(p.due, 9e12),
    ) ||
    new Set(s.plots.map((p) => p.x + ':' + p.z)).size !== s.plots.length ||
    !['tree', 'diner', 'field', 'home', 'barn'].every((t) => count(s, t) > 0) ||
    count(s, 'diner') !== 1 ||
    s.residents > capacity(s) ||
    s.residents < 1 ||
    !Array.isArray(s.recipes) ||
    s.recipes.length > 100 ||
    !s.recipes.every(titleOk) ||
    !titleOk(s.last) ||
    ![0, 1, 2, 3].includes(s.skin) ||
    !Array.isArray(s.unlocked) ||
    s.unlocked.length > 4 ||
    !s.unlocked.every((x) => [0, 1, 2, 3].includes(x)) ||
    !s.unlocked.includes(0) ||
    !s.unlocked.includes(s.skin) ||
    (s.formulas !== undefined && (!Array.isArray(s.formulas) || s.formulas.length > 100 || !s.formulas.every((f) => typeof f === 'string' && /^[0-2]:[a-z+]*$/.test(f)))) ||
    (s.festival !== undefined && (!s.festival || typeof s.festival.id !== 'string' || !num(s.festival.progress, 3) || typeof s.festival.claimed !== 'boolean')) ||
    (s.tournament !== undefined && (!s.tournament || !['started', 'week', 'fish', 'delivery', 'taste', 'claimed'].every((k) => Number.isSafeInteger(s.tournament[k]) && s.tournament[k] >= -1 && s.tournament[k] <= 9e12)))
    || (s.restaurant !== undefined && (!s.restaurant || typeof s.restaurant.open !== 'boolean' || !num(s.restaurant.level, 99) || s.restaurant.level < 1 || !num(s.restaurant.xp) || !num(s.restaurant.rating, 100) || !num(s.restaurant.cleanliness, 100) || !num(s.restaurant.totalSales) || !Array.isArray(s.restaurant.staff) || s.restaurant.staff.length > 3 || !s.restaurant.staff.every((x) => ['cook', 'hall', 'cleaner'].includes(x)) || !Array.isArray(s.restaurant.menu) || s.restaurant.menu.length > 5 || !s.restaurant.menu.every((x) => s.recipes.includes(x)) || !s.restaurant.guests || typeof s.restaurant.guests !== 'object' || !Array.isArray(s.restaurant.records) || s.restaurant.records.length > 10 || (s.restaurant.stock !== undefined && (!Array.isArray(s.restaurant.stock) || s.restaurant.stock.length > 60 || !s.restaurant.stock.every(p => p && s.recipes.includes(p.name) && num(p.price, 1e4) && num(p.stars, 5) && Array.isArray(p.items) && p.items.length <= 3 && p.items.every(k => Object.hasOwn(foods,k) && k !== "base") && Number.isInteger(p.sauce) && !!sauces[p.sauce])))))
  )
    return false;
  return (
    s.plate === null ||
    (!!s.plate && titleOk(s.plate.name) && num(s.plate.price, 1e4) && num(s.plate.stars, 5))
  );
}
export function dish(s, a, items, guestName = '') {
  if (
    !Number.isInteger(a) ||
    !sauces[a] ||
    !Array.isArray(items) ||
    items.length > 3 ||
    new Set(items).size !== items.length ||
    items.some((f) => !Object.hasOwn(foods, f) || f === 'base')
  )
    throw Error('具材を確認してください');
  const toppings = Object.keys(foods).filter((f) => items.includes(f));
  const key = toppings.join('+');
  const combo = {
    'green+cheese': 'ねぎチーズ',
    'corn+egg': '黄金コーン',
    'cheese+corn': '道産チーズコーン',
    'green+fish': 'ねぎイカ',
    'fish+egg': 'ふわとろイカ',
    'green+cheese+corn': '港町ねぎチーズコーン',
    'green+corn+fish': '海鮮ねぎコーン',
    'green+fish+egg': 'ねぎイカ玉',
    'cheese+corn+egg': 'とろ玉チーズコーン',
    'cheese+fish+egg': 'イカチーズ玉',
  }[key];
  let name =
    (toppings.length
      ? combo || toppings.map((f) => (f === 'corn' ? 'コーン' : foods[f][0])).join('')
      : 'たこ') +
    '焼き・' +
    ['甘口', 'どろ', 'しお'][a];
  const guest = customer(s, guestName);
  const match = items.includes(guest.item) || a === guest.sauce;
  const stars = Math.min(5, 1 + toppings.length + Number(!!combo) + Number(match));
  const formula = a + ':' + [...items].sort().join('+');
  const price =
    46 + stars * 16 + Math.min(s.residents, 35) * 3 + count(s, 'park') * 8 + (count(s, 'beacon') ? 30 : 0);
  const event = season();
  const seasonal = event.id === s.festival?.id && (items.includes(event.ingredient) || a === event.sauce);
  if (seasonal) name = event.name + '・' + name;
  return { name, stars, price: price + (match ? 24 : 0) + (seasonal ? 16 : 0), formula, items: [...items], sauce: a, match, seasonal };
}
export function step(current, action, data = {}, now = Date.now()) {
  const s = structuredClone(current);
  s.formulas ||= [];
  s.festival ||= { id: season(new Date(now)).id, progress: 0, claimed: false };
  s.tournament ||= { started: 0, week: -1, fish: 0, delivery: 0, taste: 0, claimed: 0 };
  s.restaurant ||= { open: false, level: 1, xp: 0, rating: 30, cleanliness: 100, totalSales: 0, staff: [], menu: [], guests: {}, records: [], stock: [] };
  s.restaurant.stock ||= [];
  if (s.festival.id !== season(new Date(now)).id) s.festival = { id: season(new Date(now)).id, progress: 0, claimed: false };
  const event = tournamentDay(s, now);
  if (s.tournament.started && event.cycle !== s.tournament.week) {
    s.tournament.week = event.cycle;
    s.tournament.fish = 0;
    s.tournament.delivery = 0;
    s.tournament.taste = 0;
    s.tournament.claimed = 0;
  }
  const { x, z, t, i } = data;
  const p = s.plots[i];
  let result = '';
  const need = (ok, why) => {
    if (!ok) throw Error(why);
  };
  need(s.land || action === 'buy', 'まず土地を購入してください');
  switch (action) {
    case 'buy':
      need(!s.land && s.octo >= 1000, '購入済みです');
      s.land = true;
      s.octo -= 1000;
      s.residents = 1;
      s.tournament.started = now;
      result = 'ようこそ、函館のマイランドへ！';
      break;
    case 'harvest': {
      const list = (i === undefined ? s.plots : [p]).filter((q) => q && types[q.t][4] && !ready(q, now));
      need(list.length, 'もう少しで収穫できます');
      result = list
        .map((q) => {
          const def = types[q.t],
            k = def[4],
            n = (k === 'base' ? 4 : 2) + (count(s, 'mill') ? 1 : 0);
          s.inv[k] += n;
          q.due = now + def[5] * 1000;
          s.harvests++;
          return foods[k][0] + ' ＋' + n;
        })
        .join('　');
      if (list.length > 4) result = list.length + 'か所で収穫しました';
      break;
    }
    case 'build':
      need(Object.hasOwn(types, t) && t !== 'diner' && empty(s, x, z), '空いた草地を選んでください');
      need(s.residents >= types[t][3], '住民が足りません');
      need(s.coins >= types[t][2], 'ファームコインが足りません');
      s.coins -= types[t][2];
      s.plots.push(makePlot(t, x, z));
      result = types[t][0] + 'が完成！';
      if (t === 'home' || t === 'inn') {
        s.residents++;
        result += '　住民 ＋1';
      }
      break;
    case 'move':
      need(p && empty(s, x, z), '空いた草地を選んでください');
      p.x = x;
      p.z = z;
      result = types[p.t][0] + 'を移動しました';
      break;
    case 'remove': {
      need(p && count(s, p.t) > 1, '最後の1棟は残しましょう');
      const amount = Math.floor(types[p.t][2] / 2);
      s.plots.splice(i, 1);
      need(s.residents <= capacity(s), '住民の家が足りなくなります');
      s.coins += amount;
      result = '撤去しました　＋' + amount + ' FC';
      break;
    }
    case 'bake': {
      need(!s.plate, '先に前のひと皿を売りましょう');
      const plate = dish(s, data.sauce, data.items, data.guestName);
      if (data.guestName) plate.guestName = data.guestName;
      const skill = Math.max(0, Math.min(2, Number.isInteger(data.skill) ? data.skill : 0));
      const staffBonus = s.restaurant.staff.includes('cook') ? 1 : 0;
      plate.stars = Math.min(5, plate.stars + skill + staffBonus);
      plate.price += skill * 18 + staffBonus * 12;
      for (const k of ['base', ...data.items]) {
        need(s.inv[k] > 0, foods[k][0] + 'が足りません');
        s.inv[k]--;
      }
      s.plate = plate;
      if (!s.recipes.includes(plate.name)) {
        s.recipes.unshift(plate.name);
        s.formulas.unshift(plate.formula);
      }
      if (s.restaurant.menu.length < 5 && !s.restaurant.menu.includes(plate.name)) s.restaurant.menu.unshift(plate.name);
      if (!data.forStock && !s.restaurant.open && s.restaurant.menu.length === 1 && s.sales === 0) s.restaurant.open = true;
      result = '焼き上がりました！';
      break;
    }
    case 'restaurant-stock': {
      need(s.plate, '先にたこ焼きを焼きましょう');
      need(s.restaurant.stock.length < 60, '作り置きは60皿までです');
      s.restaurant.stock.push(s.plate);
      s.plate = null;
      result = '作り置きに1皿追加しました';
      break;
    }
    case 'restaurant-batch': {
      const name = data.name, n = data.n;
      need([1, 3, 5].includes(n) && s.recipes.includes(name), 'レシピと数量を確認してください');
      need(s.restaurant.stock.length + n <= 60, '作り置きは60皿までです');
      const formula = s.formulas[s.recipes.indexOf(name)];
      need(typeof formula === 'string', 'レシピの材料がありません');
      const [a, ids] = formula.split(':');
      const items = ids ? ids.split('+') : [];
      const plate = dish(s, Number(a), items);
      plate.name = name;
      for (const k of ['base', ...items]) {
        need(s.inv[k] >= n, foods[k][0] + 'が足りません');
        s.inv[k] -= n;
      }
      if (s.restaurant.staff.includes('cook')) {
        plate.stars = Math.min(5, plate.stars + 1);
        plate.price += 12;
      }
      for (let i = 0; i < n; i++) s.restaurant.stock.push({...plate});
      result = name + 'を' + n + '皿仕込みました';
      break;
    }
    case 'restaurant-lost':
      s.restaurant.rating = Math.max(0, s.restaurant.rating - 1);
      result = 'お客さんが帰りました';
      break;
    case 'restaurant-checkout':
    case 'sell': {
      let plate;
      if (action === 'restaurant-checkout') {
        const i = s.restaurant.stock.findIndex(p => p.name === data.name);
        need(i >= 0, '料理の在庫がありません');
        const person = customer(s, data.guestName);
        plate = s.restaurant.stock.splice(i, 1)[0];
        const match = Array.isArray(plate.items) && (plate.items.includes(person.item) || plate.sauce === person.sauce);
        plate.price = Math.max(1, plate.price + (match ? 24 : 0) - (plate.match ? 24 : 0));
        plate.match = match;
        plate.guestName = person.name;
      } else {
        need(s.restaurant.open, '先にレストランを開店してください');
        need(s.plate, '先にたこ焼きを焼きましょう');
        plate = s.plate;
        s.plate = null;
      }
      const { price, name } = plate;
      s.best = Math.max(s.best || 0, plate.stars);
      s.last = name;
      s.sales++;
      s.coins += price;
      result = '完売！　＋' + price + ' FC';
      if (capacity(s) > s.residents) {
        s.residents++;
        result += '　新しい住民 ＋1';
      }
      if (s.sales === 1) {
        s.special += 1;
        result += '　お試し特別コイン ＋1';
      }
      if (s.sales % 5 === 0) {
        s.luna++;
        result += '　ルナコイン ＋1';
      }
      if (plate?.match) result += '　お客さんの好み！ ＋24 FC';
      if (plate?.seasonal && !s.festival.claimed) {
        s.festival.progress = Math.min(3, s.festival.progress + 1);
        if (s.festival.progress >= 3) {
          s.festival.claimed = true;
          s.special++;
          result += '　季節のイベント達成！ 特別コイン ＋1';
        } else result += '　季節のイベント ＋1';
      }
      if (plate?.stars === 5 && event.open && event.key === 'taste') s.tournament.taste++;
      const guest = customer(current, plate.guestName);
      s.restaurant.guests[guest.name] = (s.restaurant.guests[guest.name] || 0) + 1;
      s.restaurant.records.unshift({ name, price, stars: plate.stars, guest: guest.name, at: now });
      s.restaurant.records = s.restaurant.records.slice(0, 10);
      s.restaurant.totalSales += price;
      s.restaurant.xp += 8 + plate.stars * 4;
      while (s.restaurant.level < 99 && s.restaurant.xp >= s.restaurant.level * 80) {
        s.restaurant.xp -= s.restaurant.level * 80;
        s.restaurant.level++;
        s.restaurant.rating = Math.min(100, s.restaurant.rating + 2);
        result += '　レストラン Lv.' + s.restaurant.level + '！';
      }
      s.restaurant.rating = Math.max(0, Math.min(100, s.restaurant.rating + (plate.match ? 2 : -1) + (s.restaurant.staff.includes('hall') ? 1 : 0)));
      s.restaurant.cleanliness = Math.max(0, s.restaurant.cleanliness - (s.restaurant.staff.includes('cleaner') ? 1 : 4));
      break;
    }
    case 'restaurant-toggle':
      if (!s.restaurant.open && !s.restaurant.menu.length) {
        const fallback = s.plate?.name || s.recipes[0];
        if (fallback) s.restaurant.menu.push(fallback);
      }
      if (!s.restaurant.open) need(s.restaurant.menu.length > 0, '先に料理を作ってメニューに登録してください');
      s.restaurant.open = !s.restaurant.open;
      result = s.restaurant.open ? 'レストランを開店しました！' : '本日の営業を終了しました';
      break;
    case 'restaurant-menu': {
      need(!s.restaurant.open, '閉店中にメニューを変更してください');
      need(typeof data.name === 'string' && s.recipes.includes(data.name), '発見済みの料理を選んでください');
      const index = s.restaurant.menu.indexOf(data.name);
      if (index >= 0) {
        s.restaurant.menu.splice(index, 1);
        result = data.name + 'をメニューから外しました';
      } else {
        need(s.restaurant.menu.length < 5, 'メニューは5品までです');
        s.restaurant.menu.push(data.name);
        result = data.name + 'をメニューに登録しました';
      }
      break;
    }
    case 'restaurant-hire': {
      const jobs = { cook: ['仕込みシェフ', 350], hall: ['ホールスタッフ', 280], cleaner: ['おそうじ係', 300] };
      need(Object.hasOwn(jobs, data.role) && !s.restaurant.staff.includes(data.role), 'このスタッフは採用できません');
      need(s.restaurant.staff.length < 3, 'スタッフは3人までです');
      need(s.coins >= jobs[data.role][1], 'ファームコインが足りません');
      s.coins -= jobs[data.role][1];
      s.restaurant.staff.push(data.role);
      result = jobs[data.role][0] + 'を採用しました！';
      break;
    }
    case 'restaurant-clean':
      need(s.restaurant.cleanliness < 100, '店内はもうきれいです');
      need(s.coins >= 20, '掃除用品に20 FC必要です');
      s.coins -= 20;
      s.restaurant.cleanliness = Math.min(100, s.restaurant.cleanliness + 25);
      result = '店内を掃除しました　清潔度 ＋25';
      break;
    case 'fish':
      need(
        p?.t === 'pond' && !ready(p, now) && num(data.weight, 5000) && data.weight > 0,
        'もう少し待ちましょう',
      );
      s.inv.fish++;
      s.fishBest = Math.max(data.weight, s.fishBest);
      if (event.open && event.key === 'fish') s.tournament.fish = Math.max(data.weight, s.tournament.fish);
      p.due = now + 15000;
      result = 'イカを釣り上げた！ ' + data.weight + ' g';
      break;
    case 'deliver': {
      const amount = Math.min(10, s.inv.green);
      need(amount >= 3, '青ねぎが3個必要です');
      s.inv.green -= amount;
      if (event.open && event.key === 'delivery') s.tournament.delivery += amount;
      s.coins += amount * 20;
      result = '青ねぎを' + amount + '個納品！ ＋' + amount * 20 + ' FC';
      break;
    }
    case 'tournament-claim': {
      need(s.tournament.started && event.rest && event.phase === i, 'この部門の結果発表期間ではありません');
      need([0, 1, 2].includes(i) && !(s.tournament.claimed & (1 << i)), 'この部門の報酬は受け取り済みです');
      const key = ['fish', 'delivery', 'taste'][i];
      const rank = rankFor(tournamentScore(s, key), key);
      s.tournament.claimed |= 1 << i;
      s.luna += rank === 1 ? 5 : rank === 2 ? 3 : rank === 3 ? 1 : 0;
      result = rank === 4 ? '今回の参加記録を保存しました' : '大会 ' + rank + '位！ ルナコイン ＋' + (rank === 1 ? 5 : rank === 2 ? 3 : 1);
      break;
    }
    case 'challenge': {
      need([0, 1, 2].includes(i) && !(s.stamp & (1 << i)), '受け取り済みです');
      if (i === 0) need(s.fishBest >= 1000, '1,000g以上のイカを釣りましょう');
      if (i === 1) {
        need(s.inv.green >= 10, '青ねぎを10個集めましょう');
        s.inv.green -= 10;
      }
      if (i === 2) need(s.best === 5, '星5のたこ焼きを販売しましょう');
      s.stamp |= 1 << i;
      s.luna++;
      result = '達成！　ルナコイン ＋1';
      break;
    }
    case 'skin':
      need([0, 1, 2, 3].includes(i), '土地を選んでください');
      if (!s.unlocked.includes(i)) {
        if (i === 1) {
          need(s.special >= 1, 'お試し特別コインが必要です');
          s.special--;
        } else if (i === 3) {
          need(s.luna >= 3, 'ルナコインが足りません');
          s.luna -= 3;
        } else {
          need(s.octo >= 500, '試遊OCTOが足りません');
          s.octo -= 500;
        }
        s.unlocked.push(i);
      }
      s.skin = i;
      result = 'マイランドを変更しました';
      break;
    default:
      throw Error('この操作は利用できません');
  }
  s.rev++;
  need(valid(s), '保存データを確認してください');
  return { s, result };
}
export function hint(s) {
  if (s.plate) return ['焼きたてのひと皿を売ろう', 'cook'];
  if (!s.inv.base) return ['たこや木の実を収穫しよう', 'harvest'];
  if (!s.sales) return ['具材を選んでたこ焼きを焼こう', 'cook'];
  if (s.residents >= capacity(s) && s.residents < 19) return ['家を建てて住民を増やそう', 'build'];
  if (s.sales === 1 && !s.unlocked.includes(1)) return ['特別コインで桜の島を試そう', 'skins'];
  if (s.residents >= 5 && !count(s, 'pond')) return ['釣り場を作ってイカを釣ろう', 'build'];
  return ['新しいたこ焼きを開発しよう', 'cook'];
}
