/* =====================================================================
 * SITE INSTITUCIONAL DO RH — rh.rcentersupermercado.com.br
 * Abre primeiro no navegador; o botão "Entrar" leva ao login do sistema.
 * No aplicativo instalado (tela inicial do celular) vai direto ao sistema.
 * ===================================================================== */
(function () {
  const IMG = 'https://www.rcentersupermercado.com.br/img/';
  const VAGAS = 'https://vagas.grupogrc.bizneo.cloud/jobs';
  const ANO = new Date().getFullYear();
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const P = {
    seta: '<path d="M5 12h14M13 6l6 6-6 6"/>', entrar: '<path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/><path d="M10 17l5-5-5-5M15 12H3"/>',
    x: '<path d="M18 6 6 18M6 6l12 12"/>', mais: '<path d="M12 5v14M5 12h14"/>', menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    pin: '<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',
    pessoas: '<circle cx="9" cy="8" r="4"/><path d="M2 21a7 7 0 0 1 14 0"/><path d="M16 4a4 4 0 0 1 0 8M22 21a7 7 0 0 0-4-6.3"/>',
    maleta: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><path d="M3 13h18"/>',
    escudo: '<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"/><path d="m9 12 2 2 4-4"/>',
    livro: '<path d="M4 19V5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M19 17H6a2 2 0 0 0-2 2"/>',
    grafico: '<path d="M3 17l6-6 4 4 8-8"/><path d="M15 7h6v6"/>', cal: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
    coracao: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8z"/>',
    zap: '<path d="M13 2 3 14h9l-1 8 10-12h-9z"/>'
  };
  const ic = (n, c) => `<svg class="hs-i ${c || ''}" viewBox="0 0 24 24">${P[n] || ''}</svg>`;
  const im = (f, alt, cls) => `<img src="${IMG}${f}" alt="${esc(alt)}" class="${cls || ''}" loading="lazy" onerror="this.classList.add('hs-sem')">`;
  const ILUS = window.GRC_ILUS || {};

  const SLIDES = ['loja-santa-rosa.webp', 'loja-messejana.webp', 'loja-eusebio.jpg', 'banners/institucional-desktop.jpg'];
  const MARCAS = [['grupo/r-center-supermercados-branco.png', 'R Center Supermercados'], ['grupo/torra-atacadista-branco.png', 'Torra Atacadista'], ['grupo/super-fraldas-branco.png', 'Super Fraldas'], ['grupo/r-center-casa-construcao-branco.png', 'R Center Casa & Construção'], ['grupo/vita-park-branco.webp', 'Vita Park Mall']];
  const LOJAS = [
    { n: 1, nome: 'Matriz', sub: 'Parque Santa Rosa · Fortaleza', foto: 'loja-santa-rosa.webp', c: '#22d3ee', txt: 'A loja matriz do grupo, referência em atendimento no bairro Parque Santa Rosa. Reúne todos os setores de um supermercado completo, da padaria ao açougue.' },
    { n: 2, nome: 'Messejana', sub: 'Messejana · Fortaleza', foto: 'loja-messejana.webp', c: '#a78bfa', txt: 'Unidade que reúne supermercado completo e a operação da Super Fraldas, com equipes de frente de loja, perecíveis e logística.' },
    { n: 3, nome: 'Torra Atacadista', sub: 'Atacado e varejo', foto: 'depto-mercearia.jpg', c: '#f59e0b', txt: 'O formato atacarejo do grupo, voltado para compras em volume, com preços competitivos para famílias e pequenos comerciantes.' },
    { n: 4, nome: 'Eusébio', sub: 'A loja mais nova do grupo', foto: 'loja-eusebio.jpg', c: '#34d399', txt: 'A unidade mais recente do Grupo R Center, com estrutura moderna e uma equipe em formação. Grande parte das seleções em andamento é para esta loja.' },
    { n: 5, nome: 'Casa & Construção', sub: 'Materiais e acabamentos', foto: 'grupo/r-center-casa-construcao-branco.png', logo: true, c: '#ff7a2f', txt: 'Loja especializada em materiais de construção e acabamento, com equipes de vendas, logística e administrativo.' }
  ];
  const SETORES = [
    { foto: 'depto-hortifruti.jpg', nome: 'Hortifrúti (FLV)', txt: 'Recebimento, seleção e exposição de frutas, legumes e verduras, com atenção diária à qualidade e à reposição.', f: ['Repositor(a) de FLV', 'Encarregado(a) de FLV', 'Auxiliar de FLV'] },
    { foto: 'depto-padaria.jpg', nome: 'Padaria e confeitaria', txt: 'Produção própria de pães, bolos e salgados, do preparo das massas ao atendimento no balcão.', f: ['Padeiro(a)', 'Confeiteiro(a)', 'Forneiro(a)', 'Balconista'] },
    { foto: 'depto-acougue.jpg', nome: 'Açougue', txt: 'Cortes, porcionamento e atendimento especializado, seguindo rígidos padrões de higiene e conservação.', f: ['Açougueiro(a)', 'Auxiliar de açougue', 'Balconista de açougue'] },
    { foto: 'depto-frios.jpg', nome: 'Frios e laticínios', txt: 'Fatiamento, embalagem e atendimento no balcão de frios, com controle de validade e temperatura.', f: ['Balconista de frios', 'Encarregado(a) de frios'] },
    { foto: 'depto-mercearia.jpg', nome: 'Mercearia e depósito', txt: 'Abastecimento das gôndolas, organização do depósito e controle de estoque para que nada falte ao cliente.', f: ['Repositor(a)', 'Auxiliar de depósito', 'Conferente'] },
    { foto: 'insta-1.jpg', nome: 'Frente de loja', txt: 'O primeiro e o último contato com o cliente: caixas, embalagem, fiscalização e atendimento.', f: ['Operador(a) de caixa', 'Embalador(a)', 'Fiscal de caixa', 'Coordenador(a)'] }
  ];
  const RH = [
    ['maleta', 'Recrutamento e seleção', 'Divulgação das vagas, triagem, testes de seleção e entrevistas on-line com o RH e com a liderança de cada setor. Todo o processo é acompanhado pelo portal de vagas e pelo Quadro de Lojas.'],
    ['pessoas', 'Admissão e integração', 'Coleta de documentos, exame admissional e integração do novo colaborador à equipe e às normas da empresa, em conjunto com o Departamento Pessoal.'],
    ['cal', 'Contrato de experiência', 'Acompanhamento dos períodos de 45 e 90 dias, com avaliação da liderança e devolutiva ao colaborador.'],
    ['grafico', 'Cargos, salários e carreira', 'Estrutura de cargos com faixas salariais definidas, pesquisa de mercado no varejo supermercadista da região e oportunidades de crescimento interno.'],
    ['livro', 'Treinamento e desenvolvimento', 'Capacitações por setor, formação de lideranças e programa de aprendizagem para jovens em início de carreira.'],
    ['escudo', 'Ética e respeito no trabalho', 'Código de Ética, políticas de prevenção ao assédio e canal de denúncias, para um ambiente de trabalho seguro e respeitoso.']
  ];

  function html(logado) {
    const btnEntrar = logado ? 'Abrir o painel' : 'Entrar';
    return `
<div class="hs" id="hsSite">
  <header class="hs-hdr" id="hsHdr">
    <div class="hs-w hs-hdr-in">
      <a href="#" class="hs-logo" data-hs="topo">${im('grupo/grupo-r-center-branco.webp', 'Grupo R Center', 'hs-logo-img')}<span class="hs-logo-txt"><b>Grupo R Center</b><small>Recursos Humanos</small></span></a>
      <nav class="hs-nav" id="hsNav">
        <a href="#" data-hs="sobre">Quem somos</a>
        <a href="#" data-hs="lojas">Nossas lojas</a>
        <a href="#" data-hs="setores">Setores</a>
        <a href="#" data-hs="rh">O RH</a>
        <a href="#" data-hs="vagas">Trabalhe conosco</a>
      </nav>
      <button class="hs-btn hs-btn-pri hs-entrar" data-hs="entrar">${ic('entrar')}<span>${btnEntrar}</span></button>
      <button class="hs-burger" data-hs="menu" aria-label="Menu">${ic('menu')}</button>
    </div>
  </header>

  <section class="hs-hero" id="hs-topo">
    <div class="hs-slides">${SLIDES.map((f, i) => `<div class="hs-slide ${i === 0 ? 'on' : ''}" style="background-image:url('${IMG}${f}')"></div>`).join('')}</div>
    <div class="hs-hero-shade"></div>
    <div class="hs-w hs-hero-in">
      <span class="hs-eyebrow">Recursos Humanos · Grupo R Center</span>
      <h1>Gente que faz<br><em>o R Center acontecer.</em></h1>
      <p>Somos o time de Recursos Humanos do Grupo R Center. Cuidamos de quem cuida dos nossos clientes, do processo seletivo ao desenvolvimento de cada colaborador.</p>
      <div class="hs-cta">
        <button class="hs-btn hs-btn-pri hs-lg" data-hs="entrar">${btnEntrar} ${ic('seta')}</button>
        <a class="hs-btn hs-btn-glass hs-lg" href="${VAGAS}" target="_blank" rel="noopener">Ver vagas abertas</a>
      </div>
      <div class="hs-dots">${SLIDES.map((_, i) => `<button class="${i === 0 ? 'on' : ''}" data-slide="${i}" aria-label="Foto ${i + 1}"></button>`).join('')}</div>
    </div>
  </section>

  <section class="hs-marcas">
    <div class="hs-w hs-marcas-in">${MARCAS.map(m => im(m[0], m[1])).join('')}</div>
  </section>

  <section class="hs-sec" id="hs-sobre">
    <div class="hs-w hs-sobre">
      <div class="hs-sobre-foto hs-rev">${im('sobre-equipe.jpg', 'Equipe Grupo R Center')}<div class="hs-selo"><b>GRC</b><span>Fortaleza e<br>Região Metropolitana</span></div></div>
      <div class="hs-rev">
        <span class="hs-eyebrow dark">Quem somos</span>
        <h2>Um grupo cearense feito por pessoas.</h2>
        <p>O Grupo R Center reúne supermercados, atacarejo e lojas especializadas em Fortaleza e na Região Metropolitana. Por trás de cada loja há profissionais comprometidos em atender bem, com qualidade e preço justo.</p>
        <p>O RH acompanha essas pessoas em todas as etapas: da chegada à empresa ao crescimento na carreira.</p>
        <div class="hs-nums">
          <div><b>${LOJAS.length}</b><span>lojas</span></div>
          <div><b>${MARCAS.length}</b><span>marcas</span></div>
          <div><b>${SETORES.length}</b><span>áreas nas lojas</span></div>
        </div>
      </div>
    </div>
  </section>

  <section class="hs-sec hs-alt" id="hs-lojas">
    <div class="hs-w">
      <div class="hs-head hs-rev"><span class="hs-eyebrow dark">Nossas lojas</span><h2>Onde a nossa equipe trabalha</h2><p>Toque em uma loja para saber mais.</p></div>
      <div class="hs-lojas">
        ${LOJAS.map((l, i) => `<button class="hs-loja hs-rev ${l.logo ? 'logo' : ''}" data-loja="${i}" style="--c:${l.c}">
          <div class="hs-loja-img">${im(l.foto, l.nome)}</div>
          <div class="hs-loja-info"><span class="hs-n">${l.n}</span><div><b>${esc(l.nome)}</b><small>${esc(l.sub)}</small></div><i>${ic('mais')}</i></div>
        </button>`).join('')}
      </div>
    </div>
  </section>

  <section class="hs-sec" id="hs-setores">
    <div class="hs-w">
      <div class="hs-head hs-rev"><span class="hs-eyebrow dark">Setores</span><h2>Áreas de atuação nas lojas</h2><p>Conheça o dia a dia de cada setor e as funções que fazem parte dele.</p></div>
      <div class="hs-setores">
        ${SETORES.map((s, i) => `<button class="hs-setor hs-rev" data-setor="${i}">${im(s.foto, s.nome)}<span class="hs-setor-txt"><b>${esc(s.nome)}</b><small>Ver funções ${ic('seta')}</small></span></button>`).join('')}
      </div>
    </div>
  </section>

  <section class="hs-sec hs-dark" id="hs-rh">
    <div class="hs-w hs-rh">
      <div class="hs-rev">
        <span class="hs-eyebrow">O que o RH faz</span>
        <h2>Do primeiro contato ao crescimento na carreira.</h2>
        <p>Processos organizados e acompanhados em tempo real pelo Quadro de Lojas, o sistema interno de gestão de pessoas do grupo.</p>
        <button class="hs-btn hs-btn-pri hs-lg" data-hs="entrar" style="margin-top:22px">${btnEntrar} no sistema ${ic('seta')}</button>
        ${ILUS.sistema ? `<div class="hs-ilus hs-ilus-rh">${ILUS.sistema}</div>` : ''}
      </div>
      <div class="hs-acc">
        ${RH.map((r, i) => `<div class="hs-acc-item hs-rev ${i === 0 ? 'open' : ''}"><button class="hs-acc-h">${ic(r[0], 'hs-acc-ic')}<b>${r[1]}</b>${ic('mais', 'hs-acc-x')}</button><div class="hs-acc-b"><p>${r[2]}</p></div></div>`).join('')}
      </div>
    </div>
  </section>

  <section class="hs-sec" id="hs-vagas">
    <div class="hs-w">
      <div class="hs-vagas hs-rev">
        <div class="hs-vagas-fotos">${im('colaboradora-vagas-3.webp', 'Colaboradora R Center', 'a')}${im('sobre-colaborador-1x1.jpg', 'Colaborador GRC', 'b')}${im('insta-3.jpg', 'Colaboradora na padaria', 'c')}</div>
        <div class="hs-vagas-txt">
          <span class="hs-eyebrow">Trabalhe conosco</span>
          <h2>Venha fazer parte do nosso time.</h2>
          <p>Temos oportunidades em todas as lojas, para quem está começando e para profissionais experientes. As candidaturas são feitas pelo nosso portal de vagas, e as entrevistas com o RH acontecem on-line.</p>
          <ul><li>${ic('zap')} Processo seletivo ágil e transparente</li><li>${ic('coracao')} Ambiente de respeito e oportunidades de crescimento</li><li>${ic('livro')} Programa de aprendizagem para jovens</li></ul>
          <a class="hs-btn hs-btn-pri hs-lg" href="${VAGAS}" target="_blank" rel="noopener">Ver vagas abertas ${ic('seta')}</a>
        </div>
      </div>
    </div>
  </section>

  <section class="hs-sec hs-alt hs-area">
    <div class="hs-w hs-area-in hs-rev">
      ${ILUS.equipe ? `<div class="hs-ilus hs-ilus-area">${ILUS.equipe}</div>` : ''}
      <div><span class="hs-eyebrow dark">Área restrita</span><h2>Líderes, coordenadores e equipe de RH</h2><p>Acesse o Quadro de Lojas para acompanhar o quadro de pessoal, solicitar vagas e acompanhar contratações. Novos acessos são criados pelo link de convite enviado pelo RH.</p></div>
      <button class="hs-btn hs-btn-pri hs-lg" data-hs="entrar">${ic('entrar')} ${btnEntrar}</button>
    </div>
  </section>

  <footer class="hs-foot">
    <div class="hs-w hs-foot-in">
      <div class="hs-logo">${im('grupo/grupo-r-center-branco.webp', 'Grupo R Center', 'hs-logo-img')}<span class="hs-logo-txt"><b>Grupo R Center</b><small>Recursos Humanos</small></span></div>
      <div class="hs-foot-links"><a href="#" data-hs="sobre">Quem somos</a><a href="#" data-hs="lojas">Lojas</a><a href="${VAGAS}" target="_blank" rel="noopener">Vagas</a><a href="https://www.rcentersupermercado.com.br" target="_blank" rel="noopener">rcentersupermercado.com.br</a><a href="#" data-hs="entrar">Entrar</a></div>
      <small>© ${ANO} Grupo R Center. Todos os direitos reservados.</small>
    </div>
  </footer>

  <div class="hs-modal" id="hsModal" aria-hidden="true"><div class="hs-modal-bg" data-hs="fechar"></div><div class="hs-modal-box" role="dialog"><button class="hs-modal-x" data-hs="fechar" aria-label="Fechar">${ic('x')}</button><div id="hsModalIn"></div></div></div>
</div>`;
  }

  function modal(conteudo) {
    const m = document.getElementById('hsModal'); if (!m) return;
    document.getElementById('hsModalIn').innerHTML = conteudo;
    m.classList.add('on'); m.setAttribute('aria-hidden', 'false');
  }
  function fecharModal() { const m = document.getElementById('hsModal'); if (m) { m.classList.remove('on'); m.setAttribute('aria-hidden', 'true'); } }

  function abrirLoja(i) {
    const l = LOJAS[i];
    modal(`<div class="hs-m-foto ${l.logo ? 'logo' : ''}" style="--c:${l.c}">${im(l.foto, l.nome)}</div>
      <div class="hs-m-body"><span class="hs-eyebrow dark">Loja ${l.n}</span><h3>${esc(l.nome)}</h3><p class="hs-m-sub">${ic('pin')} ${esc(l.sub)}</p><p>${esc(l.txt)}</p>
      <div class="hs-m-acts"><a class="hs-btn hs-btn-pri" href="${VAGAS}" target="_blank" rel="noopener">Vagas nesta loja ${ic('seta')}</a><button class="hs-btn hs-btn-line" data-hs="fechar">Fechar</button></div></div>`);
  }
  function abrirSetor(i) {
    const s = SETORES[i];
    modal(`<div class="hs-m-foto">${im(s.foto, s.nome)}</div>
      <div class="hs-m-body"><span class="hs-eyebrow dark">Setor</span><h3>${esc(s.nome)}</h3><p>${esc(s.txt)}</p>
      <div class="hs-m-tags"><small>Funções do setor</small><div>${s.f.map(x => `<span>${esc(x)}</span>`).join('')}</div></div>
      <div class="hs-m-acts"><a class="hs-btn hs-btn-pri" href="${VAGAS}" target="_blank" rel="noopener">Ver vagas ${ic('seta')}</a><button class="hs-btn hs-btn-line" data-hs="fechar">Fechar</button></div></div>`);
  }

  let timer = null;
  function slides(el) {
    const ss = el.querySelectorAll('.hs-slide'), ds = el.querySelectorAll('.hs-dots button'); let k = 0;
    const ir = n => { k = (n + ss.length) % ss.length; ss.forEach((s, i) => s.classList.toggle('on', i === k)); ds.forEach((d, i) => d.classList.toggle('on', i === k)); };
    ds.forEach((d, i) => d.addEventListener('click', () => { ir(i); clearInterval(timer); timer = setInterval(() => ir(k + 1), 6000); }));
    timer = setInterval(() => ir(k + 1), 6000);
  }

  function entrar() {
    try { sessionStorage.setItem('grc_site_ok', '1'); } catch (e) {}
    fechar(true);
    setTimeout(() => { const i = document.querySelector('#loginForm input[name=login]'); if (i && !i.value) i.focus(); }, 380);
  }
  function fechar(animar) {
    const el = document.getElementById('hsSite'); if (!el) return;
    clearInterval(timer);
    document.documentElement.classList.remove('hs-on');
    if (!animar) { el.remove(); return; }
    el.classList.add('saindo'); setTimeout(() => el.remove(), 360);
  }

  function abrir() {
    if (document.getElementById('hsSite')) return;
    const logado = !!document.querySelector('#root .app');
    document.body.insertAdjacentHTML('beforeend', html(logado));
    document.documentElement.classList.add('hs-on');
    const el = document.getElementById('hsSite');
    slides(el);
    el.addEventListener('click', e => {
      const lj = e.target.closest('[data-loja]'); if (lj) { abrirLoja(+lj.dataset.loja); return; }
      const st = e.target.closest('[data-setor]'); if (st) { abrirSetor(+st.dataset.setor); return; }
      const acc = e.target.closest('.hs-acc-h'); if (acc) { acc.parentNode.classList.toggle('open'); return; }
      const a = e.target.closest('[data-hs]'); if (!a) return;
      e.preventDefault();
      const alvo = a.dataset.hs;
      if (alvo === 'entrar') return entrar();
      if (alvo === 'fechar') return fecharModal();
      if (alvo === 'menu') { el.classList.toggle('menu-on'); return; }
      el.classList.remove('menu-on');
      const sec = document.getElementById('hs-' + alvo);
      if (sec) el.scrollTo({ top: alvo === 'topo' ? 0 : sec.offsetTop - 64, behavior: 'smooth' });
    });
    el.addEventListener('scroll', () => el.classList.toggle('rolou', el.scrollTop > 30), { passive: true });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') fecharModal(); });
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) { x.target.classList.add('vis'); io.unobserve(x.target); } }), { root: el, threshold: .12 });
      el.querySelectorAll('.hs-rev').forEach(r => io.observe(r));
    } else el.querySelectorAll('.hs-rev').forEach(r => r.classList.add('vis'));
  }

  /* ----- login com visual novo ----- */
  function loginPro() {
    const f = document.getElementById('loginForm'); if (!f || f.dataset.hs) return;
    f.dataset.hs = '1';
    document.documentElement.classList.add('lg-pro');
    const wrap = f.closest('.login-wrap'); if (!wrap) return;
    if (!wrap.querySelector('.lg-bg')) wrap.insertAdjacentHTML('afterbegin', `<div class="lg-bg" style="background-image:url('${IMG}sobre-equipe.jpg')"></div><div class="lg-shade"></div>`);
    if (!f.querySelector('.lg-top')) {
      f.insertAdjacentHTML('afterbegin', `<div class="lg-top">${im('grupo/grupo-r-center-branco.webp', 'Grupo R Center', 'lg-logo')}<span>Quadro de Lojas</span></div>`);
    }
    if (!standalone() && !f.querySelector('.lg-voltar')) {
      f.insertAdjacentHTML('beforeend', `<a href="#" class="lg-voltar">${ic('seta')} Voltar ao site</a>`);
      f.querySelector('.lg-voltar').addEventListener('click', e => { e.preventDefault(); abrir(); });
    }
  }

  const standalone = () => window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  function deveAbrir() {
    if (standalone()) return false;
    if (/[?&](convite|ficha|teste|agenda|almoco|almfin|demo)\b/.test(location.search)) return false;
    if (/^#\/./.test(location.hash) || location.hash === '#entrar') return false;
    try { if (sessionStorage.getItem('grc_site_ok')) return false; } catch (e) {}
    return true;
  }

  function iniciar() {
    const root = document.getElementById('root'); if (!root) return;
    new MutationObserver(loginPro).observe(root, { childList: true });
    loginPro();
    if (deveAbrir()) abrir();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar); else iniciar();
})();
