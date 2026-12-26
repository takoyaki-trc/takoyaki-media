const base = new URL('./', import.meta.url);
export const $ = (s, el = document) => el.querySelector(s);
export const icons = (n) =>
  '<svg class="ico" aria-hidden="true"><use href="' +
  new URL('vendor/icons.svg#' + n, base) +
  '"></use></svg>';
export function decorate(el = document) {
  el.querySelectorAll('[data-i]').forEach((i) => {
    i.outerHTML = icons(i.dataset.i);
  });
}
export const esc = (s) =>
  String(s).replace(
    /[&<>"']/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c],
  );
export const fmt = (n) => n.toLocaleString('ja-JP');
export const modal = () => $('#sheet');
export const close = () => modal().close();
export function sheet(title, ico, content) {
  const el = modal();
  document.body.appendChild(toastEl);
  toastEl.classList.remove('show');
  el.innerHTML =
    '<header><h2>' +
    icons(ico) +
    esc(title) +
    '</h2><button type="button" class="close" aria-label="閉じる" data-act="close">' +
    icons('x') +
    '</button></header><div class="stack">' +
    content +
    '</div>';
  if (!el.open) el.showModal();
  el.scrollTop = 0;
  el.querySelector('.close').focus({ preventScroll: true });
}
export const btn = (a, title, i = '', type = '') =>
  '<button type="button" class="btn ' +
  type +
  '" data-act="' +
  a +
  '">' +
  (i ? icons(i) : '') +
  title +
  '</button>';
let timer;
export function toast(text) {
  const t = $('#toast');
  (modal().open ? modal() : document.body).appendChild(t);
  t.textContent = text;
  t.classList.add('show');
  clearTimeout(timer);
  timer = setTimeout(() => t.classList.remove('show'), 3200);
}
const toastEl = $('#toast');
modal().addEventListener('close', () => {
  if (!modal().open && modal().contains(toastEl)) {
    document.body.appendChild(toastEl);
    toastEl.classList.remove('show');
  }
});
modal().addEventListener('click', (e) => {
  const b = modal().getBoundingClientRect();
  if (
    (e.target === modal() &&
      (e.clientX < b.left || e.clientX > b.right || e.clientY < b.top || e.clientY > b.bottom)) ||
    e.target.closest('[data-act=close]')
  )
    close();
});
export const PROFILE = 'nana.world.guest.v1',
  FARM = 'nana.farm.guest.v1';
export function load(key, def = null) {
  try {
    const s = localStorage.getItem(key);
    return s === null ? def : JSON.parse(s);
  } catch {
    return def;
  }
}
export function put(key, data) {
  try {
    localStorage.setItem(key, JSON.stringify(data));
    return true;
  } catch {
    toast('保存できません。ブラウザの空き容量・保存設定をご確認ください。');
    return false;
  }
}
export const avatars = ['nana', 'farm', 'chronicle', 'town', 'cards'];
export function profile() {
  const u = load(PROFILE);
  return {
    name: typeof u?.name === 'string' ? u.name.slice(0, 24) : 'ゲスト',
    avatar: avatars.includes(u?.avatar) ? u.avatar : 'nana',
    hearts: Array.isArray(u?.hearts) ? u.hearts.filter((s) => typeof s === 'string') : [],
    seen: u?.seen === 1 ? 1 : 0,
  };
}
export const coinBalance = () => {
  try {
    let raw = localStorage.getItem('roten_v1_octo');
    if (raw != null && /^\d{1,12}$/.test(raw)) return Number(raw);
  } catch {}
  return null;
};
