// 言語切り替え（選択はブラウザに保存され、ページを移動しても維持されます）
const root = document.documentElement;
const buttons = document.querySelectorAll('[data-set-lang]');

function setLang(lang) {
  root.lang = lang;
  buttons.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.setLang === lang)));
}

buttons.forEach(b => b.addEventListener('click', () => {
  setLang(b.dataset.setLang);
  try { localStorage.setItem('lang', b.dataset.setLang); } catch (e) { /* 保存できない環境 */ }
}));
setLang(root.lang === 'en' ? 'en' : 'ja');

// 終了日（日本時間）を過ぎていないイベントに「開催予定」を表示
document.querySelectorAll('[data-end]').forEach(el => {
  if (new Date(el.dataset.end + 'T23:59:59+09:00') >= new Date()) {
    el.querySelector('.badge').hidden = false;
  }
});
