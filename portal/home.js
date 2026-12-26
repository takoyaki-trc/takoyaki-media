import {
  $,
  icons as I,
  esc,
  fmt,
  decorate,
  profile,
  avatars,
  load,
  put,
  PROFILE,
  FARM,
  btn,
  modal,
  close,
  sheet,
  toast,
  coinBalance,
} from './shared.js';
import { accountUI, cloudStatus } from './cloud/client.js';
const featured = [
  ['farm', 'たこ焼きファーム 3D', '農業・料理・街づくり', 'farm/', '#29995d', 'sprout', '#e3f6dc'],
  [
    'chronicle',
    'タコ民クロニクル',
    '育成・カードバトル',
    '../game/chronicle/',
    '#8b5bcf',
    'crown',
    '#f3e6ff',
  ],
  ['town', 'ゲームの街', '街をめぐって遊ぼう', '../town/', '#ee7738', 'store', '#fff0d8'],
  [
    'cards',
    'たこ焼きトレカ図鑑',
    '集めたカードをチェック',
    '../town/zukan.html',
    '#3388d5',
    'book-open',
    '#ddf4ff',
  ],
];
const more = [
  ['garden', 'たこ焼き畑', 'farm.html', 'sprout', '#178460', '#e3f5dc'],
  ['fish', 'たこ焼き釣り', 'takofish-01.html', 'fish', '#247bbd', '#e0f4ff'],
  ['tower', 'バランスタワー', 'takoyaki-tower01.html', 'boxes', '#c35c29', '#ffeed5'],
  ['fortune', 'たこ焼きみくじ', 'omikuji.html', 'scroll-text', '#c63a57', '#ffe4e8'],
  ['shop', 'たこぴのお店', 'roten.html', 'shopping-bag', '#c04d80', '#ffebf3'],
  ['mine', 'マイ露店', 'myshop.html', 'store', '#9b6730', '#fff1d8'],
  ['match', 'カード募集板', 'matching-board.html', 'messages-square', '#625cc7', '#edeaff'],
  ['list', 'カードリスト', 'cardlist.html', 'book-open-text', '#21748e', '#dbf4f4'],
];
let favOnly = false,
  installEvent;
const color = (a, b) => 'style="--accent:' + a + ';--pale:' + b + '"';
function render() {
  const p = profile(),
    wallet = coinBalance(),
    farm = load(FARM);
  $('#user').textContent = p.name;
  $('#balance').textContent = wallet === null ? 'OCTO' : fmt(wallet);
  $('.wallet').setAttribute('aria-label', 'OCTO残高を確認');
  document.querySelectorAll('.bell').forEach((n) => n.classList.toggle('new', !p.seen));
  $('#filter').setAttribute('aria-pressed', favOnly);
  $('#gameGrid').innerHTML =
    featured
      .filter(([id]) => !favOnly || p.hearts.includes(id))
      .map(([id, title, desc, url, a]) => {
        const liked = p.hearts.includes(id);
        const tag = id === 'farm' ? (farm?.land ? 'つづきから' : '体験版') : '';
        return (
          '<article class="game" ' +
          color(a, '') +
          '><a href="' +
          url +
          '"><figure><img src="img/' +
          id +
          '.webp" alt="">' +
          (tag ? '<span class="tag">' + tag + '</span>' : '') +
          '</figure><div class="body"><div><h3>' +
          title +
          '</h3><p>' +
          desc +
          '</p></div><span class="go">' +
          I('chevron-right') +
          '</span></div></a><button class="love" data-act="heart" data-id="' +
          id +
          '" aria-label="' +
          title +
          'をお気に入り' +
          (liked ? 'から外す' : 'に追加') +
          '" aria-pressed="' +
          liked +
          '">' +
          I('heart') +
          '</button></article>'
        );
      })
      .join('') ||
    '<div class="empty">お気に入りはまだありません。<br>ゲームのハートを押して登録しよう！<br><br><button class="light" data-act="filter">すべて表示</button></div>';
  $('#links').innerHTML = more
    .map(
      ([id, t, url, icon, a, b]) =>
        '<a class="quick" ' +
        color(a, b) +
        ' href="../town/' +
        url +
        '"><span>' +
        I(icon) +
        '</span>' +
        t +
        I('chevron-right') +
        '</a>',
    )
    .join('');
}
const link = (href, t, ic = 'arrow-up-right') => '<a href="' + href + '" class="btn">' + t + I(ic) + '</a>';
function account() {
  const p = profile(),
    f = load(FARM),
    cloud = cloudStatus();
  sheet(
    'マイページ',
    'circle-user-round',
    '<div class="avatarBar"><img src="img/' +
      p.avatar +
      (p.avatar === 'nana' ? '.png' : '.webp') +
      '" alt=""><div><h3>' +
      esc(p.name) +
      '</h3><small>このブラウザに保存中</small></div></div>' +
      btn('edit', '名前とアイコンを変更', 'pencil') +
      (f?.land
        ? '<div class="tile"><h3>たこ焼きファーム 3D</h3><p>住民 ' +
          Number(f.residents || 0) +
          '人　販売 ' +
          Number(f.sales || 0) +
          '皿</p>' +
          link('farm/', 'つづきから遊ぶ', 'sprout') +
          '</div>'
        : '') +
      btn('wallet', '所持コインを見る', 'wallet') +
      (cloud
        ? btn('google', 'Googleログイン・クラウド保存', 'cloud', 'green')
        : '<div class="tile"><h3>ゲストでお試し中</h3><p>Googleログインは準備中です。ブラウザのデータを消すと、農場やお気に入りも消えます。</p></div>') +
      btn('backup', '農場とプロフィールの保存・復元', 'download') +
      link('../town/index2.html#trcFooterBackup', '従来のゲームの引き継ぎ'),
  );
}
function edit() {
  const p = profile();
  sheet(
    'プロフィール',
    'pencil',
    '<form id="editForm" class="stack nameform"><label>ポータルでの名前（12文字まで）<input name="name" value="' +
      esc(p.name) +
      '" required maxlength="12" autocomplete="off"></label><div class="picker">' +
      avatars
        .map(
          (a) =>
            '<button type="button" aria-label="' +
            (featured.find((z) => z[0] === a)?.[1] || '菜々') +
            '" data-avatar="' +
            a +
            '" aria-pressed="' +
            (p.avatar === a) +
            '"><img class="avatar" alt="" src="img/' +
            a +
            (a === 'nana' ? '.png' : '.webp') +
            '"></button>',
        )
        .join('') +
      '</div><button class="btn primary">保存する</button></form>',
  );
  $('.picker').onclick = (e) => {
    const b = e.target.closest('[data-avatar]');
    if (b) document.querySelectorAll('[data-avatar]').forEach((z) => z.setAttribute('aria-pressed', b === z));
  };
  $('#editForm').onsubmit = (e) => {
    e.preventDefault();
    const name = e.target.elements.name.value.trim();
    if (!name) return toast('名前を入力してください');
    if (put(PROFILE, { ...profile(), name, avatar: $('.picker [aria-pressed=true]').dataset.avatar })) {
      render();
      account();
    }
  };
}
function wallet() {
  const c = coinBalance(),
    farm = load(FARM);
  sheet(
    '所持コイン',
    'wallet',
    '<div class="tile"><h3>共通OCTO</h3><strong>' +
      (c == null ? '未取得' : fmt(c) + ' OCTO') +
      '</strong><p>このブラウザにある既存ゲームの記録です。最新の残高はゲームの街で確認できます。</p></div>' +
      '<div class="tile"><h3>ファーム 3D の体験版</h3><p>' +
      fmt(farm?.octo ?? 1500) +
      ' 試遊OCTO　／　' +
      fmt(farm?.coins ?? 300) +
      ' ファームコイン<br>' +
      fmt(farm?.special ?? 0) +
      ' お試し特別コイン　／　' +
      fmt(farm?.luna ?? 0) +
      ' ルナコイン</p><small>試遊用の通貨は、共通OCTOや実物のトレカ特典とは交換できません。</small></div>' +
      link('../town/', 'ゲームの街へ', 'store') +
      btn('reward', 'トレカ購入特典', 'gift'),
  );
}
function notices() {
  put(PROFILE, { ...profile(), seen: 1 });
  render();
  sheet(
    'お知らせ',
    'bell',
    '<div class="tile"><small>2026年12月27日</small><h3>たこ焼きファーム 3D 体験版</h3><p>たこや木から収穫したら、好きな具材を選んで最初のひと皿を焼いてみよう！</p>' +
      link('farm/', '体験版で遊ぶ', 'sprout') +
      '</div><div class="tile"><h3>ゲスト保存について</h3><p>農場はこのブラウザに自動保存されます。機種変更の前には、マイページから保存ファイルをダウンロードしてください。</p></div>' +
      link('../town/news.html', 'ゲームの街の掲示板へ'),
  );
}
function install() {
  if (installEvent) {
    installEvent.prompt();
    installEvent = null;
    return;
  }
  sheet(
    'ホーム画面に追加',
    'smartphone',
    '<div class="tile"><h3>Android</h3><p>Chromeで開き、右上の「︙」から「ホーム画面に追加」を選びます。</p></div><div class="tile"><h3>iPhone・iPad</h3><p>Safariの共有メニューで「ホーム画面に追加」を選び、「追加」をタップします。</p></div><p>アプリ内で開いている場合は、いつものブラウザで開き直してください。保存はブラウザごとに分かれます。</p>' +
      btn('copy', 'ポータルのURLをコピー', 'share'),
  );
}
function reward() {
  sheet(
    'トレカ購入特典',
    'gift',
    '<div class="tile"><h3>手元にシリアルコードがある方</h3><p>現在のたこ焼きトレカの特典は、従来のシリアル受付でお受け取りください。</p>' +
      link('../town-test/code.html', 'シリアル受付へ') +
      '</div><p>3D農場の特別コインは試遊用です。実際の購入コードは使いません。</p>',
  );
}
const showBackup = async () => {
  const b = await import('./cloud/client.js');
  b.backupUI(render);
};
window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  installEvent = e;
});
const actions = {
  home: () => {
    favOnly = false;
    render();
    scrollTo({ top: 0, behavior: 'smooth' });
  },
  games: () => {
    favOnly = false;
    render();
    $('#games').scrollIntoView({ behavior: 'smooth' });
  },
  filter: () => {
    favOnly = !favOnly;
    render();
  },
  heart: (b) => {
    const p = profile(),
      id = b.dataset.id;
    if (p.hearts.includes(id)) p.hearts = p.hearts.filter((v) => v !== id);
    else p.hearts.push(id);
    if (put(PROFILE, p)) {
      render();
      $('[data-id="' + id + '"]')?.focus({ preventScroll: true });
    }
  },
  notice: notices,
  profile: account,
  wallet,
  install,
  reward,
  edit,
  google: () => accountUI(render),
  backup: showBackup,
  copy: async () => {
    try {
      await navigator.clipboard.writeText(new URL('./', location.href).href);
      toast('コピーしました');
    } catch {
      toast('アドレスバーからコピーしてください');
    }
  },
};
decorate();
render();
document.addEventListener('click', (e) => {
  const b = e.target.closest('button[data-act]');
  if (b) actions[b.dataset.act]?.(b);
});
window.addEventListener('pageshow', render);
window.addEventListener('storage', render);
