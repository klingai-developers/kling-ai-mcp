'use strict';

const root = document.documentElement;
const chinese = root.lang === 'zh-CN';
const picker = document.querySelector('.picker');
const initial = new URL(location.href).searchParams.get('region');

function selectRegion(region) {
  if (!['cn', 'global'].includes(region)) region = root.dataset.default;
  for (const item of document.querySelectorAll('[data-for]')) {
    item.hidden = item.dataset.for !== region;
  }
  for (const button of picker.querySelectorAll('button')) {
    button.setAttribute('aria-pressed', String(button.dataset.pick === region));
  }
  for (const link of document.querySelectorAll('a[data-local]')) {
    const dest = new URL(link.href);
    if (dest.protocol === 'file:' && dest.pathname.endsWith('/')) dest.pathname += 'index.html';
    const targetDefault = /(?:^|[/-])zh\.html$/.test(dest.pathname) ? 'cn' : 'global';
    if (region === targetDefault) dest.searchParams.delete('region');
    else dest.searchParams.set('region', region);
    link.href = dest.href;
  }
}

selectRegion(initial);
picker.hidden = false;
root.classList.add('ready');
picker.addEventListener('click', event => {
  const pick = event.target.closest('[data-pick]');
  if (!pick) return;
  selectRegion(pick.dataset.pick);
  const next = new URL(location.href);
  if (pick.dataset.pick === root.dataset.default) next.searchParams.delete('region');
  else next.searchParams.set('region', pick.dataset.pick);
  if (location.protocol !== 'file:') history.replaceState(null, '', next);
});

const statusBox = document.querySelector('.toast');
let timer;
for (const button of document.querySelectorAll('.copy-btn')) {
  button.hidden = false;
  const code = button.parentNode.querySelector('code');
  button.addEventListener('click', async () => {
    clearTimeout(timer);
    document.querySelectorAll('.copied').forEach(b => b.classList.remove('copied'));
    try {
      await navigator.clipboard.writeText(code.textContent);
      button.classList.add('copied');
      statusBox.textContent = chinese ? '已复制到剪贴板' : 'Copied to clipboard';
    } catch {
      const range = document.createRange();
      range.selectNodeContents(code);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      statusBox.textContent = chinese ? '已选中文本，请手动复制' : 'Text selected. Copy it manually.';
    }
    statusBox.hidden = false;
    timer = setTimeout(() => {
      button.classList.remove('copied');
      statusBox.hidden = true;
    }, 2300);
  });
}
