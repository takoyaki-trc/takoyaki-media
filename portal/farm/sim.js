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
  pond: 'イカ釣りができる',
  park: '1か所ごとに売値 ＋8',
  mill: '収穫量 ＋1（重複なし）',
  inn: '住民の定員 ＋6',
  beacon: '観光客ボーナス ＋30（重複なし）',
};
export const describe = (t) => descriptions[t] || foods[types[t][4]][0] + 'を収穫';
export const sauces = ['甘口ソース', 'ピリ辛どろ', '函館しお'];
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
    !s.unlocked.includes(s.skin)
  )
    return false;
  return (
    s.plate === null ||
    (!!s.plate && titleOk(s.plate.name) && num(s.plate.price, 1e4) && num(s.plate.stars, 5))
  );
}
export function dish(s, a, items) {
  if (
    !Number.isInteger(a) ||
    !sauces[a] ||
    !Array.isArray(items) ||
    items.length > 2 ||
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
  }[key];
  const name =
    (toppings.length
      ? combo || toppings.map((f) => (f === 'corn' ? 'コーン' : foods[f][0])).join('')
      : 'たこ') +
    '焼き・' +
    ['甘口', 'どろ', 'しお'][a];
  const match =
    toppings.includes(['corn', 'cheese', 'fish'][a]) || toppings.includes(['egg', 'green', 'green'][a]);
  const stars = 1 + toppings.length + Number(match) + Number(!!combo);
  const price =
    46 + stars * 16 + Math.min(s.residents, 35) * 3 + count(s, 'park') * 8 + (count(s, 'beacon') ? 30 : 0);
  return { name, stars, price };
}
export function step(current, action, data = {}, now = Date.now()) {
  const s = structuredClone(current);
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
      const plate = dish(s, data.sauce, data.items);
      for (const k of ['base', ...data.items]) {
        need(s.inv[k] > 0, foods[k][0] + 'が足りません');
        s.inv[k]--;
      }
      s.plate = plate;
      if (!s.recipes.includes(plate.name)) s.recipes.unshift(plate.name);
      result = '焼き上がりました！';
      break;
    }
    case 'sell': {
      need(s.plate, '先にたこ焼きを焼きましょう');
      const { price, name } = s.plate;
      s.best = Math.max(s.best || 0, s.plate.stars);
      s.last = name;
      s.plate = null;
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
      break;
    }
    case 'fish':
      need(
        p?.t === 'pond' && !ready(p, now) && num(data.weight, 5000) && data.weight > 0,
        'もう少し待ちましょう',
      );
      s.inv.fish++;
      s.fishBest = Math.max(data.weight, s.fishBest);
      p.due = now + 15000;
      result = 'イカを釣り上げた！ ' + data.weight + ' g';
      break;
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
