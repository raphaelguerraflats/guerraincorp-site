(function () {
  'use strict';
  var p = location.pathname;
  /* Limpeza: tira o link estranho do mapa do Nido (Contato) e fecha a pagina Trabalhe Conosco, fora de uso */
  if (/^\/trabalhe\/?$/.test(p)) { location.replace('/contato'); return; }
  if (/^\/contato/.test(p)) document.addEventListener('DOMContentLoaded', function () {
    [].forEach.call(document.querySelectorAll('a[href*="123movies"]'), function (a) { a.parentNode.removeChild(a); });
  });
  /* Contatos: o aviso do Nido mostra so o campo Telefone; copia o celular para ele e, na ficha, tambem para a mensagem */
  document.addEventListener('submit', function (e) {
    var f = e.target, c = f && f.elements;
    if (!c || !c.boxtelefone || !c.boxcel) return;
    var ficha = c.gi_ddd && c.gi_tel, n = ficha ? '(' + c.gi_ddd.value.replace(/\D/g, '') + ')' + c.gi_tel.value.replace(/\D/g, '') : c.boxcel.value;
    if (ficha || !c.boxtelefone.value) c.boxtelefone.value = n;
    if (ficha && c.boxmensagem) {
      var m = c.boxmensagem, v = m.value;
      m.value = (v ? v + '\n' : '') + 'Celular: ' + n;
      setTimeout(function () { if (m.value) m.value = v; }, 0);
    }
  }, true);
  /* Auditoria 31/12/2026: telefone e WhatsApp do menu lateral no formato certo; Preferencias de cookies visivel no rodape */
  function giAudit() {
    var D = document, i, l = D.querySelectorAll('a[href="tel:1197403-1721"]');
    for (i = 0; i < l.length; i++) l[i].href = 'tel:+5511974031721';
    l = D.querySelectorAll('a[href*="wa.me/"]');
    for (i = 0; i < l.length; i++) {
      var u = l[i].getAttribute('href'), n = u.replace(/text=\s+/, 'text=').replace(/\s+$/, '').replace(/\s/g, '%20');
      if (n !== u) l[i].setAttribute('href', n);
    }
    var c = D.querySelector('.sub-footer .copy');
    if (c && !D.getElementById('gi-ck-rod')) {
      var b = D.createElement('button');
      b.id = 'gi-ck-rod';
      b.type = 'button';
      b.textContent = 'Prefer\u00eancias de cookies';
      b.style.cssText = 'display:block;width:100%;margin:2px 0;padding:6px 0;border:0;background:none;color:#212121;font-size:13px;text-align:inherit;text-decoration:underline;cursor:pointer';
      b.onclick = function () { var a = D.querySelector('.gi-ck-pref'); if (a) a.click(); };
      c.parentNode.insertBefore(b, c.nextSibling);
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', giAudit); else giAudit();
  /* CTAs de uma palavra: ALUGAR (pagina Cursinhos e Faculdades) e SUBLOCACAO (lista /flats/sublocacao) */
  (function () {
    if (window.__giCta) return;
    window.__giCta = 1;
    var D = document, path = location.pathname.replace(/\/+$/, '');
    var EDU = /^\/extra\/cursinhos-preparatorios-e-faculdades\/\d+$/.test(path);
    var SUB = path === '/flats/sublocacao';
    if (!EDU && !SUB) return;
    var WA = 'https://wa.me/5511974031721?text=' + encodeURIComponent('Ol\u00e1. Estou visitando o site da Guerra Incorp e quero alugar um flat que aceita subloca\u00e7\u00e3o.');
    var LISTA = '/flats/locacao/sp/todas-as-cidades';
    function css() {
      if (D.getElementById('gi-um-css')) return;
      var s = D.createElement('style');
      s.id = 'gi-um-css';
      s.textContent = '.gi-um{margin:20px 0;clear:both}' +
        '.gi-um a.gi-um-b{display:inline-block;min-width:220px;padding:15px 44px;border-radius:6px;font:700 17px/1.1 Roboto,Arial,sans-serif;letter-spacing:.1em;text-align:center;text-transform:uppercase;text-decoration:none;box-shadow:0 3px 10px rgba(0,0,0,.22);transition:transform .15s,filter .15s}' +
        '.gi-um a.gi-um-b:hover,.gi-um a.gi-um-b:focus{transform:translateY(-1px);filter:brightness(1.07);text-decoration:none}' +
        '.gi-um-edu a.gi-um-b,.gi-um-edu a.gi-um-b:hover{background:#D4AF37;color:#4a1019!important;border:2px solid #7B1E2B}' +
        '.gi-um-sub a.gi-um-b,.gi-um-sub a.gi-um-b:hover{background:linear-gradient(#d3202f,#a50f1d);color:#fff!important;border:2px solid #a50f1d}' +
        '@media(max-width:600px){.gi-um a.gi-um-b{display:block;min-width:0;padding:16px 12px}}';
      D.head.appendChild(s);
    }
    function make(cls, txt, href, label, ext) {
      var d = D.createElement('div');
      d.className = 'gi-um ' + cls;
      var a = D.createElement('a');
      a.className = 'gi-um-b';
      a.href = href;
      a.textContent = txt;
      a.setAttribute('aria-label', label);
      if (ext) { a.target = '_blank'; a.rel = 'noopener noreferrer'; }
      d.appendChild(a);
      return d;
    }
    function edu(n) {
      if (D.querySelector('.gi-um')) return true;
      var h2 = [].slice.call(D.querySelectorAll('h2')).filter(function (x) { return /perguntas frequentes/i.test(x.textContent); })[0];
      if (!h2) return false;
      var det = h2.parentElement.querySelectorAll('details');
      if (!det.length && n < 12) return false;
      css();
      var lbl = 'Alugar: ver flats para loca\u00e7\u00e3o em S\u00e3o Paulo';
      h2.parentElement.insertBefore(make('gi-um-edu', 'ALUGAR', LISTA, lbl), h2);
      var fim = make('gi-um-edu', 'ALUGAR', LISTA, lbl);
      if (det.length) det[det.length - 1].parentNode.insertBefore(fim, det[det.length - 1].nextSibling); else h2.parentElement.appendChild(fim);
      return true;
    }
    function sub() {
      var box = D.querySelector('.gi-subh');
      if (!box) return false;
      if (box.querySelector('.gi-um')) return true;
      css();
      var ln = box.querySelector('.gi-sub-ln');
      var b = make('gi-um-sub', 'SUBLOCA\u00c7\u00c3O', WA, 'Subloca\u00e7\u00e3o: falar com a Guerra Incorp pelo WhatsApp (abre em nova aba)', true);
      if (ln && ln.parentNode) ln.parentNode.insertBefore(b, ln.nextSibling); else box.appendChild(b);
      return true;
    }
    function go() {
      var n = 0, t = setInterval(function () {
        n++;
        var ok = EDU ? edu(n) : sub();
        if ((EDU && ok) || n > 80) clearInterval(t);
      }, 250);
    }
    if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', go); else go();
  })();
  /* SEO v50: bloco de apresentacao na home e semantica da pagina de sublocacao */
  (function () {
    if (window.__giSeo2) return;
    window.__giSeo2 = 1;
    var path = location.pathname.replace(/\/+$/, '') || '/';

    function css() {
      if (document.getElementById('gi-ap-css')) return;
      var st = document.createElement('style');
      st.id = 'gi-ap-css';
      st.textContent =
        '.gi-ap{background:#fff;padding:40px 16px 24px}' +
        '.gi-ap-in{max-width:980px;margin:0 auto}' +
        '.gi-ap-k{margin:0 0 6px;font-size:12px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#8c6d2c}' +
        '.gi-ap-h{margin:0 0 14px;font-size:28px;line-height:1.2;font-weight:700;color:#1a1a1a}' +
        '.gi-ap-p{margin:0;font-size:17px;line-height:1.75;color:#2b2b2b;text-align:justify;-webkit-hyphens:auto;hyphens:auto}' +
        '.gi-ap-p a{color:#7B1E2B;font-weight:600;text-decoration:underline}' +
        '@media (max-width:600px){.gi-ap{padding:28px 16px 16px}.gi-ap-h{font-size:23px}.gi-ap-p{font-size:16px}}';
      document.head.appendChild(st);
    }

    function home() {
      var tries = 0;
      var t = setInterval(function () {
        tries++;
        var dest = document.getElementById('gi-dest');
        if (!dest && tries < 80) return;
        clearInterval(t);
        if (!dest || document.getElementById('gi-ap')) return;
        css();
        var s = document.createElement('section');
        s.id = 'gi-ap';
        s.className = 'gi-ap';
        s.setAttribute('aria-labelledby', 'gi-ap-t');
        s.innerHTML =
          '<div class="gi-ap-in">' +
          '<p class="gi-ap-k">Sobre</p>' +
          '<h2 class="gi-ap-h" id="gi-ap-t">Guerra Incorp: flats e studios em S\u00e3o Paulo</h2>' +
          '<p class="gi-ap-p">A Guerra Incorp \u00e9 uma imobili\u00e1ria de S\u00e3o Paulo especializada na loca\u00e7\u00e3o de flats e studios mobiliados, com venda de flats e apartamentos. ' +
          'O atendimento \u00e9 feito diretamente por Raphael Guerra, corretor de im\u00f3veis (<span style="white-space:nowrap">CRECI-SP 75.267-F</span>), advogado, perito avaliador e auxiliar de Justi\u00e7a TJ-SP. ' +
          'O site re\u00fane flats e studios em bairros como Jardins, Itaim Bibi, Moema, Vila Ol\u00edmpia e Brooklin, incluindo op\u00e7\u00f5es que aceitam ' +
          '<a href="/flats/sublocacao">subloca\u00e7\u00e3o</a> e flats pr\u00f3ximos a ' +
          '<a href="/extra/cursinhos-preparatorios-e-faculdades/226">faculdades e cursinhos</a>. ' +
          'Cada im\u00f3vel tem refer\u00eancia pr\u00f3pria, fotos e condi\u00e7\u00f5es informadas pelos propriet\u00e1rios.</p>' +
          '</div>';
        dest.parentNode.insertBefore(s, dest);
      }, 250);
    }

    function sub() {
      var DESC = 'Flats e studios mobiliados em S\u00e3o Paulo cujos propriet\u00e1rios aceitam subloca\u00e7\u00e3o, mediante cl\u00e1usula expressa no contrato. Guerra Incorp.';
      var n = 0;
      var t = setInterval(function () {
        n++;
        var m = document.querySelector('meta[name="description"]');
        if (!m) {
          m = document.createElement('meta');
          m.name = 'description';
          document.head.appendChild(m);
        }
        if (m.content !== DESC) m.content = DESC;
        var hs = [].slice.call(document.querySelectorAll('h1')).filter(function (h) {
          return !h.closest('footer,nav,header');
        });
        hs.forEach(function (h, i) {
          var tx = (h.textContent || '').replace(/\s+/g, ' ').trim();
          if (i === 0 && tx === 'Im\u00f3veis') {
            h.textContent = 'Flats para subloca\u00e7\u00e3o';
          } else if (i > 0 && !h.getAttribute('aria-level')) {
            h.setAttribute('role', 'heading');
            h.setAttribute('aria-level', '2');
          }
        });
        if (n >= 24) clearInterval(t);
      }, 500);
    }

    if (path === '/') home();
    else if (path === '/flats/sublocacao') sub();
  })();
  /* Busca: o Nido passou a gerar a regua dentro do carrossel do banner; devolve ao banner, onde o CSS a centraliza sobre a foto */
  (function () {
    if (window.__giBusca) return;
    window.__giBusca = 1;
    var D = document;
    function fix() {
      var s = D.getElementById('search-area-4'), b = D.getElementById('banner'), c = D.getElementById('carouselExampleIndicators');
      if (D.getElementById('search-area-4-2')) return true;
      if (!s || !b || !c || !c.contains(s)) return false;
      s.id = 'search-area-4-2';
      b.appendChild(s);
      return true;
    }
    function go() {
      if (fix()) return;
      var n = 0, t = setInterval(function () { if (fix() || ++n > 40) clearInterval(t); }, 150);
    }
    if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', go); else go();
  })();
/* Banner Cursinhos e Faculdades (29/12/2026): card bordo e dourado na vitrine da home, do tamanho do card SUBLOCACAO; expande ao passar o mouse no botao e mostra todos os logotipos */
(function(){
  if(window.__giEdu)return;
  var path=location.pathname;
  if(path!=='/'&&path!=='/index.php'&&path!=='')return;
  window.__giEdu=1;
  var URL_LISTA='/extra/cursinhos-preparatorios-e-faculdades/226';
  var I=[
    ['Link School of Business','https://lsb.edu.br/img/simbolo.svg',0,1,1],
    ['PUC-SP','https://www1.pucsp.br/assets/img/puc-sp.png',0,0,1],
    ['FAAP','https://www.faap.br/wp-content/uploads/2024/05/brasao-listel-azul-claro_brasao-copy-1.svg',0,0,1],
    ['FGV','https://portal.fgv.br/sites/default/themes/custom/portal/logo.svg',0,0,1],
    ['ESPM','https://www.espm.br/wp-content/uploads/logo-espm.png'],
    ['Objetivo','https://curso-objetivo.br/assets/img/logo/objetivo-desde-1965.svg'],
    ['USP'],
    ['Etapa','https://areaexclusiva.etapa.com.br/images/curso_etapa_logo.png'],
    ['Poliedro','https://d335luupugsy2.cloudfront.net/cms/files/704383/1788894125/$05wc1x4zyo2j'],
    ['Mackenzie'],
    ['Hexag Medicina','https://lp.cursinhoparamedicina.com.br/wp-content/uploads/2025/07/HEXAG-MEDICINA_INTEIRO-BRANCO.png',1],
    ['CPV'],
    ['Insper'],
    ['FGV EESP','https://eesp.fgv.br/sites/default/files/logo-eesp.svg'],
    ['FGV Direito SP'],
    ['Einstein'],
    ['Santa Casa'],
    ['Ibmec','https://cdn.portal.estacio.br/1_Desktop_ibmec_logo_430884bed1.svg'],
    ['Saint Paul','https://www.saintpaul.com.br/images/saintpaul-principal-preto.png'],
    ['Inteli','https://www.inteli.edu.br/wp-content/uploads/2026/10/Logo-Inteli-SVG.svg'],
    ['FAM','https://www.vemprafam.com.br/wp-content/uploads/2026/07/cropped-FAM_logo01.png'],
    ['Belavista','https://faculdadebelavista.edu.br/wp-content/uploads/2025/01/Belavista_RGB_Principal_Positivo.webp'],
    ['PIB The New College','https://framerusercontent.com/images/XvVP7Cf0FTL4g62M5HW51EenOgg.png',1],
    ['Afya'],
    ['Belas Artes','https://belasartes.br/marca/logo-belas-artes.svg']
  ];
  var CSS=[
    '.gi-dg a.gi-edu{order:2;position:relative;min-height:461px;overflow:visible;background:none;border:0;box-shadow:none;color:#fff;text-decoration:none;z-index:1}',
    '.gi-dg a.gi-edu.gi-open{z-index:9}',
    '.gi-edu-box{position:absolute;top:0;bottom:0;left:0;right:0;display:flex;flex-direction:row;background:linear-gradient(135deg,#7B1E2B 0%,#5a1220 100%);border:2px solid #D4AF37;border-radius:14px;overflow:hidden;box-sizing:border-box;transition:left .28s ease,right .28s ease,box-shadow .28s ease}',
    '.gi-edu.gi-open .gi-edu-box{box-shadow:0 18px 44px rgba(0,0,0,.45)}',
    '.gi-edu.gi-open.gi-esq .gi-edu-box{left:calc(-1*var(--cw,381px) - 18px)}',
    '.gi-edu.gi-open.gi-dir .gi-edu-box{right:calc(-1*var(--cw,381px) - 18px);flex-direction:row-reverse}',
    '.gi-edu-main{flex:0 0 calc(var(--cw,381px) - 4px);box-sizing:border-box;display:flex;flex-direction:column;gap:10px;padding:24px 18px 16px;min-width:0}',
    '.gi-edu-k{align-self:flex-start;font-size:11px;font-weight:800;letter-spacing:.88px;text-transform:uppercase;color:#FFE9A8;background:rgba(212,175,55,.2);border-radius:14px;padding:5px 13px;line-height:16.5px}',
    '.gi-edu-h{display:block;font-size:30px;font-weight:900;line-height:1.12;color:#fff;letter-spacing:.3px}',
    '.gi-edu-r{display:block;width:64px;height:3px;background:#D4AF37;border-radius:2px;flex:none}',
    '.gi-edu-s{display:block;font-size:16px;line-height:22.4px;color:#F7E9EC}',
    '.gi-edu-w{display:block;background:#fff;border-radius:12px;overflow:hidden;padding:10px 0;flex:none}',
    '.gi-edu-m{display:flex;width:max-content;animation:giEduM 80s linear infinite}',
    '.gi-edu-set{display:flex;flex:none;align-items:center;gap:34px;padding-right:34px}',
    '.gi-edu-i{flex:none;display:flex;align-items:center;justify-content:center;height:44px;min-width:70px}',
    '.gi-edu-i img{display:block;max-height:36px;max-width:132px;width:auto;height:auto}',
    '.gi-edu-i.gi-escuro{background:#4a0f1a;border-radius:8px;padding:0 14px}',
    '.gi-edu-t{font-size:14px;font-weight:800;color:#7B1E2B;white-space:nowrap;letter-spacing:.3px}',
    '.gi-edu-dica{display:none;font-size:12px;line-height:16px;color:#F1D9A0;text-align:center}',
    '.gi-edu-b{margin-top:auto;background:#D4AF37;color:#3d0d15;font-size:14px;font-weight:800;letter-spacing:.84px;padding:14px 18px;border-radius:10px;line-height:21px;text-transform:uppercase;font-style:normal;text-align:center;transition:background .2s}',
    '.gi-edu-b:hover,.gi-edu.gi-open .gi-edu-b{background:#e6c35a}',
    '.gi-edu-n{display:block;font-size:11px;line-height:15px;color:#E9CBD0;opacity:.85;text-align:center}',
    '.gi-edu-pan{flex:0 0 0;min-width:0;margin:0;padding:0;display:flex;flex-wrap:wrap;align-content:center;justify-content:center;gap:0;background:#fff;border-radius:12px;overflow:hidden;opacity:0;transition:opacity .2s ease .08s}',
    '.gi-edu.gi-open .gi-edu-pan{flex:1 1 0;margin:14px;padding:14px 12px;gap:8px 18px;opacity:1}',
    '.gi-edu-pan .gi-edu-i{height:38px;min-width:56px}',
    '.gi-edu-pan .gi-edu-i img{max-height:30px;max-width:104px}',
    '.gi-edu-pan .gi-edu-t{font-size:12px;white-space:normal;text-align:center;line-height:14px}',
    '.gi-edu-i{gap:8px}',
    '.gi-edu-i.gi-edu-up img{max-height:42px;max-width:150px}',
    '.gi-edu.gi-open .gi-edu-pan{padding:10px 12px;gap:8px 16px}',
    '.gi-edu-pan .gi-edu-i{height:34px;min-width:44px}',
    '.gi-edu-pan .gi-edu-i img{max-height:28px;max-width:100px}',
    '.gi-edu-pan .gi-edu-i.gi-edu-up{height:50px}',
    '.gi-edu-pan .gi-edu-i.gi-edu-up img{max-height:46px;max-width:130px}',
    '.gi-edu-pan .gi-edu-t{font-size:11px;line-height:13px}',
    '.gi-edu-pan .gi-edu-up .gi-edu-t{max-width:84px;text-align:left}',
    '@keyframes giEduM{from{transform:translateX(0)}to{transform:translateX(-50%)}}',
    '@media (hover:hover) and (min-width:600px){.gi-edu-dica{display:block}}',
    '@media (prefers-reduced-motion:reduce){.gi-edu-w{overflow-x:auto}.gi-edu-m{animation:none}.gi-edu-set[aria-hidden]{display:none}.gi-edu-box,.gi-edu-pan{transition:none}}',
    '@media (max-width:599px){.gi-dg a.gi-edu{min-height:0}.gi-edu-box{position:relative;flex:1 1 auto;left:auto!important;right:auto!important}.gi-edu-main{flex:1 1 auto}.gi-edu-pan{display:none}.gi-edu-h{font-size:24px}}'
  ].join('');
  function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x)e.textContent=x;return e}
  function falha(c,n,im){return function(){if(im.parentNode){c.className='gi-edu-i';c.removeChild(im);c.appendChild(el('span','gi-edu-t',n))}}}
  function conjunto(clone,alt,painel){
    var s=el('span',painel?'':'gi-edu-set');
    if(clone)s.setAttribute('aria-hidden','true');
    for(var i=0;i<I.length;i++){
      var it=I[i],c=el('span','gi-edu-i'+(it[2]?' gi-escuro':'')+(it[4]?' gi-edu-up':''));
      if(it[1]){
        var im=document.createElement('img');
        im.alt=alt?it[0]:'';
        im.setAttribute('data-src',it[1]);
        im.referrerPolicy='no-referrer';
        im.decoding='async';
        im.onerror=falha(c,it[0],im);
        c.appendChild(im);
        if(it[3])c.appendChild(el('span','gi-edu-t',it[0]));
      }else c.appendChild(el('span','gi-edu-t',it[0]));
      if(painel)painel.appendChild(c);else s.appendChild(c);
    }
    return s;
  }
  function carregar(a){
    var im=a.querySelectorAll('img[data-src]');
    for(var i=0;i<im.length;i++){im[i].src=im[i].getAttribute('data-src');im[i].removeAttribute('data-src');}
  }
  function montar(g){
    if(g.querySelector('.gi-edu'))return;
    var st=el('style');st.textContent=CSS;document.head.appendChild(st);
    var a=el('a','gi-dc gi-edu');
    a.href=URL_LISTA;
    a.setAttribute('aria-label','Flats e studios mobiliados para estudantes, perto de faculdades e cursinhos em São Paulo');
    var box=el('span','gi-edu-box');
    var pan=el('span','gi-edu-pan');
    conjunto(false,true,pan);
    var main=el('span','gi-edu-main');
    main.appendChild(el('span','gi-edu-k','Para estudantes'));
    main.appendChild(el('strong','gi-edu-h','Perto da faculdade ou do cursinho'));
    main.appendChild(el('span','gi-edu-r'));
    main.appendChild(el('span','gi-edu-s','Flats e studios mobiliados para estudantes em São Paulo'));
    var w=el('span','gi-edu-w'),m=el('span','gi-edu-m');
    m.appendChild(conjunto(false,false));
    m.appendChild(conjunto(true,false));
    w.appendChild(m);
    main.appendChild(w);
    main.appendChild(el('span','gi-edu-dica','Passe o mouse no botão e veja todas as instituições'));
    var bt=el('i','gi-edu-b','Ver flats para estudantes →');
    main.appendChild(bt);
    main.appendChild(el('span','gi-edu-n','Marcas pertencem aos respectivos titulares, sem vínculo com a Guerraincorp.'));
    box.appendChild(pan);
    box.appendChild(main);
    a.appendChild(box);
    g.appendChild(a);
    function medir(){a.style.setProperty('--cw',a.offsetWidth+'px');}
    function abrir(){
      if(window.innerWidth<600)return;
      medir();
      var w0=a.offsetWidth,gr=g.getBoundingClientRect(),r=a.getBoundingClientRect();
      var esq=(r.left-gr.left)>=w0+10,dir=(gr.right-r.right)>=w0+10;
      if(!esq&&!dir)return;
      a.classList.remove('gi-esq','gi-dir');
      a.classList.add(esq?'gi-esq':'gi-dir','gi-open');
    }
    function fechar(){a.classList.remove('gi-open');}
    bt.addEventListener('mouseenter',abrir);
    a.addEventListener('mouseleave',fechar);
    a.addEventListener('focus',abrir);
    a.addEventListener('blur',fechar);
    medir();
    window.addEventListener('resize',medir);
    if('IntersectionObserver' in window){
      var o=new IntersectionObserver(function(es){for(var i=0;i<es.length;i++){if(es[i].isIntersecting){carregar(a);o.disconnect();break;}}},{rootMargin:'400px'});
      o.observe(a);
    }else carregar(a);
  }
  var t0=Date.now();
  (function esperar(){
    var g=document.querySelector('.gi-dg');
    if(g&&(g.querySelector('.gi-cta2')||Date.now()-t0>8000)){montar(g);return;}
    if(Date.now()-t0<20000)setTimeout(esperar,250);
  })();
})();

/* Rodape (29/12/2026): tira icones repetidos, texto branco e justificado, e-mail pelo Gmail, sem a palavra WhatsApp, CRECI-SP */
(function(){
  function rodape(){
    var m=document.getElementById('gi-footer-master');
    if(!m||m.getAttribute('data-gi-rod'))return;
    m.setAttribute('data-gi-rod','1');
    var st=document.createElement('style');
    st.textContent='#gi-footer-master .gi-footin>div:nth-child(1) p,#gi-footer-master .gi-footin>div:nth-child(3)>p{color:#fff!important;text-align:justify}#gi-footer-master a.gi-mail{color:#4da3ff!important;text-decoration:underline}#gi-footer-master .gi-creci{color:#fff}';
    document.head.appendChild(st);
    var fs=m.querySelector('.gi-footsocial');
    if(fs&&fs.parentNode)fs.parentNode.removeChild(fs);
    var col=m.querySelector('.gi-footin>div:nth-child(1)');
    if(!col)return;
    var ds=col.querySelector('p');
    if(ds&&/Grandes/i.test(ds.textContent))ds.textContent='Flats, studios e apartamentos mobiliados para locação e venda em São Paulo.';
    var as=col.querySelectorAll('a');
    for(var i=0;i<as.length;i++){
      var a=as[i];
      if(/^whatsapp$/i.test(a.textContent.trim())){
        var b=a.previousElementSibling;
        if(b&&b.tagName==='BR')b.parentNode.removeChild(b);
        a.parentNode.removeChild(a);
      }
    }
    var mail=col.querySelector('a[href^="mailto:"]');
    if(mail&&!col.querySelector('.gi-creci')){
      var addr=mail.textContent.trim();
      mail.href='https://mail.google.com/mail/?view=cm&fs=1&to='+addr;
      mail.target='_blank';
      mail.rel='noopener noreferrer';
      mail.className+=' gi-mail';
      mail.setAttribute('aria-label','Escrever para '+addr+' pelo Gmail (abre em nova aba)');
      var br=document.createElement('br');
      var sp=document.createElement('span');
      sp.className='gi-creci';
      sp.textContent='CRECI-SP 75.267-F';
      mail.parentNode.insertBefore(br,mail.nextSibling);
      mail.parentNode.insertBefore(sp,br.nextSibling);
    }
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',rodape);else rodape();
})();
  /* ---------- PROTECAO: anticopia, anti-print e anti-clone (travas de navegador: dificultam, nao substituem protecao juridica) ---------- */
  (function () {
    if (window.__giProt) return;
    window.__giProt = 1;
    var D = document, W = window;
    var DESFOCAR_FOTOS_SEM_FOCO = true;  /* fotos desfocam quando a janela perde o foco (ferramentas de recorte de tela) */
    var OK = /(^|\.)(guerraincorp\.com\.br|nidoimovel\.com\.br|nidoimovel\.com|translate\.goog)$/i;
    var AVISO = 'Conteudo protegido - Guerra Incorp - guerraincorp.com.br';
    var host = location.hostname;
    function hostDe(u) { return String(u || '').replace(/^[a-z][a-z0-9+.-]*:\/\//i, '').replace(/[:\/?#].*$/, ''); }
    /* 1) Copia do site em outro dominio volta para o site oficial */
    if (host && host !== 'localhost' && host !== '127.0.0.1' && !OK.test(host)) {
      try { location.replace('https://www.guerraincorp.com.br/'); } catch (e0) {}
      return;
    }
    /* 2) Site embutido em pagina de terceiros (iframe/clone): esconde o conteudo */
    try {
      if (W.top !== W.self) {
        var anc = location.ancestorOrigins, ruim = false, i;
        if (anc && anc.length) { for (i = 0; i < anc.length; i++) { if (!OK.test(hostDe(anc[i]))) ruim = true; } }
        else { var rh = hostDe(D.referrer); ruim = !!rh && !OK.test(rh); }
        if (ruim) {
          var st = D.createElement('style');
          st.textContent = 'html{display:none!important}';
          (D.head || D.documentElement).appendChild(st);
          try { W.top.location.replace(location.href); } catch (e2) {}
          return;
        }
      }
    } catch (e1) {}
    /* 3) CSS: sem selecao de texto (campos de formulario liberados), sem arrastar imagem, sem impressao/PDF */
    var css = 'html{-webkit-touch-callout:none}' +
      'body,body *{-webkit-user-select:none;user-select:none}' +
      'input,textarea,select,[contenteditable],[contenteditable] *,.gi-copiavel,.gi-copiavel *{-webkit-user-select:text;user-select:text}' +
      'img,svg,picture,video,a{-webkit-user-drag:none}' +
      'a img,a picture{pointer-events:none}' +
      '@media print{html{display:none!important}}' +
      'html.gi-prot-escudo body{filter:blur(26px)}' +
      'html.gi-prot-foco img,html.gi-prot-foco video{filter:blur(18px)!important}';
    var sty = D.createElement('style');
    sty.id = 'gi-prot-css';
    sty.textContent = css;
    (D.head || D.documentElement).appendChild(sty);
    /* 4) Eventos: botao direito, arrastar, copiar e recortar (campos de formulario liberados) */
    function livre(el) { return !!(el && el.closest && el.closest('input,textarea,select,[contenteditable],.gi-copiavel')); }
    D.addEventListener('contextmenu', function (e) { if (!livre(e.target)) e.preventDefault(); }, true);
    D.addEventListener('dragstart', function (e) { if (!livre(e.target)) e.preventDefault(); }, true);
    ['copy', 'cut'].forEach(function (nome) {
      D.addEventListener(nome, function (e) {
        if (livre(e.target) || livre(D.activeElement)) return;
        e.preventDefault();
        try { e.clipboardData.setData('text/plain', AVISO); } catch (e3) {}
      }, true);
    });
    /* 5) Atalhos de salvar pagina, ver codigo-fonte e abrir ferramentas do navegador; tentativa de print */
    var tmr;
    function escudo() {
      var h = D.documentElement;
      h.classList.add('gi-prot-escudo');
      clearTimeout(tmr);
      tmr = setTimeout(function () { h.classList.remove('gi-prot-escudo'); }, 1800);
    }
    function aviso() { try { navigator.clipboard.writeText(AVISO); } catch (e4) {} }
    D.addEventListener('keydown', function (e) {
      var k = String(e.key || '').toLowerCase(), cd = String(e.code || '').replace(/^Key/, '').toLowerCase();
      function is(x) { return k === x || cd === x; }
      var c = e.ctrlKey || e.metaKey;
      if (e.metaKey && e.shiftKey && (is('s') || /^Digit[345]$/.test(e.code || ''))) { escudo(); aviso(); return; }
      var dev = e.keyCode === 123 || k === 'f12' ||
        (c && !e.shiftKey && !e.altKey && (is('u') || is('s'))) ||
        (e.ctrlKey && e.shiftKey && (is('i') || is('j') || is('c'))) ||
        (e.metaKey && e.altKey && (is('i') || is('j') || is('c') || is('u')));
      if (dev) { e.preventDefault(); e.stopPropagation(); }
    }, true);
    D.addEventListener('keyup', function (e) {
      if (e.key === 'PrintScreen' || e.keyCode === 44) { aviso(); escudo(); }
    }, true);
    /* 6) Janela sem foco (ferramenta de recorte de tela): fotos desfocam; so em computador com mouse */
    if (DESFOCAR_FOTOS_SEM_FOCO && W.matchMedia && W.matchMedia('(hover:hover) and (pointer:fine)').matches) {
      W.addEventListener('blur', function () {
        setTimeout(function () {
          var a = D.activeElement;
          if (!D.hasFocus() && !(a && a.tagName === 'IFRAME')) D.documentElement.classList.add('gi-prot-foco');
        }, 80);
      });
      W.addEventListener('focus', function () { D.documentElement.classList.remove('gi-prot-foco'); });
    }
  })();
  /* ---------- TIPOLOGIAS: FAQ fechada (details/summary) + FAQPage JSON-LD identico ao texto visivel + coluna Navegacao do rodape ---------- */
  (function () {
    var D = document, path = location.pathname;
    if (window.__giTip) return;
    window.__giTip = 1;
    /* Preenchido depois que as 5 paginas existirem na aba Extra do Nido: [rotulo, caminho /extra/slug/id]. Vazio = modulo inativo. */
    var TIPOS = [
      ['FLAT', '/extra/flat/207'],
      ['STUDIO', '/extra/studio/208'],
      ['DUPLEX', '/extra/duplex/209'],
      ['SUBLOCA\u00c7\u00c3O', '/extra/sublocacao/210'],
      ['APARTAMENTO', '/extra/apartamento/211'],
    ['CURSINHOS PREPARAT\u00d3RIOS E FACULDADES', '/extra/cursinhos-preparatorios-e-faculdades/226']
    ];
    var ORIGEM = 'https://www.guerraincorp.com.br';
    function ready(fn) { if (D.readyState !== 'loading') fn(); else D.addEventListener('DOMContentLoaded', fn); }
    function norm(s) { return String(s || '').replace(/\s+/g, ' ').replace(/^\s+|\s+$/g, ''); }
    function ativo() { return TIPOS.every(function (t) { return t[1]; }); }
    function ehPaginaTipo() {
      var p = path.replace(/\/+$/, '');
      return TIPOS.some(function (t) { return t[1] && t[1].replace(/\/+$/, '') === p; }) || !!window.__giTipForce;
    }

    function css() {
      if (D.getElementById('gi-tip-css')) return;
      var s = D.createElement('style');
      s.id = 'gi-tip-css';
      s.textContent =
        '.gi-faq{margin:0 0 10px;background:transparent}' +
        '.gi-faq>summary{list-style:none;cursor:pointer;position:relative;padding:10px 44px 10px 20px;background:#f7f9fb;color:#000;transition:background-color .4s,color .4s}' +
        '.gi-faq>summary::-webkit-details-marker{display:none}' +
        '.gi-faq>summary h3{margin:0!important;padding:0!important;font-size:14px!important;line-height:20px!important;font-weight:700!important;font-family:inherit!important;letter-spacing:.02em;color:inherit;text-transform:uppercase}' +
        '.gi-faq>summary::after{content:"";position:absolute;right:20px;top:50%;width:7px;height:7px;margin-top:-5px;border-right:2px solid currentColor;border-bottom:2px solid currentColor;transform:rotate(45deg);transition:transform .4s}' +
        '.gi-faq[open]>summary{background:#212121;color:#b7915b}' +
        '.gi-faq[open]>summary::after{margin-top:-1px;transform:rotate(225deg)}' +
        '.gi-faq>summary:focus-visible{outline:3px solid #987946;outline-offset:2px}' +
        '.gi-faq-a{padding:18px 20px}.gi-faq-a p{margin:0 0 10px;font-size:15px;line-height:26px;color:#535353;text-align:justify;text-indent:27px}.gi-faq-a p:last-child{margin-bottom:0}' +
        '@media (max-width:575px){.gi-faq>summary{padding:10px 36px 10px 14px}.gi-faq>summary::after{right:14px}.gi-faq-a{padding:16px 14px}}' +
        '.gi-footer-master ul a.gi-tip-sub{display:inline-block;padding:4px 10px 5px;border-radius:5px;background:#1565c0;box-shadow:0 2px 0 #0d3f80;color:#fff!important;font-weight:900;transform-origin:left center;animation:gi-tip-pulse 1s linear infinite}' +
        '@keyframes gi-tip-pulse{25%{transform:scale(1.1)}75%{transform:scale(.8)}}' +
        '@media (prefers-reduced-motion:reduce){.gi-footer-master ul a.gi-tip-sub{animation:none}}';
      D.head.appendChild(s);
    }

    /* FAQ: cada H3 (pergunta) + os blocos seguintes (resposta) viram <details> fechado. O JSON-LD sai do mesmo texto. */
    function faq() {
      if (!ehPaginaTipo()) return;
      var raiz = D.querySelector('.content-area-7') || D, marca = null, box, i;
      [].slice.call(raiz.querySelectorAll('h2')).forEach(function (h) { if (!marca && /^perguntas frequentes$/i.test(norm(h.textContent))) marca = h; });
      var primeiroH3 = [].slice.call(raiz.querySelectorAll('h3')).filter(function (h) { return /\?$/.test(norm(h.textContent)); })[0];
      box = marca ? marca.parentNode : (window.__giTipForce && primeiroH3 ? primeiroH3.parentNode : null);
      if (!box || box.getAttribute('data-gi-faq')) return;
      var kids = [].slice.call(box.children), ini = -1;
      for (i = 0; i < kids.length; i++) {
        if (/^H2$/.test(kids[i].tagName) && /^perguntas frequentes$/i.test(norm(kids[i].textContent))) { ini = i + 1; break; }
      }
      if (ini < 0 && window.__giTipForce) ini = 0;
      if (ini < 0) return;
      var grupos = [], atual = null;
      for (i = ini; i < kids.length; i++) {
        if (kids[i].tagName === 'H3') { atual = { q: kids[i], a: [] }; grupos.push(atual); }
        else if (kids[i].tagName === 'H2') atual = null;
        else if (atual) atual.a.push(kids[i]);
      }
      if (!grupos.length) return;
      css();
      var itens = [];
      grupos.forEach(function (g) {
        var d = D.createElement('details'), s = D.createElement('summary'), r = D.createElement('div');
        d.className = 'gi-faq'; r.className = 'gi-faq-a';
        g.q.parentNode.insertBefore(d, g.q);
        s.appendChild(g.q); d.appendChild(s);
        g.a.forEach(function (n) { r.appendChild(n); });
        d.appendChild(r);
        itens.push({ '@type': 'Question', name: norm(g.q.textContent), acceptedAnswer: { '@type': 'Answer', text: norm(r.textContent) } });
      });
      box.setAttribute('data-gi-faq', '1');
      var antigo = D.getElementById('gi-faq-ld');
      if (antigo) antigo.remove();
      var j = D.createElement('script');
      j.type = 'application/ld+json'; j.id = 'gi-faq-ld';
      j.text = JSON.stringify({ '@context': 'https://schema.org', '@type': 'FAQPage', '@id': ORIGEM + path + '#faq', url: ORIGEM + path, inLanguage: 'pt-BR', mainEntity: itens });
      D.head.appendChild(j);
    }

    /* Rodape: troca os itens da coluna "Navegacao" pelas 5 tipologias (item 4 em vermelho e pulsante). */
    function rodape() {
      if (!ativo()) return false;
      var m = D.getElementById('gi-footer-master');
      if (!m) return false;
      var h = [].slice.call(m.querySelectorAll('h4')).filter(function (x) { return /^navega/i.test(norm(x.textContent)); })[0];
      var ul = h && h.nextElementSibling;
      if (!ul || ul.tagName !== 'UL') return false;
      if (ul.getAttribute('data-gi-tip')) return true;
      css();
      ul.innerHTML = TIPOS.map(function (t, k) {
        return '<li><a href="' + (k === 3 ? '/flats/sublocacao' : t[1]) + '"' + (k === 3 ? ' class="gi-tip-sub"' : '') + '>' + t[0] + '</a></li>';
      }).join('');
      ul.setAttribute('data-gi-tip', '1');
      return true;
    }
    function vigiarRodape() {
      if (!ativo() || rodape()) return;
      var obs = new MutationObserver(function () { if (rodape()) obs.disconnect(); });
      obs.observe(D.documentElement, { childList: true, subtree: true });
      setTimeout(function () { obs.disconnect(); }, 20000);
    }

    ready(function () { faq(); vigiarRodape(); });
    window.__giTipRun = function () { faq(); return rodape(); };
  })();

  /* ---------- PARAGRAFOS: texto justificado, recuo de 27px na primeira linha (mesmo estilo do raphaelguerra.com.br), fonte e tamanho unicos ---------- */
  (function () {
    if (window.__giPar) return;
    window.__giPar = 1;
    var D = document;
    function css() {
      if (D.getElementById('gi-par-css')) return;
      var s = D.createElement('style');
      s.id = 'gi-par-css';
      s.textContent =
        'body .property-description p,body .about-info p{font-family:Roboto,Arial,sans-serif;font-size:15px;line-height:26px;color:#535353;text-align:justify;text-indent:27px;margin:0 0 14px}' +
        'body .property-description p.gi-par-ass,body .about-info p.text-center,body .about-info p.gi-par-ass{text-align:left;text-indent:0}' +
        'body .about-info li{font-family:Roboto,Arial,sans-serif;font-size:15px;line-height:26px;color:#535353}' +
        'body .property-description .heading-3,body .about-info h2,body .about-info h3{font-family:Roboto,Arial,sans-serif}' +
        'body .contact-1 .main-title p{font-family:Roboto,Arial,sans-serif;font-size:15px;line-height:26px;color:#535353;text-align:justify!important;text-indent:27px;margin:0 0 14px}' +
        /* cards de imoveis (destaques/similares/grades): tarja, etiqueta e preco em dourado, preco menor */
        'body .property-box .listing-badges .featured{background:#D4AF37!important;color:#1b1b1b!important;border-color:#B8932A!important}' +
        'body .property-box .tag-for{background:#D4AF37!important;color:#1b1b1b!important}' +
        'body .property-box .plan-price,body .property-box .plan-price sup,body .property-box .plan-price span{color:#D4AF37!important}' +
        'body .property-box .plan-price{font-size:20px!important;font-weight:700!important;line-height:1.2!important;text-shadow:0 1px 3px rgba(0,0,0,.55)}' +
        'body .property-box .plan-price sup{font-size:11px!important}' +
        'body .property-box .plan-price span{font-size:12px!important;font-weight:500!important}';
      D.head.appendChild(s);
    }
    /* o Nido guarda a descricao num unico paragrafo com linhas em branco (<br><br>); separa em paragrafos de verdade para o recuo valer em cada um */
    function dividir() {
      var bs = D.querySelectorAll('.property-description p:not([data-gi-par])');
      for (var i = 0; i < bs.length; i++) {
        var p = bs[i];
        p.setAttribute('data-gi-par', '1');
        var partes = p.innerHTML.split(/(?:<br\s*\/?>\s*){2,}/i);
        if (partes.length < 2) continue;
        var pai = p.parentNode;
        partes.forEach(function (h) {
          h = h.replace(/^(?:\s|<br\s*\/?>)+|(?:\s|<br\s*\/?>)+$/gi, '');
          if (!h) return;
          var n = D.createElement('p');
          n.setAttribute('data-gi-par', '1');
          if (/<br/i.test(h)) n.className = 'gi-par-ass';
          n.innerHTML = h;
          pai.insertBefore(n, p);
        });
        pai.removeChild(p);
      }
    }
    function iniciar() { css(); dividir(); }
    if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', iniciar); else iniciar();
  })();

  /* ---------- SUBLOCACAO: botao azul pulsante no menu, grade filtrada pela caracteristica SUBLOCACAO, banner na home e CTA vermelho ---------- */
  (function () {
    var D = document, path = location.pathname.replace(/\/+$/, '') || '/';
    if (window.__giSub) return;
    window.__giSub = 1;
    var GRADE = '/flats/sublocacao';
    var GRADE_H = GRADE.replace(/&/g, '&amp;');
    var EXPLICA = '/extra/sublocacao/210';
    var RE = /subloca[c\u00e7][a\u00e3]o/i;
    var NA_GRADE = (/^\/flats\/locacao\//.test(path) && /[?&]sublocacao=1(&|$)/.test(location.search)) || path === '/flats/sublocacao';
    var HOME = path === '/' || path === '/index.php' || path === '/index.html';
    function ready(fn) { if (D.readyState !== 'loading') fn(); else D.addEventListener('DOMContentLoaded', fn); }
    function norm(s) { return String(s || '').replace(/\s+/g, ' ').replace(/^\s+|\s+$/g, ''); }

    if (NA_GRADE) D.documentElement.className += ' gi-subg';

    function css() {
      if (D.getElementById('gi-sub-css')) return;
      var s = D.createElement('style');
      s.id = 'gi-sub-css';
      s.textContent =
        '@keyframes gi-sub-pulse{25%{transform:scale(1.1)}75%{transform:scale(.8)}}' +
        '#main-header-2 .navbar-nav .nav-item a.nav-link.gi-sub-nav,#main-header-2 .navbar-nav .nav-item a.nav-link.gi-sub-nav:hover,html body .navbar-nav .nav-item a.nav-link.gi-sub-nav{display:inline-block;padding:8px 14px!important;margin:12px 6px!important;line-height:19px!important;border-radius:5px;background:#1565c0;box-shadow:0 2px 0 #0d3f80;color:#fff!important;animation:gi-sub-pulse 1s linear infinite}' +
        'a.gi-sub-btn{display:inline-block;max-width:100%;box-sizing:border-box;padding:13px 24px;border-radius:6px;background:linear-gradient(#e10000,#b00000);box-shadow:0 3px 0 #800000,0 8px 20px rgba(201,0,0,.28);color:#fff!important;font:800 14px/1.25 Roboto,Arial,sans-serif;letter-spacing:.06em;text-transform:uppercase;text-decoration:none!important;text-align:center;animation:gi-sub-pulse 1s linear infinite}' +
        '.gi-sub-btnbox{margin:22px 0;text-align:center}' +
        '.gi-dg .gi-sub{order:2}.gi-dg .gi-cta2{order:3}' +
        '.gi-dc.gi-sub{position:relative;overflow:hidden;justify-content:space-between;padding:0;background:radial-gradient(circle at 88% 8%,rgba(255,255,255,.26),transparent 42%),radial-gradient(circle at 8% 96%,rgba(43,139,227,.6),transparent 52%),linear-gradient(150deg,#082a63,#1565c0 60%,#2b8be3);border-color:#0d3f80;color:#fff}' +
        '.gi-dc.gi-sub:hover{color:#fff}' +
        '.gi-sub-bg{position:absolute;top:0;right:0;bottom:0;left:0;pointer-events:none;z-index:0}' +
        '.gi-sub-bg svg{position:absolute;width:40px;height:40px;fill:none;stroke:#fff;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round;opacity:.4}' +
        '.gi-sub-bg svg:nth-child(1){top:8px;left:10px;transform:rotate(-14deg)}.gi-sub-bg svg:nth-child(2){top:14px;right:12px;width:46px;height:46px;transform:rotate(12deg)}' +
        '.gi-sub-bg svg:nth-child(3){top:112px;left:6px;width:34px;height:34px;transform:rotate(10deg)}.gi-sub-bg svg:nth-child(4){top:120px;right:8px;width:36px;height:36px;transform:rotate(-10deg)}' +
        '.gi-sub-bg svg:nth-child(5){bottom:70px;left:14px;width:44px;height:44px;transform:rotate(-8deg)}.gi-sub-bg svg:nth-child(6){bottom:64px;right:16px;width:42px;height:42px;transform:rotate(14deg)}' +
        '.gi-sub-bg svg:nth-child(7){bottom:10px;left:42%;width:30px;height:30px}.gi-sub-bg svg:nth-child(8){top:64px;left:46%;width:26px;height:26px;opacity:.3}' +
        '.gi-dc.gi-sub .gi-sub-top,.gi-dc.gi-sub .gi-sub-body{position:relative;z-index:1}' +
        '.gi-sub-top{display:flex;flex-direction:column;align-items:center;gap:14px;padding:26px 18px 6px}' +
        '.gi-sub-top svg{box-sizing:border-box;width:84px;height:84px;padding:16px;border-radius:50%;background:rgba(255,255,255,.14);box-shadow:0 0 0 9px rgba(255,255,255,.07)}' +
        '.gi-sub-chips{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}' +
        '.gi-sub-chips b{display:inline-flex;align-items:center;gap:6px;height:40px;padding:0 14px;box-sizing:border-box;border-radius:20px;background:#fff;box-shadow:0 3px 10px rgba(0,0,0,.22);color:#003580;font-size:15px;font-weight:700;letter-spacing:normal}.gi-sub-chips b svg{display:block;box-sizing:content-box;padding:0;border-radius:0;background:none;box-shadow:none}.gi-sub-chips b img{display:block;border-radius:5px}.gi-sub-mais{font-size:13px;color:#cfe5ff}' +
        '.gi-sub-body{display:flex;flex-direction:column;align-items:center;gap:8px;padding:12px 20px 26px;text-align:center}' +
        '.gi-sub-k{font-size:11px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;color:#bfdcff}' +
        '.gi-dc.gi-sub,.gi-dc.gi-sub *{font-family:Roboto,Arial,sans-serif}.gi-sub-body strong{font-size:21px;font-weight:700;line-height:1.2;letter-spacing:normal}' +
        '.gi-sub-tx{font-size:16px;line-height:1.4;font-weight:400;color:#e6f1ff}' +
        '.gi-sub-body i{margin-top:8px;padding:14px 24px;border-radius:10px;background:linear-gradient(#e10000,#b00000);font-size:14px;font-style:normal;font-weight:800;letter-spacing:.06em;box-shadow:0 8px 22px rgba(201,0,0,.4);animation:gi-sub-pulse 1s linear infinite}' +
        '@keyframes gi-sub-shine{0%,55%{left:-60%}100%{left:140%}}' +
        '.gi-dc.gi-sub{border:2px solid #d4af37;box-shadow:0 14px 34px rgba(8,42,99,.45);transition:transform .25s,box-shadow .25s;background:radial-gradient(circle at 88% 6%,rgba(255,255,255,.3),transparent 40%),radial-gradient(circle at 6% 98%,rgba(43,139,227,.7),transparent 50%),linear-gradient(155deg,#061a45,#0f4fb3 58%,#2b8be3)}' +
        '.gi-dc.gi-sub:hover{transform:translateY(-4px);box-shadow:0 20px 44px rgba(8,42,99,.55)}' +
        '.gi-dc.gi-sub:after{content:"";position:absolute;top:0;left:-60%;width:36%;height:100%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.24),transparent);transform:skewX(-18deg);animation:gi-sub-shine 4.5s ease-in-out infinite;pointer-events:none;z-index:2}' +
        '.gi-sub-chips b{height:44px;padding:0 16px;transition:transform .2s}.gi-sub-chips b:hover{transform:translateY(-2px)}' +
        '.gi-sub-k{display:inline-block;padding:5px 13px;border-radius:14px;background:rgba(212,175,55,.2);border:1px solid rgba(212,175,55,.75);color:#ffe9a8;font-size:11px;letter-spacing:.08em}' +
        '.gi-sub-body{gap:10px}' +
        '.gi-sub-body strong{font-size:36px;font-weight:900;letter-spacing:.02em;line-height:1.05;text-shadow:0 3px 14px rgba(0,0,0,.35)}' +
        '.gi-sub-body strong:after{content:"";display:block;width:60px;height:4px;margin:9px auto 0;border-radius:2px;background:linear-gradient(90deg,#d4af37,#f6e08a)}' +
        '.gi-sub-body i:after{content:" \\2192"}' +
        '@media (prefers-reduced-motion:reduce){.gi-dc.gi-sub:after{animation:none}}' +
        'html.gi-subg .properties-list-rightside .col-lg-8>.option-bar,html.gi-subg .properties-list-rightside .col-lg-8>.subtitle,html.gi-subg .properties-list-rightside .col-lg-8>.pagination-box{display:none!important}' +
        'html.gi-subg .properties-list-rightside .col-lg-8>.row>div{display:none}' +
        'html.gi-subg .properties-list-rightside .col-lg-8>.row>div.gi-sub-ok{display:block}' +
        '.gi-subh,.gi-subh *{font-family:Roboto,Arial,sans-serif!important;letter-spacing:normal!important;text-transform:none!important}.gi-subh{margin:0 0 22px;padding:20px 22px;border-left:4px solid #1565c0;background:#eef4fc;color:#535353}' +
        '.gi-subh h2{margin:0 0 10px;font-size:22px;line-height:1.25;font-weight:500;color:#37404d}' +
        '.gi-subh p{margin:0 0 10px;font-size:15px;line-height:26px;font-weight:400;color:#535353;text-align:justify;text-indent:27px}' +
        '.gi-sub-st{margin:0 0 12px;font-size:15px;line-height:26px;font-weight:500;color:#37404d;text-align:justify;text-indent:27px}' +
        '.gi-sub-ln a{display:inline-block;margin:0 16px 4px 0;font-size:15px;font-weight:500;color:#1565c0;text-decoration:underline}' +
        '.gi-sub-vz{margin:0 0 22px;text-align:center}' +
        '@media (max-width:575px){.gi-sub-body strong{font-size:23px}a.gi-sub-btn{display:block}}' +
        '@media (prefers-reduced-motion:reduce){html body .navbar-nav .nav-item a.nav-link.gi-sub-nav,a.gi-sub-btn,.gi-sub-body i{animation:none!important}}';
      D.head.appendChild(s);
    }

    /* menu superior: SUBLOCACAO entre "Buscar Imovel" e "Cadastre seu Imovel" */
    function menu() {
      var ul = D.querySelector('ul.navbar-nav');
      if (!ul) return false;
      if (ul.querySelector('.gi-sub-nav')) return true;
      var alvo = [].slice.call(ul.children).filter(function (x) { return /cadastre/i.test(x.textContent); })[0];
      if (!alvo) return false;
      css();
      var li = D.createElement('li');
      li.className = 'nav-item';
      li.innerHTML = '<a class="nav-link gi-sub-nav" href="' + GRADE_H + '">Subloca\u00e7\u00e3o</a>';
      ul.insertBefore(li, alvo);
      return true;
    }

    /* vitrine da home: banner no meio, "Veja todos os imoveis" vai para a direita */
    function banner() { var LG = {a: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 3490 1080" style="width:71px;height:22px" aria-hidden="true"><path fill="#FF385C" d="M1495 457q-57-67-145-67c-116 0-204 92-204 216s88 216 204 216q88 0 145-67l6 55h89V402h-89zm-126 280c-74 0-127-54-127-131 0-78 53-131 127-131s126 54 126 131-51 131-126 131m287 73h94V402h-94zM949 667Q838 426 713 185c-14-30-42-87-67-117a185 185 0 0 0-286 0c-25 30-53 87-68 117Q169 426 57 667l-41 93Q1 802 1 847c0 129 100 232 234 232 111 0 199-71 268-145 69 74 157 145 267 145a231 231 0 0 0 219-319c-8-22-31-72-40-93M503 810c-55-72-107-160-107-232s51-108 107-108 108 38 108 108c0 69-53 160-108 232m267 189c-82 0-152-57-214-126 64-80 135-194 135-295 0-119-93-188-188-188s-187 69-187 188c0 101 70 214 134 295-62 69-133 126-215 126-88 0-154-68-154-152q0-30 10-59l39-87q111-240 234-480c15-30 40-79 59-102q31-38 80-38t80 38c19 23 44 72 59 102a12340 12340 0 0 1 273 567q11 30 11 59c0 84-67 152-156 152m2516-609q-90 1-146 67V227h-94v583h88l7-55q55 67 145 67c116 0 203-92 203-216s-87-216-203-216m-20 347c-74 0-126-54-126-131s52-131 126-131c75 0 127 53 127 131 0 77-53 131-127 131m-439-347c-61 0-103 28-128 67l-6-55h-89v408h95V574c0-58 42-99 102-99 56 0 88 38 88 104v231h94V567c0-109-60-177-156-177m-915 70-6-58h-89v408h94V604c0-71 44-117 116-117q24-1 44 5v-90q-18-7-43-7c-49 0-91 26-116 65m442-70q-90 0-146 67V227h-94v583h89l6-55q55 67 145 67c116 0 203-92 203-216s-87-216-203-216m-20 347c-74 0-126-54-126-131s52-131 126-131c75 0 128 53 128 131 0 77-54 131-128 131m-631-510a61 61 0 1 0 0 122 61 61 0 0 0 0-122"/></svg>', b: '<img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABgBAMAAAAQtmoLAAAAMFBMVEUAOpT7/P0AAAATSZwANZaXr9QAOZO1xuBghb1LdLN1lMUAM38AOpUAVaoAenoAAP/u4EC0AAAAEHRSTlP+/wD/H/9u/////wSdAwIB0z+/8AAAAqxJREFUeNrtmE1IVFEUx3/eO75xwKLXIigckodEIMpEhbTJQcxFi7BVi1SGcFNIRLVoFS6DNhOuAyOioBAxWuQipnBjGjwMQkLiVSp9EBloozPN2GJ0Pmp8755FLaKzum/m/Pife8859973tGPb9p5tt3c+x9+m33Br0rbtGgfql5vGCbb+J6k41DgwOn/cwJ/YockVwHGamzC0jhnH0TYPFlxDYOFpFpyWfRjbmTEHZyZhDlgtDq1NCKzjnco1SIBnLmMJCWA1I4oIOpSSAY3EZUBIKACkZO6WVMHiH7CaykcdAyDnGgKH5zb7t7XXBIjUlY13VVepyMP+snH6E8FAY/lD+lJgSHp75X973SCFXywuVYgsChXSsWoN8Xs93vCIDgBwIWESUvso0PYaYH3JJCQPYDIBoKuEVP6bChcB1paA8LL5pLesvq2AkBRACiiAjADICBViSYBec+DlIMAOo+L7CnDAKw4Dl+8aqOg5gDppebePyoDQZ2HirkszraXA+eSf7+lBM4XO2u77DcMA6otxT+sTKcD6aNTTMSD3GCCTNOrpDwDZsy7ArAGwSmkXeJ82XyVX2tPWFqey/yawLgAy0pBiVc5YXyBRkjkyZAJ4xVHb7NXdwXmofQWQX4XIN/hxJRWgoAsnSnLzLB7yKb5OQI2XztGTlWXo10CFDrIrj2DfxH2v0tnK/84pKw3lArlEZS36AFa0JBMyUSi0EJcB8gblfXFjz8jGgahPpgvux1bvbo7fdi4O3Kt+IztYHL3gv/1dE76h1ItvM9rzRP55qUJYLcqAUyovAzw9HHYlixTSM1nJrPNTSs9LIjqK/BVf+hFB29mRtOm0rbWHKDg9YSrQcwcUrIx0mflPTHUX9qWeOSNiou/Rxka2HJnrmg5yn+7vuxkHfgLroaYhftuQtAAAAABJRU5ErkJggg==" width="24" height="24" alt="">', v: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 275 92" style="width:66px;height:22px" aria-hidden="true"><path fill="#0F51EC" d="M25 27.2a29 29 0 0 1-.7-14.7H20q0 6 2 14.7l12.5 58.5 2-4.3zm8.3-14.7h-5c-1.4 3.2-1.7 7-.2 14.7l10.4 49.9 2-4.3-9.3-45.6c-1.3-7-1-12 2-14.7m-27.6 0H0c4.9 2 8 6.6 9.7 14.7L23 90h3.1L12.7 27c-1.3-6.2-3.5-13-7-14.6m10.2 0h-5.1a40 40 0 0 1 5 14.7L29.2 90h3.1L18.8 27.2c-1.5-6.7-2.5-12-2.9-14.7m30 0h-7.3c-2.2 1.1-6.2 4.5-4.2 14.7l8.2 41.3 2-4.4-7.1-36.9c-1.4-8.8.5-13 8.5-14.7m15 6.3a9 9 0 0 0-2.4-6.3h-6.1q4.4 1.7 5.8 6.2c1.2 4.3.5 11-2 21.2l.2.2A76 76 0 0 0 61 18.8m8.7-6.3h-6.3q.3 3-.2 6.5a122 122 0 0 1-6.5 21.2l.2.2q7.3-17.6 9.6-22.3.8-2 3.2-5.6m5.6 0q-4 2.4-7.3 7.3c-3.1 4.5-6.4 11-11 20.8l.3.2c5-9.5 8.8-15.7 13-20.1q5.7-6 13.8-8.2zM119 39.8c-.2-4.3-2.6-6.3-5.8-6.3C108 33.5 103 38 99 46.2l-.3 1.6c3.8-7.7 8.2-12.2 12.9-12.2 2.6 0 4.7 1.9 4.9 5.4.4 7.8-7 16.2-13.6 18.6l.1.2c8-2 16.7-11 16.2-20m-5.4 2.5q-.4-4.5-4.2-4.6c-3.8 0-7.8 4.3-11.4 12.1l-.4 2.1c3.2-7.6 7-12 10-12q3 .1 3.2 3.6c.3 5.4-4.5 13.2-8.5 15.8l.2.1c5.4-2.5 11.4-10.6 11-17.1m11-4.9c-.3-5.6-3.6-8.2-7.6-8.2-7.3 0-13.6 5.8-17.4 13.6l-.4 1.7c3.8-7.7 9.7-13 16-13 3.5 0 6.4 2.2 6.6 7.2.6 10.4-9 19.2-18.7 21.4l.2.1c11.3-1.7 21.8-11.3 21.2-22.8M108 44.7q0-2.5-2.4-2.7c-2.3 0-5.4 4.6-8.4 11.6l-.3 1.2c1.8-3.6 4.9-10.2 7-10.6q1.5 0 1.7 1.8c.3 3-1.5 9-3.7 12.9l.2.1a24 24 0 0 0 5.9-14.3M87.6 29.2c-15.6 0-23.5 10.4-26 22.2 2.9-11 10.3-21 24.3-21 6.8 0 10.5 4.2 10.8 9.8.3 7.2-2 12.8-4.5 19.3L80.7 90H84l11.4-30.2c2.6-6.3 5-13.8 4.3-19.7-.4-6.1-4.4-11-12-11m6.2 11.3c-.2-5-3.6-9-9.7-9-12.4 0-19.5 9.4-22.2 20h.2c2.7-9.8 9-18.7 20.2-18.7 5.3 0 8.3 3.3 8.5 7.8.3 6-2.5 12.6-4.7 18.6L74.2 90h3.2L89 59.5s5-12 4.7-19m-5.6.2c-.3-3.9-2.8-6.8-7.4-6.8-9.8 0-15.8 8.5-18.5 17.5h.2c2.8-8.3 8.3-16.3 16.5-16.3 3.9 0 6 2.4 6.2 5.9.3 4.7-3 12.4-5 17.8L67.8 90h3.3l12-31a50 50 0 0 0 5-18.3m-11 17.7c2-5.2 5.5-13 5.3-17.3-.2-2.8-2-4.8-5.100-4.8-6.8 0-12 7.4-14.6 15.1h.1c2.7-6.9 7.3-13.9 12.8-13.9q3.7.1 3.9 3.7c.2 3.8-3.6 12.4-5.4 17.2L61.6 90h3.2zm-.4-17q-.1-2.6-2.8-2.7c-4 0-8.2 6.2-10.8 12.7h.1C66 45.6 70 40 72.2 40q1.5 0 1.7 1.7A85 85 0 0 1 68 58.1L55.3 90h3.1l12.8-32c3.8-9.5 5.7-14 5.6-16.5m103 2.8q.3-5.3-3.8-6c-3.7-.4-8.4 2.4-11.8 6.8v.1c3-3.4 6.8-5.8 9.5-5.4q2.9.4 2.8 4.4c-1.1 12-15.7 39.5-29.3 45.4v.2c15.5-4.7 31.3-32.1 32.6-45.5m13.5.4c.7-7.5-2.6-11.3-7.8-12-7.5-1.1-16.6 3.5-22.2 11.6l.2.1c5-6.8 13.2-11.3 19.6-10.4 4.5.6 7.5 4 7 10.6-1.8 18.7-20.4 44.4-43.3 45.9v.2c25-.7 44.6-25.8 46.5-46m-6.7-.1c.5-5.6-2-8.5-5.8-9-5.7-.8-12.7 3-17 9.1v.1c4.2-5.3 10-8.5 14.6-8 3.2.5 5.2 3 4.8 7.6-1.5 15.3-16.9 41.5-36.2 45.7v.1c21-3 38-28.9 39.6-45.6m-43 42.5c.3-3.2 2.8-9 3.8-11.7l21.2-52.9 9-22.4-4 .8c-.3 1-6.7 18.1-8.2 21.8l-20.7 51.6a46 46 0 0 0-3.5 11.5c0 1.4 1.1 3.4 3 4v-.3q-.7-.5-.6-2.4m-5-2.7c.3-3.1 2.5-8.8 3.5-11.4l20.4-50.7c.6-1.6 7.7-19 6.9-20.5l-4.1.8c.1 3.3-2.700 11.3-6 19.5l-20 49.8c-1.2 2.8-3 7.9-3.3 11-.3 4.1 3.3 6.4 8 7.2l.1-.2c-3.3-.6-5.8-2.2-5.5-5.5m-10.3-5.9c.3-3.4 1.9-7.4 3-10.1L150 21.7c1.6-4.2 5.9-13.4 3.4-16.8l-4.1.9c2.9 4-.6 11.3-2.5 16L128.6 67a36 36 0 0 0-2.8 9.8c-.6 7.3 5.8 13.2 18 13.7v-.1c-10.2-.7-16-5.6-15.5-12m5.2 3c.3-3.5 2-8 3.2-10.9l19.7-48.7c1-2.8 6.2-14.7 5-18.5l-3.9.8c2.2 2.8-3 14.5-4.2 17.6L134 69.5a41 41 0 0 0-3 10.3c-.6 5.8 4.2 9.9 13 10.5v-.1c-4.4-.8-11-2.1-10.5-8.9m-10.3-6c.3-3.5 1.6-6.6 2.7-9.4l17.9-44.3c2-5.2 4.7-11.4 2-15.2l-3.8.8c2.7 3 1.6 6.8-1.4 14.4L123 65.1q-1.7 3.8-2.4 8.8C119.6 84.4 133 91 143.7 91v-.2c-13.7-.7-21.2-7.5-20.5-15.5m67-45.7c-9.4-1.3-20.8 4.3-27.3 14.1l.1.1c6.2-8.7 16.5-14 25-12.9 5.6.8 9.5 5.1 8.7 13.7a52 52 0 0 1-50 46.1l-.1.2c31 0 50.8-22.7 53.5-46.2 1-9-3.4-14.2-9.8-15.1m56 1c-10.5 2.2-24.6 33.8-25 51.7 0 3.5 1.5 6.5 5.6 7.3v.2c-6.2-.8-8.5-5.5-8.4-9.7.4-18.4 14.8-47.6 27.9-49.6zm.5-1.3c-27.2 1.8-45.3 16.8-45.6 38-.2 7.9 5.6 22.4 25.2 23.6v-.2c-16.2-.9-22.5-13.3-22.3-21.2.4-20.8 18.3-38 42.7-40zm-39.9 42.3c0 6.7 4.7 17.9 19.7 19v-.2c-13-1.3-16.8-10.6-16.7-16.6.4-19.8 16.5-41.7 36.7-44a44 44 0 0 0-39.7 41.8m5.8 4.2c-.1 5.5 3.7 13.4 14 14.4V90c-8-1-11.2-7-11.1-12 .4-19 15.5-45.5 30.9-47.8v-.1c-18 2-33.5 26.4-33.8 45.7m17.2 13.8c10.5-2.2 24.6-33.7 24.9-51.7 0-3.5-1.4-6.4-5.6-7.3l.1-.1a9 9 0 0 1 8.4 9.6c-.4 18.5-14.8 47.6-27.9 49.7zm-.6 1.3c27.3-1.8 45.4-16.7 45.7-38 .1-7.8-5.7-22.4-25.2-23.6l-.1.2c16.3 1 22.6 13.4 22.3 21.3-.4 20.8-18.2 37.9-42.600 40zm40-42.3c0-6.6-4.7-17.8-19.7-19v.2c13 1.3 16.7 10.6 16.7 16.6-.4 19.9-16.5 41.7-36.7 44v.1A44 44 0 0 0 269 48.7m-5.8-4.2c0-5.4-3.7-13.4-14-14.4l-.1.2c8 1 11.3 7.1 11.2 12-.4 19-15.5 45.6-30.9 47.8v.1c18-2 33.5-26.4 33.8-45.7"/></svg>'};
      if (!HOME) return true;
      var dg = D.querySelector('.gi-dg');
      if (!dg) return false;
      if (dg.querySelector('.gi-sk')) return false;
      if (dg.querySelector('.gi-sub')) return true;
      css();
      var a = D.createElement('a');
      a.className = 'gi-dc gi-sub';
      a.href = GRADE;
      a.setAttribute('aria-label', 'Flats que aceitam subloca\u00e7\u00e3o para Airbnb e Booking');
      a.innerHTML =
        '<span class="gi-sub-bg" aria-hidden="true"><svg viewBox="0 0 24 24"><circle cx="8" cy="15" r="4"/><path d="M11 12l8-8M16 7l2 2M14 9l2 2"/></svg><svg viewBox="0 0 24 24"><path d="M3 19V7M3 15h18v4M21 15v-2a3 3 0 0 0-3-3h-7v5"/><circle cx="7" cy="11.5" r="1.7"/></svg><svg viewBox="0 0 24 24"><rect x="4" y="8" width="16" height="12" rx="2"/><path d="M9 8V6a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M4 13h16"/></svg><svg viewBox="0 0 24 24"><rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M8 3v4M16 3v4"/></svg><svg viewBox="0 0 24 24"><path d="M12 21s7-6 7-11a7 7 0 0 0-14 0c0 5 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/></svg><svg viewBox="0 0 24 24"><path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/></svg><svg viewBox="0 0 24 24"><path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/></svg><svg viewBox="0 0 24 24"><path d="M4 11l8-6 8 6v8H4z"/><path d="M10 19v-5h4v5"/></svg></span>' +
        '<span class="gi-sub-top">' +
        '<svg viewBox="0 0 64 64" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 30 32 9l25 21"/><path d="M13 27v27h38V27"/><circle cx="26" cy="40" r="5"/><path d="M31 40h15M41 40v6M46 40v4"/></svg>' +
        '<span class="gi-sub-chips"><b role="img" aria-label="Airbnb">' + LG.a + '</b><b role="img" aria-label="Booking">' + LG.b + 'Booking</b><b role="img" aria-label="VRBO">' + LG.v + '</b></span><span class="gi-sub-mais">e outras plataformas de hospedagem</span></span>' +
        '<span class="gi-sub-body"><span class="gi-sub-k">Para quem aluga por temporada</span><strong>SUBLOCA\u00c7\u00c3O</strong>' +
        '<span class="gi-sub-tx">Flats cujos propriet\u00e1rios aceitam a subloca\u00e7\u00e3o, mediante cl\u00e1usula expressa no contrato.</span>' +
        '<i>VER FLATS</i></span>';
      var cta = dg.querySelector('.gi-cta2');
      dg.insertBefore(a, cta || null);
      return true;
    }

    /* pagina explicativa: botao vermelho pulsante que leva para a grade */
    function explica() {
      if (path !== EXPLICA) return;
      var box = D.querySelector('.about-info');
      if (!box || box.getAttribute('data-gi-subcta')) return;
      css();
      function mk() {
        var d = D.createElement('div');
        d.className = 'gi-sub-btnbox';
        d.innerHTML = '<a class="gi-sub-btn" href="' + GRADE_H + '">Ver os flats que aceitam subloca\u00e7\u00e3o</a>';
        return d;
      }
      box.appendChild(mk());
      box.setAttribute('data-gi-subcta', '1');
    }

    /* grade: a lista de flats para locacao, so com os que tem a caracteristica SUBLOCACAO */
    function aceita(html) {
      var d = new DOMParser().parseFromString(html, 'text/html');
      return [].slice.call(d.querySelectorAll('h2,h3,h4')).some(function (h) {
        if (!/^caracter[i\u00ed]sticas do im/i.test(norm(h.textContent))) return false;
        var b = h.parentElement;
        return !!b && RE.test(norm(b.textContent));
      });
    }
    function grade() {
      if (!NA_GRADE) return;
      if (!/[?&]porpag=/.test(location.search)) { location.replace(path === '/flats/sublocacao' ? path + '?porpag=100' : path + '?sublocacao=1&porpag=100'); return; }
    if (path === '/flats/sublocacao') { setTimeout(function () { try { history.replaceState(null, '', path); } catch (e) {} }, 1500); }
      var col = D.querySelector('.properties-list-rightside .col-lg-8');
      var row = col && col.querySelector(':scope > .row');
      if (!col || !row) return;
      css();
      D.title = 'Flats que aceitam subloca\u00e7\u00e3o | Guerra Incorp';
      var rb = D.querySelector('meta[name="robots"]');
      if (!rb) { rb = D.createElement('meta'); rb.name = 'robots'; D.head.appendChild(rb); }
      rb.setAttribute('content', 'noindex,follow');
      var h = D.createElement('div');
      h.className = 'gi-subh';
      h.innerHTML = '<h2>Flats que aceitam subloca\u00e7\u00e3o</h2>' +
        '<p>Im\u00f3veis cujos propriet\u00e1rios aceitam a subloca\u00e7\u00e3o, mediante cl\u00e1usula expressa no contrato de hospedagem.</p>' +
        '<div class="gi-sub-st" role="status" aria-live="polite">Procurando os flats que aceitam subloca\u00e7\u00e3o...</div>' +
        '<div class="gi-sub-ln"><a href="' + EXPLICA + '">Como funciona a subloca\u00e7\u00e3o</a><a href="/flats/locacao/sp/todas-as-cidades">Ver todos os flats para loca\u00e7\u00e3o</a></div>';
      col.insertBefore(h, col.firstChild);
      var st = h.querySelector('.gi-sub-st');

      var cards = [].slice.call(row.children).map(function (w) {
        var a = w.querySelector('a[href*="/imovel/"]');
        return a ? { w: w, u: a.getAttribute('href') } : null;
      }).filter(Boolean);
      /* a lista do Nido vem em paginas de 100: junta as paginas seguintes para conferir TODOS os flats do site */
      function paginas(fim) {
        var n = 2, doc = D, vistos = {};
        cards.forEach(function (c) { vistos[c.u] = 1; });
        (function passo() {
          var alvo = [].slice.call(doc.querySelectorAll('.pagination a')).filter(function (a) { return norm(a.textContent) === String(n); })[0];
          var href = alvo && alvo.getAttribute('href');
          if (!href || n > 40) { fim(); return; }
          fetch(href, { credentials: 'same-origin' }).then(function (r) { return r.ok ? r.text() : Promise.reject(); }).then(function (t) {
            doc = new DOMParser().parseFromString(t, 'text/html');
            var r2 = doc.querySelector('.properties-list-rightside .col-lg-8 > .row');
            [].slice.call(r2 ? r2.children : []).forEach(function (w) {
              var a = w.querySelector('a[href*="/imovel/"]');
              var u = a && a.getAttribute('href');
              if (!u || vistos[u]) return;
              vistos[u] = 1;
              var nw = D.importNode(w, true);
              row.appendChild(nw);
              cards.push({ w: nw, u: u });
            });
            n++;
            passo();
          }).catch(function () { fim(); });
        })();
      }
      paginas(function () {
      /* memoria do navegador: mostra na hora o que ja se sabe e confere de novo em segundo plano */
      var cache = {}, agora = Date.now();
      try { cache = (JSON.parse(localStorage.getItem('giSubV2') || '{}') || {}).m || {}; } catch (e) {}
      function salva() {
        var m = {};
        cards.forEach(function (c) { if (cache[c.u]) m[c.u] = cache[c.u]; });
        try { localStorage.setItem('giSubV2', JSON.stringify({ m: m })); } catch (e) {}
      }
      function marca(c, v) {
        var tem = c.w.className.indexOf('gi-sub-ok') > -1;
        if (v && !tem) c.w.className += ' gi-sub-ok';
        if (!v && tem) c.w.className = c.w.className.replace(/\s*gi-sub-ok/g, '');
      }
      function conta() { return cards.filter(function (c) { return c.w.className.indexOf('gi-sub-ok') > -1; }).length; }
      var feitos = 0, erros = 0, i = 0, total = cards.length, fila = [];
      cards.forEach(function (c) {
        var e = cache[c.u];
        if (e && e[1]) marca(c, true);
        if (e && agora - e[0] < 86400000) feitos++; else fila.push(c);
      });
      /* flats ja conhecidos como aceitando sublocacao sao conferidos primeiro (aparecem em segundos); a conferencia dos demais continua em seguida */
      var PRIO = ['GI5429', 'GI1567'];
      function prio(c) { var m = c.u.match(/GI\d+/); return m && PRIO.indexOf(m[0]) > -1 ? 1 : 0; }
      fila.sort(function (a, b) { return prio(b) - prio(a); });
      function texto() {
        var ok = conta();
        if (feitos < total) {
          st.textContent = (ok ? ok + (ok === 1 ? ' flat encontrado' : ' flats encontrados') + ' \u00b7 ' : '') + 'verificando ' + feitos + ' de ' + total + '...';
        } else if (ok) {
          st.textContent = ok === 1 ? '1 flat aceita subloca\u00e7\u00e3o' : ok + ' flats aceitam subloca\u00e7\u00e3o';
        } else {
          st.textContent = erros ? 'N\u00e3o foi poss\u00edvel verificar agora. Atualize a p\u00e1gina em instantes.' : 'No momento nenhum flat est\u00e1 liberado para subloca\u00e7\u00e3o. Fale com a Guerra Incorp para saber das novidades.';
          if (!erros && !D.querySelector('.gi-sub-vz')) {
            var v = D.createElement('div');
            v.className = 'gi-sub-vz';
            v.innerHTML = '<a class="gi-sub-btn" href="https://wa.me/5511974031721?text=Ol%C3%A1!%20Quero%20alugar%20um%20flat%20para%20subloca%C3%A7%C3%A3o." target="_blank" rel="noopener">Quero alugar</a>';
            row.parentNode.insertBefore(v, row);
          }
        }
      }
      function um() {
        if (i >= fila.length) return;
        var c = fila[i++];
        fetch(c.u, { credentials: 'same-origin' }).then(function (r) { return r.ok ? r.text() : Promise.reject(); }).then(function (t) {
          var a = aceita(t);
          cache[c.u] = [Date.now(), a ? 1 : 0];
          marca(c, a);
        }).catch(function () { erros++; }).then(function () { feitos++; texto(); if (feitos === total) salva(); um(); });
      }
      texto();
      if (feitos === total) { salva(); return; }
      for (var k = 0; k < 8; k++) um();
      });
    }

    function vigiar(fn) {
      if (fn()) return;
      var obs = new MutationObserver(function () { if (fn()) obs.disconnect(); });
      obs.observe(D.documentElement, { childList: true, subtree: true });
      setTimeout(function () { obs.disconnect(); }, 20000);
    }
    ready(function () { vigiar(menu); vigiar(banner); explica(); grade(); });
  })();

  /* ---------- SEO: dados que o Google le, sem mudar o visual ---------- */
  (function () {
    var O = 'https://www.guerraincorp.com.br', D = document;
    if (window.__giSeo) return;
    window.__giSeo = 1;
    function tx(e) { return e ? e.textContent.replace(/\s+/g, ' ').replace(/^\s+|\s+$/g, '') : ''; }
    function all(s) { return [].slice.call(D.querySelectorAll(s)); }
    function num(s) { return parseFloat(String(s).replace(/\./g, '').replace(',', '.')) || 0; }
    function rs(n) { return 'R$ ' + n.toLocaleString('pt-BR', { maximumFractionDigits: n % 1 ? 2 : 0, minimumFractionDigits: n % 1 ? 2 : 0 }); }
    function meta(attr, nome, val) {
      var m = D.querySelector('meta[' + attr + '="' + nome + '"]');
      if (!m) { m = D.createElement('meta'); m.setAttribute(attr, nome); D.head.appendChild(m); }
      m.setAttribute('content', val);
    }
    function canon(u) {
      var l = D.querySelector('link[rel="canonical"]');
      if (!l) { l = D.createElement('link'); l.rel = 'canonical'; D.head.appendChild(l); l.href = u; }
    }
    function ld(obj) {
      var s = D.createElement('script');
      s.type = 'application/ld+json';
      s.className = 'gi-ld';
      s.text = JSON.stringify(obj);
      D.head.appendChild(s);
    }
    function crumbs(l) {
      return { '@type': 'BreadcrumbList', itemListElement: l.map(function (c, i) {
        return { '@type': 'ListItem', position: i + 1, name: c[0], item: O + c[1] };
      }) };
    }
    function descrever(t, d) {
      if (t) { D.title = t; meta('property', 'og:title', t); meta('name', 'twitter:title', t); }
      if (d) { meta('name', 'description', d); meta('property', 'og:description', d); meta('name', 'twitter:description', d); }
    }

    function anuncio() {
      var ref = (/\/([A-Z]{2}\d+)\/?$/.exec(location.pathname) || [])[1];
      var mt = /^(.+?) em (.+?) \(([A-Z]{2})\)/.exec(D.title);
      if (!ref || !mt) return;
      var tipo = mt[1], bairro = mt[2], uf = mt[3];
      var loc = /-locacao-/.test(location.pathname);
      var cidade = /-sao-paulo-/.test(location.pathname) ? 'S\u00e3o Paulo' : '';
      var valor = 0, cond = 0, iptu = 0, area = 0, dorm = 0, suite = 0, vaga = 0;
      all('h1 span').some(function (s) { var m = /R\$\s*([\d.,]+)/.exec(s.textContent); if (m) valor = num(m[1]); return !!m; });
      all('li span').forEach(function (s) {
        var a = tx(s), m;
        if ((m = /^([\d.,]+) Condom/i.exec(a))) cond = cond || num(m[1]);
        else if ((m = /^([\d.,]+) IPTU/i.exec(a))) iptu = iptu || num(m[1]);
        else if ((m = /^([\d.,]+)\s*m\u00b2 \u00c1rea \u00datil/i.exec(a))) area = area || num(m[1]);
        else if ((m = /^(\d+) Dorm/i.exec(a))) dorm = dorm || +m[1];
        else if ((m = /^(\d+) Suite/i.exec(a))) suite = suite || +m[1];
        else if ((m = /^(\d+) Vaga/i.exec(a))) vaga = vaga || +m[1];
      });
      var onde = bairro + (cidade ? ', ' + cidade : '');
      var acao = loc ? 'para alugar' : '\u00e0 venda';
      var total = loc && valor && cond && iptu ? valor + cond + iptu : 0;
      var url = O + location.pathname.replace(/\/$/, '');
      var titulo = tipo + ' ' + acao + ' em ' + onde + (area ? ' - ' + area + ' m\u00b2' : '') + ' | Ref. ' + ref + ' | Guerra Incorp';
      var carac = [];
      if (area) carac.push(area + ' m\u00b2');
      if (dorm) carac.push(dorm + (dorm > 1 ? ' dormit\u00f3rios' : ' dormit\u00f3rio'));
      if (vaga) carac.push(vaga + (vaga > 1 ? ' vagas' : ' vaga'));
      var desc = tipo + ' ' + acao + ' em ' + onde + (carac.length ? ': ' + carac.join(', ') : '') + '.';
      if (valor) desc += loc ? ' Aluguel ' + rs(valor) : ' Valor ' + rs(valor);
      if (total) desc += ', pacote mensal ' + rs(total) + ' com condom\u00ednio e IPTU';
      desc += (valor ? '.' : '') + ' Ref. ' + ref + '.';
      var nome = titulo.replace(/ \| Ref.*$/, '');
      descrever(titulo, desc);
      canon(url);

      var fotos = [], n = 0;
      all('img').forEach(function (i) {
        var src = i.getAttribute('src') || '';
        if (src.indexOf('/' + ref + '/') < 0) return;
        var abs = i.src;
        if (fotos.indexOf(abs) < 0) fotos.push(abs);
        n = fotos.indexOf(abs) + 1;
        i.alt = tipo + ' ' + acao + ' em ' + bairro + (area ? ', ' + area + ' m\u00b2' : '') + ' - foto ' + n + ' (Ref. ' + ref + ')';
      });

      var com = [], visto = {};
      all('.list-det').forEach(function (e) {
        var v = tx(e);
        if (v && !visto[v]) { visto[v] = 1; com.push({ '@type': 'LocationFeatureSpecification', name: v, value: true }); }
      });
      var ap = { '@type': /casa/i.test(tipo) ? 'House' : 'Apartment', name: nome,
        address: { '@type': 'PostalAddress', addressLocality: cidade || bairro, addressRegion: uf, addressCountry: 'BR' },
        containedInPlace: { '@type': 'Place', name: bairro } };
      if (area) ap.floorSize = { '@type': 'QuantitativeValue', value: area, unitCode: 'MTK' };
      if (dorm) ap.numberOfBedrooms = dorm;
      if (suite) ap.numberOfBathroomsTotal = suite;
      if (com.length) ap.amenityFeature = com;
      var pag = { '@type': 'RealEstateListing', url: url, name: nome, description: desc, inLanguage: 'pt-BR', about: ap,
        provider: { '@type': 'RealEstateAgent', '@id': O + '/#org', name: 'Guerra Incorp', url: O + '/', telephone: '+55 11 97403-1721' } };
      if (fotos.length) pag.image = fotos;
      if (valor) {
        var preco = total || valor;
        pag.offers = { '@type': 'Offer', price: preco, priceCurrency: 'BRL', availability: 'https://schema.org/InStock', url: url,
          businessFunction: 'http://purl.org/goodrelations/v1#' + (loc ? 'LeaseOut' : 'Sell') };
        if (loc) pag.offers.priceSpecification = { '@type': 'UnitPriceSpecification', price: preco, priceCurrency: 'BRL', unitCode: 'MON' };
      }
      var velho = D.getElementById('gi-ld');
      if (velho) velho.parentNode.removeChild(velho);
      ld({ '@context': 'https://schema.org', '@graph': [pag, crumbs([
        ['In\u00edcio', '/'],
        [loc ? 'Flats para alugar em S\u00e3o Paulo' : 'Im\u00f3veis \u00e0 venda', loc ? '/flats/locacao/sp/sao-paulo' : '/imoveis'],
        [tipo + ' em ' + bairro + ' - ' + ref, location.pathname]
      ])] });
    }

    function lista() {
      var itens = [], visto = {};
      all('.property-box-7 a[href*="/imovel/"]').forEach(function (a) {
        var u = a.href.split('?')[0];
        if (!visto[u]) { visto[u] = 1; itens.push({ '@type': 'ListItem', position: itens.length + 1, url: u }); }
      });
      var h = D.title.replace(/\s*\|\s*Guerra Incorp.*$/i, '');
      if (itens.length) ld({ '@context': 'https://schema.org', '@type': 'ItemList', name: h, numberOfItems: itens.length, itemListElement: itens });
    }

    function rodar() {
      try {
        var q = location.pathname;
        if (/^\/imovel\//.test(q)) anuncio();
        else if (/^\/(flats|imoveis|apartamentos)(\/|$)/.test(q)) lista();
      } catch (e) { if (window.console) console.warn('gi-seo', e); }
    }
    /* roda depois do script do extra_body, que reescreve titulo e descricao no load */
    function depois() { setTimeout(rodar, 400); }
    if (D.readyState === 'complete') depois();
    else window.addEventListener('load', depois);
  })();


  /* ---------- cards de locacao: o valor mostrado e o PACOTE MENSAL (aluguel + condominio + IPTU) ----------
     O card so traz o aluguel; condominio e IPTU vem da pagina do anuncio (lida so quando o card chega perto da tela,
     com cache de 2 horas). Se faltar condominio ou IPTU no Nido, o card mantem o valor que o Nido enviou. */
  (function () {
    if (window.__giPk) return;
    window.__giPk = 1;
    var D = document, CH = 'giPk1', TTL = 2 * 60 * 60 * 1000, fila = [], ativos = 0, io = null, deb = 0;
    var st = D.createElement('style');
    st.appendChild(D.createTextNode(
      '.gi-pk-wait{visibility:hidden}' +
      '.gi-pkc{display:block;font-size:11px;line-height:1.25;font-weight:500;letter-spacing:.08em;text-transform:uppercase}' +
      '@keyframes giPkPulso{25%{transform:scale(1.1)}75%{transform:scale(.8)}}' +
      '[data-gi-pacote="1"]{display:inline-block;box-sizing:border-box;padding:6px 14px 7px;border-radius:5px;background:#c00000;box-shadow:0 3px 0 #800000;color:#fff !important;font-size:17px;font-weight:700;line-height:1.2;text-align:center;animation:giPkPulso 1s linear infinite}' +
      '.price-box [data-gi-pacote="1"]{transform-origin:right bottom}' +
      '@media(prefers-reduced-motion:reduce){[data-gi-pacote="1"]{animation:none}}'));
    (D.head || D.documentElement).appendChild(st);
    function nu(s) { return parseFloat(String(s).replace(/\./g, '').replace(',', '.')) || 0; }
    function br(n) { return n.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }); }
    function lerCache() { try { return JSON.parse(localStorage.getItem(CH) || '{}') || {}; } catch (e) { return {}; } }
    function gravaCache(ref, cd, ip) {
      try { var c = lerCache(); c[ref] = [cd, ip, +new Date()]; localStorage.setItem(CH, JSON.stringify(c)); } catch (e) { }
    }
    function acha(t) {
      var c = />\s*([\d.,]+)\s*Condom/i.exec(t), i = />\s*([\d.,]+)\s*IPTU/i.exec(t);
      return c && i ? { cd: nu(c[1]), ip: nu(i[1]) } : null;
    }
    function ler(url) {
      return new Promise(function (ok) {
        var ctl = window.AbortController ? new AbortController() : null;
        fetch(url, ctl ? { signal: ctl.signal } : {}).then(function (r) {
          if (!r.ok) return ok(null);
          if (!r.body || !r.body.getReader || !window.TextDecoder) return r.text().then(function (t) { ok(acha(t)); }, function () { ok(null); });
          var rd = r.body.getReader(), dec = new TextDecoder('utf-8'), buf = '';
          (function pump() {
            rd.read().then(function (x) {
              if (x.done) return ok(acha(buf));
              buf += dec.decode(x.value, { stream: true });
              var res = acha(buf);
              if (res) { if (ctl) ctl.abort(); return ok(res); }
              pump();
            }, function () { ok(null); });
          })();
        }, function () { ok(null); });
      });
    }
    function mostra(it, cd, ip) {
      if (it.feito) return;
      it.feito = 1;
      if (cd > 0 && ip > 0 && it.lo > 0) {
        it.pr.innerHTML = '<small class="gi-pkc">Pacote mensal</small>R$ ' + br(it.lo + cd + ip);
        it.pr.setAttribute('data-gi-pacote', '1');
        if (it.pr.parentNode) it.pr.parentNode.title = 'Pacote mensal: aluguel + condom\u00ednio + IPTU';
      }
      it.pr.className = it.pr.className.replace(/\s*gi-pk-wait/g, '');
    }
    function roda(it, fim) {
      var c = lerCache()[it.ref];
      if (c && +new Date() - c[2] < TTL) { mostra(it, c[0], c[1]); return fim(); }
      var cedo = setTimeout(function () { if (!it.feito) it.pr.className = it.pr.className.replace(/\s*gi-pk-wait/g, ''); }, 7000);
      ler(it.url).then(function (r) {
        clearTimeout(cedo);
        if (r) { gravaCache(it.ref, r.cd, r.ip); mostra(it, r.cd, r.ip); }
        else { it.pr.className = it.pr.className.replace(/\s*gi-pk-wait/g, ''); }
        fim();
      });
    }
    function proximo() {
      while (ativos < 3 && fila.length) {
        ativos++;
        roda(fila.shift(), function () { ativos--; proximo(); });
      }
    }
    function enfileira(it) { fila.push(it); proximo(); }
    function item(card, linkSel, prSel, tagSel) {
      if (card.getAttribute('data-gi-pk')) return;
      var tg = card.querySelector(tagSel), pr = card.querySelector(prSel);
      var a = linkSel ? card.querySelector(linkSel) : card;
      if (!tg || !pr || !a || !/Loca/i.test(tg.textContent)) return;
      var m = /R\$\s*([\d.,]+)/.exec(pr.textContent), rf = /\/(GI\d+)\/?$/.exec((a.getAttribute('href') || '').split('?')[0]);
      card.setAttribute('data-gi-pk', '1');
      if (!m || !rf) return;
      var it = { pr: pr, lo: nu(m[1]), ref: rf[1], url: a.href.split('?')[0], feito: 0 };
      pr.className += ' gi-pk-wait';
      if (io) { card.__giIt = it; io.observe(card); } else enfileira(it);
    }
    function varre() {
      try {
        [].slice.call(D.querySelectorAll('.property-box-7')).forEach(function (c) { item(c, 'a[href*="/imovel/"]', '.price-box span', '.tag-2'); });
        [].slice.call(D.querySelectorAll('a.gi-dc')).forEach(function (c) { item(c, null, '.gi-pr', '.gi-tg'); });
        [].slice.call(D.querySelectorAll('.property-box')).forEach(function (c) { item(c, 'a[href*="/imovel/"]', '.plan-price', '.tag-for'); });
      } catch (e) {
        [].slice.call(D.querySelectorAll('.gi-pk-wait')).forEach(function (x) { x.className = x.className.replace(/\s*gi-pk-wait/g, ''); });
        if (window.console) console.warn('gi-pacote', e);
      }
    }
    if (window.IntersectionObserver) {
      io = new IntersectionObserver(function (es) {
        es.forEach(function (e) {
          if (!e.isIntersecting || !e.target.__giIt) return;
          var it = e.target.__giIt;
          e.target.__giIt = null;
          io.unobserve(e.target);
          enfileira(it);
        });
      }, { rootMargin: '700px 0px' });
    }
    function agenda() { clearTimeout(deb); deb = setTimeout(varre, 150); }
    function iniciar() {
      varre();
      if (window.MutationObserver && D.body) new MutationObserver(agenda).observe(D.body, { childList: true, subtree: true });
    }
    if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', iniciar);
    else iniciar();
  })();


  /* fonte unica do site: Roboto (a mesma da Flat & Flats); icones (i, .fa, flaticon) ficam de fora */
  (function () {
    var hd = document.head || document.documentElement, l = document.createElement('link'), s = document.createElement('style');
    l.rel = 'stylesheet';
    l.href = 'https://fonts.googleapis.com/css2?family=Roboto:wght@300;400;500;700;900&display=swap';
    hd.appendChild(l);
    s.id = 'gi-roboto';
    s.appendChild(document.createTextNode(
      'html body :not(i):not(.fa):not([class*="flaticon"]):not([class*="fa-"]),' +
      'html body #main-header-2 .nav-link,html body #BuscaRapida input:not([type="hidden"]),html body #BuscaRapida button{font-family:Roboto,Arial,sans-serif !important}'));
    hd.appendChild(s);
  })();

  /* Pr\u00e9dios (empreendimentos) cadastrados no Nido, para a busca por nome do flat.
     NOMES = 100% dos empreendimentos do Nido. REFS = c\u00f3digos (REF) dos flats de cada pr\u00e9dio que j\u00e1 existem no Nido.
     Ao criar empreendimento ou flat no Nido, atualizar estas duas listas. A contagem de flats dispon\u00edveis \u00e9 feita ao vivo,
     cruzando os REFs com os an\u00fancios publicados no site. */
  var NOMES = [
    "Adagio Moema|Add Nova Berrini|Add Vila Mariana|Address Cidade Jardim|Affinity Vila Ol\u00edmpia|Alle Studios|Alpha Stay|Am Pm Pauliceia",
    "Ambassador|American Loft|Ap Moema Carin\u00e1s|Atmosfera Vila Ol\u00edmpia|Augusta Flat|Baden Baden|Be Design Vila Ol\u00edmpia|Be Paulista",
    "Be Urban Brooklin|Beag\u00e1 Convention Expominas By Mhb|Blair House|Blue Loft|Blue Tree Caxias do Sul|Blue Tree Faria Lima|Blue Tree Porto Alegre|Blue Tree Premium Paulista",
    "Blue Tree Santo Andr\u00e9|Blue Tree Towers An\u00e1lia Franco|Blue Tree Verbo Divino|Botafogo Privilege Suites|Boulevard Paris|Bourbon Hotel Belo Horizonte|Brasilia Small Town|Bristol Brasil 500",
    "Bristol Curitiba Metropolitan|Bristol Guarulhos|Bristol Imperatriz|Bristol Jangada Fortaleza|Brookfield Home Design|Cab 682|Cadoro S\u00e3o Paulo|Central Park",
    "Champs Elys\u00e9es|Charlie Faria Lima|Chicago Tower|Choice Panamby|Ciragan|Clarion Faria Lima|Code Aclima\u00e7\u00e3o|Columbia",
    "Comfort Franca|Comfort Hotel Guarulhos Aeroporto|Comfort Ibirapuera|Comfort Londrina|Comfort Suites Flamboyant|Comfort Taguatinga|Conde Luciano|Contempor\u00e2neo",
    "Cosmopolitan High Garden|Crillon|Cullinan Hplus Premium|Cyrela By Pininfarina|Cyrela For You Vila Mariana|Diogo Home|Dise\u00f1o Pinheiros|Do It Frei Caneca",
    "Do It Vila Ol\u00edmpia|Dsg Itaim|Duo Lifestyle By Helbor|Duplex Life Itaim|Duplex Life Moema|Edif\u00edcio Decor Para\u00edso|Eko Residence Hotel|Eldorado I",
    "Espa\u00e7o Alpha|Estanconfor Moema|Estanconfor Villa Ol\u00edmpia|Estanconfor Villa Paulista|Estanplaza Berrini|Estanplaza Funchal|Estanplaza Ibirapuera|Estanplaza International",
    "Estanplaza Jardins|Estanplaza Na\u00e7\u00f5es Unidas|Esuites Belo Horizonte Minascasa|Esuites Bh Toscanini|Expert Home Service|Fifth Avenue|Fl Residence|Flat Jangada",
    "Fortune|Four Seasons (Dona Leon\u00eddia)|Free Flex|Galeria 90|Garden Special|Geo Berrini|George V Itaim|George V Maria Lisboa",
    "George V Pinheiros|Go Inn Santo Andr\u00e9|Golden Tower|Golden Tulip Goi\u00e2nia Address|Gran Estanconfor Itaim|Gran Estanconfor Veranda Berrini|Gran Estanplaza Berrini|Grand Mercure Itaim",
    "Grand Plaza|Grand Vitrali|Green Place Flat|Griffes Morumbi|Guar\u00e1 Inn|Hampton Park|Hege Jardins|Helbor Nun Vila Nova Concei\u00e7\u00e3o",
    "Heritage Residence|Higien\u00f3polis Classic|Hilton Garden Inn Belo Horizonte|Hilton Garden Inn Itaja\u00ed|Hilton S\u00e3o Paulo Itaim|Hit Itaim|Holiday Inn Anhembi|Holiday Inn Belo Horizonte Savassi",
    "Holiday Inn Manaus|Home Boutique|Horizonte Jk|Hotel 10 S\u00e3o Leopoldo|Hotel Samba Itabora\u00ed|Housi Paulista|Ibirapuera Loft|Ibis Americana",
    "Ibis Belo Horizonte Liberdade|Ibis Betim|Ibis Bh Afonso Pena Savassi|Ibis Blumenau|Ibis Botucatu|Ibis Budget Afonso Pena|Ibis Budget Belo Horizonte|Ibis Budget Blumenau",
    "Ibis Budget Campinas|Ibis Budget Curitiba Aeroporto|Ibis Budget Curitiba Centro|Ibis Budget Farroupilha|Ibis Budget Foz do Iguacu|Ibis Budget Guarulhos|Ibis Budget Jardins|Ibis Budget Jundia\u00ed",
    "Ibis Budget Manaus|Ibis Budget Morumbi|Ibis Budget Osasco|Ibis Budget Paulista|Ibis Budget Recife Jaboat\u00e3o|Ibis Budget Ribeir\u00e3o Preto|Ibis Budget Rio de Janeiro Centro|Ibis Budget S\u00e3o Jo\u00e3o",
    "Ibis Budget S\u00e3o Jos\u00e9 do Rio Preto|Ibis Budget Savassi|Ibis Budget Sorocaba|Ibis Budget Tambor\u00e9|Ibis Budget Vit\u00f3ria|Ibis Canoas Shopping|Ibis Caxias do Sul|Ibis Chapec\u00f3",
    "Ibis Congonhas|Ibis Crici\u00fama|Ibis Curitiba Aeroporto|Ibis Erechim|Ibis Guarulhos|Ibis Ibirapuera|Ibis Itatiba|Ibis Jaboticabal",
    "Ibis Joinville|Ibis Londrina|Ibis Mogi das Cruzes|Ibis Morumbi|Ibis Novo Hamburgo|Ibis Osasco|Ibis Paulista|Ibis Ponta Grossa",
    "Ibis Porto Alegre Aeroporto|Ibis Porto Alegre Assis Brasil|Ibis Porto Alegre Moinhos de Vento|Ibis Porto Atl\u00e2ntico|Ibis Ribeir\u00e3o Preto Vila do Golf|Ibis Rio de Janeiro Centro|Ibis Salvador Rio Vermelho|Ibis Santos Gonzaga",
    "Ibis Santos Valongo|Ibis S\u00e3o Jos\u00e9 dos Campos|Ibis Style Barra Funda|Ibis Style Campinas Alphaville|Ibis Style Goi\u00e2nia Marista|Ibis Styles Bel\u00e9m Hangar|Ibis Styles Maca\u00e9|Ibis Styles S\u00e3o Paulo Downtown",
    "Ibis Tambor\u00e9|Ibis Tatuap\u00e9|Ibis Tatu\u00ed|Ibis Taubat\u00e9|Ibis Vit\u00f3ria Aeroporto|Igloo Vila Ol\u00edmpia|Indi Vila Ol\u00edmpia|Innside Iguatemi",
    "Innside Sp Itaim|Interative|Intercity Bh Expo|Intercity Campinas|Intercity Cidade Baixa|Intercity Curitiba 7 de Setembro|Intercity Curitiba Centro C\u00edvico|Intercity Ibirapuera",
    "Intercity Itupeva|Intercity Manaus|Intercity Na\u00e7\u00f5es Unidas|Intercity Paulista|Intercity Piazza Navona|Intercity Ribeir\u00e3o Preto|Intercity Salvador Tancredo Neves|Intercity S\u00e3o Paulo Berrini",
    "Intercity Shopping Gravata\u00ed|Intercity Tatuap\u00e9|Intercity Vinhedo|International Duplex|International Plaza|It Style Home Itaim|Itamarac\u00e1 Residence|Itapo\u00e3 Executive Hotel",
    "Jardim Metr\u00f3polis|Kasa Vila Ol\u00edmpia|Katch Residence|L'etoile|L'hermitage Flat|L'hirondelle|La Defense|La Residence Itaim",
    "La Residence Paulista|Landmark|Le Bougainville|Le Premier|Leopoldo 695|Les Jardins|Liberty Plaza|Limited Funchal",
    "Live & Lodge|Loft Jcp|London|London Sp|Loose In Vila Nova|Lorena 1157|Madison Plaza|Magic Place",
    "Mairinque 70|Mandarim|Manhattan|Marriott Executive Apartments|Massis|Maxhaus An\u00e1lia Franco|Maxhaus Berrini|Maxhaus Brooklin",
    "Maxhaus Campo Belo|Maxhaus Itaim|Meli\u00e1 Campinas|Meli\u00e1 Ibirapuera|Meli\u00e1 Jardim Europa|Meli\u00e1 Paulista|Mercure Belo Horizonte Lourdes|Mercure Curitiba Golden",
    "Mercure Guarulhos|Mercure Jundia\u00ed Shopping|Mercure Manaus|Mercure Moema|Mercure Na\u00e7\u00f5es Unidas|Mercure Nova Igua\u00e7u|Mercure Paulista|Mercure Recife Navegantes",
    "Mercure Salvador Boulevard|Mercure Salvador Pituba|Mercure S\u00e3o Caetano do Sul|Mercure S\u00e3o Paulo Jk|Mercure S\u00e3o Paulo Vila Ol\u00edmpia|Mercure Sp Alamedas|Mercure Sp Bela Vista|Mercure Sp Berrini",
    "Mercure Sp Pinheiros|Mercure Sp Privilege|Metropolitan Hall|Modus Vivendi|Moema Comfort Pintassilgo|Moema Duplex Life|Moema Loft|Moema Royal Light",
    "Moema Studio|Moema Top Life|Mont Clair|Mont Hermon|Montecattini|Morumbi Business|New Citi|New Life Itaim",
    "New Point|New Star|New Studio|New Studio Granja Viana|New Wave|New York Plaza Residence|Nex One Boa Vista|Nex One Butant\u00e3",
    "Nex One Consola\u00e7\u00e3o|Nex One Faria Lima|Nex One Gentil de Moura|Nex One Ibirapuera e Moema|Nex One Itaim|Nex One Ministro Ferreira Alves|Nex One Sena Madureira|Nex One Vila Madalena",
    "Nine 3134|Ninety|Nobile Inn London An\u00e1polis|Nobile Inn Pampulha|Nobile Suites Congonhas|Noon Small Luxury Apartments|Novotel Bh Savassi|Novotel Curitiba Batel",
    "Novotel Jardins|Novotel Porto Alegre|Novotel Santos|Novotel Sorocaba|Novotel Sp Berrini|Nyc Duplex Berrini|Oca Maracatins|On Fl\u00f3rida",
    "On Loefgren|On Lorena|On Paulista|Opera|Option Para\u00edso|Orbit Vila Ol\u00edmpia|Oscar Freire Plaza|Pa\u00e7o Trianon",
    "Palais Royal|Palazzo Gritti|Paradise Garden|Park Avenue|Park Lane|Park Plaza Brooklin|Park Suites S\u00e3o Bernardo do Campo|Park Tower Campinas",
    "Parque Jockey|Paulista Classic|Paulista Life|Paulista Paradise Life|Paulista Park|Paulista Wall Street|Paulistania|Perdizes Tower",
    "Personal|Phs|Place Vendome|Plaza Athenee|Plaza Concorde|Plaza Regency|Poeta Drummond|Pozelli Loft Plus",
    "Presence Hills|Prime Boulevard|Priv\u00ea Cidade Jardim|Qi Intelligence Flat|Quality Alphaville|Quality Alvorada|Quality Bela Cintra|Quality Faria Lima",
    "Quality Flamboyant Goi\u00e2nia|Quality Manaus|Quality Oscar Freire|Quality Paulista|Quality Porto Alegre|Radisson Alphaville|Radisson Berrini|Radisson Blu Faria Lima",
    "Radisson Itapeva|Radisson Oscar Freire|Radisson Paulista|Radisson Pinheiros|Radisson Vila Ol\u00edmpia|Red Tatuap\u00e9|Residencial Alameda Apart Hotel|Residencial All Free Service",
    "Residencial Andalus|Residencial Anglo Americano|Residencial Atrium Augusta|Residencial Avnu|Residencial Brasil|Residencial Capote Valente|Residencial Copan|Residencial Diseno",
    "Residencial Electra|Residencial Exalt Ibirapuera|Residencial Ginza Plaza|Residencial Habitarte 1|Residencial Habitarte 2|Residencial Helbor Wide|Residencial Home Paulista|Residencial Ilha de Capri",
    "Residencial Jfl125|Residencial Jml747|Residencial Link Home Augusta|Residencial Live & Lodge|Residencial Lounge 161|Residencial Macei\u00f3 88|Residencial Menara|Residencial Miami Plaza",
    "Residencial Miami Wave|Residencial New York|Residencial Pamplona|Residencial Pu\u00e3|Residencial River One|Residencial Roof Garden|Residencial Seng|Residencial Setin Downtown Brigadeiro",
    "Residencial Stay Aeroporto|Residencial Tib\u00e9rio|Residencial Universo Tatuap\u00e9 \u00d3rbita|Residencial V_Xchange|Residencial Vernissage Vila Ol\u00edmpia|Residencial Virg\u00edlio|Residencial Vision Brooklin|Residencial Viva Benx Lapa",
    "Richilieu|Rio Hotel By Bourbon Curitiba Batel|Ritz|River Side|Roma Palace|Royal Campinas Anhanguera|Royal Campinas Contempor\u00e2neo|Royal Ibirapuera Park",
    "Royal Vict\u00f3ria Place|Saint Charbel|Saint Charles|Saint Denis|Saint Exupery|Saint George|Saint Gothard|Saint James",
    "Saint Lawrence|Saint Moritz|Saint Patrick Residence|Saint Paul|Saint Peter|Saint Regis|Saint Thomas|Santa M\u00f4nica",
    "Santana Gold|S\u00e3o Paulo Su\u00edtes Service|Seed Gamaro|Sequoia Alphaville|Setin Downtown S\u00e3o Lu\u00eds|Slaviero Curitiba Shopping|Slaviero Downtown|Slaviero Guarulhos",
    "Slaviero Ibirapuera|Slaviero Londrina|Slaviero Macei\u00f3|Slaviero Moema|Sleep Inn Guarulhos|Sleep Inn Manaus|Slim Campinas|Sol Alphaville",
    "Soul Brooklin|Space Valley|Spazio Vitae|Stagium Studio|Staybridge Su\u00edtes|Stella Vega|Studio 155 Jeronimo|Studio Aimber\u00ea",
    "Studio Alice Thom\u00e9|Studio Allure Moema|Studio Altius|Studio Ambience Vila Mariana|Studio Aquarela Bela Vista|Studio Arte Arquitetura Vila Clementino|Studio Atmosfera Brooklin|Studio Ayra Moema",
    "Studio Bar\u00e3o Lofts|Studio Be Live Tatuap\u00e9|Studio Bela Vista|Studio Belint Bela Cintra|Studio Bella Vista Paulic\u00e9ia|Studio Belong Stay|Studio Benedito Pinheiros|Studio Boutique You Sergipe",
    "Studio Brook By You|Studio Brooklyn|Studio Byway Vila Madalena|Studio Casa Jardins Ja\u00fa|Studio Chafil|Studio Charlie Houx Pinheiros|Studio Choice Roof Park Morumbi|Studio Co.next Liberdade",
    "Studio Con Le Jardim|Studio Cyrela Atmosfera 360|Studio Cyrela For You Moema|Studio Cyrela For You Perdizes|Studio Diego Rivera|Studio Dna Paulistano|Studio do It Pinheiros|Studio Domy Vila Mariana",
    "Studio E-Side Vila Madalena|Studio Esquina Pauliceia|Studio Esta\u00e7\u00e3o Gabriele|Studio Galeno65|Studio Geo Paulista|Studio Go Balkon|Studio Go Plato Perdizes|Studio Go Portugal",
    "Studio Grand Square|Studio Guapor\u00e9|Studio Guararapes|Studio Haus Mitre Butant\u00e3|Studio Helbor Art Paulista|Studio Helbor Edition Vila Madalena|Studio Helbor To.liv Pinheiros|Studio Highlights Pinheiros",
    "Studio Home Bela Cintra|Studio Horizon Para\u00edso|Studio Hpaulista|Studio Hub Alto da Boa Vista|Studio Hub Vila Madalena|Studio Hum Liberdade|Studio Hw|Studio Ibira For You",
    "Studio Id Home & Lifestyle Jauaperi|Studio Id Home & Lifestyle Para\u00edso|Studio Id Ibirapuera|Studio Id Lisboa|Studio Is Moema|Studio Is Perdizes|Studio Jacques Pilon|Studio Jaguaribe",
    "Studio Ja\u00fa 1894|Studio Jo\u00e3o Moura|Studio Joy Vila Clementino|Studio Joy Vila Mariana|Studio Klabin Paulista|Studio La Casa Brooklin|Studio Linea Tatuap\u00e9|Studio Lira Perdizes",
    "Studio Living Faria Lima|Studio Living Full Vila Nova Concei\u00e7\u00e3o|Studio Mairin|Studio Max Invernada|Studio Meet Pinheiros|Studio Meridien Loft|Studio Metrocasa Paulista|Studio Metrocasa Rep\u00fablica",
    "Studio Mirant Ibirapuera|Studio Mirante do Vale|Studio Mobi One Esta\u00e7\u00e3o Oscar Freire|Studio Mobi One Liberdade|Studio Mobi One Pinheiros|Studio Mode Perdizes|Studio Modern Butant\u00e3|Studio Moov Esta\u00e7\u00e3o Bras",
    "Studio Movi Life Ii|Studio My One Esta\u00e7\u00e3o Campo Belo|Studio My One Vila Clementino|Studio Nex One Jo\u00e3o Cachoeira|Studio Next Bela Cintra|Studio Nik Paradiso|Studio Nik Paulista|Studio Nik Pinheiros",
    "Studio Nik Sunset Paulista|Studio Nik Vila Mariana|Studio Notting Hill|Studio Nurban Vila Madalena|Studio Oca Moema|Studio Oliveira Dias|Studio On Alvorada|Studio On Augusta",
    "Studio On Brooklin|Studio On Imar\u00e9s|Studio On Jurupis|Studio On Maracatins|Studio On Melo Alves|Studio On Vila Ol\u00edmpia|Studio Oy Frei Caneca|Studio Pamplona By Setin",
    "Studio Parque Augusta|Studio Place Klabin Vie|Studio Pra\u00e7a Tatuap\u00e9|Studio Prisma Pinheiros|Studio Puq Perdizes|Studio Quaddra Butant\u00e3|Studio Raizes Premium Mooca|Studio River South",
    "Studio Sky S House|Studio Sole Feel Free|Studio Sou Perdizes|Studio Soul Paulista|Studio Sp Code Paulista|Studio Sp Next Home|Studio Spazio Lume|Studio Stella Marina",
    "Studio Suzano|Studio Terra\u00e7o Rep\u00fablica|Studio Terrae|Studio The Collection Madalena|Studio The Collection Paulista|Studio To Bee Free|Studio Today Augusta|Studio Today Faria Lima",
    "Studio Unik By Tecnisa|Studio Uwin Brooklin|Studio Veritas Pinheiros|Studio Vila 11|Studio Vila 11 Bela Vista|Studio Vila 11 Jardins|Studio Vila Olimpia By Passarelli|Studio Villa Versace - Nr",
    "Studio Vip Augusta|Studio Vitrali|Studio Viva Benx Casa do Ator|Studio Viva Benx Faria Lima|Studio Viva Benx Pinheiros|Studio Vn Alameda Campinas|Studio Vn Alameda Ja\u00fa|Studio Vn \u00c1lvaro Rodrigues",
    "Studio Vn Alvorada|Studio Vn Apiac\u00e1s|Studio Vn Bela Cintra|Studio Vn Bom Retiro|Studio Vn Capote Valente|Studio Vn Cardoso de Melo|Studio Vn Casa do Ator|Studio Vn Consola\u00e7\u00e3o",
    "Studio Vn Ferreira Lobo|Studio Vn Frei Caneca|Studio Vn Gomes de Carvalho|Studio Vn Humberto I|Studio Vn Jorge Tibiri\u00e7a|Studio Vn Melo Alves|Studio Vn Millennium Faria Lima|Studio Vn Nova Higien\u00f3polis",
    "Studio Vn Oscar Freire|Studio Vn Quat\u00e1|Studio Vn Top\u00e1zio|Studio Vn Turiassu 1347|Studio Vn Turiassu 1473|Studio Vn Ueno|Studio Vn Vergueiro|Studio Vox Vila Nova",
    "Studio Window Moema|Studio You Link Paulista|Studio You Sp Vila Mariana|Studio Z Cotovia|Studio Z Pinheiros|Summit Pinheiros|Sun Square Suites Hotel|Swan Tower Caxias do Sul",
    "The First Full|The First Place|The Hub|The Palace|The Park Hall|The Pierre|The Plazza|The Premium Osasco",
    "The Regent|The Sutton House|The Sweet London|The Time|The Town|The Twin Towers|The Universe|The World",
    "Thera Faria Lima|Tifany|Tita Salzano|Transam\u00e9rica Bela Cintra|Transamerica Belo Horizonte|Transamerica Berrini|Transamerica Collection Porto Alegre|Transam\u00e9rica Congonhas",
    "Transamerica Executive Sorocaba|Transam\u00e9rica Faria Lima|Transamerica Fit Campinas|Transamerica Fit Reta da Penha|Transamerica Fit Rio Verde|Transamerica Fit Villa Lobos|Transamerica Jardins|Transam\u00e9rica Na\u00e7\u00f5es Unidas",
    "Transam\u00e9rica Nova Paulista|Transam\u00e9rica Prestige Recife|Transamerica Prime Batel|Transam\u00e9rica Ribeir\u00e3o Preto|Travel Inn Boulevard Riviera|Tryp Bras\u00edlia Na\u00e7\u00f5es|Tryp Higien\u00f3polis|Tryp Tatuap\u00e9",
    "Tsue Bienal|Twin Towers The Duplex|Upscale|Urbanity Home|Urbano Duplex|Usa Moema|Usa Morumbi|Usa Vila Nova Concei\u00e7\u00e3o",
    "V House Boutique|Variet\u00e1|Vertical Speciale Vila Ol\u00edmpia|Via Ibirapuera Home Stay|Via Paulista Home Stay|Vila Nova Concept|Vila Nova Luxury|Vila Nova One Appartments",
    "Villaggio Ii|Viva Benx Vila Ol\u00edmpia|Vox Vila Ol\u00edmpia|W Residences S\u00e3o Paulo|Waldorf Service Flat|West Side|West Side Studios|Wish Moema",
    "Wyndham Berrini|Wyndham Garden Convention Nortel|Wyndham Ibirapuera|Wyndham Olimpia|Wyndham Osasco|Wyndham Ribeir\u00e3o Preto|Wyndham Salvador Hangar Aeroporto|Wyndham S\u00e3o Paulo Paulista Hotel",
    "Xtay Cais Rooftop|York Duplex|Zahle Jardins|Zip Brooklin"
  ].join("|").split("|").concat(["Concepto Uno Jardins", "Paulista Flat I", "You Now Aclima\u00e7\u00e3o", "Vision Paulista", "Rebou\u00e7as 499", "Extension Berrini", "You Jardim Paulista", "Line Up", "Air Campo Belo", "Hy Pinheiros", "Now Butant\u00e3", "Today Pinheiros", "Today Vila Mariana", "Haus Mitre Brooklin", "Nex One Teodoro Sampaio", "Vibe Pinheiros", "Nex One Pinheiros", "Today Moema", "Vibe Vila Ol\u00edmpia", "Calixt Pinheiros", "Air Brooklin", "Haus Mitre Perdizes", "My One Esta\u00e7\u00e3o Fradique Coutinho", "Solo Jardins", "Arvo Rebou\u00e7as", "Today Perdizes", "Kronos Moema", "Helbor B Liv Brooklin"]);
  var REFS = {
    "Adagio Moema": "13386 13391 13395 13397 13427 13446 14797",
    "Add Nova Berrini": "14029 14070",
    "Add Vila Mariana": "14051 14061",
    "Address Cidade Jardim": "3871 3881",
    "Affinity Vila Ol\u00edmpia": "6666 6696",
    "Air Brooklin": "14658 14664",
    "Air Campo Belo": "14333",
    "Am Pm Pauliceia": "14287",
    "Arvo Rebou\u00e7as": "14707",
    "Baden Baden": "14030",
    "Be Paulista": "14295",
    "Blair House": "1130",
    "Blue Loft": "42 9991 14076",
    "Blue Tree Towers An\u00e1lia Franco": "9891",
    "Brasilia Small Town": "14078",
    "Brookfield Home Design": "14214 14215",
    "Cadoro S\u00e3o Paulo": "14268",
    "Calixt Pinheiros": "14480",
    "Central Park": "1172 1179",
    "Champs Elys\u00e9es": "198",
    "Choice Panamby": "8815 14794",
    "Ciragan": "11525",
    "Clarion Faria Lima": "14085",
    "Columbia": "1268 1282 1291",
    "Comfort Ibirapuera": "5152 5168",
    "Concepto Uno Jardins": "14242 14244",
    "Contempor\u00e2neo": "10062 10083 14052",
    "Crillon": "1313",
    "Duplex Life Moema": "220 14054",
    "Espa\u00e7o Alpha": "6708",
    "Estanconfor Moema": "5272 5289",
    "Expert Home Service": "3948 3951 4003",
    "Extension Berrini": "14309",
    "Fl Residence": "6892",
    "Fortune": "12791 12812",
    "Free Flex": "1422",
    "Garden Special": "233 1427 1449",
    "Golden Tower": "255 4138 4156 4164 4175 4184 4202 4205",
    "Gran Estanconfor Veranda Berrini": "8414 8419 8420 8421 8423",
    "Grand Mercure Itaim": "4320",
    "Grand Plaza": "14171",
    "Green Place Flat": "10528 10532 10544 10569",
    "Hampton Park": "1520",
    "Haus Mitre Brooklin": "14425",
    "Haus Mitre Perdizes": "14698",
    "Helbor B Liv Brooklin": "14783",
    "Higien\u00f3polis Classic": "280 8704 8706 8719 8723 14059 14275",
    "Hilton S\u00e3o Paulo Itaim": "14177",
    "Hit Itaim": "14682",
    "Home Boutique": "14003 14020 14068",
    "Hy Pinheiros": "14391",
    "Interative": "1544",
    "Jardim Metr\u00f3polis": "652 1704 1722",
    "Kronos Moema": "14774",
    "L'hermitage Flat": "13070",
    "La Defense": "825 827 828 829",
    "La Residence Itaim": "4450 4492 4507 14081",
    "La Residence Paulista": "295 1829",
    "Les Jardins": "2021 2040",
    "Line Up": "14331",
    "Live & Lodge": "13299",
    "London": "2054 2061 2079 2086 14086",
    "Mandarim": "319",
    "Manhattan": "14272",
    "Massis": "11618 11620 11629 11639",
    "Meli\u00e1 Ibirapuera": "5429 5444 5464 5494",
    "Mercure Moema": "14033",
    "Mercure S\u00e3o Paulo Vila Ol\u00edmpia": "342 7155 7160 7164 7174 7212 14669",
    "Mercure Sp Alamedas": "14084",
    "Mercure Sp Bela Vista": "9016 9044",
    "Mercure Sp Berrini": "1073 7785",
    "Mercure Sp Pinheiros": "586 14008 14055",
    "Mercure Sp Privilege": "5576",
    "Metropolitan Hall": "4608 4643",
    "Modus Vivendi": "14678",
    "Moema Comfort Pintassilgo": "5599",
    "Moema Duplex Life": "5655",
    "Moema Loft": "12832",
    "Moema Studio": "5758 5786 5794",
    "Moema Top Life": "5843",
    "Mont Clair": "2379 14083",
    "Montecattini": "8949",
    "Morumbi Business": "158 8849 8865 8868 8874 8876 8899 8909",
    "My One Esta\u00e7\u00e3o Fradique Coutinho": "14701",
    "New Citi": "1066 14056",
    "New Life Itaim": "13927 13928 13929 13932",
    "New Star": "2405 2438 2448",
    "New Studio": "9603 162 599 597",
    "New York Plaza Residence": "14233",
    "Nex One Pinheiros": "14449",
    "Nex One Teodoro Sampaio": "14430",
    "Nobile Suites Congonhas": "13766 13786 13816 13864 14199 14200 14201 14203 14204",
    "Novotel Jardins": "14088 14089 14090",
    "Now Butant\u00e3": "14415",
    "Nyc Duplex Berrini": "14180",
    "On Paulista": "14294",
    "Opera": "14074",
    "Option Para\u00edso": "14091 14278",
    "Park Avenue": "603",
    "Park Lane": "9426",
    "Paulista Classic": "11820",
    "Paulista Flat I": "14246 14249",
    "Paulista Wall Street": "11999",
    "Paulistania": "2666 2687",
    "Perdizes Tower": "11209 14024 14039",
    "Personal": "407",
    "Place Vendome": "5941",
    "Poeta Drummond": "3549 3597 3648",
    "Prime Boulevard": "5974 14018",
    "Priv\u00ea Cidade Jardim": "7229",
    "Qi Intelligence Flat": "13514 13556",
    "Quality Alvorada": "7322 7344 7356 7377 7429 14677",
    "Quality Bela Cintra": "12203 12228 12310 14007 14042",
    "Quality Paulista": "2776 2798 2811 14047",
    "Radisson Berrini": "14082",
    "Radisson Itapeva": "13922",
    "Radisson Oscar Freire": "2863",
    "Rebou\u00e7as 499": "14267",
    "Residencial Atrium Augusta": "19 32 33 34 35 36 37 38 44 3663 3664 3665 3666 3667 3668 3669 3670 3671 3672 3673 3674 3675 3676 3677 3678 3679 3680 3681 3682 3683 3684 3685 3686 3687 3688 3689 3690 3691 3692 3693 3694 3695 3696 3697 3698 3699 3700 3701 3702 3703 3704 3705 3706 3707 3708 3709 3710 3711 3712 3713 3714 3715 3716 3717 3718 3719 3720 3721 3722 3723 3724 3725 3726 3727 3728 3729 3730 3731 3732 3733 3734",
    "Residencial Habitarte 1": "14013 14339",
    "Residencial Home Paulista": "14226",
    "Residencial Macei\u00f3 88": "14234 14478",
    "Residencial Seng": "14777",
    "Residencial Setin Downtown Brigadeiro": "14320",
    "Ritz": "6063 6132",
    "River Side": "14174 14684",
    "Roma Palace": "14073",
    "Royal Ibirapuera Park": "9200 9205 9207 9213",
    "Royal Vict\u00f3ria Place": "4762 4792 4810",
    "Saint Charbel": "458 14277",
    "Saint Charles": "10319",
    "Saint Exupery": "14058",
    "Saint James": "4882 14050",
    "Saint Lawrence": "468 9309 14027",
    "Saint Patrick Residence": "6179 6189 6202",
    "Saint Thomas": "3071",
    "S\u00e3o Paulo Su\u00edtes Service": "11464",
    "Slaviero Ibirapuera": "6225 14262",
    "Slaviero Moema": "6331 6357 6358 14012 14071",
    "Solo Jardins": "14704",
    "Spazio Vitae": "491 9862",
    "Stagium Studio": "627 657 666 3129 3192",
    "Studio Is Moema": "14369 14372 14373 14374",
    "Studio Notting Hill": "14298",
    "Studio Oliveira Dias": "14310",
    "Studio Parque Augusta": "929",
    "Studio Suzano": "14307 14796",
    "The First Full": "14045",
    "The Palace": "6416",
    "The Plazza": "3262 14172",
    "The Town": "4959 4961 4964 4965 4976 14022",
    "The Universe": "530 531 533 12558 12560 12564 12565 12566 12567 12603 12627",
    "The World": "536 7564 7576 7630 7671 7711 7731 14075",
    "Tifany": "4993 4995",
    "Today Moema": "14458",
    "Today Perdizes": "14744",
    "Today Pinheiros": "14418",
    "Today Vila Mariana": "14423",
    "Transamerica Berrini": "14080",
    "Transam\u00e9rica Congonhas": "14011 14273",
    "Transam\u00e9rica Faria Lima": "5024 5038",
    "Transamerica Jardins": "544 545 3350 3354 14062 14064",
    "Transam\u00e9rica Na\u00e7\u00f5es Unidas": "8599",
    "Tryp Higien\u00f3polis": "548 8754",
    "Tryp Tatuap\u00e9": "552 9906 9907 9924 9948 14175",
    "Tsue Bienal": "10577 10587 13998",
    "Usa Morumbi": "9394",
    "Usa Vila Nova Concei\u00e7\u00e3o": "14179",
    "Vibe Pinheiros": "14433 14434",
    "Vibe Vila Ol\u00edmpia": "14461",
    "Vila Nova Concept": "13992 14038",
    "Vision Paulista": "14254 14322",
    "Vox Vila Ol\u00edmpia": "14048",
    "Wyndham Berrini": "8337 8365",
    "Wyndham Garden Convention Nortel": "14167",
    "Wyndham Ibirapuera": "6628",
    "Wyndham S\u00e3o Paulo Paulista Hotel": "3470 14040",
    "You Jardim Paulista": "14329",
    "You Now Aclima\u00e7\u00e3o": "14253"
  };
  var SHOW = { 'Residencial Atrium Augusta': 'Atrium Augusta' };
  var LISTA_URL = '/imoveis/locacao/sp/todas-as-cidades/';
  var PREDIOS = (function () {
    var out = [], i, nm, r, j;
    for (i = 0; i < NOMES.length; i++) {
      nm = NOMES[i];
      r = REFS[nm] ? REFS[nm].split(' ') : [];
      for (j = 0; j < r.length; j++) r[j] = 'GI' + r[j];
      out.push({ n: SHOW[nm] || nm, a: SHOW[nm] ? nm : '', u: LISTA_URL, r: r });
    }
    return out;
  })();

  function nz(s) {
    s = String(s || '');
    try { s = s.normalize('NFD').replace(/[\u0300-\u036f]/g, ''); } catch (e) {}
    return s.toLowerCase().replace(/^\s+|\s+$/g, '');
  }
  function slug(s) { return nz(s).replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, ''); }
  function ready(fn) {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn);
    else fn();
  }

  /* ---------- p\u00e1gina de lista: filtra pelo pr\u00e9dio escolhido ---------- */
  var qm = /[?&]predio=([^&#]+)/.exec(location.search);
  if (qm && /^\/(flats|imoveis)\//.test(p)) {
    var want = slug(decodeURIComponent(qm[1].replace(/\+/g, ' ')));
    var pred = null, i0;
    for (i0 = 0; i0 < PREDIOS.length; i0++) if (slug(PREDIOS[i0].n) === want) pred = PREDIOS[i0];
    if (!pred) return;
    ready(function () {
      function predioCards(d) {
        return [].slice.call(d.querySelectorAll('.property-box-7')).map(function (b) {
          var c = b; while (c.parentElement && !/(^|\s)col-/.test(c.className)) c = c.parentElement;
          return c;
        });
      }
      var cards = predioCards(document);
      if (!cards.length) return;
      /* a lista vem em paginas: le todos os publicados e traz para ca so os flats deste predio */
      cards[0].parentElement.style.visibility = 'hidden';
      fetch(p + '?porpag=1000', { credentials: 'same-origin' }).then(function (r) { return r.ok ? r.text() : Promise.reject(); }).then(function (t) {
        var row = cards[0].parentElement, ja = {};
        cards.forEach(function (c) { var m = /\bGI\d+\b/.exec(c.textContent); if (m) ja[m[0]] = 1; });
        predioCards(new DOMParser().parseFromString(t, 'text/html')).forEach(function (c) {
          var m = /\bGI\d+\b/.exec(c.textContent);
          if (!m || ja[m[0]] || pred.r.indexOf(m[0]) < 0) return;
          ja[m[0]] = 1;
          c = document.importNode(c, true);
          row.appendChild(c);
          cards.push(c);
        });
      }).catch(function () {}).then(filtra);
      function filtra() {
      cards[0].parentElement.style.visibility = '';
      var n = 0, i;
      for (i = 0; i < cards.length; i++) {
        var m = /\bGI\d+\b/.exec(cards[i].textContent);
        var ok = m && pred.r.indexOf(m[0]) > -1;
        cards[i].style.display = ok ? '' : 'none';
        if (ok) n++;
      }
      var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT), t;
      while ((t = w.nextNode())) {
        if (/\d+\s+im[o\u00f3]ve\w*\s+encontrad/i.test(t.nodeValue)) {
          t.nodeValue = t.nodeValue.replace(/\d+\s+im[o\u00f3]ve\w*\s+encontrad\w*/i,
            n + (n === 1 ? ' im\u00f3vel encontrado' : ' im\u00f3veis encontrados'));
          break;
        }
      }
      var pg = document.querySelectorAll('.pagination-box'), k;
      for (k = 0; k < pg.length; k++) pg[k].style.display = 'none';
      var row = cards[0].parentElement;
      var bar = document.createElement('div');
      bar.setAttribute('style', 'margin:0 0 18px;padding:14px 18px;border-left:4px solid #b8860b;background:#faf7f0;font:600 16px/1.4 Montserrat,Mulish,Arial,sans-serif;color:#0b1020;display:flex;flex-wrap:wrap;gap:8px 18px;align-items:center;justify-content:space-between');
      bar.innerHTML = '<span>Flats do <b></b></span><a href="' + p + '" style="font-weight:600;font-size:14px;color:#0b1020;text-decoration:underline">Ver todos os flats</a>';
      bar.querySelector('b').textContent = pred.n;
      row.parentNode.insertBefore(bar, row);
      }
    });
    return;
  }

  /* ---------- pagina de lista: Studio e Duplex (filtra pelo tipo que vem no anuncio) ---------- */
  var tq = /[?&]tp=(studio|duplex)(?:&|#|$)/.exec(location.search);
  if (tq && /^\/(flats|imoveis|apartamentos)\//.test(p)) {
    if (!/[?&]porpag=/.test(location.search)) { location.replace(location.href + '&porpag=100'); return; }
    ready(function () {
      var want = tq[1], nome = want === 'duplex' ? 'Duplex' : 'Studios';
      var cards = [].slice.call(document.querySelectorAll('.property-box-7')).map(function (b) {
        var c = b; while (c.parentElement && !/(^|\s)col-/.test(c.className)) c = c.parentElement;
        return c;
      });
      if (!cards.length) { vazio('Nenhum ' + want + ' dispon\u00edvel no momento'); return; }
      var n = 0, i;
      for (i = 0; i < cards.length; i++) {
        var im = cards[i].querySelector('img');
        var ok = !!im && nz(im.alt).indexOf(want) === 0;
        cards[i].style.display = ok ? '' : 'none';
        if (ok) n++;
      }
      var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT), t;
      while ((t = w.nextNode())) {
        if (/\d+\s+im[o\u00f3]ve\w*\s+encontrad/i.test(t.nodeValue)) {
          t.nodeValue = t.nodeValue.replace(/\d+\s+im[o\u00f3]ve\w*\s+encontrad\w*/i,
            n + (n === 1 ? ' im\u00f3vel encontrado' : ' im\u00f3veis encontrados'));
          break;
        }
      }
      var pg = document.querySelectorAll('.pagination-box'), k;
      for (k = 0; k < pg.length; k++) pg[k].style.display = 'none';
      var row = cards[0].parentElement;
      var bar = document.createElement('div');
      bar.setAttribute('style', 'margin:0 0 18px;padding:14px 18px;border-left:4px solid #b8860b;background:#faf7f0;font:600 16px/1.4 Montserrat,Mulish,Arial,sans-serif;color:#0b1020;display:flex;flex-wrap:wrap;gap:8px 18px;align-items:center;justify-content:space-between');
      bar.innerHTML = '<span><b></b></span><a href="/imoveis" style="font-weight:600;font-size:14px;color:#0b1020;text-decoration:underline">Ver todos os im\u00f3veis</a>';
      bar.querySelector('b').textContent = n ? nome + ' dispon\u00edveis' : 'Nenhum ' + want + ' dispon\u00edvel no momento';
      row.parentNode.insertBefore(bar, row);
    });
    return;
  }

  /* ---------- lista sem resultado: explica e mostra o que existe ---------- */
  function vazio(rotulo) {
    ready(function () {
      var vo = document.getElementById('verOutros');
      if (!vo || document.getElementById('gi-vazio')) return;
      var stg = vo.querySelector('strong');
      var busca = stg ? stg.textContent.replace(/\s+/g, ' ').replace(/^\s+|\s+$/g, '').replace(/\bAREA\b/g, '\u00c1REA') : '';
      var seg = p.replace(/^\/|\/$/g, '').split('/');
      var tipo = seg[0], neg = seg[1], uf = seg[2] || 'sp', cid = seg[3];
      var outro = neg === 'venda' ? 'locacao' : 'venda';
      var cand = [];
      if (seg.length > 4) cand.push('/' + [tipo, neg, uf, cid].join('/'));
      cand.push('/' + [tipo, outro].concat(seg.slice(2)).join('/'));
      if (tipo !== 'imoveis') cand.push('/imoveis/' + neg + '/' + uf + '/todas-as-cidades');
      cand.push('/imoveis/' + outro + '/' + uf + '/todas-as-cidades');
      var vistos = {}, lista = [];
      cand.forEach(function (u) { if (u !== p.replace(/\/$/, '') && !vistos[u]) { vistos[u] = 1; lista.push(u); } });

      var box = document.createElement('div');
      box.id = 'gi-vazio';
      box.setAttribute('style', 'margin:0 0 22px;padding:20px 22px;border-left:4px solid #b8860b;background:#faf7f0;color:#0b1020;font-family:Montserrat,Mulish,Arial,sans-serif');
      var h = document.createElement('div');
      h.setAttribute('style', 'font-weight:700;font-size:18px;line-height:1.35;margin:0 0 6px');
      var mr = /[?&]ref=([^&]+)/.exec(location.search), cod = '';
      try { cod = mr ? decodeURIComponent(mr[1].replace(/\+/g, ' ')).replace(/\s+/g, ' ').slice(0, 30).toUpperCase() : ''; } catch (e) {}
      h.textContent = rotulo ? rotulo + '.' : (cod ? 'Nenhum im\u00f3vel encontrado com o c\u00f3digo ' + cod + '.' : (busca ? 'Nenhum im\u00f3vel encontrado para: ' + busca + '.' : 'Nenhum im\u00f3vel encontrado nesta busca.'));
      var sub = document.createElement('div');
      sub.setAttribute('style', 'font-size:14px;line-height:1.4;color:#4a4f5e;margin:0 0 14px');
      sub.textContent = 'Estamos verificando o que temos dispon\u00edvel...';
      var bt = document.createElement('div');
      bt.setAttribute('style', 'display:flex;flex-wrap:wrap;gap:10px');
      box.appendChild(h); box.appendChild(sub); box.appendChild(bt);
      vo.style.display = 'none';
      vo.parentNode.insertBefore(box, vo);

      var achou = [], pend = lista.length;
      function mostrar() {
        var it = achou.filter(Boolean).slice(0, 3), i;
        sub.textContent = it.length ? 'Veja o que temos dispon\u00edvel:' : 'Veja nossas op\u00e7\u00f5es na p\u00e1gina inicial.';
        if (!it.length) it = [{ u: '/', t: 'Voltar \u00e0 p\u00e1gina inicial', n: 0 }];
        for (i = 0; i < it.length; i++) {
          var a = document.createElement('a');
          a.href = it[i].u + (it[i].n ? '?porpag=100' : '');
          a.textContent = it[i].t + (it[i].n ? ' (' + it[i].n + ')' : '');
          a.setAttribute('style', 'display:inline-block;padding:12px 18px;border-radius:8px;background:#0b1020;color:#fff;text-decoration:none;font:700 14px/1.25 Montserrat,Mulish,Arial,sans-serif');
          bt.appendChild(a);
        }
      }
      lista.forEach(function (u, idx) {
        fetch(u + '?porpag=100', { credentials: 'same-origin' }).then(function (r) { return r.ok ? r.text() : ''; }).then(function (html) {
          if (!html) return;
          var d = new DOMParser().parseFromString(html, 'text/html');
          var m = /(\d+)\s+im[o\u00f3]ve(?:l|is)\s+encontrad/i.exec(d.body ? d.body.textContent : '');
          if (m && +m[1] > 0) achou[idx] = { u: u, n: +m[1], t: (d.title || '').replace(/\s*[-|]?\s*Guerra Incorp.*$/i, '').replace(/\bAREA\b/g, '\u00c1REA') || 'Ver im\u00f3veis' };
        }).catch(function () {}).then(function () { if (--pend === 0) mostrar(); });
      });
      if (!lista.length) mostrar();
    });
  }
  if (/^\/[a-z]+\/(venda|locacao)\//.test(p) && !/[?&](predio|tp)=/.test(location.search)) { vazio(); return; }

  /* ---------- ficha do imovel: valor em caixa vermelha com texto pulsante (como no flateflats) ---------- */
  if (/^\/imovel\//.test(p)) {
    var stp = document.createElement('style');
    stp.appendChild(document.createTextNode(
      '@keyframes giPulso{25%{transform:scale(1.1)}75%{transform:scale(.8)}}' +
      '.gi-preco{display:inline-block;padding:10px 26px;border-radius:8px;background:linear-gradient(#e10000,#b00000);box-shadow:0 6px 16px rgba(201,0,0,.30);color:#fff !important;font-size:22px;text-align:center;line-height:1.2}' +
      '.gi-preco .gi-pulso{display:inline-block;color:#fff !important;font-weight:700;text-transform:uppercase;animation:giPulso 1s linear infinite}' +
      '@media(max-width:767px){.gi-preco{display:block;float:none !important;width:100%;box-sizing:border-box;margin:12px 0 0;font-size:19px}}' +
      '@media(prefers-reduced-motion:reduce){.gi-preco .gi-pulso{animation:none}}' +
      '.gi-pk{max-width:820px;margin:18px auto 26px;padding:18px 22px;box-sizing:border-box;background:#fff;border-radius:6px;box-shadow:0 2px 14px rgba(0,0,0,.13);text-align:center;font-family:Roboto,Arial,sans-serif;clear:both}' +
      '.gi-pkl{font-size:15px;color:#555;line-height:1.6;margin-bottom:14px}' +
      '.gi-pkl b{color:#2e3092;font-weight:500;text-transform:uppercase}' +
      '.gi-pkr{display:flex;align-items:center;justify-content:space-around;gap:20px;flex-wrap:wrap}' +
      '.gi-pki{display:flex;gap:24px;flex-wrap:wrap;justify-content:center}' +
      '.gi-pki span{display:block;text-align:center;font-size:13px;color:#777;line-height:1.2}' +
      '.gi-pki i{display:block;font-size:26px;color:#aaa;margin-bottom:6px}' +
      '.gi-pkb{flex:0 1 360px;max-width:100%;box-sizing:border-box;margin:0;padding:10px 16px 11px;border-radius:5px;background:#c00000;box-shadow:0 3px 0 #800000;color:#fff;line-height:1.2}' +
      '@media(max-width:767px){.gi-pkb{flex:1 1 100%}}' +
      '.gi-limpo{position:absolute !important;width:1px !important;height:1px !important;margin:-1px !important;padding:0 !important;overflow:hidden !important;clip:rect(0,0,0,0) !important;border:0 !important;white-space:nowrap !important}' +
      '.gi-pkb .gi-pulso{display:inline-block;font-size:21px;font-weight:500;text-transform:uppercase;animation:giPulso 1s linear infinite}' +
      '.gi-pkb big{font-size:30px;font-weight:500;line-height:1.15}' +
      '.gi-pkb small{display:block;margin-top:2px;font-size:12px;font-weight:400}' +
      '@media(prefers-reduced-motion:reduce){.gi-pkb .gi-pulso{animation:none}}'));
    (document.head || document.documentElement).appendChild(stp);
    function nu(s) { return parseFloat(String(s).replace(/\./g, '').replace(',', '.')); }
    function br(n) { return n.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }); }
    ready(function () {
      var ss = document.querySelectorAll('h1 span'), alvo = null, k;
      for (k = 0; k < ss.length; k++) if (/R\$\s*\d/.test(ss[k].textContent)) { alvo = ss[k]; break; }
      if (!alvo || alvo.className.indexOf('gi-preco') > -1) return;
      var t = alvo.textContent.replace(/\s+/g, ' ').replace(/^\s+|\s+$/g, '');
      t = t.replace(/^Loca\u00e7\u00e3o:?\s*/i, 'Valor de loca\u00e7\u00e3o: ').replace(/^Venda:?\s*/i, 'Valor de venda: ');
      alvo.className += ' gi-preco';
      alvo.innerHTML = '<span class="gi-pulso"></span>';
      alvo.firstChild.textContent = t;

      /* caixa de valor como no flateflats: locacao = pacote mensal (locacao + condominio + IPTU, so se os tres existirem); venda = valor de venda (condominio e IPTU so se existirem) */
      var ehLoc = /^Valor de loca/i.test(t), ehVen = /^Valor de venda/i.test(t);
      var mm = (ehLoc || ehVen) && t.match(/R\$\s*([\d.,]+)/);
      if (!mm) return;
      var sp = document.querySelectorAll('li span'), cd = 0, ip = 0, q, a;
      for (q = 0; q < sp.length; q++) {
        a = sp[q].textContent.replace(/\s+/g, ' ');
        if (!cd && /^\s*[\d.,]+ Condom/i.test(a)) cd = nu(a);
        if (!ip && /^\s*[\d.,]+ IPTU/i.test(a)) ip = nu(a);
      }
      var lo = nu(mm[1]);
      if (!(lo > 0)) return;
      if (ehLoc && !(cd > 0 && ip > 0)) return;
      var inf = alvo.closest ? alvo.closest('.informeson') : null;
      if (!inf || !inf.parentNode) return;
      var tx = inf.innerText.replace(/\s+/g, ' '), it = '', z;
      z = tx.match(/([\d.,]+)\s*m\u00b2\s*\u00c1rea\s*\u00datil/i);
      if (z) it += '<span><i class="fa fa-expand"></i>' + z[1] + 'm\u00b2 AU</span>';
      z = tx.match(/(\d+)\s*Suite/i);
      if (z) it += '<span><i class="fa fa-bath"></i>' + z[1] + ' Su\u00edte(s)</span>';
      z = tx.match(/(\d+)\s*Dorm/i);
      if (z) it += '<span><i class="fa fa-bed"></i>' + z[1] + ' Dorm(s)</span>';
      z = tx.match(/(\d+)\s*Vaga/i);
      if (z) it += '<span><i class="fa fa-car"></i>' + z[1] + ' Vaga(s)</span>';
      var bx = document.createElement('div');
      bx.className = 'gi-pk';
      var ln = '<b>' + (ehVen ? 'Venda' : 'Loca\u00e7\u00e3o') + '</b> R$ ' + br(lo);
      if (cd > 0) ln += ' &nbsp;|&nbsp; <b>Condom\u00ednio</b> R$ ' + br(cd);
      if (ip > 0) ln += ' &nbsp;|&nbsp; <b>IPTU</b> R$ ' + br(ip);
      var cx = ehVen ? '<span class="gi-pulso">Valor de venda :<br><big>R$ ' + br(lo) + '</big></span>'
        : '<span class="gi-pulso">Valor do pacote mensal :<br><big>R$ ' + br(lo + cd + ip) + '</big></span><small>Incluso aluguel, condom\u00ednio e IPTU</small>';
      bx.innerHTML = '<div class="gi-pkl">' + ln + '</div>' +
        '<div class="gi-pkr"><div class="gi-pki">' + it + '</div><div class="gi-pkb">' + cx + '</div></div>';
      var rw = document.querySelector('.col-lg-8.slider');
      rw = rw && rw.closest ? rw.closest('.row') : null;
      if (rw && rw.parentNode) rw.parentNode.insertBefore(bx, rw);
      else inf.parentNode.insertBefore(bx, inf.nextSibling);
      alvo.style.display = 'none';
      /* a caixa ja mostra tudo: o cabecalho antigo (titulo, icones, cidade|tipo) sai da tela mas continua no HTML para o Google */
      var hd2 = inf.closest ? inf.closest('.heading-properties-2') : null;
      if (hd2) hd2.className += ' gi-limpo';
    });
    return;
  }

  /* ---------- home ---------- */
  if (p !== '/' && p !== '/index.php' && p !== '/index.html') return;
  if (window.__giHome) return;
  window.__giHome = 1;

  var IMG = 'https://cdn.jsdelivr.net/gh/raphaelguerraflats/guerraincorp-site@26a5b4ab412ecdb63fee848852920e0e4fcbfd2d/paulista-noite-1920.jpg';
  var de = document.documentElement;
  de.className += ' gi-home';

  var P = 'html.gi-home ';
  var C = 'html.gi-home.gi-cod ';
  var css = [
    P + '#banner{position:relative;display:flex;align-items:center;justify-content:center;height:auto;min-height:640px;padding:70px 0;background:#0b1020 url("' + IMG + '") center 45%/cover no-repeat !important;overflow:hidden}',
    P + '#banner::before{content:"";position:absolute;left:0;right:0;top:0;bottom:0;background:linear-gradient(180deg,rgba(5,9,22,.55) 0%,rgba(5,9,22,.18) 45%,rgba(5,9,22,.62) 100%);z-index:1;pointer-events:none}',
    P + '#banner .carousel{position:absolute;left:0;right:0;top:0;bottom:0;z-index:0}',
    P + '#banner .carousel-item img{opacity:0}',
    P + '#banner .carousel-caption{position:absolute;width:1px;height:1px;margin:-1px;padding:0;border:0;overflow:hidden;clip:rect(0,0,0,0);clip-path:inset(50%);white-space:nowrap}',
    P + '#banner .carousel-control-prev,' + P + '#banner .carousel-control-next,' + P + '#banner .carousel-indicators{display:none !important}',
    P + '#banner .search-area{display:block !important;position:relative;z-index:2;width:100%;margin:0;padding:0;background:transparent}',
    P + '.gi-wrap{width:100%;max-width:900px;margin:0 auto;padding:0 16px;box-sizing:border-box}',
    P + '.gi-h{margin:0 0 18px;text-transform:none!important;text-align:center;color:#fff;font:600 30px/1.2 Montserrat,Mulish,Arial,sans-serif;letter-spacing:.01em;text-shadow:0 2px 14px rgba(0,0,0,.45)}',
    P + '.gi-tabs{display:flex;gap:3px}',
    P + '.gi-tab{pointer-events:auto;-webkit-appearance:none;appearance:none;border:0;cursor:pointer;padding:11px 24px;border-radius:8px 8px 0 0;background:rgba(10,16,34,.68);color:#fff;font:700 13px/1 Montserrat,Mulish,Arial,sans-serif;letter-spacing:.1em;text-transform:uppercase}',
    P + '.gi-tab:hover{background:rgba(10,16,34,.85)}',
    P + '.gi-tab:focus-visible{outline:2px solid #fff;outline-offset:2px}',
    P + '.gi-tab.on{background:#fff;color:#0b1020;font-size:15px;padding-top:14px;padding-bottom:12px;box-shadow:inset 0 4px 0 #987946}',
    P + '#banner .search-area-inner{max-width:none !important;width:100% !important;margin:0 !important;padding:18px !important;background:#fff !important;border-radius:0 8px 8px 8px;box-shadow:0 18px 50px rgba(0,0,0,.35)}',
    P + '#BuscaRapida::before{display:none !important;content:none !important}',
    P + '#BuscaRapida>div{display:grid !important;grid-template-columns:1fr 1fr 1fr auto;gap:12px;align-items:stretch;padding:0 !important;margin:0 !important;background:transparent !important;width:auto}',
    P + '#BuscaRapida>div>div{margin:0 !important;padding:0 !important;min-width:0;width:auto !important}',
    P + '#BuscaRapida>div>div:nth-child(1),' + P + '#BuscaRapida>div>div:nth-child(5),' + P + '#BuscaRapida>div>div:nth-child(6){display:none !important}',
    P + '#BuscaRapida .selectBox-dropdown,' + P + '#BuscaRapida select,' + P + '#BuscaRapida input[type=text]{width:100% !important;max-width:100%;box-sizing:border-box}',
    P + '#BuscaRapida button[type=submit]{height:100%;min-height:46px;padding:0 30px;white-space:nowrap}',
    C + '#BuscaRapida>div{grid-template-columns:1fr auto}',
    C + '#BuscaRapida>div>div:nth-child(2),' + C + '#BuscaRapida>div>div:nth-child(3),' + C + '#BuscaRapida>div>div:nth-child(4){display:none !important}',
    C + '#BuscaRapida>div>div:nth-child(6){display:block !important}',
    P + '.gi-nome{position:relative;z-index:3;pointer-events:auto;width:84%;max-width:780px;margin:0 auto;background:#fff;border-radius:0 0 24px 24px;padding:18px 26px 22px;border:3px solid #987946;border-top:0;box-shadow:0 0 0 5px rgba(152,121,70,.35),0 18px 40px rgba(0,0,0,.35);box-sizing:border-box}',
    C + '.gi-nome{display:none}',
    P + '.gi-nome-row{display:flex;align-items:center;gap:16px}',
    P + '.gi-nome-lb{flex:none;margin:0;font:800 13px/1.25 Montserrat,Mulish,Arial,sans-serif;letter-spacing:.06em;text-transform:uppercase;color:#212121;white-space:nowrap}',
    P + '.gi-nome-in{flex:1;min-width:0;height:56px;padding:0 20px;border:2px solid #987946;border-radius:10px;background:#fff;color:#0b1020;font:500 18px/1 Montserrat,Mulish,Arial,sans-serif;box-sizing:border-box}',
    P + '.gi-nome-in::placeholder{color:#7d8291;font-weight:400}',
    P + '.gi-nome-in:focus{outline:2px solid #0b1020;outline-offset:1px}',
    P + '.gi-nome-go{flex:none;height:56px;min-width:84px;padding:0 26px;border:0;border-radius:10px;background:linear-gradient(#e10000,#b00000);box-shadow:0 6px 16px rgba(201,0,0,.35);color:#fff;cursor:pointer;font:800 16px/1 Montserrat,Mulish,Arial,sans-serif;letter-spacing:.08em;white-space:nowrap}',
    P + '.gi-nome-go:hover{background:linear-gradient(#f20000,#c40000)}',
    P + '.gi-sug{list-style:none;margin:8px 0 0;padding:0;border:1px solid #e2e4ea;border-radius:6px;overflow-y:auto;max-height:300px;-webkit-overflow-scrolling:touch}',
    P + '.gi-sug li.off{color:#6b7080}',
    P + '.gi-sug li.off small{font-style:italic}',
    P + '.gi-sug[hidden]{display:none}',
    P + '.gi-sug li{margin:0;padding:12px 14px;cursor:pointer;font:500 15px/1.3 Montserrat,Mulish,Arial,sans-serif;color:#0b1020;border-top:1px solid #eef0f4;display:flex;justify-content:space-between;gap:10px}',
    P + '.gi-sug li:first-child{border-top:0}',
    P + '.gi-sug li[aria-selected=true],' + P + '.gi-sug li:hover{background:#f1f3f8}',
    P + '.gi-sug small{color:#5b6070;font-weight:400;white-space:nowrap}',
    P + '.gi-nome-msg{margin:8px 0 0;font:400 14px/1.3 Montserrat,Mulish,Arial,sans-serif;color:#8a1f1f}',
    P + '.gi-credit{position:absolute;right:14px;bottom:10px;z-index:3;font:400 11px/1.3 Montserrat,Mulish,Arial,sans-serif;color:rgba(255,255,255,.78)}',
    P + '.gi-credit a{color:rgba(255,255,255,.9);text-decoration:underline}',
    '@keyframes giPulso{25%{transform:scale(1.1)}75%{transform:scale(.8)}}',
    P + '#BuscaRapida button[type=submit] .gi-pulso{display:inline-block;pointer-events:none;animation:giPulso 1s linear infinite}',
    '@media(prefers-reduced-motion:reduce){' + P + '#BuscaRapida button[type=submit] .gi-pulso{animation:none}}',
    '@media(max-width:767px){' +
      P + '#banner{min-height:0;padding:56px 0 64px}' +
      P + '.gi-h{font-size:23px;margin-bottom:14px}' +
      P + '.gi-tab{flex:1;padding:12px 6px;font-size:12px;letter-spacing:.06em;text-align:center}' +
      P + '#banner .search-area-inner{padding:14px !important}' +
      P + '#BuscaRapida>div,' + C + '#BuscaRapida>div{grid-template-columns:1fr;gap:10px}' +
      P + '.gi-nome{width:100%;max-width:none;padding:16px 14px 18px;border-radius:0 0 16px 16px}' +
      P + '.gi-nome-row{flex-wrap:wrap;gap:10px}' +
      P + '.gi-nome-lb{flex:1 0 100%;font-size:12px}' +
      P + '.gi-nome-in{height:54px;font-size:16px}' +
      P + '.gi-nome-go{height:54px;min-width:72px}' +
      P + '.gi-credit{right:10px;bottom:6px;font-size:10px}' +
    '}'
  ].join('');
  var st = document.createElement('style');
  st.id = 'gi-home-css';
  st.appendChild(document.createTextNode(css));
  (document.head || de).appendChild(st);

  ready(function () {
    var ban = document.getElementById('banner');
    var form = document.getElementById('BuscaRapida');
    var inner = ban && ban.querySelector('.search-area-inner');
    if (!ban || !form || !inner || !ban.contains(form)) {
      de.className = de.className.replace(' gi-home', '');
      return;
    }
    var $ = window.jQuery;
    var neg = document.getElementById('boxcodtiponegocio');
    var sels = form.querySelectorAll('#boxcodtipoimovel,#boxcidade,select[name=boxregiao]');

    /* ----- ordem das listas ----- */
    function refresh(sel) {
      if ($ && $.fn && $.fn.selectBox) { try { $(sel).selectBox('refresh'); } catch (e) {} }
    }
    function sortSel(sel, keyFn) {
      if (!sel || sel.options.length < 3) return false;
      var opts = [].slice.call(sel.options);
      var first = opts.shift();
      var cur = sel.value, i;
      for (i = 0; i < opts.length; i++) opts[i].text = opts[i].text.replace(/^\s+/, '');
      var sorted = opts.slice().sort(function (a, b) {
        var ka = keyFn(a), kb = keyFn(b);
        if (ka[0] !== kb[0]) return ka[0] - kb[0];
        return ka[1].localeCompare(kb[1], 'pt-BR');
      });
      var changed = false;
      for (i = 0; i < opts.length; i++) if (opts[i] !== sorted[i]) { changed = true; break; }
      if (!changed) return false;
      for (i = 0; i < sorted.length; i++) sel.appendChild(sorted[i]);
      sel.value = cur;
      return true;
    }
    function keyTipo(o) {
      var t = nz(o.text);
      if (/^flats?$/.test(t)) return [0, t];
      if (/^(studios?|estudios?)$/.test(t)) return [1, t];
      if (/^duplex$/.test(t)) return [2, t];
      if (/^apartamentos?$/.test(t)) return [3, t];
      return [4, t];
    }
    function keyCidade(o) {
      var t = nz(o.text);
      return [(/[,-]sao-paulo$/.test(o.value) || t === 'sao paulo') ? 0 : 1, t];
    }
    function keyRegiao(o) {
      var t = nz(o.text);
      return [/(^|\s)jardins(\s|$)/.test(t) ? 0 : 1, t];
    }
    var tipo = document.getElementById('boxcodtipoimovel');
    var cid = document.getElementById('boxcidade');
    var reg = document.getElementById('boxregiao2') || form.querySelector('select[name=boxregiao]');
    if (tipo && !/apartamento/.test([].slice.call(tipo.options).map(function (o) { return nz(o.text); }).join('|'))) tipo.appendChild(new Option('APARTAMENTO', 'apartamentos'));
    if (tipo) {
      var txtTipos = [].slice.call(tipo.options).map(function (o) { return nz(o.text); }).join('|');
      if (!/studio/.test(txtTipos)) tipo.appendChild(new Option('STUDIO', 'studios'));
      if (!/duplex/.test(txtTipos)) tipo.appendChild(new Option('DUPLEX', 'duplex'));
    }
    if (tipo) [].slice.call(tipo.options).forEach(function (o) { if (o.value === 'area') o.text = '\u00c1REA'; });
    if (sortSel(tipo, keyTipo)) refresh(tipo);
    var tipoAll = tipo ? [].slice.call(tipo.options) : [];
    function filtraTipos(m) {
      if (!tipo || tipoAll.length < 2) return;
      var cur = tipo.value, keep = false, i;
      while (tipo.options.length) tipo.remove(0);
      for (i = 0; i < tipoAll.length; i++) {
        tipo.appendChild(tipoAll[i]);
        if (tipoAll[i].value === cur) keep = true;
      }
      tipo.value = keep ? cur : tipoAll[0].value;
      refresh(tipo);
    }
    if (sortSel(cid, keyCidade)) refresh(cid);
    /* Studio e Duplex nao tem pagina propria no site: a busca vai em "Todos Tipos" e a lista filtra por ?tp= */
    var tpend = null;
    function tipologia() {
      if (tpend) return;
      var v = tipo && !tipo.disabled && tipo.value, tp = form.querySelector('input[name=tp]');
      if (v !== 'studios' && v !== 'duplex') { if (tp) tp.parentNode.removeChild(tp); return; }
      if (!tp) { tp = document.createElement('input'); tp.type = 'hidden'; tp.name = 'tp'; form.appendChild(tp); }
      tp.value = v === 'duplex' ? 'duplex' : 'studio';
      tipo.value = 'imoveis';
      tpend = v;
      setTimeout(function () { tipo.value = v; tpend = null; }, 1500);
    }
    form.addEventListener('submit', tipologia, true);
    form.addEventListener('click', function (e) {
      var b = e.target && e.target.closest ? e.target.closest('button,input[type=submit]') : null;
      if (b && /procurar/i.test(b.textContent || b.value || '')) tipologia();
    }, true);
    var bsub = form.querySelector('button[type=submit]');
    if (bsub && !bsub.querySelector('.gi-pulso')) {
      var bsp = document.createElement('span'); bsp.className = 'gi-pulso';
      while (bsub.firstChild) bsp.appendChild(bsub.firstChild);
      bsub.appendChild(bsp);
    }
    if (reg && window.MutationObserver) {
      var timer;
      new MutationObserver(function () {
        clearTimeout(timer);
        timer = setTimeout(function () { if (sortSel(reg, keyRegiao)) refresh(reg); }, 80);
      }).observe(reg, { childList: true });
    }
    /* S\u00e3o Paulo j\u00e1 vem escolhida, para os bairros aparecerem logo */
    var spo = null, j;
    if (cid) for (j = 0; j < cid.options.length; j++) if (/[,-]sao-paulo$/.test(cid.options[j].value)) spo = cid.options[j];
    if (spo && cid.value !== spo.value) {
      cid.value = spo.value;
      if ($) {
        try { if ($.fn.selectBox) $(cid).selectBox('value', spo.value); } catch (e) {}
        $(cid).trigger('change');
      } else {
        var ev0 = document.createEvent('Event');
        ev0.initEvent('change', true, true);
        cid.dispatchEvent(ev0);
      }
    }

    /* ----- abas e t\u00edtulo ----- */
    var wrap = document.createElement('div');
    wrap.className = 'gi-wrap';
    var h = document.createElement('h1');
    h.className = 'gi-h';
    h.textContent = 'Encontre o seu im\u00f3vel';
    var tabs = document.createElement('div');
    tabs.className = 'gi-tabs';
    tabs.setAttribute('role', 'tablist');
    inner.parentNode.insertBefore(wrap, inner);
    wrap.appendChild(h);
    wrap.appendChild(tabs);
    wrap.appendChild(inner);

    function setNeg(v) {
      if (!neg || neg.value === v) return;
      neg.value = v;
      if ($) {
        var $s = $(neg);
        try { if ($s.selectBox) $s.selectBox('value', v); } catch (e) {}
        $s.trigger('change');
      } else {
        var ev = document.createEvent('Event');
        ev.initEvent('change', true, true);
        neg.dispatchEvent(ev);
      }
    }

    var btns = {};
    function setMode(m) {
      var cod = m === 'cod';
      de.classList.toggle('gi-cod', cod);
      for (var i = 0; i < sels.length; i++) sels[i].disabled = cod;
      if (!cod) setNeg(m === 'alugar' ? 'locacao' : 'venda');
      /* venda: procura em todas as cidades (o im\u00f3vel pode estar fora da capital); loca\u00e7\u00e3o volta para S\u00e3o Paulo */
      if (!cod && spo && $) {
        var cv = m === 'comprar' ? cid.options[0].value : spo.value;
        if (cid.value !== cv) {
          cid.value = cv;
          try { if ($.fn.selectBox) $(cid).selectBox('value', cv); } catch (e) {}
          $(cid).trigger('change');
        }
      }
      filtraTipos(m);
      for (var k in btns) {
        btns[k].className = 'gi-tab' + (k === m ? ' on' : '');
        btns[k].setAttribute('aria-selected', k === m ? 'true' : 'false');
      }
    }
    function mk(m, label) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'gi-tab';
      b.setAttribute('role', 'tab');
      b.textContent = label;
      b.addEventListener('click', function () { setMode(m); });
      btns[m] = b;
      tabs.appendChild(b);
    }
    mk('alugar', 'Alugar');
    mk('comprar', 'Comprar');
    mk('cod', 'C\u00f3digo');
    setMode('alugar');

    /* ----- busca pelo nome do pr\u00e9dio ----- */
    var box = document.createElement('div');
    box.className = 'gi-nome';
    box.innerHTML =
      '<div class="gi-nome-row">' +
      '<label class="gi-nome-lb" for="gi-nome-in">Buscar por nome do flat</label>' +
      '<input id="gi-nome-in" class="gi-nome-in" type="text" autocomplete="off" role="combobox" aria-expanded="false" aria-controls="gi-sug" aria-autocomplete="list" placeholder="Ex.: Atrium Augusta">' +
      '<button type="button" class="gi-nome-go" aria-label="Buscar flat pelo nome">IR</button>' +
      '</div>' +
      '<ul id="gi-sug" class="gi-sug" role="listbox" hidden></ul>' +
      '<p class="gi-nome-msg" role="status" hidden></p>';
    wrap.appendChild(box);
    var inp = box.querySelector('.gi-nome-in');
    var ul = box.querySelector('.gi-sug');
    var msg = box.querySelector('.gi-nome-msg');
    var go = box.querySelector('.gi-nome-go');
    var cur = [], idx = -1;

    /* flats publicados no site agora (REFs lidos da lista de locacao); null = ainda nao lido, false = nao foi possivel ler */
    var ATIVOS = null, ativosCbs = [], ativosBusy = false;
    function carregaAtivos(cb) {
      if (ATIVOS !== null) return cb();
      ativosCbs.push(cb);
      if (ativosBusy) return;
      ativosBusy = true;
      var x = new XMLHttpRequest();
      x.open('GET', LISTA_URL + '?porpag=1000', true);
      x.onreadystatechange = function () {
        if (x.readyState !== 4) return;
        var t = x.status === 200 ? x.responseText : '', re = /\/imovel\/[^"'\s<>]+\/(GI\d+)(?=["'\s<>?#])/g, m, o = {}, k = 0, f, i;
        while ((m = re.exec(t))) { o[m[1]] = 1; k++; }
        ATIVOS = k ? o : false;
        f = ativosCbs.splice(0);
        for (i = 0; i < f.length; i++) f[i]();
      };
      x.send();
    }
    function qtd(pr) {
      if (!ATIVOS) return null;
      var n = 0, i;
      for (i = 0; i < pr.r.length; i++) if (ATIVOS[pr.r[i]]) n++;
      return n;
    }
    if (!PREDIOS[0].k) {
      for (var z = 0; z < PREDIOS.length; z++) PREDIOS[z].k = nz(PREDIOS[z].n + ' ' + PREDIOS[z].a);
    }

    function render(q) {
      var nq = nz(q), i, arr = [], sc, it;
      /* so mostra nomes a partir da 5a letra digitada: campo vazio ou com poucas letras nao lista nada (evita que concorrente sonde a carteira) */
      if (String(nq).replace(/[^a-z0-9]/gi, '').length < 5) {
        cur = [];
        ul.innerHTML = '';
        idx = -1;
        ul.hidden = true;
        inp.setAttribute('aria-expanded', 'false');
        msg.hidden = true;
        return;
      }
      for (i = 0; i < PREDIOS.length; i++) {
        if (nq && PREDIOS[i].k.indexOf(nq) < 0) continue;
        sc = (qtd(PREDIOS[i]) ? 0 : 2) + (!nq || PREDIOS[i].k.indexOf(nq) === 0 ? 0 : 1);
        arr.push({ p: PREDIOS[i], s: sc, i: i });
      }
      arr.sort(function (a, b) { return a.s - b.s || a.i - b.i; });
      cur = [];
      ul.innerHTML = '';
      idx = -1;
      var frag = document.createDocumentFragment();
      for (i = 0; i < arr.length; i++) {
        it = arr[i].p;
        cur.push(it);
        var n = qtd(it);
        var li = document.createElement('li');
        li.setAttribute('role', 'option');
        li.setAttribute('aria-selected', 'false');
        li.setAttribute('data-i', i);
        if (n === 0) li.className = 'off';
        var a = document.createElement('span');
        a.textContent = it.n;
        var s = document.createElement('small');
        s.textContent = n === null ? '' : (n === 0 ? 'sem flats no momento' : n + (n === 1 ? ' flat' : ' flats'));
        li.appendChild(a);
        li.appendChild(s);
        frag.appendChild(li);
      }
      ul.appendChild(frag);
      ul.hidden = !cur.length;
      inp.setAttribute('aria-expanded', cur.length ? 'true' : 'false');
      msg.hidden = true;
    }
    function mark(n) {
      var lis = ul.children, i;
      for (i = 0; i < lis.length; i++) lis[i].setAttribute('aria-selected', i === n ? 'true' : 'false');
      idx = n;
      if (lis[n] && lis[n].scrollIntoView) lis[n].scrollIntoView({ block: 'nearest' });
    }
    function aviso(pr) {
      msg.innerHTML = '';
      var b = document.createElement('b');
      b.textContent = pr.n;
      msg.appendChild(b);
      msg.appendChild(document.createTextNode(' est\u00e1 cadastrado, mas n\u00e3o h\u00e1 flat anunciado para loca\u00e7\u00e3o neste momento. '));
      var l = document.createElement('a');
      l.href = LISTA_URL + '?porpag=100';
      l.textContent = 'Ver os flats dispon\u00edveis';
      l.style.cssText = 'color:#0b1020;text-decoration:underline;font-weight:600';
      msg.appendChild(l);
      msg.style.color = '#0b1020';
      msg.hidden = false;
      ul.hidden = true;
      inp.setAttribute('aria-expanded', 'false');
    }
    function irPara(pr) {
      carregaAtivos(function () {
        if (qtd(pr) === 0) return aviso(pr);
        location.href = pr.u + '?predio=' + slug(pr.n);
      });
    }
    function buscar() {
      var nq = nz(inp.value), i;
      if (idx > -1 && cur[idx]) return irPara(cur[idx]);
      for (i = 0; i < PREDIOS.length; i++) if (nz(PREDIOS[i].n) === nq) return irPara(PREDIOS[i]);
      render(inp.value);
      if (cur.length === 1) return irPara(cur[0]);
      if (!cur.length) {
        msg.textContent = String(nq).replace(/[^a-z0-9]/gi, '').length < 5 ? 'Digite pelo menos 5 letras do nome do flat.' : 'N\u00e3o encontramos esse pr\u00e9dio. Tente outro nome ou use a busca acima.';
        msg.style.color = '';
        msg.hidden = false;
      }
    }
    inp.addEventListener('focus', function () {
      render(inp.value);
      carregaAtivos(function () { if (document.activeElement === inp) render(inp.value); });
    });
    inp.addEventListener('input', function () { render(inp.value); });
    inp.addEventListener('keydown', function (e) {
      var k = e.key;
      if (k === 'ArrowDown') { e.preventDefault(); if (cur.length) mark((idx + 1) % cur.length); }
      else if (k === 'ArrowUp') { e.preventDefault(); if (cur.length) mark((idx - 1 + cur.length) % cur.length); }
      else if (k === 'Enter') { e.preventDefault(); buscar(); }
      else if (k === 'Escape') { ul.hidden = true; inp.setAttribute('aria-expanded', 'false'); }
    });
    ul.addEventListener('mousedown', function (e) {
      var t = e.target;
      while (t && t !== ul && t.tagName !== 'LI') t = t.parentNode;
      if (t && t.tagName === 'LI') { e.preventDefault(); irPara(cur[+t.getAttribute('data-i')]); }
    });
    go.addEventListener('click', buscar);
    document.addEventListener('click', function (e) {
      if (!box.contains(e.target)) { ul.hidden = true; inp.setAttribute('aria-expanded', 'false'); }
    });

    var cr = document.createElement('div');
    cr.className = 'gi-credit';
    cr.innerHTML = 'Foto: <a href="https://commons.wikimedia.org/wiki/File:Paulista_Avenue_at_night,_S%C3%A3o_Paulo,_Brazil.jpg" target="_blank" rel="noopener">Wilfredo Rodr\u00edguez</a> \u00b7 <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener">CC BY-SA 4.0</a>';
    ban.appendChild(cr);
  });
})();

/* Vitrine da home (01/01/2027): o script do Nido (gi-dest-js) apaga a secao "Imoveis em destaque" quando /imoveis (venda em Sao Paulo) nao tem nenhum imovel, e com ela sumiam os cartoes SUBLOCACAO e Cursinhos/Faculdades (computador e celular). Aqui a secao e recriada, com o mesmo id e as mesmas classes, para os cartoes sempre aparecerem. Se houver imoveis a venda, o Nido monta a secao e este modulo nao faz nada. */
(function () {
  'use strict';
  var p = location.pathname.replace(/\/+$/, '') || '/';
  if ((p !== '/' && p !== '/index.php') || window.__giVit) return;
  window.__giVit = 1;
  var LISTA = '/flats/locacao/sp/todas-as-cidades';
  var vista = false, pronta = 0, n = 0, mo = null;
  function fim() { clearInterval(t); if (mo) mo.disconnect(); }
  try { mo = new MutationObserver(function () { if (document.getElementById('gi-dest')) vista = true; }); mo.observe(document.documentElement, { childList: true, subtree: true }); } catch (e) {}
  var t = setInterval(function () {
    n++;
    var d = document.getElementById('gi-dest');
    if (d) {
      vista = true;
      pronta = d.querySelector('.gi-sk') ? 0 : pronta + 1;
      if (pronta >= 6) fim();
      return;
    }
    if (!vista && n < 16) return;
    fim();
    var b = document.getElementById('banner');
    if (!b) return;
    var s = document.createElement('section');
    s.id = 'gi-dest';
    s.className = 'gi-dest';
    s.setAttribute('aria-label', 'Flats em destaque');
    s.innerHTML = '<div class="gi-di"><div class="gi-dh"><div><p class="gi-k">Destaques</p><h2>Encontre o seu flat</h2></div><a class="gi-all" href="' + LISTA + '">Ver todos os flats</a></div><div class="gi-dg"><a class="gi-dc gi-cta2" href="' + LISTA + '"><b>Veja todos os flats</b><span>Flats e studios mobiliados para loca\u00e7\u00e3o em S\u00e3o Paulo.</span><i>VER FLATS</i></a></div></div>';
    var ap = document.getElementById('gi-ap');
    (ap || b).insertAdjacentElement('afterend', s);
  }, 250);
  setTimeout(fim, 60000);
})();
