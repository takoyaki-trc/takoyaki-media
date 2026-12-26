import { GOOGLE_CLIENT_ID } from './config.js';
import { $, btn, sheet, esc, toast, modal, close, load, profile, avatars, FARM, PROFILE } from '../shared.js';
import { valid } from '../farm/sim.js';

const type = 'nana-world-guest-v1',
  ids = ['farm', 'town', 'chronicle', 'cards'];
const scope = 'https://www.googleapis.com/auth/drive.appdata';
const drive = 'https://www.googleapis.com/drive/v3/files';
const file = 'nana-world-v1.json';
export const cloudStatus = () => /^\d+-[a-zA-Z0-9-]+\.apps\.googleusercontent\.com$/.test(GOOGLE_CLIENT_ID);
function validate(d) {
  const u = d?.user;
  if (
    d?.type !== type ||
    !Number.isSafeInteger(d.saved) ||
    d.saved < 0 ||
    d.saved > 9e12 ||
    !u ||
    typeof u.name !== 'string' ||
    u.name.length > 24 ||
    !avatars.includes(u.avatar) ||
    !Array.isArray(u.hearts) ||
    u.hearts.length > 4 ||
    !u.hearts.every((h) => ids.includes(h)) ||
    ![0, 1].includes(u.seen) ||
    !(d.farm === null || valid(d.farm))
  )
    throw Error('菜々ゲーム広場の有効な保存ファイルではありません。');
  return {
    type,
    saved: d.saved,
    user: { name: u.name, avatar: u.avatar, hearts: u.hearts, seen: u.seen },
    farm: d.farm,
  };
}
function snapshot() {
  return validate({ type, saved: Date.now(), user: profile(), farm: JSON.parse(localStorage.getItem(FARM)) });
}
function describe(d) {
  return (
    '<div class="tile"><h3>' +
    esc(d.user.name) +
    '</h3><p>' +
    new Date(d.saved).toLocaleString('ja-JP') +
    '<br>' +
    (d.farm
      ? '住民 ' + d.farm.residents + '人　販売 ' + d.farm.sales + '皿　レシピ ' + d.farm.recipes.length + '種'
      : 'プロフィールのみ') +
    '</p></div>'
  );
}
function confirmRestore(data, refresh) {
  const d = validate(data),
    before = localStorage.getItem(FARM),
    beforeP = localStorage.getItem(PROFILE);
  sheet(
    '復元の確認',
    'file-up',
    describe(d) +
      '<p>この端末のプロフィール' +
      (d.farm ? 'と3D農場' : '') +
      'を上書きします。共通OCTOや他のゲームのデータは変わりません。</p>' +
      btn('apply', '上書きして復元', 'check', 'primary') +
      btn('close', 'やめる'),
  );
  $('[data-act=apply]').onclick = () => {
    try {
      if (before !== localStorage.getItem(FARM) || beforeP !== localStorage.getItem(PROFILE))
        return toast('データが変わりました。もう一度開いてください。');
      localStorage.setItem(PROFILE, JSON.stringify(d.user));
      try {
        if (d.farm) localStorage.setItem(FARM, JSON.stringify(d.farm));
      } catch (e) {
        if (beforeP === null) localStorage.removeItem(PROFILE);
        else localStorage.setItem(PROFILE, beforeP);
        throw e;
      }
      close();
      refresh();
      setTimeout(() => toast('復元しました'), 100);
    } catch {
      toast('復元できません。保存容量をご確認ください。');
    }
  };
}
export function backupUI(refresh) {
  sheet(
    'データの保存・復元',
    'download',
    '<p>このブラウザの3D農場とポータルの名前・アイコン・お気に入りをまとめて保存します。ほかのゲームと実際のOCTOは含まれません。</p>' +
      btn('download', '保存ファイルをダウンロード', 'file-down', 'green') +
      btn('restore', 'ファイルから復元する', 'file-up') +
      '<input type="file" id="file" accept=".json,application/json" hidden>',
  );
  $('[data-act=download]').onclick = () => {
    try {
      const d = snapshot(),
        a = document.createElement('a');
      const url = URL.createObjectURL(new Blob([JSON.stringify(d)], { type: 'application/json' }));
      a.href = url;
      a.download = 'nana-' + Date.now() + '.json';
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 60000);
    } catch {
      toast('データを読み取れませんでした');
    }
  };
  $('[data-act=restore]').onclick = () => $('#file').click();
  $('#file').onchange = async (e) => {
    const f = e.target.files[0];
    if (!f) return;
    try {
      if (f.size > 65536) throw Error();
      const data = JSON.parse(await f.text());
      if (e.target.isConnected && modal().open) confirmRestore(data, refresh);
    } catch {
      toast('保存ファイルの形式が違います');
      e.target.value = '';
    }
  };
}

// This grant is used only for the player's own private app-data folder. Never
// treat it or an imported save as proof of ownership of real currency.
let token = '',
  expires = 0,
  lib;
function sdk() {
  if (window.google?.accounts?.oauth2) return Promise.resolve();
  if (!lib)
    lib = new Promise((ok, fail) => {
      const script = document.createElement('script');
      script.src = 'https://accounts.google.com/gsi/client';
      script.onload = ok;
      script.onerror = () => {
        lib = null;
        fail(Error('Googleに接続できません。'));
      };
      document.head.append(script);
    });
  return lib;
}
function logout() {
  token = '';
  expires = 0;
}
function active() {
  return token && Date.now() < expires;
}
async function access(url, extra = {}) {
  if (!active()) throw Error('再ログインしてください。');
  const r = await fetch(url, {
    ...extra,
    headers: { ...extra.headers, Authorization: 'Bearer ' + token },
    cache: 'no-store',
    referrerPolicy: 'no-referrer',
  });
  if (!r.ok) {
    if (r.status === 401) logout();
    throw Error('Googleドライブに接続できません。権限をご確認ください。');
  }
  return r.json();
}
async function list() {
  const args = new URLSearchParams({
    spaces: 'appDataFolder',
    q: "name = '" + file + "' and trashed = false",
    fields: 'files(id,modifiedTime)',
    orderBy: 'modifiedTime desc',
    pageSize: '5',
  });
  return (await access(drive + '?' + args)).files || [];
}
async function upload() {
  const d = snapshot(),
    boundary = 'nana' + crypto.randomUUID(),
    meta = { name: file, parents: ['appDataFolder'], mimeType: 'application/json' };
  const body =
    [JSON.stringify(meta), JSON.stringify(d)]
      .map((s) => '--' + boundary + '\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n' + s + '\r\n')
      .join('') +
    '--' +
    boundary +
    '--';
  return access('https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&fields=id', {
    method: 'POST',
    headers: { 'Content-Type': 'multipart/related; boundary=' + boundary },
    body,
  });
}
export async function accountUI(refresh) {
  if (!cloudStatus()) return;
  const logged = active();
  sheet(
    'Googleアカウント',
    'cloud',
    '<p>Googleドライブのアプリ専用領域に、3D農場とポータルのプロフィールを保存・復元できます。ほかのゲームや共通OCTOは対象外です。</p>' +
      (logged
        ? btn('saveCloud', '今の記録を新しく保存', 'cloud-upload', 'green') +
          btn('pullCloud', '保存した記録から復元', 'cloud-download') +
          btn('signOut', 'ログアウト', 'log-out')
        : '<button class="btn" id="signin" disabled>準備中…</button>') +
      '<small>手動保存です。Googleの接続はこのページ内だけで有効です。ログアウトしても端末のゲスト記録は残ります。</small>',
  );
  const view = modal().querySelector('.stack');
  if (!logged) {
    try {
      await sdk();
      if (!view.isConnected) return;
      const b = $('#signin');
      b.disabled = false;
      b.textContent = 'Googleでログイン';
      b.onclick = () => {
        const client = window.google.accounts.oauth2.initTokenClient({
          client_id: GOOGLE_CLIENT_ID,
          scope,
          include_granted_scopes: false,
          callback: (r) => {
            if (!view.isConnected || !modal().open) return;
            if (!r.access_token || !window.google.accounts.oauth2.hasGrantedAllScopes(r, scope))
              return toast('接続を完了できませんでした。');
            token = r.access_token;
            expires = Date.now() + (Number(r.expires_in) - 45) * 1000;
            accountUI(refresh);
          },
          error_callback: () => toast('ログインをキャンセルしました。'),
        });
        client.requestAccessToken({ prompt: 'select_account' });
      };
    } catch (e) {
      if (view.isConnected) $('#signin').textContent = '接続できません。再度お試しください。';
    }
    return;
  }
  view.onclick = async (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    if (b.dataset.act === 'signOut') {
      logout();
      return accountUI(refresh);
    }
    if (b.disabled) return;
    const action = b.dataset.act;
    view.querySelectorAll('button').forEach((x) => (x.disabled = true));
    try {
      if (action === 'saveCloud') {
        await upload();
        if (view.isConnected) toast('Googleドライブに保存しました');
      }
      if (action === 'pullCloud') {
        const files = await list();
        if (!view.isConnected || !modal().open) return;
        if (!files.length) return toast('保存済みの記録はありません');
        sheet(
          '復元する記録を選択',
          'cloud-download',
          '<p>最新5件を表示中</p>' +
            files
              .map((f, i) =>
                btn('restoreCloud' + i, new Date(f.modifiedTime).toLocaleString('ja-JP'), 'cloud'),
              )
              .join(''),
        );
        const pane = modal().querySelector('.stack');
        pane.querySelectorAll('button').forEach(
          (z, i) =>
            (z.onclick = async () => {
              z.disabled = true;
              try {
                const data = await access(drive + '/' + encodeURIComponent(files[i].id) + '?alt=media');
                if (pane.isConnected && modal().open) confirmRestore(data, refresh);
              } catch {
                toast('記録を読み込めませんでした');
              } finally {
                z.disabled = false;
              }
            }),
        );
      }
    } catch (e) {
      if (view.isConnected) toast('保存先に接続できません。ログインし直してください。');
    } finally {
      view.querySelectorAll('button').forEach((x) => (x.disabled = false));
    }
  };
}
window.addEventListener('pagehide', logout);
