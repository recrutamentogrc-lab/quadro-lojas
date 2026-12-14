/* =====================================================================
 * ILUSTRAÇÕES · RH GRC — desenhos em SVG (sem imagem externa)
 * Uso: window.GRC_ILUS.vagas  → string <svg>
 * ===================================================================== */
(function () {
  'use strict';
  // paleta: azul suave, azul claro, laranja da marca, pele, cabelo
  const A = '#5b7fd6', A2 = '#a9c1f5', A3 = '#dbe6ff', O = '#ff7a2f', O2 = '#ffb07a', P = '#f2c6a0', P2 = '#c98f62', H = '#2b3555', W = '#ffffff', V = '#34d399';
  const svg = (vb, body, lbl) => `<svg class="ilus" viewBox="${vb}" role="img" aria-label="${lbl}" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
  const chao = (cx, cy, rx) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${Math.round(rx / 7)}" fill="${A2}" opacity=".35"/>`;
  // pessoa simples: x,y = topo da cabeça
  const pessoa = (x, y, roupa, pele, cabelo, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M-22 92 C-22 58 -14 46 0 46 C14 46 22 58 22 92 Z" fill="${roupa}"/>
    <path d="M-7 46 L0 58 L7 46 Z" fill="${W}" opacity=".85"/>
    <rect x="-5" y="34" width="10" height="13" rx="4" fill="${pele}"/>
    <circle cx="0" cy="22" r="15" fill="${pele}"/>
    <path d="M-15 21 C-16 6 -6 2 1 2 C10 2 17 8 15 21 C12 13 5 11 -2 12 C-8 13 -12 16 -15 21 Z" fill="${cabelo}"/>
  </g>`;

  const I = {};

  // Recrutamento: duas pessoas, lupa e maleta
  I.vagas = svg('0 0 260 170', `
    ${chao(130, 158, 110)}
    <circle cx="200" cy="44" r="30" fill="${A3}"/>
    <rect x="22" y="30" width="62" height="44" rx="8" fill="${W}" stroke="${A2}" stroke-width="2"/>
    <rect x="31" y="41" width="26" height="5" rx="2.5" fill="${A}"/><rect x="31" y="51" width="42" height="4" rx="2" fill="${A2}"/><rect x="31" y="59" width="34" height="4" rx="2" fill="${A2}"/>
    ${pessoa(98, 62, A, P, H)}
    ${pessoa(160, 58, O, P2, '#3b2a20')}
    <rect x="186" y="116" width="40" height="30" rx="6" fill="${H}"/><path d="M198 116 v-6 h16 v6" fill="none" stroke="${H}" stroke-width="4"/><rect x="186" y="126" width="40" height="4" fill="${O}"/>
    <g transform="translate(206 30)"><circle cx="0" cy="0" r="17" fill="${W}" stroke="${A}" stroke-width="5"/><path d="M12 12 l15 15" stroke="${A}" stroke-width="7" stroke-linecap="round"/><path d="M-7 0 l5 5 9-10" fill="none" stroke="${V}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></g>`, 'Ilustração de recrutamento');

  // Cotas: aprendiz (capelo) e PCD (cadeira de rodas)
  I.cotas = svg('0 0 260 170', `
    ${chao(130, 158, 112)}
    <circle cx="60" cy="48" r="34" fill="${A3}"/><circle cx="214" cy="40" r="22" fill="#ffe3cf"/>
    ${pessoa(78, 60, A, P, H)}
    <g transform="translate(78 56)"><path d="M-24 2 L0 -9 L24 2 L0 13 Z" fill="${H}"/><path d="M-12 7 v8 c7 5 17 5 24 0 v-8" fill="${H}"/><path d="M20 3 v14" stroke="${O}" stroke-width="2.5"/><circle cx="20" cy="18" r="3" fill="${O}"/></g>
    ${pessoa(176, 70, O, P2, '#3b2a20', .9)}
    <g transform="translate(176 118)"><circle cx="-4" cy="20" r="19" fill="none" stroke="${H}" stroke-width="5"/><circle cx="-4" cy="20" r="4" fill="${H}"/><path d="M-30 -14 h12 l8 30 h26" fill="none" stroke="${H}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="24" cy="34" r="5" fill="${H}"/></g>
    <g transform="translate(130 26)"><rect x="-34" y="-14" width="68" height="28" rx="14" fill="${W}" stroke="${A2}" stroke-width="2"/><text x="0" y="5" text-anchor="middle" font-family="system-ui,sans-serif" font-size="13" font-weight="800" fill="${A}">5% · 2%</text></g>`, 'Ilustração de cotas de aprendiz e PCD');

  // Base viva: dois sistemas sincronizando
  I.base = svg('0 0 260 170', `
    ${chao(130, 158, 112)}
    <g transform="translate(58 70)"><ellipse cx="0" cy="-26" rx="36" ry="12" fill="${A}"/><path d="M-36 -26 v52 c0 7 16 12 36 12 s36 -5 36 -12 v-52" fill="${A2}"/><path d="M-36 0 c0 7 16 12 36 12 s36 -5 36 -12" fill="none" stroke="${A}" stroke-width="3"/><ellipse cx="0" cy="-26" rx="36" ry="12" fill="none" stroke="${A}" stroke-width="3"/><circle cx="22" cy="-6" r="3" fill="${V}"/><circle cx="22" cy="18" r="3" fill="${V}"/></g>
    <g transform="translate(196 52)"><rect x="-42" y="-30" width="84" height="62" rx="8" fill="${W}" stroke="${A2}" stroke-width="2.5"/><rect x="-42" y="-30" width="84" height="13" rx="6" fill="${A}"/><circle cx="-33" cy="-23.5" r="2.5" fill="${W}"/><circle cx="-25" cy="-23.5" r="2.5" fill="${W}"/>
      <rect x="-32" y="-8" width="18" height="30" rx="3" fill="${A3}"/><rect x="-32" y="6" width="18" height="16" rx="3" fill="${A}"/><rect x="-9" y="-8" width="18" height="30" rx="3" fill="${A3}"/><rect x="-9" y="-2" width="18" height="24" rx="3" fill="${O}"/><rect x="14" y="-8" width="18" height="30" rx="3" fill="${A3}"/><rect x="14" y="10" width="18" height="12" rx="3" fill="${A}"/>
      <rect x="-14" y="32" width="28" height="7" fill="${A2}"/><rect x="-24" y="39" width="48" height="5" rx="2.5" fill="${A}"/></g>
    <path d="M100 60 C120 40 140 40 152 50" fill="none" stroke="${O}" stroke-width="4" stroke-linecap="round" stroke-dasharray="2 8"/><path d="M146 42 l8 8 -11 3" fill="none" stroke="${O}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M152 112 C138 128 118 128 104 116" fill="none" stroke="${A}" stroke-width="4" stroke-linecap="round" stroke-dasharray="2 8"/><path d="M110 124 l-8 -8 11 -3" fill="none" stroke="${A}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
    ${pessoa(130, 92, O, P, H, .62)}`, 'Ilustração de sincronização de dados');

  // Quadro completo: prancheta com checks
  I.ok = svg('0 0 120 100', `
    <ellipse cx="60" cy="92" rx="40" ry="6" fill="${A2}" opacity=".35"/>
    <rect x="32" y="12" width="56" height="74" rx="8" fill="${W}" stroke="${A2}" stroke-width="2.5"/><rect x="46" y="6" width="28" height="12" rx="5" fill="${A}"/>
    <path d="M42 36 l5 5 9-9" fill="none" stroke="${V}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><rect x="60" y="34" width="20" height="5" rx="2.5" fill="${A2}"/>
    <path d="M42 54 l5 5 9-9" fill="none" stroke="${V}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><rect x="60" y="52" width="20" height="5" rx="2.5" fill="${A2}"/>
    <path d="M42 72 l5 5 9-9" fill="none" stroke="${V}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><rect x="60" y="70" width="14" height="5" rx="2.5" fill="${A2}"/>`, 'Quadro completo');

  // Loja: fachada com toldo
  I.loja = svg('0 0 120 100', `
    <ellipse cx="60" cy="92" rx="46" ry="6" fill="${A2}" opacity=".35"/>
    <rect x="18" y="34" width="84" height="54" rx="4" fill="${W}" stroke="${A2}" stroke-width="2.5"/>
    <path d="M14 34 l8 -18 h76 l8 18 Z" fill="${A}"/><path d="M14 34 h92 v6 c-4 6 -11 6 -15 0 c-4 6 -11 6 -15 0 c-4 6 -11 6 -16 0 c-4 6 -11 6 -15 0 c-4 6 -11 6 -15 0 c-4 6 -12 6 -16 0 Z" fill="${O}"/>
    <rect x="28" y="52" width="26" height="22" rx="3" fill="${A3}"/><rect x="64" y="52" width="26" height="36" rx="3" fill="${A2}"/><circle cx="84" cy="70" r="2" fill="${A}"/>`, 'Loja');

  // Equipe (site): três pessoas e balões
  I.equipe = svg('0 0 300 200', `
    ${chao(150, 186, 130)}
    <circle cx="70" cy="60" r="40" fill="${A3}" opacity=".7"/><circle cx="240" cy="70" r="30" fill="#ffe3cf" opacity=".8"/>
    <g transform="translate(66 40)"><rect x="-30" y="-18" width="60" height="32" rx="10" fill="${W}" stroke="${A2}" stroke-width="2"/><path d="M-8 14 l-6 10 14 -10" fill="${W}" stroke="${A2}" stroke-width="2" stroke-linejoin="round"/><path d="M-12 -2 l7 7 13 -13" fill="none" stroke="${V}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></g>
    <g transform="translate(236 46)"><rect x="-26" y="-16" width="52" height="30" rx="10" fill="${W}" stroke="${A2}" stroke-width="2"/><path d="M6 14 l8 10 -16 -10" fill="${W}" stroke="${A2}" stroke-width="2" stroke-linejoin="round"/><path d="M-6 -4 c0 -6 8 -6 6 0 c-2 -6 6 -6 6 0 c0 5 -6 9 -6 9 s-6 -4 -6 -9 z" fill="${O}" transform="translate(0 0)"/></g>
    ${pessoa(96, 92, A, P, H, 1)}
    ${pessoa(204, 92, O, P2, '#3b2a20', 1)}
    ${pessoa(150, 74, H, P, '#6b4a2e', 1.12)}`, 'Ilustração da equipe');

  // Sistema (site): notebook com gráfico
  I.sistema = svg('0 0 300 200', `
    ${chao(150, 186, 130)}
    <circle cx="232" cy="52" r="34" fill="#ffe3cf" opacity=".8"/>
    <rect x="62" y="40" width="176" height="112" rx="10" fill="${W}" stroke="${A2}" stroke-width="3"/>
    <rect x="62" y="40" width="176" height="18" rx="9" fill="${A}"/><circle cx="76" cy="49" r="3" fill="${W}"/><circle cx="86" cy="49" r="3" fill="${W}"/>
    <rect x="78" y="70" width="58" height="34" rx="6" fill="${A3}"/><text x="107" y="93" text-anchor="middle" font-family="system-ui,sans-serif" font-size="17" font-weight="800" fill="${A}">85</text>
    <rect x="146" y="70" width="76" height="34" rx="6" fill="${A3}"/><rect x="154" y="88" width="10" height="10" rx="2" fill="${A}"/><rect x="168" y="80" width="10" height="18" rx="2" fill="${O}"/><rect x="182" y="84" width="10" height="14" rx="2" fill="${A}"/><rect x="196" y="76" width="10" height="22" rx="2" fill="${A2}"/>
    <rect x="78" y="114" width="144" height="8" rx="4" fill="${A3}"/><rect x="78" y="114" width="96" height="8" rx="4" fill="${V}"/><rect x="78" y="130" width="100" height="6" rx="3" fill="${A2}"/>
    <path d="M44 156 h212 l-14 14 h-184 Z" fill="${A2}"/>
    ${pessoa(262, 104, O, P2, '#3b2a20', .8)}`, 'Ilustração do sistema');

  // Agenda de entrevista (candidato): videochamada no notebook, calendário, relógio e balão — partes animadas por CSS (.ag-f1/.ag-f2/.ag-f3/.ag-pisca/.ag-acena)
  I.entrevista = svg('0 0 320 230', `
    ${chao(165, 214, 132)}
    <circle cx="168" cy="104" r="86" fill="${W}" opacity=".16"/>
    <g class="ag-f1"><rect x="14" y="40" width="70" height="66" rx="10" fill="${W}"/><rect x="14" y="40" width="70" height="18" rx="9" fill="${O}"/><rect x="14" y="50" width="70" height="8" fill="${O}"/>
      <circle cx="30" cy="36" r="4" fill="${H}"/><circle cx="68" cy="36" r="4" fill="${H}"/>
      <rect x="24" y="66" width="10" height="8" rx="2" fill="${A3}"/><rect x="38" y="66" width="10" height="8" rx="2" fill="${A3}"/><rect x="52" y="66" width="10" height="8" rx="2" fill="${A3}"/><rect x="66" y="66" width="8" height="8" rx="2" fill="${A3}"/>
      <rect x="24" y="80" width="10" height="8" rx="2" fill="${A3}"/><rect x="52" y="80" width="10" height="8" rx="2" fill="${A3}"/><rect x="66" y="80" width="8" height="8" rx="2" fill="${A3}"/>
      <circle cx="43" cy="84" r="9" fill="${V}"/><path d="M38.5 84 l3 3 6-6" fill="none" stroke="${W}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></g>
    <g class="ag-f2"><circle cx="282" cy="62" r="24" fill="${W}"/><circle cx="282" cy="62" r="19" fill="none" stroke="${A2}" stroke-width="3"/>
      <path d="M282 50 v12 l8 5" fill="none" stroke="${O}" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="282" cy="62" r="2.6" fill="${H}"/></g>
    <rect x="86" y="62" width="164" height="112" rx="12" fill="${H}"/>
    <rect x="94" y="70" width="148" height="96" rx="7" fill="${A3}"/>
    <clipPath id="agTela"><rect x="94" y="70" width="148" height="96" rx="7"/></clipPath>
    <g clip-path="url(#agTela)"><circle cx="168" cy="160" r="60" fill="${A2}" opacity=".55"/>
      ${pessoa(168, 88, O, P, H, .86)}
      <g class="ag-acena"><path d="M188 132 C200 124 204 112 202 100" fill="none" stroke="${O}" stroke-width="9" stroke-linecap="round"/><circle cx="202" cy="97" r="6" fill="${P}"/></g></g>
    <rect x="206" y="76" width="30" height="22" rx="4" fill="${W}" stroke="${A2}" stroke-width="1.5"/><circle cx="221" cy="84" r="4" fill="${P2}"/><path d="M212 98 c2 -7 16 -7 18 0 z" fill="${A}"/>
    <circle cx="104" cy="80" r="3.4" fill="#ef4444" class="ag-pisca"/>
    <path d="M70 174 h196 l-12 16 h-172 Z" fill="${A2}"/><rect x="148" y="174" width="40" height="5" rx="2.5" fill="${A}"/>
    <g class="ag-f3"><rect x="108" y="18" width="72" height="34" rx="14" fill="${W}"/><path d="M128 50 l-6 12 16 -12" fill="${W}"/>
      <text x="144" y="41" text-anchor="middle" font-family="system-ui,sans-serif" font-size="16" font-weight="800" fill="${A}">Olá! 👋</text></g>
    <g fill="${W}" class="ag-pisca"><path d="M256 120 l3 7 7 3 -7 3 -3 7 -3 -7 -7 -3 7 -3 z"/><path d="M48 136 l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2 z"/></g>
    <g fill="${O2}" class="ag-pisca ag-pisca2"><path d="M300 150 l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2 z"/><path d="M200 14 l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2 z"/></g>`, 'Ilustração de entrevista online');

  window.GRC_ILUS = I;
})();
