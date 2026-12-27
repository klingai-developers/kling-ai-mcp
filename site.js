'use strict';

const UMAMI_DOMAIN = 'klingai-developers.github.io';
const UMAMI_WEBSITE_ID = '92228b90-a6a1-49f5-9f3d-7c6f51d1bf9c';

function initAnalytics() {
  if (location.hostname !== UMAMI_DOMAIN) return;
  if (document.querySelector('script[data-website-id]')) return;
  const s = document.createElement('script');
  s.defer = true;
  s.src = 'https://cloud.umami.is/script.js';
  s.dataset.websiteId = UMAMI_WEBSITE_ID;
  s.dataset.domains = UMAMI_DOMAIN;
  document.head.appendChild(s);
}

function trackEvent(name, data) {
  if (location.hostname !== UMAMI_DOMAIN) return;
  try {
    if (window.umami && typeof window.umami.track === 'function') {
      window.umami.track(name, data);
    }
  } catch {}
}

initAnalytics();

const root = document.documentElement;
const chinese = root.lang === 'zh-CN';
const picker = document.querySelector('.picker');
const initial = new URL(location.href).searchParams.get('region');
let currentRegion = root.dataset.default;

function selectRegion(region) {
  if (!['cn', 'global'].includes(region)) region = root.dataset.default;
  currentRegion = region;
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
  trackEvent('region_switch', { region: pick.dataset.pick, lang: chinese ? 'zh' : 'en' });
});

document.addEventListener('click', event => {
  const link = event.target.closest('a[href*="/auth/slack/install"]');
  if (link) {
    trackEvent('slack_install_click', { region: currentRegion, lang: chinese ? 'zh' : 'en' });
  }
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
    trackEvent('copy_snippet', { region: currentRegion, lang: chinese ? 'zh' : 'en' });
    timer = setTimeout(() => {
      button.classList.remove('copied');
      statusBox.hidden = true;
    }, 2300);
  });
}
