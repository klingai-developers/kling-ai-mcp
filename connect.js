'use strict';

(() => {
  const form = document.getElementById('url-check');
  const field = document.getElementById('check-value');
  const output = document.getElementById('check-result');
  const choices = document.querySelector('.client-picks');
  const clients = [...choices.querySelectorAll('input')];
  const zh = document.documentElement.lang === 'zh-CN';
  const messages = {
    empty: ['Enter just the plugin server URL.', '请先填写插件服务器地址。'],
    invalid: ['Use a complete HTTPS server address.', '请输入完整的 HTTPS 服务地址。'],
    private: ['Input cleared. Use the public server address without login details, parameters or fragments.', '已清空输入。只填写公开服务地址，不带登录信息、参数或片段。'],
    scheme: ['Use the HTTPS address shown for your account.', '请复制所选账号对应的 HTTPS 地址。'],
    host: ['This host does not match either Kling site. Use the displayed URL.', '域名与两区服务都不匹配。请复制本页显示的地址。'],
    docs: ['This is a guide or product page. Use the plugin server URL.', '这是产品页或指南链接，请改用插件服务地址。'],
    generic: ['This is a general MCP address. For the plugin, keep /mcp/plugin.', '这是通用 MCP 地址。配置插件时，末尾请保留 /mcp/plugin。'],
    registry: ['This is a Registry name. Paste the HTTPS URL in the server field.', '这是目录注册名，服务器地址栏请填写完整的 HTTPS 地址。'],
    path: ['Use the exact path /mcp/plugin with no trailing slash.', '路径应为 /mcp/plugin，末尾不要多加斜线。'],
    region: ['This URL belongs to the other region. Check your sign-in site or switch the selection.', '该地址属于另一区域。请核对登录网站，切换账号区域或复制所选区域的地址。'],
    match: ['URL matches this region. Sign in with OAuth and run the read-only check below.', '地址与所选区域匹配。请在客户端完成 OAuth，再按下方说明只读验连。']
  };

  function diagnose(value) {
    if (!value) return 'empty';
    if (/[?#@\s]/.test(value)) return 'private';
    if (value.startsWith('io.github.klingai-dev/')) return 'registry';
    const parts = /^(https?):\/\/([^/]+)(\/.*)?$/i.exec(value);
    if (!parts) return 'invalid';
    const [, scheme, host, path] = parts;
    if (scheme.toLowerCase() !== 'https') return 'scheme';
    const servers = [...document.querySelectorAll('.server code')].map(el => el.textContent);
    const current = document.querySelector('.server [data-for]:not([hidden]) code').textContent;
    const server = servers.find(s => new URL(s).host === host.toLowerCase());
    if (!server) return 'host';
    if (path?.startsWith('/app/')) return 'docs';
    if (path === '/mcp' || path === '/mcp/') return 'generic';
    if (path !== new URL(server).pathname) return 'path';
    return server === current ? 'match' : 'region';
  }

  function check() {
    const result = diagnose(field.value.trim());
    if (result === 'private' || result === 'invalid') field.value = '';
    field.setAttribute('aria-invalid', String(result !== 'match'));
    output.dataset.result = result;
    output.textContent = messages[result][zh ? 1 : 0];
  }
  form.addEventListener('submit', event => { event.preventDefault(); check(); });
  field.addEventListener('input', () => {
    field.removeAttribute('aria-invalid');
    delete output.dataset.result;
    output.textContent = '';
  });
  document.querySelector('.picker').addEventListener('click', () => {
    if (output.textContent && field.value) check();
  });
  form.hidden = false;

  function selectClient(input, updateAddress) {
    input.checked = true;
    for (const panel of document.querySelectorAll('[data-client-panel]')) {
      panel.hidden = panel.dataset.clientPanel !== input.value;
    }
    const language = document.querySelector('a.language');
    const translated = new URL(language.href);
    translated.searchParams.set('client', input.value);
    language.href = translated.href;
    if (updateAddress && location.protocol !== 'file:') {
      const next = new URL(location.href);
      next.searchParams.set('client', input.value);
      history.replaceState(null, '', next);
    }
  }
  const initial = new URL(location.href).searchParams.get('client');
  selectClient(clients.find(c => c.value === initial) || clients.find(c => c.value === 'antigravity'), false);
  choices.addEventListener('change', e => selectClient(e.target, true));
  choices.hidden = false;
})();
