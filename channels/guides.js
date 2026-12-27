'use strict';
(() => {
  const UMAMI_DOMAIN = 'klingai-developers.github.io';
  const UMAMI_WEBSITE_ID = '92228b90-a6a1-49f5-9f3d-7c6f51d1bf9c';
  if (location.hostname === UMAMI_DOMAIN && !document.querySelector('script[data-website-id]')) {
    const s = document.createElement('script');
    s.defer = true;
    s.src = 'https://cloud.umami.is/script.js';
    s.dataset.websiteId = UMAMI_WEBSITE_ID;
    s.dataset.domains = UMAMI_DOMAIN;
    document.head.appendChild(s);
  }
  const one = (selector, parent = document) => parent.querySelector(selector);
  const all = (selector, parent = document) => [...parent.querySelectorAll(selector)];
  const zh = document.documentElement.lang === 'zh-CN';
  const track = (name, data) => {
    if (location.hostname !== UMAMI_DOMAIN) return;
    try {
      if (window.umami && typeof window.umami.track === 'function') {
        window.umami.track(name, data);
      }
    } catch {}
  };
  const say = (z, e) => zh ? z : e;
  const params = new URL(location.href).searchParams;
  const editions = all('[data-edition]');
  const notice = one('#notice');
  let timer;
  function feedback(label) {
    notice.textContent = label;
    notice.hidden = false;
    clearTimeout(timer);
    timer = setTimeout(() => notice.hidden = true, 2800);
  }
  async function copy(value) {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      const input = document.createElement('textarea');
      input.value = value;
      input.style.position = 'fixed';
      input.style.top = '0';
      input.style.opacity = '0';
      document.body.append(input);
      input.select();
      const success = document.execCommand('copy');
      input.remove();
      if (!success) {
        window.prompt(say('请手动复制', 'Copy manually'), value);
        return;
      }
    }
    feedback(say('已复制', 'Copied'));
  }
  function changeUrl(values) {
    const next = new URL(location.href);
    for (const [key, value] of Object.entries(values)) {
      if (value) next.searchParams.set(key, value);
      else next.searchParams.delete(key);
    }
    try { history.replaceState(null, '', next); } catch {}
  }
  function regional(link, region) {
    const url = new URL(link.href);
    if (['global','cn'].includes(region)) url.searchParams.set('region', region);
    else url.searchParams.delete('region');
    link.href = url.href;
  }
  function selectRegion(region) {
    if (!editions.some(e => e.dataset.edition === region)) region = document.documentElement.dataset.default;
    editions.forEach(e => e.hidden = e.dataset.edition !== region);
    for (const b of all('[data-region]')) b.setAttribute('aria-pressed', String(b.dataset.region === region));
    for (const a of all('[data-reglink],#locale')) regional(a, region);
  }
  if (editions.length) {
    selectRegion(params.get('region'));
    for (const b of all('[data-region]')) b.addEventListener('click', () => {
      selectRegion(b.dataset.region);
      changeUrl({ region: b.dataset.region });
      track('region_switch', { region: b.dataset.region, lang: zh ? 'zh' : 'en' });
    });
  }
  all('[data-js],[data-copy]').forEach(el => el.hidden = false);
  const search = one('#search');
  if (search) {
    const families = all('[data-family]');
    const filters = all('[data-cat]');
    const area = one('#area');
    const matches = one('#matches');
    const sources = all('[data-source]');
    const clear = one('#clear');
    let type = filters.some(b => b.dataset.cat === params.get('type')) ? params.get('type') : 'all';
    const normalize = s => s.toLowerCase().normalize('NFKC').replace(/[\s._\-·/]+/g, '');
    if (area && ['cn','global','api'].includes(params.get('region'))) area.value = params.get('region');
    function show() {
      const term = normalize(search.value);
      const region = area?.value || 'all';
      let count = 0;
      for (const family of families) {
        const keep = type === 'all' || family.dataset.family === type;
        let visible = false;
        for (const item of all('[data-lookup]', family)) {
          const coverage = item.dataset.area;
          const match = !coverage || region === 'all' || coverage === region || (coverage === 'both' && region !== 'api');
          item.hidden = !keep || !match || !normalize(item.dataset.lookup).includes(term);
          if (!item.hidden) { count++; visible = true; }
          if (coverage === 'both') regional(item, region);
        }
        family.hidden = !visible;
      }
      let found = 0;
      if (matches) {
        for (const link of sources) {
          const key = normalize(link.dataset.source);
          const exact = normalize(link.textContent.replace('→', '')) === term || normalize(link.hash.slice(1)) === term;
          link.hidden = term.length < 2 || type !== 'all' || region !== 'all' || (count ? !exact : !key.includes(term));
          if (!link.hidden) found++;
        }
        matches.hidden = !found;
      }
      one('#empty').hidden = count + found !== 0;
      one('#count').textContent = area ? say(count+' 篇教程', count+(count === 1 ? ' guide' : ' guides')) : say(count+' 个公开入口', count+(count === 1 ? ' resource' : ' resources'));
      if (found) one('#count').textContent += say(' · '+found+' 条资源',' · '+found+(found === 1 ? ' resource' : ' resources'));
      clear.hidden = !term && type === 'all' && region === 'all';
      filters.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.cat === type)));
      const path = new URL(one('#locale').href);
      if (type !== 'all') path.searchParams.set('type', type);
      else path.searchParams.delete('type');
      if (area && region !== 'all') path.searchParams.set('region', region);
      else path.searchParams.delete('region');
      one('#locale').href = path.href;
      if (area) {
        all('[data-reglink]').forEach(a => regional(a, region));
      }
    }
    function filter() {
      show();
      changeUrl({type: type !== 'all' ? type : '', region: area && area.value !== 'all' ? area.value : ''});
    }
    search.addEventListener('input', show);
    filters.forEach(b => b.addEventListener('click', () => { type = b.dataset.cat; filter(); }));
    area?.addEventListener('change', filter);
    clear.addEventListener('click', () => {
      search.value = '';
      if (area) area.value = 'all';
      type = 'all';
      filter();
      search.focus();
    });
    show();
    if (!area) {
      const locate = () => {
        const dest = document.getElementById(location.hash.slice(1));
        if (dest?.matches('details.resource')) {
          type = 'all';
          search.value = '';
          show();
          dest.open = true;
          dest.scrollIntoView({block: 'start'});
          one('#locale').hash = dest.id;
        }
      };
      window.addEventListener('hashchange', locate);
      locate();
    }
  }

  function card(article) {
    const canvas = document.createElement('canvas');
    const w = canvas.width = 1080;
    const h = canvas.height = 1440;
    const ctx = canvas.getContext('2d');
    const navy = '#102737', mint = '#85f3d6', white = '#ffffff';
    const font = (size, weight) => ctx.font = weight+' '+size+'px -apple-system,BlinkMacSystemFont,"PingFang SC","Segoe UI",Arial,sans-serif';
    function write(s, x, y, size, weight = 500, color = navy, max = 900) {
      ctx.fillStyle = color;
      font(size,weight);
      ctx.fillText(s,x,y,max);
    }
    function lines(text, maxWidth, size, weight) {
      font(size,weight);
      const words = zh ? Array.from(text) : text.split(/(\s+)/);
      let row = '';
      const result = [];
      for (const word of words) {
        if (row && ctx.measureText(row+word).width > maxWidth) {
          result.push(row.trim());
          row = '';
        }
        row += word;
      }
      if (row.trim()) result.push(row.trim());
      return result;
    }
    const name = one('h1').textContent;
    ctx.fillStyle = navy;
    ctx.fillRect(0,0,w,h);
    for (let i=0;i<33;i++) {
      ctx.strokeStyle = 'rgba(120,238,216,'+(0.11+i*.011)+')';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(565+i*11, -80);
      ctx.bezierCurveTo(695,80+i*7,995-i,195-i*5,1150,15+i*6);
      ctx.stroke();
    }
    write('Kling AI',72,103,47,750,white);
    write(say('使用指南','SETUP GUIDES'),295,102,26,650,mint);
    const heading = lines(name,940,80,740);
    heading.slice(0,2).forEach((s,i) => write(s,72,245+i*90,80,740,white,935));
    write(article.dataset.sub,75,424,32,600,mint,920);
    ctx.fillStyle = white;
    ctx.fillRect(0,493,w,h-493);
    const rows = all('.copy-col h2',article);
    rows.forEach((e,i) => {
      const y = 603 + i*125;
      ctx.fillStyle = '#def7ee';
      ctx.beginPath();
      ctx.arc(107,y-14,34,0,Math.PI*2);
      ctx.fill();
      write(String(i+1),97,y-3,32,730,'#00664f');
      write(e.textContent,174,y,42,640,navy,838);
    });
    ctx.fillStyle='#d3e5e3';
    ctx.fillRect(73,938,934,2);
    write(say('扫码看完整步骤','Scan for the full guide'),73,1081,44,710,navy,536);
    const ending = article.dataset.edition === 'api' ? say('使用前先确认服务商和费用。','Review provider fees before use.') : say('先检查连接，再开始创作。','Check the connection before creating.');
    lines(ending,505,30,500).forEach((s,i) => write(s,75,1153+i*48,30,500,'#435f6c',520));
    write('klingai-developers.github.io',75,1348,25,550,'#436873');
    const raw = atob(article.dataset.qr);
    const width=raw.charCodeAt(0);
    const cell=Math.floor(398/(width+4));
    const off=806-Math.floor(cell*width/2);
    const top=1180-Math.floor(cell*width/2);
    ctx.fillStyle='#0a1c28';
    for(let i=0;i<width*width;i++) {
      const mask=128>>(i%8);
      if(raw.charCodeAt(1+(i>>3)) & mask) ctx.fillRect(off+(i%width)*cell,top+Math.floor(i/width)*cell,cell,cell);
    }
    const img=canvas.toDataURL('image/png');
    one('#poster').src=img;
    const save=one('#save-card');
    save.href=img;
    save.download='Kling-AI-'+location.pathname.split('/').filter(s=>s && !s.endsWith('.html')).pop()+'-'+article.dataset.edition+'-'+(zh?'zh':'en')+'.png';
    one('#share-sheet').showModal();
  }
  document.addEventListener('click', e => {
    const installLink = e.target.closest('a[href*="/auth/slack/install"]');
    if (installLink) {
      track('slack_install_click', { lang: zh ? 'zh' : 'en' });
      return;
    }
    const b = e.target.closest('button');
    if (!b) return;
    if (b.classList.contains('share-jump')) {
      const box = one('[data-edition]:not([hidden]) .sharebox');
      box.scrollIntoView({ block: 'center' });
      one('[data-invite-btn]',box).focus({preventScroll:true});
      return;
    }
    const article=b.closest('[data-edition]');
    if (b.hasAttribute('data-copy')) {
      copy(one('code',b.parentElement).textContent);
      track('copy_snippet', { kind: 'code', edition: article?.dataset.edition || '', lang: zh ? 'zh' : 'en' });
    }
    if (b.hasAttribute('data-card')) {
      card(article);
      track('share_card_open', { edition: article?.dataset.edition || '', lang: zh ? 'zh' : 'en' });
    }
    if (b.hasAttribute('data-link-btn')) {
      copy(article.dataset.link);
      track('copy_snippet', { kind: 'link', edition: article?.dataset.edition || '', lang: zh ? 'zh' : 'en' });
    }
    if (b.hasAttribute('data-invite-btn')) {
      copy(article.dataset.invite+'\n'+article.dataset.link);
      track('copy_snippet', { kind: 'invite', edition: article?.dataset.edition || '', lang: zh ? 'zh' : 'en' });
    }
    if (b.dataset.resource) {
      copy(b.dataset.resource);
      track('copy_snippet', { kind: 'resource', lang: zh ? 'zh' : 'en' });
    }
  });
})();
