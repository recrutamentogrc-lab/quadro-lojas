/* =====================================================================
 * LAYOUT DE SITE — rh.rcentersupermercado.com.br
 *  No computador (>= 1024px): menu horizontal no topo, conteúdo largo
 *  No celular nada muda (continua o layout de aplicativo).
 * ===================================================================== */
(function () {
  const DESK = window.matchMedia('(min-width:1024px)');
  const standalone = () => window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const ICS = {
    briefcase: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><path d="M3 13h18"/>',
    userplus: '<circle cx="9" cy="8" r="4"/><path d="M2 21a7 7 0 0 1 14 0"/><path d="M19 8v6M16 11h6"/>',
    users: '<circle cx="9" cy="8" r="4"/><path d="M2 21a7 7 0 0 1 14 0"/><path d="M16 4a4 4 0 0 1 0 8M22 21a7 7 0 0 0-4-6.3"/>',
    logout: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="M16 17l5-5-5-5M21 12H9"/>',
    grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
    trend: '<path d="M3 17l6-6 4 4 8-8"/><path d="M15 7h6v6"/>',
    chevron: '<path d="M6 9l6 6 6-6"/>',
    chevl: '<path d="M15 18l-6-6 6-6"/>',
    calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>'
  };
  const icon = n => `<svg class="i" viewBox="0 0 24 24">${ICS[n] || ''}</svg>`;
  const lsGet = (k, d) => { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } };
  const cfgSafe = (k, d) => { const c = lsGet('grc_cfg', null); return (c && c[k]) || d; };
  const brand = dark => { const lg = cfgSafe('logo', ''); return lg ? `<div class="brand-img ${dark ? 'on-dark' : ''}"><img src="${esc(lg)}" alt="logo"></div>` : '<div class="brand-logo">GRC</div>'; };
  const NOMES = { MATRIZ: 'Matriz', MESSEJANA: 'Messejana', TORRA: 'Torra', EUSEBIO: 'Eusébio', GRC: 'Administrativo', SUPERFRALDAS: 'Super Fraldas', MONITORAMENTO: 'Monitoramento', CASA_CONSTRUCAO: 'Casa & Construção' };

  /* ------------------------------------------------------------------
   * 2) MENU NO TOPO (computador)
   * ------------------------------------------------------------------ */
  let obsNav = null, montado = false;

  function itensDoGrupo(grp) { return grp ? [...grp.querySelectorAll('.nav')] : []; }

  function grupos() {
    const nav = document.getElementById('sbNav'); if (!nav) return [];
    const out = []; let cur = null;
    [...nav.children].forEach(el => {
      if (el.classList.contains('sb-label') || el.classList.contains('sb-tog')) {
        cur = { nome: (el.dataset.g || el.textContent).trim(), itens: [] }; out.push(cur);
      } else if (el.classList.contains('sb-grp')) { if (cur) cur.itens.push(...itensDoGrupo(el)); }
      else if (el.classList.contains('nav') && cur) cur.itens.push(el);
    });
    return out.filter(g => g.itens.length);
  }

  function clone(orig) {
    const a = orig.cloneNode(true);
    a.removeAttribute('id'); a.classList.remove('active');
    a.querySelectorAll('[id]').forEach(x => x.removeAttribute('id'));
    if (!orig.dataset.nav) a.addEventListener('click', e => { e.preventDefault(); fecharMenus(); orig.click(); });
    else a.addEventListener('click', fecharMenus);
    return a;
  }

  function somaCnt(itens) {
    let n = 0, hot = false;
    itens.forEach(i => { const c = i.querySelector('.cnt'); if (c) { n += parseInt(c.textContent, 10) || 0; if (c.classList.contains('hot')) hot = true; } });
    return n ? `<span class="tn-cnt ${hot ? 'hot' : ''}">${n}</span>` : '';
  }

  // separa o emoji do nome (barra de ícones: emoji grande e o nome pequeno embaixo)
  function dockLbl(t) {
    const m = String(t).match(/^(\p{Extended_Pictographic}\uFE0F?)\s*(.*)$/u);
    return m ? `<i class="tn-em">${esc(m[1])}</i><em class="tn-tx">${esc(m[2])}</em>` : `<em class="tn-tx">${esc(t)}</em>`;
  }
  function nomeGrupo(n) {
    const t = n.toLowerCase();
    if (t.includes('vis')) return '🏠 Início';
    if (t.includes('departamento')) return '📋 Dep. Pessoal';
    if (t.includes('loja')) return '🏪 Lojas';
    if (t.includes('pessoa')) return '👥 Pessoas';
    if (t.includes('recrut')) return '🎯 Recrutamento';
    if (t.includes('cargos')) return '💰 Cargos';
    if (t.includes('administra')) return '⚙️ Admin';
    if (t.includes('solicita')) return '📝 Solicitações';
    return n.charAt(0).toUpperCase() + n.slice(1).toLowerCase();
  }

  function montarMenu() {
    const box = document.getElementById('tnMenu'); if (!box) return;
    const gs = grupos();
    box.innerHTML = '';
    gs.forEach(g => {
      if (g.itens.length === 1) {
        const a = clone(g.itens[0]); a.classList.add('tn-link');
        const l = a.querySelector('.lbl'); if (l && /vis/i.test(g.nome)) l.textContent = '🏠 Início';
        if (l) l.textContent = l.textContent.replace(/^Simulador de escalas$/i, 'Escalas');
        if (l) l.innerHTML = dockLbl(l.textContent);
        box.appendChild(a); return;
      }
      const w = document.createElement('div'); w.className = 'tn-dd' + (/lojas/i.test(g.nome) ? ' tn-lojas' : '');
      const bt = document.createElement('button'); bt.type = 'button'; bt.className = 'tn-link tn-btn';
      bt.innerHTML = `<span>${dockLbl(nomeGrupo(g.nome))}</span>${somaCnt(g.itens)}${icon('chevron')}`;
      const pn = document.createElement('div'); pn.className = 'tn-panel';
      pn.innerHTML = `<div class="tn-panel-h">${esc(nomeGrupo(g.nome))}</div><div class="tn-panel-in"></div>`;
      g.itens.forEach(i => pn.lastChild.appendChild(clone(i)));
      bt.addEventListener('click', e => { e.stopPropagation(); const ab = w.classList.contains('open'); fecharMenus(); if (!ab) w.classList.add('open'); });
      // barra de ícones: abre ao passar o mouse e fecha ao sair (com uma pequena folga)
      w.addEventListener('mouseenter', () => { clearTimeout(w._t); fecharMenus(); w.classList.add('open'); });
      w.addEventListener('mouseleave', () => { clearTimeout(w._t); w._t = setTimeout(() => w.classList.remove('open'), 260); });
      w.append(bt, pn); box.appendChild(w);
    });
    marcarAtivo();
  }

  function fecharMenus() { document.querySelectorAll('.tn-dd.open,.tn-me.open').forEach(x => x.classList.remove('open')); }

  function marcarAtivo() {
    const h = (location.hash.replace(/^#/, '') || '/inicio');
    document.querySelectorAll('#tnMenu [data-nav]').forEach(a => a.classList.toggle('active', h === a.dataset.nav || h.startsWith(a.dataset.nav + '/')));
    document.querySelectorAll('#tnMenu .tn-dd').forEach(d => d.classList.toggle('active', !!d.querySelector('.active')));
  }

  function montarUsuario() {
    const me = document.getElementById('tnMe'), meBox = document.getElementById('meBox'); if (!me || !meBox) return;
    const av = meBox.querySelector('.avatar'), who = meBox.querySelector('.who');
    me.querySelector('.tn-me-btn').innerHTML = (av ? av.outerHTML : '') + icon('chevron');
    me.querySelector('.tn-me-who').innerHTML = who ? who.innerHTML : '';
  }

  function moverFerramentas(paraTopo) {
    const tools = document.getElementById('tnTools'), tb = document.querySelector('.topbar');
    if (!tools || !tb) return;
    const ids = ['.gsearch', '#btnReq', '#radioW', '.bell-wrap', '#btnTheme', '#btnRefresh'];
    if (paraTopo) ids.forEach(s => { const el = tb.querySelector(s); if (el) tools.appendChild(el); });
    else ids.forEach(s => { const el = tools.querySelector(s); if (el) tb.appendChild(el); });
    const gq = document.getElementById('gq'), gs = gq && gq.closest('.gsearch');
    if (gq && gs && !gq.dataset.tn) { gq.dataset.tn = '1'; gq.addEventListener('input', () => gs.classList.toggle('tem', !!gq.value)); gq.setAttribute('placeholder', 'Buscar colaborador ou função…'); }
  }

  function montarSite() {
    const app = document.querySelector('#root .app'); if (!app) return;
    if (!DESK.matches) { desmontarSite(); return; }
    let hdr = document.getElementById('tnHdr');
    if (!hdr) {
      hdr = document.createElement('header'); hdr.id = 'tnHdr'; hdr.className = 'tn';
      hdr.innerHTML = `
        <div class="tn-in">
          <a class="tn-brand" href="#/inicio">${brand()}<div><b>${esc(cfgSafe('sistema', 'Quadro de Lojas'))}</b><small>${esc(cfgSafe('empresa', 'Grupo R Center'))}</small></div></a>
          <nav class="tn-menu" id="tnMenu"></nav>
          <div class="tn-tools" id="tnTools"></div>
          <div class="tn-me" id="tnMe">
            <button type="button" class="tn-me-btn" title="Minha conta"></button>
            <div class="tn-panel right">
              <div class="tn-me-who"></div>
              <a class="nav" data-tn="perfil">${icon('users')}<span class="lbl">Meu perfil</span></a>
              <a class="nav" data-tn="sair">${icon('logout')}<span class="lbl">Sair</span></a>
            </div>
          </div>
        </div>`;
      app.parentNode.insertBefore(hdr, app);
      const me = hdr.querySelector('#tnMe');
      me.querySelector('.tn-me-btn').addEventListener('click', e => { e.stopPropagation(); const ab = me.classList.contains('open'); fecharMenus(); if (!ab) me.classList.add('open'); });
      me.querySelector('[data-tn=perfil]').addEventListener('click', e => { e.preventDefault(); fecharMenus(); location.hash = '#/perfil'; });
      me.querySelector('[data-tn=sair]').addEventListener('click', e => { e.preventDefault(); fecharMenus(); const b = document.getElementById('btnLogout'); if (b) b.click(); });
    }
    document.documentElement.classList.add('site-desk');
    moverFerramentas(true);
    montarMenu(); montarUsuario();
    const nav = document.getElementById('sbNav');
    if (nav && (!obsNav || obsNav._alvo !== nav)) {
      if (obsNav) obsNav.disconnect();
      let t = null;
      obsNav = new MutationObserver(() => { clearTimeout(t); t = setTimeout(() => { montarMenu(); montarUsuario(); }, 60); });
      obsNav._alvo = nav;
      obsNav.observe(nav, { childList: true, subtree: true, characterData: true });
      const mb = document.getElementById('meBox'); if (mb) obsNav.observe(mb, { childList: true, subtree: true });
    }
    montado = true;
  }

  function desmontarSite() {
    document.documentElement.classList.remove('site-desk');
    moverFerramentas(false);
    const hdr = document.getElementById('tnHdr'); if (hdr) hdr.remove();
    if (obsNav) { obsNav.disconnect(); obsNav = null; }
    montado = false;
  }

  /* observa o #root: quando o sistema abre (login feito) monta o topo; quando volta ao login, desmonta */
  function aoMudarRoot() {
    const app = document.querySelector('#root .app');
    if (app) { if (!document.getElementById('tnHdr') || !document.getElementById('tnHdr').isConnected) { const o = document.getElementById('tnHdr'); if (o) o.remove(); } montarSite(); }
    else if (montado) desmontarSite();
  }

  function iniciar() {
    const root = document.getElementById('root'); if (!root) return;
    new MutationObserver(aoMudarRoot).observe(root, { childList: true });
    aoMudarRoot();
    window.addEventListener('hashchange', () => { fecharMenus(); marcarAtivo(); });
    document.addEventListener('click', e => { if (!e.target.closest('.tn-dd,.tn-me')) fecharMenus(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') fecharMenus(); });
    (DESK.addEventListener ? DESK.addEventListener('change', aoMudarRoot) : DESK.addListener(aoMudarRoot));
  }

  /* barra de ferramentas limpa: uma linha só; o que não couber vai para o botão ⋯ (Mais opções) */
  function tbMenu(tb) {
    let w = tb.querySelector(':scope > .tb-more');
    if (!w) { w = document.createElement('div'); w.className = 'tb-more tb-auto'; w.innerHTML = '<button type="button" class="btn icon" title="Mais opções">⋯</button><div class="tb-menu"></div>'; tb.appendChild(w); }
    return w.querySelector('.tb-menu');
  }
  function tbArruma() {
    document.querySelectorAll('#view .toolbar:not(.ag-tb):not([data-tb-ok])').forEach(tb => {
      if (tb.offsetParent === null) return;
      const quebrou = () => { const k = [...tb.children].filter(x => x.offsetParent !== null && !x.classList.contains('tb-more')); return k.length > 1 && k.some(x => x.offsetTop > k[0].offsetTop + 8); };
      if (!quebrou()) return;
      const mov = [...tb.children].filter(x => x.matches('button.btn:not(.primary), a.btn:not(.primary), label.chip') && !x.closest('.seg'));
      let menu = null; const feitos = [];
      for (let i = mov.length - 1; i >= 0 && quebrou(); i--) {
        const bt = mov[i]; menu = menu || tbMenu(tb); feitos.push([bt, bt.nextSibling]);
        if (!bt.textContent.trim() && bt.title && !bt.querySelector('.tb-lbl')) bt.insertAdjacentHTML('beforeend', '<span class="tb-lbl">' + esc(bt.title) + '</span>');
        menu.insertBefore(bt, menu.firstChild);
      }
      tb.dataset.tbOk = '1';
    });
  }
  let tbT = null;
  const tbAgenda = () => { clearTimeout(tbT); tbT = setTimeout(tbArruma, 40); };
  const tbIni = () => { const v = document.getElementById('root'); if (v) new MutationObserver(tbAgenda).observe(v, { childList: true, subtree: true }); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', tbIni); else tbIni();
  window.addEventListener('resize', tbAgenda);
  document.addEventListener('click', e => {
    const b = e.target.closest('.tb-more > .btn');
    if (b) { e.stopPropagation(); const w = b.parentElement, ab = w.classList.contains('open'); document.querySelectorAll('.tb-more.open').forEach(x => x.classList.remove('open')); if (!ab) w.classList.add('open'); return; }
    if (e.target.closest('.tb-menu .btn')) { setTimeout(() => document.querySelectorAll('.tb-more.open').forEach(x => x.classList.remove('open')), 0); return; }
    if (!e.target.closest('.tb-menu')) document.querySelectorAll('.tb-more.open').forEach(x => x.classList.remove('open'));
  }, true);

  /* botões de janela estilo Mac: 🔴 fecha · 🟡 tamanho normal · 🟢 ampliar */
  function macDots() {
    document.querySelectorAll('.modal-h').forEach(hd => {
      if (hd.querySelector('.mac-dots')) return;
      const x = hd.querySelector('[data-x]'); if (!x) return;
      const d = document.createElement('div'); d.className = 'mac-dots';
      d.innerHTML = '<i title="Fechar">×</i><i title="Tamanho normal">−</i><i title="Ampliar">+</i>';
      const md = hd.closest('.modal');
      d.children[0].onclick = () => x.click();
      d.children[1].onclick = () => md && md.classList.remove('mac-max');
      d.children[2].onclick = () => md && md.classList.toggle('mac-max');
      hd.insertBefore(d, hd.firstChild);
    });
  }
  new MutationObserver(() => macDots()).observe(document.body || document.documentElement, { childList: true, subtree: false });
  document.addEventListener('DOMContentLoaded', () => new MutationObserver(macDots).observe(document.body, { childList: true }));
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar); else iniciar();
})();
